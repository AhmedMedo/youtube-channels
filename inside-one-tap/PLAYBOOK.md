# Inside One Tap - channel playbook

Second channel. Short explainers: the thing your phone does without telling you. English
voiceover, Remotion-rendered motion graphics, no face.

Channel id `UCaMXm3gifVaJhuMjN2WVQyA`.

## Episodes

| Ep | Title | Length | Public | Link |
|---|---|---|---|---|
| 1 | What Happens When You Tap to Pay? | 3:18 | Nov 29 2026 ~23:26 | https://youtu.be/hWMmDQvJlcQ |
| 2 | What Happens When You Tap Send on WhatsApp? | 3:21 | Dec 2 2026 | https://youtu.be/vE5Y1tsrunc |
| 3 | What Happens When You Tap the Shutter? | 2:47 | Dec 7 2026 18:00 | https://youtu.be/YraDI01MM0Y |
| 4 | What Happens When You Tap Delete? - Is It Really Gone? | 2:41 | Dec 10 2026 11:00 | https://youtu.be/Fexw1-MZnGM |

Ep 4 Shorts, 18:00 Cairo, one per day:

| Date | Title | Link |
|---|---|---|
| Dec 11 | Your Deleted Photo Is Still There #shorts | https://www.youtube.com/shorts/NxtdSdQl3JE |
| Dec 12 | Free Is Not Empty #shorts | https://www.youtube.com/shorts/sCTpnGkEcXQ |
| Dec 13 | The Key Is the Eraser #shorts | https://www.youtube.com/shorts/Jqykyhav7kY |

## Rules

- One long per week, then three Shorts cut from it, one per day from the next day.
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
