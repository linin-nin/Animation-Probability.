import React from "react";
import { INK, LINE } from "../stickman/theme";

// Vehicles are drawn in two layers around the rider so they read as "inside" / "on":
//   back  = behind the stickman (car interior glass, far wheel)
//   front = in front of it (car body that hides the legs, bike frame and near wheel)
// Origin = ground point under the vehicle centre, facing right at scale 1. `seat` is where
// the rider's hip goes (x, height above the ground), in the same units.
export type VehicleKind = "bike" | "moto" | "car" | "limo";
export const SEAT: Record<VehicleKind, [number, number]> = { bike: [-40, 196], moto: [-40, 178], car: [-30, 118], limo: [-30, 118] };

const ink = { stroke: INK, strokeWidth: LINE * 0.85, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Wheel: React.FC<{ x: number; r: number; spin: number; hub?: string }> = ({ x, r, spin, hub = "#d9d0bf" }) => (
  <g transform={`translate(${x} ${-r})`}>
    <circle r={r} fill="#3a3846" {...ink} />
    <circle r={r * 0.5} fill={hub} stroke={INK} strokeWidth={6} />
    <path d={`M ${Math.cos(spin) * r * 0.48} ${Math.sin(spin) * r * 0.48} L ${-Math.cos(spin) * r * 0.48} ${-Math.sin(spin) * r * 0.48}`} stroke={INK} strokeWidth={6} />
  </g>
);
const SpokeWheel: React.FC<{ x: number; r: number; spin: number }> = ({ x, r, spin }) => (
  <g transform={`translate(${x} ${-r})`}>
    <circle r={r} fill="none" {...ink} />
    {[0, 1, 2].map((i) => { const a = spin + (i * Math.PI) / 3; return <path key={i} d={`M ${Math.cos(a) * r} ${Math.sin(a) * r} L ${-Math.cos(a) * r} ${-Math.sin(a) * r}`} stroke={INK} strokeWidth={4} />; })}
    <circle r={7} fill={INK} />
  </g>
);

export const Vehicle: React.FC<{ kind: VehicleKind; layer: "back" | "front"; spin?: number; color?: string; frame?: number }> = ({ kind, layer, spin = 0, color, frame = 0 }) => {
  if (kind === "bike") {
    if (layer === "back") return <SpokeWheel x={-120} r={66} spin={spin} />;
    const c = color ?? "#4f8fc0";
    return <g>
      <SpokeWheel x={120} r={66} spin={spin} />
      <path d="M -120 -66 L -40 -66 L 30 -170 L -40 -180 L -40 -66 M 30 -170 L 120 -66 M 30 -170 L 46 -222" fill="none" stroke={c} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" />
      <path d="M -70 -196 L -10 -196" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d="M 30 -228 L 70 -234" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <circle cx={-40} cy={-66} r={12} fill={INK} />
    </g>;
  }
  if (kind === "moto") {
    if (layer === "back") return <Wheel x={-150} r={68} spin={spin} />;
    const c = color ?? "#d0674e";
    return <g>
      <Wheel x={150} r={68} spin={spin} />
      <path d="M -170 -110 Q -150 -190 -60 -186 L 60 -190 Q 110 -190 130 -130 L 150 -68 L 60 -80 L -40 -80 Z" fill={c} {...ink} />
      <path d="M -110 -186 L 20 -186" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d="M 100 -170 L 120 -262 L 96 -270" fill="none" {...ink} />
      <circle cx={134} cy={-176} r={16} fill="#fff6c8" {...ink} strokeWidth={6} />
      <rect x={-40} y={-100} width={70} height={36} rx={10} fill="#8f8a99" {...ink} strokeWidth={6} />
    </g>;
  }
  // cars (car = everyday hatchback, limo = long glossy luxury car)
  const long = kind === "limo";
  const L = long ? 380 : 300, c = color ?? (long ? "#46405e" : "#7aa6a0");
  const roofA = long ? -200 : -170, roofB = long ? 210 : 130, roofY = long ? -470 : -440;
  if (layer === "back") return <g>
    <path d={`M ${roofA - 30} -210 L ${roofA + 20} ${roofY} L ${roofB - 20} ${roofY} L ${roofB + 50} -210 Z`} fill="#cfe3ea" />
  </g>;
  const shine = 0.35 + 0.15 * Math.sin(frame * 0.05);
  return <g>
    {/* roof + pillars as outlines so the rider shows through the glass */}
    <path d={`M ${roofA - 30} -210 L ${roofA + 20} ${roofY} L ${roofB - 20} ${roofY} L ${roofB + 50} -210`} fill="none" {...ink} />
    <path d={`M ${roofA + 20} ${roofY} L ${roofB - 20} ${roofY}`} stroke={c} strokeWidth={22} strokeLinecap="round" />
    <path d={`M ${(roofA + roofB) / 2 + 40} ${roofY} L ${(roofA + roofB) / 2 + 60} -210`} stroke={c} strokeWidth={18} />
    <path d={`M ${-L} -120 Q ${-L} -214 ${-L + 70} -214 L ${L - 90} -214 Q ${L} -200 ${L} -120 L ${L} -80 L ${-L} -80 Z`} fill={c} {...ink} />
    {long && <path d={`M ${-L + 40} -170 L ${L - 40} -170`} stroke="#fffdf7" strokeWidth={6} opacity={shine} strokeLinecap="round" />}
    <path d={`M ${(roofA + roofB) / 2 + 70} -180 l 40 0`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <rect x={L - 34} y={-176} width={30} height={26} rx={8} fill="#fff6c8" stroke={INK} strokeWidth={6} />
    <rect x={-L + 4} y={-176} width={24} height={24} rx={6} fill="#ff8f7a" stroke={INK} strokeWidth={6} />
    <Wheel x={-L + 100} r={62} spin={spin} hub={long ? "#ffd66b" : "#d9d0bf"} />
    <Wheel x={L - 110} r={62} spin={spin} hub={long ? "#ffd66b" : "#d9d0bf"} />
  </g>;
};
