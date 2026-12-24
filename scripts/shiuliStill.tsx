// শিউলির গল্পের দ্রুত স্থির-ফ্রেম (Node): npx tsx scripts/shiuliStill.tsx yard|kitchen out.jpg f [w] [wide]
import { frame } from "./frame8";
import "../src/engine/storiesShiuli";
(async () => {
  const [k, out, f, w, v] = process.argv.slice(2);
  await frame("shiuli-01-" + k, 3, +f, { v8: true, w: +(w ?? 960), sub: false, view: v ? { cx: 960, cy: 540, z: 1 } : "cam" }, out);
})();
