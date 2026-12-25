// contact sheet of PNG stills (resvg), 2 columns, timestamp label
import { Resvg } from "@resvg/resvg-js";
import * as fs from "fs";
const [dir, out] = process.argv.slice(2);
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".png") || f.endsWith(".jpg")).sort();
const COLS = Number(process.env.COLS || 2);
const W = 640, H = 360, rows = Math.ceil(files.length / COLS);
const body = files.map((f, i) => {
  const x = (i % COLS) * (W + 6), y = Math.floor(i / COLS) * (H + 6);
  const mime = f.endsWith(".png") ? "png" : "jpeg";
  return `<image x="${x}" y="${y}" width="${W}" height="${H}" href="data:image/${mime};base64,${fs.readFileSync(`${dir}/${f}`).toString("base64")}"/><rect x="${x}" y="${y}" width="96" height="24" fill="#000"/><text x="${x + 6}" y="${y + 18}" font-size="17" fill="#ff0" font-family="Hind Siliguri">${parseInt(f.slice(1), 10) / 10}s</text>`;
}).join("");
fs.writeFileSync(out, new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${(W + 6) * COLS}" height="${rows * (H + 6)}">${body}</svg>`, { font: { fontFiles: ["scripts/fonts/HindSiliguri-Bold.ttf"], loadSystemFonts: false } }).render().asPng());
