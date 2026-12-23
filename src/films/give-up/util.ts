import { continueRender, delayRender, staticFile } from "remotion";
import { DIM, Pose, solve } from "../../stickman/rig";

// ── fonts (bundled in public/, no network) ──
export const HAND = "FilmHand", HAND_BOLD = "FilmHandBold";
if (typeof document !== "undefined") {
  for (const [name, file] of [[HAND, "patrick-hand"], [HAND_BOLD, "caveat-700"]]) {
    const h = delayRender(`font ${name}`);
    new FontFace(name, `url(${staticFile(`films/give-up/${file}.woff2`)})`).load().then((f) => { document.fonts.add(f); continueRender(h); });
  }
}

// ── time helpers ──
export const clamp = (t: number, a = 0, b = 1) => Math.min(b, Math.max(a, t));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0→1 between frames a and b, linear. */
export const lin = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
/** 0→1 between frames a and b, eased in and out. */
export const ease = (f: number, a: number, b: number) => { const t = lin(f, a, b); return t * t * t * (t * (t * 6 - 15) + 10); };
/** Interpolate through [frame, value] keys with easing. */
export const keys = (f: number, ks: [number, number][]) => {
  if (f <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (f <= ks[i][0]) return lerp(ks[i - 1][1], ks[i][1], ease(f, ks[i - 1][0], ks[i][0]));
  return ks[ks.length - 1][1];
};
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const mixHex = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(",")})`;
};

// ── arm IK on the shared rig ──
const deg = (r: number) => (r * 180) / Math.PI;
/** Shoulder/elbow angles so the hand lands on (x, y) in character space (feet at y = 0, hip at x = 0). */
export const reach = (pose: Pose, facing: 1 | -1, x: number, y: number): [number, number] => {
  const [sx, sy] = solve(pose, facing).shoulder, A = DIM.upperArm, B = DIM.foreArm;
  const dx = (x - sx) * facing, dy = y - sy, D = clamp(Math.hypot(dx, dy), 12, A + B - 1);
  const th = Math.atan2(dx, dy), a = Math.acos((A * A + D * D - B * B) / (2 * A * D)), b = Math.acos((B * B + D * D - A * A) / (2 * B * D));
  return [deg(th - a) + pose.lean * 0.5, deg(a + b)];
};

// ── strokes that draw themselves ──
export type Pt = [number, number];
export type Stroke = Pt[];
const lens = (s: Stroke) => s.slice(1).map((p, i) => Math.hypot(p[0] - s[i][0], p[1] - s[i][1]));
export const strokeLen = (s: Stroke) => lens(s).reduce((a, b) => a + b, 0);
/** The first `t` (0…1) of a stroke as an SVG path, plus where the pen tip is. */
export const partial = (s: Stroke, t: number): { d: string; tip: Pt } => {
  if (t <= 0) return { d: "", tip: s[0] };
  let left = strokeLen(s) * Math.min(1, t), tip = s[0], d = `M ${s[0][0]} ${s[0][1]}`;
  const L = lens(s);
  for (let i = 0; i < L.length; i++) {
    const k = L[i] ? Math.min(1, left / L[i]) : 1;
    tip = [lerp(s[i][0], s[i + 1][0], k), lerp(s[i][1], s[i + 1][1], k)];
    d += ` L ${tip[0].toFixed(1)} ${tip[1].toFixed(1)}`;
    left -= L[i];
    if (left <= 0) break;
  }
  return { d, tip };
};
export const curve = (fn: (t: number) => Pt, n = 40): Stroke => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
/** One line of cursive-looking scribble, w units long. */
export const scribble = (x: number, y: number, w: number, seed: number, h = 13): Stroke[] => {
  const words: Stroke[] = []; let cx = x, i = seed * 50;
  while (cx < x + w - 30) {
    const ww = Math.min(x + w - cx, 45 + rnd(i++) * 95), n = Math.max(3, Math.round(ww / 13)), pts: Stroke = [];
    for (let k = 0; k <= n * 6; k++) {
      const q = k / 6, amp = h * (rnd(i + Math.floor(q)) > 0.75 ? 1.7 : 0.75);
      pts.push([cx + (ww * k) / (n * 6) + Math.sin(q * 6.283) * 6.5, y - amp * (0.5 - 0.5 * Math.cos(q * 6.283))]);
    }
    words.push(pts); i += n + 1; cx += ww + 18;
  }
  return words;
};
/** Many strokes drawn one after another: how far each has got at overall progress t, and the pen tip. */
export const sequence = (ss: Stroke[], t: number, hop = 30) => {
  const L = ss.map((s) => strokeLen(s) + hop), total = L.reduce((a, b) => a + b, 0);
  let at = clamp(t) * total, tip: Pt = ss[0][0], down = false; const ds: string[] = [];
  for (let i = 0; i < ss.length; i++) {
    if (at <= 0) break;
    const draw = L[i] - hop, q = partial(ss[i], at / draw); ds.push(q.d); tip = q.tip; down = at < draw;
    if (at > draw && at < L[i] && ss[i + 1]) { const k = (at - draw) / hop, n = ss[i + 1][0]; tip = [lerp(tip[0], n[0], k), lerp(tip[1], n[1], k) - 8 * Math.sin(k * 3.14)]; }
    at -= L[i];
  }
  return { ds, tip, down };
};
