import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Expr } from "../../stickman/Face";
import { STRIDE, walkPose } from "../../stickman/poses";
import { blend, Pose } from "../../stickman/rig";
import { Stickman } from "../../stickman/Stickman";
import { INK } from "../../stickman/theme";
import { ALEX, Alex, handAt, officeWear, risePose, sitPose, SmallPen } from "./alex";
import { Camera } from "./Bedroom";
import { Bookstore, Copy, READERS } from "./Bookstore";
import { ClosingNotebook, DeskTop, LINE1, LINE2, NB, nb, WritingArm, Written } from "./CloseUps";
import { Office } from "./Office";
import { Play, Shot } from "./play";
import { stand, walkTo } from "./Scene6";
import { DeskNote, Room, Writer } from "./Scene7";
import { T } from "./Screens";
import { clamp, ease, HAND, keys, lerp, lin, Pt, reach } from "./util";

// SCENE 8: THE NEW BEGINNING. 60 s at 30 fps (72 bpm: 100 frames = one bar), then the end titles.
const TOP = -205, ink = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const }, WORK = officeWear(0);
const breathe = (f: number, k = 1) => k * Math.sin(f * 0.07);

// ── the office ──
const typing = (f: number, k: number): { f: Pt; b: Pt } => ({ f: [188, -224 - 8 * k * Math.max(0, Math.sin(f * 1.05))], b: [160, -224 - 8 * k * Math.max(0, Math.sin(f * 1.05 + 2.6))] });
/** His phone from the side: screen towards him, back towards us. */
const SidePhone: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 14 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-13} y={-62} width={26} height={74} rx={8} fill="#2b2f42" {...ink} strokeWidth={7} /><path d="M -10 -52 V 2" stroke="#cfe9ff" strokeWidth={5} strokeLinecap="round" /><circle r={11} cx={3} cy={0} fill={INK} /></g>;
const RING = 56;
const AtWork: React.FC<{ f: number }> = ({ f }) => {
  const on = f >= RING, look = ease(f, RING + 6, RING + 18), buzz = on && f < RING + 26 ? 2.4 * Math.sin(f * 2.9) : 0, t = typing(f, 1 - look), p = sitPose({ lean: 7 + 4 * look + breathe(f), head: 5 + 16 * look, ...t });
  return <Camera cx={keys(f, [[0, 330], [95, 190]])} cy={keys(f, [[0, -430], [95, -385]])} z={keys(f, [[0, 0.95], [95, 1.5]])}><Office f={f} minutes={624} trays={5}>
    <g transform={`translate(${104 + buzz} ${TOP - 5})`}><rect x={-26} y={-9} width={52} height={11} rx={4} fill={on ? "#9ee6ff" : "#2b2f42"} {...ink} strokeWidth={6} />{on && f < RING + 26 && [0, 1].map((i) => <path key={i} d={`M ${-30 - i * 13} ${-22 - i * 9} Q 0 ${-52 - i * 20} ${30 + i * 13} ${-22 - i * 9}`} fill="none" stroke="#4f8fe0" strokeWidth={6} strokeLinecap="round" opacity={0.35 + 0.6 * Math.abs(Math.sin(f * 0.5 + i))} />)}</g>
    <Alex design={WORK} pose={p} x={0} expr="neutral" frame={f + 5} look={[lerp(4, 2, look), lerp(1, 7, look)]} /></Office></Camera>;
};
/** The phone, full frame. Content is drawn in a 940-wide column. */
const Phone: React.FC<{ z?: number; cy?: number; cx?: number; sh?: number; children: React.ReactNode }> = ({ z = 1, cy = 540, cx = 960, sh = 0, children }) => <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}><rect x={-600} y={-600} width={3200} height={2400} fill="#d5dadd" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M -600 ${-100 + i * 420} H 2600`} stroke="#c3cace" strokeWidth={8} />)}
  <g transform="translate(1560 60) rotate(8)"><rect width={420} height={560} fill="#f4f2ea" stroke="#aab3b9" strokeWidth={6} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M 40 ${70 + i * 52} H ${i % 3 === 2 ? 260 : 370}`} stroke="#b9c0c6" strokeWidth={8} />)}</g>
  <g transform={`translate(${sh} 0)`}><rect x={462} y={-88} width={1016} height={1360} rx={90} fill="#000" opacity={0.14} /><rect x={446} y={-110} width={1028} height={1360} rx={90} fill="#2b2f42" {...ink} strokeWidth={14} /><clipPath id="ph"><rect x={490} y={-60} width={940} height={1260} rx={52} /></clipPath><g clipPath="url(#ph)">{children}</g></g></g>;
const Bird: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}><circle r={46} fill="#bcd3c9" {...ink} strokeWidth={6} /><T x={0} y={20} s={58} a="middle">N</T></g>;
const Notice: React.FC<{ f: number }> = ({ f }) => {
  const k = ease(f, 0, 12), tap = Math.max(0, 1 - Math.abs(f - 76) / 5), a = ease(f, 56, 75), sh = f < 26 ? 5 * Math.sin(f * 2.7) * (1 - f / 26) : 0;
  return <Phone z={lerp(1, 1.08, f / 90)} sh={sh}><rect x={490} y={-60} width={940} height={1260} fill="#7fa8dc" /><circle cx={1190} cy={760} r={210} fill="#ffd27a" opacity={0.75} /><path d="M 490 900 Q 760 700 1040 880 T 1430 820 V 1220 H 490 Z" fill="#5c9a86" /><T x={960} y={230} s={210} c="#fff" a="middle">10:24</T>
    <g transform={`translate(960 ${lerp(300, 420, k)}) scale(${lerp(0.9, 1, k) * (1 - 0.03 * tap)})`} opacity={k}><rect x={-430} y={-110} width={860} height={300} rx={42} fill="#fffdf7" {...ink} strokeWidth={9} /><Bird x={-350} y={-38} /><T x={-280} y={-22} s={52} c="#5d6577">Northlight Press</T><T x={385} y={-22} s={42} c="#8a92a3" a="end">now</T><T x={-385} y={82} s={74}>Your Manuscript –</T><T x={-385} y={156} s={74}>Publication Decision.</T></g>
    <g transform="translate(0 0)"><WritingArm x={lerp(1900, 1180, a) - 40} y={lerp(1300, 560, a) + 14 * tap} pen={null} grip={0.5} sleeve="#6483ad" /></g></Phone>;
};
const BODY = ["We are pleased to inform you", "that your manuscript has been", "accepted for publication."];
const Mail: React.FC<{ f: number; mark?: number }> = ({ f, mark = 0 }) => <g><rect x={490} y={-60} width={940} height={1260} fill="#fbfaf6" /><rect x={490} y={-60} width={940} height={130} fill="#4f8fe0" /><path d="M 556 -6 l -24 24 l 24 24" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /><T x={960} y={40} s={56} c="#fff" a="middle">Mail</T>
  <Bird x={582} y={156} /><T x={650} y={146} s={48} c="#5d6577">Northlight Press</T><T x={650} y={200} s={48}>Your Manuscript – Publication Decision.</T><path d="M 530 250 H 1390" stroke="#dfe5ee" strokeWidth={5} />
  <T x={540} y={350} s={58} c="#5d6577" o={ease(f, 4, 14)}>Dear Alex,</T>{mark > 0 && <rect x={530} y={644} width={650 * mark} height={74} rx={12} fill="#ffe08a" opacity={0.85} />}
  {BODY.map((l, i) => { const k = ease(f, 18 + i * 20, 34 + i * 20); return <T key={l} x={540} y={470 + i * 116 + 14 * (1 - k)} s={i === 2 ? 74 : 70} o={k}>{l}</T>; })}</g>;
const Opens: React.FC<{ f: number }> = ({ f }) => <Phone z={lerp(1.02, 1.1, ease(f, 0, 130))} cy={lerp(540, 480, ease(f, 0, 130))}><Mail f={f} /></Phone>;
/** He goes over it again, to be sure. */
const Rereads: React.FC<{ f: number }> = ({ f }) => <Phone z={lerp(1.35, 1.95, ease(f, 0, 78))} cx={lerp(960, 890, ease(f, 0, 78))} cy={lerp(540, 660, ease(f, 0, 78))}><Mail f={200} mark={ease(f, 22, 56)} /></Phone>;
const PH: Pt = [150, -318];
const held = (lean: number, head: number, f?: Pt): Pose => sitPose({ lean, head, b: [PH[0], PH[1]], f: f ?? [118, -226] });
/** Nothing moves but his eyes. */
const Frozen: React.FC<{ f: number }> = ({ f }) => { const s = Math.floor(f / 5) % 5; return <Camera cx={105} cy={-365} z={lerp(2.35, 2.6, f / 80)}><Office f={f} minutes={625} trays={5}><Alex design={WORK} pose={held(7, 11)} x={0} expr="neutral" frame={10} look={f < 8 ? [3, 4] : [1 + s * 1.5, 4 + (Math.floor(f / 25) % 3) * 0.8]} /><SidePhone x={PH[0]} y={PH[1]} /></Office></Camera>; };
const Reacts: React.FC<{ f: number }> = ({ f }) => {
  const cover = ease(f, 18, 34) * (1 - ease(f, 88, 104)), l = -ease(f, 108, 120) + 2 * ease(f, 130, 143) - ease(f, 152, 164), around = Math.min(1, ease(f, 106, 118)) * (1 - ease(f, 152, 164)), fist = ease(f, 170, 180), sh = fist * Math.sin((f - 170) * 0.85), low = ease(f, 104, 116);
  const mouth: Pt = [33, -361], hf: Pt = [lerp(lerp(118, mouth[0], cover), 92, fist), lerp(lerp(-226, mouth[1], cover), -268 - 13 * sh, fist)], phone: Pt = [PH[0] - 12 * low * (1 - ease(f, 156, 168)), PH[1] + 46 * low * (1 - ease(f, 156, 168))];
  const lean = lerp(7, 3, ease(f, 4, 14)) + 5 * around + 4 * fist, head = lerp(11, 2, ease(f, 4, 14)) + 8 * cover - 6 * around + 9 * l + 8 * fist, p: Pose = { ...sitPose({ lean, head, f: hf, b: phone }), turn: 0.72 - 0.5 * around * (l < 0 ? 1 : 0.2), squash: 1 + 0.018 * sh };
  const expr: Expr = f < 6 ? "neutral" : f < 58 ? "shocked" : f < 90 ? "joy" : f < 168 ? "happy" : "laugh";
  return <Camera cx={keys(f, [[0, 100], [200, 125]])} cy={-350} z={keys(f, [[0, 2.5], [60, 2.7], [110, 2.0], [200, 2.1]])}><Office f={f + 80} minutes={626} trays={5}><Alex design={WORK} pose={p} x={0} expr={expr} frame={f < 100 ? 10 : f} look={around > 0.05 ? [12 * l, -1] : [3, 4]} /><SidePhone x={phone[0]} y={phone[1]} />{cover > 0.5 && <circle cx={mouth[0]} cy={mouth[1]} r={26} fill={INK} />}</Office></Camera>;
};

// ── the bookstore, and this time it is real ──
const BK = { x: 1380, y: -442, k: 0.36 };
const Store: React.FC<{ f: number; there?: boolean; children?: React.ReactNode }> = ({ f, there = true, children }) => <Bookstore f={f} poster={false}><rect x={BK.x - 92} y={BK.y - 190} width={184} height={190} fill="#6f4c37" /><rect x={BK.x - 92} y={BK.y - 132} width={24} height={132} fill="#6f8fc4" transform={`rotate(5 ${BK.x - 92} ${BK.y})`} />{there && <Copy {...BK} edge={10} />}<g transform={`translate(${BK.x} ${BK.y + 9})`}><rect x={-46} y={-9} width={92} height={26} rx={4} fill="#ffe08a" /><text textAnchor="middle" y={12} fontFamily={HAND} fontSize={24} fill={INK}>new novel</text></g>{children}</Bookstore>;
const Shelf: React.FC<{ f: number }> = ({ f }) => <Camera cx={lerp(1330, BK.x, ease(f, 0, 90))} cy={keys(f, [[0, -480], [60, -515], [118, -474]])} z={keys(f, [[0, 1.25], [62, 3.6], [118, 7]])}><Store f={f} /></Camera>;
const STAND = 1222;
const Finds: React.FC<{ f: number }> = ({ f }) => {
  const w = walkTo(f, 0, 78, 330, STAND - 190), w2 = walkTo(f, 104, 126, STAND - 190, STAND), second = f >= 104, x = second ? w2.x : w.x, W = second ? w2 : w, see = ease(f, 78, 90), up = ease(f, 126, 146), pull = ease(f, 152, 182), got = f >= 150, hp: Pt = [BK.x - STAND - 40, BK.y - 30], rest: Pt = [66, -318];
  const b: Pose = { ...stand, lean: 2 + 3 * up * (1 - pull), head: lerp(-2, -14, see) + 24 * pull };
  const F: Pt = [lerp(lerp(26, hp[0], up), rest[0], pull), lerp(lerp(-200, hp[1], up), rest[1], pull)], Bk: Pt = [lerp(lerp(14, hp[0] + 60, up), rest[0] + 92, pull), lerp(lerp(-200, hp[1] + 4, up), rest[1], pull)];
  const p = f < 126 ? blend(b, { ...W.pose, head: 0 }, W.w) : { ...b, armF: reach(b, 1, ...F), armB: reach(b, 1, ...Bk) };
  return <Camera cx={keys(f, [[0, 760], [90, 1130], [230, 1270]])} cy={keys(f, [[0, -410], [230, -395]])} z={keys(f, [[0, 0.98], [90, 1.15], [230, 1.6]])}><Store f={f + 120} there={!got}><Stickman design={READERS[3]} pose={{ ...stand, head: 14, armF: [40, 80], armB: [36, 84] }} facing={1} x={1860} y={30} scale={1} expr="happy" frame={f} hold="book" />
    <Alex pose={p} x={x} y={30} expr={f < 84 ? "neutral" : f < 100 ? "shocked" : f < 186 ? "happy" : "joy"} frame={f + 8} look={[4, lerp(0, -3, see) + 7 * pull]} />{got && <Held x={x + (F[0] + Bk[0]) / 2 + 2} y={30 + (F[1] + Bk[1]) / 2} r={-3 * pull} />}</Store></Camera>;
};
/** The book in both hands; (x, y) = halfway between them. */
const Held: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><Copy x={0} y={30} k={0.33} edge={10} />{[-48, 48].map((h) => <path key={h} d={`M ${h} 8 V -12`} stroke={INK} strokeWidth={22} strokeLinecap="round" />)}</g>;
const LongLook: React.FC<{ f: number }> = ({ f }) => { const lift = ease(f, 6, 50), b: Pose = { ...stand, lean: 3 + breathe(f, 0.8), head: 13 - 3 * lift }, y = -318 - 14 * lift, p = { ...b, armF: reach(b, 1, 70, y), armB: reach(b, 1, 162, y) }; return <Camera cx={STAND + 78} cy={-418} z={lerp(2.3, 2.75, f / 110)}><Store f={f + 350} there={false}><Alex pose={p} x={STAND} y={30} expr={f < 34 ? "happy" : f < 84 ? "joy" : "happy"} frame={f + 24} look={[3, 6]} /><Held x={STAND + 118} y={30 + y} r={-3} /></Store></Camera>; };

// ── home ──
const MyBook: React.FC<{ x?: number; y?: number; r?: number }> = ({ x = 268, y = TOP - 2, r = 0 }) => <Copy x={x} y={y} r={r} k={0.3} edge={10} />;
const Home: React.FC<{ f: number }> = ({ f }) => {
  const w = walkTo(f, 0, 52, -560, 116), sit = ease(f, 54, 74), u = risePose(1 - sit, 0), put = ease(f, 78, 100), back = ease(f, 104, 118), walking = f < 52;
  const by: Pt = [lerp(58, 226, put), lerp(lerp(-300, -262, sit), -250, put) - 40 * Math.sin(put * 3.14)], base = walking ? { ...w.pose, lean: 4, head: 2 } : u.pose, seated = sitPose({ lean: 7 + 15 * put * (1 - back), head: 6, f: [100, -290], b: [104, -222] }), q = f < 74 ? base : blend(u.pose, seated, ease(f, 74, 80)), hand: Pt = [lerp(by[0], 150, back), lerp(by[1], -228, back)];
  const p: Pose = { ...q, armF: reach(q, 1, ...hand) }, x = walking ? w.x : u.x, y = 46 * (1 - ease(f, 50, 66));
  return <Camera cx={keys(f, [[0, -120], [60, 90], [130, 170]])} cy={keys(f, [[0, -430], [130, -400]])} z={keys(f, [[0, 1.02], [130, 1.4]])}><Room f={f} morning={0.8} minutes={1005} papers={1}>{f >= 100 && <MyBook />}<DeskNote shut={1} /><Alex design={ALEX} pose={p} x={x} y={y} expr="happy" frame={f} look={[4, 3]} />{f < 100 && <g><MyBook x={lerp(x + 92, 268, put)} y={lerp(y - lerp(236, 196, sit), TOP - 2, put) - 40 * Math.sin(put * 3.14)} /><path d={`M ${x + lerp(56, 226, put)} ${y + by[1] + 8} v -18`} stroke={INK} strokeWidth={20} strokeLinecap="round" opacity={put < 1 ? 1 : 0} /></g>}</Room></Camera>;
};
const Y1 = -NB.h / 2 + 100, L2 = { x: 44, y: Y1 + 112, w: 468 }, L3 = { x: 52, y: Y1 + 226, w: 432, size: 58 }, CUT = 122, NEW = "I'm still becoming one.";
/** Page one. He changes one thing, and adds one. */
const FirstPage: React.FC<{ f: number }> = ({ f }) => {
  const k = 1 - ease(f, 4, 38), c = -Math.cos(k * Math.PI), x = ease(f, 88, 104), b = lin(f, 122, 184), hop = (p: Pt, q: Pt, t: number, h = 26): Pt => [lerp(p[0], q[0], t), lerp(p[1], q[1], t) - h * Math.sin(t * 3.14)];
  const s = nb([L2.x - 6, L2.y - 10]), e = nb([L2.x - 6 + CUT * x, L2.y - 10 - 7 * x]), n0 = nb([L3.x, L3.y]), p = nb([L3.x + L3.w * b, L3.y]), off = ease(f, 192, 216), opening = f < 62;
  const tip: Pt = opening ? [lerp(960 + c * 470 - 30, 1950, ease(f, 38, 58)), lerp(760 - 60 * Math.sin(k * Math.PI), 1300, ease(f, 38, 58))] : f < 88 ? hop([1900, 1150], s, ease(f, 64, 86), 30) : f < 105 ? e : f < 122 ? hop(nb([L2.x - 6 + CUT, L2.y - 17]), n0, ease(f, 105, 121)) : f < 185 ? [p[0] + 4 * Math.sin(f * 1.9), p[1] - 18 + 18 * Math.sin(f * 1.27)] : [p[0] + 400 * off, p[1] + 300 * off];
  const t = nb([L2.x + 235, L2.y + 40]);
  return <g transform={`translate(960 540) scale(${keys(f, [[0, 1.02], [36, 1.05], [92, 1.95], [230, 2.1]])}) translate(${-keys(f, [[36, 1010], [92, t[0]]])} ${-keys(f, [[36, 560], [92, t[1]]])})`}><DeskTop day={lerp(0.7, 1, f / 230)}><ClosingNotebook k={k} inside={<g><Written id="e1" text={LINE1} x={44} y={Y1} w={470} size={46} k={1} /><Written id="e2" text={LINE2} {...L2} size={41} k={1} />{x > 0 && <path d={`M ${L2.x - 6} ${L2.y - 10} L ${L2.x - 6 + CUT * x} ${L2.y - 10 - 7 * x}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />}{b > 0 && <Written id="e3" text={NEW} {...L3} k={b} />}</g>} /><WritingArm x={tip[0]} y={tip[1]} pen={opening ? null : "#2f5fb3"} grip={opening ? 0.5 : 1} /></DeskTop></g>;
};
const Glad: React.FC<{ f: number }> = ({ f }) => { const k = ease(f, 32, 50), p = sitPose({ lean: lerp(6 + breathe(f), 11, k), head: lerp(12 - 8 * ease(f, 12, 28), 11.1, k), f: [lerp(178, 136, k), -240 - 16 * Math.sin(k * 3.14)], b: [100, -222] }), h = handAt(p, 0); return <Camera cx={105} cy={-352} z={lerp(2.45, 2.3, f / 70)}><Room f={f + 400} morning={0.85} minutes={1015} papers={1}><MyBook /><DeskNote />{f < 50 ? <g><Alex pose={p} x={0} expr={f < 14 || f > 40 ? "happy" : "joy"} frame={10} look={[3, 5]} /><SmallPen x={h[0]} y={h[1]} /></g> : <Writer f={f - 50} d={ALEX} expr="happy" />}</Room></Camera>; };
/** The camera lets him get on with it. The sun does the rest. */
const Light: React.FC<{ f: number }> = ({ f }) => { const s = ease(f, 10, 178); return <Camera cx={keys(f, [[0, 120], [260, 330]])} cy={keys(f, [[0, -360], [260, -470]])} z={keys(f, [[0, 2.0], [260, 0.84]])}><Room f={f + 470} morning={lerp(0.85, 1, s)} minutes={1020} papers={1}><MyBook /><DeskNote /><Writer f={f + 20} d={ALEX} expr="happy" sp={1.7} />
  <defs><radialGradient id="sunfill" gradientUnits="userSpaceOnUse" cx={-170} cy={-690} r={1900}><stop offset="0" stopColor="#fffbe6" /><stop offset="0.3" stopColor="#ffeeb4" stopOpacity={0.75} /><stop offset="1" stopColor="#ffd98a" stopOpacity={0.25} /></radialGradient></defs>
  {[0, 1, 2].map((i) => <path key={i} d={`M ${-345 + i * 120} -900 h 96 L ${330 + i * 430} 300 h -300 Z`} fill="#fff3c4" opacity={0.2 * s} />)}{Array.from({ length: 30 }, (_, i) => { const q = (i * 0.37 + f * 0.0016) % 1; return <circle key={i} cx={-250 + ((i * 137) % 1100)} cy={-60 - q * 760} r={2.5 + (i % 3)} fill="#fffbe6" opacity={s * Math.sin(q * 3.14)} />; })}
  <rect x={-2000} y={-1700} width={4400} height={2600} fill="url(#sunfill)" opacity={0.52 * s} /></Room></Camera>; };

export const SCENE8_FRAMES = 2200;                                    // the story is 1800 (60 s); the titles follow
const SHOTS: Shot[] = [
  [0, 0, AtWork], [100, 6, Notice], [190, 8, Opens], [320, 0, Frozen], [390, 8, Rereads], [470, 0, Reacts],
  [670, 16, Shelf], [790, 12, Finds], [1020, 10, LongLook], [1130, 16, Home], [1250, 12, FirstPage], [1480, 10, Glad], [1550, 12, Light],
];
const Line: React.FC<{ f: number; a: number; b: number; size: number; y: number; children: React.ReactNode }> = ({ f, a, b, size, y, children }) => { const o = ease(f, a, a + 26) * (1 - ease(f, b - 22, b)); return o > 0 ? <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: HAND, fontSize: size, lineHeight: 1.1, color: "#fff6dd", opacity: o }}>{children}</div> : null; };
export const Scene8: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ backgroundColor: "#0c0d18" }}>{f < 1800 && <Play shots={SHOTS} total={1800} colour={(q) => keys(q, [[0, 0.8], [400, 0.8], [560, 1]])} vignette={(q) => keys(q, [[0, 0.7], [470, 0.7], [700, 0.25], [1600, 0.2], [1750, 0]])} />}
    <AbsoluteFill style={{ backgroundColor: "#0c0d18", opacity: f < 60 ? 0 : ease(f, 1728, 1796) }} /><AbsoluteFill style={{ backgroundColor: "#fff6dd", opacity: 1 - ease(f, 2, 26) }} />
    <Line f={f} a={1808} b={1908} size={170} y={440}>WHAT IF WE GIVE UP?</Line>
    <Line f={f} a={1914} b={2090} size={86} y={410}>“The saddest thing isn't failing at your dream.</Line><Line f={f} a={1964} b={2090} size={86} y={536}>It's never giving yourself a chance.”</Line>
    <Line f={f} a={2096} b={2198} size={150} y={452}>THE END</Line></AbsoluteFill>;
};
