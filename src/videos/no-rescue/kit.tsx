import React from "react";
import { Easing, continueRender, delayRender, interpolate, staticFile } from "remotion";
import { Stickman } from "../../stickman/Stickman";
import { CAST, Design } from "../../stickman/cast";
import { poseAt, walkPose, runPose } from "../../stickman/poses";
import { blend, easeOutBack, Pose } from "../../stickman/rig";
import type { Expr } from "../../stickman/Face";
import type { EmoteName } from "../../stickman/Emote";
import timing from "./timing.json";

export const FPS = 30, W = 1920, H = 1080;
export const T = timing;
export const RED = "#e5383b", GOLD = "#ffc23c", ORANGE = "#ff6a3d", INK = "#1c1a24", PAPER = "#fffdf7";

if (typeof document !== "undefined") {
  const h = delayRender("khmer fonts");
  Promise.all([["Koulen", "koulen-khmer-400-normal.woff2"], ["Kantumruy", "kantumruy-pro-khmer-700-normal.woff2"]].map(async ([n, f]) => {
    const face = new FontFace(n, `url(${staticFile("no-rescue/" + f)})`); await face.load(); (document as any).fonts.add(face);
  })).then(() => continueRender(h));
}

const X = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
/** eased 0→1 between times a and b (seconds) */
export const ramp = (s: number, a: number, b: number, e = Easing.inOut(Easing.cubic)) => interpolate(s, [a, Math.max(b, a + 0.001)], [0, 1], { ...X, easing: e });
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const pop = (s: number, a: number, d = 0.35) => (s < a ? 0 : easeOutBack((s - a) / d, 2));
export const rnd = (i: number, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
/** decaying shake after an impact at time a */
export const shake = (s: number, a: number, amp = 16) => { const d = s - a; if (d < 0 || d > 0.5) return [0, 0]; const k = amp * (1 - d / 0.5) ** 2; return [Math.sin(d * 90) * k, Math.cos(d * 76) * k]; };

export interface SceneProps { s: number; at: (id: string) => number; end: (id: string) => number; dur: number }

export interface Beat { t: number; pose?: string; face?: Expr; f?: 1 | -1; emote?: EmoteName | null; look?: [number, number] }
/** A stickman that follows a list of timed beats. x/y may be animated by the caller. `move` overrides the pose with a walk/run cycle. */
export const Actor: React.FC<{ s: number; x: number; y: number; k?: number; who?: string | Design; beats: Beat[]; move?: { kind: "walk" | "run"; dist: number } | null; shadow?: boolean; hold?: any; pose?: Pose; rot?: number }> =
  ({ s, x, y, k = 0.95, who = "pip", beats, move, shadow = true, hold, pose, rot = 0 }) => {
    const design = typeof who === "string" ? CAST[who] : who;
    const frame = Math.round(s * FPS);
    let i = 0; beats.forEach((b, j) => { if (s >= b.t) i = j; });
    const last = <K extends keyof Beat>(key: K): { v: Beat[K] | undefined; t: number } => { for (let j = i; j >= 0; j--) if (beats[j][key] !== undefined) return { v: beats[j][key], t: beats[j].t }; return { v: undefined, t: -9 }; };
    const pz = last("pose"); let prev = "stand"; for (let j = i; j >= 0; j--) if (beats[j].pose && beats[j].t < pz.t) { prev = beats[j].pose!; break; }
    const q = Math.max(0, (s - pz.t) / 0.26);
    let p = q >= 1 || pz.t <= 0 ? poseAt(pz.v ?? "stand", (s - pz.t) * FPS) : blend(poseAt(prev, 40), poseAt(pz.v ?? "stand", (s - pz.t) * FPS), easeOutBack(q));
    if (move) p = move.kind === "walk" ? walkPose((move.dist / (360 * k)) * Math.PI * 2) : runPose((move.dist / (640 * k)) * Math.PI * 2);
    if (pose) p = pose;
    p = { ...p, lean: p.lean + Math.sin(frame * 0.07) * 0.9, head: p.head + Math.sin(frame * 0.06 + 1) * 1.2 };
    const fc = last("face"), em = last("emote");
    return <g transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}><Stickman design={design} pose={p} facing={last("f").v ?? 1} x={x} y={y} scale={k} frame={frame} expr={fc.v ?? "neutral"} exprAge={(s - fc.t) * FPS}
      emote={em.v ?? undefined} emoteAge={(s - em.t) * FPS} look={last("look").v} shadow={shadow} hold={hold} /></g>;
  };

export const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) =>
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0, ...style }}>{children}</svg>;

const outline = (w: number, c = INK): React.CSSProperties => ({ WebkitTextStroke: `${w}px ${c}`, paintOrder: "stroke fill" });
export const Caption: React.FC<{ text: string; s: number; a: number; b: number }> = ({ text, s, a, b }) => {
  const i = ramp(s, a - 0.08, a + 0.14, Easing.out(Easing.cubic)), o = 1 - ramp(s, b, b + 0.15);
  return <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, textAlign: "center", fontFamily: "Kantumruy, Nunito", fontSize: 58, lineHeight: 1.6, color: PAPER, opacity: Math.min(i, o), transform: `translateY(${(1 - i) * 18}px)`, ...outline(13) }}>{text}</div>;
};
/** Big display type that hits the screen. */
export const Slam: React.FC<{ s: number; t: number; y: number; x?: number; size?: number; color?: string; rot?: number; children: React.ReactNode; soft?: boolean }> = ({ s, t, y, x = W / 2, size = 150, color = PAPER, rot = 0, children, soft }) => {
  if (s < t) return null;
  const k = ramp(s, t, t + (soft ? 0.5 : 0.16), Easing.out(Easing.cubic)), z = soft ? lerp(0.92, 1, k) : lerp(1.7, 1, k);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${z * (1 + Math.max(0, s - t) * 0.006)})`, whiteSpace: "nowrap", fontFamily: "Koulen, Kantumruy", fontSize: size, lineHeight: 1.5, color, opacity: k, ...outline(size * 0.14) }}>{children}</div>;
};
/** The recurring verdict: a red ink stamp. */
export const Stamp: React.FC<{ s: number; t: number; x: number; y: number; rot?: number; text: string; size?: number }> = ({ s, t, x, y, rot = -5, text, size = 118 }) => {
  if (s < t) return null;
  const k = ramp(s, t, t + 0.14, Easing.in(Easing.quad));
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${lerp(2.1, 1, k)})`, opacity: k, whiteSpace: "nowrap", background: RED, color: PAPER, fontFamily: "Koulen, Kantumruy", fontSize: size, lineHeight: 1.45, padding: "14px 54px 6px", borderRadius: 18, border: `8px solid ${PAPER}`, outline: `9px solid ${INK}` }}>{text}</div>;
};
export const Vignette: React.FC<{ o?: number }> = ({ o = 0.35 }) => <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(18,14,34,${o}) 100%)` }} />;
/** soft slanted rain in an area */
export const Rain: React.FC<{ s: number; x: number; y: number; w: number; h: number; n: number; o?: number; len?: number }> = ({ s, x, y, w, h, n, o = 0.6, len = 34 }) =>
  <g stroke="#dfe9ff" strokeWidth={4} strokeLinecap="round" opacity={o}>{Array.from({ length: n }, (_, i) => {
    const px = x + rnd(i) * w, py = y + ((rnd(i, 2) + s * (1.5 + rnd(i, 3) * 0.5) * 600 / h) % 1) * h;
    return <line key={i} x1={px} y1={py} x2={px - len * 0.12} y2={Math.min(y + h, py + len)} />;
  })}</g>;
