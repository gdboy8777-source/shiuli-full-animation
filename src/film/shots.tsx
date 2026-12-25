import React from "react";
import { PersonSpec, Who, Emo, Pt, Person, headTop, INK, scaleOf } from "./person";
import { Cow, CowSpec, udderOf, Coat } from "./animals";
import * as P from "./props";
import type { SetName, Tod } from "./sets";
import { LINES } from "./lines";

export type Item = { p: PersonSpec; z?: number; tag?: string } | { cow: CowSpec; z?: number; tag?: string } | { node: React.ReactNode; z: number };
export type Ctx = { f: number; /** current line index (-1 none) */ i: number; /** seconds since shot start */ t: number; /** 0..1 within shot */ u: number };
export type Shot = {
  /** line index (fraction = point inside that line) */
  at: number;
  set: SetName;
  tod?: Tod;
  cam?: number[];
  items: (c: Ctx) => Item[];
  chip?: string;
  memory?: boolean;
  lamp?: Pt;
  /** thought cloud: [x, y] + content drawn around 0,0 */
  think?: { x: number; y: number; node: React.ReactNode };
  insert?: boolean; // prop close-up: nobody required on screen
};

// ───────── helpers ─────────
type O = Partial<PersonSpec>;
const man = (who: Who, x: number, o: O = {}): Item => ({ p: { who, x, y: 940, s: 1.3, ...o } });
const cow = (x: number, y: number, o: Partial<CowSpec> = {}): Item => ({ cow: { x, y, ...o } });
const N = (z: number, node: React.ReactNode): Item => ({ z, node });
const ease = (u: number) => { const k = Math.max(0, Math.min(1, u)); return k * k * (3 - 2 * k); };
/** walk from→to during the first `dur` seconds, then stand */
const walkIn = (c: Ctx, who: Who, from: number, to: number, dur: number, o: O = {}): Item => {
  const k = Math.min(1, c.t / dur);
  const moving = k < 1;
  return man(who, from + (to - from) * k, { ...o, pose: moving ? "walk" : o.pose ?? "stand", dir: moving ? (to > from ? 1 : -1) : o.dir ?? 1, ...(moving ? { hands: undefined } : {}) });
};
const osc = (f: number, a: number, sp = 3) => Math.sin(f / sp) * a;

/** ── SEWING: Shiuli sits on a mora, both hands on the fabric at the needle ── */
function sewing(c: Ctx, mx: number, my: number, o: O = {}, ms = 1.2, cloth = "#d66d8f", run = true): Item[] {
  const [nx, ny] = P.needleAt(mx, my, ms);
  const s = (o.s as number) ?? 1.3;
  return [
    N(my - 2, <P.Stool x={nx - 170 * (s / 1.3)} y={my} h={75 * s} w={100} />),
    N(my - 1, <P.Sewing x={mx} y={my} s={ms} f={c.f} run={run} cloth={cloth} />),
    man("shiuli", nx - 170 * (s / 1.3), { y: my, pose: "sit", seat: 75, emo: "determined", bend: 12, ...o, hands: [[nx - 20 + (run ? osc(c.f, 5) : 0), ny + 4], [nx - 78 + (run ? osc(c.f, 5) : 0), ny + 6]] }),
  ];
}
/** ── MILKING: seated beside the cow, both hands on the udder, bucket below ── */
function milking(c: Ctx, who: Who, cx: number, cy: number, cs: number, coat: Coat, o: O = {}): Item[] {
  const spec: CowSpec = { x: cx, y: cy, s: cs, coat, dir: 1 };
  const [ux, uy] = udderOf(spec);
  const ps = cs * 0.93;
  const x = ux - 136 * cs;
  const sq = osc(c.f, 6, 3.2);
  return [
    { cow: spec, z: cy },
    N(cy + 1, <P.Bucket x={ux + 4} y={cy + 12} s={cs * 0.82} full={Math.min(0.9, 0.3 + c.t / 20)} />),
    N(cy + 2, <P.Stool x={x} y={cy + 16} h={40 * ps} w={80 * cs} />),
    man(who, x, { y: cy + 16, s: ps, pose: "sit", seat: 40, emo: "happy", bend: 14, ...o, hands: [[ux + 8 * cs, uy + 6 + sq], [ux - 14 * cs, uy + 6 - sq]] }),
    N(cy + 30, <g stroke="#fffdf4" strokeWidth={4} strokeLinecap="round"><path d={`M ${ux + 3},${uy + 18} v ${18 + (c.f % 9) * 2}`} /><path d={`M ${ux - 14},${uy + 20} v ${12 + ((c.f + 4) % 9) * 2}`} /></g>),
  ];
}
/** herd of exactly n cows, nothing cropped */
const COATS: Coat[] = ["white", "brown", "red", "tan", "patch", "black", "brown", "tan", "red", "patch", "brown", "black"];
function herd(n: number, opt: { backY?: number; frontY?: number; skip?: number[] } = {}): Item[] {
  const by = opt.backY ?? 690, fy = opt.frontY ?? 915;
  const out: Item[] = [];
  if (n <= 4) {
    const s = n === 1 ? 1.3 : n === 2 ? 1.25 : 1.02;
    const xs = n === 1 ? [960] : n === 2 ? [560, 1340] : [300, 740, 1180, 1620];
    for (let k = 0; k < n; k++) out.push(cow(xs[k] - 20, n === 4 ? 850 : 880, { s: n === 4 ? 0.98 : s, coat: COATS[k], eat: k % 2 === 1 }));
    return out;
  }
  const per = n / 2;
  const gap = per >= 6 ? 312 : 560;
  const s = per >= 6 ? 0.76 : 1.0;
  for (let k = 0; k < n; k++) {
    if (opt.skip?.includes(k)) continue;
    const row = k < per ? 0 : 1, col = k % per;
    const x = per >= 6 ? (row ? 140 : 180) + col * gap : (row ? 320 : 420) + col * gap;
    out.push(cow(x, row ? fy : by, { s: row ? s : s * 0.92, coat: COATS[k], eat: (k + row) % 3 === 0 }));
  }
  return out;
}
const fodder = (y: number) => N(y, <g>{[240, 720, 1200, 1680].map((x) => <g key={x} transform={`translate(${x},${y})`}><path d="M -110,0 L -90,-34 H 90 L 110,0 Z" fill="#7d5530" stroke={INK} strokeWidth={4} /><path d="M -84,-32 q 20,-34 46,-8 q 20,-34 48,-6 q 26,-28 66,14 Z" fill="#8fbf4a" stroke={INK} strokeWidth={3} /></g>)}</g>);
const headPat = (c: Ctx, elder: O, kid: O, elderWho: Who = "jahanara", kidX = 1060): Item[] => {
  const k: PersonSpec = { who: "mitu", x: kidX, y: 940, s: 1.3, dir: -1, emo: "happy", ...kid, age: kid.age };
  const e: PersonSpec = { who: elderWho, x: kidX - (kid.age === 2 ? 202 : 165), y: 940, s: 1.35, dir: 1, emo: "calm", ...elder };
  const [hx, hy] = headTop(k);
  return [{ p: k }, { p: { ...e, hands: [[hx - 8 + osc(c.f, 12, 6), hy + 8], null] }, z: 941 }];
};
/** fish stall with Shiuli's hands inside the left basket */
function sortFish(c: Ctx, tx: number, ty: number, o: O = {}, n = 3): Item[] {
  const bx = tx - 250 + 500 / n / 2;
  return [
    N(ty - 2, <P.FishTable x={tx} y={ty} w={500} n={n} />),
    N(ty - 1, <P.Stool x={bx - 150} y={ty + 6} h={56} />),
    man("shiuli", bx - 150, { y: ty + 6, pose: "sit", seat: 45, bend: 16, emo: "determined", ...o, hands: [[bx + 12 + osc(c.f, 16, 4), ty - 92], [bx - 34 - osc(c.f, 14, 4), ty - 90]] }),
  ];
}
const nightBed = (x: number) => N(700, <g transform={`translate(${x},880)`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round"><path d="M -250,-130 v 130 M 250,-90 v 90" stroke="#6b4128" strokeWidth={22} /><rect x={-270} y={-100} width={540} height={46} rx={10} fill="#8a5a38" /><rect x={-255} y={-128} width={510} height={34} rx={14} fill="#c9dcef" /><rect x={-250} y={-166} width={110} height={46} rx={20} fill="#fff4dc" /></g>);
const rope = (z: number) => N(z, <g><path d="M 160,620 v -250 M 900,620 v -250" stroke="#7a5233" strokeWidth={14} /><path d="M 160,390 Q 530,450 900,390" stroke={INK} strokeWidth={4} fill="none" />{[["#c2453a", 270], ["#6fb1d8", 430], ["#f0b648", 600], ["#8fbf6a", 760]].map(([col, x]) => <path key={String(x)} d={`M ${x},${420} h 100 l -6,130 q -44,14 -88,0 Z`} fill={String(col)} stroke={INK} strokeWidth={4} />)}</g>);
const crowdBuy = (x: number, o: O = {}) => man("customer", x, o);

const kitchenBase = (c: Ctx, jo: O = {}): Item[] => [
  N(880, <P.Chulha x={1150} y={900} s={1.15} f={c.f} />),
  N(898, <P.Stool x={1370} y={900} h={70} />),
  man("jahanara", 1370, { y: 900, pose: "sit", seat: 55, dir: -1, emo: "neutral", hands: [[1185 + osc(c.f, 26, 7), 700 + osc(c.f, 7, 5)], null], ...jo }),
  N(901, <path d={`M ${1186 + osc(c.f, 26, 7)},${700 + osc(c.f, 7, 5)} L ${1150 + osc(c.f, 34, 7)},738`} stroke="#6b4128" strokeWidth={11} strokeLinecap="round" />),
];
const mituGlass = (x: number, o: O = {}) => man("mitu", x, { y: 930, hold: "glass", emo: "sad", ...o });

// ───────── SHOTS ─────────
export const SHOTS: Shot[] = [
  { at: -1, set: "lane", tod: "morning", insert: true, items: () => [] },
  // 01 · kitchen quarrel
  { at: 0, set: "kitchen", items: (c) => [...kitchenBase(c), mituGlass(880, { hands: [[1070, 728], null], hold: undefined, holdFar: "glass", emo: "surprised" })] },
  { at: 1, set: "yard", tod: "morning", items: (c) => [rope(700), walkIn(c, "shiuli", 420, 1420, 4.6, { emo: "worry" }), N(940, <P.ClothPile x={330} y={915} />)] },
  { at: 2, set: "kitchen", cam: [1080, 640, 1.22, 1100, 640, 1.3], items: (c) => [...kitchenBase(c), mituGlass(880), N(720, <g />)] },
  { at: 3, set: "kitchen", items: (c) => [...kitchenBase(c), mituGlass(880), walkIn(c, "shiuli", 120, 520, 1.0, { emo: "worry" })] },
  { at: 10, set: "kitchen", items: (c) => [...kitchenBase(c), mituGlass(820), man("shiuli", 480, { emo: c.i === 11 ? "angry" : "worry" }), walkIn(c, "moyna", 1900, 1680, 0.8, { dir: -1, emo: "angry" })] },
  { at: 14, set: "yard", items: (c) => { const x = 1300 - ease(c.u) * 620; return [man("shiuli", x, { pose: "walk", dir: -1, emo: "sad", hands: [[x - 75, 760], null] }), man("mitu", x - 150, { pose: "walk", dir: -1, emo: "sad", hands: [null, [x - 75, 760]], holdFar: undefined, hold: "glass" })]; } },
  // 02 · at home
  { at: 16, set: "room", items: () => [man("shiuli", 760, { emo: "sad", bend: 16 }), mituGlass(1060, { dir: -1, y: 940 })] },
  { at: 19, set: "room", items: (c) => [man("shiuli", 760, { emo: "sad" }), mituGlass(1000, { dir: -1, y: 940 }), walkIn(c, "kashem", 1850, 1420, 1.0, { dir: -1, emo: "worry" })] },
  { at: 24, set: "room", items: () => [man("shiuli", 800, { emo: "happy", pose: "sit", seat: 75 }), N(938, <P.Stool x={800} y={940} h={96} />), man("mitu", 1080, { dir: -1, emo: "joy", hold: "milk" })] },
  // 03 · night, the old machine
  { at: 25, set: "room", tod: "night", lamp: [1100, 620], items: (c) => [N(905, <P.Sewing x={1400} y={900} s={1.3} f={c.f} dusty={1} />), walkIn(c, "shiuli", 560, 1080, 3.5, { emo: "determined", y: 900, hands: [[1225, 648], [1215, 690]] })] },
  { at: 26, set: "room", tod: "night", lamp: [1100, 620], items: (c) => [nightBed(420), man("kashem", 440, { y: 880, pose: "sit", seat: 120, emo: c.i === 28 ? "tired" : "surprised" }), N(905, <P.Sewing x={1400} y={900} s={1.3} f={c.f} dusty={0.8} />), man("shiuli", 1090, { y: 900, emo: "calm", hold: undefined, hands: [[1260 + osc(c.f, 24), 662], [1230, 690]] }), N(950, <path d={`M ${1240 + osc(c.f, 24)},650 q 22,-16 44,0 l -8,24 q -18,-8 -34,2 Z`} fill="#f1e3c4" stroke={INK} strokeWidth={3} />)] },
  { at: 29, set: "room", tod: "night", lamp: [1000, 640], cam: [1120, 660, 1.55, 1150, 660, 1.65], items: (c) => [N(905, <P.Sewing x={1220} y={900} s={1.25} f={c.f} dusty={Math.max(0.15, 1 - c.u)} />), man("shiuli", 920, { y: 900, pose: "sit", seat: 75, emo: "determined", bend: 14, hands: [[1100 + osc(c.f, 36, 4), 600], [1085, 668]] }), N(960, <path d={`M ${1080 + osc(c.f, 36, 4)},590 q 22,-18 46,0 l -8,26 q -18,-10 -36,2 Z`} fill="#f1e3c4" stroke={INK} strokeWidth={3} />), N(899, <P.Stool x={920} y={900} h={98} />)] },
  { at: 30, set: "room", tod: "night", lamp: [1000, 640], cam: [1000, 660, 1.3], items: (c) => sewing(c, 1180, 900, { emo: c.i === 33 ? "determined" : c.i === 32 ? "worry" : "calm" }, 1.2, "#6fb1d8", c.i === 31) },
  // 04a · the family, pond, land, shed (one cow)
  { at: 34, set: "farm", items: (c) => {
      const F = (who: Who, x: number, o: O = {}): Item => man(who, x, { y: 738, s: 0.82, emo: "happy", ...o });
      const out: Item[] = [F("kashem", 500), F("salam", 650), cow(1520, 778, { s: 0.82, coat: "brown", eat: true })];
      if (c.i >= 35) out.push(F("shiuli", 360), F("mitu", 260), F("moyna", 800, { dir: -1 }), F("rafi", 900, { dir: -1 }));
      if (c.i >= 36) out.push(F("jahanara", 1040, { dir: -1, emo: "calm" }));
      const tags: [string, number][] = c.i === 35 ? [["কাশেম", 500], ["সালাম", 650], ["ময়না", 800], ["রাফি", 900]] : [];
      tags.forEach(([n, x], k) => out.push(N(1000, <g transform={`translate(${x},${366 + (k % 2) * 6})`}><rect x={-62} y={-30} width={124} height={44} rx={12} fill="#fff8e6" stroke={INK} strokeWidth={3} /><P.Label x={0} y={3} size={27}>{n}</P.Label></g>)));
      return out;
    } },
  // 04b
  { at: 38, set: "yard", items: (c) => [man("jahanara", 960, { emo: "determined", hands: [[1045, 700], null] }), N(960, <g transform="translate(1062,710)"><circle r={18} fill="none" stroke={INK} strokeWidth={5} />{[-1, 0, 1].map((k) => <path key={k} d={`M ${k * 8},16 l ${k * 12},42 h 14 M ${k * 14},44 h 12`} stroke="#b8933a" strokeWidth={7} fill="none" />)}</g>), man("shiuli", 520, { emo: "sad" }), man("kashem", 340, { emo: "sad" }), man("salam", 1400, { dir: -1 }), man("moyna", 1600, { dir: -1 })] },
  { at: 39, set: "field", items: (c) => [man("kashem", 960, { emo: "tired", bend: 26, hands: [[1075, 790 + osc(c.f, 40, 6)], [1040, 760 + osc(c.f, 40, 6)]] }), N(950, <g stroke={INK} strokeLinejoin="round"><path d={`M 1010,${745 + osc(c.f, 40, 6)} L 1180,${880 + osc(c.f, 24, 6)}`} stroke="#8a5a34" strokeWidth={14} /><path d={`M 1150,${870 + osc(c.f, 24, 6)} l 62,-12 l -14,66 Z`} fill="#9aa6ae" strokeWidth={4} /></g>)] },
  { at: 39.55, set: "yard", items: () => [man("rahima", 760, { emo: "neutral", hands: [[915, 690], null] }), man("shiuli", 1070, { dir: -1, emo: "shame", hands: [[935, 700], null] }), N(960, <P.Note x={925} y={694} v="৫০" />)] },
  { at: 40, set: "yard", items: () => [man("shiuli", 780, { emo: "worry" }), man("mitu", 1090, { dir: -1, emo: "worry", uniform: true, holdFar: "paper" })] },
  { at: 41, set: "yard", cam: [960, 700, 1.3], items: (c) => headPat(c, { emo: "calm" }, { uniform: true, emo: "calm" }, "shiuli", 1040) },
  { at: 42, set: "room", tod: "night", lamp: [960, 620], items: () => [nightBed(1350), man("kashem", 1270, { y: 880, pose: "sit", seat: 120, dir: -1, emo: "worry" }), man("shiuli", 760, { emo: "worry" })] },
  { at: 43, set: "yard", tod: "morning", items: () => [N(938, <P.Stool x={1200} y={940} h={96} />), man("jahanara", 1200, { pose: "sit", seat: 75, dir: -1, emo: "angry" }), man("shiuli", 760, { emo: "worry" })] },
  // 05
  { at: 44, set: "yard", items: (c) => [N(938, <P.Stool x={1220} y={940} h={96} />), man("jahanara", 1220, { pose: "sit", seat: 75, dir: -1, emo: c.i === 47 ? "neutral" : "angry" }), man("shiuli", 720, { emo: c.i === 45 ? "worry" : "sad" }), man("mitu", 430, { emo: "sad", uniform: true })] },
  { at: 48, set: "room", memory: true, chip: "স্মৃতি · বিয়ের দিন", items: (c) => [N(905, <P.Sewing x={1060} y={900} s={1.35} f={c.f} />), man("nuru", 620, { y: 920, emo: "calm", hands: [[850, 640], null] }), man("shiuli", 1480, { y: 920, dir: -1, emo: "happy" })] },
  { at: 50, set: "room", items: (c) => [N(905, <P.Sewing x={1520} y={900} s={1.1} f={c.f} dusty={1} />), N(760, <path d="M 1680,250 q -120,30 -90,130 M 1680,250 q -60,90 -150,40 M 1680,250 v 120" stroke="#eee" strokeWidth={3} fill="none" />), man("shiuli", 760, { emo: "tired", hold: "cloth" })] },
  // 06 · first income
  { at: 51, set: "lane", tod: "morning", items: (c) => [walkIn(c, "shiuli", 300, 760, 2.4, { emo: "determined" }), man("rahima", 1120, { dir: -1, emo: "happy" })] },
  { at: 52, set: "lane", tod: "morning", items: () => [man("shiuli", 780, { emo: "happy", hands: [[925, 700], null] }), man("rahima", 1090, { dir: -1, emo: "happy", hands: [[945, 700], null] }), N(960, <g transform="translate(935,708) scale(1.5)"><path d="M -34,-22 L -12,-30 Q 0,-18 12,-30 L 34,-22 L 46,4 L 26,10 L 24,34 H -24 L -26,10 L -46,4 Z" fill="#d66d8f" stroke={INK} strokeWidth={3} /></g>)] },
  { at: 53, set: "room", cam: [990, 660, 1.45, 1000, 660, 1.55], items: (c) => sewing(c, 1150, 900) },
  { at: 54, set: "yard", tod: "morning", items: (c) => [man("shiuli", 780, { emo: "happy", hands: [[930, 690], null] }), walkIn(c, "rahima", 1800, 1090, 1.6, { dir: -1, emo: "happy" }), N(960, c.t > 1.6 ? <g transform="translate(935,696) scale(1.4)"><path d="M -34,-22 L -12,-30 Q 0,-18 12,-30 L 34,-22 L 46,4 L 26,10 L 24,34 H -24 L -26,10 L -46,4 Z" fill="#d66d8f" stroke={INK} strokeWidth={3} /></g> : <g />)] },
  { at: 55, set: "yard", cam: [935, 690, 1.45], items: (c) => [man("rahima", 1090, { dir: -1, emo: "happy", hands: [[975 - ease(c.u) * 45, 690], null] }), man("shiuli", 780, { emo: "surprised", hands: [[880 + ease(c.u) * 30, 692], null] }), N(960, <P.Note x={955 - ease(c.u) * 45} y={686} s={0.95} />)] },
  { at: 56, set: "room", cam: [960, 620, 1.5, 960, 610, 1.62], items: (c) => [man("shiuli", 960, { y: 920, emo: c.i === 57 ? "proud" : "surprised", hands: [[1005, 700], [915, 700]] }), N(960, <P.Note x={960} y={692} s={1.1} r={-4} />)] },
  { at: 58, set: "room", cam: [940, 710, 1.55, 950, 720, 1.68], items: (c) => { const k = ease(c.t / 1.8); const nx = 800 + 190 * k, ny = 580 + 130 * k; return [man("shiuli", 640, { y: 930, s: 1.45, pose: "sit", seat: 75, emo: "proud", bend: 14, hands: [[nx - 30, ny + 4], [930, 790]] }), N(935, <P.Table x={1030} y={940} w={420} h={130} />), N(940, <P.Tin x={1070} y={802} s={1.35} open coins={c.t > 1.8} />), N(k < 0.95 ? 970 : 938, <P.Note x={nx + 70 * k} y={ny - 30 * Math.sin(k * 3.14)} r={-18 + 18 * k} s={k < 0.95 ? 1 : 0.7} />)]; } },
  { at: 59, set: "room", items: (c) => [...sewing(c, 1060, 900, { emo: "happy" }), man("moyna", -600), N(700, <g>{<P.SchoolShirt x={1420} y={520} s={1.5} />}{<P.SchoolShirt x={1600} y={520} s={1.1} c="#f0b648" />}</g>), N(910, <P.ClothPile x={1450} y={900} s={1.2} />)] },
  { at: 61, set: "room", tod: "evening", items: () => [man("shiuli", 640, { y: 930, pose: "sit", seat: 75, emo: "happy", hands: [[900, 760], null] }), N(935, <P.Table x={1010} y={940} w={420} h={130} />), N(940, <P.Tin x={1060} y={800} s={1.3} open coins />), N(945, <P.Coins x={900} y={795} s={1.2} n={5} />)] },
  { at: 62, set: "yard", items: (c) => [man("shiuli", 760, { emo: "worry" }), walkIn(c, "mitu", 1900, 1100, 1.8, { dir: -1, emo: "worry", uniform: true, holdFar: "bag" })] },
  { at: 63, set: "yard", cam: [960, 700, 1.3], items: (c) => headPat(c, { emo: "calm" }, { uniform: true, emo: "calm" }, "shiuli", 1040) },
  { at: 64, set: "room", tod: "night", lamp: [960, 600], cam: [960, 660, 1.35], items: (c) => [man("shiuli", 640, { y: 930, s: 1.45, pose: "sit", seat: 75, emo: c.i >= 65 ? "joy" : "determined", bend: 14, hands: [[870 + osc(c.f, 24, 5), 765], [800, 780]] }), N(935, <P.Table x={1030} y={940} w={440} h={130} />), N(940, <P.Tin x={1140} y={802} s={1.2} open />), N(945, <g><P.Coins x={910} y={794} n={Math.min(12, 4 + Math.floor(c.t))} s={1.2} /><P.Note x={850} y={775} s={0.8} r={-8} v="৫০" /><P.Note x={950} y={758} s={0.8} r={9} v="১০০" /></g>), N(950, c.i >= 65 ? <g transform="translate(1120,470)"><rect x={-170} y={-50} width={340} height={92} rx={20} fill="#fff8e6" stroke={INK} strokeWidth={5} /><P.Label x={0} y={16} size={52} fill="#2f6a39">৳ ১৭৫</P.Label></g> : <g />)] },
  { at: 67, set: "yard", tod: "morning", items: (c) => [man("shiuli", 780, { emo: "happy", hands: [[920, 690], null] }), man("mitu", 1060, { dir: -1, emo: "joy", uniform: true, hands: [[940, 700], null], holdFar: "bag" }), N(960, <P.Note x={930} y={694} v="১৭৫" />)] },
  { at: 68, set: "room", cam: [1000, 660, 1.3], items: (c) => sewing(c, 1180, 900, { emo: "proud" }) },
  // 07 · fish market
  { at: 69, set: "fish", items: (c) => [N(898, <P.FishTable x={1350} y={900} w={500} />), N(901, <P.Stool x={1680} y={906} h={66} />), man("rahima", 1680, { y: 906, pose: "sit", seat: 50, dir: -1, emo: "happy" }), walkIn(c, "shiuli", 250, 780, 2.6, { emo: "happy" })] },
  { at: 73, set: "fish", items: () => [N(898, <P.FishTable x={1100} y={900} w={500} />), man("rahima", 1500, { dir: -1, emo: "tired", bend: 18, hands: [null, [1545, 740]] }), man("shiuli", 640, { emo: "worry" })] },
  { at: 74, set: "fish", cam: [1090, 730, 1.45], items: (c) => [...sortFish(c, 1100, 910), man("rahima", 1500, { y: 920, dir: -1, emo: "calm" })] },
  { at: 75, set: "fish", items: (c) => [...sortFish(c, 900, 910, { emo: c.i === 76 ? "happy" : c.i === 77 ? "worry" : "determined" }), man("rahima", 1270, { y: 925, dir: -1, emo: c.i === 78 ? "determined" : "calm" }), walkIn(c, "customer", 1900, 1580, 1.2, { dir: -1, emo: c.i === 77 ? "worry" : "neutral" })] },
  { at: 79, set: "fish", items: (c) => [...sortFish(c, 900, 910, { emo: "happy" }), man("rahima", 1300, { y: 925, emo: "happy" }), man("customer", 1500 + ease(c.u) * 220, { pose: "walk", dir: 1, emo: "happy", hold: "fish" })] },
  { at: 80, set: "fish", cam: [1010, 710, 1.35], items: (c) => [...sortFish(c, 1000, 910, { emo: c.i === 81 ? "surprised" : c.i >= 83 ? "worry" : "happy" }), man("rahima", 1370, { y: 925, dir: -1, emo: "happy" })] },
  { at: 84, set: "fish", cam: [950, 680, 1.25], items: (c) => [...sortFish(c, 1000, 910, { emo: "happy" }), man("rahima", 1370, { y: 925, dir: -1, emo: "happy" })] },
  { at: 85, set: "lane", tod: "dawn", items: (c) => { const x = 480 + ease(c.u) * 420; return [man("rahima", x + 330, { pose: "walk", emo: "happy", hold: "basket" }), man("shiuli", x, { pose: "walk", emo: "determined", hold: "basket" })]; } },
  // 08
  { at: 86, set: "fish", items: (c) => [...sortFish(c, 960, 910, { emo: "shame" }), man("man1", 300, { emo: "neutral" }), man("karim", 1650, { dir: -1, emo: c.i === 88 ? "joy" : "neutral" })] },
  { at: 89, set: "fish", items: (c) => [...sortFish(c, 960, 910, { emo: "shame" }), man("karim", 1680, { dir: -1, emo: "happy" }), walkIn(c, "rahima", 130, 330, 0.5, { emo: "angry" })] },
  { at: 91, set: "fish", cam: [950, 680, 1.25], items: (c) => [...sortFish(c, 1000, 910, { emo: "determined" }), man("rahima", 1380, { y: 925, dir: -1, emo: "calm" })] },
  { at: 92, set: "fish", items: (c) => [...sortFish(c, 900, 910, { emo: c.i === 92 ? "tired" : "happy" }), man("rahima", 1270, { y: 925, dir: -1 }), ...(c.i >= 93 ? [crowdBuy(1520, { dir: -1, emo: "happy" }), man("man1", 1730, { dir: -1, emo: "happy" })] : [])] },
  { at: 94, set: "room", tod: "evening", items: (c) => [man("shiuli", 760, { emo: c.i === 97 ? "determined" : "worry" }), man("kashem", 1180, { dir: -1, emo: "worry" })] },
  { at: 99, set: "lane", tod: "dawn", items: (c) => [man("shiuli", 760, { emo: c.i >= 101 ? "joy" : "happy" }), man("kashem", 1140, { dir: -1, emo: "happy", hold: "basket", holdFar: "basket" })] },
  // 09 · one year on; the tin shop
  { at: 103, set: "fish", tod: "morning", cam: [950, 680, 1.2], items: (c) => [...sortFish(c, 1000, 910, { emo: "happy" }), man("rahima", 1370, { y: 925, dir: -1, emo: "happy" })] },
  { at: 104.5, set: "room", cam: [1000, 660, 1.3], items: (c) => [...sewing(c, 1180, 900, { emo: "happy" }), N(950, <g><P.Tin x={1400} y={900} s={0.9} open coins /></g>)] },
  { at: 106, set: "tinExt", items: (c) => [N(748, <P.Board x={1180} y={455} text="ভাড়া দেওয়া হবে" w={330} size={36} />), walkIn(c, "nuru", -100, 330, 3, { emo: "neutral" })] },
  { at: 107, set: "tinExt", items: () => [N(748, <P.Board x={1180} y={455} text="ভাড়া দেওয়া হবে" w={330} size={36} />), man("shiuli", 340, { emo: "surprised" }), man("nuru", 1590, { dir: -1, emo: "happy", hands: [[1440, 640], null] })] },
  { at: 108, set: "tinExt", cam: [960, 610, 1.08, 960, 600, 1.14], items: (c) => [N(748, <P.Board x={1180} y={455} text="ভাড়া দেওয়া হবে" w={330} size={36} />), walkIn(c, "shiuli", 120, 420, 2.2, { emo: c.i >= 110 ? "joy" : "happy" })] },
  { at: 111, set: "tinExt", items: (c) => [N(748, <P.Board x={1180} y={455} text="ভাড়া দেওয়া হবে" w={330} size={36} />), man("shiuli", 360, { emo: c.i >= 115 ? "determined" : "happy" }), man("kashem", 1620, { dir: -1, emo: c.i <= 114 ? "surprised" : c.i >= 118 ? "happy" : "worry" })], think: { x: 960, y: 210, node: <P.Board x={0} y={0} text="মিতু সেলাইঘর" w={300} size={38} /> } },
  { at: 119, set: "tinInt", items: (c) => { const k = ease(c.t / 1.8); return [N(905, <P.Sewing x={1450 - 450 * k} y={900} s={1.3} f={c.f} />), man("shiuli", 1180 - 450 * k, { y: 900, emo: "proud", pose: k < 1 ? "walk" : "stand", hands: [[1290 - 450 * k, 650], null] }), man("kashem", 1720 - 450 * k, { y: 900, dir: -1, emo: "happy", pose: k < 1 ? "walk" : "stand", hands: [[1600 - 450 * k, 650], null] })]; } },
  { at: 120, set: "tinExt", items: (c) => [N(748, <P.Board x={960} y={300 + 40 * (1 - ease(c.t / 1.5))} text="মিতু সেলাইঘর" w={520} size={60} />), man("shiuli", 420, { emo: "proud", hands: [[690, 400], null] }), man("kashem", 1560, { dir: -1, emo: "happy", hands: [[1240, 380], null] })] },
  { at: 121, set: "tinInt", items: (c) => [N(905, <P.Sewing x={1060} y={900} s={1.25} f={c.f} />), N(899, <P.Stool x={760} y={900} h={98} />), man("shiuli", 760, { y: 900, pose: "sit", seat: 75, emo: c.i === 122 ? "tired" : "worry" })] },
  // 10 · Karim's order
  { at: 123, set: "tinExt", items: (c) => [N(748, <P.Board x={960} y={300} text="মিতু সেলাইঘর" w={520} size={60} />), man("shiuli", 640, { emo: c.i >= 126 ? "happy" : "surprised" }), walkIn(c, "karim", 1900, 1250, 2, { dir: -1, emo: "happy", hold: c.i >= 126 ? "cloth" : undefined })] },
  { at: 128, set: "tinInt", items: () => [man("shiuli", 720, { y: 920, emo: "proud", hands: [[920, 700], null] }), man("karim", 1150, { y: 920, dir: -1, emo: "shame", hands: [[945, 700], null] }), N(960, <P.ClothPile x={935} y={710} />)], think: { x: 1530, y: 330, node: <g><P.Label x={0} y={-6} size={30}>আগে হাসতেন…</P.Label><P.Label x={0} y={38} size={34}>"হা হা হা!"</P.Label></g> } },
  { at: 129, set: "tinInt", cam: [950, 660, 1.35], items: (c) => sewing(c, 1140, 900, { emo: "determined" }, 1.25, "#8fbf6a") },
  { at: 130, set: "tinInt", items: (c) => [...sewing(c, 900, 900, { emo: "happy" }, 1.25, "#f0b648"), N(904, <P.Table x={1500} y={900} w={400} h={150} />), N(906, <g>{<P.ClothPile x={1400} y={740} />}{<P.ClothPile x={1580} y={740} />}{c.t > 1 && <P.ClothPile x={1490} y={650} />}</g>)] },
  // 11 · dream of a cow (Mitu now a schoolgirl)
  { at: 131, set: "yard", items: () => [man("shiuli", 820, { emo: "calm" })], think: { x: 1250, y: 320, node: <g transform="translate(-20,75) scale(0.55)"><Cow c={{ x: 0, y: 0, coat: "white" }} f={0} /></g> } },
  { at: 132, set: "yard", items: (c) => [N(938, <P.Stool x={780} y={940} h={96} />), man("shiuli", 780, { pose: "sit", seat: 75, emo: c.i >= 139 ? "happy" : "calm" }), man("mitu", 1140, { dir: -1, emo: c.i === 137 ? "surprised" : c.i >= 138 ? "joy" : "happy", uniform: true })] },
  { at: 141, set: "room", tod: "night", lamp: [960, 600], insert: true, items: (c) => [N(900, <P.Khata x={960} y={560} s={1.6} lines={["সঞ্চয়ের খাতা", "সেলাই — ৪,২০০", "মাছ বিক্রি — ৬,৮০০", "মোট — ১১,০০০", ...(c.i >= 143 ? ["গাভী — ২৫,০০০", "আরও চাই — ১৪,০০০"] : [])]} />)] },
  { at: 144, set: "yard", tod: "evening", items: (c) => [N(938, <P.Stool x={1240} y={940} h={96} />), man("kashem", 1240, { pose: "sit", seat: 75, dir: -1, emo: c.i === 146 || c.i === 148 ? "surprised" : c.i === 149 ? "worry" : c.i >= 151 ? "calm" : "neutral" }), man("shiuli", 720, { emo: c.i === 150 ? "determined" : c.i === 152 ? "joy" : "happy", holdFar: "khata" })] },
  { at: 154, set: "room", cam: [960, 660, 1.3], items: () => [man("shiuli", 960, { y: 930, emo: "determined", hands: [[1010, 700], [915, 700]] }), N(960, <g transform="translate(962,710) scale(1.6)"><path d="M -42,-30 Q -20,-38 0,-28 Q 20,-38 42,-30 V 14 Q 20,6 0,16 Q -20,6 -42,14 Z" fill="#fffdf0" stroke={INK} strokeWidth={2.5} /><path d="M 0,-28 V 16 M -32,-18 H -10 M -32,-6 H -10 M 10,-18 H 32 M 10,-6 H 32" stroke="#6a64a0" strokeWidth={2} /></g>)] },
  // 12 · cattle haat
  { at: 155, set: "haat", items: (c) => [cow(360, 760, { s: 0.85, coat: "red", rope: true }), cow(1600, 740, { s: 0.82, coat: "black", dir: -1 }), cow(1120, 900, { s: 1.3, coat: "white", dir: -1 }), walkIn(c, "shiuli", 100, 560, 2.4, { emo: "happy" }), man("kashem", 340, { emo: "happy" }), man("mitu", 720, { emo: "surprised", y: 960 })] },
  { at: 156, set: "haat", items: () => [cow(440, 900, { s: 1.3, coat: "white", rope: true }), man("shopkeeper", 1500, { dir: -1, emo: "neutral", hands: [[1340, 690], null] }), man("kashem", 1180, { emo: "happy", hands: [[1320, 690], null] }), man("shiuli", 960, { emo: "happy" }), man("mitu", 800, { emo: "joy", y: 965 }), N(970, <P.Note x={1330} y={688} v="৫০০" />)] },
  { at: 157, set: "haat", items: (c) => [cow(760, 900, { s: 1.4, coat: "white", rope: true }), man("mitu", 1190, { dir: -1, emo: "joy", hands: c.i <= 158 ? [[1035, 640], null] : undefined }), man("shiuli", 1430, { dir: -1, emo: "happy" }), man("kashem", 1660, { dir: -1, emo: "happy" })] },
  { at: 161, set: "haat", chip: "নাম রাখা হলো: ধলা", items: () => [cow(760, 900, { s: 1.4, coat: "white", rope: true }), man("mitu", 1190, { dir: -1, emo: "joy" }), man("shiuli", 1430, { dir: -1, emo: "joy" }), man("kashem", 1660, { dir: -1, emo: "happy" })] },
  // 13 · first milk
  { at: 163, set: "shed", tod: "morning", cam: [920, 730, 1.55, 930, 735, 1.65], items: (c) => [...milking(c, "shiuli", 1060, 900, 1.45, "white", { emo: "happy" })] },
  { at: 164, set: "shed", tod: "morning", items: (c) => [...milking(c, "shiuli", 900, 900, 1.45, "white", { emo: c.i >= 167 ? "joy" : "happy" }), man("mitu", 1440, { dir: -1, emo: c.i === 165 ? "surprised" : "joy", hold: "milk" })] },
  { at: 169, set: "kitchen", items: () => [N(905, <P.Cans x={1150} y={900} s={1.4} />), man("shiuli", 760, { y: 920, emo: "happy", hands: [[1040, 750], null] })] },
  { at: 169.55, set: "tea", items: (c) => [walkIn(c, "shiuli", 100, 640, 1.5, { emo: "happy", holdFar: "can" }), man("shopkeeper", 1300, { dir: -1, emo: "happy" })] },
  { at: 172, set: "lane", tod: "evening", items: (c) => [man("shiuli", 640 + ease(c.u) * 500, { pose: "walk", emo: "calm", hold: "can" })] },
  // 14 · setbacks
  { at: 173, set: "tinInt", items: (c) => [...sewing(c, 800, 900, { emo: c.i === 174 ? "worry" : "happy" }), man("girl1", 1480, { y: 900, dir: -1, emo: "happy", hold: "cloth" })] },
  { at: 175, set: "fish", tod: "rain", items: (c) => [...sortFish(c, 960, 910, { emo: c.i >= 176 ? "sad" : "worry" }), man("rahima", 1350, { y: 925, dir: -1, emo: "worry" })] },
  { at: 177, set: "fish", tod: "rain", insert: true, items: () => [N(900, <P.Khata x={960} y={580} s={1.5} lines={["হিসাব", "মাছ কিনলাম — ৫,০০০", "বিক্রি — ২,০০০", "লোকসান — ৩,০০০"]} />)] },
  { at: 178, set: "shed", tod: "rain", items: (c) => [cow(900, 900, { s: 1.4, coat: "white", sick: true }), N(938, <P.Stool x={380} y={940} h={52} />), man("shiuli", 380, { pose: "sit", seat: 40, emo: c.i === 178 ? "cry" : "worry", hands: [[620, 850], null] }), ...(c.i >= 179 ? [walkIn({ ...c, t: (c.f / 30) - LINES[179].a + 0.35 }, "doctor", 1900, 1440, 1.0, { dir: -1, emo: "worry", hold: "medicine" })] : [walkIn(c, "kashem", 1900, 1480, 1.5, { dir: -1, emo: "worry" })])] },
  { at: 180, set: "room", tod: "night", lamp: [960, 600], insert: true, items: () => [N(900, <P.Khata x={960} y={560} s={1.6} lines={["এই মাসের খরচ", "দোকানের ভাড়া", "কর্মচারীর বেতন", "বাড়ির খরচ", "ধলার ওষুধ"]} />)] },
  // 15 · Kashem's apology
  { at: 181, set: "yard", tod: "evening", items: (c) => [N(938, <P.Stool x={760} y={940} h={96} />), N(938, <P.Stool x={1160} y={940} h={96} />), man("shiuli", 760, { pose: "sit", seat: 75, emo: c.i === 187 ? "sad" : c.i >= 189 ? "happy" : "calm" }), man("kashem", 1160, { pose: "sit", seat: 75, dir: -1, emo: c.i >= 183 && c.i <= 188 ? "shame" : c.i >= 189 ? "happy" : "neutral" })] },
  // 16 · recovery
  { at: 190, set: "room", tod: "night", lamp: [960, 620], items: () => [man("shiuli", 960, { y: 930, emo: "determined", holdFar: "khata" })] },
  { at: 191, set: "fish", items: (c) => [...sortFish(c, 1000, 910, { emo: "determined" }, 2), man("rahima", 1370, { y: 925, dir: -1, emo: "happy" })] },
  { at: 194, set: "tea", items: () => [man("shiuli", 640, { emo: "happy", holdFar: "can" }), man("shopkeeper", 1300, { dir: -1, emo: "happy" })] },
  { at: 195.5, set: "sweets", items: () => [man("shiuli", 640, { emo: "happy", holdFar: "can" }), man("man1", 1300, { dir: -1, emo: "happy" })] },
  { at: 196, set: "shed", tod: "morning", chip: "কয়েক মাস পর · ধলার বাছুর", items: () => [cow(1100, 900, { s: 1.35, coat: "white" }), cow(1520, 920, { s: 1.35, coat: "patch", calf: true, dir: -1 }), man("shiuli", 500, { emo: "joy" })] },
  { at: 197, set: "shed", chip: "গাভী: ২", items: () => [cow(960, 880, { s: 1.15, coat: "white" }), cow(1480, 880, { s: 1.15, coat: "brown" }), man("shiuli", 380, { emo: "proud" })] },
  { at: 198, set: "shed", chip: "গাভী: ৩", items: () => [cow(700, 870, { s: 1.0, coat: "white" }), cow(1130, 870, { s: 1.0, coat: "brown" }), cow(1560, 870, { s: 1.0, coat: "red" }), man("shiuli", 260, { emo: "joy" })] },
  // 17 · years later
  { at: 199, set: "tinExt", items: () => [N(748, <P.Board x={960} y={300} text="মিতু সেলাইঘর" w={520} size={60} />), man("shiuli", 420, { emo: "proud" })] },
  { at: 200, set: "tinInt", chip: "তিনজন মেয়ে কাজ করে", items: (c) => ["girl1", "girl2", "girl3"].flatMap((w, k) => { const mx = 450 + k * 580; const [nx, ny] = P.needleAt(mx, 900, 1.0); return [N(897, <P.Stool x={nx - 145} y={900} h={80} />), N(898, <P.Sewing x={mx} y={900} s={1.0} f={c.f + k * 7} run cloth={["#d66d8f", "#6fb1d8", "#f0b648"][k]} />), man(w as Who, nx - 145, { y: 900, s: 1.12, pose: "sit", seat: 72, emo: "happy", bend: 10, hands: [[nx - 16 + osc(c.f + k * 5, 5), ny + 4], [nx - 66, ny + 6]] })]; }) },
  { at: 200.48, set: "fish", items: (c) => [N(898, <P.FishTable x={960} y={900} w={500} />), N(901, <P.Stool x={1310} y={906} h={66} />), man("rahima", 1310, { y: 906, pose: "sit", seat: 50, dir: -1, emo: "happy" }), man("customer", 580, { emo: "happy" })] },
  { at: 200.76, set: "sweets", items: (c) => [walkIn(c, "kashem", 100, 660, 1.2, { emo: "happy", hold: "can", holdFar: "can" }), man("man1", 1300, { dir: -1, emo: "happy" })] },
  { at: 201, set: "room", items: () => [N(938, <P.Stool x={900} y={940} h={96} />), man("kashem", 900, { pose: "sit", seat: 75, emo: "proud", hold: "khata" }), man("shiuli", 1260, { dir: -1, emo: "happy" })] },
  { at: 202, set: "tinInt", items: (c) => [...["girl1", "girl2", "girl3"].flatMap((w, k) => [N(741, <P.Sewing x={880 + k * 300} y={740} s={0.66} f={c.f + k * 9} run />), man(w as Who, 770 + k * 300, { y: 742, s: 0.82, pose: "sit", seat: 70, emo: "happy" })]), ...sewing(c, 540, 940, { emo: c.i >= 206 && c.i <= 207 ? "surprised" : c.i >= 208 && c.i <= 209 ? "determined" : "happy" }, 1.15, "#f7f7f2", c.i < 204), walkIn(c, "jahanara", 1900, 1670, 2, { dir: -1, emo: c.i >= 206 && c.i <= 207 ? "shame" : c.i === 210 ? "calm" : "happy", hold: "stick" })] },
  // 18 · Moyna
  { at: 211, set: "yard", items: (c) => [man("shiuli", 760, { emo: c.i >= 216 ? "calm" : "neutral" }), walkIn(c, "moyna", 1900, 1180, 1.6, { dir: -1, emo: c.i >= 216 ? "joy" : "shame" })] },
  { at: 217, set: "tinInt", items: (c) => [...sewing(c, 1100, 900, { emo: "happy" }), man("moyna", 1450, { y: 900, dir: -1, emo: "happy", hold: "cloth" }), man("rahima", 300, { y: 900, emo: "happy" })] },
  { at: 218, set: "yard", tod: "evening", items: () => [man("jahanara", 480, { emo: "happy" }), man("shiuli", 800, { emo: "calm" }), man("moyna", 1120, { dir: -1, emo: "happy" }), man("salam", 1440, { dir: -1, emo: "happy" })] },
  { at: 219, set: "room", cam: [960, 660, 1.2], items: () => [man("shiuli", 560, { y: 930, emo: "calm", hands: [[800, 720], null] }), N(935, <P.Table x={1080} y={940} w={620} h={130} />), N(940, <g><P.Tin x={950} y={802} s={1.1} /><P.Tin x={1240} y={802} s={1.1} /><P.Label x={950} y={650} size={34}>ব্যবসার হিসাব</P.Label><P.Label x={1240} y={650} size={34}>সংসার</P.Label></g>)] },
  // 19 · the farm grows 2 → 4 → 6 → 12
  { at: 221, set: "farm", tod: "evening", items: () => [cow(1520, 778, { s: 0.82, coat: "white", eat: true }), man("shiuli", 760, { y: 760, s: 0.9, emo: "calm" })] },
  { at: 222, set: "shed", tod: "morning", items: (c) => [...herd(2), man("shiuli", 950, { y: 960, emo: c.i === 222 ? "proud" : "happy" })] },
  { at: 223, set: "shed", chip: "গাভী: ২", items: () => herd(2) },
  { at: 224, set: "shed", chip: "গাভী: ৪", items: () => herd(4) },
  { at: 225, set: "shed", chip: "গাভী: ৬", items: () => herd(6) },
  { at: 226, set: "shed", chip: "গাভী: ৬", items: () => [...herd(6, { backY: 680, frontY: 900 }), man("shiuli", 130, { y: 960, s: 1.2, emo: "determined", hold: "khata" })] },
  { at: 227, set: "shed", chip: "গাভীর যত্ন", items: (c) => [cow(1060, 900, { s: 1.45, coat: "white" }), man("shiuli", 620, { emo: "calm", hands: [[930 + osc(c.f, 45, 5), 690], null] }), N(960, <rect x={895 + osc(c.f, 45, 5)} y={668} width={76} height={34} rx={10} fill="#b9844a" stroke={INK} strokeWidth={4} />), fodder(1000)] },
  { at: 228, set: "shed", chip: "গাভী: ৬", items: (c) => [...herd(6, { backY: 660, frontY: 860 }), man("kashem", 960, { y: 975, s: 1.15, emo: c.i === 229 ? "happy" : "determined" }), man("worker", 140, { y: 970, s: 1.1, emo: "happy", hold: "can" }), man("worker2", 1780, { y: 970, s: 1.1, dir: -1, emo: "happy", hold: "basket" })] },
  { at: 230, set: "sweets", items: () => [man("kashem", 620, { emo: "happy", hold: "can", holdFar: "can" }), man("man1", 1300, { dir: -1, emo: "joy" }), N(950, <P.Cans x={1620} y={940} />)] },
  { at: 231, set: "shed", tod: "morning", chip: "পাঁচ বছরে · গাভী: ১২", items: () => herd(12) },
  // 20 · new house, Mitu grown
  { at: 233, set: "house", tod: "day", items: () => [man("shiuli", 280, { emo: "proud" }), man("kashem", 450, { emo: "proud" }), man("mitu", 1620, { dir: -1, emo: "joy" })] },
  { at: 234, set: "study", items: () => [N(938, <P.Stool x={830} y={940} h={96} />), man("mitu", 830, { pose: "sit", seat: 75, emo: "calm", bend: 12, hands: [[1010, 750], [960, 755]] }), N(945, <P.Table x={1090} y={940} w={380} h={165} />), N(948, <g><P.Khata x={1070} y={752} s={0.34} /><path d="M 1230,775 v -110 l -50,-40" stroke={INK} strokeWidth={8} fill="none" /><path d="M 1145,600 l 60,-4 l -6,56 Z" fill="#f0b648" stroke={INK} strokeWidth={4} /></g>)] },
  { at: 235, set: "study", items: () => [man("mitu", 960, { emo: "proud", s: 1.45 })] },
  { at: 236, set: "house", items: (c) => [walkIn(c, "mitu", 1900, 1180, 2.2, { dir: -1, emo: "joy", uniform: true, hold: "paper" }), man("shiuli", 720, { emo: c.i >= 237 ? "proud" : "surprised" }), ...(c.i >= 239 ? [man("kashem", 360, { emo: "proud" })] : [])] },
  { at: 241, set: "study", items: () => [man("kashem", 620, { emo: "proud" }), man("mitu", 1140, { dir: -1, emo: "happy", hold: "paper" })] },
  { at: 242, set: "house", tod: "evening", items: (c) => [man("shiuli", 300, { emo: "calm" }), man("kashem", 470, { emo: "happy" }), ...(c.i >= 243 ? [walkIn({ ...c, t: c.f / 30 - LINES[243].a + 0.35 }, "salam", 1960, 1500, 1.4, { dir: -1, emo: "happy" }), walkIn({ ...c, t: c.f / 30 - LINES[243].a + 0.35 }, "nuru", 2100, 1700, 1.6, { dir: -1, emo: "happy" })] : [])] },
  { at: 244, set: "tinInt", items: (c) => [...sewing(c, 700, 900, { emo: "proud" }), man("karim", 1250, { y: 920, dir: -1, emo: "happy", hold: "cloth" }), man("man1", 1600, { y: 920, dir: -1, emo: "happy", hold: "blouse" })] },
  // 21 · visit
  { at: 246, set: "house", tod: "evening", items: (c) => [walkIn(c, "jahanara", 1960, 1320, 3.5, { dir: -1, age: 2, emo: "happy", hold: "stick" }), walkIn(c, "moyna", 2150, 1560, 3.8, { dir: -1, emo: "happy" }), ...(c.i >= 248 ? [man("shiuli", 620, { emo: "surprised" })] : [])] },
  { at: 249, set: "shed", chip: "গাভী: ১২", items: (c) => [...herd(12, { backY: 620, frontY: 790 }), man("jahanara", 700, { y: 990, s: 1.15, emo: c.i <= 250 ? "surprised" : c.i === 252 ? "shame" : "happy", hold: "stick" }), man("shiuli", 1220, { y: 990, s: 1.15, dir: -1, emo: c.i === 253 ? "calm" : "proud" })] },
  { at: 254, set: "house", cam: [960, 680, 1.25, 960, 690, 1.35], items: (c) => headPat(c, { age: 2 }, { age: 2, uniform: true, holdFar: "bag" }) },
  { at: 256, set: "verandah", tod: "evening", items: (c) => [man("shiuli", 740, { y: 970, emo: c.i >= 258 ? "calm" : "neutral" }), man("moyna", 1040, { y: 970, dir: -1, emo: c.i <= 257 ? "shame" : "calm", hands: c.i <= 257 ? [[945, 760], [950, 775]] : undefined })] },
  { at: 259, set: "tinInt", items: (c) => sewing(c, 1140, 900, { emo: "calm" }) },
  // 22a · morning in the shed: all twelve, one being milked
  { at: 260, set: "shed", tod: "morning", chip: "গোয়ালে ১২টি গাভী", items: (c) => [...herd(12, { backY: 640, frontY: 880 }), walkIn(c, "shiuli", 2040, 1500, 2.6, { y: 990, s: 1.15, dir: -1, emo: "happy" })] },
  { at: 261, set: "shed", tod: "morning", chip: "গোয়ালে ১২টি গাভী", items: (c) => {
      const back = Array.from({ length: 11 }, (_, k) => cow(k < 6 ? 160 + k * 315 : 320 + (k - 6) * 315, k < 6 ? 620 : 765, { s: k < 6 ? 0.56 : 0.64, coat: COATS[k + 1], eat: k % 3 === 0 }));
      return [...back, ...milking(c, "worker", 640, 975, 1.25, "white", {}),
        ...(c.i >= 262 ? [N(988, <P.Cans x={1220} y={985} s={1.1} n={4} />), man("kashem", 1030, { y: 980, s: 1.15, emo: "happy", hands: [[1125, 862], null] })] : []),
        man("shiuli", 1600, { y: 985, s: 1.2, dir: -1, emo: c.i >= 263 ? "determined" : "happy", hold: c.i >= 263 ? "khata" : undefined })];
    } },
  // 22b
  { at: 265, set: "kitchen", items: (c) => [N(905, <P.Cans x={1350} y={900} s={1.2} />), walkIn(c, "mitu", 150, 820, 2, { y: 930, uniform: true, emo: "happy", hold: "bag" }), man("shiuli", 1100, { y: 930, dir: -1, emo: "happy" })] },
  { at: 266, set: "verandah", tod: "morning", cam: [900, 700, 1.25], items: (c) => [N(958, <P.Stool x={820} y={960} h={104} w={130} c="#c9954f" />), N(957, <path d="M 748,960 V 680 q 20,-20 40,0 V 960" fill="#7d5530" stroke={INK} strokeWidth={4} />), man("jahanara", 830, { y: 960, pose: "sit", seat: 80, emo: "calm", age: 2, hold: "cup", hands: [[915 - Math.max(0, osc(c.f, 30, 22)), 740 - Math.max(0, osc(c.f, 70, 22))], null] }), N(962, <g><P.Table x={1080} y={965} w={170} h={140} /><path d="M 1050,818 q 0,-42 34,-42 q 34,0 34,42 Z M 1116,800 l 30,-18" fill="#c5ced4" stroke={INK} strokeWidth={4} /></g>)] },
  { at: 267, set: "kitchen", items: (c) => [N(905, <P.Cans x={1150} y={900} s={1.4} n={4} />), man("shiuli", 700, { y: 920, emo: "calm" })] },
  { at: 268, set: "tinInt", items: (c) => sewing(c, 1140, 900, { emo: "proud" }) },
  { at: 268.25, set: "fish", items: (c) => [N(898, <P.FishTable x={960} y={900} w={500} />), N(901, <P.Stool x={1310} y={906} h={66} />), man("rahima", 1310, { y: 906, pose: "sit", seat: 50, dir: -1, emo: "happy" }), man("shiuli", 580, { emo: "proud" })] },
  { at: 268.45, set: "shed", chip: "গাভী: ১২", items: () => herd(12) },
  { at: 268.78, set: "house", items: () => [man("kashem", 960, { emo: "proud", hold: "money" })] },
  { at: 269, set: "study", items: () => [man("mitu", 1000, { emo: "happy", hold: "khata" }), man("shiuli", 620, { emo: "calm" })] },
  { at: 270, set: "kitchen", cam: [960, 560, 1.5, 960, 550, 1.65], insert: true, items: () => [N(600, <g><path d="M 780,640 H 1140" stroke="#7d5530" strokeWidth={24} /><P.Plate x={960} y={556} s={1.15} /></g>)] },
  { at: 271, set: "room", tod: "evening", items: (c) => [N(905, <P.Sewing x={1350} y={900} s={1.3} f={c.f} />), walkIn(c, "shiuli", 500, 960, 2.4, { emo: "calm" })] },
  { at: 272, set: "room", tod: "evening", cam: [1100, 650, 1.5, 1130, 650, 1.6], items: (c) => [N(899, <P.Stool x={920} y={900} h={98} />), N(905, <P.Sewing x={1220} y={900} s={1.25} f={c.f} />), man("shiuli", 920, { y: 900, pose: "sit", seat: 75, emo: "calm", age: 2, bend: 14, hands: [[1110 + osc(c.f, 34, 5), 600], [1085, 668]] }), N(960, <path d={`M ${1090 + osc(c.f, 34, 5)},590 q 22,-18 46,0 l -8,26 q -18,-10 -36,2 Z`} fill="#f1e3c4" stroke={INK} strokeWidth={3} />)] },
  { at: 273, set: "room", tod: "night", memory: true, chip: "স্মৃতি · সেই প্রথম রাত", lamp: [960, 620], cam: [1000, 660, 1.3], items: (c) => sewing(c, 1180, 900, { emo: "determined", age: 0 }) },
  { at: 274, set: "verandah", tod: "morning", items: (c) => [man("kashem", 1180, { y: 940, dir: -1, emo: "happy", hands: [[1100, 560], null] }), man("shiuli", 560, { y: 980, emo: "happy" })] },
  { at: 275, set: "kitchen", items: (c) => { const k = ease((c.t - 0.8) / 1.6); const py = 900 - 70 * k, px = 1150 + 120 * k; return [N(890, <P.Chulha x={1150} y={900} s={1.15} f={c.f} pot={false} />), man("shiuli", 920, { y: 920, emo: "calm", bend: 22, hands: [[px - 84, py - 135], [px - 80, py - 105]] }), N(915, <g transform={`translate(${px},${py - 130}) scale(1.15)`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M -62,-28 Q -98,6 -58,38 H 58 Q 98,6 62,-28 Z" fill="#c5ced4" /><ellipse cx={0} cy={-28} rx={66} ry={15} fill="#e4ebef" /><ellipse cx={0} cy={-26} rx={53} ry={9} fill="#fffdf3" /></g>)]; } },
  // 22c · ending
  { at: 276, set: "verandah", tod: "morning", cam: [900, 700, 1.2], items: (c) => [man("mitu", 780, { y: 960, uniform: true, emo: "happy", bend: 20, hands: [[900, 800], [880, 815]] }), N(945, <P.Table x={950} y={960} w={220} h={130} />), N(950, <g transform="translate(920,780) scale(1.6)"><rect x={-30} y={-2} width={60} height={54} rx={14} fill="#c6473d" stroke={INK} strokeWidth={3} /><path d="M -14,-2 Q 0,-28 14,-2" fill="none" stroke={INK} strokeWidth={3} /></g>), N(955, <P.Glass x={1020} y={822} full={0} />)] },
  { at: 277, set: "house", tod: "morning", items: (c) => [man("mitu", 1000 + ease(c.u) * 600, { y: 960, pose: "walk", uniform: true, emo: "happy", hold: "bag" }), man("shiuli", 560, { y: 950, emo: "calm" })] },
  { at: 278, set: "verandah", tod: "morning", items: (c) => [man("shiuli", 720, { y: 970, s: 1.4, emo: "calm" }), man("mitu", 1330 + ease(c.u) * 260, { y: 800, s: 1.02, pose: "walk", uniform: true, emo: "happy", hold: "bag" })] },
  { at: 279, set: "kitchen", memory: true, chip: "স্মৃতি · এক গ্লাস দুধ", cam: [1010, 720, 1.5, 1010, 730, 1.65], insert: true, items: (c) => [N(880, <P.Chulha x={1150} y={900} s={1.15} f={c.f} />), N(890, <g><P.Table x={860} y={900} w={220} h={110} /><P.Glass x={860} y={782} s={1.5} /></g>)] },
  { at: 280, set: "shed", tod: "morning", chip: "গাভী: ১২", items: () => herd(12) },
  { at: 281, set: "verandah", tod: "dawn", cam: [960, 560, 1.06, 960, 540, 1.0], items: (c) => [man("shiuli", 760, { y: 975, s: 1.45, emo: "proud", age: 2 }), man("mitu", 1010, { y: 975, s: 1.3, emo: "happy", uniform: true, hold: "milk" })] },
];

// emotion overrides per line:  line:who=emo
const E = "0:jahanara=angry,mitu=surprised;3:shiuli=worry;4:jahanara=angry,shiuli=worry;5:mitu=sad,shiuli=sad;6:mitu=cry;7:shiuli=worry;8:jahanara=angry,shiuli=sad;9:shiuli=worry,mitu=sad;10:moyna=angry;11:shiuli=angry;12:moyna=angry;13:jahanara=angry,shiuli=shame,mitu=sad;16:mitu=sad,shiuli=sad;18:mitu=sad,shiuli=cry;21:kashem=tired;23:kashem=angry;35:kashem=happy;40:mitu=cry,shiuli=worry;57:shiuli=proud;66:shiuli=calm;133:mitu=happy;150:kashem=worry;155:shiuli=surprised;183:kashem=surprised;189:shiuli=happy;204:jahanara=happy;206:jahanara=shame;215:moyna=shame;237:shiuli=surprised;238:mitu=joy,shiuli=joy;239:kashem=proud,shiuli=joy;250:jahanara=surprised;257:moyna=shame";
export const EMO: Record<number, Partial<Record<Who, Emo>>> = {};
for (const part of E.split(";")) {
  const [n, rest] = part.split(":");
  EMO[Number(n)] = Object.fromEntries(rest.split(",").map((s) => s.split("="))) as Partial<Record<Who, Emo>>;
}
export { Person, scaleOf };
