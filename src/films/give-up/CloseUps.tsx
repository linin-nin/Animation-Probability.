import React from "react";
import { INK } from "../../stickman/theme";
import { ease, HAND, keys, lerp, lin, Pt, scribble, sequence, Stroke } from "./util";
import { colorTip, Cover, coverState } from "./Cover";
import { SHIRT } from "./alex";

// Looking straight down at the desk (px space, 1920 × 1080).
const ink = { stroke: INK, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const DeskTop: React.FC<{ children: React.ReactNode; /** 0 = lamplight, 1 = plain daylight */ day?: number }> = ({ children, day = 0 }) => (
  <g>
    <defs><radialGradient id="pool" gradientUnits="userSpaceOnUse" cx={1240} cy={330} r={1350}><stop offset="0" stopColor="#fff8e2" /><stop offset="0.35" stopColor="#ffe6b8" /><stop offset="0.7" stopColor="#c39d8c" /><stop offset="1" stopColor="#77709a" /></radialGradient></defs>
    <rect x={-600} y={-500} width={3200} height={2200} fill="#d9ab7c" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -600 ${-200 + i * 200} Q 500 ${-215 + i * 200 + (i % 3) * 14} 2600 ${-196 + i * 200}`} stroke="#c69565" strokeWidth={i % 2 ? 4 : 8} fill="none" />)}
    {children}
    <rect x={-600} y={-500} width={3200} height={2200} fill="url(#pool)" opacity={1 - 0.7 * day} style={{ mixBlendMode: "multiply" }} />
  </g>
);

export const Pen: React.FC<{ x: number; y: number; a?: number; color?: string }> = ({ x, y, a = 38, color = "#2f5fb3" }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}><path d="M 0 0 L -13 -36 H 13 Z" fill="#f3e2c0" {...ink} strokeWidth={7} /><path d="M 0 0 L -4 -11 H 4 Z" fill={INK} /><rect x={-13} y={-250} width={26} height={214} rx={7} fill={color} {...ink} strokeWidth={7} /></g>
);
/** Alex's writing arm: same ink line, dot hand and sleeve as the rig, just close. (x, y) = pen tip. */
export const WritingArm: React.FC<{ x: number; y: number; pen?: string | null; grip?: number; /** sleeve colour, or bare = reaching in from the top right with no sleeve */ sleeve?: string; bare?: boolean }> = ({ x, y, pen, grip = 1, sleeve = SHIRT, bare }) => {
  const hx = x + 62 * grip, hy = y + -78 * grip + 0, ex = bare ? 1700 : 1420 + (x - 960) * 0.55, ey = bare ? -380 : 1330 + (y - 540) * 0.2;
  const cx = lerp(hx, ex, 0.4), cy = lerp(hy, ey, 0.4);
  return <g>
    <path d={`M ${hx + 20} ${hy + 34} L ${ex + 20} ${ey + 34}`} stroke="#000" strokeWidth={70} strokeLinecap="round" opacity={0.1} />
    {pen && <Pen x={x} y={y} color={pen} />}
    <path d={`M ${hx} ${hy} L ${ex} ${ey}`} {...ink} strokeWidth={42} fill="none" />
    <circle cx={hx} cy={hy} r={35} fill={INK} />
    <path d={`M ${cx} ${cy} L ${ex} ${ey}`} {...ink} strokeWidth={118} fill="none" /><path d={`M ${cx} ${cy} L ${ex} ${ey}`} stroke={bare ? "#dfe3ea" : sleeve} strokeWidth={94} strokeLinecap="round" fill="none" />
  </g>;
};

export const NB = { x: 960, y: 560, w: 560, h: 740 };   // spine position, one page's size
export const Page: React.FC<{ side: 1 | -1 }> = ({ side }) => (
  <g transform={`scale(${side} 1)`}>
    <path d={`M 0 ${-NB.h / 2} Q 60 ${-NB.h / 2 - 16} ${NB.w} ${-NB.h / 2} V ${NB.h / 2} Q 60 ${NB.h / 2 - 16} 0 ${NB.h / 2} Z`} fill="#fffaf0" />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M 42 ${-NB.h / 2 + 108 + i * 56} H ${NB.w - 36}`} stroke="#c9d6e6" strokeWidth={3} />)}
    <path d={`M 0 ${-NB.h / 2} H 50 V ${NB.h / 2} H 0 Z`} fill="url(#gut)" />
  </g>
);
export const Notebook: React.FC<{ left?: React.ReactNode; right?: React.ReactNode; flip?: number; flipFront?: React.ReactNode; flipBack?: React.ReactNode }> = ({ left, right, flip = 0, flipFront, flipBack }) => {
  const c = Math.cos(flip * Math.PI), sk = Math.sin(flip * Math.PI) * 13;
  return <g transform={`translate(${NB.x} ${NB.y}) rotate(-2.5)`}>
    <defs><linearGradient id="gut"><stop offset="0" stopColor="#6b5a48" stopOpacity={0.35} /><stop offset="1" stopColor="#6b5a48" stopOpacity={0} /></linearGradient></defs>
    <rect x={-NB.w - 10} y={-NB.h / 2 + 6} width={2 * NB.w + 40} height={NB.h + 22} rx={14} fill="#000" opacity={0.18} />
    <rect x={-NB.w - 18} y={-NB.h / 2 - 16} width={2 * NB.w + 36} height={NB.h + 32} rx={16} fill="#c4553f" {...ink} strokeWidth={9} />
    {[3, 2, 1].map((i) => <rect key={i} x={-NB.w - i * 3} y={-NB.h / 2 + i * 3} width={2 * NB.w + i * 6} height={NB.h} fill={i % 2 ? "#e9dfca" : "#fffaf0"} />)}
    <Page side={-1} /><Page side={1} />{left}{right}
    {flip > 0 && flip < 1 && <g transform={`skewY(${c > 0 ? -sk : sk}) scale(${c} 1)`}><Page side={1} />{c > 0 ? flipFront : <g transform="scale(-1 1)">{flipBack}</g>}<rect y={-NB.h / 2} width={NB.w} height={NB.h} fill="#6b5a48" opacity={0.16 * Math.sin(flip * Math.PI)} /></g>}
  </g>;
};
/** Notebook-space point → screen. */
export const nb = ([x, y]: Pt): Pt => { const r = (-2.5 * Math.PI) / 180; return [NB.x + x * Math.cos(r) - y * Math.sin(r), NB.y + x * Math.sin(r) + y * Math.cos(r)]; };

export const LINE1 = "MY DREAM: BECOME A WRITER.", LINE2 = "One day, I will become a writer.";
/** Handwritten text revealed left to right, k = 0…1. */
export const Written: React.FC<{ id: string; text: string; x: number; y: number; w: number; size: number; k: number }> = ({ id, text, x, y, w, size, k }) => (
  <g><clipPath id={id}><rect x={x - 10} y={y - size} width={10 + (w + 6) * k} height={size * 1.5} /></clipPath>
    <text x={x} y={y} fontFamily={HAND} fontSize={size} fill={INK} textLength={w} lengthAdjust="spacingAndGlyphs" clipPath={`url(#${id})`}>{text}</text></g>
);

/** Shot 3: blank page → picks up the pen → writes the first two lines. f = 0…200 */
export const FirstWords: React.FC<{ f: number }> = ({ f }) => {
  const a = lin(f, 62, 118), b = lin(f, 130, 186), y0 = -NB.h / 2;
  const L1 = { x: 44, y: y0 + 100, w: 470 }, L2 = { x: 44, y: y0 + 212, w: 468 };
  const wig = (k: number): Pt => [4 * Math.sin(f * 1.9), k > 0 && k < 1 ? -13 + 13 * Math.sin(f * 1.27) : 0];
  const rest: Pt = [1640, 640], start = nb([L1.x, L1.y]), mid = nb([L2.x, L2.y]);
  let tip: Pt;
  if (f < 30) { const k = ease(f, 6, 26); tip = [lerp(1980, rest[0], k), lerp(980, rest[1], k)]; }
  else if (f < 62) { const k = ease(f, 34, 60); tip = [lerp(rest[0], start[0], k), lerp(rest[1], start[1], k) - 50 * Math.sin(k * Math.PI)]; }
  else if (f < 119) { const p = nb([L1.x + L1.w * a, L1.y]), w = wig(a); tip = [p[0] + w[0], p[1] + w[1]]; }
  else if (f < 130) { const k = ease(f, 118, 130), e = nb([L1.x + L1.w, L1.y]); tip = [lerp(e[0], mid[0], k), lerp(e[1], mid[1], k) - 16 * Math.sin(k * 3.14)]; }
  else if (f < 187) { const p = nb([L2.x + L2.w * b, L2.y]), w = wig(b); tip = [p[0] + w[0], p[1] + w[1]]; }
  else { const e = nb([L2.x + L2.w, L2.y]), k = ease(f, 186, 200); tip = [e[0] + 70 * k, e[1] + 60 * k]; }
  const z = keys(f, [[0, 1], [30, 1.02], [75, 1.42], [200, 1.5]]), cx = keys(f, [[30, 960], [75, 1215]]), cy = keys(f, [[30, 540], [75, 400]]);
  return <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}><DeskTop>
    <Notebook right={<g><Written id="w1" text={LINE1} {...L1} size={46} k={a} /><Written id="w2" text={LINE2} {...L2} size={41} k={b} /></g>} />
    {f < 30 && <Pen x={rest[0]} y={rest[1]} />}
    <WritingArm x={tip[0]} y={tip[1]} pen={f >= 30 ? "#2f5fb3" : null} />
  </DeskTop></g>;
};

const pageLines = (seed: number, side: 1 | -1): Stroke[] => Array.from({ length: 10 }, (_, i) => scribble(side === 1 ? 48 : -NB.w + 40, -NB.h / 2 + 104 + i * 56, i === 9 ? 260 : i % 4 === 3 ? 380 : 462, seed * 13 + i)).flat();
export const PAGES = [pageLines(1, 1), pageLines(2, 1), pageLines(3, 1)], LEFT = [pageLines(4, -1), pageLines(5, -1), pageLines(6, -1)];
export const Ink: React.FC<{ s: Stroke[]; t: number }> = ({ s, t }) => <g fill="none" {...ink} strokeWidth={4.5}>{sequence(s, t, 20).ds.map((d, i) => <path key={i} d={d} />)}</g>;
/** Shot 5: pages fill up faster and faster. f = 0…100 */
export const PagesFilling: React.FC<{ f: number }> = ({ f }) => {
  const turns: [number, number, number][] = [[0, 32, 42], [42, 66, 75], [75, 104, 999]];   // write from, write to, flip done
  const i = turns.findIndex(([, , e]) => f < e), [a, b, e] = turns[i], t = lin(f, a, b), flip = f > b ? ease(f, b, e) : 0;
  const s = sequence(PAGES[i], t, 20), p = nb(s.tip), away = Math.sin(flip * Math.PI);
  const z = lerp(1.02, 1.1, f / 100);
  return <g transform={`translate(960 540) scale(${z}) rotate(${lerp(-1, 1.2, f / 100)}) translate(-960 -555)`}><DeskTop>
    <Notebook left={i > 0 ? <Ink s={LEFT[i - 1]} t={1} /> : undefined} right={flip > 0 ? undefined : <Ink s={PAGES[i]} t={t} />} flip={flip} flipFront={<Ink s={PAGES[i]} t={1} />} flipBack={<Ink s={LEFT[i]} t={1} />} />
    <WritingArm x={p[0] + away * 180} y={p[1] + away * 60} pen="#2f5fb3" />
  </DeskTop></g>;
};

/** Shot 6: he draws the cover, colours it, signs it. f = 0…250 */
export const DrawingCover: React.FC<{ f: number }> = ({ f }) => {
  const K = 1.86, ox = 700, oy = 130, rot = -1.5;
  const p = { picture: lin(f, 8, 88), title: lin(f, 94, 136), color: lin(f, 146, 182), name: lin(f, 194, 226) };
  const S = coverState(p), scr = ([x, y]: Pt): Pt => { const r = (rot * Math.PI) / 180; return [ox + K * (x * Math.cos(r) - y * Math.sin(r)), oy + K * (x * Math.sin(r) + y * Math.cos(r))]; };
  const go = (from: Pt, to: Pt, a: number, b: number): Pt => { const k = ease(f, a, b); return [lerp(from[0], to[0], k), lerp(from[1], to[1], k) - 30 * Math.sin(k * 3.14)]; };
  const endPic = scr(coverState({ ...p, picture: 1 }).pic.tip), startT = scr(coverState({ ...p, title: 0 }).ti.tip), endT = scr(coverState({ ...p, title: 1 }).ti.tip), startN = scr(coverState({ ...p, name: 0 }).na.tip), endN = scr(coverState({ ...p, name: 1 }).na.tip);
  const off: Pt = [1560, 880];
  const tip = f < 8 ? go(off, scr(S.pic.tip), -8, 8) : f < 88 ? scr(S.pic.tip) : f < 94 ? go(endPic, startT, 88, 94) : f < 136 ? scr(S.ti.tip) : f < 141 ? go(endT, off, 134, 142)
    : f < 146 ? go(off, scr(colorTip(0)), 140, 146) : f < 182 ? scr(colorTip(p.color)) : f < 188 ? go(scr(colorTip(1)), off, 182, 189) : f < 194 ? go(off, startN, 187, 194) : f < 226 ? scr(S.na.tip) : go(endN, [1900, 1300], 228, 248);
  const crayon = f >= 141 && f < 188;
  const z = keys(f, [[0, 1.0], [90, 1.05], [188, 1.0], [215, 1.2], [226, 1.2], [250, 1.04]]), cy = keys(f, [[182, 540], [212, 700], [226, 700], [250, 540]]);
  return <g transform={`translate(960 540) scale(${z}) translate(-960 ${-cy})`}><DeskTop>
    <g transform="translate(330 620) rotate(-14)"><rect x={-250} y={-330} width={500} height={680} rx={14} fill="#c4553f" {...ink} strokeWidth={9} /><rect x={-215} y={-150} width={330} height={150} rx={6} fill="#fffaf0" {...ink} strokeWidth={6} /><path d="M -180 -100 H 60 M -180 -60 H 20" {...ink} strokeWidth={6} fill="none" /></g>
    {["#ff8a3d", "#5c9a86", "#ffc766"].map((c, i) => !(crayon && i === 0) && <Pen key={c} x={1420 + i * 66} y={470 + i * 30} a={8 + i * 5} color={c} />)}
    <g transform={`translate(${ox} ${oy}) rotate(${rot}) scale(${K})`}><rect x={6} y={9} width={300} height={420} fill="#000" opacity={0.16} /><Cover p={p} id="draw" /></g>
    <WritingArm x={tip[0]} y={tip[1]} pen={crayon ? "#ff8a3d" : "#2f5fb3"} />
  </DeskTop></g>;
};

/** Page 1 of the notebook, already written. It comes back in Scenes 5 and 8. */
export const FirstPage: React.FC<{ id?: string }> = ({ id = "fp" }) => <g><Written id={`${id}1`} text={LINE1} x={44} y={-NB.h / 2 + 100} w={470} size={46} k={1} /><Written id={`${id}2`} text={LINE2} x={44} y={-NB.h / 2 + 212} w={468} size={41} k={1} /></g>;
export const PageInk: React.FC<{ n: number; side: 1 | -1 }> = ({ n, side }) => <Ink s={(side === 1 ? PAGES : LEFT)[n]} t={1} />;
/** The closed notebook from above, centred on 0,0 (390 × 540). */
export const ClosedNotebook: React.FC = () => <g><rect x={-190} y={-262} width={390} height={540} rx={14} fill="#000" opacity={0.15} /><rect x={-195} y={-270} width={390} height={540} rx={14} fill="#c4553f" {...ink} strokeWidth={9} /><path d="M -168 -266 V 266" {...ink} strokeWidth={5} /><rect x={-125} y={-170} width={260} height={120} rx={6} fill="#fffaf0" {...ink} strokeWidth={6} /><text textAnchor="middle" x={5} y={-94} fontFamily={HAND} fontSize={54} fill={INK}>stories</text></g>;
/** The open notebook being shut: k 0 = open on page 1, 1 = closed. */
export const ClosingNotebook: React.FC<{ k: number; /** what the right-hand page says (default: page one) */ inside?: React.ReactNode; /** what is on the left-hand page */ left?: React.ReactNode }> = ({ k, inside, left }) => {
  const c = -Math.cos(k * Math.PI), sk = Math.sin(k * Math.PI) * 11, H = NB.h;
  return <g transform={`translate(${NB.x} ${NB.y}) rotate(-2.5)`}>
    <rect x={-6} y={-H / 2 + 6} width={NB.w + 34} height={H + 22} rx={14} fill="#000" opacity={0.18} /><rect x={-10} y={-H / 2 - 16} width={NB.w + 28} height={H + 32} rx={16} fill="#c4553f" {...ink} strokeWidth={9} /><Page side={1} />{inside ?? <FirstPage id="cl" />}
    <g transform={`skewY(${c < 0 ? sk : -sk}) scale(${c} 1)`}><rect x={-6} y={-H / 2 - 16} width={NB.w + 24} height={H + 32} rx={16} fill="#c4553f" {...ink} strokeWidth={9} />
      {c < 0 ? <g><Page side={1} /><g transform="scale(-1 1)">{left}</g></g> : <g><path d={`M 38 ${-H / 2 - 14} V ${H / 2 + 14}`} {...ink} strokeWidth={6} /><rect x={110} y={-230} width={370} height={160} rx={8} fill="#fffaf0" {...ink} strokeWidth={8} /><text textAnchor="middle" x={295} y={-126} fontFamily={HAND} fontSize={76} fill={INK}>stories</text></g>}</g>
  </g>;
};
