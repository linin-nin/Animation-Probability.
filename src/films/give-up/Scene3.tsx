import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Expr } from "../../stickman/Face";
import { STRIDE, walkPose } from "../../stickman/poses";
import { blend, Pose } from "../../stickman/rig";
import { INK, LINE } from "../../stickman/theme";
import { Alex, handAt, Sit, sitPose } from "./alex";
import { Bedroom, Camera, PIN, RoomProps } from "./Bedroom";
import { ClosedNotebook, ClosingNotebook, DeskTop, FirstPage, Notebook, PageInk, WritingArm } from "./CloseUps";
import { Cover } from "./Cover";
import { Drawer } from "./Drawer";
import { Play, Shot } from "./play";
import { Cursor, EMPLOYER, Inbox, JobAd, JobBoard, Laptop, Letter, move, OLD } from "./Screens";
import { ease, keys, lerp, lin, reach } from "./util";

// SCENE 3: THE DECISION TO GIVE UP. 60 s at 30 fps, 100 frames = one bar.
const breathe = (f: number, k = 1) => k * Math.sin(f * 0.075);
const Room: React.FC<RoomProps> = (p) => <Bedroom cover pages={10} notebook={false} laptop={1} manuscripts={8} bills={4} day={22} {...p} />;
const pad: Pick<Sit, "f" | "b"> = { f: [184, -226], b: [160, -226] };

// 1 ── another night, scrolling, cheek on his fist
const Scrolling: React.FC<{ f: number }> = ({ f }) => {
  const tick = Math.max(0, Math.sin(f * 0.22)) * 5;
  const pose = sitPose({ lean: 17 + breathe(f), head: 16 + breathe(f - 6, 1.4), f: [186, -224 - tick], b: [112, -306] });
  return <Camera cx={keys(f, [[0, 200], [105, 175]])} cy={-345} z={lerp(1.45, 1.72, ease(f, 0, 105))}><Room f={f} moon={0.4} minutes={1290} screenGlow={0.9}><Alex pose={pose} x={0} expr="sad" frame={f + 10} look={[4, 3]} /></Room></Camera>;
};

// 2 ── screen: job after job… and one that would pay the bills
const JobList: React.FC<{ f: number }> = ({ f }) => (
  <Laptop night={1} z={keys(f, [[0, 1], [110, 1.02], [168, 1.12]])}>
    <JobBoard scroll={keys(f, [[8, 0], [30, 1.1], [40, 1.1], [62, 2.3], [72, 2.3], [98, 3.1]])} pick={ease(f, 100, 114)} />
    <Cursor p={move(f, [[0, 1300, 660], [96, 1280, 600], [132, 1350, 440]])} click={lin(f, 142, 156)} />
  </Laptop>
);
// 3 ── screen: he reads it line by line
const Reading: React.FC<{ f: number }> = ({ f }) => (
  <Laptop night={1} z={keys(f, [[0, 1.02], [40, 1.3], [118, 1.34], [156, 1.06]])} cx={keys(f, [[0, 960], [40, 770], [118, 770], [156, 960]])} cy={keys(f, [[0, 540], [40, 400], [118, 610], [156, 545]])}>
    <JobAd /><path d={`M 184 ${334 + 92 * Math.min(3, Math.floor(f / 30))} h ${lerp(0, 600, lin(f % 30, 4, 24))}`} stroke="#e8b65a" strokeWidth={9} strokeLinecap="round" opacity={f < 120 ? 0.8 : 0.8 * (1 - ease(f, 120, 132))} /><Cursor p={[1180, 560]} />
  </Laptop>
);

// 4 ── he looks at the notebook… at the ad… at the notebook. He pulls his hand back
const Torn: React.FC<{ f: number }> = ({ f }) => {
  const nb = ease(f, 10, 26) * (1 - ease(f, 52, 66)) + 0.8 * ease(f, 92, 106) * (1 - ease(f, 126, 140)), r = ease(f, 16, 34) * (1 - ease(f, 48, 64));
  const pose = sitPose({ lean: 12 + 7 * r + breathe(f), head: 13 + 8 * nb - 5 * ease(f, 64, 78) * (1 - nb), f: [lerp(178, 216, r), lerp(-226, -254, r)], b: [lerp(150, 98, ease(f, 74, 92)), lerp(-226, -300, ease(f, 74, 92))] });
  return <Camera cx={225} cy={-325} z={lerp(1.82, 2.0, f / 150)}><Room f={f} moon={0.45} minutes={1330} screenGlow={0.9}><Alex pose={pose} x={0} expr={nb > 0.4 ? "worried" : "sad"} frame={f + 22} look={[lerp(4, 7, nb), lerp(2, 6, nb)]} /></Room></Camera>;
};

// 5 ── screen: the cursor goes to the button, backs away, comes back
const Apply: React.FC<{ f: number }> = ({ f }) => {
  const c = move(f, [[0, 900, 520], [24, 1270, 742], [36, 1270, 742], [56, 1010, 600], [70, 1010, 600], [90, 1290, 746]]), tr = f > 24 && f < 94 ? 2.5 : 0, over = c[0] > 1090 && c[1] > 684 ? 1 : 0;
  return <Laptop night={1} z={keys(f, [[0, 1.08], [90, 1.42], [130, 1.46]])} cx={keys(f, [[0, 960], [90, 1210]])} cy={keys(f, [[0, 545], [90, 720]])}><JobAd hover={over} sent={f >= 100 ? 1 : 0} /><Cursor p={[c[0] + tr * Math.sin(f * 1.1), c[1] + tr * Math.cos(f * 1.4)]} click={lin(f, 97, 112)} /></Laptop>;
};

// 6 ── days go by on the calendar
const Days: React.FC<{ f: number }> = ({ f }) => { const k = lin(f, 6, 92); return <Camera cx={lerp(478, 500, f / 110)} cy={-772} z={lerp(3.1, 3.5, f / 110)}><Room f={f} morning={0.5 - 0.5 * Math.cos(k * 3 * 6.283)} minutes={1330 + k * 1440 * 3} day={22 + 6.999 * k} /></Camera>; };

// 7 ── screen: the first yes
const Yes: React.FC<{ f: number }> = ({ f }) => (
  <Laptop night={0.05} z={keys(f, [[0, 1.02], [36, 1.05], [135, 1.18]])} cy={keys(f, [[36, 540], [135, 508]])}>
    {f < 38 ? <Inbox mails={[{ from: EMPLOYER, subj: "Your application", isNew: true, k: ease(f, 6, 14) }, ...OLD]} /> : <Letter tone="good" from={EMPLOYER} subject="Your application" lines={["Congratulations!", "We are pleased to offer", "you the position."]} f={f - 38} pace={11} />}
    <Cursor p={move(f, [[0, 1200, 600], [12, 1200, 600], [28, 900, 176], [50, 900, 176], [80, 1440, 730]])} click={lin(f, 32, 46)} />
  </Laptop>
);

// 8 ── he can't believe it: up, arms in the air… then he turns, and there is the desk
const Celebrate: React.FC<{ f: number }> = ({ f }) => {
  const back = ease(f, 18, 30), rise = ease(f, 28, 42), j = f >= 44 && f < 98 ? 1 : 0, hop = j * Math.abs(Math.sin(((f - 44) / 18) * Math.PI)) * 74 * (1 - 0.25 * Math.floor((f - 44) / 18));
  const leg = 90 * (1 - rise), x0 = 46 - 116 * Math.sin((Math.PI / 2) * (1 - rise)) + (1 - back) * 72 * (1 - rise), x = lerp(x0, -46, ease(f, 40, 52)), fall = ease(f, 112, 142);
  const face: 1 | -1 = f >= 62 && f < 98 ? -1 : 1;
  const base: Pose = { lean: 4 + 20 * Math.sin(rise * Math.PI), head: 0, armF: [0, 0], armB: [0, 0], legF: [leg, leg], legB: [leg * 0.92, leg * 0.9], turn: 0.75 };
  const hands: Pose = { ...base, armF: reach(base, 1, 150, lerp(-240, -330, rise)), armB: reach(base, 1, 110, lerp(-235, -330, rise)) };
  const w = Math.sin(f * 0.5) * 8, up: Pose = { lean: -4, head: -10, armF: [142 + w, 14], armB: [-142 + w, -14], legF: [14 + 26 * (hop / 74), 50 * (hop / 74)], legB: [-14 - 10 * (hop / 74), 40 * (hop / 74)], lift: hop, squash: 1 + 0.05 * (hop / 74), turn: 0.35 };
  const still: Pose = { lean: 4 + 5 * fall + breathe(f), head: 4 + 15 * fall, armF: [lerp(16, 6, fall), 14], armB: [-6, 12], legF: [5, 0], legB: [-6, 2], turn: 0.75 };
  const pose = f < 44 ? blend(hands, up, ease(f, 38, 46)) : blend(up, still, ease(f, 96, 110));
  const e: Expr = f < 26 ? "shocked" : f < 98 ? "joy" : f < 120 ? "happy" : f < 134 ? "neutral" : "sad";
  return <Camera cx={keys(f, [[0, 110], [40, 90], [100, 130], [160, 150]])} cy={keys(f, [[0, -340], [44, -400], [100, -400], [160, -385]])} z={keys(f, [[0, 1.6], [44, 1.16], [100, 1.2], [160, 1.42]])}>
    <Room f={f} morning={0.9} minutes={615} day={29} chairX={f < 40 ? -72 * back : lerp(-72, -210, ease(f, 38, 48))} screenGlow={0.5}><Alex pose={pose} x={x} facing={face} expr={e} exprAge={f < 26 ? f : f < 98 ? f - 26 : f - 98} frame={f} look={f > 112 ? [4, 5] : [3, 1]} /></Room>
  </Camera>;
};

const RED = "#c4553f", ink = { stroke: INK, strokeWidth: LINE * 0.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Notebook in his hands, side-on. */
const HeldBook: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-46} y={-62} width={92} height={124} rx={7} fill={RED} {...ink} /><rect x={-26} y={-38} width={56} height={26} rx={3} fill="#fffaf0" {...ink} strokeWidth={4} /></g>;
// 9 ── he walks to the desk and lifts the notebook off the pile
const Lift: React.FC<{ f: number }> = ({ f }) => {
  const got = ease(f, 16, 32), up = ease(f, 36, 58), X = 238, S = 1.05, bx = lerp(128, 88, up), by = lerp(-316, -322, up);
  const b: Pose = { lean: 9 - 3 * up + breathe(f), head: 21 - 1 * up, armF: [0, 0], armB: [0, 0], legF: [4, 0], legB: [-6, 2], turn: 0.72 };
  const pose = { ...b, armF: reach(b, 1, lerp(30, bx, got), lerp(-220, by + 18, got)), armB: reach(b, 1, lerp(20, bx - 22, got), lerp(-220, by - 6, got)) }, h = handAt(pose, X, 46, S);
  return <Camera cx={300} cy={-390} z={lerp(1.8, 2.05, ease(f, 0, 90))}><Room f={f} morning={0.72} minutes={1010} day={29} chairX={-210} stories={f < 32}><g>{f >= 32 && <HeldBook x={h[0] + 34} y={h[1] - 20} r={-6 + 6 * up} />}<Alex pose={pose} x={X} y={46} scale={S} expr="sad" frame={f + 14} look={[4, 6]} /></g></Room></Camera>;
};

// 10 ── back through the pages, all the way to the first one
const FlipBack: React.FC<{ f: number }> = ({ f }) => {
  const T: [number, number][] = [[8, 28], [32, 50], [54, 74]], i = T.findIndex(([, b]) => f < b), n = i < 0 ? 3 : i, k = i < 0 ? 0 : ease(f, ...T[i]);
  // pages: 0 = first words, 1…3 = scribbled. He starts on page 3 and turns leaves back to the right
  const right = (p: number) => p === 0 ? <FirstPage id={`r${p}`} /> : <PageInk n={p - 1} side={1} />, left = (p: number) => p === 0 ? undefined : <PageInk n={p - 1} side={-1} />;
  const cur = 3 - n, c = Math.cos((1 - k) * Math.PI), turning = k > 0 && k < 1;
  const hx = turning ? 960 + c * 540 : lerp(1500, 1560, ease(f, 74, 96)), hy = turning ? 690 - 70 * Math.sin(k * Math.PI) : 800, z = keys(f, [[0, 1.02], [72, 1.06], [122, 1.36]]);
  return <g transform={`translate(960 540) scale(${z}) translate(${-keys(f, [[72, 960], [122, 1190]])} ${-keys(f, [[72, 550], [122, 430]])})`}><DeskTop>
    <Notebook left={turning ? left(cur - 1) : left(cur)} right={right(cur)} flip={turning ? 1 - k : 0} flipFront={cur > 0 ? right(cur - 1) : undefined} flipBack={left(cur)} />
    <WritingArm x={hx - 40} y={hy + 40} pen={null} grip={0.5} />
  </DeskTop></g>;
};

// 11 ── what he sees: the cover on the wall
const LookAtCover: React.FC<{ f: number }> = ({ f }) => <Camera cx={PIN.x + 2} cy={PIN.y - 6} z={lerp(2.7, 3.7, ease(f, 0, 85))} rot={0.6}><Room f={f} morning={0.6} day={29} lightX={940} /></Camera>;

// 12 ── he closes the notebook, slowly
const Shut: React.FC<{ f: number }> = ({ f }) => { const k = ease(f, 8, 46), c = -Math.cos(k * Math.PI); return <g transform={`translate(960 540) scale(${lerp(1.1, 1.16, f / 70)}) translate(-1010 -560)`}><DeskTop><ClosingNotebook k={k} /><WritingArm x={960 + c * 470 - 30} y={760 - 60 * Math.sin(k * Math.PI)} pen={null} grip={0.5} /></DeskTop></g>; };

// 13 ── the drawer: open, and the notebook goes in
const Into: React.FC<{ f: number }> = ({ f }) => {
  const o = ease(f, 8, 34), p = ease(f, 42, 68), off = ease(f, 74, 94), D = 250 + 590 * o - 320, nx = lerp(1250, -30, p), ny = lerp(260, 6, p) - 120 * Math.sin(p * Math.PI);
  const hx = 960 + nx + 130, hy = D + ny + 130;
  return <g transform={`translate(960 540) scale(${lerp(0.98, 1.05, f / 110)}) translate(-960 -560)`}>
    <Drawer open={o}>
      {f >= 38 && <g transform={`translate(${960 + nx} ${D + ny}) rotate(${lerp(16, -4, p)}) scale(${lerp(1.14, 0.98, p)})`}><ClosedNotebook /></g>}
      <WritingArm x={f < 38 ? lerp(925, 1500, ease(f, 33, 40)) : lerp(hx, 1900, off)} y={f < 38 ? 250 + 590 * o + 173 + 300 * ease(f, 33, 40) : lerp(hy, 1300, off)} pen={null} grip={0.6} />
    </Drawer>
  </g>;
};

// 14 ── only the cover is left on the wall. He takes it down
const TakeDown: React.FC<{ f: number }> = ({ f }) => {
  const X = 888, S = 1.05, Y = 46, up = ease(f, 16, 38), off = f >= 48, dn = ease(f, 52, 80), sag = ease(f, 78, 102);
  const b: Pose = { lean: 3 - 2 * up * (1 - dn) + 5 * sag + breathe(f), head: lerp(lerp(8, -12, up), 17, dn) + 3 * sag, armF: [0, 0], armB: [-6, 12], legF: [3, 0], legB: [-5, 2], lift: 12 * up * (1 - dn), turn: 0.78 };
  const tx = lerp(lerp(40, (PIN.x - X) / S, up), 84, dn), ty = lerp(lerp(-225, (PIN.y - 84 - Y) / S, up), -300, dn);
  const pose = { ...b, armF: reach(b, 1, tx, ty), armB: reach(b, 1, lerp(24, 62, dn), lerp(-215, -285, dn)) }, h = handAt(pose, X, Y, S);
  const cx = lerp(PIN.x, h[0] + 34, ease(f, 50, 80)), cy = lerp(PIN.y, h[1] - 22, ease(f, 50, 80));
  return <Camera cx={keys(f, [[0, 940], [120, 925]])} cy={-425} z={lerp(1.42, 1.66, ease(f, 0, 122))}>
    <Room f={f} morning={0.45} minutes={1100} day={29} stories={false} chairX={-210} papers={1 - ease(f, 0, 12)} cover={!off}>
      {off && <g transform={`translate(${cx} ${cy}) rotate(${4 * dn}) scale(${PIN.k}) translate(-150 -210)`}><Cover id="tk" /><rect width={300} height={420} fill="none" stroke={INK} strokeWidth={9} /></g>}
      <Alex pose={pose} x={X} y={Y} scale={S} expr="sad" frame={f + 8} look={f < 50 ? [4, -4] : [4, 5]} /></Room>
  </Camera>;
};

// 15 ── the cover goes in on top. A pause. The drawer shuts
const Away: React.FC<{ f: number }> = ({ f }) => {
  const p = ease(f, 4, 32), touch = ease(f, 34, 48), leave = ease(f, 58, 72), close = ease(f, 78, 116), o = 1 - close, D = 250 + 590 * o - 320;
  const cv: [number, number, number] = [lerp(1200, -36, p), lerp(240, 12, p) - 120 * Math.sin(p * Math.PI), lerp(18, 3, p)];
  const from: [number, number] = [lerp(960 + cv[0] + 130, 1010, touch), lerp(D + cv[1] + 170, D + 110, touch)], knob = ease(f, 60, 77), hand = [lerp(from[0], 925, knob) + 260 * Math.sin(leave * Math.PI), lerp(from[1], 1013, knob) - 590 * close];
  return <g transform={`translate(960 540) scale(${lerp(1.03, 1.12, f / 125)}) translate(-960 -560)`}>
    <Drawer open={o} notebook={[-30, 6, -4]} papers={1} cover={p >= 1 ? cv : null} dark={0.5 * ease(f, 60, 120)}>
      {p < 1 && <g transform={`translate(${960 + cv[0]} ${D + cv[1]}) rotate(${cv[2]}) scale(1.12) translate(-150 -210)`}><Cover id="aw" /><rect width={300} height={420} fill="none" stroke={INK} strokeWidth={5} /></g>}
      <WritingArm x={hand[0]} y={hand[1]} pen={null} grip={0.6} />
    </Drawer>
  </g>;
};

// 16 ── the wall is bare. He looks at it, turns away, and walks out of the light
const Bare: React.FC<{ f: number }> = ({ f }) => {
  const X = 742, turned = f >= 58, w = lin(f, 60, 170), dist = 640 * w * w * (1.6 - 0.6 * w), slow = Math.min(ease(f, 60, 72), 1);
  const still: Pose = { lean: 8 + breathe(f), head: 15 - 14 * ease(f, 4, 22) * (1 - ease(f, 36, 52)), armF: [5, 14], armB: [-4, 12], legF: [4, 0], legB: [-5, 2], turn: 0.78 };
  const wk: Pose = { ...walkPose((dist / STRIDE.walk) * 2 * Math.PI), lean: 10, head: 18, turn: 0.85 };
  return <Camera cx={keys(f, [[0, 720], [170, 430]])} cy={keys(f, [[0, -420], [170, -420]])} z={keys(f, [[0, 1.12], [170, 0.86]])}>
    <Room f={f} morning={0.4 * (1 - ease(f, 0, 110))} moon={0.2} lamp={0} minutes={1190} day={29} stories={false} papers={0} cover={false} manuscripts={0} bills={0} laptop={0} pages={0} box><Alex pose={blend(still, wk, slow)} x={X - dist} y={46} scale={1.05} facing={turned ? -1 : 1} expr="sad" frame={f + 30} look={[3, f < 50 ? 0 : 5]} vel={turned ? -4 : 0} /></Room>
  </Camera>;
};

export const SCENE3_FRAMES = 1800;
const SHOTS: Shot[] = [
  [0, 0, Scrolling], [95, 8, JobList], [255, 6, Reading], [410, 10, Torn], [550, 8, Apply], [670, 10, Days], [765, 8, Yes], [890, 8, Celebrate], [1040, 10, Lift], [1120, 10, FlipBack],
  [1230, 12, LookAtCover], [1300, 12, Shut], [1360, 10, Into], [1460, 10, TakeDown], [1568, 10, Away], [1688, 14, Bare],
];
export const Scene3: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill><Play shots={SHOTS} total={SCENE3_FRAMES} vignette={(q) => 1 - 0.6 * ease(q, 740, 775) * (1 - ease(q, 1000, 1100))} /><AbsoluteFill style={{ backgroundColor: "#0c0d18", opacity: Math.max(1 - ease(f, 0, 22), ease(f, 1756, 1794)) }} /></AbsoluteFill>;
};
