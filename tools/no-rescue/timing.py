"""Writes src/videos/no-rescue/timing.json: when each spoken phrase starts and ends (seconds).
Without a recording the times are ESTIMATED from text length. With a recording, put the real
[start, end] pairs in tools/no-rescue/voice_times.json as {"p1": [0.8, 3.1], ...}; every picture,
caption and sound cue follows them."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# id, scene, pause after (s), text. "slam" phrases are shown as big type instead of a caption.
P = [
 ("a1","pit",.35,"មានរឿងមួយដែលអ្នកត្រូវតែទទួលស្គាល់"),
 ("a2","pit",.45,"ប្រសិនបើអ្នកចង់ផ្លាស់ប្តូរជីវិតរបស់ខ្លួនឯង"),
 ("a3","pit",.7,"នោះគឺ"),
 ("a4","pit",2.0,"គ្មាននរណាម្នាក់នឹងមកជួយសង្គ្រោះអ្នកនោះទេ"),
 ("b1","ifs",.35,"អ្នកអាចប្រាប់ខ្លួនឯងថា"),
 ("b2","ifs",.4,"ប្រសិនបើខ្ញុំមានគ្រួសារដែលល្អជាងនេះ"),
 ("b3","ifs",.4,"ប្រសិនបើខ្ញុំមានឱកាសច្រើនជាងនេះ"),
 ("b4","ifs",.4,"ឬប្រសិនបើជីវិតខ្ញុំមិនលំបាកបែបនេះ"),
 ("b5","ifs",1.0,"ខ្ញុំប្រហែលជាអាចទទួលបានជោគជ័យដូចអ្នកដទៃហើយ"),
 ("c1","blame",.5,"អ្នកអាចបន្ទោសគ្រប់យ៉ាងនៅជុំវិញខ្លួនអ្នក"),
 ("c2","blame",.2,"អ្នកអាចបន្ទោសគ្រួសារ"),
 ("c3","blame",.2,"មិត្តភក្តិ"),
 ("c4","blame",.2,"សង្គម"),
 ("c5","blame",.25,"ស្ថានភាពសេដ្ឋកិច្ច"),
 ("c6","blame",.9,"ឬសូម្បីតែវាសនារបស់ខ្លួនឯង"),
 ("d1","blame",.25,"ប៉ុន្តែតើការបន្ទោសទាំងអស់នោះ"),
 ("d2","blame",1.7,"បានផ្លាស់ប្តូរអ្វីខ្លះ?"),
 ("e1","train",.25,"ការបន្ទោសអ្នកដទៃអាចធ្វើឱ្យអ្នកមានអារម្មណ៍ធូរស្រាលមួយរយៈ"),
 ("e2","train",.25,"ព្រោះវាធ្វើឱ្យអ្នកមានអារម្មណ៍ថា"),
 ("e3","train",.8,"បញ្ហាទាំងអស់មិនមែនជាកំហុសរបស់អ្នកទេ"),
 ("e4","train",.2,"ប៉ុន្តែវាក៏ធ្វើឱ្យអ្នកបាត់បង់ឱកាស"),
 ("e5","train",1.5,"ក្នុងការកែប្រែជីវិតរបស់ខ្លួនឯងផងដែរ"),
 ("f1","three",.15,"ភាពឃោរឃៅនៃជីវិត ៣"),
 ("f2","three",1.0,"ដែលខ្ញុំចង់ឱ្យអ្នកដឹង"),
 ("g1","lazy",.4,"ប្រសិនបើអ្នកខ្ជិល"),
 ("g2","lazy",1.2,"នោះជាកំហុសរបស់អ្នក"),
 ("h1","sad",.4,"ប្រសិនបើអ្នកមិនសប្បាយចិត្ត"),
 ("h2","sad",1.2,"នោះជាកំហុសរបស់អ្នក"),
 ("i1","later",.4,"ប្រសិនបើអ្នកជាមនុស្សចូលចិត្តពន្យារពេល"),
 ("i2","later",1.6,"នោះគឺជាកំហុសរបស់អ្នក"),
 ("j1","climb",.3,"ការពិតគឺថា"),
 ("j2","climb",.5,"ទោះបីអ្នកមិនអាចគ្រប់គ្រងអ្វីៗគ្រប់យ៉ាងបានក៏ដោយ"),
 ("j3","climb",.9,"ក៏អ្នកនៅតែអាចជ្រើសរើសសកម្មភាពដែលអ្នកនឹងធ្វើបានដែរ"),
 ("j4","climb",0,"វាជាជម្រើសរបស់អ្នកខ្លួនឯងផ្ទាល់"),
]
LEAD, TAIL, CPS = 1.6, 5.0, 12.5
vt = os.path.join(ROOT, "tools/no-rescue/voice_times.json")
real = json.load(open(vt)) if os.path.exists(vt) else None
t, out = LEAD, []
for pid, sc, pause, text in P:
    if real: a, b = real[pid]
    else: a, b = t, t + .35 + len(text) / CPS
    out.append(dict(id=pid, scene=sc, start=round(a, 3), end=round(b, 3), text=text)); t = b + pause
total = round(out[-1]["end"] + TAIL, 2)
# a scene begins shortly before its first phrase, inside the pause
scenes = []
for i, p in enumerate(out):
    if i == 0: scenes.append(dict(id=p["scene"], start=0))
    elif p["scene"] != out[i-1]["scene"]:
        gap = p["start"] - out[i-1]["end"]; scenes.append(dict(id=p["scene"], start=round(p["start"] - min(.45, gap * .4), 3)))
for i, s in enumerate(scenes): s["end"] = scenes[i+1]["start"] if i + 1 < len(scenes) else total
json.dump(dict(estimated=real is None, total=total, scenes=scenes, phrases=out), open(os.path.join(ROOT, "src/videos/no-rescue/timing.json"), "w"), ensure_ascii=False, indent=1)
print("total", total, [(s["id"], round(s["end"] - s["start"], 1)) for s in scenes])
