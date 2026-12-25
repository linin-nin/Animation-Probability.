import React from "react";
import type { Design } from "../../stickman/cast";
import type { Expr } from "../../stickman/Face";
import { Stickman } from "../../stickman/Stickman";
import { INK, LINE } from "../../stickman/theme";
import { Alex, officeWear, sitPose, SLEEPWEAR } from "./alex";
import { WritingArm } from "./CloseUps";
import { ease, HAND, lerp, mixHex, reach, rnd } from "./util";

// The daily loop outside the desk: alarm, mirror, bus. Every shot takes `t` (tiredness 0…1).
const ink = { stroke: INK, strokeWidth: LINE * 0.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Bedside alarm clock, full frame. It rings from `ring`, a hand kills it at `hit`. */
export const Alarm: React.FC<{ f: number; day: string; ring?: number; hit: number; t: number; time?: string }> = ({ f, day, ring = 0, hit, t, time = "7:00" }) => {
  const on = f >= ring && f < hit, sh = on ? Math.sin(f * 2.6) * 9 : 0, slap = Math.max(0, 1 - Math.abs(f - hit) / 5), k = ease(f, hit - 12, hit);
  return <g transform={`translate(960 540) scale(${1 + 0.0012 * f}) translate(-960 -540)`}>
    <rect x={-200} y={-200} width={2320} height={1500} fill="#ead9bd" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-160 + i * 200} y={-200} width={84} height={1500} fill="#e5d2b3" />)}
    <rect x={-200} y={760} width={2320} height={600} fill="#b28a63" {...ink} strokeWidth={12} /><path d="M -200 860 H 2120" stroke="#9c7650" strokeWidth={8} />
    <g transform="translate(1530 760)"><path d="M -60 -190 H 60 L 48 0 H -48 Z" fill="#dfeaf0" opacity={0.9} {...ink} strokeWidth={10} /><path d="M -54 -96 H 54 L 48 -6 H -48 Z" fill="#a9d0e4" /></g>
    <g transform={`translate(${900 + sh} ${748 + 10 * slap}) rotate(${sh * 0.35}) scale(1 ${1 - 0.07 * slap})`}>
      <path d="M -250 0 V 26 M 250 0 V 26" {...ink} strokeWidth={26} /><rect x={-330} y={-330} width={660} height={330} rx={56} fill="#d9604f" {...ink} strokeWidth={14} /><rect x={-120} y={-368} width={240} height={48} rx={22} fill="#fffaf0" {...ink} strokeWidth={12} />
      <rect x={-280} y={-280} width={560} height={226} rx={26} fill="#262b3d" {...ink} strokeWidth={10} /><text x={-248} y={-222} fontFamily={HAND} fontSize={56} fill="#ffb86b">{day}</text><text textAnchor="middle" y={-88} fontFamily={HAND} fontSize={176} fill={on && Math.floor(f / 4) % 2 ? "#ffe2b8" : "#ffb86b"}>{time}</text></g>
    {on && [-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M ${900 + s * (380 + i * 34)} ${560 - i * 52} q ${s * 30} ${-40} ${s * 6} ${-86}`} fill="none" stroke="#d9604f" strokeWidth={12} strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.8 + i))} />))}
    <WritingArm x={lerp(1800, 850, k)} y={lerp(-300, 440, k) + 10 * slap} pen={null} grip={0.6} bare />
    <rect x={-200} y={-200} width={2320} height={1500} fill={mixHex("#ffe3b5", "#c3c8d6", t)} style={{ mixBlendMode: "multiply" }} />
  </g>;
};

/** The bathroom mirror: he looks straight at us. The same frame every morning; only his face changes. */
export const Mirror: React.FC<{ f: number; t: number; expr: Expr }> = ({ f, t, expr }) => {
  const sp = lerp(0.95, 0.5, t), s = Math.sin(f * sp) * 13, base = { lean: 0, head: lerp(-2, 7, t) + 1.5 * Math.sin(f * sp), armF: [0, 0] as [number, number], armB: [-7, 10] as [number, number], legF: [4, 0] as [number, number], legB: [-4, 0] as [number, number], turn: 0.12, squash: 1 - 0.03 * t };
  const pose = { ...base, armF: reach(base, 1, 84 + s * 0.4, -436 + 22 * t) }, hx = 84 + s, hy = -446 + 22 * t;
  return <g>
    <rect width={1920} height={1080} fill="#cfe0de" />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M ${i * 140} 0 V 1080 M 0 ${i * 140} H 1920`} stroke="#bdd2cf" strokeWidth={6} />)}
    <rect x={540} y={40} width={840} height={760} rx={40} fill="#f1ead9" {...ink} strokeWidth={14} />
    <clipPath id="mir"><rect x={562} y={62} width={796} height={716} rx={24} /></clipPath>
    <g clipPath="url(#mir)"><rect x={560} y={60} width={800} height={720} fill="#e4efed" /><rect x={1180} y={60} width={120} height={720} fill="#d2e2df" />
      <g transform="translate(960 1370) scale(2.05)"><Alex design={SLEEPWEAR} pose={pose} x={0} expr={expr} frame={f + 9} />
        <g transform={`translate(${hx - 8} ${hy}) rotate(-12)`}><path d="M 20 6 L -52 0" {...ink} strokeWidth={15} /><path d="M 20 6 L -52 0" stroke="#4f8fe0" strokeWidth={7} strokeLinecap="round" /></g>
        {[0, 1, 2].map((i) => <circle key={i} cx={8 + i * 11 + s * 0.3} cy={-428 + 22 * t + (i % 2) * 7} r={8 + 2 * Math.sin(f * 0.4 + i)} fill="#fff" stroke={INK} strokeWidth={2.5} />)}</g>
      <path d="M 600 760 L 860 62 H 960 L 700 780 Z" fill="#fff" opacity={0.16} /></g>
    <rect x={380} y={856} width={1160} height={300} rx={60} fill="#f7f7f3" {...ink} strokeWidth={14} /><path d="M 960 850 V 790 q 0 -26 30 -26 h 40" fill="none" {...ink} strokeWidth={30} /><path d="M 960 850 V 790 q 0 -26 30 -26 h 40" fill="none" stroke="#b9c3cc" strokeWidth={14} />
    <g transform="translate(560 858)"><path d="M -38 -96 H 38 L 32 0 H -32 Z" fill="#a9c9e0" {...ink} strokeWidth={9} /></g>
    <rect width={1920} height={1080} fill={mixHex("#fff1d8", "#c2c9d8", t)} style={{ mixBlendMode: "multiply" }} />
  </g>;
};

const G = (id: string, accent: string, hair: Design["hair"], accessory: Design["accessory"], scale = 1): Design => ({ id, name: "", accent, hair, accessory, scale });
/** On the bus, world units, floor y = 0. He always takes the same seat. */
export const Bus: React.FC<{ f: number; t: number; night?: number; expr: Expr; rain?: boolean; z?: number }> = ({ f, t, night = 0, expr, rain, z = 1.42 }) => {
  const bob = Math.sin(f * 0.55) * 2.2 + Math.sin(f * 0.23) * 1.8, sway = Math.sin(f * 0.12) * 5, off = f * 15, pose = sitPose({ lean: lerp(1, 13, t) + 0.6 * bob, head: lerp(0, 20, t) + bob, f: [94, -168], b: [70, -166], turn: 0.72 });
  const seat = (x: number, k: string) => <g key={k} transform={`translate(${x} 0)`}><path d="M -76 -116 L -96 -330 Q -98 -352 -72 -350 Q -52 -348 -50 -330 L -34 -116 Z" fill="#7e93ab" {...ink} /><rect x={-72} y={-112} width={150} height={34} rx={12} fill="#7e93ab" {...ink} /><path d="M 0 -78 V 0" {...ink} strokeWidth={18} /></g>;
  return <g transform={`translate(960 540) scale(${z}) translate(-60 ${330 + bob * 0.6})`}>
    <rect x={-1100} y={-900} width={2400} height={1300} fill="#d8d2c2" />
    <clipPath id="busw">{[-700, -260, 180, 620].map((x) => <rect key={x} x={x} y={-640} width={400} height={330} rx={26} />)}</clipPath>
    <g clipPath="url(#busw)"><rect x={-1100} y={-700} width={2400} height={500} fill={mixHex("#cfe3ec", "#30386b", night)} />
      {Array.from({ length: 14 }, (_, i) => { const w = 230, L = 14 * 260, x = (((i * 260 - off * 0.5) % L) + L) % L - 1300, h = 150 + rnd(i) * 170; return <g key={i}><rect x={x} y={-310 - h} width={w} height={h} fill={mixHex(["#b9c6c9", "#c9bfae", "#aebac4"][i % 3], ["#3f4779", "#464c7e", "#383f70"][i % 3], night)} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={x + 26 + (k % 3) * 66} y={-290 - h + Math.floor(k / 3) * 62} width={36} height={38} fill={night > 0.5 ? (rnd(i * 9 + k) > 0.4 ? "#ffd98a" : "#2e3566") : "#e9f1f2"} />)}</g>; })}
      {Array.from({ length: 6 }, (_, i) => { const L = 3600, x = (((i * 600 - off * 1.7) % L) + L) % L - 1300; return <path key={i} d={`M ${x} -310 V -640`} stroke={mixHex("#8e9a9c", "#242a55", night)} strokeWidth={16} />; })}
      {rain && Array.from({ length: 40 }, (_, i) => { const x = -700 + rnd(i) * 1720, y = -640 + ((rnd(i + 60) * 330 + f * 9) % 330); return <path key={i} d={`M ${x} ${y} l -14 26`} stroke="#eef5fa" strokeWidth={4} opacity={0.6} />; })}</g>
    {[-700, -260, 180, 620].map((x) => <rect key={x} x={x} y={-640} width={400} height={330} rx={26} fill="none" stroke="#a79f8c" strokeWidth={16} />)}
    <path d="M -1100 -690 H 1300" stroke="#e0b64c" strokeWidth={16} /><path d="M -190 -690 V 0 M 452 -690 V 0" stroke="#e0b64c" strokeWidth={15} />
    {[-520, -40, 120, 300, 700].map((x, i) => <g key={x} transform={`translate(${x} -690) rotate(${sway + i})`}><path d="M 0 0 V 58" stroke="#8a8272" strokeWidth={9} /><circle cy={80} r={22} fill="none" stroke="#8a8272" strokeWidth={9} /></g>)}
    <rect x={-1100} y={0} width={2400} height={400} fill="#a79f8c" />
    {seat(-330, "a")}<Stickman design={G("pa", "#b48c7a", "bun", "tee", 0.95)} pose={sitPose({ lean: 4 + bob, head: 16, f: [96, -236], b: [80, -230] })} facing={1} x={-330} y={0} expr="neutral" frame={f} look={[3, 6]} shadow={false} hold="phone" />
    {seat(0, "b")}{seat(330, "c")}<Stickman design={G("pc", "#8c9f86", "flat", "jacket", 1.03)} pose={sitPose({ lean: 2 + bob, head: 2, f: [94, -168], b: [70, -166] })} facing={1} x={330} y={0} expr="neutral" frame={f + 33} shadow={false} />
    <Alex design={officeWear(t)} pose={pose} x={0} expr={expr} frame={f + 5} look={t > 0.5 ? [3, 5] : [4, 0]} />
    <g transform="translate(76 -160)"><path d="M -18 -2 V -16 H 18 V -2" fill="none" {...ink} strokeWidth={7} /><rect x={-56} y={-4} width={112} height={74} rx={10} fill="#a7856a" {...ink} /><path d="M -56 26 H 56" {...ink} strokeWidth={5} /></g>
    <rect x={-1100} y={-900} width={2400} height={1300} fill={night > 0.5 ? "#8d8fbd" : mixHex("#fff1d8", "#ccd0dc", t)} style={{ mixBlendMode: "multiply" }} />
  </g>;
};

/** Street, morning: the bus pulls in and takes him. `x` = how far the bus has come, 0…1…2. */
export const BusStop: React.FC<{ f: number }> = ({ f }) => {
  const bx = f < 34 ? lerp(-1500, 150, 1 - Math.pow(1 - Math.min(1, f / 34), 2.4)) : lerp(150, 2300, Math.pow(Math.max(0, (f - 44) / 24), 2)), w = f * 0.4;
  return <g><rect width={1920} height={1080} fill="#cfe3ec" />{Array.from({ length: 9 }, (_, i) => { const h = 380 + rnd(i) * 330; return <g key={i}><rect x={i * 230 - 40} y={820 - h} width={218} height={h} fill={["#c9bfae", "#b9c6c9", "#d3c6b6"][i % 3]} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={i * 230 - 14 + (k % 3) * 62} y={850 - h + Math.floor(k / 3) * 84} width={36} height={48} fill="#eaf1f1" />)}</g>; })}
    <rect y={820} width={1920} height={60} fill="#d8d2c2" /><rect y={880} width={1920} height={200} fill="#8f9399" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 360 + 40} y={986} width={190} height={14} fill="#e9e6da" />)}
    <path d="M 1560 830 V 420" stroke={INK} strokeWidth={18} strokeLinecap="round" /><rect x={1490} y={360} width={140} height={110} rx={14} fill="#4f8fe0" {...ink} strokeWidth={10} /><text x={1560} y={436} textAnchor="middle" fontFamily={HAND} fontSize={64} fill="#fff">BUS</text>
    <g transform="translate(1390 846) scale(.72)">{f < 40 && <Alex design={officeWear(0)} pose={{ lean: 1, head: 0, armF: [10, 10], armB: [-8, 14], legF: [4, 0], legB: [-6, 2], turn: 0.7 }} facing={-1} x={0} expr="happy" frame={f} />}</g>
    <g transform={`translate(${bx} ${930 + Math.sin(f * 0.7) * 3})`}><rect x={0} y={-560} width={1360} height={510} rx={54} fill="#e0a13c" {...ink} strokeWidth={14} /><rect x={0} y={-190} width={1360} height={26} fill="#fff3d4" />{[70, 300, 530, 760].map((x) => <rect key={x} x={x} y={-490} width={196} height={210} rx={18} fill="#dff0f5" {...ink} strokeWidth={10} />)}<rect x={1000} y={-490} width={150} height={420} rx={14} fill="#dff0f5" {...ink} strokeWidth={10} /><rect x={1190} y={-490} width={150} height={210} rx={18} fill="#dff0f5" {...ink} strokeWidth={10} />
      {[260, 1090].map((x) => <g key={x} transform={`translate(${x} -46) rotate(${w * 60})`}><circle r={78} fill="#3a3d49" {...ink} strokeWidth={12} /><circle r={32} fill="#b9c3cc" /><path d="M 0 -30 V 30 M -30 0 H 30" stroke="#7d858c" strokeWidth={8} /></g>)}</g>
    <rect width={1920} height={1080} fill="#ffeccb" style={{ mixBlendMode: "multiply" }} />
  </g>;
};

const MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
/** Big wall calendar. m = months since January 2024, fractional = the page on its way up and over. */
export const YearCalendar: React.FC<{ m: number; t: number }> = ({ m, t }) => {
  const n = Math.floor(m), k = m - n, leaf = (q: number) => { const mo = ((q % 12) + 12) % 12, y = 2024 + Math.floor(q / 12), start = (new Date(Date.UTC(y, mo, 1)).getUTCDay() + 6) % 7, days = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate(); return <g><rect x={-430} y={0} width={860} height={760} fill="#fffaf0" {...ink} strokeWidth={10} /><text x={-380} y={112} fontFamily={HAND} fontSize={104} fill="#d2543f">{MONTHS[mo]}</text><text x={380} y={112} textAnchor="end" fontFamily={HAND} fontSize={104} fill={INK}>{y}</text><path d="M -390 146 H 390" stroke={INK} strokeWidth={7} />
    {Array.from({ length: days }, (_, d) => { const c = (d + start) % 7, r = Math.floor((d + start) / 7); return <g key={d}><text x={-342 + c * 114} y={226 + r * 96} textAnchor="middle" fontFamily={HAND} fontSize={58} fill={c > 4 ? "#a9a498" : INK}>{d + 1}</text><path d={`M ${-376 + c * 114} ${178 + r * 96} l 68 62`} stroke="#d2543f" strokeWidth={6} opacity={0.55} strokeLinecap="round" /></g>; })}</g>; };
  const c = Math.cos(k * Math.PI);
  return <g transform="translate(960 180)"><rect x={-1200} y={-400} width={2400} height={1500} fill="#e4d6bd" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-1180 + i * 200} y={-400} width={84} height={1500} fill="#dccbad" />)}
    <rect x={-420} y={18} width={880} height={770} fill="#000" opacity={0.14} />{leaf(n + 1)}
    {c > 0 && <g transform={`skewX(${-14 * Math.sin(k * Math.PI)}) scale(1 ${c})`}>{leaf(n)}</g>}{c < 0 && <rect x={-430} y={760 * c * 0.28} width={860} height={-760 * c * 0.28} fill="#efe6d3" {...ink} strokeWidth={8} opacity={1 - Math.max(0, (k - 0.75) * 4)} />}
    <rect x={-446} y={-34} width={892} height={58} rx={12} fill="#8a6045" {...ink} strokeWidth={10} />{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-384 + i * 96} cy={-4} r={11} fill="#e8e3d0" {...ink} strokeWidth={5} />)}
    <rect x={-1200} y={-400} width={2400} height={1500} fill={mixHex("#fff1d8", "#b9bfd0", t)} style={{ mixBlendMode: "multiply" }} /></g>;
};
