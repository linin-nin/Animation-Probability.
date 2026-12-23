"""Scene 2 soundtrack: hope turning to sadness. usage: python scene2_audio.py <dir with *v5.ogg samples> <out.wav>"""
from engine import *

# ── score: starts as the Scene 1 theme in F major, loses notes with every "no", ends unresolved in D minor ──
B = 60 / 72
F, CE, Dm, Bb, FA, C, Gm, Am = (41, [53, 57, 60, 67]), (40, [55, 60, 64, 67]), (38, [53, 57, 62, 65]), (34, [53, 58, 62, 65]), (45, [53, 60, 65, 69]), (36, [52, 55, 60, 67]), (43, [55, 58, 62, 65]), (33, [52, 57, 60, 64])
#        chord, notes per bar, level
BARS = [(F, 4, .5), (CE, 4, .55), (Bb, 8, .62), (C, 8, .7), (FA, 8, .7), None, (Dm, 1, .42), (Gm, 4, .5), (Am, 2, .45), (Bb, 4, .5), (Gm, 8, .55), (Am, 8, .52), (Dm, 2, .42), (Bb, 2, .42), (Gm, 2, .4), (Dm, 2, .38), (Bb, 1, .38), (Dm, 1, .34)]
for b, bar in enumerate(BARS):
    if not bar: continue
    (bass, ch), dens, lv = bar; t = b * 4 * B
    note(bass, t, 4 * B, lv * .85)
    for i, k in enumerate({1: [1], 2: [0, 2], 4: [0, 1, 2, 3], 8: [0, 1, 2, 3, 2, 3, 1, 2]}[dens]):
        note(ch[k], t + (i + (.5 if dens in (1, 4) else 0)) * 4 * B / dens, 4 * B * (1 - i / dens), lv * (.46 + .08 * (i % 2 == 0)))
A4, Bb4, C5, D5, E5, F5, G5, A5 = 69, 70, 72, 74, 76, 77, 79, 81
MEL = [(0, 2, C5, 1, .42), (0, 3, F5, 1, .46), (1, 0, E5, 2, .5), (1, 2, C5, 1, .45), (1, 3, G5, 1, .5), (2, 0, A5, 1.5, .62), (2, 1.5, G5, .5, .54), (2, 2, F5, 1, .56), (2, 3, D5, 1, .52),
       (3, 0, E5, 1.5, .62), (3, 1.5, F5, .5, .56), (3, 2, G5, 2, .66), (4, 0, A5, 1, .66), (4, 1, G5, .5, .58), (4, 1.5, A5, .5, .6), (4, 2, Bb4 + 12, 1, .68), (4, 3, C5 + 12, 1, .72),
       # bar 5: the first no. The tune simply is not there; one low note
       (6, 2, A4, 2, .36), (7, 0, D5, 1, .42), (7, 1, F5, 1, .46), (7, 2, E5, 2, .42), (8, 1, C5, 1, .38), (8, 2, A4, 2, .38),
       (9, 2, D5, 1, .44), (9, 3, F5, 1, .5), (10, 0, G5, 1.5, .54), (10, 1.5, F5, .5, .48), (10, 2, D5, 2, .48), (11, 0, E5, 1.5, .48), (11, 1.5, D5, .5, .42), (11, 2, C5, 1, .42),
       (12, 1, A4, 1, .36), (12, 2, F5, 2, .42), (13, 0, D5, 2, .4), (13, 2, C5, 2, .36), (14, 0, Bb4, 2, .38), (14, 2, D5, 2, .38), (15, 0, C5, 1, .34), (15, 1, A4, 3, .36),
       (16, 0, A5, 1.5, .34), (16, 1.5, G5, .5, .3), (16, 2, F5, 1, .3), (16, 3, D5, 1, .3), (17, 1, E5, 3, .27)]
for b, q, m, d, v in MEL: note(m, (b * 4 + q) * B, d * B + .4, v)
note(38, T(560), 3.4, .5); note(26 + 12, T(827), 2.5, .42); note(33, T(1253), 3, .42)     # under each no

# ── effects ──
def ding(f, g=.13):      # THE notification sound: the same one returns with the good news in Scene 8
    t = np.arange(int(1.3 * SR)) / SR
    for hz, d in ((1318.5, 0), (1760, .11)): add(fx, (np.sin(2 * np.pi * hz * t) + .25 * np.sin(4 * np.pi * hz * t)) * np.exp(-t * 5.5) * np.minimum(1, t / .003), T(f) + d, g)
def mouse(f, g=.11): click(f, g, 1700); click(f + 2.4, g * .6, 2100)
def key(f, g): click(f, g * rng.uniform(.6, 1), rng.uniform(900, 1300)); add(fx, burst(.05, 700, 3000, .001, 9), T(f), g * .8)
def keys(a, b, g=.05, gap=(2.6, 5)):
    f = a
    while f < b: key(f, g); f += rng.uniform(*gap)
def whoosh(f, g=.13, d=.75):
    n = noise(d); q = np.linspace(0, 1, len(n)); add(fx, (band(n, 300, 1500) * (1 - q) + band(n, 1400, 6000) * q) * np.sin(np.pi * q ** .7) ** 2, T(f), g)
def breath(f, d, g, lo=300, hi=1600): n = noise(d); add(fx, band(n, lo, hi) * np.sin(np.linspace(0, np.pi, len(n))) ** 2, T(f), g)
for t0, hz, p in [(.2, 3100, -.4), (.65, 3500, -.4), (1.4, 2700, .5), (1.65, 2950, .5), (2.6, 3300, .3), (4.4, 3000, -.5), (4.65, 3350, -.5), (13.8, 2900, .4), (14.1, 3200, .4)]:   # morning birds
    t = np.arange(int(.16 * SR)) / SR; add(fx, np.sin(2 * np.pi * (hz * t + 700 * np.sin(np.pi * t / .16) * .016)) * np.sin(np.pi * t / .16) ** 2, t0, .03, p)
rustle(24, .05, .6); breath(52, 1.2, .05); rustle(90, .04, .4)
click(133, .06, 700); click(150, .08, 1100); keys(158, 212)
mouse(255); keys(264, 309, .06, (1.6, 3.4)); rustle(311, .05, .25); mouse(351, .13); whoosh(357)
for f in (18, 34, 48, 58, 66, 73, 79): key(400 + f, .11)
ding(492); mouse(552)
breath(712, .75, .06, 500, 2400); breath(735, .9, .05); keys(752, 774)
mouse(789, .13); whoosh(795, .12, .6); thud(827, .07, 70, .25)
rustle(903, .04, .5); breath(925, .8, .04); rustle(970, .06, .5); thud(994, .07, 150); mouse(1013, .13)
for i in range(18): rustle(1051 + (i + .75) * 112 / 17.6, .045, .2)                       # calendar pages
for f in (1056, 1075, 1093, 1112, 1131, 1150): thud(f, .06, 120, .1)                        # manuscripts land
keys(1051, 1160, .035); ding(1167)
for i in range(5): click(1190 + i * 9, .07, 900 - i * 90); thud(1190 + i * 9, .05, 110 - i * 8, .12)
mouse(1245)
for i in range(3): click(1404 + i * 12, .08, 1300 - i * 180)
for f in (1487, 1497, 1507): thud(f, .24, 120, .16); add(fx, burst(.1, 300, 2500, .001, 9), T(f), .1)   # OVERDUE
rustle(1521, .05, .4)
for f, h in ((1543, 4200), (1546, 3700), (1555, 4300), (1559, 3900), (1562, 4250)):         # two coins
    t = np.arange(int(.35 * SR)) / SR; add(fx, (np.sin(2 * np.pi * h * t) + .6 * np.sin(2 * np.pi * h * 1.47 * t)) * np.exp(-t * 17), T(f), .045)
click(1627, .10, 600); thud(1628, .09, 130); rustle(1645, .05, .6); thud(1667, .09, 78); breath(1672, 1.4, .045)
for f in range(1590, 1800, 30): click(f, .035, 2300 if (f // 30) % 2 else 2000)             # only the clock is left
tt = np.arange(N) / SR; night = np.interp(tt, [0, 29, 32, 58.5, 60], [0, 0, 1, 1, .6]); day = np.interp(tt, [0, 1, 26, 30], [1, 1, 1, 0])
add(fx, band(rng.normal(size=N), 120, 700) * (night + .5 * day), 0, .011)
finish()
