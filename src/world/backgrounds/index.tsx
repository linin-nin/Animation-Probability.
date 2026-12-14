import React from "react";
import { staticFile } from "remotion";
import { Layout, PAPER } from "../../stickman/theme";
import { Ctx, TimeOfDay, Weather, ctxOf, TINT, rnd, range } from "./kit";
import { INDOOR } from "./indoor";
import { PUBLIC } from "./public";
import { OUTDOOR } from "./outdoor";
import { SPECIAL } from "./special";
import { EXTRA_SETS } from "./extra";
import { WeatherLayer } from "./weather";
export type { TimeOfDay, Weather } from "./kit";

// ─────────────────────────────────────────────────────────────────────────────
//  Background library. A scene picks its background from free text in `place`
//  ("a rainy bus stop at night", "school classroom", "her dream") or by exact id.
//  To add one: draw it in indoor/public/outdoor/special.tsx, then add a line below.
// ─────────────────────────────────────────────────────────────────────────────
export type Group = "home" | "work & school" | "public" | "transport" | "city" | "nature" | "fun & unusual" | "mood";
export interface BgDef { id: string; group: Group; outdoor: boolean; keywords: string[]; draw: (c: Ctx) => React.ReactNode }

const D = (id: string, group: Group, outdoor: boolean, keywords: string, draw: (c: Ctx) => React.ReactNode): BgDef =>
  ({ id, group, outdoor, keywords: keywords.split(",").map((k) => k.trim()).filter(Boolean), draw });

export const BACKGROUNDS: BgDef[] = [
  D("bedroom", "home", false, "bedroom, bed, sleep, wake up, alarm, nap", INDOOR.bedroom),
  D("living", "home", false, "living room, living, sofa, couch, tv, home, house, apartment, family", INDOOR.living),
  D("kitchen", "home", false, "kitchen, cook, cooking, fridge, breakfast, bake", INDOOR.kitchen),
  D("bathroom", "home", false, "bathroom, mirror, toilet, shower, bath", INDOOR.bathroom),
  D("office", "work & school", false, "office, work, desk, job, boss, coworker, cubicle", INDOOR.office),
  D("meeting", "work & school", false, "meeting, conference, presentation, pitch, boardroom", INDOOR.meeting),
  D("classroom", "work & school", false, "classroom, school, class, teacher, lesson, exam, test, student", INDOOR.classroom),
  D("library", "work & school", false, "library, books, bookshelf, study, studying, read", INDOOR.library),
  D("lab", "work & school", false, "lab, laboratory, science, experiment, scientist, chemistry", INDOOR.lab),
  D("cafe", "public", false, "cafe, café, coffee, coffee shop, barista", PUBLIC.cafe),
  D("restaurant", "public", false, "restaurant, dinner, date, diner, eat out, waiter", PUBLIC.restaurant),
  D("supermarket", "public", false, "supermarket, grocery, store, shop, shopping, mall, market", PUBLIC.supermarket),
  D("hospital", "public", false, "hospital, doctor, clinic, nurse, patient, sick", PUBLIC.hospital),
  D("gym", "public", false, "gym, workout, fitness, exercise, weights, training", PUBLIC.gym),
  D("casino", "fun & unusual", false, "casino, gamble, gambling, poker, slot, slots, bet, betting, jackpot, lottery, roulette", PUBLIC.casino),
  D("bank", "public", false, "bank, money, atm, loan, vault, savings", PUBLIC.bank),
  D("stage", "fun & unusual", false, "stage, theater, theatre, concert, show, talent show, tv studio, game show, performance", PUBLIC.stage),
  D("courtroom", "public", false, "court, courtroom, judge, trial, lawyer, jury", PUBLIC.courtroom),
  D("subway", "transport", false, "subway, metro, train, station, underground, platform", PUBLIC.subway),
  D("airport", "transport", false, "airport, plane, flight, terminal, travel, gate", PUBLIC.airport),
  D("busstop", "transport", true, "bus stop, bus, waiting for the bus", OUTDOOR.busstop),
  D("street", "city", true, "street, road, sidewalk, town, outside, walk, neighborhood", OUTDOOR.street),
  D("city", "city", true, "city, downtown, skyscraper, traffic, crosswalk, urban", OUTDOOR.city),
  D("rooftop", "city", true, "rooftop, roof, skyline, top of the building", OUTDOOR.rooftop),
  D("park", "nature", true, "park, garden, picnic, grass, tree", OUTDOOR.park),
  D("playground", "nature", true, "playground, swing, slide, kids, recess", OUTDOOR.playground),
  D("beach", "nature", true, "beach, sea, ocean shore, sand, vacation, summer, surf", OUTDOOR.beach),
  D("forest", "nature", true, "forest, woods, jungle, hike, hiking", OUTDOOR.forest),
  D("mountain", "nature", true, "mountain, mountains, peak, climb, cliff, valley", OUTDOOR.mountain),
  D("desert", "nature", true, "desert, sand dunes, cactus, dry, heat", OUTDOOR.desert),
  D("snow", "nature", true, "snow, winter, snowman, christmas, ski", OUTDOOR.snow),
  D("farm", "nature", true, "farm, countryside, village, barn, field, rural", OUTDOOR.farm),
  D("campsite", "nature", true, "camp, camping, campfire, tent, bonfire", OUTDOOR.campsite),
  D("stadium", "fun & unusual", true, "stadium, sports, football, soccer, match, game day, arena", OUTDOOR.stadium),
  D("space", "fun & unusual", false, "space, moon, planet, astronaut, rocket, galaxy, alien", OUTDOOR.space),
  D("underwater", "fun & unusual", false, "underwater, under the sea, ocean floor, diving, fish, submarine", OUTDOOR.underwater),
  D("shack", "home", false, "shack, poor home, old house, small old house, leaking roof", EXTRA_SETS.shack),
  D("mansion", "home", false, "mansion, rich home, luxury bedroom, big house, villa", EXTRA_SETS.mansion),
  D("skyoffice", "work & school", false, "corner office, sky office, executive office, ceo office", EXTRA_SETS.skyoffice),
  D("schoolgate", "work & school", true, "school gate, outside the school, school building", EXTRA_SETS.schoolgate),
  D("black", "mood", false, "black, black screen, title", EXTRA_SETS.black),
  D("paper", "mood", false, "paper, default, neutral, intro, explain", SPECIAL.paper),
  D("blank", "mood", false, "blank, empty, white, nothing", SPECIAL.blank),
  D("graph", "mood", false, "graph, chart, math, statistics, probability, data, numbers, odds", SPECIAL.graph),
  D("dramatic", "mood", false, "dramatic, epic, reveal, shock, big moment, hype, anime", SPECIAL.dramatic),
  D("thought", "mood", false, "thought, thinking, imagine, imagination, idea, mind, inner", SPECIAL.thought),
  D("flashback", "mood", false, "flashback, memory, remember, past, years ago, childhood, old days", SPECIAL.flashback),
  D("dream", "mood", false, "dream, dreaming, fantasy, wish, daydream, heaven", SPECIAL.dream),
  D("spotlight", "mood", false, "spotlight, alone, confession, monologue, interview, sad moment", SPECIAL.spotlight),
  D("void", "mood", false, "void, darkness, nightmare, scary, lonely", SPECIAL.void),
];
export const BG = Object.fromEntries(BACKGROUNDS.map((b) => [b.id, b]));
export const MOOD_SETS = new Set(BACKGROUNDS.filter((b) => b.group === "mood" || b.id === "space" || b.id === "underwater").map((b) => b.id));

const esc = (k: string) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Pick a background from free text: exact id wins; otherwise the most specific keyword match. */
export const pickBackground = (text = ""): BgDef => {
  const t = text.toLowerCase().trim();
  if (BG[t]) return BG[t];
  let best: BgDef = BG.paper, score = 0;
  for (const b of BACKGROUNDS) for (const k of [b.id, ...b.keywords]) {
    if (new RegExp(`\\b${esc(k)}\\b`).test(t) && k.length > score) { best = b; score = k.length; }
  }
  return best;
};
export const timeFromText = (t = ""): TimeOfDay | undefined =>
  /\b(night|midnight|late night|dark|stars)\b/i.test(t) ? "night" : /\b(sunset|dusk|evening|golden hour|sunrise|dawn)\b/i.test(t) ? "sunset" : /\b(day|morning|noon|afternoon|sunny)\b/i.test(t) ? "day" : undefined;
export const weatherFromText = (t = ""): Weather | undefined =>
  /\b(storm|thunder|lightning)\b/i.test(t) ? "storm" : /\b(rain|rainy|raining|drizzle)\b/i.test(t) ? "rain" : /\b(snowing|snowfall|blizzard|snowy)\b/i.test(t) ? "snow"
    : /\b(fog|foggy|mist|misty)\b/i.test(t) ? "fog" : /\b(wind|windy|breeze)\b/i.test(t) ? "wind" : undefined;

export interface BackdropSpec { place?: string; time?: TimeOfDay; weather?: Weather; image?: string; soften?: number }
export const resolveBackdrop = (spec: BackdropSpec) => {
  const bg = pickBackground(spec.place);
  const time = spec.time ?? timeFromText(spec.place) ?? "day";
  // weather only exists outdoors (and on custom images); indoor and mood sets stay dry
  const wx = spec.weather ?? weatherFromText(spec.place) ?? (bg.id === "snow" ? "snow" : "clear");
  const weather: Weather = bg.outdoor || spec.image ? wx : "clear";
  return { bg, time, weather };
};

/** Everything behind the cast: set, time-of-day wash, night sky, back weather. */
export const Backdrop: React.FC<{ L: Layout; frame: number; spec: BackdropSpec }> = ({ L, frame, spec }) => {
  const { bg, time, weather } = resolveBackdrop(spec);
  const c = ctxOf(L, frame, MOOD_SETS.has(bg.id) ? "day" : time);
  const tint = MOOD_SETS.has(bg.id) ? null : TINT[time];
  return (
    <g>
      {spec.image
        ? <g><rect x={c.x0} y={-c.H} width={c.bw} height={c.H * 3} fill={PAPER} />
            <image href={staticFile(spec.image)} x={0} y={0} width={c.W} height={c.H} preserveAspectRatio="xMidYMid slice" />
            <rect x={c.x0} y={-c.H} width={c.bw} height={c.H * 3} fill={PAPER} opacity={spec.soften ?? 0.2} /></g>
        : bg.draw(c)}
      {tint && <rect x={c.x0} y={-c.H} width={c.bw} height={c.H * 3} fill={tint.c} opacity={bg.outdoor || spec.image ? tint.o : tint.o * 0.6} />}
      {time === "night" && bg.outdoor && !spec.image && <g>
        {range(0, 70, 1).map((i) => <circle key={i} cx={c.x0 + rnd(i) * c.bw} cy={c.H * 0.03 + rnd(i + 70) * (c.G - 420 * c.s - c.H * 0.03)} r={2 + rnd(i + 3) * 2} fill="#f3eee4" opacity={0.3 + 0.5 * Math.abs(Math.sin(frame * 0.05 + i))} />)}
        <circle cx={c.W * 0.8} cy={Math.max(c.H * 0.1, c.G - 980 * c.s)} r={60 * c.s} fill="#f3eee4" />
      </g>}
      {time === "night" && !MOOD_SETS.has(bg.id) && <ellipse cx={c.W / 2} cy={c.G} rx={c.W * 0.5} ry={70 * c.s} fill="#f3eee4" opacity={0.12} />}
      {weather !== "clear" && <WeatherLayer c={c} weather={weather} layer="back" />}
    </g>
  );
};
/** Weather in front of the cast (sparse, faint). */
export const BackdropFront: React.FC<{ L: Layout; frame: number; spec: BackdropSpec }> = ({ L, frame, spec }) => {
  const { time, weather } = resolveBackdrop(spec);
  return weather === "clear" ? null : <WeatherLayer c={ctxOf(L, frame, time)} weather={weather} layer="front" />;
};
