import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const [,, comp, outDir, ...frames] = process.argv;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const opts = { serveUrl, id: comp, browserExecutable: "/opt/pw-browsers/chromium" };
const composition = await selectComposition(opts);
for (const f of frames) {
  await renderStill({ ...opts, composition, frame: Number(f), output: `${outDir}/f${String(f).padStart(4, "0")}.png` });
  console.log("done", f);
}
