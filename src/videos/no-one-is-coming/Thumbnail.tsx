import React from "react";
import { AbsoluteFill } from "remotion";
import { ART, ArtItem } from "../../world/Art";
import { Stickman } from "../../stickman/Stickman";
import { CAST } from "../../stickman/cast";
import { poseAt } from "../../stickman/poses";
import type { Expr } from "../../stickman/Face";
import { FONT, INK, LAYOUTS } from "../../stickman/theme";

// Three YouTube thumbnail designs for the film: bold | lonely | choice.
const T: React.FC<{ x: number; y: number; s: number; c: string; o?: string; w?: number; a?: "start" | "middle"; children: string }> = ({ x, y, s, c, o = INK, w = 34, a = "middle", children }) => (
  <text x={x} y={y} fontFamily={FONT} fontWeight={700} fontSize={s} fill={c} textAnchor={a} stroke={o} strokeWidth={w} strokeLinejoin="round" paintOrder="stroke">{children}</text>
);
const Pip: React.FC<{ x: number; y: number; k: number; pose: string; t?: number; face: Expr; look?: [number, number]; f?: 1 | -1; shadow?: boolean }> = ({ x, y, k, pose, t = 8, face, look, f = 1, shadow }) => (
  <Stickman design={CAST.pip} pose={pose === "sitFloor" ? { ...poseAt(pose, t), legF: [90, 0], legB: [86, 0] } : poseAt(pose, t)} facing={f} x={x} y={y} scale={k} expr={face} look={look} frame={20} shadow={shadow} />
);
const prop = (it: ArtItem, x: number, y: number, k: number) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>{(ART[it.name] as (p: object) => React.ReactNode)({ it, f: 12, age: 99, L: LAYOUTS.landscape, v: it.v ?? 1, w2: (n: number) => n })}</g>
);

const Bold = () => <g>
  <rect width={1920} height={1080} fill="#ffc23c" />
  {Array.from({ length: 18 }, (_, i) => <path key={i} transform={`translate(1470 560) rotate(${i * 20})`} d="M 0 0 L 2200 -190 L 2200 190 Z" fill="#ffd676" />)}
  <Pip x={1470} y={1690} k={2.65} pose="armsCrossed" face="determined" shadow={false} />
  <g transform="rotate(-4 520 270)"><rect x={64} y={84} width={930} height={390} rx={46} fill={INK} /><rect x={44} y={62} width={930} height={390} rx={46} fill="#e0342b" stroke={INK} strokeWidth={14} />
    <T x={509} y={352} s={290} c="#fffdf7" w={0}>កុំរង់ចាំ</T></g>
  <T x={60} y={690} s={210} c={INK} o="#fffdf7" a="start">គេមកជួយ</T>
  <T x={60} y={950} s={210} c={INK} o="#fffdf7" a="start">សង្គ្រោះអ្នក</T>
</g>;

const Lonely = () => <g>
  <defs><radialGradient id="th" cx="50%" cy="88%" r="75%"><stop offset="0%" stopColor="#4a4f86" /><stop offset="100%" stopColor="#14152b" /></radialGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffe9ae" stopOpacity={0.1} /><stop offset="100%" stopColor="#ffe9ae" stopOpacity={0.6} /></linearGradient></defs>
  <rect width={1920} height={1080} fill="url(#th)" />
  <path d="M 850 0 L 1070 0 L 1390 1010 L 530 1010 Z" fill="url(#beam)" /><ellipse cx={960} cy={1010} rx={430} ry={52} fill="#ffe9ae" />
  <Pip x={880} y={1015} k={1} pose="sitFloor" face="sad" />
  <T x={960} y={245} s={250} c="#ffc23c">កុំរង់ចាំគេមក</T>
  <T x={960} y={505} s={215} c="#fffdf7">ជួយសង្គ្រោះអ្នក</T>
</g>;

const Choice = () => <g>
  <rect width={1920} height={1080} fill="#7d8296" /><path d="M 1060 0 L 1920 0 L 1920 1080 L 860 1080 Z" fill="#ff8a4c" />
  {Array.from({ length: 9 }, (_, i) => <path key={i} transform={`translate(1720 200) rotate(${95 + i * 13})`} d="M 0 0 L 1100 -45 L 1100 45 Z" fill="#ffa06b" clipPath="none" opacity={0.55} />)}
  <circle cx={1720} cy={200} r={120} fill="#ffe27a" />
  <path d="M -10 -10 L 1060 -10 L 860 1090 L -10 1090 Z" fill="#7d8296" /><path d="M 1062 -10 L 862 1090" stroke="#fffdf7" strokeWidth={22} />
  {prop({ name: "raincloud" }, 440, 185, 1.4)}
  <Pip x={380} y={745} k={1.12} pose="sitFloor" face="sad" />
  {prop({ name: "stairs", n: 4, w: 190, h: 70, text: "noflag", color: "#ffd98a" }, 1090, 800, 1)}
  <Pip x={1400} y={600} k={0.9} pose="runInPlace" t={3} face="joy" shadow={false} />
  <rect y={770} width={1920} height={310} fill={INK} />
  <text x={960} y={965} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={172} fill="#fffdf7"><tspan fill="#ffc23c">កុំរង់ចាំ</tspan>គេមកជួយសង្គ្រោះអ្នក</text>
</g>;

export type ThumbDesign = "bold" | "lonely" | "choice";
export const Thumbnail: React.FC<{ design: ThumbDesign }> = ({ design }) => (
  <AbsoluteFill><svg viewBox="0 0 1920 1080" width="100%" height="100%">{design === "bold" ? <Bold /> : design === "lonely" ? <Lonely /> : <Choice />}</svg></AbsoluteFill>
);
