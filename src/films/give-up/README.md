# What If We Give Up? (silent stickman short, 16:9)

Scene-by-scene film built on the INKLINE rig (`src/stickman`). It has its own entry point and config, so the
story.json template is untouched and renders need no network (fonts are bundled in `public/films/give-up`).

| File | What it holds |
|---|---|
| `Scene1.tsx` | Shot list and acting for Scene 1 (1800 frames, 30 fps; 100 frames = 1 bar of music) |
| `Scene2.tsx` | Scene 2: repeated failure (composition `GiveUpScene2`) |
| `Scene3.tsx` | Scene 3: the decision to give up (composition `GiveUpScene3`) |
| `Drawer.tsx` | The drawer that hides his dream (contents, dust, open/close) |
| `Scene4.tsx` | Scene 4: the comfortable life (composition `GiveUpScene4`) |
| `Commute.tsx`, `Office.tsx` | Alarm, mirror, bus, year calendar; the office and its people |
| `Scene5.tsx` | Scene 5: the forgotten dream (composition `GiveUpScene5`, 90 s; pass `90` as the audio script's third argument). Its flashback replays Scene 1 shots |
| `Scene6.tsx` | Scene 6: the life that never happened (composition `GiveUpScene6`, 90 s; pass `90` as the audio script's third argument) |
| `Scene7.tsx` | Scene 7: a second chance (composition `GiveUpScene7`, 90 s; pass `90` as the audio script's third argument) |
| `Scene8.tsx` | Scene 8: the new beginning and the end titles (composition `GiveUpScene8`, 73.334 s; pass `73.334` as the audio script's third argument) |
| `Thumbnail.tsx` | Two video thumbnails (stills `GiveUpThumbA`, `GiveUpThumbB`) |
| `Bookstore.tsx` | The bookstore, its readers and the display of his book (used again in Scene 8) |
| `ReadingBook.tsx` | The open notebook held in both hands, seen side-on |
| `play.tsx` | Shot player: dissolves and vignette |
| `Screens.tsx` | Laptop screens: mail, letters, competition, bank |
| `Bedroom.tsx` | Alex's room: reusable, with night to morning light, clock, moon, dream wall, drawer |
| `CloseUps.tsx` | Top-down notebook and drawing shots |
| `Cover.tsx` | The dream book cover ("TOMORROW" by Alex): one component for every scene |
| `alex.tsx` | Alex's design, seated poses |
| `audio/engine.py`, `audio/sceneN_audio.py` | Shared piano sampler, effects and mix; one score per scene |

```bash
npx remotion render src/films/give-up/index.ts GiveUpScene1 out/scene1-silent.mp4 --config=src/films/give-up/remotion.config.ts --crf=16
```

```bash
npm pack @audio-samples/piano-velocity5 --pack-destination out && tar xzf out/audio-samples-piano-velocity5-*.tgz -C out
```

```bash
python3 src/films/give-up/audio/scene1_audio.py out/package/audio out/scene1.wav
```

```bash
ffmpeg -i out/scene1-silent.mp4 -i out/scene1.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart out/scene1.mp4
```

For another scene, swap `GiveUpScene1` / `scene1` for that scene's number.

**Credit needed when publishing:** piano samples are Salamander Grand Piano V3 by Alexander Holm (CC BY 3.0).
