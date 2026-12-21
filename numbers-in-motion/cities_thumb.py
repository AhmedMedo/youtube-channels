"""Thumbnail for 'Smaller Than a City? You're OUT' (Only 1 Survives, cities episode, 22 Dec 2026).
A giant purple capital-city skyline towers over Canada, Russia and Egypt, all crossed out. Never shows the winner."""
import os, sys, random
os.environ.setdefault("FLAGS_PNG", "remotion_cities/public/flags_png")
os.environ.setdefault("FONTS", "/tmp/fonts")
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from height_thumb import ANTON, NUN, face, xbadge, W, H


def skyline(img):
    random.seed(7)
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    x = 560
    while x < W:
        bw = random.randint(48, 96)
        top = random.randint(70, 330)
        if 820 < x < 930:
            top = 40
        d.rectangle([x, top, x + bw - 6, H], fill=(74, 42, 143, 255))
        if top < 60:
            d.polygon([(x + bw / 2 - 3, top - 70), (x + 8, top), (x + bw - 14, top)], fill=(74, 42, 143, 255))
        for wy in range(top + 18, H - 20, 26):
            for wx in range(x + 10, x + bw - 18, 18):
                if random.random() < 0.55:
                    d.rectangle([wx, wy, wx + 8, wy + 12], fill=(255, 214, 102, 230))
        x += bw
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse([560, -120, 1440, 520], fill=(160, 110, 255, 120))
    img.alpha_composite(glow.filter(ImageFilter.GaussianBlur(90)))
    img.alpha_composite(lay)


def build(out):
    a = np.linspace(0, 1, W)[None, :, None]; b = np.linspace(0, 1, H)[:, None, None]
    c0, c1, c2 = np.array((48, 24, 110)), np.array((22, 12, 60)), np.array((8, 6, 26))
    t = np.clip(0.55 * a + 0.6 * b, 0, 1)
    g = np.where(t < 0.5, c0 * (1 - t * 2) + c1 * (t * 2), c1 * (1 - (t - .5) * 2) + c2 * ((t - .5) * 2))
    img = Image.fromarray(np.broadcast_to(g, (H, W, 3)).astype("uint8")).convert("RGBA")
    skyline(img)
    d = ImageDraw.Draw(img)
    tw = d.textlength("ONLY 1 SURVIVES", font=NUN(32, 900))
    d.rounded_rectangle([40, 30, 40 + tw + 44, 82], radius=26, fill=(16, 12, 40))
    d.text((62 + tw / 2, 56), "ONLY 1 SURVIVES", font=NUN(32, 900), fill=(255, 194, 61), anchor="mm")
    d.text((36, 92), "SMALLER", font=ANTON(132), fill=(255, 255, 255), stroke_width=8, stroke_fill=(8, 6, 26))
    d.text((36, 222), "THAN A CITY?", font=ANTON(118), fill=(255, 230, 90), stroke_width=8, stroke_fill=(8, 6, 26))
    d.rounded_rectangle([46, 400, 470, 520], radius=60, fill=(255, 255, 255))
    d.rounded_rectangle([56, 410, 460, 510], radius=52, fill=(230, 20, 50))
    d.text((258, 462), "OUT!", font=ANTON(92), fill=(255, 255, 255), anchor="mm")
    d.text((48, 556), "Even Egypt lost to Cairo", font=NUN(36, 800), fill=(215, 205, 250))
    for cc, D, cx in (("ca", 190, 720), ("ru", 215, 930), ("eg", 175, 1135)):
        cy = 700 - D / 2 - 10
        face(img, cc, D, cx, cy, ring=(255, 255, 255))
        xbadge(img, cx + D * 0.36, cy - D * 0.36, 34)
    img.convert("RGB").save(out, quality=94)
    print("->", out)


if __name__ == "__main__":
    build(sys.argv[1] if len(sys.argv) > 1 else "out/cities/thumb.jpg")
