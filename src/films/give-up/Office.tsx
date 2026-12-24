import React from "react";
import type { Design } from "../../stickman/cast";
import { Stickman } from "../../stickman/Stickman";
import { INK, LINE } from "../../stickman/theme";
import { sitPose } from "./alex";
import { Chair } from "./Bedroom";
import { HAND, mixHex, rnd } from "./util";

// The office. Same scale and same desk position as the bedroom, on purpose: his seat, his pose and
// the camera match the room where he used to write, with everything he loved taken out.
const ink = { stroke: INK, strokeWidth: LINE * 0.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const D = (id: string, accent: string, hair: Design["hair"], scale: number, glasses = false): Design => ({ id, name: "", accent, accessory: "jacket", hair, scale, glasses });
const CREW = [D("mara", "#a58f9c", "bun", 0.95), D("otis", "#8f9a8a", "flat", 1.02), D("lee", "#9b9486", "none", 1, true), D("june", "#8b93a5", "ponytail", 0.94), D("sol", "#9a8d84", "spikes", 0.98), D("ann", "#96a0a0", "bun", 0.96)];

/** Desk + monitor + keyboard, hip at x = 0. on = screen lit. */
const Station: React.FC<{ on: number; trays?: number; mug?: boolean }> = ({ on, trays = 3, mug = true }) => (
  <g>
    <path d="M 112 -180 V 0 M 560 -180 V 0" {...ink} strokeWidth={20} /><path d="M 112 -180 V -4 M 560 -180 V -4" stroke="#a9b0b8" strokeWidth={9} />
    <rect x={130} y={-176} width={414} height={70} fill="#b9c0c6" {...ink} strokeWidth={6} /><rect x={78} y={-205} width={510} height={25} rx={5} fill="#d5dadd" {...ink} />
    <path d="M 132 -211 H 214" {...ink} strokeWidth={15} /><path d="M 132 -211 H 214" stroke="#8d949c" strokeWidth={5} />
    <path d="M 306 -212 H 372 M 340 -212 V -262" {...ink} strokeWidth={14} /><path d="M 284 -398 L 372 -384 V -268 L 284 -254 Z" fill="#8d949c" {...ink} /><path d="M 284 -398 V -254" stroke={mixHex("#59617a", "#dff0ff", on)} strokeWidth={9} strokeLinecap="round" />
    {Array.from({ length: Math.ceil(trays) }, (_, i) => <rect key={i} x={430 + (rnd(i + 5) - 0.5) * 10} y={-216 - i * 11} width={104} height={10} rx={1} fill={i % 3 ? "#f4f2ea" : "#d9d4c4"} {...ink} strokeWidth={4} />)}
    {mug && <g transform="translate(248 -207)"><path d="M -15 -34 H 15 V 0 H -15 Z" fill="#e9ecee" {...ink} strokeWidth={6} /><path d="M -15 -26 q -14 8 0 18" fill="none" {...ink} strokeWidth={5} /></g>}
  </g>
);
const Worker: React.FC<{ x: number; y: number; k: number; d: Design; f: number; seed: number; busy?: boolean }> = ({ x, y, k, d, f, seed, busy = true }) => {
  const q = f * (0.9 + rnd(seed) * 0.5) + seed * 40, nod = Math.sin(f * 0.05 + seed);
  const pose = sitPose({ lean: 8 + 2 * nod, head: 6 + 3 * nod, f: [184, -222 - 7 * Math.max(0, Math.sin(q))], b: [160, -222 - 7 * Math.max(0, Math.sin(q + 2.3))] });
  return <g transform={`translate(${x} ${y}) scale(${k})`} opacity={0.96}><Station on={1} trays={2 + Math.floor(rnd(seed + 3) * 5)} mug={rnd(seed) > 0.4} /><Chair x={0} />{busy && <Stickman design={d} pose={pose} facing={1} x={0} y={0} scale={1} expr="neutral" frame={f} look={[4, 3]} shadow={false} />}</g>;
};
export interface OfficeProps { f: number; minutes: number; on?: number; trays?: number; dusk?: number; sky?: string; people?: boolean; chairX?: number; lights?: (x: number) => number; children?: React.ReactNode }
export const Office: React.FC<OfficeProps> = ({ f, minutes, on = 1, trays = 3, dusk = 0, sky, people = true, chairX = 0, lights = () => 1, children }) => (
  <g>
    <rect x={-2200} y={-1700} width={6400} height={1700} fill="#cdd3d6" /><rect x={-2200} y={-330} width={6400} height={330} fill="#bcc4c9" /><rect x={-2200} y={-338} width={6400} height={12} fill="#aab3b9" />
    {Array.from({ length: 9 }, (_, i) => { const x = -1900 + i * 640; return i === 3 ? null : <g key={i}><rect x={x} y={-900} width={420} height={430} fill={sky ?? mixHex("#dbe9f0", "#5b5f8c", dusk)} stroke="#eef1f2" strokeWidth={18} />
      {[0, 1, 2, 3].map((b) => <rect key={b} x={x + 14 + b * 104} y={-560 - rnd(i * 5 + b) * 210} width={84} height={90 + rnd(i * 5 + b) * 210} fill={mixHex("#c0cdd4", "#454a75", dusk)} />)}
      {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M ${x + 6} ${-880 + k * 30} H ${x + 414}`} stroke="#eef1f2" strokeWidth={9} />)}</g>; })}
    {Array.from({ length: 10 }, (_, i) => { const x = -1950 + i * 620, l = lights(x + 160); return <g key={i}><rect x={x} y={-1112} width={330} height={26} rx={6} fill={mixHex("#7d858c", "#ffffff", l)} stroke="#aab3b9" strokeWidth={5} /><path d={`M ${x} -1084 H ${x + 330} L ${x + 520} -200 H ${x - 190} Z`} fill="#ffffff" opacity={0.09 * l} /></g>; })}
    {/* the clock everyone watches */}
    <g transform="translate(185 -655)"><circle r={74} fill="#fbfbf8" stroke="#59617a" strokeWidth={13} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 -57 V -47" stroke="#59617a" strokeWidth={6} transform={`rotate(${i * 30})`} />)}
      <path d="M 0 0 V -31" stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${minutes / 2})`} /><path d="M 0 0 V -48" stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${minutes * 6})`} /><path d="M 0 10 V -50" stroke="#d2382f" strokeWidth={3} transform={`rotate(${Math.floor(f / 30) * 6})`} /></g>
    <rect x={-2200} y={0} width={6400} height={900} fill="#9aa3aa" />{Array.from({ length: 17 }, (_, i) => <path key={i} d={`M ${-2000 + i * 380} 0 L ${-2300 + i * 415} 500`} stroke="#8f989f" strokeWidth={5} />)}<path d="M -2200 70 H 4200 M -2200 180 H 4200" stroke="#8f989f" strokeWidth={5} />
    <g transform="translate(3000 0)"><rect x={-130} y={-560} width={260} height={560} fill="#8d949c" {...ink} /><circle cx={90} cy={-270} r={12} fill="#e8e3d0" {...ink} strokeWidth={5} /><rect x={-80} y={-670} width={160} height={64} rx={6} fill="#5c9a86" /><text textAnchor="middle" y={-622} fontFamily={HAND} fontSize={48} fill="#fff">EXIT</text></g>
    {/* back row, a little further away */}
    {[-1080, -420, 1010, 1690, 2280].map((x, i) => <Worker key={x} x={x} y={-34} k={0.82} d={CREW[i]} f={f} seed={i + 1} busy={people} />)}
    <ellipse cx={330} cy={8} rx={330} ry={16} fill="#000" opacity={0.12} />
    <Station on={on} trays={trays} /><Chair x={chairX} />
    {children}
    <g style={{ mixBlendMode: "multiply" }}><rect x={-2200} y={-1700} width={6400} height={2700} fill={mixHex("#eef1ee", "#a9a4c4", dusk)} />
      {Array.from({ length: 10 }, (_, i) => { const x = -1950 + i * 620, l = lights(x + 160); return l < 1 && <rect key={i} x={x - 145} y={-1700} width={621} height={2700} fill="#5a5f92" opacity={0.75 * (1 - l)} />; })}</g>
  </g>
);

/** His screen: a spreadsheet that never ends (px space inside a 1600 × 850 box). */
export const Sheet: React.FC<{ f: number }> = ({ f }) => { const n = Math.floor(f * 1.2); return <g><rect width={1600} height={850} fill="#fff" /><rect width={1600} height={92} fill="#6f8076" /><text x={40} y={62} fontFamily={HAND} fontSize={50} fill="#fff">report_final_v{17 + Math.floor(f / 30)}</text>
  {Array.from({ length: 10 }, (_, r) => <g key={r}><path d={`M 0 ${168 + r * 76} H 1600`} stroke="#d4d9d6" strokeWidth={4} />{Array.from({ length: 7 }, (_, c) => { const i = r * 7 + c, k = i <= n % 90 || n >= 90; return <text key={c} x={(c + 1) * 222} y={150 + r * 76} textAnchor="end" fontFamily={HAND} fontSize={40} fill="#59617a" opacity={k ? 1 : 0}>{(100 + rnd(i) * 899).toFixed(0)}</text>; })}</g>)}
  {Array.from({ length: 6 }, (_, c) => <path key={c} d={`M ${(c + 1) * 236} 92 V 850`} stroke="#d4d9d6" strokeWidth={4} />)}<rect x={(n % 7) * 236} y={96 + (Math.floor(n / 7) % 10) * 76} width={236} height={72} fill="none" stroke="#5c9a86" strokeWidth={8} /></g>; };
