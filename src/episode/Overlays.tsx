import React from "react";
import { INK, FONT, Layout, POP } from "../stickman/theme";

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
