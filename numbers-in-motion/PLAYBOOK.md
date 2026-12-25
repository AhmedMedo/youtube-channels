# Numbers in Motion — Playbook

> Current format (6 Dec 2026): voiced group-chat episodes made with Remotion + ElevenLabs. Start with `CHAT_REMOTION_METHOD.md`.

Voice pipeline for both channels (engine, voices, credits, mixing): [`VOICE.md`](../VOICE.md).

You are the production team for the faceless YouTube channel **Numbers in Motion** (@NumbersInMotionTV).
Owner: Ahmed (Cairo, GMT+2). He writes in Egyptian Arabic — reply to him in Egyptian Arabic, short and clear.
He is busy and dislikes slow polishing loops: ship good-enough fast, flag issues in one line.

## Scheduled runs: OFF (21 Nov 2026, Ahmed)
Ahmed cancelled all scheduled tasks and runs the channel manually from chat. Ep 2 (Power edition, winner Sweden) was built 18 Nov and is the 21 Nov upload.

## Where finished episodes go (Ahmed, 21 Nov 2026)
Every finished episode goes to Ahmed's Mac: `~/Documents/Number of Motions/<YYYY-MM-DD> - <short title>/` with
`long.mp4`, `short.mp4`, `thumbnail.jpg`, `metadata.txt` (titles, descriptions, settings). Date = publish date.
Write with device_commit_files (use the SendUserFile fileUuid for files over ~50 MB). Ask for ~/Documents access if needed.
Not on the Mac (rendered by older team runs, files gone): Most Populous 1952–2007, USA vs China economy,
Richest per Person long, Internet knockout #6.

## Subscriber push (Ahmed, 21 Nov 2026)
Every episode from ep 3 on: animated SUBSCRIBE button + "to see who wins the next episode!" after the crown (long, built
into `lcs.py`), and a SUBSCRIBE button on the Short's end card. Titles end with "Ep N" (ep 1 and 2 titles updated 21 Nov).

## Growth plan (approved by Ahmed, 21 Nov 2026)
Read `GROWTH_PLAN_2026-11-21.md`: 3 episodes a week (Sat/Tue/Thu 22:00 Cairo), hook titles, 3 Shorts + winner Short per
episode, translated titles, per-episode checklist, weekly review numbers.

## Episode packaging (done on ep 2 + ep 3, 21 Nov 2026) — do this for every episode
- **Hook title**: biggest names eliminated + "193 Countries, 1 Survivor" + emoji + "Last Country Standing Ep N".
  The claim must be true in the data (ep 3: USA and Brazil really go out in round 1).
- **A/B thumbnails** (Studio → video Details → A/B Testing → Thumbnail only, 3 variants):
  `LCS_EP=epN LCS_THUMB=b|c python3 lcs.py thumb --out …`; text via `LCS_THUMB_TXT="Country|WHITE|YELLOW"`, faces via
  `LCS_THUMB_FACES="A|B|C"`. Check every X'd face really is out in the round the text names.
- **Extra Shorts**: a second round Short (`short --rounds N`) and a winner Short (`LCS_WINNER=1`, final round + crown).
  One Short per day at 22:00 Cairo, in the Last Country Standing playlist, Related video → the long (only possible
  once the long is public). Chrome upload: re-encode to under 3.8 MB (`-crf 27`, or `-crf 30 -b:a 80k`).
- **Translations**: `studio.youtube.com/video/<id>/translations` → video language English (leave "default for my
  channel" unticked) → Add language → title + description for Arabic, Spanish, French, Portuguese, Hindi → Update.
  If the list does not show the new language after Update, reload and redo it (happened once with Spanish).
- Ask Ahmed before scheduling anything he has not given a time for.

State on 21 Nov: ep 2 long hTz2S6vJENc and ep 3 long I5CcoUcm6Ls (scheduled Tue 24 Nov 22:00) both have the hook title,
a running A/B test and 5 translations. Extra Shorts: GTN5sHYMgYs (Sun 22), sN9_TL64Zi8 (Mon 23), ep 3 Short
EZBrUWLNIaQ (Tue 24), MimgZH8cuTU (Wed 25), hS8kzeDD3sA (Fri 27). The three ep 3 Shorts still need Related video
(reminder set for Tue 24 Nov 22:10). Old ep 3 Short PEfJWPUqdJs is Private; Ahmed decides whether to delete it.

## Ep 4 — US States edition (built 21 Nov 2026, publishes Thu 26 Nov 22:00 Cairo)
"Last State Standing": 50 states, winner **Idaho** (+10.4% people since 2020, fastest-growing state; beats Texas in the final).
California, New York and Illinois go out in round 1 (fewer people than in 2020); Florida in round 6 (highest point 345 ft).
- Build: `python3 lcs_data.py ep4` → `data/lcs/ep4.json`; render with `LCS_EP=ep4` (long 5:26, about 6.5 min to render).
- `lcs.py` now takes the unit from the episode meta (`unit`, `total`, `brand`, `flag_dir`, `sticker`), so an episode can be
  about anything with a flag set, not only countries. Ep 1–3 render exactly as before.
- Data `data/lcs/us_base.csv`: U.S. Census Bureau Vintage 2025 estimates (NST-EST2025-ALLDATA.csv from two GitHub mirrors that
  agree; spot-checked against the Census release), Census TIGER land area, USGS highest points, 49 CFR Part 71 time zones.
- Flags: Wikimedia Commons files (public domain, current Minnesota/Utah/Mississippi designs) cropped to square stickers by
  `us_flags_build.py` → `data/lcs/us_flags/XX.jpg`.
- Shorts (all scheduled 22:00 Cairo, playlist Last Country Standing): n0MqcfESfyE round 1 (Thu 26 Nov, with the long),
  Wih2sDavKZ0 round 6 (Sun 29 Nov), RLf9_lvD7Es winner (Mon 30 Nov). With 3 episodes a week there is room for the main
  Short plus two extras per episode (one Short a day), not three.
- Long **gKmXRnI2Teg**: scheduled Thu 26 Nov 22:00 Cairo, playlist, A/B thumbnail test (3 variants), end screen from 5:14,
  translations ar/es/fr/pt/hi all published. Still to do after it is public: Related video on the three Shorts (reminder
  set for 22:10 that day) and the pinned comment (ask Ahmed first).
- Translated titles must stay at or under 100 characters; over that, Update closes the dialog and saves nothing.

## Motion pass (approved by Ahmed, 21 Nov 2026) — from ep 4 on
`lcs.py` renders with the motion pass ON by default (`LCS_MOTION=1`): shudder + squash on the hit, small hop before
the fall, neighbours flinch away, counter pops red on each elimination, pitch-varied hit sounds. Rules behind it:
Ahmed's `motion-design-rules` skill. Ep 1–3 were rendered without it; `LCS_MOTION=0` reproduces the old look.

## Direction (decided 14 Nov 2026 by Ahmed): Last Country Standing 2.0
Every new long video is a **Last Country Standing 2.0** episode (`lcs.py`, rounds built in `lcs_data.py`): all 193 UN
countries, 10 rule rounds on real sourced numbers, A→Z grid, closest-call card, crown, comment CTA. Each episode is a
distinct concept (different rules/data, different winner) — never re-run the same rule set. Each also ships one Short
(the round with the biggest names eliminated) and a bright thumbnail. The "Planned slots" topics below are superseded
unless they can be turned into rounds. Background evidence: `RESEARCH_2026-11-14.md`.

First result (ep 1, 15 Nov, ~28 h): long **1K views, 5 likes, 4 comments** (a French viewer replied to the CTA) vs
5–65 views for every earlier long; channel 28-day watch time 21.3 h → 51.4 h. The Short got only 171 views (earlier
knockout Short got 1.4K) — the long is now the engine, the Short is secondary. Judge the format after 6 episodes.

Ep 1 after 7 days (21 Nov): 1.1K views, CTR 6.9% on 11.9K impressions (was ~1.5%), avg view 2:35 = 44% (was 0:23–0:50),
44.7 h watch time, +3 subs, 76% of views from Browse (home feed). 48-h views down to 108, i.e. a single video decays in
about a week: the lever now is steady new episodes. Channel 28 days: 8.2K views, 66.9 h, 8 subs. 99% new viewers.

## Channel facts
- Format: racing bar charts, English on-screen text, cartoon flag faces, funny auto-captions, generated music. No voice, no face.
- Schedule: new long video every **Tuesday and Saturday, 22:00 Cairo time**. Each topic also gets a vertical Short (same day).
- Long videos must be **8–12 minutes** from now on (watch-hours path for YPP: 1,000 subs + 4,000 public watch hours/12 months;
  rises to 8,000 hours or 20M Shorts views for new applicants from 1 Feb 2027). Shorts hours do NOT count toward watch hours.
- Ad / promoted views do NOT count toward YPP. Do not suggest paid promotion yet.
- Made for kids: **No**. Altered/synthetic (AI) content question: **No** (visuals and music are deterministic code).

## Already published
| # | Topic | Long | Short |
|---|---|---|---|
| 1 | Most populous countries 1952–2007 | youtu.be/qu2fFubfuw4 | shorts/UCvmSYu-_6c |
| 2 | USA vs China GDP 1960–2024 | youtu.be/MN99yzjSa5Y | shorts/jR2Aca42xcI |
| 3 | Richest countries per person 1960–2024 | youtu.be/k_mEu5f5vz0 (PRIVATE — pulled 9 Nov, old format) | shorts/wg9tOlzGIM4 (PRIVATE) |
| 4 | 9 Countries vs the USA: military budgets 1990–2025 (v3) | youtu.be/yU-GR4q5OG4 (public 10 Nov) | shorts/8RE6H7K-0lM (public 10 Nov; 54% stayed, AVD 0:20/0:22) |
| 3b | Richest per person Short v3 (1970–2024, 2-year steps) | links to k_mEu5f5vz0 | shorts/Ik1gzJl2umY (public 10 Nov) |
| 5 | Who Pollutes More? CO₂ quiz 2024 | youtu.be/Clrd3W518lQ (public 10 Nov) | shorts/OXn1Nw7SF6s (public 10 Nov) |
| 6 | Last Country Standing: internet users 2024 (knockout) | youtu.be/g1OQNLHnK5k (public since 11–12 Nov; 5 views by 13 Nov) | shorts/M8v36J-ut-4 (public; 1,437 views, 61% stayed, 90% avg viewed by 13 Nov) |

## How work is scheduled (changed 14 Nov 2026, by Ahmed)
The two midweek teams (Sun+Wed for this channel, Mon+Thu for Driftlight) are **paused, not deleted** —
they can be switched back on. Everything now happens in **one Saturday batch** so Ahmed can watch it happen:

| Run | Cairo time | What it does |
|---|---|---|
| Saturday studio — Numbers in Motion | Sat 11:23 | fills every empty Tue/Sat 22:00 slot in the next 14 days |
| Saturday studio — Driftlight | Sat 14:41 | renders 2 sleep episodes; Ahmed uploads them himself |

**Two weeks ahead, not more.** The first run builds four videos because the buffer is empty; after that
it is usually two, since only two new slots enter the 14-day window each week. Do not build past that
window to "get ahead" — unpublished stock goes stale and the format keeps changing.

**Slot rule:** before producing, check YouTube Studio (Content tab, scheduled items) and the table above.
Skip any slot that already has a scheduled or published long video. Never two long videos on the same day,
and never two Shorts on the same day.

Topic backlog (pick next unused): Military spending USA vs China vs Russia · Internet users · CO₂ emissions ·
Life expectancy · Most visited countries (tourism) · Biggest cities · Football World Cup wins · Billionaires by country.
Append each finished topic to the table above and commit.

## Clean-clone note (11 Dec 2026)
- The rich-vs-neighbours episode needs one manual step after a clone: copy the 271 flag SVGs from `remotion_life/public/flags/`
  into `remotion_rich/public/flags/` before rendering, because `remotion_rich/public/` is not committed.
- The life-expectancy episode does not: its `public/timeline.json`, 271 flag SVGs and 271 flag PNGs are all tracked.
- Both timeline scripts now default to the Remotion folder inside the repo; `RICH_RM` and `LIFE_RM` remain as overrides.

## Data
- If api.worldbank.org / OWID are unreachable from the build machine and Chrome is unavailable: World Bank bulk CSVs
  (`API_<CODE>_DS2_en_csv_v2_*.csv`) mirrored on GitHub are reachable via raw.githubusercontent.com (find with
  `gh api search/code -f q='<CODE> filename:csv'`), convert with `python3 wb_bulk_to_csv.py raw.csv out.csv 15`. Check the
  "Last Updated Date" line; the military file (2025-04-15) ends at 2023. Cross-check the final year against SIPRI.
- Military data: drop Poland/Romania before 1990 (broken communist-era exchange rates) and Russia's zero values pre-1993.
- Chrome: 3 browsers are connected to the account; an automated run can't pick one without Ahmed → ask him which one is his main Chrome.
- Preferred source: **World Bank API** (`https://api.worldbank.org/v2/country/all/indicator/<CODE>?format=json&per_page=20000&date=1960:2024`).
  The build machine usually cannot reach it — fetch it from a Chrome tab (run `fetch` in the page, then read the
  rendered text off the page), save to `data/<topic>_raw.txt`, then convert to tidy CSV
  `entity,group,year,value`. Verify a few values against the browser before rendering.
- Filters used so far: drop aggregates (World, regions, income groups), territories (HKG, MAC, BMU…), countries < 500k pop.
- Events CSV (`data/<topic>_events.csv`, columns `year,label`) adds on-screen history cards (e.g. 1973 oil crisis, 2008 crisis).

## Shorts v2 format (from 9 Nov 2026 — MANDATORY for every Short)
First Shorts had ~50% "stayed to watch" (target 70–80%+): the opening was slow (started at the earliest, dullest year,
question in small text). Every Short now uses:
```bash
python3 render_v2.py --csv data/X.csv --vertical --title "..." --subtitle "... · Top 10" --source "..." \
  --start-year <a year where things already move> --seconds-per-step 0.5 \
  --hook "SHORT BIG QUESTION?" --hook-secs 2.2 \
  --reveal --reveal-text "line|BIG PAYOFF|line" --outro 3.5 --prefix '$' --podium-ranks 2 --out out/X_short.mp4
```
- Length 18–25 s. No `--events` in Shorts (tickers overlap at fast pace).
- Hook = rivalry/curiosity question, ≤ 6 words, no emoji (font can't render them). Payoff = one surprising, VERIFIED fact
  (e.g. "USA spends more than THE NEXT 9 countries COMBINED" — check the arithmetic in the data first).
- Topics with obvious rivalry win (USA vs China, Messi vs Ronaldo, iPhone vs Samsung).
- Data sanity: before rendering, list every entity that ever reaches the top 10 and eyeball jumps; drop broken
  exchange-rate series (Myanmar 1989–2011 in military data was ~10× too high).

## Render
```bash
cd numbers-in-motion/vendor && npm ci && cd ..          # flag-icons SVGs
pip install --break-system-packages pandas numpy pillow cairosvg pycountry
# Long (horizontal):
python3 render_v2.py --csv data/X.csv --events data/X_events.csv \
  --title "..." --subtitle "1960–2024 · Top 10" --source "World Bank" \
  --question "Who will be #1 in 2024?" --out out/X_long.mp4 \
  --top 10 --fps 30 --seconds-per-step 7 --intro overlay --outro --prefix '$' --podium-ranks 2
# Short (vertical, ≤ 60 s):
python3 render_v2.py ... --vertical --seconds-per-step 0.6 --out out/X_short.mp4
```
- For 8–12 min long videos use `--seconds-per-step` ≈ 6–9 and a rich events file (a card every ~45–60 s).
- Upload limit through Chrome file_upload is **3.8 MB per call**: compress with two-pass x264
  (`-tune animation`, ~330 kbps for 1080p ~1 min). For 10-min videos this is not possible —
  tell the owner the file is ready and ask him to drag it into Studio himself, or split nothing; never lower quality below watchable.
- Thumbnail: frame from mid-video (never reveal the final answer) + big headline on the right panel.
- Run `python3 metadata.py` for title/description/tags draft; put the verified top-10 of the final year in the description.

## Upload (YouTube Studio in the owner's Chrome)
- Upload as **Private** or schedule; NEVER publish publicly without the owner's explicit OK in chat.
- Title field: select-all doesn't work → click title, End, Backspace ×40, then type.
- Hashtag popup appears in the description — press Escape after each hashtag.
- Schedule: pick the date in the calendar, then pick the time from the listbox option (typing doesn't stick). Time zone is GMT+2.
- Add end screen (last 10 s) on long videos. Custom thumbnails work (phone verified).
- Advanced features are verified (8 Nov 2026). Link every Short to its long video: Short edit page → "Related video" →
  pick the long video → Save. The picker only lists PUBLIC videos, so link right after the long video goes live.
  TODO: Short wg9tOlzGIM4 → long k_mEu5f5vz0 once it publishes (Tue 10 Nov 22:00).

## Cross-posting
- **TikTok** (@numbersinmotion01, logged in on owner's Chrome): upload each Short, caption = hook question + 5 hashtags,
  schedule 02:00 Cairo. After it goes live, comment: `Full version on YouTube: search "Numbers in Motion"`.
  TikTok Creator Rewards is not available in Egypt — TikTok is for reach only.
- **Reddit**: blocked on the build machine. Prepare post (GIF/image + title with [OC] + source comment) and give it to the owner.
- **X**: brand account (if set up) — native 20–30 s clip + question, YouTube link in first reply.

## Finish every run with
A short Egyptian-Arabic message to the owner: what's ready, links, what needs his approval. Commit any new data/scripts.


## Shorts v3 additions (10 Nov 2026, after independent review scored v2 at 4/10)
- Hook sits in the header band (it never covers the bars). Always pass `--no-captions`: the speech bubbles were unreadable noise.
- Rank numbers come from the target rank, and labels dim while rows cross, so there are no duplicate or ghost rows.
- Payoff: `--stack N` animates #1 against the next N stacked into one column. Use `--reveal-text "small|BIG"` for the text and `--cta` for the call to action.
- Long videos: about 3 min (`--seconds-per-step` around 4.3 over roughly 35 steps). Add `--endcard 16` for a clean hold where the end-screen elements go. Pass the hook with `--hook` too; it is placed in the lower right.
- The story must have tension (a lead that changes, or a record that breaks). Verify the payoff claim against the CSV for every year.
- Data must be current: add the latest SIPRI or World Bank year from the official fact sheet before rendering.
- Military #4: data updated to 2025 (SIPRI fact sheets). 2025 is the first year since 1990 in which the next 9 combined outspend the USA. Renders are mil_short_v3.mp4 and NumbersInMotion_Military_Budgets_1990-2025.mp4; thumbnail is mil_thumb_v3.jpg.

- New renderer flags (10 Nov): `--ease 0.35` makes rows snap faster, and names now always sit in their rank slot. For fast-moving data (exchange-rate swings), subsample to 2-year steps.
- Check that any "X was #1" claim holds with full coverage. For example, Kuwait's data starts in 1962 and Qatar's and the UAE's in 1970, so the GDP-per-capita claim starts at 1970.


## Format rotation (decided by Ahmed, 10 Nov 2026) — MANDATORY
The channel no longer makes only bar chart races. Every new topic uses a **different idea from the last one**, in the
**paper/sticker look** (`--theme paper` in render_v2.py; formats.py always uses it). Rotate in this order and add new
ideas to the list when you have them:

| Turn | Format | Tool | Status |
|---|---|---|---|
| #5 | **Quiz: "Who ___ more?"** two countries, timer, reveal, score | `formats.py quiz` | CO₂ 2024 — PUBLIC 10 Nov: long youtu.be/Clrd3W518lQ · Short youtube.com/shorts/OXn1Nw7SF6s |
| #6 | **Knockout: "Last Country Standing"** threshold rises, countries fall out | `formats.py knockout` (`--horizontal --n 40 --endcard 14` long ≈2:58; `--n 12` Short ≈21.6 s; `kothumb`) | Internet users 2024 — uploaded Private 11 Nov (long g1OQNLHnK5k, Short M8v36J-ut-4) |
| #7 | **Last Country Standing 2.0**: all 193 UN countries, 10 rule rounds, A→Z grid, closest-call card, crown | `lcs.py long / short --rounds N / thumb`, rounds in `lcs_data.py` → `data/lcs/ep1.json` | Ep 1 (winner France) — both PUBLIC 14 Nov: long PFQKL0aP6C4 (chapters, sources, end screen from 5:38, playlist), Short LJPX2OttO1U (related video → long). Long files are too big for Chrome upload (AV1 720p still 5.4 MB): Ahmed drags the file into Studio, the metadata is filled in in Chrome |
| #8+ | New idea each time: countryball sprint race, real-size zoom-out, "X = how many Y" stacking, or the classic bar race in paper theme | to build | |

Rules for every format:
- Frame 0 must already show the question and something to look at (no slide-in, no blink on the first frame).
- Everything must be readable on mute. Shorts 18–25 s. Long videos get `--endcard 14`.
- Each topic ships: 1 long (horizontal), 1 Short (vertical), 1 thumbnail, 1 metadata txt. Upload as Private unless Ahmed says otherwise.
- Browser upload limit is 3.8 MB per call, so re-encode before uploading: `-crf 26` for a Short, up to `-crf 33` for a long video (flat graphics survive it).
- Before switching a video to Public, wait for "Checks complete. No issues found." YouTube warns that publishing during the check risks a strike or restricted visibility.
- Link the Short to its long video with Related video after both are up.
- Never state a made-up stat (no "90% fail"). Skip quiz pairs closer than about 5% (data revisions could flip them).
- After each topic, compare the Short's "stayed to watch" with earlier formats here:
  population 48.4% · GDP 52.1% · military v3 54.0% (AVD 0:20/0:22) · gdppc v3 (published 10 Nov, check).

Quiz commands (CO₂ example; csv columns: entity,total,pc):
```
python3 formats.py quiz --csv data/co2_2024.csv --year 2024 --topic "CO₂ emissions" --rounds short --out out/co2_quiz_short.mp4
python3 formats.py quiz --csv data/co2_2024.csv --year 2024 --topic "CO₂ emissions" --rounds long --horizontal --endcard 14 --out out/x.mp4
python3 formats.py thumb --csv data/co2_2024.csv --out out/co2_thumb.jpg
```
Round lists (SHORT_ROUNDS, LONG_ROUNDS), the verb ("POLLUTES") and thumbnail text are set in formats.py; edit them per topic.
CO₂ data: Our World in Data co2-data (GitHub raw), year 2024, countries over 1M people. 2025 values there are projections, so they were not used.

## Playlists (created 10 Nov 2026)
- **Bar Chart Races** — https://www.youtube.com/playlist?list=PLFv3MyGofp78 (military, richest per person, USA vs China, population)
- **Country Quizzes** — https://www.youtube.com/playlist?list=PLTuyb-nBcJow (CO₂ quiz)
- **Last Country Standing** — https://www.youtube.com/playlist?list=PLQCm9t3k2PRI (internet users; created 11 Nov)

**Only these 3 playlists (Ahmed, 11 Nov 2026).** Do NOT create new playlists without his OK; a new format goes into the closest of the three
(races → Bar Chart Races, quiz-style → Country Quizzes, knockouts → Last Country Standing).

Every new long video goes into the playlist for its format, and its description ends with
`More races: <link>` or `More quizzes: <link>`. The point is autoplay: a viewer who finishes one
video keeps going through the playlist, which is what grows watch hours toward the 4,000 the YPP needs.
Studio flow: Content → Videos → tick the videos → Add to playlist → New playlist (or an existing one) → Save.
The `/playlists` Studio URL 404s; reach them from Content → Playlists.

## Shorts performance log + publishing rate (10 Nov 2026)
"Stayed to watch" per Short, from YouTube Studio (Engagement → How viewers engaged):

| Short | Stayed | AVD | Views | Note |
|---|---|---|---|---|
| Most populous (v1) | 48.4% | 0:21 / 0:30 | ~1,100 | |
| GDP / USA vs China (v1) | 52.1% | 0:27 / 0:42 | ~1,250 | |
| Military v3 (bar race, paper hook) | **54.0%** | 0:20 / 0:22 | 1,256 | best so far |
| Richest per person v3 (bar race) | **16.4%** | 0:18 / 0:21 | 125 | died; 10 near-equal bars, nothing to look at in frame 1 |
| CO₂ quiz (quiz format) | 100% (2 engaged views — meaningless) | 0:40 | 5 | published 10 Nov ~20:45; got almost no seed views |

Lessons:
- A race only works when ONE bar dominates or the lead actually changes. Ten similar bars = an instant swipe.
- **One Short per day, maximum.** Three went out on 10 Nov; the third got no seed views for hours. Space them out, and never publish a Short right after one that scored under ~40%.
- Check "stayed to watch" for the previous Short before publishing the next one, and record it in this table.

### The CO₂ quiz Short got 6 views — what that tells us (12 Nov)
Everyone who saw it watched it: 100% stayed to watch, and an average view duration of 0:28 on a
0:21 Short, which means replays. YouTube simply never showed it — 6 views, and the Shorts feed was
still 83% of them. So the format was not rejected by viewers; it got no impressions.
The one thing that stands out: it was the **third Short published that day**. Nothing else about it
differs from the Shorts that did get seeded. Treat the one-per-day rule as the main suspect and keep
to it. Do not re-upload the same Short; make a new one on the topic if it's worth another try.

### What is working (12 Nov)
Knockout > bar race > quiz, on the evidence so far. 61% on the knockout against 54% on the best bar
race. Knockout and quiz both have a question the viewer waits to see answered; the knockout also has
something moving in every second. Keep rotating, but weight the rotation toward knockout.

## Knockout: internet users (11 Nov 2026)
- Data: `data/internet_users_2024.csv` = WB IT.NET.USER.ZS (ITU) × SP.POP.TOTL, 2024, countries ≥1M people with 2024 data
  (missing: Myanmar, Sudan, Yemen, N. Korea, Syria…). Raw bulk files (release 2026-07-13) from GitHub mirrors; 3 mirror copies
  identical, population matches the 2026-10-08 release. CNNIC says China ≈1.1B (ITU higher) — noted in the description.
- Payoff "China > USA+Indonesia+Brazil+Pakistan+Russia combined" (1.30B vs 0.99B) holds even with CNNIC's figure.
- Long 1080p crf 33 was 8.7 MB; uploaded a 720p two-pass 120 kbps version (3.5 MB, still clean). Short 1.9 MB.
- Studio: pressing Escape after a hashtag inside the UPLOAD dialog closes the whole dialog (draft survives; reopen via Edit draft). Put hashtags last or add them on the edit page. Ctrl+End does not reach the description end — click after the last line.
- Chrome: Ahmed's main Chrome is **Browser 1** (deviceId 5b24f15f-4337-4e7b-8c4d-d1dc2ab199b8) → select_browser it directly.
- Knockout is a new format → needs its own playlist ("Last Country Standing").
- Next in rotation (#7): new idea (sprint race / zoom-out / stacking) or paper-theme bar race.

## Planned slots (set 14 Nov 2026) — and why the playlists are NOT a quota
Live calendar (Ahmed's): https://claude.ai/artifact/5woiayfnQ3J82UXTxQCbgZ

A playlist is a container, not a target. Do **not** try to ship one video per playlist per cycle:
the channel has 4 subscribers and the formats are not equal — knockout 61% stayed-to-watch against
54% for the best bar race. Lead with what works and let each playlist fill at its own pace.
Rotation stays, but weighted: **knockout roughly every other slot** until something beats it.

| Publish (22:00 Cairo) | Topic | Format | Playlist | Prep run |
|---|---|---|---|---|
| Sat 14 Nov | — nothing prepared, slot lost | — | — | no run happened |
| Tue 17 Nov | — nothing prepared, slot lost | — | — | first batch is Sat 21 |
| Sat 21 Nov | Life expectancy | Knockout | Last Country Standing | Sat 21 Nov 11:23 |
| Tue 24 Nov | Most visited countries (tourism) | Bar race (paper) | Bar Chart Races | Sat 21 Nov 11:23 |
| Sat 28 Nov | Biggest cities | Knockout | Last Country Standing | Sat 21 Nov 11:23 |
| Tue 1 Dec | Football World Cup wins | Quiz | Country Quizzes | Sat 21 Nov 11:23 |
| Sat 5 Dec | Billionaires by country | Knockout | Last Country Standing | Sat 28 Nov 11:23 |

Everything shifted one slot later than the 14 Nov plan: pausing the midweek teams left Sat 14 and
Tue 17 Nov with nothing built, so the first Saturday batch (21 Nov) picks the list up from the top.

Why these pairings: tourism earns a bar race because France dominates the #1 spot and 2020 gives a
collapse worth watching; life expectancy, biggest cities and billionaires all have a single winner
worth waiting for, which is what knockout is for; World Cup wins is a small set of discrete numbers,
which is quiz material and gives the quiz the fair solo-day test it never got on 10 Nov.

Each slot ships one long plus one Short, and the Short is the only Short that day.

**Long-video length — superseded by the notice at the top of this file (14 Nov).** "Channel facts"
says 8–12 minutes; everything shipped since 10 Nov is about 3 minutes. The research settles the
direction of travel: every current hit in the niche is 6–17 minutes, and our own retention curve
is flat after the first 35 seconds, so length pays once the opening holds. The exact target waits
for Ahmed's decision; do not build 3-minute videos from the table above in the meantime.

## World Group Chat (group-chat video) — format, built 28 Nov 2026
- Long `_QRd1LUFnIU` (youtu.be/_QRd1LUFnIU), 8:48, voiced v2 after Ahmed asked for a tighter ~9 min cut. Scheduled public Sun 29 Nov 22:00 Cairo.
- Format: a chat-app look (own design) where countries are members of a "World Group Chat" and the Admin removes the biggest/smallest each round. Comedy first: stickers per round, side DMs, a mid-game wife detour ("come eat"), phone-unlock intro. "Running the numbers" beats were cut. Renderer: `chatvid2.py` (long), thumbnails `chat_thumb*.py`, data in `data/chat/`.
- Voices: AI-generated (89 clips, named by beat id, e.g. r1_a1, mid_w1, end_a1). So the YouTube altered/synthetic content field is **Yes** for this format and the description carries an AI-voice disclosure. (This overrides the old "AI content: No" line for voiced videos only.)
- Thumbnail: option C (approved by Ahmed). Title, description with chapters, playlist Last Country Standing, not made for kids, paid promotion No, 22:00 Cairo.
- End screen: Ep3 and Ep4 as video elements (older episodes). Related video / pin only after it is public.

## Group-chat Shorts (approved by Ahmed 28 Nov 2026, 7:43 PM)
Three Shorts cut from the long, each linking the long in the description, one per day at 17:00 Cairo (every day 29 Nov to 5 Dec already has a 22:00 flag/state Short, so 17:00 avoids sharing a slot). AI field Yes.
| Short | Public | ID |
|---|---|---|
| Denmark kicked out for being "too small" | 30 Nov 17:00 | WfGcVR_2axQ |
| Admin's wife texts him mid-game | 1 Dec 17:00 | vK2HdABWP0k |
| Only ONE country survives the group chat (Sweden) | 2 Dec 17:00 | jrEvdSD3Frc |
After each is public: set Related video to the long, post and pin its approved comment (see below). Renderer for the Shorts: `chat_shorts_mk.py`.

## Pinned subscribe comment rule (Ahmed, 28 Nov 2026: "always")
- Pin one comment on every new video, posted only after it is public, verbatim from text Ahmed approved. A new set of videos needs his explicit yes on the exact text first. Never improvise wording.
- Flag Edition videos: "Who do you think survives all 10 rounds? 🌍 Subscribe and watch the full game (193 countries → 1) on the channel!"
- Group-chat long: "Which round got YOUR country? 🌍 Subscribe and watch the older games (Ep 1, 2 and 3) on the channel!"
- Denmark Short: "Is your country bigger than ALL its neighbours? 🌍 Subscribe and watch the full game (193 countries → 1) on the channel!"
- Wife Short: "Would YOU stop the game for dinner? 🌍 Subscribe and watch the full game (193 countries → 1) on the channel!"
- Sweden Short: "Which round got YOUR country? 🌍 Subscribe and watch the full game (193 countries → 1) on the channel!"

## Ep1 analysis findings (28 Nov 2026, Studio data)
- Ep1 (PFQKL0aP6C4) got ~1.8K views versus 70-160 for most longs. It is not CTR: impressions were 16.9K versus 0.5-1.2K for Ep2-4, and 75.5% of Ep1's views came from Browse.
- Retention was higher too: 42% versus 27-34% for Ep2-4.
- Honest reading: the difference is YouTube showing it to far more people. We found no packaging mistake in Ep2-4, and one sample cannot say why Ep1 was shown more. Compare at equal ages and like formats only. Keep Earn-qualified hours, all-format hours and AVD separate.
- Subscribers are the bottleneck; flag Shorts get ~1.2K-2K views each.

## World Cup group chat (episode built 5 Dec 2026)
- Long `mNJO0V4lMxk` (youtu.be/mNJO0V4lMxk), 8:44, title "Brazil, Germany, Argentina: 14 Rules, One Country Leaves the Chat", public Sat 5 Dec 22:00 Cairo. Playlist Last Country Standing, AI field Yes.
- Data: Wikipedia lists 84 national teams; they map to **79 of the 193 UN member states** in the chat (England/Scotland/Wales/N.Ireland merge into one UK entry, East Germany and Curacao dropped). Rule 1 "never played at a World Cup" removes 114 countries. 14 rules in total, Spain is the last one standing. Re-checked 5 Dec against Wikipedia, FIFA's debutants article and the UN member list.
- Renderers: `cv2wc.py` (voiced long, the one used), `cvwc.py` (v1), `wc_data.py`, `wc_script.py`, `wc_shorts_v4.py` (Shorts), `wc_meta.py` (title/description/tags), `wc_thumb.py`. Data in `data/chat_wc/`, older-episode callout stills in `assets/wc_ep/`.
- Full notes, IDs and the export list: `WORLD_CUP_EP_2026-12-05.md`.
- Shorts cut from it, one per day at 17:00 Cairo: `MwrLco0lGDY` 10 Dec (79 of 193), `EM53C9CnVpA` 11 Dec (Italy missed 2026), `ozv8Z4KfT08` 12 Dec (one country survives all 14 rules). All three link the long. An earlier cut of the first one, `Jbb_KER5AAg`, is Private, not deleted.

## Shorts are composed full-frame (Ahmed, 5 Dec 2026)
- Ahmed judges Shorts on his phone and rejects crops ("مقصوصوه"). A Short is composed natively at 1080x1920, never scaled up from the horizontal master.
- Chat panel from the master: `crop=994:890:38:160,scale=1080:-1`. No crop may cut the chat panel, the sidebar or the header in any scene.
- Captions below the panel (y=1480), max 44 characters per chunk, max 2 lines, 62 px ExtraBold. They must never overlap the chat or the end banner.
- Hook card 0 to 2.6 s, rule card 2.6 s to 5 s before the end, "FULL GAME" banner in the last 5 s.
- Encode 6M bitrate minimum (maxrate 8M, bufsize 12M), 30 fps, AAC 160k, faststart. Reference implementation: `wc_shorts_v4.py`.

## Every finished video or task is saved here (Ahmed, 5 Dec 2026)
- Standing instruction: whenever a video or a piece of work is finished, save it in this repo as the reference for next time: build scripts, source data, layout code, final exports or the video IDs/links, and short notes on what was decided.
- Keep it small: notes + scripts + data + IDs. Do not commit the exported mp4s unless Ahmed asks; record the IDs and the local export names instead.

## Rich-vs-neighbours group chat (built 6 Dec 2026, Remotion + ElevenLabs)
- Long `RBmtu3CfqDQ`, 7:14, "Richer Than ALL Your Neighbours? You're OUT 💸 193 Countries Group Chat", scheduled Tue 8 Dec 22:00 Cairo.
  Playlist Last Country Standing, AI field Yes, not for kids, no paid promotion, tags, end screen 7:04–7:14 (video + subscribe),
  A/B thumbnail test (A: Luxembourg/USA/Switzerland "OUT!", B: "Kicked out for $1"), translations ar/es/fr/pt/hi.
- Shorts (AI Yes, playlist, full episode link in description):
  | Short | ID | Public |
  |---|---|---|
  | Bangladesh Got Kicked Out for ONE Dollar 😂 | `F6g5eSq2Fw8` | Tue 8 Dec 22:00 (same day as the long, Ahmed's rule) |
  | No Land Neighbours? You're OUT 🏝️ | `dq4QE6uD85w` | Mon 14 Dec 17:00 |
  | The MOST Average Country on Earth Is… 🏆 | `Ic6ZaKe2YGQ` | Tue 15 Dec 17:00 |
- **Ahmed's rule (6 Dec): one Short goes public the same day as its long video**, to pull viewers to it.
- Stack: data `rich_data.py` → `data/chat_rich/rounds.json`; script `data/chat_rich/script.json` (67 beats, 8 ElevenLabs voices,
  one generation per beat in the web TTS page, ~3,000 credits); `rich_timeline.py` builds `timeline.json` + the audio mix
  (voice + synthesized SFX + ducked "Number Funhouse" bed), master normalised to -14 LUFS; Remotion project `remotion_rich/`
  (Theme A night chat, flag faces with eyes, reflowing grid, rule cards, final bar board). Render ~40 min on 2 cores.
- Upload: files over 3.8 MB can't go through a Chrome tab — Ahmed drags them into Studio, the metadata is filled in in Chrome.
- After the long is public: Related video on each Short → the long, then post + pin these comments (approved by Ahmed 6 Dec, verbatim):
  - Long RBmtu3CfqDQ: "Which round got YOUR country? 🌍 Subscribe and watch the older games on the channel!"
  - F6g5eSq2Fw8 (Bangladesh $1): "Would YOUR country survive the $1 rule? 🌍 Subscribe and watch the full game (193 countries → 1) on the channel!"
  - dq4QE6uD85w (islands): "Does YOUR country have a land neighbour? 🌍 Subscribe and watch the full game (193 countries → 1) on the channel!"
  - Ic6ZaKe2YGQ (most average): "Is YOUR country richer or poorer than average? 🌍 Subscribe and watch the full game (193 countries → 1) on the channel!"
- **Full how-to for this new method (data → script → ElevenLabs → Remotion → upload): `CHAT_REMOTION_METHOD.md`.**

## Life-expectancy group chat (built 9 Dec 2026, Remotion + ElevenLabs)
- Long `438hImH3Nq0`, 6:04, "Nobody Dies Before 75: 193 Countries, One Bar That Keeps Rising", scheduled Thu 10 Dec 2026 22:00 Cairo.
  Playlist Last Country Standing, not for kids, no paid promotion, tags, end screen to `RBmtu3CfqDQ` + Subscribe, A/B test NOT enabled,
  thumbnail `thumb_a_globe.jpg` (globe, no winner reveal; `thumb_a_flag.jpg` kept as the spare).
- Rule: the launch thumbnail must not name the winning country. A version that spoiled the winner was rejected.
- Upload master: Studio's browser upload caps at 25 MiB (26,214,400 B), so the 1080p upload copy is `master_upload_1080p.mp4`, 25,842,674 B.
  The full-quality archive render stays `long_1080p.mp4`, 45,782,088 B. Tell Ahmed plainly that the upload copy is compressed.
- Shorts (all 1080x1920, playlist, full episode link in the description):
  | Short | ID | Public |
  |---|---|---|
  | Britain and Portugal knocked out. Round 3. | `jv9yafgYi0s` | Mon 14 Dec 17:00 |
  | The longest-living country does NOT win this | `xwTI4W0fQAk` | Thu 17 Dec 17:00 |
  | China and the US both out before Kuwait | `u4NDWgvg8Ww` | Fri 18 Dec 17:00 |
- **Translations method (the channel has no per-language fields in Studio):** the five languages go into the description body,
  below the English text, one block per language: a separator line with the language name, the translated title, then the
  translated description. Same on the long and on every Short. `desc_blocks.py` builds the four description files from
  `metadata.json` + the English text; keep every description under YouTube's 5,000-character limit (the long lands at ~3,628).
- Shorts slot of the day is **17:00 Cairo**.
- Stack: data `life_data.py` (World Bank SP.DYN.LE00.IN, 1960 and 2024, 193 UN members) → `data/chat_life/`; timeline and audio mix
  `life_timeline.py`; thumbnails `life_thumb.py`; Remotion project `remotion_life/`.
- Launch verified in Studio on 10 Dec 22:38 Cairo: `438hImH3Nq0` public at 22:00, title "Nobody Dies Before 75: 193 Countries, One Bar That Keeps Rising", 6:04, no comments at launch.
- Pinned comment approved by Ahmed 11 Dec 00:53 and posted on the long, two lines: "What age did YOUR country get knocked out at?" then "🌍 Subscribe and watch the full game (193 countries → 1) on the channel!".
- Full launch and Shorts-pin record: `LAUNCH_2026-12-10_life-expectancy.md`.

## Heat group chat (built 12 Dec 2026, Remotion + ElevenLabs)
- Long "Saudi Arabia and Egypt Weren't Hot Enough 🔥 193 Countries Group Chat", 6:30, approved for Sat 12 Dec 22:00 Cairo.
  Average annual temperature 1991–2020 (World Bank CCKP, CRU), Burkina Faso wins the final by 0.08°C, then a bonus round with
  WMO record holders (USA 56.7°C, Tunisia, Israel, Kuwait, Pakistan, Australia, Argentina, Italy); the average keeps the crown.
- New in Remotion: smart-home notifications (the admin's AC getting worse each round), side-channel bubbles (The Freezer ❄️,
  private DM, Gulf 🌴), temperature final board with the rule line, record-holders board, crown card.
- Description rule used here: do not name the winner in the description either (the first lines show in search).
- Shorts now get a red "FULL GAME on the channel ▶" banner in the last 4.5 s inside the V layout (`Chat.tsx`, `endP`).
- Stack: `heat_data.py`, `heat_timeline.py`, `heat_thumb.py`, `remotion_heat/`, `data/chat_heat/`, `out/heat/`.
- Saturday slot missed; long `sVwduTV_uTA` public 13 Dec 02:34 Cairo. Shorts: Egypt `Mtc1IWDahiE` public 13 Dec 14:20, Qatar Wed 16 and Canada Sat 19 at 17:00 Cairo.
- When Chrome can't reach Studio, the Studio steps go in a handoff file for the agent on Ahmed's computer: `heat/PUBLISH_HANDOFF.md`.
- Full record (IDs, schedule, pins): `LAUNCH_2026-12-12_heat.md`.

## Rule: explain the game before the first knockout (added 13 Dec 2026, approved by Ahmed)
- Every group-chat episode opens with **one Admin voice line that explains the game** before Rule 1 and before anyone is out:
  what the bar measures, that it rises every round, and that anyone below it leaves the chat.
  Example: "193 countries. One bar: average temperature. It goes up every round. Below it? You're out."
- The intro card stays fully visible, not covered by any rule card or message, for the whole of that line. Rule 1 comes after it.
- Why: in the heat episode the intro card ("193 countries. One rule each round. Not hot enough?", `Chat.tsx` `introTitle`, t < 4.2 s)
  was covered by the Rule 1 card from 0.35 s, and the game was only explained in beat `r1d` at 17.4 s, after Russia and Canada had
  already reacted to the first knockout. The heat episode was already public, so it was left as is (no re-render or re-upload).
- Check before rendering: in `timeline.json` the first `card` event comes after the explain line ends, and no `sweep` happens before it.

## Height group chat (built 19 Dec 2026, Remotion + ElevenLabs connector)
- Long "The Tallest Country Won by 0.17 mm 😳 193 Countries Group Chat", 6:10. NCD-RisC (eLife 2016) mean height at 18,
  born 1996, men + women averaged. Final decided by 0.17 mm; the Admin says on screen it is really a tie.
- New comedy devices (Ahmed asked for funnier and different): a running question to the Admin ("how tall are YOU?")
  that pays off at the end (163 cm, he leaves and joins the losers' group), and a losers' group, Short Kings 👑, that grows
  every round through system messages and phone notifications.
- Voices now come from the ElevenLabs connector in-session (one generation per beat, same voice ids), no Chrome needed.
- Uploads without Chrome: Windsor `youtube_upload_video` takes a public video URL (max 100 MB); thumbnails take a
  public image URL (raw GitHub link from this repo).
- Full record: `LAUNCH_2026-12-19_height.md`.

## Series name, new music and livelier dialogue (20 Dec 2026, approved by Ahmed)
- **Series name: "Only 1 Survives".** vidIQ: about 86k searches a month, competition 34, the highest-searched name that fits
  the game without pulling in the marble-race audience ("Country Battle"). Use it in titles (for example
  "Too Hot? You're OUT 🔥 193 Countries, Only 1 Survives"), on the thumbnail, as the playlist name and in the last line
  of every Short. The group chat stays the format inside the episode; it is no longer the name.
- **New music** (vidIQ-generated, Lyria, royalty-free), in `data/music/`:
  - `game_show.mp3` (synth, marimba, claps, about 176 s): first half of the episode.
  - `electro_swing.mp3` (brass, dance beat, about 175 s): second half, with the final rounds.
  - Two-second crossfade at the switch; track 1 never loops; track 2 loops with a crossfade only if the episode runs longer.
  - Levels: **0.18 when nobody speaks, 0.06 under a voice** (was 0.30 and 0.10). Ahmed: the music must not be loud in the background.
  - Code: `music_bed.py` (`build_bed`, `mix_gain`). New `<topic>_timeline.py` files import it in place of the old
    "Number Funhouse" loop block. Published episodes keep their old mix; nothing already on YouTube is re-rendered.
  - Why: every episode from 6 Dec to 19 Dec looped the same 60 s track about six times; Ahmed found it boring.
- **Opening and dialogue rules for the next episodes:**
  - The topic and the first real elimination come in the first 10 seconds.
  - Every elimination gets a reaction or a joke right after it. Keep lines short.
  - No voice clip much longer than its text. Tourism lost 14% of viewers between 0:26 and 0:30 on Admin line `o6`
    ("Out. 24 never filed a number. 169 left. Today: tourists."), ten words over 11.6 s, and the topic word only arrived at about 0:30.
  - Full rules and a before/after example: `DIALOGUE_RULES.md`.
- **Voice check in the timeline build** (`voice_check.py`): every clip's inner silences are cut to 0.25 s, then the build
  stops if a clip is slow (over 0.45 s per spoken word + 0.8 s), too long (over 5 s; 7 s for the explain line) or says much
  more than its bubble. Set `VOICE_CHECK=warn` to only print the list. Run `python3 voice_check.py data/chat_<topic>` to
  check a folder of clips before building. On the height clips it removes 40 s of silence (6:10 would have been 5:29).

## Cities vs countries (built 21 Dec 2026, first "Only 1 Survives" episode)
- Long "Smaller Than a City? You're OUT 🏙️ 193 Countries, Only 1 Survives", 5:02: a capital city joins every round and any
  country with fewer people is out. UN WUP 2025 capital cities + UN WPP 2024 countries, mid-2025.
- Topic picked from a vidIQ outlier (cities vs country, 14x a channel's usual views).
- New device: a non-country speaker (the cities) in a purple bubble with a 🏙️ avatar, and a rival group, Capitals United.
- Upload route without Chrome: `vidiq_video_upload` (`localFile`, free) → signed URL → Windsor `youtube_upload_video`.
  **Windsor's free plan now allows only 1 YouTube upload a day** (resets 10:00 Cairo), so plan one upload per day:
  the long first, then each Short the day before its slot.
- Chapters: YouTube needs the first and last chapter to be at least 10 s, so fold round 1 into 0:00 and drop the outro chapter.
- Full record: `LAUNCH_2026-12-22_cities.md`.

## Coastline (built 25-26 Dec 2026, Only 1 Survives)
- Long "No Beach? You're OUT 🏖️ 193 Countries, Only 1 Survives", 4:22. CIA World Factbook coastline (last edition; the site closed Feb 2026).
- Round-number bars (100, 500, 1,000 km …) gave natural near misses (Kuwait 1 km, Algeria 2 km): check round bars first on a new topic.
- New devices: a losers' group that grows (So Close 💔), a finalist who is "still counting" all game, hidden final bars, a team-up row in the final.
- Voices: one ElevenLabs flow with a text list per voice, 8 runs for the whole episode.
- Full record: `LAUNCH_2026-12-26_coastline.md`.
