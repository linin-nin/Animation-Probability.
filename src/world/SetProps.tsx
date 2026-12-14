import React from "react";
import { INK, LINE, SET } from "../stickman/theme";
import { Vehicle, VehicleKind } from "./Vehicles";

// Furniture and objects that characters INTERACT with (sit on, lean on, hide behind).
// Unlike the backdrop, these are drawn in ink, same weight as the characters, so that
// contact points (hand on table, bottom on chair) look solid. Heights match the rig:
// a chair seat sits exactly where the `sit` pose puts the hips.
export type SetPropName = "chair" | "table" | "desk" | "bench" | "door" | "box" | "sign" | "tree" | "plant" | "slot"
  | "crib" | "fancyCrib" | "gifts" | "fridge" | "fan" | "bed" | "frame" | "counter" | "shelf" | "bucket" | "toys" | "laptop" | "lamp"
  | "bulb" | "chandelier" | "stairs" | "escalator" | "bike" | "moto" | "car" | "limo" | "sofa" | "plate" | "bigDesk" | "officeChair" | "money" | "stool";
export const SET_PROPS: SetPropName[] = ["chair", "table", "desk", "bench", "door", "box", "sign", "tree", "plant", "slot",
  "crib", "fancyCrib", "gifts", "fridge", "fan", "bed", "frame", "counter", "shelf", "bucket", "toys", "laptop", "lamp", "bulb", "chandelier",
  "stairs", "escalator", "bike", "moto", "car", "limo", "sofa", "plate", "bigDesk", "officeChair", "money", "stool"];
/** Props drawn in FRONT of the actors (so they hide legs/bodies naturally). */
export const FRONT_PROPS = new Set<SetPropName>(["table", "desk", "box", "crib", "fancyCrib", "counter", "laptop", "lamp", "bigDesk", "plate", "money"]);

const ink = { stroke: INK, strokeWidth: LINE * 0.85, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const SetProp: React.FC<{ name: SetPropName; x: number; y: number; s: number; facing?: 1 | -1; label?: string; frame: number; w?: number }> = ({ name, x, y, s, facing = 1, label, frame, w = 1 }) => {
  const extra = EXTRA[name];
  if (extra) return <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>{extra({ frame, label, w, facing })}</g>;
  const g = (el: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>{el}</g>;
  switch (name) {
    case "chair": return g(<g>
      <path d="M -60 -108 L 60 -108" {...ink} strokeWidth={LINE * 1.2} /><path d="M -50 -108 L -50 0 M 50 -108 L 50 0" {...ink} />
      <path d="M -60 -108 L -64 -290" {...ink} /><rect x={-80} y={-290} width={26} height={110} rx={10} fill={SET.wood} {...ink} /></g>);
    case "table": return g(<g><rect x={-180 * w} y={-196} width={360 * w} height={26} rx={10} fill={SET.wood} {...ink} /><path d={`M ${-150 * w} -170 L ${-150 * w} 0 M ${150 * w} -170 L ${150 * w} 0`} {...ink} /></g>);
    case "desk": return g(<g><rect x={-200 * w} y={-210} width={400 * w} height={210} rx={10} fill={SET.wood} {...ink} />
      <rect x={-70} y={-330} width={150} height={100} rx={10} fill="#3a3846" {...ink} /><rect x={-56} y={-318} width={122} height={74} rx={4} fill={`hsl(${185 + 10 * Math.sin(frame * 0.05)} 60% 80%)`} />
      <path d="M -10 -230 L -20 -210 L 30 -210 L 20 -230" fill="#3a3846" {...ink} /></g>);
    case "bench": return g(<g><rect x={-230 * w} y={-120} width={460 * w} height={26} rx={10} fill={SET.wood} {...ink} /><rect x={-230 * w} y={-230} width={460 * w} height={60} rx={10} fill={SET.wood} {...ink} />
      <path d={`M ${-190 * w} -94 L ${-190 * w} 0 M ${190 * w} -94 L ${190 * w} 0 M ${-200 * w} -170 L ${-200 * w} -120 M ${200 * w} -170 L ${200 * w} -120`} {...ink} /></g>);
    case "door": return g(<g><rect x={-110} y={-480} width={220} height={480} rx={8} fill={SET.woodDark} {...ink} /><circle cx={70} cy={-240} r={14} fill="#ffc23c" {...ink} strokeWidth={6} /></g>);
    case "box": return g(<g><rect x={-90} y={-150} width={180} height={150} rx={6} fill="#d9b88f" {...ink} /><path d="M -90 -110 L 90 -110 M -20 -150 L -20 -110 M 20 -150 L 20 -110" {...ink} strokeWidth={6} /></g>);
    case "sign": return g(<g><path d="M 0 0 L 0 -300" {...ink} /><rect x={-150} y={-440} width={300} height={150} rx={14} fill="#fffdf7" {...ink} />
      <text x={0} y={-345} textAnchor="middle" fontFamily="Arial Black, Arial" fontWeight={900} fontSize={label && label.length > 8 ? 40 : 60} fill={INK} transform={facing === -1 ? "scale(-1 1)" : undefined}>{label ?? ""}</text></g>);
    case "tree": return g(<g><path d="M 0 0 L 0 -340 M 0 -220 L 60 -290" {...ink} strokeWidth={LINE * 1.4} /><circle cx={0} cy={-420} r={130} fill={SET.near} {...ink} /></g>);
    case "plant": return g(<g><path d="M -40 0 L -50 -110 L 50 -110 L 40 0 Z" fill="#d98b5f" {...ink} /><path d="M 0 -110 Q -60 -200 -40 -250 M 0 -110 Q 10 -220 40 -260 M 0 -110 Q 60 -170 80 -190" {...ink} stroke="#5bbf4a" /></g>);
    case "slot": { const r = Math.floor(frame / 3); return g(<g><rect x={-120} y={-420} width={240} height={420} rx={20} fill="#ff5c8a" {...ink} />
      <rect x={-90} y={-340} width={180} height={110} rx={10} fill="#fffdf7" {...ink} />
      {[-55, 0, 55].map((dx, i) => <text key={i} x={dx} y={-268} textAnchor="middle" fontSize={56} fontWeight={900} fontFamily="Arial Black, Arial" fill={INK}>{["7", "★", "◆", "?"][(r + i * 2) % 4]}</text>)}
      <path d="M 120 -330 L 160 -380" {...ink} /><circle cx={164} cy={-386} r={18} fill="#ffc23c" {...ink} strokeWidth={6} /></g>); }
  }
};

// ── props added for "The Art of Unfairness" (all reusable) ───────────────────
type Draw = (p: { frame: number; label?: string; w: number; facing: 1 | -1 }) => React.ReactNode;
const thin = { stroke: INK, strokeWidth: 6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const STEP_W = 90, STEP_H = 50; // stairs/escalator slope (rise 50 per 90 across); see docs for the matching actor y
const EXTRA: Partial<Record<SetPropName, Draw>> = {
  // old second-hand crib: worn wood, a missing bar, a patched blanket. Mattress top at 120.
  crib: () => <g>
    <path d="M -170 0 L -170 -250 M 170 0 L 170 -250" {...ink} />
    <path d="M -170 -230 L 170 -230 M -170 -110 L 170 -110" {...ink} stroke="#9c8066" strokeWidth={LINE} />
    {[-120, -70, -20, 80, 130].map((bx) => <path key={bx} d={`M ${bx} -226 L ${bx} -114`} stroke="#9c8066" strokeWidth={8} />)}
    <path d="M -170 -230 L 170 -230 M -170 -110 L 170 -110 M -170 0 L -170 -250 M 170 0 L 170 -250" fill="none" stroke={INK} strokeWidth={4} opacity={0.5} />
    <path d="M -150 -150 Q -40 -176 120 -150 L 150 -116 L -150 -116 Z" fill="#c9c3b5" {...ink} strokeWidth={8} />
    <rect x={-60} y={-160} width={34} height={26} fill="#b3a48c" stroke={INK} strokeWidth={4} transform="rotate(-6 -43 -147)" />
  </g>,
  // comfortable crib: white rails, canopy and a turning mobile. Mattress top at 120.
  fancyCrib: ({ frame }) => <g>
    <path d="M -200 -250 Q 0 -330 200 -250" fill="none" {...ink} />
    <path d="M -200 -250 Q -230 -150 -200 -110 M 200 -250 Q 230 -150 200 -110" fill="#f5e9f0" stroke={INK} strokeWidth={6} opacity={0.9} />
    <path d="M -190 0 L -190 -250 M 190 0 L 190 -250" {...ink} />
    <path d="M -190 -236 L 190 -236 M -190 -110 L 190 -110" {...ink} stroke="#fffdf7" strokeWidth={LINE * 1.3} />
    <path d="M -190 -236 L 190 -236 M -190 -110 L 190 -110" fill="none" stroke={INK} strokeWidth={4} />
    {[-150, -100, -50, 0, 50, 100, 150].map((bx) => <path key={bx} d={`M ${bx} -232 L ${bx} -114`} stroke="#e7dfe8" strokeWidth={9} />)}
    <path d="M -175 -150 Q -40 -180 150 -150 L 175 -116 L -175 -116 Z" fill="#cfe0f5" {...ink} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={-30 + i * 22} cy={-160} r={5} fill="#fffdf7" />)}
    <g transform={`translate(0 -420) rotate(${Math.sin(frame * 0.04) * 8})`}>
      <path d="M 0 -60 L 0 0 M -90 0 L 90 0" {...thin} />
      {[-80, -20, 40, 90].map((mx, i) => <g key={i}><path d={`M ${mx} 0 L ${mx} ${34 + (i % 2) * 20}`} stroke={INK} strokeWidth={3} />
        <path d={`M ${mx} ${44 + (i % 2) * 20} l 12 -12 l 12 12 l -12 12 Z`} fill={["#ffc23c", "#ff8fa3", "#7fc4e0", "#a8d5a2"][i]} stroke={INK} strokeWidth={4} transform={`translate(-12 0)`} /></g>)}
    </g>
  </g>,
  gifts: () => <g>
    {([[-130, 0, 130, 110, "#ff8fa3"], [10, 0, 150, 140, "#7fc4e0"], [150, 0, 110, 90, "#ffc23c"], [-70, -110, 110, 90, "#a8d5a2"], [40, -140, 100, 80, "#c7b3ff"], [-20, -220, 80, 66, "#ff8f7a"]] as [number, number, number, number, string][]).map(([cx, by, bw, bh, col], i) => (
      <g key={i}><rect x={cx - bw / 2} y={by - bh} width={bw} height={bh} rx={6} fill={col} {...ink} strokeWidth={8} />
        <path d={`M ${cx} ${by - bh + 4} L ${cx} ${by - 4}`} stroke="#fffdf7" strokeWidth={10} />
        <path d={`M ${cx - 20} ${by - bh - 16} l 20 16 l 20 -16`} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>))}
  </g>,
  // nearly empty refrigerator, door hanging open
  fridge: ({ frame, label }) => { const open = label === "closed" ? 0 : 1; return <g>
    <rect x={-110} y={-460} width={220} height={460} rx={18} fill="#e8e6e0" {...ink} />
    {open ? <g>
      <rect x={-92} y={-440} width={184} height={420} rx={8} fill="#f6f8f2" opacity={0.95 + 0.05 * Math.sin(frame * 0.2)} />
      <path d="M -92 -300 L 92 -300 M -92 -170 L 92 -170" stroke="#cfd6de" strokeWidth={6} />
      <rect x={-56} y={-212} width={26} height={42} rx={6} fill="#bfe3c4" stroke={INK} strokeWidth={4} />
      <path d="M 110 -456 L 230 -420 L 230 -30 L 110 -4 Z" fill="#dcd9d2" {...ink} />
    </g> : <path d="M -110 -300 L 110 -300 M 80 -400 L 80 -340 M 80 -260 L 80 -180" {...ink} />}
  </g>; },
  // standing fan: label "broken" = head drooping, blades stopped, taped neck
  fan: ({ frame, label }) => { const broken = label === "broken"; const a = broken ? 25 : frame * 40; return <g>
    <path d="M -60 0 L 60 0" {...ink} /><path d="M 0 0 L 0 -260" {...ink} />
    {broken && <rect x={-16} y={-170} width={32} height={22} fill="#e6d9b8" stroke={INK} strokeWidth={4} transform="rotate(12 0 -160)" />}
    <g transform={`translate(0 -300) rotate(${broken ? 28 : 0})`}>
      <circle r={70} fill="none" {...ink} />
      <g transform={`rotate(${a})`}>{[0, 120, 240].map((r) => <ellipse key={r} cx={0} cy={-34} rx={18} ry={32} fill="#c9d6d3" stroke={INK} strokeWidth={5} transform={`rotate(${r})`} />)}</g>
      <circle r={12} fill={INK} />
    </g>
  </g>; },
  bed: ({ w }) => <g>
    <rect x={-260 * w} y={-170} width={520 * w} height={90} rx={14} fill="#e9e1f0" {...ink} />
    <rect x={-250 * w} y={-210} width={120} height={50} rx={20} fill="#fffdf7" {...ink} strokeWidth={8} />
    <path d={`M ${-260 * w} -260 L ${-260 * w} 0 M ${260 * w} -150 L ${260 * w} 0`} {...ink} />
  </g>,
  // a framed certificate on the wall (raise it with `y` on the set item)
  frame: ({ label }) => <g>
    <rect x={-90} y={-130} width={180} height={130} rx={6} fill={label === "gold" ? "#e8c76a" : "#b8987a"} {...ink} strokeWidth={8} />
    <rect x={-72} y={-112} width={144} height={94} fill="#fffdf7" />
    <path d="M -50 -92 L 50 -92 M -40 -74 L 40 -74 M -46 -58 L 30 -58" stroke="#bfb39f" strokeWidth={6} strokeLinecap="round" />
    <circle cx={44} cy={-38} r={12} fill="#ff6a3d" stroke={INK} strokeWidth={4} />
  </g>,
  counter: ({ w }) => <g>
    <rect x={-230 * w} y={-200} width={460 * w} height={200} rx={8} fill="#c9d6d3" {...ink} />
    <path d={`M ${-230 * w} -150 L ${230 * w} -150`} stroke="#7fc4a0" strokeWidth={16} />
    <rect x={60} y={-300} width={130} height={100} rx={10} fill="#8f8a99" {...ink} /><rect x={78} y={-286} width={94} height={34} rx={4} fill="#bfe3c4" />
  </g>,
  shelf: ({ w }) => <g>
    <rect x={-220 * w} y={-480} width={440 * w} height={480} fill="#e3ddd0" {...ink} strokeWidth={8} />
    {[-360, -240, -120].map((sy) => <path key={sy} d={`M ${-220 * w} ${sy} L ${220 * w} ${sy}`} stroke={INK} strokeWidth={6} />)}
    {[-360, -240, -120].flatMap((sy, r) => [0, 1, 2, 3, 4, 5].map((k) => <rect key={`${r}${k}`} x={-200 * w + k * 68 * w} y={sy - 70 + (k % 2) * 14} width={50 * w} height={70 - (k % 2) * 14} rx={4}
      fill={["#ff8fa3", "#ffc23c", "#7fc4e0", "#a8d5a2", "#c7b3ff", "#ff8f7a"][(k + r) % 6]} stroke={INK} strokeWidth={4} />))}
  </g>,
  bucket: ({ frame }) => <g>
    <path d="M -50 -90 L 50 -90 L 40 0 L -40 0 Z" fill="#9fb3c4" {...ink} strokeWidth={8} />
    <ellipse cx={0} cy={-86} rx={44} ry={8} fill="#cfe3ea" opacity={0.6 + 0.3 * Math.sin(frame * 0.3)} />
  </g>,
  toys: ({ frame }) => <g>
    <circle cx={-80} cy={-40} r={40} fill="#ff8f7a" {...ink} strokeWidth={8} /><path d="M -120 -40 Q -80 -60 -40 -40" stroke="#fffdf7" strokeWidth={8} fill="none" />
    <g transform="translate(40 0)"><circle cx={0} cy={-60} r={50} fill="#c9a27a" {...ink} strokeWidth={8} /><circle cx={0} cy={-140} r={38} fill="#c9a27a" {...ink} strokeWidth={8} />
      <circle cx={-28} cy={-170} r={15} fill="#c9a27a" {...ink} strokeWidth={6} /><circle cx={28} cy={-170} r={15} fill="#c9a27a" {...ink} strokeWidth={6} />
      <circle cx={-12} cy={-144} r={5} fill={INK} /><circle cx={12} cy={-144} r={5} fill={INK} /></g>
    <g transform={`translate(150 0) rotate(${Math.sin(frame * 0.05) * 3})`}><rect x={-30} y={-60} width={60} height={60} fill="#7fc4e0" {...ink} strokeWidth={7} /><rect x={-24} y={-110} width={50} height={50} fill="#ffc23c" {...ink} strokeWidth={7} /></g>
  </g>,
  // open laptop: put it on a table with y = 196 (table top) or desk with y = 210
  laptop: ({ frame, label }) => <g>
    <path d="M -100 0 L 100 0 L 86 -14 L -86 -14 Z" fill="#8f8a99" {...ink} strokeWidth={8} />
    <path d="M -80 -14 L -92 -140 L 92 -140 L 80 -14 Z" fill="#3a3846" {...ink} strokeWidth={8} />
    <path d="M -70 -26 L -80 -128 L 80 -128 L 70 -26 Z" fill={label === "off" ? "#4a4858" : `hsl(${200 + 8 * Math.sin(frame * 0.05)} 55% 82%)`} />
  </g>,
  lamp: ({ label }) => <g>
    {label !== "off" && <ellipse cx={40} cy={-10} rx={150} ry={34} fill="#fff1b8" opacity={0.55} />}
    <path d="M -30 0 L 30 0 M 0 0 L -10 -120 L 40 -170" {...ink} strokeWidth={10} />
    <path d="M 20 -200 L 90 -170 L 60 -130 Z" fill="#ffc23c" {...ink} strokeWidth={8} />
  </g>,
  bulb: ({ frame, label }) => { const sw = Math.sin(frame * 0.05) * 4; return <g transform={`rotate(${sw} 0 -1200)`}>
    {label !== "off" && <circle cx={0} cy={-700} r={150} fill="#fff1b8" opacity={0.28} />}
    <path d="M 0 -1300 L 0 -740" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-712} r={26} fill={label === "off" ? "#d9d0bf" : "#fff6c8"} stroke={INK} strokeWidth={6} /></g>; },
  chandelier: ({ frame }) => <g>
    <path d="M 0 -1300 L 0 -780" stroke={INK} strokeWidth={5} />
    <path d="M -150 -760 Q 0 -660 150 -760" fill="none" stroke="#d9b45a" strokeWidth={12} strokeLinecap="round" />
    {[-150, -75, 0, 75, 150].map((cx, i) => <g key={i}><path d={`M ${cx} ${-760 + (i % 2) * 40} l 0 -30`} stroke="#d9b45a" strokeWidth={8} />
      <ellipse cx={cx} cy={-800 + (i % 2) * 40} rx={9} ry={16} fill="#fff1b8" opacity={0.7 + 0.3 * Math.sin(frame * 0.2 + i)} /></g>)}
    <circle cx={0} cy={-740} r={120} fill="#fff1b8" opacity={0.18} />
  </g>,
  // stairs rising to the right: `w` steps of 90 across, 50 up. Origin = bottom-left corner.
  stairs: ({ w }) => { const n = Math.round(w); const pts = Array.from({ length: n }, (_, i) => `L ${i * STEP_W} ${-(i + 1) * STEP_H} L ${(i + 1) * STEP_W} ${-(i + 1) * STEP_H}`).join(" ");
    return <g><path d={`M 0 0 ${pts} L ${n * STEP_W} 400 L 0 400 Z`} fill="#d7ccb8" {...ink} />
      {Array.from({ length: n }, (_, i) => <path key={i} d={`M ${i * STEP_W + 8} ${-(i + 1) * STEP_H + 12} L ${(i + 1) * STEP_W - 8} ${-(i + 1) * STEP_H + 12}`} stroke="#bfb39f" strokeWidth={5} />)}</g>; },
  // escalator, same slope as the stairs, with moving step lines and a handrail
  escalator: ({ w, frame }) => { const n = Math.round(w), Lx = n * STEP_W, Ly = n * STEP_H; const off = (frame * 3) % STEP_W;
    return <g>
      <path d={`M 0 0 L ${Lx} ${-Ly} L ${Lx} 400 L 0 400 Z`} fill="#c3ccd6" {...ink} />
      {Array.from({ length: n + 1 }, (_, i) => { const x = i * STEP_W + off; if (x > Lx) return null; return <path key={i} d={`M ${x} ${-x * STEP_H / STEP_W} l 0 22`} stroke="#8f9aa6" strokeWidth={6} />; })}
      <path d={`M -10 -200 L ${Lx + 10} ${-Ly - 200}`} stroke="#3a3846" strokeWidth={22} strokeLinecap="round" />
      <path d={`M 0 -10 L 0 -200 M ${Lx} ${-Ly} L ${Lx} ${-Ly - 200}`} stroke="#8f9aa6" strokeWidth={12} />
      <path d={`M 0 -110 L ${Lx} ${-Ly - 110}`} stroke="#e8eef2" strokeWidth={70} opacity={0.35} />
    </g>; },
  bike: ({ frame }) => <g><Vehicle kind="bike" layer="back" frame={frame} /><Vehicle kind="bike" layer="front" frame={frame} /></g>,
  moto: ({ frame }) => <g><Vehicle kind="moto" layer="back" frame={frame} /><Vehicle kind="moto" layer="front" frame={frame} /></g>,
  car: ({ frame }) => <g><Vehicle kind="car" layer="back" frame={frame} /><Vehicle kind="car" layer="front" frame={frame} /></g>,
  limo: ({ frame }) => <g><Vehicle kind="limo" layer="back" frame={frame} /><Vehicle kind="limo" layer="front" frame={frame} /></g>,
  sofa: ({ w }) => <g>
    <rect x={-260 * w} y={-210} width={520 * w} height={110} rx={30} fill="#b8a3c9" {...ink} />
    <rect x={-280 * w} y={-120} width={560 * w} height={70} rx={20} fill="#c7b3d6" {...ink} />
    <path d={`M ${-240 * w} -50 L ${-240 * w} 0 M ${240 * w} -50 L ${240 * w} 0`} {...ink} />
  </g>,
  // a meal on the table (y = 196): label "feast" = big breakfast, else a cheap sandwich
  plate: ({ label }) => label === "feast" ? <g>
    <ellipse cx={-60} cy={-8} rx={70} ry={16} fill="#fffdf7" {...ink} strokeWidth={6} /><circle cx={-80} cy={-24} r={18} fill="#ffd66b" stroke={INK} strokeWidth={5} /><path d="M -60 -22 q 30 -18 50 0" stroke="#c98a4a" strokeWidth={14} strokeLinecap="round" fill="none" />
    <ellipse cx={80} cy={-8} rx={60} ry={14} fill="#fffdf7" {...ink} strokeWidth={6} /><circle cx={70} cy={-26} r={16} fill="#ff8f7a" stroke={INK} strokeWidth={5} /><circle cx={94} cy={-24} r={14} fill="#a8d5a2" stroke={INK} strokeWidth={5} />
    <rect x={-10} y={-56} width={30} height={50} rx={6} fill="#ffe3a8" stroke={INK} strokeWidth={5} />
  </g> : <g><ellipse cx={0} cy={-6} rx={60} ry={12} fill="#fffdf7" {...ink} strokeWidth={6} /><path d="M -34 -14 L 0 -46 L 34 -14 Z" fill="#f0d9a8" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>,
  bigDesk: ({ frame }) => <g>
    <rect x={-300} y={-216} width={600} height={30} rx={10} fill="#6a5a7a" {...ink} />
    <rect x={-270} y={-186} width={140} height={186} fill="#7d6c8e" {...ink} strokeWidth={8} /><rect x={130} y={-186} width={140} height={186} fill="#7d6c8e" {...ink} strokeWidth={8} />
    <g transform="translate(-20 -216)"><path d="M -110 0 L 110 0 L 96 -14 L -96 -14 Z" fill="#c9c3d2" {...ink} strokeWidth={7} /><path d="M -88 -14 L -100 -150 L 100 -150 L 88 -14 Z" fill="#d9d4e0" {...ink} strokeWidth={7} />
      <path d="M -76 -26 L -86 -138 L 86 -138 L 76 -26 Z" fill={`hsl(${265 + 6 * Math.sin(frame * 0.05)} 50% 86%)`} /></g>
    <g transform="translate(200 -216)"><path d="M -22 0 L 22 0 L 18 -46 L -18 -46 Z" fill="#ffd66b" stroke={INK} strokeWidth={6} /><path d="M 0 -46 Q -24 -90 -10 -110 M 0 -46 Q 20 -96 24 -100" stroke="#5bbf4a" strokeWidth={6} fill="none" /></g>
  </g>,
  officeChair: () => <g><path d="M -60 -110 L 60 -110" {...ink} strokeWidth={LINE * 1.3} /><path d="M 0 -110 L 0 -30 M -60 -10 L 60 -10 M 0 -30 L -50 -6 M 0 -30 L 50 -6" {...ink} />
    <rect x={-84} y={-330} width={40} height={210} rx={16} fill="#3a3846" {...ink} /></g>,
  money: () => <g>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-70 + (i % 3) * 8} y={-30 - i * 22} width={140} height={30} rx={4} fill="#a8d5a2" stroke={INK} strokeWidth={6} />)}</g>,
  stool: () => <g><path d="M -50 -108 L 50 -108" {...ink} strokeWidth={LINE * 1.2} /><path d="M -40 -108 L -50 0 M 40 -108 L 50 0" {...ink} /></g>,
};
/** Stairs/escalator slope: height gained per world unit across (for matching actor `y`). */
export const STAIR_SLOPE = STEP_H / STEP_W;
