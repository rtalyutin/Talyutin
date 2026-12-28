"""One continuous terrain mask for the shader, roots, grass and hand-scattered detail."""

import json
from math import cos, pi, sin

import numpy as np
from garden import (
    EXTENT,
    NORTH,
    OUT,
    ROOT,
    SCENE,
    UP,
    WEST,
    WORK,
    altitude,
    flat,
    r,
    unit,
)
from PIL import Image
from scipy.ndimage import distance_transform_edt, gaussian_filter, map_coordinates


def smooth(a, b, t):
    v = np.clip((t - a) / (b - a), 0, 1)
    return v * v * (3 - 2 * v)


def soil(trees):
    light = np.load(WORK / "light.npy")
    size = light.shape[0]
    assert light.shape == (size, size, 2)
    rng = np.random.default_rng(1165)
    z, x = (np.indices((size, size), dtype="f") + 0.5) * (EXTENT / size)

    def noise(pitch):
        data = rng.standard_normal((int(EXTENT / pitch) + 5,) * 2).astype("f")
        return map_coordinates(data, [z / pitch + 1, x / pitch + 1], order=1)

    edge = noise(1.48) * 0.24 + noise(0.42) * 0.16 + noise(0.11) * 0.082 + noise(0.04) * 0.043
    cover = np.asarray(Image.open(ROOT / "cover.webp")).astype("f")
    u, v, d, *_ = SCENE["cover"]
    x += WEST
    z += NORTH
    delta = map_coordinates(cover[:, :, 1] - cover[:, :, 0], [(z - v) / d, (x - u) / d], order=1)
    worn = smooth(-5.3, 6.3, delta + edge * 7.9)
    # Keep grass sparse inside the gravel square, and denser along its margins.
    worn *= smooth(-10.0, -3.0, gaussian_filter(delta, size / 225.0))
    # An interpretive, lightly worn shortcut across the grass. The camera
    # follows this same cubic. Never change the collision or archival maps.
    with open("yaroslavl-walk/src/trail.json") as path:
        trail = np.array(json.load(path))
    t = np.linspace(0, 1, size)
    curve = np.stack(((1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t**3), axis=1) @ trail
    i, j = np.floor((curve - (WEST, NORTH)) * size / EXTENT).astype(int).T
    lane = np.ones_like(x, dtype=bool)
    lane[j, i] = False
    distance = distance_transform_edt(lane).astype("f") * EXTENT / size
    wear = smooth(0.28, 1.04, distance + edge * 0.45 + noise(0.21) * 0.063)
    worn *= np.maximum(wear, smooth(0.42, 1.45, noise(0.24)) * 0.21)
    # Narrow band alongside the portico, broken in the middle of the approach.
    side = 0.53427 * (x - 746.373) - 0.845313 * (z - 353.978)
    travel = 0.845313 * (x - 746.373) + 0.53427 * (z - 353.978)
    margin = (1 - smooth(5.2, 5.9, abs(side))) * smooth(0.8, 1.7, abs(side))
    margin *= smooth(0.55, 0.89, travel) * (1 - smooth(1.39, 2.15, travel + 0.48 * edge))
    worn = np.maximum(worn, margin)
    for cx, cz, radius in trees:
        dist = np.hypot(x - cx, z - cz)
        worn *= smooth(0.09, radius * 2 + 0.39, dist - radius * 0.98 + edge * 0.34)
    sun = gaussian_filter(light[:, :, 0], 0.46)
    sky = gaussian_filter(light[:, :, 1], max(1.2, size / 850.0))
    # Preserve the darker umbra of roots. Irradiance comes from the green channel.
    rgb = np.dstack((sun, sky, worn))
    img = Image.fromarray(np.rint(rgb * 255).clip(0, 255).astype("B"))
    img.save(OUT / "ultra-light.webp", quality=96, method=6)
    return worn, sky


def tuft(m):
    # One curved blade per strip with colour gradients. The upper vertices bend in the breeze.
    start = len(m.faces)
    for k in range(32):
        d = k * 2.4 + r(-0.48, 0.48)
        length = r(0.041, 0.122)
        height = length * r(0.85, 1.17)
        width = r(0.0022, 0.0057)
        offset = flat(d) * r(0.007, 0.128)
        arc = flat(d + r(-0.67, 0.67)) * length * r(0.45, 1.10)
        side = flat(d + pi / 2 + r(-0.75, 0.75))
        pigment = np.array([0.368, 0.446, 0.173]) * r(0.76, 1.21)
        for t in (0.0, 0.54, 1.0):
            p = offset + arc * 0.83 * t * t + UP * (height * t - 0.006)
            n = unit(UP + flat(d) * (1 - t) * 0.82)
            for sign in (-1, 1):
                i = m.vertex(p + side * sign * (1 - t) * width, n, 2, pigment * (0.70 + 0.43 * t), (t, 0))
            if t == 0.54:
                m.quad(i - 3, i - 2, i, i - 1)
            if t == 1:
                m.faces.append((i - 3, i - 2, i))
    return start, len(m.faces)


def verge(m):
    start = len(m.faces)
    for j in range(3):
        side = flat(pi * j / 3) * r(0.13, 0.21)
        for t in (0.0, 1.0):
            for sign in (-1, 1):
                p = side * sign + UP * (0.144 * t - 0.008) + flat(pi * j / 3 + pi * 0.5) * 0.032
                i = m.vertex(p, UP, 3, (0.89, 0.94, 0.87), (0.25 + 0.249 * sign, 0.994 - 0.49 * t))
        m.quad(i - 3, i - 2, i, i - 1)
    return start, len(m.faces)


def clover(m):
    start = len(m.faces)
    for k in range(6):
        p = flat(k * 2.4) * r(0.018, 0.12)
        top = p + UP * r(0.069, 0.145)
        s = flat(k) * 0.0016
        for offset in (-s, s):
            i = m.vertex(p + offset, UP, 4, (0.25, 0.34, 0.11))
            m.vertex(top + offset, UP, 4, (0.47, 0.51, 0.17))
        m.quad(i - 2, i - 1, i + 1, i)
        for j in range(7):
            a = j * 2 * pi / 7
            center = top + flat(a) * 0.0085
            width = flat(a + pi * 0.5) * 0.0042
            i = m.vertex(top, UP, 4, (0.91, 0.585, 0.054))
            m.vertex(center - width, UP, 4, (0.986, 0.93, 0.8))
            m.vertex(center + UP * 0.003 + flat(a) * 0.006, UP, 4, (0.94, 0.985, 0.98))
            m.vertex(center + width, UP, 4, (0.987, 0.945, 0.87))
            m.quad(i, i + 1, i + 2, i + 3)
    return start, len(m.faces)


def gravel(m):
    start = len(m.faces)
    for k in range(7):
        a, b = r(-0.2, 0.2), r(-0.2, 0.2)
        radius = r(0.008, 0.028)
        p = np.array([a, -0.004, b])
        hue = r(0.7, 1.21)
        rgb = np.array([0.546, 0.46, 0.344]) * hue
        peak = m.vertex(p + UP * radius * 0.78, UP, 5, rgb * 1.08)
        for j in range(6):
            axis = flat(j * pi * 0.4)
            i = m.vertex(
                p + axis * radius * (1 + 0.28 * sin(2 * j * pi * 0.4)),
                unit(axis + UP * 0.42),
                5,
                rgb * 0.74,
            )
            if j:
                m.faces.append((peak, i - 1, i))
    return start, len(m.faces)


def leaf_litter(m):
    start = len(m.faces)
    for j in range(4):
        t = j / 3
        for sign in (-1, 1):
            p = np.array([sign * 0.081, 0.005 + 0.011 * sin(3.14 * t), 0.161 * t])
            i = m.vertex(p, UP, 6, (0.82, 0.81, 0.76), (0.75 + 0.246 * sign, 0.998 - 0.49 * t))
        if j:
            m.quad(i - 3, i - 2, i, i - 1)
    return start, len(m.faces)


def plant(m, trees):
    mask, sky = soil(trees)
    geometry = [tuft(m), verge(m), clover(m), gravel(m), leaf_litter(m)]
    rng = np.random.default_rng(474)
    n = mask.shape[0]
    for x0 in range(720, 824, 8):
        for z0 in range(312, 392, 8):
            # One stable cell per draw, only the closest cells render blades.
            arrays = [[] for _ in geometry]
            for x, z, d, a, b, c, k in rng.random((1160, 7)):
                x = x0 + x * 8
                z = z0 + z * 8
                i, j = int(n * (z - NORTH) / EXTENT), int(n * (x - WEST) / EXTENT)
                if sky[i, j] < 0.054:
                    continue
                g = mask[i, j]
                gain = (
                    0.85
                    + sin(0.89 * x + 0.38 * z) * 0.17
                    + sin(z * 1.45 + cos(x * 0.59)) * 0.16
                    + cos(x * 0.39 - z * 0.562) * 0.21
                )
                patch = 0.28 + 0.64 * gain
                angle = a * 2 * pi
                y = altitude(x, z)
                if y < 19.2 or z > 391.45 or (x < 755 and z > 389 + (x - 738) * 0.15):
                    continue
                if g > 0.14 and d < g * 0.93 * max(patch, 0.78):
                    scale = 0.32 + 0.80 * b
                    arrays[0].append(
                        [x, y, z, angle, 1.34, scale * gain * (0.86 + 0.44 * g), 1.34, 0.81 + c * 0.31]
                    )
                    if k < 0.71:
                        arrays[1].append(
                            [x, y, z, angle, 1.28, 0.93 * scale * patch, 1.28, 0.73 + c * 0.31]
                        )
                    if k > 0.955 and g > 0.62 and patch > 0.87:
                        arrays[2].append([x, y, z, angle, 1.19, 0.61 + gain * 0.67, 1.19, 0.8 + b * 0.2])
                elif g < 0.91 and k < 0.056 * (1 - g) and b > 0.15:
                    scale = 0.37 + 0.78 * b
                    arrays[3].append([x, y, z, angle, scale, scale, scale, 0.65 + c * 0.56])
                elif k > 0.854 and g < 0.98:
                    dist = min((x - tx) ** 2 + (z - tz) ** 2 for tx, tz, _ in trees)
                    if dist < 12.5 and d < 0.92 - dist * 0.06:
                        arrays[4].append(
                            [x, y, z, angle, 0.51 + b * 0.54, 0.76, 0.62 + c * 0.52, 0.67 + b * 0.47]
                        )
            for i, instances in enumerate(arrays):
                if not instances:
                    continue
                start, end = geometry[i]
                m.draws.append(
                    dict(
                        **{"pass": "meadow"},
                        box=[x0 - 0.45, 18, z0 - 0.45, x0 + 8.45, 22, z0 + 8.45],
                        offset=len(m.transforms),
                        count=len(instances),
                        start=start * 3,
                        length=(end - start) * 3,
                        fade=[15, 37, 23, 14, 18][i],
                    )
                )
                m.transforms.extend(instances)
