import React from "react";
import { INK, LINE, SET } from "../stickman/theme";

// Furniture and objects that characters INTERACT with (sit on, lean on, hide behind).
// Unlike the backdrop, these are drawn in ink, same weight as the characters, so that
// contact points (hand on table, bottom on chair) look solid. Heights match the rig:
// a chair seat sits exactly where the `sit` pose puts the hips.
export type SetPropName = "chair" | "table" | "desk" | "bench" | "door" | "box" | "sign" | "tree" | "plant" | "slot";
export const SET_PROPS: SetPropName[] = ["chair", "table", "desk", "bench", "door", "box", "sign", "tree", "plant", "slot"];
/** Props drawn in FRONT of the actors (so they hide legs/bodies naturally). */
export const FRONT_PROPS = new Set<SetPropName>(["table", "desk", "box"]);

const ink = { stroke: INK, strokeWidth: LINE * 0.85, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const SetProp: React.FC<{ name: SetPropName; x: number; y: number; s: number; facing?: 1 | -1; label?: string; frame: number; w?: number }> = ({ name, x, y, s, facing = 1, label, frame, w = 1 }) => {
  const g = (el: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>{el}</g>;
  switch (name) {
    case "chair": return g(<g>
      <path d="M -60 -108 L 60 -108" {...ink} strokeWidth={LINE * 1.2} /><path d="M -50 -108 L -50 0 M 50 -108 L 50 0" {...ink} />
      <path d="M -60 -108 L -64 -290" {...ink} /><rect x={-80} y={-290} width={26} height={110} rx={10} fill={SET.wood} {...ink} /></g>);
    case "table": return g(<g><rect x={-180 * w} y={-196} width={360 * w} height={26} rx={10} fill={SET.wood} {...ink} /><path d={`M ${-150 * w} -170 L ${-150 * w} 0 M ${150 * w} -170 L ${150 * w} 0`} {...ink} /></g>);
    case "desk": return g(<g><rect x={-200 * w} y={-210} width={400 * w} height={210} rx={10} fill={SET.wood} {...ink} />
      <rect x={-70} y={-330} width={150} height={100} rx={10} fill="#3a3846" {...ink} /><rect x={-56} y={-318} width={122} height={74} rx={4} fill={`hsl(${185 + 10 * Math.sin(frame * 0.05)} 60% 80%)`} />
      <path d="M -10 -230 L -20 -210 L 30 -210 L 20 -230" fill="#3a3846" {...ink} /></g>);
    case "bench": return g(<g><rect x={-230 * w} y={-120} width={460 * w} height={26} rx={10} fill={SET.wood} {...ink} /><rect x={-230 * w} y={-230} width={460 * w} height={60} rx={10} fill={SET.wood} {...ink} />
      <path d={`M ${-190 * w} -94 L ${-190 * w} 0 M ${190 * w} -94 L ${190 * w} 0 M ${-200 * w} -170 L ${-200 * w} -120 M ${200 * w} -170 L ${200 * w} -120`} {...ink} /></g>);
    case "door": return g(<g><rect x={-110} y={-480} width={220} height={480} rx={8} fill={SET.woodDark} {...ink} /><circle cx={70} cy={-240} r={14} fill="#ffc23c" {...ink} strokeWidth={6} /></g>);
    case "box": return g(<g><rect x={-90} y={-150} width={180} height={150} rx={6} fill="#d9b88f" {...ink} /><path d="M -90 -110 L 90 -110 M -20 -150 L -20 -110 M 20 -150 L 20 -110" {...ink} strokeWidth={6} /></g>);
    case "sign": return g(<g><path d="M 0 0 L 0 -300" {...ink} /><rect x={-150} y={-440} width={300} height={150} rx={14} fill="#fffdf7" {...ink} />
      <text x={0} y={-345} textAnchor="middle" fontFamily="Arial Black, Arial" fontWeight={900} fontSize={label && label.length > 8 ? 40 : 60} fill={INK} transform={facing === -1 ? "scale(-1 1)" : undefined}>{label ?? ""}</text></g>);
    case "tree": return g(<g><path d="M 0 0 L 0 -340 M 0 -220 L 60 -290" {...ink} strokeWidth={LINE * 1.4} /><circle cx={0} cy={-420} r={130} fill={SET.near} {...ink} /></g>);
    case "plant": return g(<g><path d="M -40 0 L -50 -110 L 50 -110 L 40 0 Z" fill="#d98b5f" {...ink} /><path d="M 0 -110 Q -60 -200 -40 -250 M 0 -110 Q 10 -220 40 -260 M 0 -110 Q 60 -170 80 -190" {...ink} stroke="#5bbf4a" /></g>);
    case "slot": { const r = Math.floor(frame / 3); return g(<g><rect x={-120} y={-420} width={240} height={420} rx={20} fill="#ff5c8a" {...ink} />
      <rect x={-90} y={-340} width={180} height={110} rx={10} fill="#fffdf7" {...ink} />
      {[-55, 0, 55].map((dx, i) => <text key={i} x={dx} y={-268} textAnchor="middle" fontSize={56} fontWeight={900} fontFamily="Arial Black, Arial" fill={INK}>{["7", "★", "◆", "?"][(r + i * 2) % 4]}</text>)}
      <path d="M 120 -330 L 160 -380" {...ink} /><circle cx={164} cy={-386} r={18} fill="#ffc23c" {...ink} strokeWidth={6} /></g>); }
  }
};
