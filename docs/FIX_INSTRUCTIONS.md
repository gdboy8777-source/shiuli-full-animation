# Shiuli — Fix + Prevention Instructions (MANDATORY for the next agent)

Report (visual, with 20 annotated evidence frames): https://drive.google.com/file/d/1GAdHg-_txig-uMUpFN_PptM4EVt56bi7/view?usp=drivesdk
Repo copy of report: https://github.com/gdboy8777-source/shiuli-full-animation/blob/main/docs/AUDIT_REPORT.md
Evidence frames in repo: `docs/frames_annotated/` (20 JPGs, red numbers match the report)

## What went wrong (summary of the audit)
The previous render reused only 5 old backgrounds for 28 segments
(courtyard 16 segs / 531.4s = 53.3%, bazaar 8 segs / 303.3s = 30.4%).
Locations the narration requires were NEVER built: cow-shed/farm interior,
pond+land establishing, cattle haat, tin sewing-shop (exterior+interior),
verandah, new pucca house + Mitu's study room. Cow count was hard-coded to
2 cows + 1 calf while narration counts 1→2→4→6→12. Mitu kept ONE child look
(girlChild, scale 0.66, yellow frock) for the whole 16:37, even after the
narration says she is grown up. The sewing machine (a hero prop) was placed
hidden under benches / behind characters. Audio timing was excellent
(cue drift mean 0.025s, max 0.05s over 282 lines) — do NOT break it.
The failure was visual storytelling, not sync.

## MUST BUILD / MUST FIX (P0)
1. Six new locations (build them as real scenes, do not substitute):
   a. Cow-shed / farm interior — wide shot, cows in rows, milking area.
   b. Pond + farmland establishing shot (family-assets introduction, ~2:30).
   c. Cattle haat/market — a haat, NOT the fish bazaar; white cow "Dhola".
   d. Tin sewing shop — exterior (tin roof, wooden door, signboard
      "মিতু সেলাইঘর") AND interior (2-3 machines, 3 women workers).
   e. Verandah — where Jahanara drinks tea sitting down; final dawn shot.
   f. New pucca house + Mitu's separate study room.
2. Mitu age variants (keep face/hair continuity):
   - small child (existing look) → school-uniform older girl (9-10) →
     teenager (exam-result scene). Also age Shiuli/Jahanara slightly across
     the year-jumps. Never use the small-child look after the "মিতু তখন
     অনেক বড়" line (segment 20).
3. Hero actions ON the prop, visible:
   - Milking: Shiuli sitting beside the cow, hands on udder, bucket under it.
   - Sewing: machine large in frame, both hands working, fabric under needle.
   - First income: money placed into the old biscuit tin (close-up beat).
   - Fish sorting/selling: hands in basket / at the fish stall.
   - Head-pat: grandmother and Mitu side by side, hand actually on head.
   - Tea on verandah: sitting, cup in hand.
4. Cow numbers must match narration: previous cow (1) → 2 → 4 → 6 → final
   wide shot with 12 cows in the shed. Never hard-code 2 while saying 12.
5. Opening title card ("শিউলির গল্প" + story title) — the old render had none.
   Year-jump time cards where narration jumps ("প্রায় এক বছর কেটে গেল" etc.).
6. Emotions per line: joy at buying the cow, worry at illness/loss, shame in
   the apology scene, pride at the exam result, calm triumph at the end.
   No frozen blank stares on key lines.

## PREVENTION RULES — DO NOT (this is how the failure happened)
1. DO NOT force unrelated locations onto courtyard/bazaar because "the scene
   does not exist". If the scene does not exist, BUILD it first. (Root cause:
   SCENE_OF map in ShiuliFull.tsx:22 shoved 28 segments into 5 scenes.)
2. DO NOT hard-code counts that contradict the narration (cows, workers).
3. DO NOT reuse one age look across time jumps.
4. DO NOT hide hero props (sewing machine, biscuit tin, brass plate) under
   benches or behind characters. If a prop matters in a line, frame it.
5. DO NOT repeat generic props everywhere: laundry bowl only in laundry
   scenes; fish sign only in the fish bazaar; kitchen stove out of the farm.
6. DO NOT crop characters/cows at frame edges; no headless cow bodies.
   Add camera/framing guards.
7. DO NOT use transparent speech bubbles — background text must never bleed
   through and overlap dialogue text (Frame T failure). Bubbles opaque.
8. DO NOT pre-load the whole cast on stage from segment start. Characters
   enter/exit when the story needs them (entry/exit staging).
9. DO NOT declare "sync is perfect, therefore correct". Correct timing with
   wrong pictures is still failure. QA = narration-vs-picture at timestamps.
10. DO NOT regress the Episode.tsx interpolate guard (commit 362457e):
    bubble out/prog ranges must use Math.max so inputRange stays strictly
    increasing. Run tsc clean after edits.
11. DO NOT break audio cue alignment (src/engine/shiuliCues.ts, mean drift
    0.025s). Visual fixes must not shift cues or the single shiuli.mp3 mux.
12. DO NOT commit any GitHub token into any file, git remote, log or commit
    message. Repo is public — a committed token is leaked instantly. Use the
    token ephemerally (env var / in-memory) for push + API only.

## RENDER PIPELINE (required)
- Split the full 997.5s video into 40-50 shard jobs (about 20-25s each,
  aligned to narration cue boundaries, never cutting mid-line).
- GitHub Actions matrix: one job per shard, render with noAudio (video only),
  upload each shard as artifact. 40-50 jobs is fine.
- Assemble job (needs: all shards): ffmpeg concat in exact order, then mux
  the SINGLE master public/shiuli.mp3 once → Shiuli_Full_Video.mp4
  (1920x1080, 30fps). Same method as scripts/assemble.sh.
- Keep the lazy-compile per-segment approach; keep Hind Siliguri font loading.

## QA GATE — do not deliver/upload until ALL pass
Render stills from the NEW composition at these timestamps and compare each
against its narration line (old failure timestamps from the audit):
0:02 opening/title · 0:18 kitchen milk-pot + empty glass · 2:00 night sewing
machine cleaning · 2:30 pond+land+cow-shed · 3:58 biscuit tin · 5:20 fish
stall sorting · 7:10 tin shop + signboard · 8:50 cow-buying discussion ·
9:15 haat white cow · 9:28 first milking · 10:15 sick cow + doctor ·
11:50 sewing-shop interior · 13:00 cow count · 13:45 new house + grown Mitu ·
14:40 grandmother head-pat · 15:10 shed morning milking · 15:23 verandah tea ·
15:50 machine memory (visible) · 16:25 verandah dawn ending.
Pass criteria per frame: correct location, correct action, correct people,
nobody half-cropped, props visible, emotions match the line.
If any frame fails: fix and re-render that shard. Do not upload a failed video.
