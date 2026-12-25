"""Thumbnail for "No Beach? You're OUT" (Only 1 Survives, coastline episode, 26 Dec 2026).
Switzerland in a swim ring, Egypt and the USA on the sand, all crossed out, a red "50 km short" tag on Egypt.
Never shows the winner or the finalists."""
import os, sys, math
os.environ.setdefault("FLAGS_PNG", "remotion_coast/public/flags_png")
os.environ.setdefault("FONTS", "/tmp/fonts")
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from height_thumb import ANTON, NUN, face, xbadge, W, H


def wavy(d, y, amp, col, ph, per=95):
    pts = [(x, y + amp * math.sin(x / per + ph) + amp * .4 * math.sin(x / 37 + ph)) for x in range(0, W + 9, 8)]
    d.polygon(pts + [(W, H), (0, H)], fill=col)


def ring(img, cx, cy, rx, ry, th, back):
    """Red and white swim ring; back half first, then the face, then the front half."""
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    a0, a1 = (180, 360) if back else (0, 180)
    box = [cx - rx, cy - ry, cx + rx, cy + ry]
    d.arc([box[0] - 7, box[1] - 7, box[2] + 7, box[3] + 7], a0, a1, fill=(20, 30, 60), width=th + 14)
    n = 6
    for i in range(n):
        s = a0 + (a1 - a0) * i / n; e = a0 + (a1 - a0) * (i + 1) / n
        d.arc(box, s, e + .5, fill=(255, 255, 255) if i % 2 else (255, 77, 90), width=th)
    img.alpha_composite(lay)


def tag(img, x, y, txt, size=34):
    d = ImageDraw.Draw(img); f = NUN(size, 900); w = d.textlength(txt, font=f)
    d.rounded_rectangle([x - w / 2 - 22, y - 27, x + w / 2 + 22, y + 27], radius=27, fill=(255, 255, 255))
    d.rounded_rectangle([x - w / 2 - 17, y - 22, x + w / 2 + 17, y + 22], radius=22, fill=(230, 20, 50))
    d.text((x, y), txt, font=f, fill=(255, 255, 255), anchor="mm")


def build(out):
    b = np.linspace(0, 1, H)[:, None, None]
    c0, c1 = np.array((10, 108, 190)), np.array((120, 214, 245))
    img = Image.fromarray(np.broadcast_to(c0 * (1 - b) + c1 * b, (H, W, 3)).astype("uint8")).convert("RGBA")
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); gd = ImageDraw.Draw(g)
    gd.ellipse([990, -120, 1400, 290], fill=(255, 226, 120, 200))
    img.alpha_composite(g.filter(ImageFilter.GaussianBlur(50)))
    d = ImageDraw.Draw(img)
    d.ellipse([1095, -30, 1295, 170], fill=(255, 220, 90))
    wavy(d, 372, 10, (14, 92, 168), 0.4); wavy(d, 412, 9, (24, 128, 204), 2.0); wavy(d, 452, 8, (70, 186, 232), 1.0)
    wavy(d, 498, 8, (255, 255, 255), 2.6, 120); wavy(d, 508, 8, (246, 212, 142), 2.6, 120)
    # left side darker so the title reads
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sh).rectangle([0, 0, 500, 440], fill=(6, 24, 60, 150))
    img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(70)))
    d = ImageDraw.Draw(img)
    tw = d.textlength("ONLY 1 SURVIVES", font=NUN(32, 900))
    d.rounded_rectangle([40, 30, 40 + tw + 44, 82], radius=26, fill=(16, 33, 58))
    d.text((62 + tw / 2, 56), "ONLY 1 SURVIVES", font=NUN(32, 900), fill=(255, 194, 61), anchor="mm")
    d.text((36, 90), "NO", font=ANTON(160), fill=(255, 255, 255), stroke_width=9, stroke_fill=(6, 18, 40))
    d.text((36, 254), "BEACH?", font=ANTON(160), fill=(255, 230, 90), stroke_width=9, stroke_fill=(6, 18, 40))
    d.rounded_rectangle([42, 480, 482, 624], radius=66, fill=(255, 255, 255))
    d.rounded_rectangle([53, 491, 471, 613], radius=56, fill=(230, 20, 50))
    d.text((262, 554), "OUT!", font=ANTON(108), fill=(255, 255, 255), anchor="mm")
    # back row: Egypt and the USA; front: Switzerland in a swim ring
    face(img, "us", 215, 1125, 330); xbadge(img, 1125 + 80, 330 - 80, 40)
    face(img, "eg", 235, 658, 330); xbadge(img, 658 + 88, 330 - 88, 40)
    cx, cy, D = 880, 465, 330
    ring(img, cx, cy + 92, 232, 84, 62, True)
    face(img, "ch", D, cx, cy)
    ring(img, cx, cy + 92, 232, 84, 62, False)
    xbadge(img, cx + 124, cy - 122, 52)
    tag(img, 652, 478, "50 km short!")
    tag(img, 1130, 472, "76 km short!")
    img.convert("RGB").save(out, quality=94)
    print("->", out)


if __name__ == "__main__":
    build(sys.argv[1] if len(sys.argv) > 1 else "out/coast/thumb.jpg")
