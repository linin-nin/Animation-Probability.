import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";
import script from "./script.json";

// Quiet, voice-led typography film: one still scene, lines fade in as they are spoken.
// Line times in script.json are seconds in voice.wav.
type Line = { kind: string; at: number; text: string; n?: number };
const CARDS = script as Line[][];
export const FPS = 30;
const TITLE = 2.4; // silent title before the voice starts
const VOICE = 66.9;
const TOTAL = TITLE + VOICE + 2.6;
export const NO_ONE_FRAMES = Math.round(TOTAL * FPS);

const dir = "no-one-is-coming/";
const wait = delayRender("Khmer fonts");
Promise.all(
  [["Kantumruy", "kantumruy-pro-khmer-500-normal", "500"], ["Kantumruy", "kantumruy-pro-khmer-700-normal", "700"], ["Koulen", "koulen-khmer-400-normal", "400"]].map(
    ([family, file, weight]) => new FontFace(family, `url(${staticFile(`${dir}${file}.woff2`)})`, { weight }).load().then((f) => document.fonts.add(f)),
  ),
).then(() => continueRender(wait));

const INK = "#ECE7DD";
const WARM = "#F0BE86";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const KH = ["០", "១", "២", "៣"];

const Figure: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <path d="M0 985 C420 962 820 930 1180 908 C1380 896 1560 893 1700 902 C1800 908 1870 918 1920 926 L1920 1080 L0 1080 Z" fill="#07090B" />
    {/* one person, seen from behind, standing still */}
    <g transform="translate(1500 899)" fill="#07090B">
      <ellipse cx={0} cy={-223} rx={16} ry={20} />
      <path d="M-7 -208 L7 -208 L8 -195 C24 -191 35 -187 38 -174 C42 -152 44 -126 44 -101 C44 -95 35 -94 34 -101 L28 -148 L27 -100 L25 -48 L23 -5 L30 1 L30 5 L7 5 L6 -44 L0 -94 L-6 -44 L-7 5 L-30 5 L-30 1 L-23 -5 L-25 -48 L-27 -100 L-28 -148 L-34 -101 C-35 -94 -44 -95 -44 -101 C-44 -126 -42 -152 -38 -174 C-35 -187 -24 -191 -8 -195 Z" />
    </g>
  </svg>
);

const Row: React.FC<{ line: Line; t: number; current: boolean }> = ({ line, t, current }) => {
  // Fade starts just before the word so it is readable as it is heard.
  const inn = interpolate(t, [line.at - 0.18, line.at + 0.22], [0, 1], clamp);
  const base: React.CSSProperties = { whiteSpace: "nowrap", opacity: inn, fontFamily: "Kantumruy", fontWeight: 500, fontSize: 76, lineHeight: 1.7, color: INK };
  if (line.kind === "key") return <div style={{ ...base, fontFamily: "Koulen", fontWeight: 400, fontSize: 116, lineHeight: 1.6 }}>{line.text}</div>;
  if (line.kind === "num")
    return (
      <div style={{ ...base, position: "relative", fontSize: 66, paddingLeft: 145 }}>
        <span style={{ position: "absolute", left: 0, top: 0, fontFamily: "Koulen", fontWeight: 400, fontSize: 112, lineHeight: "150px", color: WARM }}>{KH[line.n!]}</span>
        {line.text}
      </div>
    );
  if (line.kind === "verdict") return <div style={{ ...base, fontSize: 66, paddingLeft: 145, marginBottom: 26, fontWeight: 700, color: WARM, lineHeight: 1.45 }}>{line.text}</div>;
  return <div style={{ ...base, opacity: inn * (current ? 1 : 0.62) }}>{line.text}</div>;
};

const Card: React.FC<{ lines: Line[]; end: number; t: number }> = ({ lines, end, t }) => {
  if (t < lines[0].at - 0.2 || t > end) return null;
  const out = interpolate(t, [end - 0.25, end], [1, 0], clamp);
  let cur = 0;
  lines.forEach((l, i) => { if (t >= l.at - 0.05) cur = i; });
  return (
    <div style={{ position: "absolute", left: 130, top: 0, height: 900, display: "flex", flexDirection: "column", justifyContent: "center", opacity: out }}>
      {lines.map((l, i) => <Row key={i} line={l} t={t} current={i === cur} />)}
    </div>
  );
};

export const NoOneIsComing: React.FC = () => {
  const now = useCurrentFrame() / FPS;
  const t = now - TITLE;
  // The only movement in the scene: dawn comes up slowly over the whole talk.
  const dawn = interpolate(now, [0, TITLE + 58, TITLE + VOICE], [0, 0.6, 1], clamp);
  const title = interpolate(now, [0.1, 0.6, TITLE - 0.1, TITLE + 0.2], [0, 1, 1, 0], clamp);
  const fade = interpolate(now, [TOTAL - 1.1, TOTAL - 0.1], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill style={{ opacity: fade }}>
        <Img src={staticFile(dir + "night.png")} style={{ position: "absolute" }} />
        <Img src={staticFile(dir + "dawn.png")} style={{ position: "absolute", opacity: dawn }} />
        <Figure />
        <div style={{ position: "absolute", left: 130, top: 0, height: 900, display: "flex", flexDirection: "column", justifyContent: "center", opacity: title, fontFamily: "Koulen", fontSize: 148, lineHeight: 1.55, color: INK, whiteSpace: "nowrap" }}>
          <div>គ្មាននរណា</div>
          <div>មកជួយសង្គ្រោះអ្នកទេ</div>
        </div>
        {CARDS.map((c, i) => <Card key={i} lines={c} t={t} end={i + 1 < CARDS.length ? CARDS[i + 1][0].at - 0.15 : 999} />)}
      </AbsoluteFill>
      <Sequence from={Math.round(TITLE * FPS)}><Audio src={staticFile(dir + "voice.wav")} /></Sequence>
    </AbsoluteFill>
  );
};
