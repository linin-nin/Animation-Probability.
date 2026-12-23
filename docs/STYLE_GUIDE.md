# INKLINE — Stickman Style Guide

INKLINE is this channel's visual identity: one hand-inked stickman rig, used for every
character in every video, on quiet paper-toned sets, in both 9:16 Shorts and 16:9 videos.
This document is the bible. The code is in `src/stickman/` and is the enforcement: if
this guide and the code disagree, fix one of them.

> **About the reference video.** The brief asked for an analysis of a YouTube reference
> (`watch?v=1VdOPZZ-ZTI`). The build environment could not reach YouTube, so the
> frame-by-frame study of that video has **not** been done yet. Section 1 describes the
> conventions that make stickman animation of this kind work, and every design decision
> below follows from them. Section 8 lists the exact values to check against the
> reference once someone can watch it, so the identity can be tuned without a redesign.

---

## 1. What makes stickman animation work (the analysis)

| Area | What works in the genre | What INKLINE takes from it |
|---|---|---|
| **Shape** | One line weight, round head, single-line limbs, no hands or feet detail. The figure reads at any size because it *is* a silhouette. | Fixed 14-unit round-capped ink line; round heads; dot hands; short foot strokes. |
| **Proportions** | Head big enough to carry a face (¼–⅕ of height); long legs and arms so poses read from far away. | Head ≈ ¼ of height (r = 68 of ≈ 562 units). Hands hang at upper thigh. |
| **Face** | Faces made of 3 parts: eyes, brows, mouth. Brows carry most of the emotion. | 18 expressions built only from eyes + brows + mouth (+ blush / tears). |
| **Movement** | Poses matter more than in-betweens. Strong key poses, fast transitions, short holds. | Every pose change is a 7-frame "snap + settle" (ease-out-back). Holds use "breathing" idle. |
| **Emotion** | Whole-body acting: lean, head tilt and arm shape say it before the face does. | Every pose has a lean, head tilt and arm shape; poses grouped by emotion. |
| **Humour** | Timing, contrast and exaggeration: a calm hold, then a sudden extreme pose; camera punch-ins; comic symbols. | Zoom punches, screen shakes, bonk stars, emotes (`!`, `?`, sweat, anger…), deadpan holds. |
| **Interaction** | Characters touch things and each other: contact points must line up or the illusion breaks. | Props in ink at the same weight; chair heights match the `sit` pose; `to: "<id>"` walks to arm's reach. |
| **Simplicity** | Plain or very simple backgrounds so the figure is always the focus. | Desaturated two-tone sets, no outlines, never darker than the ink. |

## 2. Character design

### 2.1 The figure (identical for everyone)

```
        ╭───╮   head: circle r 68, paper-white fill, ink outline
        │• •│   face: eyes, brows, mouth only
        ╰─┬─╯   neck 14
          │     torso 180, shoulders 16 below its top
       ╱  │  ╲  upper arm 98, forearm 94, dot hands
          │
         ╱ ╲    thigh 116, shin 116, foot stroke 24
        ╱   ╲
```

* **Ink** `#1c1a24` (not pure black: warmer and softer on screen), **line weight 14** with round caps and joins. These never change per character, per scene or per emotion.
* **Heads are paper-white** (`#fffdf7`) with an ink outline, so faces read on any set. *This is the signature difference from the "solid black head" stickman look.*
* **Hair is solid ink**, never coloured.
* Origin is the ground point between the feet; the rig pins the lowest foot to the ground automatically, so crouches, splits and slumps never float.

### 2.2 Character identity: the four-slot recipe

A character is defined by four things only (`src/stickman/cast.ts`):

1. **Accent colour**, used on **one** accessory and to highlight the word they are speaking in captions. Nothing else on the character is coloured.
2. **Outfit / accessory**: `hoodie` · `dress` · `jacket` · `overalls` · `tee` · `sneakers` · `dye` (coloured hair) · `backpack` · `headphones` · `tie` · `bow` · `headband` · `none` (`scarf` and `cap` still exist but are never picked automatically)
3. **Head feature** (ink): `curl` · `spikes` · `ponytail` · `sweep` · `flat` · `bun` · `none`
4. **Scale**: 0.85 – 1.12

| | Accent | Accessory | Head | Scale | Personality |
|---|---|---|---|---|---|
| **Pip** (hero) | orange `#ff6a3d` | hoodie | curl | 1.00 | curious, optimistic, overconfident |
| **Dot** (friend) | teal `#17b3a3` | dress | ponytail | 0.95 | dry, clever, knows the odds |
| **Rex** (boss/rival) | violet `#7b5cff` | jacket + glasses | swept side part | 1.08 | serious, easily flustered |
| **Bo** (kid) | yellow `#ffc23c` | overalls | spikes | 0.88 | loud, fast, chaotic |
| **extra** (crowd) | grey | none | none | 0.97 | background only |

Rules for new characters: no two main characters share an accent or a head feature; the
silhouette test (fill it black: can you still tell who it is?) must pass from the head
feature + accessory alone.

### 2.3 Faces (`src/stickman/Face.tsx`)

`neutral happy joy laugh sad cry angry shocked smug worried deadpan love sleepy thinking determined embarrassed scared dizzy`

* Brows carry the emotion: inner ends up = sad/worried, inner ends down = angry/determined.
* Eyes: dots by default. Arcs for joy and closed eyes, big rings for shock, lids for smug, flat lines for deadpan.
* As the head turns (`turn` 0 → 1) the face slides towards the facing side and the eyes move closer: a cheap, consistent 3/4 view.
* **The body turns with the head** (`frontOf` in `rig.ts`): `turn` ≤ 0.35 is a full front view (two shoulders, two hips, feet out, clothes seen from the front); ≥ 0.65 is the side view used for walking, pointing and sitting. In between, and for strong leans, it blends. Standing poses should stay ≤ 0.35.
* Blinks happen on their own, staggered per character.
* **Every expression change pops the head** (scale 1 → 1.13 → 1 over 7 frames). This is part of the identity, not an option.

## 3. Animation style

### 3.1 Timing constants (`src/episode/timeline.ts`)

| Constant | Value | Why |
|---|---|---|
| `POSE_T` | 7 frames | pose changes snap fast with a ~10 % overshoot, then settle |
| `ARRIVE_T` | 6 frames | walk → pose blend on arrival |
| walk / run / sneak | 8 / 19 / 3.6 units per frame | legs are phase-locked to distance, so feet never slide |
| idle breathing | ±1.2° lean, ±1.5° head and arms | no one is ever a frozen drawing |
| crossfade | 5 frames (only with `transition: "fade"`) | hard cuts are the default; they suit comedy |

### 3.2 Pose library (`src/stickman/poses.ts`, 50 poses)

* **Neutral:** stand, front, handsHips, armsCrossed, handsBack
* **Social:** talk\*, explain\*, wave\*, point, pointUp, shrug, handshake, highFive, give, hug, pat\*, bow
* **Thinking:** think\*, idea, lookAround\*, phone
* **Positive:** happy\*, laugh\*, laughHard\*, cheer\*, fistPump\*, love\*, proud
* **Negative:** sad, cry\*, facepalm, angry\*, stomp\*, shocked, scared\*, nervous\*, tired, panic\*
* **Body:** crouch, sneak\*, sit, sitSad, flop, reach, carry, throw, flip, catch, jump, land
* **Locomotion cycles:** walk, run, hop, sneak, slide

\* = looping gesture (keeps moving while held).

Pose rules:
1. **Silhouette first.** Arms away from the body, a clear lean and a clear head tilt. If a pose only reads from the face, it's the wrong pose.
2. **Raised arms go beside the head, never through it** (shoulder angle ≤ 145°).
3. **Contrast sells the joke:** a long still hold (deadpan, armsCrossed), then a sudden extreme pose (shocked, cheer) with a camera punch.

### 3.3 Acting toolkit

* **Emotes** (`Emote.tsx`): `! ? !? sweat anger hearts sparkle zzz idea shock dots music steam`. They pop in on the side away from the face.
* **Camera:** `static`, `push`, `pull`, `follow[:id]`, plus `punch_at` (quick +22 % zoom) and `shake_at`.
* **FX:** `toss` (prop arcs from one anchor to another), `bonk`, `puff`, `speedlines`, `confetti`, `flash`.
* **Secondary motion:** headband tails trail behind and flutter faster with speed; backpacks bounce; skirts swing with the legs; ponytails swing; ties sway.
* **Talking:** the mouth flaps with syllable-like rhythm while the speaker's caption line is active.

## 4. Character consistency checklist

Every video, every character:

- [ ] Uses `<Stickman>`: no hand-drawn one-offs, no edited proportions.
- [ ] Defined by `design` (CAST id) or the four slots. Accent on one accessory only.
- [ ] Line weight 14 and ink `#1c1a24` everywhere, including props they interact with.
- [ ] Heads paper-white; faces only from the expression set.
- [ ] Scale only from `design.scale` × the frame layout scale.
- [ ] Recurring cast keeps the same id, accent, accessory and head feature across all videos.
- [ ] New poses go into `poses.ts` (shared library), never inline in a single video.

Render `npm run sheet` and `npm run poses` after any change to the rig and compare against the previous sheets.

## 5. Visual simplicity

* **Value order:** ink (darkest) > accent colours > set details > set fills > paper. Nothing in a set is darker than mid-tone (the exceptions are night scenes and the dark mood sets, which add a soft pool of light behind the cast).
* **Backgrounds** (`src/world/backgrounds/`, catalogue in [BACKGROUNDS.md](BACKGROUNDS.md)): 45 drawn sets (home, work & school, public, transport, city, nature, fun, mood), each with day, sunset and night, plus weather outdoors. Flat shapes, two or three tones, no outlines. `paper` is the signature neutral stage.
* **One bright thing per moment:** the accent of whoever matters, or the orange `POP` of the odds card.
* **Type:** Nunito 800/900, rounded to match round heads and line caps.

## 6. Scene integration

* **Ground:** every actor stands on `layout.ground`, and the rig pins the lowest foot to it. Shadows shrink when characters jump.
* **Set props** (`SetProps.tsx`) that characters touch are drawn **in ink at character weight** (chair, table, desk, bench, door, box, sign, tree, plant, slot machine). Backdrop scenery is **not** inked. That split is what makes contact read.
* **Heights match the rig:** a bench or chair seat sits exactly at the `sit` hip height.
* **Depth:** `table`, `desk` and `box` draw in front of actors (they hide legs naturally); everything else is behind.
* **Contact:** `"to": "<id>"` walks a character to arm's reach of another (`gap`, default 230) in both frames, so pats, handshakes and high-fives line up.
* **Looking:** `facing: "<id>"` keeps a character facing another as either of them moves. By default, everyone faces the nearest other character.
* **Hand props** (`HandProps.tsx`): coin, phone, dice, cup, sign, briefcase, balloon, book, flower, ticket, pizza. They stay upright and follow the hand.

## 7. Formats: one story, two frames

| | 9:16 Shorts | 16:9 YouTube |
|---|---|---|
| Size | 1080 × 1920 | 1920 × 1080 |
| Character scale | 1.22 (≈ 36 % of frame height) | 0.98 (≈ 51 %) |
| Stage half-width (x = ±1) | 340 | 640 |
| Ground line | y 1290 | y 900 |
| Captions (plain text, white letter outline, no box) | y 1440, 6 words per chunk, 2 lines max | y 985, 10 words per chunk |
| Odds card | y 360 (above the heads) | y 210 |
| UI-safe margins | top 200, bottom 380 | 60 |

Positions are in **stage units** (-1 … 1), so one `story.json` stages correctly in both frames.
Interactions use actor-relative moves (`to: "<id>"`), and timings that must match in both frames
use `dur`. Per-format overrides exist (`scene.portrait` / `scene.landscape`) but should be rare.

## 8. To verify against the reference video

When someone can watch the reference, check these and adjust the listed constants. Nothing else needs to change.

| Question | Constant / file |
|---|---|
| Head size relative to body | `DIM.headR` in `rig.ts` |
| Line weight relative to height | `LINE` in `theme.ts` |
| Filled (black) vs. outlined heads | `HEAD_FILL` in `theme.ts` (keep white for our identity unless the brief changes) |
| Limb length / leg-to-torso ratio | `DIM` in `rig.ts` |
| Pose snap speed and overshoot | `POSE_T`, `easeOutBack(k)` |
| Walk speed / bounce | `SPEED`, `STRIDE`, `walkPose` |
| How faces are drawn (dots? no faces?) | `Face.tsx` `SPEC` table |
| Background busyness | `Sets.tsx` |

**Do not copy** the reference's characters, names, colour scheme, sets, logos, music or recurring jokes.
INKLINE keeps its own: paper-white heads, single-accent accessories, the hoodie hero, the odds card and the paper stage.
