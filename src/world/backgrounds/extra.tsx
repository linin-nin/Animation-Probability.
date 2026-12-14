import React from "react";
import { Ctx, Rep, Wall, Ground, Window, Frame, Fill, Sky, Buildings, Tree, Txt, range, rnd, WINDOW } from "./kit";

// Sets added for "The Art of Unfairness": the poor home, the rich home, the corner
// office, the school gate and a black stage for titles. Same rules as every set:
// flat, no outlines, low saturation, sized by c.s, drawn across the whole band.
type Draw = (c: Ctx) => React.ReactNode;

export const EXTRA_SETS: Record<string, Draw> = {
  // small, old room: stained ceiling line, cracks, a patch of bare brick, one tiny window
  shack: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#d9cfbd" base="#c4b8a2" />
    <rect x={c.x0} y={c.G - 1000 * s} width={c.bw} height={60 * s} fill="#bfb39c" />
    <Rep c={c} step={900 * s}>{(x, i) => <g>
      <ellipse cx={x + 300 * s} cy={c.G - 930 * s} rx={120 * s} ry={50 * s} fill="#c2b28f" opacity={0.7} />
      <path d={`M ${x + 120 * s} ${c.G - 820 * s} l ${30 * s} ${60 * s} l ${-20 * s} ${50 * s} l ${34 * s} ${70 * s}`} stroke="#b3a68e" strokeWidth={5} fill="none" />
      <g opacity={0.8}>{range(0, 3, 1).map((r) => range(0, 4, 1).map((k) => <rect key={`${r}${k}`} x={x + (560 + k * 52 + (r % 2) * 26) * s} y={c.G - (420 - r * 30) * s} width={46 * s} height={24 * s} rx={3} fill="#c99d82" />))}</g>
      <Window c={c} x={x + 640 * s} y={c.G - 760 * s} w={150 * s} h={150 * s} frame="#b3a68e" />
      <path d={`M ${x + 650 * s} ${c.G - 750 * s} l ${60 * s} ${40 * s}`} stroke="#9a8f7c" strokeWidth={4} />
      {rnd(i) > 0.3 && <Frame c={c} x={x + 330 * s} y={c.G - 700 * s} w={110 * s} h={90 * s} frame="#b3a68e" inner="#e7d9c4" />}
    </g>}</Rep>
    <Ground c={c} color="#bfb09a" edge="#a99a83" />
    {range(c.x0, c.x1, 160 * s).map((x, i) => <path key={i} d={`M ${x} ${c.G + 10} L ${x + 20 * s} ${c.H * 2}`} stroke="#b1a38b" strokeWidth={4} />)}
  </g>; },

  // spacious bedroom/living room: tall windows onto a garden, soft rug, panelled walls
  mansion: (c) => { const s = c.s; const out = WINDOW[c.time]; return <g>
    <Wall c={c} color="#efe7f0" base="#ddd0e0" />
    {range(c.x0, c.x1, 220 * s).map((x, i) => <rect key={i} x={x + 20 * s} y={c.G - 300 * s} width={180 * s} height={230 * s} rx={10} fill="none" stroke="#e2d7e5" strokeWidth={6} />)}
    <Rep c={c} step={1100 * s}>{(x) => <g>
      <g transform={`translate(${x + 120 * s} ${c.G - 980 * s})`}>
        <path d={`M 0 ${700 * s} L 0 ${160 * s} Q ${210 * s} ${-60 * s} ${420 * s} ${160 * s} L ${420 * s} ${700 * s} Z`} fill={out} />
        {c.time !== "night" && <g>
          <rect x={0} y={560 * s} width={420 * s} height={140 * s} fill="#bcd3b0" />
          {[60, 200, 340].map((tx, j) => <g key={j}><rect x={(tx - 8) * s} y={(470 - j * 10) * s} width={16 * s} height={100 * s} fill="#b8987a" />
            <circle cx={tx * s} cy={(430 - j * 10) * s} r={(70 + j * 6) * s} fill="#a9c7a0" /></g>)}
          {[40, 120, 300, 380].map((fx, j) => <circle key={j} cx={fx * s} cy={620 * s} r={12 * s} fill={["#ff8fa3", "#ffc23c", "#ffffff", "#ff8fa3"][j]} />)}
        </g>}
        <path d={`M ${210 * s} ${0} L ${210 * s} ${700 * s} M 0 ${400 * s} L ${420 * s} ${400 * s}`} stroke="#e6dbe8" strokeWidth={14 * s} />
        <path d={`M ${-40 * s} ${100 * s} Q ${-10 * s} ${400 * s} ${-50 * s} ${720 * s} L ${30 * s} ${720 * s} Q ${50 * s} ${400 * s} ${20 * s} ${100 * s} Z`} fill="#d5bcd9" />
        <path d={`M ${460 * s} ${100 * s} Q ${430 * s} ${400 * s} ${470 * s} ${720 * s} L ${390 * s} ${720 * s} Q ${370 * s} ${400 * s} ${400 * s} ${100 * s} Z`} fill="#d5bcd9" />
      </g>
      <Frame c={c} x={x + 700 * s} y={c.G - 760 * s} w={240 * s} h={180 * s} frame="#d9b45a" inner="#cfe0e4" />
    </g>}</Rep>
    <Ground c={c} color="#e4d9cf" edge="#d6c8bb" />
    <ellipse cx={c.W / 2} cy={c.G + 70 * s} rx={620 * s} ry={50 * s} fill="#d9c3cf" opacity={0.8} />
  </g>; },

  // corner office: floor-to-ceiling glass and the skyline
  skyoffice: (c) => { const s = c.s; return <g>
    <Sky c={c} low={300} />
    <g transform={`translate(0 ${-260 * s})`}><Buildings c={c} colors={["#b9c4cf", "#aab6c3", "#c3ccd6"]} win="#dde5ec" min={500} max={1000} step={300} /></g>
    {range(c.x0, c.x1, 300 * s).map((x, i) => <rect key={i} x={x} y={-c.H} width={18 * s} height={c.H * 3} fill="#9aa3ad" />)}
    <rect x={c.x0} y={c.G - 30 * s} width={c.bw} height={30 * s} fill="#9aa3ad" />
    <Ground c={c} color="#cfc7bd" edge="#bdb3a7" />
  </g>; },

  // outside the school: one building facade for everyone
  schoolgate: (c) => { const s = c.s; return <g>
    <Sky c={c} />
    <Rep c={c} step={1500 * s}>{(x) => <g>
      <rect x={x} y={c.G - 620 * s} width={1300 * s} height={620 * s} fill="#e3cbb0" />
      <path d={`M ${x - 30 * s} ${c.G - 620 * s} L ${x + 650 * s} ${c.G - 800 * s} L ${x + 1330 * s} ${c.G - 620 * s} Z`} fill="#c9a98a" />
      {range(0, 6, 1).map((k) => k === 3 ? null : <g key={k}><Window c={c} x={x + (60 + k * 205) * s} y={c.G - 520 * s} w={130 * s} h={150 * s} frame="#d6bb9b" /></g>)}
      <rect x={x + 600 * s} y={c.G - 330 * s} width={110 * s} height={330 * s} fill="#b8987a" />
      <rect x={x + 520 * s} y={c.G - 590 * s} width={270 * s} height={70 * s} rx={8} fill="#f3eee4" />
      <Txt x={x + 655 * s} y={c.G - 538 * s} size={44 * s} color="#8f7d68">SCHOOL</Txt>
      <rect x={x + 640 * s} y={c.G - 900 * s} width={6 * s} height={280 * s} fill="#9a8f7c" />
      <path d={`M ${x + 646 * s} ${c.G - 900 * s} l ${90 * s} ${30 * s} l ${-90 * s} ${30 * s} Z`} fill="#e48f7a" />
    </g>}</Rep>
    <Ground c={c} color="#cfc9bb" edge="#bcb5a5" />
  </g>; },

  black: (c) => <g><Fill c={c} color="#15131b" /></g>,
};
