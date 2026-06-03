"""Generate PWA icons for NetPlus Prep (run once; safe to delete after)."""
import math, os
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(__file__), "icons")
os.makedirs(OUT, exist_ok=True)

def gradient(size, c1, c2, c3, c4):
    """Smooth 4-corner gradient via a 2x2 bilinear upscale."""
    small = Image.new("RGB", (2, 2))
    small.putpixel((0, 0), c1); small.putpixel((1, 0), c2)
    small.putpixel((0, 1), c3); small.putpixel((1, 1), c4)
    return small.resize((size, size), Image.BILINEAR).convert("RGBA")

def rounded_mask(size, radius):
    m = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    return m

def draw_glyph(img, scale):
    """Network node-graph: central hub + ring of nodes + mesh edges."""
    S = img.size[0]
    d = ImageDraw.Draw(img, "RGBA")
    cx = cy = S / 2
    ring = S * 0.27 * scale
    hub_r = S * 0.072 * scale
    node_r = S * 0.052 * scale
    lw = max(2, int(S * 0.016 * scale))
    white = (255, 255, 255, 255)
    soft = (255, 255, 255, 235)

    n = 6
    pts = []
    for i in range(n):
        a = -math.pi / 2 + i * (2 * math.pi / n)
        pts.append((cx + ring * math.cos(a), cy + ring * math.sin(a)))

    # edges hub -> nodes
    for p in pts:
        d.line([cx, cy, p[0], p[1]], fill=soft, width=lw)
    # mesh edges around the ring (every node to the next)
    for i in range(n):
        a, b = pts[i], pts[(i + 1) % n]
        d.line([a[0], a[1], b[0], b[1]], fill=(255, 255, 255, 150), width=max(2, lw - 2))

    def disc(x, y, r, fill):
        d.ellipse([x - r, y - r, x + r, y + r], fill=fill)

    # outer nodes
    for p in pts:
        disc(p[0], p[1], node_r, white)
    # hub with a subtle accent core
    disc(cx, cy, hub_r * 1.15, white)
    disc(cx, cy, hub_r * 0.62, (79, 156, 255, 255))

def render(size, maskable):
    img = gradient(size, (79, 156, 255), (111, 108, 255), (90, 124, 255), (124, 92, 255))
    draw_glyph(img, scale=0.86 if maskable else 1.0)
    if not maskable:
        img.putalpha(rounded_mask(size, int(size * 0.22)))
    return img

# Render masters at 1024 then downscale for crisp anti-aliasing.
master_any = render(1024, maskable=False)
master_mask = render(1024, maskable=True)

def save(img, name, size):
    img.resize((size, size), Image.LANCZOS).save(os.path.join(OUT, name))

save(master_any, "icon-512.png", 512)
save(master_any, "icon-192.png", 192)
save(master_any, "apple-touch-icon.png", 180)
save(master_mask, "icon-maskable-512.png", 512)
save(master_mask, "icon-maskable-192.png", 192)
print("icons written to", OUT)
