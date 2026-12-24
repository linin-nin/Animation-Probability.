import React from "react";
import type { Design } from "../../stickman/cast";
import type { Expr } from "../../stickman/Face";
import { Pose, solve } from "../../stickman/rig";
import { Stickman } from "../../stickman/Stickman";
import { INK } from "../../stickman/theme";
import { mixHex, reach } from "./util";

export const SHIRT = "#4f8fe0";
/** Young Alex: blue hoodie, swept hair. The blue is meant to drain away as he gives up in later scenes. */
export const ALEX: Design = { id: "alex", name: "Alex", accent: SHIRT, accessory: "hoodie", hair: "sweep", scale: 1 };

export interface Sit { lean?: number; head?: number; f?: [number, number]; b?: [number, number]; turn?: number }
/** Seated pose with both hands placed by IK, in character space (hip x = 0, floor y = 0). */
export const sitPose = ({ lean = 6, head = 8, f = [165, -238], b = [112, -222], turn = 0.72 }: Sit): Pose => {
  const p: Pose = { lean, head, armF: [0, 0], armB: [0, 0], legF: [90, 90], legB: [82, 80], turn };
  return { ...p, armF: reach(p, 1, ...f), armB: reach(p, 1, ...b) };
};
export const Alex: React.FC<{ pose: Pose; x: number; y?: number; scale?: number; expr: Expr; frame: number; design?: Design; look?: [number, number]; facing?: 1 | -1; exprAge?: number; vel?: number }> = ({ y = 0, scale = 1, facing = 1, design = ALEX, ...p }) => (
  <Stickman design={design} facing={facing} y={y} scale={scale} {...p} />
);
/** Where a hand is in world space. */
export const handAt = (pose: Pose, x: number, y = 0, scale = 1): [number, number] => { const h = solve(pose, 1).handF; return [x + h[0] * scale, y + h[1] * scale]; };
/** The little pen he holds in the side-on shots; (x, y) = hand. */
export const SmallPen: React.FC<{ x: number; y: number; a?: number }> = ({ x, y, a = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a - 24})`}><path d="M 0 22 V -44" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M 0 12 V -42" stroke="#2f5fb3" strokeWidth={7} strokeLinecap="round" /></g>
);

/** What he sleeps in, and what he wears to the office (`t` 0…1 drains the last blue out of it). */
export const SLEEPWEAR: Design = { ...ALEX, accent: "#dfe3ea", accessory: "tee" };
export const officeWear = (t: number): Design => ({ ...ALEX, accent: mixHex("#6483ad", "#8b8f98", t), accessory: "jacket" });
/** Chair → standing, k 0…1. The feet stay put; `x` is where the hips are (seated at `seat`, feet end up at seat + 116). */
export const risePose = (k: number, seat: number): { x: number; pose: Pose } => {
  const leg = 90 * (1 - k);
  return { x: seat + 116 - 116 * Math.sin((Math.PI / 2) * (1 - k)), pose: { lean: 6 + 20 * Math.sin(k * Math.PI), head: 6, armF: [30 * (1 - k) + 6, 30], armB: [20 * (1 - k) - 4, 26], legF: [leg, leg], legB: [leg * 0.92, leg * 0.9], turn: 0.78 } };
};
