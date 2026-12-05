#!/usr/bin/env python3
"""World Group Chat v2: voiced, chat-app look (own design), chat list with DMs, wife detour, phone-unlock intro.
  python3 chatvid2.py frames --at 1,20 --out out/c2_frames
  python3 chatvid2.py long --out out/chat_voiced.mp4 [--clips DIR]
Clips DIR holds <id>.wav for every spoken beat id in the script JSON(s)."""
import argparse, json, math, os, random, subprocess, tempfile, wave
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageDraw
import cvwc as cv
from cvwc import *

SCRIPT = os.environ.get("CHAT_SCRIPT", os.path.join(HERE,"data/chat_wc/script.json"))
WIFE = os.environ.get("CHAT_WIFE", os.path.join(HERE,"data/chat_wc/wife.json"))
CLIPS = os.environ.get("CHAT_CLIPS", "/tmp/w/clips")
T_INTRO = 2.8
AW, AH, SBW = 958, 878, 320
CW, HDR = AW - SBW, 92
PH = AH - HDR
ROSE = (226, 96, 104)
WALL, DOODLE = (238, 233, 222), (226, 220, 204)
SOFT = (255, 243, 200)

STICKER_CAP = {"r1_s1": ["Finland", "worried", "NO WORLD CUP"], "r2_s1": ["China", "worried", "ONLY ONCE"], "r3_s1": ["Bolivia", "worried", "GROUP STAGE?"], "r4_s1": ["Egypt", "smug", "RECOUNT?"], "r5_s1": ["Ghana", "worried", "SO CLOSE"], "r6_s1": ["Belgium", "worried", "3RD PLACE"], "r7_s1": ["Hungary", "worried", "TWO FINALS"], "r8_s1": ["Italy", "worried", "STAYED HOME"], "r9_s1": ["United Kingdom", "worried", "1966"], "r10_s1": ["Uruguay", "worried", "1930!"], "r11_s1": ["Brazil", "worried", "5 TITLES"], "r12_s1": ["Germany", "worried", "COMPLAINT"], "r13_s1": ["France", "worried", "AU REVOIR"], "r14_s1": ["Argentina", "worried", "2ND PLACE"], "mid_s1": [None, None, "COME WATCH"]}

SIDE = {1: [('Fiji', 'Admin, can we play the Pacific final?', 2), ('Pakistan', 'We play cricket. Seen?', 1)], 2: [('Jamaica', 'One World Cup. Best vibes though', 3), ('Israel', 'Do we get a replay?', 1)], 3: [('Honduras', 'Group stage forever', 2), ('Qatar', 'We hosted though', 2)], 4: [('Japan', 'Four round of 16s. Four.', 3), ('Nigeria', 'Super Eagles will return', 2)], 5: [('Colombia', 'So close in 2014', 3), ('Cameroon', 'Nearly there. Nearly.', 1)], 6: [('Portugal', 'Third place in 1966, no regrets', 2), ('Poland', 'Third twice. Recount?', 1)], 7: [('Croatia', 'I need a minute', 4), ('Sweden', '1958. We remember.', 1)], 8: [('Italy', 'I am not talking to anyone', 5), ('Argentina', 'Sorry Italy xx', 2)], 9: [('United Kingdom', 'Football is coming home. Eventually', 3), ('Ireland', 'Still rooting for you', 1)], 10: [('Uruguay', 'Maracana 1950. Never forget', 3), ('Brazil', 'Respect', 1)], 11: [('Brazil', 'Five stars on my shirt', 4), ('Spain', 'Nice shirt', 1)], 12: [('Germany', 'Attaching Form 27B', 5), ('Spain', 'Please. We are tired', 1)], 13: [('France', 'Two stars, one heart', 3), ('Argentina', 'Easy, Spain', 1)], 14: [('Argentina', 'Next time', 3), ('Spain', 'Is there a trophy?', 1)]}
BASE_ROWS = [("Pizza Palace", "Your order is on the way", 0, "P"), ("Mom", "Did you eat?", 0, "M"), ("UN Help Desk", "Out of office until 2031", 0, "U"), ("Gym Group", "lol no", 0, "G"), ("Wife", "Match at 8?", 1, "W")]
AVC = {"P": (240, 150, 60), "M": (120, 90, 190), "U": (70, 130, 190), "G": (90, 160, 120), "W": ROSE}

_dur = {}
def clip_dur(b):
    i = b["id"]
    if i in _dur: return _dur[i]
    p = os.path.join(CLIPS, i + ".wav")
    if os.path.exists(p):
        try:
            with wave.open(p) as w: d = w.getnframes() / w.getframerate()
        except Exception:
            d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]).decode())
    else:
        d = 0.5 + len(b["text"]) * 0.062
    _dur[i] = d
    return d

def clock(t):
    m = 41 + int(t // 12)
    return f"{20 + m // 60}:{m % 60:02d}"

_tile = None
def wall():
    global _tile
    if _tile is None:
        rg = random.Random(5)
        t = Image.new("RGB", (CW, PH + 40), WALL); d = ImageDraw.Draw(t)
        for _ in range(95):
            x, y, s = rg.randint(0, CW), rg.randint(0, PH + 40), rg.randint(9, 17); k = rg.randint(0, 4)
            if k == 0: d.ellipse([x, y, x + s, y + s], outline=DOODLE, width=3)
            elif k == 1: d.line([x - s, y, x + s, y], fill=DOODLE, width=3); d.line([x, y - s, x, y + s], fill=DOODLE, width=3)
            elif k == 2: d.polygon([(x, y), (x + s, y), (x + s / 2, y - s)], outline=DOODLE, width=3)
            elif k == 3: d.arc([x, y, x + 2 * s, y + s], 0, 180, fill=DOODLE, width=3)
            else: d.rectangle([x, y, x + s, y + s], outline=DOODLE, width=3)
        _tile = t
    return _tile

def initial_disc(d, cx, cy, r, ch, col):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col, outline=INK, width=3)
    ctext(d, cx, cy - r * 0.62, ch, font(int(r * 1.1), "Black"), WHITE)

def tail(d, x, y, left, fill):
    if left: d.polygon([(x + 10, y), (x - 12, y), (x + 10, y + 22)], fill=fill)
    else: d.polygon([(x - 10, y), (x + 12, y), (x - 10, y + 22)], fill=fill)

def ticks(d, x, y, col):
    for dx in (0, 9):
        d.line([(x + dx, y + 9), (x + dx + 5, y + 14), (x + dx + 15, y + 2)], fill=col, width=3)


class Chat2(cv.Chat):
    def __init__(self):
        sc = json.load(open(SCRIPT))
        wf = json.load(open(WIFE)) if os.path.exists(WIFE) else []
        self.by_round = {}
        self.end = [b for b in sc if b["id"] == "r14_a4"][0]
        for b in sc:
            if b["id"] != "r14_a4": self.by_round.setdefault(b["round"], []).append(b)
        self.wife = [b for b in wf if b["id"] != "mid_a4"]
        self.back = [b for b in wf if b["id"] == "mid_a4"]
        self.R = json.load(open(os.path.join(HERE, "data/chat_wc/rounds.json")))
        self.names = ORDER
        self.msgs, self.removal, self.cards, self.ev, self.evt = [], {}, [], [], []
        self.voice, self.side, self.wseg = [], [], None
        self.build2()
        self.layout2()

    def m(self, t, b, chat="group", kind=None):
        k = kind or b["kind"]
        self.msgs.append(dict(t=t, kind=k, text=b.get("screen") or "", who=b.get("who"), chat=chat, id=b["id"], mood="worried" if k == "country" else "neutral"))
        self.evt.append(t); self.ev.append((t, "pop", 0.3))
        if b.get("text"): self.voice.append((t + 0.05, b["id"]))

    def build2(self):
        t = T_INTRO
        for r in self.R:
            i, o = r["idx"], r["out"]
            t0 = t
            self.cards.append((t0 + 0.1, r)); self.evt.append(t0 + 0.1)
            if i > 1: self.ev.append((t0, "whoosh", 0.5))
            if i == 8 and self.back:
                pass
            beats = self.by_round[i]
            if i == len(self.R):
                beats = [b for b in beats if b["id"] not in ("r14_c4", "r14_a4")]
            if i == 1: pre, post = beats[:2], beats[2:]
            else:
                cut = next(k for k, b in enumerate(beats) if b.get("cut"))
                pre, post = beats[:cut], beats[cut + 1:]
            tt = t0 + 0.3
            def play(bs, tt, chat="group"):
                for b in bs:
                    self.m(tt, b, chat)
                    tt += (1.7 if b["kind"] == "sticker" else clip_dur(b) + 0.25)
                return tt
            tt = play(pre, tt + (0.0 if i != 1 else 0.0))
            n = len(o)
            dur = max(1.2, min(5.5, 0.075 * n)) if n > 1 else 0.4
            order = sorted(o, key=lambda x: random.Random(hash((i, x)) % 10**6).random()) if i == 1 else sorted(o)
            for k, name in enumerate(order):
                tr = tt + dur * k / max(1, n)
                self.removal[name] = tr; self.evt.append(tr)
                if k < 3 or k % 4 == 0 and n > 3 or n <= 3: self.ev.append((tr, "bonk", 0.5 if n > 3 else 0.8))
            t1 = tt + dur + 0.6
            self.m(t1, dict(id=f"sys{i}", screen=f"{n} member{'s' if n != 1 else ''} removed. {r['left']} left."), kind="sys")
            self.ev.append((t1, "ding", 0.35))
            for k, (nm, pv, un) in enumerate(SIDE[i]):
                self.side.append((t1 + 0.5 + 2.0 * k, nm, pv, un)); self.evt.append(t1 + 0.5 + 2.0 * k); self.ev.append((t1 + 0.5 + 2.0 * k, "ding", 0.18))
            tt = play(post, t1 + 0.6)
            if i == 7 and self.wife:
                ts = tt + 0.4
                self.ev.append((ts, "whoosh", 0.4)); self.evt.append(ts)
                tw = play(self.wife, ts + 0.6, "Wife")
                self.wseg = (ts, tw + 0.3)
                self.evt.append(tw + 0.3); self.ev.append((tw + 0.3, "whoosh", 0.4))
                tt = tw + 0.9
                tt = play(self.back, tt)
            t = tt + 0.3
        self.t_win = t
        wsw = [b for b in self.by_round[14] if b["id"] == "r14_c4"]
        self.t_end = self.t_win + (clip_dur(wsw[0]) if wsw else 2) + 3.5
        if wsw: self.voice.append((self.t_win + 0.3, "r14_c4"))
        self.voice.append((self.t_end + 0.4, "r14_a4"))
        self.total = self.t_end + 18.0
        self.evt += [0.0, 0.5, 1.0, 1.5, 2.0, 2.4, 2.8, 4.6, self.t_win, self.t_end]
        self.ev.append((self.t_win, "fanfare", 0.9))
        self.evt = sorted(set(round(x, 3) for x in self.evt))
        self.hits = [(c[0], "impact") for c in self.cards[1:]] + [(self.t_win, "drop")]
        # drop the winner/removal msgs that belong to r13_c4 / end (not chat bubbles)
        self.msgs = [m for m in self.msgs if m["id"] != "r14_c4" and m["id"] != "r14_a4"]

    # --------------------------------------------------------------- layout
    def layout2(self):
        d = ImageDraw.Draw(Image.new("RGB", (10, 10)))
        self.fT, self.fN, self.fS, self.fC = font(31, "SemiBold"), font(25, "Black"), font(26, "Bold"), font(20, "Medium")
        ys = {}
        for m in self.msgs:
            y = ys.get(m["chat"], 16)
            if m["kind"] == "sys":
                m["lines"], m["h"], m["w"] = [m["text"]], 52, d.textlength(m["text"], font=self.fS) + 50
            elif m["kind"] == "sticker":
                m["lines"], m["w"], m["h"] = [], 190, 250
            else:
                lines, cur = [], ""
                for w in m["text"].split():
                    if d.textlength((cur + " " + w).strip(), font=self.fT) > 400 and cur: lines.append(cur); cur = w
                    else: cur = (cur + " " + w).strip()
                lines.append(cur)
                m["lines"] = lines
                m["w"] = max(max(d.textlength(l, font=self.fT) for l in lines), d.textlength(m["who"] or "", font=self.fN)) + 44
                m["w"] = max(m["w"], 150)
                m["h"] = 20 + (34 if m["kind"] != "admin" else 30) + 40 * len(lines) + 30
            m["y"] = y; y += m["h"] + 14; m["bot"] = y; ys[m["chat"]] = y
        self.lastg = {}

    def active_chat(self, t):
        return "Wife" if self.wseg and self.wseg[0] <= t < self.wseg[1] else "group"

    def sidebar_rows(self, t):
        rows = [dict(name=n, pv=p, un=u, av=a, tm="20:40") for n, p, u, a in BASE_ROWS]
        for ts, nm, pv, un in self.side:
            if ts > t: continue
            r = next((x for x in rows if x["name"] == nm), None)
            if r is None: r = dict(name=nm, pv="", un=0, av=None, tm=""); 
            else: rows.remove(r)
            r["pv"], r["un"], r["tm"] = pv, r["un"] + un, clock(ts); rows.insert(0, r)
        if self.wseg and t >= self.wseg[0]:
            w = next(x for x in rows if x["name"] == "Wife"); w["un"] = 0
            if t >= self.wseg[1] - 0.2: w["pv"] = "Fine! Then come watch."
        if self.wseg and self.wseg[0] <= t < self.wseg[1]:
            w = next(x for x in rows if x["name"] == "Wife"); rows.remove(w); rows.insert(0, w)
        return rows

    def draw_chat(self, img, t):
        app = Image.new("RGB", (AW, AH), (255, 252, 244))
        d = ImageDraw.Draw(app)
        act = self.active_chat(t)
        # ---------- sidebar
        d.rectangle([0, 0, SBW, AH], fill=(255, 252, 244))
        d.text((24, 16), "Chats", font=font(40, "Black"), fill=NAVY)
        d.rounded_rectangle([24, 66, SBW - 24, 98], radius=16, fill=(236, 232, 222))
        d.text((44, 69), "Search", font=font(22, "Medium"), fill=GREY)
        vis_g = [m for m in self.msgs if m["chat"] == "group" and m["t"] <= t and m["kind"] != "sys"]
        gp = (("Admin: " if vis_g[-1]["kind"] == "admin" else vis_g[-1]["who"] + ": ") + vis_g[-1]["text"]) if vis_g else "Admin: Welcome"
        rows = [dict(name="World Chat", pv=gp, un=0, av="G!", tm=clock(t), grp=True)] + self.sidebar_rows(t)
        y = 112; RH = 108
        for r in rows[:7]:
            sel = (r["name"] == "Wife" and act == "Wife") or (r.get("grp") and act == "group")
            if sel: d.rectangle([0, y, SBW, y + RH], fill=SOFT)
            cx, cy = 50, y + RH // 2
            if r.get("grp"): d.ellipse([cx - 32, cy - 32, cx + 32, cy + 32], fill=YEL, outline=INK, width=3); ctext(d, cx, cy - 20, "A", font(40, "Black"), NAVY)
            elif r["av"]: initial_disc(d, cx, cy, 32, r["av"], AVC[r["av"]])
            else: put(app, sprite(r["name"], 52, "neutral"), cx, cy); d = ImageDraw.Draw(app)
            nm = r["name"]
            while d.textlength(nm, font=font(25, "Black")) > 158: nm = nm[:-1]
            d.text((96, y + 18), nm, font=font(25, "Black"), fill=NAVY)
            pv = r["pv"]
            while d.textlength(pv, font=font(22, "Medium")) > 150 and len(pv) > 4: pv = pv[:-2]
            if pv != r["pv"]: pv = pv.rstrip() + "..."
            d.text((96, y + 56), pv, font=font(22, "Medium"), fill=MUTE if r["un"] == 0 else INK)
            d.text((SBW - 16 - d.textlength(r["tm"], font=font(19, "Medium")), y + 22), r["tm"], font=font(19, "Medium"), fill=RED if r["un"] else GREY)
            if r["un"]:
                lab = str(r["un"]); bw = max(30, d.textlength(lab, font=font(20, "Black")) + 18)
                d.rounded_rectangle([SBW - 16 - bw, y + 60, SBW - 16, y + 90], radius=15, fill=RED)
                ctext(d, SBW - 16 - bw / 2, y + 62, lab, font(20, "Black"), WHITE)
            d.line([96, y + RH, SBW, y + RH], fill=(232, 228, 216), width=2)
            y += RH
        d.line([SBW, 0, SBW, AH], fill=INK, width=3)
        # ---------- conversation
        conv = Image.new("RGB", (CW, AH), WALL)
        cd = ImageDraw.Draw(conv)
        pan = wall().crop((0, 0, CW, PH)).copy(); pd = ImageDraw.Draw(pan)
        vis = [m for m in self.msgs if m["chat"] == act and m["t"] <= t]
        if vis:
            last = vis[-1]; prev = vis[-2]["bot"] if len(vis) > 1 else 16
            k = ease_io((t - last["t"]) / 0.3)
            bottom = prev + (last["bot"] - prev) * k
            off = max(0, bottom - PH)
            for m in vis:
                yy = m["y"] - off
                if yy + m["h"] < -10 or yy > PH: continue
                yy += (1 - ease(min(1.0, (t - m["t"]) / 0.25))) * 22
                self.draw_msg(pan, pd, m, yy, t)
                pd = ImageDraw.Draw(pan)
        conv.paste(pan, (0, HDR)); cd = ImageDraw.Draw(conv)
        cd.rectangle([0, 0, CW, HDR], fill=NAVY)
        if act == "group":
            cd.ellipse([18, 16, 78, 76], fill=YEL, outline=WHITE, width=3); ctext(cd, 48, 22, "WC", font(30, "Black"), NAVY)
            cd.text((94, 12), "World Group Chat", font=font(34, "Black"), fill=WHITE)
            cd.text((94, 56), f"{self.members(t)} members", font=font(24, "Medium"), fill=(200, 205, 230))
        else:
            initial_disc(cd, 48, 46, 30, "W", ROSE)
            cd.text((94, 12), "Wife", font=font(34, "Black"), fill=WHITE)
            cd.text((94, 56), "online", font=font(24, "Medium"), fill=(200, 205, 230))
        app.paste(conv, (SBW, 0))
        ImageDraw.Draw(app).line([SBW, HDR, SBW, AH], fill=INK, width=3)
        img.paste(app, (46, 166))

    def draw_msg(self, pan, d, m, yy, t):
        if m["kind"] == "sys":
            x0 = (CW - m["w"]) / 2
            d.rounded_rectangle([x0, yy + 4, x0 + m["w"], yy + 46], radius=21, fill=(255, 243, 200), outline=GREY, width=2)
            d.text((x0 + 25, yy + 8), m["lines"][0], font=self.fS, fill=INK); return
        out = m["kind"] == "admin"
        bx = (CW - 16 - m["w"]) if out else 76
        if m["kind"] == "sticker":
            who, mood, cap = STICKER_CAP[m["id"]]
            if who: put(pan, sprite(who, 130, mood), bx + 95, yy + 112)
            else: initial_disc(d, bx + 95, yy + 112, 62, "W", ROSE)
            d = ImageDraw.Draw(pan)
            cw = d.textlength(cap, font=font(30, "Black")) + 36
            d.rounded_rectangle([bx + 95 - cw / 2, yy + 186, bx + 95 + cw / 2, yy + 232], radius=22, fill=YEL, outline=INK, width=4)
            ctext(d, bx + 95, yy + 190, cap, font(30, "Black"), INK)
            self.avatar(pan, m, yy, who); return
        fill = NAVY if out else WHITE
        d.rounded_rectangle([bx + 3, yy + 6, bx + m["w"] + 3, yy + m["h"] - 6], radius=24, fill=SHADOW)
        d.rounded_rectangle([bx, yy + 2, bx + m["w"], yy + m["h"] - 8], radius=24, fill=fill)
        tail(d, bx if not out else bx + m["w"], yy + 2, not out, fill)
        ty = yy + 10
        d.text((bx + 22, ty), "Admin" if out else m["who"], font=self.fN, fill=YEL if out else (ROSE if m["kind"] == "wife" else NAVY))
        ty += 34 if not out else 30
        for ln in m["lines"]:
            d.text((bx + 22, ty), ln, font=self.fT, fill=WHITE if out else INK); ty += 40
        tm = clock(m["t"]); tw = d.textlength(tm, font=self.fC)
        d.text((bx + m["w"] - 18 - tw - (28 if out else 0), yy + m["h"] - 38), tm, font=self.fC, fill=(190, 196, 225) if out else GREY)
        if out: ticks(d, bx + m["w"] - 40, yy + m["h"] - 38, YEL)
        if not out: self.avatar(pan, m, yy, m["who"])

    def avatar(self, pan, m, yy, who):
        if m["kind"] in ("wife",) or who == "Wife":
            initial_disc(ImageDraw.Draw(pan), 38, yy + 46, 26, "W", ROSE)
        elif who in CODE:
            put(pan, sprite(who, 44, m.get("mood", "worried")), 38, yy + 46)

    # --------------------------------------------------------------- frame
    def frame(self, t):
        if t >= T_INTRO: return super().frame(t)
        base = super().frame(T_INTRO)
        if t < 1.6: return self.lock(t, base)
        k = ease_io((t - 1.7) / 0.4)
        if k >= 1: return base
        lk = self.lock(1.7, base)
        out = Image.new("RGB", (W, H))
        sh = int(W * k)
        out.paste(lk, (-sh, 0)); out.paste(base, (W - sh, 0))
        return out

    def lock(self, t, base):
        img = Image.new("RGB", (W, H), (14, 18, 40)); d = ImageDraw.Draw(img)
        px0, py0, pw, ph = 700, 40, 520, 1000
        d.rounded_rectangle([px0 - 14, py0 - 14, px0 + pw + 14, py0 + ph + 14], radius=70, fill=(8, 10, 24), outline=(90, 96, 130), width=4)
        d.rounded_rectangle([px0, py0, px0 + pw, py0 + ph], radius=58, fill=(36, 50, 120))
        ctext(d, px0 + pw / 2, py0 + 90, "Saturday 5", font(34, "Bold"), (210, 214, 240))
        ctext(d, px0 + pw / 2, py0 + 130, "20:41", font(150, "Black"), WHITE)
        rows = [("World Group Chat", "193 new messages. Admin?", YEL), ("Wife", "Match at 8?", ROSE), ("Pizza Palace", "Your order is on the way", (240, 150, 60))]
        for k, (a, b, col) in enumerate(rows):
            y = py0 + 420 + k * 118; sl = max(0, 1 - (t - 0.1 * k) * 4) * 120
            d.rounded_rectangle([px0 + 28 + sl, y, px0 + pw - 28 + sl, y + 100], radius=26, fill=(236, 238, 250))
            d.ellipse([px0 + 46 + sl, y + 22, px0 + 102 + sl, y + 78], fill=col, outline=INK, width=3)
            d.text((px0 + 118 + sl, y + 14), a, font=font(30, "Black"), fill=NAVY)
            d.text((px0 + 118 + sl, y + 54), b, font=font(26, "Medium"), fill=MUTE)
        ctext(d, px0 + pw / 2, py0 + ph - 90, "Tap to open", font(28, "Bold"), (200, 205, 235))
        if t > 0.9:
            r = 40 + 30 * (t - 0.9)
            cx, cy = px0 + pw / 2, py0 + 470
            d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=YEL, width=6)
        if t < 1.65: band(d, 960, 880, [("Is YOUR country", WHITE), ("still in the chat?", YEL)], font(70, "Black"))
        return img


# ------------------------------------------------------------------ render
_CH2 = None
def _init2():
    cv._CH = Chat2()

def soundtrack2(ch, wav):
    SR = audio.SR
    out = music.track(ch.total, "race", seed=21, hits=ch.hits) * 0.5
    cache = {}
    for t0, name, gn in ch.ev:
        cache.setdefault(name, audio.SFX[name]())
        s = int(t0 * SR); y = cache[name] * gn
        e = min(len(out), s + len(y))
        if s < len(out): out[s:e] += y[: e - s]
    vo = np.zeros_like(out); mask = np.zeros_like(out)
    for t0, i in ch.voice:
        p = os.path.join(CLIPS, i + ".wav")
        if not os.path.exists(p): continue
        tmpw = f"/tmp/vc_{i}.wav"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", p, "-ar", str(SR), "-ac", "1", "-af", "loudnorm=I=-16:TP=-1.5:LRA=7", tmpw], check=True)
        with wave.open(tmpw) as w: y = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
        s = int(t0 * SR); e = min(len(vo), s + len(y))
        if s < len(vo): vo[s:e] += y[: e - s]; mask[s:e] = 1
    k = int(0.2 * SR); env = np.convolve(mask, np.ones(k) / k, mode="same")
    out = out * (1 - 0.62 * env) + vo * 1.0
    out = out / (np.abs(out).max() + 1e-9) * 0.92
    audio.write_wav(wav, out)

def render2(out, jobs=4, part=None):
    ch = Chat2(); nf = int(ch.total * FPS)
    tmp = "/tmp/w/wc_parts"; os.makedirs(tmp, exist_ok=True)
    N = 24
    b = [nf * k // N for k in range(N + 1)]
    parts = [(b[k], b[k + 1], os.path.join(tmp, f"c{k:02d}.mp4")) for k in range(N)]
    todo = [p for p in parts if not os.path.exists(p[2])]
    if part: todo = todo[: part]
    if todo:
        with Pool(jobs, initializer=_init2) as p: p.map(cv._chunk, todo, chunksize=1)
    if any(not os.path.exists(p[2]) for p in parts):
        print("remaining", sum(not os.path.exists(p[2]) for p in parts)); return
    lst = os.path.join(tmp, "list.txt"); open(lst, "w").write("".join(f"file '{p[2]}'\n" for p in parts))
    silent, wav = os.path.join(tmp, "v.mp4"), os.path.join(tmp, "a.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", silent], check=True)
    soundtrack2(ch, wav)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", wav, "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", out], check=True)
    print("->", out, f"{ch.total:.1f}s")

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("mode", choices=["frames", "long"]); ap.add_argument("--at", default=""); ap.add_argument("--out", default="out/c2")
    ap.add_argument("--clips", default=None); a = ap.parse_args()
    if a.clips: CLIPS = a.clips
    if a.mode == "frames":
        ch = Chat2(); os.makedirs(a.out, exist_ok=True)
        print("total", round(ch.total, 1), "win", round(ch.t_win, 1), "wife", ch.wseg)
        for s in a.at.split(","):
            t = float(s); ch.frame(ch.t_eff(t) if t >= T_INTRO else t).convert("RGB").save(os.path.join(a.out, f"f_{t:06.1f}.jpg"), quality=88)
    else: render2(a.out, part=int(os.environ.get("PART","0")) or None)
