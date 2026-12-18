# Inside One Tap - channel playbook

Second channel. Short explainers: the thing your phone does without telling you. English
voiceover, Remotion-rendered motion graphics, no face.

Channel id `UCaMXm3gifVaJhuMjN2WVQyA`.

## Episodes

| Ep | Title | Length | Public | Link |
|---|---|---|---|---|
| 1 | What Happens When You Tap to Pay? | 3:18 | Nov 29 2026 ~23:26 | https://youtu.be/hWMmDQvJlcQ |
| 2 | What Happens When You Tap Send on WhatsApp? | 3:21 | Dec 2 2026 | https://youtu.be/vE5Y1tsrunc |
| 3 | Half of Every Photo You Take Was Invented | 2:50 | Dec 7 2026 18:00 | https://youtu.be/YraDI01MM0Y |
| 4 | What Happens When You Tap Delete? - Is It Really Gone? | 2:41 | Dec 10 2026 11:00 | https://youtu.be/Fexw1-MZnGM |
| 5 | Your Phone Keeps Working After It Dies | 6:36 | Dec 11 2026 02:36 | https://youtu.be/m5mJXTQylg8 |

Ep 3 was first published as "What Happens When You Tap the Shutter?" and renamed later; the table holds the
current title as read from the channel on Dec 11. Its Shorts, 18:00 Cairo:

| Date | Title | Link |
|---|---|---|
| Dec 8 | Half This Photo Was Invented #shorts | https://www.youtube.com/shorts/KU5UUxZJvf0 |
| Dec 9 | This Photo Never Existed #shorts | https://www.youtube.com/shorts/NRNRCmOz8Y4 |
| Dec 10 | The Click Is Fake #shorts | https://www.youtube.com/shorts/zIfMu8PLK5U |

Ep 4 Shorts, 18:00 Cairo, one per day:

| Date | Title | Link |
|---|---|---|
| Dec 11 | Your Deleted Photo Is Still There #shorts | https://www.youtube.com/shorts/NxtdSdQl3JE |
| Dec 12 | Free Is Not Empty #shorts | https://www.youtube.com/shorts/sCTpnGkEcXQ |
| Dec 13 | The Key Is the Eraser #shorts | https://www.youtube.com/shorts/Jqvkyhav7kY |

## Rules

- One long per week, then three Shorts, one per day from the next day.
- Episodes go out at 20:00 Cairo (18:00 UTC), never at night, never on the same day or hour as a Short.
  Ep 6 (Dec 13 change, Ahmed): no fixed Thursday; it goes public as soon as it is ready and Ahmed approves,
  planned Sunday Dec 13 at 20:00 Cairo.
- Short time is 18:00 Cairo from Ep 3 on (Ep 1-2 went at 17:00). Check the Content list first:
  a day that already holds a Short does not get another.
- Nothing uploads, schedules or changes in Studio until Ahmed approves that exact package
  (topic, script, video, thumbnail, description).
- Comment wording is approved per upload. Draft the pin line, send it, post only the text that
  comes back approved. Pin it once the video is public.
- Related video on each Short points at the long, and can only be set after the long is public.
- Every factual claim in the script or description cites the vendor's own page. Apple, Google
  and WhatsApp support pages and the Apple law-enforcement guidelines are the usual sources.

## Production pipeline (Ep 3 onward)

Voice generation, engine and mixing are documented once for both channels in [`VOICE.md`](../VOICE.md). Read it before recording a new episode.

1. `beats.json` - one entry per beat, with the voice line and the scene name.
2. Voice: ElevenLabs is generated outside the workspace and handed over as mp3 files in `audio/`.
   `build_audio.py` mixes voice + music + SFX into `audio/audio_master.wav`.
3. `build_timeline.py` reads the real clip durations with ffprobe and writes
   `remotion_iot/public/timeline.json`. Never estimate timing from word counts.
4. Remotion app `remotion_iot`: scenes Hook, Addr, Bin, Free, Key, Copy, Backup, Msg, Recv, Outro.
   `Root.tsx` builds the long from `timeline.json` and the Shorts S1/S2/S3 from slices of it, so a
   Short is a real vertical composition, not a crop of the 16:9.
5. Render the long at CRF 20 for the local master. Studio's upload cap is 25 MiB, so upload a
   CRF 24 capped re-encode (Ep 4: 14.7 MB from a 33.2 MB master) and keep the master locally.
6. Render Shorts with `--gl=swiftshader --concurrency=1`, about 450 frames per call.
7. Thumbnail 1280x720, one line, no orphan text. Read the still before shipping it.

`scripts/` holds the Ep 4 versions of `build_timeline.py`, `build_audio.py`, `seg.sh`, `short.sh`,
`chunk.sh` and `beats.json`. Paths inside them are absolute to the local project folder, so adjust
them per episode.

## Studio flow that works

1. Confirm the channel switcher reads Inside One Tap before anything else; the shared profile
   drifts between channels.
2. Create -> "Upload videos" -> the "Select files" ref -> `upload-file`.
3. Fill title and description (description through `--value-stdin`, one line per paragraph).
4. Next three times -> Public -> "Click to expand" the Schedule box.
5. The date is a **button**, not a textbox: click it, then in the "Select date" dialog fill its
   textbox (`Dec 13, 2026`) and press enter. Typing into the time field with a date gives
   "Invalid Time". The time field takes `6:00 PM` plus enter.
6. Click Schedule. It often needs a second click: if the dialog is still open, click the Schedule
   button ref again. Confirm the "Video scheduled" dialog and copy its Video link before closing -
   that link is shown nowhere else.
7. One leftover dialog silently swallows the next upload. If "Upload videos" will not open, click
   the dashboard body to clear the overlay and find the button fresh.

## Pinned comments and what actually shipped

Ep 4 went public Dec 10 2026 11:00. Same day, from @InsideOneTap, this was posted on
https://youtu.be/Fexw1-MZnGM and pinned (the watch page shows "Pinned by @InsideOneTap"):

> Subscribe, one new episode every week about the thing your phone does without telling you.
> And tell me: what is the one file you wish you had never deleted?

Pinning needs a confirmation dialog ("Pin this comment?"). Clicking the menu item alone does nothing,
which is why the first attempts looked like they worked and did not.

Related video was set to the episode on all three Ep 4 Shorts on Dec 10, each saved and read back:

| Short | Link | Related video |
|---|---|---|
| Your Deleted Photo Is Still There | https://www.youtube.com/shorts/NxtdSdQl3JE | Fexw1-MZnGM |
| Free Is Not Empty | https://www.youtube.com/shorts/sCTpnGkEcXQ | Fexw1-MZnGM |
| The Key Is the Eraser | https://www.youtube.com/shorts/Jqvkyhav7kY | Fexw1-MZnGM |

Shorts pin lines (each posted and pinned once its video is public):

- Dec 11, Your Deleted Photo Is Still There (https://www.youtube.com/shorts/NxtdSdQl3JE) - approved
  Dec 11 00:53 after the first wording was held, then posted and pinned Dec 11 18:24 Cairo. The
  watch page shows "Pinned by @InsideOneTap" after a reload:
  > Subscribe, one new episode every week about the thing your phone does without telling you.
  > Quick one: on iPhone, did you know you can usually recover a deleted photo from Recently Deleted for up to 30 days?
- Dec 12, Free Is Not Empty (https://www.youtube.com/shorts/sCTpnGkEcXQ) - wording approved Dec 9
  20:55, posted and pinned Dec 12 18:14 Cairo, verified "Pinned by @InsideOneTap" after a reload:
  > Subscribe, one new episode every week about the thing your phone does without telling you.
  > So tell me: what is still sitting on your phone that you thought you deleted?
- Dec 13, The Key Is the Eraser (https://www.youtube.com/shorts/Jqvkyhav7kY) - wording approved Dec 9
  20:55, posted and pinned Dec 13 18:23 Cairo, verified "Pinned by @InsideOneTap" after a reload:
  > Subscribe, one new episode every week about the thing your phone does without telling you.
  > Question for you: would you rather delete the file, or delete the key?

Why the Dec 11 line changed: the first approved version said a deleted photo sits in a bin for thirty
days "before anything actually happens to it". Apple's guidance says Recently Deleted can be
recovered for up to 30 days unless it is deleted sooner, so that promised more than the phone does,
and the Dec 11 Short carries no bin claim at all. The replacement says "on iPhone" and "usually ...
up to 30 days", and matches the episode, which is iPhone-specific: the on-screen cards read
"IPHONE · RECENTLY DELETED 30 days" and "GMAIL · TRASH 30 days". Google Photos, whose bin is 60 days,
is never mentioned in the episode, so a generic 30-day line would be the kind of claim that invites
a correction in the comments.

## Standing instruction (Dec 11 2026)

Both channels: this repo stays current, and every detail of the work is recorded here, not only in
chat. Keep the episode tables, links, pin texts and dates in this file in step with the channel.

## Ep 5 and the new format (Dec 11 2026)

Ep 5 is the first episode in the new format Ahmed asked for:

- 6 to 9 minutes, built on one strong claim, and the title is that claim as a surprise
  ("Your Phone Never Really Turns Off").
- First reveal before second 15.
- Thumbnail: a real phone as the hero, 3 words at most, Dot in the corner
  (`assets/ep5/thumbnail.png`).
- Shorts are standalone, not cut from the long: their own script, their own voice lines, their own
  Remotion compositions, vertical, under 30 s, claim in the first second, ending that loops back to the
  opening visual.
- Every factual claim cites the vendor's own page (Apple Platform Security guide, Apple Express Mode
  and Find My support pages, Google Find Hub help), and the description lists them.
- New narrator voice from Ep 5: ElevenLabs Ayla, see [`VOICE.md`](../VOICE.md).

Ep 5 Shorts, published Public on Dec 11:

| Short | Title | Public | Link |
|---|---|---|---|
| S1 | Your iPhone Pays With a Dead Battery #shorts | Dec 11 02:36 Cairo | https://www.youtube.com/shorts/S62q9_lLLEI |
| S2 | A Switched-Off iPhone Can Still Be Found #shorts | Dec 11 02:36 Cairo | https://www.youtube.com/shorts/SkGjt56mSuY |
| S3 | Your Pixel Keeps Talking After It Dies #shorts | Dec 11 11:33 Cairo | https://www.youtube.com/shorts/NQZi9oJMnWA |

S3 went out the morning after the others: vidIQ's free plan allows 3 YouTube uploads a day, and the
episode, S1 and S2 had used them; the limit resets at 10:00 Cairo. Its live title, length (0:22) and
publish time were read back from the channel on Dec 11.

Not done yet for Ep 5: pin comments on the episode and Shorts, and Related video on the Shorts.
Both still need Ahmed's approved wording / go-ahead.

### Ep 5 first day and what we change (Dec 11 2026)

Ahmed's Studio numbers for the first ~20 hours: 11 views, 346 impressions, CTR 2.9%, average view 12%
(about 47 s). The weakest first day of any long so far. Reach was there; the clicks and the first
30 seconds were not.

Lesson for every episode from Ep 6: no channel intro after the hook. Ep 5 went from the hook straight
into the b02 intro ("Tonight we open up the off switch ... This is Inside One Tap"), which likely cost
retention. Go from the hook into the first real fact, with its source, before 0:15. Ahmed is trimming
that intro out of Ep 5 himself in the Studio editor.

Title and thumbnail test for Ep 5:

- Before the test: "Your Phone Never Really Turns Off", thumbnail "NEVER REALLY OFF" - the title and the
  thumbnail say the same abstract thing twice.
- Title options: "Your Phone Keeps Working After It Dies" / "A Dead iPhone Can Still Pay for Your Train".
- Thumbnail options: `assets/ep5/thumb_v2/ThumbA.png` "0% STILL PAYS" (dead phone at a card reader),
  `assets/ep5/thumb_v2/ThumbB.png` "OFF. STILL FOUND." (switched-off phone, pin on a map).
  Built in Remotion as compositions `ThumbA` and `ThumbB` (`app/src/Thumb2.tsx`).
- Rule from here on: the title and thumbnail each carry a different concrete fact, never the same
  words twice.
- Ahmed picked option 1 on Dec 12. Applied through vidIQ at about 03:00 Cairo on Dec 12 (01:00Z):
  title "Your Phone Keeps Working After It Dies", thumbnail `assets/ep5/thumb_v2/ThumbA.png`
  "0% STILL PAYS". The description did not change. The first title is kept in the line above.
  A vidIQ read right after still showed the old title, which is most likely vidIQ's cached copy;
  check the title on the channel itself.
- Baseline to compare against (Ahmed's Studio numbers, first ~20 h, old title and thumbnail):
  11 views, 346 impressions, CTR 2.9%, average view 12%. Compare CTR on the impressions after the
  switch, not the lifetime figure. The intro trim in Studio (Ahmed's) will also move retention, so
  note its date here when it is done.

### Where the Ep 5 files are

- `ep5/beats.json` - the 23 spoken beats (b01-b23) with scene and chapter; `text` is what was spoken,
  including ElevenLabs delivery tags such as `[whispering]` and `[excited]`.
- `ep5/title_description.txt` - the title and description exactly as uploaded.
- `ep5/shorts_scripts.md`, `ep5/shorts/titles_descriptions.md` - Shorts scripts, titles and descriptions.
- `ep5/shorts/words.json` - word timings of the Shorts voice lines, used for the word-synced captions.
- `ep5/scripts/build_audio_ep5.py`, `build_timeline_ep5.py`, `build_shorts_audio_ep5.py` - the mix and
  timeline steps. Run them from the episode's work folder or set `IOT_WORK`, `IOT_APP`, `IOT_SHARED`.
- App: `app/src/scenes/ep5/` (chapter scenes), `app/src/scenes/Intro.tsx`, `Off.tsx`,
  `app/src/components/Kit.tsx`, `app/src/lib/cue.ts` (word cues from `public/cues.json`),
  `app/src/shorts5/Short5.tsx` (compositions S1, S2, S3 at 1080x1920). The Ep 4 app state is at
  commit 43eb93b.
- Audio (`*.wav`) and video (`*.mp4`) stay out of git, as before.

Render: `npx remotion render src/index.ts Main out/ep5.mp4 --gl=swiftshader`, and the same with `S1`,
`S2`, `S3` for the Shorts, then the mux with `loudnorm I=-14`.

### Publishing through vidIQ (from Ep 5)

Ep 5 and its Shorts were published through the vidIQ connector instead of Studio:

1. Upload the mp4 with vidIQ's video upload (the episode went as a 25 MB copy, x264).
2. Thumbnail: vidIQ takes it from a public URL, so it was committed to this repo first and passed as
   the raw GitHub link.
3. Create a YouTube draft with title, description, Public, category Science & Technology, thumbnail;
   then publish it and read the live link back.
4. Free plan: 3 YouTube uploads a day; plan the episode and Shorts around it.


## Channel analysis and Ep 6 prep (Dec 13 2026)

Full analysis: Claude Doc "تحليل قناة Inside One Tap" (Dec 13). Main finding: people who reach the channel do
not stay. 91% of views came from the Shorts feed and about 78% of those swiped away early; longs hold 27-33%
on average and Ep 5 fell to 12%. No views from Browse yet. The five changes, in order:

1. Titles: a puzzle about a product people already know (pattern from Silicon Oddities, ~2.8K subs,
   200-570K views, e.g. "Why Android Gave Up On Face ID"). From Ep 6 the title also carries the phrase people
   search, checked with vidIQ keyword research, and is compared with vidIQ title score before it is locked.
2. First minute of a long: the claim in the first sentence, first sourced fact before 0:15, no channel intro.
3. Shorts: a question people search, answer in the first 3 seconds, 15-20 s, episode link in the description.
4. Topics: privacy and "things that happen behind your back". Before each episode, search for a big video on
   the same idea in the last few weeks (Ep 5 came out three weeks after a 198K video on the same idea).
5. Publishing: episode at a fixed day and hour, Shorts one a day after it, each linking the episode.

Ahmed's part: trim the b02 channel intro out of Ep 5 in the Studio editor.

### Ep 5 Shorts descriptions fixed (Dec 13 2026, about 02:30 Cairo)

With Ahmed's yes, through vidIQ, description only, on S1 S62q9_lLLEI, S2 SkGjt56mSuY and S3 NQZi9oJMnWA:
"Full episode on the channel: Your Phone Never Really Turns Off." became
"Full episode on the channel: Your Phone Keeps Working After It Dies." plus a new line
"Watch it here: https://youtu.be/m5mJXTQylg8". Titles, thumbnails and visibility unchanged. YouTube returned
the new text for all three; vidIQ's public read still showed the cached old text right after.
`ep5/shorts/titles_descriptions.md` now matches the live text.

### Ep 6 (made Dec 13, uploaded private)

Topic: the iPhone's Significant Locations & Routes. Title picked Dec 13:
**Your iPhone Is Tracking Where You Sleep (Apple Can't See It)** (vidIQ title score 97; "iphone tracking"
about 102K searches a month, competition 43). Files:

- `ep6/script.md` - topic, recency check, title comparison and search numbers, the first 15 seconds,
  chapters and every source.
- `ep6/beats.json` - full script, 22 beats, about 710 words.
- `ep6/shorts_scripts.md` - three question Shorts (titles, scripts, descriptions) and the publish schedule.

Schedule (Cairo, changed Dec 13 by Ahmed): the episode goes public as soon as he approves it, planned
Sunday Dec 13 at 20:00. Shorts follow one a day at 18:00: Dec 14 S2 Can Apple See Where You Go?, Dec 15 S1
Does Your iPhone Know Where You Live?, Dec 16 S3 Why Your iPhone Stops at 80% Overnight. Uploads go up
private first; going public waits on Ahmed's yes.

### Ep 6 uploaded private (Dec 13 2026, early morning Cairo)

All through vidIQ, private, category 28, nothing public yet; going public waits on Ahmed's yes.
- Episode: XccM6D2B5wA, "Your iPhone Is Tracking Where You Sleep (Apple Can't See It)", 4:34, custom
  thumbnail `ep6/thumbnail.png`, description and tags from `ep6/title_description.txt`.
- S1 Does Your iPhone Know Where You Live?: Jnw4UA8chnQ
- S2 Can Apple See Where You Go?: k-6mD-POmw0
- S3 Why Your iPhone Stops at 80% Overnight: zIjv_GqlPtI
Each Short's description has the episode link. YouTube refuses < and > in descriptions, so the settings
path is written with commas. Four uploads in one day went through after the vidIQ plan upgrade.
Master mix measured -15.9 LUFS integrated (target -14); fine for upload, worth matching next time.

### Ep 6 public (Dec 13 2026, 13:52 Cairo)

On Ahmed's "now", through vidIQ: episode XccM6D2B5wA set public (YouTube publishedAt 2026-12-13 11:52 UTC).
The custom thumbnail shows on the live video. Shorts scheduled (private until then, YouTube makes them
public): S2 k-6mD-POmw0 Dec 14 18:00 Cairo, S1 Jnw4UA8chnQ Dec 15 18:00, S3 zIjv_GqlPtI Dec 16 18:00.
Each update cost 5 vidIQ credits (20 in all).

### Ep 7 (made Dec 16 2026, scheduled through vidIQ)

Topic: the location saved inside every photo. Title **Every Photo You Send Can Show Where You Live**.
Files: `ep7/script.md`, `ep7/beats.json` (22 beats), `ep7/shorts_scripts.md`, `ep7/title_description.txt`
(exactly as uploaded), `ep7/thumbnail.png`, `ep7/scripts/` (timeline, audio, Shorts words and audio builders).
Remotion: `app/src/scenes/ep7/Scenes.tsx`, `app/src/shorts7/Short7.tsx` (E7S1-E7S3), `app/src/Thumb7.tsx`.
`app/public/timeline.json` and `cues.json` now hold Ep 7. Voice cost 1,909 ElevenLabs credits.
Master mix -15.5 LUFS (single-pass loudnorm; a two-pass run would hit -14).

Uploaded Dec 16 22:05 UTC (00:05 Cairo Dec 17) through vidIQ (video upload, then a YouTube social post with publishAt):
- Episode 4HxJv_i5g2w, 3:49, category 28, public Thu Dec 17 20:00 Cairo.
- S1 Can Someone Find You From a Photo? JLrWcGkg58E, Fri Dec 18 18:00.
- S3 How One Photo Found John McAfee 0rYaeIxNzS0, Sat Dec 19 18:00.
- S2 Send a Photo Without Your Location ImVsWN5UVp0, Sun Dec 20 18:00.
Each Short's description has the fact line, its source and https://youtu.be/4HxJv_i5g2w.
The vidIQ image upload link is blocked from the cloud sandbox, so the custom thumbnail went on after this
repo push, from the raw GitHub link of `ep7/thumbnail.png` (vidiq_update_video_thumbnail, 5 credits).
Checked Dec 18: episode public since 2026-12-17 18:00 UTC (20:00 Cairo); custom thumbnail set Dec 18 about
17:40 Cairo (YouTube answered "updated"). Shorts still private and scheduled as above.
