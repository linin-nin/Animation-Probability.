# Animation-Probability: INKLINE stickman video template

A reusable stickman video system built with Remotion and React/SVG. One ink stickman rig,
a shared cast, 50 poses, 18 expressions, comic emotes, props and sets. A `story.json` becomes a
**9:16 YouTube Short** and a **16:9 YouTube video** from the same file.

* Style bible: [`docs/STYLE_GUIDE.md`](docs/STYLE_GUIDE.md) (design rules, animation timing, consistency checklist)
* Backgrounds: [`docs/BACKGROUNDS.md`](docs/BACKGROUNDS.md) (45 sets, time of day, weather, your own images)
* Demo story: [`src/videos/demo/story.json`](src/videos/demo/story.json) ("Five Heads in a Row", about 25 s)
* Background tour: [`src/videos/backgrounds-tour/story.json`](src/videos/backgrounds-tour/story.json)
* Blank starter: [`src/videos/_template/story.json`](src/videos/_template/story.json)

## Quick start

```bash
npm install
```

```bash
npm run studio
```

```bash
npm run render:short
```

```bash
npm run render:long
```

```bash
npm run sheet && npm run poses && npm run backgrounds
```

The two render scripts write `out/demo-short.mp4` (1080×1920) and `out/demo-long.mp4` (1920×1080).
`sheet`, `poses` and `backgrounds` write the model sheet, pose library and background catalogue as PNGs. In a cloud or CI box
without a Chrome download, add `--browser-executable=/path/to/chromium` to any of these.

## Making a new video

1. Copy `src/videos/_template/` to `src/videos/<name>/` and edit its `story.json`.
2. Register it in `src/Root.tsx`, in the `STORIES` map. This creates `<Name>Short` and `<Name>Long`.
3. Preview in the studio, then render with `npx remotion render src/index.ts <Name>Short out/<name>-short.mp4`.

### story.json in one example

```jsonc
{
  "meta": { "title": "…", "fps": 30, "format": "both", "captions": true },
  "characters": [ { "id": "pip", "design": "pip" }, { "id": "kim", "look": "pink cap, spiky hair, tall" } ],
  "scenes": [{
    "id": 1, "place": "office at night",   // free text → one of 45 backgrounds + time/weather (docs/BACKGROUNDS.md)
    "camera": "push",                        // static | push | pull | follow | follow:<id>
    "punch_at": [2.1], "shake_at": [2.1],    // comic zoom punch / screen shake (seconds)
    "set": [ { "name": "desk", "x": 0.4 } ], // chair table desk bench door box sign tree plant slot
    "actors": [
      { "id": "pip", "x": -1.7, "face": "happy", "beats": [
        { "t": 0,   "to": "kim", "move": "walk" },         // walk up to Kim (arm's reach), or to a stage x
        { "t": 1.8, "pose": "highFive", "face": "joy", "emote": "!" },
        { "t": 3.0, "pose": "phone", "hold": "phone", "face": "thinking" }
      ] },
      { "id": "kim", "x": 0.5, "pose": "armsCrossed", "face": "deadpan", "facing": "pip" }
    ],
    "lines": [ { "speaker": "kim", "text": "You're late.", "at": 0.6 } ],
    "card": { "t": 2.0, "big": "1 in 32", "small": "≈ 3%" },
    "fx": [ { "t": 2.1, "kind": "bonk", "at": "pip.top" } ]
  }]
}
```

* **x** is in stage units: -1 … 1 is the safe stage in both frames, and ±1.7 is off-screen.
* **t** values are seconds from the start of the scene. A scene's length comes from `dur`, or else from its lines and beats.
* **Beats** can set `pose`, `face`, `emote`, `to` (+ `move`: walk, run, sneak, hop, slide; `dur`; `gap`), `facing` (1, -1 or an actor id), `hold` (+ `label`) and `look`.
* **Per-format tweaks:** `scene.portrait` / `scene.landscape` can override `zoom`, `actors` and `set`.

### Close-ups, fantasy frames and camera focus

* `scene.insert` draws a full-frame close-up instead of the stage:
  `{ "kind": "phone", "posts": [{ "art": "house" | "trophy" | "travel", "user", "likes", "caption" }], "scroll": [1.9, 3.8] }`,
  `{ "kind": "notebook", "title": "MY PLAN", "items": [{ "text", "t", "check"?, "strike"? }], "star": 4.9 }` (handwritten, Kalam) or
  `{ "kind": "alarm", "ring": [0, 1.25], "slap": 1.05 }`. Code: `src/episode/Inserts.tsx`.
* `scene.fantasy: true` adds the cloud-border imagination frame. `scene.focus: [x, height]` aims the camera (with `zoom`).
* Bed-time set props: `bed` + `blanket` (put both at the actor's x, the actor uses `lie`, `lieReach`, `liePhone`, `sitBed`, `sitBedUp`),
  `nightstand` (alarm rings while `on: [t0, t1]`), `mirror` (actor behind it = reflection) and `mess`. Background `room` is a bedroom without a scenery bed.
* `style.buff: true` gives a character heavy arms and a chest wedge (same rig). New hand props: trophy, flag, thumb, notebook, suitcase, barbell (spans both hands).
* `npm run stills -- <Composition> <outDir> <frame> <frame> …` renders several keyframes from one bundle.

### Character designs

Use a recurring cast member with `"design": "pip" | "dot" | "rex" | "bo" | "extra"`, or describe a new
character in `look` with keywords: an accent colour (orange, teal, violet, yellow, pink, green), an accessory
(scarf, tie, bow, cap, headband), a head feature (curl, spiky, ponytail, flat, bun, bald), and a size
(kid/small, tall). You can also set `style: { accent, accessory, hair, scale, glasses }` explicitly.
Add permanent cast members to `CAST` in `src/stickman/cast.ts`.

## Layout

```
src/
  stickman/     the identity: theme (colours, layouts), rig (FK skeleton), poses, Face, Emote, HandProps, cast, Stickman
  world/        backgrounds/ (45 sets, time of day, weather, custom images) and SetProps (inked furniture characters touch)
  episode/      story types, timeline (beats → poses), Episode (camera, captions, cards, fx), Overlays, Fx
  sheets/       CharacterSheet + PoseSheet stills (consistency checks)
  videos/       one folder per story.json
docs/STYLE_GUIDE.md
```

## Working with the cartoon-2d-short plugin

`story.json` keeps the plugin's `meta` / `characters` / `scenes[].lines` shape, so stories can move
between the two. The plugin's audio and render-QA tools have **not** been tested against this template:
it does not write the plugin's `timing.json` or read `voice/words.json` yet. Videos render silent
until a voice/music mix is muxed in.

## Sound (music + SFX, no dialogue)

`scripts/audio/` drives the cartoon-2d-short plugin's procedural audio engine for *The Power of Consistency*:

```bash
pip install numpy scipy
```

```bash
python3 scripts/audio/design.py && python3 scripts/audio/mix_novoice.py sound/consistency
```

```bash
ffmpeg -i out/the-power-of-consistency.mp4 -i sound/consistency/audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k out/the-power-of-consistency-final.mp4
```

* `design.py` holds the sound design (events per scene in seconds, ambience, 18 music sections) and writes
  `sound/consistency/{story,timing}.json` from the video's own scene lengths, so sound stays in sync after edits.
* `sfx_extra.py` adds sounds the plugin lacks (alarm, slap, swipe, pop, boing, scribble, tick, page, crunch, sparkle,
  ding, typing, huff, push-ups, stone, thunder, heartbeat; rain/storm/room beds).
* `mix_novoice.py ... --no-music` gives sound effects + ambience only (-22 LUFS, punchy transients).
* `mix_novoice.py` mixes without a voice track: music sections at their `level_lu`, SFX on top, master -15 LUFS, ≤ -2 dBTP.
  Set `CARTOON_2D_SHORT=<plugin root>` if the plugin is not found automatically.
