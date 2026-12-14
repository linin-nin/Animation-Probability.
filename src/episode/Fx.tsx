import React from "react";
import { INK, ACCENT } from "../stickman/theme";
import { PropShape, HandProp } from "../stickman/HandProps";

// Comic effects. Ink + one bright colour, short-lived, always animated (never a static sticker).
export const Bonk: React.FC<{ x: number; y: number; age: number; s: number }> = ({ x, y, age, s }) => {
  const k = age < 4 ? age / 4 : Math.max(0, 1 - (age - 4) / 10);
  const star = (r: number) => Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, rr = i % 2 ? r * 0.45 : r; return `${i ? "L" : "M"} ${Math.cos(a) * rr} ${Math.sin(a) * rr}`; }).join(" ") + " Z";
  return <g>
    {k > 0 && <g transform={`translate(${x} ${y}) scale(${s * k}) rotate(${age * 3})`}><path d={star(90)} fill="#ffc23c" stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>}
    {age > 6 && age < 60 && [0, 1, 2].map((i) => { const a = age * 0.18 + (i * Math.PI * 2) / 3; return (
      <text key={i} x={x + Math.cos(a) * 90 * s} y={y - 30 * s + Math.sin(a) * 24 * s} textAnchor="middle" fontSize={44 * s} fill="#ffc23c" stroke={INK} strokeWidth={3} fontWeight={900}>★</text>); })}
  </g>;
};
export const Puff: React.FC<{ x: number; y: number; age: number; s: number }> = ({ x, y, age, s }) => {
  const k = Math.min(1, age / 16);
  return <g opacity={1 - k}>{[-1, 1].map((d) => [0, 1].map((i) => (
    <circle key={`${d}${i}`} cx={x + d * (30 + 80 * k + i * 30) * s} cy={y - (10 + 30 * k + i * 20) * s} r={(22 + 14 * k - i * 6) * s} fill="#fffdf7" stroke={INK} strokeWidth={5} />)))}</g>;
};
export const SpeedLines: React.FC<{ W: number; H: number; age: number; dir: 1 | -1 }> = ({ W, H, age }) => (
  <g opacity={0.5}>{Array.from({ length: 14 }, (_, i) => { const y = ((i * 137) % 100) / 100 * H; const x = (((i * 71 + age * 60) % (W * 1.5)) - W * 0.25); return <path key={i} d={`M ${x} ${y} l ${180 + (i % 4) * 80} 0`} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.35} />; })}</g>
);
export const Confetti: React.FC<{ W: number; H: number; age: number }> = ({ W, H, age }) => {
  const cols = Object.values(ACCENT);
  return <g>{Array.from({ length: 60 }, (_, i) => {
    const x = ((i * 97) % 100) / 100 * W + Math.sin(age * 0.08 + i) * 30, y = -40 + ((age * (6 + (i % 5)) + i * 53) % (H + 80));
    return <rect key={i} x={x} y={y} width={18} height={30} rx={4} fill={cols[i % cols.length]} transform={`rotate(${age * 6 + i * 40} ${x + 9} ${y + 15})`} />;
  })}</g>;
};
/** A prop flying along an arc from (x0,y0) to (x1,y1), spinning. p = 0…1 */
export const Toss: React.FC<{ prop: HandProp; x0: number; y0: number; x1: number; y1: number; p: number; height: number; s: number; frame: number }> = ({ prop, x0, y0, x1, y1, p, height, s, frame }) => {
  const x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p - Math.sin(Math.PI * p) * height;
  return <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.3, Math.abs(Math.cos(frame * 0.6)))} ${s})`}><PropShape name={prop} frame={frame} /></g>;
};
