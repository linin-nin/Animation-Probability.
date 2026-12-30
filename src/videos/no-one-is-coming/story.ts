import type { Scene, Story, TimedCaption, Actor, Beat } from "../../episode/types";
import type { ArtItem } from "../../world/Art";
import captions from "./captions.json";

// "កុំរង់ចាំគេមកជួយសង្គ្រោះអ្នក" (Don't wait for someone to rescue you), 16:9.
// Every scene starts on a narration line and every beat is placed on a spoken word, so the
// picture follows the recording. captions.json comes from forced alignment of the voice.
const C = captions as unknown as TimedCaption[];
const END = 374; // the voice ends at 372.6 s; the last picture holds a moment longer

type T = (line: number, word?: string) => number; // seconds from the scene start to a line (or a word in it)
type Start = number | [number, string];
const abs = (line: number, word?: string) => { const c = C[line]; if (!word) return c.a; const w = c.w.find(([s]) => s.includes(word)); if (!w) throw new Error(`"${word}" is not in line ${line}`); return w[1]; };
const plan: { at: number; make: (t: T) => Omit<Scene, "id"> }[] = [];
const S = (start: Start, make: (t: T) => Omit<Scene, "id">) => plan.push({ at: plan.length ? (typeof start === "number" ? abs(start) : abs(...start)) - 0.12 : 0, make });

const pip = (x: number, rest: Partial<Actor> = {}): Actor => ({ id: "pip", x, ...rest });
const who = (id: string, x: number, rest: Partial<Actor> = {}): Actor => ({ id, x, ...rest });
const b = (t: number, rest: Omit<Beat, "t">): Beat => ({ t, ...rest });
const a = (name: ArtItem["name"], rest: Omit<ArtItem, "name"> = {}): ArtItem => ({ name, ...rest });
const chapter = (n: string, text: string, color: string) => a("chapter", { sub: n, text, color });

// ── Opening: at the bottom of a hole, nobody comes ───────────────────────────
S(0, (t) => ({ place: "blank", cam: [{ t: 0, y: 330, z: 1.15 }, { t: t(1), y: 330, z: 1.05 }, { t: t(2) + 0.3, y: 560, z: 0.62 }],
  art: [a("pit")],
  actors: [pip(0, { pose: "sitFloor", face: "sad", facing: 1, beats: [b(1.3, { pose: "stand", face: "worried", look: [0, -4] }), b(t(1), { pose: "wave", face: "scared", emote: "!" }), b(t(1) + 1.5, { pose: "cheer", face: "scared" })] })] }));
S([2, "គ្មាន"], (t) => ({ place: "blank", hideCaption: true, cam: [{ t: 0, y: 560, z: 0.62 }, { t: 4, y: 520, z: 0.66 }],
  art: [a("pit"), a("title", { text: "កុំរង់ចាំគេមកជួយសង្គ្រោះអ្នក", t: 0.15 })],
  actors: [pip(0, { pose: "cheer", face: "scared", beats: [b(1, { pose: "stand", face: "sad" }), b(t(2, "ជួយ"), { pose: "tired", face: "sad", emote: "dots", emote_for: 3 })] })] }));

// ── Blame ────────────────────────────────────────────────────────────────────
S(3, (t) => ({ place: "park", time: "sunset", camera: "push", set: [{ name: "bench", x: -0.45 }],
  art: [a("bubble", { x: 0.42, y: 560, w: 560, h: 370, kind: "family", t: t(4) + 0.2, end: t(5) }), a("bubble", { x: 0.42, y: 560, w: 560, h: 370, kind: "doors", t: t(5) })],
  actors: [pip(-0.45, { y: 6, pose: "sitSad", face: "sad", facing: 1, beats: [b(t(4), { pose: "sit", face: "sad", look: [3, -3] }), b(t(5), { face: "worried" })] })] }));
S(6, (t) => ({ place: "mountain", camera: "static",
  art: [a("boulder", { x: -0.42, keys: [{ t: 0, x: -0.45, r: 0 }, { t: t(7), x: -0.12, r: 50 }, { t: 6, x: -0.05, r: 60 }] }), a("bubble", { x: 0.62, y: 560, w: 480, h: 360, kind: "success", t: t(7, "ជោគជ័យ"), flip: false })],
  actors: [pip(-0.84, { pose: "push", face: "angry", facing: 1, beats: [b(0, { to: -0.5, dur: t(7), move: "glide" }), b(1.2, { emote: "sweat" }), b(t(7), { pose: "tired", face: "sad" }), b(t(7, "ជោគជ័យ"), { pose: "stand", face: "sad", look: [4, -3] })] })] }));
S(8, () => ({ place: "city street", camera: "static", punch_at: [0.35],
  actors: [who("dot", -0.82, { pose: "shrug", face: "shocked" }), who("rex", 0.78, { pose: "shocked", face: "shocked" }), who("bo", 0.4, { pose: "stand", face: "scared" }),
    pip(-0.18, { z: 3, pose: "point", face: "angry", facing: -1, emote: "anger", beats: [b(0.9, { facing: 1 }), b(1.7, { facing: -1, pose: "stomp" }), b(2.3, { facing: 1, pose: "point" })] } as Partial<Actor>)] }));
S(9, (t) => ({ place: "paper", camera: "push", art: [a("mark", { x: 0.36, y: 420, text: "?", h: 300, t: t(9, "ផ្លាស់") })],
  actors: [pip(-0.15, { pose: "armsCrossed", face: "angry", facing: 1, beats: [b(1, { pose: "think", face: "thinking" }), b(t(9, "អ្វីខ្លះ"), { pose: "shrug", face: "worried" })] })] }));
S(10, (t) => ({ place: "office", camera: "static",
  art: [a("say", { x: -0.12, y: 640, text: "គេ!", w: 210, color: "#e0434b", t: 0.4, end: t(11) }), a("card", { x: 0, y: 730, h: 62, text: "មិនមែនកំហុសខ្ញុំទេ!", t: t(12) })],
  actors: [who("rex", 0.52, { pose: "stand", face: "shocked", beats: [b(t(11), { pose: "sad", face: "sad" })] }),
    pip(-0.4, { pose: "point", face: "angry", facing: "rex", beats: [b(t(10, "ធូរស្រាល"), { pose: "happy", face: "happy", emote: "sparkle", facing: -1 }), b(t(12), { pose: "handsHips", face: "smug" })] })] }));
S(13, (t) => ({ place: "bus stop", camera: "static", shake_at: [t(13, "បាត់បង់")],
  art: [a("bus", { x: -2.6, y: 0, layer: "back", keys: [{ t: 0.3, x: -2.6 }, { t: 1.6, x: -0.1 }, { t: t(13, "បាត់បង់"), x: 0.15 }, { t: t(14) + 0.7, x: 3.2 }] })],
  actors: [who("dot", -0.62, { pose: "phone", hold: "phone", face: "neutral", facing: 1, z: 2 }),
    pip(-0.05, { z: 3, pose: "angry", face: "angry", facing: "dot", beats: [b(0.7, { pose: "point" }), b(t(14) + 0.3, { pose: "shocked", face: "shocked", facing: 1, emote: "!" }), b(t(14) + 1, { pose: "reach", face: "scared", facing: 1 })] })] }));

// ── Three hard truths ────────────────────────────────────────────────────────
S(15, () => ({ place: "dramatic", camera: "push", art: [a("card", { x: 0, y: 715, text: "ការពិត ៣ យ៉ាង", h: 92, t: 0.9 })],
  actors: [pip(0, { pose: "armsCrossed", face: "determined", beats: [b(0.9, { pose: "handsHips" })] })] }));
S(16, (t) => ({ place: "bedroom", camera: "static", art: [a("bed", { x: 0 }), a("blanket", { x: 0 }), a("clock", { x: 0.75, y: 560, n: 300, v: 0.5 }), a("card", { x: 0, y: 640, text: "១. ខ្ជិល", sub: "កំហុសរបស់អ្នក", t: t(16, "ខ្ជិល") })],
  actors: [pip(-0.13, { y: 126, pose: "lie", face: "sleepy", facing: 1, beats: [b(0.2, { emote: "zzz", emote_for: 6 })] })] }));
S(17, (t) => ({ place: "city street at sunset", weather: "clear", time: "night", camera: "static", art: [a("raincloud", { at: "pip.top", y: 130 }), a("card", { x: 0.48, y: 560, text: "២. មិនសប្បាយចិត្ត", h: 66, sub: "កំហុសរបស់អ្នក", t: t(17, "សប្បាយ") })],
  actors: [pip(-0.55, { pose: "sad", face: "sad", facing: 1, beats: [b(0.1, { to: -0.3, move: "walk", dur: 3.2, pose: "sad" })] })] }));
S(18, (t) => ({ place: "living room", camera: "static", art: [a("sofa", { x: -0.2 }), a("clock", { x: 0.62, y: 640, n: 20, v: 1.6 }), a("card", { x: 0.58, y: 370, text: "៣. ពន្យារពេល", h: 66, sub: "ចាំស្អែកសិនចុះ…", t: 0.12, end: t(18, "គ្រប់") })],
  actors: [pip(-0.25, { y: 8, pose: "sit", face: "sleepy", hold: "phone", facing: 1, beats: [b(t(18, "គ្រប់"), { face: "worried", hold: null, look: [4, -3] }), b(t(18, "គ្រប់") + 1.2, { pose: "stand", y: 0, face: "thinking" })] })] }));
S(19, (t) => ({ place: "park", camera: "push", art: [a("signpost", { x: 0.3, text: "បន្ទោស", sub: "ធ្វើសកម្មភាព" })],
  actors: [pip(-0.45, { pose: "think", face: "thinking", facing: 1, beats: [b(t(19, "សកម្មភាព"), { pose: "point", face: "happy", emote: "!" }), b(t(20), { pose: "stand", face: "determined" }), b(t(20) + 0.3, { to: 1.7, move: "run" })] })] }));

// ── Four points ──────────────────────────────────────────────────────────────
S(21, () => ({ place: "stage", camera: "static", talker: "pip",
  art: ["១", "២", "៣", "៤"].map((n, i) => a("card", { x: [-0.62, -0.32, 0.32, 0.62][i], y: [420, 600, 600, 420][i], text: n, h: 110, t: 0.5 + i * 0.3 })),
  actors: [pip(0, { pose: "explain", face: "happy", facing: 1 })] }));
S(22, (t) => ({ place: "paper", hideCaption: true, camera: "static", art: [chapter("១", "ឈប់បន្ទោសអ្នកដទៃ|ចាប់ផ្តើមទទួលខុសត្រូវ", "#ff6a3d")],
  actors: [pip(0.88, { pose: "point", face: "angry", facing: -1, beats: [b(t(22, "ហើយ"), { pose: "love", face: "determined", emote: "!" })] })] }));
S(23, (t) => ({ place: "blank", cam: [{ t: 0, y: 330, z: 0.92 }, { t: 8, y: 350, z: 1.06 }],
  art: [a("sky"), a("sea", { x: 0, y: 0, v: 0.25 }), a("boat", { x: 0, y: 110 }), a("hull", { x: 0, y: 110 }), a("seaFront", { x: 0, y: 40, v: 0.25 }), a("label", { x: 0.5, y: 610, text: "ជីវិតរបស់ខ្ញុំ", h: 74, color: "#d9481a", t: t(25) + 0.3 })],
  actors: [pip(-0.24, { y: 100, pose: "steer", face: "determined", facing: 1, beats: [b(t(25), { face: "happy" }), b(t(25, "ខ្លួនឯង"), { face: "determined" })] })] }));
S(26, (t) => ({ place: "library", camera: "push", set: [{ name: "chair", x: -0.12 }, { name: "table", x: 0.12, w: 0.9 }], art: [a("books", { x: 0.3, y: 196, n: 5, layer: "front" }), a("notebook", { x: 0.05, y: 196, layer: "front" })],
  actors: [pip(-0.12, { pose: "write", face: "thinking", facing: 1, beats: [b(t(26, "ខិតខំ"), { face: "determined", emote: "idea" })] })] }));
S(27, () => ({ place: "gym", camera: "static", art: [a("barbell", { at: "pip.hands", layer: "front" }), a("treadmill", { x: 0.45 })],
  actors: [pip(-0.35, { pose: "press", face: "determined", facing: 1, beats: [b(1, { emote: "sweat" }), b(3, { emote: "sweat" })] }), who("dot", 0.43, { y: 44, pose: "runInPlace", face: "happy", facing: 1 })] }));
S([28, "ញ៉ាំ"], () => ({ place: "kitchen", camera: "static", set: [{ name: "table", x: 0.1 }, { name: "chair", x: -0.25 }], art: [a("meal", { x: 0.06, y: 200, layer: "front" }), a("juice", { x: 0.3, y: 198, n: 1 })],
  actors: [pip(-0.25, { pose: "sit", face: "joy", facing: 1, beats: [b(0.3, { emote: "hearts" })] })] }));
S(29, (t) => ({ place: "city", camera: "static",
  actors: [pip(-1.6, { hold: "briefcase", face: "happy", beats: [b(0, { to: -0.38, dur: 2.5 }), b(t(30, "ជួប"), { pose: "handshake", face: "joy", hold: null, facing: 1 })] }),
    who("rex", 1.6, { face: "neutral", beats: [b(0.6, { to: 0.16, dur: 3 }), b(t(30, "ជួប"), { pose: "handshake", face: "happy", facing: -1 })] })] }));
S(31, (t) => ({ place: "paper", cam: [{ t: 0, y: 380, z: 1 }, { t: 3, y: 380, z: 0.95 }], art: [a("network", { x: 0, y: 330, v: 0, keys: [{ t: 0.1, v: 0 }, { t: t(31, "ច្រើន"), v: 1 }] })],
  actors: [pip(0, { pose: "wave", face: "joy" })] }));
S(32, (t) => ({ place: "gym", camera: "static", punch_at: [t(32, "ជំនួស") + 0.3], set: [{ name: "chair", x: 0.5, facing: -1 }], art: [a("treadmill", { x: -0.4 }), a("mark", { x: 0.5, y: 640, kind: "cross", t: t(32, "បានទេ") - 0.2, k: 2 })],
  actors: [who("rex", -0.42, { y: 44, pose: "runInPlace", face: "dizzy", facing: 1, beats: [b(0.4, { emote: "sweat" })] }),
    pip(0.5, { pose: "sit", face: "smug", facing: -1, beats: [b(t(32, "ជំនួស"), { face: "shocked", emote: "!?" })] })] }));
S(33, (t) => ({ place: "mountain", cam: [{ t: 0, x: -0.3, y: 330, z: 1.05 }, { t: t(34) + 1.6, x: 0.3, y: 430, z: 0.88 }], art: [a("stairs", { x: -0.62, n: 6, w: 150, h: 62 })],
  actors: [pip(-0.92, { face: "determined", facing: 1, beats: [...[0, 1, 2, 3, 4, 5].map((i) => b(0.35 + i * 0.52, { to: -0.62 + ((i * 150 + 75) * 0.98) / 640, y: (i + 1) * 62, dur: 0.46, move: "walk" as const })), b(3.6, { pose: "proud", face: "joy", emote: "sparkle" })] })] }));
S(35, (t) => ({ place: "thought", camera: "push", art: [a("scribble", { at: "pip.top", y: 90, v: 0, keys: [{ t: 0.4, v: 0 }, { t: t(37, "អវិជ្ជមាន"), v: 1 }] }), a("label", { x: -0.62, y: 470, text: "បារម្ភ", h: 72, color: "#5d5968", t: t(37, "បារម្ភ") }), a("label", { x: 0.62, y: 470, text: "គំនិតអវិជ្ជមាន", h: 64, color: "#5d5968", t: t(37, "អវិជ្ជមាន") })],
  actors: [pip(0, { pose: "stomp", face: "angry", facing: 1, beats: [b(1.4, { pose: "shrug", face: "angry" }), b(t(36), { pose: "nervous", face: "worried" }), b(t(37, "អវិជ្ជមាន"), { pose: "cry", face: "sad" })] })] }));
S(38, (t) => ({ place: "bedroom", time: "night", camera: "push", art: [a("bed", { x: 0 }), a("blanket", { x: 0, color: "#7b5cff" }), a("clock", { x: 0.75, y: 560, n: 90, v: 0.15 }), ...["?", "!?", "…"].map((s, i) => a("say", { x: -0.62 + i * 0.36, y: 430 + (i % 2) * 130, text: s, t: 0.5 + i * 0.8, layer: "front" })), a("scribble", { x: -0.42, y: 330, k: 0.7, v: 0, keys: [{ t: t(39), v: 0 }, { t: t(39) + 2, v: 1 }] })],
  actors: [pip(-0.13, { y: 126, pose: "lie", face: "worried", facing: 1, beats: [b(t(39), { face: "scared" })] })] }));

// ── Today or tomorrow ────────────────────────────────────────────────────────
S(40, (t) => ({ place: "dramatic", camera: "static", punch_at: [t(40, "ចាត់")], actors: [pip(0, { pose: "stand", face: "neutral", beats: [b(0.5, { face: "determined" }), b(t(40, "ចាត់"), { pose: "fistPump", face: "determined", emote: "!" })] })] }));
S(41, (t) => ({ place: "blank", camera: "static", art: [a("split", {}), a("card", { x: -0.72, y: 690, text: "ថ្ងៃនេះ", t: t(41, "ថ្ងៃនេះ") - 0.2 }), a("card", { x: 0.72, y: 690, text: "ថ្ងៃស្អែក", color: "#5a5f86", t: t(42, "ថ្ងៃស្អែក") - 0.2 }), a("sofa", { x: 0.75, k: 0.9 }), a("mark", { x: 0, y: 470, text: "?", h: 260, t: t(43) })],
  actors: [pip(-0.72, { pose: "stand", face: "determined", facing: 1, beats: [b(0.4, { pose: "runInPlace" })] }), who("pip2", 0.72, { y: 0, pose: "sit", face: "sleepy", facing: -1, beats: [b(t(42), { emote: "zzz", emote_for: 6 })] })] }));

// ── The tree proverb ─────────────────────────────────────────────────────────
S(44, () => ({ place: "farm", time: "sunset", camera: "push", transition: "fade", art: [a("plant", { x: 0.45, v: 1 })], actors: [pip(-0.4, { pose: "handsBack", face: "thinking", facing: 1, beats: [b(0.8, { look: [4, -4] })] })] }));
S(45, (t) => ({ place: "flashback", camera: "static", transition: "fade", art: [a("plant", { x: 0.18, v: 0, keys: [{ t: 0.9, v: 0.02 }, { t: 2.2, v: 0.16 }, { t: t(46), v: 0.2 }, { t: t(46) + 1.5, v: 1 }] }), a("card", { x: -0.55, y: 670, text: "២០ ឆ្នាំមុន", h: 80, t: t(46, "២០") - 0.1 })],
  actors: [who("kid", -0.18, { pose: "plant", face: "happy", facing: 1, beats: [b(t(46), { pose: "stand", face: "love", look: [3, -4] }), b(t(46) + 0.4, { pose: "cheer", face: "joy" })] })] }));
S(47, (t) => ({ place: "farm", camera: "push", transition: "fade", art: [a("plant", { x: 0.2, v: 0, keys: [{ t: 0.9, v: 0 }, { t: t(48), v: 0.1 }, { t: t(48) + 1.2, v: 0.3 }] }), a("card", { x: -0.1, y: 670, text: "ពេលនេះ!", h: 92, t: t(48, "នេះឯង") - 0.15 })],
  actors: [pip(-0.24, { pose: "plant", face: "determined", facing: 1, beats: [b(1.7, { pose: "pour", hold: "can", face: "happy" })] })] }));

// ── Point 2: mistakes ────────────────────────────────────────────────────────
S(49, (t) => ({ place: "paper", hideCaption: true, camera: "static", art: [chapter("២", "រាល់កំហុសទាំងអស់|មិនសុទ្ធតែអាក្រក់ទេ", "#17b3a3"), a("rock", { x: 0.74 })], fx: [{ t: 1.05, kind: "puff", at: "pip" }],
  actors: [pip(1.6, { face: "happy", beats: [b(0, { to: 0.84, dur: 0.95 }), b(1, { pose: "flop", face: "dizzy", facing: -1 }), b(t(49, "មិន"), { pose: "sit", face: "embarrassed", y: -100 }), b(3.2, { pose: "stand", y: 0, face: "happy" })] })] }));
S(50, (t) => ({ place: "kitchen", camera: "static", art: [a("stove", { x: 0.55 })],
  actors: [pip(0.12, { pose: "panic", face: "scared", facing: 1, beats: [b(0.9, { pose: "sad", face: "embarrassed", emote: "sweat" }), b(t(51), { pose: "shrug", face: "embarrassed" }), b(t(51, "ជៀស"), { pose: "laugh", face: "laugh" })] }),
    who("dot", -1.3, { face: "happy", beats: [b(0, { to: -0.24, dur: 1.4 }), b(1.5, { pose: "pat", face: "happy", facing: "pip" }), b(t(51, "ជៀស"), { pose: "laugh", face: "laugh" })] })] }));
S(52, (t) => ({ place: "living room", camera: "static", art: [a("sofa", { x: 0, color: "#a9c0b4" }), a("cobweb", { x: -0.52, y: 300, t: t(53) }), a("clock", { x: 0.75, y: 620, v: 1.2 })],
  actors: [who("extra", 0, { y: 4, pose: "sit", face: "sleepy", facing: 1, beats: [b(0.3, { emote: "zzz", emote_for: 9 })] })] }));
S(54, (t) => ({ place: "lab", camera: "static", shake_at: [t(54, "កើតឡើង")], set: [{ name: "table", x: 0.3 }], art: [a("flasks", { x: 0.22, y: 196, end: t(54, "កើតឡើង") }), a("flasks", { x: 0.42, y: 196 })], fx: [{ t: t(54, "កើតឡើង"), kind: "flash", dur: 0.4 }, { t: t(54, "កើតឡើង"), kind: "bonk", at: "pip.hand" }],
  actors: [pip(-0.16, { pose: "reach", face: "thinking", facing: 1, beats: [b(t(54, "កើតឡើង"), { pose: "shocked", face: "shocked", emote: "shock" }), b(t(55), { pose: "shrug", face: "embarrassed", emote: "steam" }), b(t(55) + 0.7, { face: "joy" })] })] }));
S(56, (t) => ({ place: "playground", camera: "static", art: [a("card", { x: 0, y: 730, text: "នេះជាកំហុសរបស់ខ្ញុំ", h: 64, t: t(56, "កំហុស") })],
  actors: [who("dot", 0.3, { pose: "armsCrossed", face: "angry", facing: "pip", beats: [b(t(57), { face: "neutral", pose: "stand" }), b(t(57) + 1.4, { pose: "happy", face: "happy" })] }), who("bo", 0.66, { pose: "cry", face: "cry", facing: "pip", beats: [b(t(57) + 1, { pose: "stand", face: "happy" })] }),
    pip(-0.35, { pose: "nervous", face: "embarrassed", facing: 1, beats: [b(t(56, "ទទួលខុសត្រូវ"), { pose: "love", face: "determined" }), b(t(57), { pose: "bow", face: "sad" }), b(t(57) + 1.4, { pose: "give", hold: "flower", face: "happy" })] })] }));
S(58, (t) => ({ place: "park", camera: "static", cam: [{ t: 0, x: -0.2, y: 330, z: 1 }, { t: t(59), x: 0, y: 420, z: 0.95 }], art: [a("stairs", { x: -0.45, n: 5, w: 150, h: 58, kind: "cross", v: 0, keys: [{ t: 0.1, v: 0 }, { t: 1.6, v: 1 }] }), a("label", { x: -0.2, y: 640, text: "កំហុស = ជណ្តើរ", h: 76, color: "#d9481a", t: 0.7 })],
  actors: [pip(-0.8, { pose: "think", face: "thinking", facing: 1, beats: [b(1.0, { face: "happy", pose: "idea" }), ...[0, 1, 2, 3, 4].map((i) => b(1.7 + i * 0.38, { pose: "stand", face: "determined", to: -0.45 + ((i * 150 + 75) * 0.98) / 640, y: (i + 1) * 58, dur: 0.34, move: "walk" as const }))] })] }));
S(60, () => ({ place: "spotlight", camera: "push", set: [{ name: "chair", x: 0 }], art: [a("orbit", { at: "pip.top", y: 115, n: 6, t: 0.3 })], actors: [pip(0, { pose: "sitSad", face: "sad", facing: 1 })] }));
S(62, (t) => ({ place: "forest", time: "night", weather: "fog", camera: "static", art: [a("glow", { at: "pip.hand", t: t(63), layer: "back", o: 0.9 }), a("mark", { x: 0.55, y: 420, text: "?", h: 210, color: "#f3eee4", t: 0.6, end: t(63) + 1.8 }), a("mark", { x: 0.85, y: 600, text: "?", h: 150, color: "#f3eee4", t: 1.1, end: t(63) + 2.3 })],
  actors: [pip(-0.5, { pose: "scared", face: "scared", facing: 1, beats: [b(t(63), { pose: "carry", face: "determined", hold: "lantern" }), b(t(63) + 0.7, { to: 0.7, dur: 2.6 })] })] }));
S(64, () => ({ place: "library", camera: "push", set: [{ name: "chair", x: -0.55 }], art: [a("card", { x: 0.32, y: 480, text: "George Bernard Shaw", h: 58, sub: "អ្នកនិពន្ធ", t: 0.2 })],
  actors: [who("shaw", -0.55, { pose: "sit", face: "smug", hold: "book", facing: 1 })] }));
S(65, (t) => ({ place: "park", camera: "static", fx: [{ t: 1.75, kind: "bonk", at: "pip.head" }], art: [a("rock", { x: 0.1 }), a("label", { x: -0.62, y: 690, text: "លើកទី ១", h: 72, t: 0.1 })],
  actors: [pip(-1.1, { face: "happy", beats: [b(0, { to: -0.02, dur: 1.6 }), b(1.65, { pose: "flop", face: "dizzy", facing: 1 }), b(t(65) + 3, { pose: "crouch", face: "thinking" })] })] }));
S(66, (t) => ({ place: "park", camera: "static", art: [a("rock", { x: 0.1 }), a("label", { x: -0.62, y: 690, text: "លើកទី ២", h: 72, t: 0.1 }), a("mark", { x: 0.45, y: 660, kind: "check", k: 1.9, t: 2.5 })],
  actors: [pip(-1.1, { face: "determined", beats: [b(0, { to: -0.2, dur: 1.4 }), b(1.45, { to: 0.1, y: 190, dur: 0.35, move: "run" }), b(1.8, { to: 0.42, y: 0, dur: 0.35, move: "run" }), b(2.2, { pose: "cheer", face: "joy", facing: 1 }), b(t(66) + 3.2, { pose: "proud", face: "happy" })] })] }));

// ── Point 3: control ─────────────────────────────────────────────────────────
S(67, (t) => ({ place: "paper", hideCaption: true, camera: "static", art: [chapter("៣", "គ្រប់គ្រងអ្វីដែល|អ្នកអាចគ្រប់គ្រងបាន", "#7b5cff")], actors: [pip(0.86, { pose: "think", face: "thinking", facing: -1, beats: [b(t(67, "អាច"), { pose: "fistPump", face: "determined" })] })] }));
S(68, (t) => ({ place: "graph", camera: "static", art: [a("circles", { x: 0, y: 420, k: 1.12, text: "គ្រប់គ្រងបាន", sub: "គ្រប់គ្រងមិនបាន", v: 0.5, keys: [{ t: t(69), v: 0.5 }, { t: t(69) + 0.4, v: 1 }] }), a("raincloud", { x: 0.58, y: 470, k: 1.05, t: t(69) + 0.4 })],
  actors: [pip(-0.56, { y: 150, pose: "explain", face: "happy", facing: 1, beats: [b(t(69), { pose: "shrug", face: "worried" })] })] }));
S(70, (t) => ({ place: "park", weather: "rain", camera: "static", art: [a("picnic", { x: 0.2 })],
  actors: [pip(-0.32, { pose: "sad", face: "cry", facing: 1, beats: [b(t(71), { pose: "cry", face: "cry" }), b(t(72), { pose: "stand", face: "neutral" }), b(t(72) + 0.5, { pose: "holdUp", hold: "umbrella", face: "happy" })] })] }));
S(73, (t) => ({ place: "desert", camera: "static", shake_at: [t(74, "មិន")], art: [a("wall", { x: 0.5, h: 720 }), a("plant", { x: -0.62, v: 0.12 }), a("mark", { x: -0.84, y: 150, kind: "check", k: 1.2, t: t(73, "អាច") }), a("mark", { x: 0.5, y: 790, kind: "cross", k: 1.5, t: t(74, "មិន") })],
  actors: [pip(-0.3, { pose: "pour", hold: "can", face: "happy", facing: -1, beats: [b(t(74) - 0.3, { hold: null, to: 0.16, dur: 0.5, move: "run" }), b(t(74) + 0.2, { pose: "push", face: "angry", facing: 1 }), b(t(74, "មិន"), { emote: "sweat" })] })] }));
S(75, () => ({ place: "blank", time: "night", shake_at: [0.5, 2], cam: [{ t: 0, y: 330, z: 0.8 }, { t: 3.4, y: 330, z: 0.9 }], art: [a("sky", { color: "#7f8aa3", kind: "storm", v: 0.25 }), a("sea", { v: 1 }), a("boat", { y: 110, keys: [{ t: 0, y: 90 }, { t: 0.9, y: 170 }, { t: 1.8, y: 80 }, { t: 2.7, y: 170 }, { t: 3.6, y: 100 }] }), a("hull", { y: 110, keys: [{ t: 0, y: 90 }, { t: 0.9, y: 170 }, { t: 1.8, y: 80 }, { t: 2.7, y: 170 }, { t: 3.6, y: 100 }] }), a("raincloud", { x: -0.6, y: 760, k: 1.7 }), a("raincloud", { x: 0.65, y: 800, k: 1.9 }), a("seaFront", { y: 30, v: 1 })],
  actors: [pip(-0.24, { y: 80, pose: "scared", face: "scared", facing: 1, beats: [b(0, { y: 160, dur: 0.9 }), b(0.9, { y: 70, dur: 0.9 }), b(1.8, { y: 160, dur: 0.9 }), b(2.7, { y: 90, dur: 0.9 })] })] }));
S(76, (t) => ({ place: "city street", camera: "push", art: [a("say", { x: -0.78, y: 660, text: "ហឺ…", h: 60, t: t(76, "គិត") - 0.6 }), a("say", { x: -0.42, y: 690, text: "?!", t: t(76, "គិត") - 0.35 }), a("say", { x: 0.45, y: 690, text: "♥", color: "#e0434b", t: t(76, "គិត") - 0.1, flip: true }), a("say", { x: 0.8, y: 660, text: "✗", color: "#e0434b", t: t(76, "គិត") + 0.15, flip: true })],
  actors: [who("dot", -0.78, { pose: "armsCrossed", face: "deadpan", facing: "pip" }), who("sam", -0.45, { pose: "think", face: "thinking", facing: "pip" }), who("kim", 0.45, { pose: "love", face: "love", facing: "pip" }), who("rex", 0.8, { pose: "handsHips", face: "angry", facing: "pip" }), pip(0, { z: 3, pose: "nervous", face: "worried", beats: [b(2, { pose: "shrug", face: "embarrassed" })] })] }));
S(77, (t) => ({ place: "graph", camera: "static", art: [a("plans", { x: 0.08, y: 300, v: 0, keys: [{ t: 0.2, v: 0 }, { t: t(77, "មកដល់"), v: 0.5 }, { t: t(78, "អ្វីៗ") - 0.3, v: 0.5 }, { t: t(78, "អត់"), v: 1 }] })],
  actors: [] }));
S(79, (t) => ({ place: "blank", cam: [{ t: 0, y: 330, z: 0.9 }, { t: 4, y: 350, z: 1.1 }], art: [a("sky", { color: "#c3d3dc" }), a("sea", { v: 0.75, keys: [{ t: 1, v: 0.75 }, { t: 4, v: 0.25 }] }), a("boat", { y: 110 }), a("hull", { y: 110 }), a("raincloud", { x: 0.8, y: 740, k: 1.5, keys: [{ t: 0.5, x: 0.8 }, { t: 4, x: 1.7 }] }), a("seaFront", { y: 40, v: 0.75, keys: [{ t: 1, v: 0.75 }, { t: 4, v: 0.25 }] })],
  actors: [pip(-0.24, { y: 100, pose: "scared", face: "worried", facing: 1, beats: [b(t(79, "គ្រប់គ្រង"), { pose: "steer", face: "determined", emote: "!" }), b(t(80, "បាន"), { face: "joy" })] })] }));
S(81, (t) => ({ place: "office", camera: "static", art: [a("sliders", { x: 0.42, y: 60, text: "ការខិតខំ|ម៉ោងរៀន|ពេលវេលា", sub: `${t(81, "ខិតខំ")},${t(82)},${t(83)}` })],
  actors: [pip(-0.35, { pose: "think", face: "thinking", facing: 1, beats: [b(t(81, "ខិតខំ"), { pose: "point", face: "determined" }), b(t(82), { pose: "reach" }), b(t(83), { pose: "point" })] })] }));
S(84, (t) => ({ place: "snowy mountain", weather: "snow", camera: "push", art: [a("signpost", { x: 0.35, text: "បោះបង់", sub: "បន្តទៅមុខ" })],
  actors: [pip(-0.5, { pose: "tired", face: "sad", facing: 1, beats: [b(t(84, "បោះបង់"), { face: "thinking", pose: "stand" }), b(t(84, "លំបាក"), { face: "determined" }), b(t(84, "លំបាក") + 0.2, { to: 0.6, move: "walk" })] })] }));
S(85, (t) => ({ place: "desert", camera: "static", art: [a("boulder", { x: 0.25, k: 1.9 }), a("battery", { at: "pip.top", y: 90, v: 1, keys: [{ t: 0.4, v: 1 }, { t: t(86, "បាន"), v: 0.08 }] })],
  actors: [pip(-0.36, { pose: "push", face: "angry", facing: 1, beats: [b(1, { emote: "sweat" }), b(t(86, "ផ្លាស់"), { pose: "tired", face: "dizzy" })] })] }));
S(87, (t) => ({ place: "farm", camera: "push", art: [a("plant", { x: 0.32, v: 0.05, keys: [{ t: 0.6, v: 0.05 }, { t: t(87, "បាន"), v: 0.62 }] }), a("battery", { at: "pip.top", y: 90, v: 0.1, keys: [{ t: 0.5, v: 0.1 }, { t: t(87, "បាន"), v: 1 }] })],
  actors: [pip(-0.1, { pose: "pour", hold: "can", face: "happy", facing: 1, beats: [b(t(87, "អាច"), { face: "joy" })] })] }));

// ── Point 4: your own life ───────────────────────────────────────────────────
S(88, (t) => ({ place: "paper", hideCaption: true, camera: "static", art: [chapter("៤", "ផ្តោតលើជីវិត|របស់ខ្លួនឯង", "#ff5c8a")], actors: [pip(0.86, { pose: "lookAround", face: "worried", facing: -1, beats: [b(t(88, "ខ្លួនឯង"), { pose: "proud", face: "happy" })] })] }));
S(89, () => ({ place: "subway", camera: "static",
  actors: ["kim", "sam", "pip", "lee", "nou"].map((id, i) => who(id, -0.8 + i * 0.4, { pose: "phone", hold: "phone", face: (["shocked", "smug", "worried", "laugh", "love"] as const)[i], facing: i < 3 ? 1 : -1, beats: i === 2 ? [b(1.6, { face: "sad" })] : [] })) }));
S(90, () => ({ place: "void", camera: "push", art: [a("eyes", {})], actors: [pip(0, { pose: "nervous", face: "worried", beats: [b(1.5, { pose: "scared", face: "scared", emote: "sweat" })] })] }));
S(91, (t) => ({ place: "bedroom", time: "night", camera: "static", art: [a("phonefeed", { x: 0.42, y: 0 }), a("label", { x: -0.5, y: 690, text: "នៅក្រោយគេ…", h: 66, color: "#5d5968", t: t(92, "ក្រោយ") })],
  actors: [pip(-0.4, { pose: "stand", face: "neutral", facing: 1, look: [4, -2], beats: [b(1.4, { face: "sad", pose: "sad" }), b(t(92), { pose: "tired", face: "cry" })] } as Partial<Actor>)] }));
S(93, (t) => ({ place: "bathroom", camera: "push", art: [a("mirror", { x: 0.35, pose: "think", face: "thinking" }), a("mark", { x: -0.62, y: 560, text: "?", h: 200, t: t(94, "ប្រសើរ") })],
  actors: [pip(-0.2, { pose: "think", face: "thinking", facing: 1, beats: [b(t(94), { pose: "stand", face: "worried" }), b(t(94, "ប្រសើរ"), { pose: "shrug", face: "sad" })] })] }));
S(95, (t) => ({ place: "park", camera: "static", art: [a("bubble", { x: 0.95, y: 760, w: 300, h: 190, text: "???", n: 90, t: 0.2 })], 
  actors: [who("rex", 0.6, { pose: "armsCrossed", face: "deadpan", facing: -1 }), pip(-0.1, { pose: "reach", face: "worried", facing: 1, beats: [b(1.1, { pose: "jump", y: 60 }), b(1.5, { y: 0, pose: "land" }), b(t(95, "បានទេ") - 0.3, { pose: "shrug", face: "deadpan" })] })] }));
S(96, () => ({ place: "restaurant", camera: "static", art: [a("say", { x: -0.86, y: 745, text: "ក្តៅ!", h: 62, w: 210, t: 0.2 }), a("say", { x: 0.36, y: 690, text: "ត្រជាក់!", h: 54, w: 270, t: 0.6, flip: true }), a("say", { x: 0.92, y: 640, text: "ផ្អែម!", h: 58, w: 230, t: 1, flip: true })],
  actors: [who("rex", -0.75, { pose: "angry", face: "angry", facing: 1 }), who("dot", 0.5, { pose: "handsHips", face: "angry", facing: -1 }), who("bo", 0.86, { pose: "stomp", face: "angry", facing: -1 }), pip(-0.4, { z: 3, face: "scared", hold: "cup", beats: [b(0, { to: 0.2, dur: 0.7, move: "run" }), b(0.8, { to: -0.4, dur: 0.7, move: "run" }), b(1.6, { to: -0.05, dur: 0.4, move: "run" }), b(2, { pose: "panic", face: "dizzy", emote: "sweat", hold: null })] })] }));
S(97, (t) => ({ place: "dramatic", camera: "static", art: ([["ការគិត", -0.62, 560, t(98, "គិត")], ["ការសម្រេចចិត្ត", 0.62, 560, t(98, "សម្រេច")], ["ការខិតខំ", -0.62, 270, t(99, "ខិតខំ")], ["សកម្មភាព", 0.62, 270, t(99, "សកម្មភាព")]] as [string, number, number, number][]).map(([s, x, y, at]) => a("card", { text: s, x, y, h: 68, t: at - 0.1 })),
  actors: [pip(0, { pose: "stand", face: "happy", beats: [b(t(98), { pose: "think", face: "thinking" }), b(t(98, "សម្រេច"), { pose: "handsHips", face: "determined" }), b(t(99), { pose: "fistPump" }), b(t(99, "សកម្មភាព"), { pose: "cheer", face: "joy" })] })] }));

// ── Closing ──────────────────────────────────────────────────────────────────
S(100, (t) => ({ place: "campsite", time: "night", camera: "push", transition: "fade", talker: "pip", actors: [pip(-0.42, { pose: "talk", face: "neutral", facing: 1, beats: [b(t(100, "ចងចាំ"), { pose: "pointUp", face: "happy" })] }), who("dot", 0.5, { pose: "stand", face: "happy", facing: -1 })] }));
S(101, (t) => ({ place: "rooftop", time: "sunset", camera: "push", art: [a("bubble", { x: 0.42, y: 600, w: 480, h: 330, kind: "dream", t: t(101, "អនាគត") - 0.2 })], actors: [pip(-0.3, { pose: "handsBack", face: "thinking", facing: 1, beats: [b(t(101, "អនាគត"), { pose: "love", face: "love" })] })] }));
S(102, (t) => ({ place: "stadium", camera: "static", art: [a("say", { x: -0.62, y: 660, text: "ស៊ូៗ!", w: 230, h: 62, t: 0.3 })],
  actors: [who("dot", -0.72, { pose: "cheer", face: "joy", facing: 1 }), who("rex", 0.62, { pose: "stand", face: "happy", facing: -1, beats: [b(t(102, "ដំបូន្មាន") - 0.4, { pose: "pointUp" }), b(t(103), { pose: "give", hold: "cup" })] }),
    pip(-0.2, { pose: "tired", face: "worried", facing: 1, beats: [b(0.9, { pose: "stand", face: "happy" }), b(t(103) + 0.7, { to: "rex", gap: 340, dur: 0.6 }), b(t(103) + 1.35, { pose: "give", face: "joy" })] })] }));
S(104, () => ({ place: "stadium", time: "sunset", camera: "static", art: [a("startline", { x: 0.95 })], 
  actors: [who("dot", -0.92, { pose: "wave", face: "happy", facing: 1 }), who("rex", -0.7, { pose: "wave", face: "happy", facing: 1 }), pip(-0.45, { z: 3, face: "determined", beats: [b(0.5, { to: 0.72, dur: 2.6, move: "run" }), b(3.1, { pose: "proud", face: "joy", facing: 1, emote: "sparkle" })] })] }));
S(105, (t) => ({ place: "classroom", camera: "static", set: [{ name: "chair", x: -0.55 }, { name: "table", x: -0.32, w: 0.72 }, { name: "chair", x: 0.35 }, { name: "table", x: 0.58, w: 0.72 }], art: [a("notebook", { x: -0.38, y: 196, layer: "front" }), a("books", { x: -0.2, y: 196, n: 3, layer: "front" }), a("meter", { x: -0.45, y: 660, text: "ចំណេះដឹង", w: 300, v: 0.1, keys: [{ t: 0.5, v: 0.1 }, { t: 3, v: 1 }] }), a("meter", { x: 0.45, y: 660, text: "ចំណេះដឹង", w: 300, color: "#e0434b", v: 0.04 })],
  actors: [who("dot", -0.55, { pose: "write", face: "determined", facing: 1 }), pip(0.35, { pose: "sitSad", face: "sleepy", facing: 1, beats: [b(0.2, { emote: "zzz", emote_for: 2.2 }), b(t(105, "ចំណេះដឹង"), { pose: "sit", face: "shocked", emote: "!?" })] })] }));
S(106, (t) => ({ place: "city", camera: "static", art: [a("awning", { x: 0.1, text: "ហាងខ្ញុំ" }), a("juice", { x: 0.12, y: 198, n: 3 }), ...[0, 1, 2, 3].map((i) => a("coin", { x: -0.55, y: 40 + i * 62, k: 0.9, t: t(106, "រីកចម្រើន") - 0.9 + i * 0.3 }))], set: [{ name: "table", x: 0.1 }],
  actors: [pip(0.1, { pose: "wave", face: "happy", facing: 1, beats: [b(1.6, { pose: "happy", face: "joy" })] }), who("kim", 1.6, { face: "happy", beats: [b(0.2, { to: 0.66, dur: 1.5 }), b(1.8, { pose: "give", facing: -1, face: "joy" })] }), who("lee", 1.9, { face: "happy", beats: [b(1.2, { to: 1.05, dur: 1.6 })] })] }));
S(107, (t) => ({ place: "dream", cam: [{ t: 0, y: 430, z: 0.88 }], art: [a("ladder", { x: 0.1, h: 560 }), a("bigstar", { x: 0.26, y: 925, k: 0.85 })],
  actors: [who("rex", -0.6, { pose: "shrug", face: "happy", facing: 1 }), pip(0.02, { z: 3, pose: "climb", face: "determined", facing: 1, beats: [b(0.1, { y: 420, dur: 2.5 }), b(2.7, { pose: "reach", face: "joy" }), b(t(107, "បាន"), { emote: "sparkle" })] })] }));
S(108, () => ({ place: "bus stop", time: "day", camera: "static", set: [{ name: "bench", x: -0.1 }], actors: [pip(-0.1, { y: 6, pose: "sit", face: "neutral", facing: 1 })] }));
S([108, "អង្គុយ"], () => ({ place: "bus stop", time: "sunset", weather: "wind", camera: "static", set: [{ name: "bench", x: -0.1 }], actors: [pip(-0.1, { y: 6, pose: "sit", face: "sleepy", facing: 1 })] }));
S([108, "ឱកាសល្អ"], () => ({ place: "bus stop", time: "night", weather: "snow", camera: "static", set: [{ name: "bench", x: -0.1 }], art: [a("cobweb", { x: -0.45, y: 235 })], actors: [pip(-0.1, { y: 6, pose: "sitSad", face: "sad", facing: 1 })] }));
S(109, (t) => ({ place: "courtroom", camera: "static", punch_at: [0.6], actors: [pip(-0.4, { pose: "point", face: "angry", facing: 1, beats: [b(1.4, { pose: "stomp", emote: "anger" })] }), who("extra", 0.15, { pose: "shrug", face: "worried", facing: -1 }), who("kim", 0.52, { pose: "shrug", face: "shocked", facing: -1 }), who("sam", 0.9, { pose: "shrug", face: "deadpan", facing: -1, beats: [b(t(109, "បញ្ហា"), { face: "sad" })] })] }));
S(110, (t) => ({ place: "bus stop", time: "sunset", camera: "static", punch_at: [t(110, "ក្រោក")], set: [{ name: "bench", x: -0.4 }], fx: [{ t: t(111) + 0.1, kind: "speedlines", dur: 1.4 }],
  actors: [pip(-0.4, { y: 6, pose: "sitSad", face: "sad", facing: 1, beats: [b(t(110, "អាច"), { pose: "sit", face: "thinking" }), b(t(110, "ក្រោក"), { pose: "stand", y: 0, face: "determined", emote: "!" }), b(t(110, "ចាប់ផ្តើម"), { pose: "fistPump" }), b(t(111), { to: 1.8, move: "run", pose: "stand" })] })] }));
S(112, () => ({ place: "paper", camera: "static", art: [a("orb", { at: "pip.handB", kind: "dull", text: "បន្ទោស", keys: [{ t: 1, k: 1, o: 1 }, { t: 1.9, k: 0.55, o: 0.5 }] }), a("orb", { at: "pip.hand", text: "ចាប់ផ្តើម", k: 1, v: 0.3, keys: [{ t: 1, k: 1, v: 0.3 }, { t: 1.9, k: 1.15, v: 1 }] })],
  actors: [pip(0, { pose: "holdUp", face: "thinking", facing: 1, beats: [b(1.2, { face: "determined" })] })] }));
S(113, (t) => ({ place: "stadium", camera: "static", art: [a("startline", { x: -0.12 }), a("meter", { x: -0.55, y: 690, text: "កំពុងត្រៀមខ្លួន…", sub: "%", w: 360, v: 0.6, keys: [{ t: 0.3, v: 0.6 }, { t: 1.5, v: 0.99 }] })],
  actors: [pip(-0.55, { pose: "nervous", face: "worried", facing: 1, beats: [b(1.8, { pose: "armsCrossed", face: "deadpan", emote: "dots" })] }), who("bo", -0.3, { z: 3, face: "joy", beats: [b(t(113, "អារម្មណ៍"), { to: 1.7, move: "run" })] })] }));
S(114, (t) => ({ place: "living room", camera: "static", set: [{ name: "door", x: 0.6 }, { name: "chair", x: -0.4 }],
  actors: [pip(-0.4, { pose: "sit", face: "worried", facing: 1, beats: [b(1.6, { emote: "dots" }), b(t(114, "ប្រាប់"), { pose: "stand", face: "thinking" }), b(t(114, "អ្នក") + 0.1, { pose: "pointUp", face: "determined", hold: "sign", label: "ខ្ញុំធ្វើបាន!", facing: 1 })] })] }));
S(115, (t) => ({ place: "street", camera: "push", art: [a("juice", { x: 0.35, y: 198, n: 3, t: t(116) - 0.3 }), a("label", { x: -0.55, y: 690, text: "អ្វីដែលអ្នកមាន", h: 60, color: "#d9481a", t: t(115, "អ្វី") }), a("label", { x: 0.05, y: 760, text: "កន្លែងដែលអ្នកនៅ", h: 60, color: "#17806f", t: t(116, "កន្លែង") }), a("label", { x: 0.62, y: 690, text: "សមត្ថភាពថ្ងៃនេះ", h: 60, color: "#5b3fd0", t: t(117, "សមត្ថភាព") })], set: [{ name: "box", x: -0.68 }, { name: "table", x: 0.35 }],
  actors: [pip(-0.42, { pose: "carry", face: "happy", facing: 1, beats: [b(1, { to: 0.02, dur: 1 }), b(2.1, { pose: "handsHips", face: "determined" }), b(t(117, "សមត្ថភាព"), { pose: "fistPump", face: "joy" })] })] }));
S(118, (t) => ({ place: "blank", cam: [{ t: 0, y: 330, z: 1.05 }, { t: 2.2, y: 330, z: 1.05 }, { t: t(119) + 2.4, y: 900, z: 0.72 }], transition: "fade", art: [a("pit")],
  actors: [pip(0.05, { pose: "stand", face: "sad", facing: 1, beats: [b(0.6, { look: [0, -4] }), b(t(118, "គ្មាន") + 0.4, { face: "neutral" }), b(t(118, "សង្គ្រោះ"), { face: "determined", emote: "!" }), b(t(118, "សង្គ្រោះ") + 0.6, { to: 0.34, dur: 0.35 }), b(t(119) - 0.2, { pose: "climb", y: 900, dur: 3.1 })] })] }));
S(120, (t) => ({ place: "blank", cam: [{ t: 0, x: 0.1, y: 1120, z: 0.95 }, { t: 4, x: 0.62, y: 1300, z: 0.8 }], art: [a("pit"), a("confettiPop", { x: 0.9, y: 1000, t: t(120, "ក្រោក") + 0.1, pop: false })], punch_at: [],
  actors: [pip(0.4, { y: 820, pose: "climb", face: "determined", facing: 1, beats: [b(0.1, { y: 1010, dur: 0.45 }), b(0.56, { to: 0.85, y: 1000, dur: 0.4 }), b(1.0, { pose: "cheer", face: "joy" }), b(3, { pose: "proud", face: "happy" })] })] }));
S([120, "រស់"], () => ({ place: "beach", time: "sunset", camera: "static", fx: [{ t: 0, kind: "speedlines", dur: 1.2 }], actors: [pip(-0.9, { face: "joy", beats: [b(0, { to: 0.75, dur: 2.6, move: "run" })] }), who("dot", -1.3, { face: "joy", beats: [b(0, { to: 0.35, dur: 2.7, move: "run" })] }), who("bo", -1.7, { face: "joy", beats: [b(0, { to: 0, dur: 2.8, move: "run" })] })] }));
S(121, (t) => ({ place: "farm", camera: "push", transition: "fade", art: [a("plant", { x: 0.35, v: 0.25, keys: [{ t: t(121, "អនាគត"), v: 0.25 }, { t: t(122, "សម្រេចចិត្ត"), v: 1 }] })],
  actors: [pip(-0.2, { pose: "pour", hold: "can", face: "happy", facing: 1, beats: [b(t(122, "សម្រេចចិត្ត"), { pose: "stand", hold: null, face: "love", look: [3, -4] }), b(t(122, "ថ្ងៃនេះ"), { pose: "proud", face: "happy" })] })] }));
S(123, () => ({ place: "farm", time: "sunset", cam: [{ t: 0, y: 330, z: 1.05 }, { t: 4.5, y: 400, z: 0.88 }], art: [a("plant", { x: 0.42, v: 1 }), a("title", { text: "ចាប់ផ្តើមថ្ងៃនេះ!", t: 2.75, h: 100, y: 0.16 })],
  actors: [pip(-0.3, { pose: "stand", face: "thinking", facing: 1, beats: [b(1, { face: "happy" }), b(2.75, { pose: "handsHips", face: "joy" })] })] }));

const scenes: Scene[] = plan.map(({ at, make }, i) => {
  const t: T = (line, word) => Math.max(0, abs(line, word) - at);
  return { id: i + 1, ...make(t), dur: (Math.round((plan[i + 1]?.at ?? END) * 30) - Math.round(at * 30)) / 30 };
});

export const story: Story = {
  meta: { title: "កុំរង់ចាំគេមកជួយសង្គ្រោះអ្នក", fps: 30, format: "landscape", captions: true },
  characters: [
    { id: "pip", design: "pip" }, { id: "pip2", design: "pip" }, { id: "dot", design: "dot" }, { id: "rex", design: "rex" }, { id: "bo", design: "bo" }, { id: "extra", design: "extra" },
    { id: "kid", design: "pip", style: { scale: 0.7 } },
    { id: "shaw", style: { accent: "#8a6f5a", accessory: "jacket", hair: "sweep", scale: 1.05, glasses: true } },
    { id: "kim", look: "pink hoodie, bun" }, { id: "sam", look: "green t-shirt, flat hair" }, { id: "lee", look: "yellow jacket, curl" }, { id: "nou", look: "violet dress, bun" },
  ],
  scenes, captions: C,
};
