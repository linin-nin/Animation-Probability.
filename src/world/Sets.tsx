import React from "react";
import { Layout, SET, PAPER, INK } from "../stickman/theme";

// Sets are deliberately QUIET: flat shapes, two tones each, no ink outlines, no black,
// low saturation. The ink stickman must always be the darkest, sharpest thing on screen.
// Every set is drawn across a band wider than the frame (-W/2 … 1.5W) so camera
// pushes/pans never reveal an edge, and it adapts to both 9:16 and 16:9 by repeating.
export type Place = "paper" | "room" | "street" | "park" | "office" | "cafe" | "night";
export const PLACES: Place[] = ["paper", "room", "street", "park", "office", "cafe", "night"];
export const placeOf = (s = ""): Place => {
  const t = s.toLowerCase();
  if (/night|dark|star/.test(t)) return "night";
  if (/office|work|meeting|desk|boss/.test(t)) return "office";
  if (/cafe|café|coffee|restaurant|diner|bar/.test(t)) return "cafe";
  if (/park|garden|outside|field|forest|tree/.test(t)) return "park";
  if (/street|city|road|shop|town|sidewalk|casino/.test(t)) return "street";
  if (/room|home|house|kitchen|bedroom|living|indoor/.test(t)) return "room";
  return "paper";
};

const range = (a: number, b: number, step: number) => { const r: number[] = []; for (let x = a; x < b; x += step) r.push(x); return r; };

export const SetBackdrop: React.FC<{ place: Place; L: Layout; frame: number }> = ({ place, L, frame }) => {
  const { W, H, ground: G } = L;
  const x0 = -W * 0.6, x1 = W * 1.6, bw = x1 - x0;
  const floor = (c: string, c2: string) => <g><rect x={x0} y={G} width={bw} height={H} fill={c} /><rect x={x0} y={G} width={bw} height={10} fill={c2} /></g>;
  const s = L.scale;
  switch (place) {
    case "paper": return <g>
      <rect x={x0} y={-H} width={bw} height={H * 3} fill={PAPER} />
      <circle cx={W / 2} cy={G - 300 * s} r={430 * s} fill="#ebe4d6" />
      <path d={`M ${x0} ${G} L ${x1} ${G}`} stroke={SET.groundLine} strokeWidth={6} strokeLinecap="round" />
      {range(x0, x1, 90).map((x, i) => <path key={i} d={`M ${x + (i % 3) * 13} ${G + 26 + (i % 2) * 18} l ${22 + (i % 4) * 6} 0`} stroke={SET.detail} strokeWidth={4} strokeLinecap="round" />)}
    </g>;
    case "room": return <g>
      <rect x={x0} y={-H} width={bw} height={H * 3} fill={SET.wall} />
      {range(x0, x1, 760 * s).map((x, i) => <g key={i}>
        <rect x={x + 120 * s} y={G - 690 * s} width={250 * s} height={300 * s} rx={10} fill={SET.window} />
        <path d={`M ${x + 245 * s} ${G - 690 * s} L ${x + 245 * s} ${G - 390 * s} M ${x + 120 * s} ${G - 540 * s} L ${x + 370 * s} ${G - 540 * s}`} stroke={SET.wall} strokeWidth={12} />
        <rect x={x + 520 * s} y={G - 640 * s} width={150 * s} height={110 * s} rx={6} fill={SET.wallDark} />
        <rect x={x + 540 * s} y={G - 620 * s} width={110 * s} height={70 * s} fill="#cfd8cf" />
        <g transform={`translate(${x + 640 * s} ${G})`}>
          <rect x={-40 * s} y={-110 * s} width={80 * s} height={110 * s} rx={10} fill={SET.woodDark} />
          {[[-30, -170, 46], [24, -190, 52], [0, -230, 44]].map(([dx, dy, r], j) => <circle key={j} cx={dx * s} cy={dy * s} r={r * s} fill={SET.near} />)}
        </g>
      </g>)}
      <rect x={x0} y={G - 34 * s} width={bw} height={34 * s} fill={SET.wallDark} />
      {floor(SET.floor, SET.floorDark)}
    </g>;
    case "office": return <g>
      <rect x={x0} y={-H} width={bw} height={H * 3} fill="#e3e3dc" />
      {range(x0, x1, 900 * s).map((x, i) => <g key={i}>
        <rect x={x + 80 * s} y={G - 720 * s} width={420 * s} height={260 * s} rx={8} fill="#f7f7f2" />
        {[0, 1, 2].map((j) => <rect key={j} x={x + 120 * s} y={G - (680 - j * 56) * s} width={(300 - j * 70) * s} height={20 * s} rx={10} fill="#d9dccf" />)}
        <path d={`M ${x + 360 * s} ${G - 520 * s} l 40 -60 l 40 30 l 50 -90`} stroke="#9fd3c8" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <g transform={`translate(${x + 700 * s} ${G - 620 * s})`}>
          <circle r={70 * s} fill="#f7f7f2" />
          <path d={`M 0 0 L ${Math.sin(frame * 0.02) * 40 * s} ${-Math.cos(frame * 0.02) * 40 * s}`} stroke={SET.detail} strokeWidth={8} strokeLinecap="round" />
          <path d={`M 0 0 L ${25 * s} 0`} stroke={SET.detail} strokeWidth={8} strokeLinecap="round" />
        </g>
      </g>)}
      {floor("#cfcfc6", "#c0c0b6")}
    </g>;
    case "cafe": return <g>
      <rect x={x0} y={-H} width={bw} height={H * 3} fill="#eadfcd" />
      <rect x={x0} y={G - 300 * s} width={bw} height={300 * s} fill="#ddcbb0" />
      {range(x0, x1, 520 * s).map((x, i) => <g key={i}>
        <path d={`M ${x + 260 * s} ${-H} L ${x + 260 * s} ${G - 860 * s}`} stroke={SET.detail} strokeWidth={4} />
        <path d={`M ${x + 200 * s} ${G - 800 * s} Q ${x + 260 * s} ${G - 900 * s} ${x + 320 * s} ${G - 800 * s} Z`} fill="#f2c56b" />
        <ellipse cx={x + 260 * s} cy={G - 790 * s} rx={110 * s} ry={30 * s} fill="#f6e3b5" opacity={0.5 + 0.1 * Math.sin(frame * 0.05 + i)} />
        <rect x={x + 60 * s} y={G - 640 * s} width={130 * s} height={170 * s} rx={8} fill="#d3bf9f" />
        <path d={`M ${x + 80 * s} ${G - 600 * s} l ${90 * s} 0 M ${x + 80 * s} ${G - 560 * s} l ${70 * s} 0 M ${x + 80 * s} ${G - 520 * s} l ${80 * s} 0`} stroke="#eadfcd" strokeWidth={10} strokeLinecap="round" />
      </g>)}
      {floor("#cdb593", "#bfa47f")}
    </g>;
    case "street": return <g>
      <rect x={x0} y={-H} width={bw} height={H * 3} fill={SET.sky} />
      <rect x={x0} y={G - 400 * s} width={bw} height={400 * s} fill={SET.skyLow} />
      {range(x0, x1, 360 * s).map((x, i) => { const h = (380 + ((i * 137) % 5) * 90) * s, w = (250 + ((i * 53) % 3) * 30) * s; return <g key={i}>
        <rect x={x} y={G - h} width={w} height={h} fill={i % 2 ? SET.far : "#cfd9d8"} />
        {range(0, Math.floor(h / (90 * s)) - 1, 1).map((r) => [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={x + (28 + c * 76) * s} y={G - h + (36 + r * 90) * s} width={44 * s} height={50 * s} rx={4} fill="#e7eeec" />))}
      </g>; })}
      {range(x0, x1, 820 * s).map((x, i) => <g key={i} transform={`translate(${x + 500 * s} ${G})`}>
        <rect x={-6 * s} y={-520 * s} width={12 * s} height={520 * s} fill={SET.mid} />
        <path d={`M 0 ${-520 * s} q ${50 * s} 0 ${60 * s} ${30 * s}`} stroke={SET.mid} strokeWidth={12 * s} fill="none" />
        <ellipse cx={62 * s} cy={-484 * s} rx={22 * s} ry={10 * s} fill="#f7e6b0" />
      </g>)}
      {floor("#cfcac0", "#bdb7ab")}
      {range(x0, x1, 140).map((x, i) => <rect key={i} x={x} y={G + 70} width={70} height={10} rx={5} fill="#bdb7ab" />)}
    </g>;
    case "park": return <g>
      <rect x={x0} y={-H} width={bw} height={H * 3} fill={SET.sky} />
      {range(x0, x1, 700 * s).map((x, i) => <ellipse key={i} cx={x + (i % 2) * 200 * s + Math.sin(frame * 0.004 + i) * 30} cy={G - (900 + (i % 3) * 120) * s} rx={120 * s} ry={34 * s} fill="#f4f6f1" />)}
      <path d={`M ${x0} ${G - 120 * s} ${range(x0, x1 + 400 * s, 400 * s).map((x, i) => `Q ${x + 200 * s} ${G - (220 + (i % 2) * 90) * s} ${x + 400 * s} ${G - 120 * s}`).join(" ")} L ${x1} ${G} L ${x0} ${G} Z`} fill={SET.far} />
      {range(x0, x1, 620 * s).map((x, i) => <g key={i} transform={`translate(${x + 300 * s} ${G})`}>
        <rect x={-14 * s} y={-300 * s} width={28 * s} height={300 * s} rx={10} fill={SET.woodDark} />
        {[[-70, -360, 110], [70, -380, 100], [0, -470, 120]].map(([dx, dy, r], j) => <circle key={j} cx={dx * s} cy={dy * s} r={r * s} fill={j === 2 ? SET.near : SET.mid} />)}
      </g>)}
      {floor("#c5d3b3", "#b3c49f")}
    </g>;
    case "night": return <g>
      <rect x={x0} y={-H} width={bw} height={H * 3} fill="#2f3350" />
      {range(x0, x1, 97).map((x, i) => <circle key={i} cx={x + (i * 37) % 60} cy={G - (300 + ((i * 211) % 900)) * s} r={2 + (i % 3)} fill="#f3eee4" opacity={0.4 + 0.4 * Math.abs(Math.sin(frame * 0.05 + i))} />)}
      <circle cx={W * 0.78} cy={G - 820 * s} r={70 * s} fill="#f3eee4" />
      {floor("#3d4263", "#4a4f72")}
      {/* night keeps the paper-white heads readable: add a soft spotlight */}
      <ellipse cx={W / 2} cy={G} rx={W * 0.5} ry={60} fill="#f3eee4" opacity={0.12} />
      <path d={`M ${x0} ${G} L ${x1} ${G}`} stroke={INK} strokeWidth={0} />
    </g>;
  }
};
