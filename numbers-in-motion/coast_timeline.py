"""Builds the timeline (remotion_coast/public/timeline.json) and the master audio mix for the
"No Beach? You're OUT" episode (Only 1 Survives, 26 Dec 2026).

Inputs : data/chat_coast/script.json, data/chat_coast/rounds.json, data/chat_coast/vo/<beat>.mp3
Outputs: remotion_coast/public/timeline.json, out/coast/audio_master.wav, out/coast/voice_check.txt
New vs cities: the bar in km travels with every card (header chip + rising sea in the side panel), the finalists' bars stay
hidden until each one says its number (`reveal`), and a "together" row joins the board when Norway calls for help (`stack`).
"""
import json, os, glob, subprocess
import numpy as np
from music_bed import build_bed, mix_gain
from voice_check import tighten, check

HERE = os.path.dirname(os.path.abspath(__file__))
RM = os.environ.get("COAST_RM", os.path.join(HERE, "remotion_coast"))
OUT = os.path.join(HERE, "out", "coast")
os.makedirs(OUT, exist_ok=True)
SR = 48000

S = json.load(open(os.path.join(HERE, "data/chat_coast/script.json")))
R = json.load(open(os.path.join(HERE, "data/chat_coast/rounds.json")))
NAME = R["name"]; CC = R["cca2"]; ARR = R["h"]
NR = len(R["rounds"]) - 1  # rule rounds, final excluded
WIN_ISO = R["winner"]
ISO = {v: k for k, v in NAME.items()}
ISO.update({"United States": "USA", "United Kingdom": "GBR", "Türkiye": "TUR", "North Korea": "PRK",
            "South Korea": "KOR", "Russia": "RUS", "Iran": "IRN", "Vietnam": "VNM", "Bolivia": "BOL",
            "Venezuela": "VEN", "Syria": "SYR", "Laos": "LAO", "Moldova": "MDA", "Tanzania": "TZA",
            "Czechia": "CZE", "United Arab Emirates": "ARE", "Saudi Arabia": "SAU", "South Africa": "ZAF",
            "New Zealand": "NZL", "Costa Rica": "CRI", "Sri Lanka": "LKA", "Myanmar": "MMR"})
ALL = sorted([k for k in NAME if k in CC], key=lambda k: NAME[k])
assert len(ALL) == 193


def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def trim(a, thr=0.008):
    idx = np.where(np.abs(a) > thr)[0]
    if not len(idx):
        return a
    s = max(0, idx[0] - int(.015 * SR)); e = min(len(a), idx[-1] + int(.045 * SR))
    return a[s:e]


def vo_path(bid):
    for ext in (".mp3", ".webm", ".wav"):
        p = os.path.join(HERE, "data/chat_coast/vo", bid + ext)
        if os.path.exists(p):
            return p
    raise FileNotFoundError(bid)


VO = {b["id"]: tighten(trim(load(vo_path(b["id"]))), SR) for b in S["beats"] if b.get("v")}
check(S["beats"], VO, SR, report=os.path.join(OUT, "voice_check.txt"), mode=os.environ.get("VOICE_CHECK", "warn"))

# ---------------------------------------------------------------- timeline
INTRO_END = 4.2
ev = []
voice = []
sfx = []
t = 0.6
alive = list(ALL)
RULE_BEATS = {f"r{i}a" for i in range(1, NR + 1)} | {"f1"}
SPOKE = {}
for b in S["beats"]:
    if b["who"] not in ("Admin", "System", "Notif"):
        assert b["who"] in ISO, b["who"]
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
    return at + 1.15


def fmt(v):
    return f"{v:,.0f} km"


def names(outs, k=2):
    nm = [NAME[o] for o in outs]
    return ", ".join(nm[:k]) + (f" +{len(nm) - k}" if len(nm) > k else "")


for b in S["beats"]:
    bid, r = b["id"], b["r"]
    who = b["who"]
    if b.get("kind") == "sys":
        ev.append(dict(type="sys", t=round(t, 3), text=b["screen"], r=r))
        sfx.append((t, "pop", 0.3, 0.8))
        t += 0.5 if b.get("fast") else 1.7
        continue
    if b.get("kind") == "notif":
        ev.append(dict(type="notif", t=round(t, 3), title=b["title"], text=b["screen"], dur=2.7, r=r))
        sfx.append((t, "notif", 0.45, 1))
        t += 2.5
        continue
    d = len(VO[bid]) / SR
    if bid in RULE_BEATS:
        rd = R["rounds"][r]
        outs = rd["out"]
        final = (r == NR)
        spk = [x for x in SPOKE.get(r, []) if x in outs]
        flags = (spk + [o for o in outs if o not in spk])[:6] if not final else []
        ev.append(dict(type="card", t=round(t, 3), dur=round(d + 0.85, 3), r=r, rule=b["screen"].split(": ", 1)[-1],
                       n=len(outs), bar=rd.get("bar"), flags=[CC[f] for f in flags], final=final, alive=len(alive)))
        ev.append(dict(type="msg", t=round(t + 0.2, 3), id=bid, who="Admin", text=b["screen"], silent=True, r=r))
        sfx.append((t, "whoosh", 0.6, 1)); sfx.append((t + 0.3, "boom", 0.55, 1))
        voice.append((t + 0.35, bid))
        t = t + 0.35 + d + 0.4
        if final:
            six = R["rounds"][NR - 1]["out"] + list(rd["detail"].keys())
            say = {ISO[x["who"]]: x["id"] for x in S["beats"] if x.get("reveal")}
            rows = [dict(iso=k, cc=CC[k], name=NAME[k], temp=ARR[k], label=fmt(ARR[k]), alive=k in alive, say=say.get(k)) for k in six]
            rows = sorted(rows, key=lambda x: (x["alive"], -x["temp"] if not x["alive"] else 0))
            rows = sorted([x for x in rows if x["alive"]], key=lambda x: -x["temp"]) + sorted([x for x in rows if not x["alive"]], key=lambda x: -x["temp"])
            ev.append(dict(type="final", t=round(t, 3), rows=rows, bar=R["rounds"][NR - 1]["bar"], bar_label="Last bar: 40,000 km",
                           lo=0, hi=212000, team=[CC[k] for k in R["team"]], team_sum=R["team_sum"], team_label=fmt(R["team_sum"])))
            sfx.append((t, "swish", 0.4, 1))
            t += 1.4
        else:
            t = sweep(t + 0.1, outs, f"{names(outs)} removed by Admin", r) + 0.1
        continue
    if b.get("bonus"):
        rows = [dict(iso=L["iso"], cc=CC[L["iso"]], name=NAME[L["iso"]], per=L["per"], arr=L["arr"], pop=L["pop"]) for L in R["bonus"]]
        ev.append(dict(type="sys", t=round(t, 3), text="Admin changed the scoreboard", r=r))
        ev.append(dict(type="bonus", t=round(t, 3), rows=rows))
        for i in range(len(rows)):
            sfx.append((t + 0.3 + i * 0.12, "pop", 0.35, 1.0 + i * 0.05))
        t += 1.3
    typing = 0.3
    ev.append(dict(type="typing", t=round(t, 3), who=who, dur=typing))
    t += typing
    m = dict(type="msg", t=round(t, 3), id=bid, who=who, text=b["screen"], r=r, vdur=round(d, 3))
    if b.get("ch"):
        m["ch"] = b["ch"]
    if who != "Admin":
        m["cc"] = CC[ISO[who]]
    ev.append(m)
    sfx.append((t, "pop", 0.45, 1.0 if who == "Admin" else 1.12))
    voice.append((t + 0.08, bid))
    m["vt"] = round(t + 0.08, 3)
    end = t + 0.08 + d
    if b.get("stack"):
        ev.append(dict(type="stack", t=round(end - 0.5, 3)))
        sfx.append((end - 0.5, "whoosh", 0.6, 1))
    if b.get("reveal"):
        ev.append(dict(type="reveal", t=round(t + 0.35, 3), cc=CC[ISO[who]]))
        sfx.append((t + 0.35, "swish", 0.4, 1))
    if b.get("win"):
        wt = end - 0.9
        ev.append(dict(type="winner", t=round(wt, 3), iso=WIN_ISO, cc=CC[WIN_ISO]))
        sfx.append((wt, "ding", 0.7, 1)); sfx.append((wt + 0.15, "confetti", 0.5, 1))
    if b.get("crown"):
        ct = end - 1.6
        ev.append(dict(type="crown", t=round(ct, 3), iso=WIN_ISO, cc=CC[WIN_ISO], name=NAME[WIN_ISO],
                       temp=ARR[WIN_ISO], label=f"{fmt(ARR[WIN_ISO])} of coastline", dur=4.2))
        sfx.append((ct, "ding", 0.7, 1)); sfx.append((ct + 0.15, "confetti", 0.5, 1))
    if b.get("crown2"):
        bt = end - 1.8
        top = R["bonus"][0]
        ev.append(dict(type="bcrown", t=round(bt, 3), iso=top["iso"], cc=CC[top["iso"]]))
        sfx.append((bt, "ding", 0.7, 1)); sfx.append((bt + 0.15, "confetti", 0.5, 1))
    if b.get("explain"):
        INTRO_END = end + 0.3
    gap = 0.24 if who != "Admin" else 0.28
    t = end + gap

T_END_TALK = t
ev.append(dict(type="outro", t=round(t + 0.3, 3)))
DUR = round(t + 5.5, 2)

for e in ev:
    if e["type"] == "msg":
        e.setdefault("vt", None)

TL = dict(fps=30, dur=DUR, introEnd=round(INTRO_END, 3), all=[dict(iso=k, cc=CC[k], name=NAME[k]) for k in ALL], events=ev,
          rounds=NR, winner=WIN_ISO)
os.makedirs(os.path.join(RM, "public"), exist_ok=True)
json.dump(TL, open(os.path.join(RM, "public", "timeline.json"), "w"), ensure_ascii=False)
json.dump(dict(voice=[(round(a, 3), b) for a, b in voice], sfx=sfx, dur=DUR), open(os.path.join(OUT, "audio_events.json"), "w"))

# ---------------------------------------------------------------- audio
N = int(DUR * SR)
vo = np.zeros(N, np.float32)
for vt, bid in voice:
    a = VO[bid]; s = int(vt * SR); vo[s:s + len(a)] += a[:max(0, N - s)]
nz = np.abs(vo)[np.abs(vo) > 0.01]
pk = np.percentile(nz, 99.5) if nz.size else 1.0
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

CARDS = [e["t"] for e in ev if e["type"] == "card"]
mus = build_bed(N, SR, load, switch_s=CARDS[len(CARDS) // 2] - 0.5)  # switch tracks on a round card near half time

# voice activity envelope, computed on a 1 kHz grid to keep memory small
hop = SR // 1000
nv = N // hop + 1
small = np.zeros(nv, np.float32)
absv = np.abs(vo)
for i in range(nv):
    seg = absv[i * hop:(i + 1) * hop]
    small[i] = seg.mean() if seg.size else 0.0
del absv
act = (small > 0.01).astype(np.float32)
k = 35
act = np.convolve(act, np.ones(k) / k, mode="same").astype(np.float32)
act = np.clip(act * 1.6, 0, 1)
act_full = np.repeat(act, hop)[:N]
del act, small

mix = vo
del vo
mix += fx * 0.55
del fx
fade_in = np.minimum(1, np.arange(N, dtype=np.float32) / (0.6 * SR))
fade_out = np.minimum(1, (N - np.arange(N, dtype=np.float32)) / (3.0 * SR))
mix += mus * mix_gain(act_full) * fade_in * fade_out
del mus, act_full, fade_in, fade_out
peak = np.abs(mix).max()
if peak > 0.95:
    mix *= 0.95 / peak
import wave
with wave.open(os.path.join(OUT, "audio_master.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    step = 1000000
    for i in range(0, N, step):
        chunk = mix[i:i + step]
        st = np.stack([chunk, chunk], 1)
        w.writeframes((st * 32767).astype("<i2").tobytes())
print("duration", DUR, "s  events", len(ev), " talk ends", round(T_END_TALK, 1), " clips", len(VO))
