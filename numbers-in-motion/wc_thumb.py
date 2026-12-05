import random, sys
from PIL import Image, ImageDraw, ImageFilter
import lcs
from lcs import *
rv.W, rv.H, rv._BGIMG = 1280, 720, None
W, H = 1280, 720


def dark_bg():
    img = Image.new("RGB", (W, H), (10, 16, 40))
    glow = Image.new("RGB", (W, H), (10, 16, 40))
    d = ImageDraw.Draw(glow)
    d.ellipse([W / 2 - 520, H / 2 - 420, W / 2 + 520, H / 2 + 420], fill=(120, 26, 30))
    d.ellipse([W / 2 - 330, H / 2 - 280, W / 2 + 330, H / 2 + 280], fill=(190, 50, 40))
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    img = Image.blend(img, glow, 0.85)
    return img


def paper_bg():
    img = rv.bg_image()
    ov = Image.new("RGBA", (W, H), (255, 209, 64, 205)); img.paste(ov, (0, 0), ov)
    return img


def giants(img, xs, ys, D, alpha=1.0):
    for name, x, y, d in zip(["Brazil", "Germany", "Argentina"], xs, ys, D):
        put(img, sprite(name, d, "worried"), x, y, alpha=alpha)
        dd = ImageDraw.Draw(img)
        xmark(dd, x + d * 0.34, y - d * 0.34, d * 0.24)


def thumb_a(out):
    img = dark_bg(); d = ImageDraw.Draw(img)
    # faint flag wall
    rnd = random.Random(11); names = list(ORDER); rnd.shuffle(names)
    for k in range(56):
        x, y = 40 + (k % 14) * 92 + (46 if (k // 14) % 2 else 0), 30 + (k // 14) * 96
        put(img, sprite(names[k], 56), x, y, alpha=0.10)
    d = ImageDraw.Draw(img)
    d.text((44, 30), "WORLD CUP 2026", font=font(42, "Black"), fill=YEL)
    giants(img, [330, 640, 950], [330, 300, 330], [260, 290, 260])
    d = ImageDraw.Draw(img)
    band(d, 640, 512, [("3 GIANTS", WHITE), ("OUT", YEL)], font(118, "Black"), tilt=6)
    img.convert("RGB").save(out, quality=92); print("->", out)


def thumb_b(out):
    img = paper_bg(); d = ImageDraw.Draw(img)
    # admin bubble
    d.rounded_rectangle([70 + 8, 54 + 10, 760 + 8, 268 + 10], radius=34, fill=SHADOW)
    d.rounded_rectangle([70, 54, 760, 268], radius=34, fill=NAVY, outline=INK, width=6)
    d.text((108, 78), "ADMIN", font=font(34, "Black"), fill=YEL)
    d.text((108, 130), "No trophy?", font=font(70, "Black"), fill=WHITE)
    d.text((108, 200), "OUT.", font=font(70, "Black"), fill=YEL)
    giants(img, [300, 640, 980], [440, 430, 440], [230, 265, 230])
    d = ImageDraw.Draw(img)
    band(d, 640, 556, [("WHO", WHITE), ("IS", YEL), ("OUT?", WHITE)], font(92, "Black"), tilt=6)
    img.convert("RGB").save(out, quality=92); print("->", out)


if __name__ == "__main__":
    thumb_a(sys.argv[1] if len(sys.argv) > 1 else "/tmp/w/thumb_a.jpg")
    thumb_b(sys.argv[2] if len(sys.argv) > 2 else "/tmp/w/thumb_b.jpg")
