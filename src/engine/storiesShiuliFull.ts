import type { Action, CharSpec, Story } from "./types";
import { STORY_BY_KEY } from "./stories";

/** পুরো গল্পে একই চেহারা-পোশাক (CONTINUITY) */
export const LOOK: Record<string, Partial<CharSpec>> = {
  shiuli: { name: "শিউলি", build: "slim", scale: 0.98, skin: "#c68e5f", hair: "bun", hairColor: "#1d1520", glasses: false, wrinkles: false, outfit: "saree", top: "#b5423a", bottom: "#2e7d5b", accent: "#e39a3b", pattern: "floral", footwear: "sandal", bag: false },
  jahanara: { name: "জাহানারা", build: "stocky", scale: 0.95, skin: "#d8a678", hair: "ghomta", hairColor: "#a39ca6", glasses: false, wrinkles: true, outfit: "saree", top: "#6b2f45", bottom: "#8d5a86", accent: "#d8b35a", pattern: "stripe", footwear: "sandal", bag: false },
  mitu: { name: "মিতু", build: "slim", scale: 0.66, skin: "#c68e5f", hair: "twin", hairColor: "#1d1520", ribbon: "#d9503f", outfit: "frock", top: "#e3a83b", bottom: "#e3a83b", accent: "#fff3df", pattern: "dot", footwear: "barefoot", backpack: false },
  kashem: { name: "কাশেম", build: "mid", scale: 1.0, skin: "#b07a4d", hair: "short", hairColor: "#1d1520", beard: "moustache", beardColor: "#1d1520", glasses: false, wrinkles: false, outfit: "lungi-genji", top: "#d9d2c0", bottom: "#3b5b8c", accent: "#d9503f", footwear: "barefoot", gamchha: true, bag: false },
  moyna: { name: "ময়না", build: "slim", scale: 0.97, skin: "#d8a678", hair: "bun", hairColor: "#2b1d33", glasses: false, wrinkles: false, outfit: "saree", top: "#2f7f7a", bottom: "#d6c8a8", accent: "#d9503f", pattern: "plain", footwear: "sandal", bag: false },
  rahima: { name: "রহিমা", build: "stocky", scale: 0.96, skin: "#c68e5f", hair: "ghomta", hairColor: "#a39ca6", glasses: false, wrinkles: true, outfit: "saree", top: "#8e5aa8", bottom: "#c46a3a", accent: "#e39a3b", pattern: "stripe", footwear: "sandal", bag: false },
  karim: { name: "করিম", build: "mid", scale: 1.0, skin: "#9a6a43", hair: "short", hairColor: "#1d1520", beard: "moustache", beardColor: "#1d1520", glasses: false, wrinkles: false, outfit: "lungi-shirt", top: "#7f9a55", bottom: "#2e3a4f", accent: "#d9503f", footwear: "sandal", gamchha: true, bag: false },
  nuru: { name: "নুরু মিয়া", build: "mid", scale: 0.99, skin: "#d8a678", hair: "short", hairColor: "#b9b4bd", beard: "beard", beardColor: "#b9b4bd", glasses: false, wrinkles: true, outfit: "panjabi", top: "#e9e1d3", bottom: "#51423a", accent: "#3b6ea5", footwear: "sandal", bag: false },
  salam: { name: "সালাম", build: "mid", scale: 1.0, skin: "#b07a4d", hair: "short", hairColor: "#1d1520", beard: "stubble", beardColor: "#1d1520", glasses: false, wrinkles: false, outfit: "lungi-shirt", top: "#c9573b", bottom: "#3a3a3f", accent: "#e3a83b", footwear: "sandal", bag: false },
  rafi: { name: "রাফি", build: "slim", scale: 0.68, skin: "#e6bd92", hair: "short", hairColor: "#1d1520", glasses: false, wrinkles: false, outfit: "tshirt-pant", top: "#3b6ea5", bottom: "#2e3a4f", accent: "#e3a83b", footwear: "barefoot", bag: false },
  worker: { name: "কর্মচারী", build: "mid", scale: 1.0, skin: "#9a6a43", hair: "gamchha-head", hairColor: "#1d1520", beard: "moustache", beardColor: "#1d1520", glasses: false, wrinkles: false, outfit: "lungi-genji", top: "#9fb6c8", bottom: "#2f4f6f", accent: "#d9503f", footwear: "barefoot", gamchha: true, bag: false },
  customer: { name: "ক্রেতা", build: "mid", scale: 1.0, skin: "#d8a678", hair: "short", hairColor: "#1d1520", beard: "none", glasses: false, wrinkles: false, outfit: "shirt-pant", top: "#4a5d8f", bottom: "#2e3a4f", accent: "#d6c8a8", footwear: "sandal", bag: false },
  shopkeeper: { name: "দোকানদার", build: "stocky", scale: 1.0, skin: "#c68e5f", hair: "short", hairColor: "#1d1520", beard: "moustache", beardColor: "#1d1520", glasses: false, wrinkles: false, outfit: "lungi-shirt", top: "#e3a83b", bottom: "#7a3d4d", accent: "#2f7f7a", footwear: "sandal", gamchha: true, bag: false },
};

const wait = (frames: number): Action => ({ t: "wait", frames });
const act = (who: string, kind: string, dur: number): Action => ({ t: "act", who, kind: kind as never, dur });

/** 00 · ওপেনিং · উঠান */
export const sh00: Story = {
  key: "shiuli-00", title: "শিউলির গল্প · 00 · ওপেনিং · উঠান", en: "Shiuli 00", scene: "courtyard" as never,
  logline: "ওপেনিং · উঠান",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "site-line-0", props: [] as never, look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "yard-path", props: ["glass"] as never, look: LOOK.mitu },
    { id: "jahanara", pool: ["grandma"], spot: "kitchen-mora", props: [] as never, look: LOOK.jahanara },
  ],
  beats: [
    { t: "par", actions: [act("shiuli", "hang_laundry_side", 126), { t: "seq", actions: [{ t: "emote", who: "mitu", emo: "happy" }, { t: "walk", who: "mitu", to: "hut-in" }] }] },
    wait(10),
  ],
};
(sh00 as Story & { fauna?: string }).fauna = "none";

/** 01 · রান্নাঘরের ঝগড়া */
export const sh01: Story = {
  key: "shiuli-01", title: "শিউলির গল্প · 01 · রান্নাঘরের ঝগড়া", en: "Shiuli 01", scene: "village-kitchen" as never,
  logline: "রান্নাঘরের ঝগড়া",
  roles: [
    { id: "jahanara", pool: ["grandma"], spot: "mora", props: [] as never, look: LOOK.jahanara },
    { id: "mitu", pool: ["girlChild"], spot: "pot-side", props: ["glass"] as never, look: LOOK.mitu },
    { id: "shiuli", pool: ["mother"], spot: "door", props: [] as never, look: LOOK.shiuli, hidden: true },
    { id: "moyna", pool: ["youngWoman"], spot: "right", props: [] as never, look: LOOK.moyna },
  ],
  beats: [
    { t: "par", actions: [{ t: "say", who: "jahanara", to: "mitu", text: "এই মিতু! ওই দুধের হাঁড়িতে হাত দিস না। কতবার কইছি, এই দুধ রাফির জন্য রাখা!", emo: "angry", g: "point", pointAt: "pot", gh: "L" }, { t: "act", who: "mitu", kind: "reach_pot_caught", dur: 210 }, { t: "act", who: "jahanara", kind: "stir_milk_sit", dur: 200 }] },
    { t: "par", actions: [{ t: "narrate", text: "শাশুড়ির চিৎকার শুনে আমি উঠানের কাপড় ফেলা বন্ধ কইরা রান্নাঘরের দিকে গেলাম।" }, { t: "enter", who: "shiuli", from: "door", to: "door" }, { t: "act", who: "mitu", kind: "reach_pot_caught", dur: 210 }, { t: "act", who: "jahanara", kind: "stir_milk_sit", dur: 200 }] },
    { t: "par", actions: [{ t: "narrate", text: "দেখি, মিতু হাতে একটা খালি গ্লাস নিয়া দাঁড়ায়া আছে। আর শাশুড়ি জাহানারা বেগম চুলার পাশে বসে দুধ গরম করতেছেন।" }, { t: "act", who: "mitu", kind: "reach_pot_caught", dur: 210 }, { t: "act", who: "jahanara", kind: "stir_milk_sit", dur: 200 }] },
    { t: "say", who: "shiuli", to: "jahanara", text: "কী হইছে মা?", emo: "worried", g: "explain" },
    { t: "say", who: "jahanara", to: "mitu", text: "তোমার মেয়েরে একটু বুঝাও। সকাল থেইকা দুধের হাঁড়ির আশেপাশে ঘুরতেছে।", emo: "angry", g: "explain" },
    { t: "par", actions: [{ t: "narrate", text: "আমি মিতুর দিকে তাকাইলাম। মেয়েটার মুখটা শুকনা। সকালে ভাত খাওয়ার পর আর কিছু খায় নাই।" }, { t: "look", who: "shiuli", at: "mitu", dur: 90 }, { t: "emote", who: "mitu", emo: "sad" }] },
    { t: "say", who: "mitu", to: "jahanara", text: "মা, রাফির গ্লাসে বেশি দুধ দিছে। আমি একটু চাইছিলাম।", emo: "sad", g: "open" },
    { t: "say", who: "shiuli", to: "jahanara", text: "মা, হাঁড়িতে আরেকটু দুধ আছে না? ওরে একটু দেন।", emo: "worried", g: "explain" },
    { t: "say", who: "jahanara", to: "mitu", text: "ওই দুধ রাফির জন্য রাখছি। ওর শরীর এখনো ভালো না। তোমার মেয়ের তো কিছু হয় নাই।", emo: "angry", g: "point", pointAt: "pot", gh: "L" },
    { t: "say", who: "shiuli", to: "jahanara", text: "রাফির শরীর খারাপ, বুঝলাম। কিন্তু মিতুও তো ছোট মানুষ। ওরও একটু খাইতে ইচ্ছা করে।", emo: "worried", g: "explain" },
    { t: "say", who: "moyna", to: "jahanara", text: "আপা, রাফিরে ডাক্তার দুধ খাওয়াইতে কইছে। আপনারে তো কেউ দুধ খাইতে মানা করে নাই।", emo: "angry", g: "explain" },
    { t: "say", who: "shiuli", to: "jahanara", text: "তোরে তো কিছু কই নাই।", emo: "irritated", g: "dismiss" },
    { t: "say", who: "moyna", to: "jahanara", text: "না, কিন্তু আপনে প্রতিদিন একটা না একটা বিষয় নিয়া কথা তোলেন।", emo: "angry", g: "explain" },
    { t: "say", who: "jahanara", to: "mitu", text: "তোমার স্বামীর আয় কত, আগে সেই হিসাব করো। নিজের সংসার চালাইতে পারো না, আবার আমার বাড়ির জিনিসের ভাগও চাই!", emo: "angry", g: "point", pointAt: "pot", gh: "L" },
    { t: "narrate", text: "আমি আর কিছু বললাম না।" },
    { t: "par", actions: [{ t: "narrate", text: "মিতুর হাত ধরে ঘরে চলে আসলাম।" }, { t: "walk", who: "shiuli", to: "door" }] },
    wait(12),
  ],
};
(sh01 as Story & { fauna?: string }).fauna = "none";

/** 02 · ঘরে ফিরে কথা */
export const sh02: Story = {
  key: "shiuli-02", title: "শিউলির গল্প · 02 · ঘরে ফিরে কথা", en: "Shiuli 02", scene: "courtyard" as never,
  logline: "ঘরে ফিরে কথা",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "yard-center", props: ["glass"] as never, look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "yard-path", props: ["glass"] as never, look: LOOK.mitu },
    { id: "kashem", pool: ["farmer"], spot: "door-step", props: [] as never, look: LOOK.kashem },
  ],
  beats: [
    { t: "say", who: "mitu", to: "shiuli", text: "মা, থাক। আমার দুধ লাগব না।", emo: "sad", g: "open" },
    { t: "say", who: "mitu", to: "shiuli", text: "দাদি রাগ করে। তুমি আর ঝগড়া কইরো না।", emo: "sad", g: "open" },
    { t: "par", actions: [{ t: "narrate", text: "কথাটা কইয়া মেয়েটা চুপ কইরা গেল।" }, { t: "emote", who: "mitu", emo: "sad" }, { t: "emote", who: "shiuli", emo: "sad" }] },
    { t: "say", who: "kashem", to: "shiuli", text: "কী হইছে আবার?", emo: "worried", g: "explain" },
    { t: "say", who: "shiuli", to: "mitu", text: "আমি কিছু করি নাই। মিতু একটু দুধ চাইছিল।", emo: "sad", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "আচ্ছা, বিকালে বাজার থেইকা দুধ নিয়া আসমু। অহন আর কথা বাড়াস না।", emo: "neutral", g: "explain" },
    { t: "say", who: "shiuli", to: "mitu", text: "প্রতিদিন কি বাজার থেইকা দুধ কিনা আনতে পারবা? তোমার হাতে কি এত টাকা থাকে?", emo: "worried", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "তাহলে কী করমু? টাকা কি গাছে ধরে?", emo: "grumpy", g: "shrug" },
    { t: "par", actions: [{ t: "narrate", text: "সেদিন দুপুরে বাজার থেইকা দশ টাকার দুধ কিনা আনছিলাম। মিতু দুধ খাইয়া খুব খুশি হইছিল।" }, { t: "act", who: "mitu", kind: "drink_glass", dur: 70 }, { t: "emote", who: "mitu", emo: "happy" }] },
    wait(12),
  ],
};
(sh02 as Story & { fauna?: string }).fauna = "none";

/** 03 · রাতের সেলাই মেশিন */
export const sh03: Story = {
  key: "shiuli-03", title: "শিউলির গল্প · 03 · রাতের সেলাই মেশিন", en: "Shiuli 03", scene: "bedroom" as never,
  logline: "রাতের সেলাই মেশিন",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "mid", props: [] as never, look: LOOK.shiuli },
    { id: "kashem", pool: ["farmer"], spot: "bed-L", props: [] as never, look: LOOK.kashem },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "সেই রাতে সবাই ঘুমাইয়া যাওয়ার পর ঘরের কোণে রাখা আব্বার দেওয়া পুরোনো সেলাই মেশিনটা বাইর করলাম।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 150 }] },
    { t: "say", who: "kashem", to: "shiuli", text: "এই রাইতে আবার কী করতেছ?", emo: "worried", g: "explain" },
    { t: "say", who: "shiuli", to: "kashem", text: "মেশিনটা একটু পরিষ্কার করি।", emo: "neutral", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "এহন এইসব না কইরা ঘুমা। সকালে উঠতে হইব।", emo: "grumpy", g: "explain" },
    { t: "par", actions: [{ t: "narrate", text: "মেশিনটায় অনেকদিন তেল দেওয়া হয় নাই। ধুলা জমে গেছিল।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 100 }] },
    { t: "par", actions: [{ t: "narrate", text: "মেশিনটা পরিষ্কার কইরা পাশে একটা কাপড় নিয়া বসে গেলাম।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 90 }] },
    { t: "narrate", text: "পরদিন থেইকা আমি কাজ শুরু করমু।" },
    { t: "narrate", text: "কীভাবে কত টাকা আয় করমু, কিছুই জানতাম না।" },
    { t: "narrate", text: "শুধু জানতাম, মেয়ের ছোট ছোট আবদারের জন্য আর কারও কাছে হাত পাততে চাই না।" },
    wait(12),
  ],
};
(sh03 as Story & { fauna?: string }).fauna = "none";

/** 04a · দুই ভাইয়ের সংসার */
export const sh04A: Story = {
  key: "shiuli-04a", title: "শিউলির গল্প · 04a · দুই ভাইয়ের সংসার", en: "Shiuli 04a", scene: "courtyard" as never,
  logline: "দুই ভাইয়ের সংসার",
  roles: [
    { id: "kashem", pool: ["farmer"], spot: "yard-center", props: [] as never, look: LOOK.kashem },
    { id: "salam", pool: ["uncle"], spot: "yard-right", props: [] as never, look: LOOK.salam },
    { id: "moyna", pool: ["youngWoman"], spot: "pidi", props: [] as never, look: LOOK.moyna },
    { id: "rafi", pool: ["boyChild"], spot: "door-step", props: [] as never, look: LOOK.rafi },
    { id: "shiuli", pool: ["mother"], spot: "kitchen", props: [] as never, look: LOOK.shiuli },
  ],
  beats: [
    { t: "narrate", text: "আমাদের বাড়িতে দুই ভাইয়ের সংসার ছিল।" },
    { t: "narrate", text: "আমার স্বামী কাশেম বড় ছেলে। ছোট ভাই সালাম। তার বউ ময়না আর ছেলে রাফি।" },
    { t: "narrate", text: "শ্বশুর মারা যাওয়ার পর থেকেই দুই ভাই একসঙ্গে থাকত।" },
    { t: "narrate", text: "আমাদের একটা পুকুর ছিল, কিছু জমি ছিল, গোয়ালঘরে একটা গাভীও ছিল।" },
    wait(12),
  ],
};
(sh04A as Story & { fauna?: string }).fauna = "none";

/** 04b · জমিতে কাজ · বেতন */
export const sh04B: Story = {
  key: "shiuli-04b", title: "শিউলির গল্প · 04b · জমিতে কাজ · বেতন", en: "Shiuli 04b", scene: "courtyard" as never,
  logline: "জমিতে কাজ · বেতন",
  roles: [
    { id: "kashem", pool: ["farmer"], spot: "yard-center", props: [] as never, look: LOOK.kashem },
    { id: "shiuli", pool: ["mother"], spot: "yard-right", props: [] as never, look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "pidi", props: [] as never, look: LOOK.mitu },
    { id: "jahanara", pool: ["grandma"], spot: "door-step", props: [] as never, look: LOOK.jahanara },
  ],
  beats: [
    { t: "narrate", text: "কিন্তু সবকিছুর নিয়ন্ত্রণ ছিল শাশুড়ির হাতে।" },
    { t: "par", actions: [{ t: "narrate", text: "কাশেম সারাদিন মানুষের জমিতে কাজ কইরা যা আয় করত, তাতে সংসারের খরচ ঠিকমতো চলত না। মাস শেষে মিতুর স্কুলের বেতন দিতে গিয়াও আমার অনেকবার টাকা ধার করতে হইছে।" }, { t: "act", who: "kashem", kind: "dig_kodal", dur: 200 }] },
    { t: "say", who: "mitu", to: "kashem", text: "মা, স্যার কইছে কালকে বেতন না দিলে পরীক্ষার কার্ড দিব না।", emo: "worried", g: "explain" },
    { t: "par", actions: [{ t: "narrate", text: "আমি মেয়ের মাথায় হাত বুলাইয়া ওরে শান্ত করলাম।" }, { t: "act", who: "shiuli", kind: "pat_head_child", dur: 60 }] },
    { t: "narrate", text: "রাতে কাশেমরে বিষয়টা জানাইলাম।" },
    { t: "narrate", text: "পরদিন সকালে শাশুড়ির সঙ্গে মিতুর পড়াশোনা নিয়া কথাও হইল।" },
    wait(12),
  ],
};
(sh04B as Story & { fauna?: string }).fauna = "none";

/** 05 · পড়াশোনা নিয়ে কথা */
export const sh05: Story = {
  key: "shiuli-05", title: "শিউলির গল্প · 05 · পড়াশোনা নিয়ে কথা", en: "Shiuli 05", scene: "courtyard" as never,
  logline: "পড়াশোনা নিয়ে কথা",
  roles: [
    { id: "jahanara", pool: ["grandma"], spot: "pidi", props: [] as never, look: LOOK.jahanara },
    { id: "shiuli", pool: ["mother"], spot: "yard-center", props: [] as never, look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "yard-right", props: [] as never, look: LOOK.mitu },
  ],
  beats: [
    { t: "say", who: "jahanara", to: "shiuli", text: "মেয়ের পড়াশোনায় এত টাকা খরচ ক্যান? সামনে তো বিয়া দিতে হইব।", emo: "angry", g: "explain" },
    { t: "say", who: "shiuli", to: "jahanara", text: "মা, এখনো তো ছোট। পড়ালেখাটা করুক।", emo: "worried", g: "explain" },
    { t: "say", who: "jahanara", to: "shiuli", text: "মেয়ে মানুষ। এত পড়ালেখা কইরা কী করব?", emo: "angry", g: "explain" },
    { t: "narrate", text: "বুঝলাম, মেয়ের পড়াশোনার খরচ নিয়া এই বাড়িতে আমার চিন্তার শেষ নাই।" },
    { t: "par", actions: [{ t: "narrate", text: "আমার আব্বা বিয়ের সময় একটা পুরোনো সেলাই মেশিন দিয়েছিলেন।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 90 }] },
    { t: "narrate", text: "মেশিনটা খুব দামি ছিল না। আব্বা নিজের সামর্থ্য অনুযায়ী কিনে দিয়েছিলেন।" },
    { t: "narrate", text: "বিয়ের পর সংসারের কাজের চাপে আর চালানো হয় নাই।" },
    wait(12),
  ],
};
(sh05 as Story & { fauna?: string }).fauna = "none";

/** 06 · প্রথম সেলাই · কৌটা */
export const sh06: Story = {
  key: "shiuli-06", title: "শিউলির গল্প · 06 · প্রথম সেলাই · কৌটা", en: "Shiuli 06", scene: "courtyard" as never,
  logline: "প্রথম সেলাই · কৌটা",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "pidi", props: [] as never, look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "near-pidi", props: [] as never, look: LOOK.mitu },
    { id: "rahima", pool: ["vegsellerwoman"], spot: "yard-center", props: ["towel", "money"] as never, look: LOOK.rahima, hidden: true },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "পরদিন সকালেই পাশের বাড়ির রহিমা খালার কাছে গেলাম।" }, { t: "enter", who: "rahima", from: "right", to: "yard-center" }] },
    { t: "par", actions: [{ t: "narrate", text: "তিনি আমাকে একটা পুরোনো ব্লাউজ দিলেন। আমি কাপড়টা নিয়া বাড়ি ফিরলাম।" }, { t: "act", who: "rahima", kind: "fold_clothes", dur: 60 }] },
    { t: "par", actions: [{ t: "narrate", text: "দুপুরের রান্না শেষ কইরা সেলাই করতে বসলাম।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 70 }] },
    { t: "par", actions: [{ t: "narrate", text: "কাজটা করতে বেশি সময় লাগল না। পরদিন খালা কাপড় নিতে এলেন।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 100 }] },
    { t: "par", actions: [{ t: "narrate", text: "তিনি আমাকে বিশ টাকা দিলেন।" }, { t: "act", who: "rahima", kind: "count_cash", dur: 60 }] },
    { t: "narrate", text: "টাকাটা হাতে নিয়া আমার কেমন জানি লাগতেছিল।" },
    { t: "narrate", text: "নিজের হাতে কামাই করা টাকা।" },
    { t: "par", actions: [{ t: "narrate", text: "আমি টাকাটা একটা পুরোনো বিস্কুটের কৌটায় রাখলাম।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 80 }] },
    { t: "narrate", text: "তারপর ধীরে ধীরে আরও কাজ আসতে লাগল।" },
    { t: "par", actions: [{ t: "narrate", text: "কেউ ব্লাউজ দেয়, কেউ বাচ্চাদের জামা, কেউ স্কুলের পোশাক।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 100 }] },
    { t: "narrate", text: "দিন শেষে দশ-পনেরো টাকা জমা হতো।" },
    { t: "narrate", text: "কয়েকদিন পর স্কুল থেইকা ফিরে মিতু আমার কাছে বেতনের কথা জানতে চাইল।" },
    { t: "narrate", text: "আমি মেয়ের মাথায় হাত বুলাইয়া আশ্বাস দিলাম।" },
    { t: "par", actions: [{ t: "narrate", text: "সেদিন রাতে কৌটা খুলে টাকা গুনলাম।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 80 }] },
    { t: "narrate", text: "একশ পঁচাত্তর টাকা।" },
    { t: "narrate", text: "টাকাটা দিয়া স্কুলের বেতন দেওয়া যাবে। সামান্য টাকা হাতে থাকবেও।" },
    { t: "par", actions: [{ t: "narrate", text: "পরদিন মিতুর হাতে খাতার টাকা দিয়া যখন স্কুলে পাঠাইলাম, মেয়েটা খুব খুশি হইছিল।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 60 }, { t: "emote", who: "mitu", emo: "happy" }] },
    { t: "par", actions: [{ t: "narrate", text: "ওর ওই হাসিটা দেখে মনে হইছিল, মেশিনটা যতদিন চলে, আমি ততদিন কাজ করমু।" }, { t: "emote", who: "mitu", emo: "happy" }] },
    wait(12),
  ],
};
(sh06 as Story & { fauna?: string }).fauna = "none";

/** 07 · বাজারে রহিমা খালা */
export const sh07: Story = {
  key: "shiuli-07", title: "শিউলির গল্প · 07 · বাজারে রহিমা খালা", en: "Shiuli 07", scene: "bazaar" as never,
  logline: "বাজারে রহিমা খালা",
  roles: [
    { id: "rahima", pool: ["vegsellerwoman"], spot: "fish-stall", props: [] as never, look: LOOK.rahima },
    { id: "shiuli", pool: ["mother"], spot: "cust-C", props: [] as never, look: LOOK.shiuli },
    { id: "customer", pool: ["officeman"], spot: "cust-B", props: [] as never, look: LOOK.customer, hidden: true },
    { id: "karim", pool: ["vegseller"], spot: "veg-stall", props: [] as never, look: LOOK.karim, hidden: true },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "একদিন বাজারে গিয়ে রহিমা খালার সঙ্গে দেখা হইল।" }, { t: "walk", who: "shiuli", to: "cust-C" }] },
    { t: "narrate", text: "তিনি মাছ বিক্রি করতেন।" },
    { t: "say", who: "rahima", to: "shiuli", text: "শিউলি, তুমি এইদিকে?", emo: "happy", g: "wave" },
    { t: "narrate", text: "আমারে দেইখা তিনি কথা বললেন।" },
    { t: "say", who: "rahima", to: "shiuli", text: "একটু দাঁড়াও তো। এই মাছগুলা একটু বাছাই কইরা দাও। আমার কোমরটা আজকে খুব ব্যথা করতেছে।", emo: "worried", g: "explain" },
    { t: "par", actions: [{ t: "narrate", text: "আমি তার পাশে বসে মাছ বাছাই করতে লাগলাম।" }, { t: "act", who: "shiuli", kind: "fish_seller_show_ilish", dur: 60 }] },
    { t: "par", actions: [{ t: "narrate", text: "কিছুক্ষণ পর একজন ক্রেতা মাছের দাম জানতে চাইল।" }, { t: "enter", who: "customer", from: "left", to: "cust-B" }] },
    { t: "narrate", text: "আমি দাম কইলাম।" },
    { t: "par", actions: [{ t: "narrate", text: "লোকটা মাছ দেখে দাম কমানোর চেষ্টা করল।" }, { t: "act", who: "customer", kind: "haggle_hands", dur: 70 }] },
    { t: "say", who: "rahima", to: "shiuli", text: "ভাই, দাম ঠিকই কইছে। মাছ ভালো।", emo: "neutral", g: "explain" },
    { t: "par", actions: [{ t: "narrate", text: "রহিমা খালা তার সঙ্গে কথা বললেন। লোকটা মাছ নিয়া চলে গেল।" }, { t: "exit", who: "customer", via: "left" }] },
    { t: "say", who: "rahima", to: "shiuli", text: "শিউলি, তুমি চাইলে সকালে আমার সঙ্গে মাছ বিক্রি করতে পারো। একা এত মাছ সামলাইতে কষ্ট হয়।", emo: "happy", g: "beckon" },
    { t: "say", who: "shiuli", to: "rahima", text: "আমি মাছ বেচব?", emo: "surprised", g: "explain" },
    { t: "say", who: "rahima", to: "shiuli", text: "ক্যান পারবা না? কাজটা শিখতে হয়।", emo: "happy", g: "explain" },
    { t: "narrate", text: "আমি প্রথমে একটু ইতস্তত করছিলাম।" },
    { t: "narrate", text: "কিন্তু কাজটা শিখতে আগ্রহও হইতেছিল।" },
    { t: "par", actions: [{ t: "narrate", text: "পরদিন ভোরে আমি তার সঙ্গে বাজারে গেলাম।" }, { t: "walk", who: "shiuli", to: "cust-C" }] },
    wait(12),
  ],
};
(sh07 as Story & { fauna?: string }).fauna = "none";

/** 08a · প্রথম দিন মাছ বিক্রি */
export const sh08A: Story = {
  key: "shiuli-08a", title: "শিউলির গল্প · 08a · প্রথম দিন মাছ বিক্রি", en: "Shiuli 08a", scene: "bazaar" as never,
  logline: "প্রথম দিন মাছ বিক্রি",
  roles: [
    { id: "rahima", pool: ["vegsellerwoman"], spot: "fish-stall", props: [] as never, look: LOOK.rahima },
    { id: "shiuli", pool: ["mother"], spot: "cust-C", props: [] as never, look: LOOK.shiuli },
    { id: "karim", pool: ["vegseller"], spot: "cust-B", props: [] as never, look: LOOK.karim, hidden: true },
    { id: "customer", pool: ["officeman"], spot: "cust-A", props: [] as never, look: LOOK.customer, hidden: true },
  ],
  beats: [
    { t: "narrate", text: "সেদিন খুব অস্বস্তি লাগতেছিল।" },
    { t: "narrate", text: "বাজারের অনেক পুরুষ ব্যবসায়ী আমার দিকে তাকাইতেছিল।" },
    { t: "par", actions: [{ t: "narrate", text: "করিম নামের এক দোকানি আমাকে দেখে হাসাহাসি করল।" }, { t: "enter", who: "karim", from: "left", to: "cust-B" }, { t: "emote", who: "karim", emo: "laugh" }] },
    { t: "say", who: "karim", to: "rahima", text: "কী শিউলি, তোমার স্বামী কি কামাই করতে পারে না যে তোমারে বাজারে নামতে হইল?", emo: "menacing", g: "explain" },
    { t: "say", who: "rahima", to: "shiuli", text: "তুমি তোমার দোকান দেখো করিম। এই মেয়েটা নিজের কাজ করতেছে।", emo: "angry", g: "stop" },
    { t: "par", actions: [{ t: "narrate", text: "আমি আর কিছু না বলে মাছ সাজাইতে লাগলাম।" }, { t: "act", who: "shiuli", kind: "fish_seller_show_ilish", dur: 60 }] },
    { t: "narrate", text: "সেদিন প্রথম দিন খুব বেশি মাছ বিক্রি হয় নাই।" },
    { t: "par", actions: [{ t: "narrate", text: "কিন্তু কয়েকজন ক্রেতা আবার আসবে বলে কথা দিয়া গেল।" }, { t: "enter", who: "customer", from: "left", to: "cust-A" }] },
    wait(12),
  ],
};
(sh08A as Story & { fauna?: string }).fauna = "none";

/** 08b · বাড়ি ফিরে কাশেম */
export const sh08B: Story = {
  key: "shiuli-08b", title: "শিউলির গল্প · 08b · বাড়ি ফিরে কাশেম", en: "Shiuli 08b", scene: "courtyard" as never,
  logline: "বাড়ি ফিরে কাশেম",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "yard-center", props: [] as never, look: LOOK.shiuli },
    { id: "kashem", pool: ["farmer"], spot: "yard-right", props: [] as never, look: LOOK.kashem },
  ],
  beats: [
    { t: "narrate", text: "বাড়ি ফিরে কাশেমরে সব বললাম।" },
    { t: "say", who: "kashem", to: "shiuli", text: "বাজারের মানুষজন অনেক কথা কয় শিউলি।", emo: "worried", g: "explain" },
    { t: "narrate", text: "সে একটু চিন্তিত হইল। বাজারের মানুষের কথাবার্তা নিয়া তার ভয় ছিল।" },
    { t: "say", who: "shiuli", to: "kashem", text: "কথা তো বাড়িতেও কম শুনি না। অন্তত এখানে কিছু টাকা হয়।", emo: "determined", g: "explain" },
    { t: "narrate", text: "আমি অবশ্য কাজটা ছাড়ার কথা ভাবলাম না।" },
    { t: "par", actions: [{ t: "narrate", text: "কয়েকদিন পর কাশেম নিজেই আমার সঙ্গে বাজারে যাওয়ার কথা বলল।" }, { t: "walk", who: "kashem", to: "yard-right" }] },
    { t: "say", who: "kashem", to: "shiuli", text: "কালকে বাজারে যাওয়ার সময় আমারে বলিস। মাছের ঝুড়িগুলা নিয়া যাইতে সাহায্য করমু।", emo: "happy", g: "explain" },
    { t: "say", who: "shiuli", to: "kashem", text: "হ্যাঁ।", emo: "happy", g: "rest" },
    { t: "narrate", text: "আমি সেদিন খুব খুশি হইছিলাম।" },
    wait(12),
  ],
};
(sh08B as Story & { fauna?: string }).fauna = "none";

/** 09 · দোকানঘর ভাড়া */
export const sh09: Story = {
  key: "shiuli-09", title: "শিউলির গল্প · 09 · দোকানঘর ভাড়া", en: "Shiuli 09", scene: "bazaar" as never,
  logline: "দোকানঘর ভাড়া",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "cust-B", props: [] as never, look: LOOK.shiuli },
    { id: "kashem", pool: ["farmer"], spot: "cust-C", props: [] as never, look: LOOK.kashem },
    { id: "nuru", pool: ["uncle"], spot: "cust-A", props: [] as never, look: LOOK.nuru },
  ],
  beats: [
    { t: "narrate", text: "প্রায় এক বছর কেটে গেল।" },
    { t: "par", actions: [{ t: "narrate", text: "সেলাইয়ের কাজ আর মাছ বিক্রি—দুইটা মিলায়া আমার হাতে কিছু টাকা জমছিল।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 80 }] },
    { t: "narrate", text: "এখন সকালে মাছ বিক্রি করি, আর দুপুরের পর সেলাইয়ের কাজ।" },
    { t: "narrate", text: "একদিন বাজারের উত্তর পাশে একটা ছোট টিনের ঘর খালি হইল।" },
    { t: "say", who: "nuru", to: "shiuli", text: "শিউলি, ওই দোকানঘরটা ভাড়া নিতে পারো। সামনে মাছের বাজার, পাশেই কাপড়ের দোকান। তোমার কাজের জন্য ভালো হইব।", emo: "happy", g: "explain" },
    { t: "par", actions: [{ t: "narrate", text: "আমি দোকানটা দেখতে গেলাম।" }, { t: "walk", who: "shiuli", to: "cust-B" }] },
    { t: "narrate", text: "ছোট একটা ঘর। টিনের চাল। সামনে কাঠের দরজা।" },
    { t: "narrate", text: "ঘরটা দেখে আমার খুব ভালো লাগল।" },
    { t: "narrate", text: "কাশেমকে বিষয়টা জানাইলাম।" },
    { t: "say", who: "shiuli", to: "kashem", text: "একটা দোকানঘর ভাড়া নিতে চাই।", emo: "determined", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "মাসে কত?", emo: "surprised", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "তোর হাতে টাকা আছে?", emo: "worried", g: "explain" },
    { t: "say", who: "shiuli", to: "kashem", text: "হ্যাঁ।", emo: "happy", g: "rest" },
    { t: "say", who: "shiuli", to: "kashem", text: "আছে। তবে সব টাকা দিয়া দিতে হইব না। একটু বাকি থাকব।", emo: "determined", g: "explain" },
    { t: "par", actions: [{ t: "narrate", text: "দুইজন মিলে ভাড়ার হিসাব করলাম।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 70 }] },
    { t: "narrate", text: "শেষ পর্যন্ত আমরা দোকানটা ভাড়া নিলাম।" },
    { t: "par", actions: [{ t: "narrate", text: "পুরোনো সেলাই মেশিনটা দোকানে রাখলাম।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 80 }] },
    { t: "narrate", text: "সামনে ছোট একটা সাইনবোর্ড লাগালাম—মিতু সেলাইঘর।" },
    { t: "narrate", text: "দোকান খোলার প্রথম সপ্তাহে তেমন কোনো কাজ আসল না।" },
    { t: "par", actions: [{ t: "narrate", text: "সারাদিন বইসা থাকি। কখনো মাছ বিক্রি করি, কখনো সেলাইয়ের জন্য অপেক্ষা করি।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 100 }] },
    wait(12),
  ],
};
(sh09 as Story & { fauna?: string }).fauna = "none";

/** 10 · করিমের অর্ডার */
export const sh10: Story = {
  key: "shiuli-10", title: "শিউলির গল্প · 10 · করিমের অর্ডার", en: "Shiuli 10", scene: "bazaar" as never,
  logline: "করিমের অর্ডার",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "cust-B", props: [] as never, look: LOOK.shiuli },
    { id: "karim", pool: ["vegseller"], spot: "cust-C", props: [] as never, look: LOOK.karim },
    { id: "kashem", pool: ["farmer"], spot: "cust-A", props: [] as never, look: LOOK.kashem },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "একদিন করিম দোকানি আমার দোকানে এলেন।" }, { t: "enter", who: "karim", from: "left", to: "cust-C" }] },
    { t: "say", who: "karim", to: "shiuli", text: "শিউলি, তুমি তো দেখি দুই দিকেই ব্যবসা করো!", emo: "happy", g: "explain" },
    { t: "say", who: "karim", to: "shiuli", text: "মাছের ব্যবসায় তো দেখতেছি ভালোই করতেছ।", emo: "happy", g: "explain" },
    { t: "say", who: "karim", to: "shiuli", text: "তোমার দোকানে কিছু কাপড়ের অর্ডার দিলে করতে পারবা?", emo: "happy", g: "explain" },
    { t: "say", who: "karim", to: "shiuli", text: "দেখো তো, সময়মতো দিতে পারবা কি না।", emo: "worried", g: "explain" },
    { t: "narrate", text: "যে মানুষটা আগে আমাকে বাজারে বসে মাছ বিক্রি করতে দেখে হাসতেন, সেই মানুষটাই এখন আমার কাছে কাপড় সেলাই করাতে চাইলেন।" },
    { t: "par", actions: [{ t: "narrate", text: "আমি কাজটা নিয়া সময়মতো শেষ করে দিলাম।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 150 }] },
    { t: "narrate", text: "তারপর ধীরে ধীরে আরও কাজ আসতে লাগল।" },
    wait(12),
  ],
};
(sh10 as Story & { fauna?: string }).fauna = "none";

/** 11 · গাভী কেনার চিন্তা */
export const sh11: Story = {
  key: "shiuli-11", title: "শিউলির গল্প · 11 · গাভী কেনার চিন্তা", en: "Shiuli 11", scene: "courtyard" as never,
  logline: "গাভী কেনার চিন্তা",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "yard-center", props: ["notebook","pen"] as never, look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "yard-right", props: [] as never, look: LOOK.mitu },
    { id: "kashem", pool: ["farmer"], spot: "pidi", props: [] as never, look: LOOK.kashem },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "আমার মাথায় তখন একটা গাভী কেনার চিন্তা ঘুরতেছিল।" }, { t: "emote", who: "shiuli", emo: "determined" }] },
    { t: "narrate", text: "একদিন মিতু আমাকে গরুর কথা জিজ্ঞেস করল।" },
    { t: "say", who: "mitu", to: "shiuli", text: "মা, আমাদের বাড়িতে কি কখনো গরু হবে?", emo: "happy", g: "explain" },
    { t: "say", who: "shiuli", to: "mitu", text: "ক্যান?", emo: "worried", g: "explain" },
    { t: "say", who: "mitu", to: "shiuli", text: "আমাদের বাড়িতে যদি গরু থাকে, তাহলে তুমি কি প্রতিদিন দুধ দিতেই পারবা?", emo: "worried", g: "explain" },
    { t: "say", who: "shiuli", to: "mitu", text: "হ্যাঁ।", emo: "neutral", g: "rest" },
    { t: "say", who: "mitu", to: "shiuli", text: "সত্যি?", emo: "worried", g: "explain" },
    { t: "say", who: "mitu", to: "shiuli", text: "তাহলে একটা সাদা গরু কিনবা।", emo: "neutral", g: "talk" },
    { t: "say", who: "shiuli", to: "mitu", text: "সাদা গরু কেন?", emo: "worried", g: "explain" },
    { t: "say", who: "mitu", to: "shiuli", text: "আমার ভালো লাগে।", emo: "neutral", g: "talk" },
    { t: "par", actions: [{ t: "narrate", text: "সেদিন রাতে আমি আমার সঞ্চয়ের খাতা বের করলাম।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 80 }] },
    { t: "narrate", text: "কিছু টাকা জমেছে।" },
    { t: "narrate", text: "আরও জমাতে হবে।" },
    { t: "narrate", text: "একদিন কাশেমের সঙ্গেও গাভী কেনার কথা বললাম।" },
    { t: "say", who: "shiuli", to: "mitu", text: "শোনো, একটা গাভী কিনতে চাই।", emo: "determined", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "গাভী?", emo: "surprised", g: "explain" },
    { t: "say", who: "shiuli", to: "mitu", text: "দুধ বিক্রি করতে পারব। মিতুর জন্যও দুধ থাকবে।", emo: "happy", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "দোকান, মাছের ব্যবসা, এখন আবার গরু?", emo: "worried", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "গরু কিনতে টাকা লাগবে, খাবার লাগবে, চিকিৎসা লাগবে। তুই একা পারবি?", emo: "worried", g: "explain" },
    { t: "say", who: "shiuli", to: "mitu", text: "একটা দিয়া শুরু করি। পরে দেখা যাবে।", emo: "determined", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "আমি বাজারে একটা গাভীর খবর পাইছি। চাইলে দেখে আসতে পারি।", emo: "happy", g: "explain" },
    { t: "say", who: "shiuli", to: "mitu", text: "তুমি দেখবা?", emo: "surprised", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "দেখব। তবে সব টাকা একসঙ্গে খরচ করিস না।", emo: "worried", g: "explain" },
    { t: "narrate", text: "আমি অবশ্য সব হিসাব করেই এগোতে চাইছিলাম।" },
    wait(12),
  ],
};
(sh11 as Story & { fauna?: string }).fauna = "none";

/** 12 · হাটে গাভী কেনা */
export const sh12: Story = {
  key: "shiuli-12", title: "শিউলির গল্প · 12 · হাটে গাভী কেনা", en: "Shiuli 12", scene: "bazaar" as never,
  logline: "হাটে গাভী কেনা",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "cust-B", props: [] as never, look: LOOK.shiuli },
    { id: "kashem", pool: ["farmer"], spot: "cust-C", props: [] as never, look: LOOK.kashem },
    { id: "mitu", pool: ["girlChild"], spot: "cust-A", props: [] as never, look: LOOK.mitu },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "শেষ পর্যন্ত আমরা হাটে গিয়ে একটা ভালো দুধেল গাভী দেখলাম।" }, { t: "walk", who: "shiuli", to: "cust-B" }, { t: "walk", who: "kashem", to: "cust-C" }, { t: "walk", who: "mitu", to: "cust-A" }] },
    { t: "narrate", text: "অনেক দরদাম করার পর গাভীটা কিনে আনলাম।" },
    { t: "par", actions: [{ t: "narrate", text: "মিতু গাভী দেখে খুব খুশি হইল।" }, { t: "emote", who: "mitu", emo: "happy" }] },
    { t: "say", who: "mitu", to: "shiuli", text: "মা! এইটা আমার গরু?", emo: "excited", g: "open" },
    { t: "say", who: "mitu", to: "shiuli", text: "এই গরুর নাম কী?", emo: "happy", g: "explain" },
    { t: "say", who: "shiuli", to: "kashem", text: "তুই রাখ।", emo: "happy", g: "explain" },
    { t: "say", who: "mitu", to: "shiuli", text: "ধলা!", emo: "excited", g: "open" },
    { t: "narrate", text: "সেইদিন থেইকা গাভীর নাম হইল ধলা।" },
    wait(12),
  ],
};
(sh12 as Story & { fauna?: string }).fauna = "none";

/** 13a · প্রথম দুধ দোহন */
export const sh13A: Story = {
  key: "shiuli-13a", title: "শিউলির গল্প · 13a · প্রথম দুধ দোহন", en: "Shiuli 13a", scene: "courtyard" as never,
  logline: "প্রথম দুধ দোহন",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "site-cow-0", props: ["glass"] as never, look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "yard-center", props: [] as never, look: LOOK.mitu },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "পরদিন সকালে প্রথম দুধ দোহন করলাম।" }, { t: "act", who: "shiuli", kind: "cow_milk_squat", dur: 60 }] },
    { t: "par", actions: [{ t: "narrate", text: "এক গ্লাস দুধ মিতুকে দিলাম।" }, { t: "give", from: "shiuli", to: "mitu", prop: "glass" }] },
    { t: "say", who: "mitu", to: "shiuli", text: "মা, এইটা তো আমাদের গরুর দুধ!", emo: "happy", g: "explain" },
    { t: "say", who: "mitu", to: "shiuli", text: "আমি কি রোজ খাইতে পারমু?", emo: "happy", g: "explain" },
    { t: "say", who: "shiuli", to: "mitu", text: "পারবি মা। যতদিন ধলা দুধ দিব।", emo: "happy", g: "explain" },
    { t: "par", actions: [{ t: "narrate", text: "মিতু দুধ খাইয়া খুব আনন্দ পাইল।" }, { t: "act", who: "mitu", kind: "drink_glass", dur: 70 }, { t: "emote", who: "mitu", emo: "happy" }] },
    wait(12),
  ],
};
(sh13A as Story & { fauna?: string }).fauna = "none";

/** 13b · চায়ের দোকানে দুধ */
export const sh13B: Story = {
  key: "shiuli-13b", title: "শিউলির গল্প · 13b · চায়ের দোকানে দুধ", en: "Shiuli 13b", scene: "tea-stall" as never,
  logline: "চায়ের দোকানে দুধ",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "front-counter", props: ["glass"] as never, look: LOOK.shiuli },
    { id: "shopkeeper", pool: ["chaiwala"], spot: "counter", props: [] as never, look: LOOK.shopkeeper },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "দুধের কিছুটা বাড়িতে রাখলাম। বাকিটা নিয়ে বাজারের একটা চায়ের দোকানে গেলাম।" }, { t: "walk", who: "shiuli", to: "front-counter" }] },
    { t: "narrate", text: "দোকানদার নিয়মিত দুধ দেওয়ার কথা বলল।" },
    { t: "par", actions: [{ t: "say", who: "shiuli", to: "shopkeeper", text: "জি, প্রতিদিন ভালোই পাওয়া যায়।", emo: "happy", g: "explain" }, { t: "give", from: "shiuli", to: "shopkeeper", prop: "glass" }] },
    { t: "narrate", text: "সেদিন বাড়ি ফিরতে ফিরতে মনে হইছিল, আমার কাজগুলা আস্তে আস্তে ঠিক জায়গায় যাচ্ছে।" },
    wait(12),
  ],
};
(sh13B as Story & { fauna?: string }).fauna = "none";

/** 14 · বর্ষায় লোকসান */
export const sh14: Story = {
  key: "shiuli-14", title: "শিউলির গল্প · 14 · বর্ষায় লোকসান", en: "Shiuli 14", scene: "bazaar" as never,
  logline: "বর্ষায় লোকসান",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "cust-C", props: ["notebook","pen"] as never, look: LOOK.shiuli },
    { id: "rahima", pool: ["vegsellerwoman"], spot: "fish-stall", props: [] as never, look: LOOK.rahima },
    { id: "kashem", pool: ["farmer"], spot: "cust-B", props: [] as never, look: LOOK.kashem },
  ],
  beats: [
    { t: "narrate", text: "আমার ব্যবসা একটু একটু করে বড় হইতেছিল।" },
    { t: "narrate", text: "কিন্তু সবসময় যে ভালোই চলছিল তা না।" },
    { t: "par", actions: [{ t: "narrate", text: "একবার বর্ষার সময় মাছের বাজারে খুব লোকসান হইল।" }, { t: "act", who: "shiuli", kind: "fish_seller_show_ilish", dur: 60 }] },
    { t: "narrate", text: "যে মাছ কিনছিলাম, তার অনেকটাই বিক্রি করতে পারলাম না।" },
    { t: "par", actions: [{ t: "narrate", text: "হিসাব কইরা দেখি, প্রায় তিন হাজার টাকা লোকসান।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 80 }] },
    { t: "narrate", text: "তার ওপর ধলা গাভীটাও কয়েকদিন অসুস্থ হইয়া পড়ল।" },
    { t: "narrate", text: "ডাক্তার ডাকতে হলো। ওষুধ কিনতে হলো।" },
    { t: "par", actions: [{ t: "narrate", text: "একই মাসে দোকানের ভাড়া, কর্মচারীর বেতন আর বাড়ির খরচ দিতে হইল।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 100 }] },
    wait(12),
  ],
};
(sh14 as Story & { fauna?: string }).fauna = "none";

/** 15 · কাশেমের ক্ষমা */
export const sh15: Story = {
  key: "shiuli-15", title: "শিউলির গল্প · 15 · কাশেমের ক্ষমা", en: "Shiuli 15", scene: "courtyard" as never,
  logline: "কাশেমের ক্ষমা",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "yard-center", props: [] as never, look: LOOK.shiuli },
    { id: "kashem", pool: ["farmer"], spot: "yard-right", props: [] as never, look: LOOK.kashem },
  ],
  beats: [
    { t: "say", who: "kashem", to: "shiuli", text: "শিউলি, তোরে একটা কথা কই?", emo: "worried", g: "explain" },
    { t: "say", who: "shiuli", to: "kashem", text: "কও।", emo: "neutral", g: "rest" },
    { t: "say", who: "kashem", to: "shiuli", text: "আমি আগে বুঝি নাই, তুই এত কিছু করতে পারবি।", emo: "embarrassed", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "তোরে প্রথম দিকে বাজারে মাছ বেচতে মানা করছি। এখন নিজেরেই লজ্জা লাগে।", emo: "embarrassed", g: "explain" },
    { t: "say", who: "shiuli", to: "kashem", text: "পুরোনো কথা বাদ দাও।", emo: "neutral", g: "dismiss" },
    { t: "say", who: "kashem", to: "shiuli", text: "না, একটা কথা বলব। ওই সময় আমি তোর পাশে ঠিকমতো দাঁড়াইতে পারি নাই।", emo: "sad", g: "explain" },
    { t: "say", who: "shiuli", to: "kashem", text: "তুমি যদি তখন আমার পাশে দাঁড়াইতা, আমার ভালো লাগত।", emo: "sad", g: "explain" },
    { t: "say", who: "kashem", to: "shiuli", text: "জানি।", emo: "sad", g: "rest" },
    { t: "say", who: "shiuli", to: "kashem", text: "এখন তো পাশে আছো।", emo: "relieved", g: "explain" },
    wait(12),
  ],
};
(sh15 as Story & { fauna?: string }).fauna = "none";

/** 16 · ঘুরে দাঁড়ানো */
export const sh16: Story = {
  key: "shiuli-16", title: "শিউলির গল্প · 16 · ঘুরে দাঁড়ানো", en: "Shiuli 16", scene: "courtyard" as never,
  logline: "ঘুরে দাঁড়ানো",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "yard-center", props: [] as never, look: LOOK.shiuli },
    { id: "kashem", pool: ["farmer"], spot: "yard-right", props: [] as never, look: LOOK.kashem },
    { id: "mitu", pool: ["girlChild"], spot: "pidi", props: [] as never, look: LOOK.mitu },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "আমি বুঝলাম, ব্যবসায় শুধু লাভ করলেই হয় না। লোকসান সামলাইতেও জানতে হয়।" }, { t: "emote", who: "shiuli", emo: "determined" }] },
    { t: "par", actions: [{ t: "narrate", text: "পরের মাস থেইকা মাছ কেনার হিসাব বদলাইয়া ফেললাম।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 70 }] },
    { t: "narrate", text: "আগে যত মাছ কিনতাম, তার চেয়ে কম কিনতে লাগলাম।" },
    { t: "narrate", text: "কোন মাছের চাহিদা বেশি, কোনটা দেরিতে বিক্রি হয়—এসব খেয়াল করতাম।" },
    { t: "par", actions: [{ t: "narrate", text: "দুধের ব্যবসাও বাড়তে লাগল।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 80 }] },
    { t: "par", actions: [{ t: "narrate", text: "প্রথমে একটা চায়ের দোকান, পরে মিষ্টির দোকানেও দুধ দিতে শুরু করলাম।" }, { t: "give", from: "shiuli", to: "shopkeeper", prop: "glass" }] },
    { t: "narrate", text: "কয়েক মাস পর ধলা আবার বাচ্চা দিল।" },
    { t: "narrate", text: "আমি কিছু টাকা জমাইয়া আরেকটা গাভী কিনলাম।" },
    { t: "narrate", text: "তারপর আরেকটা।" },
    wait(12),
  ],
};
(sh16 as Story & { fauna?: string }).fauna = "none";

/** 17 · দোকানে শাশুড়ি */
export const sh17: Story = {
  key: "shiuli-17", title: "শিউলির গল্প · 17 · দোকানে শাশুড়ি", en: "Shiuli 17", scene: "bazaar" as never,
  logline: "দোকানে শাশুড়ি",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "cust-B", props: [] as never, look: LOOK.shiuli },
    { id: "jahanara", pool: ["grandma"], spot: "cust-C", props: [] as never, look: LOOK.jahanara },
    { id: "rahima", pool: ["vegsellerwoman"], spot: "fish-stall", props: [] as never, look: LOOK.rahima },
  ],
  beats: [
    { t: "narrate", text: "এভাবে কয়েক বছর কেটে গেল।" },
    { t: "par", actions: [{ t: "narrate", text: "সেলাইয়ের দোকানে এখন তিনজন মেয়ে কাজ করে। মাছের দোকানেও রহিমা খালা নিয়মিত বসেন। কাশেম দুধ পৌঁছে দেয়।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 150 }] },
    { t: "narrate", text: "আগে কাশেমের হাতে মাস শেষে কিছুই থাকত না। এখন সে নিজেও ব্যবসার হিসাব রাখে।" },
    { t: "narrate", text: "একদিন শাশুড়ি আমাদের দোকানে এলেন।" },
    { t: "par", actions: [{ t: "narrate", text: "আমি তখন একটা স্কুলের জামা সেলাই করতেছিলাম।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 80 }] },
    { t: "say", who: "jahanara", to: "shiuli", text: "শিউলি মা, তোর দোকান তো এখন অনেক ভালো চলতেছে শুনি।", emo: "happy", g: "explain" },
    { t: "say", who: "jahanara", to: "shiuli", text: "তোর হাতে তো এখন অনেক টাকা থাকে, না?", emo: "happy", g: "explain" },
    { t: "say", who: "jahanara", to: "shiuli", text: "সালামের কিছু টাকা দরকার। ভাবছিলাম তোর কাছে চাইব।", emo: "worried", g: "explain" },
    { t: "say", who: "jahanara", to: "shiuli", text: "কিছু দেনা আছে।", emo: "worried", g: "explain" },
    { t: "say", who: "shiuli", to: "jahanara", text: "হিসাবটা আগে সালামরে দিয়া দেখাইতে কইয়েন। তারপর দেখা যাবে।", emo: "determined", g: "explain" },
    { t: "say", who: "shiuli", to: "jahanara", text: "ব্যবসা করলে হিসাব রাখতেই হয় মা।", emo: "determined", g: "explain" },
    { t: "say", who: "jahanara", to: "shiuli", text: "তুই এখন অনেক বুঝদার হইছস।", emo: "proud", g: "explain" },
    wait(12),
  ],
};
(sh17 as Story & { fauna?: string }).fauna = "none";

/** 18 · ময়নাকে কাজ */
export const sh18: Story = {
  key: "shiuli-18", title: "শিউলির গল্প · 18 · ময়নাকে কাজ", en: "Shiuli 18", scene: "bazaar" as never,
  logline: "ময়নাকে কাজ",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "cust-B", props: [] as never, look: LOOK.shiuli },
    { id: "moyna", pool: ["youngWoman"], spot: "cust-C", props: [] as never, look: LOOK.moyna },
    { id: "rahima", pool: ["vegsellerwoman"], spot: "fish-stall", props: [] as never, look: LOOK.rahima },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "একদিন ময়না এসে আমার কাছে কাজ চাইল।" }, { t: "enter", who: "moyna", from: "left", to: "cust-C" }] },
    { t: "say", who: "moyna", to: "shiuli", text: "আপা, আমারেও যদি কোনো একটা কাজ দিতেন!", emo: "worried", g: "beg" },
    { t: "say", who: "shiuli", to: "moyna", text: "তুই কি সেলাইয়ের কাজ করতে চাস?", emo: "happy", g: "explain" },
    { t: "say", who: "moyna", to: "shiuli", text: "হ্যাঁ আপা।", emo: "happy", g: "rest" },
    { t: "say", who: "moyna", to: "shiuli", text: "আপা, আমারে দোকানে একটা কাজ দিবেন?", emo: "worried", g: "beg" },
    { t: "say", who: "shiuli", to: "moyna", text: "তাহলে দোকানে গিয়ে রহিমার সঙ্গে কথা বলিস। কাজ শিখে নে।", emo: "happy", g: "explain" },
    { t: "narrate", text: "আমি তাকে দোকানে কাজ শেখার সুযোগ দিলাম।" },
    { t: "narrate", text: "আগের মতো ঝগড়া এখন আর হয় না। সবাই আমার সঙ্গে ভালো ব্যবহার করে।" },
    { t: "par", actions: [{ t: "narrate", text: "তবে আমি আগের মতো সংসারের সব টাকা একসঙ্গে মিশায়া রাখি না।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 80 }] },
    { t: "narrate", text: "নিজের ব্যবসার হিসাব আলাদা রাখি।" },
    wait(12),
  ],
};
(sh18 as Story & { fauna?: string }).fauna = "none";

/** 19 · বারোটা গাভী */
export const sh19: Story = {
  key: "shiuli-19", title: "শিউলির গল্প · 19 · বারোটা গাভী", en: "Shiuli 19", scene: "courtyard" as never,
  logline: "বারোটা গাভী",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "yard-center", props: [] as never, look: LOOK.shiuli },
    { id: "kashem", pool: ["farmer"], spot: "yard-right", props: [] as never, look: LOOK.kashem },
    { id: "worker", pool: ["farmer"], spot: "pidi", props: [] as never, look: LOOK.worker },
  ],
  beats: [
    { t: "narrate", text: "সময় গড়াইতে লাগল।" },
    { t: "par", actions: [{ t: "narrate", text: "ধলার বাছুর বড় হইল। দুধ বিক্রির টাকা জমতে লাগল। আমি খামারের জন্য আলাদা জায়গা করলাম।" }, { t: "act", who: "worker", kind: "cow_milk_squat", dur: 120 }] },
    { t: "narrate", text: "প্রথমে দুইটা গাভী ছিল।" },
    { t: "narrate", text: "তারপর চারটা।" },
    { t: "narrate", text: "এরপর ছয়টা।" },
    { t: "par", actions: [{ t: "narrate", text: "প্রতিটা গাভী কেনার আগে ভালো করে দেখে নিতাম। গরুর খাবার, চিকিৎসা, থাকার ব্যবস্থা—সবকিছু হিসাব করতাম।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 80 }] },
    { t: "narrate", text: "শুধু গরু কিনলেই তো হয় না। তার যত্নও নিতে হয়।" },
    { t: "par", actions: [{ t: "narrate", text: "কাশেম এখন খামারের বেশিরভাগ কাজ দেখে। দুজন কর্মচারীও আছে।" }, { t: "emote", who: "kashem", emo: "proud" }] },
    { t: "narrate", text: "দুধের অর্ডারও বাড়ছে।" },
    { t: "narrate", text: "মিষ্টির দোকান, চায়ের দোকান, কয়েকটা বাড়ি—সব জায়গায় দুধ যায়।" },
    { t: "narrate", text: "এভাবে পাঁচ বছরের মধ্যে আমাদের গোয়ালে বারোটা গাভী হইল।" },
    { t: "narrate", text: "সবগুলা একসঙ্গে দুধ দিত না। তবে কয়েকটা গাভী থেইকা প্রতিদিন ভালো পরিমাণ দুধ পাওয়া যাইত।" },
    wait(12),
  ],
};
(sh19 as Story & { fauna?: string }).fauna = "none";

/** 20 · নতুন বাড়ি · ফল */
export const sh20: Story = {
  key: "shiuli-20", title: "শিউলির গল্প · 20 · নতুন বাড়ি · ফল", en: "Shiuli 20", scene: "courtyard" as never,
  logline: "নতুন বাড়ি · ফল",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "yard-center", props: [] as never, look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "yard-right", props: ["book"] as never, look: LOOK.mitu },
    { id: "kashem", pool: ["farmer"], spot: "pidi", props: [] as never, look: LOOK.kashem },
  ],
  beats: [
    { t: "narrate", text: "আমরা পুরোনো বাড়িটাও ভাঙিয়া নতুন পাকা বাড়ি করলাম।" },
    { t: "narrate", text: "মিতুর পড়াশোনার জন্য আলাদা ঘর হইল।" },
    { t: "narrate", text: "মিতু তখন অনেক বড়।" },
    { t: "par", actions: [{ t: "narrate", text: "একদিন স্কুল থেইকা ফিরে পরীক্ষার ফল নিয়া আমার কাছে এল।" }, { t: "enter", who: "mitu", from: "right", to: "yard-right" }] },
    { t: "say", who: "shiuli", to: "mitu", text: "কত পাইছিস?", emo: "happy", g: "explain" },
    { t: "say", who: "mitu", to: "shiuli", text: "মা, আমার পরীক্ষার ফল ভালো হইছে!", emo: "joy", g: "open" },
    { t: "say", who: "kashem", to: "shiuli", text: "আমার মেয়ে তো অনেক বড় হইব।", emo: "proud", g: "explain" },
    { t: "say", who: "shiuli", to: "mitu", text: "তুই আগে মন দিয়ে পড়। পরে যা ইচ্ছা করবি।", emo: "happy", g: "explain" },
    { t: "narrate", text: "কাশেমও মেয়ের পড়াশোনা নিয়া নতুন করে পরিকল্পনা করল।" },
    { t: "narrate", text: "আমাদের বাড়ির অবস্থা ভালো হইতে শুরু করল।" },
    { t: "narrate", text: "আত্মীয়স্বজনের আসা-যাওয়া বেড়ে গেল।" },
    { t: "par", actions: [{ t: "narrate", text: "যারা আগে বলত, শিউলি বাজারে বসে মাছ বেচে কী করবে, তারাই এখন আমার দোকানে এসে কাপড় সেলাই করায়।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 100 }] },
    { t: "narrate", text: "যারা আগে আমার কাজ নিয়া হাসাহাসি করত, তারাও এখন ভালো ব্যবহার করে।" },
    wait(12),
  ],
};
(sh20 as Story & { fauna?: string }).fauna = "none";

/** 21 · শাশুড়ির বেড়ানো */
export const sh21: Story = {
  key: "shiuli-21", title: "শিউলির গল্প · 21 · শাশুড়ির বেড়ানো", en: "Shiuli 21", scene: "courtyard" as never,
  logline: "শাশুড়ির বেড়ানো",
  roles: [
    { id: "jahanara", pool: ["grandma"], spot: "yard-center", props: [] as never, look: LOOK.jahanara },
    { id: "moyna", pool: ["youngWoman"], spot: "yard-right", props: [] as never, look: LOOK.moyna },
    { id: "shiuli", pool: ["mother"], spot: "pidi", props: [] as never, look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "door-step", props: [] as never, look: LOOK.mitu },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "একদিন বিকালে শাশুড়ি আমাদের বাড়িতে বেড়াতে এলেন।" }, { t: "enter", who: "jahanara", from: "right", to: "yard-center" }, { t: "enter", who: "moyna", from: "right", to: "yard-right" }] },
    { t: "narrate", text: "ময়না সেদিন তার সঙ্গে ছিল।" },
    { t: "say", who: "jahanara", to: "moyna", text: "শিউলি মা, বাড়িতে আছিস?", emo: "happy", g: "wave" },
    { t: "narrate", text: "শাশুড়ি গোয়ালঘর দেখে অবাক হইলেন।" },
    { t: "say", who: "jahanara", to: "moyna", text: "মাশাআল্লাহ, গাভীগুলা তো বেশ ভালো হইছে!", emo: "awe", g: "open" },
    { t: "say", who: "jahanara", to: "moyna", text: "এই গাভীগুলা থেইকা অনেক দুধ পাও?", emo: "happy", g: "explain" },
    { t: "say", who: "jahanara", to: "moyna", text: "আমার জন্য একটু দুধ রাখিস। বয়স হইছে, এখন দুধ খাইলে শরীর ভালো থাকে।", emo: "happy", g: "explain" },
    { t: "say", who: "shiuli", to: "jahanara", text: "জি মা। আপনার জন্য তো আলাদা করেই রাখব।", emo: "happy", g: "explain" },
    { t: "par", actions: [{ t: "narrate", text: "মিতু স্কুল থেইকা ফিরে দাদির সঙ্গে দেখা করল।" }, { t: "enter", who: "mitu", from: "right", to: "door-step" }] },
    { t: "par", actions: [{ t: "narrate", text: "তিনি নাতনির মাথায় হাত বুলাইয়া কিছুক্ষণ কথা বললেন।" }, { t: "act", who: "jahanara", kind: "pat_head_child", dur: 90 }] },
    { t: "narrate", text: "ময়না পরে আমার কাছে এসে আগের ব্যবহারের জন্য দুঃখ প্রকাশ করল।" },
    { t: "say", who: "moyna", to: "jahanara", text: "আপা, আগের কথা মনে কইরা রাগ কইরেন না।", emo: "embarrassed", g: "beg" },
    { t: "narrate", text: "আমি কথাগুলা আর বাড়াইলাম না।" },
    { t: "narrate", text: "তারপর আবার কাজের মধ্যে ফিরে গেলাম।" },
    wait(12),
  ],
};
(sh21 as Story & { fauna?: string }).fauna = "none";

/** 22a · গোয়ালঘরের সকাল */
export const sh22A: Story = {
  key: "shiuli-22a", title: "শিউলির গল্প · 22a · গোয়ালঘরের সকাল", en: "Shiuli 22a", scene: "courtyard" as never,
  logline: "গোয়ালঘরের সকাল",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "yard-center", props: ["notebook","pen"] as never, look: LOOK.shiuli },
    { id: "worker", pool: ["farmer"], spot: "site-cow-0", props: [] as never, look: LOOK.worker },
    { id: "kashem", pool: ["farmer"], spot: "yard-right", props: ["basket"] as never, look: LOOK.kashem },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "সেইদিন সকালে ঘুম থেইকা উঠেই গোয়ালঘরে গেলাম।" }, { t: "walk", who: "shiuli", to: "yard-center" }] },
    { t: "par", actions: [{ t: "narrate", text: "কর্মচারী দুধ দোহন করতেছিল।" }, { t: "act", who: "worker", kind: "cow_milk_squat", dur: 50 }] },
    { t: "par", actions: [{ t: "narrate", text: "কাশেম দুধের ক্যানগুলো গুছাইতেছিল।" }, { t: "act", who: "kashem", kind: "count_cash", dur: 60 }] },
    { t: "par", actions: [{ t: "narrate", text: "আমি হিসাবের খাতা খুলে বসে গেলাম।" }, { t: "act", who: "shiuli", kind: "count_cash", dur: 60 }] },
    { t: "narrate", text: "আজকে কোন দোকানে কত লিটার দুধ যাবে, কোন ক্রেতার কত টাকা বাকি আছে—সব লিখে রাখলাম।" },
    wait(12),
  ],
};
(sh22A as Story & { fauna?: string }).fauna = "none";

/** 22b · রান্নাঘর · পিতলের থালা */
export const sh22B: Story = {
  key: "shiuli-22b", title: "শিউলির গল্প · 22b · রান্নাঘর · পিতলের থালা", en: "Shiuli 22b", scene: "village-kitchen" as never,
  logline: "রান্নাঘর · পিতলের থালা",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "pot-side", props: [] as never, look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "door", props: ["bag"] as never, look: LOOK.mitu },
    { id: "jahanara", pool: ["grandma"], spot: "right", props: ["cup"] as never, look: LOOK.jahanara },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "একটু পর মিতু স্কুলের পোশাক পরে রান্নাঘরে এল।" }, { t: "enter", who: "mitu", from: "door", to: "door" }] },
    { t: "par", actions: [{ t: "narrate", text: "শাশুড়িও তখন বারান্দায় বসে চা খাইতেছিলেন।" }, { t: "use", who: "jahanara", kind: "drink" }] },
    { t: "narrate", text: "বাড়িতে এখন প্রতিদিন দুধ থাকে।" },
    { t: "narrate", text: "নিজের দোকান আছে। মাছের ব্যবসা আছে। গোয়ালে বারোটা গাভী। কাশেমেরও এখন ভালো আয় হয়।" },
    { t: "narrate", text: "মিতুর পড়াশোনা নিয়েও আর আগের মতো চিন্তা করতে হয় না।" },
    { t: "par", actions: [{ t: "narrate", text: "রান্নাঘরের এক কোণে সেই পুরোনো পিতলের থালাটা রাখা আছে।" }, { t: "look", who: "shiuli", at: "pot", dur: 100 }] },
    { t: "par", actions: [{ t: "narrate", text: "আর ঘরের এক কোণে আমার পুরোনো সেলাই মেশিনটা।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 80 }] },
    { t: "par", actions: [{ t: "narrate", text: "মেশিনটা আর প্রতিদিন চালাই না। তবু মাঝে মাঝে পরিষ্কার করি।" }, { t: "act", who: "shiuli", kind: "sew_machine", dur: 100 }] },
    { t: "narrate", text: "ওই মেশিন দিয়াই তো আমার সব শুরু হইছিল।" },
    { t: "narrate", text: "কাশেম বাইরে থেইকা আমাকে ডাক দিল।" },
    { t: "par", actions: [{ t: "narrate", text: "আমি রান্নাঘরে গিয়া দুধের হাঁড়িটা চুলা থেইকা নামাইলাম।" }, { t: "act", who: "shiuli", kind: "stir_milk_sit", dur: 90 }] },
    wait(12),
  ],
};
(sh22B as Story & { fauna?: string }).fauna = "none";

/** 22c · শেষ · বারোটা গাভী */
export const sh22c: Story = {
  key: "shiuli-22c", title: "শিউলির গল্প · 22c · শেষ · বারোটা গাভী", en: "Shiuli 22c", scene: "courtyard" as never,
  logline: "শেষ · বারোটা গাভী",
  roles: [
    { id: "shiuli", pool: ["mother"], spot: "yard-center", props: [] as never, look: LOOK.shiuli },
    { id: "mitu", pool: ["girlChild"], spot: "yard-right", props: ["bag"] as never, look: LOOK.mitu },
    { id: "kashem", pool: ["farmer"], spot: "door-step", props: [] as never, look: LOOK.kashem },
  ],
  beats: [
    { t: "par", actions: [{ t: "narrate", text: "মিতু দুধ শেষ কইরা স্কুলে যাওয়ার জন্য ব্যাগ গুছাইতেছিল।" }, { t: "act", who: "mitu", kind: "drink_glass", dur: 70 }] },
    { t: "par", actions: [{ t: "narrate", text: "মেয়েটা বাড়ির বাইরে চলে গেল।" }, { t: "exit", who: "mitu", via: "right" }] },
    { t: "par", actions: [{ t: "narrate", text: "আমি বারান্দায় দাঁড়াইয়া সব দেখতেছিলাম।" }, { t: "look", who: "shiuli", at: "mitu", dur: 80 }] },
    { t: "narrate", text: "একটা সময় এই বাড়িতে আমার মেয়ের জন্য এক গ্লাস দুধের জায়গা হয় নাই।" },
    { t: "narrate", text: "আজ এই বাড়ির গোয়ালে বারোটা গাভী।" },
    { t: "narrate", text: "আর আমার মেয়েরে দুধের জন্য কারও কাছে চাইতে হয় না।" },
    wait(12),
  ],
};
(sh22c as Story & { fauna?: string }).fauna = "none";

for (const s of [sh00,sh01,sh02,sh03,sh04A,sh04B,sh05,sh06,sh07,sh08A,sh08B,sh09,sh10,sh11,sh12,sh13A,sh13B,sh14,sh15,sh16,sh17,sh18,sh19,sh20,sh21,sh22A,sh22B,sh22c]) STORY_BY_KEY[s.key] = s;

export interface SegDef { id: string; key: string; startSec: number; endSec: number; }
export const SEGMENTS: SegDef[] = [
  { id: "00", key: "shiuli-00", startSec: 0.0000, endSec: 4.2000 },
  { id: "01", key: "shiuli-01", startSec: 4.2000, endSec: 74.1936 },
  { id: "02", key: "shiuli-02", startSec: 74.1936, endSec: 104.1825 },
  { id: "03", key: "shiuli-03", startSec: 104.1825, endSec: 136.4956 },
  { id: "04a", key: "shiuli-04a", startSec: 136.4956, endSec: 157.3071 },
  { id: "04b", key: "shiuli-04b", startSec: 157.3071, endSec: 186.6395 },
  { id: "05", key: "shiuli-05", startSec: 186.6395, endSec: 213.9162 },
  { id: "06", key: "shiuli-06", startSec: 213.9162, endSec: 279.5079 },
  { id: "07", key: "shiuli-07", startSec: 279.5079, endSec: 333.8760 },
  { id: "08a", key: "shiuli-08a", startSec: 333.8760, endSec: 361.0679 },
  { id: "08b", key: "shiuli-08b", startSec: 361.0679, endSec: 388.4301 },
  { id: "09", key: "shiuli-09", startSec: 388.4301, endSec: 455.8324 },
  { id: "10", key: "shiuli-10", startSec: 455.8324, endSec: 483.8129 },
  { id: "11", key: "shiuli-11", startSec: 483.8129, endSec: 543.1066 },
  { id: "12", key: "shiuli-12", startSec: 543.1066, endSec: 560.8617 },
  { id: "13a", key: "shiuli-13a", startSec: 560.8617, endSec: 574.0456 },
  { id: "13b", key: "shiuli-13b", startSec: 574.0456, endSec: 589.3876 },
  { id: "14", key: "shiuli-14", startSec: 589.3876, endSec: 621.7745 },
  { id: "15", key: "shiuli-15", startSec: 621.7745, endSec: 646.4618 },
  { id: "16", key: "shiuli-16", startSec: 646.4618, endSec: 678.8499 },
  { id: "17", key: "shiuli-17", startSec: 678.8499, endSec: 723.8811 },
  { id: "18", key: "shiuli-18", startSec: 723.8811, endSec: 755.0423 },
  { id: "19", key: "shiuli-19", startSec: 755.0423, endSec: 806.1199 },
  { id: "20", key: "shiuli-20", startSec: 806.1199, endSec: 849.5675 },
  { id: "21", key: "shiuli-21", startSec: 849.5675, endSec: 896.9774 },
  { id: "22a", key: "shiuli-22a", startSec: 896.9774, endSec: 918.0274 },
  { id: "22b", key: "shiuli-22b", startSec: 918.0274, endSec: 963.2420 },
  { id: "22c", key: "shiuli-22c", startSec: 963.2420, endSec: 997.5000 },
];
