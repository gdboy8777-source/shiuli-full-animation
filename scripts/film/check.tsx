// Static QA over the whole timeline: framing, speakers on screen, Mitu age, cow counts.
import { LINES } from "../../src/film/lines";
import { frameState, STARTS, DURATION, FPS } from "../../src/film/Film";
import { SHOTS } from "../../src/film/shots";
import { heightOf, scaleOf } from "../../src/film/person";
import { cowScale, COW_EXT } from "../../src/film/animals";

const errs: string[] = [];
for (let i = 1; i < STARTS.length; i++) if (!(STARTS[i] > STARTS[i - 1])) errs.push(`shot order ${i} at=${SHOTS[i].at}`);
const view = (c: { x: number; y: number; z: number }) => [c.x - 960 / c.z, c.x + 960 / c.z, c.y - 540 / c.z, c.y + 540 / c.z];
LINES.forEach((l, i) => {
  for (const u of [0.1, 0.5, 0.97]) {
    const st = frameState(Math.round((l.a + (l.b - l.a) * u) * FPS));
    if (st.caption !== i) errs.push(`line ${i} caption mismatch ${st.caption}`);
    const people = st.items.flatMap((it) => ("p" in it ? [it.p] : []));
    if (l.who !== "narr" && !people.some((p) => p.who === l.who)) errs.push(`line ${i} speaker ${l.who} not on screen (shot ${st.shot.at})`);
    if (i >= 235) for (const p of people) if (p.who === "mitu" && p.age !== 2) errs.push(`line ${i} small Mitu after grown-up line`);
  }
});
let twelve = 0;
for (let f = 0; f < DURATION; f += 15) {
  const st = frameState(f);
  const [x0, x1, y0] = view(st.cam);
  const settled = st.ctx.t > 4 && st.ctx.u < 0.98;
  for (const it of st.items) {
    if ("p" in it) {
      const p = it.p, s = scaleOf(p), half = 62 * s;
      if (p.x < -200 || p.x > 2120) continue; // fully off stage
      if (p.pose === "walk" && (st.ctx.t < 4 || st.shot.items.toString().includes("c.u"))) continue; // entering / exiting
      if (p.x - half < x0 || p.x + half > x1) errs.push(`x-crop ${p.who} x=${p.x | 0} shot ${st.shot.at} t=${(f / FPS).toFixed(1)}`);
      if (p.y - heightOf(p) - 10 < y0) errs.push(`head-crop ${p.who} shot ${st.shot.at} t=${(f / FPS).toFixed(1)}`);
    } else if ("cow" in it) {
      const c = it.cow, s = cowScale(c), d = c.dir ?? 1;
      const a = c.x + (d > 0 ? COW_EXT.left : -COW_EXT.right) * s, b = c.x + (d > 0 ? COW_EXT.right : -COW_EXT.left) * s;
      if (a < x0 - 4 || b > x1 + 4 || c.y + COW_EXT.top * s < y0) errs.push(`cow-crop [${a | 0},${b | 0}] view[${x0 | 0},${x1 | 0}] shot ${st.shot.at}`);
    }
  }
  const n = st.items.filter((it) => "cow" in it).length;
  if (st.shot.chip?.includes("১২")) { twelve++; if (n !== 12) errs.push(`shot ${st.shot.at} says 12, draws ${n}`); }
  const m = st.shot.chip?.match(/গাভী: ([২৩৪৬])$/);
  if (m && n !== "০১২৩৪৫৬৭৮৯".indexOf(m[1])) errs.push(`shot ${st.shot.at} chip ${m[1]} draws ${n}`);
  void settled;
}
const uniq = [...new Set(errs.map((e) => e.replace(/ t=.*/, "")))];
console.log(`lines=${LINES.length} shots=${SHOTS.length} twelve-frames=${twelve} problems=${uniq.length}`);
console.log(uniq.slice(0, 80).join("\n"));
