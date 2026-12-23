import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Stickman } from "../stickman/Stickman";
import { CAST, accentHex } from "../stickman/cast";
import { poseAt, POSES } from "../stickman/poses";
import { EXPRS, Expr } from "../stickman/Face";
import { INK, PAPER, FONT, SET } from "../stickman/theme";
import { DIM } from "../stickman/rig";

const Title: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; anchor?: "start" | "middle" }> = ({ x, y, children, size = 34, anchor = "start" }) => (
  <text x={x} y={y} fontFamily={FONT} fontWeight={900} fontSize={size} fill={INK} textAnchor={anchor}>{children}</text>
);

/** Model sheet: the cast line-up, head close-ups and the expression set. Render with `npm run sheet`. */
export const CharacterSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const ids = ["pip", "dot", "rex", "bo", "extra"];
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Title x={60} y={78} size={52}>INKLINE · cast model sheet</Title>
        <Title x={60} y={118} size={24}>one rig · one ink · one accent per character</Title>
        {/* height guide lines */}
        {[0, 0.5, 1].map((k) => <line key={k} x1={60} x2={1040} y1={720 - k * 562} y2={720 - k * 562} stroke={SET.detail} strokeDasharray="8 10" strokeWidth={2} />)}
        <line x1={60} x2={1040} y1={720} y2={720} stroke={INK} strokeWidth={4} />
        {ids.map((id, i) => {
          const d = CAST[id];
          const x = 150 + i * 205;
          return <g key={id}>
            <Stickman design={d} pose={poseAt(i === 0 ? "stand" : i === 2 ? "armsCrossed" : i === 3 ? "cheer" : i === 1 ? "handsHips" : "stand", frame + 20)} facing={1}
              x={x} y={720} scale={0.82} expr={(["happy", "smug", "deadpan", "joy", "neutral"] as Expr[])[i]} frame={frame} />
            <Title x={x} y={790} size={36} anchor="middle">{d.name || "extra"}</Title>
            <rect x={x - 54} y={808} width={108} height={14} rx={7} fill={accentHex(d.accent)} />
            <text x={x} y={856} textAnchor="middle" fontFamily={FONT} fontSize={20} fill={INK}>{d.accessory} · {d.scale}×</text>
            <text x={x} y={882} textAnchor="middle" fontFamily={FONT} fontSize={20} fill={INK}>hair: {d.hair}</text>
          </g>;
        })}
        {/* expressions */}
        <Title x={1110} y={190} size={32}>Expressions (eyes · brows · mouth)</Title>
        {EXPRS.map((e, i) => {
          const col = i % 6, row = Math.floor(i / 6);
          const cx = 1170 + col * 128, cy = 290 + row * 170;
          const k = 0.62;
          return <g key={e}>
            <clipPath id={`ex-${i}`}><rect x={cx - 64} y={cy - 70} width={128} height={122} /></clipPath>
            <g clipPath={`url(#ex-${i})`}><g transform={`translate(${cx} ${cy}) scale(${k})`}>
              <Stickman design={{ ...CAST.pip, accessory: "none" }} pose={{ ...poseAt("stand", 0), turn: 0 }} facing={1} x={0} y={(DIM.thigh + DIM.shin + DIM.torso + DIM.neck + DIM.headR)} expr={e} frame={frame} shadow={false} />
            </g></g>
            <text x={cx} y={cy + 82} textAnchor="middle" fontFamily={FONT} fontSize={19} fontWeight={700} fill={INK}>{e}</text>
          </g>;
        })}
        <Title x={60} y={930} size={22}>Same proportions for all · paper-white heads · ink limbs · hair is solid ink</Title>
        <Title x={60} y={966} size={22}>Accent colour on ONE outfit only · head ≈ 1/4 of height</Title>
        <Title x={60} y={1002} size={22}>Line weight never changes · every pose must read as a silhouette</Title>
        <Title x={1110} y={860} size={22}>Change only eyes, brows and mouth. Pop the head on every change.</Title>
      </svg>
    </AbsoluteFill>
  );
};

/** Pose library sheet: every named pose, drawn with one actor. `npm run poses` (other actors: add `-- --props='{"actor":"dot"}'`). */
export const PoseSheet: React.FC<{ actor?: string }> = ({ actor = "pip" }) => {
  const frame = useCurrentFrame();
  const names = Object.keys(POSES);
  const cols = 13, cw = 142, rh = 242;
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Title x={40} y={60} size={40}>INKLINE · pose library ({names.length})</Title>
        {names.map((n, i) => {
          const col = i % cols, row = Math.floor(i / cols);
          const x = 100 + col * cw, y = 300 + row * rh;
          return <g key={n}>
            <line x1={x - 62} x2={x + 62} y1={y} y2={y} stroke={SET.groundLine} strokeWidth={3} />
            <Stickman design={CAST[actor] ?? CAST.pip} pose={poseAt(n, frame + 12)} facing={1} x={x} y={y} scale={0.36} expr="neutral" frame={frame} />
            <text x={x} y={y + 28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={19} fill={INK}>{n}</text>
          </g>;
        })}
      </svg>
    </AbsoluteFill>
  );
};
