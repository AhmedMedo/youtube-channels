import random, sys
from PIL import Image, ImageDraw
import lcs
from lcs import *
rv.W, rv.H, rv._BGIMG = 1280, 720, None
W, H = 1280, 720
GREY = (230, 232, 238)

def bubble(d, x, y, w, h, fill, outline=INK, r=34, tail="l"):
    d.rounded_rectangle([x + 7, y + 9, x + w + 7, y + h + 9], radius=r, fill=SHADOW)
    d.rounded_rectangle([x, y, x + w, y + h], radius=r, fill=fill, outline=outline, width=6)
    if tail == "l":
        d.polygon([(x + 24, y + h - 4), (x - 22, y + h + 30), (x + 70, y + h - 4)], fill=fill)
        d.line([(x + 24, y + h - 2), (x - 22, y + h + 30), (x + 70, y + h - 2)], fill=outline, width=6)
    elif tail == "r":
        d.polygon([(x + w - 24, y + h - 4), (x + w + 22, y + h + 30), (x + w - 70, y + h - 4)], fill=fill)
        d.line([(x + w - 24, y + h - 2), (x + w + 22, y + h + 30), (x + w - 70, y + h - 2)], fill=outline, width=6)

def stamp(d, cx, cy, txt, f, ang_img=None):
    pass

def rot_text(img, txt, f, cx, cy, ang, fill, bg, outline=INK):
    tmp = Image.new("RGBA", (1100, 300), (0, 0, 0, 0))
    td = ImageDraw.Draw(tmp)
    tw = td.textlength(txt, font=f)
    pw, ph = tw + 90, f.size * 1.45
    x0, y0 = (1100 - pw) / 2, (300 - ph) / 2
    td.rounded_rectangle([x0 + 8, y0 + 10, x0 + pw + 8, y0 + ph + 10], radius=26, fill=SHADOW + (255,))
    td.rounded_rectangle([x0, y0, x0 + pw, y0 + ph], radius=26, fill=bg + (255,), outline=outline + (255,), width=8)
    td.text((x0 + 45, y0 + f.size * 0.15), txt, font=f, fill=fill)
    tmp = tmp.rotate(ang, resample=Image.BICUBIC, expand=False)
    img.paste(tmp, (int(cx - 550), int(cy - 150)), tmp)

def base():
    img = rv.bg_image()
    return img

def thumb_a(out, country="Denmark"):
    img = base(); d = ImageDraw.Draw(img)
    # faded crowd of flags behind
    rnd = random.Random(5); names = list(ORDER); rnd.shuffle(names)
    for k in range(60):
        x, y = 60 + (k % 12) * 110 + (55 if (k // 12) % 2 else 0), 60 + (k // 12) * 130
        put(img, sprite(names[k], 70), x, y, alpha=0.28)
    ov = Image.new("RGBA", (W, H), (238, 233, 222, 110)); img.paste(ov, (0, 0), ov); d = ImageDraw.Draw(img)
    put(img, sprite(country, 400, "shocked"), 360, 400)
    # chat bubble from admin on right
    bubble(d, 640, 90, 590, 210, NAVY, tail="l")
    d.text((680, 112), "ADMIN", font=font(38, "Black"), fill=YEL)
    d.text((680, 165), "Smaller than your", font=font(56, "Black"), fill=WHITE)
    d.text((680, 225), "neighbours? OUT.", font=font(56, "Black"), fill=WHITE)
    rot_text(img, "REMOVED", font(150, "Black"), 800, 520, 7, WHITE, RED)
    band(d, 330, 600, [("GROUP", WHITE), ("CHAT", YEL)], font(66, "Black"), tilt=4)
    img.convert("RGB").save(out, quality=92); print("->", out)

def thumb_b(out):
    img = base(); d = ImageDraw.Draw(img)
    ov = Image.new("RGBA", (W, H), (255, 209, 64, 215)); img.paste(ov, (0, 0), ov); d = ImageDraw.Draw(img)
    # chat column
    rows = [("Australia", "wait, I'm a whole continent", "worried", 70),
            ("Costa Rica", "I'm small, not gone!", "shocked", 285)]
    for name, msg, mood, y in rows:
        bubble(d, 190, y, 560, 150, CARD, tail="l")
        put(img, sprite(name, 120, mood), 105, y + 80)
        d.text((225, y + 18), name, font=font(34, "Black"), fill=NAVY)
        d.text((225, y + 70), msg, font=fit(d, msg, 46, 500, "Bold"), fill=INK)
    put(img, sprite("Denmark", 380, "shocked"), 1020, 390)
    xmark(d, 1020 + 150, 390 - 150, 85)
    rot_text(img, "REMOVED", font(120, "Black"), 640, 540, -6, WHITE, RED)
    bubble(d, 50, 20, 760, 52, NAVY, r=26, tail=None)
    d.text((80, 24), "ADMIN removed 91 members", font=font(38, "Bold"), fill=WHITE)
    band(d, 960, 608, [("YOUR", WHITE), ("COUNTRY?", YEL)], font(60, "Black"), tilt=4)
    img.convert("RGB").save(out, quality=92); print("->", out)

if __name__ == "__main__":
    import os
    os.makedirs("out", exist_ok=True)
    thumb_a("out/chat_thumb_a.jpg"); thumb_b("out/chat_thumb_b.jpg")
