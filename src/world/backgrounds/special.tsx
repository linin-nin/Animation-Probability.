import React from "react";
import { Ctx, Fill, Rep, range, rnd } from "./kit";
import { PAPER, SET } from "../../stickman/theme";

// Mood / abstract stages: for explanations, flashbacks, dreams, inner thoughts and big
// dramatic beats. They ignore time of day (they aren't real places).
type Draw = (c: Ctx) => React.ReactNode;
const groundLine = (c: Ctx, color = SET.groundLine) => <path d={`M ${c.x0} ${c.G} L ${c.x1} ${c.G}`} stroke={color} strokeWidth={6} strokeLinecap="round" />;

export const SPECIAL: Record<string, Draw> = {
  paper: (c) => <g>
    <Fill c={c} color={PAPER} />
    <circle cx={c.W / 2} cy={c.G - 300 * c.s} r={430 * c.s} fill="#ebe4d6" />
    {groundLine(c)}
    {range(c.x0, c.x1, 90).map((x, i) => <path key={i} d={`M ${x + (i % 3) * 13} ${c.G + 26 + (i % 2) * 18} l ${22 + (i % 4) * 6} 0`} stroke={SET.detail} strokeWidth={4} strokeLinecap="round" />)}
  </g>,

  blank: (c) => <g><Fill c={c} color={PAPER} />{groundLine(c, "#d9d0bf")}</g>,

  graph: (c) => <g>
    <Fill c={c} color="#f5f3ec" />
    {range(c.x0, c.x1, 40).map((x, i) => <path key={`v${i}`} d={`M ${x} ${-c.H} L ${x} ${c.H * 2}`} stroke={i % 5 ? "#e3e6ea" : "#cfd6de"} strokeWidth={i % 5 ? 2 : 3} />)}
    {range(-c.H, c.H * 2, 40).map((y, i) => <path key={`h${i}`} d={`M ${c.x0} ${y} L ${c.x1} ${y}`} stroke={i % 5 ? "#e3e6ea" : "#cfd6de"} strokeWidth={i % 5 ? 2 : 3} />)}
    {groundLine(c, "#9aa6b2")}
  </g>,

  dramatic: (c) => { const cx = c.W / 2, cy = c.G - 330 * c.s, n = 28, R = c.W * 2; return <g>
    <Fill c={c} color="#f6d9b8" />
    <g transform={`translate(${cx} ${cy}) rotate(${c.f * 0.3})`}>{range(0, n, 1).map((i) => { const a = (i / n) * Math.PI * 2, b = ((i + 0.5) / n) * Math.PI * 2;
      return <path key={i} d={`M 0 0 L ${Math.cos(a) * R} ${Math.sin(a) * R} L ${Math.cos(b) * R} ${Math.sin(b) * R} Z`} fill="#f2c39a" />; })}</g>
    <circle cx={cx} cy={cy} r={360 * c.s} fill="#fbe8cf" />
    {groundLine(c, "#d9a47c")}
  </g>; },

  thought: (c) => <g>
    <Fill c={c} color="#e7e3f2" />
    {range(0, 26, 1).map((i) => { const y = (c.G - rnd(i) * c.H * 1.1) - ((c.f * (0.4 + rnd(i + 3))) % 200); return <circle key={i} cx={c.x0 + rnd(i + 9) * c.bw} cy={y} r={(30 + rnd(i + 5) * 90) * c.s} fill="#f3f0fa" />; })}
    {groundLine(c, "#c9c1de")}
  </g>,

  flashback: (c) => <g>
    <Fill c={c} color="#eadcc0" />
    <circle cx={c.W / 2} cy={c.G - 300 * c.s} r={520 * c.s} fill="#f2e7d0" />
    {range(0, 220, 1).map((i) => <circle key={i} cx={c.x0 + rnd(i) * c.bw} cy={-c.H * 0.2 + rnd(i + 300) * c.H * 1.4} r={1.6 + rnd(i + 7) * 2} fill="#cdb990" opacity={rnd(i + Math.floor(c.f / 3)) > 0.5 ? 0.6 : 0.2} />)}
    {groundLine(c, "#b8a27a")}
    <defs><radialGradient id="fbVignette" cx="50%" cy="50%" r="75%"><stop offset="55%" stopColor="#b8a27a" stopOpacity={0} /><stop offset="100%" stopColor="#8f7a55" stopOpacity={0.45} /></radialGradient></defs>
    <rect x={0} y={0} width={c.W} height={c.H} fill="url(#fbVignette)" />
  </g>,

  dream: (c) => <g>
    <Fill c={c} color="#e9def0" />
    <rect x={c.x0} y={c.G - 500 * c.s} width={c.bw} height={500 * c.s} fill="#f6e1e8" />
    <Rep c={c} step={520 * c.s}>{(x, i) => { const y = c.G - (380 + rnd(i) * 600) * c.s + Math.sin(c.f * 0.03 + i) * 16;
      return <g fill="#fbf6fb"><ellipse cx={x} cy={y} rx={150 * c.s} ry={50 * c.s} /><ellipse cx={x + 60 * c.s} cy={y - 40 * c.s} rx={90 * c.s} ry={50 * c.s} /></g>; }}</Rep>
    {range(0, 30, 1).map((i) => <text key={i} x={c.x0 + rnd(i) * c.bw} y={c.G - rnd(i + 40) * c.H} fontSize={(20 + rnd(i + 2) * 24) * c.s} fill="#f3c9d9" opacity={0.5 + 0.5 * Math.abs(Math.sin(c.f * 0.05 + i))}>★</text>)}
    {groundLine(c, "#d9c3df")}
  </g>,

  spotlight: (c) => { const sw = Math.sin(c.f * 0.02) * 30; return <g>
    <Fill c={c} color="#3a3d55" />
    <path d={`M ${c.W / 2 - 80 * c.s + sw} ${-c.H} L ${c.W / 2 - 460 * c.s} ${c.G} L ${c.W / 2 + 460 * c.s} ${c.G} L ${c.W / 2 + 80 * c.s + sw} ${-c.H} Z`} fill="#f3eee4" opacity={0.16} />
    <rect x={c.x0} y={c.G} width={c.bw} height={c.H} fill="#2f3247" />
    <ellipse cx={c.W / 2} cy={c.G} rx={460 * c.s} ry={70 * c.s} fill="#f3eee4" opacity={0.3} />
  </g>; },

  void: (c) => <g><Fill c={c} color="#3a3d55" /><path d={`M ${c.x0} ${c.G} L ${c.x1} ${c.G}`} stroke="#4c5070" strokeWidth={6} /></g>,
};
