import React from "react";
import { DIM, Pose, V, solve } from "./rig";
import { INK, LINE, HEAD_FILL } from "./theme";
import { Design, accentHex } from "./cast";
import { Face, Expr } from "./Face";
import { Emote, EmoteName } from "./Emote";
import { HandProp, PropShape } from "./HandProps";

export interface StickmanProps {
  design: Design;
  pose: Pose;
  facing: 1 | -1;
  x: number; y: number;          // ground point (between the feet) in world units
  scale?: number;                // frame scale (layout) — multiplied by design.scale
  expr?: Expr; exprAge?: number; // frames since the expression changed (drives the head "pop")
  talk?: number;                 // 0..1 mouth open
  frame: number;
  emote?: EmoteName; emoteAge?: number;
  hold?: HandProp; holdLabel?: string; holdHand?: "F" | "B";
  vel?: number;                  // horizontal speed (world units / frame) for secondary motion
  look?: [number, number];       // pupil offset
  shadow?: boolean;
}

const line = { stroke: INK, strokeWidth: LINE, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
const P = (...pts: V[]) => pts.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
const outlined = (d: string, color: string, w: number, key?: string | number) => (
  <g key={key}><path d={d} stroke={INK} strokeWidth={w + 10} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>
);

/** The one and only INKLINE stickman. Every character in every video is this component. */
export const Stickman: React.FC<StickmanProps> = ({
  design, pose, facing: f, x, y, scale = 1, expr = "neutral", exprAge = 99, talk = 0, frame,
  emote, emoteAge = 0, hold, holdLabel, holdHand = "F", vel = 0, look, shadow = true,
}) => {
  const J = solve(pose, f);
  const R = DIM.headR;
  const acc = accentHex(design.accent);
  const seed = [...design.id].reduce((h, c) => h + c.charCodeAt(0), 0);
  const t = frame + seed * 7;
  const blink = (t % 97) < 3 || ((t + 40) % 211) < 3;
  const turn = pose.turn ?? 0;
  const headPop = exprAge < 7 ? 1 + 0.13 * Math.sin((exprAge / 7) * Math.PI) : 1;
  const lift = -Math.min(J.ankleF[1], J.ankleB[1]); // how far off the ground (for the shadow)

  // ── secondary motion: scarf / headband tails trail behind and flutter with speed
  const sp = Math.min(1, Math.abs(vel) / 20);
  const trail = (len: number, base: number, ph: number): string => {
    const a1 = base + 40 * sp + Math.sin(t * 0.32 + ph) * (5 + 14 * sp);
    const a2 = a1 + 10 + Math.sin(t * 0.32 + ph - 1) * (8 + 20 * sp);
    const r = (d: number) => (d * Math.PI) / 180;
    const p1: V = [-f * Math.sin(r(a1)) * len, Math.cos(r(a1)) * len];
    const p2: V = [p1[0] - f * Math.sin(r(a2)) * len * 0.8, p1[1] + Math.cos(r(a2)) * len * 0.8];
    return `M 0 0 Q ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  };

  const hair = () => {
    const k = R / 68;
    switch (design.hair) {
      case "curl": return <path d={`M ${-f * 4} ${-R + 2} q ${-f * 4} -30 ${f * 16} -34 q 22 -2 18 18 q -4 14 -16 8`} {...line} strokeWidth={LINE * 0.85} />;
      case "spikes": return <path d={`M -46 -50 L -36 -96 L -14 -64 L 2 -106 L 18 -64 L 40 -92 L 48 -48 A 68 68 0 0 0 -46 -50 Z`} fill={INK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      case "ponytail": { const sw = Math.sin(t * 0.12) * 6 + f * vel * 1.2; return <g transform={`rotate(${sw} ${-f * R * 0.8} ${-R * 0.55})`}>
        <ellipse cx={-f * R * 1.02} cy={-R * 0.12} rx={20 * k} ry={46 * k} fill={INK} transform={`rotate(${f * 18} ${-f * R * 1.02} ${-R * 0.12})`} /></g>; }
      case "flat": return <path d={`M -55 -40 L -56 -90 L 56 -90 L 55 -40 A 68 68 0 0 0 -55 -40 Z`} fill={INK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      case "bun": return <circle cx={-f * 14} cy={-R - 16} r={26} fill={INK} />;
      default: return null;
    }
  };
  const accessoryOnHead = () => {
    switch (design.accessory) {
      case "cap": return <g>
        <path d={`M ${-R * 0.98} ${-R * 0.18} A ${R} ${R} 0 0 1 ${R * 0.98} ${-R * 0.18} Z`} fill={acc} stroke={INK} strokeWidth={LINE * 0.8} strokeLinejoin="round" />
        {outlined(`M ${f * R * 0.3} ${-R * 0.2} L ${f * R * 1.5} ${-R * 0.1}`, acc, 16)}
      </g>;
      case "headband": return <g>
        <g transform={`translate(${-f * R * 0.92} ${-R * 0.5})`}>{outlined(trail(40, 55, 0), acc, 12)}{outlined(trail(34, 75, 1.5), acc, 12)}</g>
        {outlined(`M ${-R * 0.93} ${-R * 0.36} Q 0 ${-R * 0.62} ${R * 0.93} ${-R * 0.36}`, acc, 16)}
      </g>;
      case "bow": { const bx = -f * R * 0.78, by = -R * 0.66; return <g transform={`translate(${bx} ${by}) rotate(${-f * 20})`}>
        <path d="M 0 0 L -30 -20 L -30 20 Z M 0 0 L 30 -20 L 30 20 Z" fill={acc} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <circle r={9} fill={acc} stroke={INK} strokeWidth={6} /></g>; }
      default: return null;
    }
  };
  // neck accessories live in body space (they follow the torso, not the head tilt)
  const neckDir: V = (() => { const dx = J.neck[0] - J.chest[0], dy = J.neck[1] - J.chest[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; })();
  const perp: V = [-neckDir[1], neckDir[0]];
  const scarf = design.accessory === "scarf" && (() => {
    const c: V = [J.chest[0] + neckDir[0] * 4, J.chest[1] + neckDir[1] * 4];
    const band = P([c[0] - perp[0] * 26, c[1] - perp[1] * 26], [c[0] + perp[0] * 26, c[1] + perp[1] * 26]);
    return <g>
      <g transform={`translate(${c[0] - f * 14} ${c[1] + 6})`}>{outlined(trail(34, 30, 0), acc, 18)}</g>
      {outlined(band, acc, 24)}
    </g>;
  })();
  const tie = design.accessory === "tie" && (() => {
    const down: V = [-neckDir[0], -neckDir[1]];
    const at = (d: number, w: number): string => `${(J.chest[0] + down[0] * d + perp[0] * w).toFixed(1)} ${(J.chest[1] + down[1] * d + perp[1] * w).toFixed(1)}`;
    const sway = Math.sin(t * 0.15) * 3 - vel * 0.6;
    return <path d={`M ${at(6, -10)} L ${at(6, 10)} L ${at(22, 8)} L ${at(78, 14 + sway)} L ${at(92, sway)} L ${at(78, -14 + sway)} L ${at(22, -8)} Z`} fill={acc} stroke={INK} strokeWidth={7} strokeLinejoin="round" />;
  })();

  const hand = J[holdHand === "F" ? "handF" : "handB"];
  // ── buff variant: same skeleton, heavier strokes, bicep bulges and a chest wedge
  const buff = !!design.buff;
  const armW = buff ? 2.1 : 1, legW = buff ? 1.45 : 1;
  const bicep = (a: V, b: V) => { const m: V = [a[0] + (b[0] - a[0]) * 0.5, a[1] + (b[1] - a[1]) * 0.5]; return <circle cx={m[0]} cy={m[1]} r={LINE * 1.75} fill={INK} />; };
  const torsoWedge = () => {
    // thick spine + a broad chest wedge on the upper half only (reads as "muscular", not as a robe)
    const dx = J.neck[0] - J.hip[0], dy = J.neck[1] - J.hip[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    const m: V = [J.hip[0] + dx * 0.5, J.hip[1] + dy * 0.5], c = J.chest, w0 = 10, w1 = 44;
    return <g><path d={P(J.hip, J.chest, J.neck)} {...line} strokeWidth={LINE * 1.7} />
      <path d={`M ${m[0] + nx * w0} ${m[1] + ny * w0} L ${c[0] + nx * w1} ${c[1] + ny * w1} Q ${J.neck[0]} ${J.neck[1] - 10} ${c[0] - nx * w1} ${c[1] - ny * w1} L ${m[0] - nx * w0} ${m[1] - ny * w0} Z`}
      fill={INK} stroke={INK} strokeWidth={LINE * 0.6} strokeLinejoin="round" /></g>;
  };
  // a huge barbell spans both hands (used overhead in the fantasy gym)
  const barbell = () => {
    const a = J.handF, b = J.handB, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, ext = 150;
    const e0: V = [a[0] - ux * ext, a[1] - uy * ext], e1: V = [b[0] + ux * ext, b[1] + uy * ext];
    const plate = (p: V, r: number, k: number) => <g key={k}><circle cx={p[0]} cy={p[1]} r={r} fill="#3a3846" stroke={INK} strokeWidth={LINE * 0.7} /><circle cx={p[0]} cy={p[1]} r={r * 0.35} fill="#9a96a3" /></g>;
    const along = (p: V, d: number): V => [p[0] + ux * d, p[1] + uy * d];
    return <g><path d={P(e0, e1)} stroke={INK} strokeWidth={LINE * 1.1} strokeLinecap="round" />
      {plate(along(e0, 34), 96, 0)}{plate(along(e0, 0), 80, 1)}{plate(along(e1, -34), 96, 2)}{plate(along(e1, 0), 80, 3)}
      <text x={e0[0]} y={e0[1] + 18} textAnchor="middle" fontWeight={900} fontSize={48} fill="#fffdf7" fontFamily="Arial Black, Arial">500</text>
      <text x={e1[0]} y={e1[1] + 18} textAnchor="middle" fontWeight={900} fontSize={48} fill="#fffdf7" fontFamily="Arial Black, Arial">500</text></g>;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * design.scale})`}>
      {shadow && <ellipse cx={(J.ankleF[0] + J.ankleB[0]) / 2} cy={4} rx={86 * Math.max(0.5, 1 - lift / 300)} ry={12} fill="#1c1a24" opacity={0.12 * Math.max(0.4, 1 - lift / 300)} />}
      {/* back limbs */}
      <path d={P(J.hip, J.kneeB, J.ankleB, J.toeB)} {...line} strokeWidth={LINE * legW} />
      <path d={P(J.shoulder, J.elbowB, J.handB)} {...line} strokeWidth={LINE * armW} />
      {buff && bicep(J.shoulder, J.elbowB)}
      {/* torso (a buff body is a tapered wedge: narrow hips, broad chest) */}
      {buff ? torsoWedge() : <path d={P(J.hip, J.chest, J.neck)} {...line} />}
      {/* front leg */}
      <path d={P(J.hip, J.kneeF, J.ankleF, J.toeF)} {...line} strokeWidth={LINE * legW} />
      {tie}{scarf}
      {/* head (pops on every expression change) */}
      <g transform={`translate(${J.headC[0]} ${J.headC[1]}) rotate(${J.headAngle * 0.6}) scale(${headPop})`}>
        {design.hair === "ponytail" && hair()}
        <circle r={R} fill={HEAD_FILL} stroke={INK} strokeWidth={LINE} />
        {design.hair !== "ponytail" && hair()}
        <Face expr={expr} facing={f} turn={turn} R={R} talk={talk} blink={blink} look={look} frame={frame} glasses={design.glasses} />
        {accessoryOnHead()}
      </g>
      {/* front arm on top of everything so hands can touch the face */}
      <path d={P(J.shoulder, J.elbowF, J.handF)} {...line} strokeWidth={LINE * armW} />
      {buff && bicep(J.shoulder, J.elbowF)}
      <circle cx={J.handF[0]} cy={J.handF[1]} r={LINE * 0.7 * (buff ? 1.7 : 1)} fill={INK} />
      <circle cx={J.handB[0]} cy={J.handB[1]} r={LINE * 0.7 * (buff ? 1.7 : 1)} fill={INK} />
      {hold === "barbell" && barbell()}
      {hold && hold !== "barbell" && <g transform={`translate(${hand[0]} ${hand[1]})`}><PropShape name={hold} label={holdLabel} frame={frame} accent={acc} /></g>}
      {emote && <Emote name={emote} age={emoteAge} x={J.headC[0]} y={J.headC[1]} R={R} side={(-f) as 1 | -1} />}
    </g>
  );
};
