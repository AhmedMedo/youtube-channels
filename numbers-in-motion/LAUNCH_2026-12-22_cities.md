# Smaller Than a City? You're OUT — build record (21 Dec 2026)

Episode for the Tue 22 Dec 2026 slot. First episode under the series name **Only 1 Survives**, with the new music
(`music_bed.py`), the dialogue rules (`DIALOGUE_RULES.md`) and the voice check (`voice_check.py`).

## Topic choice
- Ahmed turned down CO2, forests and density, and asked for something more fun, using vidIQ.
- vidIQ outliers (20 credits): a cities-vs-country video on Eight Billion Dots got 275.7K views, about 14x that channel's usual.
  Topic keywords are all under 750 searches a month; the search demand sits in the series name.
- Ahmed picked **cities vs countries** (21 Dec 11:47 UTC). No earlier cities episode exists.

## The game
- 193 countries. Every round a capital city joins the chat; any country with fewer people than that city is out.
- Rounds: Monaco (57,100) | Doha 2.19M | Riyadh 6.92M | London 10.42M | Moscow 14.52M | Cairo 25.57M | Tokyo 33.41M |
  Jakarta 41.91M | top 5 capitals together 167.7M | top 10 267.9M | top 20 377.3M | final: most people wins.
- Counts: 193 → 185 → 144 → 107 → 91 → 76 → 57 → 48 → 36 → 8 → 4 → 2 → 1.
- Near misses used in the script: Monaco (country, 38,367) is out to Monaco (city, 57,100) because the UN city figure is the
  whole urban area, which spills into France; Portugal out to London by 4,569; Rwanda in by 44,549; Australia beats Cairo by
  1.4M; Saudi Arabia and Peru 10,346 apart; Canada out to Jakarta by 1.79M; the USA short of the top 20 by 30.1M.
- Final: India 1,463,865,527 beats China 1,416,096,093 by 47,769,434 ("more than a whole Jakarta").
- Running gags: Egypt trusts Cairo ("She'd never hurt us") until Cairo's team kicks Egypt out in round 9
  ("Sorry habibi. It's just maths"); the capitals form their own group, **Capitals United 🏙️**, that grows each round;
  Washington: "I'm 3.3 million people. I can't help".
- Cities speak in a purple bubble with a 🏙️ avatar (`Chat.tsx`, `city: true`), all with the grump voice.

## Data
- Cities: UN World Urbanization Prospects 2025, File 20 "Capital Cities", mid-2025, thousands, Degree of Urbanisation
  definition. population.un.org is blocked for curl, so the workbook was read in the cloud browser through the Office online
  viewer; London 10,416.4 checked at zoom; the top 5 match the vicmike/city-timeline GitHub mirror.
- Countries: UN World Population Prospects 2024, mid-2025 population, from the OWID co2-data repo (population, year 2025):
  `data/chat_cities/wpp2024_pop2025.csv` (193 rows).
- Code: `cities_data.py` → `data/chat_cities/rounds.json`; `cities_script.py` → `script.json`.

## Episode
- 5:01.65 (301.65 s), 1920x1080, 30 fps. 80 beats, 67 voiced, Admin 23 lines (34%).
- First knockout at 12.15 s (the Monaco join is a fast 0.5 s system line); intro card stays up until the explain line ends (8.12 s).
- Cards: 0:08.6, 0:34.7, 0:52.2, 1:09.0, 1:28.5, 1:55.6, 2:21.1, 2:39.8, 3:07.8, 3:36.1, 3:56.3, final 4:18.5;
  final board 4:25, crown 4:41, outro 4:56.
- Voices: ElevenLabs connector, eleven_v4, one generation per beat, same cast voice ids as height; about 1,680 credits.
- Voice check (warn mode): 13.6 s of silence removed; accepted warnings o15 (slow, 4.0 s), o46, f1 (6.0 s, over 5 s), o51.
  Full list: `out/cities/voice_check.txt` (not committed; in the project folder).
- Render: `remotion_cities/` (copy of `remotion_height`, flags from `remotion_tour`), `--concurrency=3 --crf=20`, about
  10 minutes for the long on 4 CPUs. Mux with `loudnorm=I=-14:TP=-1.2`, AAC 192k: `cities_main.mp4` 41.8 MB.
- Shorts (1080x1920, 6M video, 160k AAC): S1 Egypt/Cairo 3:00-3:33 (33.5 s), S2 Portugal/London 1:07-1:46 (39.1 s),
  S3 Canada 2:20-3:00 (39.3 s). End banner: "FULL GAME on the channel ▶ / 193 countries · Only 1 Survives".

## Thumbnail and metadata
- `cities_thumb.py` → `out/cities/thumb.jpg`: "SMALLER THAN A CITY? OUT!", a purple skyline over Canada, Russia and Egypt,
  all crossed out, "Even Egypt lost to Cairo". The winner is not shown.
- `out/cities/meta.py [LONG_ID]` → `final_long.txt` (4,017 characters, en + ar/es/fr/pt/hi), `shorts.json`, `final_S1..S3.txt`.
  The finalists are never named in any text. Chapters start at 0:00 with round 1 and drop the 7 s outro, because YouTube
  ignores chapters when the first or last is under 10 s.

## Upload (Ahmed said "اه ارفع" 21 Dec 12:52 UTC, for long Tue 22 Dec 22:00 and Shorts 23-25 Dec 12:00 Cairo)
- Route: `vidiq_video_upload` with `localFile` (0 credits) gives a signed public URL; Windsor `youtube_upload_video`
  (account 180814) uploads it as private with `publish_at`. Category 27.
- Long `2ImwdG4qJIY` (https://youtu.be/2ImwdG4qJIY), "Smaller Than a City? You're OUT 🏙️ 193 Countries, Only 1 Survives",
  private, scheduled Tue 22 Dec 2026 22:00 Cairo. Windsor readback: private, 5:02, title right.
- **Windsor's free plan now allows 1 YouTube upload a day** (resets midnight Pacific, 10:00 Cairo). The three Shorts were
  refused on 21 Dec. Plan: upload each one the day before its slot (S1 on 22 Dec for 23 Dec 12:00, S2 on 23 Dec for
  24 Dec 12:00, S3 on 24 Dec for 25 Dec 12:00 Cairo). The 17:00 slots on 23-25 Dec already hold the height Shorts.

| Short | ID | Uploaded | Public (Cairo) | Title |
|---|---|---|---|---|
| S1 Egypt/Cairo | `5SrONeTSplE` | 25 Dec 2026 ~00:51 Cairo, from the channel session | Fri 25 Dec 2026 12:00 | Egypt Got Kicked Out by CAIRO 💔 #shorts |
| S2 Portugal/London | `sAUx7nLgPZU` | 25 Dec 2026, from the channel session | Sat 26 Dec 2026 12:00 (scheduled, private until then) | Portugal Lost to London by 4,569 People 😭 #shorts |
| S3 Canada | not uploaded | Mon 28 Dec after 10:00 Cairo | Mon 28 Dec 2026 12:00 (approved 25 Dec) | Canada Lost to ONE City 🍁 #shorts |

- S1 went up two days later than planned, so it is scheduled for 25 Dec 12:00 Cairo, not 23 Dec. Windsor's upload result:
  private, publish 2026-12-25 12:00 Cairo, category 27. Windsor readback 24 Dec 22:52 UTC: title right, private, 0:34.
- Thumbnail: set 21 Dec 16:10 UTC through Windsor `youtube_update_video_thumbnail` from this repo's raw link
  (commit db5424d, `out/cities/thumb.jpg`); Windsor confirmed. mcp.vidiq.com image upload is blocked from the build machine.
- Repo push needed write access for the session; Ahmed approved it 21 Dec 16:06 UTC.
- Still to do in Studio: playlist Only 1 Survives, AI use = Yes, end screen. Pinned comment drafts are in `metadata.json`
  (`pinned_long`) and `shorts.json`; each waits for Ahmed's yes.
