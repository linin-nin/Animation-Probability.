import React from "react";
import { INK } from "../../stickman/theme";
import { Cover } from "./Cover";
import { clamp, ease, HAND, keys, lerp, lin, mixHex, Pt } from "./util";

// Laptop screens, full frame (px space, 1920 × 1080). Reused for every email in the film.
const ink = { stroke: INK, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const BLUE = "#4f8fe0", RED = "#d9604f", GREEN = "#5c9a86";
export const T: React.FC<{ x: number; y: number; s: number; c?: string; a?: "start" | "middle" | "end"; o?: number; children: React.ReactNode }> = ({ x, y, s, c = INK, a = "start", o = 1, children }) => (
  <text x={x} y={y} fontFamily={HAND} fontSize={s} fill={c} textAnchor={a} opacity={o}>{children}</text>
);
/** The laptop around the screen. `night` 0…1 sets the room behind it; content is drawn in a 1600 × 850 box. */
export const Laptop: React.FC<{ night?: number; z?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ night = 0, z = 1, cx = 960, cy = 540, children }) => (
  <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
    <rect x={-600} y={-500} width={3200} height={2200} fill={mixHex("#ecd7b2", "#3a3a68", night)} />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-600 + i * 200} y={-500} width={84} height={2200} fill={mixHex("#e5cda3", "#34345f", night)} />)}
    <rect x={-600} y={985} width={3200} height={700} fill={mixHex("#d9ab7c", "#6b5266", night)} />
    <path d="M 60 1010 H 1860 L 1990 1190 H -70 Z" fill="#aeb6c6" {...ink} strokeWidth={12} />
    {[0, 1].map((r) => Array.from({ length: 15 }, (_, i) => <rect key={`${r}${i}`} x={150 - r * 24 + i * (109 + r * 3)} y={1030 + r * 36} width={92} height={26} rx={6} fill="#59617a" />))}
    <rect x={114} y={34} width={1692} height={966} rx={34} fill="#2b2f42" {...ink} strokeWidth={12} />
    <svg x={160} y={80} width={1600} height={850} viewBox="0 0 1600 850"><rect width={1600} height={850} fill="#fbfaf6" />{children}</svg>
    <circle cx={960} cy={57} r={7} fill="#59617a" />
  </g>
);
export const Cursor: React.FC<{ p: Pt; click?: number }> = ({ p, click = 0 }) => (
  <g transform={`translate(${p[0]} ${p[1]})`}>{click > 0 && click < 1 && <circle r={14 + 46 * click} fill="none" stroke={BLUE} strokeWidth={7} opacity={1 - click} />}
    <path transform={`scale(${1 - 0.18 * Math.sin(Math.PI * clamp(click * 1.6))})`} d="M 0 0 L 0 56 L 14 44 L 24 66 L 36 60 L 26 39 L 44 38 Z" fill="#fff" {...ink} strokeWidth={6} /></g>
);
export const move = (f: number, ks: [number, number, number][]): Pt => [keys(f, ks.map(([t, x]) => [t, x])), keys(f, ks.map(([t, , y]) => [t, y]))];
const typed = (s: string, k: number) => s.slice(0, Math.round(s.length * clamp(k)));

const Shell: React.FC<{ unread?: number; tab?: string; children: React.ReactNode }> = ({ unread = 0, tab = "Inbox", children }) => (
  <g>
    <rect width={310} height={850} fill="#e9eef6" /><path d="M 310 0 V 850" stroke="#cfd8e6" strokeWidth={4} />
    <g transform="translate(40 40)"><rect width={62} height={44} rx={6} fill={BLUE} {...ink} strokeWidth={5} /><path d="M 3 5 L 31 27 L 59 5" fill="none" {...ink} strokeWidth={5} /><T x={80} y={38} s={48}>Mail</T></g>
    <rect x={34} y={124} width={242} height={74} rx={37} fill={BLUE} {...ink} strokeWidth={5} /><T x={155} y={174} s={40} c="#fff" a="middle">+ Write</T>
    {["Inbox", "Sent", "Drafts"].map((t, i) => <g key={t}>{t === tab && <rect x={16} y={232 + i * 74} width={278} height={62} rx={12} fill="#cfdef2" />}<T x={46} y={276 + i * 74} s={40}>{t}</T>
      {t === "Inbox" && unread > 0 && <g><circle cx={258} cy={263} r={22} fill={RED} /><T x={258} y={276} s={34} c="#fff" a="middle">{unread}</T></g>}</g>)}
    {children}
  </g>
);
export interface Mail { from: string; subj: string; isNew?: boolean; bad?: boolean; k?: number }
const Avatar: React.FC<{ x: number; y: number; r: number; name: string; bad?: boolean }> = ({ x, y, r, name, bad }) => <g><circle cx={x} cy={y} r={r} fill={bad ? "#e9b1a8" : "#bcd3c9"} {...ink} strokeWidth={4} /><T x={x} y={y + r * 0.38} s={r * 1.15} a="middle">{name[0]}</T></g>;
export const Inbox: React.FC<{ mails: Mail[]; hover?: number; spin?: number }> = ({ mails, hover = -1, spin = 0 }) => {
  let y = 118;
  return <Shell unread={mails.filter((m) => m.isNew && (m.k ?? 1) > 0.5).length}>
    <T x={350} y={74} s={52}>Inbox</T><g transform={`translate(1520 56) rotate(${spin * 360})`}><path d="M 22 -10 A 25 25 0 1 0 24 8" fill="none" {...ink} strokeWidth={7} /><path d="M 28 -28 L 24 -6 L 4 -14 Z" fill={INK} /></g>
    {mails.map((m, i) => { const k = m.k ?? 1, y0 = y; y += 104 * k; return k > 0 && <g key={i} transform={`translate(0 ${y0 - 60 * (1 - k)})`} opacity={k}>
      <rect x={334} width={1240} height={94} rx={12} fill={m.isNew ? "#fff6d9" : i === hover ? "#e6eefa" : "#fff"} stroke={m.isNew ? "#e8b65a" : "#dfe5ee"} strokeWidth={m.isNew ? 5 : 3} />
      <Avatar x={390} y={47} r={30} name={m.from} bad={m.bad} /><T x={444} y={61} s={42}>{m.from}</T><T x={880} y={61} s={38} c={m.bad ? RED : "#5d6577"}>{m.subj}</T>{m.isNew && <circle cx={1540} cy={47} r={12} fill={BLUE} />}</g>; })}
  </Shell>;
};
export const OLD: Mail[] = [{ from: "City Library", subj: "Your books are due Friday" }, { from: "Mom", subj: "Good luck, sweetheart!" }];

/** An opened letter. The key sentence arrives line by line. `f` counts from the moment it opens. */
export const Letter: React.FC<{ from: string; subject: string; lines: string[]; f: number; pace?: number; size?: number; tone?: "bad" | "good" }> = ({ from, subject, lines, f, pace = 12, size = 98, tone = "bad" }) => (
  <Shell>
    <Avatar x={400} y={74} r={38} name={from} bad={tone === "bad"} /><T x={462} y={64} s={46}>{from}</T><T x={462} y={108} s={36} c="#5d6577">{subject}</T><path d="M 340 142 H 1570" stroke="#dfe5ee" strokeWidth={4} />
    <T x={380} y={226} s={46} c="#5d6577" o={ease(f, 2, 12)}>Dear Alex,</T>
    {lines.map((l, i) => { const k = ease(f, 10 + i * pace, 24 + i * pace); return <T key={i} x={380} y={350 + i * size * 1.35 + 14 * (1 - k)} s={size} o={k}>{l}</T>; })}
    <T x={380} y={430 + lines.length * size * 1.35} s={42} c="#5d6577" o={ease(f, 20 + lines.length * pace, 34 + lines.length * pace)}>{from}</T>
  </Shell>
);
/** Writing window: typing 0…1, attachment 0…1, sent 0…1 (a paper plane flies off). */
export const Compose: React.FC<{ to: string; subject: string; type: number; attach: number; sent: number }> = ({ to, subject, type, attach, sent }) => {
  const a = clamp(attach), px = lerp(1330, 1750, ease(sent, 0, 1)), py = lerp(730, -60, sent * sent);
  return <Shell tab={sent > 0 ? "Sent" : "Drafts"}>
    <g opacity={1 - 0.85 * ease(sent, 0, 0.35)}>
      <T x={360} y={82} s={42} c="#8a92a3">To:</T><T x={440} y={82} s={46}>{typed(to, type * 2.2)}</T><path d="M 350 108 H 1560" stroke="#dfe5ee" strokeWidth={4} />
      <T x={360} y={172} s={42} c="#8a92a3">Subject:</T><T x={510} y={172} s={46}>{typed(subject, type * 2.2 - 1.2)}</T><path d="M 350 198 H 1560" stroke="#dfe5ee" strokeWidth={4} />
      {a > 0 && <g transform={`translate(${380} ${250 + 40 * (1 - a)})`} opacity={a}><rect width={620} height={400} rx={18} fill="#f1f5fb" stroke="#cfd8e6" strokeWidth={4} /><g transform="translate(40 34) scale(.79)"><rect x={8} y={10} width={300} height={420} fill="#000" opacity={0.12} /><Cover id="att" /><rect width={300} height={420} fill="none" {...ink} strokeWidth={6} /></g>
        <T x={310} y={150} s={50}>TOMORROW</T><T x={310} y={204} s={38} c="#5d6577">my first book</T><T x={310} y={252} s={38} c="#5d6577">by Alex</T></g>}
      <rect x={1240} y={690} width={300} height={96} rx={48} fill={type >= 1 ? BLUE : "#b9c4d6"} {...ink} strokeWidth={6} /><T x={1390} y={754} s={52} c="#fff" a="middle">Send</T>
    </g>
    {sent > 0 && <g><T x={940} y={420} s={92} a="middle" c={GREEN} o={ease(sent, 0.45, 0.75)}>Sent!</T>
      <path d={`M 1330 760 Q ${lerp(1330, 1500, sent)} 700 ${px} ${py}`} fill="none" stroke={BLUE} strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" opacity={0.6} />
      <g transform={`translate(${px} ${py}) rotate(-24) scale(1.5)`}><path d="M -50 0 L 50 -26 L 8 34 L -4 10 Z" fill="#fff" {...ink} strokeWidth={5} /><path d="M 50 -26 L -4 10 L -10 32 L 8 20" fill="#d6e4f7" {...ink} strokeWidth={5} /></g></g>}
  </Shell>;
};
export const Contest: React.FC<{ drop: number; done: number }> = ({ drop, done }) => (
  <g>
    <rect width={1600} height={850} fill="#fdf3dc" /><rect width={1600} height={210} fill="#7a5aa6" />
    <g transform="translate(330 104) rotate(24)"><path d="M 0 60 Q -46 -10 0 -78 Q 46 -10 0 60 Z" fill="#fff" {...ink} strokeWidth={6} /><path d="M 0 84 V -40" {...ink} strokeWidth={6} /></g>
    <T x={420} y={104} s={84} c="#fff">INKWELL STORY PRIZE</T><T x={424} y={166} s={44} c="#e9dcf7">Online writing competition</T>
    <rect x={400} y={262} width={800} height={390} rx={24} fill="#fff" stroke="#7a5aa6" strokeWidth={7} strokeDasharray="22 20" />
    <T x={800} y={472} s={52} a="middle" c="#8a92a3" o={1 - drop}>Drop your story here</T>
    <g transform={`translate(${lerp(1500, 690, drop)} ${lerp(980, 288, drop)}) rotate(${10 * (1 - drop)}) scale(.8)`}><Cover id="con" /><rect width={300} height={420} fill="none" {...ink} strokeWidth={6} /></g>
    <rect x={560} y={692} width={480} height={104} rx={52} fill={done > 0 ? GREEN : drop >= 1 ? "#e8843c" : "#cbbfa8"} {...ink} strokeWidth={6} /><T x={800} y={760} s={54} c="#fff" a="middle">{done > 0 ? "Entry received!" : "Submit story"}</T>
  </g>
);
export const Bank: React.FC<{ f: number }> = ({ f }) => {
  const rows: [string, string][] = [["Rent", "- $650.00"], ["Electricity", "- $84.00"], ["Groceries", "- $31.50"]], shown = rows.filter((_, i) => f > 14 + i * 12).length;
  const bal = [777.9, 127.9, 43.9, 12.4], v = shown ? lerp(bal[shown - 1], bal[shown], lin(f, 14 + (shown - 1) * 12, 24 + (shown - 1) * 12)) : bal[0], low = shown === 3;
  return <g><rect width={1600} height={850} fill="#eef3f1" /><rect width={1600} height={120} fill={GREEN} /><T x={70} y={82} s={62} c="#fff">My Bank</T>
    <rect x={70} y={160} width={1460} height={250} rx={24} fill="#fff" {...ink} strokeWidth={6} /><T x={120} y={236} s={48} c="#5d6577">Balance</T><T x={120} y={362} s={128} c={low ? RED : INK}>${v.toFixed(2)}</T>
    <rect x={820} y={280} width={650} height={52} rx={26} fill="#e3e8ea" /><rect x={820} y={280} width={Math.max(16, (650 * v) / 800)} height={52} rx={26} fill={low ? RED : GREEN} />
    {rows.map(([a, b], i) => { const k = ease(f, 14 + i * 12, 22 + i * 12); return <g key={a} opacity={k} transform={`translate(${40 * (1 - k)} 0)`}><T x={120} y={506 + i * 104} s={52}>{a}</T><T x={1480} y={506 + i * 104} s={52} a="end" c={RED}>{b}</T><path d={`M 100 ${536 + i * 104} H 1500`} stroke="#d4dcd9" strokeWidth={4} /></g>; })}
  </g>;
};

const JOBS: [string, string, string][] = [["Dog walker", "a few hours a week", "#7da892"], ["Night cleaner", "11 pm to 5 am", "#6f8fc4"], ["Delivery rider", "bike needed", "#e0a13c"], ["Dishwasher", "weekends", "#c98fae"], ["Office Assistant", "full time, steady pay", "#59617a"], ["Leaflet helper", "one day only", "#d9825f"], ["Shop assistant", "evenings", "#7da892"]];
/** Job board. scroll in rows; `pick` 0…1 lights up the office job. */
export const JobBoard: React.FC<{ scroll: number; pick: number }> = ({ scroll, pick }) => (
  <g><rect width={1600} height={850} fill="#f1efe8" /><g transform={`translate(0 ${190 - scroll * 178})`}>{JOBS.map(([t, d, c], i) => { const on = i === 4 ? pick : 0; return <g key={t} transform={`translate(${800} ${i * 178 + 74}) scale(${1 + 0.035 * on})`}>
      <rect x={-660} y={-74} width={1320} height={152} rx={18} fill={mixHex("#ffffff", "#fff6d9", on)} stroke={mixHex("#d8d3c6", "#e8b65a", on)} strokeWidth={4 + 4 * on} /><rect x={-630} y={-46} width={96} height={96} rx={16} fill={c} {...ink} strokeWidth={5} />
      <path d="M -608 -10 H -556 V 28 H -608 Z M -594 -10 V -22 H -570 V -10" fill="none" stroke="#fff" strokeWidth={7} strokeLinejoin="round" /><T x={-490} y={-4} s={60}>{t}</T><T x={-490} y={48} s={42} c="#6b6f7c">{d}</T><rect x={470} y={-34} width={150} height={68} rx={34} fill="#fff" stroke="#8a92a3" strokeWidth={4} /><T x={545} y={14} s={40} c="#5d6577" a="middle">View</T></g>; })}</g>
    <rect width={1600} height={130} fill="#59617a" /><T x={70} y={86} s={66} c="#fff">Job Finder</T><rect x={620} y={32} width={620} height={66} rx={33} fill="#fff" /><T x={660} y={80} s={44} c="#5d6577">jobs near me</T><circle cx={1196} cy={62} r={13} fill="none" {...ink} strokeWidth={6} /><path d="M 1205 72 L 1217 84" {...ink} strokeWidth={6} />
    <rect x={1572} y={140} width={14} height={700} rx={7} fill="#dcd8cc" /><rect x={1572} y={150 + scroll * 90} width={14} height={240} rx={7} fill="#9a96a3" /></g>
);
export const EMPLOYER = "Grayson & Cole Ltd.";
export const JobAd: React.FC<{ hover?: number; sent?: number }> = ({ hover = 0, sent = 0 }) => (
  <g><rect width={1600} height={850} fill="#fff" /><rect width={1600} height={210} fill="#59617a" /><rect x={90} y={52} width={110} height={110} rx={18} fill="#fff" {...ink} strokeWidth={6} /><T x={145} y={128} s={62} a="middle">G&amp;C</T>
    <T x={240} y={104} s={84} c="#fff">Office Assistant</T><T x={244} y={164} s={46} c="#d5dae6">{EMPLOYER}</T>
    {["Monday to Friday, 9 to 5", "Steady pay every month", "Typing, filing, more typing", "Start right away"].map((t, i) => <g key={t}><circle cx={140} cy={296 + i * 92} r={12} fill="#59617a" /><T x={184} y={316 + i * 92} s={62}>{t}</T></g>)}
    <rect x={1080} y={680} width={420} height={118} rx={59} fill={sent > 0 ? GREEN : mixHex(BLUE, "#6ea6ee", hover)} {...ink} strokeWidth={7} /><T x={1290} y={758} s={62} c="#fff" a="middle">{sent > 0 ? "Sent" : "Apply now"}</T></g>
);
