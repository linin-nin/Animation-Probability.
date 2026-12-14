import React from "react";
import { Ctx, Rep, Wall, Ground, Window, Frame, Txt, range, rnd } from "./kit";

// Indoor: home, work and school. Furniture here is SCENERY (behind the cast, no ink).
// Furniture that characters touch belongs in world/SetProps.tsx (inked).
type Draw = (c: Ctx) => React.ReactNode;

const plant = (c: Ctx, x: number, k = 1) => { const s = c.s * k; return <g transform={`translate(${x} ${c.G})`}>
  <rect x={-40 * s} y={-110 * s} width={80 * s} height={110 * s} rx={10} fill="#b8987a" />
  {[[-30, -170, 46], [24, -190, 52], [0, -232, 44]].map(([dx, dy, r], j) => <circle key={j} cx={dx * s} cy={dy * s} r={r * s} fill="#a9c0b4" />)}</g>; };
const lamp = (c: Ctx, x: number, h = 420) => { const s = c.s; const on = c.time === "night"; return <g transform={`translate(${x} ${c.G})`}>
  {on && <ellipse cx={0} cy={-(h - 40) * s} rx={160 * s} ry={130 * s} fill="#fbe7b4" opacity={0.35} />}
  <rect x={-6 * s} y={-h * s} width={12 * s} height={h * s} fill="#a99f92" /><rect x={-50 * s} y={-12 * s} width={100 * s} height={12 * s} rx={6} fill="#a99f92" />
  <path d={`M ${-60 * s} ${-(h - 40) * s} L ${-40 * s} ${-(h + 50) * s} L ${40 * s} ${-(h + 50) * s} L ${60 * s} ${-(h - 40) * s} Z`} fill={on ? "#f8dd9a" : "#e8d6b0"} /></g>; };

export const INDOOR: Record<string, Draw> = {
  bedroom: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#e4dccd" base="#d6ccb9" />
    <Rep c={c} step={1150 * s}>{(x) => <g>
      <Window c={c} x={x + 80 * s} y={c.G - 700 * s} w={230 * s} h={280 * s} frame="#d6ccb9" />
      <g transform={`translate(${x + 560 * s} ${c.G})`}>
        <rect x={-260 * s} y={-330 * s} width={60 * s} height={330 * s} rx={14} fill="#c4a88a" />
        <rect x={-250 * s} y={-170 * s} width={520 * s} height={100 * s} rx={20} fill="#eef0ec" />
        <rect x={-120 * s} y={-190 * s} width={390 * s} height={130 * s} rx={26} fill="#b9c9d6" />
        <ellipse cx={-170 * s} cy={-190 * s} rx={70 * s} ry={34 * s} fill="#fbfaf6" />
        <rect x={-240 * s} y={-70 * s} width={500 * s} height={70 * s} fill="#c4a88a" />
      </g>
      <g transform={`translate(${x + 930 * s} ${c.G})`}><rect x={-60 * s} y={-150 * s} width={120 * s} height={150 * s} rx={8} fill="#c4a88a" /></g>
      {lamp(c, x + 930 * s, 200)}
      <Frame c={c} x={x + 400 * s} y={c.G - 720 * s} w={150 * s} h={190 * s} frame="#cbbfa8" inner="#f1c9b8" />
    </g>}</Rep>
    <Ground c={c} color="#d7ccb8" edge="#c9bca5" />
  </g>; },

  // A bedroom with NO scenery bed: for stories that put an inked `bed` set prop in the room.
  room: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#e4dccd" base="#d6ccb9" />
    <Rep c={c} step={1200 * s}>{(x) => <g>
      <Window c={c} x={x + 120 * s} y={c.G - 720 * s} w={250 * s} h={300 * s} frame="#d6ccb9" />
      <Frame c={c} x={x + 520 * s} y={c.G - 740 * s} w={170 * s} h={220 * s} frame="#cbbfa8" inner="#f1c9b8" />
      <g transform={`translate(${x + 820 * s} ${c.G - 560 * s})`}>
        <rect x={-150 * s} y={0} width={300 * s} height={16 * s} rx={4} fill="#c4a88a" />
        {[0, 1, 2, 3, 4].map((j) => <rect key={j} x={(-130 + j * 34) * s} y={(-[70, 84, 62, 78, 66][j]) * s} width={28 * s} height={[70, 84, 62, 78, 66][j] * s} rx={3} fill={["#c9b7d6", "#b9c9d6", "#e2c2a8", "#b7c7b6", "#d9c0c8"][j]} />)}
        <circle cx={80 * s} cy={-30 * s} r={30 * s} fill="#a9c0b4" />
      </g>
      {lamp(c, x + 1080 * s, 360)}
    </g>}</Rep>
    <Ground c={c} color="#d7ccb8" edge="#c9bca5" />
    <Rep c={c} step={1200 * s}>{(x) => <ellipse cx={x + 600 * s} cy={c.G + 70 * s} rx={380 * s} ry={36 * s} fill="#cbb89c" opacity={0.6} />}</Rep>
  </g>; },

  living: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#e6dfd1" base="#d9d0bf" />
    <Rep c={c} step={1250 * s}>{(x) => <g>
      <Window c={c} x={x + 60 * s} y={c.G - 720 * s} w={260 * s} h={320 * s} frame="#d9d0bf" />
      <g transform={`translate(${x + 640 * s} ${c.G})`}>
        <rect x={-300 * s} y={-250 * s} width={600 * s} height={130 * s} rx={40} fill="#b7c7b6" />
        <rect x={-340 * s} y={-190 * s} width={680 * s} height={150 * s} rx={40} fill="#a9bca8" />
        <rect x={-320 * s} y={-40 * s} width={20 * s} height={40 * s} fill="#9e8f7c" /><rect x={300 * s} y={-40 * s} width={20 * s} height={40 * s} fill="#9e8f7c" />
      </g>
      {[0, 1, 2].map((j) => <Frame key={j} c={c} x={x + (450 + j * 150) * s} y={c.G - (660 + (j % 2) * 40) * s} w={120 * s} h={110 * s} frame="#cbbfa8" inner={["#f1d3b3", "#cfe0e4", "#e5d4ec"][j]} />)}
      {lamp(c, x + 1080 * s)}
      {plant(c, x + 1180 * s, 1.1)}
    </g>}</Rep>
    <Ground c={c} color="#d4c4a8" edge="#c7b593" />
    <Rep c={c} step={1250 * s}>{(x) => <ellipse cx={x + 640 * s} cy={c.G + 60 * s} rx={420 * s} ry={40 * s} fill="#c9b08e" opacity={0.6} />}</Rep>
  </g>; },

  kitchen: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#e8e2d4" />
    <rect x={c.x0} y={c.G - 480 * s} width={c.bw} height={250 * s} fill="#eef0ea" />
    {range(c.x0, c.x1, 60 * s).map((x, i) => <path key={i} d={`M ${x} ${c.G - 480 * s} L ${x} ${c.G - 230 * s}`} stroke="#dde1d9" strokeWidth={4} />)}
    {[0, 1, 2, 3].map((r) => <path key={r} d={`M ${c.x0} ${c.G - (480 - r * 60) * s} L ${c.x1} ${c.G - (480 - r * 60) * s}`} stroke="#dde1d9" strokeWidth={4} />)}
    <Rep c={c} step={1300 * s}>{(x) => <g>
      <rect x={x} y={c.G - 820 * s} width={900 * s} height={230 * s} fill="#d6c7ad" />
      {[0, 1, 2, 3].map((j) => <rect key={j} x={x + (20 + j * 220) * s} y={c.G - 800 * s} width={200 * s} height={190 * s} rx={8} fill="#ddd0b8" />)}
      <Window c={c} x={x + 980 * s} y={c.G - 760 * s} w={220 * s} h={220 * s} frame="#d6c7ad" />
      <rect x={x} y={c.G - 230 * s} width={900 * s} height={230 * s} fill="#d6c7ad" />
      <rect x={x - 10 * s} y={c.G - 250 * s} width={920 * s} height={26 * s} rx={6} fill="#c9b8a0" />
      <rect x={x + 380 * s} y={c.G - 266 * s} width={150 * s} height={16 * s} fill="#b9b1a6" />
      <path d={`M ${x + 600 * s} ${c.G - 250 * s} L ${x + 600 * s} ${c.G - 330 * s} q 0 -30 40 -30`} stroke="#b9b1a6" strokeWidth={12 * s} fill="none" strokeLinecap="round" />
      <g transform={`translate(${x + 200 * s} ${c.G - 250 * s})`}><rect x={-60 * s} y={-80 * s} width={120 * s} height={80 * s} rx={10} fill="#b9c3cc" />
        <path d={`M ${-20 * s} ${-90 * s} q -10 -20 0 -40`} stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.4 + 0.3 * Math.sin(c.f * 0.15)} /></g>
      <g transform={`translate(${x + 1100 * s} ${c.G})`}><rect x={-100 * s} y={-480 * s} width={200 * s} height={480 * s} rx={16} fill="#e7ebea" />
        <path d={`M ${-100 * s} ${-300 * s} L ${100 * s} ${-300 * s}`} stroke="#d3d9d8" strokeWidth={6} /><rect x={70 * s} y={-440 * s} width={10 * s} height={80 * s} rx={5} fill="#c2c9c8" /></g>
    </g>}</Rep>
    <Ground c={c} color="#d9d3c4" edge="#cbc3b1" />
    {range(c.x0, c.x1, 120).map((x, i) => <path key={i} d={`M ${x} ${c.G} L ${x - 60} ${c.H}`} stroke="#cbc3b1" strokeWidth={3} />)}
  </g>; },

  bathroom: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#dfe8e6" />
    {range(c.x0, c.x1, 70 * s).map((x, i) => <path key={i} d={`M ${x} ${c.G - 520 * s} L ${x} ${c.G}`} stroke="#d0dcda" strokeWidth={4} />)}
    {range(0, 8, 1).map((r) => <path key={r} d={`M ${c.x0} ${c.G - r * 70 * s} L ${c.x1} ${c.G - r * 70 * s}`} stroke="#d0dcda" strokeWidth={4} />)}
    <Rep c={c} step={1100 * s}>{(x) => <g>
      <rect x={x + 120 * s} y={c.G - 760 * s} width={220 * s} height={280 * s} rx={110 * s} fill="#eef5f5" />
      <path d={`M ${x + 160 * s} ${c.G - 700 * s} l 40 -40`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" />
      <rect x={x + 130 * s} y={c.G - 300 * s} width={200 * s} height={40 * s} rx={16} fill="#eef3f2" /><rect x={x + 205 * s} y={c.G - 260 * s} width={50 * s} height={260 * s} fill="#e2e9e8" />
      <path d={`M ${x + 500 * s} ${c.G - 250 * s} L ${x + 980 * s} ${c.G - 250 * s} L ${x + 940 * s} ${c.G} L ${x + 540 * s} ${c.G} Z`} fill="#eef3f2" />
      <path d={`M ${x + 520 * s} ${c.G - 820 * s} L ${x + 980 * s} ${c.G - 820 * s}`} stroke="#b9c3c2" strokeWidth={10 * s} />
      {range(0, 6, 1).map((j) => <path key={j} d={`M ${x + (530 + j * 40) * s} ${c.G - 820 * s} q ${20 * s} ${280 * s} 0 ${560 * s}`} stroke="#c9dcd5" strokeWidth={36 * s} fill="none" opacity={0.85} />)}
      <rect x={x + 1010 * s} y={c.G - 560 * s} width={70 * s} height={200 * s} rx={10} fill="#e9c7c0" />
    </g>}</Rep>
    <Ground c={c} color="#cfd9d7" edge="#c0ccca" />
  </g>; },

  office: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#e3e3dc" base="#d4d4cb" />
    <Rep c={c} step={900 * s}>{(x) => <g>
      <rect x={x + 80 * s} y={c.G - 720 * s} width={420 * s} height={260 * s} rx={8} fill="#f7f7f2" />
      {[0, 1, 2].map((j) => <rect key={j} x={x + 120 * s} y={c.G - (680 - j * 56) * s} width={(300 - j * 70) * s} height={20 * s} rx={10} fill="#d9dccf" />)}
      <path d={`M ${x + 360 * s} ${c.G - 520 * s} l 40 -60 l 40 30 l 50 -90`} stroke="#9fd3c8" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${x + 700 * s} ${c.G - 620 * s})`}><circle r={70 * s} fill="#f7f7f2" />
        <path d={`M 0 0 L ${Math.sin(c.f * 0.02) * 40 * s} ${-Math.cos(c.f * 0.02) * 40 * s} M 0 0 L ${25 * s} 0`} stroke="#bfb39f" strokeWidth={8} strokeLinecap="round" /></g>
      <rect x={x + 560 * s} y={c.G - 240 * s} width={300 * s} height={240 * s} fill="#d5d5cc" /><rect x={x + 560 * s} y={c.G - 250 * s} width={300 * s} height={18 * s} fill="#c6c6bd" />
      <rect x={x + 640 * s} y={c.G - 370 * s} width={140 * s} height={100 * s} rx={8} fill="#c3c8cc" />
    </g>}</Rep>
    <Ground c={c} color="#cfcfc6" edge="#c0c0b6" />
  </g>; },

  meeting: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#e4e1d9" base="#d3cfc5" />
    <Rep c={c} step={1300 * s}>{(x) => <g>
      <rect x={x + 120 * s} y={c.G - 800 * s} width={620 * s} height={380 * s} rx={10} fill="#f7f7f3" />
      {[0, 1, 2, 3, 4].map((j) => <rect key={j} x={x + (180 + j * 105) * s} y={c.G - (480 + [120, 190, 150, 240, 280][j]) * s} width={70 * s} height={[120, 190, 150, 240, 280][j] * s} fill={j === 4 ? "#f2b49c" : "#c9d8d4"} />)}
      <rect x={x + 420 * s} y={c.G - 420 * s} width={20 * s} height={60 * s} fill="#c6c1b5" />
      <Window c={c} x={x + 860 * s} y={c.G - 760 * s} w={320 * s} h={360 * s} frame="#d3cfc5" />
      {[0, 1, 2].map((j) => <rect key={j} x={x + (150 + j * 260) * s} y={c.G - 300 * s} width={140 * s} height={190 * s} rx={30 * s} fill="#cfc8bb" />)}
      <rect x={x + 60 * s} y={c.G - 200 * s} width={880 * s} height={30 * s} rx={10} fill="#c9b8a0" />
    </g>}</Rep>
    <Ground c={c} color="#cdc7bb" edge="#bfb8aa" />
  </g>; },

  classroom: (c) => { const s = c.s; return <g>
    <Wall c={c} color="#e7e1cf" base="#d8cfb7" />
    <Rep c={c} step={1500 * s}>{(x) => <g>
      <rect x={x + 160 * s} y={c.G - 820 * s} width={760 * s} height={400 * s} rx={10} fill="#c9a983" />
      <rect x={x + 180 * s} y={c.G - 800 * s} width={720 * s} height={360 * s} fill="#6f8f7c" />
      <Txt x={x + 540 * s} y={c.G - 690 * s} size={70 * s} color="#e8efe6">P(A) = ½</Txt>
      <path d={`M ${x + 260 * s} ${c.G - 560 * s} q ${100 * s} ${-80 * s} ${200 * s} 0 t ${200 * s} 0`} stroke="#e8efe6" strokeWidth={6} fill="none" opacity={0.7} />
      <rect x={x + 180 * s} y={c.G - 440 * s} width={720 * s} height={14 * s} fill="#b39574" />
      <g transform={`translate(${x + 1100 * s} ${c.G - 720 * s})`}><circle r={60 * s} fill="#f5f2ea" />
        <path d={`M 0 0 L 0 ${-36 * s} M 0 0 L ${22 * s} 0`} stroke="#a99f92" strokeWidth={7} strokeLinecap="round" /></g>
      <Window c={c} x={x + 1200 * s} y={c.G - 760 * s} w={220 * s} h={300 * s} frame="#d8cfb7" />
      <Frame c={c} x={x + 1020 * s} y={c.G - 560 * s} w={130 * s} h={110 * s} frame="#d8cfb7" inner="#f2d3b2" />
      {[0, 1, 2].map((j) => <g key={j}><rect x={x + (200 + j * 330) * s} y={c.G - 190 * s} width={240 * s} height={20 * s} rx={6} fill="#c9b08e" />
        <rect x={x + (220 + j * 330) * s} y={c.G - 170 * s} width={14 * s} height={170 * s} fill="#b9a48a" /><rect x={x + (406 + j * 330) * s} y={c.G - 170 * s} width={14 * s} height={170 * s} fill="#b9a48a" /></g>)}
    </g>}</Rep>
    <Ground c={c} color="#d3c6a8" edge="#c5b693" />
  </g>; },

  library: (c) => { const s = c.s; const spine = ["#c9a99a", "#a9bcc9", "#b7c7a6", "#d9c79a", "#c4b3d0", "#d6b2a3"]; return <g>
    <Wall c={c} color="#e6dccb" />
    <Rep c={c} step={560 * s}>{(x, i) => i % 3 === 2
      ? <Window c={c} x={x + 120 * s} y={c.G - 820 * s} w={300 * s} h={460 * s} frame="#c4a88a" />
      : <g><rect x={x + 40 * s} y={c.G - 880 * s} width={480 * s} height={880 * s} fill="#c4a88a" />
        {[0, 1, 2, 3, 4].map((r) => <g key={r}><rect x={x + 60 * s} y={c.G - (860 - r * 170) * s} width={440 * s} height={150 * s} fill="#b49576" />
          {range(0, 14, 1).map((b) => { const hh = (100 + rnd(i * 97 + r * 13 + b) * 45) * s; return <rect key={b} x={x + (66 + b * 31) * s} y={c.G - (860 - r * 170) * s + 150 * s - hh} width={26 * s} height={hh} fill={spine[(b + r + i) % spine.length]} />; })}</g>)}</g>}</Rep>
    <Ground c={c} color="#cdb593" edge="#bea47f" />
  </g>; },

  lab: (c) => { const s = c.s; const bub = (k: number) => (c.f * 0.03 + k) % 1; return <g>
    <Wall c={c} color="#e4ecec" base="#d2dddd" />
    <Rep c={c} step={1100 * s}>{(x) => <g>
      <rect x={x + 100 * s} y={c.G - 780 * s} width={460 * s} height={280 * s} rx={6} fill="#f4f7f6" />
      {range(0, 18, 1).map((k) => <rect key={k} x={x + (120 + (k % 9) * 48) * s} y={c.G - (760 - Math.floor(k / 9) * 60) * s} width={40 * s} height={50 * s} fill={["#cfe3da", "#f1d6c8", "#d8d6ee", "#f3e6b9"][k % 4]} />)}
      <rect x={x + 40 * s} y={c.G - 230 * s} width={1000 * s} height={230 * s} fill="#cfdada" /><rect x={x + 30 * s} y={c.G - 250 * s} width={1020 * s} height={24 * s} fill="#b9c8c8" />
      {[["#a7d8c6", 0], ["#f2b8a2", 1], ["#c5b8ec", 2]].map(([col, k]) => { const bx = x + (640 + (k as number) * 140) * s, by = c.G - 250 * s; return <g key={k as number}>
        <path d={`M ${bx - 20 * s} ${by - 170 * s} L ${bx - 20 * s} ${by - 100 * s} L ${bx - 60 * s} ${by} L ${bx + 60 * s} ${by} L ${bx + 20 * s} ${by - 100 * s} L ${bx + 20 * s} ${by - 170 * s} Z`} fill="#eef5f4" />
        <path d={`M ${bx - 44 * s} ${by - 30 * s} L ${bx + 44 * s} ${by - 30 * s} L ${bx + 60 * s} ${by} L ${bx - 60 * s} ${by} Z`} fill={col as string} />
        {[0, 0.5].map((o) => <circle key={o} cx={bx + Math.sin((bub(o + (k as number)) + o) * 9) * 8 * s} cy={by - 30 * s - bub(o + (k as number)) * 150 * s} r={8 * s} fill={col as string} opacity={1 - bub(o + (k as number))} />)}</g>; })}
    </g>}</Rep>
    <Ground c={c} color="#d3dbd9" edge="#c4cfcd" />
  </g>; },
};
