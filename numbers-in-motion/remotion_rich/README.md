# Remotion renderer for the group-chat episodes (Theme A, night chat)

Setup: `npm i`, then copy `vendor/node_modules/flag-icons/flags/1x1/*.svg` to `public/flags/`.
Timeline + audio: `python3 ../rich_timeline.py` (writes `public/timeline.json` and `out/rich/audio_master.wav`; set RICH_RM to this folder).
Render: `npx remotion render src/index.ts Main out/main_silent.mp4 --concurrency=2` (about 40 min on 2 cores), Shorts: S1/S2/S3.
Then mux with the loudness-normalised mix (-14 LUFS). Thumbnails: `python3 shoot_thumb.py`.
