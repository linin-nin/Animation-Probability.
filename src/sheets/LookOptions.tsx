import React from "react";
import { AbsoluteFill } from "remotion";
import { Stickman } from "../stickman/Stickman";
import { CAST, Accessory, Design } from "../stickman/cast";
import { poseAt } from "../stickman/poses";
import type { Expr } from "../stickman/Face";
import { FONT, INK, PAPER, SET } from "../stickman/theme";

const IDS = ["pip", "dot", "rex", "bo"];
const LOOKS: { name: string; note: string; wear: Accessory[] }[] = [
  { name: "A · T-shirts", note: "same simple tee, one colour each", wear: ["tee", "tee", "tee", "tee"] },
  { name: "B · Outfits", note: "hoodie, dress, jacket, overalls", wear: ["hoodie", "dress", "jacket", "overalls"] },
  { name: "C · Sneakers", note: "bare stickman, chunky coloured shoes", wear: ["sneakers", "sneakers", "sneakers", "sneakers"] },
  { name: "D · Coloured hair", note: "no clothes, the hair carries the colour", wear: ["dye", "dye", "dye", "dye"] },
];
const POSE = ["wave", "handsHips", "explain", "cheer"], FACE: Expr[] = ["happy", "smug", "deadpan", "joy"];

/** Comparison of alternative cast looks. */
export const LookOptions: React.FC = () => (
  <AbsoluteFill style={{ background: PAPER }}>
    <svg viewBox="0 0 1920 1400" width="100%" height="100%">
      {LOOKS.map((l, i) => <g key={l.name} transform={`translate(${(i % 2) * 960} ${Math.floor(i / 2) * 700})`}>
        <rect x={20} y={20} width={920} height={660} rx={28} fill="#fbf8f1" stroke={SET.wallDark} strokeWidth={3} />
        <text x={56} y={76} fontFamily={FONT} fontWeight={900} fontSize={38} fill={INK}>{l.name}</text>
        <text x={56} y={108} fontFamily={FONT} fontWeight={700} fontSize={21} fill={INK}>{l.note}</text>
        <line x1={50} x2={910} y1={612} y2={612} stroke={SET.groundLine} strokeWidth={3} />
        {IDS.map((id, j) => {
          const d: Design = { ...CAST[id], accessory: l.wear[j], hair: CAST[id].hair };
          return <g key={id}><Stickman design={d} pose={poseAt(POSE[j], j === 3 ? 0 : 20)} facing={1} x={155 + j * 215} y={610} scale={0.76} expr={FACE[j]} frame={20} />
            <text x={155 + j * 215} y={654} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={INK}>{d.name}</text></g>;
        })}
      </g>)}
    </svg>
  </AbsoluteFill>
);
