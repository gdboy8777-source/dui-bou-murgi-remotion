import {bundle} from "@remotion/bundler";
import {renderStill, selectComposition} from "@remotion/renderer";
import fs from "node:fs";
const spec = (process.argv[2] || "Sheet:0").split(",").map((s) => s.trim()).filter(Boolean);
const scale = Number(process.argv[3] || 0.6);
const serveUrl = await bundle({entryPoint: "src/index.ts", webpackOverride: (c) => c});
fs.mkdirSync("out/stills", {recursive: true});
const cache = {};
for (const s of spec) {
  const [id, f] = s.split(":");
  cache[id] ??= await selectComposition({serveUrl, id, inputProps: {}});
  await renderStill({composition: cache[id], serveUrl, frame: Number(f), scale, imageFormat: "jpeg", jpegQuality: 88, output: `out/stills/${id}-${String(f).padStart(5, "0")}.jpg`});
  console.log("rendered", s);
}
