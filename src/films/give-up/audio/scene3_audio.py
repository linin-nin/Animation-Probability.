"""Scene 3 soundtrack: slow, emotional piano. usage: python scene3_audio.py <dir with *v5.ogg samples> <out.wav>"""
from engine import *

# ── score: 18 bars, one per 100 frames. A short bright rise for the job, then the dream theme alone, unfinished ──
B = 60 / 72
F, CE, Dm, Bb, FA, C, Gm, Am = (41, [53, 57, 60, 67]), (40, [55, 60, 64, 67]), (38, [53, 57, 62, 65]), (34, [53, 58, 62, 65]), (45, [53, 60, 65, 69]), (36, [52, 55, 60, 67]), (43, [55, 58, 62, 65]), (33, [52, 57, 60, 64])
BARS = [(Dm, 2, .42), (Bb, 2, .44), (Gm, 4, .44), (Am, 4, .46), (Dm, 4, .46), (Bb, 4, .48), (Gm, 8, .46), (C, 4, .5), (C, 8, .58), (F, 8, .7), (Dm, 2, .42), (Bb, 4, .46), (F, 4, .5), (Dm, 2, .44), (Bb, 2, .46), (Gm, 2, .4), None, (Dm, 1, .3)]
for b, bar in enumerate(BARS):
    if not bar: continue
    (bass, ch), dens, lv = bar; t = b * 4 * B
    note(bass, t, 4 * B, lv * .85)
    for i, k in enumerate({1: [1], 2: [0, 2], 4: [0, 1, 2, 3], 8: [0, 1, 2, 3, 2, 3, 1, 2]}[dens]):
        note(ch[k], t + (i + (.5 if dens in (1, 4) else 0)) * 4 * B / dens, 4 * B * (1 - i / dens), lv * (.46 + .08 * (i % 2 == 0)))
A4, Bb4, C5, D5, E5, F5, G5, A5 = 69, 70, 72, 74, 76, 77, 79, 81
MEL = [(0, 2, A4, 2, .36), (1, 0, D5, 2, .4), (1, 2, C5, 2, .36), (2, 1, Bb4, 1, .36), (2, 2, D5, 2, .4), (3, 0, C5, 1.5, .4), (3, 1.5, A4, 2.5, .36),
       (4, 0, F5, 1.5, .44), (4, 1.5, E5, .5, .38), (4, 2, D5, 2, .42), (5, 0, D5, 1, .42), (5, 1, F5, 3, .44), (6, 0, G5, 1.5, .44), (6, 1.5, F5, .5, .4), (6, 2, D5, 2, .42),
       (7, 2.5, E5, .5, .46), (7, 3, G5, 1, .5), (8, 0, G5, 1, .56), (8, 1, A5, 1, .6), (8, 2, C5 + 12, 2, .7), (9, 0, A5, .75, .74), (9, .75, C5 + 12, .75, .74), (9, 1.5, A5, .5, .68), (9, 2, F5, 1, .6),
       (10, 0, F5, 2, .42), (10, 2, D5, 2, .38),
       # the Scene 1 theme, slower and alone, as he turns back to page one and looks at the cover
       (11, 1, C5, 1, .42), (11, 2, F5, 1.5, .46), (11, 3.5, E5, 1, .42), (12, 1, C5, 1, .42), (12, 2, F5, 1, .46), (12, 3, A5, 1.4, .52), (13, .5, G5, 1, .44), (13, 1.5, E5, 1, .4), (13, 2.5, D5, 1.5, .4),
       (14, .5, Bb4, 1, .38), (14, 1.5, D5, 1, .42), (14, 2.5, F5, 1.5, .44), (15, .5, D5, 1, .36), (15, 1.5, C5, 1, .34), (15, 2.5, Bb4, 1.5, .32),
       (17, 1, C5, 1, .3), (17, 2, F5, 2, .3)]
for b, q, m, d, v in MEL: note(m, (b * 4 + q) * B, d * B + .45, v)

# ── effects ──
def ding(f, g=.13):
    t = np.arange(int(1.3 * SR)) / SR
    for hz, d in ((1318.5, 0), (1760, .11)): add(fx, (np.sin(2 * np.pi * hz * t) + .25 * np.sin(4 * np.pi * hz * t)) * np.exp(-t * 5.5) * np.minimum(1, t / .003), T(f) + d, g)
def mouse(f, g=.12): click(f, g, 1700); click(f + 2.4, g * .6, 2100)
def breath(f, d, g, lo=300, hi=1600): n = noise(d); add(fx, band(n, lo, hi) * np.sin(np.linspace(0, np.pi, len(n))) ** 2, T(f), g)
def wood(f, d, g):     # drawer sliding on its runners
    n = noise(d); q = np.linspace(0, 1, len(n)); w = np.interp(q, np.linspace(0, 1, 40), rng.uniform(.55, 1, 40)); add(fx, band(n, 110, 900) * w * np.sin(np.pi * q ** .8) ** .7, T(f), g)
def step(f, g=.09): thud(f, g, 86)
for a, b in ((8, 30), (40, 62), (72, 98)):                                                    # scroll wheel
    for f in np.arange(95 + a, 95 + b, 3.2): click(f, .03, 2400)
mouse(237); breath(440, 1.2, .03); breath(520, 1.3, .035); mouse(647, .15); thud(650, .05, 90)
for i in range(7): rustle(676 + (i + .6) * 86 / 7, .09, .3); click(676 + (i + .5) * 86 / 7, .035, 900)
ding(772); mouse(797)
n = noise(.4); q = np.arange(len(n)) / SR; add(fx, band(n, 180, 1300) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 46 * q))) * np.sin(np.pi * q / .4), T(908), .10)
for f in (952, 970, 988): thud(f, .15, 92)                                                    # three jumps land
breath(1015, 1.4, .03); rustle(1072, .07, .4)
for f in (1130, 1154, 1177): rustle(f, .15, .45)
rustle(1312, .08, .5); thud(1346, .14, 105); add(fx, burst(.12, 200, 1800, .002, 8), T(1346), .06)
wood(1367, .85, .13); rustle(1408, .06, .4); thud(1427, .13, 100)
for i in range(3): rustle(1461 + i * 4, .05, .25)
click(1507, .08, 1500); rustle(1509, .09, .4); rustle(1574, .08, .6); rustle(1602, .05, .4)
wood(1647, 1.15, .13); thud(1683, .42, 68, .32); add(fx, burst(.22, 90, 900, .002, 9), T(1683), .14)   # shut. The music has already stopped
def walked(f): w = np.clip((f - 60) / 110, 0, 1); return 640 * w * w * (1.6 - .6 * w)
for d in (90, 270, 450): step(1688 + next(f for f in np.arange(60, 170, .25) if walked(f) >= d), .08)
tt = np.arange(N) / SR; night = np.interp(tt, [0, 1, 22, 25, 34, 56, 58, 60], [0, 1, 1, .2, .2, .5, 1, 0])
add(fx, band(rng.normal(size=N), 120, 700) * night, 0, .011)
for f in list(range(10, 95, 30)) + list(range(1690, 1790, 30)): click(f, .032, 2300 if (f // 30) % 2 else 2000)
finish()
