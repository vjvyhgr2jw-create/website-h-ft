#!/usr/bin/env python3
"""Procedural placeholder frame sequence: assembled watch -> exploded view.

Stand-in for the real Higgsfield-generated hero.mp4 (blocked by network
egress policy in this session). Draws a stylised rose-gold watch on a pure
black background and animates it from fully assembled to a radially
exploded arrangement, matching the ScrollHero canvas-scrub contract:
frame_0001.jpg .. frame_NNNN.jpg, 1920px wide.
"""
import math
import os

from PIL import Image, ImageDraw

W, H = 1920, 1080
CX, CY = W / 2, H / 2
FRAME_COUNT = 120
OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "frames")

GOLD = (200, 169, 110)
GOLD_LIGHT = (232, 201, 142)
DIAL = (61, 38, 24)
BLACK = (0, 0, 0)


def ease(t: float) -> float:
    return t * t * (3 - 2 * t)


def draw_ring(draw, cx, cy, r, width, color):
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], outline=color, width=width)


def draw_frame(progress: float) -> Image.Image:
    img = Image.new("RGB", (W, H), BLACK)
    draw = ImageDraw.Draw(img)

    orbit_t = ease(min(progress / 0.5, 1.0))
    explode_t = ease(max((progress - 0.5) / 0.5, 0.0))

    squash = 1.0 - 0.35 * math.sin(orbit_t * math.pi)
    base_r = 210

    def pt(dx, dy):
        return (CX + dx * squash, CY + dy)

    def offset(dx, dy, dist):
        n = math.hypot(dx, dy) or 1
        return dx / n * dist * explode_t, dy / n * dist * explode_t

    bx, by = offset(0, -1, 130)
    draw_ring(draw, *pt(bx, by), base_r, 26, GOLD)

    xx, xy = offset(0, -1, 90)
    r = base_r - 30
    draw.ellipse(
        [CX + (xx) * squash - r, CY + xy - r, CX + (xx) * squash + r, CY + xy + r],
        outline=GOLD_LIGHT,
        width=4,
    )

    dx, dy = offset(0, 1, 60)
    r = base_r - 40
    draw.ellipse(
        [CX + dx * squash - r, CY + dy - r, CX + dx * squash + r, CY + dy + r],
        fill=DIAL,
    )
    for i in range(12):
        a = i / 12 * 2 * math.pi
        tx = CX + dx * squash + math.sin(a) * (r - 18)
        ty = CY + dy - math.cos(a) * (r - 18)
        draw.ellipse([tx - 3, ty - 3, tx + 3, ty + 3], fill=GOLD)

    mx, my = offset(0, 1, 190)
    r = base_r - 90
    draw.ellipse(
        [CX + mx * squash - r, CY + my - r, CX + mx * squash + r, CY + my + r],
        outline=GOLD,
        width=3,
    )

    cx2, cy2 = offset(1, 0, 200)
    cw, ch = 22, 40
    draw.rectangle(
        [CX + cx2 * squash, CY + cy2 - ch / 2, CX + cx2 * squash + cw, CY + cy2 + ch / 2],
        fill=GOLD,
    )

    for side in (-1, 1):
        for i in range(6):
            base_dist = base_r + 20 + i * 34
            lx, ly = offset(0, side, base_dist + explode_t * 40)
            link_w, link_h = 150, 26
            fade = 1.0 - (i / 8)
            color = tuple(int(c * (0.5 + 0.5 * fade)) for c in GOLD)
            draw.rounded_rectangle(
                [
                    CX + lx * squash - link_w / 2,
                    CY + ly - link_h / 2,
                    CX + lx * squash + link_w / 2,
                    CY + ly + link_h / 2,
                ],
                radius=10,
                outline=color,
                width=3,
            )

    return img


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    for i in range(FRAME_COUNT):
        progress = i / (FRAME_COUNT - 1)
        img = draw_frame(progress)
        img.save(os.path.join(OUT_DIR, f"frame_{i + 1:04d}.jpg"), quality=90)
    print(f"Wrote {FRAME_COUNT} frames to {OUT_DIR}")


if __name__ == "__main__":
    main()
