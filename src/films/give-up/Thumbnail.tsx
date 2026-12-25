import React from "react";
import type { Design } from "../../stickman/cast";
import type { Expr } from "../../stickman/Face";
import type { Pose } from "../../stickman/rig";
import { INK } from "../../stickman/theme";
import { ALEX, Alex } from "./alex";
import { Copy } from "./Bookstore";
import { ClosedNotebook } from "./CloseUps";
import { HAND, reach } from "./util";

// Thumbnails for the film (1920 × 1080, exported at 1280 × 720). The bottom right corner stays free for the video length.
const Title: React.FC<{ x: number; y: number; s: number; c?: string; a?: "start" | "middle"; w?: number; children: string }> = ({ x, y, s, c = INK, a = "start", w = 0.035, children }) => <text x={x} y={y} fontFamily={HAND} fontSize={s} fill={c} stroke={c} strokeWidth={s * w} strokeLinejoin="round" textAnchor={a}>{children}</text>;
/** Alex from the waist up, holding something in both hands (its half width is `hw`, in rig units). */
const Holder: React.FC<{ x: number; y: number; k: number; design?: Design; expr: Expr; head: number; lean?: number; look: [number, number]; hw: number; facing?: 1 | -1; hy?: number; r?: number; children: React.ReactNode }> = ({ x, y, k, design = ALEX, expr, head, lean = 4, look, hw, facing = 1, hy = -290, r = 0, children }) => {
  const b: Pose = { lean, head, armF: [0, 0], armB: [0, 0], legF: [4, 0], legB: [-5, 2], turn: 0.7 }, cx = 92, p = { ...b, armF: reach(b, 1, cx - hw, hy), armB: reach(b, 1, cx + hw, hy) };
  return <g transform={`translate(${x} ${y}) scale(${k * facing} ${k})`}><Alex design={design} pose={p} x={0} expr={expr} frame={10} look={look} /><g transform={`translate(${cx} ${hy}) scale(${facing} 1) rotate(${r})`}>{children}{[-hw, hw].map((h) => <path key={h} d={`M ${h} 9 V -12`} stroke={INK} strokeWidth={23} strokeLinecap="round" />)}</g></g>;
};
const Notebook: React.FC = () => <g transform="translate(0 -24) scale(.27)"><ClosedNotebook /></g>;

/** One figure, one question. */
export const ThumbA: React.FC = () => <svg width={1920} height={1080} viewBox="0 0 1920 1080"><rect width={1920} height={1080} fill="#fff6e3" /><circle cx={1480} cy={600} r={385} fill="#ffb85c" />
  <Holder x={1430} y={1765} k={2.7} expr="sad" head={15} look={[3, 6]} hw={48} r={-4}><Notebook /></Holder>
  <Title x={96} y={450} s={164}>WHAT IF WE</Title><Title x={88} y={745} s={296} c="#d9482f" w={0.045}>GIVE UP?</Title></svg>;
/** Two lives, one line between them. */
export const ThumbB: React.FC = () => <svg width={1920} height={1080} viewBox="0 0 1920 1080"><rect width={1920} height={1080} fill="#fff0cf" /><circle cx={1450} cy={730} r={340} fill="#ffb85c" /><path d="M 0 0 H 1010 L 910 1080 H 0 Z" fill="#aab1c0" /><path d="M 1010 0 L 910 1080" stroke="#fff" strokeWidth={20} />
  <Holder x={560} y={1657} k={2.36} facing={-1} design={{ ...ALEX, accent: "#7f8796" }} expr="sad" head={26} lean={9} look={[3, 7]} hw={48}><Notebook /></Holder>
  <Holder x={1370} y={1657} k={2.36} expr="joy" head={2} look={[3, 3]} hw={52} r={-3}><Copy x={0} y={46} k={0.35} edge={10} /></Holder>
  <Title x={960} y={216} s={204} a="middle">WHAT IF WE GIVE UP?</Title></svg>;
