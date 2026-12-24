import { frame } from "./frame8";
import "../src/engine/storiesShiuliFull";
import "../src/engine/storiesShiuli";
(async () => {
  const [key, out, f, w] = process.argv.slice(2);
  await frame(key, 3, +f, { v8: true, w: +(w ?? 960), sub: false, view: "cam" }, out);
  console.log("ok", out);
})();
