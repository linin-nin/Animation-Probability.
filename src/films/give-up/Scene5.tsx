import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Design } from "../../stickman/cast";
import type { Expr } from "../../stickman/Face";
import { STRIDE, walkPose } from "../../stickman/poses";
import { blend, Pose } from "../../stickman/rig";
import { INK } from "../../stickman/theme";
import { ALEX, Alex, sitPose, SmallPen, handAt } from "./alex";
import { Bedroom, Camera, OldBox, RoomProps } from "./Bedroom";
import { ClosedNotebook, ClosingNotebook, DeskTop, DrawingCover, FirstPage, NB, nb, Notebook, PageInk, WritingArm, Written } from "./CloseUps";
import { Cover } from "./Cover";
import { Drawer } from "./Drawer";
import { Play, Shot } from "./play";
import { Inspired, LateNight, Pinning } from "./Scene1";
import { clamp, ease, keys, lerp, lin, partial, Pt, reach, rnd } from "./util";

// SCENE 5: THE FORGOTTEN DREAM. 90 s at 30 fps, 72 bpm: 100 frames = one bar.
export const FADED = "#8794a8";
/** Years later: the same hoodie, washed out. */
export const OLDER: Design = { ...ALEX, accent: FADED };
const breathe = (f: number, k = 1) => k * Math.sin(f * 0.07);
const Room: React.FC<RoomProps> = (p) => <Bedroom cover={false} papers={0} pages={0} notebook={false} stories={false} manuscripts={0} lamp={0} moon={0.3} morning={0.9} minutes={940} {...p} />;
/** The present has lost its colour; the memory has not. */
export const Dull: React.FC<{ s?: number; children: React.ReactNode }> = ({ s = 0.5, children }) => <g style={{ filter: `saturate(${s.toFixed(3)})` }}>{children}</g>;
const Motes: React.FC<{ f: number; x: number; y: number; w: number; h: number; n?: number; r?: number; o?: number }> = ({ f, x, y, w, h, n = 26, r = 3, o = 0.7 }) => <g fill="#fff6dd">{Array.from({ length: n }, (_, i) => { const p = (rnd(i) + f * 0.0016 * (0.6 + rnd(i + 9))) % 1; return <circle key={i} cx={x + rnd(i + 30) * w + 0.03 * w * Math.sin(f * 0.02 + i)} cy={y + (1 - p) * h} r={r * (0.5 + rnd(i + 50))} opacity={o * Math.sin(p * 3.14)} />; })}</g>;
/** The notebook lying open in his hands, side on. */
export const OpenBook: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={INK} strokeWidth={7} strokeLinejoin="round"><path d="M 0 16 L -78 -12 L -66 -84 L 0 -52 L 66 -84 L 78 -12 Z" fill="#c4553f" /><path d="M 0 6 Q -30 -20 -70 -18 L -60 -82 Q -26 -82 0 -58 Q 26 -82 60 -82 L 70 -18 Q 30 -20 0 6 Z" fill="#fffaf0" strokeWidth={5} /><path d="M 0 -58 V 6" strokeWidth={5} /></g>;
/** The old cover, standing on the desk against the lamp. */
export const Propped: React.FC = () => <g transform="translate(470 -207) rotate(7) scale(.44) translate(-150 -420)"><rect x={8} y={8} width={300} height={420} fill="#000" opacity={0.2} /><Cover id="prop" /><rect width={300} height={420} fill="none" stroke={INK} strokeWidth={10} /><rect width={300} height={420} fill="#b9ad9d" opacity={0.28} /></g>;

// 1 ── a weekend afternoon: he sweeps
const Sweep: React.FC<{ f: number }> = ({ f }) => {
  const s = Math.sin(f * 0.16), X = -170, b: Pose = { lean: 13 + 4 * s, head: 16, armF: [0, 0], armB: [0, 0], legF: [12, 4], legB: [-12, 6], turn: 0.8 };
  const hf: Pt = [74 + 18 * s, -232], hb: Pt = [44 + 8 * s, -318], pose = { ...b, armF: reach(b, 1, ...hf), armB: reach(b, 1, ...hb) }, tip: Pt = [150 + 62 * s, -8], push = Math.max(0, Math.cos(f * 0.16));
  return <Dull><Camera cx={keys(f, [[0, 330], [170, 150]])} cy={-420} z={keys(f, [[0, 0.86], [170, 1.02]])}><Room f={f}><OldBox x={525} y={34} /><OldBox x={985} />
    <g transform={`translate(${X} 46) scale(1.05)`}><path d={`M ${hb[0] - 10} ${hb[1] - 30} L ${tip[0]} ${tip[1] - 46}`} stroke={INK} strokeWidth={17} strokeLinecap="round" /><path d={`M ${hb[0] - 10} ${hb[1] - 30} L ${tip[0]} ${tip[1] - 46}`} stroke="#c08f62" strokeWidth={7} strokeLinecap="round" /><path d={`M ${tip[0] - 14} ${tip[1] - 52} h 30 l ${22 + 8 * s} 54 h ${-78} Z`} fill="#e0b64c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={tip[0] + 50 + i * 22 + 26 * push} cy={-8 - ((f * 1.4 + i * 17) % 42)} r={7 + i % 3 * 4} fill="#efe4cf" opacity={0.6 * push} />)}</g>
    <Alex design={OLDER} pose={pose} x={X} y={46} scale={1.05} expr="deadpan" frame={f} look={[4, 6]} /><Motes f={f} x={-500} y={-800} w={1500} h={800} /></Room></Camera></Dull>;
};
// 2 ── he pushes the box out of the way… and there it is
const PushBox: React.FC<{ f: number }> = ({ f }) => {
  const k = lin(f, 16, 82), d = 300 * (k * k * (3 - 2 * k)), up = ease(f, 88, 104), turned = f >= 118, X = 352 + d;
  const w = walkPose((d / STRIDE.walk) * 6.283 * 1.5), b: Pose = { ...w, lean: 34, head: 8, turn: 0.85 }, p: Pose = { ...b, armF: reach(b, 1, 92, -150), armB: reach(b, 1, 88, -128) };
  const wipe = ease(f, 94, 104) * (1 - ease(f, 106, 117)), s: Pose = { lean: 2 + breathe(f) + 8 * ease(f, 120, 138), head: 4 + 16 * ease(f, 118, 134), armF: [8, 12], armB: [-6, 12], legF: [4, 0], legB: [-6, 2], turn: 0.75 }, st = blend(s, { ...s, armF: reach(s, 1, 40, -420) }, wipe);
  return <Dull><Camera cx={keys(f, [[0, 430], [90, 610], [180, 590]])} cy={-360} z={keys(f, [[0, 1.2], [110, 1.25], [180, 1.42]])}><Room f={f + 170}><OldBox x={985} />
    <OldBox x={525 + d} y={50} r={k > 0 && k < 1 ? 1.2 * Math.sin(f * 0.8) : 0} />{k > 0 && k < 1 && [0, 1, 2, 3].map((i) => <circle key={i} cx={430 + d - ((f * 3 + i * 23) % 80)} cy={44 - i * 6} r={9 + i * 3} fill="#efe4cf" opacity={0.45} />)}
    <Alex design={OLDER} pose={blend(p, st, up)} x={X} y={50} scale={1.05} facing={turned ? -1 : 1} expr={f < 90 ? "neutral" : turned ? "neutral" : "sleepy"} frame={f + 20} look={turned ? [4, 6] : [4, 4]} /></Room></Camera></Dull>;
};
// 3 ── nobody has opened it for years
const Web: React.FC = () => <g fill="none" stroke="#f4efe4" strokeWidth={1.4} opacity={0.85}><path d="M 604 -168 L 566 -136 M 604 -168 L 552 -160 M 604 -168 L 592 -126 M 580 -164 Q 578 -152 584 -148 Q 592 -146 598 -146 M 562 -161 Q 564 -146 574 -141 Q 584 -136 594 -136" /><path d="M 447 -127 L 470 -141 M 447 -127 L 452 -148 M 450 -138 Q 456 -138 460 -134" /></g>;
const Notice: React.FC<{ f: number }> = ({ f }) => <Dull><Camera cx={525} cy={lerp(-160, -148, ease(f, 0, 110))} z={lerp(4.2, 6.2, ease(f, 0, 115))}><Room f={f + 350}><rect x={446} y={-170} width={158} height={6} fill="#efe6d3" opacity={0.9} /><Web /><Motes f={f} x={400} y={-260} w={260} h={200} r={1.2} n={20} /></Room></Camera></Dull>;

const DustOn: React.FC<{ x: number; y: number; w: number; h: number; seed?: number; o?: number }> = ({ x, y, w, h, seed = 0, o = 1 }) => <g opacity={o}><rect x={x} y={y} width={w} height={h} rx={12} fill="#b9ad9d" opacity={0.62} />{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={x + 8 + rnd(i + seed) * (w - 16)} cy={y + 8 + rnd(i + 90 + seed) * (h - 16)} r={2 + rnd(i + 200) * 4} fill="#e4dccd" opacity={0.8} />)}</g>;
const Dusty: React.FC = () => <g><ClosedNotebook /><DustOn x={-195} y={-270} w={390} h={540} o={0.8} /></g>;
const DustyCover: React.FC = () => <g transform="scale(1.12) translate(-150 -210)"><rect x={7} y={9} width={300} height={420} fill="#000" opacity={0.2} /><Cover id="dc" /><rect width={300} height={420} fill="none" stroke={INK} strokeWidth={5} /><DustOn x={0} y={0} w={300} h={420} o={0.75} seed={7} /></g>;
// 4 ── he opens it
const OpenDrawer: React.FC<{ f: number }> = ({ f }) => {
  const jam = Math.sin(lin(f, 18, 30) * Math.PI) * 0.05, o = jam + ease(f, 34, 84), D = 250 + 590 * o - 320, grab = ease(f, 104, 132), out = ease(f, 142, 186), lifted = f >= 142;
  const bx = 960 - 30 + 330 * out, by = D + 6 + 420 * out * out - 60 * Math.sin(out * 3.14), kx = 925, ky = 250 + 590 * o + 173;
  const hand: Pt = f < 34 ? [lerp(1500, kx, ease(f, 0, 16)), lerp(1250, ky, ease(f, 0, 16))] : [lerp(kx, bx + 120, grab) + 150 * Math.sin(grab * 3.14), lerp(ky, by + 150, grab)];
  return <Dull><g transform={`translate(960 540) scale(${lerp(0.98, 1.1, f / 190)}) translate(-960 -555)`}><Drawer open={o} papers={1} notebook={lifted ? null : [-30, 6, -4]} cover={lifted ? null : [-36, 12, 3]} dust={1.15 - 0.25 * out} dark={0.75 * (1 - ease(f, 34, 100))}>
    {f > 36 && f < 170 && Array.from({ length: 22 }, (_, i) => { const p = clamp((f - 38 - rnd(i) * 26) / 80); return p > 0 && p < 1 && <circle key={i} cx={480 + rnd(i + 4) * 960 + 50 * p * (rnd(i + 8) - 0.5)} cy={250 + 590 * o - 60 - p * 320} r={5 + rnd(i + 12) * 12 * (0.5 + p)} fill="#efe8da" opacity={0.5 * (1 - p)} />; })}
    {lifted && <g transform={`translate(${bx} ${by}) rotate(${-4 + 9 * out}) scale(${lerp(0.98, 1.35, out)})`} style={{ filter: `brightness(${lerp(0.8, 1, ease(f, 142, 160)).toFixed(3)})` }}><Dusty /><g transform="translate(-6 6) rotate(7)"><DustyCover /></g></g>}
    <WritingArm x={hand[0]} y={hand[1]} pen={null} grip={0.6} sleeve={FADED} /></Drawer></g></Dull>;
};
// 5 ── one wipe of the hand, then another
const WIPE: Pt[] = [[-150, -190], [170, -200], [-150, -90], [170, -70], [-140, 40], [170, 60], [-140, 170], [180, 200]];
const Wipe: React.FC<{ f: number }> = ({ f }) => {
  const q = partial(WIPE, keys(f, [[30, 0], [72, 0.42], [82, 0.42], [128, 1]])), K = 1.5, X = 1010, Y = 560, tip: Pt = [X + q.tip[0] * K, Y + q.tip[1] * K], inn = ease(f, 6, 28), off = ease(f, 130, 148), on = f >= 30 && f < 130;
  return <Dull s={0.55}><g transform={`translate(960 540) scale(${lerp(1, 1.08, f / 150)}) translate(-960 -540)`}><DeskTop>
    <g transform="translate(330 500) rotate(-9)"><DustyCover /></g>
    <mask id="wip"><rect x={-400} y={-400} width={800} height={800} fill="#fff" /><path d={q.d || "M 0 -900"} fill="none" stroke="#000" strokeWidth={170} strokeLinecap="round" strokeLinejoin="round" /></mask>
    <g transform={`translate(${X} ${Y}) scale(${K})`}><ClosedNotebook /><g mask="url(#wip)"><DustOn x={-195} y={-270} w={390} h={540} /></g></g>
    {Array.from({ length: 46 }, (_, i) => { const t0 = 32 + i * 2.1, p = (f - t0) / 34; if (p <= 0 || p >= 1) return null; const at = partial(WIPE, keys(t0, [[30, 0], [72, 0.42], [82, 0.42], [128, 1]])).tip; return <circle key={i} cx={X + at[0] * K + (90 + rnd(i) * 260) * p} cy={Y + at[1] * K - (40 + rnd(i + 5) * 170) * p} r={6 + 26 * p * rnd(i + 9)} fill="#efe8da" opacity={0.55 * (1 - p)} />; })}
    <WritingArm x={(f < 30 ? lerp(1900, tip[0], inn) : lerp(tip[0], 1900, off)) - 60} y={(f < 30 ? lerp(1250, tip[1], inn) : lerp(tip[1], 1250, off)) + 40 + (on ? 4 * Math.sin(f) : 0)} pen={null} grip={0.6} sleeve={FADED} /></DeskTop></g></Dull>;
};
// 6 ── the first page
const OpenFirst: React.FC<{ f: number }> = ({ f }) => {
  const k = 1 - ease(f, 8, 48), c = -Math.cos(k * Math.PI), t = nb([44 + 235, -NB.h / 2 + 86]), off = ease(f, 50, 72);
  return <Dull s={keys(f, [[0, 0.55], [160, 0.8]])}><g transform={`translate(960 540) scale(${keys(f, [[0, 1.05], [48, 1.05], [135, 2.7]])}) translate(${-keys(f, [[48, 1010], [135, t[0]]])} ${-keys(f, [[48, 560], [135, t[1] + 14]])})`}><DeskTop><ClosingNotebook k={k} /><WritingArm x={lerp(960 + c * 470 - 30, 1900, off)} y={lerp(760 - 60 * Math.sin(k * Math.PI), 1300, off)} pen={null} grip={0.5} sleeve={FADED} /></DeskTop></g></Dull>;
};
/** Older Alex at the old desk, the notebook open in his hands. `droop` 0…1 lets the shoulders and the head go. */
export const Reader: React.FC<{ f: number; droop?: number; expr: Expr; up?: number; look?: [number, number]; flick?: number; eyes?: number }> = ({ f, droop = 0, expr, up = 0, look = [3, 6], flick = 0, eyes }) => {
  const d = droop, bx = lerp(168, 172, d), by = lerp(-262, -222, d), p = sitPose({ lean: 9 + 20 * d + breathe(f), head: 20 + 32 * d - 24 * up, f: [bx + 34 - 60 * flick, by - 8 - 40 * flick], b: [bx - 50, by - 4] });
  return <g><OpenBook x={bx} y={by} r={-7 * (1 - d)} /><Alex design={OLDER} pose={p} x={0} expr={expr} frame={eyes ?? f + 30} look={look} /></g>;
};
// 7 ── he stops
const Stops: React.FC<{ f: number }> = ({ f }) => <Dull s={0.55}><Camera cx={95} cy={-350} z={lerp(2.35, 2.9, ease(f, 0, 100))}><Room f={f}><Propped /><Reader f={f * 0.6} expr={f < 34 ? "neutral" : "worried"} up={0.45 * ease(f, 40, 80)} look={[3, lerp(6, 1, ease(f, 46, 76))]} /></Room></Camera></Dull>;
// 9 ── the same desk, the same frame, years later
const SameDesk: React.FC<{ f: number }> = ({ f }) => { const t = Math.sin(lin(f, 84, 112) * Math.PI); return <Dull s={keys(f, [[0, 0.7], [60, 0.45]])}><Camera cx={174} cy={-505 + 60 * ease(f, 20, 130)} z={lerp(1.17, 1.34, ease(f, 20, 130))}><Room f={f}><Propped /><Reader f={f} expr="sad" flick={t} /></Room></Camera></Dull>; };
// 10 ── on through the pages, to the last one he wrote
export const LAST = "And tomorrow, everything will change...";
const LastPage: React.FC<{ f: number }> = ({ f }) => {
  const T: [number, number][] = [[10, 32], [38, 58], [64, 86], [98, 132]], i = T.findIndex(([, b]) => f < b), n = i < 0 ? 4 : i, k = i < 0 ? 0 : ease(f, ...T[i]), turning = k > 0 && k < 1;
  const right = (p: number) => p === 0 ? <FirstPage id="q0" /> : p === 4 ? <Written id="last" text={LAST} x={44} y={-NB.h / 2 + 100} w={474} size={37} k={1} /> : <PageInk n={p - 1} side={1} />, left = (p: number) => p === 0 ? undefined : <PageInk n={p === 4 ? 1 : p - 1} side={-1} />;
  const c = Math.cos(k * Math.PI), off = ease(f, 134, 160), back = turning ? 0 : n === 0 || n > 3 ? 0 : ease(f, T[n - 1][1], T[n][0]), rest = n === 0 ? 1500 : lerp(420, 1500, back), hx = lerp(turning ? 960 + c * 540 : rest, 1950, off), hy = lerp(700 - (turning ? 70 * Math.sin(k * Math.PI) : -90 * Math.sin(back * Math.PI)), 1350, off), t = nb([281, -NB.h / 2 + 92]);
  return <Dull s={0.5}><g transform={`translate(960 540) scale(${keys(f, [[0, 1.02], [128, 1.06], [205, 2.55], [262, 2.55], [385, 1.75]])}) translate(${-keys(f, [[128, 960], [205, t[0]], [385, t[0] + 10]])} ${-keys(f, [[128, 550], [205, t[1] + 20], [262, t[1] + 20], [385, 640]])})`}><DeskTop>
    <Notebook left={left(n)} right={right(turning ? n + 1 : n)} flip={turning ? k : 0} flipFront={right(n)} flipBack={left(n + 1)} /><WritingArm x={hx - 40} y={hy + 40} pen={null} grip={0.5} sleeve={FADED} /></DeskTop></g></Dull>;
};
// 11, 12 ── he stares; then the cover
const Stares: React.FC<{ f: number }> = ({ f }) => { const to = ease(f, 62, 82); return <Dull s={0.45}><Camera cx={95} cy={-345} z={lerp(2.7, 2.95, f / 100)}><Room f={f} morning={0.8}><Propped /><Reader f={f * 0.5} expr="sad" up={0.62 * to} look={[lerp(3, 5, to), lerp(6, 1, to)]} eyes={f > 28 && f < 32 ? 95 : 10} /></Room></Camera></Dull>; };
const OldCover: React.FC<{ f: number }> = ({ f }) => <Dull s={0.6}><Camera cx={478} cy={-300} z={lerp(3.6, 4.5, ease(f, 0, 95))} rot={-3}><Room f={f} morning={0.75}><Propped /><Motes f={f} x={340} y={-440} w={280} h={240} r={1.6} n={16} /></Room></Camera></Dull>;
// 13 ── then and now
const Contrast: React.FC<{ f: number }> = ({ f }) => {
  const e = keys(f, [[0, 960], [120, 960], [212, -120]]), sl = 70, w = f * 1.9, p = (w * 0.022) % 1, h: Pt = [lerp(148, 182, p > 0.86 ? 1 - (p - 0.86) / 0.14 : p / 0.86), -237 + 3.5 * Math.sin(f * 1.5)];
  const yp = sitPose({ lean: 11 + 2 * Math.sin(f * 0.16), head: 6 + 4 * Math.sin(f * 0.16 + 1), f: h, b: [104, -222] }), hd = handAt(yp, 0), z = 1.5, now = lerp(0, 1, ease(f, 120, 212)), cam = (off: number) => 150 - off / z;
  return <g>
    <clipPath id="then"><path d={`M -200 -10 H ${e + sl} L ${e - sl} 1090 H -200 Z`} /></clipPath><clipPath id="now"><path d={`M 2200 -10 H ${e + sl} L ${e - sl} 1090 H 2200 Z`} /></clipPath>
    <g clipPath="url(#then)"><Camera cx={cam(-480)} cy={-355} z={z}><Bedroom f={f} cover lamp={1} pages={6} lightX={440}><Alex pose={yp} x={0} expr="joy" frame={f} look={[3, 5]} /><SmallPen x={hd[0]} y={hd[1]} a={5 * Math.sin(f * 1.5)} /></Bedroom></Camera><rect width={1920} height={1080} fill="#ffc766" opacity={0.12} /></g>
    <g clipPath="url(#now)"><Dull s={0.32}><Camera cx={cam(lerp(480, 0, now))} cy={-355} z={z}><Room f={f} morning={0.7} lightX={470}><Propped /><Reader f={f} expr="sad" droop={0.25} eyes={f % 110} /></Room></Camera></Dull></g>
    <path d={`M ${e + sl} -10 L ${e - sl} 1090`} stroke="#fffaf0" strokeWidth={12} />
  </g>;
};
// 14 ── the shoulders go, then the head; the afternoon goes with them
const Drop: React.FC<{ f: number }> = ({ f }) => <Dull s={keys(f, [[0, 0.32], [200, 0.5]])}><Camera cx={keys(f, [[0, 150], [250, 210]])} cy={keys(f, [[0, -355], [250, -430]])} z={keys(f, [[0, 1.5], [250, 0.94]])}><Room f={f} morning={0.7 * (1 - ease(f, 50, 190))} moon={0.4} minutes={lerp(1000, 1215, ease(f, 50, 190))}><Propped /><Reader f={f} expr="sad" droop={lerp(0.25, 1, ease(f, 14, 74))} eyes={f > 60 ? 95 : f} /></Room></Camera></Dull>;

export const SCENE5_FRAMES = 2700;
const at = (S: React.FC<{ f: number }>, o: number, sp = 1): React.FC<{ f: number }> => ({ f }) => <S f={o + f * sp} />;
const SHOTS: Shot[] = [
  [0, 0, Sweep], [150, 10, PushBox], [320, 10, Notice], [430, 10, OpenDrawer], [620, 10, Wipe], [770, 10, OpenFirst], [935, 12, Stops],
  // the memory, in full colour
  [1040, 26, at(Inspired, 24)], [1150, 12, at(DrawingCover, 134, 1.05)], [1250, 12, at(Pinning, 120)], [1395, 14, at(LateNight, 0, 0.8)],
  [1500, 30, SameDesk], [1640, 12, LastPage], [2030, 12, Stares], [2135, 12, OldCover], [2230, 14, Contrast], [2455, 10, Drop],
];
export const Scene5: React.FC = () => {
  const f = useCurrentFrame(), m = ease(f, 1036, 1066) * (1 - ease(f, 1494, 1532));
  return <AbsoluteFill><Play shots={SHOTS} total={SCENE5_FRAMES} vignette={() => 1 - m} />
    {m > 0 && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 48%, rgba(255,240,205,0) 46%, rgba(255,236,190,0.85) 100%)", opacity: m }} />}
    <AbsoluteFill style={{ backgroundColor: "#fff3d6", opacity: 0.75 * Math.max(0, 1 - Math.abs(f - 1052) / 20) ** 1.5 }} />
    <AbsoluteFill style={{ backgroundColor: "#0c0d18", opacity: Math.max(1 - ease(f, 4, 34), ease(f, 2634, 2690)) }} /></AbsoluteFill>;
};
