import React from "react";
import { Easing } from "remotion";
import { Actor, GOLD, H, INK, ORANGE, PAPER, RED, Rain, SceneProps, Slam, Stamp, Svg, Vignette, W, lerp, pop, ramp, rnd, shake } from "./kit";
import { CAST } from "../../stickman/cast";
import { solve } from "../../stickman/rig";
import { STAND } from "../../stickman/poses";

const G = 880; // ground line
const K = { stroke: INK, strokeWidth: 10, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Txt: React.FC<{ x: number; y: number; size: number; fill?: string; children: React.ReactNode; font?: string; rot?: number; sw?: number }> = ({ x, y, size, fill = INK, children, font = "Koulen", rot = 0, sw = 0 }) =>
  <text x={x} y={y} textAnchor="middle" fontFamily={font} fontSize={size} fill={fill} stroke={sw ? INK : "none"} strokeWidth={sw} paintOrder="stroke" strokeLinejoin="round" transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{children}</text>;
const Sky: React.FC<{ a: string; b: string; id: string; h?: number }> = ({ a, b, id, h = G }) => <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs><rect width={W} height={h} fill={`url(#${id})`} /></>;
const REX = CAST.rex, DOT = CAST.dot, BO = CAST.bo;

// ── 2. "If only…": three daydreams, then the others on the podium ────────────
export const Ifs: React.FC<SceneProps> = ({ s, at, end }) => {
  const win = at("b5"), gone = ramp(s, win - 0.25, win + 0.2), rise = ramp(s, win + 0.1, win + 1.1, Easing.out(Easing.back(1.2)));
  const cloud = (x: number, y: number, k: number, t: number, i: number, body: React.ReactNode) => {
    const p = pop(s, t, 0.4) * (1 - gone); if (p <= 0) return null;
    return <g key={i}>{[0.25, 0.5, 0.75].map((q, j) => <circle key={j} cx={lerp(480, x, q * 0.62)} cy={lerp(400, y, q * 0.62) - 10} r={(9 + j * 7) * p} fill={PAPER} stroke={INK} strokeWidth={7} />)}
      <g transform={`translate(${x} ${y + Math.sin(s * 1.3 + i * 2) * 9}) scale(${k * p})`}>
        <path d="M -190 90 Q -270 80 -250 0 Q -270 -90 -170 -100 Q -120 -180 -20 -150 Q 60 -200 140 -140 Q 240 -140 235 -50 Q 290 30 215 80 Q 170 150 70 120 Q -10 165 -80 122 Q -150 150 -190 90 Z" fill={PAPER} {...K} />{body}</g></g>;
  };
  return <><Svg>
    <Sky id="ifsky" a="#7f86b3" b="#cfc3d6" />
    <path d={`M 0 ${G} L 0 700 Q 300 600 620 690 Q 1000 560 1340 680 Q 1650 590 1920 690 L 1920 ${G} Z`} fill="#a59fc2" />
    <rect y={G} width={W} height={H - G} fill="#6b648c" />
    {/* podium with the others */}
    <g transform={`translate(1290 ${G + (1 - rise) * 760})`} opacity={rise > 0 ? 1 : 0}>
      <g opacity={0.55}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 -330 L -70 -1300 L 70 -1300 Z" fill={GOLD} opacity={0.45} transform={`rotate(${i * 30 + s * 8} 0 -330)`} />)}</g>
      <Actor s={s} who={DOT} x={-265} y={-130} k={0.62} beats={[{ t: 0, pose: "happy", face: "joy", f: 1 }]} />
      <Actor s={s} who={REX} x={0} y={-220} k={0.62} beats={[{ t: 0, pose: "cheer", face: "laugh", f: 1 }]} />
      <Actor s={s} who={BO} x={265} y={-90} k={0.62} beats={[{ t: 0, pose: "fistPump", face: "joy", f: -1 }]} />
      <path d="M -400 0 L -400 -130 L -132 -130 L -132 0 Z" fill="#e8e2f0" {...K} /><path d="M -132 0 L -132 -220 L 132 -220 L 132 0 Z" fill={GOLD} {...K} /><path d="M 132 0 L 132 -90 L 400 -90 L 400 0 Z" fill="#e2b48f" {...K} />
      <Txt x={-266} y={-22} size={110}>២</Txt><Txt x={0} y={-60} size={130}>១</Txt><Txt x={266} y={-6} size={90}>៣</Txt>
      {s > win && Array.from({ length: 34 }, (_, i) => <rect key={i} x={(rnd(i) - 0.5) * 1000 + Math.sin(s * 3 + i) * 20} y={-880 + ((rnd(i, 2) + s * 0.22) % 1) * 870} width={16} height={24} rx={4} fill={[RED, GOLD, "#17b3a3", "#7b5cff"][i % 4]} transform={`rotate(${(s * 200 + i * 40) % 360} ${(rnd(i) - 0.5) * 1000} ${-880 + ((rnd(i, 2) + s * 0.22) % 1) * 870})`} />)}
    </g>
    {cloud(850, 200, 0.98, at("b2") + 0.2, 0, <g>
      <path d="M -140 60 L -140 -40 L -60 -110 L 20 -40 L 20 60 Z" fill="#ffd9a0" {...K} /><rect x={-88} y={-15} width={54} height={75} fill={ORANGE} {...K} strokeWidth={8} />
      <Actor s={s} who={REX} x={72} y={62} k={0.24} beats={[{ t: 0, pose: "happy", face: "joy", f: 1 }]} /><Actor s={s} who={BO} x={122} y={62} k={0.17} beats={[{ t: 0, pose: "happy", face: "joy" }]} /><Actor s={s} who={DOT} x={172} y={62} k={0.23} beats={[{ t: 0, pose: "happy", face: "joy", f: -1 }]} /></g>)}
    {cloud(1370, 350, 1.02, at("b3") + 0.2, 1, <g>
      {[-125, 0, 125].map((x, i) => { const o = ramp(s, at("b3") + 0.6 + i * 0.25, at("b3") + 1 + i * 0.25); return <g key={i} transform={`translate(${x} 70)`}><rect x={-46} y={-150} width={92} height={150} fill="#ffe9a8" {...K} strokeWidth={9} /><path d={`M -46 -150 L ${lerp(46, -16, o)} ${lerp(-150, -170, o)} L ${lerp(46, -16, o)} ${lerp(0, 18, o)} L -46 0 Z`} fill={["#17b3a3", ORANGE, "#7b5cff"][i]} {...K} strokeWidth={9} /></g>; })}</g>)}
    {cloud(870, 610, 0.92, at("b4") + 0.2, 2, <g>
      <path d="M -190 70 Q -40 60 40 -10 Q 90 -60 200 -70 L 210 30 Q 100 40 30 80 Z" fill="#b9dcc0" {...K} strokeWidth={8} /><circle cx={165} cy={-112} r={34} fill={GOLD} {...K} strokeWidth={8} />
      <g transform={`translate(${-110 + ((s * 60) % 150)} 0)`}><Actor s={s} x={0} y={52 - 0.35 * ((s * 60) % 150)} k={0.24} beats={[{ t: 0, face: "joy", f: 1 }]} move={{ kind: "walk", dist: s * 60 }} /></g></g>)}
    <Actor s={s} x={400} y={G + 20} k={0.92} beats={[{ t: 0, pose: "stand", face: "sad", f: 1 }, { t: at("b1") + 0.3, pose: "talk", face: "neutral" }, { t: at("b2"), pose: "think", face: "thinking", look: [6, -8] },
      { t: at("b3") + 0.2, pose: "love", face: "love", look: [8, -5] }, { t: at("b4") + 0.2, pose: "shrug", face: "worried", look: [7, -3] }, { t: win + 0.5, pose: "handsBack", face: "sad", look: [8, -4] }, { t: end("b5") - 0.6, pose: "sad", face: "sad", emote: null }]} />
  </Svg><Vignette /></>;
};

// ── 3 + 4. Blaming everything, then: what did it change? ─────────────────────
const Icon: React.FC<{ i: number; s: number }> = ({ i, s }) => [
  <g key={0}><path d="M -68 40 L -68 -14 L 0 -66 L 68 -14 L 68 40 Z" fill="#ffd9a0" {...K} /><path d="M 0 30 C -44 0 -22 -34 0 -12 C 22 -34 44 0 0 30 Z" fill={RED} /></g>,
  <g key={1}>{[-32, 32].map((x, j) => <g key={j}><path d={`M ${x - 36} 46 Q ${x - 34} -2 ${x} -2 Q ${x + 34} -2 ${x + 36} 46 Z`} fill={j ? "#17b3a3" : "#7b5cff"} {...K} strokeWidth={8} /><circle cx={x} cy={-32} r={25} fill={PAPER} {...K} strokeWidth={8} /></g>)}</g>,
  <g key={2}><path d="M -72 46 L -72 -10 L -26 -10 L -26 46 M -26 46 L -26 -66 L 24 -66 L 24 46 M 24 46 L 24 -28 L 72 -28 L 72 46 Z" fill="#a9c0d8" {...K} strokeWidth={8} /><path d="M -10 -44 v 10 M 8 -44 v 10 M -10 -16 v 10 M 8 -16 v 10 M 48 -8 v 10 M -50 10 v 10" {...K} strokeWidth={8} /></g>,
  <g key={3}><path d="M -70 -60 L -70 46 L 72 46" fill="none" {...K} strokeWidth={8} /><path d="M -56 -44 L -20 -14 L 6 -26 L 58 26 M 58 -4 L 58 26 L 28 26" fill="none" {...K} stroke={RED} strokeWidth={13} /></g>,
  <g key={4}><path d="M 0 -72 L 18 -24 L 68 -22 L 28 8 L 42 58 L 0 30 L -42 58 L -28 8 L -68 -22 L -18 -24 Z" fill={GOLD} {...K} transform={`rotate(${Math.sin(s * 2) * 10})`} /></g>,
][i];
const ITEMS: { x: number; y: number; id: string; label: string }[] = [
  { x: 330, y: 560, id: "c2", label: "គ្រួសារ" }, { x: 500, y: 215, id: "c3", label: "មិត្តភក្តិ" }, { x: 960, y: 125, id: "c4", label: "សង្គម" }, { x: 1420, y: 215, id: "c5", label: "សេដ្ឋកិច្ច" }, { x: 1590, y: 560, id: "c6", label: "វាសនា" }];
export const Blame: React.FC<SceneProps> = ({ s, at, end }) => {
  const c1 = at("c1"), q = at("d1"), ask = at("d2"), HX = 960, k = 0.86, sh = [HX, G + 20 - 390 * k];
  // his pointing arm really aims at the thing he blames
  let cur = -1; ITEMS.forEach((it, i) => { if (s >= at(it.id) + (i === 0 ? 0.6 : 0)) cur = i; });
  const tm = (i: number) => at(ITEMS[i].id) + (i === 0 ? 0.6 : 0);
  const aim = cur >= 0 && s < q; const it = ITEMS[Math.max(0, cur)];
  const ang = (Math.atan2(Math.abs(it.x - HX), it.y - sh[1]) * 180) / Math.PI, f = it.x >= HX ? 1 : -1;
  const kick = aim ? ramp(s, tm(cur), tm(cur) + 0.16, Easing.out(Easing.back(2))) : 0;
  const pose = aim ? { ...STAND, lean: 4, head: ang > 110 ? -10 : 0, armF: [lerp(20, Math.min(ang, 150), kick), 0] as [number, number], armB: [-26, 40] as [number, number], legF: [15, 0] as [number, number], legB: [-15, 0] as [number, number], turn: it.x === HX ? 0.3 : 0.7 } : undefined;
  const [dx, dy] = aim ? shake(s, tm(cur), 7) : [0, 0];
  const cold = ramp(s, q, ask), zoom = 1 + 0.1 * ramp(s, q, ask + 1.5);
  return <><Svg>
    <g transform={`translate(${W / 2 + dx} ${620 + dy}) scale(${zoom}) translate(${-W / 2} -620)`}>
      <Sky id="blsky" a="#e8a27c" b="#f6d9b4" /><g opacity={cold}><Sky id="blsky2" a="#8f93b4" b="#c9c6d6" /></g>
      <rect y={G - 20} width={W} height={400} fill="#a2705f" /><rect y={G - 20} width={W} height={400} fill="#6f6a8a" opacity={cold} />
      {!cold && aim && <g opacity={0.22}>{Array.from({ length: 16 }, (_, i) => <path key={i} d="M 0 0 L -60 -1500 L 60 -1500 Z" fill={RED} transform={`translate(${HX} 520) rotate(${i * 22.5 + s * 6})`} />)}</g>}
      {ITEMS.map((o, i) => {
        // faint question discs circle him first, then each gets its name
        const p = pop(s, c1 + 0.5 + i * 0.22), named = ramp(s, tm(i), tm(i) + 0.15), hitK = named ? 1 + 0.25 * Math.max(0, 1 - (s - tm(i)) / 0.35) : 0.8;
        if (p <= 0) return null;
        const ft = Math.max(0, s - q - 0.25 - i * 0.13), land = G + 60 - 112 * 0.8 + (i % 2) * 26, y = Math.min(land, o.y + 1500 * ft * ft), fallen = ft > 0 ? (y - o.y) / (land - o.y) : 0;
        const flo = fallen ? 0 : Math.sin(s * 1.5 + i) * 7;
        return <g key={i} transform={`translate(${o.x + (o.x < HX ? -40 : o.x > HX ? 40 : -230) * fallen} ${y + flo}) rotate(${fallen * (i % 2 ? 24 : -28)}) scale(${p * hitK * lerp(1, 0.8, fallen)})`} opacity={lerp(1, 0.75, cold)}>
          <circle r={112} fill={PAPER} {...K} stroke={named > 0.5 && !fallen ? RED : INK} strokeWidth={12} />
          {named > 0.5 ? <Icon i={i} s={s} /> : <Txt x={0} y={42} size={120} font="Nunito">?</Txt>}
          {named > 0.5 && <g opacity={1 - Math.min(1, fallen * 3)}><Txt x={0} y={172} size={66} fill={PAPER} sw={14}>{o.label}</Txt></g>}
        </g>;
      })}
      <Actor s={s} x={HX} y={G + 20} k={k} pose={pose} beats={[{ t: 0, pose: "armsCrossed", face: "angry", f: 1 }, { t: c1 + 0.5, pose: "angry", face: "angry" },
        ...ITEMS.map((o, i) => ({ t: tm(i), pose: "point", face: "angry" as const, f: (o.x >= HX ? 1 : -1) as 1 | -1, emote: i === 4 ? "anger" as const : undefined })),
        { t: q, pose: "front", face: "worried", emote: null, f: 1, look: [0, 7] }, { t: ask, pose: "shrug", face: "sad" }, { t: ask + 1.6, pose: "sad", face: "sad" }]} />
    </g>
  </Svg><Vignette o={0.3 + 0.2 * cold} />
    <Slam s={s} t={ask} y={215} size={170}>បានផ្លាស់ប្តូរអ្វីខ្លះ?</Slam></>;
};

// ── 5. Relief on the platform while the train called "Opportunity" leaves ────
export const Train: React.FC<SceneProps> = ({ s, at, end }) => {
  const go = at("e4"), sp = Math.max(0, s - go - 0.15), off = 130 * sp * sp + 60 * sp, inn = (1 - ramp(s, -0.4, 1.7, Easing.out(Easing.cubic))) * -2300;
  const run0 = go + 1.0, stop = Math.max(run0 + 1.9, at("e5") + 0.7), rx = lerp(640, 1370, ramp(s, run0, stop, Easing.inOut(Easing.quad))), running = s > run0 && s < stop, x0 = inn + off, dim = ramp(s, go + 1.5, go + 4.2);
  const door = 1 - ramp(s, go - 0.1, go + 0.25);
  return <><Svg>
    <Sky id="trsky" a="#5e78a8" b="#f3c9a4" />
    <path d={`M 0 ${G} L 0 560 L 140 560 L 140 470 L 290 470 L 290 600 L 470 600 L 470 520 L 610 520 L 610 640 L 860 640 L 860 500 L 990 500 L 990 590 L 1200 590 L 1200 450 L 1330 450 L 1330 620 L 1560 620 L 1560 530 L 1720 530 L 1720 600 L 1920 600 L 1920 ${G} Z`} fill="#8d8bb0" opacity={0.7} />
    <rect y={760} width={W} height={60} fill="#4c4a66" /><path d="M 0 772 H 1920" stroke="#b9b6cc" strokeWidth={8} />
    <g transform={`translate(${x0} ${running || off ? Math.sin(s * 40) * 1.5 : 0})`}>
      {[-1130, 60, 1250].map((x, c) => <g key={c} transform={`translate(${x} 0)`}>
        <path d={c === 2 ? "M 0 270 L 930 270 Q 1110 290 1150 520 L 1150 750 L 0 750 Z" : "M 0 270 L 1150 270 L 1150 750 L 0 750 Z"} fill="#17b3a3" {...K} strokeWidth={12} />
        <rect x={0} y={650} width={1150} height={36} fill={PAPER} />
        {[60, 250, 720, 910].map((wx) => <rect key={wx} x={wx} y={360} width={150} height={150} rx={18} fill="#ffe9a8" {...K} />)}
        <rect x={450} y={350} width={220} height={400} fill="#fff1c4" {...K} />
        <rect x={450 - 104 * door} y={350} width={110} height={400} fill="#0f8d81" {...K} /><rect x={560 + 104 * door} y={350} width={110} height={400} fill="#0f8d81" {...K} />
        <rect x={400} y={288} width={320} height={56} rx={10} fill={INK} /><Txt x={560} y={336} size={52} fill={GOLD}>ឱកាស</Txt>
        {[180, 330, 820, 970].map((wx) => <g key={wx}><circle cx={wx} cy={760} r={34} fill="#3a3850" {...K} /><path d="M -20 0 H 20" {...K} stroke="#b9b6cc" transform={`translate(${wx} 760) rotate(${(off + inn) * 1.7})`} /></g>)}
      </g>)}
    </g>
    <rect y={812} width={W} height={300} fill="#c9b7ae" /><rect y={812} width={W} height={22} fill={GOLD} />
    <g transform="translate(400 930)"><path d="M -190 -122 L 190 -122 M -150 -122 V 0 M 150 -122 V 0" {...K} strokeWidth={14} /><rect x={-205} y={-140} width={410} height={30} rx={8} fill="#cd8f5f" {...K} /><rect x={-205} y={-262} width={410} height={62} rx={10} fill="#cd8f5f" {...K} /></g>
    {!running && s < stop && <Actor s={s} x={s < run0 - 0.45 ? 400 : 640} y={930} k={0.92} beats={[{ t: 0, pose: "sitSad", face: "sad", f: 1 }, { t: at("e1") + 1.0, pose: "sit", face: "happy", emote: "music" }, { t: at("e2") + 0.3, pose: "sit", face: "smug", emote: null }, { t: at("e3") + 0.4, pose: "sit", face: "joy", emote: "sparkle" },
      { t: go - 0.05, pose: "sit", face: "neutral", emote: null }, { t: go + 0.2, face: "shocked", emote: "!" }, { t: run0 - 0.45, pose: "shocked" }]} />}
    {running && <Actor s={s} x={rx} y={930} k={0.92} move={{ kind: "run", dist: rx - 640 }} beats={[{ t: 0, face: "scared", f: 1 }]} />}
    {s >= stop && <Actor s={s} x={1370} y={930} k={0.92} beats={[{ t: stop, pose: "reach", face: "shocked", f: 1 }, { t: stop + 1.1, pose: "tired", face: "sad", emote: "sweat" }]} />}
    <rect width={W} height={H} fill="#2b2a55" opacity={0.34 * dim} />
  </Svg><Vignette o={0.35} /></>;
};

// ── 6. Chapter card ──────────────────────────────────────────────────────────
export const Three: React.FC<SceneProps> = ({ s, at }) => {
  const t = at("f1"), n = lerp(t, at("f2"), 0.62), [dx, dy] = shake(s, n, 18);
  return <div style={{ position: "absolute", inset: 0, background: "#241d3a", transform: `translate(${dx}px,${dy}px) scale(1.03)` }}>
    <Svg>{Array.from({ length: 26 }, (_, i) => <path key={i} d={`M ${-200 + i * 90} 1200 L ${100 + i * 90} -100`} stroke="#2f2749" strokeWidth={30} />)}
      {s > n && <circle cx={W / 2} cy={665} r={250 * pop(s, n, 0.3)} fill={RED} stroke={PAPER} strokeWidth={12} />}{s > n && <Txt x={W / 2} y={810} size={400 * pop(s, n, 0.3)} fill={PAPER}>៣</Txt>}</Svg>
    <Slam s={s} t={t} y={220} size={180} soft>ភាពឃោរឃៅនៃជីវិត</Slam>
    <Vignette o={0.6} />
  </div>;
};

const Num: React.FC<{ s: number; n: string; x: number; y?: number }> = ({ s, n, x, y = 175 }) => <g transform={`translate(${x} ${y}) scale(${pop(s, 0.15, 0.35)})`}><circle r={92} fill={RED} stroke={PAPER} strokeWidth={10} /><Txt x={0} y={50} size={140} fill={PAPER}>{n}</Txt></g>;

// ── 7a. Lazy: days fly past the window, the cobweb grows, he does not move ───
export const Lazy: React.FC<SceneProps> = ({ s, at, dur }) => {
  const v = lerp(at("g2"), at("g2") + 1, 0.3), [dx, dy] = shake(s, v, 16), d = s * 1.15, day = (Math.sin(d * Math.PI * 2 - 0.6) + 1) / 2, web = ramp(s, 0.3, dur * 0.8, Easing.linear);
  const sun = d % 1;
  return <><Svg><g transform={`translate(${dx} ${dy})`}>
    <rect x={-40} y={-40} width={2000} height={940} fill="#b8a2b4" /><rect x={-40} y={G} width={2000} height={260} fill="#7d6478" />
    <defs><clipPath id="win"><rect x={1290} y={150} width={400} height={340} rx={10} /></clipPath></defs>
    <g clipPath="url(#win)"><rect x={1290} y={150} width={400} height={340} fill="#33396b" /><rect x={1290} y={150} width={400} height={340} fill="#a9dcf0" opacity={day} />
      <circle cx={1250 + sun * 480} cy={430 - Math.sin(sun * Math.PI) * 210} r={46} fill={day > 0.5 ? GOLD : PAPER} /><path d="M 1290 490 L 1290 440 Q 1400 390 1500 435 Q 1600 400 1690 440 L 1690 490 Z" fill="#6f8f86" /></g>
    <rect x={1290} y={150} width={400} height={340} rx={10} fill="none" stroke={PAPER} strokeWidth={24} /><path d="M 1490 150 V 490 M 1290 320 H 1690" stroke={PAPER} strokeWidth={12} />
    <g transform="translate(1140 270)"><circle r={92} fill={PAPER} {...K} strokeWidth={12} /><path d="M 0 0 V -62" {...K} transform={`rotate(${s * 1400})`} /><path d="M 0 0 V -40" {...K} strokeWidth={14} transform={`rotate(${s * 118})`} /></g>
    {/* sofa */}
    <g transform={`translate(780 ${G + 40})`}><rect x={-520} y={-330} width={1040} height={230} rx={50} fill="#5b76a8" {...K} strokeWidth={12} /><rect x={-500} y={-190} width={1000} height={140} rx={30} fill="#7390c4" {...K} strokeWidth={12} /><path d="M -440 -50 V 0 M 440 -50 V 0" {...K} strokeWidth={22} /></g>
    <Actor s={s} x={850} y={735} k={0.92} shadow={false} beats={[{ t: 0, pose: "flop", face: "sleepy", f: 1, emote: "zzz" }, { t: v + 0.1, face: "shocked", emote: "!" }]} />
    <g transform={`translate(780 ${G + 40})`}><rect x={-585} y={-250} width={120} height={215} rx={44} fill="#5b76a8" {...K} strokeWidth={12} /><rect x={465} y={-250} width={120} height={215} rx={44} fill="#5b76a8" {...K} strokeWidth={12} /></g>
    {/* cobweb from sofa arm to floor + dust */}
    <g fill="none" stroke={PAPER} strokeWidth={5} opacity={0.9}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M 1245 690 L ${1245 + (330 - i * 62) * web} ${690 + i * 56 * web}`} />)}{[0.35, 0.6, 0.85].map((r) => <path key={r} opacity={web > r ? 1 : 0} d={[0, 1, 2, 3, 4].map((i) => `${i ? "L" : "M"} ${1245 + (330 - i * 62) * r} ${690 + i * 56 * r}`).join(" ")} />)}</g>
    <Num s={s} n="១" x={190} />
  </g></Svg><Vignette /><Stamp s={s} t={v} x={630} y={330} size={108} text="កំហុសរបស់អ្នក" /></>;
};

// ── 7b. Unhappy: the private rain cloud is on a string, and he holds it ──────
export const Sad: React.FC<SceneProps> = ({ s, at }) => {
  const v = lerp(at("h2"), at("h2") + 1, 0.3), see = at("h2") - 0.15, z = lerp(1, 1.12, ramp(s, see - 0.1, see + 0.3)), x = lerp(180, 700, ramp(s, 0, see - 0.4, Easing.linear)), walk = s < see - 0.4, y = G + 20;
  const hold = { ...STAND, armF: [70, 70] as [number, number], armB: [-12, 8] as [number, number], head: -4, turn: 0.4 }, hand = solve(hold, 1).handF, hx = x + hand[0] * 0.9, hy = y + hand[1] * 0.9, cx = x + 10 + Math.sin(s * 1.4) * 10, cy = 215;
  return <><Svg><g transform={`translate(${W / 2} 600) scale(${z}) translate(${-W / 2} -600)`}>
    <Sky id="sdsky" a="#7cc4e8" b="#fdeebf" /><circle cx={1290} cy={190} r={100} fill="#fff3b8" /><circle cx={1290} cy={190} r={155} fill="#fff3b8" opacity={0.35} />
    <path d={`M 0 ${G} L 0 680 Q 480 540 960 690 Q 1450 560 1920 670 L 1920 ${G} Z`} fill="#a8cf9a" /><rect y={G - 30} width={W} height={400} fill="#7fb277" />
    {[1080, 1800].map((tx, i) => <g key={i} transform={`translate(${tx} ${G - 10})`}><path d="M 0 0 V -230" {...K} stroke="#8a5f45" strokeWidth={34} /><circle cy={-330} r={140} fill="#5fa568" /><circle cx={-70} cy={-270} r={90} fill="#5fa568" /></g>)}
    <Actor s={s} who={DOT} x={1340} y={G + 10} k={0.72} beats={[{ t: 0, pose: "laugh", face: "laugh", f: 1 }]} /><Actor s={s} who={BO} x={1560} y={G + 10} k={0.72} beats={[{ t: 0, pose: "cheer", face: "joy", f: -1 }]} />
    <ellipse cx={x} cy={y + 6} rx={170} ry={22} fill="#4b7f86" opacity={0.6} /><Rain s={s} x={cx - 180} y={cy + 60} w={360} h={y - cy - 70} n={34} o={0.95} />
    <Actor s={s} x={x} y={y} k={0.9} move={walk ? { kind: "walk", dist: x } : null} pose={walk ? undefined : hold} beats={[{ t: 0, face: "sad", f: 1 }, { t: see, face: "shocked", look: [9, 2], emote: "!" }, { t: v + 0.5, face: "embarrassed" }]} />
    {!walk && <path d={`M ${hx} ${hy} Q ${hx + 60} ${hy - 160} ${cx + 60} ${cy + 60}`} fill="none" stroke={RED} strokeWidth={9} />}
    {!walk && <circle cx={hx} cy={hy} r={lerp(150, 46, ramp(s, see, see + 0.35))} fill="none" stroke={RED} strokeWidth={10} opacity={ramp(s, see, see + 0.1)} />}
    <path d="M -190 70 Q -260 50 -220 -20 Q -200 -90 -110 -70 Q -60 -140 30 -100 Q 120 -130 150 -50 Q 240 -40 215 40 Q 200 80 150 72 Z" fill="#6c7090" {...K} strokeWidth={12} transform={`translate(${cx} ${cy})`} />
  </g><Num s={s} n="២" x={1730} y={175} /></Svg><Vignette o={0.25} /><Stamp s={s} t={v} x={1240} y={330} rot={4} text="កំហុសរបស់អ្នក" /></>;
};

// ── 7c. Later: every torn page says "tomorrow" while the work pile grows ─────
export const Later: React.FC<SceneProps> = ({ s, at }) => {
  const v = lerp(at("i2"), at("i2") + 1, 0.5), t0 = 0.7, step = 0.52, end = at("i2") - 0.1, n = Math.max(0, Math.min((end - t0) / step, (s - t0) / step)), whole = Math.floor(n), q = n - whole;
  const [dx, dy] = shake(s, v, 18), sheets = Math.min(15, 3 + Math.floor(n * 1.7)), fall = ramp(s, v - 0.1, v + 0.55, Easing.in(Easing.quad)), wob = Math.sin(s * 5) * Math.min(3, n * 0.4);
  const page = (o = 1, tf = "") => <g transform={tf} opacity={o}><rect x={-150} y={-110} width={300} height={250} rx={8} fill={PAPER} {...K} /><Txt x={0} y={66} size={128} fill={RED}>ស្អែក</Txt></g>;
  return <><Svg><g transform={`translate(${dx} ${dy})`}>
    <rect x={-40} y={-40} width={2000} height={960} fill="#8fa9ad" /><rect x={-40} y={G} width={2000} height={260} fill="#5d6f7a" />
    <g transform="translate(560 300)">{page()}<rect x={-170} y={-165} width={340} height={70} rx={14} fill={RED} {...K} strokeWidth={12} /><path d="M -90 -190 V -140 M 90 -190 V -140" {...K} strokeWidth={16} />
      {q > 0 && n < (end - t0) / step && page(1 - q * 0.7, `translate(${-q * 330} ${q * q * 560}) rotate(${-q * 75})`)}</g>
    {Array.from({ length: Math.min(whole, 7) }, (_, i) => <g key={i} transform={`translate(${100 + rnd(i, 7) * 260} ${G + 70 + rnd(i, 8) * 40}) rotate(${(rnd(i, 9) - 0.5) * 50}) scale(.42 .28)`}>{page()}</g>)}
    {/* desk */}
    <g transform={`translate(1290 ${G + 40})`}><path d="M -390 -230 V 0 M 390 -230 V 0" {...K} strokeWidth={24} /></g>
    <Actor s={s} x={760} y={G + 40} k={0.92} hold={s < v ? "phone" : undefined} beats={[{ t: 0, pose: "phone", face: "happy", f: 1 }, { t: at("i1") + 1.6, face: "laugh" }, { t: at("i2") - 0.1, pose: "stand", face: "worried", look: [9, -6] }, { t: v, pose: "scared", face: "scared", f: -1 }]} />
    <g transform={`translate(1290 ${G + 40})`}><rect x={-430} y={-262} width={860} height={44} rx={10} fill="#cd8f5f" {...K} strokeWidth={12} />
      {Array.from({ length: sheets }, (_, i) => { const y = -290 - i * 42, x = (rnd(i, 3) - 0.5) * 50 + wob * i * 0.6, a = pop(s, i < 3 ? 0 : t0 + ((i - 3) / 1.7) * step, 0.25);
        return <g key={i} transform={`translate(${x - fall * (120 + i * 46)} ${lerp(y, -20 - (i % 4) * 34, fall * Math.min(1, i / 5))}) rotate(${(rnd(i, 5) - 0.5) * 6 - fall * (rnd(i, 6) * 70)}) scale(${a})`}><rect x={-150} y={-19} width={300} height={40} rx={6} fill={[PAPER, "#ffe2a6", "#cfe3f2"][i % 3]} {...K} strokeWidth={8} /><path d="M -110 1 H 40" stroke="#9a96a3" strokeWidth={6} /></g>; })}</g>
    <Num s={s} n="៣" x={190} />
  </g></Svg><Vignette /><Stamp s={s} t={v} x={1250} y={250} rot={-4} text="កំហុសរបស់អ្នក" size={128} /></>;
};
