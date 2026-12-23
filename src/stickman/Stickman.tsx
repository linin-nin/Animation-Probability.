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

  const dye = design.accessory === "dye";           // coloured hair instead of an accessory
  const hairInk = { fill: dye ? acc : INK, stroke: INK, strokeWidth: dye ? 9 : 4, strokeLinejoin: "round" as const };
  const hair = (shape = design.hair) => {
    const k = R / 68;
    switch (shape) {
      case "curl": return dye ? outlined(`M ${-f * 4} ${-R - 6} q ${-f * 4} -34 ${f * 20} -40 q ${f * 28} -2 ${f * 22} 22 q ${-f * 4} 12 ${-f * 14} 8`, acc, 16)
        : <path d={`M ${-f * 4} ${-R + 2} q ${-f * 4} -30 ${f * 16} -34 q 22 -2 18 18 q -4 14 -16 8`} {...line} strokeWidth={LINE * 0.85} />;
      case "spikes": return dye ? <path transform={`scale(${f} 1)`} d="M -68 -2 L -92 -26 L -72 -34 L -88 -66 L -56 -64 L -58 -100 L -24 -82 L -10 -110 L 14 -84 L 40 -100 L 46 -70 L 72 -66 L 62 -34 L 44 -46 L 30 -42 L 14 -54 L -4 -46 L -18 -56 L -34 -40 L -48 -44 L -54 -20 Z" {...hairInk} /> : <path d={design.accessory === "headphones" // taller, so the tufts clear the headphone band
        ? `M -46 -50 L -52 -112 L -24 -88 L -8 -132 L 12 -92 L 40 -120 L 48 -48 A 68 68 0 0 0 -46 -50 Z`
        : `M -46 -50 L -36 -96 L -14 -64 L 2 -106 L 18 -64 L 40 -92 L 48 -48 A 68 68 0 0 0 -46 -50 Z`} {...hairInk} />;
      case "ponytail": { const sw = Math.sin(t * 0.12) * 6 + f * vel * 1.2; return <g transform={`rotate(${sw} ${-f * R * 0.8} ${-R * 0.55})`}>
        <ellipse cx={-f * R * 1.02} cy={-R * 0.12} rx={20 * k} ry={46 * k} {...(dye ? hairInk : { fill: INK })} transform={`rotate(${f * 18} ${-f * R * 1.02} ${-R * 0.12})`} /></g>; }
      case "flat": return <path d={`M -55 -40 L -56 -90 L 56 -90 L 55 -40 A 68 68 0 0 0 -55 -40 Z`} fill={INK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
      case "sweep": return <path transform={`scale(${f} 1)`} d="M -70 -6 C -84 -60 -50 -96 -4 -90 C 10 -104 62 -96 70 -58 C 72 -46 66 -38 60 -34 C 52 -48 40 -56 20 -58 C -10 -58 -44 -52 -52 -30 C -56 -20 -60 -8 -70 -6 Z" {...hairInk} />;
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
      case "headphones": { const r = R + 12; return <g>
        {outlined(`M ${-r} -6 A ${r} ${r} 0 0 1 ${r} -6`, acc, 12)}
        {[-1, 1].map((s) => <rect key={s} x={s * (R + 6) - 15} y={-26} width={30} height={54} rx={14} fill={acc} stroke={INK} strokeWidth={8} />)}
      </g>; }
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
  // backpack: hangs behind the torso (drawn before every limb), one strap crosses in front; it bounces with speed
  const packAt = `translate(${J.shoulder[0]} ${J.shoulder[1]}) rotate(${(Math.atan2(J.chest[0] - J.hip[0], J.hip[1] - J.chest[1]) * 180) / Math.PI}) scale(${f} 1)`;
  const hasPack = design.accessory === "backpack";
  const pack = hasPack && <g transform={`${packAt} translate(${34 * J.front} 0)`}><g transform={`rotate(${3 * sp + Math.sin(t * 0.32) * 4 * sp})`} stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -44 8 q 2 -20 20 -16" fill="none" />
    <rect x={-68} y={6} width={68} height={104} rx={22} fill={acc} />
    <path d="M -66 44 Q -34 58 -2 44" fill="none" strokeWidth={6} />
    <rect x={-58} y={66} width={38} height={30} rx={8} fill={acc} strokeWidth={6} />
  </g></g>;
  const strap = hasPack && <g transform={packAt}>{(J.front > 0.5 ? ["M 18 0 C 30 24 28 60 16 84", "M -18 0 C -30 24 -28 60 -16 84"] : ["M -2 2 C 30 8 30 66 -2 84"]).map((d, i) => outlined(d, acc, 9, i))}</g>;
  const tie = design.accessory === "tie" && (() => {
    const down: V = [-neckDir[0], -neckDir[1]];
    const at = (d: number, w: number): string => `${(J.chest[0] + down[0] * d + perp[0] * w).toFixed(1)} ${(J.chest[1] + down[1] * d + perp[1] * w).toFixed(1)}`;
    const sway = Math.sin(t * 0.15) * 3 - vel * 0.6;
    return <path d={`M ${at(6, -10)} L ${at(6, 10)} L ${at(22, 8)} L ${at(78, 14 + sway)} L ${at(92, sway)} L ${at(78, -14 + sway)} L ${at(22, -8)} Z`} fill={acc} stroke={INK} strokeWidth={7} strokeLinejoin="round" />;
  })();

  // ── garments: drawn in torso space (origin = shoulder, y runs down to the hip), sleeves follow the arms
  const g = design.accessory;
  const top = g === "tee" || g === "hoodie" || g === "dress" || g === "jacket";
  const mix = (a: V, b: V, k: number): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const q = J.front, facingUs = q > 0.5;
  const under = g === "overalls";                    // overalls are worn over a white tee
  const cloth = under ? HEAD_FILL : acc;
  const arm = (sh: V, el: V, ha: V, side: 1 | -1) => <g>
    <path d={top || under ? P(sh, el, ha) : P(mix(J.shoulder, J.chest, q), sh, el, ha)} {...line} /><circle cx={ha[0]} cy={ha[1]} r={LINE * 0.7} fill={INK} />
    {(top || under) && outlined(g === "hoodie" || g === "jacket" ? P(sh, el, mix(el, ha, 0.72)) : P(sh, mix(sh, el, 0.62)), cloth, 24)}
    {/* hide the round start of the sleeve so it grows out of the shirt */}
    {(top || under) && (side === 1 || facingUs) && !(g === "jacket" && !facingUs) && <g transform={packAt}>
      <ellipse cx={side * (g === "jacket" || under ? 25 : 21) * q} cy={15 - 3 * q} rx={22 - (g === "jacket" || under ? 13 : 9) * q} ry={18 - 4 * q} fill={cloth} /></g>}
  </g>;
  const gs = { stroke: INK, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const armF = arm(J.shoulderF, J.elbowF, J.handF, 1), armB = arm(J.shoulderB, J.elbowB, J.handB, -1);
  const sw = 26 + 12 * q;                            // half width at the shoulders: narrow from the side, full from the front
  const handUp = facingUs && J.handB[1] < J.neck[1];  // raised hands go in front of the face
  const hem = 138 + 34 * q;                          // long enough to cover the hips from the front
  const shirt = `M ${-sw} ${-6 + 4 * q} Q 0 -16 ${sw} ${-6 + 4 * q} L ${32 + 5 * q} ${hem} Q 0 ${hem + 10} ${-32 - 5 * q} ${hem} Z`;
  const mid = 8 * (1 - q);                           // jacket opening: off-centre from the side, centred from the front
  const garment = ((top && g !== "dress") || under) && <g transform={packAt} {...gs}>
    {g === "hoodie" && <ellipse cx={-26 * (1 - q)} cy={2 - 4 * q} rx={28 + 8 * q} ry={24 - 4 * q} fill={acc} />}
    {g === "overalls" ? <g><path d={shirt} fill={HEAD_FILL} /><path d="M -16 -8 L -18 60 M 16 -8 L 18 60" stroke={INK} strokeWidth={17} /><path d="M -16 -8 L -18 60 M 16 -8 L 18 60" stroke={acc} strokeWidth={8} />
        <path d={`M -26 56 L 26 56 L ${34 + 4 * q} 100 L ${34 + 4 * q} 172 Q 0 182 ${-34 - 4 * q} 172 L ${-34 - 4 * q} 100 Z`} fill={acc} /><rect x={-13} y={74} width={26} height={24} rx={5} fill="none" strokeWidth={6} /></g>
      : <path d={shirt} fill={acc} />}
    {g === "hoodie" && <g fill="none" strokeWidth={6}><path transform={`translate(${4 * (1 - q)} ${24 * q})`} d="M -22 122 L -14 90 L 14 90 L 22 122" />{facingUs && <path d="M -14 -9 Q 0 12 14 -9 M -7 6 L -7 34 M 7 6 L 7 34" />}</g>}
    {g === "jacket" && <g strokeWidth={6}><path d={`M ${mid - 17} -9 L ${mid} 58 L ${mid + 15 + 2 * q} -9 Z`} fill={HEAD_FILL} /><path d={`M ${mid} 58 L ${mid} ${hem + 3}`} fill="none" /><circle cx={mid + 10} cy={82} r={2} fill={INK} /><circle cx={mid + 10} cy={106} r={2} fill={INK} /></g>}
  </g>;
  // dress: the bodice follows the torso, the skirt swings to the average thigh direction (so it works sitting / crouching / jumping)
  const dress = g === "dress" && (() => {
    const unit = (a: V, b: V): V => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
    const fwd = (d: V): V => [f * d[1], -f * d[0]];   // "front" side of a downward direction
    const off = (o: V, d: V, along: number, side: number): V => { const s = fwd(d); return [o[0] + d[0] * along + s[0] * side, o[1] + d[1] * along + s[1] * side]; };
    const u = unit(J.shoulder, J.hip), knees = mix(J.kneeF, J.kneeB, 0.5), d = unit(J.hip, knees);
    const straight = Math.max(0, u[0] * d[0] + u[1] * d[1]);
    const legs = Math.hypot(J.kneeF[0] - J.kneeB[0], J.kneeF[1] - J.kneeB[1]) * 0.3 + 18;
    const flare = Math.max(26 + 38 * straight * straight, legs);
    const s2 = (v: V) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`;
    const hipB = off(J.hip, unit([0, 0], [u[0] + d[0], u[1] + d[1]]), 0, -36);
    const hipF = off(J.hip, unit([0, 0], [u[0] + d[0], u[1] + d[1]]), 0, 36);
    const w1 = off(J.shoulder, u, 88, -26), w2 = off(J.shoulder, u, 88, 26);
    return <g {...gs}>
      <path d={`M ${s2(off(J.shoulder, u, -6 + 4 * q, -22 - 14 * q))} Q ${s2(off(J.shoulder, u, -14, 0))} ${s2(off(J.shoulder, u, -6 + 4 * q, 22 + 14 * q))} L ${s2(w2)} Q ${s2(hipF)} ${s2(off(J.hip, d, 56, flare))} Q ${s2(off(J.hip, d, 74, 0))} ${s2(off(J.hip, d, 56, -flare))} Q ${s2(hipB)} ${s2(w1)} Z`} fill={acc} />
      <path d={`M ${s2(w1)} Q ${s2(off(J.shoulder, u, 98, 0))} ${s2(w2)}`} fill="none" strokeWidth={6} />
    </g>;
  })();
  const shorts = (hp: V, kn: V, key: string) => under && outlined(P(mix(hp, kn, 0.05), mix(hp, kn, 0.75)), acc, 26, key);
  const shoe = (a: V, key: string) => g === "sneakers" && <g key={key} transform={`translate(${a[0]} ${a[1]}) scale(${f} 1)`} {...gs}>
    <path d="M -17 -34 L 13 -34 L 18 -18 Q 48 -16 48 2 L -19 2 Z" fill={acc} /><path d="M -19 3 L 48 3" stroke={INK} strokeWidth={18} /><path d="M -18 3 L 47 3" stroke={HEAD_FILL} strokeWidth={7} />
  </g>;

  const hand = J[holdHand === "F" ? "handF" : "handB"];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * design.scale})`}>
      {shadow && <ellipse cx={(J.ankleF[0] + J.ankleB[0]) / 2} cy={4} rx={86 * Math.max(0.5, 1 - lift / 300)} ry={12} fill="#1c1a24" opacity={0.12 * Math.max(0.4, 1 - lift / 300)} />}
      {pack}
      {/* back limbs */}
      <path d={P(J.hip, J.hipB, J.kneeB, J.ankleB, J.toeB)} {...line} />{shorts(J.hipB, J.kneeB, "sb")}{shoe(J.ankleB, "b")}
      {!facingUs && armB}
      {/* torso */}
      <path d={P(J.hip, J.chest, J.neck)} {...line} />
      {/* front leg */}
      <path d={P(J.hip, J.hipF, J.kneeF, J.ankleF, J.toeF)} {...line} />{shorts(J.hipF, J.kneeF, "sf")}{shoe(J.ankleF, "f")}
      {garment}{dress}
      {facingUs && !handUp && armB}
      {tie}{scarf}{strap}
      {/* head (pops on every expression change) */}
      <g transform={`translate(${J.headC[0]} ${J.headC[1]}) rotate(${J.headAngle * 0.6}) scale(${headPop})`}>
        {design.hair === "ponytail" && hair()}
        <circle r={R} fill={HEAD_FILL} stroke={INK} strokeWidth={LINE} />
        {design.hair !== "ponytail" ? hair() : dye && hair("sweep")}
        <Face expr={expr} facing={f} turn={turn} R={R} talk={talk} blink={blink} look={look} frame={frame} glasses={design.glasses} />
        {accessoryOnHead()}
      </g>
      {/* front arm on top of everything so hands can touch the face */}
      {handUp && armB}
      {armF}
      {hold && <g transform={`translate(${hand[0]} ${hand[1]})`}><PropShape name={hold} label={holdLabel} frame={frame} accent={acc} /></g>}
      {emote && <Emote name={emote} age={emoteAge} x={J.headC[0]} y={J.headC[1]} R={R} side={(-f) as 1 | -1} />}
    </g>
  );
};
