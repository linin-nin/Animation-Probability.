# Backgrounds

INKLINE has **50 drawn backgrounds**. Each one works in 9:16 and 16:9, can be shown at any **time of day**,
and outdoor ones can have **weather**. You can also drop in **your own image**.

Preview them all:

```bash
npm run backgrounds
```

This writes `out/backgrounds.png` (16:9), `out/backgrounds-short.png` (9:16) and `out/time-weather.png`.

## Choosing a background in story.json

Describe the place in plain words. The background, time and weather are read from the text:

```jsonc
{ "place": "a rainy bus stop at night" }        // busstop + night + rain
{ "place": "flashback to a sunny beach" }        // flashback (the more specific word wins)
{ "place": "office meeting" }                    // meeting
{ "place": "campfire in the forest", "time": "night" }
{ "place": "city street", "weather": "snow", "time": "sunset" }
{ "place": "classroom" }                         // or just the exact id
```

* **Matching:** an exact id always wins. Otherwise the longest matching keyword wins, so "office meeting" picks `meeting`, not `office`. If nothing matches, you get `paper`.
* **`time`:** `day` (default), `sunset` or `night`. Words like "night", "midnight", "evening", "sunset" and "dawn" in `place` work too. At night, outdoor sets get a moon, stars and lit windows; indoor sets get dark windows and lamp glow.
* **`weather`:** `clear`, `rain`, `storm`, `snow`, `fog` or `wind`, or words like "rainy", "stormy", "snowy", "foggy" and "windy" in `place`. Weather only shows on **outdoor** backgrounds (and custom images). A rainy scene indoors stays dry, which is usually what a story wants. The `snow` background snows by default.
* **Mood backgrounds** (`paper`, `graph`, `dramatic`, `thought`, `flashback`, `dream`, `spotlight`, `void`, `blank`) ignore time of day. Use them for explanations, memories, inner thoughts and big reveals.

## Using your own image

Put the image in `public/backgrounds/` and point the scene at it:

```jsonc
{ "place": "my room", "background": "backgrounds/my-room.png", "soften": 0.2, "time": "night", "weather": "rain" }
```

* It fills the frame exactly (cropped to the frame's shape, never stretched), so make a 1920×1080 image for 16:9 and a 1080×1920 one for 9:16 (use `scene.landscape` / `scene.portrait` to give each cut its own). Avoid `camera: "follow"` with images: a big pan can show past the image edge. Draw your floor at the **ground line**: 70 % of the height in 16:9 (y 900 of 1080), and 67 % in 9:16 (y 1290 of 1920).
* `soften` (0–1, default 0.2) lays a paper wash over the image so the ink characters stay the strongest thing on screen. Use more for busy photos.
* Time-of-day tint and weather work on custom images too.

## The library

### Home

| id | outdoor | matched by these words in `place` |
|---|---|---|
| `bedroom` | – | bedroom, bed, sleep, wake up, alarm, nap |
| `living` | – | living room, living, sofa, couch, tv, home, house, apartment, family |
| `shack` | – | shack, poor home, old house, small old house, leaking roof |
| `mansion` | – | mansion, rich home, luxury bedroom, big house, villa |
| `kitchen` | – | kitchen, cook, cooking, fridge, breakfast, bake |
| `bathroom` | – | bathroom, mirror, toilet, shower, bath |

### Work & school

| id | outdoor | matched by these words in `place` |
|---|---|---|
| `office` | – | office, work, desk, job, boss, coworker, cubicle |
| `meeting` | – | meeting, conference, presentation, pitch, boardroom |
| `skyoffice` | – | corner office, sky office, executive office, ceo office |
| `schoolgate` | yes | school gate, outside the school, school building |
| `classroom` | – | classroom, school, class, teacher, lesson, exam, test, student |
| `library` | – | library, books, bookshelf, study, studying, read |
| `lab` | – | lab, laboratory, science, experiment, scientist, chemistry |

### Public

| id | outdoor | matched by these words in `place` |
|---|---|---|
| `cafe` | – | cafe, café, coffee, coffee shop, barista |
| `restaurant` | – | restaurant, dinner, date, diner, eat out, waiter |
| `supermarket` | – | supermarket, grocery, store, shop, shopping, mall, market |
| `hospital` | – | hospital, doctor, clinic, nurse, patient, sick |
| `gym` | – | gym, workout, fitness, exercise, weights, training |
| `bank` | – | bank, money, atm, loan, vault, savings |
| `courtroom` | – | court, courtroom, judge, trial, lawyer, jury |

### Fun & unusual

| id | outdoor | matched by these words in `place` |
|---|---|---|
| `casino` | – | casino, gamble, gambling, poker, slot, slots, bet, betting, jackpot, lottery, roulette |
| `stage` | – | stage, theater, theatre, concert, show, talent show, tv studio, game show, performance |
| `stadium` | yes | stadium, sports, football, soccer, match, game day, arena |
| `space` | – | space, moon, planet, astronaut, rocket, galaxy, alien |
| `underwater` | – | underwater, under the sea, ocean floor, diving, fish, submarine |

### Transport

| id | outdoor | matched by these words in `place` |
|---|---|---|
| `subway` | – | subway, metro, train, station, underground, platform |
| `airport` | – | airport, plane, flight, terminal, travel, gate |
| `busstop` | yes | bus stop, bus, waiting for the bus |

### City

| id | outdoor | matched by these words in `place` |
|---|---|---|
| `street` | yes | street, road, sidewalk, town, outside, walk, neighborhood |
| `city` | yes | city, downtown, skyscraper, traffic, crosswalk, urban |
| `rooftop` | yes | rooftop, roof, skyline, top of the building |

### Nature

| id | outdoor | matched by these words in `place` |
|---|---|---|
| `park` | yes | park, garden, picnic, grass, tree |
| `playground` | yes | playground, swing, slide, kids, recess |
| `beach` | yes | beach, sea, ocean shore, sand, vacation, summer, surf |
| `forest` | yes | forest, woods, jungle, hike, hiking |
| `mountain` | yes | mountain, mountains, peak, climb, cliff, valley |
| `desert` | yes | desert, sand dunes, cactus, dry, heat |
| `snow` | yes | snow, winter, snowman, christmas, ski |
| `farm` | yes | farm, countryside, village, barn, field, rural |
| `campsite` | yes | camp, camping, campfire, tent, bonfire |

### Mood

| id | outdoor | matched by these words in `place` |
|---|---|---|
| `paper` | – | paper, default, neutral, intro, explain |
| `blank` | – | blank, empty, white, nothing |
| `graph` | – | graph, chart, math, statistics, probability, data, numbers, odds |
| `dramatic` | – | dramatic, epic, reveal, shock, big moment, hype, anime |
| `thought` | – | thought, thinking, imagine, imagination, idea, mind, inner |
| `flashback` | – | flashback, memory, remember, past, years ago, childhood, old days |
| `dream` | – | dream, dreaming, fantasy, wish, daydream, heaven |
| `spotlight` | – | spotlight, alone, confession, monologue, interview, sad moment |
| `black` | – | black, black screen, title |
| `void` | – | void, darkness, nightmare, scary, lonely |

## Adding a new background

1. Draw it as a function `(c: Ctx) => <g>…</g>` in the right file: `src/world/backgrounds/indoor.tsx`, `public.tsx`, `outdoor.tsx` or `special.tsx`. Use the kit in `kit.tsx`: `Wall`, `Ground`, `Sky`, `Window`, `Frame`, `Tree`, `Pine`, `Hills`, `Buildings`, `Rep` (repeat across the band), `rnd` (stable randomness).
2. Add one line to `BACKGROUNDS` in `src/world/backgrounds/index.tsx` with its id, group, `outdoor` flag and keywords.
3. Run `npm run backgrounds` and check it next to the others.

Rules, so every background stays on-style:
* Flat shapes, two or three tones, **no ink outlines**, low saturation. Nothing as dark as the character ink.
* Size things with `c.s` (the character scale) and place them relative to `c.G` (the ground), so they match the characters in both formats.
* Draw across the full band (`c.x0` to `c.x1`, usually with `Rep`) so camera pushes and pans never show an edge.
* Use `Window` for windows so they follow the time of day. Keep motion gentle and looping (clocks, flames, waves).
* Things characters **touch** (chairs, tables, benches, boxes, doors) are not background. They're inked set props in `src/world/SetProps.tsx`.
