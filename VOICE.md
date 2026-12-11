# Voice pipeline, both channels

How a written beat becomes spoken audio on each channel, so someone picking this up can run it without asking.

Two engines are in use and they are not interchangeable:

| Channel | Engine | Voice | Whose account | Cost |
|---|---|---|---|---|
| Inside One Tap, Ep 1-4 | our own speech tool (`tools speak`), Gemini TTS | Leda | nobody's; runs on our side | none, no credits of any kind |
| Inside One Tap, from Ep 5 | ElevenLabs (connector `creative_generate_speech`), model `eleven_v4` | Ayla | Ahmed's ElevenLabs account | credits, see below |
| Numbers in Motion group-chat videos | ElevenLabs web Text to Speech, Eleven v4 | one per character, 8 in the cast | Ahmed's signed-in ElevenLabs session | credits, see below |

Labels used below:
- **Verified from files** - a build file, script or pack on disk says it, and it is quoted here.
- **Recorded from a later pack** - the Ep 1 and Ep 2 project folders no longer exist and this repo has no build files for them, so their engine is recorded only by what the Ep 3 and Ep 4 packs say about them.

---

## Inside One Tap

### Voice change, Ep 5 (Dec 11 2026)

From Ep 5 the narrator is **ElevenLabs Ayla** (voice id `b8JMPeNuVrqqWExQc8e9`, model `eleven_v4`),
chosen by Ahmed as the closest match to Leda. Ep 1-4 stay on Leda, as described below.

- Generated with the ElevenLabs connector's `creative_generate_speech`, one take per line, one call
  per beat. A call is never repeated to retry, because each call is charged.
- Delivery comes from ElevenLabs tags inside the line itself (`[whispering]`, `[excited]`), so the
  spoken text in `inside-one-tap/ep5/beats.json` is the full prompt; there are no direction files.
- The Shorts have their own three lines (`ep5/shorts_scripts.md`), about 481 credits for the three.
- Mixing is the same steps as below (`ep5/scripts/build_audio_ep5.py`). The Shorts mix
  (`build_shorts_audio_ep5.py`) places each voice line untrimmed at 0.15 s with its own accents and a
  quiz-style bed at 124 bpm normalized to 0.14.
- Not deterministic either: a re-generated line comes back with different timing, so the timeline,
  cues and mix must be rebuilt after it.

### Engine and voice, Ep 1-4 (verified from files)

- The tool is `tools speak`. The speaking reference describes it as Gemini TTS and names the model **Gemini 3.8 Flash TTS**.
- The channel narrator voice is **Leda**, Google's youthful female prebuilt voice.
- It needs no account of Ahmed's and spends no ElevenLabs credits. Ep 1-4 never called ElevenLabs.
- One voice for every beat of Ep 1-4: the packs handed the same narrator description to each episode. Ep 5 changed the voice on Ahmed's choice; see above.

### How a beat sheet becomes audio

A voice pack is a folder prepared from the episode's beats:

```
vo_pack/
  README.txt          what to generate, and the exact command shape
  list.txt            one line per beat: "<id> <voice>", e.g. "b01 Leda"
  txt/<id>.txt        the line, word for word - this is what gets spoken
  ins/<id>.txt        delivery direction only, never spoken
```

The README's instruction, which is the whole contract:

> For each line: `tools speak --voice <voice> --instructions-file ins/<id>.txt --text-file txt/<id>.txt`
> Text is read verbatim; instructions are delivery style only.

Rules that matter:

- `txt/<id>.txt` is read aloud exactly. No notes, labels or speaker names in it.
- `ins/<id>.txt` starts with the unchanged Ep 1 narrator description, then adds the beat's own direction. Keep that opening sentence byte-identical so the voice stays consistent across episodes.

### The fixed narrator prefix (verified from every Ep 4 direction file)

Every `ins/<id>.txt` begins with exactly this, then a space, then that beat's own direction:

> A cute, bubbly cartoon-mascot voice, like a friendly anime sidekick: bright, playful, high-spirited, lots of expressive pitch swings and a smile in every line, but still a young adult and not a child. Quick and lively, clear English.

Ep 4's ten direction files are committed at `inside-one-tap/scripts/vo_pack/ins/b01.txt` to `b10.txt`, with the
spoken lines as the `text` fields of `inside-one-tap/scripts/beats.json`. Together they are the full prompt set for
the episode, so the voice can be re-performed from the repo - but see the note on exactness below.
- One file per beat, named after the beat id, returned as `<id>.wav`. The episode's audio folder holds exactly those names.
- The returned wavs are then mixed locally; nothing in the render pipeline generates speech.

### Worked example, Ep 4 beat b01 (verified from files)

`vo_pack/list.txt`: `b01 Leda`

`vo_pack/txt/b01.txt` (spoken):

> You tap delete. The photo disappears. But here is the strange part. Nothing was actually erased. Your phone just stopped pointing at it. And it is still there, right now, waiting.

`vo_pack/ins/b01.txt` (direction, not spoken):

> A cute, bubbly cartoon-mascot voice, like a friendly anime sidekick: bright, playful, high-spirited, lots of expressive pitch swings and a smile in every line, but still a young adult and not a child. Quick and lively, clear English. Hook. Fast, conspiratorial, then slow right down on 'still there, right now'. Tiny pause before 'But here is the strange part'.

Generation:

```
tools speak --voice Leda --instructions-file vo_pack/ins/b01.txt --text-file vo_pack/txt/b01.txt
```

Output lands as `audio/b01.wav`. Repeat for b01 to b10; the pack's list names the voice for every line.

### Mixing (verified from files, `build_audio.py`)

1. `build_timeline.py` reads the real duration of every clip with ffprobe and writes `remotion_iot/public/timeline.json`, which carries `scenes` (id, start `t`, `dur`) and `vo` (beat id, start `t`, `dur`, file).
2. `build_audio.py` loads each `audio/<id>.wav`, trims near-silence at both ends (threshold 0.012 of peak), and adds it into a 44.1 kHz voice bus at the beat's `t` from `timeline.json`.
3. SFX are synthesized in `audio.py` and placed from scene times: a whoosh 0.18 s before each scene start, a pop at each scene end, plus accents tied to specific moments (the tap, the bin, the key breaking, the outro riser).
4. The music bed comes from `music.py` (`track(dur, style='quiz', seed=7, bpm=124, hits=...)`), normalized to 0.16 so it sits well under the voice.
5. Final mix: `voice * 0.95 + bed + sfx * 0.6`, normalized to 0.92, written to `audio/mix.wav`. Then the mux with loudness (`loudnorm I=-14`).
6. Shorts add no audio of their own. They are slices of the same master and the same wav files, so a re-record means re-running the mix and every Short cut from it.

Never estimate timing from word counts. If a line is re-recorded, rebuild the timeline first, then the mix.

### What regenerating can and cannot reproduce

- The voice identity: yes. Leda is a prebuilt voice of our own speech tool, not tied to an account or a machine.
- The prompts: yes, with the direction files and `beats.json` committed here.
- The exact audio: no. Speech generation is not deterministic - the same text, instructions and voice give a similar
  take with different pauses and timing. Nothing in the pipeline pins a seed or a model version.
- The knock-on: `timeline.json` is built from the real duration of each wav, so new wavs mean a new timeline, a new
  mix and re-cut Shorts. Rendered audio is therefore kept out of git, and if a shipped take ever needs reusing
  exactly, it has to be archived outside the repo.

### Ep 1 and Ep 2 (recorded from a later pack)

- The Ep 3 pack states the narrator is Leda, "same as Ep 1 and Ep 2", and both the Ep 3 and Ep 4 packs say their delivery direction starts from "the unchanged Ep 1 narrator description". That description is still in the packs today.
- Their project folders are gone and this repo has no build files for them. Nothing contradicts the record; it is simply not verifiable from a file of their own.

---

## Numbers in Motion group-chat videos

Source: `numbers-in-motion/CHAT_REMOTION_METHOD.md`, the method written for the rich-vs-neighbours episode built 6 Dec 2026 (verified from files).

- Engine: **ElevenLabs web Text to Speech, Eleven v4**, used in Ahmed's signed-in Chrome tab. Never his API key, never type passwords.
- Cast: one voice per character, kept the same across episodes. The rich-vs-neighbours cast was Admin "Philip - Quiet Authority", "Little Dude II - Cartoon Character", "Genie - Hilarious Sidekick", "Alan Ace - Nerdy Anime Cartoon Character", "Wendell - Grizzley troll character", "Odom - Upbeat, Energetic, Playful", "Milly - Cheerful Aussie Character", "Jessica - Playful, Bright, Warm".
- One generation per beat, single speaker block. Multi-speaker generations cannot be split reliably.
- Files: `data/chat_rich/vo/<beat>.mp3`, one per beat, mapped by download timestamp order; then `rich_timeline.py` trims silence and mixes voices with synthesized SFX and the music bed.
- Credit figure: about **3,000 credits for 4,690 characters** across 67 beats. That is **measured on that one episode, not a rule** - treat it as a scale reference only, and read the live balance before a new episode.

The one long is made first and the Shorts are cut from it, so credits are spent once per episode.

---

## Rules that apply to both

- No keys, tokens, passwords or account details belong in this repo. The Numbers in Motion ElevenLabs path is a signed-in browser session, and the Inside One Tap Ep 5 path is the ElevenLabs connector; neither puts a key in a file.
- Record the engine, the voice and the model in the episode's own notes when it ships, so the next person does not have to infer it from a pack.
- If a voice changes for any reason, write it down here and in the channel playbook in the same commit.
