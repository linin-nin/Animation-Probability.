// ─────────────────────────────────────────────────────────────────────────────
//  "INKLINE" house style: the single source of truth for colours, line weight
//  and frame layouts. Change a value here and every character, set and video
//  follows. See docs/STYLE_GUIDE.md for the reasoning behind each number.
// ─────────────────────────────────────────────────────────────────────────────

/** Ink: every character line is this colour and this weight. Never vary per character. */
export const INK = "#1c1a24";
export const LINE = 14;          // limb / outline weight in world units (character at scale 1)
export const FACE_LINE = 9;      // brows, mouth, closed-eye strokes
export const HEAD_FILL = "#fffdf7"; // heads are "paper white" so faces always read

/** Paper + set palette: low-contrast, desaturated, never black, so the ink figure is always the darkest thing on screen. */
export const PAPER = "#f3eee4";
export const SET = {
  paper: PAPER,
  wall: "#e6dfd1", wallDark: "#d9d0bf",
  floor: "#d7ccb8", floorDark: "#c9bca5",
  sky: "#dbe7ea", skyLow: "#eef1ea",
  far: "#c9d6d3", mid: "#b8cbc4", near: "#a9c0b4",
  wood: "#cdb08f", woodDark: "#b8987a",
  window: "#e9f1f2", detail: "#bfb39f",
  groundLine: "#8f8576",
};

/** Accent colours: one per character, used ONLY on that character's accessory (+ the word they are speaking in captions). */
export const ACCENT = {
  orange: "#ff6a3d",
  teal: "#17b3a3",
  violet: "#7b5cff",
  yellow: "#ffc23c",
  pink: "#ff5c8a",
  green: "#5bbf4a",
  grey: "#9a96a3",
} as const;
export type AccentName = keyof typeof ACCENT;

/** Signature "pop" colour for overlays (odds cards, highlights). */
export const POP = "#ff6a3d";

// ── Frame layouts ────────────────────────────────────────────────────────────
// Characters live in world units (a scale-1 stickman is ~600 units tall). Only
// the frame changes between formats, never the drawing, so nothing stretches.
// Story x positions are in "stage units" -1 … 1 (left … right of the safe stage)
// and are mapped by stageX(), so one story stages correctly in both formats.
export type Format = "portrait" | "landscape";
export interface Layout {
  format: Format;
  W: number; H: number;        // composition size (px == world units)
  ground: number;              // y of the ground line
  scale: number;               // character scale in this frame
  stageHalf: number;           // world units from centre to stage x = ±1
  safe: { top: number; bottom: number; side: number }; // platform-UI-safe margins
  captionY: number;            // caption block centre y
  captionSize: number;         // caption font size
  cardY: number;               // overlay card centre y
}
export const LAYOUTS: Record<Format, Layout> = {
  // YouTube Shorts: top ~10 % and bottom ~22 % are covered by UI, right edge by buttons.
  portrait: { format: "portrait", W: 1080, H: 1920, ground: 1290, scale: 1.22, stageHalf: 340,
    safe: { top: 200, bottom: 380, side: 70 }, captionY: 1440, captionSize: 62, cardY: 322 },
  // Regular YouTube: generous width, figure ~55 % of frame height.
  landscape: { format: "landscape", W: 1920, H: 1080, ground: 900, scale: 0.98, stageHalf: 640,
    safe: { top: 60, bottom: 60, side: 120 }, captionY: 985, captionSize: 50, cardY: 156 },
};
export const stageX = (L: Layout, x: number) => L.W / 2 + x * L.stageHalf;

export { HOUSE_FONT as FONT } from "./font";
