# Most Visited? You're OUT — build record (16 Dec 2026)

Episode for the Thu 17 Dec 2026 22:00 Cairo slot. Group-chat format, same cast and pipeline as
the heat episode (`LAUNCH_2026-12-12_heat.md`).

## Episode
- 6:49.66 (409.66 s), 12,290 frames at 30 fps, 1920x1080.
- Cold open: North Korea refuses to give a number, Admin: "Then you don't count. Out." Rule card lands
  at 0:14. No welcome intro (Ahmed's note on the heat episode).
- 8 rule rounds: no-data (24 out), <1M (56), <3M (43), <8M (27), <15M (15), <20M (9), <30M (6),
  top 6 (7). Final: most arrivals wins. Bonus board: tourists per resident.
- Winner France 90.91M, runner-up Spain 83.51M; final gap 7.4M. Bonus crown Andorra 37.7 tourists
  per resident.
- 69 beats, 66 voiced. Cast and voice ids unchanged from heat (`data/chat_tour/script.json`).

## Data
- International tourist arrivals (overnight visitors), 2019 — the last full year before the pandemic.
- Primary: UNWTO series published by Our World in Data, grapher `international-tourist-trips`,
  column `in_tour_arrivals_trips_total_overnight_vis_tourists`, downloaded 16 Dec 2026.
- Gap fill: World Bank `ST.INT.ARVL` 2019 for the 18 UN members missing from that series.
  Not used as the base: it counts same-day visitors in some countries (France 217M, Poland 88M) and
  would have put Poland 7th in the world.
- 24 UN members report no arrivals in either series; they open the episode as round 1.
- Population for the bonus board: `data/chat_rich/base.csv`.

## Files
- `tour_data.py` -> `data/chat_tour/rounds.json` (+ `owid_arrivals.csv`, `wb_arrivals_2019.csv`)
- `tour_script.py` -> `data/chat_tour/script.json`
- `data/chat_tour/vo/<beat>.mp3|.webm` — 66 clips, 44 mp3 + 22 opus/webm
- `tour_timeline.py` -> `remotion_tour/public/timeline.json`, `out/tour/audio_master.wav`
- `remotion_tour/` — Main 1920x1080, S1/S2/S3 1080x1920 (same component, `layout:'V'`, hook card)
- `tour_thumb.py` -> `out/tour/thumb.jpg`
- `out/tour/meta.py` -> `metadata.json`, `final_long.txt`, `shorts.json`, `final_S1..S3.txt`

## Voices
ElevenLabs web Text to Speech, Eleven v4, Ahmed's signed-in session, one voice per character.
Same voice ids as heat. ~3,800 credits used (2,948 estimated; the difference is retries).
22 clips came back as blob URLs that the page's CSP blocks reading, so they were captured through
the page's own audio output (MediaRecorder, opus 48k stereo) instead of the mp3 download; levels
match the rest.

## Outputs (local, not committed)
- `out/tour/main.mp4` 41,077,847 B archive master (1.2 Mbps)
- `out/tour/main_upload.mp4` 22,831,406 B upload copy, under the 25 MiB Studio input cap
- `out/tour/review_720p.mp4` 11,963,938 B review copy
- `out/tour/S1.mp4` 26.9 s, `S2.mp4` 40.9 s, `S3.mp4` 50.5 s
- Loudness -14 LUFS target, -17.8 dB mean, -0.8 dB peak on the master.

## Packaging
- Title: Croatia Has 4 Million People and 17 Million Tourists 😳 193 Countries Group Chat
- Description 3,858 chars with ar/es/fr/pt/hi blocks; chapters 0:00 / 0:14 / 0:42 / 1:11 / 1:40 /
  2:14 / 2:47 / 3:28 / 4:07 / 4:42 / 5:52; 15 tags; the winner is never named.
- Shorts: S1 no-data round, S2 Croatia vs India, S3 the Andorra bonus board.

## Status
Nothing uploaded or scheduled. Package sent for Ahmed's approval on 16 Dec 21:20 Cairo.
