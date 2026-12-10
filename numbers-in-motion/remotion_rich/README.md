# Remotion renderer for the group-chat episodes (Theme A, night chat)

## Setup from a clean clone
Nothing in `public/` is committed, so a fresh clone has to build it before it can render.

1. `npm install` in this folder.
2. Create `public/flags/` and copy the 271 flag SVGs into it from inside the repo:
   `mkdir -p public/flags && cp ../remotion_life/public/flags/*.svg public/flags/`
   (The life episode tracks the same 271 files, so a clean clone already has them. The original source was the
   `flag-icons` package, but `node_modules` is gitignored, so do not rely on `vendor/node_modules` being there.)
3. Build the timeline and the audio mix: `python3 ../rich_timeline.py`. It writes `public/timeline.json` and
   `out/rich/audio_master.wav`. It defaults to this folder; set `RICH_RM` only to point somewhere else.
4. Render: `npx remotion render src/index.ts Main out/main_silent.mp4 --concurrency=2` (about 40 minutes on 2 cores),
   Shorts: S1, S2, S3.
5. Mux with the loudness-normalised mix (-14 LUFS).
6. Thumbnails: `python3 shoot_thumb.py`, which loads `thumb.html` from this folder.

Never commit flags, renders, wavs or masters; the playbook rule is notes, scripts, data and IDs only.
