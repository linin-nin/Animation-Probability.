import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { LAYOUTS, INK, PAPER, FONT, Format } from "../stickman/theme";
import { BACKGROUNDS, Backdrop, BackdropFront, BackdropSpec } from "../world/backgrounds";
import { Stickman } from "../stickman/Stickman";
import { CAST } from "../stickman/cast";
import { poseAt } from "../stickman/poses";

/** One background thumbnail with Pip standing in it for scale. */
const Thumb: React.FC<{ x: number; y: number; w: number; format: Format; spec: BackdropSpec; label: string; frame: number }> = ({ x, y, w, format, spec, label, frame }) => {
  const L = LAYOUTS[format], h = (w * L.H) / L.W;
  return <g>
    <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${L.W} ${L.H}`}>
      <Backdrop L={L} frame={frame} spec={spec} />
      <Stickman design={CAST.pip} pose={poseAt("wave", frame)} facing={1} x={L.W / 2} y={L.ground} scale={L.scale} expr="happy" frame={frame} />
      <BackdropFront L={L} frame={frame} spec={spec} />
    </svg>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={3} />
    <text x={x + 4} y={y + h + 20} fontFamily={FONT} fontWeight={800} fontSize={19} fill={INK}>{label}</text>
  </g>;
};

export const BackgroundSheet: React.FC<{ format: Format }> = ({ format }) => {
  const frame = useCurrentFrame() + 40;
  const cols = format === "landscape" ? 7 : 11, w = format === "landscape" ? 328 : 200;
  const rowH = (w * LAYOUTS[format].H) / LAYOUTS[format].W + 34;
  return <AbsoluteFill style={{ background: PAPER }}>
    <svg viewBox={`0 0 2400 ${format === "landscape" ? 1640 : 2040}`} width="100%" height="100%">
      <text x={24} y={46} fontFamily={FONT} fontWeight={900} fontSize={38} fill={INK}>INKLINE backgrounds · {BACKGROUNDS.length} sets · {format === "landscape" ? "16:9" : "9:16"}</text>
      {BACKGROUNDS.map((b, i) => (
        <Thumb key={b.id} x={24 + (i % cols) * (w + 12)} y={70 + Math.floor(i / cols) * rowH} w={w} format={format} spec={{ place: b.id }} label={`${b.id} · ${b.group}`} frame={frame} />
      ))}
    </svg>
  </AbsoluteFill>;
};

const TW_SETS = ["street", "park", "living", "beach", "city"];
const TW: [string, BackdropSpec][] = [["day", { time: "day" }], ["sunset", { time: "sunset" }], ["night", { time: "night" }], ["rain", { weather: "rain" }], ["snow", { weather: "snow" }], ["storm · night", { weather: "storm", time: "night" }]];
export const TimeWeatherSheet: React.FC = () => {
  const frame = useCurrentFrame() + 40, w = 380;
  return <AbsoluteFill style={{ background: PAPER }}>
    <svg viewBox="0 0 2400 1340" width="100%" height="100%">
      <text x={24} y={46} fontFamily={FONT} fontWeight={900} fontSize={38} fill={INK}>Any background × time of day × weather</text>
      {TW_SETS.map((p, r) => TW.map(([label, spec], k) => (
        <Thumb key={`${p}${k}`} x={24 + k * (w + 14)} y={70 + r * 252} w={w} format="landscape" spec={{ place: p, ...spec }} label={`${p} · ${label}`} frame={frame} />
      )))}
    </svg>
  </AbsoluteFill>;
};
