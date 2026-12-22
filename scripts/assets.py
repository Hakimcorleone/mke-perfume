"""Brand assets for the MKE store: share image, app icon, WebP twins of photos.
Run: /usr/local/lib/hermes-agent/venv/bin/python scripts/assets.py"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

R = Path(__file__).resolve().parent.parent
SERIF = "/root/.fonts/CormorantGaramond%5Bwght%5D.ttf"

for jpg in sorted((R / "public/img").glob("*.jpg")):
    Image.open(jpg).convert("RGB").save(jpg.with_suffix(".webp"), "WEBP", quality=78, method=6)
    print(jpg.name, Image.open(jpg).size)

im = Image.open(R / "public/img/hero.jpg").convert("RGB")
w, h = im.size
ch = int(w * 630 / 1200)
top = int(h * 0.35)
im = im.crop((0, top, w, top + ch)).resize((1200, 630))
im = Image.alpha_composite(im.convert("RGBA"), Image.new("RGBA", im.size, (28, 25, 21, 96))).convert("RGB")
d = ImageDraw.Draw(im)
d.text((600, 285), "MKE Perfume", font=ImageFont.truetype(SERIF, 100), fill=(253, 251, 247), anchor="mm")
d.text((600, 380), "Fine fragrance for every day", font=ImageFont.truetype(SERIF, 36), fill=(241, 233, 222), anchor="mm")
im.save(R / "public/og.jpg", quality=86)

a = Image.new("RGB", (180, 180), (28, 25, 21))
ImageDraw.Draw(a).text((90, 92), "MKE", font=ImageFont.truetype(SERIF, 62), fill=(253, 251, 247), anchor="mm")
a.save(R / "src/app/apple-icon.png")
(R / "src/app/icon.svg").write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#1c1915"/>'
    '<text x="32" y="41" text-anchor="middle" font-family="Georgia,serif" font-size="24" letter-spacing="1" fill="#fdfbf7">MKE</text></svg>\n'
)
print("assets ok")
