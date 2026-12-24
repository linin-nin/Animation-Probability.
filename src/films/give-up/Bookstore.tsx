import React from "react";
import type { Design } from "../../stickman/cast";
import { INK, LINE } from "../../stickman/theme";
import { Cover } from "./Cover";
import { HAND, rnd } from "./util";

// The bookstore, side-on, world units (floor y = 0). Imagined in Scene 6; in Scene 8 it is real, and looks the same.
const ink = { stroke: INK, strokeWidth: LINE * 0.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const reader = (id: string, accent: string, hair: Design["hair"], accessory: Design["accessory"], scale = 1, glasses = false): Design => ({ id, name: "", accent, hair, accessory, scale, glasses });
export const READERS = [reader("r1", "#e2776b", "ponytail", "dress", 0.95), reader("r2", "#5c9a86", "flat", "jacket", 1.04), reader("r3", "#e0a13c", "spikes", "overalls", 0.86), reader("r4", "#8d72b8", "bun", "hoodie", 0.97), reader("r5", "#d58aa6", "curl", "tee", 0.93), reader("r6", "#6f8fc4", "none", "jacket", 1.02, true)];

/** One printed copy of TOMORROW, standing; (x, y) = bottom centre. */
export const Copy: React.FC<{ x: number; y: number; k?: number; r?: number; edge?: number }> = ({ x, y, k = 0.33, r = 0, edge = 16 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k}) translate(-150 -420)`}><path d={`M 300 0 L ${300 + edge} -${edge * 0.8} V ${420 - edge * 0.8} L 300 420 Z`} fill="#efe6d3" {...ink} strokeWidth={10} /><path d={`M 0 0 L ${edge} -${edge * 0.8} H ${300 + edge} L 300 0 Z`} fill="#efe6d3" {...ink} strokeWidth={10} /><Cover id="copy" /><rect width={300} height={420} fill="none" {...ink} strokeWidth={14} /></g>
);
const SPINES = ["#c4553f", "#5c9a86", "#e0a13c", "#6f8fc4", "#8d72b8", "#d9c7a5", "#a7856a", "#7da892", "#d58aa6"];
const Case: React.FC<{ x: number; w: number; seed: number }> = ({ x, w, seed }) => <g transform={`translate(${x} 0)`}><rect x={0} y={-860} width={w} height={860} fill="#8a6045" />{[0, 1, 2, 3].map((r) => { const y = -840 + r * 208, out: React.ReactNode[] = []; let cx = 16, i = 0;
  while (cx < w - 44) { const q = seed * 97 + r * 31 + i, bw = 20 + rnd(q) * 24, bh = 118 + rnd(q + 7) * 52, gap = rnd(q + 13) > 0.93 ? 44 : 0; out.push(<rect key={i} x={cx} y={y + 190 - bh} width={bw} height={bh} rx={2} fill={SPINES[Math.floor(rnd(q + 3) * SPINES.length)]} />, <rect key={`b${i}`} x={cx} y={y + 190 - bh * 0.8} width={bw} height={8} fill="#fff" opacity={0.35} />); cx += bw + 2 + gap; i++; }
  return <g key={r}><rect x={12} y={y} width={w - 24} height={190} fill="#6f4c37" />{out}</g>; })}</g>;
/** `evening` 0…1 */
export const Bookstore: React.FC<{ f: number; poster?: boolean; children?: React.ReactNode }> = ({ f, poster = true, children }) => (
  <g>
    <rect x={-2400} y={-1700} width={5600} height={1700} fill="#f0dfc0" /><rect x={-2400} y={-900} width={5600} height={14} fill="#d9c29c" />
    {[-1900, -1240, 420, 1080, 1740, 2400].map((x, i) => <Case key={x} x={x} w={600} seed={i + 1} />)}
    {/* shop window and door on the left */}
    <g transform="translate(-540 0)"><rect x={0} y={-860} width={860} height={640} fill="#f7ead0" stroke="#8a6045" strokeWidth={20} />{poster && <g transform="translate(430 -540)"><rect x={-190} y={-250} width={380} height={500} fill="#fffaf0" stroke="#d9c29c" strokeWidth={8} /><g transform="scale(1.02) translate(-150 -210)"><Cover id="poster" /></g></g>}
      {poster && [40, 660].map((x) => <g key={x} transform={`translate(${x} -640)`} fill="#e0a13c">{[0, 1, 2].map((i) => <path key={i} transform={`translate(${80} ${i * 130}) scale(${1 + 0.06 * Math.sin(f * 0.08 + i * 2)})`} d="M 0 -34 L 10 -11 L 34 -10 L 15 6 L 22 30 L 0 16 L -22 30 L -15 6 L -34 -10 L -10 -11 Z" />)}</g>)}</g>
    <rect x={-2400} y={-26} width={5600} height={26} fill="#d9c29c" /><rect x={-2400} y={0} width={5600} height={900} fill="#c08f62" />{[40, 110, 220].map((y) => <path key={y} d={`M -2400 ${y} H 3200`} stroke="#ab7c52" strokeWidth={6} />)}
    <ellipse cx={300} cy={110} rx={1100} ry={70} fill="#c4695a" opacity={0.55} />
    {[-700, -100, 500, 1100, 1700].map((x, i) => <g key={x} transform={`translate(${x} -1700) rotate(${0.6 * Math.sin(f * 0.02 + i)})`}><path d="M 0 0 V 690" stroke={INK} strokeWidth={6} /><path d="M -62 748 Q -58 690 0 686 Q 58 690 62 748 Z" fill="#5c9a86" /><circle cy={752} r={24} fill="#fff3c4" /><circle cy={760} r={150} fill="#ffe08a" opacity={0.14} /></g>)}
    {children}
    <rect x={-2400} y={-1700} width={5600} height={2600} fill="#ffeccb" style={{ mixBlendMode: "multiply" }} />
  </g>
);
/** The table with his book on it. `gone` = copies already taken (slot numbers). */
export const SLOTS: [number, number][] = [[-128, -200], [0, -200], [128, -200], [-66, -352], [66, -352]];
export const Display: React.FC<{ x: number; gone?: number[] }> = ({ x, gone = [] }) => <g transform={`translate(${x} 0)`}><ellipse cy={6} rx={260} ry={16} fill="#000" opacity={0.14} />
  <path d="M -232 -178 L -214 0 H 214 L 232 -178 Z" fill="#c4553f" {...ink} /><path d="M -120 -178 L -112 0 M 0 -178 V 0 M 120 -178 L 112 0" stroke="#a8432f" strokeWidth={7} /><rect x={-250} y={-200} width={500} height={24} rx={6} fill="#fffaf0" {...ink} />
  <rect x={-140} y={-352} width={280} height={152} fill="#fff" {...ink} />{SLOTS.map(([bx, by], i) => i > 2 && !gone.includes(i) && <Copy key={i} x={bx} y={by} />)}{SLOTS.map(([bx, by], i) => i <= 2 && !gone.includes(i) && <Copy key={i} x={bx} y={by} />)}
  <g transform="translate(0 -88)"><rect x={-78} y={-42} width={156} height={76} rx={10} fill="#ffe08a" {...ink} strokeWidth={7} /><text textAnchor="middle" y={18} fontFamily={HAND} fontSize={60} fill={INK}>NEW</text></g></g>;
