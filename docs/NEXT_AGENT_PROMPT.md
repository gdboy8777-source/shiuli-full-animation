# Next Agent — Copy-Paste Prompt

Copy everything inside the box below (including the token line at the bottom — replace the placeholder with the real token at runtime, never commit it).

```text
READ THIS FIRST — AUDIT REPORT (what went wrong, frame-by-frame evidence):
https://drive.google.com/file/d/1GAdHg-_txig-uMUpFN_PptM4EVt56bi7/view?usp=drivesdk
Same report inside the repo: https://github.com/gdboy8777-source/shiuli-full-animation/blob/main/docs/AUDIT_REPORT.md
Fix + prevention instructions: https://github.com/gdboy8777-source/shiuli-full-animation/blob/main/docs/FIX_INSTRUCTIONS.md
Evidence frames (20 annotated thumbnails): https://github.com/gdboy8777-source/shiuli-full-animation/tree/main/docs/frames_annotated

You are rebuilding the Bengali animated video "Shiuli" (শিউলির গল্প) — a
16m37s Remotion film (1920x1080, 30fps, 282 narration/dialogue lines,
single master audio public/shiuli.mp3). The previous render FAILED a film-
critic audit: the narration describes a cow-shed, cattle haat, tin sewing
shop, verandah and a new pucca house, but the picture kept showing the same
courtyard and fish bazaar for 83% of the runtime. Read the audit report
above in full before touching anything.

REPO: https://github.com/gdboy8777-source/shiuli-full-animation

YOUR MISSION — rebuild the video properly, visually correct, scene by scene:
1. Build the SIX missing locations as real scenes: (a) cow-shed/farm interior
   wide shot, (b) pond + farmland establishing, (c) cattle haat (NOT fish
   bazaar) with the white cow Dhola, (d) tin sewing shop exterior (tin roof,
   wooden door, "মিতু সেলাইঘর" signboard) AND interior (machines, 3 women
   workers), (e) verandah, (f) new pucca house + Mitu's study room.
2. Give Mitu three age looks (small child → school-uniform girl → teenager)
   with face/hair continuity. Never use the small-child look after the
   "মিতু তখন অনেক বড়" line. Age Shiuli/Jahanara slightly over the jumps.
3. Stage hero actions ON the props, visible in frame: milking (hands on
   udder, seated beside cow), sewing (machine large, hands working), first
   income into the biscuit tin (close-up), fish sorting (hands in basket),
   head-pat (grandmother hand actually on Mitu's head), tea sitting on the
   verandah with cup in hand.
4. Match cow numbers to narration: 1 → 2 → 4 → 6 → final wide shot of 12
   cows in the shed. Never hard-code 2 cows while the narration says 12.
5. Add an opening title card and time cards for year jumps; set emotions per
   line (joy, worry, shame, pride, calm triumph) — no blank stares on key
   lines.
6. Fix framing: nobody half-cropped at edges, no headless cow bodies, opaque
   speech bubbles (no background text bleeding through), characters
   enter/exit when the story needs them (no whole-cast preload).

PREVENTION RULES — NEVER DO THESE (they caused the failure):
- Never substitute courtyard/bazaar for a missing location. If a scene does
  not exist, build it first.
- Never hide a hero prop (sewing machine, biscuit tin, brass plate) under a
  bench or behind a character.
- Never repeat generic props everywhere (laundry bowl, fish sign only where
  they belong).
- Never trust timing sync alone: correct timing with wrong pictures = FAIL.
- Never break the audio cues (shiuliCues.ts drift is 0.025s mean — keep it)
  and never regress the Episode.tsx interpolate Math.max guard (362457e).
- Never commit the GitHub token below into any file/remote/log. Use it
  ephemerally only (push + API). The repo is public.

RENDER (required method):
- Split the full video into 40-50 shard jobs (~20-25s each, cut only at
  narration cue boundaries, never mid-line).
- GitHub Actions matrix: one render job per shard (noAudio video only),
  each uploading its shard as an artifact.
- When ALL 40-50 jobs succeed, an assemble job concatenates them in order
  and muxes the single public/shiuli.mp3 once → Shiuli_Full_Video.mp4.
- QA GATE before delivery: render stills at 0:02, 0:18, 2:00, 2:30, 3:58,
  5:20, 7:10, 8:50, 9:15, 9:28, 10:15, 11:50, 13:00, 13:45, 14:40, 15:10,
  15:23, 15:50, 16:25 and match each frame to its narration line. If any
  frame shows the wrong location/action/people, fix that shard and re-render.
  Do NOT deliver/upload a video that fails any QA frame.
- Final deliverable: the assembled Shiuli_Full_Video.mp4 (plus Actions run
  links proving 40-50/40-50 shards + assemble success).

Full details: docs/FIX_INSTRUCTIONS.md in the repo. Follow it exactly.

------------------------------------------------------------
GITHUB TOKEN — paste the token on the line below when you hand this prompt
to the agent. The agent uses it ONLY ephemerally to push code and call the
GitHub API (clone/push/Actions/logs). NEVER write it into a file, commit,
remote URL that gets saved, or log output. Repo is public.
TOKEN: PASTE_GITHUB_TOKEN_HERE
------------------------------------------------------------
```
