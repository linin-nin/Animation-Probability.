import React from "react";
import { interpolate } from "remotion";
import type { Insert, PhonePost, Story } from "./types";
import { INK, LINE, Layout, PAPER, ACCENT, FONT } from "../stickman/theme";
import { HAND_FONT } from "../stickman/font";
import { Backdrop } from "../world/backgrounds";
import { Stickman } from "../stickman/Stickman";
import { poseAt } from "../stickman/poses";
import { Design, designOf, accentHex } from "../stickman/cast";
import { smooth } from "../stickman/rig";

// ─────────────────────────────────────────────────────────────────────────────
//  Inserts: full-frame close-ups (a phone screen, a notebook page, an alarm clock).
//  They are drawn in SCREEN space, sized from the frame, so they work in 9:16 and 16:9.
//  Same ink + paper rules as the stage: ink outlines at character weight, one bright accent.
// ─────────────────────────────────────────────────────────────────────────────
const ink = (w = LINE) => ({ stroke: INK, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });
const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

/**
 * The world behind a close-up: the scene's set, zoomed in and washed out so it reads as
 * out of focus. (No SVG blur filter: a big feGaussianBlur glitches in headless Chrome renders.)
 */
const BlurredSet: React.FC<{ L: Layout; place?: string; time?: "day" | "sunset" | "night"; frame: number; dim?: number }> = ({ L, place, time, dim = 0.25 }) => (
  <g>
    <g transform={`translate(${L.W / 2} ${L.H / 2}) scale(1.6) translate(${-L.W / 2} ${-L.H / 2})`}><Backdrop L={L} frame={0} spec={{ place, time }} /></g>
    <rect width={L.W} height={L.H} fill={PAPER} opacity={0.45} />
    <rect width={L.W} height={L.H} fill={INK} opacity={dim} />
  </g>
);

// ── Phone feed ───────────────────────────────────────────────────────────────
const buffGuy: Design = { id: "post1", name: "", accent: "yellow", accessory: "none", hair: "flat", scale: 1, buff: true };
const winner: Design = { id: "post2", name: "", accent: "violet", accessory: "tie", hair: "spikes", scale: 1 };
const traveler: Design = { id: "post3", name: "", accent: "teal", accessory: "cap", hair: "none", scale: 1 };

const PostArt: React.FC<{ art: PhonePost["art"]; w: number; h: number; frame: number }> = ({ art, w, h, frame }) => {
  const G = h * 0.86, s = h / 820;
  const fig = (d: Design, pose: string, x: number, hold?: any, expr: any = "happy") => (
    <Stickman design={d} pose={poseAt(pose, frame)} facing={1} x={x} y={G} scale={s} expr={expr} frame={frame} hold={hold} />
  );
  switch (art) {
    case "house": return <g>
      <rect width={w} height={h} fill="#cfe5ee" /><circle cx={w * 0.82} cy={h * 0.18} r={h * 0.09} fill="#ffe7a3" />
      <g transform={`translate(${w * 0.5} ${G})`}>
        <rect x={-w * 0.46} y={-h * 0.5} width={w * 0.92} height={h * 0.5} fill="#f6f1e6" stroke={INK} strokeWidth={5} />
        <path d={`M ${-w * 0.5} ${-h * 0.5} L 0 ${-h * 0.72} L ${w * 0.5} ${-h * 0.5} Z`} fill="#c9b79f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {[-0.36, -0.18, 0.18, 0.36].map((k) => <rect key={k} x={w * k - 9} y={-h * 0.48} width={18} height={h * 0.48} fill="#fffdf7" stroke={INK} strokeWidth={4} />)}
        {[-0.27, 0.27].map((k) => <rect key={k} x={w * k - 26} y={-h * 0.42} width={52} height={60} fill="#9ee6ff" stroke={INK} strokeWidth={4} />)}
        <rect x={-30} y={-h * 0.26} width={60} height={h * 0.26} fill="#b8987a" stroke={INK} strokeWidth={4} />
      </g>
      <rect x={0} y={G} width={w} height={h - G} fill="#bcd8a8" />
      <ellipse cx={w * 0.8} cy={G + (h - G) * 0.5} rx={w * 0.16} ry={(h - G) * 0.3} fill="#7fd0f0" />
      {fig(buffGuy, "proud", w * 0.34, undefined, "smug")}
    </g>;
    case "trophy": return <g>
      <rect width={w} height={h} fill="#3a3d55" />
      <path d={`M ${w * 0.42} 0 L ${w * 0.18} ${G} L ${w * 0.82} ${G} L ${w * 0.58} 0 Z`} fill="#f3eee4" opacity={0.18} />
      <rect x={0} y={G} width={w} height={h - G} fill="#2f3247" />
      <rect x={w * 0.3} y={G - h * 0.08} width={w * 0.4} height={h * 0.08} fill="#ffc23c" stroke={INK} strokeWidth={5} />
      <text x={w * 0.5} y={G - h * 0.022} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={h * 0.05} fill={INK}>1st</text>
      <g transform={`translate(0 ${-h * 0.08})`}>{fig(winner, "trophyUp", w * 0.5, "trophy", "joy")}</g>
      {Array.from({ length: 26 }, (_, i) => { const x = (i * 97) % w, y = ((i * 53 + frame * (3 + (i % 3))) % (h * 0.8)); return <rect key={i} x={x} y={y} width={12} height={20} rx={3} fill={["#ff6a3d", "#ffc23c", "#17b3a3", "#ff5c8a"][i % 4]} transform={`rotate(${i * 40 + frame * 4} ${x} ${y})`} />; })}
    </g>;
    case "travel": return <g>
      <rect width={w} height={h} fill="#ffd9b8" /><circle cx={w * 0.5} cy={G - h * 0.1} r={h * 0.3} fill="#ffe9cf" />
      <path d={`M ${w * 0.04} ${G} L ${w * 0.2} ${G - h * 0.3} L ${w * 0.36} ${G} Z`} fill="#e4b77f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M ${w * 0.3} ${G} L ${w * 0.42} ${G - h * 0.22} L ${w * 0.54} ${G} Z`} fill="#d9a86e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <g transform={`translate(${w * 0.84} ${G})`} stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round">
        <path d={`M ${-w * 0.09} 0 L 0 ${-h * 0.58} L ${w * 0.09} 0 M ${-w * 0.06} ${-h * 0.2} L ${w * 0.06} ${-h * 0.2} M ${-w * 0.035} ${-h * 0.38} L ${w * 0.035} ${-h * 0.38}`} /></g>
      <g transform={`translate(${w * 0.2 + (frame * 3) % (w * 0.5)} ${h * 0.16}) rotate(-8)`}><path d="M -50 0 L 50 0 M 10 0 L -10 -34 M 10 0 L -10 34 M -44 0 L -54 -16" {...ink(9)} /></g>
      <rect x={0} y={G} width={w} height={h - G} fill="#e9c79a" />
      {fig(traveler, "wave", w * 0.62, "suitcase", "joy")}
    </g>;
    case "food": return <g><rect width={w} height={h} fill="#f6e1e8" /><circle cx={w / 2} cy={h / 2} r={h * 0.3} fill="#fffdf7" stroke={INK} strokeWidth={5} /></g>;
    case "cat": return <g><rect width={w} height={h} fill="#e7e3f2" /></g>;
  }
};

const PhoneInsert: React.FC<{ L: Layout; ins: Extract<Insert, { kind: "phone" }>; frame: number; fps: number }> = ({ L, ins, frame, fps }) => {
  const ph = Math.min(L.H * 0.94, L.W * 0.9 * 2), pw = ph * 0.52, cx = L.W / 2, cy = L.H / 2 + L.H * 0.04;
  const sx = cx - pw / 2 + 26, sy = cy - ph / 2 + 26, sw = pw - 52, sh = ph - 52;
  const cardH = sh * 0.78, gap = 26, step = cardH + gap;
  const scrolls = ins.scroll ?? [];
  let off = 0, swipe = 0;
  scrolls.forEach((t) => { const k = (frame - t * fps) / (0.45 * fps); off += ease(k) * step; if (k > -0.3 && k < 1.1) swipe = Math.max(swipe, Math.sin(Math.min(1, Math.max(0, (k + 0.3) / 1.4)) * Math.PI)); });
  const top = sy + 96 - off;
  const enter = ease(frame / 8);
  return (
    <g>
      <BlurredSet L={L} place={ins.place ?? "bedroom"} time={ins.time} frame={frame} dim={0.35} />
      <g transform={`translate(${cx} ${cy + (1 - enter) * L.H * 0.4}) rotate(-1.5) translate(${-cx} ${-cy})`}>
        <rect x={cx - pw / 2 + 18} y={cy - ph / 2 + 22} width={pw} height={ph} rx={64} fill={INK} opacity={0.3} />
        <rect x={cx - pw / 2} y={cy - ph / 2} width={pw} height={ph} rx={64} fill="#2b2935" {...ink()} />
        <defs><clipPath id="phoneScreen"><rect x={sx} y={sy} width={sw} height={sh} rx={44} /></clipPath></defs>
        <g clipPath="url(#phoneScreen)">
          <rect x={sx} y={sy} width={sw} height={sh} fill="#fbfaf6" />
          {ins.posts.map((p, i) => {
            const y = top + i * step; if (y > sy + sh || y + cardH < sy) return null;
            const iw = sw - 40, ih = cardH - 190;
            return <g key={i} transform={`translate(${sx + 20} ${y})`}>
              <circle cx={34} cy={34} r={28} fill="#fffdf7" {...ink(6)} /><circle cx={26} cy={30} r={4} fill={INK} /><circle cx={42} cy={30} r={4} fill={INK} />
              <text x={76} y={46} fontFamily={FONT} fontWeight={900} fontSize={30} fill={INK}>{p.user ?? "success.daily"}</text>
              <text x={iw} y={46} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#2f8be0">Follow</text>
              <g transform="translate(0 78)"><defs><clipPath id={`post${i}`}><rect width={iw} height={ih} rx={18} /></clipPath></defs>
                <g clipPath={`url(#post${i})`}><PostArt art={p.art} w={iw} h={ih} frame={frame} /></g>
                <rect width={iw} height={ih} rx={18} fill="none" {...ink(6)} /></g>
              <g transform={`translate(4 ${78 + ih + 22})`}>
                <path d="M 22 40 C -8 18 2 -4 22 8 C 42 -4 52 18 22 40 Z" fill="#ff4d6d" {...ink(5)} />
                <text x={62} y={34} fontFamily={FONT} fontWeight={900} fontSize={28} fill={INK}>{p.likes ?? "98.2k"}</text>
                <text x={0} y={80} fontFamily={FONT} fontWeight={700} fontSize={26} fill="#4b4858">{p.caption ?? ""}</text>
              </g>
            </g>;
          })}
          <rect x={sx} y={sy} width={sw} height={86} fill="#fbfaf6" />
          <text x={sx + 46} y={sy + 58} fontFamily={FONT} fontWeight={900} fontSize={28} fill={INK}>7:02</text>
          <rect x={sx + sw - 100} y={sy + 36} width={52} height={24} rx={6} fill="none" {...ink(4)} /><rect x={sx + sw - 96} y={sy + 40} width={30} height={16} rx={3} fill="#5bbf4a" />
          <rect x={cx - 70} y={sy + 22} width={140} height={34} rx={17} fill="#2b2935" />
        </g>
        {/* thumb: swipes up at every scroll */}
        <g transform={`translate(${cx + pw * 0.18} ${cy + ph * 0.36 - swipe * ph * 0.22})`}>
          <path d={`M 0 0 L ${pw * 0.5} ${ph * 0.45}`} {...ink(LINE * 2.2)} fill="none" />
          <ellipse cx={0} cy={0} rx={30} ry={42} fill="#fffdf7" {...ink(LINE * 0.8)} transform="rotate(-30)" />
        </g>
      </g>
    </g>
  );
};

// ── Notebook page ────────────────────────────────────────────────────────────
const NotebookInsert: React.FC<{ L: Layout; ins: Extract<Insert, { kind: "notebook" }>; frame: number; fps: number; accent: string }> = ({ L, ins, frame, fps, accent }) => {
  const land = L.format === "landscape";
  const pw = land ? L.W * 0.62 : L.W * 0.9, ph = land ? L.H * 1.05 : L.H * 0.62;
  const px = (L.W - pw) / 2, py = land ? L.H * 0.04 : (L.H - ph) / 2;
  const fs = ins.size ?? (land ? 76 : 60), lh = fs * 1.45, cw = fs * 0.48;
  const x0 = ins.center ? px + pw * 0.2 : px + pw * 0.16, y0 = ins.center ? py + ph * 0.42 : py + (ins.title ? lh * 2.3 : lh * 1.6);
  const perChar = 0.05;
  let pen: [number, number] | null = null;
  const reveal = (text: string, t: number, x: number, y: number) => {
    const k = (frame / fps - t) / Math.max(0.2, text.length * perChar);
    if (k <= 0) return 0;
    if (k < 1) pen = [x + text.length * cw * k, y];
    return Math.min(1, k);
  };
  const titleK = ins.title ? reveal(ins.title, (ins.items[0]?.t ?? 0.4) - ins.title.length * perChar - 0.25, x0, py + lh * 1.25) : 0;
  const sk = ins.star === undefined ? -1 : (frame / fps - ins.star) / 0.7;
  const starR = land ? 105 : 85, scx = px + pw * 0.9, scy = y0 + lh * 2.4;
  const star = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? starR * 0.45 : starR; return `${i ? "L" : "M"} ${scx + Math.cos(a) * r} ${scy + Math.sin(a) * r}`; }).join(" ") + " Z";
  if (sk > 0 && sk < 1) { const i = Math.min(9, Math.floor(sk * 10)); const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? starR * 0.45 : starR; pen = [scx + Math.cos(a) * r, scy + Math.sin(a) * r]; }
  return (
    <g>
      <rect width={L.W} height={L.H} fill="#c4a88a" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M 0 ${i * 90 + 30} Q ${L.W / 2} ${i * 90 + 50} ${L.W} ${i * 90 + 20}`} stroke="#b8987a" strokeWidth={6} fill="none" />)}
      <g transform={`rotate(-1.5 ${L.W / 2} ${L.H / 2})`}>
        <rect x={px + 18} y={py + 22} width={pw} height={ph} rx={18} fill={INK} opacity={0.25} />
        <rect x={px} y={py} width={pw} height={ph} rx={18} fill="#fffdf7" {...ink(LINE * 0.7)} />
        {Array.from({ length: Math.floor(ph / lh) }, (_, i) => <path key={i} d={`M ${px + 20} ${py + lh * (i + 1.35)} L ${px + pw - 20} ${py + lh * (i + 1.35)}`} stroke="#bcd0ea" strokeWidth={4} />)}
        <path d={`M ${px + pw * 0.12} ${py + 10} L ${px + pw * 0.12} ${py + ph - 10}`} stroke="#f4a3a3" strokeWidth={5} />
        {ins.title && <g><defs><clipPath id="nbTitle"><rect x={x0 - 20} y={py} width={titleK >= 1 ? pw : 20 + ins.title.length * cw * 1.1 * titleK} height={lh * 2} /></clipPath></defs>
          <text clipPath="url(#nbTitle)" x={x0} y={py + lh * 1.2} fontFamily={HAND_FONT} fontWeight={700} fontSize={fs * 1.1} fill={INK}>{ins.title}</text></g>}
        {ins.items.map((it, i) => {
          const y = y0 + i * lh, k = reveal(it.text, it.t, x0 + cw * 1.2, y);
          const ck = it.check !== undefined ? ease((frame / fps - it.check) / 0.25) : 0;
          const stk = it.strike !== undefined ? ease((frame / fps - it.strike) / 0.35) : 0;
          if (k <= 0) return null;
          return <g key={i}>
            <defs><clipPath id={`nb${i}`}><rect x={x0 - 30} y={y - fs} width={k >= 1 ? pw : 30 + (it.text.length + 1.5) * cw * 1.05 * k} height={fs * 1.4} /></clipPath></defs>
            <g clipPath={`url(#nb${i})`}>
              {!ins.center && <text x={x0} y={y} fontFamily={HAND_FONT} fontWeight={700} fontSize={fs} fill={INK}>•</text>}
              <text x={x0 + cw * 1.2} y={y} fontFamily={HAND_FONT} fontWeight={700} fontSize={fs} fill={INK}>{it.text}</text>
            </g>
            {ck > 0 && <path d={`M ${x0 - 70} ${y - fs * 0.35} l 22 24 l 44 -54`} fill="none" stroke="#5bbf4a" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={140} strokeDashoffset={140 * (1 - ck)} />}
            {stk > 0 && <path d={`M ${x0 - 10} ${y - fs * 0.3} L ${x0 - 10 + (it.text.length + 1.5) * cw * stk} ${y - fs * 0.34}`} stroke="#e0434b" strokeWidth={10} strokeLinecap="round" />}
          </g>;
        })}
        {sk > 0 && <path d={star} fill={sk > 1 ? accent : "none"} fillOpacity={interpolate(sk, [1, 1.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} {...ink(LINE * 0.9)} strokeDasharray={starR * 9} strokeDashoffset={starR * 9 * (1 - Math.min(1, sk))} />}
        {sk > 1.2 && sk < 3 && [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * Math.PI * 2, d = starR * (1.25 + 0.3 * ease(sk - 1.2)); return <path key={i} d={`M ${scx + Math.cos(a) * d} ${scy + Math.sin(a) * d} l ${Math.cos(a) * 26} ${Math.sin(a) * 26}`} {...ink(8)} opacity={1 - (sk - 1.2) / 1.8} />; })}
      </g>
      {/* the pen and the writing hand follow the tip of whatever is being written */}
      {(() => { const p = pen ?? [x0 + pw * 0.5, y0 + ins.items.length * lh]; const [x, y] = p; const wob = pen ? Math.sin(frame * 1.7) * 5 : 0; return (
        <g transform={`translate(${x} ${y + wob}) rotate(-35)`}>
          <path d={`M 40 -10 L ${L.W * 0.5} 40`} {...ink(LINE * 2.2)} fill="none" />
          <rect x={-6} y={-12} width={150} height={24} rx={8} fill={accent} {...ink(6)} /><path d="M -6 -12 L -30 0 L -6 12 Z" fill="#f3d9b1" {...ink(5)} />
          <circle cx={60} cy={18} r={22} fill="#fffdf7" {...ink(LINE * 0.7)} />
        </g>); })()}
    </g>
  );
};

// ── Alarm clock ──────────────────────────────────────────────────────────────
const AlarmInsert: React.FC<{ L: Layout; ins: Extract<Insert, { kind: "alarm" }>; frame: number; fps: number }> = ({ L, ins, frame, fps }) => {
  const t = frame / fps, ringing = t >= ins.ring[0] && t < ins.ring[1];
  const slapK = ins.slap !== undefined ? (t - ins.slap) / 0.18 : -1;
  const cx = L.W / 2, cy = L.H * 0.52, R = Math.min(L.W, L.H) * 0.27;
  const [hh, mm] = ((ins.time ?? "7:00").match(/(\d+):(\d+)/)?.slice(1).map(Number) ?? [7, 0]) as [number, number];
  const rot = ringing ? Math.sin(frame * 2.3) * 8 : 0, hop = ringing ? Math.abs(Math.sin(frame * 1.15)) * 18 : 0;
  const squash = slapK > 0.8 && slapK < 2.5 ? 0.86 + 0.14 * smooth((slapK - 0.8) / 1.7) : 1;
  // the arm swings down from the top-left and lands on the bell button
  const armK = slapK < 0 ? 0 : ease(Math.min(1, slapK));
  const hx = cx + interpolate(armK, [0, 1], [-L.W * 0.4, 0]), hy = cy - R * 1.45 + interpolate(armK, [0, 1], [-L.H * 0.5, 0]) + (1 - squash) * R;
  return (
    <g>
      <BlurredSet L={L} place={ins.place ?? "bedroom"} frame={frame} dim={0.12} />
      <rect x={0} y={cy + R * 1.05} width={L.W} height={L.H} fill="#cdb08f" /><path d={`M 0 ${cy + R * 1.05} L ${L.W} ${cy + R * 1.05}`} {...ink(LINE * 0.8)} />
      <g transform={`translate(${cx} ${cy + R * 1.05 - hop}) rotate(${rot}) scale(${1 / squash * 0.98 + 0.02} ${squash}) translate(${-cx} ${-(cy + R * 1.05)})`}>
        <circle cx={cx - R * 0.62} cy={cy - R * 0.92} r={R * 0.34} fill="#ff5c8a" {...ink()} /><circle cx={cx + R * 0.62} cy={cy - R * 0.92} r={R * 0.34} fill="#ff5c8a" {...ink()} />
        <path d={`M ${cx} ${cy - R} L ${cx} ${cy - R * 1.32}`} {...ink()} /><rect x={cx - R * 0.22} y={cy - R * 1.42} width={R * 0.44} height={R * 0.14} rx={8} fill={INK} />
        <path d={`M ${cx - R * 0.6} ${cy + R * 0.8} L ${cx - R * 0.78} ${cy + R * 1.05} M ${cx + R * 0.6} ${cy + R * 0.8} L ${cx + R * 0.78} ${cy + R * 1.05}`} {...ink(LINE * 1.2)} />
        <circle cx={cx} cy={cy} r={R} fill="#fffdf7" {...ink(LINE * 1.2)} />
        {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <path key={i} d={`M ${cx + Math.sin(a) * R * 0.8} ${cy - Math.cos(a) * R * 0.8} L ${cx + Math.sin(a) * R * 0.88} ${cy - Math.cos(a) * R * 0.88}`} {...ink(LINE * 0.6)} />; })}
        <path d={`M ${cx} ${cy} L ${cx + Math.sin(((hh % 12) + mm / 60) / 12 * Math.PI * 2) * R * 0.45} ${cy - Math.cos(((hh % 12) + mm / 60) / 12 * Math.PI * 2) * R * 0.45}`} {...ink(LINE)} />
        <path d={`M ${cx} ${cy} L ${cx + Math.sin(mm / 60 * Math.PI * 2) * R * 0.68} ${cy - Math.cos(mm / 60 * Math.PI * 2) * R * 0.68}`} {...ink(LINE * 0.7)} />
        <circle cx={cx} cy={cy} r={12} fill="#ff6a3d" />
        <text x={cx} y={cy + R * 0.64} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={R * 0.14} fill="#9a96a3">{ins.time ?? "7:00"}</text>
      </g>
      {ringing && [0, 1, 2].map((i) => { const k = (frame * 0.1 + i / 3) % 1; return <g key={i} opacity={1 - k} {...ink(LINE * 0.8)} fill="none">
        <path d={`M ${cx - R * (1.25 + 0.4 * k)} ${cy - R * 0.5} q ${-R * 0.2} ${R * 0.5} 0 ${R}`} /><path d={`M ${cx + R * (1.25 + 0.4 * k)} ${cy - R * 0.5} q ${R * 0.2} ${R * 0.5} 0 ${R}`} /></g>; })}
      {ringing && <text x={cx + R * 1.5} y={cy - R * 1.1} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={R * 0.36} fill="#ff6a3d" stroke={INK} strokeWidth={8} paintOrder="stroke" transform={`rotate(${12 + Math.sin(frame) * 4} ${cx + R * 1.5} ${cy - R * 1.1})`}>RING!</text>}
      {slapK > 0 && <g>
        <path d={`M ${hx - L.W * 0.6} ${hy - L.H * 0.4} L ${hx - 20} ${hy - 30}`} {...ink(LINE * 2.4)} fill="none" />
        <ellipse cx={hx} cy={hy} rx={58} ry={40} fill="#fffdf7" {...ink(LINE * 0.9)} />
      </g>}
      {slapK > 0.8 && slapK < 3 && [0, 1, 2, 3, 4].map((i) => { const a = -Math.PI * (0.15 + i * 0.175), d = R * (0.5 + 0.25 * ease((slapK - 0.8) / 1.5)); return <path key={i} d={`M ${cx + Math.cos(a) * d} ${cy - R * 1.4 + Math.sin(a) * d} l ${Math.cos(a) * 30} ${Math.sin(a) * 30}`} {...ink(9)} opacity={1 - (slapK - 0.8) / 2.2} />; })}
      {slapK > 3 && [0, 1, 2].map((i) => { const k = ((frame / fps - ins.slap! - 0.6) * 0.6 + i * 0.33) % 1; return <text key={i} x={cx - L.W * 0.22 + k * 80 + i * 30} y={cy - R * 1.3 - k * 160} fontFamily={FONT} fontWeight={900} fontSize={60 + i * 14} fill={INK} opacity={Math.sin(k * Math.PI)}>z</text>; })}
    </g>
  );
};

// ── Wall calendar: X marks fill from `from` to `to` between marks[0] and marks[1] seconds ──
const CalendarInsert: React.FC<{ L: Layout; ins: Extract<Insert, { kind: "calendar" }>; frame: number; fps: number }> = ({ L, ins, frame, fps }) => {
  const t = frame / fps, months = ins.months ?? 1;
  const k = Math.min(1, Math.max(0, (t - ins.marks[0]) / Math.max(0.01, ins.marks[1] - ins.marks[0])));
  const exact = ins.from + (ins.to - ins.from) * k, n = Math.floor(exact + 1e-6), part = exact - n;
  const cols = months === 1 ? 1 : Math.min(4, months), rows = Math.ceil(months / cols);
  const big = months === 1;
  const pw = big ? Math.min(L.W * 0.56, L.H * 0.95) : (L.W * 0.9) / cols - 24, ph = big ? pw * 0.92 : pw * 0.92;
  const gx = (L.W - cols * (pw + 24) + 24) / 2, gy = big ? (L.H - ph) / 2 + 20 : (L.H - rows * (ph + 24) + 24) / 2 + (L.format === "landscape" ? 40 : 0);
  let tip: [number, number] | null = null;
  const pages = Array.from({ length: months }, (_, m) => {
    const x = gx + (m % cols) * (pw + 24), y = gy + Math.floor(m / cols) * (ph + 24), head = ph * 0.17, cell = (pw - 40) / 7;
    return <g key={m}>
      <rect x={x + 10} y={y + 14} width={pw} height={ph} rx={14} fill={INK} opacity={0.2} />
      <rect x={x} y={y} width={pw} height={ph} rx={14} fill="#fffdf7" {...ink(big ? LINE * 0.7 : 6)} />
      <rect x={x} y={y} width={pw} height={head} rx={14} fill="#e0434b" {...ink(big ? LINE * 0.7 : 6)} />
      <text x={x + pw / 2} y={y + head * 0.72} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={head * 0.62} fill="#fffdf7">{big ? (ins.title ?? "MY HABITS") : `MONTH ${m + 1}`}</text>
      {Array.from({ length: 35 }, (_, i) => {
        const day = m * 35 + i + 1, cx = x + 20 + cell * ((i % 7) + 0.5), cy = y + head + 14 + cell * (Math.floor(i / 7) + 0.5);
        const kk = day <= n ? 1 : day === n + 1 ? part : 0;
        if (kk > 0 && kk < 1) tip = [cx + cell * 0.32 * (kk * 2 - 1), cy + cell * 0.32];
        const r = cell * 0.32, sw = big ? 10 : 5;
        return <g key={i}>
          <rect x={cx - cell * 0.45} y={cy - cell * 0.45} width={cell * 0.9} height={cell * 0.9} rx={6} fill="none" stroke="#e3dccd" strokeWidth={big ? 4 : 2} />
          {big && <text x={cx - cell * 0.36} y={cy - cell * 0.18} fontFamily={FONT} fontWeight={800} fontSize={cell * 0.2} fill="#b8ad98">{day}</text>}
          {kk > 0 && <path d={`M ${cx - r} ${cy - r} L ${cx - r + 2 * r * Math.min(1, kk * 2)} ${cy - r + 2 * r * Math.min(1, kk * 2)}`} stroke="#e0434b" strokeWidth={sw} strokeLinecap="round" />}
          {kk > 0.5 && <path d={`M ${cx + r} ${cy - r} L ${cx + r - 2 * r * Math.min(1, (kk - 0.5) * 2)} ${cy - r + 2 * r * Math.min(1, (kk - 0.5) * 2)}`} stroke="#e0434b" strokeWidth={sw} strokeLinecap="round" />}
        </g>;
      })}
    </g>;
  });
  return (
    <g>
      <BlurredSet L={L} place={ins.place ?? "room"} frame={frame} dim={0.1} />
      {pages}
      {!big && <text x={L.W / 2} y={gy - 30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={70} fill="#fffdf7" stroke={INK} strokeWidth={14} paintOrder="stroke">{`${n} DAYS`}</text>}
      {big && tip && (() => { const [x, y] = tip as [number, number]; return <g transform={`translate(${x} ${y}) rotate(-35)`}>
        <path d={`M 40 -10 L ${L.W * 0.5} 40`} {...ink(LINE * 2.2)} fill="none" />
        <rect x={-6} y={-14} width={150} height={28} rx={8} fill="#e0434b" {...ink(6)} /><path d="M -6 -14 L -30 0 L -6 14 Z" fill="#f3d9b1" {...ink(5)} />
        <circle cx={60} cy={20} r={22} fill="#fffdf7" {...ink(LINE * 0.7)} /></g>; })()}
    </g>
  );
};

// ── Before / after photos ──
const CompareInsert: React.FC<{ L: Layout; ins: Extract<Insert, { kind: "compare" }>; frame: number; fps: number; designs: Record<string, Design> }> = ({ L, ins, frame, fps, designs }) => {
  const pw = L.format === "landscape" ? L.W * 0.3 : L.W * 0.7, ph = pw * 1.18;
  const photo = (side: { id: string; label: string; pose?: string; face?: string }, cx: number, cy: number, rot: number, k: number) => {
    const d = designs[side.id] ?? designOf({ id: side.id }), iw = pw - 50, ih = ph - 150, sc = ih / 760;
    return <g transform={`translate(${cx} ${cy + (1 - k) * L.H}) rotate(${rot})`} opacity={k > 0 ? 1 : 0}>
      <rect x={-pw / 2 + 12} y={-ph / 2 + 16} width={pw} height={ph} rx={8} fill={INK} opacity={0.25} />
      <rect x={-pw / 2} y={-ph / 2} width={pw} height={ph} rx={8} fill="#fffdf7" {...ink(LINE * 0.6)} />
      <rect x={-iw / 2} y={-ph / 2 + 25} width={iw} height={ih} fill="#e4dccd" {...ink(6)} />
      <rect x={-iw / 2} y={-ph / 2 + 25 + ih * 0.8} width={iw} height={ih * 0.2} fill="#d7ccb8" />
      <Stickman design={d} pose={poseAt(side.pose ?? "stand", frame)} facing={1} x={0} y={-ph / 2 + 25 + ih * 0.86} scale={sc} expr={(side.face ?? "neutral") as any} frame={frame} />
      <text x={0} y={ph / 2 - 40} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={pw * 0.13} fill={INK}>{side.label}</text>
    </g>;
  };
  const kl = ease(frame / 10), kr = ease((frame / fps - (ins.reveal ?? 1)) * 3);
  const land = L.format === "landscape";
  return <g>
    <BlurredSet L={L} place="room" frame={frame} dim={0.15} />
    {photo(ins.left, land ? L.W * 0.33 : L.W / 2, land ? L.H / 2 : L.H * 0.3, -5, kl)}
    {photo(ins.right, land ? L.W * 0.67 : L.W / 2, land ? L.H / 2 : L.H * 0.7, 4, kr)}
  </g>;
};

// ── End titles ──
const TitleInsert: React.FC<{ L: Layout; ins: Extract<Insert, { kind: "title" }>; frame: number; fps: number }> = ({ L, ins, frame, fps }) => {
  const t = frame / fps, fs = L.format === "landscape" ? 150 : 120, n = ins.lines.length;
  const fade = ins.fadeOut !== undefined ? Math.min(1, Math.max(0, (t - ins.fadeOut) / 1.2)) : 0;
  return <g>
    <rect width={L.W} height={L.H} fill={ins.bg ?? INK} />
    {ins.lines.map((ln, i) => {
      const age = (t - ln.t) * fps; if (age < 0) return null;
      const s = age < 5 ? (age / 5) * 1.15 : age < 9 ? 1.15 - ((age - 5) / 4) * 0.15 : 1;
      const y = L.H / 2 + (i - (n - 1) / 2) * fs * 1.25 + fs * 0.35;
      return <text key={i} x={L.W / 2} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} fill={i === n - 1 ? "#ff6a3d" : "#fffdf7"}
        transform={`translate(${L.W / 2} ${y - fs * 0.35}) scale(${s}) translate(${-L.W / 2} ${-(y - fs * 0.35)})`}>{ln.text}</text>;
    })}
    <rect width={L.W} height={L.H} fill="#000" opacity={fade} />
  </g>;
};

export const InsertView: React.FC<{ L: Layout; insert: Insert; frame: number; fps: number; story: Story; designs: Record<string, Design> }> = ({ L, insert, frame, fps, story, designs }) => {
  const hero = designs[story.characters[0]?.id] ?? designOf({ id: "pip" });
  switch (insert.kind) {
    case "phone": return <PhoneInsert L={L} ins={insert} frame={frame} fps={fps} />;
    case "notebook": return <NotebookInsert L={L} ins={insert} frame={frame} fps={fps} accent={accentHex(hero.accent)} />;
    case "alarm": return <AlarmInsert L={L} ins={insert} frame={frame} fps={fps} />;
    case "calendar": return <CalendarInsert L={L} ins={insert} frame={frame} fps={fps} />;
    case "compare": return <CompareInsert L={L} ins={insert} frame={frame} fps={fps} designs={designs} />;
    case "title": return <TitleInsert L={L} ins={insert} frame={frame} fps={fps} />;
  }
};

/** Imagination frame: puffy cloud border, pastel wash and drifting sparkles over the stage. */
export const FantasyFrame: React.FC<{ L: Layout; frame: number }> = ({ L, frame }) => {
  const n = 34, per = 2 * (L.W + L.H) / n;
  const pts = Array.from({ length: n }, (_, i) => {
    let d = i * per; const r = (70 + ((i * 37) % 50)) * (L.W / 1920) + Math.sin(frame * 0.06 + i) * 8;
    if (d < L.W) return [d, 0, r]; d -= L.W; if (d < L.H) return [L.W, d, r]; d -= L.H; if (d < L.W) return [L.W - d, L.H, r]; d -= L.W; return [0, L.H - d, r];
  });
  return (
    <g pointerEvents="none">
      <defs><radialGradient id="fantasyWash" cx="50%" cy="50%" r="70%"><stop offset="55%" stopColor="#ffffff" stopOpacity={0} /><stop offset="100%" stopColor="#f7d6ee" stopOpacity={0.85} /></radialGradient></defs>
      <rect width={L.W} height={L.H} fill="url(#fantasyWash)" />
      {pts.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fdf8fc" />)}
      {pts.map(([x, y, r], i) => <circle key={`o${i}`} cx={x} cy={y} r={r} fill="none" stroke="#e8c6df" strokeWidth={5} opacity={0.6} />)}
      {Array.from({ length: 14 }, (_, i) => { const x = ((i * 173) % L.W), y = (L.H - ((frame * (1.2 + (i % 3) * 0.5) + i * 120) % L.H)); return <text key={i} x={x} y={y} fontSize={26 + (i % 3) * 12} fill="#ffd36b" opacity={0.5 + 0.5 * Math.sin(frame * 0.1 + i)}>✦</text>; })}
    </g>
  );
};
