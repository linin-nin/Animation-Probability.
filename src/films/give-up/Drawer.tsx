import React from "react";
import { INK, LINE } from "../../stickman/theme";
import { ClosedNotebook } from "./CloseUps";
import { Cover } from "./Cover";
import { HAND, HAND_BOLD, lerp, rnd } from "./util";

// THE drawer, seen from above and in front (px space, 1920 × 1080). It hides his dream from Scene 3
// on, gathers dust in Scene 4, and is opened again in Scenes 5 and 7.
const ink = { stroke: INK, strokeWidth: LINE * 0.75, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export interface DrawerProps { open: number; notebook?: [number, number, number] | null; papers?: number; cover?: [number, number, number] | null; dust?: number; dark?: number; children?: React.ReactNode }
/** open 0…1. notebook / cover = [x, y, rotation] in drawer space, null = not there. Children (hands, things being put in) are drawn over the furniture and under the light. */
export const Drawer: React.FC<DrawerProps> = ({ open, notebook = null, papers = 0, cover = null, dust = 0, dark = 0, children }) => {
  const TOP = 250, D = 590 * open, front = TOP + D;
  return <g>
    <defs>
      <clipPath id="inside"><rect x={420} y={TOP} width={1080} height={Math.max(0, D)} /></clipPath>
      <linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a1210" stopOpacity={0.75} /><stop offset="0.45" stopColor="#1a1210" stopOpacity={0.12} /><stop offset="1" stopColor="#1a1210" stopOpacity={0} /></linearGradient>
      <radialGradient id="dpool" gradientUnits="userSpaceOnUse" cx={1100} cy={420} r={1300}><stop offset="0" stopColor="#fff3da" /><stop offset="0.45" stopColor="#dcb99c" /><stop offset="1" stopColor="#6d6896" /></radialGradient>
    </defs>
    <rect x={-400} y={-400} width={2800} height={1900} fill="#a87850" />
    <rect x={330} y={-400} width={1260} height={1900} fill="#c08f62" {...ink} />
    <rect x={380} y={870} width={1160} height={330} rx={10} fill="#d3a678" {...ink} /><circle cx={960} cy={1035} r={30} fill="#8a6045" {...ink} />
    <rect x={400} y={TOP - 14} width={1120} height={30} fill="#3a2a22" />
    {open > 0.01 && <g>
      <rect x={392} y={TOP + 8} width={1160} height={D + 120} fill="#000" opacity={0.16} />
      <rect x={400} y={TOP} width={1120} height={D} fill="#d9b186" {...ink} /><rect x={430} y={TOP} width={1060} height={Math.max(0, D - 4)} fill="#a37a54" />
      <g clipPath="url(#inside)"><g transform={`translate(960 ${front - 320})`}>
        {papers > 0 && <g opacity={papers}>
          <g transform="translate(-330 20) rotate(-12)"><rect x={-130} y={-150} width={260} height={300} fill="#fffaf0" {...ink} strokeWidth={6} /><path d="M 0 76 Q -48 40 -92 54 V -16 Q -48 -28 0 8 Q 48 -28 92 -16 V 54 Q 48 40 0 76 V 8" fill="none" {...ink} strokeWidth={7} /></g>
          <g transform="translate(352 40) rotate(9)"><rect x={-140} y={-140} width={280} height={260} fill="#e6f0ee" {...ink} strokeWidth={6} /><path d="M -84 74 L 4 -52 L 88 74 Z" fill="#9db7cf" {...ink} strokeWidth={7} /><path d="M 4 -52 V -104 L 50 -86 L 4 -68" fill="#ff6a3d" {...ink} strokeWidth={6} /></g>
          <g transform="translate(-300 170) rotate(5)"><rect x={-130} y={-60} width={260} height={130} fill="#ffe9b0" {...ink} strokeWidth={6} /><text textAnchor="middle" y={24} fontFamily={HAND_BOLD} fontSize={62} fill={INK}>keep writing!</text></g>
        </g>}
        {notebook && <g transform={`translate(${notebook[0]} ${notebook[1]}) rotate(${notebook[2]}) scale(.98)`}><ClosedNotebook /></g>}
        {papers > 0 && <g opacity={papers} transform="translate(290 -96) rotate(11)"><rect x={-150} y={-106} width={300} height={212} fill="#fff3a8" {...ink} strokeWidth={6} />{["MY DREAM:", "BECOME A", "WRITER."].map((t, i) => <text key={t} textAnchor="middle" y={-38 + i * 58} fontFamily={HAND} fontSize={52} fill={INK}>{t}</text>)}</g>}
        {cover && <g transform={`translate(${cover[0]} ${cover[1]}) rotate(${cover[2]}) scale(1.12) translate(-150 -210)`}><rect x={7} y={9} width={300} height={420} fill="#000" opacity={0.2} /><Cover id="drw" /><rect width={300} height={420} fill="none" {...ink} strokeWidth={5} /></g>}
        {dust > 0 && <g opacity={dust}><rect x={-540} y={-600} width={1080} height={930} fill="#b9ad9d" opacity={0.42} />{Array.from({ length: 120 }, (_, i) => <circle key={i} cx={-520 + rnd(i) * 1040} cy={-290 + rnd(i + 200) * 600} r={2 + rnd(i + 400) * 5} fill="#e4dccd" opacity={0.75} />)}</g>}
      </g><rect x={400} y={TOP} width={1120} height={590} fill="url(#deep)" /></g>
    </g>}
    {/* the front panel comes towards us as it opens */}
    <g transform={`translate(960 ${front}) scale(${lerp(1, 1.05, open)})`}><rect x={-580} y={0} width={1160} height={250} rx={10} fill="#dcae7f" {...ink} /><rect x={-545} y={30} width={1090} height={190} rx={8} fill="none" stroke="#b98a5c" strokeWidth={6} /><circle cy={126} r={31} fill="#8a6045" {...ink} /><circle cx={-8} cy={118} r={8} fill="#c49a76" /></g>
    <rect x={-400} y={-400} width={2800} height={560} fill="#d9ab7c" {...ink} /><path d="M -400 92 H 2400" stroke="#c69565" strokeWidth={8} />
    {children}
    <rect x={-400} y={-400} width={2800} height={1900} fill="url(#dpool)" style={{ mixBlendMode: "multiply" }} /><rect x={-400} y={-400} width={2800} height={1900} fill="#1b1f48" opacity={0.5 * dark} />
  </g>;
};
