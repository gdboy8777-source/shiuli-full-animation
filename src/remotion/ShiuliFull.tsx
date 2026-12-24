import React from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { resetMeasure } from "../engine/bubbles";
import { FONT } from "../engine/fonts";
import { EpisodeFrame, type EpisodeProps } from "../engine/Episode";
import { compile } from "../engine/compile";
import { SCENES } from "../engine/scenes";
import { GroundShade, Contact, mat, useLight } from "../engine/bd/light";
import { CowX, Calf } from "../engine/bd/fauna";
import { SEGMENTS } from "../engine/storiesShiuliFull";
import { CUES } from "../engine/shiuliCues";
import { yardFor } from "../engine/storiesShiuli";

// ═════════════════════════════════════════════════════════════════════════════════
//  শিউলির গল্প · ফুল ভিডিও — অডিও-ই মাস্টার-টাইমলাইন (৩০ fps, 1920×1080)
//  ২৮ সেগমেন্ট · প্রতিটি লাইন timeline.json-এর t0/t1 কিউ অনুযায়ী · একটাই অডিও ট্র্যাক
// ═════════════════════════════════════════════════════════════════════════════════
const F = (s: number) => Math.round(s * 30);
export const FULL = { durationInFrames: F(997.5) };
const INK = "#2b1d33";
const SEED = 3;
const SCENE_OF: Record<string, string> = { "00":"courtyard","01":"village-kitchen","02":"courtyard","03":"bedroom","04a":"courtyard","04b":"courtyard","05":"courtyard","06":"courtyard","07":"bazaar","08a":"bazaar","08b":"courtyard","09":"bazaar","10":"bazaar","11":"courtyard","12":"bazaar","13a":"courtyard","13b":"tea-stall","14":"bazaar","15":"courtyard","16":"courtyard","17":"bazaar","18":"bazaar","19":"courtyard","20":"courtyard","21":"courtyard","22a":"courtyard","22b":"village-kitchen","22c":"courtyard" };

// ── উঠানের বাড়তি আঁকা: রান্নাঘরের ঝুপড়ি + ভেজা কাপড়ের গামলা (স্টোরিবোর্ডের মতো) ──
const YardExtras: React.FC<{ part: "hut" | "tub" }> = ({ part }) => {
  const L = useLight();
  const al = mat(L, "#bcc5cb"), mo = mat(L, "#c08a48");
  if (part === "hut")
    return (
      <g strokeLinejoin="round">
        <g transform="translate(1838,792)"><path d="M -34,0 Q -28,-24 -36,-46 H 36 Q 28,-24 34,0 Q 0,8 -34,0 Z" fill={mo.mid} stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={-46} rx={37} ry={8} fill={mo.top} stroke={INK} strokeWidth={3} /></g>
        <g transform="translate(1760,706)"><path d="M -36,-44 Q -50,-16 -26,2 H 26 Q 50,-16 36,-44 Z" fill={al.mid} stroke={INK} strokeWidth={3} /><path d="M 14,-44 Q 30,-16 8,1 H 26 Q 48,-16 35,-44 Z" fill={al.shade} /><ellipse cx={0} cy={-44} rx={39} ry={8} fill={al.top} stroke={INK} strokeWidth={3} /><ellipse cx={0} cy={-43} rx={31} ry={5} fill="#fffdf3" /></g>
      </g>
    );
  return (
    <g transform="translate(905,962)" strokeLinejoin="round">
      <Contact x={0} y={2} w={140} />
      <path d="M -58,-34 L -44,2 Q 0,12 44,2 L 58,-34 Z" fill={al.mid} stroke={INK} strokeWidth={3.4} /><path d="M 16,-34 L 12,6 Q 34,5 44,2 L 58,-34 Z" fill={al.shade} />
      <ellipse cx={0} cy={-34} rx={59} ry={11} fill={al.top} stroke={INK} strokeWidth={3.4} />
      <path d="M -46,-36 Q -34,-62 -10,-50 Q 4,-68 24,-52 Q 44,-56 46,-34 Q 0,-22 -46,-36 Z" fill="#d9708a" stroke={INK} strokeWidth={3} /><path d="M -10,-50 Q -2,-40 2,-30 M 24,-52 Q 20,-40 24,-32" stroke={INK} strokeWidth={2.4} fill="none" /><path d="M 6,-48 Q 26,-66 46,-36 Q 30,-28 10,-30 Z" fill="#f1ead8" stroke={INK} strokeWidth={3} />
    </g>
  );
};

// ── সেলাই মেশিন + টেবিল (আব্বার পুরোনো মেশিন) ──
const SewingMachine: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip }) => {
  const L = useLight();
  const wood = mat(L, "#8a5a38"), blk = mat(L, "#2a2630");
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`} strokeLinejoin="round">
      <Contact x={0} y={4} w={220} />
      <rect x={-95} y={-8} width={190} height={14} rx={4} fill={wood.mid} stroke={INK} strokeWidth={3.4} />
      <rect x={-95} y={-8} width={190} height={5} rx={2} fill={wood.top} />
      <path d="M -78,-8 L -78,58 L -66,58 L -66,-8 Z M 66,-8 L 66,58 L 78,58 L 78,-8 Z" fill={wood.shade} stroke={INK} strokeWidth={3} />
      <g transform="translate(0,-8)">
        <path d="M -52,0 L 52,0 L 52,-10 L 34,-10 L 34,-34 Q 34,-46 22,-46 L -28,-46 Q -40,-46 -40,-34 L -40,-18 L -52,-18 Z" fill={blk.mid} stroke={INK} strokeWidth={3.6} />
        <path d="M -40,-46 L 22,-46 L 22,-40 L -40,-40 Z" fill={blk.top} />
        <circle cx={40} cy={-28} r={13} fill={blk.shade} stroke={INK} strokeWidth={3.2} />
        <circle cx={40} cy={-28} r={4} fill={blk.top} />
        <path d="M -40,-18 L -40,-6 L -34,-6 L -34,-18 Z" fill={blk.shade} stroke={INK} strokeWidth={3} />
        <path d="M -37,-6 L -37,2" stroke={INK} strokeWidth={2.4} />
        <path d="M -52,-2 Q -20,4 10,0 L 34,0" stroke="#d9708a" strokeWidth={3} fill="none" />
        <path d="M -20,-2 L -20,0 M 10,-2 L 10,0" stroke="#d9708a" strokeWidth={2} />
      </g>
    </g>
  );
};

// ── সাইনবোর্ড: মিতু সেলাইঘর ──
const Signboard: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`} strokeLinejoin="round">
    <path d="M -8,0 L -8,44 M 8,0 L 8,44" stroke={INK} strokeWidth={4} />
    <rect x={-150} y={-52} width={300} height={56} rx={8} fill="#fff8e6" stroke={INK} strokeWidth={4} />
    <rect x={-150} y={-52} width={300} height={12} rx={6} fill="#e39a3b" />
    <text x={0} y={-12} textAnchor="middle" fontFamily={FONT} fontSize={34} fontWeight={700} fill={INK}>মিতু সেলাইঘর</text>
  </g>
);

// ── দুধের ক্যান ──
const MilkCans: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const L = useLight();
  const al = mat(L, "#bcc5cb");
  return (
    <g transform={`translate(${x},${y})`} strokeLinejoin="round">
      <Contact x={0} y={2} w={150} />
      {[-44, 0, 44].map((dx, i) => (
        <g key={i} transform={`translate(${dx},0)`}>
          <path d="M -18,-52 L 18,-52 L 14,0 L -14,0 Z" fill={al.mid} stroke={INK} strokeWidth={3.2} />
          <path d="M 4,-52 L 18,-52 L 14,0 L 2,0 Z" fill={al.shade} />
          <ellipse cx={0} cy={-52} rx={18} ry={6} fill={al.top} stroke={INK} strokeWidth={3} />
          <path d="M -8,-52 Q -8,-64 0,-64 Q 8,-64 8,-52" fill="none" stroke={INK} strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

// ── পিতলের থালা (রান্নাঘরের কোণে) ──
const BrassPlate: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={34} ry={12} fill="#d8b35a" stroke={INK} strokeWidth={3.4} />
    <ellipse cx={0} cy={-3} rx={26} ry={8} fill="#f0d48a" stroke={INK} strokeWidth={2.4} />
    <ellipse cx={0} cy={-3} rx={14} ry={4} fill="#c9a44a" />
  </g>
);

// ── দৃশ্য-ভিত্তিক বাড়তি স্তর ──
const courtyardBase = yardFor(SCENES.courtyard, () => [
  { key: "sh-hut", y: 801, node: <YardExtras part="hut" /> },
  { key: "sh-tub", y: 962, node: <YardExtras part="tub" /> },
]);

function courtyardFor(segId: string) {
  const withNear = (s: typeof courtyardBase) => ({ ...s, spots: [...s.spots, { id: "near-pidi", kind: "stand" as const, x: 850, y: 920, face: 1 as const, why: "সেলাইয়ের পাশে", roles: ["*"] }] });
  const extra: { key: string; y: number; node: React.ReactNode }[] = [];
  if (["06", "16", "20"].includes(segId)) extra.push({ key: "sh-sew", y: 920, node: <SewingMachine x={800} y={920} /> });
  if (["19", "21", "22a", "22c"].includes(segId)) {
    extra.push({ key: "sh-cans", y: 985, node: <MilkCans x={1450} y={985} /> });
  }
  if (["13a", "16"].includes(segId)) extra.push({ key: "sh-cans2", y: 985, node: <MilkCans x={1450} y={985} /> });
  const farm = ["19", "21", "22a", "22c"].includes(segId);
  if (!extra.length && !farm) return withNear(courtyardBase);
  return withNear(yardFor(SCENES.courtyard, (ctx) => [
    { key: "sh-hut", y: 801, node: <YardExtras part="hut" /> },
    { key: "sh-tub", y: 962, node: <YardExtras part="tub" /> },
    ...extra,
    ...(farm ? [
      { key: "sh-cow2", y: 880, node: <CowX x={300} y={880} f={ctx.f} dir={1} breed="deshi" horns="short" bell range={0} ph={2} /> },
      { key: "sh-cow3", y: 860, node: <CowX x={1550} y={860} f={ctx.f} dir={-1} breed="white" horns="short" bell range={0} ph={3} /> },
      { key: "sh-calf", y: 940, node: <Calf x={1150} y={940} f={ctx.f} dir={-1} breed="deshi" ph={1} /> },
    ] : []),
  ]));
}

function bazaarFor(segId: string) {
  const base = SCENES.bazaar;
  const extra: { key: string; y: number; node: React.ReactNode }[] = [];
  if (["09", "10", "17", "18"].includes(segId)) extra.push({ key: "sh-sign", y: 520, node: <Signboard x={1080} y={520} /> });
  if (!extra.length && segId !== "12") return base;
  return { ...base, layers: (ctx: never) => [...base.layers(ctx as never), ...extra, ...(segId === "12" ? [
    { key: "sh-hatcow", y: 900, node: <CowX x={960} y={900} f={(ctx as { f: number }).f} dir={-1} breed="deshi" horns="short" bell range={0} ph={1} /> },
    { key: "sh-hatcow2", y: 880, node: <CowX x={600} y={880} f={(ctx as { f: number }).f} dir={1} breed="red" horns="short" bell range={0} ph={2} /> },
  ] : [])] };
}

function bedroomFor() {
  const base = SCENES.bedroom;
  return { ...base, layers: (ctx: never) => [...base.layers(ctx as never), { key: "sh-sew", y: 930, node: <SewingMachine x={1150} y={930} flip /> }] };
}

function kitchenFor() {
  const base = SCENES["village-kitchen" as never] as never as typeof SCENES.courtyard;
  const b = base as unknown as { layers: (c: never) => { key: string; y: number; node: React.ReactNode }[] };
  return { ...base, layers: (ctx: never) => [...b.layers(ctx), { key: "sh-plate", y: 700, node: <BrassPlate x={1650} y={700} /> }, { key: "sh-sew", y: 960, node: <SewingMachine x={1650} y={960} flip /> }] } as never;
}

function sceneFor(segId: string, sceneId: string) {
  if (sceneId === "courtyard") return courtyardFor(segId);
  if (sceneId === "bazaar") return bazaarFor(segId);
  if (sceneId === "bedroom") return bedroomFor();
  if (sceneId === "village-kitchen") return kitchenFor();
  return undefined;
}

// ── সেগমেন্ট কম্পাইল (লেজি: শুধু সক্রিয় সেগমেন্ট — মেমরি বাঁচে, চাঙ্ক-রেন্ডারে সুবিধা) ──
const tlCache = new Map<string, ReturnType<typeof compile>>();
function getTl(segId: string) {
  let tl = tlCache.get(segId);
  if (tl) return tl;
  const seg = SEGMENTS.find((s) => s.id === segId)!;
  const cues = (CUES[seg.id] ?? []).map((c) => ({ start: F(c.start), end: F(c.end) }));
  const dur = F(seg.endSec - seg.startSec);
  tl = compile(seg.key, SEED, { audio: { cues, durationFrames: dur } } as never, sceneFor(seg.id, SCENE_OF[seg.id] ?? "courtyard") as never);
  tlCache.set(segId, tl);
  return tl;
}

const base: Omit<EpisodeProps, "tl"> = { handheld: 0, bubbles: true, boil: false, grain: false, debug: false, env: {}, upgrade: true, rain: 0, thunder: false, subs: true, mascot: false, yearCards: false, cinema: false, fade: false };

export const ShiuliFullScene: React.FC<{ noAudio?: boolean }> = ({ noAudio }) => {
  const f = useCurrentFrame();
  const [ready, setReady] = React.useState(false);
  const [hold] = React.useState(() => delayRender("Hind Siliguri"));
  React.useEffect(() => {
    Promise.all(["500", "600", "700"].map((w) => document.fonts.load(`${w} 34px ${FONT}`, "জাহানারা মিতু"))).then(() => { resetMeasure(); setReady(true); });
  }, []);
  React.useEffect(() => { if (ready) continueRender(hold); }, [ready, hold]);
  const seg = SEGMENTS.find((s) => f >= F(s.startSec) && f < F(s.endSec)) ?? SEGMENTS[SEGMENTS.length - 1];
  const tl = getTl(seg.id);
  const localF = f - F(seg.startSec);
  const isRain = seg.id === "14";
  const isNight = seg.id === "03";
  return (
    <GroundShade.Provider value><AbsoluteFill style={{ background: "#120d1c" }}>
      {!ready ? null : <EpisodeFrame key={seg.id} {...base} tl={tl} f={localF} rain={isRain ? 2 : 0} thunder={isRain} env={isNight ? { tod: "night" } as never : {}} />}
      {!noAudio && <Audio src={staticFile("shiuli.mp3")} />}
    </AbsoluteFill></GroundShade.Provider>
  );
};
