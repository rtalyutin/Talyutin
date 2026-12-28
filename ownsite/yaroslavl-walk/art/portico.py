"""Revolved profiles for the six existing shafts and a period street light.
The local frame is fitted to the centres of the six collision polygons.
"""

from math import cos, pi, sin

import numpy as np
from garden import SCENE, UP, flat, unit

FRONT = np.array([746.37275, 353.97836])
SIDE = np.array([0.53427, -0.845313])
OUTWARD = np.array([-SIDE[1], SIDE[0]])
PLASTER = (0.899, 0.867, 0.786)
STONE = (0.58, 0.525, 0.464)
IRON = (0.157, 0.167, 0.153)


def lathe(m, centre, rings, sides=32, colour=PLASTER, kind=7, shift=0.0):
    for k, (h, r, shade) in enumerate(rings):
        h0, r0, _ = rings[max(k - 1, 0)]
        h1, r1, _ = rings[min(k + 1, len(rings) - 1)]
        for j in range(sides + 1):
            d = flat(shift + j * 2 * pi / sides)
            normal = unit(d * (h1 - h0) + UP * (r0 - r1))
            p = centre + d * r + UP * h
            it = m.vertex(p, normal, kind, colour, (0, 0), shade)
            if j and k:
                m.quad(it - 2 - sides, it - 1 - sides, it, it - 1)


def acanthus(m):
    # Two alternating rows of curved leaves around each capital.
    for row in range(2):
        for j in range(14):
            angle = 2 * pi * (j + 0.5 * row) / 14
            for k in range(7):
                t = k / 6
                rise = 0.348 * t + 0.058 * sin(pi * t)
                radius = 0.465 + 0.052 * row + 0.112 * t * t
                for l in range(5):
                    a = l * 0.5 - 1
                    width = 0.207 * (0.29 + 0.79 * sin(t * 2.56))
                    axis = flat(angle + a * width)
                    p = axis * (radius + 0.041 * cos(a * 3.1) + 0.022 * sin(t * 6.28)) + UP * (
                        32.33 + row * 0.16 + rise - 0.052 * a * a
                    )
                    normal = unit(axis + UP * (t - 0.46) * 2 + flat(angle + pi / 2) * sin(a * 4.8))
                    i = m.vertex(p, normal, 7, PLASTER, (0, 0), 0.48 + 0.38 * (1 - abs(a)) + 0.10 * t)
                    if k and l:
                        m.quad(i - 6, i - 5, i, i - 1)


def column(m):
    start = len(m.faces)
    lathe(
        m,
        np.zeros(3),
        [(20.982, 1.015, 0.71), (21.012, 1.018, 0.77), (21.039, 1.005, 0.91)],
        4,
        STONE,
        shift=pi / 4,
    )
    lathe(
        m,
        np.zeros(3),
        [
            (21.198, 0.652, 0.44),
            (21.214, 0.694, 0.68),
            (21.247, 0.702, 0.86),
            (21.273, 0.697, 0.96),
            (21.301, 0.678, 0.84),
            (21.345, 0.651, 0.72),
            (21.354, 0.626, 0.55),
            (21.371, 0.623, 0.68),
            (21.394, 0.615, 0.83),
            (21.408, 0.583, 0.72),
            (21.422, 0.58, 0.62),
            (21.453, 0.606, 0.78),
            (21.476, 0.619, 0.89),
            (21.51, 0.618, 0.95),
            (21.56, 0.608, 0.78),
            (21.59, 0.588, 0.67),
            (21.613, 0.571, 0.87),
            (21.647, 0.567, 0.97),
            (22.52, 0.564, 1.0),
            (24.4, 0.555, 1.0),
            (27.0, 0.529, 1.0),
            (29.5, 0.502, 1.0),
            (31.99, 0.479, 0.91),
            (32.174, 0.478, 0.62),
            (32.218, 0.499, 0.64),
            (32.26, 0.54, 0.71),
            (32.285, 0.534, 0.92),
            (32.369, 0.536, 0.78),
            (32.41, 0.481, 0.42),
            (32.68, 0.514, 0.43),
            (32.86, 0.544, 0.64),
            (32.91, 0.598, 0.64),
            (32.956, 0.635, 0.86),
            (32.991, 0.65, 0.59),
        ],
        48,
    )
    acanthus(m)
    lathe(
        m,
        np.zeros(3),
        [(32.94, 0.945, 0.76), (32.979, 0.967, 0.83), (33.01, 0.964, 0.92), (33.038, 0.947, 0.61)],
        4,
        shift=pi / 4,
    )
    lathe(
        m,
        np.zeros(3),
        [
            (20.617, 1.006, 0.38),
            (20.713, 1.018, 0.66),
            (20.734, 1.02, 0.76),
            (20.748, 1.023, 0.93),
            (20.774, 1.011, 0.68),
        ],
        4,
        STONE,
        shift=pi / 4,
    )
    centres = []
    for shape in SCENE["barriers"]:
        if "points" not in shape or len(shape["points"]) != 5:
            continue
        pos = np.mean(shape["points"][:4], axis=0)
        if abs((pos - FRONT) @ OUTWARD) < 0.015 and abs((pos - FRONT) @ SIDE) < 4.4:
            centres.append([pos[0], 0, pos[1], 1.0072, 1, 1, 1, 1])
    assert len(centres) == 6
    m.place(start, len(m.faces), centres)


def lantern(m):
    start = len(m.faces)
    origin = np.zeros(3)
    lathe(
        m,
        origin,
        [
            (-0.036, 0.123, 0.53),
            (0.029, 0.133, 0.65),
            (0.045, 0.126, 0.87),
            (0.096, 0.126, 0.83),
            (0.124, 0.108, 0.82),
            (0.217, 0.098, 0.96),
            (0.239, 0.109, 0.74),
            (0.256, 0.098, 0.85),
            (0.304, 0.082, 0.92),
            (0.698, 0.072, 1.0),
            (0.723, 0.091, 0.72),
            (0.761, 0.09, 0.85),
            (0.785, 0.066, 0.89),
            (0.88, 0.05, 0.97),
            (2.507, 0.039, 0.92),
            (2.586, 0.06, 0.86),
            (2.634, 0.065, 0.58),
            (2.699, 0.074, 0.84),
            (2.77, 0.079, 0.76),
            (2.87, 0.047, 0.89),
            (2.915, 0.07, 0.63),
            (2.978, 0.146, 0.98),
            (3.011, 0.162, 0.72),
            (3.036, 0.147, 0.96),
        ],
        16,
        IRON,
        8,
    )
    lathe(m, origin, [(3.02, 0.145, 0.71), (3.49, 0.233, 0.94)], 6, (0.62, 0.65, 0.59), 9)
    for k in range(6):
        angle = k * pi / 3
        axis = flat(angle)
        for h, radius in [(3.01, 0.153), (3.514, 0.24)]:
            p = UP * h + radius * axis
            for j in range(5):
                d = flat(angle + j * 0.5 * pi)
                i = m.vertex(p + d * 0.014, d, 8, IRON)
                if h > 3.1 and j:
                    m.quad(i - 6, i - 5, i, i - 1)
        if k % 3 == 0:
            lathe(
                m,
                UP * 3.49 + axis * 0.237,
                [(0, 0.017, 0.89), (0.032, 0.023, 0.75), (0.136, 0.001, 0.89)],
                8,
                IRON,
                8,
            )
    lathe(
        m,
        origin,
        [(3.467, 0.241, 0.75), (3.495, 0.26, 0.88), (3.521, 0.259, 0.96), (3.658, 0.083, 0.9)],
        6,
        IRON,
        8,
    )
    lathe(
        m,
        origin,
        [
            (3.632, 0.093, 0.72),
            (3.668, 0.093, 0.88),
            (3.683, 0.079, 0.71),
            (3.761, 0.072, 0.85),
            (3.787, 0.093, 0.87),
            (3.842, 0.031, 0.89),
            (3.863, 0.038, 0.92),
            (3.948, 0.001, 0.91),
        ],
        16,
        IRON,
        8,
    )
    loc = FRONT + 3.517 * SIDE + 0.814 * OUTWARD
    m.place(start, len(m.faces), [[loc[0], 20.63, loc[1], 0.14, 1, 1, 1, 1]])


def portico(m):
    column(m)
    lantern(m)
