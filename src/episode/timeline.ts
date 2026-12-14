import type { Actor, Beat, Line, Scene, Story, MoveKind, Ride, Wear } from "./types";
import { Pose, blend, easeOutBack, smooth } from "../stickman/rig";
import { STAND, STRIDE, poseAt, walkPose, runPose, hopPose, ridePose, POSES } from "../stickman/poses";
import type { Expr } from "../stickman/Face";
import type { EmoteName } from "../stickman/Emote";
import type { HandProp } from "../stickman/HandProps";
import { Layout } from "../stickman/theme";

// ── Animation constants (the "feel" of INKLINE). Tune here, nowhere else. ──
export const POSE_T = 7;    // frames for a pose change (snap) — overshoot then settle
export const ARRIVE_T = 6;  // frames to blend from a walk into the next pose
export const SPEED: Record<MoveKind, number> = { walk: 8, run: 19, sneak: 3.6, hop: 6, slide: 10, glide: 6 }; // world units / frame at scale 1
export const XF = 5;        // crossfade frames for transition: "fade"

const wordsOf = (t: string) => t.split(/\s+/).filter(Boolean).length;
export const WPS = 2.7;     // caption/talk speed when no audio timing exists

/** Timed lines: explicit `at`/`dur` win, else sequential by word count. Returns frames. */
export const timeLines = (lines: Line[] = [], fps: number) => {
  let at = 0.35;
  return lines.map((l) => {
    const a = l.at ?? at, d = l.dur ?? wordsOf(l.text) / WPS + 0.35;
    at = a + d + 0.25;
    return { ...l, a: Math.round(a * fps), b: Math.round((a + d) * fps) };
  });
};
export const shotsFrames = (shots: { dur: number }[], fps: number) => shots.reduce((n, s) => n + Math.round(s.dur * fps), 0);
export const sceneFrames = (sc: Scene, fps: number) => {
  if (sc.dur) return Math.round(sc.dur * fps);
  if (sc.split) return Math.max(shotsFrames(sc.split.left, fps), shotsFrames(sc.split.right, fps));
  const tl = timeLines(sc.lines, fps);
  const lastLine = tl.length ? tl[tl.length - 1].b + fps * 0.6 : 0;
  const lastBeat = Math.max(0, ...(sc.actors ?? []).flatMap((a) => (a.beats ?? []).map((b) => b.t + 1.2))) * fps;
  return Math.max(Math.round(fps * 2.5), Math.round(lastLine), Math.round(lastBeat));
};
export const timeStory = (S: Story) => {
  const fps = S.meta.fps ?? 30;
  let at = 0;
  return S.scenes.map((sc) => { const n = sceneFrames(sc, fps); const r = { sc, a: at, n }; at += n; return r; });
};

export interface ActorState {
  id: string; x: number; facing: 1 | -1; pose: Pose; expr: Expr; exprAge: number;
  emote?: EmoteName; emoteAge: number; hold?: HandProp; label?: string; vel: number; look?: [number, number];
  moving: boolean; y: number; ride?: Ride; wear?: Wear[];
}

interface Move { from: number; to: number; a: number; b: number; kind: MoveKind }
const isLoop = (name: string) => typeof POSES[name] === "function";

/**
 * Evaluate one actor at local frame f. Stage x is in -1…1 stage units (L.stageHalf world units).
 * Facing given as an actor id is resolved by the caller (needs everyone's x), so here it stays raw.
 */
export const evalActor = (a: Actor, f: number, fps: number, L: Layout, charScale: number, xOf?: (id: string, fr: number) => number) => {
  const beats = [...(a.beats ?? [])].sort((p, q) => p.t - q.t).map((b) => ({ ...b, f: Math.round(b.t * fps) }));
  const unit = L.stageHalf; // world units per stage unit
  let x = a.x ?? 0;
  let move: Move | null = null;
  let poseName = a.pose ?? "stand", poseStart = -99, prevPose: Pose = poseAt(poseName, 0);
  let expr: Expr = a.face ?? "neutral", exprStart = -99;
  let emote: EmoteName | undefined, emoteStart = 0, emoteEnd = 0;
  let hold = a.hold, label = a.label, look: [number, number] | undefined;
  let facingSpec: Beat["facing"] = a.facing, lastMoveEnd = -99, lastMoveKind: MoveKind = "walk";
  let y = a.y ?? 0, ride: Ride | undefined = a.ride, wear = a.wear;
  let yMove: { from: number; to: number; a: number; b: number } | null = null;
  const yAt = (fr: number) => { if (!yMove) return y; const k = Math.min(1, Math.max(0, (fr - yMove.a) / Math.max(1, yMove.b - yMove.a))); return yMove.from + (yMove.to - yMove.from) * k; };

  const xAt = (m: Move | null, fr: number, fallback: number) => {
    if (!m) return fallback;
    const k = Math.min(1, Math.max(0, (fr - m.a) / Math.max(1, m.b - m.a)));
    const e = m.kind === "slide" ? smooth(k) : k; // walkers move at constant speed; legs do the easing
    return m.from + (m.to - m.from) * e;
  };
  const locoPose = (m: Move, fr: number): Pose => {
    const dist = Math.abs(xAt(m, fr, x) - m.from) * unit / (charScale);
    if (m.kind === "run") return runPose((dist / STRIDE.run) * Math.PI * 2);
    if (m.kind === "hop") return hopPose((dist / 260) * Math.PI);
    if (m.kind === "sneak") return poseAt("sneak", fr - m.a);
    if (m.kind === "slide") return { ...STAND, lean: -6, armF: [40, 30], armB: [-40, -30], turn: 0.9 };
    if (m.kind === "glide") return poseAt(poseName, fr - poseStart);
    if (ride) return ridePose(ride, (dist / 300) * Math.PI * 2);
    return walkPose((dist / STRIDE.walk) * Math.PI * 2, hold ? poseAt("carry", 0) : undefined);
  };
  const sample = (fr: number): Pose => {
    if (ride && !(move && fr < move.b)) return ridePose(ride, 0);
    if (move && fr < move.b) return locoPose(move, fr);
    const target = poseAt(poseName, fr - poseStart);
    if (fr - lastMoveEnd < ARRIVE_T && move) return blend(locoPose(move, move.b - 1), target, smooth((fr - lastMoveEnd) / ARRIVE_T));
    if (fr - poseStart < POSE_T) return blend(prevPose, target, easeOutBack((fr - poseStart) / POSE_T));
    return target;
  };

  for (const b of beats) {
    if (b.f > f) break;
    // settle any move in progress at this beat time
    if (move) { x = xAt(move, b.f, x); if (b.f >= move.b) { move = null; } }
    if (b.pose !== undefined) { prevPose = sample(b.f); poseName = b.pose; poseStart = b.f; }
    if (yMove) { y = yAt(b.f); if (b.f >= yMove.b) yMove = null; }
    if (b.ride !== undefined) ride = b.ride ?? undefined;
    if (b.wear !== undefined) wear = b.wear;
    if (b.to !== undefined) {
      const kind = b.move ?? "walk";
      let to: number;
      if (typeof b.to === "string") {
        // walk up to another actor: stop at arm's reach on the side we're coming from
        const ox = xOf ? xOf(b.to, b.f) : 0, gap = ((b.gap ?? 230) * charScale) / unit;
        to = x >= ox ? ox + gap : ox - gap;
      } else to = b.to;
      const distW = Math.abs(to - x) * unit;
      const n = b.dur ? Math.round(b.dur * fps) : Math.max(4, Math.round(distW / (SPEED[kind] * charScale)));
      move = { from: x, to, a: b.f, b: b.f + n, kind };
      if (b.facing === undefined && to !== x) facingSpec = to > x ? 1 : -1; // keep facing the way we walked
      lastMoveEnd = b.f + n; lastMoveKind = kind;
      if (b.y !== undefined) yMove = { from: y, to: b.y, a: b.f, b: b.f + n };
      if (b.pose === undefined) { poseStart = b.f + n - POSE_T; } // arrive into the current pose
    }
    if (b.y !== undefined && b.to === undefined) yMove = { from: y, to: b.y, a: b.f, b: b.f + Math.round((b.dur ?? 0.4) * fps) };
    if (b.face !== undefined && b.face !== expr) { expr = b.face; exprStart = b.f; }
    if (b.emote !== undefined) { emote = b.emote ?? undefined; emoteStart = b.f; emoteEnd = b.f + Math.round((b.emote_for ?? 1.6) * fps); }
    if (b.hold !== undefined) hold = b.hold ?? undefined;
    if (b.label !== undefined) label = b.label;
    if (b.look !== undefined) look = b.look;
    if (b.facing !== undefined) facingSpec = b.facing;
  }
  // pose at f
  let pose = sample(f);
  const moving = !!move && f < move.b;
  const xNow = move ? xAt(move, f, x) : x;
  const vel = move && moving ? ((xAt(move, f + 1, x) - xAt(move, f, x)) * unit) : 0;
  if (!moving && !isLoop(poseName) && !ride) {
    // idle "breathing" so no one is ever frozen: tiny torso/arm/head drift
    const br = Math.sin((f + a.id.length * 13) * 0.075);
    pose = { ...pose, lean: pose.lean + br * 1.2, head: pose.head + br * 1.5, armF: [pose.armF[0] + br * 1.5, pose.armF[1]], armB: [pose.armB[0] - br * 1.5, pose.armB[1]] };
  }
  const moveDir: 1 | -1 | undefined = move ? (move.to >= move.from ? 1 : -1) : undefined;
  return {
    id: a.id, x: xNow, pose, expr, exprAge: f - exprStart, moving,
    emote: emote && f < emoteEnd ? emote : undefined, emoteAge: f - emoteStart,
    hold, label, vel, look, facingSpec, moveDir: moving ? moveDir : undefined, lastMoveKind,
    y: yAt(f), ride, wear,
  };
};

export const resolveFacing = (spec: Beat["facing"] | undefined, selfX: number, others: { id: string; x: number }[], moveDir?: 1 | -1): 1 | -1 => {
  if (moveDir) return moveDir;
  if (spec === 1 || spec === -1) return spec;
  if (spec === "left") return -1;
  if (spec === "right") return 1;
  if (typeof spec === "string") { const o = others.find((q) => q.id === spec); if (o) return o.x >= selfX ? 1 : -1; }
  if (!others.length) return selfX > 0.2 ? -1 : 1;
  const near = others.reduce((p, q) => (Math.abs(q.x - selfX) < Math.abs(p.x - selfX) ? q : p));
  return near.x >= selfX ? 1 : -1;
};
