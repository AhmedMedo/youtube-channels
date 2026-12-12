# Life-expectancy long: launch record (10-11 Dec 2026)

## Launch verification (checked in Studio, 10 Dec 2026 22:38 Cairo)
- Video `438hImH3Nq0` went public on schedule at 22:00 Cairo, 10 Dec 2026.
- Studio title, exactly: **Nobody Dies Before 75: 193 Countries, One Bar That Keeps Rising**
- Studio duration 6:04 (the player shows 6:03). Views 0 about 40 minutes after publication.
- Visibility reads Public, publish date Dec 10 2026.
- No comments at launch: the video's Comments tab read "No comments found", so nothing was waiting and nothing was posted by the channel before the pin.

## Pinned comment (approved by Ahmed 11 Dec 2026 00:53, "حطه ونقطه")
Exact text, posted from @NumbersInMotionTV and pinned, two lines, nothing added:
```
What age did YOUR country get knocked out at?
🌍 Subscribe and watch the full game (193 countries → 1) on the channel!
```
Posted and pinned on 11 Dec 2026 at 00:55 Cairo, from @NumbersInMotionTV, and verified live: the watch page shows
"Pinned by @NumbersInMotionTV" above the comment. Nothing was added to the text.

## Shorts queue and pinned comments (approved by Ahmed 9 Dec 2026 20:55)
All seven lines share the closing line: `🌍 Subscribe and watch the full game (193 countries → 1) on the channel!`

| Public date 17:00 | Video | Title | Pinned question | Pin state |
|---|---|---|---|---|
| 9 Dec | `k0B4OadT6S0` | One point decides USA vs China | USA or China, which one did you expect to win? | **live**, verified "Pinned by @NumbersInMotionTV" |
| 10 Dec | `MwrLco0lGDY` | Only 79 of 193 Countries Have Ever Played a World Cup | Has YOUR country ever played in a World Cup? | **live**, verified "Pinned by @NumbersInMotionTV" |
| 11 Dec | `EM53C9CnVpA` | Italy Missed the 2026 World Cup, So One Rule Kicked Them Out | Who else should have been at the 2026 World Cup? | **live** 11 Dec 17:31 Cairo, verified "Pinned by @NumbersInMotionTV" |
| 12 Dec | `ozv8Z4KfT08` | One Country Survives All 14 Rules: Last Country in the World Group Chat | Which rule would knock YOUR country out first? | **live** 12 Dec 17:19 Cairo, verified "Pinned by @NumbersInMotionTV" |
| 14 Dec | `jv9yafgYi0s` | Britain and Portugal knocked out. Round 3. | Which neighbour knocked YOUR country out? | queued, wake set for 17:10 Cairo |
| 17 Dec | `xwTI4W0fQAk` | The longest-living country does NOT win this | Which country gained the most years since 1960? | queued, wake set for 17:10 Cairo |
| 18 Dec | `u4NDWgvg8Ww` | China and the US both out before Kuwait | Did YOUR country clear the bar at 80? | queued, wake set for 17:10 Cairo |

Each queued pin is posted from the channel account, on the day the Short goes public, only after the page title is checked against the row above, then pinned through the comment menu and confirmed with YouTube's "Pin this comment?" dialog.

## Related video on the Shorts
Checked 10 Dec 22:38: the "Related video" field exists on the 14, 17 and 18 Dec Shorts as a dropdown in each Short's details panel, and its value is **None** on all three. Nothing was set, because that edit has not been approved.

## Related video: not yet approved
Ahmed has not approved setting Related video on the Shorts. Do not set it until he does.

## Master file status (checked 11 Dec 2026, after the 15:31 workspace reset)
**Verdict: reproducible replacement.** The original master is gone; a full-quality one can be rebuilt from this repo.

- The 45,782,088-byte `out/life/long_1080p.mp4` no longer exists on any path we hold. It was in `/downloads/nimlife/` on the machine that was reset, and it was never transferred anywhere: the package sent on 9 Dec carried the 720p review copy, the thumbnails and the metadata, not the master. Nothing in `/downloads`, `/home` or `/tmp` holds an mp4.
- What IS committed and sufficient to rebuild: `data/chat_life/script.json`, `rounds.json`, `music.mp3` and all voice takes in `data/chat_life/vo/`; `remotion_life/` with `public/timeline.json`, 271 flag SVGs and 271 flag PNGs; `life_timeline.py`, `life_data.py`, `life_thumb.py`; the metadata, shorts plan and thumbnails under `out/life/`.
- Rebuild path, as documented in CHAT_REMOTION_METHOD.md: `npm install` in `remotion_life`, then
  `npx remotion render src/index.ts Main out/main_silent.mp4 --concurrency=2 --crf=20` (about 40 minutes on 2 cores),
  then the loudness pass (`loudnorm=I=-14`) and the mux `-c:v copy -c:a aac -b:a 192k -movflags +faststart`.
- How close: visually the same video, because every input is committed. Not byte-identical: `remotion_life/package.json` is
  tracked but its `package-lock.json` is not, so `npm install` today resolves the `^4.0.548` ranges to whatever Remotion and
  React versions are current, and the encoder build differs. The archive encode itself is not recorded as an exact command
  anywhere; crf 20 plus the copy-mux is the documented default and is what produced the ~45 MB file.
- The published video `438hImH3Nq0` on YouTube carries the compressed upload master, not the archive master.
