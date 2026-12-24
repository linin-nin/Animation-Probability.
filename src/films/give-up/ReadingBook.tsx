import React from "react";
import { INK } from "../../stickman/theme";
import type { Pt } from "./util";

// The open notebook as he really holds it: pages towards HIM, covers towards us, one hand on each side.
// Origin = bottom of the spine. The near half (left, back cover) is wider than the far half (front cover, with the label).
const NEAR: Pt = [-40, -6], FAR: Pt = [36, -10];
const turn = ([x, y]: Pt, r: number): Pt => { const a = (r * Math.PI) / 180; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; };
/** Where his two hands must be for a book at (x, y) tilted r degrees: feed these to sitPose. */
export const bookHands = (x: number, y: number, r: number): { f: Pt; b: Pt } => { const n = turn(NEAR, r), f = turn(FAR, r); return { f: [x + n[0], y + n[1]], b: [x + f[0], y + f[1]] }; };
/** Draw this AFTER Alex: the arms go behind the covers, the fingers come round in front. page 0…1 = one leaf turning. */
export const ReadingBook: React.FC<{ x: number; y: number; r?: number; page?: number }> = ({ x, y, r = 0, page = 0 }) => {
  const a = Math.PI * page, px = 44 * Math.cos(a) * (page < 0.5 ? 1 : 1.25), py = -100 - 34 * Math.sin(a), s = { stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  return <g transform={`translate(${x} ${y}) rotate(${r})`} {...s}>
    {/* page tops, seen over the covers */}
    <path d="M 0 -94 Q -26 -122 -60 -112 V -96 Z" fill="#fffaf0" strokeWidth={5} /><path d="M 0 -94 Q 20 -120 46 -114 V -98 Z" fill="#fffaf0" strokeWidth={5} />
    {page > 0 && page < 1 && <path d={`M 0 -96 Q ${px * 0.35} ${py - 16} ${px} ${py} L ${px} ${py + 34} L 0 -70 Z`} fill="#fffaf0" strokeWidth={5} />}
    <path d="M 0 0 V -98 L 48 -106 V -13 Z" fill="#b34a36" /><path d="M 0 0 V -98 L -64 -104 V -8 Z" fill="#c4553f" />
    <path d="M 13 -76 L 37 -80 V -56 L 13 -52 Z" fill="#fffaf0" strokeWidth={4.5} /><path d="M -11 -4 V -96" strokeWidth={4} opacity={0.55} />
    {[NEAR, FAR].map(([hx, hy], i) => <g key={i}><path d={`M ${hx} ${hy + 7} V ${hy - 13}`} strokeWidth={i ? 21 : 24} /></g>)}
  </g>;
};
