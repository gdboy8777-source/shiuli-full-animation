import { compile } from "../src/engine/compile";
import { SEGMENTS } from "../src/engine/storiesShiuliFull";
import { CUES } from "../src/engine/shiuliCues";
import { SCENES } from "../src/engine/scenes";
import { yardFor } from "../src/engine/storiesShiuli";
const F=(s:number)=>Math.round(s*30);
const SCENE_OF: Record<string,string>={"00":"courtyard","01":"village-kitchen","02":"courtyard","03":"bedroom","04a":"courtyard","04b":"courtyard","05":"courtyard","06":"courtyard","07":"bazaar","08a":"bazaar","08b":"courtyard","09":"bazaar","10":"bazaar","11":"courtyard","12":"bazaar","13a":"courtyard","13b":"tea-stall","14":"bazaar","15":"courtyard","16":"courtyard","17":"bazaar","18":"bazaar","19":"courtyard","20":"courtyard","21":"courtyard","22a":"courtyard","22b":"village-kitchen","22c":"courtyard"};
let totalErr=0,totalWarn=0,totalDrift=0;
for(const seg of SEGMENTS){
  const cues=(CUES[seg.id]??[]).map(c=>({start:F(c.start),end:F(c.end)}));
  const dur=F(seg.endSec-seg.startSec);
  let sceneOverride: never=undefined as never;
  if(SCENE_OF[seg.id]==="courtyard"){const b=yardFor(SCENES.courtyard,()=>[]); sceneOverride={...b,spots:[...b.spots,{id:"near-pidi",kind:"stand",x:850,y:920,face:1,why:"সেলাইয়ের পাশে",roles:["*"]}]} as never;}
  const tl=compile(seg.key,3,{audio:{cues,durationFrames:dur}} as never,sceneOverride);
  const errs=tl.issues.filter(i=>i.level==="error");
  const warns=tl.issues.filter(i=>i.level==="warn");
  const drifts=tl.sync.filter(s=>Math.abs(s.drift)>2);
  totalErr+=errs.length; totalWarn+=warns.length; totalDrift+=drifts.length;
  console.log(`SEG ${seg.id} lines=${tl.lines.length} narr=${tl.narr.length} cues=${cues.length} dur=${tl.duration} err=${errs.length} warn=${warns.length} drift=${drifts.length}`);
  for(const e of errs.slice(0,4)) console.log(`  ERR ${e.msg}`);
  for(const w of warns.slice(0,3)) console.log(`  WARN ${w.msg}`);
  for(const d of drifts.slice(0,3)) console.log(`  DRIFT ${d.what} frame=${d.frame} drift=${d.drift}`);
}
console.log(`TOTAL err=${totalErr} warn=${totalWarn} drift=${totalDrift}`);
