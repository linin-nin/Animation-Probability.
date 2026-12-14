#!/usr/bin/env python3
"""Sound design for THE POWER OF CONSISTENCY -> sound/consistency/{story.json,timing.json} in the cartoon-2d-short
audio format (scenes with a/b frames, events, ambience, audio.music). Scene ids and lengths come from the video's story.json,
so the sound always lines up with the picture. Times below are seconds from each scene's start."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = json.load(open(os.path.join(ROOT, "src/videos/consistency/story.json")))
FPS = V["meta"].get("fps", 30)

# ── per-scene ambience (default: room tone indoors, park birds outdoors, none for close-ups/titles) ──
AMB = {"5e-day20-rain": "rain", "5f-day20-laptop": "rain_inside", "5f2-reopen": "rain_inside",
       "7a-heavy-rain": "storm", "7b-tired": "rain_inside", "7c-calendar": "rain_inside", "7d-old-notebook": "rain_inside",
       "7e-breath-and-go": "rain_inside", "7f-satisfied": "rain_inside", "8f-titles": "none"}
def amb(sc):
    if sc["id"] in AMB: return AMB[sc["id"]]
    if sc.get("fantasy"): return "none"
    p = sc.get("place", "") or ""
    if "park" in p: return "golden" if "sunrise" in p else "day"
    if sc.get("insert", {}).get("kind") == "title": return "none"
    return "room"

E = {}  # scene id -> [(t, sfx, params)]
def ev(sid, t, sfx, **k): E.setdefault(sid, []).append((t, sfx, k))

# ═ Scene 1 ═
ev("1a-sleep", 1.1, "alarm", dur=1.7, p=-0.5); ev("1a-sleep", 1.4, "pop", hz=500)
ev("1b-alarm", 0.0, "alarm", dur=1.25); ev("1b-alarm", 1.05, "slap"); ev("1b-alarm", 1.1, "thump", gain=-4)
ev("1c-grab-phone", 0.5, "swipe", gain=-4); ev("1c-grab-phone", 1.25, "pop", hz=1200)
ev("1d-feed", 0.0, "swoosh_long", gain=-4); ev("1d-feed", 1.9, "swipe"); ev("1d-feed", 3.8, "swipe")
ev("1d-feed", 0.4, "pop", hz=1500, gain=-3); ev("1d-feed", 2.3, "pop", hz=1600, gain=-3); ev("1d-feed", 4.2, "pop", hz=1700, gain=-3)
ev("1e-reaction", 0.3, "pop", hz=700); ev("1e-reaction", 2.6, "sparkle"); ev("1e-reaction", 2.6, "whoa", gain=-6)
ev("1f-jump", 0.15, "boing"); ev("1f-jump", 1.0, "thump"); ev("1f-jump", 1.4, "pop", hz=900)
ev("1g-mirror", 0.4, "boing", up=False, gain=-6); ev("1g-mirror", 1.5, "pop", hz=600); ev("1g-mirror", 2.3, "sparkle", gain=-3)
ev("1h-dream-gym", 0.0, "swoosh_long"); ev("1h-dream-gym", 0.15, "hammer", big=1.4); ev("1h-dream-gym", 1.0, "sparkle")
ev("1i-dream-mountain", 0.3, "whoosh", dur=1.2, gain=-4)
ev("1j-dream-trophy", 0.2, "applause", dur=2.2, gain=-3); ev("1j-dream-trophy", 0.2, "ding")
ev("1k-dream-crowd", 0.1, "cheer", dur=2.6)
ev("1l-reality", 0.0, "flash"); ev("1l-reality", 0.35, "boing", up=False); ev("1l-reality", 2.3, "pop", hz=400)
for i, t in enumerate([0.5, 1.15, 1.9, 2.95, 3.8]): ev("1m-the-list", t, "scribble", dur=[0.5, 0.6, 0.95, 0.75, 0.95][i])
ev("1m-the-list", 0.05, "scribble", dur=0.4); ev("1m-the-list", 4.9, "scribble", dur=0.7); ev("1m-the-list", 5.6, "sparkle")
ev("1n-thumbs-up", 0.5, "ding")
# ═ Scene 2 ═
ev("2a-day1-up", 0.2, "alarm", dur=0.8, p=-0.6); ev("2a-day1-up", 0.8, "pop", hz=800); ev("2a-day1-up", 1.5, "boing"); ev("2a-day1-up", 2.2, "thump")
ev("2b-five-pushups", 0.4, "pushups", n=5, every=0.65); ev("2b-five-pushups", 3.85, "cheer", dur=2.0, voices=10, gain=-6); ev("2b-five-pushups", 3.85, "ding")
ev("2c-read", 0.2, "page"); ev("2c-read", 1.6, "sparkle", gain=-4)
ev("2d-study", 0.1, "type", dur=3.0); ev("2d-study", 1.8, "ding", gain=-4)
for t in (0.4, 0.9, 1.4, 1.9): ev("2e-checklist", t, "tick")
ev("2f-proud-night", 0.3, "sparkle", gain=-5)
ev("2g-day2-one-eye", 0.0, "alarm", dur=2.4, p=-0.6)
ev("2h-day2-slap", 0.0, "alarm", dur=1.1); ev("2h-day2-slap", 0.9, "slap")
for t in [2.3 + 0.5 * k for k in range(5)]: ev("2i-day2-sofa", t, "footstep", scufhz=0.9)
ev("2i-day2-sofa", 4.7, "thump", gain=-4)
ev("2j-day2-videos", 0.0, "murmur", dur=2.8, voices=4, gain=-10, p=0.3); ev("2j-day2-videos", 1.2, "pop", hz=1200)
ev("2k-day3-choice", 0.6, "pop", hz=800); ev("2k-day3-choice", 3.0, "pop", hz=1300); ev("2k-day3-choice", 3.4, "whoosh"); ev("2k-day3-choice", 4.0, "thump")
ev("2l-day7-mess", 0.0, "crunch", dur=0.6); ev("2l-day7-mess", 1.6, "crunch", dur=0.6); ev("2l-day7-mess", 3.2, "crunch", dur=0.6)
ev("2m-day7-hide", 0.2, "pop", hz=500); ev("2m-day7-hide", 2.2, "whoosh", dur=0.4, gain=-4); ev("2m-day7-hide", 2.7, "thump", gain=-6)
# ═ Scene 3 ═
for t in [0.1 + 0.5 * k for k in range(5)]: ev("3a-park-walk", t, "footstep", scufhz=0.4, p=-0.5)
ev("3a-park-walk", 0.0, "pushups", n=7, every=0.35, gain=-4, p=0.3); ev("3a-park-walk", 2.7, "pop", hz=1000)
ev("3b-sam-trains", 0.0, "huff", gain=-4, p=0.3); ev("3b-sam-trains", 2.6, "whoosh"); ev("3b-sam-trains", 3.6, "whoosh")
ev("3c-belly", 0.3, "boing", up=False, gain=-6)
ev("3d-one-pushup", 0.8, "huff"); ev("3d-one-pushup", 1.45, "thump"); ev("3d-one-pushup", 1.5, "oof", kind="ugh")
ev("3e-pretend", 1.2, "whoosh", dur=0.4); for_ = [ev("3e-pretend", 0.3 + 0.45 * k, "footstep", p=0.3) for k in range(3)]
for t in (0.6, 1.4, 2.2, 3.0, 3.8): ev("3f-stones", t, "stone")
ev("3g-point-mountain", 1.6, "sparkle", gain=-5); ev("3g-point-mountain", 3.2, "pop", hz=600)
ev("3h-sam-thumbs", 2.4, "ding")
# ═ Scene 4 ═
ev("4a-home", 0.3, "page")
for i in range(5): ev("4b-rewrite", 0.4 + i * 0.35, "scribble", dur=0.3)
ev("4b-rewrite", 2.8, "scribble", dur=0.5); ev("4b-rewrite", 3.7, "scribble", dur=0.9); ev("4b-rewrite", 4.8, "scribble", dur=1.1)
ev("4c-first-pushup", 2.6, "huff"); ev("4c-first-pushup", 3.9, "sparkle", gain=-3)
ev("4d-mark1", 0.6, "scribble", dur=0.3); ev("4d-mark1", 0.85, "ding", gain=-4)
ev("4e-one-page", 0.3, "page")
ev("4f-mark2", 0.5, "scribble", dur=0.3); ev("4f-mark2", 0.75, "ding", gain=-4)
ev("4g-five-min", 0.1, "type", dur=2.8)
ev("4h-mark3", 0.5, "scribble", dur=0.3); ev("4h-mark3", 1.2, "sparkle")
ev("4i-next-day-pushup", 0.7, "huff"); ev("4j-next-day-read", 0.2, "page"); ev("4k-next-day-study", 0.1, "type", dur=1.8)
for k in range(9): ev("4l-calendar-run", 0.4 + k * 0.47, "scribble", dur=0.25, gain=-2)
ev("4l-calendar-run", 4.8, "ding")
# ═ Scene 5 ═
ev("5a-day15-tired", 3.3, "pop", hz=1400); ev("5a-day15-tired", 3.3, "heartbeat")
ev("5b-remember", 0.0, "whoosh", dur=0.4)
for t in [1.1 + 0.4 * k for k in range(4)]: ev("5c-day15-pushup", t, "footstep", scufhz=0.8)
ev("5c-day15-pushup", 3.4, "huff"); ev("5c-day15-pushup", 3.45, "oof", kind="oh", gain=-6); ev("5c-day15-pushup", 4.6, "sparkle", gain=-4)
ev("5d-mark15", 0.5, "scribble", dur=0.3); ev("5d-mark15", 0.75, "ding", gain=-4)
ev("5e-day20-rain", 0.8, "thunder", dur=2.0, gain=-6)
ev("5f-day20-laptop", 0.0, "type", dur=1.2, gain=-4); ev("5f-day20-laptop", 1.35, "clink")
for t in [2.2 + 0.45 * k for k in range(4)]: ev("5f-day20-laptop", t, "footstep", scufhz=0.8)
ev("5f-day20-laptop", 3.8, "pop", hz=900)
for t in [4.9 + 0.4 * k for k in range(3)]: ev("5f-day20-laptop", t, "footstep", scufhz=0.3)
ev("5f-day20-laptop", 6.1, "type", dur=1.8)
ev("5f2-reopen", 0.1, "type", dur=2.4)
ev("5g-day30-clock", 0.0, "heartbeat"); ev("5g-day30-clock", 1.0, "heartbeat")
ev("5h-day30-panic", 0.4, "pop", hz=1800); ev("5h-day30-panic", 1.0, "boing"); ev("5h-day30-panic", 1.6, "thump"); ev("5h-day30-panic", 1.7, "whoa", gain=-6)
ev("5i-day30-breathe", 1.8, "huff", gain=4); ev("5i-day30-breathe", 2.9, "huff", gain=2)
ev("5j-day30-do-it", 0.6, "huff"); ev("5j-day30-do-it", 2.0, "page"); ev("5j-day30-do-it", 5.6, "scribble", dur=0.3); ev("5j-day30-do-it", 5.9, "ding")
# ═ Scene 6 ═
ev("6a-day45", 0.0, "pushups", n=10, every=0.35); ev("6a-day45", 3.5, "ding")
ev("6b-day60", 0.2, "page"); ev("6b-day60", 1.5, "cheer", dur=1.8, voices=8, gain=-8); ev("6b-day60", 1.5, "sparkle")
ev("6c-day90", 0.1, "type", dur=3.0)
ev("6d-day120-run", 0.2, "swoosh_long"); ev("6d-day120-run", 2.1, "sparkle")
for t in [0.2 + 0.24 * k for k in range(8)]: ev("6d-day120-run", t, "footstep", scufhz=0.2)
ev("6e-day180", 0.1, "type", dur=1.4); ev("6e-day180", 1.6, "applause", dur=2.2, gain=-4); ev("6e-day180", 1.6, "ding")
ev("6f-day240-photos", 0.0, "page"); ev("6f-day240-photos", 1.4, "whoosh")
ev("6g-look-calendar", 0.4, "whoa", gain=-6)
for k in range(12): ev("6h-hundreds", 0.2 + k * 0.27, "scribble", dur=0.2, gain=-3)
ev("6h-hundreds", 3.4, "ding")
ev("6i-smile", 0.8, "sparkle")
# ═ Scene 7 ═
ev("7a-heavy-rain", 0.6, "thunder", dur=2.5)
ev("7b-tired", 1.8, "pop", hz=500)
ev("7c-calendar", 0.0, "whoosh", dur=0.4, gain=-4)
ev("7d-old-notebook", 0.0, "page")
ev("7e-breath-and-go", 0.3, "huff", gain=4); ev("7e-breath-and-go", 1.6, "pop", hz=900)
for t in [2.5 + 0.4 * k for k in range(4)]: ev("7e-breath-and-go", t, "footstep", scufhz=0.3)
ev("7e-breath-and-go", 4.7, "huff"); ev("7e-breath-and-go", 7.6, "scribble", dur=0.3); ev("7e-breath-and-go", 7.9, "ding")
ev("7f-satisfied", 0.6, "sparkle")
# ═ Scene 8 ═
for t in [0.3 + 0.5 * k for k in range(5)]: ev("8a-park-sunrise", t, "footstep", scufhz=0.3, p=-0.4)
ev("8b-pushups", 0.0, "pushups", n=8, every=0.35); ev("8b-pushups", 1.0, "pop", hz=1200); ev("8b-pushups", 1.0, "whoa", gain=-6); ev("8b-pushups", 2.8, "ding")
ev("8c-sunrise", 1.4, "page", gain=-3)
ev("8d-last-page", 0.3, "scribble", dur=0.9); ev("8d-last-page", 1.5, "scribble", dur=0.7)
for t in [0.6 + 0.48 * k for k in range(8)]: ev("8e-walk-together", t, "footstep", scufhz=0.3)
for t in (0.4, 1.5, 2.6): ev("8f-titles", t, "hammer", big=0.6, gain=-8)
ev("8f-titles", 2.6, "sparkle")

# ── music: preset per range of scenes (cartoon-2d-short presets: march | waltz | tense | light | silence) ──
MUSIC = [
    {"scenes": ["1a-sleep", "1c-grab-phone"], "preset": "light", "bpm": 88, "key": "F", "mode": "major", "seed": 2, "level_lu": -4, "section": "lazy morning"},
    {"scenes": ["1d-feed", "1g-mirror"], "preset": "light", "bpm": 112, "key": "C", "mode": "major", "seed": 4, "level_lu": -4, "section": "scroll + inspired"},
    {"scenes": ["1h-dream-gym", "1k-dream-crowd"], "preset": "march", "bpm": 128, "key": "Bb", "mode": "major", "seed": 1, "level_lu": -2, "section": "fantasy"},
    {"scenes": ["1l-reality", "1l-reality"], "preset": "silence", "section": "reality"},
    {"scenes": ["1m-the-list", "1n-thumbs-up"], "preset": "light", "bpm": 104, "key": "G", "mode": "major", "seed": 6, "level_lu": -6, "section": "the list"},
    {"scenes": ["2a-day1-up", "2f-proud-night"], "preset": "march", "bpm": 116, "key": "C", "mode": "major", "seed": 3, "level_lu": -5, "section": "day 1"},
    {"scenes": ["2g-day2-one-eye", "2m-day7-hide"], "preset": "light", "bpm": 76, "key": "D", "mode": "minor", "seed": 5, "level_lu": -5, "section": "motivation fades"},
    {"scenes": ["3a-park-walk", "3e-pretend"], "preset": "light", "bpm": 98, "key": "F", "mode": "major", "seed": 7, "level_lu": -6, "section": "park"},
    {"scenes": ["3f-stones", "4b-rewrite"], "preset": "waltz", "bpm": 84, "key": "F", "mode": "major", "seed": 2, "level_lu": -5, "section": "small stones"},
    {"scenes": ["4c-first-pushup", "4l-calendar-run"], "preset": "light", "bpm": 104, "key": "G", "mode": "major", "seed": 8, "level_lu": -6, "section": "start small"},
    {"scenes": ["5a-day15-tired", "5d-mark15"], "preset": "light", "bpm": 80, "key": "A", "mode": "minor", "seed": 3, "level_lu": -6, "section": "day 15"},
    {"scenes": ["5e-day20-rain", "5f2-reopen"], "preset": "tense", "bpm": 66, "key": "A", "mode": "minor", "seed": 1, "level_lu": -7, "section": "day 20 rain"},
    {"scenes": ["5g-day30-clock", "5i-day30-breathe"], "preset": "tense", "bpm": 92, "key": "D", "mode": "minor", "seed": 4, "level_lu": -6, "section": "day 30 panic"},
    {"scenes": ["5j-day30-do-it", "5j-day30-do-it"], "preset": "light", "bpm": 100, "key": "D", "mode": "major", "seed": 9, "level_lu": -6, "section": "do it anyway"},
    {"scenes": ["6a-day45", "6i-smile"], "preset": "march", "bpm": 132, "key": "Eb", "mode": "major", "seed": 2, "level_lu": -3, "section": "transformation"},
    {"scenes": ["7a-heavy-rain", "7d-old-notebook"], "preset": "tense", "bpm": 60, "key": "C", "mode": "minor", "seed": 5, "level_lu": -8, "section": "final test"},
    {"scenes": ["7e-breath-and-go", "7f-satisfied"], "preset": "waltz", "bpm": 90, "key": "C", "mode": "major", "seed": 6, "level_lu": -5, "section": "shows up"},
    {"scenes": ["8a-park-sunrise", "8f-titles"], "preset": "waltz", "bpm": 88, "key": "Eb", "mode": "major", "seed": 3, "level_lu": -3, "section": "ending"},
]

scenes, a = [], 0
for sc in V["scenes"]:
    n = round(sc["dur"] * FPS); sid = sc["id"]
    light = "golden" if ("sunset" in (sc.get("place") or "") or sc.get("time") == "sunset" or "sunrise" in (sc.get("place") or "")) else "day"
    evs = []
    auto = []
    if sc.get("transition") == "fade": auto.append((0.0, "swoosh_long", {"gain": -3}))
    if sc.get("card"): auto.append((sc["card"]["t"], "pop", {"hz": 1100, "gain": -2}))
    for t, name, k in E.get(sid, []) + auto:
        f = a + round(t * FPS)
        assert a <= f < a + n, (sid, t, name)
        evs.append({"f": f, "sfx": name, **k})
    scenes.append({"id": sid, "a": a, "b": a + n, "light": light, "ambience": amb(sc), "xfade": sc.get("transition") == "fade", "cast": [], "events": evs, "lines": []})
    a += n
missing = set(E) - {s["id"] for s in scenes}
assert not missing, missing
out = os.path.join(ROOT, "sound", "consistency"); os.makedirs(out, exist_ok=True)
story = {"meta": {"title": V["meta"]["title"], "fps": FPS, "format": "landscape"},
         "facts": [{"text": "Original script supplied by the author (no factual claims).", "source": "author's script"}],
         "characters": [{"id": c["id"]} for c in V["characters"]], "scenes": scenes,
         "audio": {"music": MUSIC, "seed": 11, "auto_whoosh": False, "voice": None}}
json.dump(story, open(os.path.join(out, "story.json"), "w"), indent=1)
json.dump({"fps": FPS, "format": "landscape", "total_frames": a,
           "scenes": [{k: s.get(k) for k in ("id", "a", "b", "light", "crowd", "ambience", "xfade")} for s in scenes],
           "events": [dict(e, scene=s["id"]) for s in scenes for e in s["events"]],
           "music": MUSIC, "seed": 11, "auto_whoosh": False}, open(os.path.join(out, "timing.json"), "w"), indent=1)
print(f"{len(scenes)} scenes, {sum(len(s['events']) for s in scenes)} events, {len(MUSIC)} music sections, {a} frames = {a / FPS:.1f}s")
