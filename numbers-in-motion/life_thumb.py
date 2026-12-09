import os, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from chat_thumb2 import face, bubble, outlined, gradient, DM, ANTON, BOWL, W, H

MINT = (61, 220, 151)
RED = (255, 59, 92)
YEL = (255, 209, 64)
WHITE = (255, 255, 255)
INK = (17, 17, 17)
CREAM = (247, 241, 230)


def thumb_a(out):
    img = gradient((8, 10, 22), (30, 12, 44)).convert("RGB")
    glow = Image.new("RGB", (W, H), (0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([620, 20, 1260, 660], fill=(255, 30, 70))
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    img = Image.fromarray(np.clip(np.array(img, dtype=int) + np.array(glow, dtype=int) * 0.55, 0, 255).astype("uint8"))
    rnd = random.Random(3)
    d = ImageDraw.Draw(img)
    for _ in range(70):
        x, y = rnd.randrange(W), rnd.randrange(H)
        d.ellipse([x, y, x + 4, y + 4], fill=(70, 70, 110))
    d.text((56, 30), "WORLD GROUP CHAT", font=DM(36, 800), fill=MINT)
    outlined(d, (40, 78), "NOBODY", ANTON(126), WHITE, (0, 0, 0), 0)
    outlined(d, (40, 196), "DIES BEFORE", ANTON(126), WHITE, (0, 0, 0), 0)
    outlined(d, (40, 314), "75?", ANTON(160), RED, (0, 0, 0), 0)
    face(img, "Kuwait", 330, 985, 315, ring=WHITE, glow=(255, 40, 80))
    bubble(img, 70, 505, 660, 92, (36, 42, 66), tail="l", r=36)
    d = ImageDraw.Draw(img)
    d.text((104, 522), "Kuwait wins. +25.4 years.", font=DM(44, 800), fill=WHITE)
    d.text((72, 622), "1960: 59.2   ->   2024: 84.6", font=DM(34, 700), fill=(150, 168, 200))
    img.save(out, quality=94)
    print("->", out)


def globe_face(img, D, cx, cy, ring=WHITE, glow=None):
    S = int(D * 1.6)
    lay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    c = S / 2
    if glow:
        g = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        gd = ImageDraw.Draw(g)
        gd.ellipse([c - D / 2 - 30, c - D / 2 - 30, c + D / 2 + 30, c + D / 2 + 30], fill=glow + (200,))
        g = g.filter(ImageFilter.GaussianBlur(34))
        lay.alpha_composite(g)
        d = ImageDraw.Draw(lay)
    rw = max(8, D // 22)
    d.ellipse([c - D / 2 - rw, c - D / 2 - rw, c + D / 2 + rw, c + D / 2 + rw], fill=ring + (255,))
    d.ellipse([c - D / 2, c - D / 2, c + D / 2, c + D / 2], fill=(245, 193, 58, 255))
    r = D / 2 * 0.70
    gold = (245, 193, 58, 255)
    navy = (16, 26, 44, 255)
    d.ellipse([c - r, c - r, c + r, c + r], fill=navy)
    lw = max(5, D // 34)
    d.ellipse([c - r, c - r * 0.38, c + r, c + r * 0.38], outline=gold, width=lw)
    d.ellipse([c - r * 0.42, c - r, c + r * 0.42, c + r], outline=gold, width=lw)
    d.line([(c - r, c), (c + r, c)], fill=gold, width=lw)
    img.paste(lay, (int(cx - S / 2), int(cy - S / 2)), lay)


def thumb_a2(out, globe=False):
    img = gradient((8, 10, 22), (30, 12, 44)).convert("RGB")
    glow = Image.new("RGB", (W, H), (0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([620, 20, 1260, 660], fill=(255, 30, 70))
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    img = Image.fromarray(np.clip(np.array(img, dtype=int) + np.array(glow, dtype=int) * 0.55, 0, 255).astype("uint8"))
    rnd = random.Random(3)
    d = ImageDraw.Draw(img)
    for _ in range(70):
        x, y = rnd.randrange(W), rnd.randrange(H)
        if y > 560 and x < 640:
            continue
        d.ellipse([x, y, x + 4, y + 4], fill=(70, 70, 110))
    d.text((56, 30), "WORLD GROUP CHAT", font=DM(36, 800), fill=MINT)
    outlined(d, (40, 78), "NOBODY", ANTON(126), WHITE, (0, 0, 0), 0)
    outlined(d, (40, 196), "DIES BEFORE", ANTON(126), WHITE, (0, 0, 0), 0)
    outlined(d, (40, 314), "75?", ANTON(160), RED, (0, 0, 0), 0)
    if globe:
        globe_face(img, 330, 985, 315, ring=WHITE, glow=(255, 40, 80))
    else:
        face(img, "Kuwait", 330, 985, 315, ring=WHITE, glow=(255, 40, 80))
    bubble(img, 70, 505, 730, 92, (36, 42, 66), tail="l", r=36)
    d = ImageDraw.Draw(img)
    d.text((100, 524), "The winner is not who you think.", font=DM(38, 800), fill=WHITE)
    d.text((72, 622), "193 countries. 7 rules.", font=DM(34, 700), fill=(150, 168, 200))
    img.save(out, quality=94)
    print("->", out)


def thumb_b(out):
    img = Image.new("RGB", (W, H), CREAM)
    d = ImageDraw.Draw(img)
    d.polygon([(0, 0), (648, 0), (520, H), (0, H)], fill=(226, 28, 58))
    d.polygon([(648, 0), (696, 0), (568, H), (520, H)], fill=INK)
    d.text((40, 34), "193 COUNTRIES", font=DM(32, 800), fill=WHITE)
    d.text((30, 78), "KUWAIT", font=BOWL(118), fill=WHITE)
    d.text((30, 210), "WON", font=BOWL(118), fill=WHITE)
    d.text((30, 342), "+25.4", font=BOWL(118), fill=YEL)
    d.text((30, 474), "YEARS", font=BOWL(118), fill=YEL)
    d.text((36, 626), "ONE GAME. 193 COUNTRIES.", font=DM(30, 800), fill=WHITE)
    face(img, "Kuwait", 380, 930, 375, ring=INK, glow=None)
    bubble(img, 700, 58, 520, 104, INK, tail="r", r=40, shadow=False)
    d = ImageDraw.Draw(img)
    d.text((736, 74), "Kuwait: 59.2 in 1960.", font=DM(38, 800), fill=YEL)
    d.text((736, 120), "84.6 today.", font=DM(38, 800), fill=WHITE)
    bubble(img, 700, 508, 520, 160, INK, tail="r", r=40, shadow=False)
    d = ImageDraw.Draw(img)
    d.text((736, 528), "I didn't buy a longer", font=DM(38, 800), fill=WHITE)
    d.text((736, 574), "life. I built one.", font=DM(38, 800), fill=WHITE)
    img.save(out, quality=94)
    print("->", out)


if __name__ == "__main__":
    os.makedirs("out/life", exist_ok=True)
    thumb_a("out/life/thumb_a.jpg")
    thumb_a2("out/life/thumb_a_v2.jpg")
    thumb_a2("out/life/thumb_a_flag.jpg", globe=False)
    thumb_a2("out/life/thumb_a_globe.jpg", globe=True)
    thumb_b("out/life/thumb_b.jpg")
