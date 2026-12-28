"""Music, sound effects and the final mix for the no-rescue film, all synthesised here and placed from timing.json.
If public/no-rescue/voice.wav exists (same time base as the film) it is laid on top and the music ducks under it."""
import json, os, subprocess, wave
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); PUB = os.path.join(ROOT, "public/no-rescue")
T = json.load(open(os.path.join(ROOT, "src/videos/no-rescue/timing.json"))); SR = 48000; N = int(T["total"] * SR)
P = {p["id"]: p for p in T["phrases"]}; S = {s["id"]: s for s in T["scenes"]}; a = lambda i: P[i]["start"]; e = lambda i: P[i]["end"]
rng = np.random.default_rng(7); mus = np.zeros((N, 2)); sfx = np.zeros((N, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12); tt = lambda d: np.arange(int(d * SR)) / SR
def put(bus, x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    x = x[:max(0, N - i)]; bus[i:i+len(x), 0] += x * g * np.sqrt((1 - pan) / 2) * 1.41; bus[i:i+len(x), 1] += x * g * np.sqrt((1 + pan) / 2) * 1.41
def filt(x, lo=None, hi=None):  # soft band limits in the frequency domain
    F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-9
    if hi: F *= 1 / np.sqrt(1 + (f / hi) ** 6)
    if lo: F *= 1 / np.sqrt(1 + (lo / f) ** 6)
    return np.fft.irfft(F, len(x))
noise = lambda d, lo=None, hi=None: (lambda x: x / (np.abs(x).max() + 1e-9))(filt(rng.standard_normal(int(d * SR)), lo, hi))
def piano(m, d=3.2):
    t = tt(d); f = hz(m); return sum(np.sin(2 * np.pi * f * k * (1 + 0.0004 * k * k) * t) * np.exp(-t * (1.1 + 0.7 * k)) / k ** 1.5 for k in range(1, 7)) * np.minimum(1, t / 0.006) * np.minimum(1, (d - t) / 0.1) * 0.5
def pad(notes, d, bright=900):
    t = tt(d); x = sum(np.sin(2 * np.pi * hz(m) * k * c * t + rng.random() * 6) / k ** 1.3 for m in notes for c in (0.997, 1, 1.003) for k in (1, 2, 3, 4)) / (len(notes) * 3)
    return filt(x, None, bright) * np.minimum(1, t / 0.9) * np.minimum(1, (d - t) / 0.9)
def kick(): t = tt(0.4); return np.sin(2 * np.pi * (48 * t + 9 * (1 - np.exp(-t * 28)))) * np.exp(-t * 9)
def boom(d=2.4): t = tt(d); return np.sin(2 * np.pi * (36 * t + 12 * (1 - np.exp(-t * 14)))) * np.exp(-t * 2.4) + 0.35 * noise(d, None, 900) * np.exp(-t * 14)
def riser(d): t = tt(d); return noise(d, 500, 5000) * (t / d) ** 2.6
def whoosh(d=0.5): t = tt(d); return noise(d, 300, 3500) * np.sin(np.pi * t / d) ** 2
def popx(f=520): t = tt(0.13); return np.sin(2 * np.pi * (f * t + 260 * t * t * 4)) * np.exp(-t * 34) * np.minimum(1, t / .003)
def thud(d=0.45): t = tt(d); return np.sin(2 * np.pi * (70 * t + 6 * (1 - np.exp(-t * 40)))) * np.exp(-t * 11) + 0.5 * noise(d, 200, 2600) * np.exp(-t * 45)
def paper(): t = tt(0.28); return noise(.28, 1500, 8000) * np.exp(-t * 16) * (0.6 + 0.4 * np.sin(t * 160))
def chime(m): t = tt(1.6); return sum(np.sin(2 * np.pi * hz(m) * r * t) * np.exp(-t * (3 + i * 2)) / (i + 1) for i, r in enumerate((1, 2.76, 5.4))) * np.minimum(1, t / .003) * .5

# ── music: each scene has its own bars, starting on its first frame ──
Am, F, C, Gc, Dm, Em = [45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62], [50, 57, 62, 65], [40, 55, 59, 64]
def section(t0, t1, prog, bar, arp=0, pg=.3, padg=.3, beat=0, bass=.25, bright=900):
    t, i = t0, 0
    while t < t1 - 0.05:
        ch, d = prog[i % len(prog)], min(bar, t1 - t)
        put(mus, pad(ch[1:], d + .9, bright), t, padg * .8); x = tt(d + .3)
        put(mus, np.sin(2 * np.pi * hz(ch[0]) * x) * np.minimum(1, x / .05) * np.minimum(1, (d + .3 - x) / .3) * np.exp(-x * 1.5), t, bass * .7)
        put(mus, piano(ch[3] + 12), t, pg, -.2)
        for k in range(arp):
            q = t + k * bar / arp
            if k and q < t1: put(mus, piano(ch[1 + (k * 2) % 3] + 12 * (k % 4 == 3), 1.8), q, pg * .55, .35 * (-1) ** k)
        for k in range(beat):
            q = t + k * bar / beat
            if q < t1: put(mus, kick(), q, .5 if k % 2 == 0 else .22)
        t += bar; i += 1
hit = a("a4"); section(0, hit - .45, [Am, F], 2.6, 2, .32, .22); put(mus, pad([33, 45, 52], S["pit"]["end"] - hit + .6, 400), hit, .55)
section(S["ifs"]["start"], a("b5") - .1, [C, Am, F, Gc], 2.4, 4, .26, .2); section(a("b5"), S["ifs"]["end"], [F, C], 2.2, 4, .3, .28, 2, bright=1500)
section(S["blame"]["start"], a("d1") - .1, [Am, Am, F, Em], 2.0, 8, .2, .16, 4); put(mus, pad([45, 52, 60], a("d2") - a("d1") + 3.6, 500), a("d1"), .3)
section(S["train"]["start"], a("e4") - .1, [C, F], 2.6, 4, .26, .24); section(a("e4"), S["train"]["end"], [Am, Dm, F, Em], 1.9, 4, .28, .24, 2)
put(mus, pad([33, 45, 57], S["three"]["end"] - S["three"]["start"], 500), S["three"]["start"], .4)
section(S["lazy"]["start"], S["climb"]["start"], [Am, F, Dm, Em], 2.0, 4, .16, .16, 4)
go = a("j3") + .5; top = max(e("j3") + .45, go + 3.6); section(S["climb"]["start"], go, [Am, F], 2.8, 2, .28, .2)
section(go, top, [F, Gc, Am, C], (top - go) / 4, 8, .28, .32, 4, bright=1500)
section(top, T["total"], [F, Gc, C, C], 1.9, 8, .34, .5, 2, .35, 2200)
# room: a short stereo reverb on the music
ir = np.stack([noise(1.8, 200, 5000) * np.exp(-tt(1.8) * 3.6) for _ in (0, 1)], 1); L = 2 ** int(np.ceil(np.log2(N + len(ir))))
wet = np.stack([np.fft.irfft(np.fft.rfft(mus[:, c], L) * np.fft.rfft(ir[:, c], L), L)[:N] for c in (0, 1)], 1); mus += wet * (.3 * np.abs(mus).max() / np.abs(wet).max())

# ── sound effects, on the same cues as the pictures ──
def amb(t0, t1, lo, hi, g):
    d = t1 - t0; t = tt(d); put(sfx, noise(d, lo, hi) * np.minimum(1, t / .8) * np.minimum(1, (d - t) / .8), t0, g)
amb(0, hit, 80, 500, .10); put(sfx, riser(1.6), hit - 1.6, .28); put(sfx, boom(), hit, .95); put(sfx, thud(), hit + .42 * (e("a4") - hit), .5)
for i, k in enumerate(("b2", "b3", "b4")): put(sfx, popx(430 + 70 * i), a(k) + .2, .5, -.2 + .2 * i)
put(sfx, whoosh(), a("b5") - .3, .4)
for i, m in enumerate((72, 76, 79, 84)): put(sfx, chime(m), a("b5") + .35 + i * .09, .16, .3)
for i in range(5): put(sfx, popx(380 + 40 * i), a("c1") + .5 + i * .22, .32, (-.6, -.3, 0, .3, .6)[i])
for i, k in enumerate(("c2", "c3", "c4", "c5", "c6")):
    t = a(k) + (.6 if i == 0 else 0); put(sfx, whoosh(.24), t - .14, .3, (-.6, -.3, 0, .3, .6)[i]); put(sfx, thud(), t, .5, (-.5, -.3, 0, .3, .5)[i])
    put(sfx, thud(), a("d1") + .8 + i * .1, .4, (-.5, -.3, 0, .3, .5)[i])
put(sfx, boom(1.8), a("d2"), .6)
ts, g4 = S["train"]["start"], a("e4")
def clack(t0, t1, r0, r1, g):
    t = t0
    while t < t1:
        k = (t - t0) / (t1 - t0); put(sfx, thud(.2), t, g * (1 - .7 * k if r1 > r0 else .4 + .6 * (1 - k))); put(sfx, thud(.2), t + .09, g * .6 * (1 - .6 * k)); t += 1 / (r0 + (r1 - r0) * k)
amb(ts, ts + 2, 80, 900, .22); clack(ts, ts + 1.4, 4, 1.5, .28)
for m in (76, 72): put(sfx, chime(m), g4 - .55 + (76 - m) * .07, .22)
put(sfx, whoosh(.35), g4 - .05, .35); amb(g4 + .1, g4 + 4.6, 80, 1300, .3); clack(g4 + .4, g4 + 4.2, 1.6, 8, .32)
for i in range(6): put(sfx, thud(.15), g4 + 1.05 + i * .3, .2, -.3 + i * .12)
n3 = a("f1") + .62 * (a("f2") - a("f1")); put(sfx, riser(.9), n3 - .9, .22); put(sfx, boom(), n3, .8)
for s_, k, q in (("lazy", "g2", .3), ("sad", "h2", .3), ("later", "i2", .5)):
    put(sfx, popx(500), S[s_]["start"] + .15, .4); v = a(k) + q; put(sfx, whoosh(.25), v - .15, .35); put(sfx, thud(), v + .1, .85); put(sfx, boom(1.2), v + .1, .4)
for i in range(int((S["lazy"]["end"] - S["lazy"]["start"]) / .25)): put(sfx, popx(1500 - 300 * (i % 2)), S["lazy"]["start"] + i * .25, .07, .3)
amb(S["sad"]["start"], S["sad"]["end"], 900, 7000, .11); t = S["later"]["start"] + .7
while t < a("i2") - .1: put(sfx, paper(), t, .32, -.3); put(sfx, thud(.15), t + .25, .14, .3); t += .52
for i in range(9): put(sfx, thud(.25), a("i2") + .75 + i * .06, .25, .3 - i * .06); put(sfx, paper(), a("i2") + .7 + i * .07, .18, .2)
amb(S["climb"]["start"], go + 1.4, 700, 7000, .17); th = tt(3); put(sfx, noise(3, 30, 220) * np.exp(-th * 1.3) * np.minimum(1, th / .05), a("j2") + .95, .75)
hop = (top - go) / 8
for i in range(8): put(sfx, whoosh(.3), go + (i + .15) * hop, .2, .3 * (-1) ** i); put(sfx, thud(.3), go + (i + .92) * hop, .42, .3 * (-1) ** i); put(sfx, chime([60, 62, 64, 67, 69, 72, 74, 76][i]), go + (i + .2) * hop, .16, .3 * (-1) ** i)
put(sfx, riser(1.5), top - 1.5, .22); put(sfx, boom(3), top, .7)
for i, m in enumerate((72, 76, 79, 84, 88)): put(sfx, chime(m), top + .1 + i * .08, .16, -.4 + .2 * i)

mus *= .2 / np.sqrt((mus ** 2).mean() * 4); vp = os.path.join(PUB, "voice.wav"); mix = mus + sfx * .62
if os.path.exists(vp):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", vp, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    v = np.zeros(N); r = np.frombuffer(raw, np.float32)[:N]; v[:len(r)] = r; act = np.sqrt((v[np.abs(v) > .01] ** 2).mean()); v *= .16 / act
    env = np.convolve(np.add.reduceat(v ** 2, np.arange(0, N, 480)) / 480, np.ones(40) / 40, "same") ** .5
    duck = np.interp(np.arange(N), np.arange(len(env)) * 480, 1 - .62 * np.clip(env / .05, 0, 1)); mix = mus * duck[:, None] + sfx * .45 * (.5 + .5 * duck[:, None]) + v[:, None]
f = np.ones(N); k = int(1.2 * SR); f[-k:] = np.linspace(1, 0, k); mix = np.tanh(mix * f[:, None] * 1.1) * .84
with wave.open(os.path.join(PUB, "mix_raw.wav"), "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{PUB}/mix_raw.wav", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", f"{PUB}/mix.wav"], check=True); os.remove(f"{PUB}/mix_raw.wav")
