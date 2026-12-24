"""Scene 4 soundtrack: one mechanical cell, over and over. usage: python scene4_audio.py <dir with *v5.ogg samples> <out.wav> 90"""
from engine import *

# ── score: 120 bpm, 60 frames a bar, 45 bars. The same eighth-note machine all the way; only what sits on it changes ──
E8 = .25
MAJ = [(48, 55, 64, 67), (45, 57, 64, 69), (41, 53, 60, 69), (43, 55, 62, 67)]   # C  Am F  G : Monday
MIN = [(45, 57, 60, 64), (41, 53, 60, 65), (50, 57, 62, 65), (40, 52, 59, 64)]   # Am F  Dm Em: every day after
CELL = [0, 2, 1, 3, 0, 2, 3, 1]
GONE = [(1650, 1755), (1980, 2070)]                                               # inside the drawer the machine is far away
def far(f): return any(a <= f < b for a, b in GONE)
for bar in range(45):
    f = bar * 60
    if f < 60 or f >= 2130: continue
    ch = (MAJ if f < 690 else MIN)[bar % 4]; lv = .5 if f < 690 else .46 if f < 1170 else .52 if f < 1470 else .56
    for i, c in enumerate(CELL):
        g = f + i * 7.5
        if g >= 2130: break
        v = lv * (.62 + .3 * (i % 4 == 0)) * (.3 if far(g) else 1)
        note(ch[c] + (12 if c else 0), T(g), .13, v, .10)                         # short, dry, all alike
        if i % 4 == 0: note(ch[0] - 12, T(g), .3, v * .9, .15)
        if 1470 <= f and not far(g) and i % 2: note(ch[3] + 24, T(g), .08, v * .45, .1)
def line(ns, f0, v):                                                             # ns: (beat, midi, beats)
    for b, m, d in ns: note(m, T(f0 + b * 15), d * .5 + .1, v, .35)
line([(0, 76, 1), (1, 79, 1), (2, 84, 1.5), (4, 81, 1), (5, 79, 1), (6, 76, 1.5), (8, 77, 1), (9, 81, 1), (10, 84, 1.5), (12, 83, 1), (13, 79, 1), (14, 74, 1.5)], 180, .46)   # a little tune for the new job
line([(0, 76, 1), (1, 79, 1), (2, 84, 1.5), (4, 81, 1), (5, 79, 1), (6, 76, 1.5)], 480, .42)
line([(0, 76, 1), (1, 72, 1), (2, 69, 1.5), (8, 74, 1), (9, 72, 1), (10, 69, 1.5)], 840, .34)   # it is already losing notes
line([(0, 76, 1), (1, 72, 1), (8, 74, 1)], 1200, .3)
for f, ms in ((1662, (72, 77, 81)), (1996, (72, 77))):                           # the dream theme, muffled in the dark
    for i, m in enumerate(ms): note(m - 12, T(f + i * 26), 1.3, .34)
# after the years: nothing left but the clock and a few low notes
for f, ms, v in ((2130, (33, 52, 57), .34), (2250, (29, 48, 53), .32), (2370, (38, 53, 57), .32), (2475, (40, 52), .3), (2535, (33, 52, 57, 60), .38), (2595, (29, 53, 60), .34), (2655, (28, 52), .26)):
    for m in ms: note(m, T(f), 3.4, v)
for f, m in ((2550, 72), (2580, 71), (2610, 69)): note(m, T(f), 1.6, .3)

# ── effects ──
def beep(f, g):
    t = np.arange(int(.085 * SR)) / SR; add(fx, np.sign(np.sin(2 * np.pi * 1040 * t)) * .5 * np.minimum(1, t / .003) * np.minimum(1, (.085 - t) / .006) + .5 * np.sin(2 * np.pi * 2080 * t) * np.minimum(1, (.085 - t) / .006), T(f), g)
def alarm(a, b):
    for q in np.arange(a, b - 2, 15):
        for i in range(3):
            if q + i * 3.75 < b - 2: beep(q + i * 3.75, .05)
    thud(b, .2, 150, .1); click(b, .1, 900)
for a, b in ((24, 52), (690, 726), (1170, 1192), (1410, 1420), (1440, 1450), (2070, 2080)): alarm(a, b)
def scrub(a, b, per):
    for f in np.arange(a, b - per * .5, per): n = noise(per / 30 * .8); add(fx, band(n, 1800, 5200) * np.hanning(len(n)), T(f), .035)
scrub(152, 224, 3.3); scrub(1231, 1259, 4.6); scrub(2085, 2099, 6)
def bus(a, b, g=.10):
    L = int((b - a) / 30 * SR); q = np.arange(L) / SR; env = np.minimum(1, np.minimum(q / .06, (L / SR - q) / .06)).clip(0)
    e = sum(np.sin(2 * np.pi * h * 41 * q + .6 * np.sin(2 * np.pi * .7 * q)) / h for h in (1, 2, 3, 5)) * .35 + band(rng.normal(size=L), 60, 420) * .5
    add(fx, e * env, T(a), g)
bus(360, 420, .12); bus(420, 510); bus(840, 900); bus(1260, 1290); bus(1350, 1380); bus(2100, 2115)
n = noise(.7); add(fx, band(n, 2500, 8000) * np.exp(-np.arange(len(n)) / SR * 5), T(393), .06)      # air brakes
def typing(a, b, g=.045):
    f = a + 2
    while f < b - 1: click(f, g * rng.uniform(.6, 1.1), rng.uniform(1300, 2100)); f += rng.choice([3, 3, 3, 6, 4])
click(546, .13, 700); rise = np.arange(int(.5 * SR)) / SR; add(fx, np.sin(2 * np.pi * (330 + 220 * rise) * rise) * np.hanning(len(rise)), T(550), .04)
for a, b in ((568, 600), (600, 690), (900, 960), (1035, 1080), (1290, 1320), (1320, 1350), (1425, 1440), (1455, 1470), (1755, 1860), (2115, 2130)): typing(a, b)
typing(2130, 2520, .018); typing(2520, 2610, .012)
rustle(60 + 14, .06, .5); rustle(255, .12, .35); rustle(735 + 10, .06, .6); rustle(810, .1, .3); rustle(1204, .06, .4); rustle(1080 + 60, .09, .5); thud(1080 + 70, .16, 70, .2)
def step(f, g=.09): thud(f, g, 86)
for f in range(306, 360, 11): step(f)
for f in range(1086, 1132, 12): step(f, .1)
thud(1122, .16, 100)
for f in (975, 1005): click(f, .05, 1200); rustle(f + 2, .04, .2)
def ease(x): return x * x * (3 - 2 * x)
for f0, a, b, L in ((1470, 5, 13, 180), (1860, 18, 28, 120)):                     # one flip per month
    q = np.linspace(0, 1, 4000); m = a + (b - a) * ease(q)
    for k in range(a, b): i = int(np.argmax(m >= k + .45)); fr = f0 + 8 + q[i] * (L - 34); rustle(fr, .10, .16); click(fr + 1, .04, 900)
tt = np.arange(N) / SR
hum = np.interp(tt, [0, 70.9, 71, 84, 89, 90], [0, 0, 1, 1, .3, 0]); add(fx, (np.sin(2 * np.pi * 120 * tt) * .5 + band(rng.normal(size=N), 200, 900) * .6) * hum, 0, .012)
air = np.zeros(N)
for a, b in GONE: air += np.interp(tt, [T(a), T(a) + .4, T(b) - .3, T(b)], [0, 1, 1, 0])
add(fx, band(rng.normal(size=N), 70, 340) * air, 0, .035)
for f in list(range(2130, 2520, 30)): click(f, .075 if 2370 <= f < 2430 else .035, 2300 if (f // 30) % 2 else 1900)
click(2466, .14, 700); d = np.arange(int(.6 * SR)) / SR; add(fx, np.sin(2 * np.pi * (420 * d - 260 * d * d)) * np.hanning(len(d)), T(2467), .04)   # screen dies
n = noise(.35); q = np.arange(len(n)) / SR; add(fx, band(n, 180, 1300) * np.sin(np.pi * q / .35), T(2482), .08)
for i in range(20):
    f = 2526 + 15 * i * 86 / 100 * 1.15
    if f < 2690: step(f, .10 * (1 - max(0, f - 2630) / 90))
for x0 in np.arange(-1950, 3000, 620):                                            # light banks go out behind him
    f = 2520 + 6 + (x0 + 160 + 330 - 60) / 9.2
    if 2526 < f < 2690: thud(f, .16, 60, .2); click(f, .09, 500)
finish()
