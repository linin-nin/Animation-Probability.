"""Scene 6 soundtrack: emotional piano over soft rain. usage: python scene6_audio.py <dir with *v5.ogg samples> <out.wav> 90"""
from engine import *

# ── score: 72 bpm, 27 bars of 100 frames. The imagined life gets the dream theme at last in full, and is cut off in the middle of a phrase ──
B = 60 / 72
F, C7, Dm, Bb, FA, C, Gm, Am = (41, [53, 57, 60, 67]), (40, [55, 60, 64, 67]), (38, [53, 57, 62, 65]), (34, [53, 58, 62, 65]), (45, [53, 60, 65, 69]), (36, [52, 55, 60, 67]), (43, [55, 58, 62, 65]), (33, [52, 57, 60, 64])
BARS = [(Dm, 2, .34), (Bb, 2, .34), (Gm, 2, .34), (Am, 2, .34), (Bb, 4, .4),
        (F, 8, .5), (C7, 8, .54), (Dm, 8, .56), (Bb, 8, .62), (F, 8, .72), (C, 8, .74), (Dm, 8, .7), (Bb, 8, .72), (FA, 8, .74), (C, 8, .78), (F, 8, .8),   # up to 15.75, where it stops
        None, (Dm, 1, .26), (Bb, 2, .3), (Gm, 2, .32), (Dm, 2, .32), (Bb, 2, .34), (F, 4, .4), (Am, 4, .42), (Bb, 4, .42), (Gm, 2, .36), (Dm, 1, .28)]
CUT = 1574 / 30                                                                    # the freeze
for b, bar in enumerate(BARS):
    if not bar: continue
    (bass, ch), dens, lv = bar; t = b * 4 * B; full = dens == 8
    note(bass, t, 4 * B, lv * .85)
    if full and lv > .7: note(bass - 12, t, 4 * B, lv * .4)
    for i, k in enumerate({1: [1, 3], 2: [0, 2], 4: [0, 1, 2, 3], 8: [0, 1, 2, 3, 2, 3, 1, 2]}[dens]):
        n = max(dens, 2); at = t + (i + (.5 if dens in (1, 4) else 0)) * 4 * B / n
        if b == 15 and at >= CUT: continue
        note(ch[k], at, 4 * B * (1 - i / n), lv * (.46 + .08 * (i % 2 == 0)))
A4, Bb4, C5, D5, E5, F5, G5, A5, Bb5, C6, D6 = 69, 70, 72, 74, 76, 77, 79, 81, 82, 84, 86
MEL = [(0, 2, A4, 2, .3), (1, 1, D5, 1, .32), (1, 2, C5, 2, .32), (2, 1, Bb4, 1, .32), (2, 2, D5, 2, .34), (3, 0, C5, 2, .34), (3, 2, A4, 2, .3), (4, 1, D5, 1, .36), (4, 2, F5, 1, .4), (4, 3, G5, 1, .44),
       (5, 0, A5, 1.5, .56), (5, 1.5, G5, .5, .5), (5, 2, F5, 1, .54), (5, 3, C5, 1, .5), (6, 0, E5, 1.5, .56), (6, 1.5, F5, .5, .52), (6, 2, G5, 2, .6), (7, 0, A5, 1, .6), (7, 1, F5, 1, .56), (7, 2, D5, 1, .54), (7, 3, F5, 1, .58),
       (8, 0, Bb5, 2, .64), (8, 2, G5, 1, .6), (8, 3, A5, .5, .62), (8, 3.5, Bb5, .5, .66), (9, 0, C6, 1.5, .82), (9, 1.5, A5, .5, .7), (9, 2, F5, 1, .7), (9, 3, A5, 1, .74), (10, 0, G5, 1.5, .76), (10, 1.5, E5, .5, .66), (10, 2, C6, 2, .8),
       (11, 0, A5, 1, .74), (11, 1, F5, 1, .68), (11, 2, D5, 1, .64), (11, 3, F5, 1, .68), (12, 0, D6, 1.5, .8), (12, 1.5, C6, .5, .72), (12, 2, Bb5, 1, .72), (12, 3, G5, 1, .7), (13, 0, A5, 1, .76), (13, 1, C6, 1, .78), (13, 2, F5, 1, .7), (13, 3, A5, 1, .74),
       (14, 0, G5, 1, .76), (14, 1, C6, 1, .8), (14, 2, E5 + 12, 2, .84), (15, 0, F5 + 12, 1.5, .88), (15, 1.5, E5 + 12, .5, .76), (15, 2, C6, 1, .8),   # and nothing on beat 4
       (18, 2, D5, 2, .28), (19, 1, Bb4, 1, .3), (19, 2, D5, 2, .3), (20, 2, A4, 2, .28), (21, 1, D5, 1, .32), (21, 2, F5, 2, .34),
       (22, 1, C5, 1, .4), (22, 2, F5, 2, .44), (23, 0, E5, 2, .42), (23, 2, C5, 2, .38), (24, 1, D5, 1, .38), (24, 2, F5, 1, .4), (24, 3, G5, 1, .4), (25, 0, D5, 2, .36), (25, 2, Bb4, 2, .32), (26, 0, A4, 4, .28)]
for b, q, m, d, v in MEL:
    note(m, (b * 4 + q) * B, d * B + .45, v)
    if 9 <= b <= 15: note(m - 12, (b * 4 + q) * B + .008, d * B, v * .35)
# the freeze chokes everything that is still ringing
i0 = int(CUT * SR); L = int(.9 * SR); music[i0:i0 + L] *= np.exp(-np.arange(L) / SR * 9)[:, None]; j = int(17 * 4 * B * SR) - 200; music[i0 + L:j] = 0

# ── effects ──
def ding(f, g=.13):
    t = np.arange(int(1.3 * SR)) / SR
    for hz, d in ((1318.5, 0), (1760, .11)): add(fx, (np.sin(2 * np.pi * hz * t) + .25 * np.sin(4 * np.pi * hz * t)) * np.exp(-t * 5.5) * np.minimum(1, t / .003), T(f) + d, g)
def mouse(f, g=.12): click(f, g, 1700); click(f + 2.4, g * .6, 2100)
def breath(f, d, g, lo=300, hi=1600): n = noise(d); add(fx, band(n, lo, hi) * np.sin(np.linspace(0, np.pi, len(n))) ** 2, T(f), g)
def step(f, g=.07): thud(f, g, 86)
tt = np.arange(N) / SR
rain = np.interp(tt * 30, [0, 20, 150, 165, 240, 255, 430, 462, 1690, 1720, 2640, 2700], [0, 1, 1, 1.5, 1.5, 1, 1, 0, 0, 1, 1, 0])
for pan in (-.7, .7): r = band(rng.normal(size=N), 900, 6500) * .7 + band(rng.normal(size=N), 150, 900) * .5; add(fx, r * rain, 0, .05, pan)
for _ in range(420):                                                               # single drops on the sill and the pane
    f = rng.uniform(0, 2690)
    if np.interp(f / 30, tt[::4800], rain[::4800]) > .5: click(f, rng.uniform(.008, .03), rng.uniform(1100, 2900))
breath(352, 1.8, .04); breath(425, 1.1, .05, 400, 3000)
writing(446, 565, .045)
for f in range(452, 560, 14): rustle(f, .05, .25)
writing(572, 612, .06); writing(624, 654, .08, rate=(.1, .2)); writing(658, 669, .09, rate=(.2, .3))
mouse(708); n = noise(.7); q = np.arange(len(n)) / len(n); add(fx, band(n, 700, 5000) * np.sin(np.pi * q) ** 2 * q, T(716), .10)
ding(768)
thud(902, .10, 100)
for k in range(1, 5): thud(890 + 24 + 21 * k, .14, 92)
rustle(1000, .10, .8); thud(1044, .22, 70, .3); ding(1048, .05)
murmur = np.interp(tt * 30, [0, 1095, 1125, 1330, 1350, 1573, 1575], [0, 0, .6, .6, 1, 1, 0])
for hz in (220, 340, 520): am = np.interp(tt, np.arange(0, DUR + 1, .16), rng.uniform(0, 1, len(np.arange(0, DUR + 1, .16)))); add(fx, band(rng.normal(size=N), hz * .8, hz * 1.25) * am * murmur, 0, .035, rng.uniform(-.6, .6))
for f in range(1108, 1154, 11): step(f)
rustle(1172, .10, .3); thud(1172, .06, 120)
for f in range(1180, 1226, 11): step(f)
rustle(1244, .10, .3); thud(1244, .06, 120)
for f in range(1274, 1330, 11): step(f, .05)
for s in range(1330, 1574, 84):
    writing(s, min(s + 38, 1573), .06)
    if s + 46 < 1574: rustle(s + 44, .07, .3)
    for f in (s + 64, s + 74):
        if f < 1574: step(f, .06)
n = noise(1.5); add(fx, band(n, 60, 500) * np.exp(-np.arange(len(n)) / SR * 2.2), T(1574), .16)           # air going out of it
breath(1742, 1.4, .06)
rustle(2060, .04, .6); rustle(2156, .10, .8); thud(2210, .13, 105); breath(2330, 2, .045)
for f in list(range(1830, 2130, 30)): click(f, .028, 2300 if (f // 30) % 2 else 1950)
finish()
