import React from "react";
import { Easing } from "remotion";
import { Actor, GOLD, H, INK, ORANGE, PAPER, Rain, SceneProps, Slam, Svg, Vignette, W, lerp, ramp, rnd, shake } from "./kit";
import { blend } from "../../stickman/rig";
import { poseAt } from "../../stickman/poses";

const DEPTH = 1450, HALF = 400;       // pit depth and half width; the surface is y = 0, x = 0 is the middle
const wall = (side: 1 | -1) => { let d = ""; for (let i = 0; i <= 12; i++) d += `L ${side * (HALF + (rnd(i, side) - 0.5) * 46)} ${(i / 12) * DEPTH} `; return d; };
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k))).join()})`;

/** Cross-section of the pit. dawn 0 = cold night, 1 = sunrise. light = strength of the shaft from above. */
const World: React.FC<{ s: number; cx: number; cy: number; z: number; dawn: number; light: number; children?: React.ReactNode; sun?: number }> = ({ s, cx, cy, z, dawn, light, children, sun = 0 }) => <Svg>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix([74, 86, 128], [255, 146, 92], dawn)} /><stop offset="1" stopColor={mix([150, 160, 192], [255, 226, 160], dawn)} /></linearGradient>
    <linearGradient id="hole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix([128, 134, 172], [236, 178, 132], dawn)} /><stop offset="1" stopColor={mix([92, 90, 128], [150, 118, 138], dawn)} /></linearGradient>
    <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4d6" stopOpacity={0.85} /><stop offset="1" stopColor="#fff4d6" stopOpacity={0.12} /></linearGradient>
  </defs>
  <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`}>
    <rect x={-3000} y={-1800} width={6000} height={1810} fill="url(#sky)" />
    <g opacity={sun}><circle cx={620} cy={lerp(120, -330, sun)} r={330} fill="#fff1c2" opacity={0.35} /><circle cx={620} cy={lerp(120, -330, sun)} r={200} fill="#fff3cf" /></g>
    <path d="M -3000 0 L -3000 -170 Q -2100 -420 -1500 -190 Q -900 -360 -400 -120 Q 300 -330 900 -130 Q 1500 -380 2100 -170 L 3000 -260 L 3000 0 Z" fill={mix([116, 128, 164], [226, 142, 110], dawn)} />
    <rect x={-3000} y={-6} width={6000} height={2800} fill={mix([50, 44, 68], [92, 58, 66], dawn)} />
    {Array.from({ length: 46 }, (_, i) => { const side = i % 2 ? 1 : -1; return <ellipse key={i} cx={side * (HALF + 90 + rnd(i) * 900)} cy={90 + rnd(i, 4) * (DEPTH + 250)} rx={16 + rnd(i, 5) * 34} ry={10 + rnd(i, 6) * 18} fill={mix([66, 58, 88], [116, 76, 80], dawn)} />; })}
    <path d={`M ${-HALF} -8 ${wall(-1)} L ${HALF} ${DEPTH} ${wall(1).split("L").reverse().filter((x) => x.trim()).map((x) => "L" + x).join("")} L ${HALF} -8 Z`} fill="url(#hole)" />
    <path d={`M -260 -10 L 260 -10 L 330 ${DEPTH} L -330 ${DEPTH} Z`} fill="url(#ray)" opacity={light} />
    {light > 0.05 && Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 500 + Math.sin(s * 0.5 + i) * 20} cy={((rnd(i, 2) - s * 0.012 * (1 + rnd(i, 3)) + 5) % 1) * DEPTH} r={3 + rnd(i, 4) * 4} fill="#fff" opacity={0.55 * light} />)}
    <path d={`M -3000 -8 L ${-HALF} -8 M ${HALF} -8 L 3000 -8`} stroke={mix([62, 88, 92], [104, 122, 70], dawn)} strokeWidth={34} strokeLinecap="round" />
    <rect x={-HALF - 30} y={DEPTH - 4} width={HALF * 2 + 60} height={30} fill={mix([50, 44, 68], [92, 58, 66], dawn)} />
    {children}
  </g>
</Svg>;

export const Pit: React.FC<SceneProps> = ({ s, at, end }) => {
  const hit = at("a4"), down = ramp(s, 1.0, end("a1") + 0.6), close = ramp(s, at("a2"), at("a3")), out = ramp(s, hit - 0.35, hit);
  const [dx, dy] = shake(s, hit, 20);
  const cy = lerp(lerp(-60, DEPTH - 420, down), DEPTH - 300, close) - out * 190;
  const z = lerp(lerp(0.72, 0.95, down), 1.3, close) - out * 0.4;
  const light = 1 - 0.92 * ramp(s, hit - 0.1, hit + 0.25);
  return <>
    <World s={s} cx={dx} cy={cy + dy} z={z} dawn={0} light={light}>
      <Actor s={s} x={-20} y={DEPTH} k={0.85} beats={[
        { t: 0, pose: "sad", face: "sad", f: 1 }, { t: end("a1") - 0.4, pose: "lookAround", face: "worried", look: [0, -8] },
        { t: at("a2") + 1.1, pose: "wave", face: "worried", emote: "!", look: [0, -9] }, { t: at("a3") - 0.1, pose: "stand", face: "neutral", emote: null, look: [0, -10] },
        { t: hit, pose: "sad", face: "sad", look: [0, 4] }]} />
    </World>
    <div style={{ position: "absolute", inset: 0, background: "#141024", opacity: 0.38 * ramp(s, hit - 0.1, hit + 0.2) }} />
    <Slam s={s} t={hit} y={185} size={180}>គ្មាននរណាម្នាក់</Slam>
    <Slam s={s} t={lerp(hit, end("a4"), 0.42)} y={385} size={104} color={GOLD}>នឹងមកជួយសង្គ្រោះអ្នកនោះទេ</Slam>
    <Vignette o={0.5} />
  </>;
};

// ledges he makes for himself: alternate sides, then the rim
const N = 8;
const ledge = (i: number): [number, number] => i === 0 ? [-20, DEPTH] : i === N ? [590, -8] : [(i % 2 ? 1 : -1) * 235, DEPTH - (i * (DEPTH + 8)) / N];
export const Climb: React.FC<SceneProps> = ({ s, at, end, dur }) => {
  const go = at("j3") + 0.5, top = Math.max(end("j3") + 0.45, go + 3.6), hop = (top - go) / N, hero = at("j4");
  const n = Math.min(N, Math.max(0, (s - go) / hop)), i = Math.min(N - 1, Math.floor(n)), q = n - i;
  const air = Math.min(1, Math.max(0, (q - 0.18) / 0.72)), a = ledge(i), b = ledge(i + 1), e = air;
  const climbing = s >= go && n < N;
  const x = s < go ? a[0] : lerp(a[0], b[0], e), y = s < go ? DEPTH : lerp(a[1], b[1], Easing.out(Easing.quad)(e)) - Math.sin(e * Math.PI) * 60;
  const jp = air <= 0 || air >= 1 ? poseAt("land", 0) : blend(poseAt("jump", 0), poseAt("land", 0), ramp(air, 0.55, 1));
  const camUp = ramp(s, go, top + 0.2, Easing.inOut(Easing.quad)), wide = ramp(s, top - 0.2, top + 2.2);
  const dawn = ramp(s, go, top + 1), stormy = 1 - ramp(s, go - 0.2, go + 1.2), flash = Math.max(0, 1 - Math.abs(s - at("j2") - 0.9) * 7) + Math.max(0, 0.7 - Math.abs(s - at("j2") - 1.15) * 7);
  const tHero = Math.max(hero + 0.15, top + 0.25);
  return <>
    <World s={s} cx={lerp(0, -60, wide)} cy={lerp(DEPTH - 330, -120, camUp) - wide * 120} z={lerp(lerp(1.05, 0.9, camUp), 0.8, wide)} dawn={dawn} light={lerp(0.12, 0.9, dawn)} sun={ramp(s, top - 1.4, top + 2.4)}>
      {Array.from({ length: N - 1 }, (_, j) => { const [lx, ly] = ledge(j + 1), k = ramp(s, go + (j + 0.1) * hop, go + (j + 0.45) * hop, Easing.out(Easing.back(1.8))), sd = lx > 0 ? 1 : -1;
        return k > 0 ? <g key={j} transform={`translate(${sd * (HALF + 40)} ${ly}) scale(${k} 1)`}><rect x={sd > 0 ? -320 : 0} y={0} width={320} height={38} rx={14} fill={ORANGE} stroke={INK} strokeWidth={9} /></g> : null; })}
      {stormy > 0.02 && <Rain s={s} x={-390} y={-200} w={780} h={DEPTH + 195} n={90} o={0.65 * stormy} />}
      <Actor s={s} x={x} y={y} k={0.85} shadow={!climbing} pose={climbing ? jp : undefined} beats={[
        { t: 0, pose: "tired", face: "sad", f: 1 }, { t: at("j2") + 0.9, pose: "scared", face: "scared" }, { t: end("j2") - 0.5, pose: "sad", face: "worried" },
        { t: at("j3") - 0.25, pose: "stand", face: "thinking", look: [0, -8] }, { t: at("j3") + 0.2, pose: "fistPump", face: "determined", emote: null },
        ...Array.from({ length: N }, (_, j) => ({ t: go + j * hop, f: (ledge(j + 1)[0] > ledge(j)[0] ? 1 : -1) as 1 | -1, face: "determined" as const })),
        { t: top, pose: "land", f: 1, face: "joy" }, { t: top + 0.3, pose: "cheer", face: "joy" }, { t: top + 2.1, pose: "proud", face: "happy", f: 1, look: [8, -4] }]} />
    </World>
    <div style={{ position: "absolute", inset: 0, background: "#eef2ff", opacity: Math.min(0.8, flash) }} />
    <Vignette o={0.45 * (1 - dawn * 0.7)} />
    <Slam s={s} t={tHero} y={250} x={730} size={194} soft>ជម្រើសរបស់អ្នក</Slam>
    <Slam s={s} t={tHero + 0.6} y={445} x={730} size={100} color={GOLD} soft>ខ្លួនឯងផ្ទាល់</Slam>
    <div style={{ position: "absolute", inset: 0, background: PAPER, opacity: ramp(s, dur - 0.7, dur) }} />
  </>;
};
