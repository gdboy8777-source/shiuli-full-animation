import React from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { resetMeasure } from "../engine/bubbles";
import { FONT } from "../engine/fonts";
import { EpisodeFrame, type EpisodeProps } from "../engine/Episode";
import { compile, frameOf } from "../engine/compile";
import { SCENES } from "../engine/scenes";
import { DOOR_LIFE } from "../engine/scenes/ranna";
import { CharacterView } from "../engine/CharacterView";
import { siteItems } from "../engine/motion/sites";
import { GroundShade, Contact, mat, useLight } from "../engine/bd/light";
import { shKitchen, shYard, yardFor } from "../engine/storiesShiuli";

// ═════════════════════════════════════════════════════════════════════════════════
//  শিউলির গল্প · দৃশ্য ০১ — অডিও-ই মাস্টার-টাইমলাইন (সেকেন্ড → ফ্রেম, ৩০ fps)
//  সময়গুলো final MP3-র তরঙ্গরূপ থেকে মাপা; শট কাটে সংলাপ শুরুর ০.৪ সেকেন্ড আগে।
// ═════════════════════════════════════════════════════════════════════════════════
const F = (s: number) => Math.round(s * 30);
const CUT_KITCHEN = F(3.8), CUT_YARD = F(10.0);
const VO = { shout: [4.2, 4.68], pot: [5.1, 6.45], rafi: [7.2, 9.72], narr17: [10.28, 14.764] } as const;
export const SH01 = { durationInFrames: F(14.9), CUT_KITCHEN, CUT_YARD };

const cue = (v: readonly [number, number], off: number) => ({ start: F(v[0]) - off, end: F(v[1]) - off });
const INK = "#2b1d33";

/** উঠান থেকে দেখা রান্নাঘরের ভেতর: মোড়া + একই অ্যালুমিনিয়ামের দুধের হাঁড়ি; আর দড়ির পাশে ভেজা কাপড়ের গামলা */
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

const yardScene = yardFor(SCENES.courtyard, () => [
  { key: "sh-hut", y: 801, node: <YardExtras part="hut" /> },
  { key: "sh-tub", y: 962, node: <YardExtras part="tub" /> },
]);
/** রান্নাঘরের টাইমলাইন কাটের ১৮ ফ্রেম আগে শুরু: কাট পড়তেই মিতুর হাত হাঁড়ির দিকে চলছে */
const K0 = CUT_KITCHEN - 18;
const SEED = 3;
/** শট ১-এর স্থির ফ্রেম: দড়িতে শিউলি (বাঁয়ে) → মিতু → রান্নাঘরের দাওয়ায় জাহানারা (ডানে) */
const YARD_CAM = { cx: 1232, cy: 626, z: 1.2 };
export const yardTl = compile(shYard.key, SEED, { audio: { cues: [cue(VO.narr17, 0)], durationFrames: SH01.durationInFrames + 30 } } as never, yardScene);
yardTl.camera = [{ f: 0, ...YARD_CAM }, { f: yardTl.duration, ...YARD_CAM }];
export const kitchenTl = compile(shKitchen.key, SEED, { audio: { cues: [cue(VO.shout, K0), cue(VO.pot, K0), cue(VO.rafi, K0)], durationFrames: CUT_YARD - K0 + 30 } } as never);
kitchenTl.camera = [{ f: 0, cx: 978, cy: 646, z: 1.17 }, { f: kitchenTl.duration, cx: 984, cy: 654, z: 1.21 }]; // শান্ত, ধীর পুশ

// রান্নাঘরের দরজা দিয়ে দেখা যায় সেই একই মুহূর্তের শিউলি (উঠানের টাইমলাইন, একই গ্লোবাল ফ্রেম)
DOOR_LIFE.node = (f) => {
  const g = f + K0, fr = frameOf(yardTl, g);
  const a = fr.actors.find((q) => q.id === "shiuli");
  return <>{siteItems(fr.actors, g, yardTl).map((s) => <React.Fragment key={s.key}>{s.node}</React.Fragment>)}{a && <CharacterView a={a} f={g} />}<YardExtras part="tub" /></>;
};

const base: Omit<EpisodeProps, "tl"> = { handheld: 0, bubbles: true, boil: false, grain: false, debug: false, env: {}, upgrade: true, rain: 0, thunder: false, subs: true, mascot: false, yearCards: false, cinema: false, fade: false };

export const ShiuliScene01: React.FC = () => {
  const f = useCurrentFrame();
  // বাবলের মাপ আসল হিন্দ শিলিগুড়ি ফন্টে নেওয়া হবে — ফন্ট না আসা পর্যন্ত আঁকা শুরু নয়
  const [ready, setReady] = React.useState(false);
  const [hold] = React.useState(() => delayRender("Hind Siliguri"));
  React.useEffect(() => {
    Promise.all(["500", "600", "700"].map((w) => document.fonts.load(`${w} 34px ${FONT}`, "জাহানারা মিতু"))).then(() => { resetMeasure(); setReady(true); });
  }, []);
  React.useEffect(() => { if (ready) continueRender(hold); }, [ready, hold]);
  const kitchen = f >= CUT_KITCHEN && f < CUT_YARD;
  return (
    <GroundShade.Provider value><AbsoluteFill style={{ background: "#120d1c" }}>
      {!ready ? null : kitchen ? <EpisodeFrame key="k" {...base} tl={kitchenTl} f={f - K0} /> : <EpisodeFrame key="y" {...base} tl={yardTl} f={f} />}
      <Audio src={staticFile("shiuli.mp3")} />
    </AbsoluteFill></GroundShade.Provider>
  );
};
