import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Expr } from "../../stickman/Face";
import { STRIDE, walkPose } from "../../stickman/poses";
import { blend, Pose } from "../../stickman/rig";
import { INK } from "../../stickman/theme";
import { Alex, handAt, officeWear, risePose, sitPose, SLEEPWEAR } from "./alex";
import { Bedroom, BlanketFront, Camera, RoomProps } from "./Bedroom";
import { Alarm, Bus, BusStop, Mirror, YearCalendar } from "./Commute";
import { Drawer } from "./Drawer";
import { Office, OfficeProps, Sheet } from "./Office";
import { Play, Shot } from "./play";
import { Laptop } from "./Screens";
import { clamp, ease, keys, lerp, lin, mixHex, rnd } from "./util";

// SCENE 4: THE COMFORTABLE LIFE. 90 s at 30 fps, 120 bpm: 15 frames = one beat, and every cut is on a beat.
const Room: React.FC<RoomProps> = (p) => <Bedroom cover={false} papers={0} pages={0} notebook={false} laptop={0} manuscripts={0} box {...p} />;
const face = (t: number): Expr => (t < 0.2 ? "happy" : t < 0.5 ? "neutral" : "deadpan");

// ── the loop ──
const Wake: React.FC<{ f: number; t: number; len: number }> = ({ f, t, len }) => {
  const up = ease(f, len * 0.12, len * lerp(0.4, 0.55, t)), st = t < 0.3 ? ease(f, 38, 50) * (1 - ease(f, 72, 84)) : 0;
  const base: Pose = { lean: lerp(-86, lerp(0, 17, t), up), head: lerp(-4, lerp(2, 24, t), up), armF: [lerp(10, 30, up), 20], armB: [lerp(4, 22, up), 24], legF: [88, 0], legB: [86, 0], turn: 0.72 };
  const pose = blend(base, { ...base, lean: -8, head: -12, armF: [150, 16], armB: [166, 12] }, st);
  return <Camera cx={-690} cy={-330} z={1.62}><Room f={f} morning={0.9} minutes={421}><Alex design={SLEEPWEAR} pose={pose} x={-700} y={-150} expr={up < 0.5 ? "sleepy" : st > 0.4 ? "joy" : t < 0.3 ? "happy" : t < 0.7 ? "sleepy" : "deadpan"} frame={f + 14} look={[3, 3]} /><BlanketFront off={up} /></Room></Camera>;
};
const Bag: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`} stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M -16 4 V -8 H 16 V 4" fill="none" /><rect x={-46} y={4} width={92} height={64} rx={9} fill="#a7856a" /><path d="M -46 30 H 46" strokeWidth={5} /></g>;
/** T-shirt, then (on the beat) the office jacket. */
const Dress: React.FC<{ f: number; t: number; beat: number }> = ({ f, t, beat }) => {
  const on = f >= beat, pop = on ? 1 + 0.07 * Math.sin(clamp((f - beat) / 8) * Math.PI) : 1, tug = on ? ease(f, beat + 6, beat + 16) * (1 - ease(f, beat + 26, beat + 36)) : 0;
  const b: Pose = { lean: 0, head: lerp(0, 9, t), armF: [14 + 24 * tug, 16 + 66 * tug], armB: [-14 - 24 * tug, -16 - 66 * tug], legF: [8, 0], legB: [-8, 0], turn: 0.15, squash: pop * (1 - 0.02 * t) };
  return <Camera cx={-160} cy={-340} z={1.42}><Room f={f} morning={0.9} minutes={435}><Alex design={on ? officeWear(t) : SLEEPWEAR} pose={b} x={-160} y={46} expr={t < 0.2 ? (on ? "joy" : "happy") : face(t)} frame={f + 20} /><Bag x={-20} y={-24} />
    {on && f < beat + 12 && [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 6.283, q = (f - beat) / 12; return <circle key={i} cx={-160 + Math.cos(a) * (90 + 90 * q)} cy={-250 + Math.sin(a) * (100 + 70 * q)} r={13 * (1 - q)} fill="#fffaf0" />; })}</Room></Camera>;
};
const Leave: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const x = -160 + f * 17, p = { ...walkPose(((f * 17) / STRIDE.walk) * 6.283 * 0.8), lean: lerp(5, 11, t), head: lerp(0, 14, t) }, h = handAt(p, x, 46, 1.05);
  return <Camera cx={260} cy={-400} z={1}><Room f={f} morning={0.9} minutes={440}><Alex design={officeWear(t)} pose={p} x={x} y={46} scale={1.05} expr={face(t)} frame={f} vel={9} /><Bag x={h[0]} y={h[1]} r={6 * Math.sin(f * 0.3)} /></Room></Camera>;
};
const typeAt = (f: number, sp = 1): { f: [number, number]; b: [number, number] } => ({ f: [188, -224 - 8 * Math.max(0, Math.sin(f * 1.05 * sp))], b: [160, -224 - 8 * Math.max(0, Math.sin(f * 1.05 * sp + 2.6))] });
/** At his desk: always this frame. */
const Work: React.FC<{ f: number; t: number; start?: boolean; lunch?: boolean; o?: Partial<OfficeProps>; z?: [number, number] }> = ({ f, t, start, lunch, o, z = [1.5, 1.56] }) => {
  const on = start ? ease(f, 40, 46) : 1, press = start ? ease(f, 24, 36) * (1 - ease(f, 46, 58)) : 0, w = typeAt(f), q = lunch ? 0.5 - 0.5 * Math.cos((f / 30) * 6.283) : 0;
  const hf: [number, number] = lunch ? [lerp(150, 76, q), lerp(-238, -352 + 24 * t, q)] : start && f < 58 ? [lerp(184, 262, press), lerp(-224, -300, press)] : w.f;
  const p = sitPose({ lean: lerp(4, 16, t) + 0.8 * Math.sin(f * 0.21), head: lerp(2, 17, t) + (lunch ? 5 * (1 - q) : 0), f: hf, b: lunch ? [118, -222] : start && f < 58 ? [150, -222] : w.b }), h = handAt(p, 0);
  return <Camera cx={210} cy={-395} z={lerp(z[0], z[1], f / 90)}><Office f={f} minutes={lunch ? 750 + f * 0.1 : 545 + f * 0.6} on={on} trays={3 + 5 * t} {...o}><Alex design={officeWear(t)} pose={p} x={0} expr={lunch && q > 0.7 ? "sleepy" : face(t)} frame={f + 11} look={[4, 2 + 2 * t]} />
    {lunch && <g transform={`translate(${h[0] + 8} ${h[1] - 6}) rotate(-14)`}><path d="M -26 14 L 24 14 L 0 -26 Z" fill="#f4e3bd" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M -18 6 H 16" stroke="#7da892" strokeWidth={7} /></g>}</Office></Camera>;
};
/** Night: through the door, bag down, straight into bed. */
const Home: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const X0 = 120, X1 = -470, k = lin(f, 0, 52), x = lerp(X0, X1, k), dropped = f >= 34, fall = ease(f, 52, 72), w = { ...walkPose((((X0 - X1) * k) / STRIDE.walk) * 6.283), lean: 12, head: 18 };
  const lie: Pose = { lean: -86, head: -4, armF: [8, 12], armB: [4, 12], legF: [88, 0], legB: [86, 0], turn: 0.72 }, h = handAt({ ...w }, 0, 46, 1.05);
  return <Camera cx={-430} cy={-370} z={1.22}><Room f={f} morning={0.12 * (1 - ease(f, 50, 88))} lamp={0} minutes={1215} moon={0.4}>
    {f < 56 ? <Alex design={officeWear(t)} pose={w} x={x} y={46} scale={1.05} facing={-1} expr="deadpan" frame={f} look={[2, 5]} vel={-8} /> : <g><Alex design={officeWear(t)} pose={blend({ ...lie, lean: 10 }, lie, fall)} x={-700} y={-150} expr="sleepy" frame={10} /><BlanketFront off={1 - fall} /></g>}
    <Bag x={dropped ? lerp(X0, X1, 34 / 52) - 40 : x - h[0]} y={dropped ? lerp(-150, -22, clamp((f - 34) / 8) ** 2) : h[1]} r={dropped ? -4 : 0} /></Room></Camera>;
};
const Screen: React.FC<{ f: number }> = ({ f }) => <Laptop night={0} z={1.05}><Sheet f={f * 2.4} /></Laptop>;
const Asleep: React.FC<{ f: number }> = ({ f }) => <Camera cx={-690} cy={-330} z={1.62}><Room f={f} lamp={0} moon={0.7} minutes={1380}><Alex design={SLEEPWEAR} pose={{ lean: -86, head: -4, armF: [10, 20], armB: [4, 24], legF: [88, 0], legB: [86, 0], turn: 0.72 }} x={-700} y={-150} expr="sleepy" frame={10} /><BlanketFront off={0} /></Room></Camera>;

// ── time ──
/** Inside the shut drawer: dark, still, and more dust every time we look. */
const Forgotten: React.FC<{ f: number; a: number; b: number; len: number }> = ({ f, a, b, len }) => {
  const d = lerp(a, b, lin(f, 10, len - 10));
  return <g transform={`translate(960 540) scale(${lerp(1.42, 1.62, f / len)}) translate(-960 -545)`}><Drawer open={1} notebook={[-30, 6, -4]} papers={1} cover={[-36, 12, 3]} dust={d} dark={1}>
    <rect x={400} y={230} width={1120} height={610} fill="#d9d2c6" opacity={0.2 * d} />{Array.from({ length: 34 }, (_, i) => { const p = (rnd(i) + f * 0.004 * (0.6 + rnd(i + 9))) % 1; return <circle key={i} cx={440 + rnd(i + 30) * 1040 + 14 * Math.sin(f * 0.04 + i)} cy={250 + p * 570} r={2 + rnd(i + 50) * 3.4} fill="#efe8da" opacity={0.8 * Math.sin(p * 3.14)} />; })}</Drawer></g>;
};
/** One seat, one frame, four seasons going past the window. */
const Seasons: React.FC<{ f: number; len: number }> = ({ f, len }) => {
  const k = f / len, s = k * 4, i = Math.floor(s) % 4, SK = ["#dbe9f0", "#f0dcc0", "#c9ccd6", "#d6ead8"], sky = mixHex(SK[i], SK[(i + 1) % 4], ease(s - Math.floor(s), 0.6, 1));
  const day = 0.5 - 0.5 * Math.cos(k * 7 * 6.283);
  return <Work f={f * 1.6} t={lerp(0.55, 0.85, k)} z={[1.5, 1.5]} o={{ sky: undefined, dusk: 0.75 * day, minutes: 540 + k * 480 * 7, trays: 4 + 7 * k, ...(day < 0.2 ? { sky } : {}) }} />;
};
const Years: React.FC<{ f: number; from: number; to: number; len: number; t: number }> = ({ f, from, to, len, t }) => <g transform={`translate(960 540) scale(${lerp(0.96, 1.05, f / len)}) translate(-960 -560)`}><YearCalendar m={keys(f, [[8, from], [len - 26, to]])} t={t} /></g>;

// ── one more afternoon ──
const AMONG = 0.95;
const Blank: React.FC<{ f: number }> = ({ f }) => <Camera cx={keys(f, [[0, 330], [160, 215]])} cy={keys(f, [[0, -430], [160, -395]])} z={keys(f, [[0, 0.92], [160, 1.35]])}><Office f={f} minutes={1012 + f * 0.012} trays={11} dusk={0.12}><Alex design={officeWear(AMONG)} pose={sitPose({ lean: 15, head: 15 + 0.6 * Math.sin(f * 0.05), f: [186, -222], b: [160, -222] })} x={0} expr="deadpan" frame={10} /></Office></Camera>;
const Stare: React.FC<{ f: number }> = ({ f }) => {
  const look = ease(f, 58, 72);
  return <Camera cx={110} cy={-365} z={lerp(2.5, 2.85, f / 100)}><Office f={f} minutes={1015} trays={11} dusk={0.16}><Alex design={officeWear(AMONG)} pose={sitPose({ lean: 15 - 4 * look, head: 15 - 22 * look, f: [186, -222], b: [160, -222] })} x={0} expr={look > 0.4 ? "neutral" : "deadpan"} frame={f > 36 && f < 40 ? 95 : 10} look={[4, -5 * look]} /><rect x={-60} y={-460} width={190} height={200} fill="#cfe4ff" opacity={0.05 + 0.02 * Math.sin(f * 0.4)} /></Office></Camera>;
};
const Clock5: React.FC<{ f: number }> = ({ f }) => <Camera cx={185} cy={-657} z={lerp(3.3, 3.7, f / 70)}><Office f={f} minutes={1018 + Math.floor(f / 30) * 0.5} dusk={0.2} /></Camera>;
const ShutDown: React.FC<{ f: number }> = ({ f }) => {
  const r = ease(f, 14, 32) * (1 - ease(f, 46, 62)), off = f >= 36 ? 1 : 0, k = ease(f, 60, 84), back = ease(f, 50, 62), s = sitPose({ lean: 12 + 4 * r, head: 12, f: [lerp(186, 266, r), lerp(-222, -302, r)], b: [156, -222] }), u = risePose(k, -72 * back);
  return <Camera cx={215} cy={-405} z={lerp(1.35, 1.3, f / 90)}><Office f={f} minutes={1020} trays={11} on={1 - off} dusk={0.25} chairX={-72 * back}><Alex design={officeWear(AMONG)} pose={blend(s, u.pose, ease(f, 50, 66))} x={f < 60 ? -72 * back : u.x} expr={off ? "neutral" : "deadpan"} frame={10} look={[4, 2]} /></Office></Camera>;
};
/** He walks off past the others; the lights go out behind him. */
const WalkAway: React.FC<{ f: number }> = ({ f }) => {
  const d = 9.2 * Math.max(0, f - 6), x = 60 + d, p: Pose = { ...walkPose((d / STRIDE.walk) * 6.283), lean: 9, head: 16 }, h = handAt(p, x, 60, 1.05);
  return <Camera cx={keys(f, [[0, 260], [40, 420], [180, 1390]])} cy={-420} z={keys(f, [[0, 1.12], [180, 0.86]])}><Office f={f} minutes={1021} trays={11} on={0} dusk={lerp(0.3, 0.8, f / 180)} chairX={-72} lights={(lx) => 1 - ease(x - lx, 260, 420)}><Alex design={officeWear(1)} pose={p} x={x} y={60} scale={1.05} expr="deadpan" frame={f} look={[2, 5]} vel={6} /><Bag x={h[0]} y={h[1]} r={5 * Math.sin(f * 0.2)} /></Office></Camera>;
};

export const SCENE4_FRAMES = 2700;
type Row = [number, React.FC<{ f: number }>, number?];
const ROWS: Row[] = [
  // Monday: new, a little proud
  [0, ({ f }) => <Alarm f={f} day="MON" ring={24} hit={52} t={0} />], [60, ({ f }) => <Wake f={f} t={0} len={90} />], [150, ({ f }) => <Mirror f={f} t={0} expr="happy" />], [225, ({ f }) => <Dress f={f} t={0} beat={30} />],
  [300, ({ f }) => <Leave f={f} t={0} />], [360, BusStop], [420, ({ f }) => <Bus f={f} t={0} expr="happy" />], [510, ({ f }) => <Work f={f} t={0} start />], [600, ({ f }) => <Work f={f} t={0.1} z={[1.9, 2.0]} />],
  // Tuesday: tired
  [690, ({ f }) => <Alarm f={f} day="TUE" hit={36} t={0.35} />], [735, ({ f }) => <Wake f={f} t={0.45} len={60} />], [795, ({ f }) => <Dress f={f} t={0.35} beat={15} />], [840, ({ f }) => <Bus f={f + 40} t={0.4} expr="neutral" />], [900, ({ f }) => <Work f={f} t={0.4} />],
  [960, ({ f }) => <Work f={f} t={0.4} lunch />], [1035, ({ f }) => <Work f={f + 30} t={0.5} />], [1080, ({ f }) => <Home f={f} t={0.45} />],
  // Wednesday: the same, faster
  [1170, ({ f }) => <Alarm f={f} day="WED" hit={22} t={0.6} />], [1200, ({ f }) => <Wake f={f} t={0.7} len={34} />], [1230, ({ f }) => <Mirror f={f} t={0.6} expr="sleepy" />], [1260, ({ f }) => <Bus f={f + 90} t={0.65} expr="deadpan" rain />], [1290, ({ f }) => <Work f={f} t={0.6} />],
  [1320, Screen], [1350, ({ f }) => <Bus f={f + 150} t={0.7} expr="deadpan" night={1} />], [1380, Asleep],
  [1410, ({ f }) => <Alarm f={f} day="THU" hit={10} t={0.7} />], [1425, ({ f }) => <Work f={f} t={0.65} />], [1440, ({ f }) => <Alarm f={f} day="FRI" hit={10} t={0.7} />], [1455, ({ f }) => <Work f={f + 20} t={0.7} />],
  // years
  [1470, ({ f }) => <Years f={f} from={5} to={13} len={180} t={0.3} />], [1650, ({ f }) => <Forgotten f={f} a={0} b={0.55} len={105} />, 10], [1755, ({ f }) => <Seasons f={f} len={105} />, 6],
  [1860, ({ f }) => <Years f={f} from={18} to={28} len={120} t={0.7} />], [1980, ({ f }) => <Forgotten f={f} a={0.55} b={1.25} len={90} />, 10],
  [2070, ({ f }) => <Alarm f={f} day="MON" hit={10} t={1} />], [2085, ({ f }) => <Mirror f={f} t={1} expr="deadpan" />], [2100, ({ f }) => <Bus f={f + 200} t={1} expr="deadpan" />], [2115, ({ f }) => <Work f={f} t={1} />],
  // one more afternoon
  [2130, Blank], [2280, Stare, 8], [2370, Clock5], [2430, ShutDown], [2520, WalkAway, 8],
];
const SHOTS: Shot[] = ROWS.map(([a, C, x]) => [a, x ?? 0, C]);
/** Colour drains out of his life across the scene. */
const colour = (f: number) => keys(f, [[0, 1], [690, 0.95], [1170, 0.8], [1470, 0.7], [2130, 0.42], [2700, 0.34]]);
export const Scene4: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill><Play shots={SHOTS} total={SCENE4_FRAMES} colour={colour} vignette={(q) => lerp(0.35, 1, lin(q, 700, 2200))} /><AbsoluteFill style={{ backgroundColor: "#0c0d18", opacity: Math.max(1 - ease(f, 4, 24), ease(f, 2645, 2692)) }} /></AbsoluteFill>;
};
