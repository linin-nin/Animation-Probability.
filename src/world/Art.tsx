import React from "react";
import { FONT, INK, LINE, Layout, POP, SET, stageX } from "../stickman/theme";
import { Stickman } from "../stickman/Stickman";
import { CAST, accentHex, designOf } from "../stickman/cast";
import { poseAt } from "../stickman/poses";
import { smooth } from "../stickman/rig";
import type { Expr } from "../stickman/Face";
import { rnd } from "./backgrounds/kit";

// Story props: everything an explainer or motivation video needs that is not furniture
// (SetProps) or hand-held (HandProps). Each item sits on the stage like an actor (x in stage
// units, y = height above the ground), or rides on an anchor (`at: "pip.top"`), and can be
// animated with `keys`. Drawn in ink at character weight, except scenery (pit, sea, split).
export type ArtName = keyof typeof ART;
export interface ArtKey { t: number; x?: number; y?: number; k?: number; r?: number; o?: number; v?: number }
export interface ArtItem {
  name: ArtName;
  x?: number; y?: number; k?: number; r?: number; o?: number; // position, scale, rotation, opacity
  v?: number;              // the prop's own value (fill level, growth, progress…), 0…1
  t?: number; end?: number; // on screen between these seconds (pops in when t > 0)
  pop?: boolean;
  keys?: ArtKey[];         // eased keyframes for any of the numbers above
  at?: string;             // anchor "<actor>.top" | "<actor>.hand" | "<actor>.handB"; x, y become offsets (world units)
  layer?: "back" | "front" | "screen";
  text?: string; sub?: string; color?: string; w?: number; h?: number; kind?: string; n?: number; flip?: boolean;
  who?: string; pose?: string; face?: Expr;
}
interface P { it: ArtItem; f: number; age: number; L: Layout; v: number; w2: (x: number) => number }

const ink = { stroke: INK, strokeWidth: LINE * 0.8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const thin = { ...ink, strokeWidth: 7 };
const BAD = "#e0434b", GOOD = "#17b3a3", CARD = "#fffdf7";
const popK = (a: number) => (a < 0 ? 0 : a < 5 ? (a / 5) * 1.15 : a < 9 ? 1.15 - ((a - 5) / 4) * 0.15 : 1);
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** Visible width of a string in letters: Khmer vowels signs and subscripts take (almost) none. */
export const textLen = (s: string) => [...s.replace(/\u17d2./g, "")].reduce((n, c) => n + (/[\u17b4-\u17bd\u17c6-\u17d3]/.test(c) ? 0 : /[\u17be-\u17c5]/.test(c) ? 0.5 : c === " " ? 0.4 : 1), 0);

export const Txt: React.FC<{ x?: number; y?: number; size: number; color?: string; outline?: boolean; anchor?: "start" | "middle"; children: React.ReactNode }> = ({ x = 0, y = 0, size, color = INK, outline, anchor = "middle", children }) => (
  <text x={x} y={y} fontFamily={FONT} fontWeight={900} fontSize={size} fill={color} textAnchor={anchor}
    {...(outline ? { stroke: CARD, strokeWidth: size * 0.22, strokeLinejoin: "round" as const, paintOrder: "stroke" } : {})}>{children}</text>
);
/** Small figure inside bubbles, phones and mirrors: always the real Stickman. */
const Mini: React.FC<{ who: string; pose: string; face: Expr; f: number; x?: number; y?: number; k?: number; facing?: 1 | -1; hold?: "phone" | "trophy" | "book" | "balloon" }> = ({ who, pose, face, f, x = 0, y = 0, k = 0.4, facing = 1, hold }) => (
  <Stickman design={CAST[who] ?? designOf({ id: who })} pose={poseAt(pose, f)} facing={facing} x={x} y={y} scale={k} expr={face} frame={f} shadow={false} hold={hold} />
);
const Cross: React.FC<{ s?: number; c?: string }> = ({ s = 30, c = BAD }) => <path d={`M ${-s} ${-s} L ${s} ${s} M ${s} ${-s} L ${-s} ${s}`} stroke={c} strokeWidth={s * 0.55} strokeLinecap="round" fill="none" />;
const Check: React.FC<{ s?: number; c?: string }> = ({ s = 30, c = GOOD }) => <path d={`M ${-s} 0 L ${-s * 0.25} ${s * 0.75} L ${s} ${-s * 0.75}`} stroke={c} strokeWidth={s * 0.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />;
const star = (r: number) => range(10).map((i) => { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, q = i % 2 ? r * 0.48 : r; return `${i ? "L" : "M"} ${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join(" ") + " Z";
const swell = (x0: number, x1: number, y: number, amp: number, ph: number, depth: number) => {
  let d = `M ${x0} ${y + depth} L ${x0} ${y}`;
  for (let x = x0; x <= x1; x += 40) d += ` L ${x} ${(y + Math.sin(x * 0.008 + ph) * amp + Math.sin(x * 0.019 + ph * 1.7) * amp * 0.35).toFixed(1)}`;
  return d + ` L ${x1} ${y + depth} Z`;
};

export const ART = {
  // ── words on screen ──────────────────────────────────────────────
  card: ({ it }: P) => {
    const big = it.text ?? "", size = it.h ?? 84, sub = it.sub, ss = size * 0.5;
    const w = Math.max(textLen(big) * size * 0.76, sub ? textLen(sub) * ss * 0.76 : 0) + 110, h = size * 1.75 + (sub ? ss * 1.7 : 0);
    return <g><rect x={-w / 2 + 12} y={-h / 2 + 12} width={w} height={h} rx={30} fill={INK} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={30} fill={CARD} {...ink} strokeWidth={9} />
      <Txt y={-h / 2 + size * 1.2} size={size} color={it.color ?? POP}>{big}</Txt>{sub && <Txt y={h / 2 - ss * 0.8} size={ss}>{sub}</Txt>}</g>;
  },
  label: ({ it }: P) => <Txt size={it.h ?? 54} color={it.color} outline y={(it.h ?? 54) * 0.35}>{it.text}</Txt>,
  /** Chapter opener: giant numeral and the point, on the left half of the frame. */
  chapter: ({ it, age, L }: P) => {
    const rows = (it.text ?? "").split("|"), e = smooth(Math.min(1, age / 10));
    return <g transform={`translate(${L.W * 0.36} ${L.H * 0.47})`}>
      <g transform={`translate(${-L.W * 0.2} 0) scale(${popK(age)}) rotate(${-4 + Math.sin(age * 0.05)})`}><circle r={150} cx={12} cy={12} fill={INK} /><circle r={150} fill={it.color ?? POP} {...ink} strokeWidth={12} /><Txt y={64} size={190} color={CARD}>{it.sub}</Txt></g>
      <g opacity={e} transform={`translate(${(1 - e) * 60} 0)`}>{rows.map((r, i) => <Txt key={i} anchor="start" x={-L.W * 0.09} y={(i - (rows.length - 1) / 2) * 112 + 26} size={it.h ?? 76} color={i === rows.length - 1 ? "#d9481a" : INK}>{r}</Txt>)}</g></g>;
  },
  title: ({ it, age, L }: P) => {
    const e = popK(age), s = it.h ?? 104, w = textLen(it.text ?? "") * s * 0.78 + 150;
    return <g transform={`translate(${L.W / 2} ${L.H * (it.y ?? 0.27)}) scale(${e}) rotate(-1.5)`}><rect x={-w / 2 + 14} y={-s * 1.05 + 14} width={w} height={s * 2.1} rx={40} fill={INK} /><rect x={-w / 2} y={-s * 1.05} width={w} height={s * 2.1} rx={40} fill={POP} {...ink} /><Txt y={s * 0.32} size={s} color={CARD}>{it.text}</Txt></g>;
  },
  mark: ({ it }: P) => (it.kind === "check" ? <Check s={40} /> : it.kind === "cross" ? <Cross s={36} /> : <Txt size={it.h ?? 120} y={40} color={it.color ?? POP} outline>{it.text ?? "?"}</Txt>),
  meter: ({ it, v }: P) => { const w = it.w ?? 340, c = it.color ?? GOOD; return <g><rect x={-w / 2 - 34} y={-112} width={w + 68 + (it.sub === "%" ? 130 : 0)} height={162} rx={34} fill={CARD} {...thin} /><rect x={-w / 2} y={-22} width={w} height={44} rx={22} fill={CARD} {...ink} /><rect x={-w / 2 + 9} y={-13} width={Math.max(0, (w - 18) * v)} height={26} rx={13} fill={c} />
    <Txt y={-46} size={44} outline>{it.text}</Txt>{it.sub === "%" && <Txt x={w / 2 + 70} y={16} size={44} outline>{Math.round(v * 100)}%</Txt>}</g>; },
  battery: ({ v }: P) => <g><rect x={-70} y={-38} width={140} height={76} rx={16} fill={CARD} {...ink} /><rect x={74} y={-16} width={16} height={32} rx={5} fill={INK} /><rect x={-56} y={-24} width={112 * v} height={48} rx={7} fill={v < 0.35 ? BAD : v < 0.65 ? "#ffc23c" : "#5bbf4a"} /></g>,

  // ── bubbles: what someone imagines, says or judges ───────────────
  bubble: ({ it, f }: P) => {
    const W = it.w ?? 460, H = it.h ?? 330, dir = it.flip ? -1 : 1, kind = it.kind;
    const inside = kind === "family" ? <g><path d={`M -150 40 L 0 -70 L 150 40 Z`} fill="#f2c39a" /><rect x={-120} y={40} width={240} height={70} fill="#f6e2c8" /><Mini who="rex" pose="happy" face="joy" f={f} x={-85} y={112} k={0.32} /><Mini who="dot" pose="love" face="love" f={f} x={85} y={112} k={0.32} facing={-1} /><Mini who="bo" pose="cheer" face="joy" f={f} y={112} k={0.27} /></g>
      : kind === "doors" ? <g>{[-120, 0, 120].map((x, i) => <g key={x} transform={`translate(${x} 105)`}><path d="M -44 0 L -44 -170 L 44 -170 L 44 0 Z" fill="#ffe9ae" {...thin} /><path d="M -44 0 L -44 -170 L 18 -150 L 18 16 Z" fill={["#ff6a3d", "#17b3a3", "#7b5cff"][i]} {...thin} /><circle cx={4} cy={-68} r={6} fill="#ffc23c" /></g>)}</g>
      : kind === "success" ? <g><path d="M -120 112 L -120 66 L -45 66 L -45 26 L 45 26 L 45 50 L 120 50 L 120 112 Z" fill="#ffd98a" {...thin} /><Mini who="rex" pose="proud" face="joy" f={f} y={24} k={0.24} hold="trophy" /></g>
      : kind === "dream" ? <g><path d="M -190 112 L -60 20 L 10 66 L 60 40 L 190 112 Z" fill="#b8cbc4" /><path d="M -20 28 L -20 -86 L 40 -64 L -20 -42" fill={POP} {...thin} /><Mini who="pip" pose="proud" face="joy" f={f} x={-72} y={26} k={0.24} /></g>
      : kind === "judge" ? <Mini who="pip" pose="sad" face="embarrassed" f={f} y={118} k={0.4} />
      : <Txt size={it.n ?? 120} y={(it.n ?? 120) * 0.34} color={it.color ?? INK}>{it.text}</Txt>;
    const b = Math.sin(f * 0.06) * 5;
    return <g transform={`translate(0 ${b})`}><circle cx={-dir * W * 0.36} cy={H * 0.62} r={24} fill={CARD} {...thin} /><circle cx={-dir * W * 0.46} cy={H * 0.8} r={13} fill={CARD} {...thin} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={Math.min(W, H) * 0.42} fill={CARD} {...ink} />{inside}</g>;
  },
  say: ({ it, f }: P) => { const W = it.w ?? 170, d = it.flip ? -1 : 1; return <g transform={`rotate(${Math.sin(f * 0.09 + (it.x ?? 0) * 9) * 3})`}><path d={`M ${d * 10} 50 L ${d * 60} 50 L ${d * 62} 104 Z`} fill={CARD} {...thin} /><rect x={-W / 2} y={-62} width={W} height={122} rx={44} fill={CARD} {...thin} /><path d={`M ${d * 16} 54 L ${d * 54} 54`} stroke={CARD} strokeWidth={12} /><Txt size={it.h ?? 76} y={(it.h ?? 76) * 0.32} color={it.color}>{it.text}</Txt></g>; },
  scribble: ({ v, f }: P) => <g fill="none" stroke="#4b4660" strokeWidth={9} strokeLinecap="round">{range(9).map((i) => { const on = Math.min(1, Math.max(0, v * 9 - i)), r = 46 + i * 15; return on > 0 && <ellipse key={i} rx={r * 1.35} ry={r * 0.62} transform={`translate(${Math.sin(i * 2.1) * 26} ${Math.cos(i * 1.7) * 16}) rotate(${i * 37 + f * (i % 2 ? 1.4 : -1.1)})`} strokeDasharray={`${on * r * 5} 999`} />; })}</g>,
  raincloud: ({ f }: P) => <g>{range(14).map((i) => { const a = (f * 9 + i * 53) % 330; return <path key={i} d={`M ${-125 + (i * 71) % 250} ${40 + a} l -4 26`} stroke="#7fa6c9" strokeWidth={6} strokeLinecap="round" opacity={0.85} />; })}
    <g transform={`translate(${Math.sin(f * 0.05) * 8} 0)`}><path d="M -140 46 q -56 -6 -46 -56 q 14 -44 66 -36 q 24 -62 92 -48 q 56 10 62 56 q 64 -10 72 38 q 0 44 -48 46 Z" fill="#8f94a8" {...ink} /></g></g>,
  orbit: ({ it, f }: P) => <g>{range(it.n ?? 6).map((i) => { const a = f * 0.035 + (i / (it.n ?? 6)) * Math.PI * 2; return <g key={i} transform={`translate(${Math.cos(a) * 270} ${Math.sin(a) * 90}) scale(${0.75 + 0.3 * Math.sin(a)})`} opacity={0.65 + 0.35 * Math.sin(a)}><circle r={50} fill={CARD} {...thin} /><Cross s={20} /></g>; })}</g>,
  eyes: ({ f, L }: P) => <g>{range(16).filter((i) => Math.abs(((i * 0.618) % 1) * 0.9 - 0.45) > 0.13 || i < 4).map((i) => { const x = L.W * (0.05 + ((i * 0.618) % 1) * 0.9), y = L.H * (0.07 + (Math.floor(i / 4) / 4) * 0.5 + rnd(i) * 0.05), dx = (L.W / 2 - x) / L.W * 26, bl = (f + i * 23) % 80 < 4 ? 0.1 : 1, k = popK(f - i * 2.5); return <g key={i} transform={`translate(${x} ${y}) scale(${k} ${k * bl})`}><ellipse rx={56} ry={33} fill={CARD} {...thin} /><circle cx={dx} cy={8} r={17} fill={INK} /></g>; })}</g>,

  // ── places drawn as props ────────────────────────────────────────
  /** A deep hole: floor on the ground line, rim `h` units up, light falling in. Climb it with the `climb` pose and `y`. */
  pit: ({ it, f, L }: P) => { const h = it.h ?? 1000, w = it.w ?? 330, W = 2600; return <g>
    <rect x={-W} y={-h - 1400} width={W * 2} height={1400 + h + 20} fill="#f8e1c4" /><circle cx={420} cy={-h - 420} r={150} fill="#fff3d6" />
    <rect x={-w - 60} y={-h} width={2 * w + 120} height={h} fill="#6b5a52" /><path d={`M ${-w - 40} ${-h} L ${w + 40} ${-h} L ${w} 0 L ${-w} 0 Z`} fill="#6b5a52" /><path d={`M ${-w * 0.7} ${-h} L ${w * 0.7} ${-h} L ${w * 0.98} 0 L ${-w * 0.98} 0 Z`} fill="#ffe9ae" opacity={0.2 + 0.03 * Math.sin(f * 0.05)} />
    {[-1, 1].map((d) => <g key={d}><path d={`M ${d * W} ${-h} L ${d * (w + 40)} ${-h} L ${d * (w + 14)} ${-h * 0.72} L ${d * (w + 32)} ${-h * 0.5} L ${d * w} ${-h * 0.25} L ${d * (w + 6)} 0 L ${d * W} 0 Z`} fill="#8a7263" />
      <path d={`M ${d * W} ${-h} L ${d * (w + 40)} ${-h}`} stroke="#9fb88f" strokeWidth={44} strokeLinecap="round" />
      {range(16).map((i) => <ellipse key={i} cx={d * (w + 130 + rnd(i) * 1100)} cy={-60 - rnd(i + 20) * (h - 140)} rx={22 + rnd(i + 4) * 34} ry={14 + rnd(i + 8) * 14} fill="#7a6456" />)}</g>)}
    <rect x={-W} y={0} width={W * 2} height={900} fill="#75604f" /></g>; },
  split: ({ it, L, f }: P) => { const s = L.H; return <g transform="translate(0 0)"><rect x={-L.W} y={-s} width={L.W} height={s * 2} fill="#f8dfb8" /><circle cx={-L.W * 0.36} cy={-L.H * 0.56} r={90} fill="#ffc76a" />{range(12).map((i) => <path key={i} transform={`translate(${-L.W * 0.36} ${-L.H * 0.56}) rotate(${i * 30 + f * 0.4})`} d="M 112 0 L 146 0" stroke="#ffc76a" strokeWidth={12} strokeLinecap="round" />)}
    <rect x={0} y={-s} width={L.W} height={s * 2} fill="#5a5f86" />{range(16).map((i) => <circle key={i} cx={60 + rnd(i) * 860} cy={-420 - rnd(i + 9) * 480} r={4} fill="#f3eee4" opacity={0.4 + 0.5 * Math.abs(Math.sin(f * 0.05 + i))} />)}<path d="M 760 -760 a 74 74 0 1 0 60 110 a 60 60 0 1 1 -60 -110" fill="#f3eee4" />
    <rect x={-L.W} y={0} width={L.W} height={s} fill="#e2bd8c" /><rect x={0} y={0} width={L.W} height={s} fill="#484c70" /><path d={`M 0 ${-s} L 0 ${s}`} stroke={CARD} strokeWidth={18} />{it.text && null}</g>; },
  /** Sky for scenes without a set: color, and drifting clouds. */
  sky: ({ it, f, L }: P) => <g><rect x={-L.W * 1.5} y={-L.H * 2} width={L.W * 3} height={L.H * 3.5} fill={it.color ?? "#d6e6ea"} /><rect x={-L.W * 1.5} y={-420} width={L.W * 3} height={1200} fill="#f8f3e6" opacity={it.v ?? 0.6} />{range(7).map((i) => { const x = -1500 + i * 500 + rnd(i) * 200 + f * 0.5, y = -520 - rnd(i + 5) * 330; return <g key={i} fill="#fbfaf5" opacity={it.kind === "storm" ? 0.25 : 0.9}><ellipse cx={x} cy={y} rx={150} ry={38} /><ellipse cx={x + 40} cy={y - 28} rx={80} ry={40} /></g>; })}</g>,
  sea: ({ it, f, L }: P) => { const amp = 14 + (it.v ?? 0) * 46, x = L.W * 1.3; return <g><path d={swell(-x, x, -30, amp, f * 0.05, 900)} fill="#8fb7c4" /></g>; },
  seaFront: ({ it, f, L }: P) => { const amp = 14 + (it.v ?? 0) * 40, x = L.W * 1.3; return <g><path d={swell(-x, x, 22, amp, f * 0.07 + 2, 900)} fill="#6f9fb0" /><path d={swell(-x, x, 86, amp, -f * 0.05, 900)} fill="#5e8fa2" /></g>; },
  boat: ({ it, f }: P) => <g><path d="M 130 -40 L 130 -640" {...ink} strokeWidth={16} /><path d={`M 116 -620 Q ${-150 - Math.sin(f * 0.08) * 20} -430 ${-190 - Math.sin(f * 0.08) * 24} -210 L 116 -210 Z`} fill={it.color ?? CARD} {...ink} /><path d={`M 144 -600 Q ${270 + Math.sin(f * 0.08) * 14} -420 310 -230 L 144 -230 Z`} fill={POP} {...ink} /></g>,
  hull: ({ f }: P) => <g><path d="M -400 -110 L 400 -110 Q 350 50 250 70 L -260 70 Q -360 40 -400 -110 Z" fill={SET.wood} {...ink} /><path d="M -376 -56 L 378 -56" {...thin} /><g transform={`translate(-60 -205) rotate(${Math.sin(f * 0.09) * 40})`}><circle r={62} fill="none" {...ink} strokeWidth={15} />{range(8).map((i) => <path key={i} transform={`rotate(${i * 45})`} d="M 0 0 L 82 0" {...thin} />)}<circle r={14} fill={POP} {...thin} /></g><path d="M -60 -140 L -60 -110" {...ink} /></g>,
  stairs: ({ it, v }: P) => { const n = it.n ?? 6, w = it.w ?? 170, h = it.h ?? 62; return <g>{range(n).map((i) => { const on = v >= 1 ? 1 : popK((v * n - i) * 9); return on > 0 && <g key={i} transform={`translate(${i * w + w / 2} 0) scale(1 ${Math.min(1.06, on)})`}><rect x={-w / 2} y={-(i + 1) * h} width={w} height={(i + 1) * h} fill={it.color ?? "#f2c39a"} {...ink} />{it.kind === "cross" && <g transform={`translate(0 ${-(i + 1) * h + 34})`}><Cross s={14} /></g>}</g>; })}
    {it.text !== "noflag" && v >= 1 && <g transform={`translate(${n * w - w * 0.3} ${-n * h})`}><path d="M 0 0 L 0 -270" {...ink} /><path d="M 0 -270 L 120 -230 L 0 -185 Z" fill={POP} {...ink} /></g>}</g>; },
  startline: ({ f }: P) => <g>{range(4).map((i) => <g key={i}>{[0, 1].map((j) => <path key={j} transform={`translate(${i * 14 - j * 34} ${8 + i * 22})`} d="M 0 0 L 34 0 L 48 22 L 14 22 Z" fill={(i + j) % 2 ? INK : CARD} />)}</g>)}<path d="M -20 0 L -20 -620" {...ink} /><g transform="translate(-20 -620)"><path d={`M 0 0 Q 80 ${-20 + Math.sin(f * 0.15) * 16} 170 0 L 170 100 Q 80 ${80 + Math.sin(f * 0.15) * 16} 0 100 Z`} fill={GOOD} {...ink} /></g></g>,
  podium: () => <g><path d="M -210 0 L -210 -110 L -75 -110 L -75 -180 L 75 -180 L 75 -80 L 210 -80 L 210 0 Z" fill="#ffd98a" {...ink} /><Txt y={-60} size={90}>1</Txt></g>,

  // ── things ───────────────────────────────────────────────────────
  bed: () => <g><path d="M -330 0 L -330 -260 M 330 0 L 330 -150" {...ink} strokeWidth={18} /><rect x={-330} y={-118} width={660} height={74} rx={18} fill={CARD} {...ink} /><rect x={-318} y={-160} width={140} height={52} rx={22} fill="#dbe7ea" {...ink} /></g>,
  blanket: ({ it, f }: P) => { const b = Math.sin(f * 0.06) * 5; return <path d={`M -120 -100 Q -110 ${-206 - b} -30 ${-196 - b} Q 120 ${-186 - b} 322 -150 L 330 -74 L -120 -74 Z`} fill={it.color ?? "#17b3a3"} {...ink} />; },
  sofa: ({ it }: P) => <g><rect x={-300} y={-300} width={600} height={220} rx={50} fill={it.color ?? "#b9a7d6"} {...ink} /><rect x={-270} y={-120} width={540} height={76} rx={24} fill={it.color ?? "#b9a7d6"} {...ink} /><path d="M -240 -44 L -240 0 M 240 -44 L 240 0" {...ink} /><rect x={-340} y={-200} width={84} height={160} rx={36} fill={it.color ?? "#b9a7d6"} {...ink} /><rect x={256} y={-200} width={84} height={160} rx={36} fill={it.color ?? "#b9a7d6"} {...ink} /></g>,
  clock: ({ it, f }: P) => { const sp = it.v ?? 0.2; return <g><circle r={96} fill={CARD} {...ink} />{range(12).map((i) => <path key={i} transform={`rotate(${i * 30})`} d="M 0 -76 L 0 -66" {...thin} strokeWidth={5} />)}<path transform={`rotate(${f * sp * 60})`} d="M 0 0 L 0 -62" {...thin} /><path transform={`rotate(${(it.n ?? 0) + f * sp * 5})`} d="M 0 0 L 0 -40" {...ink} /><circle r={9} fill={POP} /></g>; },
  boulder: ({ it }: P) => <g transform="translate(0 -150)"><path transform={`rotate(${it.r ?? 0})`} d="M -150 20 L -122 -92 L -30 -152 L 82 -130 L 150 -36 L 134 78 L 44 146 L -84 132 Z" fill="#a9a6ad" {...ink} /><path d="M -60 -60 l 40 -24 M 30 20 l 50 18 M -40 60 l 26 20" {...thin} /></g>,
  rock: () => <path d="M -52 0 L -40 -44 L 4 -62 L 46 -34 L 54 0 Z" fill="#a9a6ad" {...ink} />,
  wall: ({ it }: P) => { const h = it.h ?? 640; return <g><rect x={-90} y={-h} width={180} height={h} fill="#c98d70" {...ink} />{range(Math.floor(h / 64)).map((i) => <path key={i} d={`M -90 ${-i * 64} L 90 ${-i * 64} M ${i % 2 ? -30 : 34} ${-i * 64} l 0 -64`} {...thin} strokeWidth={5} />)}</g>; },
  bus: ({ f }: P) => <g><rect x={-430} y={-400} width={860} height={330} rx={44} fill={POP} {...ink} />{range(5).map((i) => <rect key={i} x={-390 + i * 150} y={-350} width={120} height={120} rx={14} fill="#dbe7ea" {...thin} />)}<rect x={362} y={-350} width={58} height={150} rx={12} fill="#dbe7ea" {...thin} /><Txt y={-125} size={64} color={CARD}>ឱកាស</Txt>{[-260, 260].map((x) => <g key={x} transform={`translate(${x} -62) rotate(${f * 14})`}><circle r={62} fill="#3a3846" {...ink} /><circle r={24} fill={CARD} /><path d="M -20 0 L 20 0" {...thin} /></g>)}</g>,
  signpost: ({ it }: P) => { const a = it.text ?? "", b = it.sub ?? ""; return <g><path d="M 0 0 L 0 -600" {...ink} strokeWidth={18} /><path d="M -40 -590 L -300 -590 L -350 -535 L -300 -480 L -40 -480 Z" transform="translate(50 0)" fill="#d5d1da" {...ink} /><Txt x={-120} y={-514} size={50}>{a}</Txt><path d="M 40 -450 L 330 -450 L 380 -395 L 330 -340 L 40 -340 Z" transform="translate(-50 0)" fill={POP} {...ink} /><Txt x={130} y={-374} size={50} color={CARD}>{b}</Txt></g>; },
  mirror: ({ it, f }: P) => <g><clipPath id="mir"><rect x={-150} y={-660} width={300} height={600} rx={140} /></clipPath><path d="M -120 -60 L -170 0 M 120 -60 L 170 0" {...ink} /><rect x={-150} y={-660} width={300} height={600} rx={140} fill="#dbeaf0" /><g clipPath="url(#mir)"><Mini who="pip" pose={it.pose ?? "point"} face={it.face ?? "thinking"} f={f} x={30} y={-20} k={0.96} facing={-1} /><path d="M -110 -200 L 20 -600 M -60 -160 L 80 -580" stroke="#fff" strokeWidth={20} opacity={0.5} /></g><rect x={-150} y={-660} width={300} height={600} rx={140} fill="none" stroke={INK} strokeWidth={26} /><rect x={-150} y={-660} width={300} height={600} rx={140} fill="none" stroke="#ffc23c" strokeWidth={11} /></g>,
  books: ({ it }: P) => <g>{range(it.n ?? 4).map((i) => <rect key={i} x={-70 + (i % 2) * 14} y={-(i + 1) * 32} width={140} height={32} rx={5} fill={["#ff6a3d", "#17b3a3", "#ffc23c", "#7b5cff", "#ff5c8a"][i % 5]} {...thin} />)}</g>,
  notebook: () => <g><path d="M 0 0 L -86 -10 L -80 -26 L 0 -14 L 80 -26 L 86 -10 Z" fill={CARD} {...thin} /></g>,
  meal: () => <g><ellipse rx={100} ry={18} fill={CARD} {...thin} /><path d="M -70 -8 Q -60 -70 -10 -44 Q 20 -84 70 -10 Z" fill="#5bbf4a" {...thin} /><circle cx={-20} cy={-36} r={15} fill={BAD} {...thin} strokeWidth={5} /><circle cx={34} cy={-30} r={15} fill="#ffc23c" {...thin} strokeWidth={5} /></g>,
  barbell: () => <g><path d="M -250 0 L 250 0" {...ink} />{[-1, 1].map((d) => <g key={d}><rect x={d * 196 - 17} y={-74} width={34} height={148} rx={10} fill={POP} {...ink} /><rect x={d * 236 - 14} y={-48} width={28} height={96} rx={8} fill="#3a3846" {...ink} /></g>)}</g>,
  treadmill: ({ f }: P) => <g><path d="M 210 -30 L 250 -330 L 170 -330" fill="none" {...ink} strokeWidth={18} /><rect x={-250} y={-44} width={500} height={44} rx={22} fill="#3a3846" {...ink} />{range(7).map((i) => <path key={i} d={`M ${230 - ((i * 70 + f * 14) % 470)} -44 l -20 0`} stroke="#9a96a3" strokeWidth={8} />)}</g>,
  network: ({ it, v, f }: P) => { const who = ["dot", "rex", "bo", "extra", "kim", "lee", "sam", "nou"], n = who.length; return <g>{who.map((w, i) => { const a = Math.PI + (i / (n - 1)) * Math.PI, x = Math.cos(a) * 640, y = Math.sin(a) * 330 - 60, on = Math.min(1, Math.max(0, v * n - i)); return on > 0 && <g key={w}><path d={`M 0 0 L ${x * on} ${y * on}`} stroke={POP} strokeWidth={9} strokeDasharray="4 20" strokeLinecap="round" />{on >= 1 && <g transform={`translate(${x} ${y})`}><circle r={78} fill={CARD} {...ink} /><clipPath id={`nw${i}`}><circle r={74} /></clipPath><g clipPath={`url(#nw${i})`}><Mini who={w} pose="stand" face={i % 2 ? "happy" : "joy"} f={f} y={285} k={0.6} /></g></g>}</g>; })}{it.text}</g>; },
  stove: ({ it, f }: P) => <g><rect x={-170} y={-230} width={340} height={230} rx={12} fill="#e9eef0" {...ink} /><rect x={-120} y={-160} width={240} height={110} rx={12} fill="#4a4658" {...thin} />{[-70, 0, 70].map((x) => <circle key={x} cx={x} cy={-196} r={11} fill={INK} />)}
    <path d="M -90 -282 L 80 -282 L 66 -236 L -76 -236 Z" fill="#3a3846" {...ink} /><path d="M 80 -272 L 210 -290" {...ink} strokeWidth={16} />{(it.v ?? 1) > 0 && range(7).map((i) => { const a = (f * 2.2 + i * 40) % 280; return <circle key={i} cx={-10 + Math.sin(a * 0.03 + i) * 40} cy={-300 - a} r={26 + a * 0.2} fill="#6d687a" opacity={0.7 * (1 - a / 280)} />; })}</g>,
  flasks: ({ f }: P) => <g><path d="M -20 -130 L -20 -80 L -62 0 L 62 0 L 20 -80 L 20 -130 Z" fill="#dff3ef" {...ink} /><path d="M -44 -34 L -62 0 L 62 0 L 44 -34 Z" fill="#ff5c8a" />{range(3).map((i) => <circle key={i} cx={-14 + i * 14} cy={-40 - ((f * 1.5 + i * 25) % 80)} r={7} fill="#ff5c8a" opacity={0.7} />)}</g>,
  picnic: () => <g><path d="M -260 0 L 260 0 L 320 46 L -320 46 Z" fill="#f08f8f" {...thin} /><path d="M -130 0 L -166 46 M 0 0 L 0 46 M 130 0 L 166 46 M -290 23 L 290 23" stroke={CARD} strokeWidth={9} /><path d="M 90 0 L 80 -90 L 230 -90 L 220 0 Z" fill="#cdb08f" {...ink} /><path d="M 100 -90 q 55 -110 110 0" fill="none" {...ink} /></g>,
  phonefeed: ({ f, L }: P) => { const H = 760, sc = (f * 3.4) % 1140; const post = (y: number, i: number) => { const [w, p, bg, h] = ([["rex", "cheer", "#bfe3ea", "trophy"], ["dot", "love", "#f6d0dc", "balloon"], ["bo", "jump", "#ffe2a0", undefined]] as [string, string, string, "trophy" | "balloon" | undefined][])[i % 3]; return <g key={y} transform={`translate(0 ${y})`}><rect x={-180} y={0} width={360} height={350} rx={20} fill={bg} /><Mini who={w} pose={p} face="joy" f={f} y={300} k={0.42} hold={h} /><path d="M -150 332 c -20 -18 -14 -34 0 -22 c 14 -12 20 4 0 22" fill={BAD} stroke={BAD} strokeWidth={6} /><Txt x={-60} y={340} size={34}>{["9,999", "5,210", "8,764"][i % 3]}</Txt></g>; };
    return <g><clipPath id="phf"><rect x={-200} y={-H + 34} width={400} height={H - 68} rx={24} /></clipPath><rect x={-226} y={-H} width={452} height={H} rx={56} fill="#2b2935" {...ink} /><rect x={-200} y={-H + 34} width={400} height={H - 68} rx={24} fill={CARD} /><g clipPath="url(#phf)">{range(6).map((i) => post(-H + 50 + i * 380 - sc, i))}</g>{L ? null : null}</g>; },
  sliders: ({ it, f, L }: P) => { const rows = (it.text ?? "").split("|"), ts = (it.sub ?? "").split(",").map(Number); return <g><rect x={-330} y={-640} width={660} height={rows.length * 145 + 50} rx={34} fill={CARD} {...ink} />{rows.map((r, i) => { const a = f / 30 - ts[i], v = 0.12 + 0.75 * smooth(Math.min(1, Math.max(0, a / 0.9))), y = -520 + i * 145, on = a > 0; return <g key={i} transform={`translate(0 ${y})`}><Txt anchor="start" x={-290} y={-34} size={48} color={on ? "#d9481a" : "#8b8794"}>{r}</Txt><path d="M -285 14 L 285 14" stroke="#ddd6c8" strokeWidth={20} strokeLinecap="round" /><path d={`M -285 14 L ${-285 + 570 * v} 14`} stroke={on ? POP : "#c9c3cf"} strokeWidth={20} strokeLinecap="round" /><circle cx={-285 + 570 * v} cy={14} r={27} fill={CARD} {...ink} /></g>; })}</g>; },
  plans: ({ v, L, f }: P) => { const W = L.W, n = 60, p1 = Math.min(1, v * 2), p2 = Math.min(1, Math.max(0, v * 2 - 1)); const wob = (q: number) => Math.sin(q * 17) * 95 * Math.sin(q * Math.PI) + Math.sin(q * 41) * 40 * Math.sin(q * Math.PI); const x = (q: number) => -W * 0.28 + q * W * 0.56;
    const loop = range(Math.max(1, Math.floor(n * 3 * p2))).map((i) => { const q = i / (n * 3 - 1); return `${i ? "L" : "M"} ${(x(q) + Math.sin(q * 30) * 46).toFixed(1)} ${(wob(q)).toFixed(1)}`; }).join(" ");
    return <g strokeLinecap="round" strokeLinejoin="round" fill="none"><Txt anchor="start" x={-W * 0.42} y={-222} size={62} color={GOOD} outline>ផែនការ</Txt><path d={`M ${x(0)} -240 L ${x(p1)} -240`} stroke={GOOD} strokeWidth={18} />{p1 >= 1 && <g transform={`translate(${x(1)} -240)`}><path d="M -40 -34 L 0 0 L -40 34" stroke={GOOD} strokeWidth={18} /></g>}
      <Txt anchor="start" x={-W * 0.42} y={20} size={62} color={BAD} outline>ជីវិតពិត</Txt><path d={loop} stroke={BAD} strokeWidth={16} />{(() => { const q = Math.max(1, Math.floor(n * 3 * p2)) / (n * 3 - 1); return p2 > 0 ? <Mini who="pip" pose={p2 < 1 ? "panic" : "shrug"} face={p2 < 1 ? "scared" : "dizzy"} f={f} x={x(q) + Math.sin(q * 30) * 46} y={wob(q) - 6} k={0.36} /> : <Mini who="pip" pose={p1 < 1 ? "runInPlace" : "cheer"} face="joy" f={f} x={x(p1)} y={-250} k={0.36} />; })()}</g>; },
  /** Two zones: small bright circle (mine to steer) inside a big grey one (not mine). */
  circles: ({ it, f, v }: P) => { const g = popK(f - 4), o = popK((v - 0.5) * 60); return <g><g transform={`translate(-330 0) scale(${g})`}><circle r={275} fill="#ffd9c8" {...ink} stroke={POP} strokeWidth={16} /><Txt y={-312} size={58} color="#d9481a" outline>{it.text}</Txt></g><g transform={`translate(330 0) scale(${o})`}><circle r={275} fill="#d9d6de" {...ink} stroke="#8b8794" strokeDasharray="26 26" strokeWidth={16} /><Txt y={-312} size={58} color="#5d5968" outline>{it.sub}</Txt></g></g>; },
  orb: ({ it, f, v }: P) => { const r = 70 + Math.sin(f * 0.1) * 5, dull = it.kind === "dull"; return <g transform="translate(0 -112)">{!dull && range(10).map((i) => <path key={i} transform={`rotate(${i * 36 + f})`} d={`M ${r + 26} 0 L ${r + 56 + v * 20} 0`} stroke="#ffc23c" strokeWidth={13} strokeLinecap="round" />)}<circle r={r} fill={dull ? "#a19dab" : POP} {...ink} />{dull ? <Cross s={26} c="#e9e6ee" /> : <path d="M -22 -34 L 34 0 L -22 34 Z" fill={CARD} stroke={CARD} strokeWidth={10} strokeLinejoin="round" />}<Txt y={-r - 70} size={50} color={dull ? "#5d5968" : "#d9481a"} outline>{it.text}</Txt></g>; },
  bigstar: ({ f }: P) => <g transform={`rotate(${Math.sin(f * 0.05) * 8})`}>{range(10).map((i) => <path key={i} transform={`rotate(${i * 36 + f * 0.5})`} d="M 130 0 L 168 0" stroke="#ffc23c" strokeWidth={14} strokeLinecap="round" />)}<path d={star(108)} fill="#ffc23c" {...ink} /></g>,
  ladder: ({ it }: P) => { const h = it.h ?? 620; return <g><path d={`M -56 0 L -56 ${-h} M 56 0 L 56 ${-h}`} {...ink} strokeWidth={16} />{range(Math.floor(h / 74)).map((i) => <path key={i} d={`M -56 ${-50 - i * 74} L 56 ${-50 - i * 74}`} {...ink} />)}</g>; },
  glow: ({ it }: P) => <g opacity={0.5}><circle r={330} fill={it.color ?? "#ffe27a"} opacity={0.25} /><circle r={200} fill={it.color ?? "#ffe27a"} opacity={0.35} /></g>,
  cobweb: () => <g fill="none" stroke="#a7a2b0" strokeWidth={5}><path d="M 0 0 L 130 20 M 0 0 L 100 90 M 0 0 L 20 130 M 60 9 Q 58 40 46 42 Q 24 44 10 62 M 96 15 Q 92 60 74 68 Q 40 72 15 98 M 128 20 Q 120 76 100 90 Q 60 100 20 130" /></g>,
  awning: ({ it }: P) => <g><path d="M -230 0 L -230 -620 M 230 0 L 230 -620" {...ink} /><g transform="translate(0 -160)">{range(6).map((i) => <path key={i} d={`M ${-270 + i * 90} -520 L ${-180 + i * 90} -520 L ${-180 + i * 90} -430 Q ${-225 + i * 90} -376 ${-270 + i * 90} -430 Z`} fill={i % 2 ? CARD : POP} {...ink} />)}<rect x={-150} y={-640} width={300} height={104} rx={18} fill={CARD} {...ink} /><Txt y={-566} size={62} color="#d9481a">{it.text}</Txt></g></g>,
  juice: ({ it }: P) => <g>{range(it.n ?? 3).map((i) => <g key={i} transform={`translate(${-90 + i * 80} 0)`}><path d="M -24 -66 L 24 -66 L 18 0 L -18 0 Z" fill="#ffc23c" {...thin} /><path d="M 4 -66 L 16 -106" {...thin} stroke={BAD} /></g>)}</g>,
  coin: ({ f }: P) => <g transform={`scale(${Math.max(0.2, Math.abs(Math.cos(f * 0.12)))} 1)`}><circle r={34} fill="#ffc23c" {...ink} /><circle r={18} fill="none" stroke="#d99a14" strokeWidth={6} /></g>,
  /** Grows from a seed (v 0) to a full tree (v 1). */
  plant: ({ v, f }: P) => { const h = 30 + 560 * v, sw = Math.sin(f * 0.05) * 5 * v, leaf = (x: number, y: number, r: number, s: number, k: number) => <path key={k} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M 0 0 Q 26 -30 70 0 Q 26 30 0 0 Z" fill="#5bbf4a" {...thin} strokeWidth={6} />;
    const crown = Math.max(0, (v - 0.4) / 0.6); return <g><path d="M -74 8 Q 0 -46 74 8 Z" fill="#a98d72" {...ink} /><path d={`M 0 -14 Q ${sw} ${-h / 2} ${sw * 2} ${-h}`} fill="none" stroke={INK} strokeWidth={18 + 44 * v} strokeLinecap="round" /><path d={`M 0 -14 Q ${sw} ${-h / 2} ${sw * 2} ${-h}`} fill="none" stroke={v < 0.35 ? "#5bbf4a" : "#b8875c"} strokeWidth={4 + 42 * v} strokeLinecap="round" />
      {crown < 0.35 && [0, 1, 2].map((i) => v * 6 > i * 0.7 && leaf(sw * 2, -h + i * 60, i % 2 ? 200 : -30, 0.6 + v, i))}
      {crown > 0 && <g transform={`translate(${sw * 2} ${-h}) scale(${crown})`}>{[[-150, 30, 130], [150, 30, 130], [0, -80, 170]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8cc27a" {...ink} strokeWidth={LINE / Math.max(0.5, crown)} />)}{[[-150, 30, 122], [150, 30, 122], [0, -80, 162]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8cc27a" />)}{crown > 0.9 && [[-170, 40], [-60, -110], [80, -130], [170, 20], [10, 10]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20} fill={BAD} {...thin} strokeWidth={6} />)}</g>}</g>; },
  confettiPop: ({ age }: P) => <g>{range(26).map((i) => { const a = -Math.PI * (0.1 + 0.8 * rnd(i)), v = 16 + rnd(i + 40) * 14, x = Math.cos(a) * v * age, y = Math.sin(a) * v * age + 0.5 * age * age * 0.9; return age < 50 && <rect key={i} x={x} y={y} width={18} height={28} rx={4} fill={accentHex(["orange", "teal", "violet", "yellow", "pink"][i % 5])} transform={`rotate(${age * 9 + i * 30} ${x} ${y})`} />; })}</g>,
} satisfies Record<string, (p: P) => React.ReactNode>;

const SCREEN = new Set<string>(["chapter", "title", "eyes"]);
const FRONT = new Set<string>(["card", "label", "mark", "meter", "battery", "bubble", "say", "scribble", "raincloud", "orbit", "hull", "seaFront", "blanket", "barbell", "books", "notebook", "meal", "juice", "coin", "orb", "confettiPop", "cobweb", "flasks", "stove"]);
export const artLayer = (it: ArtItem) => it.layer ?? (SCREEN.has(it.name) ? "screen" : FRONT.has(it.name) ? "front" : "back");

export const Art: React.FC<{ it: ArtItem; L: Layout; f: number; fps: number; anchor: (name: string) => [number, number] }> = ({ it, L, f, fps, anchor }) => {
  const t = f / fps, t0 = it.t ?? 0;
  if (t < t0 || t >= (it.end ?? 1e9)) return null;
  const at = (k: "x" | "y" | "k" | "r" | "o" | "v", d: number) => {
    const K = [{ t: -1, [k]: it[k] ?? d } as ArtKey, ...(it.keys ?? [])].filter((q) => q[k] !== undefined);
    const i = Math.max(0, K.filter((q) => q.t <= t).length - 1), p = K[i], q = K[i + 1];
    if (!q || i === 0) return p[k]!; // a key holds the start value until its own time
    return p[k]! + (q[k]! - p[k]!) * smooth((t - p.t) / (q.t - p.t));
  };
  const age = f - Math.round(t0 * fps), v = at("v", 1);
  const node = ART[it.name]({ it: { ...it, r: at("r", 0) }, f, age, L, v, w2: (x) => stageX(L, x) });
  if (artLayer(it) === "screen" && SCREEN.has(it.name)) return <>{node}</>;
  const s = L.scale, [ax, ay] = it.at ? anchor(it.at) : [stageX(L, at("x", 0)), L.ground];
  const X = it.at ? ax + at("x", 0) * s : ax, Y = (it.at ? ay : L.ground) - at("y", 0) * s;
  const k = at("k", 1) * ((it.pop ?? t0 > 0) ? popK(age) : 1);
  return <g opacity={at("o", 1)} transform={`translate(${X} ${Y}) scale(${s * k}) rotate(${it.name === "boulder" ? 0 : at("r", 0)})`}>{node}</g>;
};
