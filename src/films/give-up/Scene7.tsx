import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Design } from "../../stickman/cast";
import { STRIDE, walkPose } from "../../stickman/poses";
import { blend, Pose } from "../../stickman/rig";
import { INK } from "../../stickman/theme";
import { ALEX, Alex, handAt, officeWear, risePose, SHIRT, sitPose, SLEEPWEAR, SmallPen } from "./alex";
import { Bedroom, BlanketFront, Camera, RoomProps, SideLaptop } from "./Bedroom";
import { ClosedNotebook, DeskTop, NB, nb, Notebook, PageInk, PagesFilling, Pen, WritingArm, Written } from "./CloseUps";
import { Alarm } from "./Commute";
import { Drawer } from "./Drawer";
import { Office } from "./Office";
import { Play, Shot } from "./play";
import { DustOn, FADED, LAST, Propped } from "./Scene5";
import { TheEnd } from "./Scene6";
import { Compose, Cursor, Laptop, move, T } from "./Screens";
import { clamp, ease, HAND, keys, lerp, lin, mixHex, Pt, reach, rnd } from "./util";

// SCENE 7: A SECOND CHANCE. 90 s at 30 fps, 72 bpm: 100 frames = one bar. The colour comes back, a little at a time.
const TOP = -205, PALE = "#dfe3ea";
const breathe = (f: number, k = 1) => k * Math.sin(f * 0.07);
/** The old hoodie: t = 0 washed out, 1 = the blue it was when he was young. */
const hoodie = (t: number): Design => ({ ...ALEX, accent: mixHex(FADED, SHIRT, t) });
export const Room: React.FC<RoomProps & { propped?: boolean }> = ({ children, propped = true, ...p }) => <Bedroom cover={false} papers={0} pages={0} notebook={false} stories={false} manuscripts={0} lamp={0} moon={0.8} morning={0.9} minutes={430} {...p}>{propped && <Propped />}{children}</Bedroom>;
/** The notebook in front of him on the desk, side-on. shut 0…1 folds the far half over. */
export const DeskNote: React.FC<{ shut?: number }> = ({ shut = 0 }) => <g stroke={INK} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(178 ${TOP - 9}) rotate(${-180 * shut}) translate(-178 ${-(TOP - 9)})`}><path d={`M 178 ${TOP - 9} H 236 V ${TOP - 15} Q 206 ${TOP - 27} 178 ${TOP - 13} Z`} fill="#fffaf0" strokeWidth={4} /><path d={`M 178 ${TOP - 6} H 238`} strokeWidth={12} /><path d={`M 180 ${TOP - 6} H 236`} stroke="#c4553f" strokeWidth={5} /></g><path d={`M 120 ${TOP - 9} V ${TOP - 15} Q 150 ${TOP - 27} 178 ${TOP - 13} V ${TOP - 9} Z`} fill="#fffaf0" strokeWidth={4} /><path d={`M 118 ${TOP - 6} H 178`} strokeWidth={12} /><path d={`M 120 ${TOP - 6} H 178`} stroke="#c4553f" strokeWidth={5} /></g>;
/** Finished pages. Coloured tabs mark the chapters. */
const Stack: React.FC<{ n: number; x?: number }> = ({ n, x = 252 }) => <g>{Array.from({ length: Math.ceil(n) }, (_, i) => { const k = clamp(n - i), y = TOP - 9 - i * 5 - 60 * (1 - k); return <g key={i} opacity={k} transform={`translate(${(rnd(i) - 0.5) * 7 - 60 * (1 - k)} ${y})`}><rect x={x} width={104} height={5} fill={i % 2 ? "#fffaf0" : "#e8dfcc"} stroke={INK} strokeWidth={2} />{i % 7 === 6 && <rect x={x + 96} y={-2} width={20} height={8} rx={2} fill={["#d9705a", "#e8b65a", "#7da892", "#6f8fc4"][Math.floor(i / 7) % 4]} stroke={INK} strokeWidth={2.5} />}</g>; })}</g>;
const pen = (f: number, sp = 2): Pt => { const p = (f * sp * 0.022) % 1, k = p > 0.86 ? 1 - (p - 0.86) / 0.14 : p / 0.86; return [lerp(136, 184, k), -240 + 3.5 * Math.sin(f * 1.5)]; };
/** Alex writing by hand at the desk. */
export const Writer: React.FC<{ f: number; d: Design; expr: React.ComponentProps<typeof Alex>["expr"]; sp?: number; lean?: number }> = ({ f, d, expr, sp = 2, lean = 11 }) => { const p = sitPose({ lean: lean + 1.6 * Math.sin(f * 0.13), head: 9 + 2.5 * Math.sin(f * 0.13 + 1), f: pen(f, sp), b: [100, -222] }), h = handAt(p, 0); return <g><Alex design={d} pose={p} x={0} expr={expr} frame={f} look={[3, 5]} /><SmallPen x={h[0]} y={h[1]} a={5 * Math.sin(f * 1.5)} /></g>; };

// ── early morning ──
const LIE: Pose = { lean: -86, head: -4, armF: [10, 20], armB: [4, 24], legF: [88, 0], legB: [86, 0], turn: 0.72 };
const Dawn: React.FC<{ f: number }> = ({ f }) => <Camera cx={keys(f, [[0, -250], [130, -470]])} cy={keys(f, [[0, -560], [130, -430]])} z={keys(f, [[0, 1.12], [130, 1.3]])}><Room f={f} morning={lerp(0.12, 0.9, ease(f, 0, 125))} minutes={418}><Alex design={SLEEPWEAR} pose={{ ...LIE, squash: 1 + 0.01 * breathe(f) }} x={-700} y={-150} expr="sleepy" frame={10} /><BlanketFront off={0} /><path d="M -345 -900 H 5 L -330 40 H -1080 Z" fill="#ffe3a0" opacity={0.26 * ease(f, 30, 125)} /></Room></Camera>;
const Wakes: React.FC<{ f: number }> = ({ f }) => {
  const up = ease(f, 14, 52), p: Pose = { ...LIE, lean: lerp(-86, 6, up), head: lerp(-4, 8, up), armF: [lerp(10, 24, up), 20], armB: [lerp(4, 18, up), 24] };
  return <Camera cx={-660} cy={-330} z={lerp(1.62, 1.7, f / 90)}><Room f={f} minutes={421}><Alex design={SLEEPWEAR} pose={p} x={-700} y={-150} expr={f < 62 ? "sleepy" : "neutral"} frame={f + 14} look={[lerp(3, 5, ease(f, 64, 76)), 2]} /><BlanketFront off={up} /><path d="M -345 -900 H 5 L -330 40 H -1080 Z" fill="#ffe3a0" opacity={0.26} /></Room></Camera>;
};
/** On the edge of the bed. Something makes him look across at the drawer. */
const Edge: React.FC<{ f: number }> = ({ f }) => {
  const rub = ease(f, 6, 18) * (1 - ease(f, 44, 56)), look = ease(f, 66, 84), b: Pose = { lean: 13 + 5 * rub - 7 * look + breathe(f), head: 20 + 8 * rub - 21 * look, armF: [0, 0], armB: [0, 0], legF: [84, 80], legB: [76, 74], turn: 0.72 };
  const pose: Pose = { ...b, armF: reach(b, 1, lerp(92, 66, rub), lerp(-150, -388 + 7 * Math.sin(f * 0.75), rub)), armB: reach(b, 1, 70, -146) };
  return <Camera cx={keys(f, [[0, -470], [72, -450], [150, -20]])} cy={keys(f, [[0, -300], [72, -300], [150, -330]])} z={keys(f, [[0, 1.75], [72, 1.7], [150, 1.06]])}><Room f={f + 100} minutes={424}><Alex design={SLEEPWEAR} pose={pose} x={-590} y={16} expr={f < 58 ? "sleepy" : "neutral"} frame={f < 58 ? 10 : f - 50} look={[lerp(2, 6, look), lerp(6, 2, look)]} /></Room></Camera>;
};
/** The sun finds it first. */
const SunDrawer: React.FC<{ f: number }> = ({ f }) => <Camera cx={525} cy={-150} z={lerp(3.7, 4.5, ease(f, 0, 90))}><Room f={f + 270}><clipPath id="unit"><rect x={430} y={-179} width={190} height={179} /></clipPath><mask id="beam"><rect x={400} y={-200} width={260} height={240} fill="#fff" /><path transform={`translate(${lerp(-230, 0, ease(f, 4, 62))} 0)`} d="M 440 -190 H 580 L 622 10 H 482 Z" fill="#000" /></mask><g clipPath="url(#unit)"><rect x={420} y={-190} width={210} height={200} fill="#3d375c" opacity={0.46} mask="url(#beam)" /><path transform={`translate(${lerp(-230, 0, ease(f, 4, 62))} 0)`} d="M 440 -190 H 580 L 622 10 H 482 Z" fill="#ffe08f" opacity={0.16} /></g></Room></Camera>;
const Opens: React.FC<{ f: number }> = ({ f }) => {
  const o = ease(f, 24, 70), grab = ease(f, 80, 100), out = ease(f, 106, 150), lifted = f >= 106, D = 250 + 590 * o - 320, bx = 930 + 80 * out, by = D + 6 - 30 * Math.sin(out * 3.14) + 120 * out, kx = 925, ky = 250 + 590 * o + 173;
  const hand: Pt = f < 24 ? [lerp(1500, kx, ease(f, 0, 16)), lerp(1250, ky, ease(f, 0, 16))] : [lerp(kx, bx + 120, grab) + 150 * Math.sin(grab * 3.14), lerp(ky, by + 150, grab)];
  return <g transform={`translate(960 540) scale(${lerp(1, 1.1, f / 160)}) translate(-960 -555)`}><Drawer open={o} papers={1} notebook={lifted ? null : [-30, 6, -4]} dust={0.35}>
    {lifted && <g transform={`translate(${bx} ${by}) rotate(${-4 + 7 * out}) scale(${lerp(0.98, 1.45, out)})`}><ClosedNotebook /><DustOn x={-195} y={-270} w={390} h={540} o={lerp(0.2, 0.42, ease(f, 106, 130))} /><rect x={-199} y={-274} width={398} height={548} rx={16} fill="#b9ad9d" opacity={0.147 * (1 - ease(f, 106, 130))} /><rect x={-199} y={-274} width={398} height={548} rx={16} fill="#1a1210" opacity={0.06 * (1 - ease(f, 106, 130))} /></g>}
    <path d={`M 560 -400 H 1250 L 1560 1500 H 760 Z`} fill="#fff0b8" opacity={0.2 * o} />
    <WritingArm x={hand[0]} y={hand[1]} pen={null} grip={0.6} sleeve={PALE} /></Drawer></g>;
};
/** This time one wipe is enough. */
const OneWipe: React.FC<{ f: number }> = ({ f }) => {
  const k = ease(f, 20, 54), K = 1.6, X = 960, Y = 560, inn = ease(f, 2, 20), off = ease(f, 58, 76), wx = -230 + 470 * k, wy = 40 - 110 * Math.sin(k * 3.14), hx = lerp(lerp(1900, X + wx * K, inn), 1950, off), hy = lerp(lerp(1250, Y + wy * K, inn), 1300, off);
  return <g transform={`translate(960 540) scale(${lerp(1.02, 1.1, f / 90)}) translate(-960 -550)`}><DeskTop day={0.75}><g transform={`translate(${X} ${Y}) rotate(3) scale(${K})`}><ClosedNotebook /><clipPath id="ow"><rect x={-195 + 430 * k} y={-290} width={420} height={580} /></clipPath><g clipPath="url(#ow)"><DustOn x={-195} y={-270} w={390} h={540} o={0.6} /></g></g>
    {Array.from({ length: 34 }, (_, i) => { const t0 = 22 + i, p = (f - t0) / 38, a = ease(t0, 20, 54); if (p <= 0 || p >= 1) return null; return <circle key={i} cx={X + (-230 + 470 * a) * K + (60 + rnd(i) * 260) * p} cy={Y + (rnd(i + 3) - 0.5) * 620 - (30 + rnd(i + 5) * 150) * p} r={5 + 20 * p * rnd(i + 9)} fill="#fff6dd" opacity={0.7 * (1 - p)} />; })}
    <WritingArm x={hx} y={hy} pen={null} grip={0.6} sleeve={PALE} /></DeskTop></g>;
};

// ── the first words are the hardest ──
const AtDesk: React.FC<{ f: number }> = ({ f }) => {
  const o = ease(f, 34, 66), inn = ease(f, 20, 34), back = ease(f, 58, 78), a = ((-90 + 106 * o) * Math.PI) / 180, lid: Pt = [292 + 146 * Math.sin(a), TOP - 15 - 146 * Math.cos(a)];
  const hf: Pt = [lerp(lerp(150, lid[0], inn), 168, back), lerp(lerp(-222, lid[1], inn), -226, back)], p = sitPose({ lean: 7 + 7 * Math.sin(o * 3.14) + breathe(f), head: 8 - 8 * ease(f, 66, 84), f: hf, b: [108, -222] });
  return <Camera cx={keys(f, [[0, 150], [120, 190]])} cy={keys(f, [[0, -500], [120, -400]])} z={keys(f, [[0, 1.08], [120, 1.45]])}><Room f={f + 400} minutes={440} laptop={o} stories screenGlow={0.4 * o}><Alex design={hoodie(0)} pose={p} x={0} expr="neutral" frame={f + 6} look={[4, lerp(5, 1, o)]} /></Room></Camera>;
};
const Blank: React.FC<{ f: number }> = ({ f }) => <Laptop z={lerp(1, 1.16, ease(f, 0, 95))} cy={lerp(540, 470, ease(f, 0, 95))}>
  <rect width={1600} height={850} fill="#e6e9ef" /><rect width={1600} height={96} fill="#4f8fe0" /><T x={60} y={66} s={54} c="#fff">New document</T><rect y={96} width={1600} height={64} fill="#f5f6f9" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={60 + i * 74} y={110} width={52} height={36} rx={8} fill="#d3d9e4" />)}
  <rect x={308} y={206} width={1000} height={800} fill="#000" opacity={0.1} /><rect x={300} y={196} width={1000} height={800} fill="#fff" stroke="#cfd6e2" strokeWidth={4} />{f % 30 < 17 && <path d="M 410 292 V 366" stroke={INK} strokeWidth={7} strokeLinecap="round" />}<T x={1540} y={826} s={34} c="#8a92a3" a="end">0 words</T></Laptop>;

const Y1 = -NB.h / 2 + 100, L1 = { x: 44, y: Y1 + 112, w: 236, size: 42 }, L2 = { x: 44, y: Y1 + 224, w: 372, size: 58 }, TRY = "The next day, he", REAL = "Today, he began.";
const hopP = (p: Pt, q: Pt, k: number, h = 40): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k) - h * Math.sin(k * 3.14)];
const wig = (f: number, k: number): Pt => [4 * Math.sin(f * 1.9), k > 0 && k < 1 ? -13 + 13 * Math.sin(f * 1.27) : 0];
const PageSoFar: React.FC<{ a: number; cross: number; b: number }> = ({ a, cross, b }) => <g><Written id="s7l" text={LAST} x={44} y={Y1} w={474} size={37} k={1} /><Written id="s7a" text={TRY} {...L1} k={a} />{cross > 0 && <path d={`M ${L1.x - 6} ${L1.y - 10} L ${L1.x - 6 + (L1.w + 16) * cross} ${L1.y - 10 - 8 * cross}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />}{b > 0 && <Written id="s7b" text={REAL} {...L2} k={b} />}</g>;
/** Under the line he stopped at, years ago: a few words… then nothing. */
const FirstTry: React.FC<{ f: number }> = ({ f }) => {
  const a = lin(f, 62, 106), rest: Pt = [1640, 700], s = nb([L1.x, L1.y]), e = nb([L1.x + L1.w, L1.y]), w = wig(f, a), p = nb([L1.x + L1.w * a, L1.y]), wait = ease(f, 108, 122);
  const tip: Pt = f < 26 ? hopP([1980, 1040], rest, ease(f, 4, 24), 0) : f < 62 ? hopP(rest, s, ease(f, 30, 60), 50) : f < 107 ? [p[0] + w[0], p[1] + w[1]] : [e[0] + 34 * wait, e[1] - 14 * wait - 9 * Math.max(0, Math.sin((f - 122) * 0.42)) * ease(f, 122, 128)];
  return <g transform={`translate(960 540) scale(${keys(f, [[0, 1], [28, 1.02], [72, 1.6], [170, 1.72]])}) translate(${-keys(f, [[28, 960], [72, 1200]])} ${-keys(f, [[28, 545], [72, 370]])})`}><DeskTop day={0.7}><Notebook left={<PageInk n={1} side={-1} />} right={<PageSoFar a={a} cross={0} b={0} />} />{f < 26 && <Pen x={rest[0]} y={rest[1]} />}<WritingArm x={tip[0]} y={tip[1]} pen={f >= 26 ? "#2f5fb3" : null} sleeve={FADED} /></DeskTop></g>;
};
const Frustrated: React.FC<{ f: number }> = ({ f }) => {
  const down = ease(f, 6, 22), rub = ease(f, 18, 34) * (1 - ease(f, 88, 102)), br = ease(f, 104, 126) * (1 - ease(f, 134, 160)), out = ease(f, 134, 160), done = ease(f, 158, 176);
  const lean = 11 + 9 * rub - 14 * br - 5 * out + 4 * done, head = 12 + 15 * rub - 24 * br - 10 * out + 9 * done, base = sitPose({ lean, head }), W0: Pt = [178, -236], hp: Pt = [104 + 5 * Math.sin(f * 0.42), -424 + 8 * Math.sin(f * 0.42 + 0.7)];
  const hf: Pt = [lerp(lerp(W0[0], 150, down), hp[0], rub), lerp(lerp(W0[1], -224, down), hp[1], rub)], p: Pose = { ...base, squash: 1 + 0.045 * br - 0.012 * out * (1 - done), armF: reach(base, 1, ...hf), armB: reach(base, 1, 104, -222) };
  const shut = (f > 36 && f < 96) || (f > 108 && f < 150);
  return <Camera cx={keys(f, [[0, 150], [40, 105], [190, 125]])} cy={-345} z={keys(f, [[0, 1.9], [60, 2.2], [130, 2.12], [190, 2.3]])}><Room f={f + 600} minutes={452}><g transform="translate(96 0)"><SideLaptop open={1} /></g><DeskNote />
    <path d={`M ${lerp(178, 214, down)} ${lerp(-236, -226, down)} l 56 ${lerp(-40, 4, down)}`} stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d={`M ${lerp(178, 214, down)} ${lerp(-236, -226, down)} l 56 ${lerp(-40, 4, down)}`} stroke="#2f5fb3" strokeWidth={6} strokeLinecap="round" />
    <Alex design={hoodie(0)} pose={p} x={0} expr={f > 104 && f < 158 ? "neutral" : f < 158 ? "worried" : "neutral"} frame={shut ? 26 : 10} look={[3, lerp(6, 3, done)]} />
    {f > 134 && f < 176 && [0, 1, 2].map((i) => { const q = clamp((f - 136 - i * 5) / 28); return q > 0 && q < 1 && <circle key={i} cx={128 + 90 * q + i * 12} cy={-352 + 14 * Math.sin(i * 2 + q * 3)} r={7 + 13 * q} fill="#fff" opacity={0.6 * (1 - q)} />; })}</Room></Camera>;
};
/** One line through it. And again. */
const Again: React.FC<{ f: number }> = ({ f }) => {
  const c = ease(f, 14, 28), b = lin(f, 44, 98), e: Pt = nb([L1.x - 6 + (L1.w + 16) * c, L1.y - 10 - 8 * c]), s2 = nb([L2.x, L2.y]), p = nb([L2.x + L2.w * b, L2.y]), w = wig(f, b), off = ease(f, 102, 124);
  const tip: Pt = f < 14 ? hopP([1500, 700], nb([L1.x - 6, L1.y - 10]), ease(f, -4, 13), 20) : f < 29 ? e : f < 44 ? hopP(nb([L1.x + L1.w + 10, L1.y - 18]), s2, ease(f, 29, 43), 24) : f < 99 ? [p[0] + w[0], p[1] + w[1] * 1.3] : [p[0] + 360 * off, p[1] + 260 * off];
  return <g transform={`translate(960 540) scale(${lerp(1.72, 1.86, ease(f, 0, 130))}) translate(${-lerp(1200, 1215, f / 130)} ${-keys(f, [[0, 370], [60, 420]])})`}><DeskTop day={lerp(0.7, 1, f / 130)}><Notebook left={<PageInk n={1} side={-1} />} right={<PageSoFar a={1} cross={c} b={b} />} /><WritingArm x={tip[0]} y={tip[1]} pen="#2f5fb3" sleeve={mixHex(FADED, SHIRT, 0.12)} /></DeskTop></g>;
};
const Smiles: React.FC<{ f: number }> = ({ f }) => <Camera cx={95} cy={-350} z={lerp(2.5, 2.2, ease(f, 0, 80))}><Room f={f + 800} minutes={456}><g transform="translate(96 0)"><SideLaptop open={1} /></g><DeskNote /><Writer f={f + 8} d={hoodie(0.18)} expr={f < 20 ? "neutral" : "happy"} /></Room></Camera>;

// ── a little every day ──
const Bag: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M -16 4 V -8 H 16 V 4" fill="none" /><rect x={-46} y={4} width={92} height={64} rx={9} fill="#a7856a" /><path d="M -46 30 H 46" strokeWidth={5} /></g>;
/** Twenty minutes, already dressed for work. Then he shuts the notebook and goes. */
const BeforeWork: React.FC<{ f: number }> = ({ f }) => {
  const shut = ease(f, 58, 72), up = ease(f, 74, 92), go = Math.max(0, f - 92), d = 13 * go * Math.min(1, go / 8), u = risePose(up, 0), W = officeWear(0.1), X = 116 + d;
  const wr = sitPose({ lean: 11 + 1.6 * Math.sin(f * 0.13) * (1 - shut), head: 9, f: f < 54 ? pen(f, 2.2) : [lerp(184, 140, shut), -238 - 50 * Math.sin(shut * 3.14)], b: [100, -222] }), h = handAt(wr, 0);
  const wk: Pose = { ...walkPose((d / STRIDE.walk) * 6.283), lean: 5, head: 0 }, st = blend(u.pose, wk, ease(f, 92, 98)), hb = handAt(st, X, 46, 1.0);
  return <Camera cx={keys(f, [[0, 190], [80, 230], [125, 300]])} cy={-480} z={1.18}><Room f={f} minutes={keys(f, [[0, 405], [70, 426]])} laptop={undefined}><Stack n={3} /><DeskNote shut={shut} />{f < 84 && <Bag x={-150} y={-22} />}
    {f < 72 ? <g><Alex design={W} pose={wr} x={0} expr="happy" frame={f} look={[3, 5]} />{f < 54 && <SmallPen x={h[0]} y={h[1]} a={5 * Math.sin(f * 1.5)} />}</g> : <Alex design={W} pose={f < 92 ? blend(wr, u.pose, ease(f, 72, 80)) : st} x={f < 92 ? u.x : X} y={46 * ease(f, 80, 96)} expr="joy" frame={f} vel={go ? 8 : 0} />}
    {f >= 84 && <Bag x={f < 92 ? lerp(-150, hb[0], ease(f, 84, 92)) : hb[0]} y={f < 92 ? lerp(-22, hb[1], ease(f, 84, 92)) : hb[1]} r={5 * Math.sin(f * 0.3)} />}</Room></Camera>;
};
/** The same grey desk as ever, except for one yellow note. */
const Idea: React.FC<{ f: number }> = ({ f }) => { const p = sitPose({ lean: 9, head: 10 - 9 * ease(f, 40, 52), f: f < 42 ? [lerp(148, 176, (f * 0.06) % 1), -238 + 3 * Math.sin(f * 1.6)] : [170, -240], b: [112, -222] }), h = handAt(p, 0); return <Camera cx={190} cy={-385} z={lerp(1.62, 1.72, f / 60)}><Office f={f} minutes={612} trays={5}><path d={`M 128 ${TOP - 5} h 78 l -6 -9 h -64 Z`} fill="#ffe36b" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><Alex design={officeWear(0.1)} pose={p} x={0} expr={f < 40 ? "happy" : "joy"} frame={f} look={[3, f < 42 ? 5 : 0]} /><SmallPen x={h[0]} y={h[1]} a={5 * Math.sin(f * 1.6)} /></Office></Camera>; };
const AfterWork: React.FC<{ f: number }> = ({ f }) => <Camera cx={keys(f, [[0, 110], [90, 175]])} cy={-375} z={lerp(1.5, 1.62, f / 90)}><Room f={f + 200} morning={0} lamp={1} moon={0.45} minutes={1265 + f * 0.1}><Stack n={7 + 1.2 * ease(f, 40, 60)} /><DeskNote /><Writer f={f} d={hoodie(0.5)} expr="happy" sp={1.8} /></Room></Camera>;

/** One month on the wall. No day is big; no day is empty. */
const DAYW = [2, 1, 3, 1, 2, 4, 3, 1, 2, 2, 1, 3, 5, 2, 1, 2, 3, 1, 2, 3, 4, 1, 1, 2, 3, 2, 4, 5, 2, 3, 3];
const dayAt = (d: number) => d < 8 ? 10 + d * 9 : 82 + (d - 8) * 3.1;
const Days: React.FC<{ f: number }> = ({ f }) => {
  const cell = (d: number): Pt => [-384 + (d % 7) * 128, 200 + Math.floor(d / 7) * 124];
  return <g transform={`translate(960 540) scale(${keys(f, [[0, 1.75], [70, 1.7], [145, 0.98]])}) translate(${-keys(f, [[0, -180], [70, -120], [145, 0]])} ${-keys(f, [[0, 210], [70, 230], [145, 400]])})`}><rect x={-2200} y={-1400} width={4400} height={3400} fill="#ead9bd" />{Array.from({ length: 22 }, (_, i) => <rect key={i} x={-2200 + i * 200} y={-1400} width={84} height={3400} fill="#e5d2b3" />)}
    <rect x={-470} y={24} width={980} height={830} fill="#000" opacity={0.13} /><rect x={-486} y={0} width={972} height={830} fill="#fffaf0" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><rect x={-502} y={-34} width={1004} height={58} rx={12} fill="#8a6045" stroke={INK} strokeWidth={10} />{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-432 + i * 96} cy={-4} r={11} fill="#e8e3d0" stroke={INK} strokeWidth={5} />)}
    <text x={-440} y={132} fontFamily={HAND} fontSize={104} fill="#d2543f">MARCH</text><path d="M -448 160 H 448" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    {DAYW.map((w, d) => { const [x, y] = cell(d), k = d < 8 ? lin(f, dayAt(d), dayAt(d) + 5.5) : ease(f, dayAt(d), dayAt(d) + 7); return <g key={d} transform={`translate(${x} ${y})`}><rect x={-58} y={-24} width={116} height={112} rx={8} fill={k > 0 ? mixHex("#fffaf0", "#fdeec2", k) : "none"} stroke="#ddd3bf" strokeWidth={3} /><text x={-48} y={18} fontFamily={HAND} fontSize={40} fill={d % 7 > 4 ? "#a9a498" : INK}>{d + 1}</text>
      {Array.from({ length: w }, (_, i) => { const q = clamp(k * w - i); return q > 0 && <path key={i} d={`M -44 ${76 - i * 11} h ${q * (i === w - 1 ? 34 + rnd(d) * 50 : 88)}`} stroke={i === w - 1 ? "#ff8a3d" : SHIRT} strokeWidth={7} strokeLinecap="round" />; })}</g>; })}
    {f < 160 && (() => { const q = clamp((f - 10) / 9, 0, 6.6), d = Math.floor(q), u = q - d, [x, y] = cell(d), g = ease(u, 0.6, 1), off = ease(f, 72, 96); return <WritingArm x={x + lerp(-44 + 84 * lin(u, 0, 0.6), 84, g) + 900 * off} y={y + 72 - 16 * Math.sin(g * 3.14) - 3 * Math.abs(Math.sin(f * 1.3)) + 600 * off} pen="#2f5fb3" sleeve={mixHex(FADED, SHIRT, 0.55)} />; })()}
    <rect x={-2200} y={-1400} width={4400} height={3400} fill="#fff0d6" style={{ mixBlendMode: "multiply" }} /></g>;
};
/** Some nights he falls asleep on it. In the morning he just goes on. */
const Nods: React.FC<{ f: number }> = ({ f }) => {
  const fall = ease(f, 26, 54), m = ease(f, 76, 124), up = ease(f, 122, 144), st = ease(f, 134, 146) * (1 - ease(f, 152, 164)), w = ease(f, 162, 172), wr = f > 170;
  const tired = sitPose({ lean: 17, head: 16 + 14 * Math.sin(lin(f, 6, 26) * 3.14), f: [160, -236], b: [104, -222] }), down = sitPose({ lean: 56 + 0.7 * breathe(f), head: 38, f: [226, -212], b: [150, -216] }), awake = sitPose({ lean: 9, head: 8, f: pen(wr ? f - 171 : 0), b: [100, -222] });
  const base = blend(blend(tired, down, fall), awake, up), pose = blend(base, { ...base, lean: -9, head: -14, armF: [152, 16], armB: [168, 12] }, st), h = handAt(pose, 0), held = f < 34 || w > 0.5;
  return <Camera cx={175} cy={keys(f, [[0, -330], [60, -320], [150, -430]])} z={keys(f, [[0, 1.7], [60, 1.75], [150, 1.2]])}><Room f={f + 300} morning={0.95 * m} lamp={1} moon={0.86} minutes={lerp(1590, 1835, ease(f, 60, 124))} papers={1}><Stack n={14} /><DeskNote />
    {!held && <SmallPen x={250} y={-214} a={114} />}<Alex design={hoodie(0.7)} pose={pose} x={0} expr={f < 128 ? "sleepy" : st > 0.3 ? "joy" : "happy"} frame={f < 128 ? 10 : f} look={[3, 5]} />{held && <SmallPen x={h[0]} y={h[1]} a={wr ? 5 * Math.sin(f * 1.5) : 0} />}</Room></Camera>;
};
/** A page, another page, a chapter… days and nights go past the window. */
const Grows: React.FC<{ f: number }> = ({ f }) => {
  const day = 0.5 - 0.5 * Math.cos(lin(f, 0, 100) * 6.283 * 1.5), n = lerp(16, 42, lin(f, 4, 108)), pat = ease(f, 106, 118);
  const p = sitPose({ lean: 10 + 7 * pat, head: 8 - 6 * pat, f: pat > 0 ? [lerp(160, 242, pat), lerp(-238, -322, pat)] : pen(f, 2.6), b: [100, -222] }), h = handAt(p, 0);
  return <Camera cx={keys(f, [[0, 130], [130, 210]])} cy={keys(f, [[0, -480], [130, -420]])} z={keys(f, [[0, 1.15], [130, 1.4]])}><Room f={f + 500} morning={0.95 * day} lamp={1} moon={(f % 67) / 67} minutes={390 + 1440 * 1.5 * lin(f, 0, 100)} papers={1}><Stack n={n} /><DeskNote />
    <Alex design={hoodie(1)} pose={p} x={0} expr={pat > 0.5 ? "joy" : "happy"} frame={f} look={[4, pat > 0.5 ? -1 : 5]} />{pat === 0 && <SmallPen x={h[0]} y={h[1]} a={5 * Math.sin(f * 1.5)} />}</Room></Camera>;
};
/** The real one. His hand stops over the button… and presses it. */
const CLICK = 48;
const Submit: React.FC<{ f: number }> = ({ f }) => { const s = ease(f, 0, 44) * (1 - ease(f, CLICK + 4, CLICK + 26)), near = ease(f, 16, 24) * (1 - ease(f, 42, 47)), c = move(f, [[0, 1040, 520], [20, 1385, 736]]); return <Laptop z={1.02 + 0.5 * s} cx={lerp(960, 1290, s)} cy={lerp(540, 660, s)}><Compose to="Northlight Press" subject="My manuscript: TOMORROW" type={1} attach={1} sent={lin(f, CLICK + 4, CLICK + 52)} /><Cursor p={[c[0] + 3 * near * Math.sin(f * 1.1), c[1] + 3 * near * Math.sin(f * 1.7)]} click={lin(f, CLICK, CLICK + 12)} /></Laptop>; };

export const SCENE7_FRAMES = 2700;
const SHOTS: Shot[] = [
  [0, 0, Dawn], [130, 0, ({ f }) => <Alarm f={f} day="MON" ring={6} hit={46} t={0} />], [200, 8, Wakes], [290, 12, Edge], [460, 12, SunDrawer], [530, 10, Opens], [690, 10, OneWipe],
  [780, 12, AtDesk], [900, 10, Blank], [990, 10, FirstTry], [1160, 10, Frustrated], [1350, 10, Again], [1480, 10, Smiles],
  [1560, 0, ({ f }) => <Alarm f={f} day="TUE" time="6:40" ring={4} hit={26} t={0} />], [1605, 6, BeforeWork], [1730, 6, Idea], [1790, 8, AfterWork], [1880, 10, Days], [2050, 12, Nods],
  [2240, 10, PagesFilling], [2330, 10, Grows], [2460, 10, TheEnd], [2580, 10, Submit],
];
/** The morning is still pale. Every page he writes puts some of it back. */
const colour = (f: number) => keys(f, [[0, 0.5], [130, 0.62], [460, 0.62], [560, 0.75], [1000, 0.75], [1200, 0.6], [1350, 0.65], [1500, 0.85], [1800, 0.95], [2100, 1]]);
export const Scene7: React.FC = () => {
  const f = useCurrentFrame(), w = ease(f, 1440, 1520);
  return <AbsoluteFill><Play shots={SHOTS} total={SCENE7_FRAMES} colour={colour} vignette={() => lerp(0.8, 0.25, w)} />
    <AbsoluteFill style={{ backgroundColor: "#0c0d18", opacity: 1 - ease(f, 4, 40) }} /><AbsoluteFill style={{ backgroundColor: "#fff6dd", opacity: ease(f, 2666, 2696) }} /></AbsoluteFill>;
};
