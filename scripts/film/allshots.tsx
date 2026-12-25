import { STARTS, DURATION, FPS } from "../../src/film/Film";
console.log(STARTS.map((s, i) => { const e = i + 1 < STARTS.length ? STARTS[i + 1] : DURATION / FPS; return (s + (e - s) * 0.75).toFixed(1); }).join(" "));
