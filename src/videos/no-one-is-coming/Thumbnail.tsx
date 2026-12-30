import React from "react";
import { AbsoluteFill } from "remotion";
import { ART } from "../../world/Art";
import { Stickman } from "../../stickman/Stickman";
import { CAST } from "../../stickman/cast";
import { poseAt } from "../../stickman/poses";
import { FONT, INK, LAYOUTS } from "../../stickman/theme";

/** YouTube thumbnail: Pip at the bottom of the hole, looking up, next to the title in three big lines. */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill><svg viewBox="0 0 1920 1080" width="100%" height="100%">
    <g transform="translate(1450 1010)">{ART.pit({ it: { name: "pit", h: 850, w: 360 }, f: 0, age: 0, L: LAYOUTS.landscape, v: 1, w2: (x) => x })}</g>
    <Stickman design={CAST.pip} pose={{ ...poseAt("stand", 0), armF: [142, 14], armB: [-30, -20], head: -8, turn: 0.1 }} facing={1} x={1430} y={1010} scale={1.38} expr="scared" look={[0, -5]} frame={20} />
    {([["កុំរង់ចាំ", 250, "#ffc23c", 340], ["គេមកជួយ", 200, "#fffdf7", 610], ["សង្គ្រោះអ្នក", 200, "#fffdf7", 890]] as [string, number, string, number][]).map(([t, s, c, y]) => (
      <text key={t} x={70} y={y} fontFamily={FONT} fontWeight={700} fontSize={s} fill={c} stroke={INK} strokeWidth={38} strokeLinejoin="round" paintOrder="stroke">{t}</text>))}
  </svg></AbsoluteFill>
);
