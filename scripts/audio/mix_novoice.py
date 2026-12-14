#!/usr/bin/env python3
"""Music + SFX mix for a film WITHOUT dialogue, on the cartoon-2d-short audio engine.
The plugin's mix_gen.py balances everything against a voice track; here a virtual voice reference (-20 LUFS) stands in,
music sections are set to level_lu vs that reference, SFX ride on top (+SFX_BOOST dB because nothing else speaks),
then the master goes to -15 LUFS with the plugin's true-peak limiter (<= -2 dBTP). Stems are cached by content key.
Usage: mix_novoice.py <sound project> [--force] [--no-music]   (--no-music: SFX + ambience only)   ->  <project>/audio/{mix.wav, stem_music.wav, stem_sfx.wav, report.md}"""
import hashlib, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import plugin_path; plugin_path.add()
import numpy as np
import stages, sfx_lib, music_lib, mix_gen, sfx_extra
from dsp import SR, ns, dbg, write_wav, integrated, true_peak, fades
from scipy import ndimage
sfx_extra.register()
VREF, SFX_BOOST = -20.0, 7.0

def main():
    P = sys.argv[1]; force = "--force" in sys.argv
    T = json.load(open(os.path.join(P, "timing.json"))); dur = T["total_frames"] / T["fps"]; N = ns(dur)
    known = set(sfx_lib.LIB)
    bad = [f"unknown sfx {e['sfx']} at f{e['f']}" for e in T["events"] if e["sfx"] not in known]
    if bad: sys.exit("\n".join(bad))
    xk = hashlib.sha256(open(os.path.join(HERE, "sfx_extra.py"), "rb").read()).hexdigest()[:6]
    problems = []
    def _m():
        band, secs, b = music_lib.build(T, dur); problems.extend(b); return music_lib.render(band, VREF)
    m_raw = mix_gen.cached(P, "music", stages.music_key(T), _m, force)
    def _s():
        x, C, b = sfx_lib.render(T, VREF, dur); problems.extend(b); return x
    s_raw = mix_gen.cached(P, "sfx", stages.sfx_key(T) + xk, _s, force)
    secs, b = music_lib.sections(T); problems += b
    curve = np.zeros(N); gains = {}
    for name, a, z, lu, p, o in secs:
        seg = slice(ns(a), ns(z)); Lm = integrated(m_raw[:, seg])
        gains[name] = (VREF + lu - Lm) if np.isfinite(Lm) else 0.0; curve[seg] = gains[name]
    curve = ndimage.uniform_filter1d(curve, ns(0.5), mode="nearest")
    m = m_raw * dbg(curve)[None, :] * (0.0 if "--no-music" in sys.argv else 1.0); s = s_raw * dbg(SFX_BOOST)
    mix0 = m + s; L = lambda x: (lambda v: v if np.isfinite(v) else -99.0)(integrated(x))
    # SFX-only tracks are sparse transients: a lower integrated target keeps them punchy instead of crushed by the limiter
    target = -22.0 if "--no-music" in sys.argv else mix_gen.TARGET_LUFS; G = target - L(mix0)
    for _ in range(6):
        y, g3 = mix_gen.limiter(mix0 * dbg(G)); l = L(y)
        if abs(l - target) < 0.02: break
        G += target - l
    y = fades(y, 0.0, 0.5)
    out = os.path.join(P, "audio"); os.makedirs(out, exist_ok=True)
    for n, x in (("mix", y), ("stem_music", m * dbg(G)), ("stem_sfx", s * dbg(G))): write_wav(os.path.join(out, n + ".wav"), x)
    rep = ["# Mix report (music + SFX, no dialogue)", f"- length {dur:.3f}s = {N} samples @ 48 kHz stereo 24-bit",
           f"- master {L(y):.1f} LUFS, true peak {true_peak(y):.2f} dBTP, max limiter GR {abs(20 * np.log10(g3.min())):.2f} dB",
           f"- stems: music {L(m * dbg(G)):.1f} LUFS, sfx {L(s * dbg(G)):.1f} LUFS",
           "- sections: " + "; ".join(f"{n} {a:.1f}-{z:.1f}s {p}" for n, a, z, lu, p, o in secs)] + [f"- PROBLEM: {p}" for p in problems]
    open(os.path.join(out, "report.md"), "w").write("\n".join(rep) + "\n"); print("\n".join(rep))

if __name__ == "__main__":
    main()
