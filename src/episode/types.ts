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
export type MoveKind = "walk" | "run" | "sneak" | "hop" | "slide" | "glide"; // glide = keep the pose, just travel (escalators, being carried)
export type Ride = "bike" | "moto" | "car" | "limo";
export type Wear = "backpack" | "oldpack" | "delivery" | "gown" | "badge" | "apron";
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
  y?: number;                // height above the ground (world units at scale 1), tweened with `to` or over `dur`/0.4 s
  ride?: Ride | null;        // sit on / in a vehicle (drawn around the actor); null = get off
  wear?: Wear[];             // replace what the actor wears
}
export interface Actor {
  id: string;
  x?: number;                // starting stage x (-1 … 1); off-screen ±1.6
  pose?: string; face?: Expr; facing?: Facing; hold?: HandProp; label?: string;
  beats?: Beat[];
  z?: number;                // draw order (higher = in front)
  scale?: number;            // size multiplier for this scene (kids 0.7, babies 0.42)
  y?: number;                // starting height above the ground (world units at scale 1)
  rot?: number;              // whole-body rotation in degrees (-90 = lying on the back)
  ride?: Ride;
  wear?: Wear[];
}
export interface Line { speaker: string; text: string; at?: number; dur?: number }
export interface SetItem { name: SetPropName; x: number; facing?: 1 | -1; label?: string; w?: number; y?: number; s?: number; from?: number; until?: number }
export interface Card { t: number; dur?: number; big: string; small?: string }
export type FxKind = "bonk" | "puff" | "flash" | "speedlines" | "toss" | "confetti" | "drip" | "zzz" | "sparkle";
export interface Fx {
  t: number; kind: FxKind; dur?: number;
  at?: string;               // anchor "<actor>.head" | "<actor>.hand" | "<actor>.feet"
  to?: string;               // toss destination anchor
  prop?: HandProp; height?: number; // toss: prop and arc height (world units)
}
/** A phone / laptop / paper close-up laid over the stage (see Screens.tsx). Times are seconds from the shot start. */
export interface ScreenRow { text: string; sub?: string; right?: string; at?: number; tone?: "bad" | "good" | "muted" | "hot" }
export interface Screen {
  t: number; dur?: number;
  device?: "laptop" | "phone" | "paper" | "card" | "none";
  app?: "mail" | "bank" | "search" | "social" | "invest" | "notes" | "doc" | "certificate" | "image" | "contract";
  title?: string;
  rows?: ScreenRow[];
  balance?: { from: number; to: number; at?: number; dur?: number; label?: string; steps?: { at: number; to: number }[] };
  typed?: string;            // search box text, typed in
  image?: "car" | "chart" | "wallet" | "shoes" | "watch" | "hotel" | "house" | "card" | "phone";
  caption?: string; who?: string;
  cracked?: boolean;
  x?: number; y?: number; size?: number; // centre (fractions of the frame) and size multiplier
  dim?: number;              // darken the stage behind (0…1, default 0.35)
  write?: number;            // notes: seconds to hand-write the last row
}
export interface TextOverlay { t: number; dur?: number; text: string; size?: number; y?: number; color?: string; weight?: number }
export interface Stamp { t: number; dur?: number; text: string }
export interface Shot extends Omit<Scene, "id" | "split" | "transition" | "actors"> { dur: number; actors?: Actor[] }

export interface Scene {
  id: number | string;
  split?: { left: Shot[]; right: Shot[] }; // two worlds at once: left/right in 16:9 (top/bottom in 9:16)
  screens?: Screen[];
  texts?: TextOverlay[];
  stamps?: Stamp[];
  freeze_at?: number;        // stop the action here (seconds) and drain the colour
  dim?: number;              // darken the whole stage (0…1), e.g. for title text over a scene
  place?: string;            // free text or id → background ("rainy bus stop at night", "classroom"), see docs/BACKGROUNDS.md
  time?: "day" | "sunset" | "night";                          // overrides time words in `place`
  weather?: "clear" | "rain" | "storm" | "snow" | "fog" | "wind"; // overrides weather words in `place`
  background?: string;       // your own image in public/, e.g. "backgrounds/my-room.png" (replaces the drawn set)
  soften?: number;           // paper wash over a custom image, 0…1 (default 0.2) so characters stay on top
  dur?: number;              // seconds (default: from lines/beats)
  camera?: "static" | "push" | "pull" | "pushin" | "pullwide" | "follow" | string; // "follow:<id>"
  zoom?: number;             // base zoom (default 1)
  camY?: number;             // raise the camera's look point (world units at scale 1), e.g. for stairs
  punch_at?: number[];       // comic zoom punches (seconds)
  shake_at?: number[];       // screen shakes (seconds)
  transition?: "cut" | "fade" | "dissolve";
  set?: SetItem[];
  actors?: Actor[];
  lines?: Line[];
  card?: Card;
  fx?: Fx[];
  landscape?: Partial<Pick<Scene, "zoom" | "actors" | "set" | "background">>; // per-format overrides
  portrait?: Partial<Pick<Scene, "zoom" | "actors" | "set" | "background">>;
}
export interface Story { meta: Meta; characters: CharacterDef[]; scenes: Scene[] }
