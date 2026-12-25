import React from "react";

export const INK = "#2b1d33";
export type Emo = "neutral" | "happy" | "joy" | "worry" | "sad" | "angry" | "shame" | "proud" | "calm" | "surprised" | "tired" | "determined" | "cry";
export type Who = "shiuli" | "mitu" | "jahanara" | "kashem" | "moyna" | "rahima" | "karim" | "nuru" | "salam" | "rafi" | "worker" | "worker2" | "customer" | "shopkeeper" | "doctor" | "girl1" | "girl2" | "girl3" | "man1";
export type Pt = [number, number];
export type Hold = "cup" | "glass" | "milk" | "money" | "cloth" | "paper" | "khata" | "bag" | "fish" | "rag" | "basket" | "can" | "stick" | "blouse" | "medicine";

export type PersonSpec = {
  who: Who;
  x: number;
  y: number; // ground (feet)
  s?: number;
  dir?: 1 | -1;
  pose?: "stand" | "sit" | "walk";
  seat?: number; // seat height (local units) when sitting
  emo?: Emo;
  /** MItu: 0 small child · 1 school girl · 2 teenager. Adults: 0..2 years passed */
  age?: 0 | 1 | 2;
  /** world-space hand targets: [near (front) hand, far hand] */
  hands?: [Pt | null, Pt | null];
  hold?: Hold;
  holdFar?: Hold;
  uniform?: boolean;
  bend?: number; // forward lean, local px
  nod?: number;
};

type Look = { name: string; skin: string; top: string; bot: string; acc: string; hair: string; kind: "saree" | "lungi" | "panjabi" | "pant" | "frock" | "salwar" | "uniform"; hs: "bun" | "ghomta" | "short" | "twin" | "braids" | "braid" | "long"; beard?: "m" | "full"; size: number; head?: number; female?: boolean };

const L: Record<Who, Look> = {
  shiuli: { name: "শিউলি", skin: "#c68e5f", top: "#c2453a", bot: "#2e7d5b", acc: "#f0b648", hair: "#1d1520", kind: "saree", hs: "bun", size: 1, female: true },
  mitu: { name: "মিতু", skin: "#c99263", top: "#f0b23c", bot: "#f0b23c", acc: "#d9403a", hair: "#1d1520", kind: "frock", hs: "twin", size: 0.62, head: 1.22, female: true },
  jahanara: { name: "জাহানারা", skin: "#d8a678", top: "#6b2f55", bot: "#8d5a86", acc: "#d8b35a", hair: "#a7a0aa", kind: "saree", hs: "ghomta", size: 0.96, female: true },
  kashem: { name: "কাশেম", skin: "#b07a4d", top: "#e4ddcb", bot: "#3b5b8c", acc: "#d9503f", hair: "#1d1520", kind: "lungi", hs: "short", beard: "m", size: 1.05 },
  moyna: { name: "ময়না", skin: "#e0ae80", top: "#2f7f8a", bot: "#d6b86a", acc: "#d9503f", hair: "#2b1d33", kind: "saree", hs: "bun", size: 0.97, female: true },
  rahima: { name: "রহিমা খালা", skin: "#b98257", top: "#7a5aa8", bot: "#c46a3a", acc: "#f1d27a", hair: "#8d8790", kind: "saree", hs: "ghomta", size: 0.95, female: true },
  karim: { name: "করিম", skin: "#9a6a43", top: "#7f9a55", bot: "#2e3a4f", acc: "#d9503f", hair: "#1d1520", kind: "lungi", hs: "short", beard: "m", size: 1.02 },
  nuru: { name: "নুরু মিয়া", skin: "#d8a678", top: "#f1ead8", bot: "#6a5a52", acc: "#3b6ea5", hair: "#c9c4cc", kind: "panjabi", hs: "short", beard: "full", size: 1 },
  salam: { name: "সালাম", skin: "#b88458", top: "#c9573b", bot: "#4a4a55", acc: "#e3a83b", hair: "#1d1520", kind: "lungi", hs: "short", size: 1.01 },
  rafi: { name: "রাফি", skin: "#e6bd92", top: "#3b6ea5", bot: "#2e3a4f", acc: "#e3a83b", hair: "#1d1520", kind: "pant", hs: "short", size: 0.56, head: 1.25 },
  worker: { name: "কর্মচারী", skin: "#9a6a43", top: "#9fb6c8", bot: "#2f4f6f", acc: "#d9503f", hair: "#1d1520", kind: "lungi", hs: "short", beard: "m", size: 1 },
  worker2: { name: "কর্মচারী", skin: "#a8754c", top: "#d9a45a", bot: "#475a3a", acc: "#f1ead8", hair: "#1d1520", kind: "lungi", hs: "short", size: 0.98 },
  customer: { name: "ক্রেতা", skin: "#d8a678", top: "#4a5d8f", bot: "#2e3a4f", acc: "#d6c8a8", hair: "#1d1520", kind: "pant", hs: "short", size: 1.02 },
  shopkeeper: { name: "দোকানদার", skin: "#c68e5f", top: "#e3a83b", bot: "#7a3d4d", acc: "#2f7f7a", hair: "#1d1520", kind: "lungi", hs: "short", beard: "m", size: 1.02 },
  doctor: { name: "পশু ডাক্তার", skin: "#d8a678", top: "#f4f6f8", bot: "#3a4556", acc: "#2f7f7a", hair: "#1d1520", kind: "pant", hs: "short", size: 1.02 },
  girl1: { name: "কর্মী", skin: "#d29a6c", top: "#d66d8f", bot: "#5b4a8a", acc: "#ffe08a", hair: "#1d1520", kind: "salwar", hs: "braid", size: 0.93, female: true },
  girl2: { name: "কর্মী", skin: "#b88058", top: "#4f9a6a", bot: "#e0d3b0", acc: "#d9503f", hair: "#1d1520", kind: "salwar", hs: "bun", size: 0.94, female: true },
  girl3: { name: "কর্মী", skin: "#e0b083", top: "#e08a3a", bot: "#2f5f7f", acc: "#fff0c0", hair: "#1d1520", kind: "salwar", hs: "long", size: 0.92, female: true },
  man1: { name: "দোকানি", skin: "#b07a4d", top: "#8f6f9f", bot: "#38404a", acc: "#e3a83b", hair: "#1d1520", kind: "lungi", hs: "short", beard: "full", size: 1 },
};

export function lookOf(p: PersonSpec): Look {
  const base = L[p.who];
  const age = p.age ?? 0;
  if (p.who === "mitu") {
    if (age === 1) return { ...base, size: 0.78, head: 1.12, kind: "uniform", hs: "braids", top: "#f7f7f2", bot: "#2d4a86" };
    if (age === 2) return p.uniform
      ? { ...base, size: 0.95, head: 1.02, kind: "uniform", hs: "braid", top: "#f7f7f2", bot: "#2d4a86" }
      : { ...base, size: 0.95, head: 1.02, kind: "salwar", hs: "braid", top: "#e9a33a", bot: "#2f7f7a" };
    if (p.uniform) return { ...base, kind: "uniform", top: "#f7f7f2", bot: "#2d4a86" };
    return base;
  }
  if (p.who === "shiuli") {
    if (age === 1) return { ...base, top: "#d23f4a", bot: "#1f7a68", acc: "#ffd45e" };
    if (age === 2) return { ...base, top: "#9d2f55", bot: "#245c74", acc: "#ffd45e" };
  }
  if (p.who === "jahanara" && age >= 1) return { ...base, hair: "#e9e6ec", size: age === 2 ? 0.92 : 0.94 };
  return base;
}
export const nameOf = (w: string) => (L as Record<string, Look>)[w]?.name ?? "";

/** total height (world px) */
export const heightOf = (p: PersonSpec) => {
  const lk = lookOf(p);
  const sit = p.pose === "sit" ? 165 - ((p.seat ?? 75) + 8) : 0;
  return (400 + 20 * ((lk.head ?? 1) - 1) - sit) * lk.size * (p.s ?? 1.25);
};
export const scaleOf = (p: PersonSpec) => lookOf(p).size * (p.s ?? 1.25);
/** world point on top of the head (for head-pat / bubbles) */
export const headTop = (p: PersonSpec): Pt => [p.x + (p.dir ?? 1) * (p.bend ?? 0) * scaleOf(p), p.y - heightOf(p) + 6 * scaleOf(p)];
export const toWorld = (p: PersonSpec, lx: number, ly: number): Pt => [p.x + lx * (p.dir ?? 1) * scaleOf(p), p.y + ly * scaleOf(p)];

const UP = 70, FORE = 68;
function ik(sx: number, sy: number, tx: number, ty: number, outward: number) {
  let dx = tx - sx, dy = ty - sy;
  let d = Math.hypot(dx, dy) || 1;
  const stretch = Math.max(1, d / (UP + FORE - 2));
  const a = UP * stretch, b = FORE * stretch;
  d = Math.max(d, Math.abs(a - b) + 4);
  const base = Math.atan2(dy, dx);
  const k = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  const e1: Pt = [sx + Math.cos(base + k) * a, sy + Math.sin(base + k) * a];
  const e2: Pt = [sx + Math.cos(base - k) * a, sy + Math.sin(base - k) * a];
  const score = (e: Pt) => e[1] + outward * e[0] * 0.6;
  return { e: score(e1) > score(e2) ? e1 : e2, h: [tx, ty] as Pt };
}

export const HoldArt: React.FC<{ k: Hold }> = ({ k }) => {
  const s = { stroke: INK, strokeWidth: 3.4, strokeLinejoin: "round" as const };
  switch (k) {
    case "cup": return <g {...s}><path d="M -17,-24 H 17 L 13,6 Q 0,12 -13,6 Z" fill="#fffaf0" /><path d="M 16,-16 q 16,2 -1,16" fill="none" /><ellipse cy={-24} rx={17} ry={5} fill="#b9713a" /><path d="M -5,-34 q -8,-12 2,-22 M 8,-34 q -8,-12 2,-22" fill="none" stroke="#fff" strokeWidth={3} opacity={0.85} /></g>;
    case "glass": return <g {...s}><path d="M -14,-40 H 14 L 11,8 H -11 Z" fill="#dfeaf0" /><ellipse cy={-40} rx={14} ry={5} fill="#b9c8d2" /><path d="M -7,-30 L -6,0" stroke="#fff" /></g>;
    case "milk": return <g {...s}><path d="M -15,-42 H 15 L 12,8 H -12 Z" fill="#dfeaf0" /><path d="M -14,-32 H 14 L 12,8 H -12 Z" fill="#fffdf4" /><ellipse cy={-32} rx={14} ry={4} fill="#fff" /></g>;
    case "money": return <g {...s} transform="rotate(-12)"><rect x={-28} y={-26} width={56} height={30} rx={3} fill="#8fcf8a" /><rect x={-22} y={-20} width={56} height={30} rx={3} fill="#a9dd9a" /><circle cx={6} cy={-5} r={8} fill="#5f9f66" /></g>;
    case "cloth": return <path {...s} d="M -40,-14 Q 0,-28 46,-10 L 38,28 Q 10,18 -6,34 L -34,20 Z" fill="#6fb1d8" />;
    case "rag": return <path {...s} d="M -22,-8 Q 0,-20 22,-6 L 14,18 L -2,8 L -18,16 Z" fill="#f1e3c4" />;
    case "blouse": return <path {...s} d="M -34,-22 L -12,-30 Q 0,-18 12,-30 L 34,-22 L 46,4 L 26,10 L 24,34 H -24 L -26,10 L -46,4 Z" fill="#d66d8f" />;
    case "paper": return <g {...s}><rect x={-30} y={-58} width={60} height={76} rx={3} fill="#fffef6" /><path d="M -20,-42 H 20 M -20,-28 H 20 M -20,-14 H 8" stroke="#7a7390" /><text x={0} y={10} textAnchor="middle" fontSize={24} fontWeight={700} fill="#1f8a4c" stroke="none" fontFamily="Hind Siliguri">A+</text></g>;
    case "khata": return <g {...s}><path d="M -42,-30 Q -20,-38 0,-28 Q 20,-38 42,-30 V 14 Q 20,6 0,16 Q -20,6 -42,14 Z" fill="#fffdf0" /><path d="M 0,-28 V 16 M -32,-18 H -10 M -32,-6 H -10 M 10,-18 H 32 M 10,-6 H 32" stroke="#8a84a0" strokeWidth={2.5} fill="none" /></g>;
    case "bag": return <g {...s}><rect x={-30} y={-2} width={60} height={58} rx={14} fill="#c6473d" /><path d="M -14,-2 Q 0,-30 14,-2" fill="none" /><rect x={-18} y={24} width={36} height={22} rx={6} fill="#e3685a" /></g>;
    case "fish": return <g {...s}><path d="M -34,0 Q -6,-22 24,0 Q -6,22 -34,0 Z" fill="#b9d2e0" /><path d="M 20,0 L 40,-14 L 40,14 Z" fill="#8fb0c4" /><circle cx={-22} cy={-4} r={3} fill={INK} stroke="none" /></g>;
    case "basket": return <g {...s}><path d="M -56,-12 H 56 L 40,40 H -40 Z" fill="#c9954f" /><path d="M -50,4 H 50 M -45,20 H 45 M -24,-12 L -18,40 M 0,-12 V 40 M 24,-12 L 18,40" fill="none" strokeWidth={2} /><path d="M -46,-12 q 20,-26 40,-6 q 24,-22 50,6 Z" fill="#b9d2e0" /></g>;
    case "can": return <g {...s}><path d="M -24,6 H 24 L 20,66 H -20 Z" fill="#c5ced4" /><ellipse cy={6} rx={24} ry={8} fill="#e4ebef" /><path d="M -10,4 q 10,-24 20,0" fill="none" /></g>;
    case "stick": return <g {...s}><path d="M 0,-6 L 14,150" stroke="#7a4f2a" strokeWidth={11} fill="none" /></g>;
    case "medicine": return <g {...s}><rect x={-22} y={-20} width={44} height={46} rx={6} fill="#fff" /><path d="M -5,-10 h10 v8 h8 v10 h-8 v8 h-10 v-8 h-8 v-10 h8 Z" fill="#d9403a" /></g>;
  }
};

export const Person: React.FC<{ p: PersonSpec; f: number; talking?: boolean }> = ({ p, f, talking }) => {
  const lk = lookOf(p);
  const dir = p.dir ?? 1;
  const sc = scaleOf(p);
  const emo: Emo = p.emo ?? "neutral";
  const age = p.age ?? 0;
  const sit = p.pose === "sit";
  const walk = p.pose === "walk";
  const seat = p.seat ?? 75;
  const hipY = sit ? -(seat + 8) : -165;
  const dy = hipY + 165;
  const breathe = Math.sin(f / 14 + p.x) * 1.6;
  const stoop = p.who === "jahanara" && age === 2 ? 14 : 0;
  const down = emo === "shame" || emo === "sad" || emo === "cry" ? 9 : 0;
  const bend = (p.bend ?? 0) + stoop;
  const sh = (side: number): Pt => [side * 34 + bend, -262 + dy + breathe];
  const hx = bend + (emo === "shame" ? 6 : 0);
  const hy = -334 + dy + breathe + down + (p.nod ?? 0) + (talking ? Math.sin(f / 4) * 2 : 0);
  const hs = lk.head ?? 1;

  const swing = walk ? Math.sin(f / 4.5) : 0;
  const toLocal = (t: Pt): Pt => [((t[0] - p.x) / sc) * dir, (t[1] - p.y) / sc];
  const gest = (side: number): Pt => {
    if (walk) return [side * 46 - side * swing * 34 + bend, -150 + dy];
    if (talking && side === 1) {
      if (emo === "angry") return [112, -262 + dy + Math.sin(f / 3) * 14];
      return [84 + Math.sin(f / 7) * 10 + bend, -205 + dy + Math.cos(f / 9) * 14];
    }
    if (emo === "joy" && !p.hold && !talking) return [side * 92, -300 + dy + Math.sin(f / 4) * 8];
    if (emo === "cry" && side === 1) return [hx + 20, hy + 6];
    if (sit) return [side * 24 + 40 + bend, hipY - 6];
    return [side * 52 + bend, -148 + dy];
  };
  const tgt = (i: 0 | 1): Pt => {
    const h = p.hands?.[i];
    if (h) return toLocal(h);
    if (i === 0 && p.hold) return p.hold === "stick" ? [70, -150] : [66 + bend, -200 + dy];
    if (i === 1 && p.holdFar) return [-56 + bend, -200 + dy];
    return gest(i === 0 ? 1 : -1);
  };

  const skin = lk.skin;
  const sleeve = lk.kind === "lungi" && p.who === "kashem" ? skin : lk.top;
  const arm = (i: 0 | 1) => {
    const side = i === 0 ? 1 : -1;
    const S = sh(side);
    const t = tgt(i);
    const { e, h } = ik(S[0], S[1], t[0], t[1], side);
    const hold = i === 0 ? p.hold : p.holdFar;
    return (
      <g strokeLinecap="round" fill="none">
        <path d={`M ${S[0]},${S[1]} L ${e[0]},${e[1]} L ${h[0]},${h[1]}`} stroke={INK} strokeWidth={27} strokeLinejoin="round" />
        <path d={`M ${S[0]},${S[1]} L ${e[0]},${e[1]} L ${h[0]},${h[1]}`} stroke={skin} strokeWidth={20} strokeLinejoin="round" />
        <path d={`M ${S[0]},${S[1]} L ${(S[0] + e[0]) / 2},${(S[1] + e[1]) / 2}`} stroke={sleeve} strokeWidth={24} />
        {hold && <g transform={`translate(${h[0]},${h[1]}) scale(${hold === "glass" ? 1.9 : hold === "milk" ? 1.5 : hold === "cup" ? 1.35 : 1})`}><HoldArt k={hold} /></g>}
        <circle cx={h[0]} cy={h[1]} r={13} fill={skin} stroke={INK} strokeWidth={3.4} />
        {hold && <path d={`M ${h[0] - 9},${h[1] - 3} h 16 M ${h[0] - 9},${h[1] + 4} h 14`} stroke={INK} strokeWidth={2.2} />}
      </g>
    );
  };

  const st = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round" as const };
  const long = lk.kind === "saree" || lk.kind === "lungi" || lk.kind === "frock";
  const pantCol = lk.kind === "salwar" ? lk.bot : lk.kind === "uniform" ? "#f1f1ea" : lk.bot;
  const legs = () => {
    if (sit) {
      const low = seat < 60;
      const knee: Pt = [low ? 62 : 82, low ? hipY - 34 : hipY + 4];
      const foot: Pt = [low ? 84 : 92, -6];
      const w = long ? 46 : 28;
      return (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {[-12, 6].map((o) => (
            <g key={o}>
              <path d={`M ${o},${hipY - 4} L ${knee[0] + o},${knee[1]} L ${foot[0] + o},${foot[1] - 12}`} stroke={INK} strokeWidth={w + 8} />
              <path d={`M ${o},${hipY - 4} L ${knee[0] + o},${knee[1]} L ${foot[0] + o},${foot[1] - 12}`} stroke={lk.kind === "frock" ? skin : pantCol} strokeWidth={w} />
              <ellipse cx={foot[0] + o + 8} cy={foot[1]} rx={20} ry={9} fill={skin} stroke={INK} strokeWidth={3.4} />
            </g>
          ))}
        </g>
      );
    }
    return (
      <g>
        {[-1, 1].map((side) => {
          const fx = side * 18 + swing * side * 26;
          return (
            <g key={side} strokeLinecap="round" fill="none">
              <path d={`M ${side * 16},${hipY} L ${fx},-10`} stroke={INK} strokeWidth={32} />
              <path d={`M ${side * 16},${hipY} L ${fx},-10`} stroke={lk.kind === "frock" ? skin : pantCol} strokeWidth={25} />
              <ellipse cx={fx + 8} cy={-6} rx={20} ry={9} fill={p.who === "mitu" && age === 0 ? skin : lk.kind === "uniform" || p.who === "doctor" ? "#2a2630" : skin} stroke={INK} strokeWidth={3.4} />
            </g>
          );
        })}
        {lk.kind === "saree" && <path {...st} d={`M ${-36 + bend * 0.5},${hipY - 14} L ${36 + bend * 0.5},${hipY - 14} L ${54 + swing * 8},-16 Q 0,-4 ${-54 + swing * 8},-16 Z`} fill={lk.bot} />}
        {lk.kind === "saree" && <path d={`M ${-52 + swing * 8},-26 Q 0,-14 ${52 + swing * 8},-26`} stroke={lk.acc} strokeWidth={9} fill="none" />}
        {lk.kind === "lungi" && <><path {...st} d={`M -34,${hipY - 12} H 34 L ${42 + swing * 10},-30 Q 0,-20 ${-42 + swing * 10},-30 Z`} fill={lk.bot} /><path d={`M -20,${hipY} L -24,-30 M 8,${hipY} L 10,-28 M -38,-80 H 38`} stroke="#ffffff55" strokeWidth={4} fill="none" /></>}
      </g>
    );
  };

  const torso = () => {
    const y0 = -276 + dy + breathe, y1 = hipY + 4;
    const b = bend;
    return (
      <g {...st}>
        <path d={`M ${-38 + b},${y0 + 8} Q ${b},${y0 - 10} ${38 + b},${y0 + 8} L ${34 + b * 0.4},${y1} L ${-34 + b * 0.4},${y1} Z`} fill={lk.top} />
        {lk.kind === "saree" && <><path d={`M ${-36 + b},${y0 + 6} Q ${-6 + b},${y0 + 40} ${34 + b * 0.4},${y1 - 6} L ${-6 + b * 0.4},${y1} Q ${-30 + b},${y0 + 60} ${-40 + b},${y0 + 28} Z`} fill={lk.bot} /><path d={`M ${-32 + b},${y0 + 8} Q ${-2 + b},${y0 + 40} ${33 + b * 0.4},${y1 - 10}`} stroke={lk.acc} strokeWidth={8} fill="none" /></>}
        {(lk.kind === "frock") && <><path d={`M -32,${y1 - 30} L 32,${y1 - 30} L ${58 + swing * 5},${Math.min(-62, y1 + 68)} Q 0,${Math.min(-50, y1 + 80)} ${-58 + swing * 5},${Math.min(-62, y1 + 68)} Z`} fill={lk.top} /><path d={`M -34,${y1 - 30} H 34`} stroke={lk.acc} strokeWidth={8} />{[[-22, 8], [16, 20], [-6, 40], [30, 44], [-36, 44]].map(([a, c]) => <circle key={a} cx={a} cy={y1 - 26 + c} r={4} fill="#fff3df" stroke="none" />)}</>}
        {(lk.kind === "salwar" || lk.kind === "panjabi") && <path d={`M -34,${y1 - 24} L 34,${y1 - 24} L 46,${Math.min(-60, y1 + 62)} Q 0,${Math.min(-52, y1 + 72)} -46,${Math.min(-60, y1 + 62)} Z`} fill={lk.top} />}
        {lk.kind === "salwar" && <path d={`M ${-30 + b},${y0 + 4} Q ${b},${y0 + 56} ${30 + b},${y0 + 4}`} fill="none" stroke={lk.acc} strokeWidth={13} />}
        {lk.kind === "panjabi" && <path d={`M ${b},${y0 + 4} V ${y0 + 64}`} fill="none" />}
        {lk.kind === "uniform" && <><path d={`M -26,${y0 + 42} H 26 L 46,${Math.min(-66, y1 + 56)} Q 0,${Math.min(-58, y1 + 66)} -46,${Math.min(-66, y1 + 56)} Z`} fill={lk.bot} /><path d={`M -22,${y0 + 44} L -28,${y0 + 6} M 22,${y0 + 44} L 28,${y0 + 6}`} stroke={lk.bot} strokeWidth={13} fill="none" /><path d={`M 0,${y0 + 8} L -9,${y0 + 30} L 0,${y0 + 40} L 9,${y0 + 30} Z`} fill={lk.acc} strokeWidth={2.5} /></>}
        {p.who === "kashem" && <path d={`M ${-30 + b},${y0 + 4} Q ${-44 + b},${y0 + 60} ${-28 + b},${y0 + 100}`} fill="none" stroke="#d9503f" strokeWidth={16} />}
        {p.who === "doctor" && <path d={`M ${-16 + b},${y0 + 4} Q ${-20 + b},${y0 + 60} ${8 + b},${y0 + 62} Q ${30 + b},${y0 + 50} ${16 + b},${y0 + 4}`} fill="none" stroke="#2a2630" strokeWidth={5} />}
      </g>
    );
  };

  // ── face ──
  const eyeClosed = emo === "joy" || emo === "calm" || (f + Math.round(p.x)) % 97 < 4;
  const brow: Record<Emo, [number, number]> = { neutral: [0, 0], happy: [0, -3], joy: [-1, -6], worry: [-9, -3], sad: [-10, 0], angry: [10, 3], shame: [-9, 3], proud: [1, -5], calm: [0, -2], surprised: [0, -9], tired: [-3, 3], determined: [6, 1], cry: [-11, -1] };
  const [bt, bh] = brow[emo];
  const fx = hx + 9;
  const eye = (ex: number, side: number) => (
    <g key={side}>
      {eyeClosed || emo === "cry" ? (
        <path d={emo === "cry" ? `M ${ex - 9},${hy + 3} q 9,-8 18,0` : `M ${ex - 9},${hy} q 9,${emo === "joy" ? -12 : 7} 18,0`} stroke={INK} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <ellipse cx={ex} cy={hy} rx={10} ry={emo === "surprised" ? 14 : emo === "tired" ? 7 : 11} fill="#fffdf6" stroke={INK} strokeWidth={3} />
          <circle cx={ex + 2} cy={hy + (down ? 4 : 0)} r={emo === "surprised" ? 4.5 : 6} fill={INK} />
          <circle cx={ex + 4} cy={hy - 3 + (down ? 4 : 0)} r={2} fill="#fff" />
          {(emo === "shame" || emo === "sad" || emo === "tired") && <path d={`M ${ex - 12},${hy - 12} h 24 v ${side < 0 ? 7 : 9} l -24,${side < 0 ? 3 : -3} Z`} fill={skin} />}
        </g>
      )}
      <path d={`M ${ex - 11},${hy - 20 + bh - side * bt * 0.6} L ${ex + 11},${hy - 20 + bh + side * bt * 0.6}`} stroke={lk.hair === "#e9e6ec" || lk.hair === "#c9c4cc" ? "#8a8390" : INK} strokeWidth={4.5} strokeLinecap="round" />
      {lk.female && !eyeClosed && <path d={`M ${ex + side * 9},${hy - 6} l ${side * 6},-5`} stroke={INK} strokeWidth={3} strokeLinecap="round" />}
    </g>
  );
  const my = hy + 29;
  const mouth = () => {
    if (talking) {
      const o = 4 + Math.abs(Math.sin(f * 0.85)) * 9;
      return <ellipse cx={fx} cy={my} rx={10 + (emo === "happy" || emo === "joy" ? 4 : 0)} ry={o} fill="#5a2330" stroke={INK} strokeWidth={3.4} />;
    }
    const d: Partial<Record<Emo, string>> = {
      happy: `M ${fx - 15},${my - 3} Q ${fx},${my + 15} ${fx + 15},${my - 3}`,
      proud: `M ${fx - 16},${my - 2} Q ${fx + 2},${my + 13} ${fx + 17},${my - 7}`,
      calm: `M ${fx - 13},${my - 1} Q ${fx},${my + 9} ${fx + 13},${my - 1}`,
      worry: `M ${fx - 12},${my + 4} q 6,-7 12,0 q 6,7 12,0`,
      sad: `M ${fx - 13},${my + 7} Q ${fx},${my - 7} ${fx + 13},${my + 7}`,
      shame: `M ${fx - 9},${my + 6} Q ${fx},${my} ${fx + 9},${my + 4}`,
      cry: `M ${fx - 14},${my + 9} Q ${fx},${my - 10} ${fx + 14},${my + 9} Z`,
      angry: `M ${fx - 14},${my + 7} Q ${fx},${my - 5} ${fx + 14},${my + 7}`,
      tired: `M ${fx - 10},${my + 3} h 20`,
      determined: `M ${fx - 12},${my + 1} Q ${fx},${my + 5} ${fx + 13},${my - 2}`,
      neutral: `M ${fx - 11},${my} Q ${fx},${my + 5} ${fx + 11},${my}`,
    };
    if (emo === "joy") return <path d={`M ${fx - 18},${my - 6} Q ${fx},${my + 26} ${fx + 18},${my - 6} Z`} fill="#5a2330" stroke={INK} strokeWidth={3.4} />;
    if (emo === "surprised") return <ellipse cx={fx} cy={my + 3} rx={8} ry={11} fill="#5a2330" stroke={INK} strokeWidth={3} />;
    return <path d={d[emo]} stroke={INK} strokeWidth={4.2} fill={emo === "cry" ? "#5a2330" : "none"} strokeLinecap="round" />;
  };

  const H = lk.hair;
  const hairBack = () => {
    if (lk.hs === "ghomta") return <path {...st} d={`M ${hx - 62},${hy + 4} Q ${hx - 70},${hy - 80} ${hx + 2},${hy - 74} Q ${hx + 68},${hy - 72} ${hx + 60},${hy + 6} L ${hx + 58},${hy + 70} Q ${hx},${hy + 50} ${hx - 72},${hy + 90} Z`} fill={lk.top} />;
    if (lk.hs === "bun") return <circle {...st} cx={hx - 48} cy={hy - 4} r={26} fill={H} />;
    if (lk.hs === "long") return <path {...st} d={`M ${hx - 52},${hy - 20} Q ${hx - 70},${hy + 70} ${hx - 40},${hy + 100} L ${hx + 6},${hy + 30} Z`} fill={H} />;
    if (lk.hs === "braid" || lk.hs === "braids") {
      const br = (bx: number, len: number, key: number) => <g key={key}>{Array.from({ length: len }, (_, i) => <ellipse key={i} {...st} strokeWidth={3} cx={bx - i * 2} cy={hy + 20 + i * 19} rx={13 - i} ry={13} fill={H} />)}<path d={`M ${bx - len * 2 - 9},${hy + 16 + len * 19} l 18,8 l 0,-8 l -18,8 Z`} fill="#d9403a" stroke={INK} strokeWidth={2.5} /></g>;
      return <g>{br(hx - 46, lk.hs === "braid" ? 6 : 4, 1)}{lk.hs === "braids" && br(hx + 50, 4, 2)}</g>;
    }
    if (lk.hs === "twin") return <g>{[-1, 1].map((k) => <g key={k}><ellipse {...st} cx={hx + k * 62} cy={hy - 2} rx={19} ry={26} fill={H} /><path d={`M ${hx + k * 50},${hy - 26} l ${k * 20},-12 v 22 Z`} fill="#d9403a" stroke={INK} strokeWidth={2.5} /></g>)}</g>;
    return null;
  };
  const hairFront = () => {
    if (lk.hs === "short") return <path {...st} d={`M ${hx - 54},${hy} Q ${hx - 62},${hy - 68} ${hx + 2},${hy - 64} Q ${hx + 58},${hy - 66} ${hx + 55},${hy - 20} Q ${hx + 30},${hy - 44} ${hx - 6},${hy - 36} Q ${hx - 36},${hy - 30} ${hx - 40},${hy + 6} Z`} fill={H} />;
    if (lk.hs === "ghomta") return <><path d={`M ${hx - 44},${hy - 22} Q ${hx},${hy - 66} ${hx + 50},${hy - 26} Q ${hx + 8},${hy - 42} ${hx - 44},${hy - 22} Z`} fill={H} /><path d={`M ${hx - 52},${hy - 20} Q ${hx + 2},${hy - 80} ${hx + 57},${hy - 20}`} stroke={lk.acc} strokeWidth={8} fill="none" /></>;
    return <><path {...st} d={`M ${hx - 54},${hy + 6} Q ${hx - 62},${hy - 64} ${hx},${hy - 62} Q ${hx + 56},${hy - 62} ${hx + 55},${hy - 8} Q ${hx + 34},${hy - 40} ${hx + 8},${hy - 38} Q ${hx - 30},${hy - 34} ${hx - 36},${hy + 14} Z`} fill={H} />{p.who === "shiuli" && age === 2 && <path d={`M ${hx - 34},${hy - 46} Q ${hx},${hy - 60} ${hx + 30},${hy - 50}`} stroke="#b9b4bd" strokeWidth={4} fill="none" />}</>;
  };

  return (
    <g transform={`translate(${p.x},${p.y}) scale(${dir * sc},${sc})`}>
      {!sit && <ellipse cx={0} cy={0} rx={70} ry={12} fill="#00000030" />}
      <g transform={`translate(${hx},${hy}) scale(${hs}) translate(${-hx},${-hy})`}>{hairBack()}</g>
      {arm(1)}
      {legs()}
      {torso()}
      <path d={`M ${hx - 2},${hy + 40} L ${bend},${-272 + dy + breathe}`} stroke={skin} strokeWidth={24} />
      <g transform={`translate(${hx},${hy}) scale(${hs}) translate(${-hx},${-hy})`}>
        <ellipse {...st} cx={hx} cy={hy} rx={52} ry={55} fill={skin} />
        {lk.hs !== "ghomta" && <ellipse {...st} cx={hx - 30} cy={hy + 6} rx={9} ry={13} fill={skin} strokeWidth={3} />}
        {eye(fx - 17, -1)}
        {eye(fx + 19, 1)}
        <path d={`M ${fx + 3},${hy + 8} q 7,9 -3,12`} stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
        {(lk.female || emo === "shame" || emo === "joy") && <><ellipse cx={fx - 30} cy={hy + 18} rx={11} ry={6} fill="#e5685f" opacity={emo === "shame" ? 0.65 : 0.35} /><ellipse cx={fx + 33} cy={hy + 18} rx={9} ry={6} fill="#e5685f" opacity={emo === "shame" ? 0.65 : 0.35} /></>}
        {mouth()}
        {lk.beard === "m" && <path d={`M ${fx - 20},${hy + 23} Q ${fx},${hy + 12} ${fx + 22},${hy + 23} Q ${fx},${hy + 20} ${fx - 20},${hy + 23} Z`} fill={H} stroke={H} strokeWidth={5} strokeLinejoin="round" />}
        {lk.beard === "full" && <path {...st} d={`M ${hx - 34},${hy + 20} Q ${fx - 10},${hy + 34} ${fx},${hy + 22} Q ${fx + 14},${hy + 34} ${hx + 50},${hy + 14} Q ${hx + 44},${hy + 78} ${fx},${hy + 76} Q ${hx - 30},${hy + 64} ${hx - 34},${hy + 20} Z`} fill={H} />}
        {lk.beard === "full" && mouth()}
        {p.who === "mitu" && <circle cx={fx + 27} cy={hy + 28} r={3.6} fill={INK} />}
        {((p.who === "shiuli" && age === 2) || (p.who === "jahanara" && age >= 1) || p.who === "doctor") && <g fill="none" stroke={INK} strokeWidth={3}><circle cx={fx - 17} cy={hy} r={16} /><circle cx={fx + 19} cy={hy} r={16} /><path d={`M ${fx - 1},${hy} h 4`} /></g>}
        {(p.who === "jahanara" || (p.who === "shiuli" && age === 2) || p.who === "nuru") && <path d={`M ${fx - 32},${hy + 14} q 8,6 18,4 M ${fx + 16},${hy + 18} q 10,2 18,-4`} stroke={INK} strokeWidth={2} fill="none" opacity={0.55} />}
        {p.who === "shiuli" && <circle cx={fx + 2} cy={hy - 30} r={4.5} fill="#b3202a" />}
        {hairFront()}
        {emo === "cry" && [0, 1].map((k) => <ellipse key={k} cx={fx - 20 + k * 42} cy={hy + 14 + ((f * 1.6 + k * 11) % 30)} rx={4.5} ry={7} fill="#8fd0ea" stroke={INK} strokeWidth={1.5} />)}
        {emo === "worry" && <path d={`M ${hx + 56},${hy - 44} q 12,18 0,24 q -12,-6 0,-24 Z`} fill="#aee0f5" stroke={INK} strokeWidth={2.5} />}
      </g>
      {arm(0)}
    </g>
  );
};
