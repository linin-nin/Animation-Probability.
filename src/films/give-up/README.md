# What If We Give Up? (silent stickman short, 16:9)

Scene-by-scene film built on the INKLINE rig (`src/stickman`). It has its own entry point and config, so the
story.json template is untouched and renders need no network (fonts are bundled in `public/films/give-up`).

| File | What it holds |
|---|---|
| `Scene1.tsx` | Shot list and acting for Scene 1 (1800 frames, 30 fps; 100 frames = 1 bar of music) |
| `Bedroom.tsx` | Alex's room: reusable, with night to morning light, clock, moon, dream wall, drawer |
| `CloseUps.tsx` | Top-down notebook and drawing shots |
| `Cover.tsx` | The dream book cover ("TOMORROW" by Alex): one component for every scene |
| `alex.tsx` | Alex's design, seated poses |
| `audio/scene1_audio.py` | Piano score and sound effects |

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

**Credit needed when publishing:** piano samples are Salamander Grand Piano V3 by Alexander Holm (CC BY 3.0).
