"""Background music for group-chat episodes, from 20 Dec 2026 on (approved by Ahmed).

Two tracks replace the old 60 s "Number Funhouse" loop:
  data/music/game_show.mp3      first half of the episode  (vidIQ Lyria, royalty-free, ~176 s)
  data/music/electro_swing.mp3  second half, final rounds  (vidIQ Lyria, royalty-free, ~175 s)

Levels (Ahmed: "not too loud in the background"): 0.18 when nobody speaks, 0.06 under a voice
(was 0.30 and 0.10). Published episodes keep their old mix; only new episodes use this file.

Use in a new <topic>_timeline.py, in place of the old music block:

    from music_bed import build_bed, mix_gain
    mus = build_bed(N, SR, load)                      # load(path) -> mono float32 at SR
    ...
    mix += mus * mix_gain(act_full) * fade_in * fade_out

`act_full` is the 0..1 voice-activity envelope the timeline scripts already compute.
Pass switch_s=<time of a round card near the middle> to change tracks on a round instead of at
exactly half time.
"""
import os
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
TRACKS = (os.path.join(HERE, "data/music/game_show.mp3"),
          os.path.join(HERE, "data/music/electro_swing.mp3"))
GAIN_SILENT = 0.18
GAIN_UNDER_VOICE = 0.06
XFADE_S = 2.0


def mix_gain(act):
    """Music gain from the voice-activity envelope (1 = someone is talking)."""
    return GAIN_SILENT - (GAIN_SILENT - GAIN_UNDER_VOICE) * act


def _cut_tail_fade(a, sr):
    """Drop a fade-out at the end of a track so a crossfade never lands in a dip."""
    w = sr // 2
    n = len(a) // w
    if n < 8:
        return a
    rms = np.sqrt((a[:n * w].reshape(n, w) ** 2).mean(1))
    ref = np.median(rms)
    k = n
    while k > n - 16 and rms[k - 1] < 0.6 * ref:
        k -= 1
    return a[:k * w]


def _xfade_concat(a, b, n):
    n = min(n, len(a), len(b))
    if n <= 0:
        return np.concatenate([a, b])
    f = np.linspace(0, 1, n, dtype=np.float32)
    mid = a[-n:] * (1 - f) + b[:n] * f
    return np.concatenate([a[:-n], mid, b[n:]])


def _fill(src, length, xf):
    """src repeated with crossfades until it is `length` samples long (no loop if it fits)."""
    out = src
    while len(out) < length:
        out = _xfade_concat(out, src, xf)
    return out[:length]


def build_bed(N, sr, load, switch_s=None):
    """Music bed of N samples: track 1 until switch_s (default half time, or earlier if track 1
    runs out), then track 3, looped with a crossfade only if the episode is longer than both."""
    xf = int(XFADE_S * sr)
    t1, t2 = (_cut_tail_fade(load(p).astype(np.float32), sr) for p in TRACKS)
    t1 *= 0.5 / (np.percentile(np.abs(t1), 99.5) + 1e-9)
    t2 *= 0.5 / (np.percentile(np.abs(t2), 99.5) + 1e-9)
    sw = int((switch_s if switch_s is not None else N / sr / 2) * sr)
    sw = min(sw, len(t1) - xf)  # never loop track 1: its quiet intro would come back mid-episode
    sw = max(xf, min(sw, N - xf))
    first = _fill(t1, sw + xf, xf)
    second = _fill(t2, N - sw + xf, xf)
    bed = _xfade_concat(first, second, 2 * xf)[:N]
    if len(bed) < N:
        bed = np.pad(bed, (0, N - len(bed)))
    return bed.astype(np.float32)
