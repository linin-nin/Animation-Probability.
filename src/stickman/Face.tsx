import React from "react";
import { INK, FACE_LINE } from "./theme";

// Faces are drawn on the white head with the SAME ink. Only three parts ever change:
// eyes, brows, mouth. (+ optional blush / tears.) Keep them big and simple: they must
// read on a phone at Shorts size.
export type Expr =
  | "neutral" | "happy" | "joy" | "laugh" | "sad" | "cry" | "angry" | "shocked" | "smug" | "worried"
  | "deadpan" | "love" | "sleepy" | "thinking" | "determined" | "embarrassed" | "scared" | "dizzy";
export const EXPRS: Expr[] = ["neutral", "happy", "joy", "laugh", "sad", "cry", "angry", "shocked", "smug", "worried",
  "deadpan", "love", "sleepy", "thinking", "determined", "embarrassed", "scared", "dizzy"];

type Eyes = "dot" | "big" | "arcUp" | "arcDown" | "flat" | "lids" | "heart" | "squeeze" | "spiral";
type Mouth = "small" | "smile" | "grin" | "frown" | "o" | "line" | "smirk" | "wavy" | "teeth" | "bawl" | "side";
interface FaceSpec { eyes: Eyes; brows?: [number, number] | null; mouth: Mouth; blush?: boolean; tears?: boolean; eyeY?: number; browL?: [number, number] }
// brows: [inner y, outer y] relative to the eye line (negative = up)
const SPEC: Record<Expr, FaceSpec> = {
  neutral: { eyes: "dot", brows: [-30, -30], mouth: "small" },
  happy: { eyes: "dot", brows: [-34, -32], mouth: "smile" },
  joy: { eyes: "arcUp", brows: [-38, -34], mouth: "grin", blush: true },
  laugh: { eyes: "squeeze", brows: [-36, -30], mouth: "grin", blush: true },
  sad: { eyes: "dot", eyeY: 4, brows: [-38, -24], mouth: "frown" },
  cry: { eyes: "arcDown", brows: [-38, -22], mouth: "bawl", tears: true },
  angry: { eyes: "dot", brows: [-14, -34], mouth: "teeth" },
  shocked: { eyes: "big", brows: [-46, -46], mouth: "o" },
  smug: { eyes: "lids", brows: [-26, -28], browL: [-40, -36], mouth: "smirk" },
  worried: { eyes: "dot", brows: [-40, -26], mouth: "wavy" },
  deadpan: { eyes: "flat", brows: [-24, -24], mouth: "line" },
  love: { eyes: "heart", brows: [-34, -32], mouth: "smile", blush: true },
  sleepy: { eyes: "arcDown", brows: [-26, -24], mouth: "o" },
  thinking: { eyes: "dot", brows: [-28, -28], browL: [-40, -38], mouth: "side" },
  determined: { eyes: "dot", brows: [-20, -34], mouth: "line" },
  embarrassed: { eyes: "dot", brows: [-38, -28], mouth: "wavy", blush: true },
  scared: { eyes: "big", brows: [-44, -30], mouth: "wavy" },
  dizzy: { eyes: "spiral", brows: null, mouth: "wavy" },
};

const st = { stroke: INK, strokeWidth: FACE_LINE, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

/** Face in head-local space (origin = head centre, unrotated). */
export const Face: React.FC<{ expr: Expr; facing: 1 | -1; turn: number; R: number; talk: number; blink: boolean; look?: [number, number]; frame: number; glasses?: boolean }> = ({
  expr, facing, turn, R, talk, blink, look = [0, 0], frame, glasses,
}) => {
  const s = SPEC[expr] ?? SPEC.neutral;
  const k = R / 68; // drawn for R = 68
  const cx = facing * turn * R * 0.34;               // face slides towards facing as the head turns
  const sep = 22 * (1 - 0.32 * turn) * k;            // eyes closer in 3/4 view
  const ey = (-6 + (s.eyeY ?? 0)) * k;
  const lx = (look[0] + facing * turn * 3) * k, ly = look[1] * k;
  const eyes = blink && !["arcUp", "arcDown", "squeeze", "flat", "heart", "spiral"].includes(s.eyes) ? "blink" : s.eyes;
  const eye = (dx: number, side: -1 | 1) => {
    const x = cx + dx, y = ey;
    switch (eyes) {
      case "dot": return <circle cx={x + lx} cy={y + ly} r={8.5 * k} fill={INK} />;
      case "big": return <g><circle cx={x} cy={y} r={15 * k} {...st} fill="#fff" strokeWidth={FACE_LINE * 0.8} /><circle cx={x + lx * 0.6} cy={y + ly * 0.6} r={4.5 * k} fill={INK} /></g>;
      case "blink": return <path d={`M ${x - 9 * k} ${y} L ${x + 9 * k} ${y}`} {...st} />;
      case "arcUp": return <path d={`M ${x - 11 * k} ${y + 4 * k} Q ${x} ${y - 10 * k} ${x + 11 * k} ${y + 4 * k}`} {...st} />;
      case "arcDown": return <path d={`M ${x - 11 * k} ${y - 2 * k} Q ${x} ${y + 9 * k} ${x + 11 * k} ${y - 2 * k}`} {...st} />;
      case "flat": return <path d={`M ${x - 10 * k} ${y} L ${x + 10 * k} ${y}`} {...st} />;
      case "lids": return <g><path d={`M ${x - 11 * k} ${y - 1 * k} L ${x + 11 * k} ${y - 1 * k}`} {...st} /><path d={`M ${x - 8 * k} ${y} A ${8 * k} ${8 * k} 0 0 0 ${x + 8 * k} ${y} Z`} fill={INK} /></g>;
      case "squeeze": return <path d={`M ${x - side * 10 * k} ${y - 8 * k} L ${x + side * 8 * k} ${y} L ${x - side * 10 * k} ${y + 8 * k}`} {...st} />;
      case "heart": { const h = 1 + 0.12 * Math.sin(frame * 0.4); return <path transform={`translate(${x} ${y}) scale(${k * h})`} d="M 0 10 C -18 -2 -12 -16 0 -8 C 12 -16 18 -2 0 10 Z" fill="#ff5c8a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />; }
      case "spiral": { const a = frame * 0.3 * side; return <path transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI}) scale(${k})`} d="M 0 0 m -2 0 a 2 2 0 1 1 4 0 a 6 6 0 1 1 -10 0 a 10 10 0 1 1 18 0" {...st} strokeWidth={4} />; }
    }
  };
  const brows = s.brows && (
    [-1, 1].map((side) => {
      const [bi, bo] = side === -1 && s.browL ? s.browL : s.brows!;
      const xi = cx + side * (sep - 11 * k), xo = cx + side * (sep + 12 * k);
      return <path key={side} d={`M ${xi} ${ey + bi * k} L ${xo} ${ey + bo * k}`} {...st} />;
    })
  );
  const my = 28 * k, mx = cx + facing * turn * 4 * k;
  const mouth = (() => {
    if (talk > 0.05 && s.mouth !== "bawl") return <ellipse cx={mx} cy={my} rx={11 * k} ry={(3 + 11 * talk) * k} fill={INK} />;
    switch (s.mouth) {
      case "small": return <path d={`M ${mx - 8 * k} ${my} Q ${mx} ${my + 5 * k} ${mx + 8 * k} ${my}`} {...st} />;
      case "smile": return <path d={`M ${mx - 16 * k} ${my - 4 * k} Q ${mx} ${my + 14 * k} ${mx + 16 * k} ${my - 4 * k}`} {...st} />;
      case "grin": return <path d={`M ${mx - 20 * k} ${my - 6 * k} Q ${mx} ${my - 4 * k} ${mx + 20 * k} ${my - 6 * k} Q ${mx + 16 * k} ${my + 22 * k} ${mx} ${my + 22 * k} Q ${mx - 16 * k} ${my + 22 * k} ${mx - 20 * k} ${my - 6 * k} Z`} fill={INK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      case "frown": return <path d={`M ${mx - 14 * k} ${my + 8 * k} Q ${mx} ${my - 6 * k} ${mx + 14 * k} ${my + 8 * k}`} {...st} />;
      case "o": return <ellipse cx={mx} cy={my + 4 * k} rx={8 * k} ry={11 * k} fill={INK} />;
      case "line": return <path d={`M ${mx - 12 * k} ${my + 2 * k} L ${mx + 12 * k} ${my + 2 * k}`} {...st} />;
      case "smirk": return <path d={`M ${mx - 12 * k} ${my + 4 * k} Q ${mx + 4 * k} ${my + 8 * k} ${mx + 16 * k} ${my - 6 * k}`} {...st} />;
      case "wavy": return <path d={`M ${mx - 15 * k} ${my + 4 * k} q ${5 * k} ${-6 * k} ${10 * k} 0 q ${5 * k} ${6 * k} ${10 * k} 0 q ${5 * k} ${-6 * k} ${10 * k} 0`} {...st} />;
      case "teeth": return <g><rect x={mx - 17 * k} y={my - 4 * k} width={34 * k} height={16 * k} rx={5 * k} {...st} fill="#fff" strokeWidth={FACE_LINE * 0.8} /><path d={`M ${mx - 15 * k} ${my + 4 * k} L ${mx + 15 * k} ${my + 4 * k}`} {...st} strokeWidth={4} /></g>;
      case "bawl": { const o = 0.8 + 0.2 * Math.sin(frame * 0.9); return <path d={`M ${mx - 18 * k} ${my + 14 * k} Q ${mx} ${my - 14 * k * o} ${mx + 18 * k} ${my + 14 * k} Z`} fill={INK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />; }
      case "side": return <path d={`M ${mx + facing * 2 * k} ${my + 4 * k} L ${mx + facing * 16 * k} ${my}`} {...st} />;
    }
  })();
  const tears = s.tears && [-1, 1].map((side) => {
    const x = cx + side * sep, y0 = ey + 8 * k, ph = (frame * 0.12 + (side + 1) * 0.3) % 1;
    return <g key={side}>
      <path d={`M ${x} ${y0} L ${x} ${y0 + 38 * k}`} stroke="#6ec6ff" strokeWidth={7 * k} strokeLinecap="round" />
      <circle cx={x} cy={y0 + (20 + ph * 60) * k} r={5 * k} fill="#6ec6ff" opacity={1 - ph} />
    </g>;
  });
  return (
    <g>
      {s.blush && <g fill="#ff8fa3" opacity={0.45}><ellipse cx={cx - sep - 10 * k} cy={ey + 22 * k} rx={13 * k} ry={7 * k} /><ellipse cx={cx + sep + 10 * k} cy={ey + 22 * k} rx={13 * k} ry={7 * k} /></g>}
      {brows}
      {eye(-sep, -1)}{eye(sep, 1)}
      {glasses && <g {...st} strokeWidth={FACE_LINE * 0.75}><circle cx={cx - sep} cy={ey} r={18 * k} /><circle cx={cx + sep} cy={ey} r={18 * k} /><path d={`M ${cx - sep + 18 * k} ${ey} L ${cx + sep - 18 * k} ${ey}`} /></g>}
      {tears}
      {mouth}
    </g>
  );
};
