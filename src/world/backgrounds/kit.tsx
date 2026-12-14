import React from "react";
import { Layout } from "../../stickman/theme";

// Shared building blocks for every background. Rules (see docs/STYLE_GUIDE.md §5):
// flat shapes, no ink outlines, low saturation, nothing darker than mid-tone, so the
// ink stickman is always the strongest thing on screen. Everything is drawn across a
// band wider than the frame (x0 … x1) so camera moves never reveal an edge, and sized
// by `s` (the character scale) so furniture always matches the characters.

export type TimeOfDay = "day" | "sunset" | "night";
export type Weather = "clear" | "rain" | "snow" | "fog" | "wind" | "storm";

export interface Ctx {
  L: Layout; W: number; H: number;
  G: number;      // ground line y
  s: number;      // character scale: 1 unit at s = 1 matches the rig
  x0: number; x1: number; bw: number; // drawable band (wider than the frame)
  f: number;      // frame, for gentle ambient motion
  time: TimeOfDay;
}
export const ctxOf = (L: Layout, f: number, time: TimeOfDay): Ctx => {
  const x0 = -L.W * 0.6, x1 = L.W * 1.6;
  return { L, W: L.W, H: L.H, G: L.ground, s: L.scale, x0, x1, bw: x1 - x0, f, time };
};

export const range = (a: number, b: number, step: number) => { const r: number[] = []; for (let x = a; x < b; x += step) r.push(x); return r; };
/** Repeat a motif every `step` world units across the band. */
export const Rep: React.FC<{ c: Ctx; step: number; offset?: number; children: (x: number, i: number) => React.ReactNode }> = ({ c, step, offset = 0, children }) => (
  <>{range(c.x0 + offset, c.x1, step).map((x, i) => <g key={i}>{children(x, i)}</g>)}</>
);
/** Deterministic pseudo-random 0…1 from an integer (stable across frames). */
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ── Time of day ─────────────────────────────────────────────────────────────
export const SKY: Record<TimeOfDay, [string, string]> = {
  day: ["#d6e6ea", "#eef1ea"],
  sunset: ["#f0c3a6", "#f8e1c4"],
  night: ["#2e3350", "#444a72"],
};
export const WINDOW: Record<TimeOfDay, string> = { day: "#e9f1f2", sunset: "#f7dcc0", night: "#4a5078" };
/** Colour wash laid over the backdrop (never over characters). */
export const TINT: Record<TimeOfDay, { c: string; o: number } | null> = {
  day: null, sunset: { c: "#ff8a4c", o: 0.1 }, night: { c: "#1b2040", o: 0.38 },
};

// ── Primitives ──────────────────────────────────────────────────────────────
export const Fill: React.FC<{ c: Ctx; color: string }> = ({ c, color }) => <rect x={c.x0} y={-c.H} width={c.bw} height={c.H * 3} fill={color} />;
export const Sky: React.FC<{ c: Ctx; low?: number }> = ({ c, low = 420 }) => {
  const [hi, lo] = SKY[c.time];
  return <g><Fill c={c} color={hi} /><rect x={c.x0} y={c.G - low * c.s} width={c.bw} height={low * c.s} fill={lo} opacity={0.8} />
    {c.time === "sunset" && <circle cx={c.W * 0.72} cy={c.G - 300 * c.s} r={110 * c.s} fill="#ffd9a8" />}
    {c.time === "day" && <Clouds c={c} />}
  </g>;
};
export const Clouds: React.FC<{ c: Ctx; y?: number }> = ({ c, y = 900 }) => (
  <Rep c={c} step={700 * c.s}>{(x, i) => {
    const cx = x + rnd(i) * 300 * c.s + Math.sin(c.f * 0.004 + i) * 30, cy = c.G - (y + rnd(i + 9) * 260) * c.s;
    return <g fill="#f7f8f4"><ellipse cx={cx} cy={cy} rx={130 * c.s} ry={34 * c.s} /><ellipse cx={cx + 40 * c.s} cy={cy - 24 * c.s} rx={70 * c.s} ry={34 * c.s} /></g>;
  }}</Rep>
);
export const Ground: React.FC<{ c: Ctx; color: string; edge?: string }> = ({ c, color, edge }) => (
  <g><rect x={c.x0} y={c.G} width={c.bw} height={c.H} fill={color} />{edge && <rect x={c.x0} y={c.G} width={c.bw} height={10} fill={edge} />}</g>
);
export const Wall: React.FC<{ c: Ctx; color: string; base?: string }> = ({ c, color, base }) => (
  <g><Fill c={c} color={color} />{base && <rect x={c.x0} y={c.G - 34 * c.s} width={c.bw} height={34 * c.s} fill={base} />}</g>
);
/** A window that shows the time of day. x,y = top-left. */
export const Window: React.FC<{ c: Ctx; x: number; y: number; w: number; h: number; frame: string; panes?: boolean }> = ({ c, x, y, w, h, frame, panes = true }) => (
  <g><rect x={x} y={y} width={w} height={h} rx={8} fill={WINDOW[c.time]} />
    {c.time === "night" && <circle cx={x + w * 0.7} cy={y + h * 0.3} r={Math.min(w, h) * 0.1} fill="#f3eee4" opacity={0.8} />}
    {panes && <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`} stroke={frame} strokeWidth={12 * c.s} />}
    <rect x={x - 10 * c.s} y={y + h} width={w + 20 * c.s} height={14 * c.s} fill={frame} /></g>
);
export const Frame: React.FC<{ c: Ctx; x: number; y: number; w: number; h: number; frame: string; inner: string }> = ({ c, x, y, w, h, frame, inner }) => (
  <g><rect x={x} y={y} width={w} height={h} rx={6} fill={frame} /><rect x={x + 14 * c.s} y={y + 14 * c.s} width={w - 28 * c.s} height={h - 28 * c.s} fill={inner} /></g>
);
export const Tree: React.FC<{ c: Ctx; x: number; k?: number; leaf?: string; trunk?: string }> = ({ c, x, k = 1, leaf = "#b8cbc4", trunk = "#b8987a" }) => {
  const s = c.s * k;
  return <g transform={`translate(${x} ${c.G})`}><rect x={-14 * s} y={-300 * s} width={28 * s} height={300 * s} rx={10} fill={trunk} />
    {[[-70, -360, 110], [70, -380, 100], [0, -470, 120]].map(([dx, dy, r], j) => <circle key={j} cx={dx * s} cy={dy * s} r={r * s} fill={leaf} opacity={j === 2 ? 1 : 0.92} />)}</g>;
};
export const Pine: React.FC<{ c: Ctx; x: number; k?: number; leaf?: string; snow?: boolean }> = ({ c, x, k = 1, leaf = "#9fb8ab", snow }) => {
  const s = c.s * k;
  return <g transform={`translate(${x} ${c.G})`}><rect x={-12 * s} y={-90 * s} width={24 * s} height={90 * s} fill="#a98d72" />
    {[0, 1, 2].map((j) => <path key={j} d={`M ${-(150 - j * 35) * s} ${(-80 - j * 120) * s} L 0 ${(-260 - j * 120) * s} L ${(150 - j * 35) * s} ${(-80 - j * 120) * s} Z`} fill={leaf} />)}
    {snow && [0, 1, 2].map((j) => <path key={j} d={`M ${-40 * s} ${(-215 - j * 120) * s} L 0 ${(-260 - j * 120) * s} L ${40 * s} ${(-215 - j * 120) * s} Z`} fill="#f7f8f6" />)}</g>;
};
export const Hills: React.FC<{ c: Ctx; color: string; h?: number; step?: number; amp?: number }> = ({ c, color, h = 140, step = 400, amp = 100 }) => {
  const st = step * c.s;
  const d = `M ${c.x0} ${c.G - h * c.s} ` + range(c.x0, c.x1 + st, st).map((x, i) => `Q ${x + st / 2} ${c.G - (h + amp + (i % 2) * amp * 0.8) * c.s} ${x + st} ${c.G - h * c.s}`).join(" ") + ` L ${c.x1 + st} ${c.G} L ${c.x0} ${c.G} Z`;
  return <path d={d} fill={color} />;
};
export const Buildings: React.FC<{ c: Ctx; colors: string[]; win: string; min?: number; max?: number; step?: number }> = ({ c, colors, win, min = 380, max = 760, step = 360 }) => (
  <Rep c={c} step={step * c.s}>{(x, i) => {
    const h = (min + rnd(i) * (max - min)) * c.s, w = (240 + rnd(i + 5) * 60) * c.s, lit = c.time === "night";
    return <g><rect x={x} y={c.G - h} width={w} height={h} fill={colors[i % colors.length]} />
      {range(0, Math.floor(h / (90 * c.s)) - 1, 1).map((r) => [0, 1, 2].map((col) => (
        <rect key={`${r}-${col}`} x={x + (28 + col * 72) * c.s} y={c.G - h + (36 + r * 90) * c.s} width={42 * c.s} height={50 * c.s} rx={4}
          fill={lit ? (rnd(i * 31 + r * 7 + col) > 0.45 ? "#f6d98e" : "#3d4266") : win} />)))}</g>;
  }}</Rep>
);
export const Txt: React.FC<{ x: number; y: number; size: number; color: string; children: React.ReactNode; anchor?: "start" | "middle" }> = ({ x, y, size, color, children, anchor = "middle" }) => (
  <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} fontFamily="Arial Black, Arial, sans-serif" fontWeight={900}>{children}</text>
);
