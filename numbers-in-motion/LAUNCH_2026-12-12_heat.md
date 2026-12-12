# Heat ("Too Hot? You're OUT") long: build and launch record (12 Dec 2026)

## Status (12 Dec 2026, 16:50 Cairo)
- Built and approved: Ahmed approved upload, a 22:00 Cairo schedule tonight, the pinned comment and this repo save
  (12 Dec 14:29 UTC: "ال ٣ حاجات تمام / وارفع الفيديو وجدولو ١٠ بليل وجهز الشورتات").
- Upload: waiting on Ahmed to drag the file into Studio (Chrome not connected; the files are over the 3.8 MB browser limit).
- Scheduling waits on Ahmed's yes to the exact title, description and tags shown to him in chat.
- Shorts: built, proposed days and pinned comments waiting on his yes. Nothing uploaded yet.
- Video IDs: to be added here once uploaded.

## Episode
- Format: World Group Chat, 193 UN members, a temperature bar that rises each round. 8 rounds + bonus "record holders" twist.
- Ending A (Ahmed's pick): Burkina Faso keeps the crown, "one day in 1913 against every day of the year".
- Data: World Bank CCKP, CRU average annual mean temperature 1991–2020 (`data/chat_heat/cckp_tas_1991_2020.csv`);
  records from the WMO Weather and Climate Extremes Archive. Final: Burkina Faso 29.30 vs Mali 29.22 (0.08°C).
- Rounds: <5 (−9, 184 left), <10 (−25, 159), <16 (−31, 128), <24 desert (−40, 88), <26.5 (−43, 45), top 10 (−35, 10),
  <29 (−8, 2), final. Qatar 11th at 28.04 vs Benin 10th at 28.07.
- Duration 6:30 (390.5 s), 76 beats, 70 ElevenLabs clips (same cast as rich/life). Loudness −14.6 LUFS, TP −1.5.

## Files
- `heat_data.py` → `data/chat_heat/rounds.json`; `data/chat_heat/script.json`; `heat_timeline.py` → `remotion_heat/public/timeline.json` + audio mix.
- `remotion_heat/` (Main 1920x1080; S1/S2/S3 1080x1920, same component with layout 'V', hook card, "FULL GAME" banner in the last 4.5 s).
- `heat_thumb.py` → `out/heat/thumb.jpg` (Saudi sweating, Egypt, Canada frozen, all crossed out; no winner).
- `out/heat/metadata.json` (title, alternates, description, tags, translations), `final_long.txt` (4,245 chars with ar/es/fr/pt/hi),
  `shorts.json` + `final_S1..S3.txt`. `meta.py` / `shorts.py LONG_ID` rebuild them (rerun `shorts.py` with the long's ID).
- Local exports (not committed): `heat_main.mp4` 45.1 MB archive, `master_upload_1080p.mp4` 25,507,910 B (under the 25 MiB cap),
  `heat_review_720p.mp4`, `heat_S1/S2/S3.mp4` (6M, AAC 160k, −14.1 LUFS).

## Long metadata
- Title: **Saudi Arabia and Egypt Weren't Hot Enough 🔥 193 Countries Group Chat**
- Description: does not name the winner ("the final comes down to 0.08°C"), AI-voice line, sources, chapters
  0:00 / 0:43 / 1:31 / 2:14 / 2:59 / 3:36 / 4:22 / 4:51 / 5:23 / 6:23.
- Settings: playlist Last Country Standing, not for kids, no paid promotion, AI field Yes, end screen last 10 s → `438hImH3Nq0` + Subscribe.
- Pinned comment (approved by Ahmed 12 Dec), post only after it is public, two lines:
```
Hot every day, or the hottest day ever: which one should win? 🔥
🌍 Subscribe and watch the full game (193 countries → 1) on the channel!
```

## Shorts (proposed 12 Dec, waiting on Ahmed's yes)
| Short | Segment | Proposed public | Draft pinned question |
|---|---|---|---|
| S1 Egypt Wasn't Hot Enough 🔥 The Desert Round | round 4, 0:45 | Sat 12 Dec 22:00 (same day as the long; 12 Dec also has `ozv8Z4KfT08` at 17:00) | Would YOUR country survive the desert round? 🔥 |
| S2 Qatar Got Kicked Out by 0.03°C 😭 | round 6, 0:46 | Sun 13 Dec 17:00 | Out by 0.03°C: fair or robbery? 😭 |
| S3 Canada Is Colder Than RUSSIA? 🥶 | round 1, 0:43 | Wed 16 Dec 17:00 | Is YOUR country colder than Russia? 🥶 |
Taken Shorts days when proposed: 9, 10, 11, 12, 14, 15, 17, 18 Dec. Free: 13, 16, 19 Dec.
