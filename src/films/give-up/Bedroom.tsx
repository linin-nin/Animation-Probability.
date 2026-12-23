import React from "react";
import { INK, LINE } from "../../stickman/theme";
import { clamp, HAND, HAND_BOLD, lerp, mixHex, rnd } from "./util";
import { Cover } from "./Cover";

// Alex's bedroom, seen side-on. World units = rig units: floor y = 0, up is negative.
// Same split as the INKLINE style guide: things Alex touches are inked, the rest is flat scenery.
export const DESK = { x0: 78, x1: 650, top: -205 };
export const LAMP = { x: 560, y: -372 };
export const CHAIR_X = 0;
export const PIN = { x: 985, y: -470, k: 0.44 };     // centre of the cover on the wall
export const NOTE = { x: 1200, y: -675 };

/** View of the world: centre (cx, cy), zoom = px per unit. */
export const Camera: React.FC<{ cx: number; cy: number; z: number; rot?: number; children: React.ReactNode }> = ({ cx, cy, z, rot = 0, children }) => (
  <g transform={`translate(960 540) rotate(${rot}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
const ink = { stroke: INK, strokeWidth: LINE * 0.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const Window: React.FC<{ f: number; morning: number; moon: number }> = ({ f, morning: m, moon }) => {
  const x = -345, y = -905, w = 350, h = 440;
  const mx = x + lerp(40, w - 40, moon), my = y + 90 + 60 * Math.pow((moon - 0.5) * 2, 2);
  return <g>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixHex("#26346e", "#a9d3ee", m)} /><stop offset="1" stopColor={mixHex("#5a6bb0", "#ffe2b0", m)} /></linearGradient>
      <clipPath id="glass"><rect x={x} y={y} width={w} height={h} rx={6} /></clipPath>
    </defs>
    <rect x={x - 20} y={y - 20} width={w + 40} height={h + 40} rx={10} fill="#f4ecdc" />
    <g clipPath="url(#glass)">
      <rect x={x} y={y} width={w} height={h} fill="url(#sky)" />
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={x + rnd(i) * w} cy={y + rnd(i + 40) * h * 0.7} r={1.6 + rnd(i + 80) * 2.2} fill="#fff8df" opacity={(1 - m) * (0.55 + 0.45 * Math.sin(f * 0.06 + i * 2))} />)}
      <g opacity={1 - m}><circle cx={mx} cy={my} r={74} fill="#dfe6ff" opacity={0.18} /><circle cx={mx} cy={my} r={38} fill="#fdf6da" /><circle cx={mx - 10} cy={my - 8} r={7} fill="#e9dfb9" /><circle cx={mx + 12} cy={my + 10} r={5} fill="#e9dfb9" /></g>
      <circle cx={x + 235} cy={y + h - 95 - 60 * m} r={52} fill="#ffd27a" opacity={m} />
      {[[0, 120, 90], [80, 170, 110], [185, 110, 80], [255, 190, 120]].map(([dx, hh, ww], i) => <g key={i}><rect x={x + dx} y={y + h - hh} width={ww} height={hh} fill={mixHex(i % 2 ? "#39457f" : "#2f3a70", i % 2 ? "#c3b9a8" : "#d2c7b3", m)} />
        {[0, 1, 2, 3].map((k) => rnd(i * 7 + k) > 0.45 && <rect key={k} x={x + dx + 16 + (k % 2) * 34} y={y + h - hh + 18 + Math.floor(k / 2) * 38} width={16} height={20} fill="#ffd98a" opacity={0.9 * (1 - m)} />)}</g>)}
    </g>
    <path d={`M ${x + w / 2} ${y} V ${y + h} M ${x} ${y + h * 0.46} H ${x + w}`} stroke="#f4ecdc" strokeWidth={13} />
    <rect x={x - 36} y={y + h + 16} width={w + 72} height={20} rx={6} fill="#e3d6bd" />
    {[-1, 1].map((s) => { const e = s < 0 ? x - 46 : x + w + 46, sw = Math.sin(f * 0.025 + s) * 7; return <path key={s} d={`M ${e} ${y - 40} H ${e - s * 104} Q ${e - s * 74 + sw} ${y + h * 0.5} ${e - s * 96 + sw} ${y + h + 78} H ${e - s * 2} Z`} fill={s < 0 ? "#b4c0dc" : "#bcc8e2"} />; })}
    <path d={`M ${x - 70} ${y - 42} H ${x + w + 70}`} stroke="#b08e6b" strokeWidth={14} strokeLinecap="round" />
  </g>;
};

const Clock: React.FC<{ x: number; y: number; minutes: number }> = ({ x, y, minutes }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={58} fill="#fffaf0" stroke="#b08e6b" strokeWidth={12} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 -44 V -38" stroke="#8f8576" strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
    <path d="M 0 0 V -24" stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${minutes / 2})`} />
    <path d="M 0 0 V -37" stroke={INK} strokeWidth={5.5} strokeLinecap="round" transform={`rotate(${minutes * 6})`} />
    <circle r={5} fill={INK} />
  </g>
);

const Bed: React.FC = () => (
  <g transform="translate(-720 0)">
    <rect x={-330} y={-330} width={46} height={330} rx={12} fill="#b28a63" /><rect x={300} y={-190} width={40} height={190} rx={12} fill="#b28a63" />
    <rect x={-290} y={-96} width={600} height={60} fill="#c39c74" />
    <rect x={-288} y={-158} width={592} height={72} rx={22} fill="#f3efe6" />
    <path d="M -110 -178 Q 90 -204 304 -168 V -66 Q 100 -50 -120 -64 Z" fill="#8fa9cf" /><path d="M -110 -178 Q -92 -182 -60 -186 L -66 -60 L -120 -64 Z" fill="#c7d5ea" />
    <rect x={-276} y={-206} width={150} height={62} rx={28} fill="#fffaf0" />
  </g>
);

const Shelf: React.FC = () => (
  <g transform="translate(1225 0)">
    <rect x={-135} y={-240} width={270} height={240} rx={6} fill="#b28a63" />
    {[-228, -118].map((y, r) => <g key={r}><rect x={-121} y={y} width={242} height={100} fill="#8f6c4b" />
      {Array.from({ length: 9 }, (_, i) => { const h = 58 + rnd(i + r * 20) * 32, lean = i === 6 ? 9 : 0; return <rect key={i} x={-114 + i * 25} y={y + 100 - h} width={20} height={h} rx={2} transform={`rotate(${lean} ${-114 + i * 25} ${y + 100})`} fill={["#d9705a", "#e8b65a", "#7da892", "#6f8fc4", "#c98fae", "#efe4cd"][(i * 5 + r * 2) % 6]} />; })}</g>)}
    <g transform="translate(-66 -240)"><path d="M -26 -46 H 26 L 19 0 H -19 Z" fill="#d9825f" />{[-38, -14, 12, 36].map((a) => <path key={a} d="M 0 -44 Q -16 -80 0 -112 Q 16 -80 0 -44 Z" fill="#7da892" transform={`rotate(${a} 0 -44)`} />)}</g>
  </g>
);

const Paper: React.FC<{ x: number; y: number; w: number; h: number; r: number; fill?: string; tape?: string; children?: React.ReactNode }> = ({ x, y, w, h, r, fill = "#fffaf0", tape = "#e9c46a", children }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-w / 2 + 5} y={-h / 2 + 7} width={w} height={h} fill="#000" opacity={0.13} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={2} fill={fill} />{children}
    <rect x={-20} y={-h / 2 - 9} width={40} height={17} fill={tape} opacity={0.85} transform={`rotate(-3 0 ${-h / 2})`} />
  </g>
);
const pen = (w = 5) => ({ fill: "none", stroke: INK, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

/** The dream wall. `cover` = 0 not there, 1 pinned; `coverRot` lets it swing as the pin goes in. */
export const DreamWall: React.FC<{ cover: boolean; coverRot?: number }> = ({ cover, coverRot = 0 }) => (
  <g>
    {/* open book with stars rising from it */}
    <Paper x={820} y={-715} w={150} h={170} r={-4}><g {...pen()}><path d="M 0 48 Q -28 26 -56 34 V -8 Q -28 -16 0 6 Q 28 -16 56 -8 V 34 Q 28 26 0 48 V 6" /><path d="M -40 6 L -16 12 M -40 20 L -16 26 M 40 6 L 16 12 M 40 20 L 16 26" strokeWidth={3} /></g>
      {[[-30, -36, 11], [4, -54, 14], [34, -32, 9]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s / 10})`} d="M 0 -10 L 3 -3 L 10 -3 L 4 2 L 6 9 L 0 5 L -6 9 L -4 2 L -10 -3 L -3 -3 Z" fill="#ffc23c" stroke={INK} strokeWidth={3} strokeLinejoin="round" />)}</Paper>
    {/* keep writing */}
    <Paper x={990} y={-755} w={158} h={92} r={3} fill="#ffe9b0" tape="#d9705a"><text textAnchor="middle" fontFamily={HAND_BOLD} fontSize={42} fill={INK} y={-2}>keep</text><text textAnchor="middle" fontFamily={HAND_BOLD} fontSize={42} fill={INK} y={31}>writing!</text></Paper>
    {/* THE NOTE */}
    <Paper x={NOTE.x} y={NOTE.y} w={236} h={190} r={-2.5} fill="#fff3a8" tape="#6f8fc4">
      <text textAnchor="middle" fontFamily={HAND} fontSize={41} fill={INK} y={-36}>MY DREAM:</text>
      <text textAnchor="middle" fontFamily={HAND} fontSize={41} fill={INK} y={16}>BECOME A</text>
      <text textAnchor="middle" fontFamily={HAND} fontSize={47} fill={INK} y={66}>WRITER.</text>
      <path d="M -62 76 Q 0 70 64 77" {...pen(4)} stroke="#ff6a3d" />
    </Paper>
    {/* typewriter */}
    <Paper x={810} y={-500} w={150} h={132} r={3} tape="#7da892"><g {...pen()}><path d="M -48 40 L -38 0 H 38 L 48 40 Z" fill="#9fc3b3" /><path d="M -30 0 V -44 H 30 V 0" fill="#fff" /><path d="M -46 0 H 46" strokeWidth={9} /><path d="M -18 -30 H 18 M -18 -18 H 8" strokeWidth={3} /></g>{[-24, -8, 8, 24].map((x) => <g key={x}><circle cx={x} cy={14} r={4} fill={INK} /><circle cx={x * 1.15} cy={28} r={4} fill={INK} /></g>)}</Paper>
    {/* stack of books */}
    <Paper x={1165} y={-460} w={148} h={150} r={-3}><g {...pen()}><rect x={-46} y={26} width={94} height={24} rx={4} fill="#d9705a" /><rect x={-38} y={2} width={80} height={24} rx={4} fill="#e8b65a" /><rect x={-44} y={-22} width={84} height={24} rx={4} fill="#6f8fc4" /><path d="M -4 -26 C -20 -44 4 -50 0 -62 C 18 -48 20 -34 6 -26" fill="#ffc23c" /></g></Paper>
    {/* mountain and flag */}
    <Paper x={1330} y={-478} w={130} h={156} r={4} fill="#e6f0ee" tape="#e9c46a"><g {...pen()}><path d="M -48 44 L 2 -30 L 50 44 Z" fill="#9db7cf" /><path d="M -14 -6 L 0 6 L 14 -10" /><path d="M 2 -30 V -60 L 28 -50 L 2 -40" fill="#ff6a3d" /></g></Paper>
    {cover && <g transform={`translate(${PIN.x} ${PIN.y - 84}) rotate(${coverRot}) scale(${PIN.k}) translate(-150 -18)`}><rect x={8} y={12} width={300} height={420} fill="#000" opacity={0.15} /><Cover id="wall" /><circle cx={150} cy={16} r={14} fill="#e0434b" stroke={INK} strokeWidth={6} /></g>}
  </g>
);

export const DeskLamp: React.FC<{ on: number }> = ({ on }) => (
  <g>
    <path d={`M 596 ${DESK.top} V -300 L ${LAMP.x + 6} -396`} fill="none" {...ink} strokeWidth={11} />
    <ellipse cx={596} cy={DESK.top - 4} rx={36} ry={9} fill="#e0674f" {...ink} />
    <g transform={`translate(${LAMP.x} ${LAMP.y}) rotate(24)`}><ellipse cx={0} cy={6} rx={42} ry={11} fill={mixHex("#cfc3a6", "#fff2b8", on)} /><path d="M -46 6 Q -36 -52 0 -54 Q 36 -52 46 6 Z" fill="#e0674f" {...ink} /></g>
  </g>
);

/** Desk in ink (Alex touches it). A drawer unit sits on the right: it matters later in the film. */
export const Desk: React.FC<{ pages?: number; lampOn: number; notebook?: boolean }> = ({ pages = 0, lampOn, notebook = true }) => (
  <g>
    <rect x={430} y={-182} width={190} height={182} fill="#c08f62" {...ink} />
    {[0, 1, 2].map((i) => <g key={i}><rect x={446} y={-168 + i * 55} width={158} height={42} rx={4} fill="#d3a678" {...ink} strokeWidth={5} /><circle cx={525} cy={-147 + i * 55} r={6} fill={INK} /></g>)}
    <path d="M 112 -180 V 0" {...ink} strokeWidth={20} /><path d="M 112 -180 V -4" stroke="#c08f62" strokeWidth={9} />
    <rect x={DESK.x0} y={DESK.top} width={DESK.x1 - DESK.x0} height={25} rx={6} fill="#d9ab7c" {...ink} />
    <DeskLamp on={lampOn} />
    {/* pencil cup, ink pot, finished pages */}
    <g transform={`translate(470 ${DESK.top - 4})`}><path d="M -8 -40 L -14 -76 M 2 -40 L 4 -84 M 10 -40 L 20 -72" fill="none" {...ink} stroke="#e8a13c" strokeWidth={8} /><path d="M -20 -46 H 20 L 16 0 H -16 Z" fill="#7da892" {...ink} strokeWidth={6} /></g>
    {pages > 0 && Array.from({ length: Math.ceil(pages) }, (_, i) => <rect key={i} x={318 + (rnd(i) - 0.5) * 10} y={DESK.top - 9 - i * 5} width={104} height={5} fill={i % 2 ? "#fffaf0" : "#e8dfcc"} stroke={INK} strokeWidth={1.6} />)}
    {notebook && <g><path d={`M 124 ${DESK.top - 6} H 296`} {...ink} stroke={INK} strokeWidth={13} /><path d={`M 126 ${DESK.top - 6} H 294`} stroke="#c4553f" strokeWidth={6} strokeLinecap="round" />
      <path d={`M 128 ${DESK.top - 11} V ${DESK.top - 19} Q 168 ${DESK.top - 36} 210 ${DESK.top - 18} Q 252 ${DESK.top - 36} 292 ${DESK.top - 19} V ${DESK.top - 11} Z`} fill="#fffaf0" stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>}
  </g>
);

/** Chair in ink, hip at x, seat height matched to the rig's `sit` pose. */
export const Chair: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`} fill="none" {...ink} strokeWidth={13}>
    <path d="M -58 -98 L -66 0 M 52 -98 L 58 0 M -58 -98 Q -66 -190 -78 -262" /><path d="M -62 -98 H 54" strokeWidth={22} /><path d="M -62 -98 H 54" stroke="#c08f62" strokeWidth={9} />
    <path d="M -72 -258 Q -66 -220 -66 -190" strokeWidth={26} /><path d="M -72 -258 Q -66 -220 -66 -190" stroke="#c08f62" strokeWidth={12} />
  </g>
);

export interface RoomProps { f: number; morning?: number; moon?: number; minutes?: number; cover?: boolean; coverRot?: number; pages?: number; chairX?: number; notebook?: boolean; lightX?: number; children?: React.ReactNode }
/** The full set. Children (Alex) are drawn in front of the furniture and under the light. */
export const Bedroom: React.FC<RoomProps> = ({ f, morning: m = 0, moon = 0.35, minutes = 20 * 60 + 40, cover = false, coverRot, pages = 0, chairX = CHAIR_X, notebook = true, lightX = LAMP.x - 60, children }) => {
  const id = `night${Math.round(lightX)}`; // dissolves show two rooms at once, so each light needs its own id
  const lampOn = 1 - m, flick = 1 + 0.012 * Math.sin(f * 0.21) + 0.008 * Math.sin(f * 0.53);
  return <g>
    <defs>
      {/* light map: multiplied over everything, so walls, props and Alex share one light */}
      <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={lightX} cy={-330} r={1480 * flick}>
        <stop offset="0" stopColor="#fff6dc" /><stop offset="0.17" stopColor="#ffe6b4" /><stop offset="0.4" stopColor="#d6b096" /><stop offset="0.68" stopColor="#7f7fae" /><stop offset="1" stopColor="#535a98" />
      </radialGradient>
      <radialGradient id="bulb" gradientUnits="userSpaceOnUse" cx={LAMP.x - 8} cy={LAMP.y + 24} r={330}><stop offset="0" stopColor="#fff0b8" stopOpacity={0.75} /><stop offset="0.35" stopColor="#ffd98a" stopOpacity={0.26} /><stop offset="1" stopColor="#ffd98a" stopOpacity={0} /></radialGradient>
      <linearGradient id="shaft" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor={mixHex("#b9c8ff", "#ffe3a0", m)} stopOpacity={lerp(0.1, 0.5, m)} /><stop offset="1" stopColor={mixHex("#b9c8ff", "#ffe3a0", m)} stopOpacity={0} /></linearGradient>
    </defs>
    <rect x={-2000} y={-1700} width={4400} height={1700} fill="#ead9bd" />
    {Array.from({ length: 34 }, (_, i) => <rect key={i} x={-1700 + i * 110} y={-1700} width={46} height={1700} fill="#e5d2b3" />)}
    <rect x={-2000} y={-40} width={4400} height={40} fill="#f4ecdc" />
    <rect x={-2000} y={0} width={4400} height={900} fill="#c99f73" />
    {[34, 84, 156, 250].map((y, r) => <path key={y} d={`M -2000 ${y} H 2400 ${Array.from({ length: 12 }, (_, i) => `M ${-1900 + i * 380 + r * 130} ${y} v ${[50, 72, 94, 200][r]}`).join(" ")}`} stroke="#b58a5f" strokeWidth={5} fill="none" />)}
    <ellipse cx={250} cy={92} rx={620} ry={62} fill="#8fa9cf" /><ellipse cx={250} cy={92} rx={560} ry={50} fill="none" stroke="#dfe7f3" strokeWidth={8} />
    <Window f={f} morning={m} moon={moon} />
    <Bed /><Shelf /><Clock x={330} y={-800} minutes={minutes} />
    <DreamWall cover={cover} coverRot={coverRot} />
    <ellipse cx={360} cy={8} rx={330} ry={16} fill="#000" opacity={0.13} />
    <Desk pages={pages} lampOn={lampOn} notebook={notebook} />
    <Chair x={chairX} />
    <g opacity={lampOn}><circle cx={LAMP.x - 8} cy={LAMP.y + 24} r={330 * flick} fill="url(#bulb)" />
      {Array.from({ length: 22 }, (_, i) => { const p = (rnd(i) + f * (0.0006 + rnd(i + 9) * 0.0008)) % 1; return <circle key={i} cx={330 + rnd(i + 30) * 330 + Math.sin(f * 0.012 + i) * 26} cy={-215 - p * 330} r={1.5 + rnd(i + 50) * 1.8} fill="#fff3cf" opacity={0.75 * Math.sin(p * Math.PI) * clamp(1 - Math.abs(p - 0.4))} />; })}</g>
    {children}
    <g style={{ mixBlendMode: "multiply" }}>
      <rect x={-2000} y={-1700} width={4400} height={2600} fill={`url(#${id})`} opacity={1 - m} />
      <rect x={-2000} y={-1700} width={4400} height={2600} fill="#fff0d6" opacity={m} />
    </g>
    <path d="M -345 -900 H 5 L 330 180 H -160 Z" fill="url(#shaft)" />
  </g>;
};
