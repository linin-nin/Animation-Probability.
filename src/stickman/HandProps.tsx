import React from "react";
import { INK, LINE } from "./theme";

// Hand-held props. Drawn in the SAME ink weight as the figure, flat fills from the set
// palette or a single bright colour, so props feel like part of the character world.
// Origin = the hand. Props stay upright (no rotation) so they always read clearly.
export type HandProp = "coin" | "phone" | "dice" | "cup" | "sign" | "briefcase" | "balloon" | "book" | "flower" | "ticket" | "pizza";
export const HAND_PROPS: HandProp[] = ["coin", "phone", "dice", "cup", "sign", "briefcase", "balloon", "book", "flower", "ticket", "pizza"];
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
  }
};
