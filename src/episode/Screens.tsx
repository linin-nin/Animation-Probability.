import React from "react";
import { interpolate } from "remotion";
import type { Screen, ScreenRow, Stamp, TextOverlay } from "./types";
import { INK, FONT, POP } from "../stickman/theme";
import { easeOutBack } from "../stickman/rig";

// Close-ups of phones, laptops and paper laid over the stage. They carry everything the
// story's unseen people say: emails, bank balances, offers, posts. Ink outlines at the
// house weight, flat fills, Nunito, one bright colour per row tone.
const TONE: Record<NonNullable<ScreenRow["tone"]>, string> = { bad: "#e0565b", good: "#3fae6a", muted: "#9a96a3", hot: POP };
const money = (n: number) => (n < 0 ? "-" : "") + "$" + Math.round(Math.abs(n)).toLocaleString("en-US");
const ink = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

interface Box { W: number; H: number }
const sec = (f: number, fps: number) => f / fps;

/** Illustrations used inside screens (social post photo, close-ups). Drawn in a 400×260 box centred on 0,0. */
const Picture: React.FC<{ name: NonNullable<Screen["image"]>; f: number }> = ({ name, f }) => {
  switch (name) {
    case "car": return <g>
      <rect x={-200} y={-130} width={400} height={260} fill="#f6d9b8" /><circle cx={120} cy={-60} r={50} fill="#ffe7c4" />
      <rect x={-200} y={60} width={400} height={70} fill="#cfc9bb" />
      <g transform="translate(0 70) scale(0.42)">
        <path d="M -380 -120 Q -380 -214 -310 -214 L 290 -214 Q 380 -200 380 -120 L 380 -80 L -380 -80 Z" fill="#46405e" stroke={INK} strokeWidth={12} />
        <path d="M -230 -214 L -180 -400 L 190 -400 L 260 -214 Z" fill="#cfe3ea" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
        <path d="M 10 -400 L 30 -214" stroke="#46405e" strokeWidth={18} />
        {[-280, 270].map((x) => <g key={x}><circle cx={x} cy={-62} r={62} fill="#3a3846" stroke={INK} strokeWidth={12} /><circle cx={x} cy={-62} r={30} fill="#ffd66b" /></g>)}
      </g>
      {[[-150, -90], [150, -100], [-100, 20]].map(([x, y], i) => <text key={i} x={x} y={y} fontSize={34} textAnchor="middle" fill="#ffc23c" opacity={0.5 + 0.5 * Math.sin(f * 0.2 + i)}>✦</text>)}
    </g>;
    case "chart": return <g>
      <rect x={-200} y={-130} width={400} height={260} fill="#f4fbf5" />
      {[-80, -20, 40, 100].map((y) => <path key={y} d={`M -180 ${y} L 180 ${y}`} stroke="#dfe8e1" strokeWidth={3} />)}
      <path d="M -180 100 L -120 70 L -60 84 L 0 20 L 60 34 L 120 -40 L 180 -100" fill="none" stroke="#3fae6a" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
    </g>;
    case "wallet": return <g>
      <path d="M -170 -60 L 170 -60 L 170 110 L -170 110 Z" fill="#8a6a52" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M -170 -60 L -170 -110 L 120 -110 L 170 -60" fill="#a07e63" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <rect x={-120} y={-130} width={150} height={74} rx={6} fill="#a8d5a2" stroke={INK} strokeWidth={8} transform="rotate(-6)" />
      <rect x={-90} y={-118} width={150} height={74} rx={6} fill="#bfe3b8" stroke={INK} strokeWidth={8} transform="rotate(4)" />
      <circle cx={-15} cy={-80} r={18} fill="none" stroke="#5b9a55" strokeWidth={5} />
    </g>;
    case "shoes": return <g>
      <path d="M -170 60 Q -170 -40 -90 -50 L -40 -40 Q 40 20 150 30 Q 190 40 180 80 L -170 80 Z" fill="#b8987a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M -170 80 L 180 80" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d="M 60 40 q 20 -14 40 0 q -20 14 -40 0" fill="#f3eee4" stroke={INK} strokeWidth={6} />
      <rect x={-110} y={-20} width={60} height={46} fill="#d9c9a8" stroke={INK} strokeWidth={5} transform="rotate(-10 -80 0)" />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${-104 + k * 14} -14 l 8 34`} stroke={INK} strokeWidth={4} />)}
    </g>;
    case "watch": return <g>
      <rect x={-50} y={-130} width={100} height={260} rx={30} fill="#3a3846" stroke={INK} strokeWidth={10} />
      <circle r={90} fill="#ffd66b" stroke={INK} strokeWidth={12} /><circle r={68} fill="#fffdf7" />
      <path d={`M 0 0 L ${Math.sin(f * 0.1) * 50} ${-Math.cos(f * 0.1) * 50} M 0 0 L 30 -10`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {[0, 1, 2].map((i) => <text key={i} x={-110 + i * 110} y={-110 + (i % 2) * 220} fontSize={40} textAnchor="middle" fill="#ffc23c" opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.15 + i))}>✦</text>)}
    </g>;
    case "hotel": return <g>
      <rect x={-200} y={-130} width={400} height={260} fill="#bfe4ef" /><rect x={-200} y={50} width={400} height={80} fill="#7fc4e0" />
      <rect x={-60} y={-90} width={140} height={150} fill="#f3eee4" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((r) => [0, 1].map((k) => <rect key={`${r}${k}`} x={-40 + k * 60} y={-74 + r * 44} width={40} height={28} fill="#9ee6ff" />))}
      <path d="M -150 60 L -150 -40 M -150 -40 q -40 -10 -50 20 M -150 -40 q 40 -10 50 20 M -150 -40 q -10 -40 30 -40" stroke="#5b8a55" strokeWidth={10} fill="none" strokeLinecap="round" />
      <circle cx={150} cy={-80} r={34} fill="#ffe08a" />
    </g>;
    case "house": return <g>
      <rect x={-200} y={-130} width={400} height={260} fill="#e4efe2" />
      <path d="M -120 100 L -120 -10 L 0 -100 L 120 -10 L 120 100 Z" fill="#f3eee4" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <rect x={-20} y={30} width={44} height={70} fill="#b8987a" stroke={INK} strokeWidth={6} />
      <rect x={-90} y={0} width={44} height={40} fill="#9ee6ff" stroke={INK} strokeWidth={6} /><rect x={50} y={0} width={44} height={40} fill="#9ee6ff" stroke={INK} strokeWidth={6} />
      <rect x={-200} y={100} width={400} height={30} fill="#a8d5a2" />
    </g>;
    case "card": return <g>
      <rect x={-190} y={-110} width={380} height={220} rx={16} fill="#2b2935" stroke={INK} strokeWidth={10} />
      <rect x={-150} y={-70} width={70} height={50} rx={8} fill="#e8c76a" />
      <text x={-150} y={40} fontFamily={FONT} fontWeight={900} fontSize={34} fill="#fffdf7">FAMILY GROUP</text>
      <text x={-150} y={80} fontFamily={FONT} fontWeight={700} fontSize={24} fill="#c9c3d2">Ryan · Junior Manager</text>
    </g>;
    case "phone": return <g>
      <rect x={-90} y={-170} width={180} height={340} rx={26} fill="#2b2935" stroke={INK} strokeWidth={10} />
      <rect x={-72} y={-150} width={144} height={290} rx={10} fill="#9ee6ff" />
      <path d="M -72 -120 L -10 -40 L -40 10 L 30 60 L 10 140 M -10 -40 L 72 -80 M -40 10 L -72 30 M 30 60 L 72 70" stroke="#fffdf7" strokeWidth={5} fill="none" strokeLinejoin="round" />
    </g>;
  }
};

const Content: React.FC<{ s: Screen; cw: number; ch: number; age: number; fps: number; fs: number }> = ({ s, cw, ch, age, fps, fs }) => {
  const t = sec(age, fps);
  const rows = (s.rows ?? []).filter((r) => (r.at ?? 0) <= t);
  const rowPop = (r: ScreenRow) => Math.min(1, easeOutBack(((t - (r.at ?? 0)) * fps) / 7));
  const header = (title: string, color: string) => <g>
    <rect x={0} y={0} width={cw} height={fs * 2.1} fill={color} />
    <text x={fs * 0.8} y={fs * 1.42} fontFamily={FONT} fontWeight={900} fontSize={fs * 1.05} fill="#fffdf7">{title}</text>
  </g>;
  const list = (top: number, rowH: number, max: number, draw: (r: ScreenRow, y: number, k: number) => React.ReactNode) => {
    const shown = rows.slice(Math.max(0, rows.length - max));
    return shown.map((r, i) => { const k = rowPop(r); return <g key={`${r.text}${i}`} opacity={Math.min(1, k * 1.5)} transform={`translate(${(1 - k) * 30} 0)`}>{draw(r, top + i * rowH, k)}</g>; });
  };
  switch (s.app ?? "doc") {
    case "mail": {
      const rowH = fs * 2.9, top = fs * 2.6, max = Math.max(1, Math.floor((ch - top) / rowH));
      return <g><rect width={cw} height={ch} fill="#f6f3ee" />{header(s.title ?? "Inbox", "#5a7fd6")}
        {list(top, rowH, max, (r, y) => <g>
          <rect x={fs * 0.5} y={y} width={cw - fs} height={rowH - fs * 0.4} rx={fs * 0.4} fill="#fffdf7" stroke="#d9d4e0" strokeWidth={3} />
          <rect x={fs * 0.5} y={y} width={fs * 0.35} height={rowH - fs * 0.4} fill={TONE[r.tone ?? "muted"]} />
          <text x={fs * 1.4} y={y + fs * 1.15} fontFamily={FONT} fontWeight={800} fontSize={fs * 0.62} fill="#9a96a3">{r.sub ?? "HR Team"}</text>
          <text x={fs * 1.4} y={y + fs * 2.05} fontFamily={FONT} fontWeight={900} fontSize={fs * 0.82} fill={r.tone === "good" ? TONE.good : INK}>{r.text}</text>
        </g>)}</g>;
    }
    case "bank": {
      const b = s.balance;
      let val = b ? b.from : 0;
      if (b) {
        const a0 = b.at ?? 0.4, d0 = b.dur ?? 1.2;
        val = interpolate(t, [a0, a0 + d0], [b.from, b.to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        for (const st of b.steps ?? []) { if (t >= st.at) val = interpolate(t, [st.at, st.at + 0.8], [val, st.to], { extrapolateRight: "clamp" }); }
      }
      const rowH = fs * 1.7, top = fs * 6.6, max = Math.max(1, Math.floor((ch - top) / rowH));
      return <g><rect width={cw} height={ch} fill="#f6f3ee" />{header(s.title ?? "My Bank", "#2f9e8f")}
        <text x={fs * 0.9} y={fs * 3.4} fontFamily={FONT} fontWeight={800} fontSize={fs * 0.7} fill="#9a96a3">{b?.label ?? "Balance"}</text>
        <text x={fs * 0.9} y={fs * 5.3} fontFamily={FONT} fontWeight={900} fontSize={fs * 1.9} fill={val < 100 && b && b.to < b.from ? TONE.bad : INK}>{money(val)}</text>
        <path d={`M ${fs * 0.8} ${fs * 6} L ${cw - fs * 0.8} ${fs * 6}`} stroke="#e3dfe8" strokeWidth={3} />
        {list(top, rowH, max, (r, y) => <g>
          <text x={fs * 0.9} y={y + fs * 1.0} fontFamily={FONT} fontWeight={800} fontSize={fs * 0.8} fill={INK}>{r.text}</text>
          {r.right && <text x={cw - fs * 0.9} y={y + fs * 1.0} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={fs * 0.8} fill={TONE[r.tone ?? "bad"]}>{r.right}</text>}
        </g>)}</g>;
    }
    case "search": {
      const typed = s.typed ?? "";
      const n = Math.min(typed.length, Math.floor(Math.max(0, t - 0.3) * 16));
      const rowH = fs * 2.2, top = fs * 4.6, max = Math.max(1, Math.floor((ch - top) / rowH));
      return <g><rect width={cw} height={ch} fill="#fffdf7" />
        <rect x={fs} y={fs * 1.2} width={cw - fs * 2} height={fs * 2.1} rx={fs} fill="#f3eee4" stroke="#d9d4e0" strokeWidth={4} />
        <circle cx={fs * 2.1} cy={fs * 2.25} r={fs * 0.42} fill="none" stroke="#9a96a3" strokeWidth={5} />
        <text x={fs * 3} y={fs * 2.55} fontFamily={FONT} fontWeight={800} fontSize={fs * 0.85} fill={INK}>{typed.slice(0, n)}{n < typed.length && Math.floor(t * 4) % 2 ? "|" : ""}</text>
        {list(top, rowH, max, (r, y) => <g>
          <text x={fs * 1.2} y={y + fs * 0.9} fontFamily={FONT} fontWeight={900} fontSize={fs * 0.8} fill="#5a7fd6">{r.text}</text>
          <text x={fs * 1.2} y={y + fs * 1.7} fontFamily={FONT} fontWeight={700} fontSize={fs * 0.6} fill="#9a96a3">{r.sub ?? ""}</text>
        </g>)}</g>;
    }
    case "social": {
      const pw = cw - fs * 1.2, ph = pw * 0.65;
      const likes = Math.floor(interpolate(t, [0.5, 3], [12, 2847], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
      return <g><rect width={cw} height={ch} fill="#fffdf7" />
        <circle cx={fs * 1.4} cy={fs * 1.5} r={fs * 0.8} fill="#c7b3ff" stroke={INK} strokeWidth={4} />
        <text x={fs * 2.6} y={fs * 1.8} fontFamily={FONT} fontWeight={900} fontSize={fs * 0.8} fill={INK}>{s.who ?? "ryan"}</text>
        <g transform={`translate(${fs * 0.6} ${fs * 2.8})`}><svg width={pw} height={ph} viewBox="-200 -130 400 260" preserveAspectRatio="xMidYMid slice">{s.image && <Picture name={s.image} f={age} />}</svg></g>
        <text x={fs * 0.8} y={fs * 2.8 + ph + fs * 1.3} fontFamily={FONT} fontWeight={900} fontSize={fs * 0.9} fill={TONE.bad}>♥ <tspan fill={INK}>{likes.toLocaleString("en-US")}</tspan></text>
        {wrap(s.caption ?? "", Math.floor(cw / (fs * 0.46))).map((ln, i) => <text key={i} x={fs * 0.8} y={fs * 2.8 + ph + fs * (2.5 + i * 1.05)} fontFamily={FONT} fontWeight={800} fontSize={fs * 0.78} fill={INK}>{ln}</text>)}
      </g>;
    }
    case "invest": {
      const k = Math.min(1, Math.max(0, (t - 0.3) / 1.6));
      const gx = fs, gy = fs * 3, gw = cw - fs * 2, gh = ch * 0.5;
      const pts = [0, 0.12, 0.08, 0.3, 0.26, 0.5, 0.46, 0.72, 0.68, 0.95];
      const d = pts.map((p, i) => `${i ? "L" : "M"} ${gx + (i / (pts.length - 1)) * gw} ${gy + gh - p * gh}`).join(" ");
      const rowH = fs * 1.6, top = gy + gh + fs * 1.2, max = Math.max(1, Math.floor((ch - top) / rowH));
      return <g><rect width={cw} height={ch} fill="#f6f3ee" />{header(s.title ?? "Investments", "#3fae6a")}
        {[0.25, 0.5, 0.75].map((q) => <path key={q} d={`M ${gx} ${gy + gh * q} L ${gx + gw} ${gy + gh * q}`} stroke="#e3ece5" strokeWidth={3} />)}
        <path d={d} fill="none" stroke="#3fae6a" strokeWidth={fs * 0.3} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} />
        <text x={gx + gw} y={gy + fs * 0.4} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={fs * 1.1} fill="#3fae6a" opacity={k}>▲ {Math.round(k * (s.balance?.to ?? 18))}%</text>
        {list(top, rowH, max, (r, y) => <g>
          <text x={fs * 0.9} y={y + fs} fontFamily={FONT} fontWeight={800} fontSize={fs * 0.75} fill={INK}>{r.text}</text>
          {r.right && <text x={cw - fs * 0.9} y={y + fs} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={fs * 0.75} fill={TONE[r.tone ?? "good"]}>{r.right}</text>}
        </g>)}</g>;
    }
    case "notes": {
      const rowH = fs * 1.55, top = fs * 2.2;
      const all = s.rows ?? [];
      return <g><rect width={cw} height={ch} fill="#fffaf0" />
        {Array.from({ length: Math.floor((ch - top) / rowH) + 1 }, (_, i) => <path key={i} d={`M 0 ${top + i * rowH + fs * 0.35} L ${cw} ${top + i * rowH + fs * 0.35}`} stroke="#d6e4ef" strokeWidth={3} />)}
        <path d={`M ${fs * 1.6} 0 L ${fs * 1.6} ${ch}`} stroke="#f2b8b8" strokeWidth={4} />
        {s.title && <text x={fs * 2.2} y={fs * 1.4} fontFamily={FONT} fontWeight={900} fontSize={fs} fill={INK}>{s.title}</text>}
        {all.map((r, i) => {
          const a = r.at ?? 0; if (t < a) return null;
          const last = i === all.length - 1 && s.write;
          const n = last ? Math.floor(r.text.length * Math.min(1, (t - a) / (s.write ?? 1))) : r.text.length;
          return <text key={i} x={fs * 2.2} y={top + i * rowH} fontFamily={FONT} fontWeight={last ? 900 : 800} fontSize={fs * (last ? 1.0 : 0.82)} fill={r.tone ? TONE[r.tone] : "#3b3850"}>{r.text.slice(0, n)}</text>;
        })}
      </g>;
    }
    case "certificate": return <g>
      <rect width={cw} height={ch} fill="#fffaf0" />
      <rect x={fs * 0.6} y={fs * 0.6} width={cw - fs * 1.2} height={ch - fs * 1.2} fill="none" stroke="#d9b45a" strokeWidth={fs * 0.25} />
      <text x={cw / 2} y={ch * 0.26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs * 1.3} fill={INK}>{s.title ?? "CERTIFICATE"}</text>
      <text x={cw / 2} y={ch * 0.42} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={fs * 0.7} fill="#9a96a3">Bachelor of Business</text>
      <text x={cw / 2} y={ch * 0.6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs * 1.2} fill={INK}>{s.who ?? ""}</text>
      <path d={`M ${cw * 0.25} ${ch * 0.65} L ${cw * 0.75} ${ch * 0.65}`} stroke="#bfb39f" strokeWidth={3} />
      <text x={cw / 2} y={ch * 0.78} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={fs * 0.7} fill="#9a96a3">{s.caption ?? "Class of 2026"}</text>
      <circle cx={cw * 0.82} cy={ch * 0.8} r={fs * 1.1} fill="#e0565b" stroke={INK} strokeWidth={4} />
    </g>;
    case "contract": {
      const k = Math.min(1, Math.max(0, (t - 1.2) / 0.9));
      return <g><rect width={cw} height={ch} fill="#fffdf7" />{header(s.title ?? "Agreement", "#7b5cff")}
        {(s.rows ?? []).map((r, i) => <text key={i} x={fs} y={fs * (3.6 + i * 1.3)} fontFamily={FONT} fontWeight={800} fontSize={fs * 0.72} fill={i ? "#9a96a3" : INK}>{r.text}</text>)}
        <path d={`M ${fs} ${ch - fs * 1.6} L ${cw * 0.6} ${ch - fs * 1.6}`} stroke="#bfb39f" strokeWidth={3} />
        <path d={`M ${fs * 1.4} ${ch - fs * 2} q ${fs} ${-fs * 1.4} ${fs * 1.6} 0 t ${fs * 1.8} 0 q ${fs * 0.6} ${-fs} ${fs * 1.4} ${-fs * 0.2}`} fill="none" stroke="#5a7fd6" strokeWidth={fs * 0.16} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} />
        {k >= 1 && <g transform={`translate(${cw - fs * 3} ${ch - fs * 2.4}) rotate(-12)`}><rect x={-fs * 2.2} y={-fs * 0.8} width={fs * 4.4} height={fs * 1.6} rx={fs * 0.3} fill="none" stroke={TONE.good} strokeWidth={fs * 0.15} />
          <text x={0} y={fs * 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs * 0.9} fill={TONE.good}>SIGNED</text></g>}
      </g>;
    }
    case "image": return <g><rect width={cw} height={ch} fill="#fffdf7" />
      <g transform={`translate(${cw / 2} ${ch / 2}) scale(${Math.min(cw / 420, ch / 280)})`}>{s.image && <Picture name={s.image} f={age} />}</g>
      {s.caption && <text x={cw / 2} y={ch - fs * 0.6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs * 0.8} fill={INK}>{s.caption}</text>}</g>;
    default: {
      const rowH = fs * 1.5, top = s.title ? fs * 3 : fs * 1.6;
      return <g><rect width={cw} height={ch} fill="#fffdf7" />{s.title && header(s.title, "#5a7fd6")}
        {list(top, rowH, 20, (r, y) => <text x={fs} y={y + fs} fontFamily={FONT} fontWeight={800} fontSize={fs * 0.85} fill={r.tone ? TONE[r.tone] : INK}>{r.text}</text>)}</g>;
    }
  }
};
const wrap = (text: string, n: number) => {
  const out: string[] = []; let cur = "";
  for (const w of text.split(" ")) { if ((cur + " " + w).trim().length > n && cur) { out.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }
  if (cur) out.push(cur);
  return out;
};

export const ScreenView: React.FC<{ s: Screen; box: Box; age: number; left: number; fps: number; uid: string }> = ({ s, box, age, left, fps, uid }) => {
  const k = Math.min(1, easeOutBack(age / 8)) * (left < 6 ? Math.max(0, left / 6) : 1);
  const device = s.device ?? (s.app === "certificate" ? "paper" : "laptop");
  const size = s.size ?? 1;
  const cx = (s.x ?? 0.5) * box.W, cy = (s.y ?? 0.45) * box.H;
  let w: number, h: number, bezel: number, rx: number;
  if (device === "phone") { h = Math.min(box.H * 0.8, 860) * size; w = h * 0.52; bezel = w * 0.06; rx = w * 0.12; }
  else if (device === "laptop") { w = Math.min(box.W * 0.8, 1040) * size; h = w * 0.62; bezel = w * 0.03; rx = w * 0.03; }
  else if (device === "card") { w = Math.min(box.W * 0.62, 720) * size; h = w * 0.62; bezel = 0; rx = w * 0.04; }
  else { w = Math.min(box.W * 0.7, 820) * size; h = w * 0.7; bezel = 0; rx = 8; }
  const cw = w - bezel * 2, ch = h - bezel * 2 - (device === "phone" ? bezel * 1.4 : 0);
  const fs = device === "phone" ? cw * 0.072 : device === "laptop" ? cw * 0.048 : cw * 0.04;
  const dim = s.dim ?? 0.35;
  const id = `clip-${uid}`.replace(/[^a-z0-9-]/gi, "");
  return <g>
    {dim > 0 && <rect x={0} y={0} width={box.W} height={box.H} fill="#15131b" opacity={dim * k} />}
    <g transform={`translate(${cx} ${cy}) scale(${0.6 + 0.4 * k}) rotate(${device === "paper" || device === "card" ? -2 : 0})`} opacity={Math.min(1, k * 1.4)}>
      <g transform={`translate(${-w / 2} ${-h / 2})`}>
        <rect x={10} y={14} width={w} height={h + (device === "laptop" ? h * 0.08 : 0)} rx={rx} fill="#15131b" opacity={0.3} />
        <rect width={w} height={h} rx={rx} fill={device === "phone" || device === "laptop" ? "#2b2935" : "#fffdf7"} {...ink} strokeWidth={10} />
        <clipPath id={id}><rect x={bezel} y={bezel + (device === "phone" ? bezel * 0.7 : 0)} width={cw} height={ch} rx={device === "phone" ? rx * 0.5 : 4} /></clipPath>
        <g clipPath={`url(#${id})`}><g transform={`translate(${bezel} ${bezel + (device === "phone" ? bezel * 0.7 : 0)})`}>
          <Content s={s} cw={cw} ch={ch} age={age} fps={fps} fs={fs} />
          {s.cracked && <path d={`M ${cw * 0.1} 0 L ${cw * 0.4} ${ch * 0.3} L ${cw * 0.3} ${ch * 0.45} L ${cw * 0.62} ${ch * 0.7} L ${cw * 0.55} ${ch} M ${cw * 0.4} ${ch * 0.3} L ${cw} ${ch * 0.2} M ${cw * 0.3} ${ch * 0.45} L 0 ${ch * 0.55} M ${cw * 0.62} ${ch * 0.7} L ${cw} ${ch * 0.8}`}
            stroke="#fffdf7" strokeWidth={5} fill="none" opacity={0.9} strokeLinejoin="round" />}
        </g></g>
        {device === "laptop" && <path d={`M ${-w * 0.06} ${h} L ${w * 1.06} ${h} L ${w * 1.02} ${h * 1.08} L ${-w * 0.02} ${h * 1.08} Z`} fill="#8f8a99" {...ink} strokeWidth={10} />}
        {device === "phone" && <circle cx={w / 2} cy={bezel * 0.9} r={bezel * 0.25} fill="#4a4858" />}
      </g>
    </g>
  </g>;
};

/** Big centred title text with a soft fade, for the story's statements. */
export const TextView: React.FC<{ o: TextOverlay; box: Box; age: number; left: number }> = ({ o, box, age, left }) => {
  const a = Math.min(1, age / 14) * Math.min(1, left / 14);
  const fs = (box.W / 26) * (o.size ?? 1);
  const lines = o.text.split("\n");
  return <g opacity={a} transform={`translate(${box.W / 2} ${(o.y ?? 0.5) * box.H + (1 - Math.min(1, age / 14)) * 16})`}>
    {lines.map((ln, i) => <text key={i} x={0} y={(i - (lines.length - 1) / 2) * fs * 1.3 + fs * 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={o.weight ?? 900} fontSize={fs}
      fill={o.color ?? "#fffdf7"} stroke={o.color && o.color !== "#fffdf7" ? "#fffdf7" : "#15131b"} strokeWidth={fs * 0.12} strokeLinejoin="round" paintOrder="stroke">{ln}</text>)}
  </g>;
};

/** Time badge ("6:00 AM") in the top-left of a panel. */
export const StampView: React.FC<{ o: Stamp; box: Box; age: number; left: number; frame: number }> = ({ o, box, age, left, frame }) => {
  const k = Math.min(1, easeOutBack(age / 7)) * Math.min(1, left / 6);
  const fs = Math.min(box.W, box.H * 1.6) / 26, w = o.text.length * fs * 0.62 + fs * 2.6, h = fs * 1.8;
  const hand = (frame * 0.2) % (Math.PI * 2);
  return <g transform={`translate(${fs * 1.2} ${fs * 1.2}) scale(${k})`}>
    <rect width={w} height={h} rx={h / 2} fill="#fffdf7" stroke={INK} strokeWidth={6} />
    <circle cx={h / 2} cy={h / 2} r={h * 0.3} fill="none" stroke={INK} strokeWidth={5} />
    <path d={`M ${h / 2} ${h / 2} L ${h / 2 + Math.sin(hand) * h * 0.2} ${h / 2 - Math.cos(hand) * h * 0.2}`} stroke={POP} strokeWidth={5} strokeLinecap="round" />
    <text x={h * 0.95} y={h * 0.68} fontFamily={FONT} fontWeight={900} fontSize={fs} fill={INK}>{o.text}</text>
  </g>;
};
