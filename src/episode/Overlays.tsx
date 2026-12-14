import React from "react";
import { INK, FONT, Layout, POP } from "../stickman/theme";

const popScale = (age: number) => (age < 0 ? 0 : age < 5 ? (age / 5) * 1.15 : age < 9 ? 1.15 - ((age - 5) / 4) * 0.15 : 1);

/**
 * Captions: chunked, word-highlighted, inside a paper caption box with an ink border.
 * The speaking word lights up in the SPEAKER's accent colour, so captions also tell you who talks.
 */
export const Caption: React.FC<{ L: Layout; text: string; progress: number; accent: string; name?: string; age: number }> = ({ L, text, progress, accent, name, age }) => {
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
  const width = Math.max(...chunk.map((l) => l.join(" ").length)) * fs * 0.56 + fs * 1.4;
  const height = chunk.length * lh + fs * 0.7;
  let idx = count;
  const s = popScale(age);
  return (
    <g transform={`translate(${L.W / 2} ${L.captionY}) scale(${Math.min(1, 0.85 + s * 0.15)})`}>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={fs * 0.45} fill="#fffdf7" stroke={INK} strokeWidth={7} />
      {name && <g transform={`translate(${-width / 2 + fs * 0.4} ${-height / 2})`}>
        <rect x={0} y={-fs * 0.42} width={name.length * fs * 0.42 + fs * 0.7} height={fs * 0.78} rx={fs * 0.39} fill={accent} stroke={INK} strokeWidth={5} />
        <text x={fs * 0.35} y={fs * 0.14} fontFamily={FONT} fontWeight={900} fontSize={fs * 0.48} fill="#fff">{name.toUpperCase()}</text>
      </g>}
      {chunk.map((ln, r) => (
        <text key={r} x={0} y={-height / 2 + fs * 0.35 + lh * (r + 0.78)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} fill={INK}>
          {ln.map((w, k) => { const me = idx++; return <tspan key={k} fill={me === wi ? accent : me < wi ? INK : "#8a8594"}>{w}{k < ln.length - 1 ? " " : ""}</tspan>; })}
        </text>
      ))}
    </g>
  );
};

/** "Odds card": the channel's signature overlay for a number, a fact or a punchline. */
export const OddsCard: React.FC<{ L: Layout; big: string; small?: string; age: number; left: number }> = ({ L, big, small, age, left }) => {
  const out = left < 6 ? left / 6 : 1;
  const s = popScale(age) * out;
  const fsBig = L.format === "portrait" ? 150 : 120, fsSmall = fsBig * 0.32;
  const w = Math.max(big.length * fsBig * 0.62, (small?.length ?? 0) * fsSmall * 0.55) + 120, h = fsBig * (small ? 1.75 : 1.3);
  return (
    <g transform={`translate(${L.W / 2} ${L.cardY}) scale(${s}) rotate(${-3 + Math.sin(age * 0.05) * 0.8})`}>
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w} height={h} rx={34} fill={INK} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="#fffdf7" stroke={INK} strokeWidth={9} />
      <text x={0} y={small ? -h / 2 + fsBig * 1.02 : fsBig * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fsBig} fill={POP}>{big}</text>
      {small && <text x={0} y={h / 2 - fsSmall * 0.85} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fsSmall} fill={INK}>{small}</text>}
    </g>
  );
};
