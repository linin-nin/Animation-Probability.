// story.json for INKLINE episodes. Compatible superset of the cartoon-2d-short story
// (meta / characters / scenes / lines), so the same story can go through the plugin's
// audio and QA levels. Times inside a scene are SECONDS from the scene start.
import type { Expr } from "../stickman/Face";
import type { EmoteName } from "../stickman/Emote";
import type { HandProp } from "../stickman/HandProps";
import type { SetPropName } from "../world/SetProps";
import type { Design } from "../stickman/cast";
import type { ArtItem } from "../world/Art";

export interface Meta {
  title?: string; fps?: number;
  format?: string;          // "portrait" | "landscape" | "both" (both are always registered)
  captions?: boolean;       // burned-in captions (default true)
}
export interface CharacterDef { id: string; name?: string; design?: string; look?: string; style?: Partial<Design> }

export type Facing = 1 | -1 | "left" | "right" | string; // string = another actor's id (look at them)
export type MoveKind = "walk" | "run" | "sneak" | "hop" | "slide" | "glide"; // glide = travel while keeping the current pose (pushing, carrying)
export interface Beat {
  t: number;                 // seconds from scene start
  pose?: string;             // pose name from poses.ts
  face?: Expr;               // expression
  emote?: EmoteName | null;  // pops next to the head; null clears
  emote_for?: number;        // seconds (default 1.6)
  to?: number | string;      // move to stage x (-1 … 1, off-screen ±1.6), or "<actor id>" = walk up to them
  gap?: number;              // with to: "<id>", distance to stop at (world units at scale 1, default 230 = arm's reach)
  move?: MoveKind;           // how to get there (default walk)
  y?: number;                // height above the ground (world units), reached together with `to` (or over `dur`)
  dur?: number;              // optional move duration (seconds) instead of speed
  facing?: Facing;
  hold?: HandProp | null;    // prop in the front hand
  label?: string;            // text for a held sign
  look?: [number, number];   // pupil direction
}
export interface Actor {
  id: string;
  x?: number;                // starting stage x (-1 … 1); off-screen ±1.6
  y?: number;                // starting height above the ground (world units)
  pose?: string; face?: Expr; facing?: Facing; hold?: HandProp; label?: string;
  beats?: Beat[];
  z?: number;                // draw order (higher = in front)
}
export interface Line { speaker: string; text: string; at?: number; dur?: number }
export interface SetItem { name: SetPropName; x: number; facing?: 1 | -1; label?: string; w?: number }
export interface Card { t: number; dur?: number; big: string; small?: string }
export type FxKind = "bonk" | "puff" | "flash" | "speedlines" | "toss" | "confetti";
export interface Fx {
  t: number; kind: FxKind; dur?: number;
  at?: string;               // anchor "<actor>.head" | "<actor>.hand" | "<actor>.feet"
  to?: string;               // toss destination anchor
  prop?: HandProp; height?: number; // toss: prop and arc height (world units)
}
/** Camera keyframe: x = stage units, y = world units above the ground, z = zoom. Eased between keys. */
export interface CamKey { t: number; x?: number; y?: number; z?: number }
/** Narration caption in absolute seconds, with a start time per word (from forced alignment). */
export interface TimedCaption { a: number; b: number; text: string; w: [string, number][] }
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
  punch_at?: number[];       // comic zoom punches (seconds)
  shake_at?: number[];       // screen shakes (seconds)
  transition?: "cut" | "fade";
  set?: SetItem[];
  actors: Actor[];
  art?: ArtItem[];           // drawn story props and overlays (src/world/Art.tsx)
  cam?: CamKey[];            // explicit camera keyframes; replace `camera` and `zoom`
  talker?: string;           // actor whose mouth follows the narration (needs story.captions)
  hideCaption?: boolean;     // e.g. chapter titles that already show the sentence
  lines?: Line[];
  card?: Card;
  fx?: Fx[];
  landscape?: Partial<Pick<Scene, "zoom" | "actors" | "set" | "background">>; // per-format overrides
  portrait?: Partial<Pick<Scene, "zoom" | "actors" | "set" | "background">>;
}
export interface Story { meta: Meta; characters: CharacterDef[]; scenes: Scene[]; captions?: TimedCaption[] }
