import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clamp } from "./util";

/** [start frame, dissolve-in length (0 = hard cut), shot] */
export type Shot = [number, number, React.FC<{ f: number }>];
/** Plays a shot list with dissolves and a vignette. `vignette(f)` 0…1 sets its strength. */
export const Play: React.FC<{ shots: Shot[]; total: number; vignette?: (f: number) => number; /** colour, 1 = full */ colour?: (f: number) => number }> = ({ shots, total, vignette = () => 1, colour }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ backgroundColor: "#0c0d18", filter: colour && colour(f) < 0.995 ? `saturate(${colour(f).toFixed(3)})` : undefined }}>
    {shots.map(([a, x, S], i) => {
      const next = shots[i + 1], end = next ? next[0] + next[1] : total;
      if (f < a || f >= end) return null;
      return <AbsoluteFill key={i} style={{ opacity: x ? clamp((f - a + 1) / (x + 1)) : 1 }}><svg width={1920} height={1080} viewBox="0 0 1920 1080"><S f={f - a} /></svg></AbsoluteFill>;
    })}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 48%, rgba(10,10,30,0) 58%, rgba(10,10,30,0.42) 100%)", opacity: vignette(f) }} />
  </AbsoluteFill>;
};
