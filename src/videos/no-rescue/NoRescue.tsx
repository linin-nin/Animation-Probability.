import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Caption, FPS, SceneProps, T } from "./kit";
import { Climb, Pit } from "./pit";
import { Blame, Ifs, Later, Lazy, Sad, Three, Train } from "./middle";

const SCENES: Record<string, React.FC<SceneProps>> = { pit: Pit, ifs: Ifs, blame: Blame, train: Train, three: Three, lazy: Lazy, sad: Sad, later: Later, climb: Climb };
/** Phrases the picture itself writes in big type: no caption for these. */
const BIG = new Set(["a4", "d2", "f1", "j4"]);
const FADE = 9; // frames of crossfade (rules cut hard)
export const noRescueFrames = Math.ceil(T.total * FPS);

const Scene: React.FC<{ id: string; start: number; end: number }> = ({ id, start, end }) => {
  const f = useCurrentFrame(), C = SCENES[id], by = Object.fromEntries(T.phrases.map((p) => [p.id, p]));
  const hard = start === 0 || ["three", "lazy", "sad", "later"].includes(id);
  return <AbsoluteFill style={{ opacity: hard ? 1 : interpolate(f, [0, FADE], [0, 1], { extrapolateRight: "clamp" }), background: "#1c1a24" }}>
    <C s={f / FPS} at={(p) => by[p].start - start} end={(p) => by[p].end - start} dur={end - start} /></AbsoluteFill>;
};
export const NoRescue: React.FC<{ sound?: boolean }> = ({ sound = false }) => {
  const s = useCurrentFrame() / FPS;
  return <AbsoluteFill style={{ background: "#1c1a24", overflow: "hidden" }}>
    {T.scenes.map((c) => { const a = Math.round(c.start * FPS), b = Math.round(c.end * FPS); return <Sequence key={c.id} from={a} durationInFrames={b - a + FADE}><Scene id={c.id} start={c.start} end={c.end} /></Sequence>; })}
    {T.phrases.map((p, i) => { const nx = T.phrases[i + 1]?.start ?? 1e9, b = Math.min(p.end + 0.3, nx - 0.1); return !BIG.has(p.id) && s > p.start - 0.1 && s < b + 0.15 ? <Caption key={p.id} text={p.text} s={s} a={p.start} b={b} /> : null; })}
    {sound && <Audio src={staticFile("no-rescue/mix.wav")} />}
  </AbsoluteFill>;
};
