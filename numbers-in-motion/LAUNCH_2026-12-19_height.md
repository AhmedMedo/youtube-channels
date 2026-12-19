# Too Short? You're OUT — build record (19 Dec 2026)

Episode for the Sat 19 Dec 2026 slot. Group-chat format, same cast, voice ids and pipeline as the tourism episode
(`LAUNCH_2026-12-16_tourism.md`). Ahmed asked for it to be funnier and a bit different.

## What's new in this episode
- **The Admin's height** is a running mystery: the Netherlands keeps asking "how tall are YOU?", the Admin dodges
  ("Irrelevant", "Tall enough to run this chat", "Admins sit"). After the final he admits 163 cm (he'd have been out in
  round 4), leaves the group, joins Short Kings, and the Netherlands becomes the admin.
- **Short Kings 👑**: eliminated countries start their own group (system messages + phone notifications with a 👑 icon),
  which grows every round until it is bigger than the main chat.
- **Tone**: the Admin is no longer flat deadpan; he gets touchier as the game goes on (v4 tags [firm], [defensive], [annoyed], [embarrassed]).
- 13 Dec rule kept: one Admin explain line (0:00.6-0:09.7) under the intro card, which now stays up until that line ends
  (`introEnd` in timeline.json); the first rule card lands at 0:18.

## Episode
- 6:09.8 (369.78 s), 11,093 frames at 30 fps, 1920x1080. 82 beats, 75 voiced.
- Rounds (average of men and women, cm): no data (4 out) | <158 (9) | <162 (41) | <165 (52) | <168 (34) | <171 (22) |
  <174 (25) | <175.5 (4) | final Netherlands 175.63 vs Latvia 175.61 (0.17 mm).
- Near misses used in the script: Egypt 162.005 survives rule 3 by 0.05 mm; Portugal 167.99 out by 0.1 mm;
  Poland 170.96 beats the UK 170.95 by 0.1 mm; Canada 171.001 survives rule 6 by 0.01 mm; Qatar and Jordan both 164.93.
- Cards: 0:17, 0:45, 1:14, 1:59, 2:40, 3:16, 3:55, 4:32, final 4:53; the Admin reveal 5:35.
- Final board shows the six who entered rule 8 on a zoomed scale (173-176 cm) with the 175.5 line.

## Data
- NCD Risk Factor Collaboration (NCD-RisC), "A century of trends in adult human height", eLife 2016: mean height at age
  18 of people born in 1996, men and women. Score = average of the two.
- ncdrisc.org and ourworldindata.org are blocked from the build machine, so the NCD-RisC country file was taken from a
  GitHub mirror (oxpeter/library_bioinformatics_service, `NCD_RisC_height_1996.csv`) and spot-checked against the paper's
  headline values (Dutch men 182.5, Latvian women 169.8, Guatemalan women 149.4, Timor-Leste men 159.8).
- No estimate for 4 UN members: Liechtenstein, Monaco, San Marino, South Sudan (round 1).
- Sub-millimetre gaps are far inside the study's uncertainty; the description and the Admin's final line say so.

## Files
- `height_data.py` -> `data/chat_height/rounds.json` (+ `ncdrisc_height_1996.csv`)
- `height_script.py` -> `data/chat_height/script.json`
- `data/chat_height/vo/<beat>.mp3` — 75 clips
- `height_timeline.py` -> `remotion_height/public/timeline.json`, `out/height/audio_master.wav` (music bed reused from `data/chat_tour/music.mp3`)
- `remotion_height/` — copy of `remotion_tour/` with cm units, zoomed final board (`lo`/`hi`), crown card text,
  intro card held to `introEnd`, notification icon 👑 "New message". Main + S1/S2/S3.
- `height_thumb.py` -> `out/height/thumb.jpg` (Egypt, USA, Japan under a 175.5 cm bar, all crossed out; no winner)
- `out/height/meta.py` -> `metadata.json`, `final_long.txt`, `shorts.json`, `final_S1..S3.txt`

## Voices
For the first time through the ElevenLabs connector (creative_generate_speech, model eleven_v4, one generation per
beat, same voice ids as heat/tourism) instead of the web page in Chrome. Flow `7r7xPwwF7PoFRh5SBRLp`. About 2,200
credits for 75 clips (MCP price). Files downloaded from the signed preview URLs.

## Outputs (local, not committed)
- `out/height/height_main.mp4` 44,346,763 B archive master
- `out/height/master_upload_1080p.mp4` 24,511,539 B upload copy (2-pass 380 kbps video + 128k AAC), under the 25 MiB cap
- Shorts `height_S1.mp4` 38.9 s (Egypt, 1:35-2:14), `height_S2.mp4` 39.6 s (round 6, Canada), `height_S3.mp4` 35.8 s
  (round 7, Australia/Germany). 6M video, 160k AAC. The Admin reveal is not a Short because it shows the winner.
- Render: 4 cores, about 11 minutes for the long, about 1 minute per Short.

## Packaging
- Title: Too Short? You're OUT 📏 193 Countries Group Chat (Ahmed's pick after a vidIQ check: 94; Egypt title 91;
  first draft "The Tallest Country Won by 0.17 mm 😳" 86). The translated titles inside the description still carry the
  first draft's wording, as Ahmed approved the description.
- Description 3,890 chars with ar/es/fr/pt/hi blocks; 11 chapters; 15 tags; winner never named.

## Upload and publish (19 Dec 2026)
- GitHub releases are refused from the build session, and Windsor's upload needs a public video URL, so Ahmed uploaded the
  long and the 3 Shorts to Studio as Private himself (22:57-23:00 Cairo). Everything after that went through Windsor
  (account 180814): title, description, tags, thumbnail from this repo's raw link (commit d236a0c), privacy, schedule.
- Long `bnT6l1aivmQ` (https://youtu.be/bnT6l1aivmQ), 6:10, public 19 Dec 2026 ~23:05 Cairo. Readback via Windsor: title
  and privacy public confirmed.

| Short | ID | Public (Cairo) | Title |
|---|---|---|---|
| S1 Egypt | `DmRqIRGU03Q` | Wed 23 Dec 2026 17:00 | Egypt Survived by 0.05 mm… Then Round 4 Came 😭 #shorts |
| S2 Canada | `08ILUKP20RE` | Thu 24 Dec 2026 17:00 | Canada Stayed In by 0.01 mm 🍁 #shorts |
| S3 Australia | `Nezd0XE0iqM` | Fri 25 Dec 2026 17:00 | "Upside Down, We're Taller!" 🦘 #shorts |

- Not done through Windsor (Studio only): playlist Last Country Standing, AI use = Yes, made-for-kids check, end screen.
- Long pinned comment: Ahmed approved `pinned_long` and posted it himself as @NumbersInMotionTV (19 Dec 2026 23:06 Cairo,
  comment `UgwlxzrVW3nKXIhxyy94AaABAg`). A first try landed on the tourism long by mistake; he removed it. Windsor readback:
  the comment is on `bnT6l1aivmQ` and not on the tourism long `TlimD5jua5U`. Whether it is pinned can't be read
  through Windsor, so check the watch page for "Pinned by".
- Shorts pinned comments: drafts in `shorts.json`, not posted; each goes up after its Short is public, once Ahmed approves the text.
