import React from "react";
import { Ctx, Rep, Sky, Ground, Hills, Tree, Pine, Buildings, Fill, Txt, range, rnd } from "./kit";

// Outdoor sets. The sky follows the time of day (kit.Sky); night tint, moon and stars
// are added on top by the backdrop component, so every set gets day / sunset / night.
type Draw = (c: Ctx) => React.ReactNode;

const sidewalk = (c: Ctx) => <g><Ground c={c} color="#cfcac0" edge="#bdb7ab" />
  {range(c.x0, c.x1, 140).map((x, i) => <rect key={i} x={x} y={c.G + 70 * c.s} width={70} height={10} rx={5} fill="#bdb7ab" />)}</g>;
const streetLamp = (c: Ctx, x: number) => { const s = c.s, on = c.time !== "day"; return <g transform={`translate(${x} ${c.G})`}>
  {on && <ellipse cx={62 * s} cy={-430 * s} rx={150 * s} ry={170 * s} fill="#fbe7b4" opacity={0.25} />}
  <rect x={-6 * s} y={-520 * s} width={12 * s} height={520 * s} fill="#a9b6b2" />
  <path d={`M 0 ${-520 * s} q ${50 * s} 0 ${60 * s} ${30 * s}`} stroke="#a9b6b2" strokeWidth={12 * s} fill="none" />
  <ellipse cx={62 * s} cy={-484 * s} rx={22 * s} ry={10 * s} fill={on ? "#ffe9a8" : "#f7e6b0"} /></g>; };

export const OUTDOOR: Record<string, Draw> = {
  street: (c) => { const s = c.s; return <g>
    <Sky c={c} />
    <Buildings c={c} colors={["#c9d6d3", "#cfd9d8", "#d6d2c8"]} win="#e7eeec" />
    <Rep c={c} step={820 * s}>{(x) => streetLamp(c, x + 500 * s)}</Rep>
    {sidewalk(c)}
  </g>; },

  city: (c) => { const s = c.s; return <g>
    <Sky c={c} low={700} />
    <Buildings c={c} colors={["#c3cdd3", "#ccd3d6"]} win="#dfe6ea" min={700} max={1150} step={300} />
    <Buildings c={c} colors={["#b9c6c5", "#c8d0cc", "#d1cbc0"]} win="#e7eeec" min={360} max={620} step={380} />
    <Rep c={c} step={700 * s}>{(x) => <g>{streetLamp(c, x + 300 * s)}
      <g transform={`translate(${x + 560 * s} ${c.G})`}><rect x={-4 * s} y={-300 * s} width={8 * s} height={300 * s} fill="#a9b6b2" /><rect x={-34 * s} y={-420 * s} width={68 * s} height={150 * s} rx={10} fill="#8d9aa2" />
        {[0, 1, 2].map((k) => <circle key={k} cx={0} cy={(-392 + k * 46) * s} r={16 * s} fill={k === Math.floor(c.f / 60) % 3 ? ["#f28b6d", "#f3d36b", "#7fcf9c"][k] : "#6f7b83"} />)}</g></g>}</Rep>
    <Ground c={c} color="#b9b9b4" edge="#cfcac0" />
    {range(c.x0, c.x1, 220 * s).map((x, i) => <rect key={i} x={x} y={c.G + 120 * s} width={120 * s} height={14 * s} fill="#e5e3dc" />)}
  </g>; },

  park: (c) => { const s = c.s; return <g>
    <Sky c={c} />
    <Hills c={c} color="#c9d6d3" />
    <Rep c={c} step={620 * s}>{(x) => <Tree c={c} x={x + 300 * s} />}</Rep>
    <Ground c={c} color="#c5d3b3" edge="#b3c49f" />
  </g>; },

  playground: (c) => { const s = c.s; const sw = Math.sin(c.f * 0.06) * 14; return <g>
    <Sky c={c} />
    <Hills c={c} color="#cfdad3" h={100} />
    <Rep c={c} step={1300 * s}>{(x) => <g>
      <g transform={`translate(${x + 300 * s} ${c.G})`}><path d={`M ${-200 * s} 0 L ${-120 * s} ${-460 * s} L ${120 * s} ${-460 * s} L ${200 * s} 0`} stroke="#e7a07f" strokeWidth={22 * s} fill="none" />
        <rect x={-130 * s} y={-470 * s} width={260 * s} height={20 * s} fill="#e7a07f" />
        {[-60, 60].map((d) => <g key={d} transform={`rotate(${sw * (d > 0 ? 1 : -1)} ${d * s} ${-460 * s})`}><path d={`M ${(d - 30) * s} ${-460 * s} L ${(d - 30) * s} ${-140 * s} M ${(d + 30) * s} ${-460 * s} L ${(d + 30) * s} ${-140 * s}`} stroke="#b9b1a6" strokeWidth={6} /><rect x={(d - 40) * s} y={-145 * s} width={80 * s} height={16 * s} rx={6} fill="#86b9d6" /></g>)}</g>
      <g transform={`translate(${x + 820 * s} ${c.G})`}><rect x={-160 * s} y={-420 * s} width={20 * s} height={420 * s} fill="#9fc6b5" /><rect x={-200 * s} y={-420 * s} width={120 * s} height={20 * s} fill="#9fc6b5" />
        <path d={`M ${-80 * s} ${-410 * s} Q ${60 * s} ${-300 * s} ${200 * s} 0`} stroke="#f2c86b" strokeWidth={36 * s} fill="none" strokeLinecap="round" />
        {range(0, 6, 1).map((k) => <path key={k} d={`M ${-200 * s} ${-k * 70 * s} l ${60 * s} 0`} stroke="#9fc6b5" strokeWidth={10 * s} />)}</g>
    </g>}</Rep>
    <Ground c={c} color="#e3cf9f" edge="#d6c08b" />
  </g>; },

  busstop: (c) => { const s = c.s; return <g>
    <Sky c={c} />
    <Buildings c={c} colors={["#cfd9d8", "#d6d2c8"]} win="#e7eeec" min={300} max={520} />
    <Rep c={c} step={1400 * s}>{(x) => <g transform={`translate(${x + 700 * s} ${c.G})`}>
      <rect x={-330 * s} y={-560 * s} width={660 * s} height={40 * s} rx={10} fill="#8faab4" />
      <rect x={-320 * s} y={-520 * s} width={16 * s} height={520 * s} fill="#8faab4" /><rect x={304 * s} y={-520 * s} width={16 * s} height={520 * s} fill="#8faab4" />
      <rect x={-300 * s} y={-500 * s} width={600 * s} height={380 * s} fill="#e3eef2" opacity={0.6} />
      <rect x={-240 * s} y={-180 * s} width={480 * s} height={24 * s} rx={8} fill="#b8987a" />
      <g transform={`translate(${430 * s} 0)`}><rect x={-6 * s} y={-520 * s} width={12 * s} height={520 * s} fill="#a9b6b2" /><circle cx={0} cy={-540 * s} r={60 * s} fill="#7fb3c9" /><Txt x={0} y={-522 * s} size={50 * s} color="#f6f8f4">BUS</Txt></g>
    </g>}</Rep>
    {sidewalk(c)}
  </g>; },

  beach: (c) => { const s = c.s; const w = Math.sin(c.f * 0.05); return <g>
    <Sky c={c} />
    {c.time === "day" && <circle cx={c.W * 0.75} cy={c.G - 820 * c.s} r={80 * s} fill="#fbe7a4" />}
    <rect x={c.x0} y={c.G - 260 * s} width={c.bw} height={260 * s} fill="#9fcbd3" />
    {range(c.x0, c.x1, 160 * s).map((x, i) => <path key={i} d={`M ${x + w * 20} ${c.G - (180 - (i % 3) * 50) * s} q ${30 * s} ${-14 * s} ${60 * s} 0`} stroke="#d4ecee" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <path d={`M ${c.x0} ${c.G - 40 * s + w * 8} ${range(c.x0, c.x1 + 200 * s, 200 * s).map((x) => `Q ${x + 100 * s} ${c.G - 80 * s + w * 8} ${x + 200 * s} ${c.G - 40 * s + w * 8}`).join(" ")} L ${c.x1} ${c.G} L ${c.x0} ${c.G} Z`} fill="#eef4ee" />
    <Rep c={c} step={1300 * s}>{(x) => <g transform={`translate(${x + 900 * s} ${c.G})`}>
      <path d={`M 0 0 L ${20 * s} ${-420 * s}`} stroke="#c4a88a" strokeWidth={12 * s} />
      <path d={`M ${-200 * s} ${-360 * s} Q ${20 * s} ${-560 * s} ${240 * s} ${-360 * s} Z`} fill="#f2a98c" /><path d={`M ${-60 * s} ${-410 * s} Q ${20 * s} ${-560 * s} ${100 * s} ${-410 * s}`} fill="#f7e1c4" /></g>}</Rep>
    <Ground c={c} color="#eed9ae" edge="#e2cb9b" />
  </g>; },

  forest: (c) => { const s = c.s; return <g>
    <Sky c={c} />
    <Rep c={c} step={180 * s}>{(x, i) => <Pine c={c} x={x + rnd(i) * 80 * s} k={1.3 + rnd(i + 3) * 0.5} leaf="#c7d5cd" />}</Rep>
    <Rep c={c} step={300 * s} offset={90 * s}>{(x, i) => <Pine c={c} x={x + rnd(i + 20) * 90 * s} k={1.1 + rnd(i + 7) * 0.4} leaf="#aec4b8" />}</Rep>
    <Rep c={c} step={560 * s} offset={200 * s}>{(x, i) => <Tree c={c} x={x + rnd(i + 40) * 120 * s} k={1.2} leaf="#9db8a9" trunk="#a98d72" />}</Rep>
    <Ground c={c} color="#b7c7a3" edge="#a9bb93" />
    {range(c.x0, c.x1, 230 * s).map((x, i) => <ellipse key={i} cx={x + rnd(i) * 100 * s} cy={c.G + 2} rx={70 * s} ry={30 * s} fill="#a9bb93" />)}
  </g>; },

  mountain: (c) => { const s = c.s; return <g>
    <Sky c={c} />
    <Rep c={c} step={900 * s}>{(x, i) => { const h = (700 + rnd(i) * 350) * s; return <g>
      <path d={`M ${x - 200 * s} ${c.G} L ${x + 300 * s} ${c.G - h} L ${x + 800 * s} ${c.G} Z`} fill="#bcc7cf" />
      <path d={`M ${x + 300 * s} ${c.G - h} L ${x + 200 * s} ${c.G - h + 160 * s} L ${x + 260 * s} ${c.G - h + 130 * s} L ${x + 310 * s} ${c.G - h + 170 * s} L ${x + 380 * s} ${c.G - h + 130 * s} Z`} fill="#f3f5f4" /></g>; }}</Rep>
    <Hills c={c} color="#b8cbbf" h={120} amp={140} step={500} />
    <Rep c={c} step={420 * s}>{(x, i) => <Pine c={c} x={x + rnd(i) * 120 * s} k={0.8} leaf="#9fb8ab" />}</Rep>
    <Ground c={c} color="#c5d0b3" edge="#b4c19f" />
  </g>; },

  desert: (c) => { const s = c.s; return <g>
    <Sky c={c} />
    {c.time === "day" && <circle cx={c.W * 0.78} cy={c.G - 820 * s} r={90 * s} fill="#fbe7a4" />}
    <Hills c={c} color="#efd3a4" h={180} amp={120} step={700} />
    <Hills c={c} color="#e8c792" h={60} amp={80} step={500} />
    <Rep c={c} step={900 * s}>{(x) => <g transform={`translate(${x + 500 * s} ${c.G})`} fill="#a9c49a">
      <rect x={-30 * s} y={-380 * s} width={60 * s} height={380 * s} rx={30 * s} />
      <path d={`M ${-30 * s} ${-180 * s} L ${-100 * s} ${-180 * s} L ${-100 * s} ${-290 * s}`} stroke="#a9c49a" strokeWidth={44 * s} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M ${30 * s} ${-240 * s} L ${90 * s} ${-240 * s} L ${90 * s} ${-320 * s}`} stroke="#a9c49a" strokeWidth={40 * s} strokeLinecap="round" strokeLinejoin="round" fill="none" /></g>}</Rep>
    <Ground c={c} color="#ecd3a2" edge="#dfc28d" />
  </g>; },

  snow: (c) => { const s = c.s; return <g>
    <Sky c={c} />
    <Hills c={c} color="#e9eef0" h={160} />
    <Rep c={c} step={360 * s}>{(x, i) => <Pine c={c} x={x + rnd(i) * 100 * s} k={0.9 + rnd(i + 2) * 0.4} leaf="#a9bfb8" snow />}</Rep>
    <Rep c={c} step={1500 * s}>{(x) => <g transform={`translate(${x + 1100 * s} ${c.G})`}>
      <circle cy={-90 * s} r={90 * s} fill="#fbfcfc" /><circle cy={-230 * s} r={66 * s} fill="#fbfcfc" /><circle cy={-340 * s} r={48 * s} fill="#fbfcfc" />
      <path d={`M 0 ${-338 * s} l ${50 * s} ${8 * s} l ${-50 * s} ${8 * s} Z`} fill="#f2a98c" /><rect x={-50 * s} y={-300 * s} width={100 * s} height={22 * s} rx={10} fill="#e88a8a" /></g>}</Rep>
    <Ground c={c} color="#f2f5f5" edge="#e3e9ea" />
  </g>; },

  farm: (c) => { const s = c.s; return <g>
    <Sky c={c} />
    {range(0, 4, 1).map((r) => <rect key={r} x={c.x0} y={c.G - (260 - r * 60) * s} width={c.bw} height={60 * s} fill={["#d8dcae", "#c8d4a6", "#e0d6a6", "#c3d1a0"][r]} />)}
    <Rep c={c} step={1600 * s}>{(x) => <g>
      <g transform={`translate(${x + 500 * s} ${c.G - 200 * s})`}><path d={`M ${-230 * s} 0 L ${-230 * s} ${-300 * s} L 0 ${-460 * s} L ${230 * s} ${-300 * s} L ${230 * s} 0 Z`} fill="#d49a8d" />
        <rect x={-80 * s} y={-200 * s} width={160 * s} height={200 * s} fill="#c4877a" /><path d={`M ${-80 * s} ${-200 * s} L ${80 * s} 0 M ${80 * s} ${-200 * s} L ${-80 * s} 0`} stroke="#eadfcd" strokeWidth={10 * s} /></g>
      <g transform={`translate(${x + 1150 * s} ${c.G - 200 * s})`}><path d={`M ${-30 * s} 0 L ${-14 * s} ${-480 * s} L ${14 * s} ${-480 * s} L ${30 * s} 0 Z`} fill="#d9d3c4" />
        <g transform={`translate(0 ${-480 * s}) rotate(${c.f * 1.5})`}>{[0, 90, 180, 270].map((r) => <rect key={r} x={-10 * s} y={-190 * s} width={40 * s} height={180 * s} fill="#ece6d8" transform={`rotate(${r})`} />)}</g></g>
    </g>}</Rep>
    <Ground c={c} color="#c9d4a6" edge="#b8c493" />
    {range(c.x0, c.x1, 160 * s).map((x, i) => <g key={i} fill="#d8c3a0"><rect x={x} y={c.G - 150 * s} width={20 * s} height={150 * s} /><rect x={x} y={c.G - 120 * s} width={160 * s} height={16 * s} /><rect x={x} y={c.G - 60 * s} width={160 * s} height={16 * s} /></g>)}
  </g>; },

  rooftop: (c) => { const s = c.s; return <g>
    <Sky c={c} low={500} />
    <rect x={c.x0} y={c.G - 300 * s} width={c.bw} height={300 * s} fill={c.time === "night" ? "#3f4466" : "#d3dbdd"} />
    <Buildings c={c} colors={["#c3cdd3", "#ccd3d6", "#b9c6c5"]} win="#dfe6ea" min={320} max={900} step={260} />
    <Rep c={c} step={1500 * s}>{(x) => <g transform={`translate(${x + 1100 * s} ${c.G})`}>
      <rect x={-130 * s} y={-760 * s} width={260 * s} height={300 * s} rx={20} fill="#b9a38c" /><path d={`M ${-140 * s} ${-760 * s} L 0 ${-860 * s} L ${140 * s} ${-760 * s} Z`} fill="#a88f77" />
      {[-90, 90].map((d) => <path key={d} d={`M ${d * s} ${-460 * s} L ${d * 1.4 * s} 0`} stroke="#a88f77" strokeWidth={14 * s} />)}</g>}</Rep>
    <rect x={c.x0} y={c.G - 120 * s} width={c.bw} height={120 * s} fill="#c7c0b4" /><rect x={c.x0} y={c.G - 130 * s} width={c.bw} height={20 * s} fill="#b6ae9f" />
    <Ground c={c} color="#b8b2a6" edge="#a8a194" />
  </g>; },

  campsite: (c) => { const s = c.s; const fl = Math.sin(c.f * 0.5), fl2 = Math.sin(c.f * 0.7 + 1); return <g>
    <Sky c={c} />
    <Rep c={c} step={260 * s}>{(x, i) => <Pine c={c} x={x + rnd(i) * 100 * s} k={1.1 + rnd(i + 5) * 0.5} leaf="#b3c6bb" />}</Rep>
    <Ground c={c} color="#bfc7a2" edge="#aeb78f" />
    <Rep c={c} step={1500 * s}>{(x) => <g>
      <g transform={`translate(${x + 400 * s} ${c.G})`}><path d={`M ${-260 * s} 0 L 0 ${-360 * s} L ${260 * s} 0 Z`} fill="#e7a07f" /><path d={`M ${-70 * s} 0 L 0 ${-260 * s} L ${70 * s} 0 Z`} fill="#c9846a" /></g>
      <g transform={`translate(${x + 1050 * s} ${c.G})`}>
        <ellipse cx={0} cy={-80 * s} rx={260 * s} ry={220 * s} fill="#ffd9a0" opacity={c.time === "night" ? 0.35 : 0.12} />
        <path d={`M ${-90 * s} ${-10 * s} L ${90 * s} ${-40 * s} M ${-90 * s} ${-40 * s} L ${90 * s} ${-10 * s}`} stroke="#a98d72" strokeWidth={24 * s} strokeLinecap="round" />
        <path d={`M ${-60 * s} ${-30 * s} Q ${-70 * s} ${-120 * s} ${fl * 10 * s} ${-200 * s} Q ${70 * s} ${-120 * s} ${60 * s} ${-30 * s} Z`} fill="#f7a65a" />
        <path d={`M ${-30 * s} ${-30 * s} Q ${-34 * s} ${-90 * s} ${fl2 * 8 * s} ${-140 * s} Q ${34 * s} ${-90 * s} ${30 * s} ${-30 * s} Z`} fill="#ffe08a" /></g>
    </g>}</Rep>
  </g>; },

  stadium: (c) => { const s = c.s; return <g>
    <Sky c={c} low={300} />
    <rect x={c.x0} y={c.G - 720 * s} width={c.bw} height={460 * s} fill="#b7c0c9" />
    {range(0, 7, 1).map((r) => <g key={r}>{range(c.x0, c.x1, 40 * s).map((x, i) => <circle key={i} cx={x + (r % 2) * 20 * s} cy={c.G - (690 - r * 62) * s + (Math.floor(c.f / 10 + i + r) % 7 === 0 ? -8 * s : 0)} r={14 * s} fill={["#e7a07f", "#9fc6d6", "#f2d38b", "#c6bde6", "#e9e4da"][(i * 7 + r * 3) % 5]} />)}</g>)}
    <rect x={c.x0} y={c.G - 260 * s} width={c.bw} height={40 * s} fill="#8e99a3" />
    <Rep c={c} step={1200 * s}>{(x) => <g transform={`translate(${x + 600 * s} ${c.G - 720 * s})`}><rect x={-8 * s} y={-300 * s} width={16 * s} height={300 * s} fill="#a5aeb6" />
      <rect x={-90 * s} y={-360 * s} width={180 * s} height={80 * s} rx={10} fill={c.time === "night" ? "#fff6d0" : "#e9edf0"} /></g>}</Rep>
    <rect x={c.x0} y={c.G - 220 * s} width={c.bw} height={220 * s} fill="#a9cf98" />
    {range(c.x0, c.x1, 200 * s).map((x, i) => <rect key={i} x={x} y={c.G - 220 * s} width={100 * s} height={220 * s} fill="#9fc68e" />)}
    <Ground c={c} color="#a3c991" edge="#f4f6f1" />
  </g>; },

  space: (c) => { const s = c.s; return <g>
    <Fill c={c} color="#2e3350" />
    {range(0, 140, 1).map((i) => <circle key={i} cx={c.x0 + rnd(i) * c.bw} cy={c.G - rnd(i + 500) * c.H * 1.3} r={(1.5 + rnd(i + 99) * 2.5) * s} fill="#f3eee4" opacity={0.4 + 0.5 * Math.abs(Math.sin(c.f * 0.04 + i))} />)}
    <g transform={`translate(${c.W * 0.78} ${c.G - 800 * s})`}><circle r={150 * s} fill="#8fb5d6" /><path d={`M ${-150 * s} ${-20 * s} Q 0 ${40 * s} ${150 * s} ${-20 * s}`} stroke="#b3d0e6" strokeWidth={30 * s} fill="none" />
      <ellipse rx={260 * s} ry={40 * s} fill="none" stroke="#d8c9a6" strokeWidth={14 * s} transform="rotate(-14)" /></g>
    <Ground c={c} color="#a9a8b3" edge="#bcbbc5" />
    <Rep c={c} step={500 * s}>{(x, i) => <ellipse cx={x + rnd(i) * 200 * s} cy={c.G + (40 + rnd(i + 8) * 80) * s} rx={(60 + rnd(i + 3) * 50) * s} ry={(16 + rnd(i + 4) * 10) * s} fill="#9897a3" />}</Rep>
  </g>; },

  underwater: (c) => { const s = c.s; return <g>
    <Fill c={c} color="#8cc3cf" /><rect x={c.x0} y={c.G - 500 * s} width={c.bw} height={500 * s} fill="#7fb6c4" />
    {range(0, 6, 1).map((k) => <path key={k} d={`M ${c.x0 + k * 400 * s + Math.sin(c.f * 0.02 + k) * 40} ${-c.H} L ${c.x0 + k * 400 * s + 200 * s} ${c.G}`} stroke="#b4dce3" strokeWidth={80 * s} opacity={0.2} />)}
    <Rep c={c} step={260 * s}>{(x, i) => <path d={`M ${x} ${c.G} q ${Math.sin(c.f * 0.05 + i) * 30 * s} ${-120 * s} 0 ${-240 * s} q ${Math.sin(c.f * 0.05 + i + 1) * 30 * s} ${-100 * s} 0 ${-(140 + rnd(i) * 120) * s}`} stroke={i % 2 ? "#8fbf98" : "#a5c99a"} strokeWidth={24 * s} fill="none" strokeLinecap="round" />}</Rep>
    {range(0, 20, 1).map((i) => { const p = (c.f * 0.004 + rnd(i)) % 1; return <circle key={i} cx={c.x0 + rnd(i + 30) * c.bw + Math.sin(c.f * 0.05 + i) * 10} cy={c.G - p * c.H * 1.2} r={(6 + rnd(i + 2) * 10) * s} fill="none" stroke="#e3f3f5" strokeWidth={4} opacity={0.8} />; })}
    <Ground c={c} color="#e3d6ad" edge="#d6c79a" />
  </g>; },
};
