# Most Visited? You're OUT — build record (16 Dec 2026)

Episode for the Thu 17 Dec 2026 22:00 Cairo slot. Group-chat format, same cast and pipeline as
the heat episode (`LAUNCH_2026-12-12_heat.md`).

## Episode
- 6:09.4 (369.41 s), 11,082 frames at 30 fps, 1920x1080.
- Cold open: North Korea refuses to give a number, Admin: "Then you don't count. Out." Rule card lands
  at 0:12. No welcome intro (Ahmed's note on the heat episode).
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
- `out/tour/main.mp4` 38,440,190 B archive master (1.2 Mbps)
- `out/tour/main_upload.mp4` ~24 MB upload copy, under the 25 MiB Studio input cap
- `out/tour/review_720p.mp4` 11,963,938 B review copy
- `out/tour/S1.mp4` 24.6 s, `S2.mp4` 37.2 s, `S3.mp4` 45.6 s
- Loudness -14 LUFS target, -17.8 dB mean, -0.8 dB peak on the master.

## Packaging
- Title: Croatia Has 4 Million People and 17 Million Tourists 😳 193 Countries Group Chat
- Description 3,858 chars with ar/es/fr/pt/hi blocks; chapters 0:00 / 0:12 / 0:37 / 1:03 / 1:29 /
  2:00 / 2:29 / 3:07 / 3:42 / 4:12 / 5:16; 15 tags; the winner is never named.
- Shorts: S1 no-data round, S2 Croatia vs India, S3 the Andorra bonus board.

## Status
Nothing uploaded or scheduled. Package sent for Ahmed's approval on 16 Dec 21:20 Cairo.

## Tightening pass (17 Dec 2026, 00:15 Cairo)
Ahmed watched the first cut and said it felt stretched. Measured against heat: heat ran 70 clips,
292.4 s of speech, mean clip 4.18 s, 390.5 s total (5.58 s per beat). The first cut here ran 66
clips, 322.0 s of speech, mean clip 4.88 s, 409.7 s total (6.21 s per beat) - so the lines themselves
were the main cause, not the gaps (heat's per-beat overhead was actually higher: 1.40 s vs 1.33 s).

Re-timed with no content change: clip silence pads 40/80 ms -> 15/45 ms, typing 0.5 -> 0.3 s, gaps
0.38/0.45 -> 0.24/0.28 s, voice offset 0.12 -> 0.08 s, card hold d+1.25 -> d+0.85 with tail 0.8 ->
0.4 s, sweep 1.65 -> 1.15 s, outro 7 -> 5.5 s. New duration 369.41 s (6:09.4). Cards land at
0:12, 0:37, 1:03, 1:29, 2:00, 2:29, 3:07, 3:42, 4:12; bonus board 5:16. Shorts re-cut from the new
timeline: 24.6 s, 37.2 s, 45.6 s.

## Studio upload and scheduling (17 Dec 2026, 11:47-12:01 Cairo)

Ahmed approved at 11:47 Cairo ("لو كده ارفع"). Everything below was done in YouTube Studio on the Numbers in Motion
channel `UCmjmg4INiD6fpx8z8Hkh-oA`. The browser session opened on the personal channel (Ahmed Alaa); the switch to
Numbers in Motion happened before any upload.

**Long** - `TlimD5jua5U` (https://youtu.be/TlimD5jua5U), source file `out/tour/main_upload.mp4` (22,340,182 B, 6:09.4).
- Scheduled Thu 17 Dec 2026 22:00 Cairo, time zone GMT+0200. Readback after reload: list row "Scheduled / Dec 17, 2026";
  Visibility panel "Schedule as public, Dec 17, 2026, 10:00 PM, GMT+0200".
- Title as in `metadata.json`. Description 3,858 characters (chapters + five translation blocks). All 15 tags, 252/500.
- Thumbnail `out/tour/thumb.jpg` uploaded (verified in the panel). Not made for kids, no age restriction, no paid
  promotion, AI use = Yes. Duration reads 6:10; SD+HD processed; checks complete, no issues.

**Shorts** - each with its own title, description (LINK_TO_LONG replaced by https://youtu.be/TlimD5jua5U), not for kids,
no paid promotion, AI use = Yes. Readback after reload: all three Scheduled with these dates; the schedule dialogs
named "5:00 PM".

| Short | ID | Public (Cairo) | Length | Title |
|---|---|---|---|---|
| S1 | `vDzlgjdPYXs` | Sun 20 Dec 2026 17:00 | 0:25 | 24 Countries Are OUT Before Round One 😳 #shorts |
| S2 | `egj5xZ8TD9k` | Mon 21 Dec 2026 17:00 | 0:38 | Croatia Out. India Stays. By 400,000 Tourists 😭 #shorts |
| S3 | `hPSUWOEYfp4` | Tue 22 Dec 2026 17:00 | 0:46 | 37 Tourists for Every Single Resident 🤯 #shorts |

Pinned comments: NOT posted. Each Short's pin text still needs Ahmed's approval.

## Pinned comments (approved by Ahmed 17 Dec 2026 12:05 Cairo: "موافق")

Post each one word for word, on its own video, only after that video is public. Then pin it and confirm the watch
page shows "Pinned by @NumbersInMotionTV". Do not reword, reorder, shorten or add anything.

**Long `TlimD5jua5U`** (public 17 Dec 2026 22:00 Cairo):
```
24 countries never sent their tourist numbers, so they were out before round one. Fair, or a second chance? 👀
🌍 Subscribe for the next group chat: 193 countries, eight rules, one winner.
```

**S1 `vDzlgjdPYXs`** (public 20 Dec 2026 17:00 Cairo):
```
Does YOUR country even publish tourist numbers? 👀
🌍 Subscribe and watch the full game (193 countries → 1) on the channel!
```

**S2 `egj5xZ8TD9k`** (public 21 Dec 2026 17:00 Cairo):
```
Croatia: 4M people, 17M tourists. India: 1.4B people, 17.7M tourists. Fair? 😭
🌍 Subscribe and watch the full game (193 countries → 1) on the channel!
```

**S3 `hPSUWOEYfp4`** (public 22 Dec 2026 17:00 Cairo):
```
Would you live somewhere with 37 tourists per resident? 🤯
🌍 Subscribe and watch the full game (193 countries → 1) on the channel!
```

Posting method is the heat one: `LAUNCH_2026-12-12_heat.md`, comments posted as @NumbersInMotionTV from the watch
page, then pinned, then the page reloaded to confirm the "Pinned by" label. Nothing is posted while a video is still
scheduled or private.

## Pins posted

- Long `TlimD5jua5U`: posted and pinned 17 Dec 2026 22:13 Cairo as @NumbersInMotionTV, verified after reload ("Pinned by @NumbersInMotionTV"). Text: the two approved lines, unchanged.
  Note: the first attempt at 17:19 on the earlier Short went out under the personal channel @ahmedalaa5770 because the account menu read "Numbers in Motion" while the posting identity was still the personal channel. Deleted within a minute; every pin since switches through youtube.com/channel_switcher and checks the author name after posting.
- S1 `vDzlgjdPYXs`: posted and pinned 20 Dec 2026 17:09 Cairo as @NumbersInMotionTV, verified after reload ("Pinned by @NumbersInMotionTV"). Text: the two approved lines, unchanged.
- S2 `egj5xZ8TD9k`: posted and pinned 21 Dec 2026 17:11 Cairo as @NumbersInMotionTV, verified after reload ("Pinned by @NumbersInMotionTV"). Text: the two approved lines, unchanged.
- S3 `hPSUWOEYfp4`: posted and pinned 22 Dec 2026 17:17 Cairo as @NumbersInMotionTV, verified after reload ("Pinned by @NumbersInMotionTV"). Text: the two approved lines, unchanged. All four approved pins for this episode are now live.
