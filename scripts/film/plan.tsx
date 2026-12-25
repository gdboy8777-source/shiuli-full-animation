// Split the film into shards (~22 s) cut ONLY at shot starts that fall between narration cues.
import { LINES } from "../../src/film/lines";
import { STARTS, DURATION, FPS } from "../../src/film/Film";
const safe = [...STARTS.map((s) => Math.ceil(s * FPS)), ...LINES.map((l) => Math.floor(l.a * FPS) - 1)].filter((f) => !LINES.some((l) => f / FPS > l.a && f / FPS < l.b));
const cuts = [0];
const TARGET = 22 * FPS;
while (DURATION - cuts[cuts.length - 1] > TARGET * 1.3) {
  const from = cuts[cuts.length - 1];
  const cand = safe.filter((f) => f > from + 8 * FPS);
  const best = cand.reduce((a, b) => (Math.abs(b - from - TARGET) < Math.abs(a - from - TARGET) ? b : a));
  cuts.push(best);
}
cuts.push(DURATION);
const shards = cuts.slice(0, -1).map((a, i) => ({ id: String(i).padStart(2, "0"), from: a, to: cuts[i + 1] - 1 }));
if (shards.length < 40 || shards.length > 50) throw new Error(`shard count ${shards.length} outside 40-50`);
if (shards.reduce((n, s) => n + s.to - s.from + 1, 0) !== DURATION) throw new Error("frame coverage mismatch");
console.log(JSON.stringify(shards));
