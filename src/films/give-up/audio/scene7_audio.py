"""Scene 7 soundtrack: a quiet morning that turns into the dream theme, and this time the phrase is finished. usage: python scene7_audio.py <dir with *v5.ogg samples> <out.wav> 90"""
from engine import *

# ── score: 72 bpm, 27 bars of 100 frames ──
B = 60 / 72
F, C7, Dm, Bb, FA, C, Gm = (41, [53, 57, 60, 67]), (40, [55, 60, 64, 67]), (38, [53, 57, 62, 65]), (34, [53, 58, 62, 65]), (45, [53, 60, 65, 69]), (36, [52, 55, 60, 67]), (43, [55, 58, 62, 65])
BARS = [(F, 1, .28), (Bb, 1, .3), (F, 2, .32), (Bb, 2, .34), (Gm, 2, .32), (F, 2, .38), (Dm, 2, .4), (Bb, 4, .4), (F, 4, .42), (C, 2, .34), (Dm, 2, .32),
        (Gm, 1, .28), (Bb, 1, .26), (C, 2, .34), (F, 4, .46), (C7, 4, .52),
        (F, 8, .54), (C7, 8, .56), (Dm, 8, .58), (Bb, 8, .62), (F, 8, .68), (C, 8, .7), (Dm, 8, .7), (Bb, 8, .74), (FA, 8, .78), (C, 8, .82), (F, 8, .84)]
for b, ((bass, ch), dens, lv) in enumerate(BARS):
    t = b * 4 * B; note(bass, t, 4 * B, lv * .85)
    if lv > .67: note(bass - 12, t, 4 * B, lv * .4)
    for i, k in enumerate({1: [1, 3], 2: [0, 2], 4: [0, 1, 2, 3], 8: [0, 1, 2, 3, 2, 3, 1, 2]}[dens]):
        if b == 26 and i > 3: continue                                             # the last bar just rings
        n = max(dens, 2); note(ch[k], t + (i + (.5 if dens in (1, 4) else 0)) * 4 * B / n, 4 * B * (1 - i / n), lv * (.46 + .08 * (i % 2 == 0)))
A4, Bb4, C5, D5, E5, F5, G5, A5, Bb5, C6, D6, E6, F6 = 69, 70, 72, 74, 76, 77, 79, 81, 82, 84, 86, 88, 89
MEL = [(1, 2, F5, 2, .28), (2, 1, C5, 1, .3), (2, 2, A5, 2, .32), (3, 1, D5, 1, .3), (3, 2, F5, 2, .34), (4, 1, Bb4, 1, .28), (4, 2, D5, 2, .32),
       (5, 0, A5, 1.5, .4), (5, 1.5, G5, .5, .36), (5, 2, F5, 1, .38), (5, 3, C5, 1, .36), (6, 0, F5, 2, .4), (6, 2, D5, 2, .38), (7, 1, D5, 1, .4), (7, 2, F5, 1, .42), (7, 3, G5, 1, .42), (8, 0, A5, 2, .44), (8, 2, C5, 2, .36),
       (9, 2, G5, 2, .3), (10, 0, A4, 1, .34), (10, 1, D5, 1, .34),                 # a few words, then nothing
       (12, 2, Bb4, 2, .24), (13, 1, C5, 1, .32), (13, 2, E5, 1, .36), (13, 3, G5, 1, .4), (14, 0, A5, 1.5, .5), (14, 1.5, G5, .5, .44), (14, 2, F5, 2, .48), (15, 0, E5, 1, .48), (15, 1, G5, 1, .52), (15, 2, Bb5, 1, .56), (15, 3, G5, 1, .54)]
TH = [(0, 0, A5, 1.5, .58), (0, 1.5, G5, .5, .5), (0, 2, F5, 1, .54), (0, 3, C5, 1, .5), (1, 0, E5, 1.5, .56), (1, 1.5, F5, .5, .52), (1, 2, G5, 2, .6), (2, 0, A5, 1, .6), (2, 1, F5, 1, .56), (2, 2, D5, 1, .54), (2, 3, F5, 1, .58),
      (3, 0, Bb5, 2, .64), (3, 2, G5, 1, .6), (3, 3, A5, .5, .62), (3, 3.5, Bb5, .5, .66), (4, 0, C6, 1.5, .76), (4, 1.5, A5, .5, .66), (4, 2, F5, 1, .66), (4, 3, A5, 1, .7), (5, 0, G5, 1.5, .72), (5, 1.5, E5, .5, .64), (5, 2, C6, 2, .76),
      (6, 0, A5, 1, .72), (6, 1, F5, 1, .66), (6, 2, D5, 1, .64), (6, 3, F5, 1, .68), (7, 0, D6, 1.5, .8), (7, 1.5, C6, .5, .72), (7, 2, Bb5, 1, .72), (7, 3, G5, 1, .7), (8, 0, A5, 1, .78), (8, 1, C6, 1, .8), (8, 2, F5, 1, .72), (8, 3, A5, 1, .76),
      (9, 0, G5, 1, .78), (9, 1, C6, 1, .82), (9, 2, E6, 2, .86), (10, 0, F6, 4, .9), (10, 1, C6, 3, .6), (10, 2, A5, 2, .55)]
for b, q, m, d, v in MEL + [(b + 16, q, m, d, v) for b, q, m, d, v in TH]:
    note(m, (b * 4 + q) * B, d * B + .45, v)
    if b >= 20: note(m - 12, (b * 4 + q) * B + .008, d * B, v * .35)

# ── effects ──
def beep(f, g):
    t = np.arange(int(.085 * SR)) / SR; e = np.minimum(1, (.085 - t) / .006); add(fx, np.sign(np.sin(2 * np.pi * 1040 * t)) * .5 * np.minimum(1, t / .003) * e + .5 * np.sin(2 * np.pi * 2080 * t) * e, T(f), g)
def alarm(a, b):
    for q in np.arange(a, b - 2, 15):
        for i in range(3):
            if q + i * 3.75 < b - 2: beep(q + i * 3.75, .035)
    thud(b, .16, 150, .1); click(b, .08, 900)
def breath(f, d, g, lo=300, hi=1600): n = noise(d); add(fx, band(n, lo, hi) * np.sin(np.linspace(0, np.pi, len(n))) ** 2, T(f), g)
def step(f, g=.07): thud(f, g, 86)
def bird(f, g, hz, pan):
    for k in range(int(rng.integers(2, 5))):
        d = rng.uniform(.06, .11); t = np.arange(int(d * SR)) / SR; h = hz * rng.uniform(.92, 1.1); add(fx, np.sin(2 * np.pi * (h * t + rng.uniform(-3500, 4500) * t * t)) * np.hanning(len(t)), T(f) + k * rng.uniform(.11, .16), g, pan)
for f in (36, 78, 112, 212, 268, 330, 405, 470, 512, 795, 868, 1395, 1500, 1540, 1622, 1690, 2170, 2212): bird(f, .022 if f > 780 else .034, rng.uniform(3000, 4300), rng.uniform(-.8, .8))
alarm(136, 176); alarm(1564, 1586)
rustle(216, .08, .8); breath(300, 1.4, .04); thud(294, .05, 80)
click(545, .06, 900); n = noise(1.5); q = np.arange(len(n)) / len(n); add(fx, band(n, 120, 900) * np.sin(np.pi * q) ** .7, T(554), .11); thud(600, .12, 90)    # the drawer
rustle(632, .10, .7); rustle(712, .10, .9); breath(716, .9, .035, 900, 5000); thud(692, .12, 100)
click(846, .10, 1100); thud(846, .05, 130)
click(1022, .06, 1500); writing(1052, 1096, .075)
for f in (1120, 1135, 1150): click(f, .045, 1300)
click(1180, .07, 900); rustle(1196, .03, 1.6); breath(1264, .9, .05); breath(1296, 1.1, .07, 250, 1300)
writing(1364, 1378, .09, rate=(.3, .4)); writing(1394, 1448, .085); writing(1482, 1556, .06)
writing(1608, 1658, .06); rustle(1668, .08, .3); thud(1676, .09, 110); thud(1682, .05, 80)
for f in range(1700, 1730, 10): step(f)
murm = np.zeros(N); a, b = int(T(1730) * SR), int(T(1792) * SR); murm[a:b] = np.hanning(b - a) ** .3; add(fx, band(rng.normal(size=N), 200, 900) * murm, 0, .014)
writing(1734, 1770, .055, rate=(.06, .1)); writing(1792, 1876, .06); rustle(1838, .06, .3)
W = [2, 1, 3, 1, 2, 4, 3, 1, 2, 2, 1, 3, 5, 2, 1, 2, 3, 1, 2, 3, 4, 1, 1, 2, 3, 2, 4, 5, 2, 3, 3]
for d in range(31): f = 1880 + (10 + d * 9 if d < 8 else 82 + (d - 8) * 3.1); writing(f, f + (7 if d < 8 else 4), .06 if d < 8 else .035, rate=(.05, .09))
writing(2052, 2060, .04); breath(2084, 1.1, .03, 200, 900); breath(2118, 1.2, .035, 200, 900); thud(2100, .10, 85); click(2086, .06, 1500); rustle(2184, .04, .5); writing(2222, 2240, .06)
writing(2242, 2272, .07); rustle(2272, .11, .35); writing(2282, 2306, .07); rustle(2306, .11, .3); writing(2315, 2330, .07); writing(2332, 2434, .045)
for f in range(2338, 2436, 12): rustle(f, .045, .22)
thud(2446, .12, 100)
writing(2462, 2502, .06); writing(2514, 2543, .08, rate=(.1, .2)); writing(2548, 2558, .09, rate=(.2, .3))
click(2628, .15, 1700); click(2630.4, .09, 2100); n = noise(1.1); q = np.arange(len(n)) / len(n); add(fx, band(n, 700, 5000) * np.sin(np.pi * q) ** 2 * q, T(2634), .13)
finish()
