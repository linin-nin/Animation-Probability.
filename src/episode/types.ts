// story.json for INKLINE episodes. Compatible superset of the cartoon-2d-short story
// (meta / characters / scenes / lines), so the same story can go through the plugin's
// audio and QA levels. Times inside a scene are SECONDS from the scene start.
import type { Expr } from "../stickman/Face";
import type { EmoteName } from "../stickman/Emote";
import type { HandProp } from "../stickman/HandProps";
import type { SetPropName } from "../world/SetProps";
import type { Design } from "../stickman/cast";

export interface Meta {
  title?: string; fps?: number;
  format?: string;          // "portrait" | "landscape" | "both" (both are always registered)
  captions?: boolean;       // burned-in captions (default true)
}
export interface CharacterDef { id: string; name?: string; design?: string; look?: string; style?: Partial<Design> }

export type Facing = 1 | -1 | "left" | "right" | string; // string = another actor's id (look at them)
export type MoveKind = "walk" | "run" | "sneak" | "hop" | "slide";
export interface Beat {
  t: number;                 // seconds from scene start
  pose?: string;             // pose name from poses.ts
  face?: Expr;               // expression
  emote?: EmoteName | null;  // pops next to the head; null clears
  emote_for?: number;        // seconds (default 1.6)
  to?: number | string;      // move to stage x (-1 … 1, off-screen ±1.6), or "<actor id>" = walk up to them
  gap?: number;              // with to: "<id>", distance to stop at (world units at scale 1, default 230 = arm's reach)
  move?: MoveKind;           // how to get there (default walk)
  dur?: number;              // optional move duration (seconds) instead of speed
  facing?: Facing;
  hold?: HandProp | null;    // prop in the front hand
  label?: string;            // text for a held sign
  look?: [number, number];   // pupil direction
}
export interface Actor {
  id: string;
  x?: number;                // starting stage x (-1 … 1); off-screen ±1.6
  pose?: string; face?: Expr; facing?: Facing; hold?: HandProp; label?: string;
  beats?: Beat[];
  z?: number;                // draw order (higher = in front)
}
export interface Line { speaker: string; text: string; at?: number; dur?: number }
export interface SetItem {
  name: SetPropName; x: number; facing?: 1 | -1; label?: string; w?: number;
  on?: [number, number];     // seconds the prop is "active" (alarm rings, screen glows), from scene start
  times?: number[];          // seconds at which the prop gains one step (cairn: a stone, calendar: an X)
}
export interface Card { t: number; dur?: number; big: string; small?: string; corner?: boolean } // corner: small label top-left (day counters)
export type FxKind = "bonk" | "puff" | "flash" | "speedlines" | "toss" | "confetti";
export interface Fx {
  t: number; kind: FxKind; dur?: number;
  at?: string;               // anchor "<actor>.head" | "<actor>.hand" | "<actor>.feet"
  to?: string;               // toss destination anchor
  prop?: HandProp; height?: number; // toss: prop and arc height (world units)
}
/** Full-frame close-up shots drawn in screen space instead of the stage (see episode/Inserts.tsx). */
export interface PhonePost { art: "house" | "trophy" | "travel" | "food" | "cat"; user?: string; likes?: string; caption?: string }
export interface NoteItem { text: string; t: number; check?: number; strike?: number }
export type Insert =
  | { kind: "phone"; posts: PhonePost[]; scroll?: number[]; place?: string; time?: "day" | "sunset" | "night" }
  | { kind: "notebook"; title?: string; items: NoteItem[]; star?: number; place?: string; size?: number; center?: boolean }
  | { kind: "alarm"; time?: string; ring: [number, number]; slap?: number; place?: string }
  | { kind: "calendar"; title?: string; from: number; to: number; marks: [number, number]; months?: number; place?: string }
  | { kind: "compare"; left: { id: string; label: string; pose?: string; face?: string }; right: { id: string; label: string; pose?: string; face?: string }; reveal?: number }
  | { kind: "title"; lines: { text: string; t: number }[]; fadeOut?: number; bg?: string };
export interface Scene {
  id: number | string;
  place?: string;            // free text or id → background ("rainy bus stop at night", "classroom"), see docs/BACKGROUNDS.md
  time?: "day" | "sunset" | "night";                          // overrides time words in `place`
  weather?: "clear" | "rain" | "storm" | "snow" | "fog" | "wind"; // overrides weather words in `place`
  background?: string;       // your own image in public/, e.g. "backgrounds/my-room.png" (replaces the drawn set)
  soften?: number;           // paper wash over a custom image, 0…1 (default 0.2) so characters stay on top
  dur?: number;              // seconds (default: from lines/beats)
  camera?: "static" | "push" | "pull" | "follow" | string; // "follow:<id>"
  zoom?: number;             // base zoom (default 1)
  focus?: [number, number];  // camera centre: [stage x, world units above the ground] (default: centre, chest height)
  insert?: Insert;           // a full-frame close-up (phone screen, notebook page, alarm clock) instead of the stage
  fantasy?: boolean;         // dream/imagination frame: soft cloud vignette + pastel wash
  punch_at?: number[];       // comic zoom punches (seconds)
  shake_at?: number[];       // screen shakes (seconds)
  transition?: "cut" | "fade";
  set?: SetItem[];
  actors: Actor[];
  lines?: Line[];
  card?: Card;
  fx?: Fx[];
  landscape?: Partial<Pick<Scene, "zoom" | "focus" | "actors" | "set" | "background">>; // per-format overrides
  portrait?: Partial<Pick<Scene, "zoom" | "focus" | "actors" | "set" | "background">>;
}
export interface Story { meta: Meta; characters: CharacterDef[]; scenes: Scene[] }
