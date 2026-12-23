import React from "react";
import type { Expr } from "../../stickman/Face";
import { blend, Pose } from "../../stickman/rig";
import { INK } from "../../stickman/theme";
import { Alex, Sit, sitPose, SmallPen } from "./alex";
import { Bedroom, Camera, RoomProps } from "./Bedroom";
import { DeskTop, WritingArm } from "./CloseUps";
import { Play, Shot } from "./play";
import { Bank, Compose, Contest, Cursor, Inbox, Laptop, Letter, Mail, move, OLD } from "./Screens";
import { ease, HAND, keys, lerp, lin } from "./util";

// SCENE 2: REPEATED FAILURE. 60 s at 30 fps, 100 frames = one bar. Continues from the last frame of Scene 1.
const breathe = (f: number, k = 1) => k * Math.sin(f * 0.075);
/** Hands on the keyboard; tap 0…1 = how busily he types. */
const typing = (f: number, tap = 1): Pick<Sit, "f" | "b"> => ({ f: [184, -226 - tap * 5 * Math.max(0, Math.sin(f * 1.3))], b: [162, -226 - tap * 5 * Math.max(0, Math.sin(f * 1.3 + 2.4))] });
/** Room dressed for this scene. */
const Room: React.FC<RoomProps> = (p) => <Bedroom cover pages={10} notebook={false} laptop={1} {...p} />;

// 1 ── the same morning: he wakes, stretches, sits up
const WakeUp: React.FC<{ f: number }> = ({ f }) => {
  const up = ease(f, 22, 44), st = ease(f, 50, 66) * (1 - ease(f, 88, 102)), br = Math.sin((f + 118) * 0.07) * (1 - up);
  const down: Pose = { ...sitPose({ lean: 56 + 0.7 * br, head: 38, f: [226, -212], b: [150, -216] }), squash: 1 + 0.012 * br };
  const sit = sitPose({ lean: 4 + breathe(f), head: 4, f: [118, -224], b: [100, -224] });
  const stretch: Pose = { ...sit, lean: -9, head: -14, armF: [150 + 4 * Math.sin(f * 0.4), 18], armB: [168 + 4 * Math.sin(f * 0.4), 14] };
  const pose = blend(blend(down, sit, up), stretch, st);
  const e: Expr = f < 40 ? "sleepy" : f < 90 ? (st > 0.4 ? "joy" : "neutral") : "happy";
  return <Camera cx={keys(f, [[0, 190], [125, 175]])} cy={keys(f, [[0, -415], [125, -395]])} z={keys(f, [[0, 0.92], [125, 1.12]])}>
    <Bedroom f={f + 1800} cover morning={1} moon={0.86} minutes={390 + f * 0.1} pages={10}><SmallPen x={318} y={-212} a={114} /><Alex pose={pose} x={0} expr={e} frame={f < 40 ? 10 : f} look={[3, 1]} /></Bedroom>
  </Camera>;
};

// 2 ── he opens the laptop; its light lands on a hopeful face
const OpenLaptop: React.FC<{ f: number }> = ({ f }) => {
  const o = ease(f, 14, 36), t = ease(f, 40, 52);
  const lid: [number, number] = [lerp(150, 262, o), lerp(-226, -300, Math.sin(o * 1.57)) + 10];
  const h = typing(f, t), pose = sitPose({ lean: lerp(10, 7, o) + breathe(f), head: 4 + 2 * Math.sin(f * 0.2) * t, f: [lerp(Math.min(lid[0], 192), h.f![0], t), lerp(lid[1], h.f![1], t)], b: h.b });
  return <Camera cx={170} cy={-335} z={lerp(1.75, 1.95, ease(f, 0, 105))}><Room f={f} morning={1} minutes={425} laptop={o} screenGlow={0.6 * o}><Alex pose={pose} x={0} expr="happy" frame={f + 30} look={[4, 3]} /></Room></Camera>;
};

// 3 ── screen: he writes to a publisher and sends TOMORROW out into the world
const SendFirst: React.FC<{ f: number }> = ({ f }) => {
  const c = move(f, [[0, 1100, 640], [14, 1100, 640], [40, 160, 164], [52, 160, 164], [78, 900, 500], [118, 1180, 640], [136, 1400, 744], [200, 1400, 760]]);
  return <Laptop z={keys(f, [[0, 0.98], [60, 1.04], [200, 1.1]])}>
    {f < 48 ? <Inbox mails={OLD} hover={f < 18 ? 1 : -1} /> : <Compose to="Northlight Press" subject="My manuscript: TOMORROW" type={lin(f, 54, 100)} attach={ease(f, 100, 112)} sent={lin(f, 146, 182)} />}
    <Cursor p={c} click={f < 60 ? lin(f, 44, 56) : lin(f, 140, 154)} />
  </Laptop>;
};

// 4 ── he waits, refreshes, waits, refreshes… ding
const Waiting: React.FC<{ f: number }> = ({ f }) => {
  const tap = [18, 34, 48, 58, 66, 73, 79].reduce((a, t) => a + Math.max(0, 1 - Math.abs(f - t) / 4), 0), ding = ease(f, 92, 97), hop = Math.abs(Math.sin(f * 0.24)) * 5 * (1 - ding);
  const pose = sitPose({ lean: 9 + 2.5 * Math.sin(f * 0.24) + 6 * ding, head: 5 + 3 * Math.sin(f * 0.24 + 1) - 5 * ding, f: [186, -240 + 16 * Math.min(1, tap)], b: [150, -228] });
  return <Camera cx={175} cy={-355} z={lerp(1.5, 1.72, ease(f, 0, 125)) + 0.08 * ding}><Room f={f} morning={1} minutes={430 + 300 * ease(f, 0, 90)} screenGlow={0.55 + 0.4 * Math.sin(ding * 3.14)}>
    <g transform={`translate(0 ${-hop})`}><Alex pose={pose} x={0} expr={f < 92 ? "happy" : "shocked"} exprAge={f < 92 ? 99 : f - 92} frame={f} look={[4, 3]} /></g></Room>
    {ding > 0 && <g transform={`translate(262 -395) scale(${ding})`} opacity={1 - ease(f, 112, 125)}><path d="M -34 -24 H 34 V 22 H -34 Z" fill="#fffaf0" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M -34 -24 L 0 4 L 34 -24" fill="none" stroke={INK} strokeWidth={6} /><circle cx={34} cy={-26} r={14} fill="#d9604f" stroke={INK} strokeWidth={5} /></g>}
  </Camera>;
};

// 5 ── screen: the first no
const NO1: Mail = { from: "Northlight Press", subj: "Re: My manuscript: TOMORROW", isNew: true };
const FirstNo: React.FC<{ f: number }> = ({ f }) => (
  <Laptop z={keys(f, [[0, 1.02], [40, 1.04], [155, 1.17]])} cy={keys(f, [[40, 540], [155, 505]])}>
    {f < 44 ? <Inbox mails={[{ ...NO1, k: 1 }, ...OLD]} /> : <Letter from="Northlight Press" subject="Re: My manuscript: TOMORROW" lines={["Unfortunately, your manuscript", "has not been selected."]} f={f - 44} pace={16} />}
    <Cursor p={move(f, [[0, 1150, 560], [8, 1150, 560], [30, 900, 176], [60, 900, 176], [90, 1420, 720]])} click={lin(f, 36, 50)} />
  </Laptop>
);

// 6 ── close: the smile goes; one deep breath; again
const SmileFades: React.FC<{ f: number }> = ({ f }) => {
  const sink = ease(f, 18, 44), inn = ease(f, 52, 70) * (1 - ease(f, 72, 88)), up = ease(f, 78, 94);
  const pose = sitPose({ lean: 5 + 9 * sink - 14 * inn - 7 * up, head: 2 + 14 * sink - 20 * inn - 10 * up, ...typing(f, up) });
  const e: Expr = f < 16 ? "happy" : f < 30 ? "neutral" : f < 54 ? "sad" : f < 76 ? "sleepy" : f < 90 ? "neutral" : "happy";
  return <Camera cx={120} cy={-372} z={keys(f, [[0, 2.35], [60, 2.6], [118, 2.45]])}><Room f={f} morning={1} minutes={735} screenGlow={0.6}><Alex pose={pose} x={0} expr={e} frame={f + 40} look={[4, 2 + 3 * sink - 3 * up]} /></Room></Camera>;
};

// 7 ── screen: another publisher, another no. Faster this time
const SecondNo: React.FC<{ f: number }> = ({ f }) => (
  <Laptop night={0.35} z={keys(f, [[52, 1.05], [135, 1.17]])} cy={keys(f, [[52, 540], [135, 505]])}>
    {f < 56 ? <><Compose to="Harbour & Finch Books" subject="My manuscript: TOMORROW" type={1} attach={1} sent={lin(f, 24, 54)} /><Cursor p={move(f, [[0, 1180, 600], [18, 1400, 744]])} click={lin(f, 18, 30)} /></>
      : <Letter from="Harbour & Finch Books" subject="Your submission" lines={["Unfortunately, it is not", "the right fit for us."]} f={f - 56} pace={10} />}
  </Laptop>
);

// 8 ── evening: he rubs his eyes… and leans back in
const TryAgain: React.FC<{ f: number }> = ({ f }) => {
  const rub = ease(f, 2, 14) * (1 - ease(f, 28, 40)), back = ease(f, 32, 48), t = typing(f, back);
  const pose = sitPose({ lean: 14 - 6 * rub - 1 * back, head: 18 - 6 * back, f: [lerp(t.f![0], 92, rub), lerp(t.f![1], -372 + 4 * Math.sin(f * 0.8), rub)], b: t.b });
  return <Camera cx={150} cy={-345} z={1.85}><Room f={f} morning={0.25} minutes={1130} screenGlow={0.8} manuscripts={2}><Alex pose={pose} x={0} expr={f < 36 ? "sad" : "neutral"} frame={f + 12} look={[4, 3]} /></Room></Camera>;
};

// 9 ── screen: a writing competition
const Competition: React.FC<{ f: number }> = ({ f }) => (
  <Laptop night={0.8} z={lerp(1.0, 1.08, ease(f, 0, 105))}><Contest drop={ease(f, 16, 44)} done={f > 66 ? 1 : 0} /><Cursor p={f < 46 ? [lerp(1620, 820, ease(f, 16, 44)), lerp(1100, 440, ease(f, 16, 44))] : move(f, [[46, 820, 440], [60, 860, 740]])} click={lin(f, 62, 76)} /></Laptop>
);

// 10 ── time-lapse, locked camera: days pass, unfinished manuscripts pile up, he sinks
const DaysPass: React.FC<{ f: number }> = ({ f }) => {
  const T0 = 6, T1 = 118, k = lin(f, T0, T1), ph = k * 4, day = 0.5 - 0.5 * Math.cos(ph * 2 * Math.PI), sink = k, ding = ease(f, 122, 126);
  const jit = (1 - ding) * Math.sin(f * 0.9), t = typing(f * 1.3, 1 - ding);
  const pose = sitPose({ lean: 7 + 12 * sink + 1.2 * jit - 3 * ding, head: 4 + 17 * sink + jit - 12 * ding, ...t });
  return <Camera cx={215} cy={-420} z={lerp(1.02, 1.1, f / 145)}><Room f={f} morning={day} moon={ph % 1} minutes={1200 + ph * 1440 / 1} day={3 + k * 17.6} manuscripts={2 + 6 * k} bills={Math.floor(k * 4.5)} screenGlow={0.8 - 0.3 * day}>
    <Alex pose={pose} x={0} expr={f < 40 ? "happy" : f < 84 ? "neutral" : f < 122 ? "worried" : "neutral"} frame={f} look={[4, 3]} /></Room></Camera>;
};

// 11 ── screen: no, no, no, no
const NOS: Mail[] = [
  { from: "Inkwell Story Prize", subj: "Your entry", bad: true }, { from: "Paper Lantern Press", subj: "We regret to inform you…", bad: true },
  { from: "Blue Door Books", subj: "Not at this time", bad: true }, { from: "Harbour & Finch Books", subj: "Unfortunately…", bad: true }, { from: "Northlight Press", subj: "Unfortunately…", bad: true },
];
const ManyNos: React.FC<{ f: number }> = ({ f }) => (
  <Laptop night={1} z={keys(f, [[0, 1.02], [140, 1.18]])} cy={keys(f, [[40, 540], [140, 505]])}>
    {f < 72 ? <Inbox mails={[...NOS.map((m, i) => ({ ...m, isNew: i === 0, k: ease(f, 6 + (4 - i) * 9, 14 + (4 - i) * 9) })), ...OLD]} /> : <Letter from="Inkwell Story Prize" subject="Your entry" lines={["Unfortunately, your story", "was not chosen."]} f={f - 72} pace={12} />}
    <Cursor p={move(f, [[0, 1240, 640], [48, 1240, 640], [62, 880, 178]])} click={lin(f, 64, 78)} />
  </Laptop>
);

const NIGHT: Partial<RoomProps> = { moon: 0.55, day: 20, manuscripts: 8, bills: 4 };
// 12 ── he looks at the notebook… then at the laptop
const TwoLooks: React.FC<{ f: number }> = ({ f }) => {
  const nb = ease(f, 8, 24) * (1 - ease(f, 48, 64)), r = ease(f, 14, 30) * (1 - ease(f, 46, 60));
  const pose = sitPose({ lean: 12 + 7 * r + breathe(f), head: 14 + 8 * nb, f: [lerp(150, 215, r), lerp(-226, -250, r)], b: [130, -224] });
  return <Camera cx={215} cy={-320} z={lerp(1.8, 1.92, f / 90)}><Room f={f} {...NIGHT} minutes={1330} screenGlow={0.9}><Alex pose={pose} x={0} expr={nb > 0.5 ? "worried" : "sad"} frame={f + 5} look={[lerp(4, 7, nb), lerp(3, 6, nb)]} /></Room></Camera>;
};
// 13 ── screen: the bank account
const Money: React.FC<{ f: number }> = ({ f }) => <Laptop night={1} z={keys(f, [[0, 1], [44, 1.03], [95, 1.42]])} cx={keys(f, [[44, 960], [95, 800]])} cy={keys(f, [[44, 540], [95, 400]])}><Bank f={f} /></Laptop>;

// 14 ── looking down at the desk: unpaid bills, an almost empty wallet, the notebook
const Bill: React.FC<{ x: number; y: number; r: number; title: string; amt: string; c: string; stamp: number }> = ({ x, y, r, title, amt, c, stamp }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-168} y={-222} width={340} height={450} fill="#000" opacity={0.14} /><rect x={-170} y={-228} width={340} height={450} rx={4} fill="#fffaf0" stroke={INK} strokeWidth={7} /><rect x={-170} y={-228} width={340} height={78} fill={c} stroke={INK} strokeWidth={7} />
    <text textAnchor="middle" y={-172} fontFamily={HAND} fontSize={50} fill="#fff">{title}</text>{[0, 1, 2].map((i) => <path key={i} d={`M -130 ${-104 + i * 34} H ${[110, 60, 90][i]}`} stroke="#cfc5b0" strokeWidth={8} strokeLinecap="round" />)}
    <text textAnchor="middle" y={76} fontFamily={HAND} fontSize={76} fill={INK}>{amt}</text>
    {stamp > 0 && <g transform={`translate(0 150) rotate(-9) scale(${lerp(2, 1, stamp)})`} opacity={stamp}><rect x={-142} y={-42} width={284} height={74} rx={8} fill="none" stroke="#d2382f" strokeWidth={8} /><text textAnchor="middle" y={17} fontFamily={HAND} fontSize={58} fill="#d2382f">OVERDUE</text></g>}</g>
);
const Bills: React.FC<{ f: number }> = ({ f }) => {
  const roll = ease(f, 66, 88), pull = ease(f, 48, 62) * (1 - ease(f, 66, 82));
  return <g transform={`translate(960 540) scale(${keys(f, [[0, 1.12], [44, 1.12], [70, 1.2], [112, 1.26]])}) translate(${-keys(f, [[0, 700], [36, 730], [68, 1240], [112, 1260]])} ${-keys(f, [[0, 520], [112, 560]])})`}><DeskTop>
    <Bill x={300} y={520} r={-7} title="RENT" amt="$650" c="#6f8fc4" stamp={lin(f, 8, 12)} /><Bill x={640} y={560} r={4} title="ELECTRICITY" amt="$84" c="#e0a13c" stamp={lin(f, 18, 22)} /><Bill x={960} y={490} r={-3} title="WATER" amt="$47" c="#5c9a86" stamp={lin(f, 28, 32)} />
    {/* notebook */}
    <g transform="translate(1700 470) rotate(9)"><rect x={-190} y={-262} width={390} height={540} rx={14} fill="#000" opacity={0.15} /><rect x={-195} y={-270} width={390} height={540} rx={14} fill="#c4553f" stroke={INK} strokeWidth={9} /><rect x={-130} y={-170} width={260} height={120} rx={6} fill="#fffaf0" stroke={INK} strokeWidth={6} /><text textAnchor="middle" y={-94} fontFamily={HAND} fontSize={54} fill={INK}>stories</text></g>
    {/* wallet, held open */}
    <g transform={`translate(1290 ${600 - 12 * pull}) rotate(-5)`}><rect x={-205} y={-165} width={420} height={350} rx={26} fill="#000" opacity={0.16} />
      <rect x={-210} y={-175 - 14 * pull} width={420} height={345} rx={26} fill="#6d4a35" stroke={INK} strokeWidth={9} /><rect x={-182} y={-150 - 14 * pull} width={364} height={150} rx={10} fill="#4c3326" />
      <g transform={`translate(-60 ${-52 - 20 * pull}) rotate(-6)`}><rect x={-92} y={-52} width={184} height={92} rx={5} fill="#a9c9a4" stroke={INK} strokeWidth={6} /><text textAnchor="middle" y={14} fontFamily={HAND} fontSize={56} fill={INK}>$5</text></g>
      <path d={`M -210 0 H 210 V 144 Q 210 170 184 170 H -184 Q -210 170 -210 144 Z`} fill="#8a6045" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M -186 22 H 186" stroke="#c99c74" strokeWidth={5} strokeDasharray="16 12" /></g>
    {[0, 1].map((i) => <g key={i} transform={`translate(${lerp(1300 + i * 50, 1190 + i * 170, roll)} ${lerp(600, 850 - i * 26, roll)}) rotate(${300 * roll * (i ? 1 : -1)})`} opacity={lin(f, 66, 70)}><circle r={34} fill="#d9a441" stroke={INK} strokeWidth={7} /><circle r={21} fill="none" stroke="#b37f24" strokeWidth={5} /></g>)}
    <WritingArm x={lerp(1900, 1448, ease(f, 34, 54))} y={lerp(1250, 720, ease(f, 34, 54)) - 14 * pull} pen={null} grip={0.6} />
  </DeskTop></g>;
};

// 15 ── he shuts the laptop, lays his head down; the lamp fades and the room gets very big
const Alone: React.FC<{ f: number }> = ({ f }) => {
  const shut = ease(f, 26, 48), fall = ease(f, 54, 88), dim = ease(f, 78, 136), br = fall * Math.sin((f - 88) * 0.06);
  const start = typing(f, 0), r = ease(f, 8, 24), hx = lerp(lerp(start.f![0], 192, r), 178, shut), hy = lerp(lerp(start.f![1], -318, r), -232, shut);
  const sit = sitPose({ lean: 13 + 5 * shut, head: 18 + 6 * shut, f: [hx, hy], b: start.b });
  const down: Pose = { ...sitPose({ lean: 53 + 0.6 * br, head: 40, f: [228, -232], b: [170, -230] }), squash: 1 + 0.012 * br };
  return <Camera cx={keys(f, [[0, 160], [70, 170], [222, 215]])} cy={keys(f, [[0, -335], [70, -320], [222, -455]])} z={keys(f, [[0, 1.8], [64, 1.86], [222, 0.74]])}>
    <Room f={f} {...NIGHT} minutes={1420 + f * 0.05} laptop={1 - shut} screenGlow={0.9 * (1 - ease(f, 34, 46))} lamp={1 - dim}><Alex pose={blend(sit, down, fall)} x={0} expr={f < 58 ? "sad" : "sleepy"} frame={f < 58 ? f : 10} look={[3, 5]} /></Room>
  </Camera>;
};

export const SCENE2_FRAMES = 1800;
const SHOTS: Shot[] = [
  [0, 0, WakeUp], [115, 10, OpenLaptop], [210, 8, SendFirst], [400, 10, Waiting], [515, 6, FirstNo], [660, 8, SmileFades], [770, 6, SecondNo], [900, 8, TryAgain],
  [950, 6, Competition], [1045, 10, DaysPass], [1180, 6, ManyNos], [1310, 10, TwoLooks], [1390, 8, Money], [1475, 8, Bills], [1580, 12, Alone],
];
export const Scene2: React.FC = () => <Play shots={SHOTS} total={SCENE2_FRAMES} vignette={(f) => 0.3 + 0.7 * ease(f, 700, 1300)} />;
