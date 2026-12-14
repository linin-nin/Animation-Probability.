import React from "react";
import { Ctx, Rep, Wall, Ground, Window, Frame, Txt, range, rnd } from "./kit";

// Public interiors: food, shopping, health, fun, money, performance, law, transport.
type Draw = (c: Ctx) => React.ReactNode;
const night = (c: Ctx) => c.time === "night";

export const PUBLIC: Record<string, Draw> = {
  cafe: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#eadfcd" /><rect x={c.x0} y={c.G - 300 * s} width={c.bw} height={300 * s} fill="#ddcbb0" />
    <Rep c={c} step={520 * s}>{(x, i) => <g>
      <path d={`M ${x + 260 * s} ${-c.H} L ${x + 260 * s} ${c.G - 860 * s}`} stroke="#bfb39f" strokeWidth={4} />
      <path d={`M ${x + 200 * s} ${c.G - 800 * s} Q ${x + 260 * s} ${c.G - 900 * s} ${x + 320 * s} ${c.G - 800 * s} Z`} fill="#f2c56b" />
      <ellipse cx={x + 260 * s} cy={c.G - 790 * s} rx={110 * s} ry={30 * s} fill="#f6e3b5" opacity={0.5 + 0.1 * Math.sin(c.f * 0.05 + i)} />
      {i % 2 === 0 ? <g><rect x={x + 60 * s} y={c.G - 640 * s} width={130 * s} height={170 * s} rx={8} fill="#d3bf9f" />
        <path d={`M ${x + 80 * s} ${c.G - 600 * s} l ${90 * s} 0 M ${x + 80 * s} ${c.G - 560 * s} l ${70 * s} 0 M ${x + 80 * s} ${c.G - 520 * s} l ${80 * s} 0`} stroke="#eadfcd" strokeWidth={10} strokeLinecap="round" /></g>
        : <Window c={c} x={x + 40 * s} y={c.G - 680 * s} w={200 * s} h={240 * s} frame="#ddcbb0" />}
    </g>}</Rep>
    <Ground c={c} color="#cdb593" edge="#bfa47f" />
  </g>; },

  restaurant: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#ead8c6" base="#d7bfa8" />
    <rect x={c.x0} y={c.G - 330 * s} width={c.bw} height={300 * s} fill="#dcc3ab" />
    <Rep c={c} step={700 * s}>{(x, i) => <g>
      <g transform={`translate(${x + 200 * s} ${c.G - 620 * s})`}><rect x={-8 * s} y={0} width={16 * s} height={60 * s} fill="#c7a98a" />
        <ellipse cx={0} cy={-10 * s} rx={46 * s} ry={30 * s} fill="#f5d79b" /><ellipse cx={0} cy={0} rx={120 * s} ry={90 * s} fill="#f7e4bb" opacity={0.3 + (night(c) ? 0.2 : 0)} /></g>
      <Frame c={c} x={x + 380 * s} y={c.G - 720 * s} w={200 * s} h={150 * s} frame="#c7a98a" inner={["#f0c9a8", "#cfdcc4", "#d9cbe6"][i % 3]} />
      <g transform={`translate(${x + 480 * s} ${c.G})`}><rect x={-140 * s} y={-190 * s} width={280 * s} height={40 * s} rx={8} fill="#f6f1e7" />
        <path d={`M ${-140 * s} ${-150 * s} L ${-120 * s} ${-90 * s} L ${120 * s} ${-90 * s} L ${140 * s} ${-150 * s} Z`} fill="#efe6d6" />
        <rect x={-10 * s} y={-90 * s} width={20 * s} height={90 * s} fill="#b69a7d" />
        <path d={`M ${-30 * s} ${-190 * s} L ${-30 * s} ${-250 * s}`} stroke="#c95f5f" strokeWidth={14 * s} strokeLinecap="round" /><ellipse cx={-30 * s} cy={-262 * s} rx={8 * s} ry={12 * s} fill="#f8d77a" opacity={0.7 + 0.3 * Math.sin(c.f * 0.4 + i)} /></g>
    </g>}</Rep>
    <Ground c={c} color="#b99a7c" edge="#ab8c6e" />
  </g>; },

  supermarket: (c) => { const s = c.s; const prod = ["#f2b8a2", "#a9cfc3", "#f3dc9b", "#c6bde6", "#b8d49e", "#f5c2d2"]; return <g>
    <Wall c={c} color="#eceee7" />
    <Rep c={c} step={820 * s}>{(x, i) => <g>
      <rect x={x + 40 * s} y={c.G - 640 * s} width={680 * s} height={640 * s} fill="#d9ddd5" />
      {[0, 1, 2, 3].map((r) => <g key={r}><rect x={x + 40 * s} y={c.G - (500 - r * 140) * s} width={680 * s} height={16 * s} fill="#c4c9c0" />
        {range(0, 11, 1).map((k) => { const hh = (70 + rnd(i * 41 + r * 11 + k) * 40) * s; return <rect key={k} x={x + (56 + k * 60) * s} y={c.G - (500 - r * 140) * s - hh} width={48 * s} height={hh} rx={6} fill={prod[(k + r * 2 + i) % prod.length]} />; })}</g>)}
      <g transform={`translate(${x + 380 * s} ${c.G - 790 * s})`}><path d={`M 0 ${-200 * s} L 0 0`} stroke="#c4c9c0" strokeWidth={6} />
        <rect x={-130 * s} y={-20 * s} width={260 * s} height={80 * s} rx={10} fill="#7fbfaf" /><Txt x={0} y={42 * s} size={44 * s} color="#f6f8f4">{`AISLE ${i % 9 + 1}`}</Txt></g>
    </g>}</Rep>
    <Ground c={c} color="#e3e4dc" edge="#d3d5cc" />
    {range(c.x0, c.x1, 160 * s).map((x, i) => <path key={i} d={`M ${x} ${c.G} L ${x - 90 * s} ${c.H}`} stroke="#d3d5cc" strokeWidth={4} />)}
  </g>; },

  hospital: (c) => { const s = c.s; const beat = (c.f * 6) % (420 * s); return <g>
    <Wall c={c} color="#e3eeec" /><rect x={c.x0} y={c.G - 420 * s} width={c.bw} height={36 * s} fill="#b9d8d0" />
    <Rep c={c} step={1250 * s}>{(x) => <g>
      <Window c={c} x={x + 80 * s} y={c.G - 760 * s} w={240 * s} h={260 * s} frame="#cfe0dc" />
      <g transform={`translate(${x + 540 * s} ${c.G - 760 * s})`}><rect x={0} y={0} width={240 * s} height={170 * s} rx={10} fill="#4f5c66" />
        <path d={`M ${14 * s} ${90 * s} L ${80 * s} ${90 * s} L ${100 * s} ${40 * s} L ${120 * s} ${140 * s} L ${140 * s} ${90 * s} L ${226 * s} ${90 * s}`} stroke="#8fe0b8" strokeWidth={6} fill="none" strokeDasharray={`${beat} ${420 * s}`} /></g>
      <path d={`M ${x + 880 * s} ${c.G - 860 * s} L ${x + 1200 * s} ${c.G - 860 * s}`} stroke="#c3d3d0" strokeWidth={10 * s} />
      {range(0, 5, 1).map((j) => <path key={j} d={`M ${x + (890 + j * 60) * s} ${c.G - 860 * s} q ${30 * s} ${300 * s} 0 ${600 * s}`} stroke="#cfe6df" strokeWidth={56 * s} fill="none" />)}
      <g transform={`translate(${x + 1000 * s} ${c.G - 620 * s})`}><rect x={-20 * s} y={-60 * s} width={40 * s} height={120 * s} fill="#e88a8a" /><rect x={-60 * s} y={-20 * s} width={120 * s} height={40 * s} fill="#e88a8a" /></g>
    </g>}</Rep>
    <Ground c={c} color="#d3e0dd" edge="#c3d3d0" />
  </g>; },

  gym: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#e3e0d8" base="#cfcac0" />
    <Rep c={c} step={1100 * s}>{(x) => <g>
      <rect x={x + 60 * s} y={c.G - 800 * s} width={520 * s} height={120 * s} rx={10} fill="#f2a98c" /><Txt x={x + 320 * s} y={c.G - 718 * s} size={58 * s} color="#fff7ef">NO PAIN</Txt>
      <rect x={x + 640 * s} y={c.G - 760 * s} width={360 * s} height={560 * s} rx={8} fill="#e7eef0" /><path d={`M ${x + 700 * s} ${c.G - 700 * s} l ${60 * s} ${-40 * s}`} stroke="#ffffff" strokeWidth={14} strokeLinecap="round" />
      <rect x={x + 80 * s} y={c.G - 330 * s} width={460 * s} height={20 * s} fill="#b5ada1" />
      {range(0, 6, 1).map((k) => <g key={k} transform={`translate(${x + (120 + k * 75) * s} ${c.G - 360 * s})`}><rect x={-26 * s} y={-24 * s} width={14 * s} height={48 * s} rx={4} fill="#8d97a3" /><rect x={12 * s} y={-24 * s} width={14 * s} height={48 * s} rx={4} fill="#8d97a3" /><rect x={-14 * s} y={-5 * s} width={28 * s} height={10 * s} fill="#a9b1ba" /></g>)}
      <path d={`M ${x + 120 * s} ${c.G - 310 * s} L ${x + 120 * s} ${c.G} M ${x + 500 * s} ${c.G - 310 * s} L ${x + 500 * s} ${c.G}`} stroke="#b5ada1" strokeWidth={16 * s} />
    </g>}</Rep>
    <Ground c={c} color="#9ea7a6" edge="#8f9897" />
  </g>; },

  casino: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#8c4b57" />
    {range(c.x0, c.x1, 120 * s).map((x, i) => <path key={i} d={`M ${x} ${c.G - 900 * s} l ${60 * s} ${60 * s} l ${-60 * s} ${60 * s} l ${-60 * s} ${-60 * s} Z`} fill="#9c5865" />)}
    <Rep c={c} step={180 * s}>{(x, i) => <circle cx={x} cy={c.G - 960 * s} r={14 * s} fill={(Math.floor(c.f / 6) + i) % 3 === 0 ? "#ffe39a" : "#c98f74"} />}</Rep>
    <Rep c={c} step={900 * s}>{(x, i) => <g>
      {[0, 1, 2].map((k) => <g key={k} transform={`translate(${x + (80 + k * 200) * s} ${c.G})`}><rect x={0} y={-460 * s} width={170 * s} height={460 * s} rx={16} fill="#c76d85" />
        <rect x={20 * s} y={-380 * s} width={130 * s} height={90 * s} rx={8} fill="#f6efe2" />
        <Txt x={85 * s} y={-318 * s} size={48 * s} color="#8c4b57">{["7 7 7", "★ 7 ★", "◆ ◆ 7"][(Math.floor(c.f / 4) + k + i) % 3]}</Txt>
        <rect x={0} y={-460 * s} width={170 * s} height={40 * s} rx={16} fill={(Math.floor(c.f / 8) + k) % 2 ? "#ffd56b" : "#f1b04b"} /></g>)}
      <ellipse cx={x + 760 * s} cy={c.G - 120 * s} rx={130 * s} ry={50 * s} fill="#4f8a68" /><rect x={x + 740 * s} y={c.G - 120 * s} width={40 * s} height={120 * s} fill="#6f4048" />
    </g>}</Rep>
    <Ground c={c} color="#6f4048" edge="#7c4a53" />
  </g>; },

  bank: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#e5e1d6" base="#d1ccbe" />
    <Rep c={c} step={1300 * s}>{(x) => <g>
      {[0, 1].map((k) => <g key={k}><rect x={x + (60 + k * 560) * s} y={c.G - 900 * s} width={70 * s} height={900 * s} fill="#ecE8de" /><rect x={x + (40 + k * 560) * s} y={c.G - 900 * s} width={110 * s} height={40 * s} fill="#d9d3c4" /></g>)}
      <Txt x={x + 380 * s} y={c.G - 760 * s} size={90 * s} color="#b7ab92">BANK</Txt>
      <g transform={`translate(${x + 980 * s} ${c.G - 420 * s})`}><circle r={230 * s} fill="#c7cdd1" /><circle r={190 * s} fill="#b6bdc2" />
        <g transform={`rotate(${c.f * 0.5})`}>{[0, 60, 120].map((r) => <rect key={r} x={-150 * s} y={-10 * s} width={300 * s} height={20 * s} rx={10} fill="#d7dcdf" transform={`rotate(${r})`} />)}</g><circle r={40 * s} fill="#d7dcdf" /></g>
      <rect x={x + 180 * s} y={c.G - 300 * s} width={400 * s} height={300 * s} fill="#cfc3aa" /><rect x={x + 180 * s} y={c.G - 520 * s} width={400 * s} height={220 * s} fill="#e6f0f1" opacity={0.7} />
    </g>}</Rep>
    <Ground c={c} color="#d7cfbd" edge="#c8bea9" />
    {range(c.x0, c.x1, 200 * s).map((x, i) => <rect key={i} x={x} y={c.G + 10} width={196 * s} height={c.H} fill={i % 2 ? "#d7cfbd" : "#cfc6b2"} />)}
  </g>; },

  stage: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#5d4a63" />
    <ellipse cx={c.W / 2} cy={c.G - 200 * s} rx={c.W * 0.45} ry={520 * s} fill="#7a6683" />
    {range(c.x0, c.x1, 220 * s).map((x, i) => <path key={i} d={`M ${x} ${-c.H} L ${x} ${c.G - 980 * s} q ${55 * s} ${60 * s} ${110 * s} 0 q ${55 * s} ${60 * s} ${110 * s} 0 L ${x + 220 * s} ${-c.H} Z`} fill="#a34d5c" />)}
    {[-1, 1].map((d) => { const edge = c.W / 2 + d * c.W * 0.42; return <g key={d}>
      <rect x={d < 0 ? c.x0 : edge} y={-c.H} width={d < 0 ? edge - c.x0 : c.x1 - edge} height={c.H + c.G} fill="#a34d5c" />
      {range(0, 6, 1).map((k) => <path key={k} d={`M ${edge + d * k * 40 * s} ${-c.H} L ${edge + d * k * 40 * s} ${c.G}`} stroke="#933f4d" strokeWidth={10 * s} />)}</g>; })}
    <Ground c={c} color="#b48a65" edge="#c79c75" />
    {range(c.x0, c.x1, 90 * s).map((x, i) => <path key={i} d={`M ${x} ${c.G + 10} L ${x} ${c.H}`} stroke="#a67d5a" strokeWidth={4} />)}
    <path d={`M ${c.W / 2 - 160 * s} ${-c.H} L ${c.W / 2 - 520 * s} ${c.G + 40 * s} L ${c.W / 2 + 520 * s} ${c.G + 40 * s} L ${c.W / 2 + 160 * s} ${-c.H} Z`} fill="#fff6d8" opacity={0.12} />
  </g>; },

  courtroom: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#e7dccb" />
    <rect x={c.x0} y={c.G - 420 * s} width={c.bw} height={420 * s} fill="#c9a983" />
    {range(c.x0, c.x1, 180 * s).map((x, i) => <rect key={i} x={x + 20 * s} y={c.G - 390 * s} width={140 * s} height={330 * s} rx={8} fill="#bf9e78" />)}
    <Rep c={c} step={1600 * s}>{(x) => <g>
      <circle cx={x + 800 * s} cy={c.G - 840 * s} r={120 * s} fill="#d9c28f" /><circle cx={x + 800 * s} cy={c.G - 840 * s} r={90 * s} fill="#e6d3a4" />
      <Txt x={x + 800 * s} y={c.G - 812 * s} size={80 * s} color="#c3a96e">⚖</Txt>
      <rect x={x + 500 * s} y={c.G - 640 * s} width={600 * s} height={220 * s} fill="#b58f68" /><rect x={x + 480 * s} y={c.G - 660 * s} width={640 * s} height={30 * s} fill="#a88260" />
      <rect x={x + 180 * s} y={c.G - 900 * s} width={10 * s} height={500 * s} fill="#a99f92" /><path d={`M ${x + 190 * s} ${c.G - 900 * s} q ${80 * s} ${30 * s} ${140 * s} 0 l 0 ${200 * s} q ${-60 * s} ${30 * s} ${-140 * s} 0 Z`} fill="#9fb3cf" />
    </g>}</Rep>
    <Ground c={c} color="#b7956f" edge="#a88560" />
  </g>; },

  subway: (c) => { const s = c.s; const tx = ((c.f * 2) % (1400 * s)); return <g>
    <Wall c={c} color="#dfe3de" />
    {range(c.x0, c.x1, 80 * s).map((x, i) => <path key={i} d={`M ${x} ${c.G - 1000 * s} L ${x} ${c.G - 720 * s}`} stroke="#d1d6d0" strokeWidth={4} />)}
    <rect x={c.x0} y={c.G - 700 * s} width={c.bw} height={560 * s} fill="#9aa8b6" />
    <Rep c={c} step={700 * s} offset={-tx * 0}>{(x) => <g>
      {[0, 1, 2].map((k) => <rect key={k} x={x + (60 + k * 200) * s} y={c.G - 640 * s} width={160 * s} height={200 * s} rx={16} fill="#d7e2ea" />)}
      <rect x={x + 660 * s} y={c.G - 700 * s} width={10 * s} height={560 * s} fill="#8796a4" />
    </g>}</Rep>
    <rect x={c.x0} y={c.G - 440 * s} width={c.bw} height={40 * s} fill="#e0b66a" />
    <rect x={c.x0} y={c.G - 140 * s} width={c.bw} height={140 * s} fill="#cfd4cd" />
    <Rep c={c} step={1400 * s}>{(x, i) => <g transform={`translate(${x + 400 * s} ${c.G - 880 * s})`}><rect x={-170 * s} y={-50 * s} width={340 * s} height={100 * s} rx={14} fill="#4c5a68" />
      <circle cx={-110 * s} cy={0} r={30 * s} fill={["#f28b6d", "#6fc2b0", "#a99be0"][i % 3]} /><Txt x={30 * s} y={22 * s} size={56 * s} color="#f2f2ee">LINE {i % 3 + 1}</Txt></g>}</Rep>
    <Ground c={c} color="#c9ccc4" edge="#e8c16f" />
  </g>; },

  airport: (c) => { const s = c.s; const flick = Math.floor(c.f / 20); return <g>
    <Wall c={c} color="#e3e7e8" />
    <Rep c={c} step={300 * s}>{(x) => <Window c={c} x={x + 20 * s} y={c.G - 900 * s} w={260 * s} h={620 * s} frame="#cfd6d8" panes={false} />}</Rep>
    <g transform={`translate(${c.W * 0.3 + ((c.f * 3) % (c.W * 1.6)) - c.W * 0.4} ${c.G - 620 * s})`} opacity={0.7}>
      <ellipse cx={0} cy={0} rx={220 * s} ry={34 * s} fill="#b6c0c8" /><path d={`M ${-40 * s} 0 L ${-120 * s} ${100 * s} L ${-60 * s} ${100 * s} L ${60 * s} 0 Z`} fill="#a9b4bd" /><path d={`M ${-180 * s} 0 L ${-230 * s} ${-80 * s} L ${-190 * s} ${-80 * s} L ${-120 * s} 0 Z`} fill="#a9b4bd" /></g>
    <Rep c={c} step={1500 * s}>{(x, i) => <g transform={`translate(${x + 700 * s} ${Math.max(c.H * 0.05 + 60 * s, c.G - 980 * s)})`}>
      <rect x={-260 * s} y={-50 * s} width={520 * s} height={200 * s} rx={10} fill="#3f4658" />
      {[0, 1, 2].map((r) => <Txt key={r} x={-230 * s} y={(0 + r * 56) * s} size={36 * s} color={r === (flick + i) % 3 ? "#ffd27a" : "#e9c98b"} anchor="start">{["NYC  08:15  ON TIME", "PAR  09:40  DELAYED", "TYO  11:05  BOARDING"][r]}</Txt>)}</g>}</Rep>
    <Ground c={c} color="#d8dbd6" edge="#c8ccc6" />
    <Rep c={c} step={700 * s}>{(x) => <g>{[0, 1, 2, 3].map((k) => <rect key={k} x={x + (60 + k * 120) * s} y={c.G - 150 * s} width={100 * s} height={110 * s} rx={20 * s} fill="#9fb0c0" />)}</g>}</Rep>
  </g>; },
};
