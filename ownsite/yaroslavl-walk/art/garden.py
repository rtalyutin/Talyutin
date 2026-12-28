"""Small instanced meshes for the 1911 garden. Coordinates are east, up, south, in metres."""

import gzip
import json
import math
import random
import struct
from math import cos, pi, sin
from pathlib import Path

import numpy as np

ROOT = Path("public/yaroslavl-walk")
OUT = Path("yaroslavl-walk/ultra")
WORK = Path("work/garden")
WORK.mkdir(parents=True, exist_ok=True)
SCENE = json.loads((ROOT / "scene.json").read_text())
BASE = gzip.decompress((ROOT / "mesh.bin.gz").read_bytes())
N, I, J = struct.unpack_from("<3I", BASE, 4)
POS = np.frombuffer(BASE, "<f4", 3 * N, 16).reshape((-1, 3))
IDX = np.frombuffer(BASE, "<u4", I, 16 + N * 24)
INST = np.frombuffer(BASE, "<f4", J * 8, 16 + N * 24 + I * 4).reshape((-1, 8))
# The outer 10 m of the 128 m bake blend into the atlas lighting.
WEST, NORTH, EXTENT = 704, 276, 128
UP = np.array([0.0, 1.0, 0.0])
SUN = np.array(SCENE["sun"])
RNG = random.Random(12701)
r = RNG.uniform


def unit(a):
    return a / max(1e-10, math.sqrt(a.dot(a)))


def flat(angle):
    return np.array([cos(angle), 0.0, sin(angle)])


def altitude(x, z):
    h = SCENE["heights"]
    u = (x - h["x"]) / h["pitch"]
    v = (z - h["z"]) / h["pitch"]
    i, j = int(u), int(v)
    a, b = u - i, v - j
    k = j * h["width"] + i
    g, w = h["samples"], h["width"]
    return (1 - max(a, b)) * g[k] + min(a, b) * g[k + w + 1] + abs(a - b) * g[k + (1 if a > b else w)]


def transform(xyz, matrix):
    x, y, z, angle, sx, sy, sz, tint = matrix
    c, s = cos(angle), sin(angle)
    # WebGL uses column vectors, NumPy stores one row per point.
    return (xyz * [sx, sy, sz]) @ [[c, 0, -s], [0, 1, 0], [s, 0, c]] + [x, y, z]


class Mesh:
    """Same YW01 buffer layout as the atlas, in a separate vertex array."""

    def __init__(self):
        self.xyz, self.normal, self.color, self.uv = [], [], [], []
        self.faces, self.transforms, self.draws = [], [], []
        self.skip = []
        self.shadow = []

    def vertex(self, p, normal, kind, color, uv=(0, 0), shade=1):
        self.xyz.append(p)
        self.normal.append((*normal, kind))
        self.color.append((*color, shade))
        assert 0.0 <= uv[0] <= 1.0 and 0.0 <= uv[1] <= 1.0, (kind, uv)
        self.uv.append(uv)
        return len(self.xyz) - 1

    def quad(self, a, b, c, d):
        self.faces.extend([(a, b, c), (a, c, d)])

    def place(self, start, end, instances, name="masonry", cast=True):
        if not instances:
            return
        base = len(self.transforms)
        self.transforms.extend(instances)
        idx = np.array(self.faces[start:end])
        unique, remap = np.unique(idx.ravel(), return_inverse=True)
        xyz = np.array([self.xyz[i] for i in unique])
        coords = np.concatenate([transform(xyz, t) for t in instances])
        if cast:
            tx = np.array([self.uv[i] for i in unique])
            leaf = np.array([self.normal[i][3] == 1 for i in unique])
            face = np.concatenate([remap.reshape(-1, 3) + i * len(unique) for i in range(len(instances))])
            self.shadow.append(
                (coords, face, np.tile(tx, (len(instances), 1)), np.tile(leaf, len(instances)))
            )
        box = np.r_[coords.min(0) - 0.16, coords.max(0) + 0.16].round(3).tolist()
        self.draws.append(
            dict(
                start=start * 3,
                length=3 * (end - start),
                offset=base,
                count=len(instances),
                box=box,
                **{"pass": name},
            )
        )

    def export(self):
        n = len(self.xyz)
        out = bytearray(struct.pack("<4sIII", b"YW01", n, len(self.faces) * 3, len(self.transforms)))
        normal = np.asarray(self.normal)
        normal[:, :3] *= 127
        out += np.array(self.xyz, "<f4").tobytes()
        out += np.rint(normal).clip(-127, 127).astype("i1").tobytes()
        out += np.rint(np.array(self.color) * 255).clip(0, 255).astype("u1").tobytes()
        out += np.rint(np.array(self.uv) * 65535).clip(0, 65535).astype("<u2").tobytes()
        out += np.array(self.faces, "<u4").tobytes()
        out += np.array(self.transforms, "<f4").tobytes()
        meta = json.dumps(
            dict(skip=self.skip, draws=self.draws, selection=SCENE["selection"]), separators=(",", ":")
        ).encode()
        raw = struct.pack("<I", len(meta)) + meta + out
        target = OUT / "ultra-garden.bin.gz"
        target.write_bytes(gzip.compress(raw, compresslevel=9, mtime=0))
        print(
            f"{n} vertices, {len(self.transforms)} instances, {len(self.draws)} batches, {target.stat().st_size} bytes"
        )


def tube(m, path, radii, count, tint, trunk=False):
    """Transport a corrugated ring along each tapered limb; keep the grain longitudinal."""
    axis = np.array([0.92, 0.1, -0.28])
    v = r(0.2, 2)
    phase = r(0, 6)
    for i, (p, radius) in enumerate(zip(path, radii)):
        normal = unit(path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)])
        axis = unit(axis - normal * normal.dot(axis))
        side = np.cross(normal, axis)
        if i:
            v += np.linalg.norm(p - path[i - 1])
        foot = max(0, 1 - p[1] * 1.7) ** 2 if trunk else 0
        for j in range(count + 1):
            a = j * 2 * pi / count
            profile = (
                1
                + 0.045 * cos(5 * a + phase + v * 0.85)
                + 0.038 * sin(3 * a + v * 0.4)
                + (0.027 + foot * 0.15) * cos(8 * a + phase)
            )
            direction = cos(a) * axis + sin(a) * side
            point = p + direction * radius * profile
            norm = unit(direction + normal * (0.04 + foot * 0.46))
            tone = tint * (0.985 + 0.046 * sin(8 * a + phase)) * (0.66 + 0.34 * min(1, max(0, p[1]) / 0.38))
            shade = 0.86 - 0.39 * max(0, min(1, (p[1] - 1) / 5)) + 0.07 * cos(3 * a)
            index = m.vertex(
                point,
                norm,
                0,
                (tone, tone, tone),
                (j / count * min(2, max(0.125, round(radii[0] * pi * 2))) / 2, 1 - v / 20),
                shade,
            )
            if i and j:
                m.quad(index - count - 2, index - count - 1, index, index - 1)


def leaf_fan(m, origin, aim, size, gain, occlusion):
    """A small folded shoot. Multiple nonparallel shoots leave gaps for filtered sun."""
    outward = unit(aim)
    side = unit(np.cross(outward, unit(np.array([r(-1, 1), r(-1, 1), r(-1, 1)]))))
    axis = unit(np.cross(outward, side))
    side *= size * r(0.41, 0.64)
    arm = outward * size
    column = RNG.randint(0, 1) * 0.5
    hue = r(0.84, 1.08)
    tint = (gain * hue, gain, gain * r(0.78, 1.17))
    for j in range(3):
        t = j * 0.5
        p = origin + arm * t + axis * size * (0.15 if j == 1 else 0) - UP * (t * t * size * 0.14)
        face = unit(0.67 * outward + 0.5 * UP + axis * (0.54 - t))
        for sign in (-1, 1):
            n = m.vertex(
                p + side * sign, face, 1, tint, (column + 0.25 + 0.248 * sign, 0.497 - 0.494 * t), occlusion
            )
        if j:
            m.quad(n - 3, n - 2, n, n - 1)


def linden(m, variant):
    """Trunk flare, lateral roots, a leader and scaffold branches carrying finer shoots."""
    start = len(m.faces)
    angle = r(0, 6)

    def leader(h):
        return (
            UP * h
            + flat(angle) * (0.062 * h + 0.075 * sin(h * 1.53))
            + flat(angle + 2.3) * (0.057 * sin(h * 1.41) + 0.011 * h * h)
        )

    heights = [-0.09, 0.02, 0.08, 0.17, 0.3, 0.49, 0.8, 1.2, 1.55, 1.9] + list(np.arange(2.2, 11.38, 0.33))
    trunk = [leader(k) for k in heights]
    radii = [
        0.196 * max(0.044, 1 - max(0, k) * 0.087) ** 0.77 + 0.119 * math.exp(-max(0, k) * 6)
        for k in heights
    ]
    mature = variant == 3
    if mature:
        radii = [
            radius * (1.0 + 0.54 * math.exp(-max(0.0, h) * 0.087)) for radius, h in zip(radii, heights)
        ]
        # Old pruning wounds. The cambium curls around each recessed knot.
        for h, a, radius in [
            (1.26, 0.8, 0.084),
            (2.07, 2.4, 0.109),
            (1.88, 5.6, 0.074),
            (2.51, 4.76, 0.112),
            (3.1, 0.9, 0.13),
        ]:
            radial = flat(a)
            side = flat(a + pi / 2)
            centre = leader(h) + radial * np.interp(h, heights, radii)
            rings = [
                (0.032, 0.016, 0.42),
                (0.41, 0.026, 0.64),
                (0.59, 0.051, 0.77),
                (0.74, 0.055, 1.0),
                (0.84, 0.043, 0.95),
                (1.0, -0.052, 0.8),
            ]
            for j, (scale, bulge, tint) in enumerate(rings):
                for i in range(19):
                    b = i * 2 * pi / 18
                    d = side * cos(b) + UP * sin(b) * 1.47
                    p = centre + d * radius * scale * (1 + 0.1 * sin(b * 5)) + radial * bulge
                    n = unit(radial + d * (scale - 0.55) * 3.2)
                    idx = m.vertex(
                        p, n, 0, (tint, tint, tint), (0.47 + p[0] * 0.5, 0.57 - p[1] / 20.0), 0.76
                    )
                    if i * j:
                        m.quad(idx - 20, idx - 19, idx, idx - 1)
    tube(m, trunk, radii, 34 if mature else 24, 1.04 if mature else 0.94, True)
    for k in range(11):
        v = k * 0.57 + r(-0.31, 0.31)
        size = r(0.38, 1.19) * (1.12 if mature else 1)
        root_bend = r(0.055, 0.218)
        pts = [
            flat(v + root_bend * sin(t * 6)) * size * t
            + UP * (0.145 * math.exp(-t * 5) - 0.063 * t + 0.012 * sin(9 * t))
            for t in [0.13, 0.22, 0.33, 0.41, 0.53, 0.62, 0.72, 0.83, 0.94, 1.0]
        ]
        tube(
            m,
            pts,
            np.array([0.171, 0.151, 0.117, 0.088, 0.074, 0.061, 0.042, 0.030, 0.018, 0.009])
            * (1.21 if mature else 1),
            11,
            0.92,
        )
    shoots = []
    for k in range(23):
        angle0 = k * 2.39996 + variant * 0.53 + r(-0.27, 0.27)
        vec, perp = flat(angle0), flat(angle0 + pi / 2)
        h = 2.96 + (k / 22) * 7.91 + r(-0.14, 0.11)
        reach = r(2.37, 3.74) * (1 - 0.59 * (k / 22) ** 3)
        rise = min(11.93 - h, r(1.26, 2.40) + k * 0.021)
        bend = r(-0.87, 0.98)

        def limb(t):
            return (
                leader(h)
                + vec * reach * (t + 0.044 * sin(t * 6.28))
                + UP * rise * (0.83 * t + 0.19 * t**2 + 0.081 * sin(t * 8.6))
                + perp * (bend * t * t + 0.169 * sin(7.0 * t))
            )

        pts = [limb(j / 7) for j in range(8)]
        tube(
            m,
            pts,
            [
                (0.088 - 0.046 * k / 22) * (1 - 0.96 * t / 7) * (1 + 0.18 * math.exp(-t * 2))
                for t in range(8)
            ],
            7,
            0.91,
        )
        for j in range(8):
            t = 0.17 + j * 0.103
            d = angle0 + (1 if j % 2 == 0 else -1) * r(0.47, 1.45)
            shoot = flat(d) * r(0.63, 1.33) + UP * r(0.02, 1.28)
            pt = limb(t)
            q = pt + shoot
            branch = [pt, pt + shoot * 0.33 + UP * 0.11, pt + shoot * 0.65 + perp * r(-0.15, 0.15), q]
            tube(m, branch, [0.021, 0.014, 0.009, 0.0026], 4, 0.93)
            shoots.append((branch, shoot))
    divide = len(m.faces)
    for branch, aim in shoots:
        for i in range(11):
            p = branch[1 if i < 2 else 2 if i < 5 else 3]
            d = unit(aim) * 0.47 + flat(i * 2.4 + r(-0.42, 0.42)) * 0.8 + UP * r(-1.11, 1.12)
            if i >= 6:
                q = p + d * r(0.21, 0.62)
                tube(m, [p, q], [0.006, 0.002], 3, 0.81)
                p = q
            occ = np.clip(
                0.31 + 0.051 * (p[1] - 2) + 0.18 * max(0.0, p[1] - 9) + 0.084 * np.linalg.norm(p[[0, 2]]),
                0.24,
                1.0,
            )
            leaf_fan(m, p, d, r(0.44, 0.84), r(0.69, 1.06), occ)
    return (start, divide, len(m.faces))


def bushes(m):
    start = len(m.faces)
    tips = []
    for j in range(37):
        a, b = j * 2.4, r(0.26, 1.34)
        pt = flat(a) * b + UP * r(0.66, 1.34) * (1 - 0.19 * b)
        tube(m, [UP * (-0.04), pt * 0.65 + UP * 0.17, pt], [0.026, 0.018, 0.004], 5, 1.0)
        tips.append(pt)
    mid = len(m.faces)
    for pt in tips:
        for j in range(8):
            d = flat(r(0, 6.28)) + UP * r(-1.42, 1.3)
            leaf_fan(m, pt, d, r(0.43, 0.88), r(0.73, 0.97), min(0.99, 0.48 + 0.27 * pt[1]))
    return start, mid, len(m.faces)


def orchard(m):
    large = [linden(m, j) for j in range(3)]
    shrub = bushes(m)
    mature = linden(m, 3)
    plants = []
    for dr in SCENE["draws"]:
        if dr["pass"] != "grove":
            continue
        begin = dr["offset"]
        trees = INST[begin : begin + dr["count"]]
        if not any((t[0] - 768) ** 2 + (t[2] - 366) ** 2 < 45**2 for t in trees):
            continue
        if begin < 1000:
            continue
        assert dr["length"] in [1008, 2304]
        m.skip.append(begin)
        for x, y, z, yaw, sx, sy, sz, col in trees.tolist():
            if dr["length"] == 1008:
                start, mid, end = shrub
                sx /= 0.63
                sy /= 0.42
            else:
                start, mid, end = (
                    mature if abs(x - 768) < 0.1 and abs(z - 378) < 0.1 else large[len(plants) % 3]
                )
                sx /= 0.66
                sy /= 0.71
            if abs(x - 768) < 0.1 and abs(z - 378) < 0.1:
                sx *= 1.07
                sy *= 0.973
                yaw = 45.7
            t = [x, altitude(x, z), z, yaw, sx, sy, sx, col]
            plants.append((x, z, (0.48 if dr["length"] == 1008 else 0.25) * sx))
            m.place(start, mid, [t])
            m.place(mid, end, [t], "grove")
    return plants


def bake_scene(m):
    """Flatten only shadow casters for the orthographic terrain light bake."""
    sources = []
    for d in SCENE["draws"]:
        x, y, z, a, b, c = d["box"]
        if x > WEST + EXTENT + 8 or a < WEST - 8 or z > NORTH + EXTENT + 55 or c < NORTH - 8:
            continue
        if d["pass"] not in ("land", "masonry") or d["offset"] in m.skip:
            continue
        source = IDX[d["start"] : d["start"] + d["length"]]
        unique, faces = np.unique(source, return_inverse=True)
        kinds = 1 if d["pass"] == "land" else 0
        for t in INST[d["offset"] : d["offset"] + d["count"]]:
            sources.append(
                (transform(POS[unique], t), faces.reshape(-1, 3), np.zeros((len(unique), 2)), kinds)
            )
    sources.extend((p, i, u, int(2 if kind[0] else 0)) for p, i, u, kind in m.shadow)
    for slot, name in enumerate(("objects", "land", "foliage")):
        pts, faces, tx, ofs = [], [], [], 0
        for p, f, u, k in sources:
            if k != slot:
                continue
            pts.append(p)
            faces.append(f + ofs)
            tx.append(u)
            ofs += len(p)
        np.savez(
            WORK / (name + ".npz"),
            pos=np.concatenate(pts).astype("f"),
            tri=np.concatenate(faces).astype("i"),
            uv=np.concatenate(tx).astype("f"),
            light=SUN,
            rect=[WEST, NORTH, EXTENT],
        )


if __name__ == "__main__":
    mesh = Mesh()
    trees = orchard(mesh)
    from portico import portico

    portico(mesh)
    bake_scene(mesh)
    print(f"{len(trees)} plantings in the garden")
