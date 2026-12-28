# គ្មាននរណាមកជួយសង្គ្រោះអ្នកទេ (no-rescue)

16:9 Khmer motivational film (`NoRescueLong`). Pip waits at the bottom of a pit for a rescue that never comes, and climbs out on steps he makes himself.

* `timing.json`: start and end of every spoken phrase. Written by `tools/no-rescue/timing.py`; all pictures, captions and sounds follow it.
  Times are **estimated** until real ones exist in `tools/no-rescue/voice_times.json`.
* `tools/no-rescue/audio.py`: synthesises music and effects into `public/no-rescue/mix.wav`; adds `public/no-rescue/voice.wav` if present and ducks the music (the voice path is untested until a recording arrives).
* `tools/no-rescue/stills.sh <outdir> <scale> <seconds...>`: check frames.

Fonts: Koulen and Kantumruy Pro (SIL Open Font License).

```bash
python3 tools/no-rescue/timing.py && python3 tools/no-rescue/audio.py
npx remotion render src/index.ts NoRescueLong out/no-rescue-video.mp4 --muted --crf=17
ffmpeg -y -i out/no-rescue-video.mp4 -i public/no-rescue/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart out/no-rescue.mp4
```
