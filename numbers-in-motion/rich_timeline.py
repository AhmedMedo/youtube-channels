"""Builds the timeline (rich_rm/public/timeline.json) and the master audio mix for the
'Richer than ALL your neighbours' group-chat episode.

Inputs : data/chat_rich/script.json, data/chat_rich/rounds.json, data/chat_rich/vo/<beat>.mp3
Outputs: <RM>/public/timeline.json, out/rich/audio_master.wav
"""
import json, os, re, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
RM = os.environ.get("RICH_RM", os.path.join(HERE, "remotion_rich"))
OUT = os.path.join(HERE, "out", "rich")
os.makedirs(OUT, exist_ok=True)
SR = 48000

S = json.load(open(os.path.join(HERE, "data/chat_rich/script.json")))
R = json.load(open(os.path.join(HERE, "data/chat_rich/rounds.json")))
NAME = R["name"]; CC = R["cca2"]; GDP = R["gdp"]
ISO = {v: k for k, v in NAME.items()}
ISO.update({"United States": "USA", "United Kingdom": "GBR"})
ALL = sorted([k for k in NAME if k in CC], key=lambda k: NAME[k])
assert len(ALL) == 193, len(ALL)


def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def trim(a, thr=0.004):
    """drop leading/trailing silence, keep 40 ms pads"""
    idx = np.where(np.abs(a) > thr)[0]
    if not len(idx):
        return a
    s = max(0, idx[0] - int(.04 * SR)); e = min(len(a), idx[-1] + int(.08 * SR))
    return a[s:e]


VO = {b["id"]: trim(load(os.path.join(HERE, "data/chat_rich/vo", b["id"] + ".mp3"))) for b in S["beats"]}

# ---------------------------------------------------------------- timeline
ev = []          # visual events
voice = []       # (t, beat id)
sfx = []         # (t, kind, gain, pitch)
t = 0.35
alive = list(ALL)
RULE_BEATS = {f"r{i}a" for i in range(1, 12)} | {"f1"}
LONELY_AT = {"r2h": 2, "r4e": 4, "r6e": 6}
SPOKE = {}       # round -> isos that speak that round (for card flags)
for b in S["beats"]:
    if b["who"] not in ("Admin", "Wife"):
        SPOKE.setdefault(b["r"], []).append(ISO[b["who"]])


def sweep(at, outs, label, rnd):
    global alive
    outs = [o for o in outs if o in alive]
    before = len(alive)
    alive = [a for a in alive if a not in outs]
    ev.append(dict(type="sweep", t=round(at, 3), out=outs, before=before, after=len(alive), label=label, r=rnd))
    n = len(outs)
    for i in range(min(n, 14)):
        sfx.append((at + 0.05 + i * min(0.06, 0.8 / max(n, 1)), "x", 0.35 if n > 6 else 0.5, 1 + (i % 5) * 0.06))
    sfx.append((at + 0.95, "swish", 0.35, 1))
    return at + 1.65


def names(outs, k=2):
    nm = [NAME[o] for o in outs]
    return ", ".join(nm[:k]) + (f" +{len(nm) - k}" if len(nm) > k else "")


for b in S["beats"]:
    bid, r = b["id"], b["r"]
    d = len(VO[bid]) / SR
    who = b["who"]
    if bid in RULE_BEATS:
        rd = R["rounds"][r] if r <= 11 else R["rounds"][12]
        outs = rd["out"] + rd["lonely"] if r in (3, 5, 7) else rd["out"]
        spk = [x for x in SPOKE.get(r, []) if x in outs]
        flags = (spk + [o for o in outs if o not in spk])[:6] if r != 12 else []
        ev.append(dict(type="card", t=round(t, 3), dur=round(d + 1.25, 3), r=r, rule=b["screen"].split(": ", 1)[-1],
                       n=len(outs), flags=[CC[f] for f in flags], final=r == 12))
        ev.append(dict(type="msg", t=round(t + 0.2, 3), id=bid, who="Admin", text=b["screen"], silent=True, r=r))
        sfx.append((t, "whoosh", 0.6, 1)); sfx.append((t + 0.3, "boom", 0.55, 1))
        voice.append((t + 0.45, bid))
        t = t + 0.45 + d + 0.8
        if r == 12:
            ev.append(dict(type="final", t=round(t, 3), rows=[dict(iso=k, cc=CC[k], name=NAME[k], gdp=GDP[k], gap=v)
                                                                for k, v in rd["detail"].items()], world=R["world"]))
            sfx.append((t, "swish", 0.4, 1))
            t += 1.4
        else:
            t = sweep(t + 0.1, outs, f"{names(outs)} removed by Admin", r) + 0.25
        continue
    # ordinary beat: typing indicator then bubble
    typing = 0.5 if who != "Wife" else 0.2
    ev.append(dict(type="typing", t=round(t, 3), who=who, dur=typing))
    t += typing
    m = dict(type="msg", t=round(t, 3), id=bid, who=who, text=b["screen"], r=r, vdur=round(d, 3))
    if who not in ("Admin", "Wife"):
        m["cc"] = CC[ISO[who]]
    ev.append(m)
    sfx.append((t, "notif" if who == "Wife" else "pop", 0.45, 1.0 if who == "Admin" else 1.12))
    voice.append((t + 0.12, bid))
    m["vt"] = round(t + 0.12, 3)
    end = t + 0.12 + d
    if bid == "i4":
        t = sweep(end + 0.1, R["rounds"][0]["out"], "4 countries removed by Admin", 0) + 0.2
        continue
    if bid in LONELY_AT:
        rr = LONELY_AT[bid]
        lone = R["rounds"][rr]["lonely"]
        sweep(t + 0.6, lone, f"{names(lone, 3)} lost their last neighbour", rr)
    if bid == "f6":
        ev.append(dict(type="winner", t=round(t + 0.3, 3), iso="SRB", cc=CC["SRB"]))
        sfx.append((t + 0.3, "ding", 0.7, 1)); sfx.append((t + 0.45, "confetti", 0.5, 1))
        alive = ["SRB"]
    gap = 0.38 if who != "Admin" else 0.45
    t = end + gap

T_END_TALK = t
ev.append(dict(type="outro", t=round(t + 0.3, 3)))
DUR = round(t + 7.0, 2)

for e in ev:
    if e["type"] == "msg":
        e.setdefault("vt", None)
for i, (vt, bid) in enumerate(voice):
    for e in ev:
        if e["type"] == "msg" and e["id"] == bid:
            e["vt"] = round(vt, 3); e["vdur"] = round(len(VO[bid]) / SR, 3)

TL = dict(fps=30, dur=DUR, all=[dict(iso=k, cc=CC[k], name=NAME[k]) for k in ALL], events=ev,
          rounds=len(R["rounds"]) - 1)
os.makedirs(os.path.join(RM, "public"), exist_ok=True)
json.dump(TL, open(os.path.join(RM, "public", "timeline.json"), "w"), ensure_ascii=False)
json.dump(dict(voice=[(round(a, 3), b) for a, b in voice], sfx=sfx, dur=DUR), open(os.path.join(OUT, "audio_events.json"), "w"))

# ---------------------------------------------------------------- audio
N = int(DUR * SR)
vo = np.zeros(N, np.float32)
for vt, bid in voice:
    a = VO[bid]; s = int(vt * SR); vo[s:s + len(a)] += a[:max(0, N - s)]
pk = np.percentile(np.abs(vo[np.abs(vo) > 0.01]), 99.5)
vo *= 0.72 / pk

rng = np.random.default_rng(7)


def env(n, a=0.003, d=0.1):
    tt = np.arange(n) / SR
    return np.minimum(1, tt / a) * np.exp(-tt / d)


def synth(kind, p):
    if kind == "pop":
        n = int(.12 * SR); tt = np.arange(n) / SR
        f = 900 * p * np.exp(-tt * 18) + 380 * p
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .035)
    if kind == "notif":
        out = []
        for f in (1318, 1760):
            n = int(.16 * SR); tt = np.arange(n) / SR
            out.append(np.sin(2 * np.pi * f * tt) * env(n, .002, .07) + .3 * np.sin(4 * np.pi * f * tt) * env(n, .002, .04))
        return np.concatenate(out)
    if kind == "x":
        n = int(.09 * SR); tt = np.arange(n) / SR
        f = 300 * p * np.exp(-tt * 10)
        return (np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .35 + np.sin(2 * np.pi * np.cumsum(f) / SR) * .6) * env(n, .001, .03)
    if kind in ("whoosh", "swish"):
        L = .45 if kind == "whoosh" else .3
        n = int(L * SR); w = rng.standard_normal(n)
        # moving one-pole lowpass
        y = np.zeros(n); c0, c1 = (0.02, 0.35) if kind == "whoosh" else (0.08, 0.5)
        acc = 0.0
        cs = np.linspace(c0, c1, n)
        for i in range(n):
            acc += cs[i] * (w[i] - acc); y[i] = acc
        e = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
        return y * e * 1.6
    if kind == "boom":
        n = int(.5 * SR); tt = np.arange(n) / SR
        f = 140 * np.exp(-tt * 6) + 45
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .002, .18)
    if kind == "ding":
        n = int(1.6 * SR); tt = np.arange(n) / SR
        return sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / dd) for f, a, dd in
                   ((1046.5, .6, .9), (1568, .35, .6), (2093, .25, .4), (2637, .15, .3)))
    if kind == "confetti":
        n = int(1.2 * SR); y = np.zeros(n)
        for _ in range(40):
            s = rng.integers(0, n - 3000); f = rng.uniform(2000, 5000); m = 2500
            tt = np.arange(m) / SR
            y[s:s + m] += np.sin(2 * np.pi * f * tt) * np.exp(-tt / .01) * rng.uniform(.2, .5)
        return y
    raise ValueError(kind)


fx = np.zeros(N, np.float32)
for at, kind, g, p in sfx:
    a = synth(kind, p).astype(np.float32) * g
    s = int(at * SR); fx[s:s + len(a)] += a[:max(0, N - s)]

mus = load(os.path.join(HERE, "data/chat_rich/music.mp3"))
loop = []
xf = int(2 * SR)
cur = mus.copy()
while len(cur) < N + SR:
    fade = np.linspace(0, 1, xf)
    cur = np.concatenate([cur[:-xf], cur[-xf:] * (1 - fade) + mus[:xf] * fade, mus[xf:]])
mus = cur[:N]
mus *= 0.5 / (np.percentile(np.abs(mus), 99.5) + 1e-9)
# ducking from voice envelope
e = np.convolve(np.abs(vo), np.ones(int(.05 * SR)) / int(.05 * SR), mode="same")
act = (e > 0.01).astype(np.float32)
k = int(.35 * SR)
act = np.convolve(act, np.ones(k) / k, mode="same")
act = np.clip(act * 1.6, 0, 1)
gain = 0.30 - 0.20 * act          # 0.30 when idle, 0.10 under voice
fade_in = np.minimum(1, np.arange(N) / (0.6 * SR)); fade_out = np.minimum(1, (N - np.arange(N)) / (3.0 * SR))
mix = vo + fx * 0.55 + mus * gain * fade_in * fade_out
mix = mix / max(1.0, np.abs(mix).max() / 0.95)
st = np.stack([mix, mix], 1)
import wave
with wave.open(os.path.join(OUT, "audio_master.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype("<i2").tobytes())
print("duration", DUR, "s  events", len(ev), " talk ends", round(T_END_TALK, 1))
