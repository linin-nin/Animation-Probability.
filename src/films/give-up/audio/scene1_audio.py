"""Scene 1 soundtrack. usage: python scene1_audio.py <dir with *v5.ogg samples> <out.wav>"""
from engine import *

# ── score: F major, 72 bpm, 18 bars = 60 s, one bar per 100 frames ──
B = 60 / 72
#        bass, chord tones for the broken figure, density (notes per bar)
F, CE, Dm, Bb, FA, C, Gm = (41, [53, 57, 60, 67]), (40, [55, 60, 64, 67]), (38, [53, 57, 60, 65]), (34, [53, 58, 62, 65]), (45, [53, 60, 65, 69]), (36, [52, 55, 60, 67]), (43, [53, 58, 62, 65])
BARS = [(F, 2), (CE, 2), (Dm, 4), (Bb, 4), (FA, 4), (Bb, 8), (C, 8), (Dm, 8), (Bb, 8), (C, 8), (F, 8), (CE, 8), (Dm, 8), (Bb, 4), (FA, 4), (Gm, 4), (Bb, 2), (F, 2)]
for b, ((bass, ch), dens) in enumerate(BARS):
    t = b * 4 * B; lift = {2: .55, 4: .62, 8: .72}[dens]
    note(bass, t, 4 * B, lift * 0.85)
    if dens == 8: note(bass + 12, t + 2 * B, 2 * B, lift * 0.45)
    seq = {2: [0, 2], 4: [0, 1, 2, 3], 8: [0, 1, 2, 3, 2, 3, 1, 2]}[dens]
    for i, k in enumerate(seq):
        if b == 17 and i: continue
        note(ch[k], t + (i + (0.5 if dens == 4 else 0)) * 4 * B / dens, 4 * B * (1 - i / dens), lift * (0.42 + 0.08 * (i % 2 == 0)))
# "the dream" theme: (bar, beat, midi, beats, level). It comes back in later scenes.
A, Bn, C5, D5, E5, F5, G5, A5 = 69, 70, 72, 74, 76, 77, 79, 81
MEL = [(0, 2, C5, 1, .5), (0, 3, F5, 1, .5), (1, 0, E5, 2, .55), (1, 2, C5, 2, .45),
       (2, 1, A, 1, .45), (2, 2, C5, 1, .5), (2, 3, D5, 1, .52), (3, 0, D5, 2.5, .55), (3, 3, C5, 1, .45), (4, 0, C5, 2, .52), (4, 2, F5, 1, .55), (4, 3, G5, 1, .6),
       (5, 0, A5, 1.5, .72), (5, 1.5, G5, .5, .6), (5, 2, F5, 1, .65), (5, 3, D5, 1, .6), (6, 0, E5, 1.5, .68), (6, 1.5, F5, .5, .6), (6, 2, G5, 2, .7),
       (7, 0, A5, 1, .68), (7, 1, F5, 1, .6), (7, 2, D5, 1, .58), (7, 3, F5, 1, .6), (8, 0, D5, 1.5, .62), (8, 1.5, F5, .5, .58), (8, 2, Bn + 12, 2, .7), (9, 0, A5, 1, .66), (9, 1, G5, 2, .66), (9, 3, E5, 1, .6),
       (10, 0, C5, 1, .7), (10, 1, F5, 1, .74), (10, 2, A5, 2, .82), (11, 0, G5, 1.5, .76), (11, 1.5, E5, .5, .64), (11, 2, C5 + 12, 2, .8), (12, 0, A5, 1.5, .74), (12, 1.5, G5, .5, .62), (12, 2, F5, 1, .66), (12, 3, A5, 1, .66),
       (13, 0, D5, 1, .56), (13, 1, F5, 1, .58), (13, 2, Bn + 12, 2, .6), (14, 0, A5, 2, .55), (14, 2, F5, 1, .48), (14, 3, C5, 1, .46), (15, 0, D5, 2, .47), (15, 2, Bn, 2, .42), (16, 0, D5, 2, .42), (16, 2, C5, 2, .38), (17, 0, A, 4, .38), (17, 1, C5, 3, .34), (17, 2, F5, 2, .36)]
for b, q, m, d, v in MEL:
    note(m, (b * 4 + q) * B, d * B + 0.35, v)
    if 10 <= b <= 12: note(m - 12, (b * 4 + q) * B + 0.008, d * B, v * 0.4)

# ── effects ──
click(320, .05); rustle(318, .04, .2)
writing(352, 408, .07); writing(420, 476, .07); writing(492, 648, .035)
writing(652, 682, .06); writing(692, 716, .06); writing(725, 752, .06); rustle(681, .16, .42); rustle(715, .16, .4)
writing(758, 838, .07); writing(844, 886, .08); writing(896, 932, .1, 900, 4200, (.1, .16)); writing(944, 976, .085)
rustle(1000, .11, .6); rustle(1092, .07)
n = noise(.45); q = np.arange(len(n)) / SR; add(fx, band(n, 180, 1300) * (0.6 + .4 * np.sign(np.sin(2 * np.pi * 46 * q))) * np.sin(np.pi * q / .45), T(1093), .10)     # chair scrape
def walked(f):   # mirrors `walked` in Scene1.tsx, so footsteps land on foot contacts
    k = np.clip((f - 38) / 96, 0, 1); w = k * k / .24 if k < .12 else 1 - (1 - k) ** 2 / .24 if k > .88 else k - .06; return np.clip(w / .88, 0, 1) * 842
for d in (90, 270, 450, 630, 810): thud(1090 + next(f for f in np.arange(38, 134, .25) if walked(f) >= d), .13, 88)
thud(1278, .08, 84); thud(1293, .08, 88)
thud(1246, .22, 190, .12); click(1246, .10, 1500); rustle(1248, .05, .25)                      # the pin goes in
writing(1484, 1564, .045)
for f in range(1486, 1716, 30): click(f, .035 if (f // 30) % 2 else .028, 2300 if (f // 30) % 2 else 2000)
click(1654, .07, 1300); click(1658, .04, 1500); rustle(1668, .06, .4); thud(1671, .10, 80)     # pen drops, head settles
for f in (1690, 1735, 1779): n = noise(1.1); add(fx, band(n, 250, 1100) * np.sin(np.linspace(0, np.pi, len(n))) ** 2, T(f), .018)
for at in (14, 36, 58, 78, 98, 112, 122):                                                      # ideas lift off the page
    t = np.arange(int(1.6 * SR)) / SR; hz = 440 * 2 ** (([84, 86, 89, 91, 93, 96, 98][(14, 36, 58, 78, 98, 112, 122).index(at)] - 69) / 12)
    add(fx, (np.sin(2 * np.pi * hz * t) + .3 * np.sin(2 * np.pi * 2.76 * hz * t) * np.exp(-t * 9)) * np.exp(-t * 3.6) * np.minimum(1, t / .006), T(490 + at), .035, rng.uniform(-.5, .5))
# night air + crickets, giving way to birds at dawn
tt = np.arange(N) / SR; night = np.interp(tt, [0, 1.5, 56.5, 59], [0, 1, 1, 0])
add(fx, band(rng.normal(size=N), 120, 700) * night, 0, .012)
add(fx, np.sin(2 * np.pi * 4150 * tt) * (np.sin(2 * np.pi * 31 * tt) > .2) * np.clip(np.sin(2 * np.pi * .62 * tt) * 3 - 1.2, 0, 1) * night, 0, .0045, -.5)
for t0, hz, p in [(57.3, 3100, -.4), (57.75, 3500, -.4), (58.3, 2700, .5), (58.55, 2950, .5), (58.8, 3300, .5), (59.15, 3150, -.3)]:
    t = np.arange(int(.16 * SR)) / SR; add(fx, np.sin(2 * np.pi * (hz * t + 700 * np.sin(np.pi * t / .16) * .016)) * np.sin(np.pi * t / .16) ** 2, t0, .035, p)
finish()
