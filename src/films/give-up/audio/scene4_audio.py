"""Scene 4 soundtrack: one mechanical cell, over and over. usage: python scene4_audio.py <dir with *v5.ogg samples> <out.wav>"""
from engine import *

# ── score: 120 bpm, 60 frames a bar, 30 bars. The same eighth-note machine all the way; only what sits on it changes ──
E8 = .25
MAJ = [(48, 55, 64, 67), (45, 57, 64, 69), (41, 53, 60, 69), (43, 55, 62, 67)]   # C  Am F  G : Monday
MIN = [(45, 57, 60, 64), (41, 53, 60, 65), (50, 57, 62, 65), (40, 52, 59, 64)]   # Am F  Dm Em: every day after
CELL = [0, 2, 1, 3, 0, 2, 3, 1]
GONE = [(900, 975), (1155, 1230)]                                               # inside the drawer the machine is far away
def far(f): return any(a <= f < b for a, b in GONE)
for bar in range(30):
    f = bar * 60
    if f >= 1230: continue
    ch = (MAJ if f < 540 else MIN)[bar % 4]; lv = .5 if f < 540 else .46 if f < 720 else .54
    for i, c in enumerate(CELL):
        g = f + i * 7.5
        if g < 45: continue
        if g >= 1230: break
        v = lv * (.62 + .3 * (i % 4 == 0)) * (.3 if far(g) else 1)
        note(ch[c] + (12 if c else 0), T(g), .13, v, .10)                         # short, dry, all alike
        if i % 4 == 0: note(ch[0] - 12, T(g), .3, v * .9, .15)
        if 780 <= f and not far(g) and i % 2: note(ch[3] + 24, T(g), .08, v * .45, .1)
def line(ns, f0, v):                                                             # ns: (beat, midi, beats)
    for b, m, d in ns: note(m, T(f0 + b * 15), d * .5 + .1, v, .35)
line([(0, 76, 1), (1, 79, 1), (2, 84, 1.5), (4, 81, 1), (5, 79, 1), (6, 76, 1.5), (8, 77, 1), (9, 81, 1), (10, 84, 1.5), (12, 83, 1), (13, 79, 1), (14, 74, 1.5)], 120, .46)   # a little tune for the new job
line([(0, 76, 1), (1, 79, 1), (2, 84, 1.5), (4, 81, 1), (5, 79, 1), (6, 76, 1.5)], 420, .42)
line([(0, 76, 1), (1, 72, 1), (2, 69, 1.5), (8, 74, 1)], 540, .34)               # it is already losing notes
for f, ms in ((910, (72, 77)), (1166, (72, 77))):                                # the dream theme, muffled in the dark
    for i, m in enumerate(ms): note(m - 12, T(f + i * 26), 1.3, .34)
# after the years: nothing left but the clock and a few low notes
for f, ms, v in ((1230, (33, 52, 57), .34), (1350, (29, 48, 53), .32), (1470, (38, 53, 57), .32), (1575, (40, 52), .3), (1635, (33, 52, 57, 60), .38), (1695, (29, 53, 60), .34), (1755, (28, 52), .26)):
    for m in ms: note(m, T(f), 3.4, v)
for f, m in ((1650, 72), (1680, 71), (1710, 69)): note(m, T(f), 1.6, .3)

# ── effects ──
def beep(f, g):
    t = np.arange(int(.085 * SR)) / SR; add(fx, np.sign(np.sin(2 * np.pi * 1040 * t)) * .5 * np.minimum(1, t / .003) * np.minimum(1, (.085 - t) / .006) + .5 * np.sin(2 * np.pi * 2080 * t) * np.minimum(1, (.085 - t) / .006), T(f), g)
def alarm(a, b):
    for q in np.arange(a, b - 2, 15):
        for i in range(3):
            if q + i * 3.75 < b - 2: beep(q + i * 3.75, .05)
    thud(b, .2, 150, .1); click(b, .1, 900)
for a, b in ((12, 36), (720, 730)): alarm(a, b)
def scrub(a, b, per):
    for f in np.arange(a, b - per * .5, per): n = noise(per / 30 * .8); add(fx, band(n, 1800, 5200) * np.hanning(len(n)), T(f), .035)
scrub(107, 149, 3.3)
def bus(a, b, g=.10):
    L = int((b - a) / 30 * SR); q = np.arange(L) / SR; env = np.minimum(1, np.minimum(q / .06, (L / SR - q) / .06)).clip(0)
    e = sum(np.sin(2 * np.pi * h * 41 * q + .6 * np.sin(2 * np.pi * .7 * q)) / h for h in (1, 2, 3, 5)) * .35 + band(rng.normal(size=L), 60, 420) * .5
    add(fx, e * env, T(a), g)
bus(255, 315, .12); bus(315, 375); bus(525, 570); bus(750, 765)
n = noise(.7); add(fx, band(n, 2500, 8000) * np.exp(-np.arange(len(n)) / SR * 5), T(288), .06)      # air brakes
def typing(a, b, g=.045):
    f = a + 2
    while f < b - 1: click(f, g * rng.uniform(.6, 1.1), rng.uniform(1300, 2100)); f += rng.choice([3, 3, 3, 6, 4])
click(411, .13, 700); rise = np.arange(int(.5 * SR)) / SR; add(fx, np.sin(2 * np.pi * (330 + 220 * rise) * rise) * np.hanning(len(rise)), T(415), .04)
for a, b in ((433, 465), (465, 525), (735, 750), (975, 1065)): typing(a, b)
typing(1230, 1620, .018); typing(1620, 1710, .012)
rustle(54, .06, .5); rustle(165, .12, .35); rustle(690, .09, .5); thud(700, .16, 70, .2)
def step(f, g=.09): thud(f, g, 86)
for f in range(216, 255, 11): step(f)
for f in range(636, 682, 12): step(f, .1)
thud(672, .16, 100)
for f in (585, 615): click(f, .05, 1200); rustle(f + 2, .04, .2)
def ease(x): return x * x * (3 - 2 * x)
for f0, a, b, L in ((780, 5, 14, 120), (1065, 19, 28, 90)):                     # one flip per month
    q = np.linspace(0, 1, 4000); m = a + (b - a) * ease(q)
    for k in range(a, b): i = int(np.argmax(m >= k + .45)); fr = f0 + 8 + q[i] * (L - 34); rustle(fr, .10, .16); click(fr + 1, .04, 900)
tt = np.arange(N) / SR
hum = np.interp(tt, [0, 40.9, 41, 54, 59, 60], [0, 0, 1, 1, .3, 0]); add(fx, (np.sin(2 * np.pi * 120 * tt) * .5 + band(rng.normal(size=N), 200, 900) * .6) * hum, 0, .012)
air = np.zeros(N)
for a, b in GONE: air += np.interp(tt, [T(a), T(a) + .4, T(b) - .3, T(b)], [0, 1, 1, 0])
add(fx, band(rng.normal(size=N), 70, 340) * air, 0, .035)
for f in list(range(1230, 1620, 30)): click(f, .075 if 1470 <= f < 1530 else .035, 2300 if (f // 30) % 2 else 1900)
click(1566, .14, 700); d = np.arange(int(.6 * SR)) / SR; add(fx, np.sin(2 * np.pi * (420 * d - 260 * d * d)) * np.hanning(len(d)), T(1567), .04)   # screen dies
n = noise(.35); q = np.arange(len(n)) / SR; add(fx, band(n, 180, 1300) * np.sin(np.pi * q / .35), T(1582), .08)
for i in range(20):
    f = 1626 + 15 * i * 86 / 100 * 1.15
    if f < 1790: step(f, .10 * (1 - max(0, f - 1730) / 90))
for x0 in np.arange(-1950, 3000, 620):                                            # light banks go out behind him
    f = 1620 + 6 + (x0 + 160 + 330 - 60) / 9.2
    if 1626 < f < 1790: thud(f, .16, 60, .2); click(f, .09, 500)
finish()
