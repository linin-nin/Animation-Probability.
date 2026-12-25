import React, { useId } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Expr } from "../../stickman/Face";
import { STRIDE, walkPose } from "../../stickman/poses";
import { blend, Pose } from "../../stickman/rig";
import { Stickman } from "../../stickman/Stickman";
import { INK } from "../../stickman/theme";
import { Alex, handAt, risePose, sitPose, SmallPen } from "./alex";
import { Bedroom, Camera, RoomProps } from "./Bedroom";
import { Bookstore, Copy, Display, READERS } from "./Bookstore";
import { ClosingNotebook, DeskTop, NB, nb, Notebook, PageInk, WritingArm, Written } from "./CloseUps";
import { Play, Shot } from "./play";
import { Dull, FADED, LAST, OLDER, Propped } from "./Scene5";
import { bookHands, ReadingBook } from "./ReadingBook";
import { Compose, Cursor, Laptop, Letter, move } from "./Screens";
import { clamp, ease, HAND, keys, lerp, lin, Pt, reach, rnd, scribble, sequence, Stroke } from "./util";

// SCENE 6: THE LIFE THAT NEVER HAPPENED. 90 s at 30 fps, 72 bpm: 100 frames = one bar.
const breathe = (f: number, k = 1) => k * Math.sin(f * 0.06);
const W = { x: -345, y: -905, w: 350, h: 440 }, SEAT = -345;

/** Rain on the bedroom window: cloud over the moon, streaks outside, drops running down the pane. */
const Rain: React.FC<{ f: number }> = ({ f }) => { const u = useId().replace(/\W/g, ""); return <g><clipPath id={`rn${u}`}><rect x={W.x} y={W.y} width={W.w} height={W.h} rx={6} /></clipPath><g clipPath={`url(#rn${u})`}><rect x={W.x} y={W.y} width={W.w} height={W.h} fill="#2a3158" opacity={0.6} />
  {Array.from({ length: 46 }, (_, i) => { const s = 11 + rnd(i) * 6, y = (rnd(i + 60) * 520 + f * s) % 520 - 40, x = rnd(i + 9) * 420 - 20 - y * 0.12; return <path key={i} d={`M ${W.x + x} ${W.y + y} l -5 40`} stroke="#c9d6f2" strokeWidth={2.6} opacity={0.5} strokeLinecap="round" />; })}
  {Array.from({ length: 20 }, (_, i) => { const p = (rnd(i + 20) + f * 0.0028 * (0.4 + rnd(i))) % 1.2, x = W.x + 12 + rnd(i + 33) * 326, y = W.y + p * W.h; return <g key={i}><path d={`M ${x} ${y - 46} V ${y}`} stroke="#dfe8fb" strokeWidth={2.5} opacity={0.35} /><circle cx={x} cy={y} r={3 + rnd(i + 5) * 2.5} fill="#e9f0ff" opacity={0.8} /></g>; })}</g>
  <path d={`M ${W.x + W.w / 2} ${W.y} V ${W.y + W.h} M ${W.x} ${W.y + W.h * 0.46} H ${W.x + W.w}`} stroke="#f4ecdc" strokeWidth={13} /></g>; };
const Room: React.FC<RoomProps & { rain?: boolean }> = ({ children, rain = true, ...p }) => <Bedroom cover={false} papers={0} pages={0} notebook={false} stories={false} manuscripts={0} lamp={0.42} moon={0.5} morning={0} minutes={1395} chairX={SEAT} lightX={-190} {...p}>{rain && <Rain f={p.f} />}<Propped />{children}</Bedroom>;
/** Older Alex on the chair by the window, notebook in his lap. up 0…1 = face to the rain; shut = eyes closed. */
const AtWindow: React.FC<{ f: number; up?: number; shut?: boolean; expr?: Expr; look?: [number, number]; droop?: number; closed?: boolean }> = ({ f, up = 0, shut, expr = "sad", look, droop = 0, closed }) => {
  const by = -212 + breathe(f, 1), bx = 150, bk = by - 8, p = sitPose({ lean: 7 + 5 * droop - 4 * up + breathe(f), head: 21 + 8 * droop - 36 * up, ...(closed ? { f: [120, by + 6] as Pt, b: [62, by + 2] as Pt } : bookHands(bx, bk, 14)), turn: 0.72 });
  return <g transform={`translate(${SEAT} 0)`}><Alex design={OLDER} pose={p} x={0} expr={expr} frame={shut ? 26 : 10 + (Math.floor(f) % 80)} look={look ?? [lerp(3, 4, up), lerp(6, -5, up)]} />{closed ? <g transform={`translate(104 ${by - 8}) rotate(-4)`}><rect x={-50} y={-18} width={100} height={26} rx={5} fill="#c4553f" stroke={INK} strokeWidth={7} /><path d="M -44 -5 H 46" stroke="#fffaf0" strokeWidth={6} /><path d="M 14 12 L 20 -8" stroke={INK} strokeWidth={24} strokeLinecap="round" /></g> : <ReadingBook x={bx} y={bk} r={14} />}</g>;
};

// ── the present: rain ──
const RainyNight: React.FC<{ f: number }> = ({ f }) => <Dull s={0.75}><Camera cx={keys(f, [[0, 90], [170, -150]])} cy={keys(f, [[0, -440], [170, -520]])} z={keys(f, [[0, 0.9], [170, 1.32]])}><Room f={f}><AtWindow f={f} up={ease(f, 70, 104)} /></Room></Camera></Dull>;
/** Right up against the glass: lights swimming, drops finding their way down. */
const Glass: React.FC<{ f: number }> = ({ f }) => <g transform={`translate(960 540) scale(${lerp(1, 1.07, f / 100)}) translate(-960 -540)`}><rect x={-100} y={-100} width={2120} height={1280} fill="#262c55" /><rect x={-100} y={560} width={2120} height={620} fill="#333a6b" />
  <g style={{ filter: "blur(16px)" }}>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={rnd(i) * 1920} cy={330 + rnd(i + 30) * 640} r={26 + rnd(i + 60) * 54} fill={["#ffd98a", "#ffb86b", "#9db7ff", "#ff9d7a"][i % 4]} opacity={0.3 + 0.12 * Math.sin(f * 0.04 + i)} />)}</g>
  {Array.from({ length: 34 }, (_, i) => { const y = (rnd(i + 60) * 1500 + f * (34 + rnd(i) * 16)) % 1500 - 200; return <path key={i} d={`M ${rnd(i + 9) * 2100 - y * 0.1} ${y} l -14 120`} stroke="#aebbe6" strokeWidth={4} opacity={0.22} />; })}
  {Array.from({ length: 44 }, (_, i) => { const v = rnd(i) > 0.6 ? 1 : 0, wob = f * 0.05 * (0.5 + rnd(i + 2)), stick = Math.floor(wob) + ease(wob - Math.floor(wob), 0.55, 1), x = 30 + rnd(i + 100) * 1860 + (v ? 10 * Math.sin(stick * 2 + i) : 0), y = ((rnd(i + 200) * 1200 + (v ? stick * 150 : 0)) % 1240) - 60, r = 9 + rnd(i + 300) * 15; return <g key={i}>{v > 0 && <path d={`M ${x} ${y - 190} Q ${x + 9} ${y - 90} ${x} ${y}`} stroke="#c9d6f2" strokeWidth={r * 0.6} opacity={0.16} fill="none" strokeLinecap="round" />}<path d={`M ${x} ${y - r * 1.5} Q ${x + r} ${y - r * 0.2} ${x + r * 0.85} ${y + r * 0.4} A ${r * 0.87} ${r * 0.87} 0 1 1 ${x - r * 0.85} ${y + r * 0.4} Q ${x - r} ${y - r * 0.2} ${x} ${y - r * 1.5} Z`} fill="#dfe8fb" opacity={0.5} /><circle cx={x - r * 0.3} cy={y} r={r * 0.24} fill="#fff" opacity={0.9} /></g>; })}
</g>;
const ClosesEyes: React.FC<{ f: number }> = ({ f }) => { const up = 1 - ease(f, 8, 34) + 0.42 * ease(f, 88, 124); return <Dull s={0.75}><Camera cx={keys(f, [[0, -262], [200, -285]])} cy={keys(f, [[0, -395], [200, -430]])} z={keys(f, [[0, 2.0], [200, 2.9]])}><Room f={f + 240}><AtWindow f={f} up={up} shut={f > 112} expr={f > 112 ? "neutral" : "sad"} look={f < 88 ? undefined : [3, 2]} /></Room></Camera></Dull>; };

// ── the life he imagines: the blue is back ──
const Dream: React.FC<RoomProps> = (p) => <Bedroom cover lamp={1} {...p} />;
const Manuscript: React.FC<{ f: number }> = ({ f }) => {
  const w = f * 2.1, p = (w * 0.022) % 1, k = p > 0.86 ? 1 - (p - 0.86) / 0.14 : p / 0.86, pose = sitPose({ lean: 11 + 2 * Math.sin(f * 0.16), head: 7 + 3 * Math.sin(f * 0.16 + 1), f: [lerp(148, 182, k), -237 + 3.5 * Math.sin(f * 1.5)], b: [104, -222] }), h = handAt(pose, 0), n = Math.floor(lerp(1, 26, lin(f, 6, 118)));
  return <Camera cx={keys(f, [[0, 150], [140, 230]])} cy={-370} z={keys(f, [[0, 1.4], [140, 1.62]])}><Dream f={f} morning={ease(f, 40, 130)} moon={0.7} minutes={1200 + f * 5}>
    {Array.from({ length: n }, (_, i) => <rect key={i} x={322 + (rnd(i) - 0.5) * 9} y={-214 - i * 8} width={112} height={8} rx={1} fill="#fffaf0" stroke={INK} strokeWidth={3} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => { const q = ((f + i * 14) % 84) / 84; return f > 4 && f < 122 && <g key={i} opacity={Math.sin(q * 3.14)} transform={`translate(${lerp(190, 378, q)} ${-250 - 150 * Math.sin(q * 3.14) - n * 8 * q}) rotate(${40 * Math.sin(q * 6 + i)})`}><rect x={-34} y={-22} width={68} height={44} fill="#fffaf0" stroke={INK} strokeWidth={4} /><path d="M -24 -10 H 22 M -24 0 H 24 M -24 10 H 8" stroke="#8a92a3" strokeWidth={3} /></g>; })}
    <Alex pose={pose} x={0} expr="joy" frame={f} look={[3, 5]} /><SmallPen x={h[0]} y={h[1]} a={5 * Math.sin(f * 1.5)} /></Dream></Camera>;
};
/** The last line and the full stop he never reached. */
const LASTLINES: Stroke[] = [0, 1, 2, 3].flatMap((i) => scribble(48, -NB.h / 2 + 104 + i * 56, i === 3 ? 300 : 462, 71 + i)), UNDER: Stroke = Array.from({ length: 20 }, (_, i) => [150 + i * 14, 52 + 5 * Math.sin(i * 0.5)] as Pt);
export const TheEnd: React.FC<{ f: number }> = ({ f }) => {
  const a = lin(f, 0, 44), b = lin(f, 54, 82), c = lin(f, 88, 98), s = sequence(LASTLINES, a, 20), u = sequence([UNDER], c, 1), hopTo = (p: Pt, q: Pt, x: number, y: number): Pt => { const k = ease(f, x, y); return [lerp(p[0], q[0], k), lerp(p[1], q[1], k) - 24 * Math.sin(k * 3.14)]; }, tip = nb(f < 44 ? s.tip : f < 54 ? hopTo(s.tip, [160, 24], 44, 54) : f < 82 ? [160 + 250 * b, 24 - 20 * Math.abs(Math.sin((f - 54) * 0.9)) * Math.min(1, (82 - f) / 4)] : f < 88 ? hopTo([410, 24], UNDER[0], 82, 88) : u.tip), o = ease(f, 100, 116);
  return <g transform={`translate(960 540) scale(${keys(f, [[0, 1.3], [60, 1.7], [120, 1.8]])}) translate(${-keys(f, [[0, 1180], [60, 1240]])} ${-keys(f, [[0, 440], [60, 530]])})`}><DeskTop><Notebook left={<PageInk n={1} side={-1} />} right={<g><g fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round">{s.ds.map((d, i) => <path key={i} d={d} />)}{c > 0 && <path d={u.ds[0]} strokeWidth={7} />}</g><clipPath id="te"><rect x={140} y={-60} width={20 + 260 * b} height={110} /></clipPath><text x={160} y={28} fontFamily={HAND} fontSize={88} fill={INK} textLength={250} lengthAdjust="spacingAndGlyphs" clipPath="url(#te)">THE END</text></g>} />
    <WritingArm x={lerp(tip[0], 1700, o)} y={lerp(tip[1], 900, o)} pen="#2f5fb3" /></DeskTop></g>;
};
const Submits: React.FC<{ f: number }> = ({ f }) => <Laptop z={lerp(1.0, 1.08, f / 90)}><Compose to="Northlight Press" subject="My manuscript: TOMORROW" type={1} attach={1} sent={lin(f, 24, 62)} /><Cursor p={move(f, [[0, 1130, 560], [16, 1400, 744]])} click={lin(f, 18, 30)} /></Laptop>;
const Accepted: React.FC<{ f: number }> = ({ f }) => <Laptop z={lerp(1.02, 1.14, ease(f, 0, 120))} cy={lerp(540, 500, ease(f, 0, 120))}><Letter tone="good" from="Northlight Press" subject="Your manuscript: TOMORROW" lines={["Congratulations!", "Your manuscript has", "been accepted."]} f={f} pace={11} size={104} /></Laptop>;
const Leap: React.FC<{ f: number }> = ({ f }) => {
  const k = ease(f, 10, 22), u = risePose(k, 0), n = Math.floor((f - 24) / 21), q = ((f - 24) / 21) % 1, hop = f > 24 ? 4 * q * (1 - q) * 96 : 0, w = 9 * Math.sin(f * 0.55);
  const up: Pose = { lean: -4, head: -11, armF: [144 + w, 14], armB: [-144 + w, -14], legF: [14 + 22 * (hop / 96), 46 * (hop / 96)], legB: [-14 - 10 * (hop / 96), 36 * (hop / 96)], lift: hop, turn: 0.35 }, x = lerp(u.x, 40, ease(f, 18, 30));
  return <Camera cx={150} cy={-420} z={keys(f, [[0, 1.45], [24, 1.18], [110, 1.24]])}><Dream f={f} morning={0.9} minutes={620} laptop={1} stories={false} notebook={false} chairX={-170 * ease(f, 12, 24)} screenGlow={0.4}>
    <Alex pose={f < 10 ? sitPose({ lean: 4, head: -4, f: [150, -300], b: [120, -300] }) : blend(blend(sitPose({ lean: 4, head: -4, f: [150, -300], b: [120, -300] }), u.pose, ease(f, 8, 14)), up, ease(f, 18, 26))} x={x} y={40 * ease(f, 18, 26)} facing={n % 2 === 1 ? -1 : 1} expr={f < 12 ? "shocked" : "joy"} frame={f} />
    {f > 20 && Array.from({ length: 40 }, (_, i) => { const t = f - 20 - rnd(i) * 10; if (t < 0) return null; const a = rnd(i + 3) * 6.283, v = 7 + rnd(i + 8) * 12; return <rect key={i} x={-9} y={-6} width={18} height={12} fill={["#ffc766", "#ff8a3d", "#5c9a86", "#4f8fe0", "#e2776b"][i % 5]} transform={`translate(${60 + Math.cos(a) * v * 34 * (1 - Math.exp(-t / 22))} ${-520 + Math.sin(a) * v * 16 * (1 - Math.exp(-t / 22)) - 60 + 0.045 * t * t}) rotate(${t * (6 + i % 7)})`} />; })}</Dream></Camera>;
};
const Published: React.FC<{ f: number }> = ({ f }) => {
  const k = 1 - Math.pow(1 - clamp(f / 46), 3), turn = lerp(-3.14 * 2, 0, k), c = Math.cos(turn), z = lerp(0.35, 1.72, k) * (1 + 0.05 * lin(f, 46, 110));
  return <g><rect width={1920} height={1080} fill="#ffd98a" /><g transform={`translate(960 540) rotate(${f * 0.35})`} fill="#fff0c4">{Array.from({ length: 14 }, (_, i) => <path key={i} d="M 0 0 L -130 -1300 H 130 Z" transform={`rotate(${(i * 360) / 14})`} opacity={0.75} />)}</g><circle cx={960} cy={540} r={470} fill="#fffaf0" opacity={0.5} />
    <g transform={`translate(960 545) rotate(${lerp(-14, -3, k)}) scale(${z})`}><g transform={`scale(${c} 1)`}>{c > 0 ? <g><rect x={-132} y={-190} width={300} height={420} fill="#000" opacity={0.16} /><path d="M 150 -210 L 176 -224 V 196 L 150 210 Z M -150 -210 L -124 -224 H 176 L 150 -210 Z" fill="#efe6d3" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><g transform="translate(-150 -210)"><CoverArt /></g></g> : <rect x={-150} y={-210} width={300} height={420} fill="#5c9a86" stroke={INK} strokeWidth={6} />}</g></g>
    {f > 40 && [[560, 260], [1390, 300], [520, 760], [1420, 780], [1270, 170]].map(([x, y], i) => { const s = Math.sin(lin(f, 42 + i * 7, 74 + i * 7) * 3.14); return <path key={i} transform={`translate(${x} ${y}) scale(${1.7 * s}) rotate(${f})`} d="M 0 -40 Q 5 -5 40 0 Q 5 5 0 40 Q -5 5 -40 0 Q -5 -5 0 -40 Z" fill="#fff" stroke="#e0a13c" strokeWidth={3} />; })}</g>;
};
const CoverArt: React.FC = () => <g transform="translate(150 420)"><Copy x={0} y={0} k={1} edge={0} /></g>;
export const walkTo = (f: number, a: number, b: number, x0: number, x1: number): { x: number; w: number; pose: Pose } => { const k = lin(f, a, b), e = k * k * (3 - 2 * k), x = lerp(x0, x1, e); return { x, w: Math.min(ease(f, a, a + 7), 1 - ease(f, b - 7, b)), pose: walkPose((Math.abs(x - x0) / STRIDE.walk) * 6.283) }; };
export const stand: Pose = { lean: 2, head: 4, armF: [8, 12], armB: [-7, 12], legF: [4, 0], legB: [-5, 2], turn: 0.75 };
const OnSale: React.FC<{ f: number }> = ({ f }) => {
  // she picks one up; then he takes another and leaves with it
  const a = walkTo(f, 6, 54, 900, 322), ga = ease(f, 60, 74), ha = ease(f, 78, 94), sa = READERS[0].scale;
  const pa: Pose = { ...stand, head: 4 + 10 * ha }, ra: Pt = [lerp(40, lerp(178, 92, ha), ga), lerp(-215, lerp(-262, -300, ha), ga)], poA = blend({ ...pa, armF: reach(pa, 1, ...ra), armB: ha > 0 ? reach(pa, 1, lerp(20, 76, ha), lerp(-215, -272, ha)) : pa.armB }, a.pose, a.w), hA: Pt = [a.x - ra[0] * sa, ra[1] * sa];
  const b = walkTo(f, 78, 126, -960, -330), gb = ease(f, 132, 146), hb = ease(f, 150, 162), out = walkTo(f, 172, 236, -330, -1080), leaving = f >= 170, sb = READERS[1].scale;
  const pb: Pose = { ...stand }, rb: Pt = [lerp(40, lerp(186, 62, hb), gb), lerp(-215, lerp(-262, -278, hb), gb)], held = { armF: reach(pb, 1, ...rb), armB: hb > 0 ? reach(pb, 1, lerp(20, 44, hb), lerp(-215, -262, hb)) : pb.armB }, poB = leaving ? { ...blend({ ...pb, ...held }, out.pose, out.w), ...held } : blend({ ...pb, ...held }, b.pose, b.w), xB = leaving ? out.x : b.x, fB = leaving ? -1 : 1, hB: Pt = [xB + fB * rb[0] * sb, rb[1] * sb];
  return <Camera cx={keys(f, [[0, 40], [230, 0]])} cy={-375} z={keys(f, [[0, 1.5], [60, 1.18], [230, 1.12]])}><Bookstore f={f}><Display x={0} gone={[...(f >= 72 ? [2] : []), ...(f >= 144 ? [0] : [])]} />
    <Stickman design={READERS[0]} pose={poA} facing={-1} x={a.x} y={30} scale={1} expr={f < 80 ? "neutral" : f < 100 ? "happy" : "joy"} frame={f} look={[3, 3]} />{f >= 72 && <Copy x={hA[0] - 8} y={hA[1] + 84} k={0.3} r={-5 * ha} />}
    <Stickman design={READERS[1]} pose={poB} facing={fB} x={xB} y={30} scale={1} expr={f < 146 ? "happy" : "joy"} frame={f + 40} />{f >= 144 && <Copy x={hB[0] + fB * 8} y={hB[1] + 84} k={0.3} r={fB * 5 * hb} />}</Bookstore></Camera>;
};
/** The signing. The camera can be anywhere; `f` can be stopped. */
const SignSet: React.FC<{ f: number }> = ({ f }) => {
  const C = 84, n = Math.floor(f / C), q = f % C, Q0 = 432, GAP = 168, step = ease(q, 62, 82), sign = q < 40, wr = sign ? 1 : 0;
  const pose = sitPose({ lean: 9 - 5 * ease(q, 40, 52) * (1 - ease(q, 74, 84)), head: 14 - 18 * ease(q, 40, 50) * (1 - ease(q, 74, 84)), f: sign ? [176 + 16 * Math.sin(q * 0.5), -236 + 5 * Math.sin(q * 1.3)] : [lerp(176, 206, Math.sin(lin(q, 40, 66) * 3.14)), lerp(-236, -290, Math.sin(lin(q, 40, 66) * 3.14))], b: [104, -222] }), h = handAt(pose, 0);
  return <g>
    {/* whoever has just been served hurries off behind the table, delighted (the one before may still be on the way out) */}
    {[0, 1].map((ago) => { const t = Math.max(0, q + C * ago - 50), i = (n + 5 - ago + 6) % 6, d = READERS[i], go = ease(t, 0, 10), x = Q0 - 22 * Math.max(0, t - 5) * go - 0; if (n < ago || t > 60) return null; const wp = { ...walkPose(((Q0 - x) / STRIDE.walk) * 6.283 * 0.8), lean: 8 }, st: Pose = { ...stand, lean: 5, armF: [lerp(20, 46, ease(t, -10, 4)), 40] }, p = blend(st, wp, go), hold: Pose = t > 0 ? { ...p, armF: reach(p, 1, 60, -262) } : p; return <g key={ago}>{t > 0 && <Copy x={x - 66 * d.scale} y={lerp(112, 60, go) - 262 * d.scale} k={0.28} />}<Stickman design={d} pose={hold} facing={-1} x={x} y={lerp(34, -18, go)} scale={1} expr={t > 0 ? "love" : "happy"} frame={f + 11} /></g>; })}
    <Alex pose={pose} x={0} expr={sign ? "happy" : "joy"} frame={f} look={sign ? [3, 5] : [4, -1]} />
    <g><path d="M 92 -196 L 80 0 H 360 L 348 -196 Z" fill="#5c9a86" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><rect x={74} y={-212} width={292} height={22} rx={6} fill="#fffaf0" stroke={INK} strokeWidth={8} /></g>
    {q < 54 && <g transform={`translate(${lerp(186, 296, ease(q, 40, 54))} ${-216 - 40 * ease(q, 40, 54)}) scale(1 .3) rotate(-90)`}><rect x={-34} y={-46} width={80} height={104} fill="#fffaf0" stroke={INK} strokeWidth={8} /></g>}
    <SmallPen x={h[0]} y={h[1]} a={wr * 6 * Math.sin(f * 1.5)} />
    {[0, 1, 2].map((i) => <rect key={i} x={286 + (i % 2) * 5} y={-228 - i * 15} width={62} height={15} rx={2} fill={["#c4553f", "#ffe0a3", "#c4553f"][i]} stroke={INK} strokeWidth={5} />)}
    {[5, 4, 3, 2, 1, 0].map((i) => { const x = Q0 + i * GAP + GAP * (1 - 0) - GAP * step, d = READERS[(n + i) % 6], wp = walkPose((step * GAP / STRIDE.walk) * 6.283), wk = Math.sin(step * 3.14), hopp = Math.abs(Math.sin(f * 0.12 + i)) * 4, p = blend({ ...stand, lean: 3 + Math.sin(f * 0.05 + i) }, wp, wk), arms: Pose = { ...p, armF: reach(p, 1, 62, -262), armB: reach(p, 1, 52, -250) }; return <g key={i} transform={`translate(0 ${-hopp})`}><Stickman design={d} pose={arms} facing={-1} x={x} y={34} scale={1} expr={i % 3 === 1 ? "joy" : "happy"} frame={f + i * 31} /><Copy x={x - 70 * d.scale} y={-262 * d.scale + 34 + 78} k={0.28} r={-4} /></g>; })}
  </g>;
};
const Signing: React.FC<{ f: number }> = ({ f }) => <Camera cx={keys(f, [[0, 960], [130, 330], [175, 300]])} cy={-385} z={keys(f, [[0, 1.0], [130, 1.16], [175, 1.2]])}><Bookstore f={f}><Chairish /><SignSet f={f} /></Bookstore></Camera>;
const Chairish: React.FC = () => <g fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round"><path d="M -58 -98 L -66 0 M 52 -98 L 58 0 M -58 -98 Q -66 -190 -78 -262" /><path d="M -62 -98 H 54" strokeWidth={22} /></g>;
/** He is smiling, signing… and everything stops. */
const FREEZE = 74;
const Stops: React.FC<{ f: number }> = ({ f }) => { const g = Math.min(f, FREEZE) + 175, k = ease(f, FREEZE + 22, 186), z = lerp(1.85, 2.15, lin(f, 0, 200)); return <g style={{ filter: k > 0 || f >= FREEZE ? `saturate(${lerp(f >= FREEZE ? 0.8 : 1, 0.1, k).toFixed(3)}) blur(${(26 * k).toFixed(2)}px) brightness(${lerp(1, 0.62, k).toFixed(3)})` : undefined }}><Camera cx={150} cy={-365} z={z}><Bookstore f={g}><Chairish /><SignSet f={g} /></Bookstore></Camera></g>; };

// ── the present again ──
const Opens: React.FC<{ f: number }> = ({ f }) => { const op = f > 46; return <Dull s={0.6}><Camera cx={-285} cy={-430} z={lerp(2.9, 2.7, f / 120)}><Room f={f + 1700} lamp={0.3}><AtWindow f={f} up={0.42 - 0.42 * ease(f, 74, 104)} shut={!op} expr={op ? "sad" : "neutral"} look={[3, lerp(2, 6, ease(f, 74, 104))]} /></Room></Camera></Dull>; };
const Alone: React.FC<{ f: number }> = ({ f }) => { const l = ease(f, 26, 44) - 2 * ease(f, 66, 86) + ease(f, 112, 128); return <Dull s={0.55}><Camera cx={keys(f, [[0, 60], [130, 120]])} cy={-450} z={keys(f, [[0, 0.98], [130, 0.8]])}><Room f={f + 1820} lamp={0.26}><AtWindow f={f} up={0.4 + 0.12 * l} look={[5 * l, 0]} /></Room></Camera></Dull>; };
const OldDesk: React.FC<{ f: number }> = ({ f }) => <Dull s={0.55}><Camera cx={lerp(330, 375, f / 95)} cy={-265} z={lerp(1.9, 2.1, f / 95)}><Room f={f + 1950} lamp={0.4} lightX={200}><rect x={150} y={-207} width={260} height={3} fill="#efe6d3" opacity={0.7} /></Room></Camera></Dull>;
const LastLine = <Written id="ll" text={LAST} x={44} y={-NB.h / 2 + 100} w={474} size={37} k={1} />;
/** His own two hands on the closed notebook. */
const Hands: React.FC<{ f: number }> = ({ f }) => { const up = ease(f, 12, 40), tr = Math.sin(f * 0.9) * 2.4 * ease(f, 40, 56) * (1 - ease(f, 76, 90)), y = lerp(760, 610, up) + tr; return <Dull s={0.5}><g transform={`translate(960 540) scale(${lerp(1.12, 1.2, f / 100)}) translate(-960 -580)`}><DeskTop><Notebook left={<PageInk n={1} side={-1} />} right={LastLine} /><WritingArm x={1230 - 40} y={y + 40} pen={null} grip={0.5} sleeve={FADED} /><g transform="translate(1920 0) scale(-1 1)"><WritingArm x={1230 - 40} y={y + 34 - tr * 2} pen={null} grip={0.5} sleeve={FADED} /></g><rect x={-600} y={-500} width={3200} height={2200} fill="#1b1f48" opacity={0.34} /></DeskTop></g></Dull>; };
const Closes: React.FC<{ f: number }> = ({ f }) => { const k = ease(f, 12, 78), c = -Math.cos(k * Math.PI), rest = ease(f, 80, 100); return <Dull s={0.5}><g transform={`translate(960 540) scale(${lerp(1.08, 1.16, f / 130)}) translate(-1010 -560)`}><DeskTop><ClosingNotebook k={k} inside={LastLine} left={<PageInk n={1} side={-1} />} /><WritingArm x={lerp(960 + c * 470 - 30, 1230, rest)} y={760 - 60 * Math.sin(k * Math.PI) - 60 * rest} pen={null} grip={0.5} sleeve={FADED} /><rect x={-600} y={-500} width={3200} height={2200} fill="#1b1f48" opacity={0.34} /></DeskTop></g></Dull>; };
const WhatIf: React.FC<{ f: number }> = ({ f }) => { const z = lerp(1.75, 3.7, (lin(f, 0, 430) + ease(f, 0, 430)) / 2); return <Dull s={0.55}><Camera cx={lerp(-262, -301, ease(f, 0, 300))} cy={lerp(-390, -417, ease(f, 0, 300))} z={z}><Room f={f + 2270} lamp={0.3}><AtWindow f={f} closed up={0.36 * ease(f, 40, 100)} look={[4, lerp(6, 0, ease(f, 40, 100))]} /></Room></Camera></Dull>; };

export const SCENE6_FRAMES = 2700;
const SHOTS: Shot[] = [
  [0, 0, RainyNight], [150, 14, Glass], [240, 14, ClosesEyes],
  [440, 26, Manuscript], [570, 10, TheEnd], [690, 8, Submits], [770, 8, Accepted], [890, 6, Leap], [1000, 10, Published], [1100, 12, OnSale], [1330, 12, Signing], [1500, 12, Stops],
  [1700, 0, Opens], [1820, 12, Alone], [1950, 12, OldDesk], [2040, 12, Hands], [2140, 12, Closes], [2270, 16, WhatIf],
];
export const Scene6: React.FC = () => {
  const f = useCurrentFrame(), m = ease(f, 436, 466) * (1 - ease(f, 1574, 1580)), q = ease(f, 2350, 2400) * (1 - ease(f, 2622, 2664));
  return <AbsoluteFill><Play shots={SHOTS} total={SCENE6_FRAMES} vignette={() => 1 - m} />
    {m > 0 && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 48%, rgba(255,250,235,0) 52%, rgba(255,250,235,0.45) 100%)", opacity: m }} />}
    <AbsoluteFill style={{ backgroundColor: "#fffaf0", opacity: 0.7 * Math.max(0, 1 - Math.abs(f - 452) / 20) ** 1.5 }} />
    <AbsoluteFill style={{ backgroundColor: "#0c0d18", opacity: f < 1700 ? ease(f, 1650, 1698) : 1 - ease(f, 1704, 1740) }} />
    {q > 0 && <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(12,13,24,0.88), rgba(12,13,24,0) 42%)", opacity: q }}><div style={{ position: "absolute", left: 0, right: 0, bottom: 76, textAlign: "center", fontFamily: HAND, fontSize: 100, color: "#fff6dd" }}>What if I had never given up?</div></AbsoluteFill>}
    <AbsoluteFill style={{ backgroundColor: "#0c0d18", opacity: Math.max(1 - ease(f, 4, 38), ease(f, 2640, 2692)) }} /></AbsoluteFill>;
};
