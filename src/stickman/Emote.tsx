import React from "react";
import { INK, POP } from "./theme";

// Comic "emotes": symbols that pop next to the head to push an emotion further than a
// stick body can. They ALWAYS pop in (scale 0 → 1.2 → 1 in ~6 frames) and sit at the
// upper side of the head the character is facing away from, so they never cover the face.
export type EmoteName = "!" | "?" | "!?" | "sweat" | "anger" | "hearts" | "sparkle" | "zzz" | "idea" | "shock" | "dots" | "music" | "steam";
export const EMOTES: EmoteName[] = ["!", "?", "!?", "sweat", "anger", "hearts", "sparkle", "zzz", "idea", "shock", "dots", "music", "steam"];

const pop = (age: number) => (age < 0 ? 0 : age < 4 ? (age / 4) * 1.25 : age < 8 ? 1.25 - ((age - 4) / 4) * 0.25 : 1);
const ink = { stroke: INK, strokeWidth: 8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** x,y = head centre (character space), R = head radius, side = which side to draw on (+1 right) */
export const Emote: React.FC<{ name: EmoteName; age: number; x: number; y: number; R: number; side: 1 | -1 }> = ({ name, age, x, y, R, side }) => {
  const s = pop(age), wob = Math.sin(age * 0.25) * 4;
  const px = x + side * R * 1.25, py = y - R * 1.0;
  const g = (el: React.ReactNode, ox = px, oy = py) => <g transform={`translate(${ox} ${oy + wob}) scale(${s})`}>{el}</g>;
  const text = (t: string, c = INK) => <text x={0} y={22} textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight={900} fontSize={78} fill={c} stroke="#fff" strokeWidth={10} paintOrder="stroke">{t}</text>;
  switch (name) {
    case "!": return g(text("!", POP));
    case "?": return g(text("?"));
    case "!?": return g(text("!?", POP));
    case "dots": return g(<g fill={INK}>{[0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 30} cy={0} r={8} opacity={((age / 8) % 3) >= i ? 1 : 0.2} />)}</g>);
    case "sweat": { const d = Math.min(1, age / 18) * 26; return g(<path d="M 0 -26 C 14 -4 18 8 0 18 C -18 8 -14 -4 0 -26 Z" fill="#6ec6ff" {...ink} strokeWidth={5} />, x + side * R * 0.95, y - R * 0.55 + d); }
    case "anger": return g(<g stroke="#ff4d4d" strokeWidth={9} strokeLinecap="round" fill="none">
      {[0, 90, 180, 270].map((r) => <path key={r} transform={`rotate(${r})`} d="M 6 -22 Q 8 -8 22 -6" />)}</g>);
    case "hearts": return <g>{[0, 1, 2].map((i) => { const a = age - i * 6, yy = -a * 2.2; return a > 0 && <g key={i} opacity={Math.max(0, 1 - a / 50)} transform={`translate(${px + (i - 1) * 40 * side} ${py + yy}) scale(${pop(a) * 0.9})`}>
      <path d="M 0 18 C -34 -4 -22 -32 0 -14 C 22 -32 34 -4 0 18 Z" fill="#ff5c8a" {...ink} strokeWidth={5} /></g>; })}</g>;
    case "sparkle": return <g>{[[0, 0, 1], [60, 40, 0.6], [-40, 60, 0.5]].map(([dx, dy, k], i) => { const tw = 0.6 + 0.4 * Math.abs(Math.sin(age * 0.2 + i)); return <g key={i} transform={`translate(${px + dx * side} ${py + dy}) scale(${s * k * tw})`}>
      <path d="M 0 -30 Q 4 -4 30 0 Q 4 4 0 30 Q -4 4 -30 0 Q -4 -4 0 -30 Z" fill="#ffc23c" {...ink} strokeWidth={4} /></g>; })}</g>;
    case "zzz": return <g>{[0, 1, 2].map((i) => { const a = (age + i * 15) % 45; return <text key={i} x={px + a * 0.8 * side} y={py - a * 1.4} fontFamily="Arial Black, Arial" fontWeight={900} fontSize={34 + i * 8} fill={INK} opacity={Math.min(1, (45 - a) / 15)}>Z</text>; })}</g>;
    case "idea": return g(<g>
      {[0, 45, 90, 135, 180].map((r) => <path key={r} transform={`rotate(${r - 180})`} d="M 52 0 L 70 0" {...ink} stroke={POP} />)}
      <path d="M -26 10 A 34 34 0 1 1 26 10 L 16 30 L -16 30 Z" fill="#ffe27a" {...ink} />
      <path d="M -14 42 L 14 42" {...ink} /></g>, x, y - R * 2.15);
    case "shock": return <g transform={`translate(${x} ${y}) scale(${s})`}>{[-60, -30, 0, 30, 60].map((r) => <path key={r} transform={`rotate(${r})`} d={`M 0 ${-R * 1.3} L 0 ${-R * 1.75}`} {...ink} />)}</g>;
    case "music": return <g>{[0, 1].map((i) => { const a = (age + i * 20) % 40; return <text key={i} x={px + (a * 1.2 + i * 20) * side} y={py - a} fontSize={60} fill={INK} opacity={Math.min(1, (40 - a) / 12)}>♪</text>; })}</g>;
    case "steam": return <g>{[-1, 1].map((sd) => { const a = (age % 24) / 24; return <path key={sd} transform={`translate(${x + sd * R * 0.9} ${y - R * 0.9 - a * 40})`} d="M 0 0 q -12 -14 0 -28 q 12 -14 0 -28" fill="none" stroke="#b9b4c2" strokeWidth={10} strokeLinecap="round" opacity={1 - a} />; })}</g>;
  }
};
