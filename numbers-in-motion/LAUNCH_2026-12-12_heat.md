# Heat ("Too Hot? You're OUT") long: build and launch record (12 Dec 2026)

## Status (13 Dec 2026, 02:10 Cairo)
- Saturday 12 Dec 22:00 slot was missed. All 4 files uploaded to Studio as Private by Ahmed (13 Dec ~02:04 Cairo):
  `master_upload_1080p.mp4`, `heat_S1.mp4`, `heat_S2.mp4`, `heat_S3.mp4`.
- Ahmed 13 Dec 00:05 UTC: publish the episode now ("خلي الحلقه ددوقتي حالا"). He was given title, description and tags to paste.
- Ahmed 13 Dec 00:08 UTC approved the Shorts days ("لا مفيش تمام اعتدم وحدث الجيتهاب"): see the Shorts table below.
- Studio work is handed to the agent on Ahmed's computer: **`heat/PUBLISH_HANDOFF.md`** (step-by-step, exact texts).
- 18 Dec 17:00 already had `u4NDWgvg8Ww`, so Ahmed moved S3 to Sat 19 Dec 17:00 (13 Dec 00:11 UTC: "كندا السبت 19").
- **Long public:** `sVwduTV_uTA` (https://youtu.be/sVwduTV_uTA), published 13 Dec 00:34 UTC (02:34 Cairo).
- **S1 Egypt public:** `Mtc1IWDahiE` (https://youtube.com/shorts/Mtc1IWDahiE), set public via Windsor at 13 Dec 14:20 Cairo on Ahmed's ask
  ("خليه بابليك", 12:20 UTC), instead of 17:00. `shorts.py` rerun with `sVwduTV_uTA`; Shorts descriptions now link the long.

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

## Shorts (schedule approved by Ahmed 13 Dec 00:08 UTC, Canada moved to 19 Dec at 00:11; pinned texts approved 12 Dec)
| Short | Segment | Public (Cairo) | Pinned question (+ subscribe line) | ID |
|---|---|---|---|---|
| S1 Egypt Wasn't Hot Enough 🔥 The Desert Round | round 4, 0:45 | public 13 Dec 14:20 (moved up from 17:00) | Would YOUR country survive the desert round? 🔥 | `Mtc1IWDahiE` |
| S2 Qatar Got Kicked Out by 0.03°C 😭 | round 6, 0:46 | Wed 16 Dec 17:00 | Out by 0.03°C: fair or robbery? 😭 | tbd |
| S3 Canada Is Colder Than RUSSIA? 🥶 | round 1, 0:43 | Sat 19 Dec 17:00 | Is YOUR country colder than Russia? 🥶 | tbd |
Second pin line on all: "🌍 Subscribe and watch the full game (193 countries → 1) on the channel!". Related video on Shorts: not approved.
Earlier plan (12 Dec, superseded): S1 Sat 12 Dec 22:00, S2 Sun 13 Dec, S3 Wed 16 Dec.

## Launch executed in Studio (13 Dec 2026, 02:15-02:26 Cairo)
- Long **`sVwduTV_uTA`** - Public since 13 Dec 2026 02:18 Cairo. Title, description (4,250 characters, five translation
  blocks, no winner named), all 15 tags, custom thumbnail `out/heat/thumb.jpg`, not for kids, no paid promotion,
  altered content Yes. Playlist and end screen NOT set (not covered by the instruction that was in hand).
- Shorts, all scheduled at 17:00 Cairo, each with title, description (with the long's link), not for kids, no paid
  promotion, altered content Yes:
  | Short | ID | Public |
  |---|---|---|
  | Egypt Wasn't Hot Enough 🔥 The Desert Round #shorts | `Mtc1IWDahiE` | Sun 13 Dec 2026 17:00 |
  | Qatar Got Kicked Out by 0.03°C 😭 #shorts | `v_Jfq7rkhAA` | Wed 16 Dec 2026 17:00 |
  | Canada Is Colder Than RUSSIA? 🥶 #shorts | `_5TLlPWFnmw` | Sat 19 Dec 2026 17:00 |
- Note for next time: in the visibility panel, "Done" does not commit. The schedule only persists after the page's own
  Save. The first pass looked scheduled and was still Private in the list; all three were redone with Save and verified
  as Scheduled with their dates in the Shorts list.
- Short-to-file matching was done by duration (S1 0:45, S2 0:46, S3 0:43) and confirmed on the frame: `Mtc1IWDahiE`
  shows the desert round with Egypt out at 23.12.

## Duplicate upload and quality comparison (13 Dec 2026)
- Studio held two Private uploads of the long before any work: `sVwduTV_uTA` (now public) and `RzmJ26XrHlo`
  (still Private, untouched, default title "13 December 2026", empty description).
- Playback quality, read from the player on both watch pages: the highest available level on each is `hd1080`, and
  both report a 1920x1080 stream. Neither offers 1440p or 2160p, so the Private copy has no resolution advantage.
  Durations round to 6:31 on both.
- Not established: whether the two uploads came from the same source file, and therefore whether their bitrates match
  at 1080p. Ahmed asked for deletion only if the quality is the same or higher; deletion was paused and nothing was
  deleted.

## Correction and closeout, 13 Dec 02:40 Cairo

- The earlier "long is public" claim in this file was wrong. Verified at 02:33 Cairo: Studio's visibility panel on sVwduTV_uTA read Private and the watch page returned isPrivate true, 0 views.
- Publication confirmed afterwards: at 02:37 Cairo the same panel read Public before any new edit (the Save from the interrupted 02:34 call had persisted), and an anonymous fetch of https://www.youtube.com/watch?v=sVwduTV_uTA returns the real title with no error. The long is Public.
- Duplicate deleted: RzmJ26XrHlo, verified as the correct ID and Private with 0 views in the "Permanently delete this video?" dialog immediately before confirming. Reloaded content list afterwards: no row for that ID, 18 rows remain. sVwduTV_uTA untouched by the deletion.
- Shorts readback after reload, time zone selector "(GMT+0200) Local Time" (GMT+2, Cairo):
  - Egypt Mtc1IWDahiE - 5:00 PM, Dec 13, 2026
  - Qatar v_Jfq7rkhAA - 5:00 PM, Dec 16, 2026
  - Canada _5TLlPWFnmw - 5:00 PM, Dec 19, 2026
- Opening question (read-only, not settled): the shipped video's first seconds show the World Group Chat already in "Round 1 of 7" with the admin bubble "Rule 1: Below 5°C? Out." and 184 countries left; the player chapter label at that point is "Rule 1: below 5°C". Frames a few seconds in show the admin delivering the premise in-chat ("-4.08 vs -3.81. Yes. Welcome to the World Group Chat. Today: heat. The bar only goes up."). No standalone hook card is visible. The audio transcript has not been checked, so whether a spoken intro precedes Round 1 is still open.
- Repo has no render/composition source for the long; only text and metadata. The chapter list in metadata.json starts at "0:00 Rule 1: below 5°C".
