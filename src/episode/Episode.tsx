import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import type { Scene, Story, Fx } from "./types";
import { Format, LAYOUTS, Layout, stageX, INK } from "../stickman/theme";
import { designOf, accentHex, Design } from "../stickman/cast";
import { Stickman } from "../stickman/Stickman";
import { solve, smooth } from "../stickman/rig";
import { Backdrop, BackdropFront, BackdropSpec } from "../world/backgrounds";
import { SetProp, FRONT_PROPS } from "../world/SetProps";
import { evalActor, resolveFacing, timeLines, timeStory, XF } from "./timeline";
import { Caption, OddsCard } from "./Overlays";
import { Bonk, Confetti, Puff, SpeedLines, Toss } from "./Fx";
import { InsertView, FantasyFrame } from "./Inserts";

const forFormat = (sc: Scene, f: Format): Scene => ({ ...sc, ...(f === "portrait" ? sc.portrait : sc.landscape) });

const SceneView: React.FC<{ story: Story; sc: Scene; L: Layout; designs: Record<string, Design>; fadeIn: boolean; n: number }> = ({ story, sc: raw, L, designs, fadeIn, n }) => {
  const lf = useCurrentFrame();
  const fps = story.meta.fps ?? 30;
  const sc = forFormat(raw, L.format);
  const D = (id: string) => designs[id] ?? designOf({ id });
  const cs = (id: string) => L.scale * D(id).scale;
  const lines = timeLines(sc.lines, fps);
  const line = lines.find((l) => lf >= l.a && lf < l.b);
  const lineAge = line ? lf - line.a : 0;

  // ── evaluate the cast at any frame (used for the current frame and for fx anchors) ──
  const castAt = (fr: number) => {
    const xOf = (id: string, at: number) => { const o = sc.actors.find((q) => q.id === id); return o ? evalActor(o, at, fps, L, cs(id)).x : 0; };
    const raws = sc.actors.map((a) => evalActor(a, fr, fps, L, cs(a.id), xOf));
    return raws.map((r) => ({ ...r, facing: resolveFacing(r.facingSpec, r.x, raws.filter((o) => o.id !== r.id), r.moveDir) }));
  };
  const cast = castAt(lf);
  const world = (c: ReturnType<typeof castAt>[number]) => ({ x: stageX(L, c.x), y: L.ground });
  const anchor = (name: string | undefined, fr: number): [number, number] => {
    const [id, part = "head"] = (name ?? "").split(".");
    const c = castAt(fr).find((q) => q.id === id);
    if (!c) return [L.W / 2, L.ground - 300 * L.scale];
    const J = solve(c.pose, c.facing), w = world(c), k = cs(id);
    const j = part === "hand" ? J.handF : part === "feet" ? [(J.ankleF[0] + J.ankleB[0]) / 2, 0] : part === "top" ? [J.headC[0], J.headC[1] - 70] : J.headC;
    return [w.x + j[0] * k, w.y + j[1] * k];
  };

  // ── camera: base zoom × move × punches, plus shakes ──
  const p = lf / Math.max(1, n);
  let z = sc.zoom ?? 1;
  const cam = sc.camera ?? "static";
  if (cam === "push") z *= 1 + 0.08 * smooth(p);
  if (cam === "pull") z *= 1.08 - 0.08 * smooth(p);
  let fx = sc.focus ? stageX(L, sc.focus[0]) : L.W / 2;
  if (cam.startsWith("follow")) {
    const who = cam.split(":")[1];
    const xs = cast.filter((c) => !who || c.id === who).map((c) => world(c).x);
    if (xs.length) fx = xs.reduce((a, b) => a + b, 0) / xs.length;
    fx = Math.min(L.W * 0.85, Math.max(L.W * 0.15, fx));
  }
  const fy = L.ground - (sc.focus ? sc.focus[1] : 330) * L.scale;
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
  const camT = `translate(${L.W / 2 + shx} ${fy + shy}) scale(${z}) translate(${-fx} ${-fy})`;

  // ── fx ──
  const fxActive = (f: Fx) => { const a = Math.round(f.t * fps), d = Math.round((f.dur ?? 1) * fps); return lf >= a && lf < a + d ? { age: lf - a, a, d } : null; };
  const worldFx: React.ReactNode[] = [], screenFx: React.ReactNode[] = [];
  (sc.fx ?? []).forEach((f, i) => {
    const on = fxActive(f); if (!on) return;
    if (f.kind === "toss") {
      const [x0, y0] = anchor(f.at, on.a), [x1, y1] = anchor(f.to ?? f.at, lf);
      worldFx.push(<Toss key={i} prop={f.prop ?? "coin"} x0={x0} y0={y0} x1={x1} y1={y1} p={on.age / on.d} height={(f.height ?? 500) * L.scale} s={L.scale * 1.35} frame={lf} />);
    } else if (f.kind === "bonk") { const [x, y] = anchor(f.at, lf); worldFx.push(<Bonk key={i} x={x} y={y - 60 * L.scale} age={on.age} s={L.scale} />); }
    else if (f.kind === "puff") { const [x, y] = anchor(f.at ? f.at.split(".")[0] + ".feet" : undefined, lf); worldFx.push(<Puff key={i} x={x} y={y} age={on.age} s={L.scale} />); }
    else if (f.kind === "speedlines") screenFx.push(<SpeedLines key={i} W={L.W} H={L.H} age={on.age} dir={1} />);
    else if (f.kind === "confetti") screenFx.push(<Confetti key={i} W={L.W} H={L.H} age={on.age} />);
    else if (f.kind === "flash") screenFx.push(<rect key={i} width={L.W} height={L.H} fill="#fff" opacity={interpolate(on.age, [0, 2, on.d], [0, 0.85, 0], { extrapolateRight: "clamp" })} />);
  });

  const set = (sc.set ?? []).map((it, i) => (
    <SetProp key={i} name={it.name} x={stageX(L, it.x)} y={L.ground} s={L.scale} facing={it.facing} label={it.label} frame={lf} w={it.w}
      active={!!it.on && lf >= it.on[0] * fps && lf < it.on[1] * fps} hasOn={!!it.on} sec={lf / fps} times={it.times} />
  ));
  const order = [...cast].sort((a, b) => (sc.actors.find((q) => q.id === a.id)?.z ?? 0) - (sc.actors.find((q) => q.id === b.id)?.z ?? 0));
  const talkOpen = (who: string) => {
    if (!line || line.speaker !== who) return 0;
    const t = lf - line.a, syl = Math.abs(Math.sin(t * 0.85 + Math.sin(t * 0.21) * 1.7));
    return t % 11 > 8 ? 0.1 : 0.25 + 0.75 * syl;
  };
  const bgSpec: BackdropSpec = { place: sc.place, time: sc.time, weather: sc.weather, image: sc.background, soften: sc.soften };
  const opacity = fadeIn ? interpolate(lf, [0, XF], [0, 1], { extrapolateRight: "clamp" }) : 1;
  const card = sc.card && (() => { const a = Math.round(sc.card.t * fps), d = Math.round((sc.card.dur ?? 2) * fps); return lf >= a && lf < a + d ? <OddsCard L={L} big={sc.card.big} small={sc.card.small} age={lf - a} left={a + d - lf} corner={sc.card.corner} /> : null; })();
  return (
    <AbsoluteFill style={{ opacity }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${L.W} ${L.H}`}>
        {sc.insert ? <g transform={`translate(${shx} ${shy})`}><InsertView L={L} insert={sc.insert} frame={lf} fps={fps} story={story} designs={designs} /></g> : <g transform={camT}>
          <Backdrop L={L} frame={lf} spec={bgSpec} />
          {set.filter((_, i) => !FRONT_PROPS.has(sc.set![i].name))}
          {order.map((c) => {
            const w = world(c), d = D(c.id);
            return <Stickman key={c.id} design={d} pose={c.pose} facing={c.facing} x={w.x} y={w.y} scale={L.scale} expr={c.expr} exprAge={c.exprAge}
              talk={talkOpen(c.id)} frame={lf} emote={c.emote} emoteAge={c.emoteAge} hold={c.hold} holdLabel={c.label} vel={c.vel} look={c.look} />;
          })}
          {set.filter((_, i) => FRONT_PROPS.has(sc.set![i].name))}
          {worldFx}
          <BackdropFront L={L} frame={lf} spec={bgSpec} />
        </g>}
        {sc.fantasy && <FantasyFrame L={L} frame={lf} />}
        {screenFx}
        {card}
        {(story.meta.captions ?? true) && line && <Caption L={L} text={line.text} progress={(lf - line.a) / Math.max(1, line.b - line.a)}
          accent={accentHex(D(line.speaker).accent)} age={lineAge} />}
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
        const nextFade = timed[i + 1]?.sc.transition === "fade";
        return (
          <Sequence key={String(sc.id)} from={a} durationInFrames={n + (nextFade ? XF : 0)}>
            <SceneView story={story} sc={sc} L={L} designs={designs} fadeIn={i > 0 && sc.transition === "fade"} n={n} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
export const storyFrames = (story: Story) => { const t = timeStory(story); return t[t.length - 1].a + t[t.length - 1].n; };
