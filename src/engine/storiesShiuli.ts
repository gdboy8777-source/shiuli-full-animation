import type { Action, CharSpec, SceneDef, Story } from "./types";
import { STORY_BY_KEY } from "./stories";

// ═════════════════════════════════════════════════════════════════════════════════
//  শিউলির গল্প — দৃশ্য ০১ (এক গ্লাস দুধের ঝগড়া)
//  সময় আসে অডিও থেকে (compile-এর audio.cues); সংলাপ = Master Script হুবহু।
// ═════════════════════════════════════════════════════════════════════════════════

/** পুরো গল্পে একই চেহারা-পোশাক (CONTINUITY) */
export const LOOK: Record<string, Partial<CharSpec>> = {
  shiuli: { name: "শিউলি", build: "slim", scale: 0.98, skin: "#c68e5f", hair: "bun", hairColor: "#1d1520", glasses: false, wrinkles: false, outfit: "saree", top: "#b5423a", bottom: "#2e7d5b", accent: "#e39a3b", pattern: "floral", footwear: "sandal", bag: false },
  jahanara: { name: "জাহানারা", build: "stocky", scale: 0.95, skin: "#d8a678", hair: "ghomta", hairColor: "#a39ca6", glasses: false, wrinkles: true, outfit: "saree", top: "#6b2f45", bottom: "#8d5a86", accent: "#d8b35a", pattern: "stripe", footwear: "sandal", bag: false },
  mitu: { name: "মিতু", build: "slim", scale: 0.66, skin: "#c68e5f", hair: "twin", hairColor: "#1d1520", ribbon: "#d9503f", outfit: "frock", top: "#e3a83b", bottom: "#e3a83b", accent: "#fff3df", pattern: "dot", footwear: "barefoot", backpack: false },
};

const wait = (frames: number): Action => ({ t: "wait", frames });
const act = (who: string, kind: string, dur: number): Action => ({ t: "act", who, kind: kind as never, dur });

/** শট ১ · উঠান, ০:০০–০:০৩.৮ (আবহ) — শিউলি কাপড় মেলছে, মিতু খালি গ্লাস হাতে রান্নাঘরের দিকে; ০:১০.২৮-এ ধারাভাষ্যে শিউলি রওনা দেয় */
export const shYard: Story = {
  key: "shiuli-01-yard", title: "শিউলির গল্প · ০১ · উঠান", en: "Shiuli 01 — yard", scene: "courtyard",
  logline: "শিউলি উঠানের দড়িতে কাপড় মেলছে; মিতু খালি গ্লাস হাতে রান্নাঘরে যায়।",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "site-line-0", look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "yard-path", props: ["glass"], look: LOOK.mitu },
    { id: "jahanara", pool: ["grandma"], spot: "kitchen-mora", look: LOOK.jahanara },
  ],
  beats: [
    { t: "par", actions: [act("shiuli", "hang_laundry_side", 126), { t: "seq", actions: [{ t: "emote", who: "mitu", emo: "happy" }, { t: "walk", who: "mitu", to: "hut-in" }] }] },
    { t: "par", actions: [act("shiuli", "hear_shout_turn", 70), { t: "emote", who: "shiuli", emo: "worried" }] },
    { t: "emote", who: "mitu", emo: "sad" },
    { t: "emote", who: "jahanara", emo: "angry" },
    { t: "look", who: "shiuli", at: "kitchen", dur: 100 },
    { t: "par", actions: [
      { t: "narrate", text: "শাশুড়ির চিৎকার শুনে আমি উঠানের কাপড় ফেলা বন্ধ কইরা রান্নাঘরের দিকে গেলাম।" },
      { t: "seq", actions: [wait(52), { t: "walk", who: "shiuli", to: "kitchen-step" }] },
    ] },
  ],
};
(shYard as Story & { fauna?: string }).fauna = "none";

/** শট ২ · রান্নাঘর, ০:০৩.৮–০:১০.২৮ — "এই মিতু! …" */
export const shKitchen: Story = {
  key: "shiuli-01-kitchen", title: "শিউলির গল্প · ০১ · রান্নাঘর", en: "Shiuli 01 — kitchen", scene: "village-kitchen",
  logline: "মিতু দুধের হাঁড়ির দিকে হাত বাড়াতেই দাদি জাহানারার ধমক।",
  roles: [
    { id: "jahanara", pool: ["grandma"], spot: "mora", look: LOOK.jahanara },
    { id: "mitu", pool: ["girlChild"], spot: "pot-side", props: ["glass"], look: LOOK.mitu },
  ],
  beats: [
    { t: "par", actions: [
      act("mitu", "reach_pot_caught", 210),
      { t: "seq", actions: [wait(42), { t: "emote", who: "mitu", emo: "fear" }, wait(50), { t: "emote", who: "mitu", emo: "sad" }] },
      { t: "seq", actions: [
        { t: "say", who: "jahanara", to: "mitu", text: "এই মিতু!", emo: "angry" },
        { t: "say", who: "jahanara", to: "mitu", text: "ওই দুধের হাঁড়িতে হাত দিস না।", emo: "angry", g: "point", pointAt: "pot", gh: "L" },
        { t: "say", who: "jahanara", to: "mitu", text: "কতবার কইছি, এই দুধ রাফির জন্য রাখা!", emo: "angry", g: "point", pointAt: "rafi-glass", gh: "R" },
      ] },
    ] },
    wait(10),
  ],
};
(shKitchen as Story & { fauna?: string }).fauna = "none";
for (const s of [shYard, shKitchen]) STORY_BY_KEY[s.key] = s;

/** উঠানের দৃশ্যে এই গল্পের বাড়তি জায়গা (মূল courtyard অপরিবর্তিত) */
export const yardFor = (base: SceneDef, extra: SceneDef["layers"]): SceneDef => ({
  ...base,
  spots: [...base.spots,
    { id: "kitchen-mora", kind: "sit", pose: "mora", x: 1838, y: 792, seatH: 44, face: -1, why: "রান্নাঘরে চুলার পাশে মোড়ায় বসে দুধ জ্বাল দিচ্ছে", roles: ["*"] },
    { id: "hut-in", kind: "stand", x: 1640, y: 808, face: 1, why: "রান্নাঘরে হাঁড়ির পাশে", roles: ["*"] },
    { id: "yard-path", kind: "stand", x: 1210, y: 905, face: 1, why: "রান্নাঘরের পথে", roles: ["*"] },
    { id: "kitchen-step", kind: "stand", x: 1500, y: 880, face: 1, why: "রান্নাঘরে ঢোকার মুখে", roles: ["*"] },
  ],
  layers: (ctx) => [...base.layers(ctx).filter((l) => !/^(crow2?|doyel)$/.test(l.key)), ...extra(ctx)], // গল্পে পাখির কথা নেই
});
