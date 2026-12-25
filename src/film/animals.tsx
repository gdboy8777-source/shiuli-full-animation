import React from "react";
import { INK } from "./person";

export type Coat = "brown" | "red" | "black" | "white" | "tan" | "patch";
const COAT: Record<Coat, [string, string, string | null]> = {
  brown: ["#a2673d", "#85502c", null], red: ["#b8543a", "#963f2a", null], black: ["#4b4350", "#37313c", null],
  white: ["#fbf8f0", "#ded7c8", null], tan: ["#d6a66a", "#b98a50", null], patch: ["#f3ede0", "#d5ccbb", "#5a3c2c"],
};
export type CowSpec = { x: number; y: number; s?: number; dir?: 1 | -1; coat?: Coat; calf?: boolean; sick?: boolean; eat?: boolean; rope?: boolean };

export const cowScale = (c: CowSpec) => (c.s ?? 1) * (c.calf ? 0.52 : 1);
/** world position of the udder teats */
export const udderOf = (c: CowSpec): [number, number] => [c.x + (c.dir ?? 1) * -48 * cowScale(c), c.y - 58 * cowScale(c)];
export const COW_EXT = { left: -160, right: 215, top: -275 };

export const Cow: React.FC<{ c: CowSpec; f: number }> = ({ c, f }) => {
  const [body, shade, patch] = COAT[c.coat ?? "brown"];
  const s = cowScale(c), dir = c.dir ?? 1;
  const st = { stroke: INK, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const tail = Math.sin(f / 17 + c.x) * 14;
  const chew = Math.sin(f / 5 + c.x) * 2;
  const nod = c.sick ? 0 : Math.sin(f / 29 + c.x) * 5;
  const low = c.sick ? 62 : 0;
  const headY = c.sick ? -72 : c.eat ? -98 : -192 + nod;
  const headX = c.sick ? 168 : 152;
  const leg = (x: number, far: boolean) => c.sick ? null : (
    <g key={x}><path {...st} d={`M ${x - 14},-105 L ${x - 12},-4 H ${x + 14} L ${x + 16},-105 Z`} fill={far ? shade : body} /><path {...st} d={`M ${x - 13},-14 H ${x + 14} V 0 H ${x - 13} Z`} fill="#4a3a30" /></g>
  );
  return (
    <g transform={`translate(${c.x},${c.y}) scale(${dir * s},${s})`}>
      <ellipse cx={10} cy={0} rx={150} ry={15} fill="#00000030" />
      {[-70, 62].map((x) => leg(x, true))}
      <g transform={`translate(0,${low})`}>
        <path d={`M -112,-160 Q -150,-130 ${-140 + tail},-62`} fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <path d={`M -112,-160 Q -150,-130 ${-140 + tail},-62`} fill="none" stroke={body} strokeWidth={6} strokeLinecap="round" />
        <ellipse cx={-140 + tail} cy={-54} rx={9} ry={17} fill="#3b2e28" />
      </g>
      {!c.sick && !c.calf && <g><ellipse {...st} cx={-48} cy={-84} rx={36} ry={24} fill="#f2b4ae" />{[-66, -50, -34].map((x) => <path key={x} {...st} strokeWidth={3} d={`M ${x - 5},-66 q 0,20 5,20 q 5,0 5,-20 Z`} fill="#f2b4ae" />)}</g>}
      <g transform={`translate(0,${low})`}>
        <path {...st} d="M -115,-150 Q -118,-190 -60,-190 L 70,-186 Q 120,-184 125,-140 Q 128,-86 78,-78 Q 0,-66 -80,-82 Q -122,-96 -115,-150 Z" fill={body} />
        {patch && <><path d="M -70,-188 Q -20,-190 -10,-160 Q -40,-120 -80,-140 Q -90,-170 -70,-188 Z" fill={patch} /><path d="M 40,-90 Q 30,-130 70,-135 Q 110,-120 100,-90 Z" fill={patch} /></>}
        <path d="M -100,-96 Q 0,-70 105,-98" stroke={shade} strokeWidth={14} fill="none" strokeLinecap="round" />
      </g>
      {[-92, 88].map((x) => leg(x, false))}
      {c.sick && <g>{[-80, 60].map((x) => <path key={x} {...st} d={`M ${x},-26 q 50,-10 74,12 q -10,16 -40,12 l -44,-4 Z`} fill={shade} />)}</g>}
      <path {...st} d={`M 78,${-180 + low} Q ${headX - 40},${headY - 26} ${headX - 8},${headY - 26} L ${headX + 6},${headY + 30} Q ${headX - 40},${headY + 50} 104,${-108 + low} Z`} fill={body} />
      <g transform={`translate(${headX},${headY}) rotate(${c.sick ? 16 : c.eat ? 26 : 0})`}>
        <path {...st} d="M -12,-34 Q -30,-62 -12,-70 Q -10,-52 4,-38 Z M 24,-36 Q 28,-64 48,-66 Q 38,-50 36,-32 Z" fill="#e8dcc0" />
        <path {...st} d="M -22,-24 Q -62,-38 -58,-10 Q -40,4 -18,-6 Z" fill={shade} />
        <path {...st} d="M -26,-30 Q 0,-48 34,-34 Q 52,-10 60,14 Q 60,42 30,44 Q 0,44 -20,16 Q -32,-6 -26,-30 Z" fill={body} />
        {patch && <path d="M -18,-30 Q 4,-40 8,-16 Q -6,0 -22,-6 Z" fill={patch} />}
        <ellipse {...st} cx={40} cy={26 + (c.sick ? 0 : chew)} rx={26} ry={19} fill="#eab8a6" />
        <circle cx={34} cy={22} r={3.5} fill={INK} /><circle cx={52} cy={24} r={3.5} fill={INK} />
        {c.sick ? <path d="M 2,-10 q 10,8 20,0" stroke={INK} strokeWidth={4.5} fill="none" /> : <><ellipse cx={12} cy={-12} rx={7} ry={9} fill={INK} /><circle cx={14} cy={-15} r={2.6} fill="#fff" /></>}
      </g>
      {!c.calf && <g><path d={`M ${headX - 36},${headY + 20} Q ${headX - 20},${headY + 46} ${headX},${headY + 34}`} stroke="#c23b33" strokeWidth={9} fill="none" /><circle cx={headX - 20} cy={headY + 48} r={9} fill="#e3b63b" stroke={INK} strokeWidth={3} /></g>}
      {c.rope && <path d={`M ${headX + 20},${headY + 40} Q ${headX + 45},-60 ${headX + 70},-20`} stroke="#8a6a3a" strokeWidth={6} fill="none" />}
    </g>
  );
};
