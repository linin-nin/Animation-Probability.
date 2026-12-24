"""Scene 5 soundtrack: soft, nostalgic piano. usage: python scene5_audio.py <dir with *v5.ogg samples> <out.wav> 90"""
from engine import *

# ── score: 72 bpm, 27 bars of 100 frames. Sparse while he cleans; the dream theme whole in the memory; then it stops where his story stops ──
B = 60 / 72
F, C7, Dm, Bb, FA, C, Gm, Am = (41, [53, 57, 60, 67]), (40, [55, 60, 64, 67]), (38, [53, 57, 62, 65]), (34, [53, 58, 62, 65]), (45, [53, 60, 65, 69]), (36, [52, 55, 60, 67]), (43, [55, 58, 62, 65]), (33, [52, 57, 60, 64])
BARS = [(F, 2, .34), (Am, 2, .34), (Bb, 2, .34), (Gm, 1, .3), (Dm, 1, .3), (Bb, 2, .34), (F, 2, .36), (C7, 4, .38), (Dm, 2, .38), (Bb, 2, .36),
        (F, 8, .56), (C7, 8, .6), (Dm, 8, .62), (Bb, 8, .66), (C, 8, .56),                        # the memory
        (Dm, 2, .4), (Gm, 2, .38), (Bb, 4, .4), (F, 4, .42), None, (Dm, 1, .3), (Bb, 1, .32), (F, 4, .42), (Am, 4, .4), (Dm, 2, .38), (Bb, 1, .34), (Gm, 1, .28)]
for b, bar in enumerate(BARS):
    if not bar: continue
    (bass, ch), dens, lv = bar; t = b * 4 * B
    note(bass, t, 4 * B, lv * .85)
    for i, k in enumerate({1: [1, 3], 2: [0, 2], 4: [0, 1, 2, 3], 8: [0, 1, 2, 3, 2, 3, 1, 2]}[dens]):
        n = max(dens, 2); note(ch[k], t + (i + (.5 if dens in (1, 4) else 0)) * 4 * B / n, 4 * B * (1 - i / n), lv * (.46 + .08 * (i % 2 == 0)))
A4, Bb4, C5, D5, E5, F5, G5, A5, C6 = 69, 70, 72, 74, 76, 77, 79, 81, 84
MEL = [(0, 2, C5, 2, .32), (1, 1, E5, 1, .32), (1, 2, C5, 2, .3), (2, 1, D5, 1, .32), (2, 2, F5, 2, .32), (3, 2, D5, 2, .26), (5, 2, D5, 1, .3), (5, 3, F5, 1, .32), (6, 0, C5, 2, .32), (6, 2, A4, 2, .3),
       (7, 2, C5, 1, .38), (7, 3, F5, 1, .42), (8, 0, E5, 2, .44), (8, 2, C5, 2, .38), (9, 1, D5, 1, .36), (9, 2, F5, 1.5, .38), (9, 3.5, G5, .5, .42),
       (10, 0, A5, 1.5, .62), (10, 1.5, G5, .5, .54), (10, 2, F5, 1, .56), (10, 3, C5, 1, .52), (11, 0, E5, 1.5, .6), (11, 1.5, F5, .5, .54), (11, 2, G5, 2, .62),
       (12, 0, A5, 1, .64), (12, 1, F5, 1, .58), (12, 2, D5, 1, .56), (12, 3, F5, 1, .6), (13, 0, Bb4 + 12, 2, .68), (13, 2, A5, 1, .64), (13, 3, C6, 1, .68), (14, 0, G5, 2, .58), (14, 2, E5, 1, .48), (14, 3, C5, 1, .42),
       (15, 1, A4, 1, .34), (15, 2, D5, 2, .36), (16, 1, D5, 1, .34), (16, 2, Bb4, 2, .32), (17, 1, D5, 1, .36), (17, 2, F5, 1, .38), (17, 3, G5, 1, .42),
       (18, 0, A5, 1.5, .48), (18, 1.5, G5, .5, .42),                                              # "And tomorrow, everything will change..." and nothing after
       (20, 2, D5, 2, .28), (21, 2, F5, 2, .28), (22, 1, C5, 1, .4), (22, 2, F5, 2, .42), (23, 0, E5, 2, .4), (23, 2, C5, 2, .34), (24, 0, D5, 2, .34), (24, 2, A4, 2, .3), (25, 1, Bb4, 3, .28), (26, 1, A4, 3, .22)]
for b, q, m, d, v in MEL: note(m, (b * 4 + q) * B, d * B + .45, v)

# ── effects ──
def sweep(f, g): n = noise(.55); q = np.arange(len(n)) / len(n); add(fx, band(n, 1400, 5200) * np.sin(np.pi * q) ** 1.4, T(f), g)
def wood(f, d, g):
    n = noise(d); q = np.linspace(0, 1, len(n)); w = np.interp(q, np.linspace(0, 1, 40), rng.uniform(.4, 1, 40)); add(fx, band(n, 110, 900) * w * np.sin(np.pi * q ** .8) ** .7, T(f), g)
def breath(f, d, g, lo=300, hi=1600): n = noise(d); add(fx, band(n, lo, hi) * np.sin(np.linspace(0, np.pi, len(n))) ** 2, T(f), g)
for k in range(8):                                                                # broom, one stroke per half swing
    f = -np.pi / 2 / .16 + k * np.pi / .16 + 6
    if 0 < f < 145: sweep(f, .06)
wood(166, 2.2, .10); rustle(170, .05, 1.2); thud(234, .14, 90)
for f in (176, 190, 204, 218): thud(f, .06, 84)
breath(246, 1.0, .035)
thud(434, .07, 120); wood(448, .4, .10); thud(459, .12, 100)                      # it sticks at first
wood(464, 1.7, .15); add(fx, burst(1.2, 700, 3200, .2, 3), T(472), .02)           # then gives
rustle(560, .08, .5); rustle(576, .08, .7); thud(632, .10, 100)
for a, b in ((650, 692), (702, 748)):                                             # palm across the cover
    for f in np.arange(a, b - 6, 11): n = noise(.42); add(fx, band(n, 500, 2600) * np.hanning(len(n)), T(f), .06)
breath(752, .7, .03, 500, 2400)
rustle(780, .13, .9); thud(816, .06, 110)
breath(975, 1.5, .04)                                                             # he stops
writing(1050, 1150, .04); writing(1160, 1185, .05); click(1287, .06, 1500); rustle(1272, .05, .3); writing(1400, 1498, .035)
rustle(1590, .07, .5)
for a, b in ((1650, 1672), (1678, 1698), (1704, 1726), (1738, 1772)): rustle(a + 2, .14, (b - a) / 30 * .9)
breath(2095, 1.6, .045)
writing(2235, 2370, .03)                                                          # young Alex, until the grey takes him
breath(2475, 2.2, .055)
tt = np.arange(N) / SR
day = np.interp(tt, [0, 1, 34, 35.5, 49.5, 51, 83, 88, 90], [0, 1, 1, .15, .15, 1, 1, .5, 0]); add(fx, band(rng.normal(size=N), 120, 700) * day, 0, .012)
for f in list(range(300, 440, 30)) + list(range(1890, 2140, 30)) + list(range(2460, 2640, 30)): click(f, .035, 2300 if (f // 30) % 2 else 1950)
finish()
