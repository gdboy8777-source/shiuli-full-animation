import React from "react";
import { LINES } from "./lines";
import { SHOTS, EMO, Item, Ctx, Shot } from "./shots";
import { SetArt } from "./sets";
import { Person, PersonSpec, headTop, nameOf, scaleOf, heightOf, INK } from "./person";
import { Cow } from "./animals";
import { FONT } from "./props";

export const FPS = 30;
export const DURATION = 29925; // 997.5 s

/** shot start in seconds (cut just before the line, never mid-line) */
export function shotStart(s: Shot): number {
  if (s.at < 0) return 0;
  const i = Math.floor(s.at), fr = s.at - i, l = LINES[i];
  if (fr > 0) return l.a + (l.b - l.a) * fr;
  const prev = i > 0 ? LINES[i - 1].b : 4.2;
  return Math.max(prev + 0.02, l.a - 0.35);
}
export const STARTS = SHOTS.map(shotStart);
export const ageForLine = (i: number): 0 | 1 | 2 => (i < 103 ? 0 : i < 233 ? 1 : 2);

/** title / year-jump cards  [from, to, title, subtitle, full] */
export const CARDS: [number, number, string, string, boolean][] = [
  [0, 4.2, "শিউলির গল্প", "এক গ্লাস দুধ থেকে বারোটা গাভী", true],
  [136.5, 139.8, "শিউলিদের সংসার", "", false],
  [388.45, 391.6, "প্রায় এক বছর পরে", "", true],
  [679.0, 682.1, "কয়েক বছর পরে", "", true],
  [755.2, 758.3, "সময় গড়াতে লাগল", "খামারের দিনগুলো", true],
  [806.4, 809.6, "আরও কয়েক বছর পরে", "নতুন বাড়ি", false],
  [849.8, 852.5, "একদিন বিকালে", "", true],
  [897.2, 900.6, "এক সকালে", "", true],
];
const END_AT = 990.5;

/** gentle push-in on plain interiors/yards: frames the settled cast without cropping anyone */
const AUTO_SETS = new Set(["yard", "room", "kitchen", "lane", "study", "tea", "sweets", "fish"]);
const camCache = new Map<number, number[]>();
function autoCam(si: number, age: 0 | 1 | 2): number[] {
  const hit = camCache.get(si);
  if (hit) return hit;
  const shot = SHOTS[si];
  let cam = [960, 540, 1];
  if (AUTO_SETS.has(shot.set) && !shot.insert && !shot.think) {
    const end = si + 1 < SHOTS.length ? STARTS[si + 1] : DURATION / FPS;
    const items = shot.items({ f: Math.round((end - 0.1) * FPS), i: LINES.reduce((n, l, k) => (l.a < end ? k : n), 0), t: 60, u: 0.99 });
    let a = 1e9, b = -1e9, top = 1e9, other = false;
    for (const it of items) {
      if ("cow" in it) other = true;
      if (!("p" in it) || it.p.x < -200 || it.p.x > 2120) continue;
      const p = { ...it.p, age: it.p.age ?? age };
      a = Math.min(a, p.x - 90 * scaleOf(p));
      b = Math.max(b, p.x + 90 * scaleOf(p));
      top = Math.min(top, p.y - heightOf(p));
    }
    if (!other && b > a) {
      // bottom edge stays at y=1080; keep head-room for bubbles
      const z = Math.max(1, Math.min(1.3, 1780 / (b - a), 830 / (1080 - top)));
      const half = 960 / z;
      const cx = Math.max(half, Math.min(1920 - half, (a + b) / 2));
      cam = [cx, 1080 - 540 / z, z];
    }
  }
  camCache.set(si, cam);
  return cam;
}

export function frameState(f: number) {
  const t = f / FPS;
  let si = 0;
  for (let k = 0; k < SHOTS.length; k++) if (STARTS[k] <= t + 1e-6) si = k;
  const shot = SHOTS[si];
  const end = si + 1 < SHOTS.length ? STARTS[si + 1] : DURATION / FPS;
  let li = -1; // line that drives staging (latest started)
  for (let k = 0; k < LINES.length; k++) if (Math.max(k ? LINES[k - 1].b + 0.02 : 0, LINES[k].a - 0.36) <= t) li = k;
  const stage = Math.max(li, Math.floor(Math.max(0, shot.at)));
  const speaking = li >= 0 && t >= LINES[li].a - 0.05 && t <= LINES[li].b + 0.05 ? li : -1;
  const caption = li >= 0 && t >= LINES[li].a - 0.1 && t <= LINES[li].b + 0.35 ? li : -1;
  const ctx: Ctx = { f, i: stage, t: t - STARTS[si], u: Math.max(0, Math.min(1, (t - STARTS[si]) / Math.max(0.1, end - STARTS[si]))) };
  const age = ageForLine(stage);
  const items: Item[] = shot.items(ctx).map((it) => {
    if (!("p" in it)) return it;
    const p: PersonSpec = { ...it.p, age: it.p.age ?? age };
    const o = EMO[stage]?.[p.who];
    if (o) p.emo = o;
    return { ...it, p };
  });
  const z = (it: Item) => it.z ?? ("p" in it ? it.p.y : "cow" in it ? it.cow.y : 0);
  items.sort((a, b) => z(a) - z(b));
  const c = shot.cam ?? autoCam(si, age);
  const k = ctx.u * ctx.u * (3 - 2 * ctx.u);
  const cam = c.length > 3 ? { x: c[0] + (c[3] - c[0]) * k, y: c[1] + (c[4] - c[1]) * k, z: c[2] + (c[5] - c[2]) * k } : { x: c[0], y: c[1], z: c[2] };
  return { t, si, shot, items, cam, speaking, caption, ctx };
}

// ───────── text ─────────
const seg = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter("bn", { granularity: "grapheme" }) : null;
const glen = (s: string) => (seg ? Array.from(seg.segment(s)).length : Math.ceil(s.length * 0.62));
function wrap(text: string, max: number): string[] {
  const out: string[] = [];
  let cur = "";
  for (const w of text.split(/\s+/)) {
    if (cur && glen(cur + " " + w) > max) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w;
  }
  if (cur) out.push(cur);
  // balance two lines so no single orphan word
  if (out.length === 2) {
    const words = text.split(/\s+/);
    let best = out, bd = Math.max(glen(out[0]), glen(out[1]));
    for (let k = 1; k < words.length; k++) {
      const a = words.slice(0, k).join(" "), b = words.slice(k).join(" "), m = Math.max(glen(a), glen(b));
      if (m < bd) { bd = m; best = [a, b]; }
    }
    return best;
  }
  return out;
}
/** long lines are shown two rows at a time, timed by length */
function page(text: string, max: number, u: number): string[] {
  const rows = wrap(text, max);
  if (rows.length <= 2) return rows;
  const pages: string[][] = [];
  for (let i = 0; i < rows.length; i += 2) pages.push(rows.slice(i, i + 2));
  const lens = pages.map((p) => glen(p.join(" ")));
  const tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0;
  for (let i = 0; i < pages.length; i++) { acc += lens[i] / tot; if (u <= acc) return pages[i]; }
  return pages[pages.length - 1];
}
const widthOf = (rows: string[], size: number) => Math.max(...rows.map(glen)) * size * 0.68 + 70;

const Caption: React.FC<{ rows: string[] }> = ({ rows }) => {
  const size = 44, lh = 62;
  const w = Math.min(1840, widthOf(rows, size));
  const h = rows.length * lh + 26;
  const y = 1062 - h;
  return (
    <g>
      <rect x={960 - w / 2} y={y} width={w} height={h} rx={22} fill="#201532" stroke="#f0c766" strokeWidth={4} />
      {rows.map((r, i) => <text key={i} x={960} y={y + 54 + i * lh} textAnchor="middle" fontFamily={FONT} fontSize={size} fontWeight={600} fill="#fff2cc">{r}</text>)}
    </g>
  );
};
type Head = { x: number; top: number; r: number };
const Bubble: React.FC<{ who: string; rows: string[]; hx: number; hy: number; heads: Head[] }> = ({ who, rows, hx, hy, heads }) => {
  const size = 42, lh = 58;
  const w = Math.max(280, widthOf(rows, size));
  const h = rows.length * lh + 70;
  const x = Math.max(24, Math.min(1896 - w, hx - w / 2));
  // never cover any face: sit above every head the bubble spans
  const ceil = Math.min(hy, ...heads.filter((q) => q.x + q.r > x && q.x - q.r < x + w).map((q) => q.top));
  const y = Math.max(14, Math.min(ceil - h - 30, 600));
  const tx = Math.max(x + 50, Math.min(x + w - 50, hx));
  const tip = Math.min(hy - 8, y + h + 44);
  return (
    <g>
      {tip > y + h + 8 && <path d={`M ${tx - 24},${y + h - 4} L ${tx + (hx - tx) * 0.5},${tip} L ${tx + 24},${y + h - 4} Z`} fill="#ffffff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      <rect x={x} y={y} width={w} height={h} rx={34} fill="#ffffff" stroke={INK} strokeWidth={5} />
      {tip > y + h + 8 && <rect x={tx - 21} y={y + h - 8} width={42} height={6} fill="#ffffff" />}
      <text x={x + w / 2} y={y + 42} textAnchor="middle" fontFamily={FONT} fontSize={28} fontWeight={700} fill="#b3402f">{nameOf(who)}</text>
      {rows.map((r, i) => <text key={i} x={x + w / 2} y={y + 98 + i * lh} textAnchor="middle" fontFamily={FONT} fontSize={size} fontWeight={600} fill="#1d1430">{r}</text>)}
    </g>
  );
};

export const Film: React.FC<{ frame: number }> = ({ frame }) => {
  const { t, shot, items, cam, speaking, caption, ctx } = frameState(frame);
  const card = CARDS.find(([a, b]) => t >= a && t < b);
  const tod = shot.tod ?? "day";
  const toScreen = (x: number, y: number) => [960 + (x - cam.x) * cam.z, 540 + (y - cam.y) * cam.z];
  const line = caption >= 0 ? LINES[caption] : null;
  let bubble: React.ReactNode = null;
  if (line && line.who !== "narr" && !card?.[4]) {
    const sp = items.find((i) => "p" in i && i.p.who === line.who) as { p: PersonSpec } | undefined;
    const u = (t - line.a) / (line.b - line.a);
    if (sp) {
      const [wx, wy] = headTop(sp.p);
      const [hx, hy] = toScreen(wx, wy);
      const heads = items.flatMap((i) => {
        if (!("p" in i)) return [];
        const [ax, ay] = headTop(i.p);
        const [qx, qy] = toScreen(ax, ay);
        return [{ x: qx, top: qy, r: 58 * scaleOf(i.p) * cam.z }];
      });
      // wider rows = shorter bubble when head-room is tight
      const max = hy < 330 ? 52 : 36;
      bubble = <Bubble who={line.who} rows={page(line.text, max, u)} hx={hx} hy={hy} heads={heads} />;
    } else bubble = <Bubble who={line.who} rows={page(line.text, 36, u)} hx={960} hy={300} heads={[]} />;
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="100%" height="100%" style={{ display: "block", background: "#120d1c" }}>
      <g transform={`translate(960,540) scale(${cam.z}) translate(${-cam.x},${-cam.y})`}>
        <SetArt name={shot.set} tod={tod} f={frame} />
        {items.map((it, k) => "p" in it ? <Person key={k} p={it.p} f={frame} talking={speaking >= 0 && LINES[speaking].who === it.p.who} /> : "cow" in it ? <Cow key={k} c={it.cow} f={frame} /> : <g key={k}>{it.node}</g>)}
      </g>
      {tod === "night" && (
        <g>
          <defs>{shot.lamp && <radialGradient id="lamp" gradientUnits="userSpaceOnUse" cx={toScreen(...shot.lamp)[0]} cy={toScreen(...shot.lamp)[1]} r={820}><stop offset="0" stopColor="#141a45" stopOpacity="0" /><stop offset="0.45" stopColor="#141a45" stopOpacity="0.2" /><stop offset="1" stopColor="#0c1030" stopOpacity="0.68" /></radialGradient>}</defs>
          <rect width={1920} height={1080} fill={shot.lamp ? "url(#lamp)" : "#141a45"} opacity={shot.lamp ? 1 : 0.42} />
        </g>
      )}
      {(tod === "evening" || tod === "dawn") && <rect width={1920} height={1080} fill="#ff8a4a" opacity={0.1} />}
      {tod === "rain" && shot.set === "shed" && <rect width={1920} height={1080} fill="#243050" opacity={0.26} />}
      {tod === "rain" && shot.set !== "shed" && <g><rect width={1920} height={1080} fill="#243050" opacity={0.22} /><path d={Array.from({ length: 170 }, (_, i) => `M ${(i * 137 + frame * 9) % 2100 - 60},${(i * 211 + frame * 46) % 1160 - 80} l -16,54`).join(" ")} stroke="#e4f1ff" strokeWidth={2.5} opacity={0.6} fill="none" /></g>}
      {shot.memory && <g><rect width={1920} height={1080} fill="#b08548" opacity={0.26} /><rect x={14} y={14} width={1892} height={1052} rx={40} fill="none" stroke="#fff3d0" strokeWidth={20} opacity={0.75} /></g>}
      {shot.think && !card?.[4] && (() => {
        const { x, y, node } = shot.think!;
        return <g transform={`translate(${x},${y})`}><g fill="#fff" stroke={INK} strokeWidth={4}><ellipse rx={235} ry={130} /><circle cx={-190} cy={135} r={24} /><circle cx={-225} cy={180} r={13} /></g>{node}</g>;
      })()}
      {shot.chip && !card && (
        <g transform="translate(40,40)">
          <rect width={widthOf([shot.chip], 40)} height={78} rx={39} fill="#fff4d6" stroke={INK} strokeWidth={5} />
          <text x={widthOf([shot.chip], 40) / 2} y={53} textAnchor="middle" fontFamily={FONT} fontSize={40} fontWeight={700} fill="#7a1f2b">{shot.chip}</text>
        </g>
      )}
      {card && (card[4] ? (
        <g opacity={card[0] === 0 ? 1 : Math.min(1, (t - card[0]) * 4 + 0.2)}>
          <rect width={1920} height={1080} fill="#24163a" />
          <rect x={70} y={70} width={1780} height={940} rx={30} fill="none" stroke="#f0c766" strokeWidth={8} />
          {card[0] === 0 && <g transform="translate(960,330)"><path d="M -46,-90 H 46 L 34,50 H -34 Z" fill="#dfeaf0" /><path d="M -40,-45 H 40 L 34,46 H -34 Z" fill="#fffdf4" /></g>}
          <text x={960} y={card[0] === 0 ? 590 : 560} textAnchor="middle" fontFamily={FONT} fontSize={card[0] === 0 ? 170 : 110} fontWeight={700} fill="#fff2cc">{card[2]}</text>
          <path d="M 660,650 H 1260" stroke="#f0c766" strokeWidth={6} />
          {card[3] && <text x={960} y={750} textAnchor="middle" fontFamily={FONT} fontSize={54} fontWeight={600} fill="#f0c766">{card[3]}</text>}
        </g>
      ) : (
        <g transform="translate(960,90)">
          <rect x={-420} y={-52} width={840} height={card[3] ? 170 : 116} rx={24} fill="#24163a" stroke="#f0c766" strokeWidth={6} />
          <text x={0} y={28} textAnchor="middle" fontFamily={FONT} fontSize={62} fontWeight={700} fill="#fff2cc">{card[2]}</text>
          {card[3] && <text x={0} y={92} textAnchor="middle" fontFamily={FONT} fontSize={38} fill="#f0c766">{card[3]}</text>}
        </g>
      ))}
      {line && line.who === "narr" && !card?.[4] && <Caption rows={page(line.text, 52, (t - line.a) / (line.b - line.a))} />}
      {bubble}
      {t >= END_AT && (
        <g opacity={Math.min(1, (t - END_AT) / 1.5)}>
          <rect width={1920} height={1080} fill="#24163a" opacity={0.62} />
          <text x={960} y={500} textAnchor="middle" fontFamily={FONT} fontSize={150} fontWeight={700} fill="#fff2cc">সমাপ্ত</text>
          <text x={960} y={640} textAnchor="middle" fontFamily={FONT} fontSize={64} fontWeight={600} fill="#f0c766">শিউলির গল্প</text>
        </g>
      )}
      {ctx.t < 0.2 && t > 4 && !card && <rect width={1920} height={1080} fill="#120d1c" opacity={(0.2 - ctx.t) * 2} />}
    </svg>
  );
};
