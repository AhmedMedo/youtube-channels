"""Thumbnail for 'Most Visited? You're OUT' (World Group Chat, tourism episode).
Faces: France (big, safe), Spain and Egypt crossed out. Never shows the winner."""
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1280, 720
FD = os.environ.get("FONTS", "/tmp/fonts")
FLAGS = os.environ.get("FLAGS_PNG", "remotion_tour/public/flags_png")
ANTON = lambda s: ImageFont.truetype(os.path.join(FD, "Anton.ttf"), s)


def NUN(s, w=900):
    f = ImageFont.truetype(os.path.join(FD, "NunitoVar.ttf"), s)
    try:
        f.set_variation_by_axes([w])
    except Exception:
        pass
    return f


def flag(cc, D):
    f = Image.open(os.path.join(FLAGS, cc + ".png")).convert("RGBA").resize((D, D), Image.LANCZOS)
    m = Image.new("L", (D, D), 0)
    ImageDraw.Draw(m).ellipse([0, 0, D - 1, D - 1], fill=255)
    f.putalpha(m)
    return f


def face(img, cc, D, cx, cy, ring=(255, 255, 255), glow=None, mood="shock"):
    S = int(D * 1.7)
    lay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    c = S / 2
    if glow:
        g = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        ImageDraw.Draw(g).ellipse([c - D / 2 - 26, c - D / 2 - 26, c + D / 2 + 26, c + D / 2 + 26], fill=glow + (210,))
        lay.alpha_composite(g.filter(ImageFilter.GaussianBlur(30)))
    d = ImageDraw.Draw(lay)
    rw = max(8, D // 22)
    d.ellipse([c - D / 2 - rw, c - D / 2 - rw, c + D / 2 + rw, c + D / 2 + rw], fill=ring + (255,))
    f = flag(cc, D)
    lay.paste(f, (int(c - D / 2), int(c - D / 2)), f)
    d = ImageDraw.Draw(lay)
    ew, eh = D * 0.25, D * 0.30 if mood == "shock" else D * 0.24
    for sx in (-1, 1):
        ex = c + sx * D * 0.17; ey = c - D * 0.06
        d.ellipse([ex - ew / 2, ey - eh / 2, ex + ew / 2, ey + eh / 2], fill=(255, 255, 255), outline=(17, 17, 17), width=max(3, D // 60))
        pr = ew * 0.22
        px = ex + (0 if mood == "shock" else sx * ew * 0.12)
        d.ellipse([px - pr, ey + eh * 0.05 - pr, px + pr, ey + eh * 0.05 + pr], fill=(17, 17, 17))
    mw, mh = D * 0.16, D * 0.20
    d.ellipse([c - mw / 2, c + D * 0.20 - mh / 2, c + mw / 2, c + D * 0.20 + mh / 2], fill=(40, 10, 16), outline=(17, 17, 17), width=max(3, D // 70))
    img.alpha_composite(lay, (int(cx - S / 2), int(cy - S / 2)))


def xbadge(img, cx, cy, r):
    d = ImageDraw.Draw(img)
    d.ellipse([cx - r - 8, cy - r - 8, cx + r + 8, cy + r + 8], fill=(255, 255, 255))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 46, 74))
    for s in (-1, 1):
        d.line([(cx - r * .42, cy - s * r * .42), (cx + r * .42, cy + s * r * .42)], fill=(255, 255, 255), width=int(r * .28))


def build(out):
    a = np.linspace(0, 1, W)[None, :, None]; b = np.linspace(0, 1, H)[:, None, None]
    c0, c1, c2 = np.array((24, 90, 150)), np.array((12, 40, 80)), np.array((6, 18, 40))
    t = np.clip(0.55 * a + 0.6 * b, 0, 1)
    g = np.where(t < 0.5, c0 * (1 - t * 2) + c1 * (t * 2), c1 * (1 - (t - .5) * 2) + c2 * ((t - .5) * 2))
    img = Image.fromarray(np.broadcast_to(g, (H, W, 3)).astype("uint8")).convert("RGBA")
    sun = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sun).ellipse([700, -240, 1400, 420], fill=(120, 220, 255, 120))
    img.alpha_composite(sun.filter(ImageFilter.GaussianBlur(80)))
    d = ImageDraw.Draw(img)
    tw = d.textlength("WORLD GROUP CHAT", font=NUN(32, 900))
    d.rounded_rectangle([40, 30, 40 + tw + 44, 82], radius=26, fill=(16, 33, 58))
    d.text((62 + tw / 2, 56), "WORLD GROUP CHAT", font=NUN(32, 900), fill=(255, 194, 61), anchor="mm")
    d.text((36, 92), "MOST", font=ANTON(132), fill=(255, 255, 255), stroke_width=8, stroke_fill=(6, 18, 40))
    d.text((36, 214), "VISITED?", font=ANTON(132), fill=(255, 230, 90), stroke_width=8, stroke_fill=(6, 18, 40))
    d.rounded_rectangle([46, 380, 470, 500], radius=60, fill=(255, 255, 255))
    d.rounded_rectangle([56, 390, 460, 490], radius=52, fill=(230, 20, 50))
    d.text((258, 442), "OUT!", font=ANTON(92), fill=(255, 255, 255), anchor="mm")
    d.text((48, 536), "193 countries. One chat.", font=NUN(32, 800), fill=(200, 220, 245))
    face(img, "fr", 320, 935, 262, ring=(255, 255, 255), glow=(255, 235, 160))
    xbadge(img, 1046, 133, 52)
    face(img, "es", 205, 1148, 552, ring=(255, 255, 255))
    xbadge(img, 1222, 477, 35)
    face(img, "eg", 205, 738, 566, ring=(255, 255, 255))
    xbadge(img, 812, 491, 35)
    img.convert("RGB").save(out, quality=94)
    print("->", out)


if __name__ == "__main__":
    build(sys.argv[1] if len(sys.argv) > 1 else "out/tour/thumb.jpg")
