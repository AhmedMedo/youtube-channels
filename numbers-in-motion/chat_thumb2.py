import os, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import lcs
from lcs import flag, rv, CODE
W, H = 1280, 720
FD = "/tmp/fonts"
def F(name, size): return ImageFont.truetype(os.path.join(FD, name), size)
ANTON = lambda s: F("Anton-Regular.ttf", s)
BOWL = lambda s: F("BowlbyOne-Regular.ttf", s)
LIL = lambda s: F("LilitaOne-Regular.ttf", s)
def DM(s, w=800):
    f = F("DMSans.ttf", s)
    try: f.set_variation_by_axes([14, w])
    except Exception:
        try: f.set_variation_by_axes([w])
        except Exception: pass
    return f

def gradient(c0, c1, vertical=True):
    a = np.linspace(0, 1, H if vertical else W)[:, None, None] if vertical else np.linspace(0, 1, W)[None, :, None]
    g = (np.array(c0) * (1 - a) + np.array(c1) * a)
    g = np.broadcast_to(g, (H, W, 3)) if vertical else np.broadcast_to(g, (H, W, 3))
    return Image.fromarray(g.astype("uint8"))

def face(img, name, D, cx, cy, mood="shocked", ring=(255, 255, 255), glow=None):
    S = int(D * 1.6)
    lay = Image.new("RGBA", (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); c = S / 2
    if glow:
        g = Image.new("RGBA", (S, S), (0, 0, 0, 0)); gd = ImageDraw.Draw(g)
        gd.ellipse([c - D / 2 - 30, c - D / 2 - 30, c + D / 2 + 30, c + D / 2 + 30], fill=glow + (200,))
        g = g.filter(ImageFilter.GaussianBlur(34)); lay.alpha_composite(g)
        d = ImageDraw.Draw(lay)
    rw = max(8, D // 22)
    d.ellipse([c - D / 2 - rw, c - D / 2 - rw, c + D / 2 + rw, c + D / 2 + rw], fill=ring + (255,))
    f = flag(CODE[name], D); lay.paste(f, (int(c - D / 2), int(c - D / 2)), f)
    rv.draw_face(d, c, c, D, mood, 0.3)
    img.paste(lay, (int(cx - S / 2), int(cy - S / 2)), lay)

def xbadge(img, cx, cy, r, fill=(255, 52, 84)):
    d = ImageDraw.Draw(img)
    d.ellipse([cx - r - 8, cy - r - 8, cx + r + 8, cy + r + 8], fill=(255, 255, 255))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=fill)
    for s in (-1, 1):
        d.line([(cx - r * .42, cy - s * r * .42), (cx + r * .42, cy + s * r * .42)], fill=(255, 255, 255), width=int(r * .27))

def bubble(img, x, y, w, h, fill, tail="l", r=44, shadow=True):
    d = ImageDraw.Draw(img)
    if shadow: d.rounded_rectangle([x + 6, y + 10, x + w + 6, y + h + 10], radius=r, fill=(0, 0, 0, 90) if img.mode == "RGBA" else (6, 8, 14))
    d.rounded_rectangle([x, y, x + w, y + h], radius=r, fill=fill)
    if tail == "l": d.polygon([(x + 30, y + h - 6), (x - 8, y + h + 34), (x + 90, y + h - 6)], fill=fill)
    if tail == "r": d.polygon([(x + w - 30, y + h - 6), (x + w + 8, y + h + 34), (x + w - 90, y + h - 6)], fill=fill)

def outlined(d, xy, txt, f, fill, stroke, sw):
    d.text(xy, txt, font=f, fill=fill, stroke_width=sw, stroke_fill=stroke)

# ---------------------------------------------------------------- C: dark night UI
def thumb_c(out):
    img = gradient((8, 10, 22), (30, 12, 44)).convert("RGB")
    glow = Image.new("RGB", (W, H), (0, 0, 0)); gd = ImageDraw.Draw(glow)
    gd.ellipse([700, 40, 1260, 640], fill=(255, 30, 70)); glow = glow.filter(ImageFilter.GaussianBlur(120))
    img = Image.blend(img, Image.fromarray(np.clip(np.array(img, dtype=int) + np.array(glow, dtype=int) * 0.55, 0, 255).astype("uint8")), 1.0)
    rnd = random.Random(2); d = ImageDraw.Draw(img)
    for _ in range(70):   # faint dots
        x, y = rnd.randrange(W), rnd.randrange(H); d.ellipse([x, y, x + 4, y + 4], fill=(70, 70, 110))
    d.text((56, 38), "WORLD GROUP CHAT", font=DM(40, 800), fill=(61, 220, 151))
    outlined(d, (46, 60), "KICKED", ANTON(250), (255, 255, 255), (0, 0, 0), 0)
    outlined(d, (46, 290), "OUT?", ANTON(250), (255, 59, 92), (0, 0, 0), 0)
    face(img, "Denmark", 430, 1000, 370, ring=(255, 255, 255), glow=(255, 40, 80))
    xbadge(img, 1190, 190, 62)
    # admin message (dark bubble with mint text)
    bubble(img, 90, 620, 690, 80, (36, 42, 66), tail="l", r=36)
    d = ImageDraw.Draw(img)
    d.text((122, 636), "Smaller than your neighbours?", font=DM(42, 800), fill=(255, 255, 255))
    img.save(out, quality=93); print("->", out)

# ---------------------------------------------------------------- D: diagonal split, hot red + cream
def thumb_d(out):
    img = Image.new("RGB", (W, H), (247, 241, 230)); d = ImageDraw.Draw(img)
    d.polygon([(0, 0), (700, 0), (500, H), (0, H)], fill=(232, 28, 58))
    d.polygon([(700, 0), (748, 0), (548, H), (500, H)], fill=(17, 17, 17))
    bubble(img, 760, 50, 470, 150, (17, 17, 17), tail="r", r=44, shadow=False)
    d = ImageDraw.Draw(img)
    d.text((796, 64), "ADMIN", font=DM(34, 800), fill=(255, 209, 64))
    d.text((796, 102), "Smaller than your", font=DM(42, 800), fill=(255, 255, 255))
    d.text((796, 148), "neighbours? OUT.", font=DM(42, 800), fill=(255, 255, 255)) if False else None
    d.text((796, 144), "neighbours? OUT.", font=DM(42, 800), fill=(255, 255, 255))
    face(img, "Bangladesh", 370, 960, 450, mood="shocked", ring=(17, 17, 17))
    xbadge(img, 1130, 300, 56, fill=(232, 28, 58))
    d = ImageDraw.Draw(img)
    d.text((44, 50), "NOT", font=BOWL(145), fill=(255, 255, 255))
    d.text((44, 215), "BIG", font=BOWL(145), fill=(255, 255, 255))
    d.text((44, 380), "ENOUGH", font=BOWL(104), fill=(255, 209, 64))
    d.text((46, 585), "193 COUNTRIES. 1 CHAT.", font=DM(34, 800), fill=(255, 255, 255))
    img.save(out, quality=93); print("->", out)

if __name__ == "__main__":
    os.makedirs("out", exist_ok=True)
    thumb_c("out/chat_thumb_c.jpg"); thumb_d("out/chat_thumb_d.jpg")
