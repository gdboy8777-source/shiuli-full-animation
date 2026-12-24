import React from "react";
import type { SceneDef } from "../types";
import { Contact, mat, mix, pat, useLight } from "../bd/light";
import { Wall } from "../bd/buildings";
import { ClayPot } from "../bd/props";
import { Shell, VillageFar } from "../bd/world";
import { frand } from "../math";
import { courtyard } from "./courtyard";

// ════════════════════════════════════════════════════════════════════════════════════════
//  গ্রামের রান্নাঘর (ভেতর) — "শিউলির গল্প"
//  রেফারেন্স: বাংলাদেশের গ্রামের মাটির চুলা, লাকড়ি, অ্যালুমিনিয়ামের হাঁড়ি, পাটখড়ি/বাঁশের বেড়া,
//  কালি-ধরা চাল, মোড়ায় বসে রান্না, শিকায় ঝোলানো পাতিল। বাইরের রূপ = courtyard-এর KitchenHut (পাটখড়ির বেড়া + খড়ের চাল)।
//  বাঁ-দিকের দরজা দিয়ে আসল উঠান দেখা যায় (একই courtyard দৃশ্য), তাই দুই দৃশ্যের ভূগোল এক।
// ════════════════════════════════════════════════════════════════════════════════════════
const INK = "#2b1d33";
export const RANNA_FLOOR = { y0: 800, y1: 1040, s0: 0.94, s1: 1.14 };

/** দরজার বাইরের জীবন (উঠানে শিউলি) — গল্পের কম্পোজিশন এটা বসায়; উঠানের world-স্থানাঙ্কে আঁকা হয় */
export const DOOR_LIFE: { node: ((f: number) => React.ReactNode) | null } = { node: null };

const DOOR = { x: 96, y: 176, w: 392, h: 624 };
const POT = { x: 948, rimY: 742, rx: 84, ry: 19 };
const CH = { x: 948, y: 950 }; // চুলার সামনের তলার মাঝখান

const DoorView: React.FC<{ ctx: { f: number } & Record<string, unknown> }> = ({ ctx }) => {
  const f = ctx.f;
  const Back = courtyard.Back;
  const keep = new Set(["house", "mango", "tubewell", "pot1"]);
  const c = ctx as never;
  return (
    <g>
      <clipPath id="ranna-door"><rect x={DOOR.x} y={DOOR.y} width={DOOR.w} height={DOOR.h} /></clipPath>
      <g clipPath="url(#ranna-door)">
        <g transform="translate(-122,262) scale(0.56)">
          <VillageFar horizon={600} ground={790} seed={5} mosque poles />
          <Back ctx={c} />
          {courtyard.layers(c).filter((l) => keep.has(l.key)).map((l) => <g key={l.key}>{l.node}</g>)}
          {DOOR_LIFE.node?.(f)}
        </g>
        {/* বাইরের কড়া আলো — ভেতরের চেয়ে উজ্জ্বল */}
        <rect x={DOOR.x} y={DOOR.y} width={DOOR.w} height={DOOR.h} fill="#fff3cf" opacity={0.2} />
      </g>
    </g>
  );
};

/** বাঁশের খুঁটি (গিঁটসহ, ৩ টোন) */
const Post: React.FC<{ x: number; y0: number; y1: number; w?: number; c?: string }> = ({ x, y0, y1, w = 26, c = "#a5834a" }) => {
  const L = useLight();
  const m = mat(L, c);
  const n = Math.floor((y1 - y0) / 118);
  return (
    <g>
      <rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill={m.mid} stroke={INK} strokeWidth={3.4} />
      <rect x={x - w / 2 + 2} y={y0} width={w * 0.26} height={y1 - y0} fill={m.top} opacity={0.8} />
      <rect x={x + w / 2 - w * 0.34} y={y0} width={w * 0.3} height={y1 - y0} fill={m.shade} />
      {Array.from({ length: n }).map((_, i) => <path key={i} d={`M ${x - w / 2 - 2},${y0 + 60 + i * 118} q ${w / 2 + 2},9 ${w + 4},0`} stroke={INK} strokeWidth={3} fill="none" />)}
    </g>
  );
};

/** অ্যালুমিনিয়ামের পাতিল (তাকের) */
const Hari: React.FC<{ x: number; y: number; r: number; lid?: boolean; c?: string }> = ({ x, y, r, lid, c = "#b4bcc2" }) => {
  const L = useLight();
  const m = mat(L, c);
  const h = r * 1.15;
  return (
    <g strokeLinejoin="round">
      <path d={`M ${x - r * 0.82},${y - h} Q ${x - r * 1.25},${y - h * 0.4} ${x - r * 0.62},${y} H ${x + r * 0.62} Q ${x + r * 1.25},${y - h * 0.4} ${x + r * 0.82},${y - h} Z`} fill={m.mid} stroke={INK} strokeWidth={3} />
      <path d={`M ${x + r * 0.2},${y - h} Q ${x + r * 0.5},${y - h * 0.4} ${x + r * 0.2},${y - 2} H ${x + r * 0.6} Q ${x + r * 1.18},${y - h * 0.4} ${x + r * 0.78},${y - h} Z`} fill={m.shade} />
      <path d={`M ${x - r * 0.68},${y - h * 0.86} Q ${x - r * 0.98},${y - h * 0.4} ${x - r * 0.56},${y - h * 0.12}`} stroke="#fff" strokeOpacity={0.75} strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
      <ellipse cx={x} cy={y - h} rx={r * 0.95} ry={r * 0.17} fill={lid ? m.top : m.deep} stroke={INK} strokeWidth={3} />
      {lid && <path d={`M ${x - r * 0.9},${y - h - 2} Q ${x},${y - h - r * 0.62} ${x + r * 0.9},${y - h - 2} Z`} fill={m.lit} stroke={INK} strokeWidth={3} />}
      {lid && <circle cx={x} cy={y - h - r * 0.36} r={r * 0.11} fill={m.shade} stroke={INK} strokeWidth={2.6} />}
    </g>
  );
};

const Back: SceneDef["Back"] = ({ ctx }) => {
  const L = useLight();
  const f = ctx.f;
  const cane = mat(L, "#a88a52"), wood = mat(L, "#7b5a38"), thatch = { shade: "#5f4726", deep: "#3a2916", lit: "#8c6c3a" }, mud = mat(L, "#b98f64");
  return (
    <Shell>
      <defs>
        <radialGradient id="rn-soot" cx="0.5" cy="0.62" r="0.6"><stop offset="0" stopColor="#1c1210" stopOpacity={0.62} /><stop offset="0.55" stopColor="#1c1210" stopOpacity={0.3} /><stop offset="1" stopColor="#1c1210" stopOpacity={0} /></radialGradient>
        <radialGradient id="rn-warm"><stop offset="0" stopColor="#ffab4d" stopOpacity={0.55} /><stop offset="1" stopColor="#ffab4d" stopOpacity={0} /></radialGradient>
        <linearGradient id="rn-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mud.shade} /><stop offset="0.3" stopColor={mud.mid} /><stop offset="1" stopColor={mud.lit} /></linearGradient>
        <linearGradient id="rn-dim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#24150f" stopOpacity={0} /><stop offset="0.45" stopColor="#24150f" stopOpacity={0.05} /><stop offset="1" stopColor="#24150f" stopOpacity={0.34} /></linearGradient>
        <linearGradient id="rn-roofsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#160d0b" stopOpacity={0.55} /><stop offset="1" stopColor="#160d0b" stopOpacity={0} /></linearGradient>
      </defs>
      {/* পাটখড়ির বেড়া */}
      <Wall x={-700} y={800} w={3400} h={1100} kind="jute" color="#a98d58" seed={12} damp={false} eave={360} />
      <g stroke={cane.deep} strokeOpacity={0.5} strokeWidth={2}>
        {Array.from({ length: 150 }).map((_, i) => <line key={i} x1={-160 + i * 15 + frand("rk", i) * 5} y1={60} x2={-160 + i * 15 + frand("rl", i) * 5} y2={800} strokeOpacity={0.16 + frand("rm", i) * 0.34} />)}
      </g>
      {Array.from({ length: 46 }).map((_, i) => <rect key={i} x={-160 + frand("rn", i) * 2200} y={120} width={6} height={680} fill={i % 2 ? cane.top : cane.deep} opacity={0.2} />)}
      {/* আড়াআড়ি বাঁশের বাতা + দড়ির গিঁট */}
      {[300, 520, 716].map((y) => (
        <g key={y}>
          <rect x={-200} y={y + 15} width={2300} height={9} fill="#1c1210" opacity={0.25} />
          <rect x={-200} y={y} width={2300} height={17} fill={mat(L, "#b8944f").mid} stroke={INK} strokeWidth={2.6} />
          <rect x={-200} y={y + 2} width={2300} height={5} fill={mat(L, "#b8944f").top} opacity={0.75} />
          {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${520 + i * 128},${y - 4} l 12,25 m 0,-25 l -12,25`} stroke="#5b3c22" strokeWidth={4} strokeLinecap="round" />)}
        </g>
      ))}
      {/* দরজা — বাইরে উঠান */}
      <DoorView ctx={ctx as never} />
      <g strokeLinejoin="round">
        <rect x={DOOR.x - 24} y={DOOR.y - 28} width={DOOR.w + 48} height={28} fill={wood.mid} stroke={INK} strokeWidth={3.6} />
        <rect x={DOOR.x - 24} y={DOOR.y - 26} width={DOOR.w + 48} height={8} fill={wood.top} opacity={0.7} />
        <rect x={DOOR.x - 24} y={DOOR.y} width={24} height={DOOR.h} fill={wood.mid} stroke={INK} strokeWidth={3.6} />
        <rect x={DOOR.x + DOOR.w} y={DOOR.y} width={24} height={DOOR.h} fill={wood.shade} stroke={INK} strokeWidth={3.6} />
        <rect x={DOOR.x + DOOR.w + 2} y={DOOR.y} width={7} height={DOOR.h} fill="#ffe7ad" opacity={0.75} />
        <rect x={DOOR.x - 24} y={784} width={DOOR.w + 48} height={20} fill={mud.top} stroke={INK} strokeWidth={3.2} />
      </g>
      {/* চুলার পেছনে কালি */}
      <ellipse cx={980} cy={400} rx={540} ry={460} fill="url(#rn-soot)" />
      <ellipse cx={960} cy={800} rx={620} ry={330} fill="url(#rn-warm)" />
      {/* দেয়ালে ঝোলানো কুলা */}
      <g transform="translate(716,420) rotate(-6)" strokeLinejoin="round">
        <line x1={4} y1={-88} x2={0} y2={-60} stroke="#5b3c22" strokeWidth={4} />
        <path d="M -66,-62 Q 0,-84 66,-62 L 80,54 Q 0,84 -80,54 Z" fill={mat(L, "#cfa659").mid} stroke={INK} strokeWidth={3.6} />
        <path d="M -52,-48 Q 0,-64 52,-48 L 62,44 Q 0,66 -62,44 Z" fill={mat(L, "#cfa659").shade} />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-50 + i * 12.5},-50 L ${-58 + i * 14.5},50`} stroke={mat(L, "#cfa659").top} strokeWidth={3} opacity={0.6} />)}
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${-54},${-34 + i * 16} Q 0,${-46 + i * 17} 54,${-34 + i * 16}`} stroke={INK} strokeOpacity={0.3} strokeWidth={2} fill="none" />)}
      </g>
      {/* ডানের মাচা: পাতিল, থালা, মশলার কৌটা */}
      <g>
        <rect x={1360} y={470} width={500} height={16} fill={mat(L, "#93703f").mid} stroke={INK} strokeWidth={3.2} />
        <rect x={1360} y={486} width={500} height={16} fill="#160d0b" opacity={0.28} />
        <path d="M 1400,486 l 34,46 M 1816,486 l -34,46" stroke={INK} strokeWidth={9} /><path d="M 1400,486 l 34,46 M 1816,486 l -34,46" stroke="#93703f" strokeWidth={4} />
        <Hari x={1432} y={468} r={54} lid /><Hari x={1550} y={468} r={42} />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={1628 + i * 17} cy={424} rx={13} ry={43} fill={i % 2 ? "#c9d2d6" : "#e3eaec"} stroke={INK} strokeWidth={2.8} />)}
        {[["#c4553a", 0], ["#e0ac3f", 1], ["#5b8f6b", 2]].map(([c, i]) => (
          <g key={i as number} transform={`translate(${1722 + (i as number) * 46},468)`}>
            <rect x={-19} y={-56} width={38} height={56} rx={5} fill={mat(L, c as string).mid} stroke={INK} strokeWidth={3} /><rect x={4} y={-54} width={13} height={52} fill={mat(L, c as string).shade} />
            <rect x={-21} y={-68} width={42} height={14} rx={4} fill="#d8dde0" stroke={INK} strokeWidth={3} />
          </g>
        ))}
      </g>
      {/* তাকের নিচে ঝোলানো হাতা-খুন্তি */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${1560 + i * 62},${536}) rotate(${Math.sin(f / 40 + i) * 1.2})`}>
          <line x1={0} y1={-34} x2={0} y2={62} stroke={INK} strokeWidth={9} strokeLinecap="round" /><line x1={0} y1={-34} x2={0} y2={62} stroke="#a7b0b6" strokeWidth={4.5} strokeLinecap="round" />
          {i === 1 ? <path d="M -15,60 h 30 l -5,32 h -20 Z" fill="#a7b0b6" stroke={INK} strokeWidth={3} /> : <ellipse cx={0} cy={74} rx={18} ry={14} fill={i ? "#8a6a44" : "#a7b0b6"} stroke={INK} strokeWidth={3} />}
        </g>
      ))}
      {/* মেঝে: লেপা মাটি */}
      <rect x={-700} y={800} width={3400} height={520} fill="url(#rn-floor)" />
      <rect x={-700} y={800} width={3400} height={520} fill={pat(L, "mud")} />
      <g fill="none" stroke="#7d5a38" strokeOpacity={0.2} strokeWidth={9} strokeLinecap="round">
        {Array.from({ length: 26 }).map((_, i) => { const x = -120 + (i % 9) * 250 + (Math.floor(i / 9) % 2) * 120, y = 862 + Math.floor(i / 9) * 76; return <path key={i} d={`M ${x},${y} q 62,-34 128,0 M ${x + 16},${y + 14} q 50,-26 98,0`} />; })}
      </g>
      <rect x={-700} y={800} width={3400} height={16} fill="#160d0b" opacity={0.26} />
      {/* দরজার রোদ মেঝেতে */}
      <filter id="rn-patch" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="9" /></filter>
      <path d={`M ${DOOR.x + 10},812 L ${DOOR.x + DOOR.w - 10},812 L ${DOOR.x + DOOR.w + 230},1016 L ${DOOR.x + 120},1016 Z`} fill="#ffe2a0" opacity={0.5} filter="url(#rn-patch)" />
      {/* চাল: কালি-ধরা খড়, বাঁশের রুয়া */}
      <path d="M -200,-120 H 2120 V 70 Q 960,150 -200,70 Z" fill={thatch.shade} stroke={INK} strokeWidth={3.6} />
      <g stroke={thatch.deep} strokeWidth={3} strokeLinecap="round">
        {Array.from({ length: 190 }).map((_, i) => { const x = -180 + i * 12 + frand("th", i) * 8, d = (x - 960) / 1160, yb = 110 - 40 * d * d; return <line key={i} x1={x - d * 60} y1={-40} x2={x} y2={yb + frand("ti", i) * 22} strokeOpacity={0.45 + frand("tj", i) * 0.5} stroke={i % 3 ? thatch.deep : thatch.lit} />; })}
      </g>
      {Array.from({ length: 11 }).map((_, i) => { const x = -60 + i * 204, d = (x - 960) / 1160; return <g key={i}><line x1={x - d * 200} y1={-60} x2={x} y2={104 - 38 * d * d} stroke={INK} strokeWidth={19} strokeLinecap="round" /><line x1={x - d * 200} y1={-60} x2={x} y2={104 - 38 * d * d} stroke="#8a6a3c" strokeWidth={12} strokeLinecap="round" /><line x1={x - d * 200 - 3} y1={-60} x2={x - 3} y2={102 - 38 * d * d} stroke="#c09a5a" strokeWidth={3} strokeLinecap="round" /></g>; })}
      <rect x={-200} y={98} width={2320} height={26} rx={10} fill={mat(L, "#8a6a3c").mid} stroke={INK} strokeWidth={3.6} />
      <rect x={-200} y={101} width={2320} height={7} fill={mat(L, "#8a6a3c").top} opacity={0.6} />
      <rect x={-200} y={124} width={2320} height={210} fill="url(#rn-roofsh)" />
      <Post x={560} y0={110} y1={802} w={30} />
      <Post x={1296} y0={110} y1={802} w={28} c="#8f703f" />
      {/* শিকায় ঝোলানো পাতিল */}
      <g transform={`translate(1190,124) rotate(${Math.sin(f / 46) * 1.4})`}>
        <path d="M 0,0 L -44,150 M 0,0 L 44,150 M 0,0 L -14,158 M 0,0 L 14,158" stroke={INK} strokeWidth={6.5} /><path d="M 0,0 L -44,150 M 0,0 L 44,150 M 0,0 L -14,158 M 0,0 L 14,158" stroke="#c9a866" strokeWidth={3} />
        <path d="M -44,122 Q -66,176 0,186 Q 66,176 44,122 Z" fill={mat(L, "#a4552f").mid} stroke={INK} strokeWidth={3.4} /><path d="M 10,124 Q 30,170 4,184 Q 62,174 42,124 Z" fill={mat(L, "#a4552f").shade} />
        <ellipse cx={0} cy={122} rx={45} ry={10} fill="#e9e1cf" stroke={INK} strokeWidth={3.2} />
        <path d="M -50,150 Q 0,204 50,150" stroke="#c9a866" strokeWidth={4} fill="none" />
      </g>
      <rect x={-200} y={-120} width={2320} height={920} fill="url(#rn-dim)" />
    </Shell>
  );
};

const Flame: React.FC<{ x: number; y: number; f: number; s: number }> = ({ x, y, f, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[[-20, 0.8, 0], [18, 0.9, 7], [0, 1.25, 3]].map(([dx, k, p], i) => {
      const a = Math.sin((f + p) / 2.3) * 4, b = Math.cos((f + p) / 3.1) * 5;
      return <path key={i} d={`M ${dx - 17 * k},2 Q ${dx - 18 * k + a},${-30 * k} ${dx + b},${-60 * k} Q ${dx + 18 * k + a},${-26 * k} ${dx + 17 * k},2 Z`} fill="#f58a1f" stroke="#c9402a" strokeWidth={2} />;
    })}
    {[[-12, 0.7, 2], [10, 0.8, 5]].map(([dx, k, p], i) => { const b = Math.sin((f + p) / 2) * 3; return <path key={i} d={`M ${dx - 9 * k},2 Q ${dx - 9 * k},${-18 * k} ${dx + b},${-36 * k} Q ${dx + 10 * k},${-14 * k} ${dx + 9 * k},2 Z`} fill="#ffe27a" />; })}
  </g>
);

/** দুধের হাঁড়ি + মাটির চুলা (একটাই মুখ — "ওই দুধের হাঁড়ি" বলতে দর্শক এটাই দেখবে) */
const Chula: React.FC<{ f: number }> = ({ f }) => {
  const L = useLight();
  const m = mat(L, "#b07c50"), al = mat(L, "#bcc5cb");
  const { x: px, rimY, rx, ry } = POT;
  const top = 850;
  return (
    <g strokeLinejoin="round">
      <Contact x={CH.x} y={CH.y + 2} w={420} />
      {/* চুলার গা */}
      <path d={`M ${CH.x - 176},${CH.y} Q ${CH.x - 178},${top + 24} ${CH.x - 132},${top + 4} Q ${CH.x},${top - 16} ${CH.x + 132},${top + 4} Q ${CH.x + 178},${top + 24} ${CH.x + 176},${CH.y} Q ${CH.x},${CH.y + 16} ${CH.x - 176},${CH.y} Z`} fill={m.mid} stroke={INK} strokeWidth={4} />
      <path d={`M ${CH.x + 70},${CH.y + 8} Q ${CH.x + 104},${top + 40} ${CH.x + 84},${top - 4} L ${CH.x + 132},${top + 4} Q ${CH.x + 176},${top + 24} ${CH.x + 174},${CH.y} Z`} fill={m.shade} />
      <path d={`M ${CH.x - 168},${CH.y - 12} Q ${CH.x - 168},${top + 34} ${CH.x - 126},${top + 12}`} stroke={m.top} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M ${CH.x - 128},${top + 8} Q ${CH.x},${top + 28} ${CH.x + 128},${top + 8} Q ${CH.x},${top - 18} ${CH.x - 128},${top + 8} Z`} fill={m.top} stroke={INK} strokeOpacity={0.5} strokeWidth={2.4} />
      <g stroke={m.deep} strokeWidth={2.4} fill="none" opacity={0.7}><path d={`M ${CH.x - 118},${top + 44} l 14,16 l -6,14 M ${CH.x + 118},${top + 50} l -10,18 l 8,12`} /></g>
      {/* আগুনের মুখ */}
      <path d={`M ${CH.x - 62},${CH.y + 6} V ${CH.y - 44} Q ${CH.x},${CH.y - 92} ${CH.x + 62},${CH.y - 44} V ${CH.y + 6} Z`} fill="#1d0f0c" stroke={INK} strokeWidth={4} />
      <ellipse cx={CH.x} cy={CH.y - 4} rx={50} ry={11} fill="#d9481f" opacity={0.85} />
      <Flame x={CH.x} y={CH.y - 2} f={f} s={1.02} />
      {/* লাকড়ি — মুখ দিয়ে ঢোকানো */}
      {[[-54, 24, -4, -12], [-20, 34, 4, -10], [22, 30, 6, -12]].map(([dx, dy, ex, ey], i) => (
        <g key={i} strokeLinecap="round">
          <line x1={CH.x + dx * 1.7} y1={CH.y + dy} x2={CH.x + ex} y2={CH.y + ey} stroke={INK} strokeWidth={18} /><line x1={CH.x + dx * 1.7} y1={CH.y + dy} x2={CH.x + ex} y2={CH.y + ey} stroke={["#7a5230", "#8d6238", "#6d4828"][i]} strokeWidth={11} />
          <circle cx={CH.x + dx * 1.7} cy={CH.y + dy} r={5} fill="#d6ab74" />
          <circle cx={CH.x + ex} cy={CH.y + ey} r={6} fill="#ff9a3a" opacity={0.9} />
        </g>
      ))}
      <g fill="#8d857e">{Array.from({ length: 12 }).map((_, i) => <ellipse key={i} cx={CH.x - 70 + frand("as", i) * 150} cy={CH.y + 14 + frand("at", i) * 16} rx={5 + frand("au", i) * 7} ry={2.6} opacity={0.75} />)}</g>
      {/* হাঁড়ির তলায় চুলার ঝিঁক */}
      {[-60, 0, 60].map((dx) => <path key={dx} d={`M ${px + dx - 13},${top + 14} L ${px + dx - 9},${top - 14} H ${px + dx + 9} L ${px + dx + 13},${top + 14} Z`} fill={m.shade} stroke={INK} strokeWidth={3} />)}
      {/* অ্যালুমিনিয়ামের দুধের হাঁড়ি */}
      <path d={`M ${px - rx},${rimY} Q ${px - rx - 26},${rimY + 62} ${px - 58},${top - 8} Q ${px},${top + 6} ${px + 58},${top - 8} Q ${px + rx + 26},${rimY + 62} ${px + rx},${rimY} Z`} fill={al.mid} stroke={INK} strokeWidth={4.2} />
      <path d={`M ${px + 26},${rimY + 14} Q ${px + 56},${rimY + 62} ${px + 18},${top - 2} Q ${px + 44},${top - 2} ${px + 58},${top - 10} Q ${px + rx + 20},${rimY + 62} ${px + rx - 3},${rimY + 8} Z`} fill={al.shade} />
      <path d={`M ${px - 60},${top - 14} Q ${px},${top + 2} ${px + 60},${top - 14} L ${px + 52},${top - 4} Q ${px},${top + 6} ${px - 52},${top - 4} Z`} fill="#1a1210" opacity={0.65} />
      <path d={`M ${px - rx + 8},${rimY + 22} Q ${px - rx - 8},${rimY + 60} ${px - 58},${top - 30}`} stroke="#fff" strokeOpacity={0.85} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M ${px - 78},${top - 40} Q ${px},${top - 20} ${px + 78},${top - 40}`} stroke="#ff9d4a" strokeOpacity={0.55} strokeWidth={5} fill="none" />
      {/* মুখ + দুধ */}
      <ellipse cx={px} cy={rimY} rx={rx + 7} ry={ry + 4} fill={al.top} stroke={INK} strokeWidth={4} />
      <ellipse cx={px} cy={rimY + 1} rx={rx - 4} ry={ry - 3} fill="#e9e0cd" stroke={INK} strokeWidth={2.4} />
      <ellipse cx={px} cy={rimY + 3} rx={rx - 9} ry={ry - 6} fill="#fffdf3" />
      {Array.from({ length: 11 }).map((_, i) => { const a = i * 2.39, u = ((f * 0.03 + i * 0.19) % 1); return <circle key={i} cx={px + Math.cos(a) * (rx - 22) * Math.sqrt((i + 1) / 11)} cy={rimY + 3 + Math.sin(a) * (ry - 9) * Math.sqrt((i + 1) / 11)} r={(2.4 + (i % 3) * 1.7) * (0.6 + u * 0.6)} fill="#fff" stroke="#d8c9a8" strokeWidth={1.4} />; })}
      {[-1, 1].map((s) => <path key={s} d={`M ${px + s * (rx + 5)},${rimY + 10} q ${s * 24},6 ${s * 4},30`} stroke={INK} strokeWidth={9} fill="none" />)}
      {[-1, 1].map((s) => <path key={s} d={`M ${px + s * (rx + 5)},${rimY + 10} q ${s * 24},6 ${s * 4},30`} stroke={al.mid} strokeWidth={3.6} fill="none" />)}
    </g>
  );
};
const Steam: React.FC<{ f: number }> = ({ f }) => (
  <g fill="none" strokeLinecap="round">
    {[0, 1, 2, 3, 4].map((i) => { const u = (f * 0.011 + i / 5) % 1, x = POT.x + (i - 2) * 24, y = POT.rimY - 14 - u * 230, w = 10 + u * 16; return <path key={i} d={`M ${x},${y} q ${w * Math.sin(f / 26 + i)},-26 0,-52 q ${-w * Math.sin(f / 26 + i)},-26 6,-54`} stroke="#fffaf0" strokeWidth={13 + u * 16} opacity={0.36 * Math.sin(Math.PI * u)} />; })}
  </g>
);

/** রাফির ভরা দুধের গ্লাস — জলচৌকির ওপর আলাদা করে রাখা */
const RafiGlass: React.FC = () => {
  const L = useLight();
  const w = mat(L, "#9a6b3e");
  return (
    <g transform="translate(1506,964)" strokeLinejoin="round">
      <Contact x={0} y={2} w={210} />
      <path d="M -84,-4 V -56 H -66 V -4 Z M 66,-4 V -56 H 84 V -4 Z" fill={w.shade} stroke={INK} strokeWidth={3.4} />
      <path d="M -98,-60 L -82,-84 H 82 L 98,-60 Z" fill={w.top} stroke={INK} strokeWidth={3.6} /><rect x={-98} y={-61} width={196} height={17} fill={w.mid} stroke={INK} strokeWidth={3.6} />
      <path d="M -70,-76 h 120 M -40,-68 h 110" stroke={w.shade} strokeWidth={2.4} />
      <ellipse cx={2} cy={-70} rx={40} ry={8} fill="#1a1210" opacity={0.25} />
      <path d="M -27,-160 L 27,-160 L 21,-74 Q 0,-66 -21,-74 Z" fill="#e7eff1" stroke={INK} strokeWidth={3.8} />
      <path d="M -24.5,-146 L 24.5,-146 L 19.6,-77 Q 0,-70 -19.6,-77 Z" fill="#fffdf4" /><path d="M 6,-146 L 24,-146 L 19,-77 Q 13,-73 5,-72 Z" fill="#e6dcc6" />
      <ellipse cx={0} cy={-146} rx={24.5} ry={6} fill="#fff" stroke="#d9ccb0" strokeWidth={2} />
      <ellipse cx={0} cy={-160} rx={27} ry={7} fill="none" stroke={INK} strokeWidth={3.4} /><path d="M -18,-138 L -14,-86" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};

const Mora: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const L = useLight();
  const m = mat(L, "#c08a48"), r = mat(L, "#a8412f");
  return (
    <g transform={`translate(${x},${y})`} strokeLinejoin="round">
      <Contact x={0} y={2} w={190} />
      <path d="M -72,0 Q -58,-38 -74,-78 H 74 Q 58,-38 72,0 Q 0,18 -72,0 Z" fill={m.mid} stroke={INK} strokeWidth={4} />
      <path d="M 22,8 Q 14,-38 28,-78 H 74 Q 58,-38 72,0 Q 50,7 22,8 Z" fill={m.shade} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-62 + i * 15.5},2 Q ${-52 + i * 13},-38 ${-64 + i * 16},-76`} stroke={INK} strokeOpacity={0.45} strokeWidth={2.4} fill="none" />)}
      <path d="M -64,-34 Q 0,-20 64,-34" stroke={INK} strokeWidth={13} fill="none" /><path d="M -64,-34 Q 0,-20 64,-34" stroke={r.mid} strokeWidth={7} fill="none" />
      <ellipse cx={0} cy={-78} rx={76} ry={16} fill={m.top} stroke={INK} strokeWidth={4} />
    </g>
  );
};

const Firewood: React.FC = () => (
  <g>
    <Contact x={1772} y={894} w={330} />
    {Array.from({ length: 15 }).map((_, i) => { const row = i < 6 ? 0 : i < 11 ? 1 : 2, k = row === 0 ? i : row === 1 ? i - 6 : i - 11; const x = 1660 + k * 52 + row * 24, y = 872 - row * 40; const c = ["#7a5230", "#8d6238", "#6d4828", "#9a7046"][i % 4]; return (
      <g key={i}><path d={`M ${x},${y - 20} l 44,-34 q 22,4 24,24 l -42,38 Z`} fill={mix(c, "#000000", 0.25)} stroke={INK} strokeWidth={3} strokeLinejoin="round" /><ellipse cx={x} cy={y} rx={25} ry={21} fill="#d3a873" stroke={INK} strokeWidth={3.4} /><ellipse cx={x} cy={y} rx={14} ry={11} fill="none" stroke="#9b6f42" strokeWidth={2.4} /><circle cx={x} cy={y} r={3.4} fill="#9b6f42" /></g>); })}
  </g>
);

const layers: SceneDef["layers"] = (ctx) => [
  { key: "kolshi", y: 832, node: <g><ClayPot x={1400} y={836} s={1.3} /></g> },
  { key: "firewood", y: 905, node: <Firewood /> },
  { key: "mora", y: 941, node: <Mora x={1236} y={940} /> },
  { key: "chula", y: 951, node: <Chula f={ctx.f} /> },
  { key: "steam", y: 951.4, node: <Steam f={ctx.f} /> },
  { key: "rafi-glass", y: 963, node: <RafiGlass /> },
];

const Front: SceneDef["Front"] = () => <g><Post x={24} y0={-200} y1={1300} w={64} c="#5e4527" /></g>;

/** আগুনের আভা ও দরজার আলোর রশ্মি — গ্রেডিংয়ের পরে */
const Glows: SceneDef["Glow"] = ({ ctx }) => {
  const f = ctx.f, k = 0.92 + Math.sin(f / 3.1) * 0.05 + Math.sin(f / 1.7) * 0.03;
  return (
    <g>
      <defs>
        <radialGradient id="rn-fire"><stop offset="0" stopColor="#ffb14e" stopOpacity={0.62} /><stop offset="0.4" stopColor="#ff8a32" stopOpacity={0.26} /><stop offset="1" stopColor="#ff7a22" stopOpacity={0} /></radialGradient>
        <filter id="rn-soft" x="-30%" y="-20%" width="160%" height="140%"><feGaussianBlur stdDeviation="26" /></filter>
        <linearGradient id="rn-ray" x1="0" y1="0" x2="1" y2="0.75"><stop offset="0" stopColor="#fff0bf" stopOpacity={0.36} /><stop offset="0.7" stopColor="#ffe6a8" stopOpacity={0.1} /><stop offset="1" stopColor="#ffe6a8" stopOpacity={0} /></linearGradient>
      </defs>
      <g style={{ mixBlendMode: "screen" }}>
        <ellipse cx={CH.x} cy={CH.y - 30} rx={430 * k} ry={300 * k} fill="url(#rn-fire)" />
        <g filter="url(#rn-soft)"><path d={`M ${DOOR.x + 40},${DOOR.y + 60} L ${DOOR.x + DOOR.w - 6},${DOOR.y + 30} L ${DOOR.x + DOOR.w + 400},1080 L ${DOOR.x + 190},1080 Z`} fill="url(#rn-ray)" /></g>
        {Array.from({ length: 34 }).map((_, i) => { const u = (f * 0.0016 * (0.6 + frand("mt", i)) + frand("mu", i)) % 1, x = 190 + frand("mv", i) * 560 + Math.sin(f / 50 + i) * 14, y = 300 + u * 640; return <circle key={i} cx={x} cy={y} r={1.6 + frand("mw", i) * 2.4} fill="#fff4cf" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
      </g>
    </g>
  );
};

export const villageKitchen: SceneDef = {
  id: "village-kitchen",
  name: "গ্রামের রান্নাঘর (ভেতর)",
  en: "Village kitchen · inside",
  blurb: "পাটখড়ির বেড়া, কালি-ধরা খড়ের চাল, মাটির চুলায় অ্যালুমিনিয়ামের দুধের হাঁড়ি, মোড়া, লাকড়ি, শিকা, মাচায় পাতিল; বাঁ-দিকের দরজায় উঠান।",
  time: "সকাল",
  floor: RANNA_FLOOR,
  interior: true,
  defaultEnv: { tod: "morning" },
  bounds: { x0: 0, x1: 1920 },
  spots: [
    { id: "mora", kind: "sit", pose: "mora", x: 1236, y: 940, seatH: 70, face: -1, why: "চুলার পাশে মোড়ায় বসে দুধ জ্বাল দিচ্ছে", roles: ["elder", "mother", "family", "female"] },
    { id: "pot-side", kind: "stand", x: 742, y: 968, face: 1, why: "দুধের হাঁড়ির পাশে দাঁড়িয়ে", roles: ["*"] },
    { id: "door", kind: "stand", x: 430, y: 880, face: 1, why: "রান্নাঘরের দরজায়", roles: ["*"] },
    { id: "right", kind: "stand", x: 1560, y: 960, face: -1, why: "মাচার নিচে", roles: ["*"] },
  ],
  blocked: [{ x: 772, y: 880, w: 352, h: 84 }, { x: 1408, y: 900, w: 196, h: 70 }, { x: 1630, y: 790, w: 330, h: 104 }],
  points: { pot: { x: POT.x, y: POT.rimY }, "rafi-glass": { x: 1506, y: 850 }, doorway: { x: 292, y: 560 }, fire: { x: CH.x, y: CH.y - 30 } },
  entrances: { door: { x: 300, y: 812 } },
  Back,
  layers,
  Front,
  Glow: Glows,
  grade: { warm: "rgba(255,226,170,0.10)", dark: 0.16 },
};
