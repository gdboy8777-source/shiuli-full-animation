// Fast local stills (no Chrome):  esbuild bundle + resvg.  usage: node stills.mjs <outDir> sec sec ...
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Resvg } from "@resvg/resvg-js";
import * as fs from "fs";
import { Film, FPS } from "../../src/film/Film";

const [out, ...secs] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const fontFiles = ["public/fonts/HindSiliguri-SemiBold.ttf", "public/fonts/HindSiliguri-Bold.ttf"];
for (const s of secs) {
  const svg = renderToStaticMarkup(<Film frame={Math.round(Number(s) * FPS)} />).replace('width="100%" height="100%"', 'width="1920" height="1080"');
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 640 }, font: { fontFiles, loadSystemFonts: false, defaultFontFamily: "Hind Siliguri" } }).render().asPng();
  fs.writeFileSync(`${out}/t${String(Math.round(Number(s) * 10)).padStart(5, "0")}.png`, png);
}
