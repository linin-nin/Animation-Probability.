import type { Pose } from "./rig";

// The INKLINE pose library. Every pose is a full key pose; the engine blends between
// them with a snap-and-settle ease (rig.ts easeOutBack). A pose can also be a function of
// `t` (frames since the beat started) for gestures that keep moving: wave, laugh, cheer…
// Rule: every pose must read as a SILHOUETTE: if you filled the figure black, you should
// still know what it is doing. Arms away from the body, clear lean, clear head tilt.
export type PoseFn = (t: number) => Pose;
export type PoseDef = Pose | PoseFn;

const S = (p: Partial<Pose>): Pose => ({ ...STAND, ...p });
const sin = Math.sin, cos = Math.cos;

export const STAND: Pose = { lean: 2, head: 0, armF: [12, 10], armB: [-12, 8], legF: [8, 0], legB: [-8, 0], turn: 0.3 };

export const POSES: Record<string, PoseDef> = {
  // ── neutral / idle ───────────────────────────────────────────────
  stand: STAND,
  front: S({ armF: [14, 4], armB: [-14, -4], legF: [9, 0], legB: [-9, 0], turn: 0 }),
  handsHips: S({ armF: [48, -80], armB: [-48, 80], legF: [12, 0], legB: [-12, 0], lean: -3, turn: 0.1 }),
  armsCrossed: S({ armF: [34, -124], armB: [26, -118], lean: -5, head: -8, turn: 0.15 }),
  handsBack: S({ armF: [-14, -56], armB: [-20, -44], lean: -3, head: -4, turn: 0.45 }),

  // ── talking / social ─────────────────────────────────────────────
  talk: (t) => S({ armF: [30 + 14 * sin(t * 0.22), 62 + 22 * sin(t * 0.22 + 1)], armB: [-14, 10], head: 3 * sin(t * 0.17), turn: 0.45 }),
  explain: (t) => S({ armF: [55 + 10 * sin(t * 0.18), 40], armB: [-40 - 8 * sin(t * 0.18 + 2), -50], head: 4, turn: 0.35 }),
  wave: (t) => S({ armF: [108, 64 + 26 * sin(t * 0.55)], head: 6, lean: -2, turn: 0.2 }),
  point: S({ armF: [94, 2], armB: [-16, 10], lean: 5, head: 2, turn: 0.75 }),
  pointUp: S({ armF: [140, 14], armB: [-14, 10], lean: -3, head: -10, lift: 6, turn: 0.4 }),
  shrug: S({ armF: [52, 100], armB: [-52, -100], head: 10, lean: -1, legF: [10, 0], legB: [-10, 0], turn: 0 }),
  handshake: S({ armF: [70, 18], armB: [-10, 8], lean: 6, turn: 0.9 }),
  highFive: S({ armF: [138, 18], armB: [-20, 10], lean: 4, lift: 4, turn: 0.85 }),
  give: S({ armF: [80, 10], armB: [70, 18], lean: 8, head: 4, turn: 0.85 }),
  hug: S({ armF: [84, 40], armB: [74, 48], lean: 10, head: 8, turn: 0.9 }),
  pat: (t) => S({ armF: [104, 14 + 10 * Math.max(0, sin(t * 0.45))], armB: [-10, 6], lean: 6, head: 6, turn: 0.85 }),
  bow: S({ lean: 42, head: 10, armF: [6, 0], armB: [-6, 0], turn: 0.9 }),

  // ── thinking ─────────────────────────────────────────────────────
  think: (t) => S({ armF: [88, 150], armB: [30, -112], head: -8 + 2 * sin(t * 0.08), lean: -2, turn: 0.5 }),
  idea: S({ armF: [142, 16], armB: [-30, 20], lean: -6, head: -12, lift: 18, squash: 1.06, turn: 0.2 }),
  lookAround: (t) => S({ armF: [140, 112], armB: [-14, 8], head: -6, turn: sin(t * 0.06) > 0 ? 0.9 : 0.1 }),
  phone: S({ armF: [36, 118], armB: [-10, 6], head: 18, lean: 5, turn: 0.6 }),

  // ── positive emotion ─────────────────────────────────────────────
  happy: (t) => S({ armF: [24, 30], armB: [-24, -30], head: -6 + 3 * sin(t * 0.15), lean: -3, lift: Math.max(0, sin(t * 0.3)) * 6, turn: 0.1 }),
  laugh: (t) => S({ armF: [22, 100], armB: [-34, -40], lean: -10 + 5 * Math.abs(sin(t * 0.5)), head: -16 + 6 * Math.abs(sin(t * 0.5)), turn: 0.15 }),
  laughHard: (t) => S({ armF: [24, 104], armB: [20, 100], lean: 26 + 6 * Math.abs(sin(t * 0.6)), head: 10, legF: [14, 14], legB: [-10, 14], squash: 0.95, turn: 0.4 }),
  cheer: (t) => {
    const j = Math.abs(sin(t * 0.22));
    return S({ armF: [140 - 8 * j, 12], armB: [-140 + 8 * j, -12], lean: -4, head: -10, lift: j * 70, squash: 1 + 0.08 * j,
      legF: [10 + 20 * j, 50 * j], legB: [-10 + 10 * j, 60 * j], turn: 0 });
  },
  fistPump: (t) => S({ armF: [118 + 14 * sin(t * 0.5), 72], armB: [-18, 30], lean: -6, head: -8, turn: 0.4 }),
  love: (t) => S({ armF: [38, 120], armB: [-38, -120], head: 12 + 4 * sin(t * 0.12), lean: -2, turn: 0 }),
  proud: S({ armF: [48, -80], armB: [-48, 80], lean: -8, head: -14, legF: [14, 0], legB: [-14, 0], squash: 1.04, turn: 0.2 }),

  // ── negative emotion ─────────────────────────────────────────────
  sad: S({ lean: 14, head: 24, armF: [4, 0], armB: [-4, 0], squash: 0.96, legF: [5, 0], legB: [-5, 0], turn: 0.2 }),
  cry: (t) => S({ lean: 12 + 2 * sin(t * 1.3), head: 20, armF: [116, 116], armB: [108, 118], squash: 0.96, turn: 0.1 }),
  facepalm: S({ armF: [120, 112], armB: [-6, 4], lean: 10, head: 18, turn: 0.3 }),
  angry: (t) => S({ lean: 8, head: 6, armF: [28, -38], armB: [-28, 38], legF: [14, 0], legB: [-14, 0], squash: 0.97 + 0.03 * Math.abs(sin(t * 0.9)), turn: 0.6 }),
  stomp: (t) => { const s = Math.max(0, sin(t * 0.4)); return S({ lean: 6, armF: [30, -40], armB: [-30, 40], legF: [12 + 60 * s, 70 * s], legB: [-10, 0], head: 8, turn: 0.4 }); },
  shocked: S({ lean: -14, head: -8, armF: [74, 64], armB: [-74, -64], lift: 26, squash: 1.08, legF: [14, 10], legB: [-14, 10], turn: 0 }),
  scared: (t) => S({ lean: -10, head: 4, armF: [96, 120], armB: [-80, -126], legF: [16, 22], legB: [-16, 22], squash: 0.94, turn: 0.1 + 0.03 * sin(t * 2.2) }),
  nervous: (t) => S({ armF: [26, 110 + 10 * sin(t * 0.7)], armB: [22, 104 - 10 * sin(t * 0.7)], head: 10, lean: 4, turn: 0.3 }),
  tired: S({ lean: 20, head: 28, armF: [8, 0], armB: [-2, 0], legF: [8, 14], legB: [-6, 14], squash: 0.94, turn: 0.3 }),
  panic: (t) => S({ armF: [140 + 30 * sin(t * 0.9), 40 * sin(t * 1.1)], armB: [-140 - 30 * sin(t * 0.9 + 1), -40 * sin(t * 1.1 + 2)],
    legF: [20 * sin(t * 0.9), 40 * Math.max(0, cos(t * 0.9))], legB: [-20 * sin(t * 0.9), 40 * Math.max(0, -cos(t * 0.9))], lean: -4, lift: 10 * Math.abs(sin(t * 0.9)), turn: 0 }),

  // ── body actions ─────────────────────────────────────────────────
  study: (t) => S({ lean: 22, head: 16, legF: [90, 90], legB: [84, 84], armF: [64 + 4 * sin(t * 0.3), 52], armB: [56, 60], turn: 0.75 }),
  type: (t) => S({ lean: 8, head: 8, legF: [90, 90], legB: [84, 84], armF: [72, 30 + 8 * Math.abs(sin(t * 0.9))], armB: [64, 36 + 8 * Math.abs(sin(t * 0.9 + 1.4))], turn: 0.8 }),
  doze: S({ lean: 44, head: 30, legF: [90, 90], legB: [84, 84], armF: [70, 70], armB: [60, 80], turn: 0.6 }),
  sitHead: S({ lean: 20, head: 14, legF: [90, 90], legB: [84, 84], armF: [120, 118], armB: [110, 120], turn: 0.4 }),
  sitPhone: S({ lean: 8, head: 20, legF: [90, 90], legB: [84, 84], armF: [40, 112], armB: [30, 40], turn: 0.5 }),
  sitBack: S({ lean: -22, head: -14, legF: [100, 90], legB: [94, 84], armF: [6, 4], armB: [-4, 4], turn: 0.4 }),
  sitHappy: S({ lean: -6, head: -10, legF: [90, 90], legB: [84, 84], armF: [130, 30], armB: [-120, -40], turn: 0.3 }),
  eat: (t) => S({ lean: 6, head: 8, legF: [90, 90], legB: [84, 84], armF: [60, 100 + 14 * Math.max(0, sin(t * 0.25))], armB: [40, 50], turn: 0.6 }),
  lookUp: S({ lean: -10, head: -26, armF: [10, 6], armB: [-10, 6], turn: 0.7 }),
  hold: S({ armF: [60, 70], armB: [-12, 8], head: 10, lean: 2, turn: 0.4 }),
  showOff: S({ armF: [118, 40], armB: [-40, -40], head: -8, lean: -6, turn: 0.4 }),
  hangUp: S({ armF: [150, 30], armB: [-12, 8], head: -12, lean: -4, lift: 4, turn: 0.9 }),
  wipe: S({ armF: [126, 120], armB: [-10, 6], lean: 6, head: 6, turn: 0.3 }),
  carryBag: S({ armF: [10, 10], armB: [-14, 8], lean: 2, turn: 0.8 }),
  lie: S({ armF: [20, 20], armB: [-20, -20], legF: [6, 0], legB: [-6, 0], lean: 0, head: 0, turn: 0 }),
  crouch: S({ lean: 30, head: -14, legF: [64, 112], legB: [30, 104], armF: [40, 40], armB: [30, 40], turn: 0.7 }),
  sneak: (t) => S({ lean: 18, head: -6, legF: [24 * sin(t * 0.15) + 20, 50], legB: [-24 * sin(t * 0.15) + 10, 50], armF: [70, 70], armB: [40, 80], turn: 0.9 }),
  sit: S({ lean: -2, legF: [90, 90], legB: [84, 84], armF: [40, 40], armB: [30, 44], turn: 0.7 }),
  sitSad: S({ lean: 16, head: 22, legF: [90, 90], legB: [84, 84], armF: [60, 50], armB: [52, 56], turn: 0.6 }),
  flop: S({ lean: -78, head: -10, legF: [74, 8], legB: [60, 0], armF: [-120, 0], armB: [-150, 0], turn: 0.1 }),
  reach: S({ armF: [118, 0], armB: [-30, 10], lean: 12, head: -6, legF: [24, 0], legB: [-30, 0], turn: 0.9 }),
  carry: S({ armF: [62, 64], armB: [54, 66], lean: -4, turn: 0.8 }),
  throw: S({ armF: [136, -10], armB: [-40, -20], lean: -8, head: -10, legF: [20, 0], legB: [-22, 0], turn: 0.8 }),
  flip: S({ armF: [70, 80], armB: [-14, 8], lean: 2, head: -24, turn: 0.4 }),
  catch: S({ armF: [98, 30], armB: [88, 36], lean: 6, head: -16, turn: 0.6 }),
  jump: S({ armF: [136, 10], armB: [-136, -10], legF: [30, 70], legB: [-8, 60], lift: 120, squash: 1.08, turn: 0.2 }),
  land: S({ lean: 18, legF: [30, 70], legB: [-10, 70], armF: [60, 20], armB: [-50, -20], squash: 0.9, turn: 0.3 }),
};

// ── Locomotion cycles (phase in radians; one full cycle = two steps) ─────────
export const STRIDE = { walk: 360, run: 640 }; // world units travelled per cycle at scale 1
export const walkPose = (ph: number, carry?: Pose): Pose => {
  const s = sin(ph), c = cos(ph);
  return {
    lean: 4, head: 2 * sin(ph * 2), turn: 0.9,
    legF: [24 * s, 34 * Math.max(0, c)], legB: [-24 * s, 34 * Math.max(0, -c)],
    armF: carry ? carry.armF : [-22 * s, 18], armB: carry ? carry.armB : [22 * s, 18],
    squash: 1 - 0.015 * Math.abs(c),
  };
};
export const runPose = (ph: number): Pose => {
  const s = sin(ph), c = cos(ph);
  return {
    lean: 16, head: -4, turn: 1,
    legF: [44 * s + 8, 90 * Math.max(0, c) + 10], legB: [-44 * s + 8, 90 * Math.max(0, -c) + 10],
    armF: [-50 * s + 10, 95], armB: [50 * s + 10, 95],
    lift: 22 * Math.abs(sin(ph)),
  };
};
export const hopPose = (ph: number): Pose => {
  const j = Math.abs(sin(ph));
  return { ...STAND, lift: 50 * j, squash: 1 + 0.08 * j - 0.1 * (1 - j) * (1 - j), legF: [10, 30 * j], legB: [-10, 30 * j], armF: [40, 40], armB: [-40, -40], turn: 0.9 };
};

/** Sitting on / in a vehicle. Bikes pedal with distance travelled (ph); cars just sit. */
export const ridePose = (kind: string, ph: number): Pose => {
  if (kind === "car" || kind === "limo") return { lean: -4, head: 0, legF: [92, 88], legB: [86, 84], armF: [62, 40], armB: [52, 46], turn: 0.75 };
  const s = sin(ph), c = cos(ph);
  return { lean: kind === "moto" ? 22 : 26, head: -14, turn: 0.95,
    legF: [62 + 22 * s, 70 + 26 * c], legB: [62 - 22 * s, 70 - 26 * c],
    armF: [80, 10], armB: [72, 14] };
};
export const poseAt = (name: string, t: number): Pose => {
  const d = POSES[name] ?? STAND;
  return typeof d === "function" ? d(t) : d;
};
export const POSE_NAMES = Object.keys(POSES);
