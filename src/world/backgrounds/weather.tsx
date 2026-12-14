import React from "react";
import { Ctx, Weather, rnd, range } from "./kit";

// Weather is an overlay usable with ANY background. `layer` back = behind the cast (dense),
// front = in front of the cast (sparse, faint) so characters stay readable.
export const WeatherLayer: React.FC<{ c: Ctx; weather: Weather; layer: "back" | "front" }> = ({ c, weather, layer }) => {
  const front = layer === "front", n = front ? 0.35 : 1, f = c.f;
  switch (weather) {
    case "rain": case "storm": {
      const k = weather === "storm" ? 1.6 : 1, count = Math.round(110 * n * k);
      return <g opacity={front ? 0.45 : 0.7}>
        {range(0, count, 1).map((i) => { const sp = 34 + rnd(i) * 12, y = ((f * sp + rnd(i + 3) * c.H * 2) % (c.H + 200)) - 100, x = c.x0 + rnd(i + 7) * c.bw - y * 0.25;
          return <path key={i} d={`M ${x} ${y} l ${-14 * k} ${60}`} stroke="#9fb6c6" strokeWidth={front ? 5 : 4} strokeLinecap="round" />; })}
        {!front && weather === "storm" && f % 90 < 4 && <rect x={c.x0} y={-c.H} width={c.bw} height={c.H * 3} fill="#ffffff" opacity={0.5} />}
        {!front && range(c.x0, c.x1, 220).map((x, i) => { const p = ((f * 0.05 + rnd(i)) % 1); return <ellipse key={i} cx={x + rnd(i + 2) * 150} cy={c.G + 10} rx={10 + p * 40} ry={3 + p * 8} fill="none" stroke="#9fb6c6" strokeWidth={3} opacity={1 - p} />; })}
      </g>;
    }
    case "snow":
      return <g>{range(0, Math.round(90 * n), 1).map((i) => { const sp = 1.6 + rnd(i) * 2, y = ((f * sp + rnd(i + 3) * c.H * 2) % (c.H + 100)) - 50, x = c.x0 + rnd(i + 7) * c.bw + Math.sin(f * 0.03 + i) * 30;
        return <circle key={i} cx={x} cy={y} r={(front ? 9 : 5) + rnd(i + 1) * 5} fill="#ffffff" opacity={front ? 0.7 : 0.9} />; })}</g>;
    case "fog":
      return <g>{range(0, front ? 2 : 5, 1).map((i) => <ellipse key={i} cx={c.x0 + ((f * (0.4 + i * 0.15) + i * 600) % c.bw)} cy={c.G - (80 + i * 160) * c.s} rx={c.W * 0.6} ry={90 * c.s} fill="#ffffff" opacity={front ? 0.18 : 0.35} />)}</g>;
    case "wind":
      return <g>
        {range(0, Math.round(16 * n), 1).map((i) => { const x = ((f * 26 + rnd(i) * c.bw) % (c.bw)) + c.x0, y = c.G - rnd(i + 4) * c.H * 0.9;
          return <path key={i} d={`M ${x} ${y} q 60 -12 120 0 t 120 0`} stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />; })}
        {range(0, Math.round(10 * n), 1).map((i) => { const x = ((f * 18 + rnd(i + 11) * c.bw) % c.bw) + c.x0, y = c.G - rnd(i + 6) * c.H * 0.7 + Math.sin(f * 0.1 + i) * 30;
          return <ellipse key={`l${i}`} cx={x} cy={y} rx={14} ry={7} fill={i % 2 ? "#d9a66b" : "#b9c98a"} transform={`rotate(${f * 8 + i * 40} ${x} ${y})`} />; })}
      </g>;
    default: return null;
  }
};
