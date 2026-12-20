"""Voice-clip check for group-chat episodes (added 20 Dec 2026, approved by Ahmed).

Why: the tourism episode lost 14% of viewers between 0:26 and 0:30 on one Admin line that took 11.6 s
for ten words. Across heat, tourism and height, the [pause] tags in the voice text left 40-50 s of
silence inside the clips of every episode.

What it does:
  tighten(a, sr)  shortens every silence inside a clip to at most MAX_GAP_S (0.25 s)
  check(...)      flags a clip that is
                  - slow: longer than 0.45 s per spoken word + 0.8 s (numbers counted as said),
                  - too long: over 5 s (7 s for the explain line), or
                  - saying much more than the bubble shows (tourism o6 said 27 words, the screen showed 10).

Use in a new <topic>_timeline.py, right after the clips are loaded and trimmed:

    from voice_check import tighten, check
    VO = {bid: tighten(a, SR) for bid, a in VO.items()}
    check(S["beats"], VO, SR, report=os.path.join(OUT, "voice_check.txt"))   # raises if a clip is still too long

Set VOICE_CHECK=warn to print the problems and carry on instead of stopping the build.

Run on its own to look at an episode's clips (nothing is changed):
    python3 voice_check.py data/chat_height
"""
import glob
import json
import os
import re
import subprocess
import sys

import numpy as np

SEC_PER_WORD = 0.45   # seconds per spoken word (numbers count as said: "28.07" = 5 words)
SLACK_S = 0.8
MAX_LINE_S = 5.0      # longest clip for any line
MAX_EXPLAIN_S = 7.0   # the one Admin line that explains the game
VOICE_VS_SCREEN = 1.6 # the voice may say up to 1.6x the words on screen (+3), numbers spelled out
MAX_GAP_S = 0.25      # longest silence kept inside a clip
GAP_MIN_S = 0.30      # silences shorter than this are left alone
SILENCE_RMS = 0.01
FRAME_S = 0.01

def _int_words(n):
    if n < 20:
        return 1
    if n < 100:
        return 1 if n % 10 == 0 else 2
    if n < 1000:
        return 2 + (_int_words(n % 100) if n % 100 else 0)
    if n < 1_000_000:
        return _int_words(n // 1000) + 1 + (_int_words(n % 1000) if n % 1000 else 0)
    return _int_words(n // 1_000_000) + 1 + (_int_words(n % 1_000_000) if n % 1_000_000 else 0)


def spoken_words(text):
    """Words a voice will say: [tags] and emoji dropped, digits counted as spoken, hyphens split."""
    t = re.sub(r"\[[^\]]*\]", " ", text)
    n = 0
    for tok in re.findall(r"\d[\d,]*(?:\.\d+)?|[A-Za-z']+", t.replace("-", " ")):
        if tok[0].isdigit():
            whole, _, dec = tok.replace(",", "").partition(".")
            n += _int_words(int(whole)) + ((1 + len(dec)) if dec else 0)
        else:
            n += 1
    return n


def allowed_s(text):
    return SEC_PER_WORD * spoken_words(text) + SLACK_S


def tighten(a, sr):
    """Shorten every silence longer than GAP_MIN_S inside a clip to MAX_GAP_S (with short fades)."""
    fr = max(1, int(FRAME_S * sr))
    n = len(a) // fr
    if n < 3:
        return a
    rms = np.sqrt((a[:n * fr].reshape(n, fr) ** 2).mean(1))
    quiet = rms < SILENCE_RMS
    half = int(MAX_GAP_S * sr) // 2
    fade = int(0.01 * sr)
    cuts = []                      # (start, end) sample ranges to drop
    i = 1
    while i < n - 1:
        if quiet[i]:
            j = i
            while j < n and quiet[j]:
                j += 1
            if j < n and (j - i) * FRAME_S >= GAP_MIN_S:
                cuts.append((i * fr + half, j * fr - half))
            i = j
        else:
            i += 1
    if not cuts:
        return a
    parts, pos = [], 0
    for s, e in cuts:
        seg = a[pos:s].copy()
        if pos and len(seg) > fade:
            seg[:fade] *= np.linspace(0, 1, fade, dtype=a.dtype)
        if len(seg) > fade:
            seg[-fade:] *= np.linspace(1, 0, fade, dtype=a.dtype)
        parts.append(seg)
        pos = e
    tail = a[pos:].copy()
    if len(tail) > fade:
        tail[:fade] *= np.linspace(0, 1, fade, dtype=a.dtype)
    parts.append(tail)
    return np.concatenate(parts)


def _screen_words(text):
    return spoken_words(re.sub(r"[^\w\s.,'-]", " ", text))


def problems(b, d):
    """Reasons a voiced beat of d seconds breaks the rules (empty list = fine)."""
    text = b.get("text") or b.get("screen", "")
    w = spoken_words(text)
    out = []
    if d > SEC_PER_WORD * w + SLACK_S:
        out.append(f"slow: {d:.1f}s for {w} spoken words (max {SEC_PER_WORD * w + SLACK_S:.1f}s)")
    cap = MAX_EXPLAIN_S if b.get("explain") else MAX_LINE_S
    if d > cap:
        out.append(f"too long: {d:.1f}s (max {cap:.0f}s), split or cut the line")
    sw = _screen_words(b.get("screen", ""))
    if sw and w > VOICE_VS_SCREEN * sw + 3:
        out.append(f"voice says more than the screen: {w} spoken words, {sw} on screen")
    return out


def check(beats, VO, sr, report=None, mode=None):
    """Check every voiced beat. Returns [(id, reasons)]. Stops the build unless VOICE_CHECK=warn."""
    mode = mode or os.environ.get("VOICE_CHECK", "strict")
    rows, bad = [], []
    for b in beats:
        bid = b.get("id")
        if bid not in VO:
            continue
        d = len(VO[bid]) / sr
        why = problems(b, d)
        rows.append(f"{'FIX' if why else 'ok '} {bid:<6} {d:5.2f}s  {b.get('screen', '')[:60]}  {'; '.join(why)}")
        if why:
            bad.append((bid, why))
    if report:
        with open(report, "w") as f:
            f.write("\n".join(rows) + "\n")
    if bad:
        msg = f"{len(bad)} voice clips break the rules:\n" + "\n".join(f"  {b}: {'; '.join(w)}" for b, w in bad)
        if mode == "strict":
            raise SystemExit(msg)
        if mode == "warn":
            print("WARNING:", msg)
    return bad


def _load(path, sr):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"],
                         capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32).copy()
    idx = np.where(np.abs(a) > 0.008)[0]
    return a[max(0, idx[0] - int(.015 * sr)):idx[-1] + int(.045 * sr)] if len(idx) else a


if __name__ == "__main__":
    folder = sys.argv[1]
    sr = 24000
    S = json.load(open(os.path.join(folder, "script.json")))
    raw, tight = {}, {}
    for b in S["beats"]:
        f = glob.glob(os.path.join(folder, "vo", b["id"] + ".*"))
        if b.get("v") and f:
            raw[b["id"]] = _load(f[0], sr)
            tight[b["id"]] = tighten(raw[b["id"]], sr)
    t0 = sum(len(a) for a in raw.values()) / sr
    t1 = sum(len(a) for a in tight.values()) / sr
    print(f"{len(raw)} clips, {t0:.1f} s of voice, {t1:.1f} s after tightening ({t0 - t1:.1f} s of silence removed)")
    b0 = check(S["beats"], raw, sr, mode="quiet")
    b1 = check(S["beats"], tight, sr, mode="quiet")
    print(f"Clips to fix: {len(b0)} as recorded, {len(b1)} after tightening")
    for bid, why in b1:
        print(f"  {bid}: {'; '.join(why)}")
