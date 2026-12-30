import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { INK, FONT, Layout, POP } from "../stickman/theme";
import type { TimedCaption } from "./types";

const popScale = (age: number) => (age < 0 ? 0 : age < 5 ? (age / 5) * 1.15 : age < 9 ? 1.15 - ((age - 5) / 4) * 0.15 : 1);

/**
 * Captions: chunked, word-highlighted, plain text (no box, no name tag). A paper-white outline
 * around the letters keeps them readable on any background. The speaking word lights up in
 * the SPEAKER's accent colour, so captions still tell you who talks.
 */
export const Caption: React.FC<{ L: Layout; text: string; progress: number; accent: string; age: number }> = ({ L, text, progress, accent, age }) => {
  const words = text.split(/\s+/).filter(Boolean);
  const maxWords = L.format === "portrait" ? 6 : 10, lineChars = L.format === "portrait" ? 20 : 34;
  // balanced chunks (never leave one orphan word), each split into ≤ 2 balanced lines
  const nChunks = Math.ceil(words.length / maxWords), per = Math.ceil(words.length / nChunks);
  const chunks: string[][][] = [];
  for (let i = 0; i < words.length; i += per) {
    const c = words.slice(i, i + per);
    if (c.join(" ").length <= lineChars) { chunks.push([c]); continue; }
    let best = 1, bestD = 1e9;
    for (let k = 1; k < c.length; k++) { const d = Math.abs(c.slice(0, k).join(" ").length - c.slice(k).join(" ").length); if (d < bestD) { bestD = d; best = k; } }
    chunks.push([c.slice(0, best), c.slice(best)]);
  }
  const wi = Math.min(words.length - 1, Math.floor(progress * words.length));
  let count = 0, ci = 0;
  for (let i = 0; i < chunks.length; i++) { const n = chunks[i].flat().length; if (wi < count + n) { ci = i; break; } count += n; }
  const chunk = chunks[ci] ?? [];
  const fs = L.captionSize, lh = fs * 1.22;
  const height = chunk.length * lh + fs * 0.7;
  let idx = count;
  const s = popScale(age);
  return (
    <g transform={`translate(${L.W / 2} ${L.captionY}) scale(${Math.min(1, 0.85 + s * 0.15)})`}>
      {chunk.map((ln, r) => (
        <text key={r} x={0} y={-height / 2 + fs * 0.35 + lh * (r + 0.78)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} fill={INK}
          stroke="#fffdf7" strokeWidth={fs * 0.2} strokeLinejoin="round" paintOrder="stroke">
          {ln.map((w, k) => { const me = idx++; return <tspan key={k} fill={me === wi ? accent : INK} fillOpacity={me > wi ? 0.6 : 1}>{w}{k < ln.length - 1 ? " " : ""}</tspan>; })}
        </text>
      ))}
    </g>
  );
};

/** "Odds card": the channel's signature overlay for a number, a fact or a punchline. */
const cardSize = (L: Layout, small?: string) => { const fs = L.format === "portrait" ? 124 : 100; return { fs, h: fs * (small ? 1.75 : 1.3) }; };
/** Lowest y the card reaches (shadow and tilt included). The camera keeps heads below this line. */
export const cardBottom = (L: Layout, small?: string) => L.cardY + cardSize(L, small).h / 2 + 36;
export const OddsCard: React.FC<{ L: Layout; big: string; small?: string; age: number; left: number }> = ({ L, big, small, age, left }) => {
  const out = left < 6 ? left / 6 : 1;
  const s = popScale(age) * out;
  const { fs: fsBig, h } = cardSize(L, small), fsSmall = fsBig * 0.32;
  const w = Math.max(big.length * fsBig * 0.62, (small?.length ?? 0) * fsSmall * 0.55) + 120;
  return (
    <g transform={`translate(${L.W / 2} ${L.cardY}) scale(${s}) rotate(${-3 + Math.sin(age * 0.05) * 0.8})`}>
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w} height={h} rx={34} fill={INK} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="#fffdf7" stroke={INK} strokeWidth={9} />
      <text x={0} y={small ? -h / 2 + fsBig * 1.02 : fsBig * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fsBig} fill={POP}>{big}</text>
      {small && <text x={0} y={h / 2 - fsSmall * 0.85} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fsSmall} fill={INK}>{small}</text>}
    </g>
  );
};

/** Narration captions with real word timings. Words are not split on spaces, so scripts such as Khmer work. */
export const TimedCaptions: React.FC<{ L: Layout; fps: number; captions: TimedCaption[]; hidden: number[][] }> = ({ L, fps, captions, hidden }) => {
  const f = useCurrentFrame(), t = f / fps;
  const i = captions.findIndex((c, k) => t >= c.a - 0.06 && t < Math.max(c.b, Math.min(c.b + 0.5, (captions[k + 1]?.a ?? 1e9) - 0.06)));
  if (i < 0 || hidden.some(([a, b]) => f >= a && f < b)) return null;
  const c = captions[i], fs = L.captionSize * (L.format === "landscape" ? 1.12 : 1), age = f - Math.round((c.a - 0.06) * fps);
  // marks and subscripts take no width: count base letters to decide on one or two lines
  const len = (s: string) => s.replace(/\u17d2./g, "").replace(/[\u17b4-\u17bd\u17c6-\u17d3]/g, "").length;
  const total = len(c.text), max = L.format === "portrait" ? 22 : 46;
  const rows: [string, number][][] = [c.w];
  if (total > max) {
    let n = 0, best = 1, d = 1e9;
    c.w.forEach(([w], k) => { n += len(w); const q = Math.abs(n - total / 2) - (w.endsWith(" ") ? 4 : 0); if (k < c.w.length - 1 && q < d) { d = q; best = k + 1; } });
    rows.splice(0, 1, c.w.slice(0, best), c.w.slice(best));
  }
  const lh = fs * 1.5, s = Math.min(1, 0.85 + popScale(age) * 0.15);
  return (
    <AbsoluteFill><svg width="100%" height="100%" viewBox={`0 0 ${L.W} ${L.H}`}>
      <g transform={`translate(${L.W / 2} ${L.captionY}) scale(${s})`}>
        {rows.map((r, k) => <text key={k} x={0} y={(k - (rows.length - 1) / 2) * lh + fs * 0.3} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={fs}
          stroke="#fffdf7" strokeWidth={fs * 0.24} strokeLinejoin="round" paintOrder="stroke" fill={INK}>
          {r.map(([w, a], j) => { const nx = r[j + 1]?.[1] ?? rows[k + 1]?.[0]?.[1] ?? c.b; return <tspan key={j} fill={t >= a - 0.03 && t < nx - 0.03 ? "#e8501f" : INK}>{w}</tspan>; })}
        </text>)}
      </g></svg></AbsoluteFill>
  );
};
