import React from "react";
import { INK } from "./person";
import { Board, Label } from "./props";

const st = { stroke: INK, strokeWidth: 4.5, strokeLinejoin: "round" as const };
export type Tod = "day" | "morning" | "evening" | "night" | "dawn" | "rain";
export type SetName = "yard" | "kitchen" | "room" | "farm" | "field" | "fish" | "tinExt" | "tinInt" | "shed" | "haat" | "tea" | "sweets" | "verandah" | "house" | "study" | "lane";

const SKY: Record<Tod, [string, string]> = { day: ["#8ccdf0", "#e4f5fb"], morning: ["#a9d4f2", "#fff0d2"], evening: ["#7c6aa8", "#ffbe7a"], night: ["#141a3d", "#33407a"], dawn: ["#6f73b5", "#ffc08f"], rain: ["#66738a", "#a9b4c2"] };

const Sky: React.FC<{ tod: Tod; f: number }> = ({ tod, f }) => (
  <g>
    <defs><linearGradient id={`sky-${tod}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={SKY[tod][0]} /><stop offset="1" stopColor={SKY[tod][1]} /></linearGradient></defs>
    <rect x={-200} y={-200} width={2320} height={1000} fill={`url(#sky-${tod})`} />
    {tod === "night" && <g fill="#fff">{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 317) % 1920} cy={(i * 131) % 320} r={1.5 + (i % 3)} opacity={0.5 + 0.4 * Math.sin(f / 9 + i)} />)}<circle cx={1650} cy={150} r={55} fill="#fdf4cf" /></g>}
    {(tod === "dawn" || tod === "evening") && <circle cx={1540} cy={tod === "dawn" ? 440 - Math.min(90, f / 8) : 330} r={90} fill="#ffdf8a" />}
    {(tod === "day" || tod === "morning" || tod === "rain") && [0, 1, 2].map((i) => <g key={i} transform={`translate(${((i * 760 + f * 0.35) % 2300) - 180},${110 + i * 55})`} fill={tod === "rain" ? "#7d889a" : "#ffffff"} opacity={0.9}><ellipse rx={90} ry={34} /><ellipse cx={-50} cy={8} rx={60} ry={26} /><ellipse cx={55} cy={6} rx={70} ry={30} /></g>)}
  </g>
);
const Tree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path {...st} d="M -18,0 L -10,-170 H 14 L 22,0 Z" fill="#7a5233" />{[[0, -250, 100], [-80, -190, 70], [82, -195, 74], [30, -300, 66]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={i % 2 ? "#3f8a4a" : "#4f9c55"} />)}</g>
);
const Palm: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path {...st} d="M -12,0 Q 10,-160 -6,-330 H 14 Q 34,-160 14,0 Z" fill="#8a6a45" />{[-160, -120, -70, -10, 30].map((a) => <path key={a} d="M 0,-330 q 80,-50 170,20 q -90,-30 -170,-20 Z" transform={`rotate(${a},0,-330)`} fill="#3f8a4a" stroke={INK} strokeWidth={3} />)}</g>
);
const Ground: React.FC<{ y: number; c: string; c2?: string }> = ({ y, c, c2 }) => (
  <g><rect x={-200} y={y} width={2320} height={1300 - y} fill={c} />{c2 && Array.from({ length: 34 }, (_, i) => <ellipse key={i} cx={(i * 263) % 1920} cy={y + 30 + ((i * 97) % Math.max(40, 1050 - y))} rx={26} ry={6} fill={c2} />)}</g>
);
/** tin-roof house block */
const TinHouse: React.FC<{ x: number; y: number; w: number; h: number; wall?: string; roof?: string; door?: boolean; win?: boolean }> = ({ x, y, w, h, wall = "#d9a86a", roof = "#8d9aa8", door = true, win = true }) => (
  <g transform={`translate(${x},${y})`}>
    <rect {...st} x={0} y={-h} width={w} height={h} fill={wall} />
    <path {...st} d={`M -34,${-h} L 36,${-h - 110} H ${w - 36} L ${w + 34},${-h} Z`} fill={roof} />
    {Array.from({ length: Math.floor((w - 40) / 30) }, (_, i) => <path key={i} d={`M ${44 + i * 30},${-h - 106} L ${24 + i * 30},${-h - 4}`} stroke="#00000044" strokeWidth={4} />)}
    {door && <g><rect {...st} x={w * 0.14} y={-h * 0.72} width={w * 0.2} height={h * 0.72} fill="#8a5a34" /><path d={`M ${w * 0.24},${-h * 0.72} V 0`} stroke={INK} strokeWidth={3} /></g>}
    {win && <g><rect {...st} x={w * 0.58} y={-h * 0.7} width={w * 0.24} height={h * 0.34} fill="#5b4332" />{[0.63, 0.7, 0.77].map((k) => <path key={k} d={`M ${w * k},${-h * 0.7} v ${h * 0.34}`} stroke="#c9a06a" strokeWidth={5} />)}</g>}
  </g>
);
export const Pucca: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect {...st} x={0} y={-430} width={900} height={430} fill="#f3d9b0" />
    <rect {...st} x={-30} y={-470} width={960} height={46} fill="#c2604a" />
    <rect {...st} x={20} y={-520} width={860} height={50} fill="#f3d9b0" />
    {Array.from({ length: 28 }, (_, i) => <path key={i} d={`M ${36 + i * 30},-520 v 50`} stroke="#c2604a" strokeWidth={8} />)}
    {[90, 650].map((wx) => <g key={wx}><rect {...st} x={wx} y={-330} width={160} height={170} fill="#3b6e8f" /><path d={`M ${wx + 80},-330 v 170 M ${wx},-245 h 160`} stroke="#f3d9b0" strokeWidth={9} /><rect {...st} x={wx - 14} y={-162} width={188} height={16} fill="#c2604a" /></g>)}
    <rect {...st} x={370} y={-320} width={160} height={320} fill="#7a4a2c" /><circle cx={505} cy={-160} r={10} fill="#e3b63b" />
    {[310, 590].map((px) => <rect key={px} {...st} x={px - 17} y={-424} width={34} height={424} fill="#fff4dc" />)}
    <rect {...st} x={-30} y={0} width={960} height={34} fill="#b9aa98" />
  </g>
);

export const SetArt: React.FC<{ name: SetName; tod: Tod; f: number }> = ({ name, tod, f }) => {
  switch (name) {
    case "yard":
      return <g><Sky tod={tod} f={f} /><Palm x={120} y={640} /><Tree x={1780} y={640} /><Ground y={630} c="#d3a671" c2="#c4955f" />
        <TinHouse x={220} y={720} w={640} h={300} /><TinHouse x={1090} y={690} w={520} h={250} wall="#c99a62" roof="#a9603f" />
        <g stroke="#8a6a3a" strokeWidth={8}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${1660 + i * 66},750 v -110`} />)}<path d="M 1640,680 h 260 M 1640,725 h 260" /></g></g>;
    case "kitchen":
      return <g><rect x={-200} y={-200} width={2320} height={1500} fill="#c68e5c" /><Ground y={760} c="#a9754c" c2="#9a6841" />
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${i * 96},-20 V 760`} stroke="#b37d4f" strokeWidth={10} />)}
        <rect {...st} x={1280} y={140} width={330} height={270} fill="#ffe9b0" /><path d="M 1370,140 v 270 M 1445,140 v 270 M 1520,140 v 270" stroke="#8a5a34" strokeWidth={14} />
        <rect {...st} x={160} y={300} width={520} height={22} fill="#7d5530" />{[230, 330, 440, 560].map((x, i) => <g key={x} transform={`translate(${x},300)`}><path {...st} d={i % 2 ? "M -34,0 Q -52,-60 0,-66 Q 52,-60 34,0 Z" : "M -30,0 L -38,-72 H 38 L 30,0 Z"} fill={i % 2 ? "#b96a45" : "#c5ced4"} /></g>)}
        <path {...st} d="M -40,-20 H 1960 L 1960,70 H -40 Z" fill="#7a4a2c" /></g>;
    case "room":
      return <g><rect x={-200} y={-200} width={2320} height={1500} fill="#d8b48a" /><Ground y={740} c="#8f6444" c2="#85593b" />
        {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M ${i * 104},0 V 740`} stroke="#cca376" strokeWidth={8} />)}
        <rect {...st} x={1350} y={150} width={320} height={280} fill={tod === "night" ? "#1c2556" : tod === "rain" ? "#8592a5" : "#b9e2f5"} />{tod === "night" && <circle cx={1590} cy={225} r={32} fill="#fdf4cf" />}<path d="M 1510,150 v 280 M 1350,290 h 320" stroke="#7d5530" strokeWidth={14} />
        <g transform="translate(330,330)"><rect {...st} x={-95} y={-110} width={190} height={130} fill="#fff4dc" /><circle cx={0} cy={-62} r={28} fill="#c68e5f" /><path d="M -55,18 Q 0,-55 55,18 Z" fill="#8a5a38" /></g>
        <rect {...st} x={-40} y={728} width={2000} height={16} fill="#6b4128" /></g>;
    case "farm":
      return <g><Sky tod={tod} f={f} /><path d="M -200,430 Q 500,380 1100,420 T 2120,400 V 560 H -200 Z" fill="#6da85a" />
        {[200, 330, 470, 1240].map((x) => <Tree key={x} x={x} y={445} s={0.45} />)}<Palm x={90} y={520} s={0.7} />
        <rect x={-200} y={470} width={2320} height={900} fill="#9ac45c" />
        {/* farmland rows */}
        <path {...st} d="M -40,500 H 800 L 960,720 H -40 Z" fill="#c9d65f" />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${i * 76},502 L ${i * 96 - 40},718`} stroke="#7da53c" strokeWidth={14} strokeDasharray="12 9" />)}
        {/* pond */}
        <g transform="translate(600,880)"><ellipse rx={520} ry={140} fill="#8a6a45" /><ellipse rx={490} ry={122} fill="#4f9fc4" stroke={INK} strokeWidth={4} />
          {[-260, -60, 150, 300].map((x, i) => <path key={x} d={`M ${x + Math.sin(f / 14 + i) * 18},${-40 + i * 22} q 30,-10 60,0 t 60,0`} stroke="#bfe6f5" strokeWidth={6} fill="none" />)}
          {[[-330, 30], [330, -20], [240, 60]].map(([a, b]) => <g key={a}><ellipse cx={a} cy={b} rx={38} ry={14} fill="#3f8a4a" /><circle cx={a + 6} cy={b - 8} r={10} fill="#f29ac0" /></g>)}</g>
        {/* cow shed exterior */}
        <g transform="translate(1220,770)"><rect {...st} x={0} y={-250} width={600} height={250} fill="#5b4332" />{[0, 195, 390, 582].map((x) => <rect key={x} {...st} x={x} y={-250} width={18} height={250} fill="#a9784a" />)}<path {...st} d="M -50,-245 L 60,-370 H 540 L 650,-245 Z" fill="#b9914a" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M ${70 + i * 20},-366 l -30,115`} stroke="#8a6a32" strokeWidth={4} />)}</g>
        <Board x={420} y={350} text="আমাদের জমি" w={300} size={36} /><Label x={600} y={905} size={46} fill="#0b2f42">আমাদের পুকুর</Label><Board x={1520} y={340} text="গোয়ালঘর" w={260} size={40} /></g>;
    case "field":
      return <g><Sky tod={tod} f={f} /><Ground y={520} c="#b59a5a" />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${960 + (i - 8) * 60},525 L ${960 + (i - 8) * 260},1090`} stroke="#6f9a3a" strokeWidth={34} strokeDasharray="30 16" />)}{[150, 420, 1500, 1800].map((x) => <Tree key={x} x={x} y={540} s={0.55} />)}</g>;
    case "fish":
      return <g><Sky tod={tod} f={f} /><Ground y={650} c="#b9a58c" c2="#a9957c" />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${80 + i * 640},650)`}><rect {...st} x={20} y={-250} width={480} height={250} fill={["#8fb8b0", "#c9a679", "#9fb0cc"][i]} /><path {...st} d="M -10,-250 L 30,-340 H 490 L 530,-250 Z" fill="#7f8b99" />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} {...st} strokeWidth={3} d={`M ${20 + k * 80},-250 h 80 q -40,56 -80,0 Z`} fill={k % 2 ? "#fff" : ["#c2453a", "#2f7f8a", "#d8913a"][i]} />)}</g>)}
        <Board x={960} y={455} text="মাছ বাজার" w={430} c="#dff3f7" /></g>;
    case "tinExt":
      return <g><Sky tod={tod} f={f} /><Ground y={720} c="#c2a57e" c2="#b29570" />
        <TinHouse x={-240} y={720} w={430} h={270} wall="#b9a58a" door={false} />
        {/* the little tin shop: tin roof + wooden door */}
        <g transform="translate(470,740)"><rect {...st} x={0} y={-390} width={980} height={390} fill="#9fb4bd" />{Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${20 + i * 33},-388 V -4`} stroke="#86999f" strokeWidth={8} />)}
          <path {...st} d="M -80,-385 L 40,-560 H 940 L 1060,-385 Z" fill="#8a96a5" />{Array.from({ length: 27 }, (_, i) => <path key={i} d={`M ${56 + i * 33},-556 L ${-20 + i * 37},-390`} stroke="#5f6b7a" strokeWidth={6} />)}
          <rect {...st} x={90} y={-300} width={210} height={300} fill="#9a633c" />{[132, 174, 216, 258].map((x) => <path key={x} d={`M ${x},-298 V -2`} stroke="#6b4128" strokeWidth={5} />)}<path d="M 92,-250 h 206 M 92,-60 h 206" stroke="#6b4128" strokeWidth={14} /><circle cx={270} cy={-150} r={11} fill="#e3b63b" stroke={INK} strokeWidth={3} />
          <rect {...st} x={580} y={-270} width={300} height={170} fill="#4a3a30" />{["#d66d8f", "#f0b648", "#6fb1d8"].map((c, i) => <path key={c} d={`M ${610 + i * 90},-255 h 60 l 14,110 h -88 Z`} fill={c} stroke={INK} strokeWidth={3} />)}</g>
        <TinHouse x={1640} y={720} w={420} h={260} wall="#c9a0a0" door={false} /></g>;
    case "tinInt":
      return <g><rect x={-200} y={-200} width={2320} height={1500} fill="#a9bcc4" />{Array.from({ length: 34 }, (_, i) => <path key={i} d={`M ${i * 60},0 V 700`} stroke="#94a9b2" strokeWidth={13} />)}<Ground y={700} c="#9a7454" c2="#8d694b" />
        <path {...st} d="M -40,-20 H 1960 V 60 L -40,100 Z" fill="#6f7b8a" />
        {/* wooden door with daylight */}
        <rect {...st} x={60} y={300} width={220} height={400} fill="#ffe9b8" /><path {...st} d="M 280,300 L 370,330 V 730 L 280,700 Z" fill="#9a633c" />
        <Board x={960} y={185} text="মিতু সেলাইঘর" w={500} />
        {[[520, "#d66d8f"], [680, "#f0b648"], [1250, "#6fb1d8"], [1400, "#8fbf6a"]].map(([x, c]) => <g key={String(x)} transform={`translate(${x},300)`}><path d="M 0,-20 v 18" stroke={INK} strokeWidth={4} /><path {...st} d="M -30,0 L 30,0 L 46,30 L 28,40 L 40,150 H -40 L -28,40 L -46,30 Z" fill={String(c)} /></g>)}
        <rect {...st} x={1600} y={330} width={260} height={370} fill="#7d5530" />{[420, 510, 600].map((y) => <path key={y} d={`M 1605,${y} h 250`} stroke={INK} strokeWidth={6} />)}{Array.from({ length: 12 }, (_, i) => <rect key={i} x={1620 + (i % 4) * 58} y={340 + Math.floor(i / 4) * 90 + 34} width={46} height={44} rx={8} fill={["#c2453a", "#2f7f8a", "#f0b648", "#7a5aa8"][(i * 3) % 4]} stroke={INK} strokeWidth={3} />)}</g>;
    case "shed":
      return <g><rect x={-200} y={-200} width={2320} height={1500} fill="#8a6446" />{Array.from({ length: 28 }, (_, i) => <path key={i} d={`M ${i * 72},60 V 560`} stroke="#7a573b" strokeWidth={14} />)}
        <path {...st} d="M -40,-40 H 1960 V 90 Q 960,170 -40,90 Z" fill="#b9914a" />{Array.from({ length: 60 }, (_, i) => <path key={i} d={`M ${i * 33},0 l -10,${100 + (i % 3) * 14}`} stroke="#8a6a32" strokeWidth={4} />)}
        {[20, 640, 1280, 1880].map((x) => <rect key={x} {...st} x={x} y={90} width={30} height={480} fill="#a9784a" />)}
        {[330, 960, 1590].map((x) => <g key={x}><rect {...st} x={x - 120} y={200} width={240} height={150} fill={tod === "night" ? "#1c2556" : tod === "rain" ? "#7d8ba3" : "#cdeafa"} />{tod === "rain" && <path d={Array.from({ length: 12 }, (_, i) => `M ${x - 105 + i * 19},${206 + ((i * 47 + f * 9) % 110)} l -7,26`).join(" ")} stroke="#e4f1ff" strokeWidth={3} />}<path d={`M ${x - 40},200 v 150 M ${x + 40},200 v 150`} stroke="#a9784a" strokeWidth={12} /></g>)}
        <Ground y={560} c="#b58a5c" />{Array.from({ length: 130 }, (_, i) => <path key={i} d={`M ${(i * 211) % 1920},${575 + ((i * 89) % 480)} l ${18 + (i % 5) * 4},${(i % 3) - 1}`} stroke="#e6c670" strokeWidth={5} />)}</g>;
    case "haat":
      return <g><Sky tod={tod} f={f} /><Tree x={180} y={520} s={1.1} /><Tree x={1760} y={520} /><Ground y={510} c="#c9a873" c2="#b89762" />
        {/* crowd and tethering posts */}
        {Array.from({ length: 22 }, (_, i) => <g key={i} transform={`translate(${40 + i * 88},${520 + (i % 3) * 8})`}><path d="M -26,0 Q -28,-78 0,-80 Q 28,-78 26,0 Z" fill={["#5b6f9a", "#a9604a", "#5f8a62", "#8a6a9a"][i % 4]} /><circle cy={-100} r={22} fill="#b07a4d" /><path d="M -22,-104 a 22,22 0 0 1 44,0 Z" fill={i % 3 ? "#1d1520" : "#e9e1d3"} /></g>)}
        <path d="M -20,560 H 1940" stroke="#7a5233" strokeWidth={14} />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${i * 192 + 10},610 v -80`} stroke="#7a5233" strokeWidth={18} />)}
        <path d="M 480,330 V 190 M 1440,330 V 190" stroke={INK} strokeWidth={10} /><Board x={960} y={200} text="গরুর হাট" w={460} size={60} /></g>;
    case "tea":
    case "sweets":
      return <g><Sky tod={tod} f={f} /><Ground y={700} c="#bfa17a" c2="#af916a" /><Tree x={1750} y={700} />
        <g transform="translate(620,720)"><rect {...st} x={0} y={-380} width={820} height={380} fill={name === "tea" ? "#6f9a8f" : "#d8a0b0"} /><rect {...st} x={60} y={-300} width={700} height={170} fill="#4a3428" /><path {...st} d="M -50,-380 L 20,-480 H 800 L 870,-380 Z" fill="#a9603f" />
          {name === "tea" ? [120, 220, 320, 640].map((x) => <path key={x} {...st} strokeWidth={3} d={`M ${x},-135 h 50 l -8,-70 h -34 Z`} fill="#e3b06a" />) : [130, 290, 450, 610].map((x) => <g key={x}><path {...st} strokeWidth={3} d={`M ${x - 55},-135 h 110 l -14,-30 h -82 Z`} fill="#dbe4ea" />{[-24, 0, 24, -12, 12].map((dx, i) => <circle key={i} cx={x + dx} cy={-168 - (i > 2 ? 18 : 0)} r={15} fill="#e9a04a" stroke={INK} strokeWidth={2} />)}</g>)}</g>
        <Board x={1030} y={285} text={name === "tea" ? "চায়ের দোকান" : "মিষ্টির দোকান"} w={460} /></g>;
    case "verandah":
      return <g><Sky tod={tod} f={f} /><Tree x={1500} y={700} s={0.9} /><Palm x={1780} y={700} />
        <g transform="translate(1430,690)"><rect {...st} x={0} y={-160} width={420} height={160} fill="#5b4332" /><path {...st} d="M -30,-155 L 40,-240 H 380 L 450,-155 Z" fill="#b9914a" /></g>
        <Ground y={660} c="#a9c46a" />
        {/* verandah of the new house */}
        <rect {...st} x={-60} y={60} width={620} height={690} fill="#f3d9b0" /><rect {...st} x={130} y={270} width={220} height={430} fill="#7a4a2c" /><rect {...st} x={390} y={300} width={130} height={160} fill="#3b6e8f" /><path d="M 455,300 v 160" stroke="#f3d9b0" strokeWidth={8} />
        <path {...st} d="M -60,-40 H 1330 L 1270,110 H -60 Z" fill="#c2604a" />{[590, 1180].map((x) => <rect key={x} {...st} x={x} y={105} width={38} height={650} fill="#fff4dc" />)}
        <path {...st} d="M -60,740 H 1290 V 1120 H -60 Z" fill="#c9785c" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${i * 135},744 L ${i * 150 - 60},1100`} stroke="#b5674d" strokeWidth={4} />)}<path {...st} d="M -60,736 H 1296 V 762 H -60 Z" fill="#e0d0bc" /></g>;
    case "house":
      return <g><Sky tod={tod} f={f} /><Tree x={150} y={690} /><Palm x={1780} y={690} /><Ground y={680} c="#c9a873" c2="#b89762" /><Pucca x={510} y={690} /><Board x={960} y={146} text="আমাদের নতুন পাকা বাড়ি" w={620} size={44} /></g>;
    case "study":
      return <g><rect x={-200} y={-200} width={2320} height={1500} fill="#bfe0d6" /><Ground y={730} c="#cdb59a" c2="#c3aa8e" />
        <rect {...st} x={1330} y={130} width={380} height={330} fill="#cdeafa" /><Tree x={1520} y={456} s={0.6} /><path d="M 1520,130 v 330 M 1330,295 h 380" stroke="#fff" strokeWidth={14} /><path {...st} d="M 1310,110 q 60,180 -10,370 h 80 Z M 1730,110 q -60,180 10,370 h -80 Z" fill="#e9a33a" />
        <rect {...st} x={170} y={170} width={420} height={560} fill="#8a5a38" />{[290, 420, 550, 680].map((y, r) => <g key={y}><path d={`M 180,${y} h 400`} stroke={INK} strokeWidth={8} />{Array.from({ length: 11 }, (_, i) => <rect key={i} x={190 + i * 35} y={y - 80 - ((i + r) % 3) * 10} width={28} height={76 + ((i + r) % 3) * 10} fill={["#c2453a", "#2f7f8a", "#f0b648", "#7a5aa8", "#4f9a6a"][(i + r * 2) % 5]} stroke={INK} strokeWidth={2.5} />)}</g>)}
        <Board x={960} y={185} text="মিতুর পড়ার ঘর" w={420} c="#fff" size={42} /></g>;
    case "lane":
      return <g><Sky tod={tod} f={f} /><Tree x={160} y={650} /><Palm x={1700} y={650} /><Ground y={620} c="#a9c46a" /><path d="M 780,620 L 1100,620 L 1900,1100 L 40,1100 Z" fill="#d3a671" /><TinHouse x={1240} y={660} w={440} h={240} /></g>;
  }
};
