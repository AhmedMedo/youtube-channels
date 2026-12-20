# Group-chat episodes, v2: Remotion + ElevenLabs (built 6 Dec 2026)

This is how the "Richer than ALL your neighbours" episode was made, step by step, so the next person can make the next
one the same way. Reference episode: long `RBmtu3CfqDQ` (7:14), Shorts `F6g5eSq2Fw8`, `dq4QE6uD85w`, `Ic6ZaKe2YGQ`.

## Why this format
Studio data (6 Dec): the 193-country group-chat long got about 750 views and 17 watch hours, against 215 views and
3 hours for Last Country Standing ep 4. Ahmed chose to keep the group-chat idea with a new look and real character
voices. One long video is made first and the Shorts are cut from it, so ElevenLabs credits are spent once.

## Pipeline at a glance
| Step | Tool | File(s) |
|---|---|---|
| 1. Data + rounds | Python, World Bank API (fetched in Ahmed's Chrome) | `rich_data.py` → `data/chat_rich/base.csv`, `rounds.json` |
| 2. Script (beats) | written by hand, JSON | `data/chat_rich/script.json` |
| 3. Voices | ElevenLabs web Text to Speech, Eleven v4, in Ahmed's Chrome | `data/chat_rich/vo/<beat>.mp3` |
| 4. Timeline + audio mix | Python + numpy + ffmpeg | `rich_timeline.py` → `remotion_rich/public/timeline.json`, `out/rich/audio_master.wav` |
| 5. Video | Remotion 4 (React), rendered with local Chrome | `remotion_rich/src/Chat.tsx`, `Root.tsx` |
| 6. Mux + loudness | ffmpeg (`loudnorm I=-14`) | `out/rich/rich_main.mp4`, `rich_S1..S3.mp4` |
| 7. Thumbnails | HTML page + Playwright screenshot | `remotion_rich/thumb.html`, `shoot_thumb.py` |
| 8. Upload | Ahmed drags the files into Studio; the metadata is filled in in Chrome | see "Upload" below |

## 1. Data and rounds
- GDP per capita: World Bank `NY.GDP.PCAP.CD`, latest year 2019–2024 per country. The build machine can't reach the API, so it
  was fetched from a Chrome tab (`api.worldbank.org/v2/country/all/indicator/NY.GDP.PCAP.CD?format=json&per_page=2000&date=2019:2024`),
  compacted to CSV with JS in the page, then read off the page. World average 2024 = $13,717.
- Land borders: mledoze/countries (Sri Lanka–India border removed).
- `rich_data.py` plays the game: intro (no data, 4 out) → no land neighbours → 3× richer/poorer than ALL neighbours still
  in the chat (with "lonely" removals when a country loses its last neighbour) → 4 plain-number rounds → final = closest
  to the world average. Every claim on screen comes from `rounds.json` (e.g. Bangladesh $2,593 vs India $2,592).

## 2. Script
`script.json` = `voices` (role → ElevenLabs voice name) + 67 `beats`: `{id, r (round), who, v (voice role), text, screen}`.
- `text` is what is spoken, with v4 audio tags (`[deadpan]`, `[outraged]`, `[pause]` …). `screen` is the shorter bubble text.
- Rule beats are `r1a … r11a` and `f1`; they show the yellow rule card. Admin closes each round with the count.
- Comedy devices that work: a straight-faced Admin, countries reacting to their own elimination, a running joke
  (Bangladesh/India $1), the Admin's wife texting mid-game (shown as a phone notification), a punchy winner line.
- Cast used: Admin = "Philip - Quiet Authority"; Little Dude II, Genie, Alan Ace, Wendell, Odom, Milly (Aussie Character),
  Jessica. Keep one voice per character across episodes.

## 3. Voices (ElevenLabs, ~3,000 credits for 4,690 characters)
- Use Ahmed's signed-in ElevenLabs tab in Chrome. Never use his API key, never type passwords.
- Generate **one beat per generation** with a single speaker block. Multi-speaker generations can't be split reliably
  (pauses inside a line are longer than the gaps between speakers).
- Mute autoplay first (re-run after any reload):
  `const _p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){this.muted=true;this.volume=0;return _p.apply(this,arguments)}`
- Loop per beat: click editor → cmd+a → type text → Generate (888,565) → wait ≤10 s → player download (1432,672).
  Switch voice: block's voice chip → More voices → search → hover row → Use → **Escape** (the modal stays open
  otherwise and the next text goes nowhere). Check the voice chip before generating; one beat came out in the wrong voice.
- Downloads land in `~/Downloads` as `ElevenLabs_<timestamp>_<voice>_….mp3`. Map files to beats by timestamp order,
  copy them into `~/Downloads/nim_rich_vo/<beat>.mp3`, stage them, then check duration vs text length.

## 4. Timeline + audio (`rich_timeline.py`)
- Trims silence from every clip, then lays out events in seconds: `typing` (0.5 s "X is typing…") → `msg` bubble → voice
  0.12 s later → gap 0.38–0.45 s. Rule beats: `card` (whoosh + boom) with the voice, then a `sweep` that removes that
  round's countries. Final: `final` board, then `winner` (ding + confetti), then `outro` (7 s still for the end screen).
- Audio is mixed in numpy: voices + synthesized SFX (pop, notif, x, whoosh, swish, boom, ding, confetti) + the music bed
  "Number Funhouse" (made by Ahmed in ElevenLabs Music) looped with 2 s crossfades and ducked under the voice.
  **From 20 Dec 2026 the music comes from `music_bed.py`** (game show track for the first half, electro swing for the
  second, 0.18 in silence and 0.06 under a voice). "Number Funhouse" is only for re-building episodes made before then.
- **From 20 Dec 2026:** right after the clips are loaded and trimmed, run them through `voice_check.py`
  (`VO = {k: tighten(v, SR) for k, v in VO.items()}` then `check(S["beats"], VO, SR, report=...)`), and build the music with
  `music_bed.build_bed(N, SR, load)` mixed at `mix_gain(act_full)`. Write voice text by `DIALOGUE_RULES.md` (no `[pause]` tags).
- Output: `timeline.json` (read by Remotion) and `audio_master.wav`. Then `ffmpeg -af loudnorm=I=-14:TP=-1.2` → `audio_master_ln.wav`.

## 5. Video (Remotion, `remotion_rich/`)
- Setup: `npm i` (remotion@4, @remotion/cli, react 18, @fontsource/nunito); copy flag SVGs from
  `vendor/node_modules/flag-icons/flags/1x1/` to `public/flags/`. `remotion.config.ts` points at `/usr/bin/google-chrome`.
- Design "Theme A, night chat" (Ahmed approved): bg `#0B1626`, panel `#10213A`, header `#152B49`, country bubble
  `#1E3A60`, Admin bubble `#FFC23D`, OUT red `#FF4D5A`, names `#7FC4FF`; Nunito 700–900. Round flag faces with
  cartoon eyes that blink and look around; the speaker's face bobs while talking.
- Everything is a pure function of time `t` from `timeline.json`: chat items, header ("X is typing…", round chip),
  side grid (alive countries re-laid out bigger as the count drops; removed ones get a red X, grey out, then the survivors
  slide into place), counter that ticks and shakes, rule card, wife notification, final bar board with the world-average
  line, crown + confetti, outro. Motion follows the `motion-design-rules` skill (ease-out-back pops, staggered X marks).
- Compositions in `Root.tsx`: `Main` 1920x1080 and `S1/S2/S3` 1080x1920. A Short = the same component with `layout:'V'`,
  `from` = start second in the episode, and a hook card for the first 3 s; only messages after `from` are shown.
- Render: `npx remotion render src/index.ts Main out/main_silent.mp4 --concurrency=2 --crf=20` (≈40 min for 7 min on
  2 cores; Shorts ≈5 min each). Always render a few stills first: `npx remotion still src/index.ts Main x.png --frame=N`.
- Mux: `ffmpeg -i main_silent.mp4 -i audio_master_ln.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart`.
  Shorts: same, with `-ss <from> -t <duration>` on the audio and short fades.

## 6. Thumbnails
`thumb.html?v=a|b` (big text + flag faces with red X), screenshot at 1280x720 with Playwright (`shoot_thumb.py`).
A = "RICHER THAN YOUR NEIGHBOURS? OUT!" (Luxembourg, USA, Switzerland), B = "KICKED OUT FOR $1" (Bangladesh vs India).

## 7. Upload and settings (YouTube Studio, Ahmed's Chrome)
- Files over 3.8 MB can't go through the browser tool: copy them to `Documents/Number of Motions/<episode>/`, Ahmed
  drags them into Studio's upload dialog, then each draft is filled in (Edit draft).
- Title and description: set with JS `execCommand('insertText')` on the dialog's `#textbox` fields (fast, keeps emoji).
- Long: thumbnail A (file input in the dialog), playlist Last Country Standing, not for kids, no paid promotion,
  **AI use = Yes**, tags, end screen (template "1 video, 1 subscribe", start at the outro), schedule.
  Then on the edit page: A/B Testing → Thumbnail only → upload B into the 2nd slot's file input → Set test → Save.
  Translations page: ar/es/fr/pt/hi title + description (titles ≤100 chars).
- Shorts: title with #shorts, description with the long's link + AI-voice line, playlist, AI = Yes, schedule.
- Schedule: long at the time Ahmed gives; **one Short the same day as the long** (Ahmed, 6 Dec), the rest on free days
  at 17:00 (check Studio's Shorts tab for taken days first). Ask Ahmed before scheduling anything without a time.
- After the long is public: Related video on every Short → the long; post + pin the approved comments.

## Costs and timings (this episode)
ElevenLabs ≈3,000 credits · voice generation ≈25 min of browser work · render ≈40 min long + 15 min Shorts ·
upload + settings ≈15 min.

## Next episode checklist
1. New topic → new `<topic>_data.py` producing `rounds.json` (same shape) → new `script.json` with the same cast.
2. Generate voices, stage them, run the timeline script (point it at the new data folder), render stills, render, mux.
3. Thumbnails A/B, metadata (title, chapters from the card times, sources, AI disclosure), upload, schedule.
