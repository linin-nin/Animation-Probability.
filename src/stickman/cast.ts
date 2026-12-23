import { ACCENT, AccentName } from "./theme";

// A character DESIGN is deliberately tiny. Proportions, line weight, ink colour and
// face construction are fixed for everyone (rig.ts / theme.ts). A character is
// identified by exactly four things, so they stay recognisable at thumbnail size:
//   1. accent colour   (one per character, on ONE accessory only)
//   2. accessory       (an outfit: hoodie, dress, jacket, overalls, tee; or a single item: sneakers, backpack, headphones, tie, bow…)
//   3. head feature    (hair shape drawn in solid ink)
//   4. scale           (height, 0.85 … 1.12)
export type Accessory = "backpack" | "headphones" | "scarf" | "tie" | "bow" | "cap" | "headband" | "tee" | "hoodie" | "dress" | "jacket" | "overalls" | "sneakers" | "dye" | "none";
export type HairShape = "curl" | "spikes" | "ponytail" | "flat" | "sweep" | "bun" | "none";
export interface Design {
  id: string; name: string;
  accent: AccentName | string;
  accessory: Accessory;
  hair: HairShape;
  scale: number;
  glasses?: boolean;
}
export const accentHex = (a: string) => (a in ACCENT ? ACCENT[a as AccentName] : a);

/** The core recurring cast. Reuse these across every video; add new ones with the same four-slot recipe. */
export const CAST: Record<string, Design> = {
  pip: { id: "pip", name: "Pip", accent: "orange", accessory: "hoodie", hair: "curl", scale: 1 },      // the hero: curious, optimistic, a little overconfident
  dot: { id: "dot", name: "Dot", accent: "teal", accessory: "dress", hair: "ponytail", scale: 0.95 },  // the friend: dry, clever, the one who knows the odds
  rex: { id: "rex", name: "Rex", accent: "violet", accessory: "jacket", hair: "sweep", scale: 1.08, glasses: true }, // the boss / rival: serious, easily flustered
  bo:  { id: "bo", name: "Bo", accent: "yellow", accessory: "overalls", hair: "spikes", scale: 0.88 }, // the kid / sidekick: loud, fast, chaotic
  extra: { id: "extra", name: "", accent: "grey", accessory: "none", hair: "none", scale: 0.97 },      // background crowd: no accent, no hair
};

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * Resolve a story.json character into a design: `design` id from CAST, explicit `style`
 * overrides, then keywords in `look` (e.g. "pink hoodie, spiky hair, tall"), then a stable hash.
 */
export const designOf = (c: { id: string; name?: string; look?: string; design?: string; style?: Partial<Design> }): Design => {
  const base = CAST[c.design ?? c.id];
  if (base) return { ...base, name: c.name ?? base.name, ...(c.style ?? {}) };
  const t = `${c.look ?? ""}`.toLowerCase(), h = hash(c.id);
  const accents = Object.keys(ACCENT).filter((k) => k !== "grey");
  const accent = accents.find((a) => t.includes(a)) ?? accents[h % accents.length];
  const accessory: Accessory = /hoodie/.test(t) ? "hoodie" : /dress|skirt/.test(t) ? "dress" : /jacket|suit|blazer/.test(t) ? "jacket" : /overalls|dungarees/.test(t) ? "overalls"
    : /shirt|\btee\b/.test(t) ? "tee" : /sneaker|shoes/.test(t) ? "sneakers" : /colou?red hair|dyed/.test(t) ? "dye"
    : /backpack|\bbag\b/.test(t) ? "backpack" : /headphone/.test(t) ? "headphones" : /scarf/.test(t) ? "scarf" : /\btie\b/.test(t) ? "tie" : /bow/.test(t) ? "bow" : /cap|hat/.test(t) ? "cap"
    : /headband|band/.test(t) ? "headband" : /extra|crowd|background/.test(t) ? "none" : (["hoodie", "tee", "jacket", "overalls", "sneakers"] as Accessory[])[(h >> 3) % 5];
  const hair: HairShape = /curl/.test(t) ? "curl" : /spik/.test(t) ? "spikes" : /ponytail/.test(t) ? "ponytail" : /flat/.test(t) ? "flat" : /sweep|swept|side part/.test(t) ? "sweep"
    : /bun/.test(t) ? "bun" : /bald|no hair/.test(t) ? "none" : (["curl", "spikes", "ponytail", "sweep", "bun", "none"] as HairShape[])[(h >> 6) % 6];
  const scale = /kid|child|small|short/.test(t) ? 0.86 : /tall|big/.test(t) ? 1.1 : 0.96 + ((h >> 9) % 4) * 0.03;
  return { id: c.id, name: c.name ?? c.id, accent: /extra|crowd/.test(t) ? "grey" : accent, accessory, hair, scale, glasses: /glasses/.test(t), ...(c.style ?? {}) };
};
