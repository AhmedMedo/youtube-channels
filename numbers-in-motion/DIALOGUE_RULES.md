# Dialogue rules for Only 1 Survives episodes (20 Dec 2026)

Ahmed asked for dialogue that is more fun and never boring. These rules come from the last three episodes
(heat, tourism, height) and from the channel's retention data. `voice_check.py` enforces the voice-length rules
in the timeline build.

## What was slowing the episodes down
- **Silence inside the voice clips.** The voice text carried 36 to 57 `[pause]` tags per episode. They left
  36 s (heat), 45 s (tourism) and 40 s (height) of silence inside the clips. Height would have run 5:29 instead of 6:10
  with those silences cut to a quarter second.
- **A no-data round first.** Tourism and height opened with "no number on record? Out." The first elimination that
  is about the topic came at 0:43 (tourism) and 0:51 (height).
- **One long line at the worst moment.** Tourism `o6` (0:23): the bubble showed 10 words, the voice said 27, over 11.6 s.
  The share of viewers still watching fell from 62% to 48% between 0:26 and 0:30.
- **Counting lines and long numbers.** "Nine out. One hundred eighty left." repeats the counter on screen.
  "Number ten. Benin, twenty-eight point oh seven. Number eleven…" took 8 s in heat.
- **Admin talks too much.** Height: 38 of 75 lines were Admin's (51%).

## The rules
1. **First 12 seconds:** the topic is said and the first real elimination happens. Countries with no data go out in
   Rule 1 together with the first bar ("Under 158 cm, or never measured? Out."), never in a round of their own.
2. **The explain line** (13 Dec rule) stays, at most 7 s. Every other line is at most 5 s and about 12 spoken words.
3. **No `[pause]` tags** in the voice text. Use punctuation. The build shortens any silence inside a clip to 0.25 s.
4. **The voice says what the bubble says.** Only numbers may be spelled out longer.
5. **One number per line,** said short ("one fifty-five", "twenty-eight"). The exact value goes on screen.
6. **After every sweep, a removed country reacts first,** then Admin's one-liner. Two to four reactions per round.
7. **No voiced counting lines.** The counter shows how many are left. Use a silent system message if needed.
8. **Admin has at most 40% of the lines.** Admin reads the rules and gives short punchlines; the countries carry the jokes.
9. **Two or three running gags,** set up in the first minute and paid off later (height: "How tall are YOU?" and the
   Short Kings group). One callback in the final round.
10. **Never the same joke shape twice in a row.** Mix brag, excuse, panic, alliance, roast, side DM, notification.
    "Survives by a tiny margin" at most twice per episode.
11. **Something new on screen at least every 15 s** besides a new bubble: a card, a sweep, a notification, a side group,
    a sticker.

## Example: the height episode's first minute, rewritten with these rules
Same data and the same cast. Timings are estimates at the voices' real pace (0.43 s a spoken word, silences cut).

**Before (published):** explain line (8.8 s), Netherlands, Latvia, Rule 1 "No height on record? Out." (4 out) at 0:18,
South Sudan, Admin, Monaco, "4 out. 189 left.", Netherlands asks Admin's height, Rule 2 "Under 158 cm" at 0:46,
first real sweep at 0:51, then Timor-Leste and Bangladesh. **One real elimination in the first minute, 13 countries out.**

**After:**
| Time | Who | Line |
|---|---|---|
| 0:01 | Admin | 193 countries. One bar: height. It rises every round. Too short? You're out. |
| 0:08 | Card | Rule 1: Under 158 cm, or never measured? Out. |
| 0:12 | Sweep | 13 out |
| 0:13 | Timor-Leste | 155.5 cm. Small country, small people. On brand 😌 |
| 0:18 | Bangladesh | Out by 7 MILLIMETRES?! 😩 |
| 0:20 | Admin | You lost to a pea. |
| 0:23 | System | Bangladesh created the group Short Kings 👑 |
| 0:25 | South Sudan | Never measured?! We're FAMOUS for being tall! |
| 0:29 | Admin | Famous isn't a number. |
| 0:31 | Monaco | We weren't measured. We were appraised 💎 |
| 0:35 | Netherlands | Finally. A game I was born for 😏 |
| 0:39 | Latvia | Born for it? We'll see 🙂 |
| 0:41 | Netherlands | Quick question, Admin. How tall are YOU? 👀 |
| 0:45 | Admin | Irrelevant. Rule 2. |
| 0:47 | Card | Rule 2: Under 162 cm? Out. |
| 0:51 | Sweep | 41 out |
| 0:53 | India | 1.4 billion people. Nobody reaches the top shelf 📦 |
| 0:58 | Saudi Arabia | 161.8 cm. I'll stand on an oil barrel 🛢️ |
| 1:03 | Admin | No barrels. |
| 1:05 | Egypt | 162.005 cm... am I still here? 😰 |
| 1:09 | Admin | Egypt stays. By 0.05 mm. A hair. A thin one. |

**Two real eliminations and 54 countries out in the first minute.** Admin has 6 of 16 lines. The counting line is gone,
and the Netherlands rivalry and the Admin's-height gag are both set up before 0:45.
