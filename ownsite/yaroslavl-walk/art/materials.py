"""Pack linear surface parameters and draw the transparent linden/grass cards.
Run from ownsite after downloading the four CC0 1k JPG sets (see README).
"""

import math
import random
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

OUT = Path("yaroslavl-walk/ultra")
OUT.mkdir(exist_ok=True)
SURFACES = ("bark_brown_02", "white_plaster_02", "gravelly_sand", "leafy_grass")


def scans(source):
    # Four one-metre / two-metre tiles. RG of relief is a tangent-space normal,
    # B is roughness. The shader recovers positive Z from the unit sphere.
    albedo = np.empty((2048, 2048, 3), dtype=np.uint8)
    relief = np.empty_like(albedo)
    for k, material in enumerate(SURFACES):

        def read(role):
            data = Image.open(source / f"{material}_{role}.jpg")
            assert data.size == (1024, 1024)
            return np.asarray(data.convert("RGB"))

        y, x = divmod(k, 2)
        region = np.s_[y * 1024 : y * 1024 + 1024, x * 1024 : x * 1024 + 1024]
        albedo[region] = read("Diffuse")
        relief[region] = read("nor_gl")
        relief[region][:, :, 2] = read("Rough")[:, :, 0]
    for name, pixels, quality in [("surface", albedo, 90), ("nrm", relief, 94)]:
        Image.fromarray(pixels).save(OUT / f"ultra-{name}.webp", quality=quality, method=6)


def plant_cards():
    rng = random.Random(39115)
    rnd = rng.uniform
    unit = 1024
    page = Image.new("RGBA", (unit * 2, unit * 2))

    def card(index):
        x0, y0 = (index % 2) * unit, (index // 2) * unit

        def put(points, rgb, w=0):
            p = [(x0 + int(x * unit), y0 + int(y * unit)) for x, y in points]
            color = tuple(min(255, int(c)) for c in rgb) + (255,)
            if w:
                draw.line(p, color, max(1, int(unit * w)), joint="curve")
            else:
                draw.polygon(p, color)

        def leaf(origin, direction, length, width, tint):
            # Heart-shaped linden leaf with toothed margin, midrib and veins.
            dx = math.cos(direction) * length
            dy = math.sin(direction) * length
            curl = rnd(-0.19, 0.19)
            asym = rnd(0.82, 1.18)

            def p(t, v=0):
                return (
                    origin[0] + t * dx - (v * width + curl * t * t) * dy,
                    origin[1] + t * dy + (v * width + curl * t * t) * dx,
                )

            def colour(value):
                return [v * value for v in tint]

            for sign in (-1, 1):
                scale = sign * (asym if sign == 1 else 1)

                def edge(t):
                    return (
                        scale
                        * (math.sin(math.pi * t**0.68) ** 0.76)
                        * (0.85 - 0.68 * t + 0.10 * math.sin(5.3 * t))
                    )

                outline = [p(-0.061, scale * 0.27)] + [
                    p(i / 40, edge(i / 40) * (1 if i % 2 else 0.924)) for i in range(1, 41)
                ]
                put([p(0), *outline, p(0.61), p(0.26)], colour(1 if sign == 1 else 0.78))
                put(
                    [p(0.03), p(0.28, 0.14 * scale), p(0.66, 0.09 * scale), p(0.98)],
                    colour(0.92 if sign == 1 else 0.81),
                )
                for i in range(5):
                    a = i * 0.14 + 0.005
                    v = a + 0.26
                    put(
                        [p(a), p(a + 0.11, edge(v) * 0.52), p(v, edge(v) * 0.86)],
                        colour(1.15),
                        length * 0.008,
                    )
            put([p(-0.12), p(0.4), p(0.92)], colour(1.24), length * 0.012)

        if index < 2:
            leaves = []

            def shoot(a, b, base):
                x, y = a
                dx, dy = b[0] - x, b[1] - y
                bend = rnd(-0.10, 0.10)

                def point(t):
                    return x + dx * t + dy * bend * math.sin(
                        math.pi * t
                    ), y + dy * t - dx * bend * math.sin(math.pi * t)

                for j in range(6):
                    put(
                        [point(j / 6), point((j + 1) / 6)],
                        (114, 79, 44),
                        (0.009 if base else 0.005) * (1 - 0.11 * j),
                    )
                if base:
                    for j in range(10):
                        t = 0.17 + j * 0.067
                        px, py = point(t)
                        d = (0.18 + 0.16 * math.sin(t * math.pi)) * (1 if j % 2 == 0 else -1)
                        shoot(
                            (px, py),
                            (px + d * rnd(0.72, 1.04), py - rnd(0.09, 0.20) * (1 - 0.64 * t)),
                            False,
                        )
                for j in range(9 if base else 6):
                    t = 0.15 + j * (0.10 if base else 0.15)
                    d = math.atan2(dy, dx) + (1 if j % 2 else -1) * rnd(0.79, 1.41)
                    length = rnd(0.080, 0.158)
                    tint = (rnd(111, 157), rnd(144, 186), rnd(48, 85))
                    leaves.append((point(t), d, length, rnd(0.48, 0.84), tint))
                leaves.append((point(1), math.atan2(dy, dx), 0.091, 0.63, (174, 188, 77)))

            shoot((0.5, 0.987), (0.49, 0.149), True)
            rng.shuffle(leaves)
            for args in leaves:
                leaf(*args)
        if index == 2:
            # Fine upright blades; broad bottom gap prevents a visible flat base.
            for j in range(162):
                x = rnd(0.08, 0.92)
                y = rnd(0.92, 0.995)
                sway = rnd(-0.19, 0.22)
                if x + sway < 0.025 or x + sway > 0.975:
                    sway *= -0.32
                h = rnd(0.25, 0.87) * (1 - 0.74 * abs(x - 0.5))
                w = rnd(0.0025, 0.010)
                shade = rnd(0.63, 1.4)

                def blade(t, s=0):
                    return x + (sway * t * t) + s * w * (1 - t), y - t * h

                for a, b in [(0, 0.25), (0.25, 0.6), (0.6, 1)]:
                    k = shade * (0.55 + b * 0.48)
                    put([blade(a, -1), blade(a, 1), blade(b, 1), blade(b, -1)], (113 * k, 132 * k, 54 * k))
            for j in range(5):
                x = rnd(0.16, 0.84)
                dx = rnd(-0.081, 0.08)
                y = rnd(0.15, 0.43)
                put([(x, 1.95), (x + dx, 1 + y)], (161, 159, 79), 0.003)
                for i in range(7):
                    y0 = y - i * 0.013
                    x0 = x + dx * (0.95 - y0) / (0.95 - y)
                    put(
                        [(x0, 1 + y0), (x0 + (0.016 if i % 2 else -0.016), 1 + y0 - 0.028)],
                        (206, 184, 100),
                        0.005,
                    )
        if index == 3:
            leaf((0.5, 0.85), -1.61, 0.78, 0.70, (191, 129, 53))

    draw = ImageDraw.Draw(page)
    for i in range(4):
        card(i)
    page.save(OUT / "ultra-botany.webp", quality=92, method=6)


def hemisphere():
    # Finite-range log radiance. Keep the solar disc separate for sharp light on water and metal.
    sky = np.load("work/garden/sky.npy")
    log = np.log2(1 + sky * 4) / 5
    data = np.rint(log * 255).clip(0, 255).astype("B")
    Image.fromarray(data).save(OUT / "ultra-sky.webp", quality=96, method=6)


if __name__ == "__main__":
    hemisphere()
    plant_cards()
    if len(sys.argv) > 1:
        scans(Path(sys.argv[1]))
