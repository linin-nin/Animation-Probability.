import path from "path";
import { Config } from "@remotion/cli/config";
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setOverwriteOutput(true);
// The shared theme loads Nunito from Google at render time. This film never uses it, so swap in a
// local stub: renders are then offline-safe and do not wait for the network.
Config.overrideWebpackConfig((c) => ({
  ...c,
  resolve: { ...c.resolve, alias: { ...(c.resolve?.alias as object), [path.resolve(process.cwd(), "src/stickman/font")]: path.resolve(process.cwd(), "src/films/give-up/font-stub.ts") } },
}));
