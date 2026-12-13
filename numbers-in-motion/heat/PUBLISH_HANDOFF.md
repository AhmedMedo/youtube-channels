# Heat episode: publish handoff for the agent on Ahmed's computer (13 Dec 2026)

This is the checklist for finishing the "Too Hot? You're OUT" launch in YouTube Studio on channel
**Numbers in Motion** (@NumbersInMotionTV). Everything below was approved by Ahmed in chat; the approvals are quoted at the end.
Work only on the 4 videos named here. Do not change any other video.

## Before you start
1. Pull this repo fresh. All text you paste comes from the files in `numbers-in-motion/out/heat/`, copied exactly.
2. Open Studio → Content and look at the 4 videos first. Ahmed may already have published the episode by hand
   (he was given the title, description and tags on 13 Dec ~02:05 Cairo). Fill in only what is missing; do not redo or overwrite his work.
3. Ahmed's standing rule: ask him before any step that is not on this list, or if anything you see differs from this file.

## The 4 videos (uploaded by Ahmed as Private, 13 Dec ~02:04 Cairo)
| # | Upload file name | What it is | Goes public |
|---|---|---|---|
| L | `master_upload_1080p.mp4` | The long episode, 6:30 | **Now** (publish immediately) |
| S1 | `heat_S1.mp4` | Short: Egypt, desert round | **Sun 13 Dec 2026, 17:00 Cairo** (15:00 UTC) |
| S2 | `heat_S2.mp4` | Short: Qatar out by 0.03°C | **Wed 16 Dec 2026, 17:00 Cairo** (15:00 UTC) |
| S3 | `heat_S3.mp4` | Short: Canada colder than Russia | **Fri 18 Dec 2026, 17:00 Cairo** (15:00 UTC), see the warning below |

> **Warning on S3 (check with Ahmed before scheduling it):** this repo records another Short already scheduled for
> Fri 18 Dec 17:00 Cairo, `u4NDWgvg8Ww` ("China and the US both out before Kuwait", see `PLAYBOOK.md`, life-expectancy section).
> Look at Studio's schedule for 18 Dec. If that Short is still there, ask Ahmed whether S3 should share the day or move to
> Sat 19 Dec 17:00 (free when last checked). Do not schedule S3 until he answers.

Studio's schedule picker uses the channel's time zone. Make sure it shows Cairo time (GMT+2) or convert.

## L: the long episode
- **Title** (exact): `Saudi Arabia and Egypt Weren't Hot Enough 🔥 193 Countries Group Chat`
- **Description**: the whole of `out/heat/final_long.txt` (4,245 characters: English, sources, chapters, then the
  ar/es/fr/pt/hi translations in the body). This channel puts translations in the description body, not in Studio's
  language fields. Do not add the winner's name anywhere.
- **Tags** (15): hottest country, average temperature, hottest countries in the world, country comparison, group chat,
  193 countries, climate data, world bank data, data visualization, world statistics, ranking, temperature, saudi arabia,
  egypt, hottest temperature ever recorded
- **Thumbnail**: `out/heat/thumb.jpg` (1280x720). It does not reveal the winner; keep it that way.
- **Playlist**: Last Country Standing
- **Audience**: No, it's not made for kids
- **Paid promotion**: No
- **Altered or synthetic content**: **Yes** (the voices are AI-generated)
- **End screen**: last 10 s (6:20–6:30): one video element = `438hImH3Nq0` ("Nobody Dies Before 75…"), plus a Subscribe element.
- **A/B test**: do not turn one on.
- **Visibility**: Public now. After it is public, write its video ID into `LAUNCH_2026-12-12_heat.md`.
- **Pinned comment** (only after the video is public), post as @NumbersInMotionTV, two lines exactly, then pin it and check it shows "Pinned by":
  ```
  Hot every day, or the hottest day ever: which one should win? 🔥
  🌍 Subscribe and watch the full game (193 countries → 1) on the channel!
  ```

## Shorts S1–S3 (need the long's video ID first)
1. Once L has its ID (for example `AbCdEfGhIjK`), build the Shorts descriptions with it:
   `cd numbers-in-motion/out/heat && python3 shorts.py AbCdEfGhIjK`
   This rewrites `final_S1.txt`, `final_S2.txt`, `final_S3.txt` with `https://youtu.be/<ID>` in place of `LONG_ID`.
   Check that none of the three still contains `LONG_ID` (`grep LONG_ID final_S*.txt` prints nothing).
2. For each Short:
   - **Title** (exact): S1 `Egypt Wasn't Hot Enough 🔥 The Desert Round #shorts`;
     S2 `Qatar Got Kicked Out by 0.03°C 😭 #shorts`; S3 `Canada Is Colder Than RUSSIA? 🥶 #shorts`
   - **Description**: the whole of `final_S1.txt` / `final_S2.txt` / `final_S3.txt` (English, full-episode link, hashtags, 5 translation blocks).
   - **Playlist**: Last Country Standing. **Not made for kids.** **Paid promotion: No.** **Altered or synthetic content: Yes.**
   - **Tags**: optional; if you add any, reuse the long's tags.
   - **Thumbnail**: none (Shorts use a frame).
   - **Related video**: leave empty. Linking the long here is NOT approved yet; ask Ahmed first.
   - **Visibility**: Schedule at the time in the table above (S3 only after the warning is cleared).
3. **Pinned comment**: only after that Short is public (so on its own day, after 17:00 Cairo). Two lines, then pin and check "Pinned by":
   - S1: `Would YOUR country survive the desert round? 🔥`
   - S2: `Out by 0.03°C: fair or robbery? 😭`
   - S3: `Is YOUR country colder than Russia? 🥶`
   - Second line for all three: `🌍 Subscribe and watch the full game (193 countries → 1) on the channel!`

## After each step: update the repo
Record in `numbers-in-motion/LAUNCH_2026-12-12_heat.md`: each video ID, the actual public time, and each pin (text + time it was verified).
Commit, push to `main`, then open the file on GitHub and check the change is there (Ahmed's rule from 11 Dec).
Do not commit the mp4 files.

## Approvals (Ahmed's own words in the numbers-in-motion chat)
- 12 Dec 14:29 UTC: "ال ٣ حاجات تمام / وارفع الفيديو وجدولو ١٠ بليل وجهز الشورتات" (upload, pinned comment, repo save; prepare the Shorts).
- 13 Dec 00:05 UTC: "خلي الحلقه ددوقتي حالا عشان متاخريم" (publish the episode now; the Saturday 22:00 slot was missed).
- 13 Dec 00:08 UTC, answering the proposal Egypt Sun 13 / Qatar Wed 16 / Canada Fri 18, all 17:00 Cairo:
  "لا مفيش تمام اعتدم وحدث الجيتهاب" (no other Shorts on those days as far as he knows; approved; update GitHub).
  The repo shows `u4NDWgvg8Ww` on Fri 18 Dec 17:00, hence the warning on S3.
