// "គ្មាននរណាមកជួយសង្គ្រោះអ្នកទេ" (No one is coming to save you): 16:9 motivation film.
// Voice only: no music, no sound effects. Every time below is ABSOLUTE seconds in the voice track.
// Through-line: Pip waits in a pit for a rescue. Everything he blames falls in as a block and
// walls him in; at the end the same blocks, plus one of his own (ជម្រើស, choice), become his stairs.
import React from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import khmer from "@fontsource/kantumruy-pro/files/kantumruy-pro-khmer-700-normal.woff2";
import { INK, LAYOUTS, Layout, POP } from "../../stickman/theme";
import { CAST, Design } from "../../stickman/cast";
import { Stickman } from "../../stickman/Stickman";
import { blend, smooth, Pose } from "../../stickman/rig";
import { poseAt, runPose, walkPose, STAND } from "../../stickman/poses";
import type { Expr } from "../../stickman/Face";
import { evalActor, resolveFacing } from "../../episode/timeline";
import { Confetti } from "../../episode/Fx";
import type { Actor, Beat } from "../../episode/types";
import { Backdrop, BackdropFront } from "../../world/backgrounds";
import { SetProp } from "../../world/SetProps";
import { CAPS } from "./captions";

export const FPS = 30;
export const FILM_FRAMES = Math.round(69.2 * FPS);
const KH = "Kantumruy Film", PAPER = "#fffdf7";
if (typeof document !== "undefined") {
  const h = delayRender("Khmer font");
  new FontFace(KH, `url(${khmer})`, { weight: "700" }).load().then((f) => { (document.fonts as unknown as { add: (f: FontFace) => void }).add(f); continueRender(h); });
}

// ── helpers ──────────────────────────────────────────────────────────────────
const W = 1920, H = 1080;
const L0 = LAYOUTS.landscape;
const ramp = (T: number, a: number, b: number) => smooth((T - a) / (b - a));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pop = (d: number) => (d < 0 ? 0 : d < 0.13 ? (d / 0.13) * 1.14 : d < 0.27 ? 1.14 - ((d - 0.13) / 0.14) * 0.14 : 1);
/** value along [time, value] keys, eased between them */
const keys = (T: number, k: [number, number][]) => {
  if (T <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (T < k[i][0]) return mix(k[i - 1][1], k[i][1], smooth((T - k[i - 1][0]) / (k[i][0] - k[i - 1][0])));
  return k[k.length - 1][1];
};
const px = (x: number) => (x - W / 2) / L0.stageHalf; // pixels → stage units
type P = { T: number; F: number };

const Kh: React.FC<{ x: number; y: number; s: number; fill?: string; edge?: string; w?: number; children: React.ReactNode; anchor?: "start" | "middle" }> =
  ({ x, y, s, fill = INK, edge, w = 0.2, children, anchor = "middle" }) => (
    <text x={x} y={y} textAnchor={anchor} fontFamily={KH} fontWeight={700} fontSize={s} fill={fill} stroke={edge} strokeWidth={edge ? s * w : 0} strokeLinejoin="round" paintOrder="stroke">{children}</text>
  );

/** Camera: look at (cx, cy) with zoom z. */
const Cam: React.FC<{ cx?: number; cy?: number; z: number; shake?: number; F: number; children: React.ReactNode }> = ({ cx = W / 2, cy = H / 2, z, shake = 0, F, children }) => (
  <g transform={`translate(${W / 2 + Math.sin(F * 2.7) * shake} ${H / 2 + Math.cos(F * 3.3) * shake}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);

type Role = Actor & { d: Design };
const PIP = CAST.pip, DOT = CAST.dot, REX = CAST.rex, BO = CAST.bo;
const Cast: React.FC<{ F: number; roles: Role[]; ground?: number; scale?: number }> = ({ F, roles, ground = L0.ground, scale = L0.scale }) => {
  const L: Layout = { ...L0, ground, scale };
  const cs = (r: Role) => scale * r.d.scale;
  const xOf = (id: string, at: number) => { const o = roles.find((q) => q.id === id)!; return evalActor(o, at, FPS, L, cs(o)).x; };
  const st = roles.map((r) => evalActor(r, F, FPS, L, cs(r), xOf));
  return <>{st.map((c, i) => (
    <Stickman key={c.id} design={roles[i].d} pose={c.pose} x={W / 2 + c.x * L.stageHalf} y={ground} scale={scale} frame={F}
      facing={resolveFacing(c.facingSpec, c.x, st.filter((o) => o.id !== c.id), c.moveDir)}
      expr={c.expr} exprAge={c.exprAge} emote={c.emote} emoteAge={c.emoteAge} hold={c.hold} vel={c.vel} look={c.look} />
  ))}</>;
};
const role = (d: Design, x: number, o: Partial<Actor> = {}, beats: Beat[] = []): Role => ({ id: d.id, d, x: px(x), beats, ...o });
const Bg: React.FC<{ F: number; place: string; time?: "day" | "sunset" | "night" }> = ({ F, place, time }) => <Backdrop L={L0} frame={F} spec={{ place, time }} />;

const Rain: React.FC<{ F: number; x0: number; x1: number; y0: number; y1: number; n: number; o?: number; slant?: number }> = ({ F, x0, x1, y0, y1, n, o = 0.6, slant = 0.22 }) => {
  const h = y1 - y0, d: string[] = [];
  for (let i = 0; i < n; i++) {
    const h1 = (k: number) => { const v = Math.sin(i * k + 3.1) * 43758.5453; return v - Math.floor(v); }, r = h1(12.9898), y = ((r * h + F * (38 + (i % 5) * 5)) % h), x = x0 + h1(78.233) * (x1 - x0) - y * slant;
    d.push(`M ${x.toFixed(0)} ${(y0 + y).toFixed(0)} l ${-46 * slant} 46`);
  }
  return <path d={d.join(" ")} stroke="#cfe0f2" strokeWidth={4} strokeLinecap="round" opacity={o} fill="none" />;
};

// ── the pit ──────────────────────────────────────────────────────────────────
const PX0 = 580, PX1 = 1340, RIM = 320, FLOOR = 900, BW = 170, BH = 150, PS = 0.62;
const Block: React.FC<{ x: number; y: number; label: string; hot?: boolean; rot?: number; size?: number; ink?: number }> = ({ x, y, label, hot, rot = 0, size = 38, ink = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot} 0 ${-BH / 2})`}>
    <rect x={-BW / 2 + 5} y={-BH + 5} width={BW - 10} height={BH - 10} rx={14} fill={hot ? POP : "#d9cfbd"} stroke={INK} strokeWidth={9} />
    <path d={`M ${-BW / 2 + 20} ${-24} H ${BW / 2 - 20}`} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.18} />
    <g opacity={ink}><Kh x={0} y={-BH / 2 + 8} s={size} fill={hot ? PAPER : INK}>{label}</Kh></g>
  </g>
);
const LAB = { fam: "គ្រួសារ", fri: "មិត្តភក្តិ", soc: "សង្គម", eco: "សេដ្ឋកិច្ច", fate: "វាសនា", me: "ជម្រើស" };

/** Whole landscape around the pit. day: 0 night … 1 morning. orb: 0…1 path of the moon / sun across the sky. */
const PitWorld: React.FC<{ F: number; day: number; orb: number; sun?: boolean; rain?: number; dawn?: boolean; children: React.ReactNode }> = ({ F, day, orb, sun, rain = 0, dawn, children }) => {
  const c = (n: string, d: string) => interpolateColors(day, [0, 1], [n, d]);
  const top = c("#23264a", dawn ? "#f4a77c" : "#b9d9e6"), low = c("#4a4a78", dawn ? "#ffe2ae" : "#eef1ea");
  const soil = c("#322c44", "#8a6a5c"), soil2 = c("#3d3652", "#9b7968"), inside = c("#746c92", "#d9b79c"), wall = c("#5d5678", "#bd9880"), grass = c("#4d5a75", "#93b07f");
  const ox = mix(-900, 2900, orb), oy = 60 - Math.sin(orb * Math.PI) * (dawn ? 200 : 620);
  const X0 = -2200, X1 = 4200;
  return <g>
    <defs>
      <linearGradient id="pw-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={low} /></linearGradient>
      <linearGradient id="pw-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6d8" stopOpacity={0.5} /><stop offset="1" stopColor="#fff6d8" stopOpacity={0.12} /></linearGradient>
      <radialGradient id="pw-glow"><stop offset="0" stopColor="#fff3c8" stopOpacity={0.75} /><stop offset="1" stopColor="#fff3c8" stopOpacity={0} /></radialGradient>
      <clipPath id="pw-rain"><path d={`M ${X0} -1800 H ${X1} V ${RIM} H ${PX1} V ${FLOOR} H ${PX0} V ${RIM} H ${X0} Z`} /></clipPath>
    </defs>
    <rect x={X0} y={-1800} width={X1 - X0} height={2200} fill="url(#pw-sky)" />
    {Array.from({ length: 150 }, (_, i) => <circle key={i} cx={X0 + ((i * 7907) % 6400)} cy={-1300 + ((i * 3571) % 1500)} r={2.5 + (i % 3) * 1.6} fill="#fff" opacity={(1 - day) * (1 - rain) * (0.35 + 0.35 * Math.sin(F * 0.06 + i))} />)}
    {rain < 0.5 && <g><circle cx={ox} cy={oy} r={420} fill="url(#pw-glow)" /><circle cx={ox} cy={oy} r={sun ? 120 : 92} fill={sun ? "#ffd98a" : "#f7f0d8"} />
      {!sun && <g fill="#e2d9bb"><circle cx={ox - 26} cy={oy - 20} r={20} /><circle cx={ox + 32} cy={oy + 26} r={13} /></g>}</g>}
    <path d={`M ${X0} ${RIM} C -1500 60 -900 120 -300 ${RIM - 60} S 1300 40 2000 ${RIM - 90} S 3400 20 ${X1} ${RIM - 40} V ${RIM + 10} H ${X0} Z`} fill={c("#3b3d66", "#c3cfb4")} />
    {[-1150, -620, -60, 1900, 2500, 3150].map((x, i) => <g key={x} transform={`translate(${x} ${RIM}) scale(${0.9 + (i % 3) * 0.25})`} stroke={c("#2c2a47", "#7c6555")} strokeWidth={16} strokeLinecap="round" fill="none">
      <path d="M 0 0 L 4 -190 M 2 -90 L -60 -160 M 3 -120 L 62 -200 M 4 -180 L -34 -250 M 4 -180 L 40 -262" />
      <g fill={c("#4d5a75", "#93b07f")} stroke="none" opacity={dawn ? day : 0}><circle cx={-50} cy={-190} r={56} /><circle cx={52} cy={-215} r={60} /><circle cx={0} cy={-270} r={64} /></g>
    </g>)}
    {/* ground, with the pit cut out of it */}
    <rect x={X0} y={RIM} width={X1 - X0} height={2200} fill={soil} />
    {Array.from({ length: 90 }, (_, i) => <ellipse key={i} cx={X0 + ((i * 6151) % 6400)} cy={RIM + 90 + ((i * 2657) % 1500)} rx={22 + (i % 4) * 11} ry={9 + (i % 3) * 4} fill={soil2} />)}
    <path d={`M ${PX0 - 26} ${RIM} L ${PX0} ${FLOOR + 26} H ${PX1} L ${PX1 + 26} ${RIM} Z`} fill={wall} />
    <path d={`M ${PX0 + 40} ${RIM} L ${PX0 + 34} ${FLOOR - 6} H ${PX1 - 34} L ${PX1 - 40} ${RIM} Z`} fill={inside} />
    {[430, 560, 700, 810].map((y, i) => <path key={y} d={`M ${PX0 + 70 + i * 30} ${y} h ${110 + i * 20} M ${PX1 - 260 + i * 26} ${y + 46} h ${120 - i * 12}`} stroke={wall} strokeWidth={8} strokeLinecap="round" opacity={0.6} />)}
    <path d={`M ${PX0 + 150} ${RIM} H ${PX1 - 150} L ${PX1 - 60} ${FLOOR} H ${PX0 + 60} Z`} fill="url(#pw-beam)" opacity={1 - rain * 0.7} />
    <rect x={PX0 - 2} y={FLOOR - 4} width={PX1 - PX0 + 4} height={34} fill={soil2} />
    <path d={`M ${X0} ${RIM} H ${PX0 - 20} M ${PX1 + 20} ${RIM} H ${X1}`} stroke={grass} strokeWidth={34} strokeLinecap="round" />
    {children}
    {rain > 0 && <g clipPath="url(#pw-rain)"><Rain F={F} x0={-700} x1={2900} y0={-700} y1={FLOOR} n={420} o={0.55 * rain} slant={0.1} /></g>}
  </g>;
};

const Rock = () => <path d={`M 865 ${FLOOR} q 6 -74 56 -76 h 66 q 52 4 56 76 Z`} fill="#8f88ab" stroke={INK} strokeWidth={8} strokeLinejoin="round" />;

// 0 – 8.6  waiting for a rescue, then the pull-back: there is nobody up there
const S1: React.FC<P> = ({ T, F }) => {
  const out = ramp(T, 5.7, 7.6);
  return <g>
    <Cam F={F} cx={960} cy={mix(mix(690, 640, ramp(T, 0, 5)), 180, out)} z={mix(mix(1.75, 1.45, ramp(T, 0, 5)), 0.46, out)}>
      <PitWorld F={F} day={0} orb={0.86}>
        <Rock />
        <Cast F={F} ground={FLOOR} scale={PS} roles={[role(PIP, 960, { pose: "sitSad", face: "sad", facing: 1 }, [
          { t: 1.3, face: "worried", look: [2, -8], pose: "sit" },
          { t: 2.7, to: px(800), dur: 0.5, pose: "lookAround", face: "thinking", facing: 1 },
          { t: 3.75, pose: "jump", face: "determined" }, { t: 4.0, pose: "land" }, { t: 4.3, pose: "pointUp", look: [0, -10] },
          { t: 5.1, pose: "wave", face: "worried" }, { t: 7.6, pose: "sad", face: "sad" }])]} />
      </PitWorld>
    </Cam>
    {T > 6.25 && (() => { const s = pop(T - 6.28); return <g transform={`translate(960 ${250}) scale(${0.8 + 0.2 * s})`} opacity={Math.min(1, s)}>
      <Kh x={0} y={-30} s={112} fill={PAPER} edge="#1d1f3f" w={0.12}>គ្មាននរណា</Kh>
      <Kh x={0} y={130} s={112} fill={POP} edge="#1d1f3f" w={0.12}>មកជួយសង្គ្រោះអ្នកទេ</Kh></g>; })()}
  </g>;
};

// 8.6 – 10.25  telling the mirror a story
const S2: React.FC<P> = ({ T, F }) => {
  const talk = Math.abs(Math.sin(F * 0.8)) * (T > 8.9 && T < 10 ? 1 : 0), pose = poseAt("explain", F);
  const me = (x: number, f: 1 | -1) => <Stickman design={PIP} pose={pose} facing={f} x={x} y={900} scale={0.98} frame={F} expr="worried" talk={talk} shadow={false} />;
  return <Cam F={F} z={1.12 + ramp(T, 8.6, 10.3) * 0.08} cx={960} cy={600}>
    <Bg F={F} place="bathroom" /><rect x={-200} y={-200} width={2400} height={1070} fill="#cfdcdc" opacity={0.7} />
    <defs><clipPath id="mir"><rect x={1080} y={230} width={400} height={690} rx={200} /></clipPath></defs>
    <rect x={1056} y={206} width={448} height={738} rx={224} fill="#b8987a" stroke={INK} strokeWidth={10} />
    <rect x={1080} y={230} width={400} height={690} rx={200} fill="#dcebf0" />
    <g clipPath="url(#mir)">{me(1300, -1)}<path d="M 1100 520 L 1330 220 M 1130 640 L 1420 260" stroke="#fff" strokeWidth={26} opacity={0.4} /></g>
    {me(700, 1)}
  </Cam>;
};

// 10.25 – 12.55  a better family, seen through someone else's window
const S3: React.FC<P> = ({ T, F }) => <Cam F={F} z={1.04 + ramp(T, 10.2, 12.6) * 0.07} cx={1010} cy={560}>
  <Bg F={F} place="street" time="night" />
  <rect x={840} y={-300} width={1500} height={1200} fill="#565272" /><path d="M 840 -300 V 900" stroke={INK} strokeWidth={8} opacity={0.4} />
  <path d="M 960 650 L 700 900 H 1500 L 1640 650 Z" fill="#ffd98a" opacity={0.16} />
  <defs><clipPath id="win"><rect x={980} y={240} width={680} height={420} rx={10} /></clipPath></defs>
  <rect x={980} y={240} width={680} height={420} fill="#ffe3a6" />
  <g clipPath="url(#win)">
    <circle cx={1320} cy={300} r={210} fill="#fff4d2" opacity={0.8} />
    <Cast F={F} ground={850} scale={0.66} roles={[role(REX, 1120, { pose: "laugh", face: "joy", facing: 1 }), role(BO, 1320, { pose: "cheer", face: "laugh" }), role(DOT, 1520, { pose: "love", face: "happy", facing: -1 })]} />
    <rect x={980} y={606} width={680} height={60} fill="#b8987a" stroke={INK} strokeWidth={8} />
    {[1150, 1330, 1490].map((x) => <g key={x}><ellipse cx={x} cy={602} rx={52} ry={13} fill={PAPER} stroke={INK} strokeWidth={6} /><path d={`M ${x - 10} 578 q -10 -14 0 -28 q 10 -14 0 -28`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} transform={`translate(0 ${Math.sin(F * 0.1 + x) * 4})`} /></g>)}
  </g>
  <rect x={980} y={240} width={680} height={420} rx={10} fill="none" stroke={INK} strokeWidth={14} /><path d="M 1320 240 V 660" stroke={INK} strokeWidth={9} />
  <rect x={950} y={654} width={740} height={30} rx={8} fill="#b8987a" stroke={INK} strokeWidth={9} />
  <Cast F={F} roles={[role(PIP, 560, { pose: "stand", face: "worried", facing: 1 }, [{ t: 11.1, pose: "sad", face: "sad" }])]} />
</Cam>;

// 12.55 – 14.65  every door opens, except his
const S4: React.FC<P> = ({ T, F }) => {
  const Door: React.FC<{ x: number; open: number; lock?: boolean }> = ({ x, open, lock }) => <g transform={`translate(${x} 900)`}>
    <rect x={-120} y={-560} width={240} height={560} fill={lock ? "#c9bca5" : "#fff0b8"} stroke={INK} strokeWidth={11} />
    {open > 0 && <path d="M -120 0 L -210 120 H 210 L 120 0 Z" fill="#fff0b8" opacity={0.7 * open} />}
    <path d={`M -120 -560 L ${mix(120, -60, open)} ${mix(-560, -520, open)} V ${mix(0, 40, open)} L -120 0 Z`} fill={lock ? "#8d8799" : "#17b3a3"} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    {lock ? <g transform={`rotate(${Math.sin(F * 1.4) * (T % 0.9 < 0.35 ? 5 : 0)} 0 -300)`}><path d="M -34 -290 v -34 a 34 34 0 0 1 68 0 v 34" fill="none" stroke={INK} strokeWidth={13} /><rect x={-54} y={-292} width={108} height={86} rx={14} fill="#ffc23c" stroke={INK} strokeWidth={9} /><circle cx={0} cy={-252} r={10} fill={INK} /></g>
      : open < 0.4 && <circle cx={84} cy={-270} r={11} fill={INK} />}
  </g>;
  const enter = (d: Design, x: number, t0: number, f: 1 | -1) => { const k = ramp(T, t0 + 0.5, t0 + 1.0); return k < 1 ? <g opacity={1 - k}><Cast F={F} scale={0.78 - 0.1 * k} ground={920 - 20 * k} roles={[role(d, x - f * 330, { face: "joy", facing: f }, [{ t: t0 - 0.3, to: px(x), dur: 0.8 }])]} /></g> : null; };
  return <Cam F={F} z={1.02 + ramp(T, 12.5, 14.7) * 0.06} cx={960} cy={570}>
    <rect x={-300} y={-300} width={2600} height={1200} fill="#e6dfd1" /><rect x={-300} y={900} width={2600} height={500} fill="#d0c4ae" />
    <Door x={960} open={0} lock /><Door x={420} open={ramp(T, 12.7, 13.1)} /><Door x={1500} open={ramp(T, 13.1, 13.5)} />
    {enter(DOT, 420, 12.8, 1)}{enter(REX, 1500, 13.2, -1)}
    <Cast F={F} scale={0.82} ground={960} roles={[role(PIP, 1175, { pose: "reach", face: "determined", facing: -1 }, [{ t: 13.6, pose: "facepalm", face: "sad" }])]} />
  </Cam>;
};

// 14.65 – 17  life is uphill
const S5: React.FC<P> = ({ T, F }) => {
  const g = keys(T, [[14.6, 0], [15.9, 190], [16.3, 178], [17.1, 90]]), x = 640 + g, sy = (xx: number) => 940 - (xx - 300) * 0.3;
  const bx = x + 285, r = 175, slip = T > 16.1;
  const p = blend(poseAt("reach", 0), walkPose(g * 0.07), 0.45);
  const push: Pose = { ...p, lean: 30, head: -16, armF: [92, 6], armB: [84, 10], turn: 0.9 };
  return <Cam F={F} z={1.08} cx={960} cy={560} shake={slip ? 2.5 : 0}>
    <Bg F={F} place="mountain" /><rect x={-300} y={-300} width={2600} height={1800} fill="#3a4568" opacity={0.5} />
    <path d={`M -300 ${sy(-300)} L 2300 ${sy(2300)} V 1500 H -300 Z`} fill="#6e6a80" /><path d={`M -300 ${sy(-300)} L 2300 ${sy(2300)}`} stroke={INK} strokeWidth={10} />
    <g transform={`translate(${bx} ${sy(bx) - r}) rotate(${(g / r) * 57})`}><path d="M -170 20 L -140 -100 L -40 -172 L 90 -150 L 168 -40 L 150 90 L 50 170 L -90 150 Z" fill="#a9a3b5" stroke={INK} strokeWidth={13} strokeLinejoin="round" /><path d="M -60 -90 l 50 40 l -14 60 M 70 30 l -40 50" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.45} /></g>
    <Stickman design={PIP} pose={push} facing={1} x={x} y={sy(x)} scale={0.9} frame={F} expr={slip ? "scared" : "determined"} exprAge={slip ? (T - 16.1) * 30 : 99} emote="sweat" emoteAge={(T - 14.9) * 30} shadow={false} />
    <Rain F={F} x0={0} x1={2300} y0={-100} y1={1150} n={150} />
  </Cam>;
};

// 17 – 18.95  the daydream     18.95 – 20  the bedroom
const S6: React.FC<P> = ({ T, F }) => T < 18.95 ? <Cam F={F} z={1 + ramp(T, 17, 19) * 0.08} cx={960} cy={520}>
  <Bg F={F} place="dramatic" />
  {([[640, 220, "២"], [1280, 175, "៣"], [960, 320, "១"]] as const).map(([x, h, n]) => <g key={n}><rect x={x - 165} y={930 - h} width={330} height={h + 300} fill={n === "១" ? "#ffc23c" : "#efe3cd"} stroke={INK} strokeWidth={11} /><Kh x={x} y={930 - h + 100} s={84}>{n}</Kh></g>)}
  <Cast F={F} ground={710} scale={0.6} roles={[role(REX, 640, { pose: "cheer", face: "happy" })]} /><Cast F={F} ground={755} scale={0.6} roles={[role(DOT, 1280, { pose: "happy", face: "joy" })]} />
  <Cast F={F} ground={610} scale={0.7} roles={[role(PIP, 960, { pose: "proud", face: "joy", facing: 1 }, [{ t: 17.7, pose: "cheer", face: "laugh" }])]} />
  <Confetti W={W} H={H} age={F - 17 * FPS + 6} />
</Cam> : <Cam F={F} z={1.3} cx={900} cy={650}>
  <Bg F={F} place="bedroom" time="night" />
  <SetProp name="chair" x={900} y={900} s={0.98} frame={F} />
  <Cast F={F} roles={[role(PIP, 900, { pose: "sitSad", face: "sad", facing: 1, hold: "phone" })]} />
</Cam>;

// 20 – 31.65  blame rains down, then the seasons spin and nothing has changed
const DROPS: [number, number, number, string, number][] = [ // time landed, x, y, label, size
  [23.35, 665, FLOOR, LAB.fam, 42], [24.42, 665, FLOOR - BH, LAB.fri, 38], [25.05, 1255, FLOOR, LAB.soc, 42], [25.85, 1255, FLOOR - BH, LAB.eco, 36], [27.45, 1255, FLOOR - 2 * BH, LAB.fate, 42]];
const S7: React.FC<P> = ({ T, F }) => {
  const out = ramp(T, 28.55, 29.7), hit = DROPS.map((d) => T - d[0]).filter((d) => d >= 0 && d < 0.3)[0];
  const spin = T < 28.9 ? 0 : (T - 28.9) * 0.95, ph = spin % 1, night = spin === 0 || ph > 0.5; // one turn ≈ 1.05 s: sun first, then moon
  const day = spin === 0 ? 0 : Math.max(0, Math.min(1, Math.sin(ph * 2 * Math.PI) * 2.2));
  return <Cam F={F} cx={960} cy={mix(660, 430, out)} z={mix(1.42 + ramp(T, 20, 28) * 0.08, 0.86, out)} shake={hit !== undefined ? 11 * (1 - hit / 0.3) : 0}>
    <PitWorld F={F} day={day} orb={spin === 0 ? 0.62 : night ? (ph - 0.5) * 2 : ph * 2} sun={!night}>
      {DROPS.map(([t, x, y, l, s], i) => { const d = T - t; if (d < -0.4) return null; const k = Math.min(1, (d + 0.4) / 0.4); return <Block key={i} x={x} y={mix(y - 900, y, k * k)} rot={d < 0 ? (1 - k) * 14 : 0} label={l} size={s} />; })}
      {DROPS.map(([t, x, y], i) => { const d = T - t; return d > 0 && d < 0.4 ? <g key={i} fill="#fff" opacity={0.5 * (1 - d / 0.4)}><circle cx={x - 95 - d * 90} cy={y - 10} r={20 + d * 40} /><circle cx={x + 95 + d * 90} cy={y - 10} r={20 + d * 40} /></g> : null; })}
      <Cast F={F} ground={FLOOR} scale={PS} roles={[role(PIP, 960, { pose: "angry", face: "angry", facing: 1 }, [
        { t: 20.35, pose: "point", facing: -1 }, { t: 21.0, facing: 1, pose: "point" }, { t: 21.6, pose: "stomp" },
        { t: 22.75, pose: "point", facing: -1 }, { t: 24.05, pose: "throw", facing: -1 }, { t: 24.75, pose: "point", facing: 1 }, { t: 25.45, pose: "stomp", facing: 1 },
        { t: 26.85, pose: "pointUp", face: "angry" }, { t: 27.5, pose: "scared", face: "shocked" }, { t: 28.75, pose: "lookAround", face: "worried" },
        { t: 30.35, pose: "shrug", face: "sad" }])]} />
    </PitWorld>
  </Cam>;
};

// 31.65 – 35.1  hand your sack to somebody else
const Sack: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}>
  <path d="M -26 -112 C -120 -90 -140 60 -70 92 H 70 C 140 60 120 -90 26 -112 L 44 -146 H -44 Z" fill="#a98a6b" stroke={INK} strokeWidth={11} strokeLinejoin="round" /><path d="M -34 -110 H 34" stroke={INK} strokeWidth={13} strokeLinecap="round" />
  <Kh x={0} y={18} s={52} fill={PAPER}>បញ្ហា</Kh></g>;
const S8: React.FC<P> = ({ T, F }) => {
  const k = Math.max(0, Math.min(1, (T - 32.55) / 0.5)), landed = k >= 1;
  const x = mix(540, 1290, k), y = mix(585, 640, k) - Math.sin(k * Math.PI) * 330;
  return <Cam F={F} z={1.05 + ramp(T, 33, 35) * 0.06} cx={mix(960, 900, ramp(T, 33, 35))} cy={575}>
    <Bg F={F} place="park" />
    {!landed && k <= 0 && <Sack x={x} y={y} r={-12} />}
    <Cast F={F} roles={[role(PIP, 640, { pose: "tired", face: "worried", facing: 1 }, [{ t: 32.45, pose: "throw", face: "angry" }, { t: 33.1, pose: "happy", face: "joy", emote: "sparkle", emote_for: 2 }]),
      role(REX, 1330, { pose: "stand", face: "neutral", facing: -1 }, [{ t: 32.6, pose: "shocked", face: "shocked" }, { t: 33.05, pose: "carry", face: "worried", emote: "sweat", emote_for: 2 }])]} />
    {k > 0 && <Sack x={landed ? 1225 : x} y={landed ? 640 + Math.sin(F * 0.5) * 3 : y} r={k * 360 - 12 * (1 - k)} />}
  </Cam>;
};

// 35.1 – 39.65  "not my fault", while the room fills up
const S9: React.FC<P> = ({ T, F }) => {
  const lvl = keys(T, [[35.2, 1010], [37.2, 850], [39.6, 660]]);
  const wave = (o: number, a: number) => Array.from({ length: 28 }, (_, i) => `${i ? "L" : "M"} ${-300 + i * 96} ${(lvl + o + Math.sin(i * 0.9 + F * 0.1 + o) * a).toFixed(1)}`).join(" ") + " V 1500 H -300 Z";
  const bob = (x: number, i: number) => `translate(${x + Math.sin(F * 0.03 + i) * 26} ${lvl - 6 + Math.sin(F * 0.09 + i * 2) * 9}) rotate(${Math.sin(F * 0.07 + i) * 9})`;
  return <Cam F={F} z={1.06 + ramp(T, 35, 39.6) * 0.1} cx={960} cy={590}>
    <Bg F={F} place="living room" />
    <SetProp name="chair" x={960} y={900} s={0.98} frame={F} />
    <path d={wave(-14, 9)} fill="#6fb3cf" opacity={0.45} />
    <Cast F={F} roles={[role(PIP, 960, { pose: "sit", face: "smug", facing: 1, hold: "cup" }, [{ t: 36.0, face: "joy" }, { t: 37.3, face: "smug" }, { t: 38.9, face: "happy", look: [0, 9] }])]} />
    <g transform={bob(420, 1)}><rect x={-70} y={-62} width={140} height={104} rx={8} fill="#cdb08f" stroke={INK} strokeWidth={9} /><path d="M 0 -62 V 42" stroke={INK} strokeWidth={6} opacity={0.4} /></g>
    <g transform={bob(1480, 3)}><rect x={-60} y={-14} width={120} height={28} rx={5} fill={POP} stroke={INK} strokeWidth={8} /><rect x={-48} y={-40} width={100} height={26} rx={5} fill="#17b3a3" stroke={INK} strokeWidth={8} /></g>
    <path d={wave(10, 12)} fill="#4a93b8" opacity={0.62} />
  </Cam>;
};

// 39.65 – 44.05  the open door behind his back
const S10: React.FC<P> = ({ T, F }) => {
  const open = 1 - ramp(T, 40.7, 42.4), gone = ramp(T, 42.6, 43.2), dx = 1400;
  return <Cam F={F} z={1.02 + ramp(T, 42.3, 44) * 0.14} cx={mix(960, 1130, ramp(T, 41.6, 43.4))} cy={570}>
    <Bg F={F} place="void" />
    <g opacity={1 - gone}>
      <radialGradient id="dg"><stop offset="0" stopColor="#ffe9a8" stopOpacity={0.7} /><stop offset="1" stopColor="#ffe9a8" stopOpacity={0} /></radialGradient>
      <circle cx={dx} cy={600} r={620} fill="url(#dg)" opacity={open} />
      <path d={`M ${dx - 145} 900 L ${dx - 145 - 620 * open} 1010 H ${dx + 200} L ${dx + 145} 900 Z`} fill="#ffe9a8" opacity={0.5 * open} />
      <rect x={dx - 145} y={270} width={290} height={630} fill="#fff6d6" stroke={INK} strokeWidth={12} />
      <path d={`M ${dx + 145} 270 L ${mix(dx - 145, dx + 100, open)} ${mix(270, 230, open)} V ${mix(900, 950, open)} L ${dx + 145} 900 Z`} fill={POP} stroke={INK} strokeWidth={11} strokeLinejoin="round" />
      <Kh x={dx} y={215} s={76} fill="#ffe9a8">ឱកាស</Kh>
    </g>
    <ellipse cx={1180} cy={905} rx={420} ry={30} fill="#8c8ab0" opacity={0.25 * gone} />
    <Cast F={F} roles={[role(PIP, 600, { pose: "point", face: "angry", facing: -1 }, [{ t: 40.6, pose: "armsCrossed", face: "smug", facing: -1 }, { t: 41.45, pose: "shocked", face: "shocked", facing: 1, emote: "!", emote_for: 0.6 },
      { t: 41.75, to: px(1160), move: "run", dur: 0.8, pose: "reach", face: "scared" }, { t: 43.0, pose: "sad", face: "sad" }])]} />
  </Cam>;
};

// 44.05 – 46.75  three hard truths
const S11: React.FC<P> = ({ T, F }) => { const s = pop(T - 44.55); return <Cam F={F} z={1 + ramp(T, 44, 46.8) * 0.07} cx={960} cy={540}>
  <Bg F={F} place="void" /><circle cx={1180} cy={520} r={430} fill="#ff6a3d" opacity={0.14 * s} />
  <g transform={`translate(1180 700) scale(${s})`}><Kh x={0} y={90} s={760} fill={POP} edge={INK} w={0.03}>៣</Kh></g>
  <Cast F={F} roles={[role(PIP, 560, { pose: "stand", face: "worried", facing: 1 }, [{ t: 44.6, pose: "shocked", face: "shocked" }, { t: 45.4, pose: "nervous", face: "worried", look: [6, -4] }])]} />
</Cam>; };

const Badge: React.FC<{ T: number; at: number; n: string }> = ({ T, at, n }) => <g transform={`translate(190 190) scale(${pop(T - at)})`}><circle r={104} fill={POP} stroke={INK} strokeWidth={11} /><Kh x={0} y={42} s={120} fill={PAPER}>{n}</Kh></g>;
const Stamp: React.FC<{ T: number; at: number; x?: number; y?: number; lead: string }> = ({ T, at, x = 960, y = 940, lead }) => { const d = T - at; if (d < 0) return null; const k = Math.min(1, d / 0.14);
  return <g transform={`translate(${x} ${y}) rotate(-3) scale(${2 - k})`} opacity={k}>
    <rect x={-520} y={-82} width={1040} height={164} rx={20} fill={PAPER} stroke="#d9362b" strokeWidth={13} />
    <Kh x={0} y={32} s={102} fill="#d9362b">{lead}កំហុសរបស់អ្នក</Kh></g>; };

// 46.75 – 49.85  one: lazy
const S12: React.FC<P> = ({ T, F }) => <g><Cam F={F} z={1.16 + ramp(T, 48.45, 48.7) * 0.1} cx={960} cy={610} shake={T > 48.6 && T < 48.8 ? 8 : 0}>
  <Bg F={F} place="living room" time="sunset" />
  <g transform="translate(1330 330)"><circle r={96} fill={PAPER} stroke={INK} strokeWidth={12} /><path d={`M 0 0 L 0 -66`} transform={`rotate(${T * 900})`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M 0 0 L 0 -42" transform={`rotate(${T * 75})`} stroke={POP} strokeWidth={12} strokeLinecap="round" /></g>
  <g transform="translate(1430 870)" stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d="M -80 0 H 80" strokeWidth={14} /><rect x={-110} y={-42} width={36} height={84} rx={8} fill="#8d8799" /><rect x={74} y={-42} width={36} height={84} rx={8} fill="#8d8799" /><path d="M -74 -40 Q 0 -20 74 -40 M -74 -14 Q 0 -4 74 -14 M -40 -32 L -30 -6 M 0 -30 V -2 M 40 -32 L 30 -6" stroke="#fff" strokeWidth={4} fill="none" /></g>
  <Cast F={F} roles={[role(PIP, 1010, { pose: "flop", face: "sleepy", facing: 1, }, [{ t: 46.9, emote: "zzz", emote_for: 4 }])]} />
</Cam><Badge T={T} at={46.95} n="១" /><Stamp T={T} at={48.56} lead="ជា" /></g>;

// 49.85 – 53.3  two: unhappy. He is the one holding the string of his own cloud.
const S13: React.FC<P> = ({ T, F }) => {
  const s = ramp(T, 51.7, 52.15), cx = 700, cy = 205 + Math.sin(F * 0.07) * 7;
  return <g><Cam F={F} z={1.02 + ramp(T, 51.6, 52.3) * 0.14} cx={mix(960, 860, ramp(T, 51.6, 52.3))} cy={mix(560, 520, ramp(T, 51.6, 52.3))}>
    <Bg F={F} place="park" />
    <Cast F={F} scale={0.86} roles={[role(DOT, 1330, { pose: "laugh", face: "joy", facing: 1 }), role(BO, 1580, { pose: "cheer", face: "laugh", facing: -1 })]} />
    <Rain F={F} x0={600} x1={830} y0={270} y1={890} n={34} o={0.95} slant={0} />
    <Cast F={F} roles={[role(PIP, 700, { pose: "sad", face: "sad", facing: 1 }, [{ t: 51.6, pose: "wave", face: "worried" }, { t: 52.2, face: "embarrassed" }])]} />
    <Pip2String T={T} F={F} s={s} cx={cx + 50} cy={cy + 40} />
    <g transform={`translate(${cx} ${cy})`} fill="#7d7a95" stroke={INK} strokeWidth={11}><path d="M -150 60 C -230 60 -230 -30 -150 -34 C -150 -110 -40 -130 -8 -76 C 40 -130 140 -90 128 -30 C 210 -30 210 60 130 60 Z" strokeLinejoin="round" /></g>
  </Cam><Badge T={T} at={49.98} n="២" /><Stamp T={T} at={52.12} lead="ជា" /></g>;
};
const Pip2String: React.FC<P & { s: number; cx: number; cy: number }> = ({ F, s, cx, cy }) => {
  if (s <= 0) return null;
  const w = 64 + 26 * Math.sin((F - Math.round(51.6 * FPS)) * 0.55), a = (106 * Math.PI) / 180, b = ((106 + w) * Math.PI) / 180, k = 0.98;
  const hx = 700 + (27 + Math.sin(a) * 98 + Math.sin(b) * 94) * k, hy = 900 + (-396 + Math.cos(a) * 98 + Math.cos(b) * 94) * k;
  return <path d={`M ${hx} ${hy} Q ${hx + 46} ${(hy + cy) / 2} ${cx} ${cy}`} stroke={POP} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={420} strokeDashoffset={420 * (1 - s)} />;
};

// 53.3 – 57.8  three: tomorrow, tomorrow, tomorrow
const S14: React.FC<P> = ({ T, F }) => {
  const n = Math.floor(keys(T, [[53.6, 2], [56.2, 15]])), day = Math.floor((T - 53.3) / 0.65);
  return <g><Cam F={F} z={1.05 + ramp(T, 56.2, 56.6) * 0.08} cx={960} cy={560} shake={T > 56.38 && T < 56.6 ? 8 : 0}>
    <Bg F={F} place="bedroom" time={day % 2 ? "night" : "day"} />
    <g transform="translate(560 400)"><rect x={-130} y={-140} width={260} height={280} rx={16} fill={PAPER} stroke={INK} strokeWidth={11} /><rect x={-130} y={-140} width={260} height={74} rx={16} fill="#d9362b" stroke={INK} strokeWidth={11} /><Kh x={0} y={60} s={66}>ស្អែក</Kh>
      {T < 56.3 && [0, 1].map((i) => { const d = (T - 53.3 + i * 0.42) % 0.84; return <g key={i} transform={`translate(${-d * 330} ${d * d * 700 - d * 120}) rotate(${-d * 150})`} opacity={1 - d / 0.84}><rect x={-120} y={-60} width={240} height={190} rx={10} fill={PAPER} stroke={INK} strokeWidth={9} /><Kh x={0} y={56} s={60}>ស្អែក</Kh></g>; })}</g>
    <Cast F={F} roles={[role(PIP, 900, { pose: "phone", face: "happy", facing: 1, hold: "phone" }, [{ t: 54.6, face: "laugh" }, { t: 55.9, pose: "shocked", face: "shocked", facing: 1, hold: null }, { t: 56.9, pose: "nervous", face: "scared" }])]} />
    <SetProp name="desk" x={1300} y={900} s={1.05} frame={F} />
    <g transform="translate(1300 706)">{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${Math.sin(i * 2.3) * 14 + Math.sin(F * 0.12) * i * 1.3} ${-i * 36 - 16}) rotate(${Math.sin(i * 1.7) * 4})`}><rect x={-105} y={-17} width={210} height={32} rx={5} fill={["#fffdf7", "#f4ddc4", "#e4e8ea"][i % 3]} stroke={INK} strokeWidth={7} /></g>)}</g>
  </Cam><Badge T={T} at={53.4} n="៣" /><Stamp T={T} at={56.34} lead="គឺជា" /></g>;
};

// 57.8 – 69.2  the rain is not his to stop; the blocks are his to move
const S15: React.FC<P> = ({ T, F }) => {
  const rain = 1 - ramp(T, 61.5, 62.4), day = ramp(T, 62.6, 65.6);
  const x = keys(T, [[61.7, 960], [61.95, 790], [62.45, 975], [62.65, 790], [63.05, 975], [63.25, 745], [63.55, 745]]);
  const HOPS: [number, number, number][] = [[63.55, 745, 0], [63.95, 915, BH], [64.32, 1085, 2 * BH], [64.69, 1255, 3 * BH], [65.1, 1450, FLOOR - RIM + 14]]; // land time, x, height
  let mx = x, my = FLOOR, pose: Pose, face: Expr = "determined", facing: 1 | -1 = 1, vel = 0;
  const hop = HOPS.findIndex((h, i) => i > 0 && T < h[0] && T >= HOPS[i - 1][0]);
  const carrying = (T > 61.95 && T < 62.45) || (T > 62.65 && T < 63.05);
  if (T < 61.7) return <Cam F={F} cx={960} cy={650} z={1.5 - ramp(T, 57.8, 61.6) * 0.12}><PitWorld F={F} day={0} orb={0.62} rain={1}>
    {DROPS.map(([, bx, by, l, s], i) => <Block key={i} x={bx} y={by} label={l} size={s} />)}
    <Cast F={F} ground={FLOOR} scale={PS} roles={[role(PIP, 960, { pose: "sad", face: "sad", facing: 1 }, [{ t: 58.95, pose: "panic", face: "angry" }, { t: 59.9, pose: "shrug", face: "worried", look: [0, -9] }, { t: 60.7, pose: "sad", face: "thinking" }, { t: 61.2, pose: "stand", face: "determined", facing: -1 }])]} />
  </PitWorld></Cam>;
  if (T < 63.25) { const nx = keys(T + 1 / FPS, [[61.7, 960], [61.95, 790], [62.45, 975], [62.65, 790], [63.05, 975], [63.25, 745]]); vel = nx - x; facing = carrying ? 1 : -1; pose = runPose(x * 0.03); if (carrying) pose = { ...pose, ...{ armF: [80, 20] as [number, number], armB: [70, 30] as [number, number] } }; }
  else if (T < 63.55) pose = blend(STAND, poseAt("crouch", 0), ramp(T, 63.38, 63.55) * 0.7);
  else if (hop > 0) { const a = HOPS[hop - 1], b = HOPS[hop], k = (T - a[0]) / (b[0] - a[0]), m = Math.min(1, k / 0.8);
    mx = mix(a[1], b[1], m); my = FLOOR - mix(a[2], b[2], m) - Math.sin(m * Math.PI) * 95;
    pose = m < 1 ? blend(poseAt("jump", 0), poseAt("land", 0), Math.max(0, m * 1.6 - 0.9)) : poseAt("land", 0); pose = { ...pose, lift: 0 }; }
  else { const wk = Math.min(1, Math.max(0, (T - 65.2) / 0.9)); mx = 1450 + 230 * wk; my = RIM - 14;
    if (wk > 0 && wk < 1) { pose = walkPose((230 * wk) / PS / 360 * Math.PI * 2); vel = 5; face = "happy"; }
    else pose = wk <= 0 ? poseAt("land", 0) : blend(STAND, poseAt("proud", 0), ramp(T, 66.1, 66.4)); face = T > 66.1 ? "happy" : "determined"; }
  const carried = (x: number, t0: number, t1: number, fx: number, fy: number, tx: number, ty: number): [number, number] => T < t0 ? [fx, fy] : T >= t1 ? [tx, ty] : (() => { const k = (T - t0) / (t1 - t0); const up = ramp(k, 0, 0.25), down = ramp(k, 0.72, 1), hx = x + 138, hy = FLOOR - 88; return [mix(mix(fx, hx, up), tx, down), mix(mix(fy, hy, up), ty, down)] as [number, number]; })();
  const fri = carried(x, 61.95, 62.45, 665, FLOOR - BH, 1085, FLOOR), fam = carried(x, 62.65, 63.05, 665, FLOOR, 1085, FLOOR - BH);
  const dk = Math.min(1, Math.max(0, (T - 63.08) / 0.3)), rise = ramp(T, 63.6, 65.25), s = pop(T - 66.95);
  const ink = 1 - ramp(T, 63.85, 64.2); // labels low in the frame clear out for the caption during the climb
  const moved = <><Block x={fri[0]} y={fri[1]} label={LAB.fri} size={38} ink={ink} /><Block x={fam[0]} y={fam[1]} label={LAB.fam} size={42} ink={ink} /></>;
  return <g><Cam F={F} cx={mix(960, 1330, rise)} cy={mix(650, 150, rise)} z={mix(1.38, 0.98, rise) + ramp(T, 66.4, 69.2) * 0.06} shake={T > 63.38 && T < 63.6 ? 7 : 0}>
    <PitWorld F={F} day={day} orb={mix(0.56, 0.7, ramp(T, 63.5, 69))} sun={T > 62.3} rain={rain} dawn>
      {DROPS.slice(2).map(([, bx, by, l, z], i) => <Block key={i} x={bx} y={by} label={l} size={z} ink={i === 2 ? 1 : ink} />)}
      {T >= 63.3 && moved}
      {dk > 0 && <Block x={915} y={mix(FLOOR - 800, FLOOR, dk * dk)} label={LAB.me} size={44} hot ink={ink} />}
      <Stickman design={PIP} pose={pose!} facing={facing} x={mx} y={my} scale={PS} frame={F} expr={face} exprAge={T > 66.1 ? (T - 66.1) * 30 : 99} vel={vel} shadow={my === FLOOR || T > 65.1} />
      {T < 63.3 && moved}
    </PitWorld>
  </Cam>
  {s > 0 && <g transform={`translate(700 270) scale(${0.85 + 0.15 * s})`} opacity={Math.min(1, s)}><Kh x={0} y={0} s={122} fill={PAPER} edge={INK} w={0.13}>ជម្រើសរបស់អ្នក</Kh></g>}</g>;
};

export const SHOTS: [number, React.FC<P>][] = [[0, S1], [8.62, S2], [10.22, S3], [12.55, S4], [14.65, S5], [17.02, S6], [19.98, S7], [31.65, S8], [35.12, S9], [39.65, S10], [44.05, S11], [46.75, S12], [49.85, S13], [53.3, S14], [57.8, S15]];

const Caption: React.FC<{ T: number }> = ({ T }) => {
  const i = CAPS.findIndex((c, k) => T >= c.a - 0.06 && T < Math.min(c.b + 0.35, (CAPS[k + 1]?.a ?? 99) - 0.06));
  if (i < 0 || CAPS[i].off) return null;
  const s = pop(T - CAPS[i].a + 0.06);
  return <g transform={`translate(960 1010) scale(${0.9 + 0.1 * Math.min(s, 1.05)})`}><Kh x={0} y={0} s={62} edge={PAPER} w={0.24}>
    {CAPS[i].text.split("*").map((p, k) => <tspan key={k} fill={k % 2 ? "#e8501f" : INK}>{p}</tspan>)}</Kh></g>;
};

export const Film: React.FC = () => {
  const F = useCurrentFrame(), T = F / FPS;
  const Shot = [...SHOTS].reverse().find(([a]) => T >= a - 0.001)![1];
  return <AbsoluteFill style={{ background: INK }}>
    <Audio src={staticFile("voice/no-one-saves-you.mp3")} />
    <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}><Shot T={T} F={F} /><Caption T={T} />
      <rect width={W} height={H} fill={INK} opacity={Math.max(1 - T / 0.35, ramp(T, 68.7, 69.15), 0)} /></svg>
  </AbsoluteFill>;
};
