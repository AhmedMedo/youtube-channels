# No Beach? You're OUT: build record (25-26 Dec 2026)

Episode for the Sat 26 Dec 2026 slot, 22:00 Cairo. Second episode of **Only 1 Survives**. Ahmed picked the topic on 25 Dec 21:35 UTC
and approved the Remotion install and render on 25 Dec 21:54 UTC.

## The game
- 193 countries, one bar: length of coastline. Below the bar = out, exactly on the bar = stays.
- Bars: any beach | 100 | 500 | 1,000 | 2,500 | 5,000 | 7,000 | 10,000 | 15,000 | 20,000 | 40,000 km | final: longest wins.
- Counts: 193 → 150 → 136 → 93 → 74 → 43 → 23 → 18 → 12 → 9 → 7 → 3 → 1.
- Near misses: Kuwait 499 (1 km), Latvia 498, Algeria 998 (2 km), North Korea 2,495 (5 km), Egypt 2,450 (50 km), Argentina 4,989 (11 km),
  USA 19,924 (76 km). India is exactly 7,000 and stays.
- Final: Canada 202,080, Norway 83,281, Indonesia 54,716. Norway + Indonesia + Russia = 175,650, still 26,430 km short of Canada
  (more than Australia's 25,760).
- Running gags: the So Close 💔 group (Kuwait runs it, with tissues), Canada still counting its islands, Kazakhstan and the Caspian
  "Sea" (with the Caspian's 1,894 km it would still go out in round 5).

## Data
- CIA World Factbook, "Coastline" field, last edition. The CIA closed the Factbook on 4 Feb 2026, so the values come from the public-domain
  copy github.com/factbook/factbook.json → `data/chat_coast/factbook_coastline.csv` (text of the field kept next to each value).
- Compared with a second copy (citypopulation.de, Factbook of 2020): all the same except Australia, France, Malta and Morocco. Only Morocco
  would change round (2,945 km in the last edition, 1,835 km before), so it is never mentioned in the script.
- Norway: 25,148 km (mainland + fjords) + 58,133 km (islands) = 83,281 km, because every other country's figure includes its islands.
- India's own newer survey says 11,098 km. The description says that coastline numbers depend on how finely you measure.
- Code: `coast_data.py` → `rounds.json`; `coast_script.py` → `script.json`.

## Episode
- 4:21.9, 1920x1080, 30 fps. 71 beats, 68 voiced, Admin 25 lines (37%). First knockout at 11.4 s.
- Voices: ElevenLabs connector, eleven_v4, same cast ids as cities, about 1,510 credits. New way: one text list per voice wired into one
  speech node in a flow ("each" mode), so 68 lines take 8 runs instead of 68 calls. The status call gives at most 20 audio links per run;
  fetch the rest with `creative_get_generations`.
- Voice check (warn mode): four small warnings accepted (o7, o32, o42, f1; 0.1 to 0.3 s over).
- New visuals (`remotion_coast/`): the sea in the side panel rises with the bar, the bar in km sits in the header chip, the finalists' bars
  stay hidden until each one says its number, and a "together" row stacks Norway, Indonesia and Russia.
- Shorts: S1 Kuwait (rounds 3-4), S2 43 countries with no beach (round 1), S3 Egypt (round 5).

## Why the opening looks like this
- Cities retention on 25 Dec (Windsor, only about 12 viewers, so weak evidence): 83% → 50% around 0:18 and 50% → 33% around 0:48. This
  episode has quick jokes right after the first knockout and no explaining line there.

## Thumbnail and metadata
- `coast_thumb.py` → `out/coast/thumb.jpg`: "NO BEACH? OUT!", Switzerland in a swim ring, Egypt "50 km short!", USA "76 km short!".
- `out/coast/meta.py [LONG_ID]` → texts. The finalists are never named in any text.

## Upload (Ahmed approved this schedule, the thumbnail, the playlist and the repo update on 25 Dec 22:10 UTC)
Windsor allows one YouTube upload a day (resets 10:00 Cairo), so each file goes up on its own day, after 10:00.

| Video | File | ID | Upload day | Public (Cairo) |
|---|---|---|---|---|
| Long | `coastline_main.mp4` (36.5 MB) | not uploaded yet | Sat 26 Dec | Sat 26 Dec 2026 22:00 |
| S1 Kuwait | `short_1_kuwait.mp4` (38.7 s) | not uploaded yet | Sun 27 Dec | Sun 27 Dec 2026 17:00 |
| S3 Egypt | `short_2_egypt.mp4` (28.4 s) | not uploaded yet | Wed 30 Dec | Wed 30 Dec 2026 17:00 |
| S2 43 countries, no beach | `short_3_no_beach.mp4` (23.9 s) | not uploaded yet | Fri 1 Jan | Fri 1 Jan 2027 17:00 |

- Playlist: Last Country Standing. Pinned comment drafts are in `metadata.json` (`pinned_long`) and `shorts.json`; each waits for Ahmed's yes.
- Still to do in Studio: AI use = Yes, end screen.
- Rebuild note: copy `remotion_tour/public/flags_png` into `remotion_coast/public/` before rendering (not committed twice).
