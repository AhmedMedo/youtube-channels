# Heat episode: publish handoff for the agent on Ahmed's computer (13 Dec 2026)

This is the checklist for finishing the "Too Hot? You're OUT" launch in YouTube Studio on channel
**Numbers in Motion** (@NumbersInMotionTV). Everything below was approved by Ahmed in chat; the approvals are quoted at the end.
Work only on the 4 videos named here. Do not change any other video.

## Before you start
1. Pull this repo fresh. All text you paste comes from the files in `numbers-in-motion/out/heat/`, copied exactly.
2. Open Studio → Content and look at the 4 videos first. Ahmed may already have published the episode by hand
   (he was given the title, description and tags on 13 Dec ~02:05 Cairo). Fill in only what is missing; do not redo or overwrite his work.
3. Ahmed's standing rule: ask him before any step that is not on this list, or if anything you see differs from this file.

## Live status (13 Dec 2026, 14:25 Cairo)
- **L is public:** `sVwduTV_uTA` (https://youtu.be/sVwduTV_uTA), published 13 Dec 00:34 UTC (02:34 Cairo).
- **S1 Egypt is public:** `Mtc1IWDahiE` (https://youtube.com/shorts/Mtc1IWDahiE), made public on Ahmed's ask at 13 Dec 14:20 Cairo
  instead of 17:00. **Do not schedule S1.** Only check its settings below and pin its comment.
- S2 and S3 are still to schedule. Their descriptions in `final_S2.txt` / `final_S3.txt` already carry the long's link (`shorts.py` was rerun with `sVwduTV_uTA`).

## The 4 videos (uploaded by Ahmed as Private, 13 Dec ~02:04 Cairo)
| # | Upload file name | What it is | Goes public |
|---|---|---|---|
| L | `master_upload_1080p.mp4` | The long episode, 6:30, `sVwduTV_uTA` | **Public since 13 Dec 02:34 Cairo** |
| S1 | `heat_S1.mp4` | Short: Egypt, desert round, `Mtc1IWDahiE` | **Public since 13 Dec 14:20 Cairo** (do not schedule) |
| S2 | `heat_S2.mp4` | Short: Qatar out by 0.03°C | **Wed 16 Dec 2026, 17:00 Cairo** (15:00 UTC) |
| S3 | `heat_S3.mp4` | Short: Canada colder than Russia | **Sat 19 Dec 2026, 17:00 Cairo** (15:00 UTC) |

> S3 was moved from Fri 18 Dec to **Sat 19 Dec** because 18 Dec 17:00 already has `u4NDWgvg8Ww`
> ("China and the US both out before Kuwait"). Do not touch that Short.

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
1. Done 13 Dec: `python3 shorts.py sVwduTV_uTA` was run, so `final_S1.txt`, `final_S2.txt`, `final_S3.txt` link
   `https://youtu.be/sVwduTV_uTA`. S1 is already public: if its live description still shows `LONG_ID` or no full-episode link,
   paste the whole of `final_S1.txt` over it.
2. For each Short:
   - **Title** (exact): S1 `Egypt Wasn't Hot Enough 🔥 The Desert Round #shorts`;
     S2 `Qatar Got Kicked Out by 0.03°C 😭 #shorts`; S3 `Canada Is Colder Than RUSSIA? 🥶 #shorts`
   - **Description**: the whole of `final_S1.txt` / `final_S2.txt` / `final_S3.txt` (English, full-episode link, hashtags, 5 translation blocks).
   - **Playlist**: Last Country Standing. **Not made for kids.** **Paid promotion: No.** **Altered or synthetic content: Yes.**
   - **Tags**: optional; if you add any, reuse the long's tags.
   - **Thumbnail**: none (Shorts use a frame).
   - **Related video**: leave empty. Linking the long here is NOT approved yet; ask Ahmed first.
   - **Visibility**: S2 and S3: schedule at the time in the table above. S1: already public, leave it.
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
- 13 Dec 12:20 UTC: "خليه بابليك" (Egypt Short public now); 12:21 UTC: "حدث الجيت هاب".
- 13 Dec 00:11 UTC, on the 18 Dec clash with `u4NDWgvg8Ww`: "كندا السبت 19" (Canada Short on Sat 19 Dec, 17:00 Cairo).
