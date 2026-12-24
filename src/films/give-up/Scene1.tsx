import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Expr } from "../../stickman/Face";
import { blend, Pose } from "../../stickman/rig";
import { poseAt, STRIDE, walkPose } from "../../stickman/poses";
import { INK } from "../../stickman/theme";
import { Alex, handAt, sitPose, SmallPen } from "./alex";
import { Bedroom, Camera, NOTE, PIN } from "./Bedroom";
import { Cover } from "./Cover";
import { DrawingCover, FirstWords, PagesFilling } from "./CloseUps";
import { clamp, ease, keys, lerp, lin, reach } from "./util";

// SCENE 1: A DREAM BEGINS. 60 s at 30 fps; 100 frames = one bar of the music (72 bpm).
const breathe = (f: number, k = 1) => k * Math.sin(f * 0.075);

// 1 ── wide: the room at night, Alex in front of an empty notebook
const Opening: React.FC<{ f: number }> = ({ f }) => (
  <Camera cx={keys(f, [[0, 262], [215, 215]])} cy={keys(f, [[0, -430], [215, -400]])} z={keys(f, [[0, 0.8], [215, 0.98]])}>
    <Bedroom f={f}><Alex pose={sitPose({ lean: 7 + breathe(f), head: 12 + breathe(f - 8, 1.5), f: [142, -222], b: [104, -222] })} x={0} expr="neutral" frame={f} look={[2, 5]} /></Bedroom>
  </Camera>
);

// 2 ── medium: he looks for the first idea… and finds it
const Thinking: React.FC<{ f: number }> = ({ f }) => {
  const up = ease(f, 14, 32), got = ease(f, 58, 66), down = ease(f, 70, 88);
  const chin = up * (1 - got), hand: [number, number] = [lerp(lerp(150, 78, chin), 172, down), lerp(-224, -312, chin) + 0];
  const pose = sitPose({ lean: lerp(8, 1, up) + 7 * down + breathe(f), head: lerp(12, -9, up) + 18 * down + (got > 0 && down < 1 ? -4 * Math.sin(got * 3.14) : 0), f: hand, b: [104, -222] });
  return <Camera cx={135} cy={-345} z={lerp(1.72, 1.86, f / 100)}><Bedroom f={f + 200}><Alex pose={pose} x={0} expr={f < 58 ? "thinking" : "happy"} exprAge={f < 58 ? 99 : f - 58} frame={f} look={f < 14 ? [2, 5] : f < 70 ? [4, -5] : [3, 5]} /></Bedroom></Camera>;
};

// 4 ── medium: ideas pour out. Small ink drawings lift off the page
const star = "M 0 -34 L 10 -11 L 34 -10 L 15 6 L 22 30 L 0 16 L -22 30 L -15 6 L -34 -10 L -10 -11 Z";
const IDEAS: { d: string; x: number; y: number; at: number; s: number }[] = [
  { d: star, x: 250, y: -470, at: 14, s: 0.8 },
  { d: "M 0 -44 Q 22 -18 16 20 H -16 Q -22 -18 0 -44 Z M -16 4 L -32 28 L -14 20 M 16 4 L 32 28 L 14 20 M -7 28 Q 0 46 7 28 M 0 -16 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0", x: 395, y: -540, at: 36, s: 1.15 },
  { d: "M -44 8 H 44 L 28 32 H -28 Z M 0 8 V -42 L 32 0 H 0 M -4 -30 L -26 0 H -4 M -58 42 q 14 -10 28 0 t 28 0 t 28 0 t 28 0", x: 205, y: -625, at: 58, s: 1 },
  { d: "M -42 36 V -22 H -30 V -10 H -18 V -22 H -6 V -34 H 6 V -22 H 18 V -10 H 30 V -22 H 42 V 36 Z M -10 36 V 14 Q 0 2 10 14 V 36 M 0 -34 V -54 L 18 -47 L 0 -40", x: 475, y: -680, at: 78, s: 1.1 },
  { d: "M -48 6 Q -44 -26 -4 -24 Q 34 -22 40 4 Q 50 0 56 -16 Q 62 0 72 -8 Q 66 16 42 18 Q 10 34 -24 26 Q -46 22 -48 6 Z M -28 0 h 1 M -8 -30 q -8 -20 -20 -16 M -8 -30 q 6 -20 20 -16", x: 610, y: -800, at: 98, s: 1.05 },
  { d: "M 0 -44 C 40 -44 34 0 14 12 V 26 H -14 V 12 C -34 0 -40 -44 0 -44 Z M -10 36 H 10 M -8 -8 L 0 4 L 8 -8", x: 125, y: -760, at: 112, s: 0.9 },
  { d: star, x: 232, y: -850, at: 122, s: 0.6 },
];
const Ideas: React.FC<{ f: number }> = ({ f }) => (
  <g fill="none" stroke="#fff0bd" strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round">
    {IDEAS.map((q, i) => { const k = ease(f, q.at, q.at + 46), a = lin(f, q.at, q.at + 14); if (a <= 0) return null;
      const x = lerp(208, q.x, k) + 9 * Math.sin(f * 0.05 + i), y = lerp(-235, q.y, k) - (f - q.at) * 0.25 + 7 * Math.sin(f * 0.07 + i * 2);
      return <g key={i} transform={`translate(${x} ${y}) rotate(${8 * Math.sin(f * 0.045 + i * 1.7)}) scale(${q.s * lerp(0.15, 1, k)})`} opacity={a}><path d={q.d} strokeWidth={18} opacity={0.16} /><path d={q.d} /></g>; })}
    {Array.from({ length: 16 }, (_, i) => { const p = ((f + i * 17) % 90) / 90; return <circle key={i} cx={208 + Math.sin(i * 5.3) * 120 * p} cy={-235 - p * (160 + (i % 5) * 60)} r={3} fill="#ffe08a" stroke="none" opacity={(1 - p) * lin(f, 6, 30)} />; })}
  </g>
);
const writeHand = (f: number, speed = 1): [number, number] => { const p = (f * 0.022 * speed) % 1, back = p > 0.86 ? (p - 0.86) / 0.14 : 0; return [lerp(148, 182, p > 0.86 ? 1 - back : p / 0.86), -237 + 3.5 * Math.sin(f * 1.5) - 10 * Math.sin(back * 3.14)]; };
export const Inspired: React.FC<{ f: number }> = ({ f }) => {
  const e: Expr = f < 44 ? "happy" : f < 112 ? "joy" : "happy", hop = Math.abs(Math.sin(f * 0.16)) * 2.5;
  const pose = sitPose({ lean: 12 + 2.5 * Math.sin(f * 0.16), head: 6 + 4 * Math.sin(f * 0.16 + 1) - 12 * ease(f, 96, 112) * (1 - ease(f, 134, 146)), f: writeHand(f, 1.7), b: [104, -222] });
  const h = handAt(pose, 0);
  return <Camera cx={keys(f, [[0, 190], [172, 245]])} cy={keys(f, [[0, -370], [172, -505]])} z={keys(f, [[0, 1.65], [172, 1.32]])}>
    <Bedroom f={f + 490}><g transform={`translate(0 ${-hop})`}><Alex pose={pose} x={0} expr={e} exprAge={f < 44 ? 99 : f < 112 ? f - 44 : f - 112} frame={f} look={f > 98 && f < 140 ? [4, -6] : [3, 5]} /></g><SmallPen x={h[0]} y={h[1] - hop} a={5 * Math.sin(f * 1.5)} /></Bedroom>
    <Ideas f={f} />
  </Camera>;
};

/** The drawing in his hands: turned a little towards us so the audience can see it. */
const Held: React.FC<{ x: number; y: number; k?: number; r?: number }> = ({ x, y, k = 0.44, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) skewY(-5) scale(${k * 0.9} ${k}) translate(-150 -210)`}><Cover id="held" /><rect width={300} height={420} rx={3} fill="none" stroke={INK} strokeWidth={8} /></g>
);

// 7 ── medium: he holds it up and smiles
const Proud: React.FC<{ f: number }> = ({ f }) => {
  const up = ease(f, 0, 22), py = lerp(-262, -352, up), px = lerp(190, 206, up) + breathe(f, 1.5);
  const pose = sitPose({ lean: lerp(10, -2, up) + breathe(f), head: lerp(10, 0, up) + 6 * Math.sin(ease(f, 44, 80) * 3.14), f: [px - 48, py + 66], b: [px - 52, py - 34] });
  return <Camera cx={130} cy={-350} z={lerp(1.85, 2.05, ease(f, 0, 100))}><Bedroom f={f + 1000}><Held x={px} y={py} r={2 + breathe(f, 1)} /><Alex pose={pose} x={0} expr={f < 40 ? "happy" : "joy"} exprAge={f < 40 ? 99 : f - 40} frame={f + 20} look={[4, 1]} /></Bedroom></Camera>;
};

// 8 ── wide: up from the chair, across the room, and onto the dream wall
export const Pinning: React.FC<{ f: number }> = ({ f }) => {
  const W0 = 46, W1 = 888, W2 = 742, S = 1.05;
  const back = ease(f, 3, 17), rise = ease(f, 17, 35), front = ease(f, 34, 48), y = 46 * front, sc = lerp(1, S, front);
  const walkK = lin(f, 38, 134), wk = walkK < 0.12 ? walkK * walkK / 0.24 : walkK > 0.88 ? 1 - 0.0 - ((1 - walkK) ** 2) / 0.24 : walkK - 0.06, walked = clamp(wk / 0.88) * (W1 - W0);
  const bk = ease(f, 178, 208), chair = -72 * back;
  const paperCarry = (p: Pose, x: number) => { const h = handAt(p, x, y, sc); return [h[0] + 34, h[1] - 34] as const; };
  let x: number, pose: Pose;
  const carry: [number, number] = [96, -300];
  if (f < 35) {
    x = 46 - 116 * Math.sin((Math.PI / 2) * (1 - rise)) + (1 - back) * 72 * (1 - rise);
    const leg = 90 * (1 - rise), p: Pose = { lean: 4 + 22 * Math.sin(rise * Math.PI), head: 2, armF: [0, 0], armB: [0, 0], legF: [leg, leg], legB: [leg * 0.92, leg * 0.9], turn: 0.8 };
    const foot = f < 17 ? 4 * Math.sin(back * 12) : 0; p.legF = [p.legF[0] + foot, p.legF[1]];
    const sy = -280 - 116 * rise;
    pose = { ...p, armF: reach(p, 1, 120, sy + 10 - 30 * (1 - rise)), armB: reach(p, 1, 116, sy + 30) };
  } else if (f < 134) {
    x = W0 + walked;
    const w = walkPose((walked / STRIDE.walk) * 2 * Math.PI), base: Pose = { ...w, lean: 6, turn: 0.85 };
    const st: Pose = { ...base, armF: reach(base, 1, carry[0], -340) };
    pose = blend({ ...st, legF: [0, 0], legB: [-3, 2], lean: 4, squash: 1 }, st, Math.min(ease(f, 35, 46), 1 - ease(f, 126, 134)));
  } else {
    x = lerp(W1, W2, bk);
    const up = ease(f, 134, 150), dn = ease(f, 164, 182), tip = up * (1 - ease(f, 160, 172)), push = Math.sin(lin(f, 152, 160) * Math.PI);
    const b: Pose = { lean: 4 - 3 * up + 3 * push, head: lerp(2, -14, up) * (1 - 0.4 * dn), armF: [0, 0], armB: [-8, 14], legF: [2, 2 * tip], legB: [-4, 8 * tip], lift: 16 * tip, turn: 0.8 };
    const tx = lerp(carry[0], (PIN.x - W1) / S - 2 + 6 * push, up), ty = lerp(-340, (PIN.y - 84 - 46) / S, up);
    const reachP: Pose = { ...b, armF: reach(b, 1, tx, ty), armB: reach(b, 1, lerp(30, 88, up * (1 - dn)), lerp(-215, -430, up * (1 - dn))) };
    const rest: Pose = { ...b, armF: [8, 12], armB: [-10, 14] };
    pose = blend(reachP, rest, dn);
    if (f > 176) { const w = walkPose(-(((W1 - W2) * bk) / STRIDE.walk) * 2 * Math.PI); pose = blend(pose, { ...w, lean: -1, turn: 0.8, head: -6 }, Math.min(ease(f, 176, 184), 1 - ease(f, 200, 210))); }
    const hips: Pose = { ...poseAt("handsHips", f), turn: 0.66, head: -9 + breathe(f, 1.5), lean: -3 };
    pose = blend(pose, hips, ease(f, 208, 222));
  }
  const pinned = f >= 156, carried = f < 134 ? paperCarry(pose, x) : [lerp(paperCarry(pose, x)[0], PIN.x, ease(f, 134, 150)), lerp(paperCarry(pose, x)[1], PIN.y, ease(f, 134, 150))] as const;
  const swing = pinned ? 7 * Math.exp(-(f - 156) / 12) * Math.cos((f - 156) * 0.42) : 0;
  const e: Expr = f < 134 ? "happy" : f < 156 ? "neutral" : f < 212 ? "happy" : "joy";
  return <Camera cx={keys(f, [[0, 190], [30, 200], [140, 850], [262, 890]])} cy={keys(f, [[0, -370], [140, -395], [175, -395], [262, -415]])} z={keys(f, [[0, 1.12], [40, 1.05], [140, 1.28], [175, 1.3], [262, 1.38]])}>
    <Bedroom f={f + 1090} chairX={chair} cover={pinned} coverRot={swing}>
      {f < 126 && <Held x={carried[0]} y={carried[1]} r={3 * Math.sin(f * 0.25)} />}
      {f >= 126 && !pinned && <g transform={`translate(${carried[0]} ${carried[1]}) scale(${PIN.k}) translate(-150 -210)`}><Cover id="held2" /></g>}
      <Alex pose={pose} x={x} y={y} scale={sc} expr={e} exprAge={f < 134 ? 99 : f < 156 ? f - 134 : f < 212 ? f - 156 : f - 212} frame={f} look={f > 134 ? [4, -4] : [3, 0]} vel={f > 38 && f < 134 ? 8 : 0} />
    </Bedroom>
  </Camera>;
};

// 9 ── close: across the dream wall to the note
const WallClose: React.FC<{ f: number }> = ({ f }) => (
  <Camera cx={keys(f, [[0, 945], [22, 955], [92, NOTE.x], [160, NOTE.x + 4]])} cy={keys(f, [[0, -470], [22, -490], [92, NOTE.y + 6], [160, NOTE.y + 4]])} z={keys(f, [[0, 2.35], [30, 2.35], [92, 2.75], [160, 3.05]])} rot={keys(f, [[20, 0], [100, -1.2]])}>
    <Bedroom f={f + 1340} cover lightX={1040} />
  </Camera>
);

// 10 ── time-lapse: the night goes by, the pages pile up
export const LateNight: React.FC<{ f: number }> = ({ f }) => {
  const t = ease(f, 4, 104), yawn = ease(f, 88, 98) * (1 - ease(f, 116, 124));
  const slump = 13 * t, sway = 2.2 * Math.sin(f * 0.3) * (1 - yawn);
  const w = writeHand(f, 1.9), pose = sitPose({ lean: 8 + slump * 0.8 + sway - 14 * yawn, head: 8 + slump * 0.7 + 1.4 * sway - 26 * yawn, f: w, b: [lerp(104, 92, yawn), lerp(-222, -330, yawn)] }), h = handAt(pose, 0);
  return <Camera cx={keys(f, [[0, 180], [130, 165]])} cy={-505} z={keys(f, [[0, 1.12], [130, 1.2]])}>
    <Bedroom f={f + 1480} cover moon={lerp(0.3, 0.86, t)} minutes={lerp(22 * 60 + 10, 26 * 60 + 40, t)} pages={1 + 9 * t}><Alex pose={pose} x={0} expr={f < 40 ? "happy" : f < 86 ? "neutral" : "sleepy"} frame={f} look={[3, 5]} /><SmallPen x={h[0]} y={h[1]} a={5 * Math.sin(f * 1.5)} /></Bedroom>
  </Camera>;
};

// 11 ── he falls asleep on the notebook, and the light turns to morning
const Asleep: React.FC<{ f: number }> = ({ f }) => {
  const nod = ease(f, 8, 26) * (1 - ease(f, 27, 37)), fall = ease(f, 40, 72), m = ease(f, 116, 168), br = fall * Math.sin((f - 72) * 0.07);
  const tired = sitPose({ lean: 17 + 5 * nod, head: 14 + 24 * nod, f: [160, -236], b: [104, -222] });
  const down = sitPose({ lean: 56 + 0.7 * br, head: 38, f: [226, -212], b: [150, -216], turn: 0.72 });
  const pose = blend(tired, { ...down, squash: 1 + 0.012 * br }, fall), h = handAt(pose, 0), drop = ease(f, 42, 56);
  const px = lerp(h[0], 318, drop), py = lerp(h[1], -212, drop);
  return <Camera cx={keys(f, [[0, 150], [70, 165], [190, 190]])} cy={keys(f, [[0, -330], [70, -300], [190, -415]])} z={keys(f, [[0, 1.75], [70, 1.9], [190, 0.92]])}>
    <Bedroom f={f + 1600} cover moon={0.86} minutes={lerp(26 * 60 + 45, 30 * 60 + 30, ease(f, 80, 168))} pages={10} morning={m}>
      {drop >= 1 ? <SmallPen x={px} y={py} a={114} /> : null}
      <Alex pose={pose} x={0} expr={f < 40 && nod < 0.3 ? "neutral" : "sleepy"} frame={f < 40 ? f : 10} look={[3, 6]} />
      {drop < 1 ? <SmallPen x={px} y={py} a={114 * drop} /> : null}
    </Bedroom>
  </Camera>;
};

export const SCENE1_FRAMES = 1800;
/** [start, dissolve-in length, shot] */
const SHOTS: [number, number, React.FC<{ f: number }>][] = [
  [0, 0, Opening], [200, 14, Thinking], [290, 8, FirstWords], [490, 10, Inspired], [650, 10, PagesFilling], [750, 10, DrawingCover],
  [1000, 12, Proud], [1090, 8, Pinning], [1340, 12, WallClose], [1480, 16, LateNight], [1600, 14, Asleep],
];
export const Scene1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#0c0d18" }}>
      {SHOTS.map(([a, x, Shot], i) => {
        const next = SHOTS[i + 1], end = next ? next[0] + next[1] : SCENE1_FRAMES;
        if (f < a || f >= end) return null;
        return <AbsoluteFill key={i} style={{ opacity: x ? clamp((f - a + 1) / (x + 1)) : 1 }}><svg width={1920} height={1080} viewBox="0 0 1920 1080"><Shot f={f - a} /></svg></AbsoluteFill>;
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 48%, rgba(10,10,30,0) 58%, rgba(10,10,30,0.42) 100%)", opacity: 1 - 0.7 * ease(f, 1716, 1768) }} />
      <AbsoluteFill style={{ backgroundColor: "#0c0d18", opacity: 1 - ease(f, 4, 46) }} />
    </AbsoluteFill>
  );
};
