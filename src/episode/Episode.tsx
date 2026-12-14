import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import type { Scene, Shot, Story, Fx } from "./types";
import { Format, LAYOUTS, Layout, stageX, INK } from "../stickman/theme";
import { designOf, accentHex, Design } from "../stickman/cast";
import { Stickman } from "../stickman/Stickman";
import { solve, smooth } from "../stickman/rig";
import { Backdrop, BackdropFront, BackdropSpec } from "../world/backgrounds";
import { SetProp, FRONT_PROPS } from "../world/SetProps";
import { Vehicle, SEAT } from "../world/Vehicles";
import { evalActor, resolveFacing, timeLines, timeStory, XF } from "./timeline";
import { Caption, OddsCard } from "./Overlays";
import { Bonk, Confetti, Puff, SpeedLines, Toss } from "./Fx";
import { ScreenView, StampView, TextView } from "./Screens";

type Stage = Scene | Shot;
const forFormat = <T extends Stage>(sc: T, f: Format): T => ({ ...sc, ...(f === "portrait" ? sc.portrait : sc.landscape) });
/** Frames of overlap with the previous scene: "fade" is a quick 5-frame blend, "dissolve" a slow 18-frame one. */
export const blendFrames = (sc?: Scene) => (sc?.transition === "fade" ? XF : sc?.transition === "dissolve" ? 18 : 0);

/** Layout for one half of a split screen (left/right in 16:9, top/bottom in 9:16). */
export const panelLayout = (L: Layout): Layout => L.format === "landscape"
  ? { ...L, W: L.W / 2, H: L.H, stageHalf: 300, scale: 0.9, captionSize: 40, cardY: 200, safe: { top: 40, bottom: 40, side: 40 } }
  : { ...L, W: L.W, H: L.H / 2, ground: 800, stageHalf: 330, scale: 0.82, captionY: 890, captionSize: 44, cardY: 220, safe: { top: 40, bottom: 40, side: 40 } };

const window_ = (lf: number, t: number, dur: number, fps: number) => { const a = Math.round(t * fps), d = Math.round(dur * fps); return lf >= a && lf < a + d ? { age: lf - a, left: a + d - lf } : null; };

/** Everything on one stage (a full scene or one panel's shot), in that stage's own coordinates. */
const StageView: React.FC<{ story: Story; sc: Stage; L: Layout; designs: Record<string, Design>; lf: number; n: number; uid: string }> = ({ story, sc: raw, L, designs, lf: rawLf, n, uid }) => {
  const fps = story.meta.fps ?? 30;
  const sc = forFormat(raw, L.format);
  const freezeF = sc.freeze_at !== undefined ? Math.round(sc.freeze_at * fps) : undefined;
  const lf = freezeF !== undefined ? Math.min(rawLf, freezeF) : rawLf;
  const actors = sc.actors ?? [];
  const D = (id: string) => designs[id] ?? designOf({ id });
  const aScale = (id: string) => actors.find((q) => q.id === id)?.scale ?? 1;
  const cs = (id: string) => L.scale * D(id).scale * aScale(id);
  const lines = timeLines(sc.lines, fps);
  const line = lines.find((l) => rawLf >= l.a && rawLf < l.b);
  const lineAge = line ? rawLf - line.a : 0;

  const castAt = (fr: number) => {
    const xOf = (id: string, at: number) => { const o = actors.find((q) => q.id === id); return o ? evalActor(o, at, fps, L, cs(id)).x : 0; };
    const raws = actors.map((a) => evalActor(a, fr, fps, L, cs(a.id), xOf));
    return raws.map((r) => ({ ...r, facing: resolveFacing(r.facingSpec, r.x, raws.filter((o) => o.id !== r.id), r.moveDir) }));
  };
  const cast = castAt(lf);
  type C = (typeof cast)[number];
  /** where the stickman's origin goes: on the ground, lifted by `y`, or seated on its vehicle */
  const place = (c: C) => {
    const x = stageX(L, c.x), k = cs(c.id);
    const ground = L.ground - c.y * L.scale;
    if (c.ride) {
      const vs = c.ride === "bike" || c.ride === "moto" ? k : L.scale * Math.max(0.9, D(c.id).scale);
      const J = solve(c.pose, c.facing);
      return { x, y: ground - SEAT[c.ride][1] * vs - J.hip[1] * k, vx: x - c.facing * SEAT[c.ride][0] * vs, vy: ground, vs };
    }
    return { x, y: ground, vx: x, vy: ground, vs: 0 };
  };
  const anchor = (name: string | undefined, fr: number): [number, number] => {
    const [id, part = "head"] = (name ?? "").split(/\.(?=[a-z])/);
    if (id.startsWith("x:")) return [stageX(L, parseFloat(id.slice(2))), L.ground];
    const c = castAt(fr).find((q) => q.id === id);
    if (!c) return [L.W / 2, L.ground - 300 * L.scale];
    const J = solve(c.pose, c.facing), w = place(c), k = cs(id);
    const j = part === "hand" ? J.handF : part === "feet" ? [(J.ankleF[0] + J.ankleB[0]) / 2, 0] : part === "top" ? [J.headC[0], J.headC[1] - 70] : J.headC;
    return [w.x + j[0] * k, w.y + j[1] * k];
  };

  // ── camera ──
  const p = lf / Math.max(1, n);
  let z = sc.zoom ?? 1;
  const cam = sc.camera ?? "static";
  if (cam === "push") z *= 1 + 0.08 * smooth(p);
  if (cam === "pull") z *= 1.08 - 0.08 * smooth(p);
  if (cam === "pushin") z *= 1 + 0.25 * smooth(p);   // slow, strong push for emotional beats
  if (cam === "pullwide") z *= 1.2 - 0.35 * smooth(p); // slow pull back past the full set
  let fx = L.W / 2;
  if (cam.startsWith("follow")) {
    const who = cam.split(":")[1];
    const xs = cast.filter((c) => !who || c.id === who).map((c) => place(c).x);
    if (xs.length) fx = xs.reduce((a, b) => a + b, 0) / xs.length;
    fx = Math.min(L.W * 0.85, Math.max(L.W * 0.15, fx));
  }
  const fy = L.ground - 330 * L.scale - (sc.camY ?? 0) * L.scale;
  for (const t of sc.punch_at ?? []) {
    const d = lf - Math.round(t * fps);
    const env = d < 0 ? 0 : d < 3 ? d / 3 : d < 16 ? 1 : d < 28 ? 1 - smooth((d - 16) / 12) : 0;
    z *= 1 + 0.22 * env;
  }
  let shx = 0, shy = 0;
  for (const t of sc.shake_at ?? []) {
    const d = lf - Math.round(t * fps);
    if (d >= 0 && d < 14) { const a = 16 * (1 - d / 14); shx += Math.sin(d * 2.7) * a; shy += Math.cos(d * 3.3) * a; }
  }
  const camT = `translate(${L.W / 2 + shx} ${L.ground - 330 * L.scale + shy}) scale(${z}) translate(${-fx} ${-fy})`;

  // ── fx ──
  const worldFx: React.ReactNode[] = [], screenFx: React.ReactNode[] = [];
  (sc.fx ?? []).forEach((f: Fx, i) => {
    const a = Math.round(f.t * fps), d = Math.round((f.dur ?? 1) * fps);
    if (!(lf >= a && lf < a + d)) return;
    const on = { age: lf - a, a, d };
    if (f.kind === "toss") {
      const [x0, y0] = anchor(f.at, on.a), [x1, y1] = anchor(f.to ?? f.at, lf);
      worldFx.push(<Toss key={i} prop={f.prop ?? "coin"} x0={x0} y0={y0} x1={x1} y1={y1} p={on.age / on.d} height={(f.height ?? 500) * L.scale} s={L.scale * 1.35} frame={lf} />);
    } else if (f.kind === "bonk") { const [x, y] = anchor(f.at, lf); worldFx.push(<Bonk key={i} x={x} y={y - 60 * L.scale} age={on.age} s={L.scale} />); }
    else if (f.kind === "puff") { const [x, y] = anchor(f.at ? (f.at.startsWith("x:") ? f.at : f.at.split(".")[0] + ".feet") : undefined, lf); worldFx.push(<Puff key={i} x={x} y={y} age={on.age} s={L.scale} />); }
    else if (f.kind === "drip") {
      const [x] = anchor(f.at, lf), top = L.ground - 1080 * L.scale, bottom = L.ground - (f.height ?? 90) * L.scale, period = 28;
      worldFx.push(<g key={i}>{[0, 1].map((k) => { const ph = ((on.age + k * 14) % period) / period; const y = top + (bottom - top) * ph * ph;
        return <path key={k} d={`M ${x} ${y - 18} q 11 17 0 24 q -11 -7 0 -24`} fill="#9ec9e6" stroke={INK} strokeWidth={3} />; })}
        <ellipse cx={x} cy={top} rx={34 * L.scale} ry={10 * L.scale} fill="#9ec9e6" opacity={0.7} /></g>);
    }
    else if (f.kind === "sparkle") { const [x, y] = anchor(f.at, lf); worldFx.push(<g key={i}>{[0, 1, 2, 3].map((k) => { const ang = k * 1.7 + on.age * 0.05, r = (90 + 30 * k) * L.scale;
      return <text key={k} x={x + Math.cos(ang) * r} y={y + Math.sin(ang) * r * 0.6} fontSize={44 * L.scale} textAnchor="middle" fill="#ffc23c" stroke={INK} strokeWidth={2} opacity={Math.abs(Math.sin(on.age * 0.15 + k))}>✦</text>; })}</g>); }
    else if (f.kind === "speedlines") screenFx.push(<SpeedLines key={i} W={L.W} H={L.H} age={on.age} dir={1} />);
    else if (f.kind === "confetti") screenFx.push(<Confetti key={i} W={L.W} H={L.H} age={on.age} />);
    else if (f.kind === "flash") screenFx.push(<rect key={i} width={L.W} height={L.H} fill="#fff" opacity={interpolate(on.age, [0, 2, on.d], [0, 0.85, 0], { extrapolateRight: "clamp" })} />);
  });

  const t = lf / fps;
  const setItems = (sc.set ?? []).filter((it) => (it.from ?? -1) <= t && t < (it.until ?? 1e9));
  const set = setItems.map((it, i) => (
    <SetProp key={i} name={it.name} x={stageX(L, it.x)} y={L.ground - (it.y ?? 0) * L.scale} s={L.scale * (it.s ?? 1)} facing={it.facing} label={it.label} frame={lf} w={it.w} />
  ));
  const order = [...cast].sort((a, b) => (actors.find((q) => q.id === a.id)?.z ?? 0) - (actors.find((q) => q.id === b.id)?.z ?? 0));
  const talkOpen = (who: string) => {
    if (!line || line.speaker !== who) return 0;
    const tt = rawLf - line.a, syl = Math.abs(Math.sin(tt * 0.85 + Math.sin(tt * 0.21) * 1.7));
    return tt % 11 > 8 ? 0.1 : 0.25 + 0.75 * syl;
  };
  const bgSpec: BackdropSpec = { place: sc.place, time: sc.time, weather: sc.weather, image: sc.background, soften: sc.soften };
  const card = sc.card && (() => { const on = window_(lf, sc.card.t, sc.card.dur ?? 2, fps); return on ? <OddsCard L={L} big={sc.card.big} small={sc.card.small} age={on.age} left={on.left} /> : null; })();
  const box = { W: L.W, H: L.H };
  const freezeK = freezeF !== undefined ? Math.min(1, Math.max(0, (rawLf - freezeF) / 12)) : 0;
  const filterId = `frz-${uid}`;
  return (
    <g>
      {freezeK > 0 && <filter id={filterId}><feColorMatrix type="saturate" values={String(1 - 0.85 * freezeK)} /></filter>}
      <g filter={freezeK > 0 ? `url(#${filterId})` : undefined}>
        <g transform={camT}>
          <Backdrop L={L} frame={lf} spec={bgSpec} />
          {set.filter((_, i) => !FRONT_PROPS.has(setItems[i].name))}
          {order.map((c) => {
            const w = place(c), d = D(c.id), k = cs(c.id);
            const rot = actors.find((q) => q.id === c.id)?.rot ?? 0;
            const J = solve(c.pose, c.facing);
            const man = <Stickman design={d} pose={c.pose} facing={c.facing} x={w.x} y={w.y} scale={L.scale * aScale(c.id)} expr={c.expr} exprAge={c.exprAge}
              talk={talkOpen(c.id)} frame={lf} emote={c.emote} emoteAge={c.emoteAge} hold={c.hold} holdLabel={c.label} vel={c.vel} look={c.look}
              wear={c.wear} shadow={!c.ride && !rot && c.y < 5} />;
            const spin = w.vx / Math.max(1, 64 * (w.vs || 1));
            const veh = (layer: "back" | "front") => c.ride && <g transform={`translate(${w.vx} ${w.vy}) scale(${w.vs * c.facing} ${w.vs})`}>
              <Vehicle kind={c.ride} layer={layer} spin={spin * c.facing} frame={lf} /></g>;
            return <g key={c.id}>
              {c.ride && <ellipse cx={w.vx} cy={w.vy + 4} rx={300 * w.vs} ry={14} fill={INK} opacity={0.12} />}
              {veh("back")}
              {rot ? <g transform={`rotate(${rot} ${w.x} ${w.y + J.hip[1] * k})`}>{man}</g> : man}
              {veh("front")}
            </g>;
          })}
          {set.filter((_, i) => FRONT_PROPS.has(setItems[i].name))}
          {worldFx}
          <BackdropFront L={L} frame={lf} spec={bgSpec} />
        </g>
        {screenFx}
      </g>
      {sc.dim ? <rect width={L.W} height={L.H} fill="#15131b" opacity={sc.dim} /> : null}
      {freezeK > 0 && <rect width={L.W} height={L.H} fill="#15131b" opacity={0.25 * freezeK} />}
      {card}
      {(sc.screens ?? []).map((s, i) => { const on = window_(rawLf, s.t, s.dur ?? 3, fps); return on ? <ScreenView key={i} s={s} box={box} age={on.age} left={on.left} fps={fps} uid={`${uid}-${i}`} /> : null; })}
      {(sc.stamps ?? []).map((s, i) => { const on = window_(rawLf, s.t, s.dur ?? 2.2, fps); return on ? <StampView key={i} o={s} box={box} age={on.age} left={on.left} frame={rawLf} /> : null; })}
      {(sc.texts ?? []).map((s, i) => { const on = window_(rawLf, s.t, s.dur ?? 3, fps); return on ? <TextView key={i} o={s} box={box} age={on.age} left={on.left} /> : null; })}
      {(story.meta.captions ?? true) && line && <Caption L={L} text={line.text} progress={(rawLf - line.a) / Math.max(1, line.b - line.a)}
        accent={accentHex(D(line.speaker).accent)} age={lineAge} />}
    </g>
  );
};

/** Two stages at once. Each side plays its own list of shots; a thin ink line splits the frame. */
const SplitView: React.FC<{ story: Story; sc: Scene; L: Layout; designs: Record<string, Design>; lf: number }> = ({ story, sc, L, designs, lf }) => {
  const fps = story.meta.fps ?? 30;
  const P = panelLayout(L);
  const land = L.format === "landscape";
  const side = (shots: Shot[], k: 0 | 1) => {
    let at = 0, idx = shots.length - 1;
    for (let i = 0; i < shots.length; i++) { const d = Math.round(shots[i].dur * fps); if (lf < at + d) { idx = i; break; } at += d; }
    const start = shots.slice(0, idx).reduce((s, q) => s + Math.round(q.dur * fps), 0);
    const cur = shots[idx], n = Math.round(cur.dur * fps);
    const ox = land ? k * P.W : 0, oy = land ? 0 : k * P.H;
    return <svg key={k} x={ox} y={oy} width={P.W} height={P.H} viewBox={`0 0 ${P.W} ${P.H}`} overflow="hidden">
      <StageView story={story} sc={cur} L={P} designs={designs} lf={lf - start} n={n} uid={`${sc.id}-${k}-${idx}`} />
    </svg>;
  };
  return <g>
    {side(sc.split!.left, 0)}
    {side(sc.split!.right, 1)}
    {land ? <rect x={L.W / 2 - 5} y={0} width={10} height={L.H} fill={INK} /> : <rect x={0} y={L.H / 2 - 5} width={L.W} height={10} fill={INK} />}
  </g>;
};

const SceneView: React.FC<{ story: Story; sc: Scene; L: Layout; designs: Record<string, Design>; fadeIn: number; n: number }> = ({ story, sc, L, designs, fadeIn, n }) => {
  const lf = useCurrentFrame();
  const fps = story.meta.fps ?? 30;
  const opacity = fadeIn ? interpolate(lf, [0, fadeIn], [0, 1], { extrapolateRight: "clamp" }) : 1;
  const box = { W: L.W, H: L.H };
  return (
    <AbsoluteFill style={{ opacity }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${L.W} ${L.H}`}>
        {sc.split
          ? <g>
              <SplitView story={story} sc={sc} L={L} designs={designs} lf={lf} />
              {sc.dim ? <rect width={L.W} height={L.H} fill="#15131b" opacity={sc.dim} /> : null}
              {(sc.screens ?? []).map((s, i) => { const on = window_(lf, s.t, s.dur ?? 3, fps); return on ? <ScreenView key={i} s={s} box={box} age={on.age} left={on.left} fps={fps} uid={`${sc.id}-full-${i}`} /> : null; })}
              {(sc.texts ?? []).map((s, i) => { const on = window_(lf, s.t, s.dur ?? 3, fps); return on ? <TextView key={i} o={s} box={box} age={on.age} left={on.left} /> : null; })}
            </g>
          : <StageView story={story} sc={sc} L={L} designs={designs} lf={lf} n={n} uid={String(sc.id)} />}
      </svg>
    </AbsoluteFill>
  );
};

/** One story → one video, in either frame. Root.tsx registers a 9:16 and a 16:9 composition per story. */
export const Episode: React.FC<{ story: Story; format: Format }> = ({ story, format }) => {
  const L = LAYOUTS[format];
  const designs = Object.fromEntries(story.characters.map((c) => [c.id, designOf(c)]));
  const timed = timeStory(story);
  return (
    <AbsoluteFill style={{ background: INK }}>
      {timed.map(({ sc, a, n }, i) => {
        const next = blendFrames(timed[i + 1]?.sc);
        return (
          <Sequence key={String(sc.id)} from={a} durationInFrames={n + next}>
            <SceneView story={story} sc={sc} L={L} designs={designs} fadeIn={i > 0 ? blendFrames(sc) : 0} n={n} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
export const storyFrames = (story: Story) => { const t = timeStory(story); return t[t.length - 1].a + t[t.length - 1].n; };
