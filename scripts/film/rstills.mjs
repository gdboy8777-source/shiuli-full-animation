// Real Remotion (Chrome) stills.  usage: node scripts/film/rstills.mjs <outDir> sec sec ...
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill, openBrowser } from "@remotion/renderer";
import * as fs from "fs";
import * as path from "path";
const [out, ...secs] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/remotion/film-entry.tsx") });
const browser = await openBrowser("chrome");
const composition = await selectComposition({ serveUrl, id: "ShiuliFilm", puppeteerInstance: browser, inputProps: { noAudio: true } });
for (const s of secs) {
  await renderStill({ serveUrl, composition, puppeteerInstance: browser, frame: Math.round(Number(s) * 30), inputProps: { noAudio: true }, imageFormat: "jpeg", jpegQuality: 85, scale: 0.5, output: `${out}/t${String(Math.round(Number(s) * 10)).padStart(5, "0")}.jpg` });
}
await browser.close({ silent: true });
process.exit(0);
