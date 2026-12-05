#!/usr/bin/env python3
"""World Group Chat: 193 countries in a group chat, an Admin removes them by rules (neighbour-relative, then absolute).
  python3 chatvid.py data            -> data/chat_wc/rounds.json + prints the rounds
  python3 chatvid.py frames --at 1,20 --out out/chat_frames
  python3 chatvid.py long --out out/chat_long.mp4
"""
import argparse, json, math, os, random, subprocess, sys, tempfile
from multiprocessing import Pool
import numpy as np
import pandas as pd
from PIL import Image, ImageDraw
import lcs
from lcs import *   # sprite, flag, put, card, band, xmark, font, fit, ctext, colours, audio, music, ORDER, LABEL, CODE

W, H = 1920, 1080
rv.W, rv.H, rv._BGIMG = W, H, None
HERE = os.path.dirname(os.path.abspath(__file__))
FPS = 30
GREY, MUTE = (120, 124, 140), (92, 98, 120)

# ------------------------------------------------------------------ data
def build_rounds():
    cj = json.load(open(os.path.join(HERE, "data/chat/countries.json")))
    nb = {c["cca3"]: c["borders"] for c in cj}
    D = pd.read_csv(os.path.join(HERE, "data/lcs/base3.csv"))
    D = D[D.name != "Vatican City"].set_index("iso3")
    D.loc["FRA", "tz"] = 12
    alive = set(D.index)
    N = lambda i: [n for n in nb.get(i, []) if n in alive and n != i]
    nm = lambda i: D.loc[i, "name"]
    FMT = {"area": lambda v: f"{v:,.0f} km²", "pop": lambda v: (f"{v/1e6:.1f}M people" if v >= 1e6 else f"{v/1e3:.0f}K people"),
           "co2pc": lambda v: f"{v:.1f} t CO₂ per person", "net": lambda v: f"{v:.0f}% online",
           "renewables_share_elec": lambda v: f"{v:.1f}% renewable", "density": lambda v: f"{v:.0f} people per km²"}
    SPEC = [
        dict(kind="alone", rule="No land neighbours in the chat = nobody to talk to. Out.", card="NO LAND NEIGHBOURS", card2="→ OUT",
             src="Land borders · mledoze/countries", ep=None),
        dict(kind="nb", col="area", mode="small", rule="Smaller than ALL your neighbours? Out.", card="SMALLER THAN ALL", card2="NEIGHBOURS (AREA) → OUT",
             src="Land area · mledoze/countries", ep=None),
        dict(kind="nb", col="pop", mode="small", rule="Fewer people than ALL your neighbours? Out.", card="FEWER PEOPLE THAN ALL", card2="NEIGHBOURS → OUT",
             src="UN World Population Prospects 2024 · via Our World in Data", ep=None),
        dict(kind="nb", col="co2pc", mode="big", rule="More CO₂ per person than ALL your neighbours? Out.", card="MORE CO₂ PER PERSON", card2="THAN ALL NEIGHBOURS → OUT",
             src="Global Carbon Budget 2024 · via Our World in Data", ep=None),
        dict(kind="nb", col="net", mode="small", rule="Fewer people online than ALL your neighbours? Out.", card="LESS ONLINE THAN ALL", card2="NEIGHBOURS → OUT",
             src="World Bank / ITU · latest year available", ep=None),
        dict(kind="nb", col="area", mode="big", rule="Now it flips. BIGGER than ALL your neighbours? Out.", card="BIGGER THAN ALL", card2="NEIGHBOURS (AREA) → OUT",
             src="Land area · mledoze/countries", ep=None),
        dict(kind="nb", col="pop", mode="big", rule="More people than ALL your neighbours? Out.", card="MORE PEOPLE THAN ALL", card2="NEIGHBOURS → OUT",
             src="UN World Population Prospects 2024 · via Our World in Data", ep=None),
        dict(kind="nb", col="net", mode="big", rule="More people online than ALL your neighbours? Out.", card="MORE ONLINE THAN ALL", card2="NEIGHBOURS → OUT",
             src="World Bank / ITU · latest year available", ep=None),
        dict(kind="abs", col="renewables_share_elec", test=lambda v: not (v >= 50), rule="Under 50% of your electricity from renewables? Out.",
             card="UNDER 50% RENEWABLE", card2="ELECTRICITY → OUT", src="Ember & Energy Institute · via Our World in Data · latest year", ep="From Ep 2 · Round 9"),
        dict(kind="abs", col="density", test=lambda v: v > 100, rule="More than 100 people per km²? Too crowded. Out.",
             card="OVER 100 PEOPLE", card2="PER km² → OUT", src="UN population 2024 ÷ land area · OWID & mledoze", ep="Density rule: Ep 3 (it was over 300 then)"),
        dict(kind="abs", col="co2pc", test=lambda v: v < 1, rule="Under 1 tonne of CO₂ per person? Out.",
             card="UNDER 1 TONNE CO₂", card2="PER PERSON → OUT", src="Global Carbon Budget 2024 · via Our World in Data", ep="CO₂ per person: Ep 1 and Ep 3"),
        dict(kind="abs", col="net", test=lambda v: not (v >= 85), rule="Under 85% of people online? Out.",
             card="UNDER 85% OF PEOPLE", card2="ONLINE → OUT", src="World Bank / ITU · latest year available", ep="From Ep 1 · Round 8"),
        dict(kind="abs", col="area", test=None, final=True, rule="FINAL. Smaller land area leaves the chat.",
             card="FINAL: SMALLER", card2="AREA → OUT", src="Land area · mledoze/countries", ep="Area rules: Ep 1, 2 and 3"),
    ]
    out = []
    for k, s in enumerate(SPEC):
        before = sorted(alive)
        info = []
        if s["kind"] == "alone":
            o = {i for i in alive if not N(i)}
            ex = [dict(who=nm(i), text=None) for i in o]
        elif s["kind"] == "nb":
            o, near, outinfo = set(), [], []
            for i in alive:
                ns = N(i)
                if not ns: continue
                v = D.loc[i, s["col"]]
                l = [(D.loc[n, s["col"]], n) for n in ns if D.loc[n, s["col"]] == D.loc[n, s["col"]]]
                if v != v or not l: continue
                if s["mode"] == "small":
                    ref = min(l)
                    if v < ref[0]: o.add(i); outinfo.append((i, v, ref, v / ref[0]))
                    else: near.append((i, v, ref, v / ref[0] if ref[0] else 9))
                else:
                    ref = max(l)
                    if v > ref[0]: o.add(i); outinfo.append((i, v, ref, ref[0] / v if v else 9))
                    else: near.append((i, v, ref, (ref[0] / v if v else 9)))
            # closest calls: survivors nearest to the line; example outs: clear ones
            near.sort(key=lambda t: t[3] if s["mode"] == "small" else t[3])
            near = sorted(near, key=lambda t: (t[3] if s["mode"] == "small" else -t[3]))[:4] if s["mode"] == "small" else sorted(near, key=lambda t: -t[3])[:4]
            outinfo.sort(key=lambda t: t[3])
            ex = dict(out=[dict(who=nm(i), v=FMT[s["col"]](v), nbr=nm(r[1]), nv=FMT[s["col"]](r[0])) for i, v, r, _ in outinfo[:6]],
                      near=[dict(who=nm(i), v=FMT[s["col"]](v), nbr=nm(r[1]), nv=FMT[s["col"]](r[0])) for i, v, r, _ in near])
        else:
            if s.get("final"):
                al = sorted(alive, key=lambda i: D.loc[i, "area"])
                o = {al[0]}
                ex = dict(out=[dict(who=nm(al[0]), v=FMT["area"](D.loc[al[0], "area"]))], near=[dict(who=nm(al[1]), v=FMT["area"](D.loc[al[1], "area"]))])
            else:
                o = {i for i in alive if D.loc[i, s["col"]] == D.loc[i, s["col"]] and s["test"](D.loc[i, s["col"]])}
                if s["col"] == "net":
                    o |= {i for i in alive if D.loc[i, s["col"]] != D.loc[i, s["col"]]}
                ex = dict(out=[dict(who=nm(i), v=FMT[s["col"]](D.loc[i, s["col"]])) for i in sorted(o, key=lambda i: -abs(D.loc[i, s["col"]] - (50 if s["col"] == "renewables_share_elec" else 100 if s["col"] == "density" else 1 if s["col"] == "co2pc" else 85)))[:6]],
                          near=[dict(who=nm(i), v=FMT[s["col"]](D.loc[i, s["col"]])) for i in sorted(alive - o, key=lambda i: abs(D.loc[i, s["col"]] - (50 if s["col"] == "renewables_share_elec" else 100 if s["col"] == "density" else 1 if s["col"] == "co2pc" else 85)))[:4]])
        alive -= o
        r = dict(s); r.pop("test", None)
        r.update(idx=k + 1, out=sorted(nm(i) for i in o), left=len(alive), alive=sorted(nm(i) for i in alive), ex=ex)
        out.append(r)
    return out

def main_data():
    os.makedirs(os.path.join(HERE, "data/chat"), exist_ok=True)
    R = build_rounds()
    json.dump(R, open(os.path.join(HERE, "data/chat_wc/rounds.json"), "w"), indent=1, ensure_ascii=False)
    for r in R:
        print(r["idx"], r["card"], r["card2"], "out", len(r["out"]), "left", r["left"], r["out"][:5])
    print("winner", R[-1]["alive"])


# ------------------------------------------------------------------ script (messages, timing)
JOKE = {
    (1, "Australia"): "Wait, I'm a whole continent!", (1, "Cuba"): "No neighbours? I have the whole Caribbean.",
    (1, "Japan"): "Islands have feelings too.", (1, "Iceland"): "It was quiet here anyway.",
    (2, "Denmark"): "Germany next door is just big.", (2, "Costa Rica"): "Small and peaceful. Why is that a crime?",
    (2, "Estonia"): "Small, but we're very online.", (2, "Brunei"): "Size isn't everything.",
    (3, "Belgium"): "We have chocolate. Does that count?", (3, "Bolivia"): "Wait, we were just talking.",
    (4, "Argentina"): "It's the barbecue. It's always the barbecue.", (4, "Egypt"): "I'd like a recount.",
    (5, "Bulgaria"): "My connection dropped, I swear.", (5, "Chad"): "Loading... loading...",
    (6, "Germany"): "Too BIG? Since when is that a rule?", (6, "Italy"): "Mamma mia.", (6, "Brazil"): "I'm big, not rude.",
    (7, "India"): "More people than my neighbours is a crime now?", (7, "Hungary"): "Rude.", (7, "Iraq"): "Nobody asked me.",
    (8, "China"): "I'm online. That's the crime?", (8, "Belarus"): "Seen. Leaving.", (8, "Mali"): "Hello? Is this thing on?",
    (9, "Greece"): "49.7%! Admin, please.", (9, "Indonesia"): "I'm tropical, not green enough?",
    (10, "Netherlands"): "We're not crowded, we're cosy.", (10, "United Kingdom"): "We'll leave in an orderly queue.",
    (10, "Ethiopia"): "I'm not crowded. I'm popular.",
    (11, "Cameroon"): "Too clean? Really?", (11, "Mozambique"): "Out for polluting too little?!",
    (12, "Peru"): "Fine, I'll buy better Wi-Fi.", (12, "Namibia"): "The Wi-Fi is very far away.",
    (13, "Lithuania"): "Small. But still here until the last round.",
}
GENERIC_OUT = ["Rude.", "I want a recount.", "I was about to say something.", "Admin, we need to talk.", "Seen. Leaving anyway."]
NBTXT = {
    ("area", "small"): "I'm {v}. {nbr} next door is {nv}.", ("pop", "small"): "Only {v} here. {nbr} has {nv}.",
    ("co2pc", "big"): "I'm at {v}. {nbr} only {nv}.", ("net", "small"): "I'm at {v}. {nbr} is at {nv}.",
    ("area", "big"): "I'm {v}. My biggest neighbour {nbr} is {nv}.", ("pop", "big"): "I have {v}. {nbr} has {nv}.",
    ("net", "big"): "I'm at {v}. {nbr} is at {nv}.",
}
NEARTXT = {"small": "I'm {v}, {nbr} is {nv}. Close one.", "big": "I'm {v}, {nbr} is {nv}. Close one."}


class Chat:
    def __init__(self):
        self.R = json.load(open(os.path.join(HERE, "data/chat_wc/rounds.json")))
        self.names = ORDER
        self.msgs, self.removal, self.cards, self.ev, self.evt = [], {}, [], [], []
        self.build()
        self.layout()

    def msg(self, t, kind, text, who=None, mood="neutral"):
        self.msgs.append(dict(t=t, kind=kind, text=text, who=who, mood=mood))
        self.evt.append(t)
        self.ev.append((t, "pop" if kind != "sys" else "ding", 0.35))

    def build(self):
        R, t = self.R, 0.0
        for r in R:
            i, o = r["idx"], r["out"]
            t0 = t
            self.cards.append((t0 + (0.1 if i > 1 else 0.0), r))
            self.evt.append(t0 + (0.1 if i > 1 else 0.0))
            if i > 1: self.ev.append((t0, "whoosh", 0.5))
            if i == 9:   # old-rules transition before round 9 gets its own messages
                pass
            self.msg(t0 + (0.4 if i == 1 else 0.3), "admin", f"Rule {i}: {r['rule']}" if i < 13 else r["rule"])
            if i == 1:
                wave0, ex_t = 2.2, None
            else:
                ex = r["ex"]
                tt = t0 + 4.6
                if r["kind"] == "nb":
                    c = ex["out"][0] if i != 2 else next((e for e in ex["out"] if e["who"] == "Denmark"), ex["out"][0])
                    txt = NBTXT[(r["col"], r["mode"])].format(**c)
                    self.msg(tt, "country", txt, c["who"], "worried"); tt += 5.2
                    if ex["near"]:
                        n = ex["near"][0]
                        self.msg(tt, "country", NEARTXT[r["mode"]].format(**n), n["who"], "smug"); tt += 5.0
                else:
                    c = ex["out"][0]; n = ex["near"][0]
                    self.msg(tt, "country", f"{c['v']}. That's the cut?", c["who"], "worried"); tt += 5.0
                    self.msg(tt, "country", f"{n['v']}. I'm safe. For now.", n["who"], "smug"); tt += 5.0
                self.msg(tt, "admin", "Running the numbers..."); tt += 3.0
                wave0 = tt
            n = len(o)
            dur = max(1.2, min(5.5, 0.075 * n)) if n > 1 else 0.4
            order = sorted(o, key=lambda x: random.Random(hash((i, x)) % 10**6).random()) if i == 1 else sorted(o)
            for k, name in enumerate(order):
                tr = wave0 + dur * k / max(1, n)
                self.removal[name] = tr
                self.evt.append(tr)
                if k < 3 or k % 4 == 0 and n > 3 or n <= 3: self.ev.append((tr, "bonk", 0.5 if n > 3 else 0.8))
            t1 = wave0 + dur + 0.9
            self.msg(t1, "sys", f"{n} member{'s' if n != 1 else ''} removed. {r['left']} left.")
            t2 = t1 + 3.0
            outs = [x for x in o if (i, x) in JOKE]
            rest = [x for x in o if (i, x) not in JOKE]
            picks = [(x, JOKE[(i, x)]) for x in outs[:2]]
            rg = random.Random(i)
            while len(picks) < (1 if i == 13 else 3 if len(o) >= 5 else 2) and rest:
                x = rest.pop(rg.randrange(len(rest))); picks.append((x, rg.choice(GENERIC_OUT)))
            for x, jk in picks:
                self.msg(t2, "country", jk, x, "worried"); t2 += 4.0
            if i == 1:
                self.msg(t2, "admin", "Welcome to the World Group Chat. 193 members. One will survive."); t2 += 4.2
                self.msg(t2, "admin", "I compare you with your OWN neighbours. When a neighbour leaves, it stops counting."); t2 += 5.0
                self.msg(t2, "admin", "Last country in the chat wins."); t2 += 3.5
            if i == 8:
                self.msg(t2, "admin", "21 left. Nobody left to compare with, so straight numbers now."); t2 += 4.6
                self.msg(t2, "admin", "Some of these you may remember from Ep 1, 2 and 3. They're on the channel."); t2 += 5.0
            if i == 13:
                self.msg(t2, "admin", f"{r['alive'][0]} is the last country in the World Group Chat."); t2 += 3.2
                self.win_t = t2
            t = t2 + (1.8 if i < 13 else 0)
        self.t_win = self.win_t
        self.t_end = self.t_win + 12.0
        self.total = self.t_end + 18.0
        self.evt += [self.t_win, self.t_end, 4.6, 0.0]
        self.ev.append((self.t_win, "fanfare", 0.9))
        self.evt = sorted(set(round(x, 3) for x in self.evt))
        self.hits = [(c[0], "impact") for c in self.cards[1:]] + [(self.t_win, "drop")]

    # ---------------- layout
    def layout(self):
        d = ImageDraw.Draw(Image.new("RGB", (10, 10)))
        self.fN, self.fT, self.fS = font(28, "Black"), font(38, "SemiBold"), font(30, "Bold")
        y = 20
        for m in self.msgs:
            if m["kind"] == "sys":
                m["lines"], m["h"], m["w"] = [m["text"]], 54, d.textlength(m["text"], font=self.fS) + 50
            else:
                lines, cur = [], ""
                for w in m["text"].split():
                    if d.textlength((cur + " " + w).strip(), font=self.fT) > 690 and cur:
                        lines.append(cur); cur = w
                    else: cur = (cur + " " + w).strip()
                lines.append(cur)
                bw = max(d.textlength(l, font=self.fT) for l in lines) + 56
                if m["kind"] == "country": bw = max(bw, d.textlength(m["who"], font=self.fN) + 56)
                m["lines"], m["w"] = lines, bw
                m["h"] = max(100, 56 + 52 * len(lines) + (30 if m["kind"] == "country" else 6))
            m["y"] = y; y += m["h"] + 16
            m["bot"] = y
    def t_eff(self, t):
        import bisect
        k = bisect.bisect_right(self.evt, t) - 1
        if k < 0: return t
        return t if t < self.evt[k] + 0.9 else self.evt[k] + 0.9

    # ---------------- drawing
    def members(self, t):
        return 193 - sum(1 for v in self.removal.values() if v <= t)

    def draw_chat(self, img, t):
        PW, PH = 940, 840
        pan = Image.new("RGB", (PW, PH), CARD)
        d = ImageDraw.Draw(pan)
        vis = [m for m in self.msgs if m["t"] <= t]
        if vis:
            last = vis[-1]
            prev = vis[-2]["bot"] if len(vis) > 1 else 20
            k = ease_io((t - last["t"]) / 0.3)
            bottom = prev + (last["bot"] - prev) * k
            off = max(0, bottom - PH)
            for m in vis:
                yy = m["y"] - off
                if yy + m["h"] < -10 or yy > PH: continue
                a = min(1.0, (t - m["t"]) / 0.25)
                slide = (1 - ease(a)) * 24
                yy += slide
                if m["kind"] == "sys":
                    x0 = (PW - m["w"]) / 2
                    d.rounded_rectangle([x0, yy + 4, x0 + m["w"], yy + 50], radius=23, fill=(226, 228, 236), outline=GREY, width=2)
                    d.text((x0 + 25, yy + 8), m["lines"][0], font=self.fS, fill=MUTE)
                    continue
                ax, ay = 16 + 50, yy + 50
                adm = m["kind"] == "admin"
                if adm:
                    d.ellipse([ax - 44, ay - 44, ax + 44, ay + 44], fill=YEL, outline=INK, width=5)
                    ctext(d, ax, ay - 22, "A", font(46, "Black"), NAVY)
                else:
                    put(pan, sprite(m["who"], 60, m["mood"]), ax, ay)
                bx = 130
                fill = NAVY if adm else (255, 255, 255)
                tc = WHITE if adm else INK
                d.rounded_rectangle([bx + 5, yy + 8, bx + m["w"] + 5, yy + m["h"] - 4], radius=32, fill=SHADOW)
                d.rounded_rectangle([bx, yy + 4, bx + m["w"], yy + m["h"] - 8], radius=32, fill=fill, outline=INK, width=4)
                ty = yy + 14
                if adm:
                    d.text((bx + 28, ty), "ADMIN", font=self.fN, fill=YEL)
                else:
                    d.text((bx + 28, ty), m["who"], font=self.fN, fill=NAVY)
                ty += 42
                for ln in m["lines"]:
                    d.text((bx + 28, ty), ln, font=self.fT, fill=tc); ty += 52
        img.paste(pan, (60, 190))

    def frame(self, t):
        img = rv.bg_image()
        d = ImageDraw.Draw(img)
        # header
        card(d, (40, 24, 1880, 140), r=34)
        d.text((80, 38), "WORLD GROUP CHAT", font=font(70, "Black"), fill=NAVY)
        mem = self.members(t)
        if t < 4.6:
            pass
        f90 = font(92, "Black")
        nw = d.textlength(str(mem), font=f90)
        d.text((1850 - nw, 22), str(mem), font=f90, fill=RED if t - self.last_removal(t) < 0.4 else NAVY)
        fm = font(40, "Bold"); d.text((1850 - nw - 24 - d.textlength("members", font=fm), 66), "members", font=fm, fill=MUTE)
        d.text((1780, 78), "left" if False else "", font=font(30), fill=MUTE)
        # chat card
        card(d, (40, 160, 1010, 1050), r=34)
        self.draw_chat(img, t)
        d = ImageDraw.Draw(img)
        # rule card
        cur = [c for c in self.cards if c[0] <= t]
        if cur:
            t0, r = cur[-1]
            card(d, (1040, 160, 1880, 470), r=34)
            k = pop((t - t0) / 0.4)
            d.rounded_rectangle([1070, 186, 1290, 232], radius=22, fill=YEL, outline=INK, width=4)
            ctext(d, 1180, 190, f"ROUND {r['idx']} / {len(self.R)}", font(30, "Black"), INK)
            f1 = fit(d, r["card"], 54, 780)
            d.text((1070, 238 + (1 - k) * 18), r["card"], font=f1, fill=NAVY)
            f2 = fit(d, r["card2"], 48, 780)
            d.text((1070, 238 + f1.size * 1.22 + (1 - k) * 18), r["card2"], font=f2, fill=RED)
            d.text((1070, 432), "Source: " + r["src"], font=fit(d, "Source: " + r["src"], 24, 790, "Medium"), fill=MUTE)
            if r["ep"] and t - t0 > 1.0:
                kk = pop((t - t0 - 1.0) / 0.4)
                bw = min(790, d.textlength(r["ep"], font=font(30, "Black")) + 50)
                d.rounded_rectangle([1070, 368, 1070 + bw * kk, 418], radius=25, fill=YEL, outline=INK, width=4)
                if kk > 0.8: d.text((1095, 374), r["ep"], font=font(30, "Black"), fill=INK)
        # grid
        card(d, (1040, 490, 1880, 1050), r=34)
        cols, cw, chh, D0 = 17, 47.4, 43.0, 33
        for k, name in enumerate(self.names):
            cx = 1060 + (k % cols) * cw + cw / 2
            cy = 512 + (k // cols) * chh + chh / 2
            tr = self.removal.get(name)
            spr = sprite_small(name, D0)
            if tr is not None and t >= tr:
                put(img, spr, cx, cy, alpha=0.12)
                a = (t - tr)
                if a < 0.7:
                    d = ImageDraw.Draw(img)
                    xmark(d, cx, cy, 17 * (1 + max(0, 0.5 - a)))
            else:
                put(img, spr, cx, cy)
        d = ImageDraw.Draw(img)
        if t < 4.6:      # hook caption
            band(d, 960, 440, [("Is YOUR country", WHITE), ("still in the chat?", YEL)], font(84, "Black"))
        if t >= self.t_win:
            self.draw_winner(img, t)
        return img

    def last_removal(self, t):
        v = [x for x in self.removal.values() if x <= t]
        return max(v) if v else -9

    def draw_winner(self, img, t):
        w = self.R[-1]["alive"][0]
        a = min(1.0, (t - self.t_win) / 0.35)
        ov = Image.new("RGBA", (W, H), (238, 233, 222, int(255 * a))); img.paste(ov, (0, 0), ov)
        d = ImageDraw.Draw(img)
        if t < self.t_end:
            k = pop((t - self.t_win - 0.2) / 0.6)
            put(img, sprite(w, 440, "happy"), 960, 480, sx=max(0.01, k), sy=max(0.01, k))
            band(d, 960, 130, [("LAST COUNTRY IN THE CHAT:", WHITE), (w.upper(), YEL)], font(78, "Black"))
            msg = f"{w} won the latest World Cup (2026). Last one standing."
            ctext(d, 960, 840, msg, fit(d, msg, 48, 1500, "Bold"), INK)
            ctext(d, 960, 920, "Which rule would have knocked out YOUR country? Tell us in the comments.", fit(d, "x" * 70, 44, 1500, "Bold"), NAVY)
        else:
            band(d, 960, 90, [("Missed the other games?", WHITE), ("Watch them next", YEL)], font(74, "Black"))
            ctext(d, 960, 230, "Which rule would have knocked out YOUR country? Tell us in the comments.", font(44, "Bold"), INK)
            for bx, nm, lb in (((380, 330, 920, 640), "ep4.jpg", "EP 4"), ((1000, 330, 1540, 640), "ep3.jpg", "EP 3")):
                im, mk = ep_thumb(nm, bx[2] - bx[0], bx[3] - bx[1])
                img.paste(im, (bx[0], bx[1]), mk)
                d.rounded_rectangle(bx, radius=24, outline=SHADOW, width=4)
                lw = d.textlength(lb, font=font(30, "Black")) + 34
                d.rounded_rectangle([bx[0] + 18, bx[3] - 60, bx[0] + 18 + lw, bx[3] - 16], radius=22, fill=YEL, outline=INK, width=3)
                d.text((bx[0] + 35, bx[3] - 55), lb, font=font(30, "Black"), fill=INK)
            sub_button(img, d, 960, 820, self.t_end + 0.5, t, scale=1.3, line="Subscribe for the next game")


_EP = {}
def ep_thumb(name, w, h):
    k = (name, w, h)
    if k not in _EP:
        im = Image.open(os.path.join(HERE, "assets/wc_ep", name)).convert("RGB")
        s = max(w / im.width, h / im.height)
        im = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
        x = (im.width - w) // 2; y = (im.height - h) // 2
        im = im.crop((x, y, x + w, y + h))
        m = Image.new("L", (w, h), 0)
        ImageDraw.Draw(m).rounded_rectangle([0, 0, w - 1, h - 1], radius=24, fill=255)
        _EP[k] = (im, m)
    return _EP[k]

_SS = {}
def sprite_small(name, D):
    k = (name, D)
    if k not in _SS:
        pad = 6
        S = D + 2 * pad
        lay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        dd = ImageDraw.Draw(lay)
        c = S / 2
        dd.ellipse([c - D / 2 - 2, c - D / 2 - 2, c + D / 2 + 2, c + D / 2 + 2], fill=(255, 255, 255, 255), outline=INK + (255,), width=2)
        f = flag(CODE[name], D)
        lay.paste(f, (int(c - D / 2), int(c - D / 2)), f)
        dd.ellipse([c - D / 2, c - D / 2, c + D / 2, c + D / 2], outline=INK + (255,), width=2)
        _SS[k] = lay
    return _SS[k]


# ------------------------------------------------------------------ render
_CH = None
def _init():
    global _CH
    _CH = Chat()

def _chunk(args):
    f0, f1, path = args
    ch = _CH
    tmp = path[:-4] + ".part.mp4"
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
                           "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", tmp], stdin=subprocess.PIPE)
    last_te, buf = None, None
    for fi in range(f0, f1):
        te = ch.t_eff(fi / FPS)
        if te != last_te:
            buf = ch.frame(te).convert("RGB").tobytes(); last_te = te
        ff.stdin.write(buf)
    ff.stdin.close()
    if ff.wait() == 0: os.replace(tmp, path)
    return path

def soundtrack(ch, wav):
    out = music.track(ch.total, "race", seed=21, hits=ch.hits) * 0.42
    cache = {}
    for t0, name, gn in ch.ev:
        cache.setdefault(name, audio.SFX[name]())
        s = int(t0 * audio.SR); y = cache[name] * gn
        e = min(len(out), s + len(y))
        if s < len(out): out[s:e] += y[: e - s]
    out = out / (np.abs(out).max() + 1e-9) * 0.89
    audio.write_wav(wav, out)

def render(out, jobs=2):
    ch = Chat()
    nf = int(ch.total * FPS)
    tmp = tempfile.mkdtemp(prefix="chat_")
    nchunk = 12
    b = [nf * k // nchunk for k in range(nchunk + 1)]
    parts = [(b[k], b[k + 1], os.path.join(tmp, f"c{k:02d}.mp4")) for k in range(nchunk)]
    with Pool(jobs, initializer=_init) as p:
        done = p.map(_chunk, parts, chunksize=1)
    lst = os.path.join(tmp, "list.txt")
    open(lst, "w").write("".join(f"file '{x}'\n" for x in done))
    silent, wav = os.path.join(tmp, "v.mp4"), os.path.join(tmp, "a.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", silent], check=True)
    soundtrack(ch, wav)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", wav, "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", out], check=True)
    print("->", out, f"{ch.total:.1f}s")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", choices=["data", "frames", "long"])
    ap.add_argument("--at", default="")
    ap.add_argument("--out", default="out/chat")
    a = ap.parse_args()
    if a.mode == "data": main_data()
    elif a.mode == "frames":
        ch = Chat(); os.makedirs(a.out, exist_ok=True)
        print("total", round(ch.total, 1), "win", round(ch.t_win, 1), "cards", [round(c[0], 1) for c in ch.cards])
        for s in a.at.split(","):
            t = float(s); ch.frame(ch.t_eff(t)).convert("RGB").save(os.path.join(a.out, f"f_{t:06.1f}.jpg"), quality=88)
    else: render(a.out)
