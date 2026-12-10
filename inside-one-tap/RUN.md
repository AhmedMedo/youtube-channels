# Running the Inside One Tap video

Everything needed to rebuild an episode from this repo: the Remotion app in `app/`, the pipeline scripts in
`scripts/`, and the voice pack convention described in [`../VOICE.md`](../VOICE.md).

## What you need

- Node 18+ and npm (Remotion 4 is installed by `npm i`).
- A Chrome or Chromium binary. Set `REMOTION_BROWSER=/path/to/chrome`, or leave it unset and let Remotion
  download its own headless shell.
- `ffmpeg` and `ffprobe` on PATH.
- Python 3 with `numpy` for the audio mix.
- The episode's voice wavs (see "Voice pack" below). Nothing else.

## Install

```
cd inside-one-tap/app
npm i
```

## Episode layout

The app and the scripts are separate from the episode's media. A working folder for one episode looks like this,
and you run the pipeline from inside it:

```
my-episode/
  beats.json        the ten beats: id + spoken text (+ delivery notes)
  clips/            b01.wav ... b10.wav, the voice files as returned
  audio/            the same wavs plus mix.wav, written by build_audio.py
  out/              renders land here
```

## Voice pack

Voice is generated before anything else, with our own speech tool (Gemini TTS, voice Leda) - full detail and the
exact command shape in [`../VOICE.md`](../VOICE.md). Per episode you prepare:

```
vo_pack/list.txt      one line per beat: "<id> <voice>", e.g. "b01 Leda"
vo_pack/txt/<id>.txt  the line, word for word
vo_pack/ins/<id>.txt  delivery direction only, never spoken
```

Generate one wav per beat and put them in `clips/` and `audio/`, named after the beat id.

## Build the timeline, then the audio

```
export IOT_WORK="$PWD"          # episode folder; this is the default anyway
export IOT_APP=/path/to/repo/inside-one-tap/app

python3 /path/to/repo/inside-one-tap/scripts/build_timeline.py
python3 /path/to/repo/inside-one-tap/scripts/build_audio.py
```

- `build_timeline.py` reads the real duration of every clip with ffprobe (never word counts) and writes
  `app/public/timeline.json`: scene start times and durations, chapters, captions, and where each voice file sits.
- `build_audio.py` places each wav at its beat time, trims silence, adds the synthesized SFX and the procedural
  music bed, and writes `audio/mix.wav`. It imports `music.py` and `audio.py` from the repo's `shared/` folder.
- Env vars: `IOT_WORK` (episode folder), `IOT_APP` (the app), `IOT_AUDIO` (where the wavs and mix live, defaults to
  `$IOT_WORK/audio`).

## Render

Run from the episode folder so `$OUT` lands next to your media. `OUT` defaults to `./out`.

```
# a slice of the long video, by frame (30 fps)
OUT=$PWD/out /path/to/repo/inside-one-tap/app/scripts/seg.sh 0 450

# a vertical Short: composition S1, S2 or S3, by frame range
OUT=$PWD/out /path/to/repo/inside-one-tap/app/scripts/short.sh S1 0 450

# a PNG sequence, for resuming a long render
OUT=$PWD/out /path/to/repo/inside-one-tap/app/scripts/chunk.sh 450 900
```

Compositions are defined in `app/src/Root.tsx`: `Main` is the long video; `S1`, `S2` and `S3` are the Shorts, each
built from a slice of the same `timeline.json`, so a Short is a real vertical composition and never a crop of the
16:9.

Rendering settings that matter: `--gl=swiftshader` and `--concurrency=1` on a headless box, about 450 frames per
call. The local master is CRF 20; the upload copy is a CRF 24 re-encode, because Studio's upload cap is 25 MiB.

## Mux and upload

```
ffmpeg -i out/seg_0.mp4 -i audio/mix.wav -c:v copy -c:a aac -b:a 192k \
  -af loudnorm=I=-14:TP=-1.2 -shortest out/episode.mp4
```

Then the Studio steps are in [`PLAYBOOK.md`](PLAYBOOK.md).
