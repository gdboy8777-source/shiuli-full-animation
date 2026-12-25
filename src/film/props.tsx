import React from "react";
import { INK } from "./person";

export const FONT = "'Hind Siliguri','Noto Sans Bengali',sans-serif";
const st = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round" as const };
type XY = { x: number; y: number; s?: number };
const G: React.FC<XY & { children: React.ReactNode }> = ({ x, y, s = 1, children }) => <g transform={`translate(${x},${y}) scale(${s})`}>{children}</g>;

export const Label: React.FC<{ x: number; y: number; size?: number; fill?: string; children: React.ReactNode; anchor?: "middle" | "start" | "end"; w?: number }> = ({ x, y, size = 34, fill = INK, children, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontSize={size} fontWeight={700} fill={fill}>{children}</text>
);

/** Table + old black hand/treadle machine. (x,y)=floor under table centre. Table top is at y-190*s. Needle at local (-78,-190). */
export const needleAt = (x: number, y: number, s = 1): [number, number] => [x - 80 * s, y - 196 * s];
export const Sewing: React.FC<XY & { f: number; run?: boolean; cloth?: string; dusty?: number }> = ({ x, y, s = 1, f, run, cloth = "#d66d8f", dusty = 0 }) => {
  const nd = run ? Math.abs(Math.sin(f * 1.1)) * 16 : 4;
  const wheel = run ? f * 24 : 20;
  return (
    <G x={x} y={y} s={s}>
      <ellipse cx={0} cy={0} rx={160} ry={14} fill="#00000030" />
      <path {...st} d="M -125,-180 L -135,0 H -113 L -103,-180 Z M 125,-180 L 135,0 H 113 L 103,-180 Z" fill="#6b4128" />
      <path d="M -118,-70 H 118 M -108,-160 L 112,-20" stroke="#6b4128" strokeWidth={9} />
      <rect {...st} x={-150} y={-190} width={300} height={24} rx={6} fill="#9a633c" />
      {/* arm */}
      <path {...st} strokeWidth={5} d="M -100,-222 L -100,-290 Q -98,-318 -68,-318 L 52,-316 Q 92,-312 94,-270 L 96,-214 L 122,-210 L 122,-190 L -10,-190 L -10,-212 L 50,-214 L 48,-262 Q 46,-278 28,-278 L -54,-276 L -56,-222 Z" fill="#2c2833" />
      <path d="M -88,-308 H 60" stroke="#6d6678" strokeWidth={8} strokeLinecap="round" />
      <path d="M -40,-297 q 14,-9 28,0 q 14,9 28,0 q 14,-9 28,0" stroke="#e3b63b" strokeWidth={4} fill="none" />
      <g transform={`translate(114,-262) rotate(${wheel})`}><circle {...st} r={34} fill="#3b3644" /><circle r={21} fill="none" stroke="#b9bfc6" strokeWidth={6} /><path d="M -30,0 H 30 M 0,-30 V 30" stroke="#b9bfc6" strokeWidth={5} /><circle r={7} fill="#e3b63b" /></g>
      <path d="M 20,-318 v -22" stroke={INK} strokeWidth={5} /><rect {...st} x={8} y={-356} width={24} height={20} fill="#d9403a" />
      <path d={`M 20,-346 Q -60,-340 -90,-300 L -80,${-206 + nd}`} stroke="#d9403a" strokeWidth={2.5} fill="none" />
      <path d={`M -80,-222 V ${-204 + nd}`} stroke="#c5ced4" strokeWidth={6} /><path d={`M -80,${-204 + nd} v 12`} stroke={INK} strokeWidth={3} />
      {/* fabric under needle */}
      <path {...st} d={`M -168,-192 Q -120,-204 -80,-194 L -26,-196 L -20,-184 L -150,-182 Q -172,-150 -186,-128 L -200,-140 Q -184,-176 -168,-192 Z`} fill={cloth} />
      <path d="M -150,-189 H -84" stroke="#fff" strokeWidth={3} strokeDasharray="9 7" />
      {dusty > 0 && <g opacity={dusty}>{Array.from({ length: 46 }, (_, i) => <circle key={i} cx={-95 + ((i * 53) % 220)} cy={-310 + ((i * 37) % 110)} r={3 + (i % 4)} fill="#d8cbb0" />)}<path d="M 96,-318 q 30,-20 46,4 M -100,-300 q -30,-6 -38,16" stroke="#d8cbb0" strokeWidth={2.5} fill="none" /></g>}
    </G>
  );
};

/** Old biscuit tin. open=lid off */
export const Tin: React.FC<XY & { open?: boolean; coins?: boolean }> = ({ x, y, s = 1, open, coins }) => (
  <G x={x} y={y} s={s}>
    <ellipse cx={0} cy={4} rx={82} ry={12} fill="#00000030" />
    <path {...st} d="M -70,-108 V -6 Q 0,18 70,-6 V -108 Z" fill="#2f6f9f" />
    <path d="M -70,-86 Q 0,-66 70,-86 V -26 Q 0,-4 -70,-26 Z" fill="#f4e3b0" stroke={INK} strokeWidth={3} />
    <Label x={0} y={-38} size={33} fill="#9b2f2f">বিস্কুট</Label>
    <ellipse {...st} cx={0} cy={-108} rx={70} ry={18} fill={open ? "#1d2c3c" : "#4a8cbc"} />
    {open && coins && <g><path {...st} strokeWidth={2.5} d="M -44,-108 l 40,-16 l 30,12 l -44,12 Z" fill="#a9dd9a" /><path {...st} strokeWidth={2.5} d="M -10,-112 l 46,-4 l 6,14 l -46,4 Z" fill="#8fcf8a" /></g>}
    {open && <g transform="translate(118,-8) rotate(14)"><ellipse {...st} rx={62} ry={18} fill="#4a8cbc" /><ellipse rx={42} ry={10} fill="#f4e3b0" /></g>}
  </G>
);
export const Note: React.FC<XY & { r?: number; v?: string }> = ({ x, y, s = 1, r = 0, v = "২০" }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><rect {...st} strokeWidth={3} x={-52} y={-26} width={104} height={52} rx={5} fill="#a9dd9a" /><rect x={-42} y={-18} width={84} height={36} rx={3} fill="none" stroke="#4f8a55" strokeWidth={3} /><Label x={0} y={11} size={30} fill="#2f6a39">৳{v}</Label></g>
);
export const Coins: React.FC<XY & { n?: number }> = ({ x, y, s = 1, n = 6 }) => (
  <G x={x} y={y} s={s}>{Array.from({ length: n }, (_, i) => <ellipse key={i} cx={(i % 4) * 30 - 45} cy={-Math.floor(i / 4) * 9 - (i % 2) * 4} rx={16} ry={8} fill="#e9c54d" stroke={INK} strokeWidth={2.5} />)}</G>
);
export const Glass: React.FC<XY & { full?: number }> = ({ x, y, s = 1, full = 0 }) => (
  <G x={x} y={y} s={s}><path {...st} d="M -26,-76 H 26 L 19,0 H -19 Z" fill="#dfeaf0" />{full > 0 && <path d={`M ${-19 - 6 * full},${-70 * full} H ${19 + 6 * full} L 17,-3 H -17 Z`} fill="#fffdf4" />}<ellipse {...st} cx={0} cy={-76} rx={26} ry={8} fill="none" /><path d="M -13,-62 L -10,-14" stroke="#fff" strokeWidth={5} /></G>
);
export const Chulha: React.FC<XY & { f: number; pot?: boolean; lit?: boolean }> = ({ x, y, s = 1, f, pot = true, lit = true }) => (
  <G x={x} y={y} s={s}>
    <ellipse cx={0} cy={2} rx={125} ry={14} fill="#00000030" />
    <path {...st} d="M -110,0 Q -108,-86 -74,-88 H 74 Q 108,-86 110,0 Z" fill="#b56a45" />
    <path d="M -42,0 Q -42,-52 0,-54 Q 42,-52 42,0 Z" fill="#33201c" />
    {lit && [-20, 0, 20].map((dx, i) => <path key={i} d={`M ${dx - 13},-2 Q ${dx - 14},-24 ${dx + Math.sin(f / 3 + i) * 5},${-38 - Math.sin(f / 4 + i * 2) * 7} Q ${dx + 14},-24 ${dx + 13},-2 Z`} fill={i === 1 ? "#ffd24a" : "#f27a2c"} />)}
    {pot && <><path {...st} d="M -62,-150 Q -98,-116 -58,-84 H 58 Q 98,-116 62,-150 Z" fill="#c5ced4" /><ellipse {...st} cx={0} cy={-150} rx={66} ry={15} fill="#e4ebef" /><ellipse cx={0} cy={-148} rx={53} ry={9} fill="#fffdf3" />{[-24, 6, 30].map((dx, i) => <path key={i} d={`M ${dx},${-168 - ((f + i * 20) % 36)} q -12,-18 0,-34 q 12,-16 0,-32`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6 - ((f + i * 20) % 36) / 80} strokeLinecap="round" />)}</>}
  </G>
);
export const Bucket: React.FC<XY & { full?: number }> = ({ x, y, s = 1, full = 0.6 }) => (
  <G x={x} y={y} s={s}><path {...st} d="M -38,-62 L -28,0 H 28 L 38,-62 Z" fill="#aab6bf" /><ellipse {...st} cx={0} cy={-62} rx={38} ry={11} fill="#dbe4ea" />{full > 0 && <ellipse cx={0} cy={-60} rx={31} ry={7} fill="#fffdf4" />}<path d="M -38,-62 Q 0,-100 38,-62" fill="none" stroke={INK} strokeWidth={3} /></G>
);
export const Cans: React.FC<XY & { n?: number }> = ({ x, y, s = 1, n = 3 }) => (
  <G x={x} y={y} s={s}>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(i - (n - 1) / 2) * 62},0)`}><ellipse cx={0} cy={2} rx={32} ry={7} fill="#00000030" /><path {...st} d="M -28,-82 L -22,0 H 22 L 28,-82 L 14,-96 V -112 H -14 V -96 Z" fill="#c5ced4" /><path d="M 8,-80 L 6,-4" stroke="#8d99a3" strokeWidth={9} /><ellipse {...st} cx={0} cy={-112} rx={17} ry={6} fill="#e4ebef" /></g>)}</G>
);
export const Stool: React.FC<XY & { h: number; w?: number; c?: string }> = ({ x, y, s = 1, h, w = 90, c = "#b9844a" }) => (
  <G x={x} y={y} s={s}><path {...st} d={`M ${-w / 2 + 6},${-h} L ${-w / 2},0 h 16 l 4,${-h + 12} Z M ${w / 2 - 6},${-h} L ${w / 2},0 h -16 l -4,${-h + 12} Z`} fill="#7d5530" /><rect {...st} x={-w / 2} y={-h - 4} width={w} height={16} rx={7} fill={c} /></G>
);
export const FishTable: React.FC<XY & { n?: number; w?: number }> = ({ x, y, s = 1, n = 3, w = 420 }) => (
  <G x={x} y={y} s={s}>
    <ellipse cx={0} cy={2} rx={w / 2 + 20} ry={14} fill="#00000030" />
    <path {...st} d={`M ${-w / 2},-70 H ${w / 2} L ${w / 2 - 14},0 H ${-w / 2 + 14} Z`} fill="#8a5a38" />
    {Array.from({ length: n }, (_, i) => {
      const cx = -w / 2 + (w / n) * (i + 0.5);
      return (
        <g key={i} transform={`translate(${cx},-78)`}>
          <path {...st} d="M -64,-14 H 64 L 48,22 H -48 Z" fill="#c9954f" />
          {[0, 1, 2, 3, 4].map((k) => <g key={k} transform={`translate(${(k - 2) * 24},${-18 - (k % 2) * 10}) rotate(${(k - 2) * 9}) scale(${i === 1 ? 1.15 : 1})`}><path d="M -26,0 Q -4,-17 18,0 Q -4,17 -26,0 Z M 14,0 L 30,-11 L 30,11 Z" fill={i === 2 ? "#e9a58c" : "#b9d2e0"} stroke={INK} strokeWidth={3} /><circle cx={-17} cy={-3} r={2.5} fill={INK} /></g>)}
          <path d="M -58,0 H 58" stroke={INK} strokeWidth={2.5} />
        </g>
      );
    })}
  </G>
);
export const Board: React.FC<XY & { text: string; w?: number; c?: string; size?: number }> = ({ x, y, s = 1, text, w = 380, c = "#fff4d6", size = 50 }) => (
  <G x={x} y={y} s={s}><rect {...st} strokeWidth={5} x={-w / 2} y={-46} width={w} height={92} rx={10} fill={c} /><rect x={-w / 2 + 9} y={-37} width={w - 18} height={74} rx={6} fill="none" stroke="#c2453a" strokeWidth={4} /><Label x={0} y={size * 0.34} size={size} fill="#7a1f2b">{text}</Label></G>
);
export const Khata: React.FC<XY & { lines?: string[] }> = ({ x, y, s = 1, lines = [] }) => (
  <G x={x} y={y} s={s}>
    <path {...st} d="M -250,-140 Q -125,-165 0,-130 Q 125,-165 250,-140 V 130 Q 125,108 0,142 Q -125,108 -250,130 Z" fill="#fffdf0" />
    <path d="M 0,-130 V 142" stroke={INK} strokeWidth={3} />
    {[-90, -48, -6, 36, 78].map((ly) => <path key={ly} d={`M -230,${ly + 12} H -22 M 22,${ly + 12} H 230`} stroke="#9fc0e0" strokeWidth={2} />)}
    {lines.map((t, i) => <Label key={i} x={i < 5 ? -225 : 28} y={-90 + (i % 5) * 42 + 6} anchor="start" size={29} fill="#2d3f86">{t}</Label>)}
  </G>
);
export const Plate: React.FC<XY> = ({ x, y, s = 1 }) => (
  <G x={x} y={y} s={s}><circle {...st} r={70} fill="#d8b35a" /><circle r={55} fill="#f0d48a" stroke={INK} strokeWidth={2.5} /><circle r={30} fill="none" stroke="#b8933a" strokeWidth={4} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={Math.cos((i / 12) * 6.283) * 43} cy={Math.sin((i / 12) * 6.283) * 43} r={4} fill="#b8933a" />)}<path d="M -40,-30 Q -20,-50 5,-50" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></G>
);
export const Table: React.FC<XY & { w?: number; h?: number; c?: string }> = ({ x, y, s = 1, w = 300, h = 140, c = "#9a633c" }) => (
  <G x={x} y={y} s={s}><path {...st} d={`M ${-w / 2 + 12},${-h} v ${h} h 18 v ${-h} Z M ${w / 2 - 30},${-h} v ${h} h 18 v ${-h} Z`} fill="#6b4128" /><rect {...st} x={-w / 2} y={-h - 8} width={w} height={22} rx={6} fill={c} /></G>
);
export const ClothPile: React.FC<XY> = ({ x, y, s = 1 }) => (
  <G x={x} y={y} s={s}>{[["#6fb1d8", 0], ["#f0b648", -20], ["#d66d8f", -40], ["#8fbf6a", -60]].map(([c, dy]) => <path key={String(c)} {...st} strokeWidth={3} d={`M -60,${Number(dy)} q 60,-12 120,0 l -4,18 q -56,10 -112,0 Z`} fill={String(c)} />)}</G>
);
export const SchoolShirt: React.FC<XY & { c?: string }> = ({ x, y, s = 1, c = "#f7f7f2" }) => (
  <G x={x} y={y} s={s}><path d="M 0,-44 q 0,-22 14,-18" fill="none" stroke={INK} strokeWidth={3} /><path {...st} d="M -28,-40 L -10,-46 L 0,-34 L 10,-46 L 28,-40 L 50,-8 L 32,2 L 28,56 H -28 L -32,2 L -50,-8 Z" fill={c} /><path d="M 0,-34 V 56" stroke={INK} strokeWidth={2} /></G>
);
