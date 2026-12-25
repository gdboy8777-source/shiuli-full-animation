# Shiuli rebuild (post-audit)

The video is now composition `ShiuliFilm` (entry `src/remotion/film-entry.tsx`); the old composition is untouched.

| File | What |
|---|---|
| `src/film/lines.ts` | 282 lines with absolute cue times (from storiesShiuliFull + shiuliCues, unchanged) |
| `src/film/shots.tsx` | storyboard: location, people, props, cows, emotions for every line |
| `src/film/sets.tsx` | locations (pond + farmland, cow shed, haat, tin shop in/out, verandah, new house, study, ...) |
| `src/film/person.tsx` | character rig with hand targets, three Mitu ages, ageing |
| `scripts/film/check.tsx` | static QA gate (runs in CI before rendering) |
| `scripts/film/plan.tsx` | 40-50 shards cut only between narration lines |
| `scripts/film/assemble.sh` | concat, single audio mux, frame-count checks, QA frames |

Render: Actions → "Render Shiuli Full Video" → Run workflow.
