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
  shoulderDrop: 16, // shoulders sit a little below the top of the torso
};
export const HEIGHT = DIM.thigh + DIM.shin + DIM.torso + DIM.neck + DIM.headR * 2; // ≈ 562

const rad = (d: number) => (d * Math.PI) / 180;
export type V = [number, number];

export interface Joints {
  hip: V; chest: V; shoulder: V; neck: V; headC: V; headAngle: number;
  elbowF: V; handF: V; elbowB: V; handB: V;
  kneeF: V; ankleF: V; toeF: V; kneeB: V; ankleB: V; toeB: V;
}

/** Forward kinematics. Returns joints in character space: x right, y down, ground at y = 0 (feet pinned). */
export const solve = (p: Pose, facing: 1 | -1): Joints => {
  const f = facing;
  const d = (a: number, len: number): V => [Math.sin(rad(a)) * f * len, Math.cos(rad(a)) * len]; // 0 = down
  const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
  const sq = p.squash ?? 1;

  // legs from hip at origin
  const hip: V = [0, 0];
  const kneeF = add(hip, d(p.legF[0], DIM.thigh * sq));
  const ankleF = add(kneeF, d(p.legF[0] - p.legF[1], DIM.shin * sq));
  const kneeB = add(hip, d(p.legB[0], DIM.thigh * sq));
  const ankleB = add(kneeB, d(p.legB[0] - p.legB[1], DIM.shin * sq));
  const toe = (a: V): V => [a[0] + DIM.foot * f, a[1]];

  // torso goes UP from the hip: angle 180 = up; lean tilts it forward
  const up = 180 - p.lean;
  const chest = add(hip, d(up, DIM.torso * sq));
  const shoulder = add(hip, d(up, (DIM.torso - DIM.shoulderDrop) * sq));
  const neck = add(chest, d(up - p.head * 0.4, DIM.neck));
  const headC = add(neck, d(up - p.head * 0.4, DIM.headR * (2 - sq)));

  const uF = p.armF[0] - p.lean * 0.5, uB = p.armB[0] - p.lean * 0.5;
  const elbowF = add(shoulder, d(uF, DIM.upperArm));
  const handF = add(elbowF, d(uF + p.armF[1], DIM.foreArm));
  const elbowB = add(shoulder, d(uB, DIM.upperArm));
  const handB = add(elbowB, d(uB + p.armB[1], DIM.foreArm));

  // pin the lowest foot to the ground, then apply lift
  const low = Math.max(ankleF[1], ankleB[1]);
  const dy = -low - (p.lift ?? 0);
  const m = (v: V): V => [v[0], v[1] + dy];
  const screenAng = (a: number) => (f === 1 ? a : -a); // absolute angle as drawn on screen
  return {
    hip: m(hip), chest: m(chest), shoulder: m(shoulder), neck: m(neck), headC: m(headC),
    headAngle: screenAng(p.lean + p.head),
    elbowF: m(elbowF), handF: m(handF), elbowB: m(elbowB), handB: m(handB),
    kneeF: m(kneeF), ankleF: m(ankleF), toeF: m(toe(ankleF)), kneeB: m(kneeB), ankleB: m(ankleB), toeB: m(toe(ankleB)),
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
