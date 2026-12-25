"""Scene 8 soundtrack: the letter, the dream theme in full with strings under it, and the end titles. usage: python scene8_audio.py <dir with *v5.ogg samples> <out.wav> 73.334"""
from engine import *

# ── score: 72 bpm, 22 bars of 100 frames ──
B = 60 / 72
F, C7, Dm, Bb, FA, C, Gm = (41, [53, 57, 60, 67]), (40, [55, 60, 64, 67]), (38, [53, 57, 62, 65]), (34, [53, 58, 62, 65]), (45, [53, 60, 65, 69]), (36, [52, 55, 60, 67]), (43, [55, 58, 62, 65])
BARS = [(F, 1, .28), (Dm, 1, .28), (Bb, 2, .32), (Gm, 1, .28), (C, 4, .4), (Bb, 4, .46), (C7, 8, .5),
        (F, 4, .54), (C7, 8, .56), (Dm, 8, .6), (Bb, 8, .66), (F, 8, .72), (C, 8, .72), (Dm, 8, .72), (Bb, 8, .78), (FA, 8, .82), (C, 8, .84), (F, 8, .84),
        (Dm, 2, .36), (Bb, 2, .38), (C, 2, .38), (F, 2, .42)]
for b, ((bass, ch), dens, lv) in enumerate(BARS):
    t = b * 4 * B; note(bass, t, 4 * B, lv * .85)
    if lv > .67: note(bass - 12, t, 4 * B, lv * .4)
    for i, k in enumerate({1: [1, 3], 2: [0, 2], 4: [0, 1, 2, 3], 8: [0, 1, 2, 3, 2, 3, 1, 2]}[dens]):
        if b == 17 and i > 4: continue
        n = max(dens, 2); note(ch[k], t + (i + (.5 if dens in (1, 4) else 0)) * 4 * B / n, 4 * B * (1 - i / n), lv * (.46 + .08 * (i % 2 == 0)))
A4, Bb4, C5, D5, E5, F5, G5, A5, Bb5, C6, D6, E6, F6 = 69, 70, 72, 74, 76, 77, 79, 81, 82, 84, 86, 88, 89
MEL = [(2, 1, D5, 1, .3), (2, 2, F5, 2, .32), (3, 2, D5, 2, .26), (4, 0, E5, 1, .36), (4, 1, G5, 1, .4), (4, 2, C6, 2, .46), (5, 0, Bb5, 1, .46), (5, 1, A5, 1, .46), (5, 2, F5, 2, .48), (6, 0, G5, 1, .48), (6, 1, Bb5, 1, .5), (6, 2, G5, 1, .5), (6, 3, E5, 1, .48),
       (18, 0, A5, 1.5, .4), (18, 1.5, G5, .5, .36), (18, 2, F5, 1, .38), (18, 3, C5, 1, .36), (19, 0, D5, 2, .38), (19, 2, F5, 2, .4), (20, 0, E5, 1.5, .4), (20, 1.5, F5, .5, .38), (20, 2, G5, 2, .42), (21, 0, F5, 4, .46), (21, 1, A5, 3, .32), (21, 2, C6, 2, .28)]
TH = [(0, 0, A5, 1.5, .58), (0, 1.5, G5, .5, .5), (0, 2, F5, 1, .54), (0, 3, C5, 1, .5), (1, 0, E5, 1.5, .56), (1, 1.5, F5, .5, .52), (1, 2, G5, 2, .6), (2, 0, A5, 1, .6), (2, 1, F5, 1, .56), (2, 2, D5, 1, .54), (2, 3, F5, 1, .58),
      (3, 0, Bb5, 2, .64), (3, 2, G5, 1, .6), (3, 3, A5, .5, .62), (3, 3.5, Bb5, .5, .66), (4, 0, C6, 1.5, .76), (4, 1.5, A5, .5, .66), (4, 2, F5, 1, .66), (4, 3, A5, 1, .7), (5, 0, G5, 1.5, .72), (5, 1.5, E5, .5, .64), (5, 2, C6, 2, .76),
      (6, 0, A5, 1, .72), (6, 1, F5, 1, .66), (6, 2, D5, 1, .64), (6, 3, F5, 1, .68), (7, 0, D6, 1.5, .8), (7, 1.5, C6, .5, .72), (7, 2, Bb5, 1, .72), (7, 3, G5, 1, .7), (8, 0, A5, 1, .78), (8, 1, C6, 1, .8), (8, 2, F5, 1, .72), (8, 3, A5, 1, .76),
      (9, 0, G5, 1, .78), (9, 1, C6, 1, .82), (9, 2, E6, 2, .86), (10, 0, F6, 4, .9), (10, 1, C6, 3, .6), (10, 2, A5, 2, .55)]
for b, q, m, d, v in MEL + [(b + 7, q, m, d, v) for b, q, m, d, v in TH]:
    note(m, (b * 4 + q) * B, d * B + .45, v)
    if 11 <= b <= 17: note(m - 12, (b * 4 + q) * B + .008, d * B, v * .35)
# strings: soft detuned saws, low-passed, one chord a bar, swelling with the story
def strings(ms, t, d, g):
    n = int((d + .9) * SR); q = np.arange(n) / SR; env = np.minimum(1, q / .7) * np.minimum(1, (d + .9 - q) / .9)
    for j, m in enumerate(ms):
        hz = 440 * 2 ** ((m - 69) / 12); x = np.zeros(n)
        for det in (-.0028, 0, .0031):
            ph = 2 * np.pi * hz * (1 + det) * q + .05 * np.sin(2 * np.pi * 5.1 * q + j + det * 900)
            for h in range(1, 9): x += np.sin(h * ph + det * 700) / h / (1 + (h * hz / 1100) ** 2)
        add(music, x * env, t, g / len(ms), (-.5, .5, -.2, .25)[j % 4])
for b in range(4, 22):
    (bass, ch), _, lv = BARS[b]; strings([bass + 12] + ch[:3], b * 4 * B, 4 * B, .05 if b < 7 else .05 + .11 * (lv - .5) / .34 if b < 18 else .055)

# ── effects ──
def breath(f, d, g, lo=300, hi=1600): n = noise(d); add(fx, band(n, lo, hi) * np.sin(np.linspace(0, np.pi, len(n))) ** 2, T(f), g)
def step(f, g=.07): thud(f, g, 86)
def bird(f, g, hz, pan):
    for k in range(int(rng.integers(2, 5))):
        d = rng.uniform(.06, .11); t = np.arange(int(d * SR)) / SR; h = hz * rng.uniform(.92, 1.1); add(fx, np.sin(2 * np.pi * (h * t + rng.uniform(-3500, 4500) * t * t)) * np.hanning(len(t)), T(f) + k * rng.uniform(.11, .16), g, pan)
def ding(f, g=.13):
    t = np.arange(int(1.3 * SR)) / SR
    for hz, d in ((1318.5, 0), (1760, .11)): add(fx, (np.sin(2 * np.pi * hz * t) + .25 * np.sin(4 * np.pi * hz * t)) * np.exp(-t * 5.5) * np.minimum(1, t / .003), T(f) + d, g)
def buzz(f, g): t = np.arange(int(.38 * SR)) / SR; add(fx, np.sign(np.sin(2 * np.pi * 155 * t)) * np.hanning(len(t)) ** .3, T(f), g)
def typing(a, b, g):
    f = a + 2
    while f < b - 1: click(f, g * rng.uniform(.6, 1.1), rng.uniform(1300, 2100)); f += rng.choice([3, 3, 3, 6, 4])
tt = np.arange(N) / SR
hum = np.interp(tt * 30, [0, 20, 320, 390, 640, 685], [0, 1, 1, .5, .6, 0]); add(fx, band(rng.normal(size=N), 200, 900) * hum, 0, .012); typing(4, 62, .045); typing(70, 660, .010)
buzz(56, .035); buzz(70, .035); ding(57); click(176, .08, 1500); rustle(100, .03, .3)
breath(484, .7, .06, 500, 3000); breath(566, 1.4, .035); thud(646, .03, 90); thud(654, .03, 90)
murmur = np.interp(tt * 30, [0, 670, 720, 1120, 1150], [0, 0, 1, 1, 0])
for hz in (220, 340, 520): am = np.interp(tt, np.arange(0, DUR + 1, .16), rng.uniform(0, 1, len(np.arange(0, DUR + 1, .16)))); add(fx, band(rng.normal(size=N), hz * .8, hz * 1.25) * am * murmur, 0, .022, rng.uniform(-.6, .6))
for f in list(range(794, 866, 11)) + [900, 910]: step(f)
rustle(940, .10, .3); thud(941, .05, 130); rustle(1030, .04, .5)
for f in range(1134, 1182, 11): step(f)
thud(1202, .07, 105); thud(1230, .10, 120); rustle(1256, .10, .8); thud(1286, .06, 100)
writing(1338, 1354, .10, rate=(.3, .4)); writing(1372, 1434, .085); writing(1532, 1770, .045)
for f in (1140, 1225, 1500, 1580, 1618, 1664, 1702): bird(f, .022, rng.uniform(3000, 4300), rng.uniform(-.8, .8))
finish()
