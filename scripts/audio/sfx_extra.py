# Extra SFX + ambience for THE POWER OF CONSISTENCY, registered into the plugin's sfx_lib.LIB / BEDS at runtime
# (same tuple format: builder(e, r) -> (audio, anchor_s), naive LU vs voice, lowpass Hz or None, reverb send).
import numpy as np
import sfx_lib as L, sfx_gen as G, instruments as I
from dsp import SR, ns, tt, lp, hp, bp, pan, st, fades, colored, smooth_noise, widen, place

def _sine(f0, f1, dur, decay):
    t = tt(dur); f = f0 * (f1 / f0) ** (t / dur); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / decay)

def alarm(e, r):
    """mechanical twin-bell alarm: hammer at ~18 Hz between two bells"""
    dur = float(e.get("dur", 1.2)); t = tt(dur); y = np.zeros(len(t))
    for k, t0 in enumerate(np.arange(0, dur - 0.05, 1 / 18.0)):
        f = 2350 if k % 2 else 2620; i = ns(t0); n = min(len(t) - i, ns(0.12)); tt_ = np.arange(n) / SR
        y[i:i + n] += (np.sin(2 * np.pi * f * tt_) + 0.5 * np.sin(2 * np.pi * f * 2.76 * tt_) + 0.3 * np.sin(2 * np.pi * f * 5.4 * tt_)) * np.exp(-tt_ / 0.05)
    y += 0.25 * bp(colored(len(t), r, 0.0), 1800, 6000, 2) * (0.6 + 0.4 * np.sin(2 * np.pi * 18 * t) ** 2)
    return fades(y, 0.002, 0.08), 0.0

def slap(e, r):
    x = G.push_thump(r); n = ns(0.06); c = hp(colored(n, r, 0.0), 1200, 2) * np.exp(-np.arange(n) / SR / 0.012)
    out = np.zeros(max(len(x), n)); out[:len(x)] += x; out[:n] += 1.4 * c
    return out, 0.0

def swipe(e, r):
    return G.whoosh(float(e.get("dur", 0.28)), r, 0.08, 1200, 5200, 0.6, 0.12, 0.3), 0.08

def pop(e, r):
    f = float(e.get("hz", 900)); y = _sine(f, f * 1.6, 0.11, 0.035)
    return fades(y, 0.001, 0.02), 0.0

def boing(e, r):
    up = bool(e.get("up", True)); t = tt(0.45)
    f = (220 if up else 520) * (2.4 if up else 0.42) ** (t / 0.45) * (1 + 0.06 * np.sin(2 * np.pi * 14 * t))
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.22)
    return fades(y, 0.002, 0.05), 0.0

def scribble(e, r):
    dur = float(e.get("dur", 0.8)); n = ns(dur); t = np.arange(n) / SR
    am = np.clip(0.5 + 0.5 * np.sin(2 * np.pi * (7 + 3 * smooth_noise(n, r, 2.0)) * t), 0, 1) ** 2
    y = bp(colored(n, r, 0.3), 1500, 7000, 2) * (0.35 + 0.65 * am) * (0.7 + 0.3 * smooth_noise(n, r, 4.0))
    return fades(y, 0.01, 0.05), 0.0

def tick(e, r):
    n = ns(0.18); t = np.arange(n) / SR
    y = bp(colored(n, r, 0.2), 1800, 6500, 2) * np.where(t < 0.05, 1.0, np.exp(-(t - 0.05) / 0.015)) * np.where(t < 0.05, 0.5, 1.0)
    return fades(y, 0.002, 0.02), 0.0

def page(e, r):
    return G.whoosh(0.35, r, 0.12, 900, 4200, 0.5, 0.1, 0.5), 0.12

def crunch(e, r):
    dur = float(e.get("dur", 0.6)); y = np.zeros(ns(dur))
    for k in range(int(dur * 22)):
        i = int(r.uniform(0, len(y) - ns(0.03))); n = ns(r.uniform(0.008, 0.025))
        y[i:i + n] += bp(colored(n, r, 0.0), 900, 5000, 2) * r.uniform(0.3, 1.0) * np.exp(-np.arange(n) / SR / 0.006)
    return fades(y, 0.002, 0.04), 0.0

def sparkle(e, r):
    y = np.zeros(ns(1.6)); base = float(e.get("hz", 1568))
    for k, m in enumerate([0, 4, 7, 12, 16]):
        x = I.glock(base * 2 ** (m / 12), 0.5, r, dur=1.0); place_mono(y, x, k * 0.055)
    return y, 0.0

def ding(e, r):
    y = np.zeros(ns(1.8))
    for k, m in enumerate([0, 7]):
        place_mono(y, I.glock(1046.5 * 2 ** (m / 12), 0.8, r, dur=1.6), k * 0.11)
    return y, 0.0

def type_(e, r):
    dur = float(e.get("dur", 1.5)); y = np.zeros(ns(dur)); t = 0.0
    while t < dur - 0.05:
        n = ns(0.02); x = bp(colored(n, r, 0.0), 2000, 7000, 2) * np.exp(-np.arange(n) / SR / 0.004) * r.uniform(0.4, 1.0)
        place_mono(y, x, t); t += r.uniform(0.06, 0.16)
    return y, 0.0

def huff(e, r):
    n = ns(0.32); t = np.arange(n) / SR; env = np.minimum(t / 0.04, 1) * np.exp(-t / 0.12)
    return bp(colored(n, r, 0.6), 300, 2200, 2) * env, 0.0

def pushups(e, r):
    """n reps every `every` s: a breath + a soft palm/mat thump"""
    n, every = int(e.get("n", 5)), float(e.get("every", 0.65)); y = np.zeros(ns(n * every + 0.5))
    for k in range(n):
        place_mono(y, huff(e, r)[0] * 0.8, k * every + every * 0.5); place_mono(y, G.stroll_step(r, 0.2) * 0.6, k * every + every * 0.5)
    return y, 0.0

def stone(e, r):
    return G.clink(r, f0=r.uniform(900, 1300), dur=0.09, bright=0.4), 0.0

def thunder(e, r):
    dur = float(e.get("dur", 3.0)); n = ns(dur); t = np.arange(n) / SR
    y = lp(colored(n, r, 1.6), 260, 2) * (np.exp(-t / 1.1) * (0.6 + 0.4 * smooth_noise(n, r, 6.0)))
    y += hp(colored(n, r, 0.5), 900, 2) * np.exp(-t / 0.05) * 0.3
    return widen(y, r, 14, 0.8), 0.0

def heartbeat(e, r):
    y = np.zeros(ns(1.0))
    for t0, a in ((0.0, 1.0), (0.22, 0.7)): place_mono(y, _sine(70, 45, 0.25, 0.06) * a, t0)
    return y, 0.0

def place_mono(buf, x, t):
    i = ns(t); x = np.asarray(x); n = min(len(buf) - i, len(x))
    if n > 0: buf[i:i + n] += x[:n]

EXTRA = {
    "alarm":    (alarm, -6, None, 0.15),
    "slap":     (slap, -10, None, 0.12),
    "swipe":    (swipe, -14, None, 0.08),
    "pop":      (pop, -15, None, 0.1),
    "boing":    (boing, -10, None, 0.12),
    "scribble": (scribble, -14, None, 0.08),
    "tick":     (tick, -12, None, 0.08),
    "page":     (page, -14, None, 0.1),
    "crunch":   (crunch, -12, None, 0.08),
    "sparkle":  (sparkle, -12, None, 0.3),
    "ding":     (ding, -9, None, 0.3),
    "type":     (type_, -16, None, 0.06),
    "huff":     (huff, -14, None, 0.1),
    "pushups":  (pushups, -12, None, 0.1),
    "stone":    (stone, -15, None, 0.12),
    "thunder":  (thunder, -8, None, 0.2),
    "heartbeat": (heartbeat, -10, None, 0.1),
}

def rain_bed(d, r, heavy=0.0):
    n = ns(d); x = st(bp(colored(n, r, 0.4), 500, 9000, 1) * (0.8 + 0.2 * smooth_noise(n, r, 0.5)))
    drops = np.zeros(n)
    for k in range(int(d * (40 + 60 * heavy))):
        i = int(r.uniform(0, n - 400)); m = ns(0.006); drops[i:i + m] += r.uniform(0.2, 1.0) * np.exp(-np.arange(m) / SR / 0.0015)
    return x + widen(hp(drops, 2500, 2) * 0.6, r, 10, 1.0) + (G.breeze(d, r, 0.8, 0.3, 700) * heavy)

def room_bed(d, r):
    n = ns(d); return st(lp(colored(n, r, 1.0), 400, 2) * 0.5 + bp(colored(n, r, 0.0), 110, 130, 2) * 0.05)

BEDS = {
    "rain": (lambda d, r: rain_bed(d, r, 0.0), -24),
    "storm": (lambda d, r: rain_bed(d, r, 1.0), -20),
    "rain_inside": (lambda d, r: lp(rain_bed(d, r, 0.3), 1400, 2), -30),
    "room": (room_bed, -40),
}

def register():
    L.LIB.update(EXTRA); L.BEDS.update(BEDS)
