import React from "react";
import { INK, LINE, SET } from "../stickman/theme";

// Furniture and objects that characters INTERACT with (sit on, lean on, hide behind).
// Unlike the backdrop, these are drawn in ink, same weight as the characters, so that
// contact points (hand on table, bottom on chair) look solid. Heights match the rig:
// a chair seat sits exactly where the `sit` pose puts the hips.
export type SetPropName = "chair" | "table" | "desk" | "bench" | "door" | "box" | "sign" | "tree" | "plant" | "slot" | "bed" | "blanket" | "nightstand" | "mirror" | "mess" | "sofa" | "mat" | "calendar" | "cairn" | "farMountain";
export const SET_PROPS: SetPropName[] = ["chair", "table", "desk", "bench", "door", "box", "sign", "tree", "plant", "slot", "bed", "blanket", "nightstand", "mirror", "mess", "sofa", "mat", "calendar", "cairn", "farMountain"];
/** Props drawn in FRONT of the actors (so they hide legs/bodies naturally). */
export const FRONT_PROPS = new Set<SetPropName>(["table", "desk", "box", "blanket", "mirror"]);

const ink = { stroke: INK, strokeWidth: LINE * 0.85, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const SetProp: React.FC<{ name: SetPropName; x: number; y: number; s: number; facing?: 1 | -1; label?: string; frame: number; w?: number; active?: boolean; hasOn?: boolean; sec?: number; times?: number[] }> = ({ name, x, y, s, facing = 1, label, frame, w = 1, active = false, hasOn = false, sec = 0, times = [] }) => {
  const done = times.filter((t) => sec >= t).length, lastT = Math.max(-99, ...times.filter((t) => sec >= t)), popK = Math.min(1, (sec - lastT) / 0.2);
  const g = (el: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>{el}</g>;
  switch (name) {
    case "chair": return g(<g>
      <path d="M -60 -108 L 60 -108" {...ink} strokeWidth={LINE * 1.2} /><path d="M -50 -108 L -50 0 M 50 -108 L 50 0" {...ink} />
      <path d="M -60 -108 L -64 -290" {...ink} /><rect x={-80} y={-290} width={26} height={110} rx={10} fill={SET.wood} {...ink} /></g>);
    case "table": return g(<g><rect x={-180 * w} y={-196} width={360 * w} height={26} rx={10} fill={SET.wood} {...ink} /><path d={`M ${-150 * w} -170 L ${-150 * w} 0 M ${150 * w} -170 L ${150 * w} 0`} {...ink} /></g>);
    case "desk": return g(<g><rect x={-200 * w} y={-210} width={400 * w} height={210} rx={10} fill={SET.wood} {...ink} />
      {(hasOn ? active : label !== "off" && label !== "dusty") ? <g><rect x={-70} y={-330} width={150} height={100} rx={10} fill="#3a3846" {...ink} /><rect x={-56} y={-318} width={122} height={74} rx={4} fill={`hsl(${185 + 10 * Math.sin(frame * 0.05)} 60% 80%)`} />
        {[0, 1, 2].map((i) => <rect key={i} x={-46} y={-306 + i * 18} width={[80, 100, 60][i]} height={8} rx={4} fill="#3a7a8a" opacity={0.5} />)}</g>
        : <rect x={-70} y={-246} width={150} height={16} rx={6} fill="#3a3846" {...ink} />}
      <path d="M -10 -230 L -20 -210 L 30 -210 L 20 -230" fill="#3a3846" {...ink} />
      {label === "dusty" && <g opacity={0.8}><rect x={120} y={-236} width={64} height={22} rx={3} fill="#c9b7d6" {...ink} strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={128 + i * 10} cy={-244 - (i % 2) * 6} r={3} fill="#9a96a3" />)}</g>}</g>);
    case "bench": return g(<g><rect x={-230 * w} y={-120} width={460 * w} height={26} rx={10} fill={SET.wood} {...ink} /><rect x={-230 * w} y={-230} width={460 * w} height={60} rx={10} fill={SET.wood} {...ink} />
      <path d={`M ${-190 * w} -94 L ${-190 * w} 0 M ${190 * w} -94 L ${190 * w} 0 M ${-200 * w} -170 L ${-200 * w} -120 M ${200 * w} -170 L ${200 * w} -120`} {...ink} /></g>);
    case "door": return g(<g><rect x={-110} y={-480} width={220} height={480} rx={8} fill={SET.woodDark} {...ink} /><circle cx={70} cy={-240} r={14} fill="#ffc23c" {...ink} strokeWidth={6} /></g>);
    case "box": return g(<g><rect x={-90} y={-150} width={180} height={150} rx={6} fill="#d9b88f" {...ink} /><path d="M -90 -110 L 90 -110 M -20 -150 L -20 -110 M 20 -150 L 20 -110" {...ink} strokeWidth={6} /></g>);
    case "sign": return g(<g><path d="M 0 0 L 0 -300" {...ink} /><rect x={-150} y={-440} width={300} height={150} rx={14} fill="#fffdf7" {...ink} />
      <text x={0} y={-345} textAnchor="middle" fontFamily="Arial Black, Arial" fontWeight={900} fontSize={label && label.length > 8 ? 40 : 60} fill={INK} transform={facing === -1 ? "scale(-1 1)" : undefined}>{label ?? ""}</text></g>);
    case "tree": return g(<g><path d="M 0 0 L 0 -340 M 0 -220 L 60 -290" {...ink} strokeWidth={LINE * 1.4} /><circle cx={0} cy={-420} r={130} fill={SET.near} {...ink} /></g>);
    case "plant": return g(<g><path d="M -40 0 L -50 -110 L 50 -110 L 40 0 Z" fill="#d98b5f" {...ink} /><path d="M 0 -110 Q -60 -200 -40 -250 M 0 -110 Q 10 -220 40 -260 M 0 -110 Q 60 -170 80 -190" {...ink} stroke="#5bbf4a" /></g>);
    case "slot": { const r = Math.floor(frame / 3); return g(<g><rect x={-120} y={-420} width={240} height={420} rx={20} fill="#ff5c8a" {...ink} />
      <rect x={-90} y={-340} width={180} height={110} rx={10} fill="#fffdf7" {...ink} />
      {[-55, 0, 55].map((dx, i) => <text key={i} x={dx} y={-268} textAnchor="middle" fontSize={56} fontWeight={900} fontFamily="Arial Black, Arial" fill={INK}>{["7", "★", "◆", "?"][(r + i * 2) % 4]}</text>)}
      <path d="M 120 -330 L 160 -380" {...ink} /><circle cx={164} cy={-386} r={18} fill="#ffc23c" {...ink} strokeWidth={6} /></g>); }
    // Bed: the actor's hip x = the bed x; head end at -x (facing 1). Mattress top at 170 = the `lie` pose lift.
    case "bed": return g(<g>
      <rect x={-420} y={-330} width={30} height={330} rx={12} fill={SET.woodDark} {...ink} />
      <rect x={360} y={-230} width={26} height={230} rx={10} fill={SET.woodDark} {...ink} />
      <rect x={-400} y={-118} width={780} height={60} rx={10} fill={SET.wood} {...ink} />
      <rect x={-396} y={-168} width={770} height={56} rx={20} fill="#fffdf7" {...ink} />
      <ellipse cx={-305} cy={-190} rx={82} ry={34} fill="#fffdf7" {...ink} />
      <path d="M -390 -58 L -390 0 M 368 -58 L 368 0" {...ink} /></g>);
    case "blanket": return g(<g>
      <path d="M -110 -214 Q 120 -236 350 -206 L 378 -168 L 376 -96 Q 120 -84 -118 -100 Q -134 -160 -110 -214 Z" fill="#8fb3cf" {...ink} />
      <path d="M -112 -190 Q 120 -210 352 -184" fill="none" stroke="#fffdf7" strokeWidth={16} opacity={0.7} strokeLinecap="round" />
      {[0, 1, 2].map((i) => <circle key={i} cx={20 + i * 110} cy={-140} r={14} fill="#b9cfe0" />)}</g>);
    case "nightstand": { const ring = active ? Math.sin(frame * 2.2) * 9 : 0, hop = active ? Math.abs(Math.sin(frame * 1.1)) * 10 : 0; return g(<g>
      <rect x={-80} y={-190} width={160} height={190} rx={10} fill={SET.wood} {...ink} /><path d="M -80 -100 L 80 -100" {...ink} strokeWidth={6} /><circle cx={0} cy={-60} r={9} fill={INK} />
      <g transform={`translate(0 ${-190 - hop}) rotate(${ring})`}>
        <circle cx={-38} cy={-112} r={22} fill="#ff5c8a" {...ink} strokeWidth={8} /><circle cx={38} cy={-112} r={22} fill="#ff5c8a" {...ink} strokeWidth={8} />
        <circle cx={0} cy={-62} r={58} fill="#fffdf7" {...ink} /><path d="M 0 -62 L 0 -96 M 0 -62 L 22 -52" {...ink} strokeWidth={7} />
        <path d="M -40 -8 L -48 6 M 40 -8 L 48 6" {...ink} strokeWidth={8} /></g>
      {active && [0, 1, 2].map((i) => { const k = (frame * 0.12 + i / 3) % 1; return <g key={i} opacity={1 - k} stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none">
        <path d={`M ${-90 - 40 * k} ${-300 + 10 * i} q ${-16 - 20 * k} 30 0 60`} /><path d={`M ${90 + 40 * k} ${-300 + 10 * i} q ${16 + 20 * k} 30 0 60`} /></g>; })}
    </g>); }
    // Mirror: a big standing frame drawn IN FRONT, so an actor placed right behind it reads as the reflection.
    case "mirror": return g(<g>
      <defs><clipPath id="mirrorGlass"><rect x={-250} y={-760} width={500} height={700} rx={240} /></clipPath></defs>
      <g clipPath="url(#mirrorGlass)" opacity={0.22}>{[-300, -60, 140].map((o, i) => <path key={i} d={`M ${o} -60 L ${o + 420} -800`} stroke="#ffffff" strokeWidth={i === 1 ? 70 : 34} />)}</g>
      <rect x={-262} y={-772} width={524} height={724} rx={252} fill="none" stroke={SET.woodDark} strokeWidth={36} />
      <rect x={-282} y={-792} width={564} height={764} rx={270} fill="none" {...ink} />
      <rect x={-244} y={-754} width={488} height={688} rx={236} fill="none" {...ink} strokeWidth={LINE * 0.5} />
      <path d="M -170 -40 L -210 0 M 170 -40 L 210 0" {...ink} /></g>);
    case "mess": return g(<g>
      <path d="M -260 0 Q -250 -60 -190 -58 Q -150 -90 -110 -50 Q -70 -40 -80 0 Z" fill="#d98b8b" {...ink} />
      <path d="M -170 -44 l 30 -8" stroke="#fffdf7" strokeWidth={6} strokeLinecap="round" />
      <rect x={-20} y={-34} width={150} height={34} rx={4} fill="#e8c98f" {...ink} /><path d="M -20 -34 L 20 -64 L 160 -60 L 130 -34" fill="#f1dcb0" {...ink} />
      <rect x={180} y={-56} width={30} height={56} rx={6} fill="#ff5c8a" {...ink} strokeWidth={8} transform="rotate(70 195 -28)" />
      <rect x={250} y={-60} width={30} height={60} rx={6} fill="#5bbf4a" {...ink} strokeWidth={8} />
      <path d="M 320 0 q 10 -40 40 -30 q 20 6 6 30 Z" fill="#fffdf7" {...ink} strokeWidth={8} />
      <path d="M -360 0 q -6 -24 20 -26 l 40 0 q 10 14 -10 26 Z" fill="#9fb7d6" {...ink} strokeWidth={8} /></g>);
    case "sofa": return g(<g>
      <rect x={-300 * w} y={-300} width={600 * w} height={200} rx={40} fill="#8fb3a0" {...ink} />
      <rect x={-290 * w} y={-120} width={580 * w} height={70} rx={20} fill="#a9c9b6" {...ink} />
      <rect x={-340 * w} y={-210} width={80} height={170} rx={30} fill="#8fb3a0" {...ink} /><rect x={260 * w} y={-210} width={80} height={170} rx={30} fill="#8fb3a0" {...ink} />
      <rect x={-300 * w} y={-50} width={600 * w} height={30} rx={8} fill="#7a9c8a" {...ink} /><path d={`M ${-280 * w} -20 L ${-280 * w} 0 M ${280 * w} -20 L ${280 * w} 0`} {...ink} /></g>);
    case "mat": return g(<g><rect x={-260 * w} y={-14} width={520 * w} height={18} rx={8} fill={label === "dusty" ? "#b9b2a6" : "#7fc4b8"} {...ink} strokeWidth={LINE * 0.6} />
      <g transform={`translate(${300 * w} 0)`}><path d="M -40 -26 L 40 -26" {...ink} /><rect x={-60} y={-56} width={26} height={56} rx={6} fill="#3a3846" {...ink} /><rect x={34} y={-56} width={26} height={56} rx={6} fill="#3a3846" {...ink} /></g>
      {label === "dusty" && [0, 1, 2].map((i) => <path key={i} d={`M ${260 + i * 40} -90 q 10 -20 0 -40`} stroke="#b9b2a6" strokeWidth={5} fill="none" />)}</g>);
    case "calendar": { const n = Math.min(35, (Number(label) || 0) + done); return g(<g>
      <rect x={-150} y={-760} width={300} height={290} rx={10} fill="#fffdf7" {...ink} strokeWidth={LINE * 0.6} />
      <rect x={-150} y={-760} width={300} height={56} rx={10} fill="#e0434b" {...ink} strokeWidth={LINE * 0.6} />
      <circle cx={0} cy={-780} r={10} fill={INK} />
      {Array.from({ length: 35 }, (_, i) => { const cx = -120 + (i % 7) * 40, cy = -680 + Math.floor(i / 7) * 40, isNew = i === n - 1 && done > 0, k = isNew ? popK : 1;
        return <g key={i}><rect x={cx - 15} y={cy - 15} width={30} height={30} rx={4} fill="none" stroke="#d9d0bf" strokeWidth={3} />
          {i < n && <path d={`M ${cx - 11 * k} ${cy - 11 * k} L ${cx + 11 * k} ${cy + 11 * k} M ${cx + 11 * k} ${cy - 11 * k} L ${cx - 11 * k} ${cy + 11 * k}`} stroke="#e0434b" strokeWidth={6} strokeLinecap="round" />}</g>; })}</g>); }
    case "cairn": { const sizes = [70, 62, 54, 46, 40, 34, 28, 24]; let yy = 0; return g(<g>{times.map((t, i) => {
        const r = sizes[i % sizes.length], h = r * 0.55, cy = yy - h; yy -= h * 2 - 4; if (sec < t) return null; const k = sec - t < 0.2 ? (sec - t) / 0.2 : 1;
        return <ellipse key={i} cx={(i % 2 ? 4 : -4)} cy={cy - (1 - k) * 60} rx={r} ry={h} fill={["#b8b2a8", "#a9a39a", "#c4beb3"][i % 3]} {...ink} strokeWidth={LINE * 0.6} />; })}</g>); }
    case "farMountain": return g(<g>
      <path d="M -900 0 L -300 -760 L -120 -560 L 60 -900 L 700 0 Z" fill="#b9c8d2" />
      <path d="M -300 -760 L -230 -672 L -300 -690 L -370 -672 Z M 60 -900 L 150 -770 L 60 -800 L -30 -760 Z" fill="#f3f5f6" /></g>);
  }
};
