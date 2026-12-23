import React from "react";
import { Pt, Stroke, curve, sequence, clamp } from "./util";
import { INK } from "../../stickman/theme";

// Alex's dream book cover, 300 × 420 units, origin top-left. The SAME component is used while he
// draws it, in his hands, on the wall, and later in the drawer and the bookstore.
export const COVER = { w: 300, h: 420 };
const poly = (...p: Pt[]): Stroke => p;
const glyph: Record<string, (x: number, y: number, w: number, h: number) => Stroke[]> = {
  T: (x, y, w, h) => [poly([x, y], [x + w, y]), poly([x + w / 2, y], [x + w / 2, y + h])],
  O: (x, y, w, h) => [curve((t) => [x + w / 2 - Math.sin(t * 6.283) * w / 2, y + h / 2 - Math.cos(t * 6.283) * h / 2], 24)],
  M: (x, y, w, h) => [poly([x, y + h], [x + w * 0.1, y], [x + w / 2, y + h * 0.7], [x + w * 0.9, y], [x + w, y + h])],
  R: (x, y, w, h) => [poly([x, y + h], [x, y], [x + w * 0.7, y + h * 0.05], [x + w * 0.9, y + h * 0.27], [x + w * 0.7, y + h * 0.5], [x, y + h * 0.55], [x + w, y + h])],
  W: (x, y, w, h) => [poly([x, y], [x + w * 0.22, y + h], [x + w / 2, y + h * 0.35], [x + w * 0.78, y + h], [x + w, y])],
  A: (x, y, w, h) => [poly([x, y + h], [x + w / 2, y], [x + w, y + h]), poly([x + w * 0.2, y + h * 0.64], [x + w * 0.8, y + h * 0.64])],
  L: (x, y, w, h) => [poly([x, y], [x, y + h], [x + w, y + h])],
  E: (x, y, w, h) => [poly([x + w, y], [x, y], [x, y + h], [x + w, y + h]), poly([x, y + h / 2], [x + w * 0.8, y + h / 2])],
  X: (x, y, w, h) => [poly([x, y], [x + w, y + h]), poly([x + w, y], [x, y + h])],
};
const word = (s: string, cx: number, y: number, w: number, h: number, gap: number) => {
  const tot = s.length * w + (s.length - 1) * gap;
  return [...s].flatMap((c, i) => glyph[c](cx - tot / 2 + i * (w + gap), y, w, h));
};
const hill = (t: number): Pt => [18 + 264 * t, 318 - 62 * Math.sin(t * Math.PI) - 8 * Math.sin(t * 9)];
const FX = 126, FY = 262; // little figure's feet on the hill
const PICTURE: Stroke[] = [
  poly([14, 14], [286, 12], [288, 406], [12, 408], [14, 14]),
  curve(hill),
  curve((t) => [196 + 46 * Math.cos(Math.PI * (1.02 + t * 0.96)), 256 + 50 * Math.sin(Math.PI * (1.02 + t * 0.96))], 24),
  ...[-78, -50, -22, 6, 34, 62].map((a): Stroke => { const r = ((a - 85) * Math.PI) / 180; return [[196 + 62 * Math.cos(r), 250 + 62 * Math.sin(r)], [196 + 84 * Math.cos(r), 250 + 84 * Math.sin(r)]]; }),
  curve((t) => [FX - Math.sin(t * 6.283) * 11, FY - 56 - Math.cos(t * 6.283) * 11], 18),
  poly([FX, FY - 45], [FX, FY - 20], [FX - 9, FY]), poly([FX, FY - 20], [FX + 9, FY]),
  poly([FX - 17, FY - 46], [FX, FY - 36], [FX + 18, FY - 50]),
];
const TITLE = word("TOMORROW", 150, 44, 24, 46, 8.5);
const NAME = word("ALEX", 150, 346, 26, 36, 13);

export interface CoverProgress { picture: number; title: number; color: number; name: number }
export const DONE: CoverProgress = { picture: 1, title: 1, color: 1, name: 1 };
export const coverState = (p: CoverProgress) => ({ pic: sequence(PICTURE, p.picture, 26), ti: sequence(TITLE, p.title, 26), na: sequence(NAME, p.name, 26) });
/** Where the orange pencil is while colouring (zig-zag hatching that sweeps the picture). */
export const colorTip = (t: number): Pt => { const k = clamp(t); return [40 + 215 * (0.5 - 0.5 * Math.cos(k * 6.283 * 9)), 120 + 195 * k]; };

export const Cover: React.FC<{ p?: CoverProgress; id?: string }> = ({ p = DONE, id = "cv" }) => {
  const { pic, ti, na } = coverState(p), yc = 105 + 230 * p.color;
  const st = { fill: "none", stroke: INK, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <g>
      <rect width={300} height={420} rx={3} fill="#fffaf0" />
      {p.color > 0 && <g>
        <clipPath id={`${id}-c`}><path d={`M 0 0 H 300 V ${yc - 14} L 240 ${yc + 8} L 180 ${yc - 12} L 120 ${yc + 8} L 60 ${yc - 12} L 0 ${yc + 6} Z`} /></clipPath>
        <g clipPath={`url(#${id}-c)`}>
          <rect x={17} y={106} width={268} height={210} fill="#ffe0a3" />
          <circle cx={196} cy={252} r={78} fill="#ffc766" opacity={0.75} />
          <circle cx={196} cy={254} r={47} fill="#ff8a3d" />
          <path d={`M ${Array.from({ length: 31 }, (_, i) => hill(i / 30).map((v) => v.toFixed(1)).join(" ")).join(" L ")} L 284 334 L 17 334 Z`} fill="#5c9a86" />
        </g>
      </g>}
      <g {...st} strokeWidth={4.5}>{pic.ds.map((d, i) => <path key={i} d={d} />)}</g>
      <g {...st} strokeWidth={7.5}>{ti.ds.map((d, i) => <path key={i} d={d} />)}</g>
      <g {...st} strokeWidth={6}>{na.ds.map((d, i) => <path key={i} d={d} />)}</g>
    </g>
  );
};
