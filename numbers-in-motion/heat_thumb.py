"""Thumbnail for 'Too Hot? You're OUT' (World Group Chat). Never shows the winner.
Faces: Saudi Arabia (sweating), Egypt, Canada (frozen), each crossed out."""
import os, sys, random
import numpy as np
import cairosvg
from io import BytesIO
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1280, 720
FD = os.environ.get("FONTS", "/tmp/fonts")
FLAGS = os.environ.get("FLAGS_SVG", "/tmp/yt/build/remotion_heat/public/flags")
ANTON = lambda s: ImageFont.truetype(os.path.join(FD, "Anton-Regular.ttf"), s)


def NUN(s, w=900):
    f = ImageFont.truetype(os.path.join(FD, "Nunito.ttf"), s)
    try: f.set_variation_by_axes([w])
    except Exception: pass
    return f


def flag(cc, D):
    png = cairosvg.svg2png(url=os.path.join(FLAGS, cc + ".svg"), output_width=D, output_height=D)
    f = Image.open(BytesIO(png)).convert("RGBA")
    m = Image.new("L", (D, D), 0); ImageDraw.Draw(m).ellipse([0, 0, D - 1, D - 1], fill=255)
    f.putalpha(m)
    return f


def face(img, cc, D, cx, cy, mood="shock", ring=(255, 255, 255), glow=None, frozen=False, sweat=False):
    S = int(D * 1.7)
    lay = Image.new("RGBA", (S, S), (0, 0, 0, 0)); c = S / 2
    if glow:
        g = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        ImageDraw.Draw(g).ellipse([c - D / 2 - 26, c - D / 2 - 26, c + D / 2 + 26, c + D / 2 + 26], fill=glow + (210,))
        lay.alpha_composite(g.filter(ImageFilter.GaussianBlur(30)))
    d = ImageDraw.Draw(lay)
    rw = max(8, D // 22)
    d.ellipse([c - D / 2 - rw, c - D / 2 - rw, c + D / 2 + rw, c + D / 2 + rw], fill=ring + (255,))
    f = flag(cc, D)
    if frozen:
        ice = Image.new("RGBA", (D, D), (170, 225, 255, 95)); ice.putalpha(Image.eval(f.getchannel("A"), lambda a: a * 95 // 255))
        f = Image.alpha_composite(f, ice)
    lay.paste(f, (int(c - D / 2), int(c - D / 2)), f)
    d = ImageDraw.Draw(lay)
    # eyes, like the video's faces, wide open
    ew, eh = D * 0.25, D * 0.30 if mood == "shock" else D * 0.24
    for sx in (-1, 1):
        ex = c + sx * D * 0.17; ey = c - D * 0.06
        d.ellipse([ex - ew / 2, ey - eh / 2, ex + ew / 2, ey + eh / 2], fill=(255, 255, 255), outline=(17, 17, 17), width=max(3, D // 60))
        pr = ew * 0.22
        px, py = ex + (0 if mood == "shock" else sx * ew * 0.12), ey + eh * 0.05
        d.ellipse([px - pr, py - pr, px + pr, py + pr], fill=(17, 17, 17))
    # mouth: open "O"
    mw, mh = D * 0.16, D * 0.20
    d.ellipse([c - mw / 2, c + D * 0.20 - mh / 2, c + mw / 2, c + D * 0.20 + mh / 2], fill=(40, 10, 16), outline=(17, 17, 17), width=max(3, D // 70))
    if sweat:
        for (ox, oy, s) in ((0.36, -0.30, 0.11), (-0.40, -0.18, 0.08), (0.44, 0.02, 0.07)):
            x, y, r = c + ox * D, c + oy * D, s * D
            d.polygon([(x, y - r * 1.9), (x - r * 0.8, y - r * 0.2), (x + r * 0.8, y - r * 0.2)], fill=(120, 205, 255))
            d.ellipse([x - r, y - r, x + r, y + r], fill=(120, 205, 255), outline=(255, 255, 255), width=3)
    if frozen:
        for i in range(7):
            x = c - D * 0.33 + i * D * 0.11; L = D * (0.10 + 0.05 * (i % 3))
            y = c - D * 0.44 + abs(i - 3) * D * 0.02
            d.polygon([(x - D * 0.035, y), (x + D * 0.035, y), (x, y + L)], fill=(225, 245, 255), outline=(150, 205, 240))
    img.alpha_composite(lay, (int(cx - S / 2), int(cy - S / 2)))


def xbadge(img, cx, cy, r):
    d = ImageDraw.Draw(img)
    d.ellipse([cx - r - 8, cy - r - 8, cx + r + 8, cy + r + 8], fill=(255, 255, 255))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 46, 74))
    for s in (-1, 1):
        d.line([(cx - r * .42, cy - s * r * .42), (cx + r * .42, cy + s * r * .42)], fill=(255, 255, 255), width=int(r * .28))


def build(out):
    a = np.linspace(0, 1, W)[None, :, None]; b = np.linspace(0, 1, H)[:, None, None]
    c0, c1, c2 = np.array((255, 150, 30)), np.array((236, 52, 24)), np.array((120, 10, 30))
    t = np.clip(0.55 * a + 0.6 * b, 0, 1)
    g = np.where(t < 0.5, c0 * (1 - t * 2) + c1 * (t * 2), c1 * (1 - (t - .5) * 2) + c2 * ((t - .5) * 2))
    img = Image.fromarray(np.broadcast_to(g, (H, W, 3)).astype("uint8")).convert("RGBA")
    # heat haze sun
    sun = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sun).ellipse([760, -220, 1380, 400], fill=(255, 230, 120, 170))
    img.alpha_composite(sun.filter(ImageFilter.GaussianBlur(70)))
    d = ImageDraw.Draw(img)
    tw = d.textlength("WORLD GROUP CHAT", font=NUN(32, 900))
    d.rounded_rectangle([40, 30, 40 + tw + 44, 82], radius=26, fill=(16, 33, 58))
    d.text((62 + tw / 2, 56), "WORLD GROUP CHAT", font=NUN(32, 900), fill=(255, 194, 61), anchor="mm")
    for y, txt, col in ((88, "NOT HOT", (255, 255, 255)), (238, "ENOUGH?", (255, 230, 90))):
        d.text((36, y), txt, font=ANTON(150), fill=col, stroke_width=8, stroke_fill=(30, 6, 10))
    # OUT pill
    d.rounded_rectangle([46, 450, 430, 580], radius=65, fill=(255, 255, 255))
    d.rounded_rectangle([56, 460, 420, 570], radius=55, fill=(230, 20, 50))
    d.text((238, 517), "OUT!", font=ANTON(100), fill=(255, 255, 255), anchor="mm")
    face(img, "sa", 330, 935, 300, ring=(255, 255, 255), glow=(255, 240, 160), sweat=True)
    xbadge(img, 1060, 175, 46)
    face(img, "eg", 210, 1150, 560, ring=(255, 255, 255))
    xbadge(img, 1228, 478, 36)
    face(img, "ca", 210, 640, 575, ring=(200, 235, 255), frozen=True)
    xbadge(img, 718, 492, 36)
    img.convert("RGB").save(out, quality=94)
    print("->", out)


if __name__ == "__main__":
    build(sys.argv[1] if len(sys.argv) > 1 else "out/heat/thumb.jpg")
