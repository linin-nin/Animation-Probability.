import React from "react";
import { INK, LINE } from "./theme";

// Hand-held props. Drawn in the SAME ink weight as the figure, flat fills from the set
// palette or a single bright colour, so props feel like part of the character world.
// Origin = the hand. Props stay upright (no rotation) so they always read clearly.
export type HandProp = "coin" | "phone" | "dice" | "cup" | "sign" | "briefcase" | "balloon" | "book" | "flower" | "ticket" | "pizza" | "trophy" | "flag" | "thumb" | "notebook" | "barbell" | "suitcase" | "chips" | "dumbbell" | "stone" | "pen";
export const HAND_PROPS: HandProp[] = ["coin", "phone", "dice", "cup", "sign", "briefcase", "balloon", "book", "flower", "ticket", "pizza", "trophy", "flag", "thumb", "notebook", "barbell", "suitcase", "chips", "dumbbell", "stone", "pen"];
const ink = { stroke: INK, strokeWidth: LINE * 0.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const PropShape: React.FC<{ name: HandProp; label?: string; frame?: number; accent?: string }> = ({ name, label, frame = 0, accent = "#ff6a3d" }) => {
  switch (name) {
    case "coin": return <g><ellipse cx={0} cy={-6} rx={22} ry={22} fill="#ffc23c" {...ink} /><circle cx={0} cy={-6} r={11} fill="none" stroke="#d99a14" strokeWidth={5} /></g>;
    case "phone": return <g><rect x={-18} y={-58} width={36} height={62} rx={8} fill="#2b2935" {...ink} /><rect x={-11} y={-50} width={22} height={42} rx={3} fill="#9ee6ff" /></g>;
    case "dice": return <g transform="rotate(-8)"><rect x={-22} y={-44} width={44} height={44} rx={8} fill="#fff" {...ink} />{[[-10, -32], [10, -12], [0, -22]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4.5} fill={INK} />)}</g>;
    case "cup": return <g><path d="M -20 -46 L 20 -46 L 15 4 L -15 4 Z" fill="#fff" {...ink} /><path d="M -20 -30 L 20 -30" stroke={accent} strokeWidth={10} /><path d={`M -4 -54 q -8 -12 0 -22`} fill="none" stroke="#c8c2cf" strokeWidth={5} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(frame * 0.2)} /></g>;
    case "sign": return <g><path d="M 0 10 L 0 -120" {...ink} strokeWidth={LINE * 0.8} /><rect x={-110} y={-230} width={220} height={120} rx={10} fill="#fffdf7" {...ink} />
      <text x={0} y={-155} textAnchor="middle" fontFamily="Arial Black, Arial" fontWeight={900} fontSize={label && label.length > 6 ? 34 : 48} fill={INK}>{label ?? "!"}</text></g>;
    case "briefcase": return <g><path d="M -14 -2 L -14 -14 L 14 -14 L 14 -2" fill="none" {...ink} /><rect x={-42} y={-2} width={84} height={58} rx={8} fill="#a7856a" {...ink} /></g>;
    case "balloon": { const sw = Math.sin(frame * 0.07) * 10; return <g><path d={`M 0 0 Q ${sw} -90 ${sw * 1.5} -170`} fill="none" stroke={INK} strokeWidth={4} /><ellipse cx={sw * 1.5} cy={-228} rx={48} ry={58} fill={accent} {...ink} /><path d={`M ${sw * 1.5 - 20} -250 q 6 -18 20 -22`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} /></g>; }
    case "book": return <g><rect x={-34} y={-56} width={68} height={50} rx={4} fill={accent} {...ink} /><path d="M 0 -56 L 0 -6" {...ink} /></g>;
    case "flower": return <g><path d="M 0 4 L 0 -70" stroke="#5bbf4a" strokeWidth={8} strokeLinecap="round" />{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={0} cy={-90} r={14} fill="#ff8fa3" {...ink} strokeWidth={4} transform={`rotate(${r} 0 -76)`} />)}<circle cx={0} cy={-76} r={10} fill="#ffc23c" {...ink} strokeWidth={4} /></g>;
    case "ticket": return <g transform="rotate(-10)"><rect x={-44} y={-30} width={88} height={44} rx={6} fill="#ffc23c" {...ink} /><path d="M -14 -30 L -14 14" stroke={INK} strokeWidth={4} strokeDasharray="6 6" /></g>;
    case "pizza": return <g><path d="M -36 -60 L 36 -60 L 0 10 Z" fill="#ffd27a" {...ink} /><path d="M -36 -60 L 36 -60" stroke="#c98a4a" strokeWidth={14} strokeLinecap="round" />{[[-10, -40], [10, -30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#e0434b" />)}</g>;
    case "trophy": return <g><path d="M -30 -110 L 30 -110 L 24 -64 Q 0 -44 -24 -64 Z" fill="#ffc23c" {...ink} />
      <path d="M -30 -100 q -26 4 -16 26 q 6 10 18 8 M 30 -100 q 26 4 16 26 q -6 10 -18 8" fill="none" {...ink} />
      <path d="M 0 -50 L 0 -20" {...ink} /><rect x={-26} y={-22} width={52} height={22} rx={4} fill="#b8987a" {...ink} />
      <path d="M -12 -96 L -14 -76" stroke="#fff6d8" strokeWidth={7} strokeLinecap="round" /></g>;
    case "flag": { const w = Math.sin(frame * 0.25) * 10; return <g><path d="M 0 30 L 0 -230" {...ink} />
      <path d={`M 0 -230 Q 50 ${-246 + w} 110 ${-226 + w * 0.5} L 110 ${-160 + w * 0.5} Q 50 ${-180 + w} 0 -164 Z`} fill={accent} {...ink} /></g>; }
    case "thumb": return <g><rect x={-24} y={-26} width={48} height={42} rx={14} fill="#fffdf7" {...ink} />
      <rect x={-12} y={-74} width={22} height={52} rx={11} fill="#fffdf7" {...ink} /></g>;
    case "notebook": return <g transform="rotate(-6)"><rect x={-50} y={-70} width={100} height={70} rx={4} fill="#fffdf7" {...ink} />
      {[-52, -38, -24].map((y) => <path key={y} d={`M -36 ${y} L 36 ${y}`} stroke="#9fb7d6" strokeWidth={4} />)}<path d="M -50 -70 L -50 0" stroke={accent} strokeWidth={10} /></g>;
    case "suitcase": return <g><path d="M -16 -84 L -16 -100 L 16 -100 L 16 -84" fill="none" {...ink} /><rect x={-50} y={-84} width={100} height={84} rx={12} fill={accent} {...ink} />
      <path d="M -24 -84 L -24 0 M 24 -84 L 24 0" stroke={INK} strokeWidth={5} /></g>;
    case "chips": return <g transform="rotate(-8)"><path d="M -34 -90 L 34 -90 L 30 4 L -30 4 Z" fill="#ffc23c" {...ink} /><path d="M -34 -90 l 8 -8 l 8 8 l 8 -8 l 8 8 l 8 -8 l 8 8 l 8 -8 l 8 8" fill="none" {...ink} strokeWidth={5} />
      <circle cx={0} cy={-46} r={16} fill="#ff6a3d" /></g>;
    case "dumbbell": return <g><path d="M -40 -10 L 40 -10" {...ink} /><rect x={-58} y={-38} width={24} height={56} rx={6} fill="#3a3846" {...ink} /><rect x={34} y={-38} width={24} height={56} rx={6} fill="#3a3846" {...ink} /></g>;
    case "stone": return <ellipse cx={0} cy={-14} rx={34} ry={20} fill="#b8b2a8" {...ink} />;
    case "pen": return <g transform="rotate(30)"><rect x={-6} y={-70} width={12} height={70} rx={4} fill="#e0434b" {...ink} strokeWidth={5} /></g>;
    case "barbell": return null; // drawn across both hands by <Stickman>
  }
};
