"""Shared piano sampler, effects and mix for every scene. Piano: Salamander Grand V3, Alexander Holm, CC BY 3.0.
usage: python sceneN_audio.py <dir with *v5.ogg samples> <out.wav>"""
import os, subprocess, sys, wave
import numpy as np
SR, DUR = 48000, float(sys.argv[3]) if len(sys.argv) > 3 else 60.0
N = int(SR * DUR); rng = np.random.default_rng(7)
src, out = sys.argv[1:3]
SEMI = {"C": 0, "D#": 3, "F#": 6, "A": 9}

samples = {}
def sample(m):
    if m not in samples:
        n = {v: k for k, v in SEMI.items()}[m % 12] + str(m // 12 - 1)
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(src, f"{n}v5.ogg"), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
        a = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
        on = np.argmax(np.abs(a).max(1) > 0.02 * np.abs(a).max()); samples[m] = a[max(0, on - 60):]
    return samples[m]
music, fx = np.zeros((N + SR * 6, 2)), np.zeros((N + SR * 6, 2))
def add(buf, x, t, g=1.0, pan=0.0):
    if x.ndim == 1: x = np.stack([x * np.sqrt((1 - pan) / 2), x * np.sqrt((1 + pan) / 2)], 1) * 1.2
    i = int(t * SR); n = min(len(x), len(buf) - i)
    if i >= 0 and n > 0: buf[i:i + n] += g * x[:n]
def note(m, t, d, v, rs=0.9):
    base = min((k for k in range(21, 109) if k % 12 in SEMI.values()), key=lambda k: abs(k - m))
    s = sample(base); r = 2 ** ((m - base) / 12); n = min(int((d + rs) * SR), int(len(s) / r) - 2)
    p = np.arange(n) * r; x = np.stack([np.interp(p, np.arange(len(s)), s[:, c]) for c in (0, 1)], 1)
    rel = int(rs * SR); e = np.ones(n); e[-min(rel, n):] = np.cos(np.linspace(0, np.pi / 2, min(rel, n))) ** 1.5
    add(music, x * e[:, None], max(0, t + rng.normal(0, 0.006)), v)


# ── effects ──
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4)
    y = np.fft.irfft(X, len(x)); return y / (np.abs(y).max() + 1e-9)
noise = lambda s: rng.normal(size=int(s * SR))
T = lambda frame: frame / 30
def burst(d, lo, hi, a=0.004, k=5): n = noise(d); t = np.arange(len(n)) / SR; return band(n, lo, hi) * np.minimum(1, t / a) * np.exp(-k * t / d)
def writing(f0, f1, g, lo=1800, hi=6500, rate=(0.07, 0.17)):
    t = T(f0)
    while t < T(f1) - 0.04:
        d = rng.uniform(*rate); n = noise(d); env = np.sin(np.linspace(0, np.pi, len(n))) ** 0.7
        add(fx, band(n, lo * rng.uniform(.8, 1.2), hi) * env, t, g * rng.uniform(.5, 1), .12); t += d * rng.uniform(.85, 1.35)
def rustle(f, g, d=.5):
    n = noise(d); q = np.arange(len(n)) / len(n); grain = np.interp(q, np.linspace(0, 1, 26), rng.uniform(.15, 1, 26))
    add(fx, band(n, 900, 7000) * grain * np.sin(np.pi * q) ** .8, T(f), g)
def thud(f, g, hz=95, d=.16):
    t = np.arange(int(d * SR)) / SR; add(fx, np.sin(2 * np.pi * (hz * t + 14 * np.exp(-t * 40) / 40)) * np.exp(-t * 34) + .25 * burst(d, 200, 1400, .002, 14), T(f), g)
def click(f, g, hz=1900):
    t = np.arange(int(.06 * SR)) / SR; add(fx, (np.sin(2 * np.pi * hz * t) + .5 * np.sin(2 * np.pi * hz * 1.62 * t)) * np.exp(-t * 130), T(f), g)

# ── room reverb, balance, loudness ──
def verb(x, secs, wet):
    n = int(secs * SR); L = len(x) + n; y = x.copy()
    for c in (0, 1):
        ir = band(rng.normal(size=n), 150, 4200) * np.exp(-6.2 * np.arange(n) / n); ir /= np.sqrt((ir ** 2).sum())
        y[:, c] += wet * np.fft.irfft(np.fft.rfft(x[:, c], L) * np.fft.rfft(ir, L), L)[:len(x)]
    return y
def finish():
    global music, fx
    tt = np.arange(N) / SR
    music = verb(music, 2.6, .34)[:N]; fx = verb(fx, .7, .16)[:N]
    music /= np.abs(music).max(); mix = music * .8 + fx * .8
    mix *= np.interp(tt, [0, .3, DUR - 1.1, DUR], [0, 1, 1, 0])[:, None]
    print("peak music/fx", np.abs(music).max(), np.abs(fx).max(), "rms", np.sqrt((music ** 2).mean()), np.sqrt((fx ** 2).mean()))
    mix = np.clip(mix / np.abs(mix).max() * .85, -1, 1)
    with wave.open(out, "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
