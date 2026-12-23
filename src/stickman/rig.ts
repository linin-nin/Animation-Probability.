// The INKLINE rig: a flat 2D forward-kinematics skeleton.
// All angles are degrees. 0 = pointing straight DOWN. Positive = rotate towards
// the direction the character faces (so the same pose works facing left or right).
//   lean       torso tilt (positive = leaning forward)
//   head       head tilt relative to the torso
//   armF/armB  [shoulder, elbow]  "front" arm (towards facing) / "back" arm. Shoulder is
//              relative to the torso; elbow is relative to the upper arm (positive = curls forward/up).
//   legF/legB  [hip, knee]  hip is relative to straight down; knee bends the shin BACK.
//   lift       extra height above the ground (jumps), world units
//   squash     body squash/stretch (1 = none, 0.9 = squashed, 1.1 = stretched)
//   turn       how far the face looks towards facing: 0 = to camera, 1 = full profile
export interface Pose {
  lean: number; head: number;
  armF: [number, number]; armB: [number, number];
  legF: [number, number]; legB: [number, number];
  lift?: number; squash?: number; turn?: number;
}

// Fixed proportions (world units at scale 1). Same for EVERY character: identity
// comes from head features + accent colour + scale, never from new proportions.
export const DIM = {
  headR: 68,     // big head: ~ 1/4.3 of total height, room for expressions
  neck: 14,
  torso: 180,
  upperArm: 98, foreArm: 94,
  thigh: 116, shin: 116,
  foot: 24,
  shoulderHalf: 27, hipHalf: 13, // half widths in the front view (0 in the side view)
  shoulderDrop: 16, // shoulders sit a little below the top of the torso
};
export const HEIGHT = DIM.thigh + DIM.shin + DIM.torso + DIM.neck + DIM.headR * 2; // ≈ 562

const rad = (d: number) => (d * Math.PI) / 180;
export type V = [number, number];

export interface Joints {
  front: number;                 // 1 = body faces the camera, 0 = side view
  shoulderF: V; shoulderB: V; hipF: V; hipB: V;
  hip: V; chest: V; shoulder: V; neck: V; headC: V; headAngle: number;
  elbowF: V; handF: V; elbowB: V; handB: V;
  kneeF: V; ankleF: V; toeF: V; kneeB: V; ankleB: V; toeB: V;
}

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
/** How much the BODY faces the camera: follows `turn` (≤ 0.35 = front, ≥ 0.65 = side view) and fades out for strong leans. */
export const frontOf = (p: Pose) => {
  const q = clamp01((0.65 - (p.turn ?? 0)) / 0.3) * (1 - clamp01((Math.abs(p.lean) - 9) / 15));
  return q * q * (3 - 2 * q);
};

/** Forward kinematics. Returns joints in character space: x right, y down, ground at y = 0 (feet pinned). */
export const solve = (p: Pose, facing: 1 | -1): Joints => {
  const f = facing;
  const d = (a: number, len: number): V => [Math.sin(rad(a)) * f * len, Math.cos(rad(a)) * len]; // 0 = down
  const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
  const sq = p.squash ?? 1;

  const front = frontOf(p);
  // legs from hip at origin (in the front view each leg has its own hip joint)
  const hip: V = [0, 0];
  const hipF: V = [f * DIM.hipHalf * front, 0], hipB: V = [-f * DIM.hipHalf * front, 0];
  const kneeF = add(hipF, d(p.legF[0], DIM.thigh * sq));
  const ankleF = add(kneeF, d(p.legF[0] - p.legF[1], DIM.shin * sq));
  const kneeB = add(hipB, d(p.legB[0], DIM.thigh * sq));
  const ankleB = add(kneeB, d(p.legB[0] - p.legB[1], DIM.shin * sq));
  // side view: both feet point forward. Front view: feet turn out and are foreshortened
  const toe = (a: V, side: 1 | -1): V => { const dir = side === 1 ? 1 - 0.2 * front : 1 - 1.8 * front; return [a[0] + DIM.foot * f * dir, a[1] + 5 * front]; };

  // torso goes UP from the hip: angle 180 = up; lean tilts it forward
  const up = 180 - p.lean;
  const chest = add(hip, d(up, DIM.torso * sq));
  const shoulder = add(hip, d(up, (DIM.torso - DIM.shoulderDrop) * sq));
  const neck = add(chest, d(up - p.head * 0.4, DIM.neck));
  const headC = add(neck, d(up - p.head * 0.4, DIM.headR * (2 - sq)));

  const uF = p.armF[0] - p.lean * 0.5, uB = p.armB[0] - p.lean * 0.5;
  const across: V = [Math.cos(rad(p.lean)) * f, Math.sin(rad(p.lean))]; // along the shoulder line, towards facing
  // Each arm hangs from its own shoulder. A hand that hangs or reaches outwards moves out with the shoulder; a hand
  // on the body's centre line (chin, face, crossed arms) stays where the pose put it and the elbow is re-solved.
  const arm = (u: number, bend: number, side: 1 | -1): { sh: V; el: V; ha: V } => {
    const el0 = add(shoulder, d(u, DIM.upperArm)), ha0 = add(el0, d(u + bend, DIM.foreArm));
    const o = DIM.shoulderHalf * front * side, sh: V = [shoulder[0] + across[0] * o, shoulder[1] + across[1] * o];
    if (front < 0.001) return { sh, el: el0, ha: ha0 };
    const outward = ((ha0[0] - shoulder[0]) * across[0] + (ha0[1] - shoulder[1]) * across[1]) * side;
    const w = clamp01(outward / 45);
    const t: V = [ha0[0] + across[0] * o * w, ha0[1] + across[1] * o * w];
    const A = DIM.upperArm, B = DIM.foreArm, dx = t[0] - sh[0], dy = t[1] - sh[1], raw = Math.hypot(dx, dy) || 1;
    const D = Math.min(A + B - 0.01, Math.max(12, raw)), ux = dx / raw, uy = dy / raw;
    const a = (A * A - B * B + D * D) / (2 * D), h = Math.sqrt(Math.max(0, A * A - a * a));
    const bendSide = Math.sign((ha0[0] - shoulder[0]) * (el0[1] - shoulder[1]) - (ha0[1] - shoulder[1]) * (el0[0] - shoulder[0])) || 1;
    return { sh, el: [sh[0] + ux * a - uy * h * bendSide, sh[1] + uy * a + ux * h * bendSide], ha: [sh[0] + ux * D, sh[1] + uy * D] };
  };
  // a relaxed back arm bends slightly forward from the side; from the front it mirrors the other arm
  const bendB = p.armB[1] > 0 && p.armB[1] <= 30 && Math.abs(p.armB[0]) <= 45 ? p.armB[1] * (1 - 2 * front) : p.armB[1];
  const { sh: shoulderF, el: elbowF, ha: handF } = arm(uF, p.armF[1], 1);
  const { sh: shoulderB, el: elbowB, ha: handB } = arm(uB, bendB, -1);

  // pin the lowest foot to the ground, then apply lift
  const low = Math.max(ankleF[1], ankleB[1]);
  const dy = -low - (p.lift ?? 0);
  const m = (v: V): V => [v[0], v[1] + dy];
  const screenAng = (a: number) => (f === 1 ? a : -a); // absolute angle as drawn on screen
  return {
    front, shoulderF: m(shoulderF), shoulderB: m(shoulderB), hipF: m(hipF), hipB: m(hipB),
    hip: m(hip), chest: m(chest), shoulder: m(shoulder), neck: m(neck), headC: m(headC),
    headAngle: screenAng(p.lean + p.head),
    elbowF: m(elbowF), handF: m(handF), elbowB: m(elbowB), handB: m(handB),
    kneeF: m(kneeF), ankleF: m(ankleF), toeF: m(toe(ankleF, 1)), kneeB: m(kneeB), ankleB: m(ankleB), toeB: m(toe(ankleB, -1)),
  };
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const l2 = (a: [number, number], b: [number, number], t: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** Blend two poses (t may overshoot outside 0…1 for springy moves). */
export const blend = (a: Pose, b: Pose, t: number): Pose => ({
  lean: lerp(a.lean, b.lean, t), head: lerp(a.head, b.head, t),
  armF: l2(a.armF, b.armF, t), armB: l2(a.armB, b.armB, t),
  legF: l2(a.legF, b.legF, t), legB: l2(a.legB, b.legB, t),
  lift: lerp(a.lift ?? 0, b.lift ?? 0, t), squash: lerp(a.squash ?? 1, b.squash ?? 1, t),
  turn: lerp(a.turn ?? 0, b.turn ?? 0, Math.min(1, Math.max(0, t))),
});

// Easing used for every pose change: fast out, small overshoot, settle ("snap + settle").
export const easeOutBack = (t: number, k = 1.6) => {
  const c = Math.min(1, Math.max(0, t)) - 1;
  return 1 + (k + 1) * c * c * c + k * c * c;
};
export const smooth = (t: number) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };
