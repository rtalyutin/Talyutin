"""Small full 3D figures viewed from either side. Metres, face along +Z.
The first texture coordinate carries the joint, the second is a seam weight.
"""

from math import cos, pi, sin

import numpy as np
from garden import UP, unit

X = np.array([1.0, 0.0, 0.0])
Z = np.array([0.0, 0.0, 1.0])
FABRIC, SKIN, LEATHER, METAL, STRAW, HAIR = range(10, 16)
BODICE, HEAD, LEG_L, LEG_R, BOOT_L, BOOT_R, SLEEVE_L, SLEEVE_R, SKIRT = range(9)
INK = (0.124, 0.148, 0.176)
WOOL = (0.182, 0.198, 0.208)
MOSS = (0.207, 0.267, 0.233)
HIDE = (0.156, 0.111, 0.084)
HAZEL = (0.189, 0.126, 0.084)
FACE = (0.815, 0.619, 0.486)
CHEEK = (0.784, 0.544, 0.412)
LINEN = (0.934, 0.907, 0.826)
BRASS = (0.803, 0.598, 0.272)
NUT = (0.327, 0.185, 0.094)
WHEAT = (0.856, 0.736, 0.498)
BERRY = (0.398, 0.136, 0.113)


def circles(m, bone, points, shade, cloth, material):
    """Smooth normals along both the contour and the sweep of the pattern."""
    pts = np.array(points)
    tangent = np.roll(pts, -1, 1) - np.roll(pts, 1, 1)
    long = np.gradient(pts, axis=0)
    normal = np.cross(long, tangent)
    normal /= np.maximum(1e-9, np.linalg.norm(normal, axis=2, keepdims=True))
    count = pts.shape[1]
    for j, row in enumerate(pts):
        for i, p in enumerate(row):
            a = 2 * pi * i / count
            if callable(cloth):
                dye = cloth(p, a)
            else:
                dye = cloth
            # Smooth two adjacent sections of trouser across the knee joint.
            weight = np.clip((p[1] - 0.43) / 0.16, 0, 1) if bone in (LEG_L, LEG_R) else 0
            k = m.vertex(p, normal[j, i], material, dye, (bone / 16, weight), shade[j])
            if j:
                prior = k - 1 if i else k + count - 1
                m.quad(prior - count, k - count, k, prior)


def tailor(m, bone, cloth, rings, n=16, material=FABRIC, fold=0):
    """Horizontal rings: height, half-width, depth, then optional z, x and light."""
    points, shade = [], []
    for row in rings:
        h, w, d, z, x, occ = [*row, *[0, 0, 0.98][len(row) - 3 :]]
        contour = []
        for i in range(n):
            a = 2 * pi * i / n
            f = 1 + fold * (cos(8 * a + 0.3 * sin(6 * h)) + 0.47 * cos(11 * a + 0.17 + h * 4))
            contour.append([x + w * f * cos(a), h, z + d * f * sin(a)])
        points.append(contour)
        shade.append(occ)
    circles(m, bone, points, shade, cloth, material)


def bulb(m, bone, cloth, p, r, n=10, material=FABRIC, shade=0.92):
    x, y, z = p
    u, v, w = r
    rings = []
    for j in range(7):
        a = 0.499 * pi * (j / 3 - 1)
        rings.append((y + v * sin(a), u * cos(a), w * cos(a), z, x, shade))
    tailor(m, bone, cloth, rings, n, material)


def stitch(m, bone, cloth, rows, n=9, material=FABRIC):
    pts, shade = [], []
    v = X
    path = np.array([item[:3] for item in rows])
    for j, row in enumerate(rows):
        heading = unit(path[min(len(rows) - 1, j + 1)] - path[max(0, j - 1)])
        if abs(heading @ v) > 0.98:
            v = Z if abs(heading @ Z) < 0.98 else UP
        v = unit(v - heading * (heading @ v))
        w = np.cross(v, heading)
        rx, rz = row[3], row[4] if len(row) > 4 else row[3]
        pts.append(
            [path[j] + v * rx * cos(2 * pi * i / n) + w * rz * sin(2 * pi * i / n) for i in range(n)]
        )
        shade.append(row[5] if len(row) > 5 else 1.0)
    circles(m, bone, pts, shade, cloth, material)


def patch(m, bone, cloth, points, material=FABRIC):
    p = np.asarray(points)
    face = unit(np.cross(p[1] - p[0], p[2] - p[0]))
    start = len(m.xyz)
    for point in p:
        i = m.vertex(point, face, material, cloth, (bone / 16, 0), 0.94)
        if i >= start + 2:
            m.faces.append((start, i - 1, i))


def head(m, lady, student):
    # The collar meets the jaw, the rim casts a soft shadow across both eyes.
    hair = (0.128, 0.091, 0.064) if student else HAZEL
    tailor(m, BODICE, FACE, [(1.382, 0.061, 0.055, 0), (1.54, 0.06, 0.055, 0.017)], 14, SKIN)
    tailor(
        m,
        HEAD,
        FACE,
        [
            (1.504, 0.014, 0.026, 0.067, 0, 0.53),
            (1.514, 0.039, 0.049, 0.051, 0, 0.78),
            (1.538, 0.065, 0.071, 0.036, 0, 0.86),
            (1.577, 0.077, 0.081, 0.028, 0, 0.92),
            (1.607, 0.081, 0.088, 0.021, 0, 0.9),
            (1.631, 0.082, 0.084, 0.016, 0, 0.69),
            (1.652, 0.086, 0.093, 0.017, 0, 0.77),
            (1.682, 0.084, 0.094, 0.015, 0, 0.58),
            (1.71, 0.077, 0.071, 0.003, 0, 0.4),
            (1.736, 0.025, 0.02),
        ],
        20,
        SKIN,
    )
    tailor(
        m,
        HEAD,
        CHEEK,
        [
            (1.573, 0.007, 0.006, 0.107),
            (1.581, 0.015, 0.013, 0.117),
            (1.593, 0.011, 0.012, 0.118),
            (1.631, 0.007, 0.006, 0.101),
        ],
        9,
        SKIN,
    )
    for s in (-1, 1):
        bulb(m, HEAD, CHEEK, (s * 0.08, 1.596, 0.011), (0.014, 0.028, 0.018), 8, SKIN, 0.77)
        bulb(m, HEAD, (0.524, 0.357, 0.26), (s * 0.033, 1.616, 0.100), (0.015, 0.0048, 0.0043), 8, SKIN)
        bulb(m, HEAD, (0.129, 0.098, 0.068), (s * 0.032, 1.616, 0.103), (0.005, 0.0046, 0.002), 8, HAIR)
        stitch(
            m,
            HEAD,
            hair,
            [
                (s * 0.014, 1.631, 0.101, 0.0015),
                (s * 0.027, 1.634, 0.100, 0.0034),
                (s * 0.044, 1.633, 0.094, 0.003),
                (s * 0.052, 1.629, 0.086, 0.0008),
            ],
            6,
            HAIR,
        )
        bulb(m, HEAD, hair, (s * 0.073, 1.645, 0.021), (0.018, 0.046, 0.048), 10, HAIR)
    bulb(m, HEAD, (0.536, 0.268, 0.181), (0, 1.55, 0.107), (0.022, 0.003, 0.003), 10, SKIN, 0.83)
    bulb(m, HEAD, hair, (0, 1.634, -0.029), (0.088, 0.098, 0.077), 16, HAIR)
    if not lady and not student:
        for s in (-1, 1):
            stitch(
                m,
                HEAD,
                hair,
                [
                    (0, 1.563, 0.112, 0.006),
                    (s * 0.018, 1.563, 0.11, 0.008),
                    (s * 0.034, 1.552, 0.108, 0.004),
                    (s * 0.04, 1.554, 0.1, 0.001),
                ],
                7,
                HAIR,
            )
    if lady:
        bulb(m, HEAD, HAZEL, (0, 1.579, -0.106), (0.073, 0.057, 0.061), 16, HAIR)
        for i in range(12):
            a = 2 * pi * i / 12
            bulb(
                m,
                HEAD,
                hair,
                (0.081 * cos(a), 1.667 + 0.022 * sin(a), 0.088 * sin(a)),
                (0.032, 0.035, 0.038),
                9,
                HAIR,
            )
        tailor(
            m,
            HEAD,
            WHEAT,
            [
                (1.69, 0.105, 0.112),
                (1.713, 0.243, 0.212),
                (1.728, 0.251, 0.223),
                (1.729, 0.121, 0.137),
                (1.788, 0.112, 0.125),
                (1.805, 0.092, 0.107),
                (1.812, 0.005, 0.006),
            ],
            32,
            STRAW,
        )
        tailor(m, HEAD, BERRY, [(1.732, 0.124, 0.139), (1.765, 0.121, 0.136)], 32)
        for i in range(6):
            a = i * pi / 3
            bulb(m, HEAD, BERRY, (-0.126, 1.768 + 0.023 * sin(a), 0.026 * cos(a)), (0.021, 0.016, 0.029), 8)
    elif student:
        tailor(
            m,
            HEAD,
            INK,
            [
                (1.67, 0.091, 0.099),
                (1.692, 0.094, 0.106),
                (1.737, 0.124, 0.123),
                (1.754, 0.109, 0.115),
                (1.765, 0.002, 0.003),
            ],
            22,
        )
        tailor(
            m,
            HEAD,
            HIDE,
            [(1.678, 0.084, 0.123, 0.034), (1.689, 0.089, 0.129, 0.034), (1.691, 0.063, 0.071)],
            24,
            LEATHER,
        )
        tailor(m, HEAD, (0.323, 0.442, 0.488), [(1.679, 0.092, 0.103), (1.706, 0.104, 0.115)], 24)
        bulb(m, HEAD, BRASS, (0, 1.704, 0.114), (0.009, 0.011, 0.002), 9, METAL)
    else:
        tailor(
            m,
            HEAD,
            WHEAT,
            [
                (1.68, 0.112, 0.124),
                (1.688, 0.163, 0.189),
                (1.696, 0.162, 0.188),
                (1.704, 0.112, 0.12),
                (1.788, 0.106, 0.114),
                (1.796, 0.096, 0.109),
                (1.795, 0.001, 0.001),
            ],
            24,
            STRAW,
        )
        tailor(m, HEAD, INK, [(1.705, 0.113, 0.125), (1.741, 0.112, 0.122)], 24)


def legs(m, lady, cloth):
    for j, s in enumerate((-1, 1)):
        x = s * 0.091
        if not lady:
            tailor(
                m,
                LEG_L + j,
                cloth,
                [
                    (0.109, 0.064, 0.079, 0.011, x, 0.51),
                    (0.139, 0.068, 0.084, 0.009, x, 0.78),
                    (0.165, 0.064, 0.071, 0.01, x),
                    (0.185, 0.061, 0.08, -0.003, x, 0.85),
                    (0.209, 0.065, 0.079, 0.003, x),
                    (0.337, 0.066, 0.088, -0.007, x),
                    (0.466, 0.068, 0.082, -0.008, x, 0.91),
                    (0.511, 0.072, 0.088, 0.008, x),
                    (0.545, 0.07, 0.092, 0.002, x),
                    (0.73, 0.081, 0.104, 0, x, 0.9),
                    (0.864, 0.092, 0.099, 0, x, 0.64),
                    (0.926, 0.081, 0.091, 0, x, 0.5),
                ],
                16,
                fold=0.043,
            )
        else:
            tailor(m, LEG_L + j, HIDE, [(0.084, 0.034, 0.046, 0, x), (0.166, 0.038, 0.053, 0, x)], 10)
        tailor(
            m,
            BOOT_L + j,
            (0.126, 0.096, 0.073),
            [
                (0.008, 0.051, 0.131, 0.057, x),
                (0.026, 0.055, 0.137, 0.057, x),
                (0.04, 0.054, 0.133, 0.057, x),
            ],
            16,
            LEATHER,
        )
        tailor(
            m,
            BOOT_L + j,
            HIDE,
            [
                (0.036, 0.052, 0.133, 0.057, x),
                (0.066, 0.054, 0.122, 0.056, x),
                (0.082, 0.049, 0.112, 0.047, x),
                (0.092, 0.044, 0.089, 0.023, x),
                (0.127, 0.04, 0.055, 0, x),
                (0.156 if lady else 0.183, 0.042, 0.049, 0, x),
            ],
            16,
            LEATHER,
        )


def dress(m):
    def skirt(p, angle):
        tone = 0.96 + 0.058 * sin(angle * 21 + p[1] * 3.1)
        if p[1] < 0.14 or 0.178 < p[1] < 0.195:
            tone = 0.68
        return np.array((0.347, 0.248, 0.18)) * tone

    tailor(
        m,
        SKIRT,
        skirt,
        [
            (0.080, 0.31, 0.422, -0.004, 0, 0.76),
            (0.112, 0.315, 0.419, -0.006),
            (0.128, 0.309, 0.408, -0.01),
            (0.155, 0.304, 0.401, -0.012),
            (0.179, 0.295, 0.372, -0.02),
            (0.19, 0.295, 0.369, -0.019),
            (0.196, 0.294, 0.366, -0.018),
            (0.274, 0.268, 0.341, -0.019),
            (0.39, 0.218, 0.289, -0.023),
            (0.544, 0.18, 0.232, -0.029),
            (0.719, 0.172, 0.181, -0.024),
            (0.868, 0.171, 0.144, -0.016),
            (0.955, 0.148, 0.115, -0.009),
            (1.051, 0.118, 0.098, 0),
        ],
        44,
        fold=0.049,
    )
    tailor(
        m,
        BODICE,
        LINEN,
        [
            (1.028, 0.116, 0.10),
            (1.073, 0.155, 0.132, 0.022, 0, 0.63),
            (1.139, 0.152, 0.136, 0.021),
            (1.215, 0.146, 0.119, 0.022),
            (1.282, 0.162, 0.126, 0.026),
            (1.326, 0.173, 0.117, 0.012),
            (1.369, 0.181, 0.109),
            (1.412, 0.183, 0.092),
            (1.439, 0.092, 0.073),
            (1.452, 0.064, 0.061),
            (1.516, 0.064, 0.062),
        ],
        24,
        fold=0.036,
    )
    tailor(
        m,
        BODICE,
        NUT,
        [(1.006, 0.139, 0.11), (1.019, 0.133, 0.107), (1.066, 0.136, 0.119, 0.003)],
        24,
        LEATHER,
    )
    for z in [0, 0.017, 0.031]:
        tailor(m, BODICE, (0.901, 0.799, 0.632), [(1.457 + z, 0.068, 0.071), (1.463 + z, 0.071, 0.074)], 16)
    for s in (-1, 1):
        stitch(
            m,
            BODICE,
            LINEN,
            [
                (0.044 * s, 1.076, 0.143, 0.012),
                (0.073 * s, 1.283, 0.143, 0.011),
                (0.097 * s, 1.404, 0.086, 0.013),
                (0.085 * s, 1.432, 0.032, 0.011),
            ],
        )
    for i in range(5):
        h = 1.159 + i * 0.063
        bulb(m, BODICE, WHEAT, (0, h, 0.154 - max(h - 1.30, 0) * 0.514), (0.006, 0.006, 0.005), 6, METAL)
    bulb(m, BODICE, BRASS, (0, 1.424, 0.093), (0.024, 0.026, 0.008), 10, METAL)
    bulb(m, BODICE, BERRY, (0, 1.424, 0.101), (0.016, 0.017, 0.006), 10)


def jacket(m, cloth, student):
    tailor(
        m,
        BODICE,
        cloth,
        [
            (0.773, 0.206, 0.15, -0.012, 0, 0.74),
            (0.786, 0.204, 0.149, -0.012),
            (0.892, 0.188, 0.139, -0.006),
            (1.021, 0.164, 0.124),
            (1.089, 0.153, 0.121),
            (1.206, 0.179, 0.134, 0.002),
            (1.31, 0.201, 0.14),
            (1.386, 0.207, 0.119),
            (1.419, 0.184, 0.103),
            (1.446, 0.097, 0.083),
            (1.465, 0.064, 0.062),
        ],
        26,
        fold=0.018,
    )
    tailor(m, BODICE, LINEN, [(1.426, 0.078, 0.073, 0.014), (1.479, 0.064, 0.068, 0.015)], 18)
    if not student:
        patch(m, BODICE, LINEN, [(-0.071, 1.443, 0.095), (0.071, 1.443, 0.095), (0, 1.191, 0.148)])
        patch(
            m,
            BODICE,
            INK,
            [
                (-0.022, 1.436, 0.102),
                (0.022, 1.436, 0.102),
                (0.011, 1.394, 0.116),
                (0.015, 1.303, 0.152),
                (0, 1.213, 0.154),
                (-0.016, 1.303, 0.152),
                (-0.01, 1.394, 0.116),
            ],
        )
        for s in (-1, 1):
            patch(
                m,
                BODICE,
                np.multiply(cloth, 0.91),
                [
                    (s * 0.056, 1.451, 0.087),
                    (s * 0.133, 1.366, 0.122),
                    (s * 0.098, 1.35, 0.124),
                    (s * 0.13, 1.33, 0.128),
                    (0, 1.114, 0.137),
                    (s * 0.046, 1.317, 0.154),
                ],
            )
            patch(
                m,
                BODICE,
                np.multiply(cloth, 0.89),
                [
                    (s * 0.077, 0.986, 0.127),
                    (s * 0.171, 0.976, 0.078),
                    (s * 0.172, 0.939, 0.088),
                    (s * 0.077, 0.948, 0.127),
                ],
            )
    else:
        tailor(m, BODICE, INK, [(1.418, 0.096, 0.088, 0.01), (1.472, 0.075, 0.078, 0.011)], 18)
        tailor(
            m, BODICE, (0.322, 0.46, 0.54), [(1.462, 0.083, 0.086, 0.01), (1.47, 0.077, 0.081, 0.011)], 18
        )
        for side in (-1, 1):
            patch(
                m,
                BODICE,
                (0.262, 0.372, 0.433),
                [
                    (side * 0.08, 1.458, 0.038),
                    (side * 0.207, 1.419, 0.033),
                    (side * 0.2, 1.421, -0.024),
                    (side * 0.08, 1.459, -0.017),
                ],
            )
    for i in range(6 if student else 3):
        h = 1.387 - i * 0.083 if student else 1.113 - i * 0.084
        for sign in (-1, 1) if student else (0,):
            bulb(
                m,
                BODICE,
                BRASS if student else HIDE,
                (sign * 0.058, h, 0.132 if h < 1.17 else 0.137),
                (0.011, 0.011, 0.007),
                8,
                METAL,
            )


def arms(m, lady, student, coat):
    for j, s in enumerate((-1, 1)):
        hold = student or (lady and s == 1)
        bone = BODICE if hold else SLEEVE_L + j
        width = 0.191 if lady else 0.206
        wrist = (
            np.array([0.096 * s, 1.152, 0.263])
            if student
            else (
                np.array([s * 0.208, 1.13, 0.205])
                if hold
                else np.array([s * (width + 0.035), 0.861, 0.062])
            )
        )
        elbow = np.array([s * (width + 0.041), 1.097, 0.01 if hold else -0.038])
        elbow += np.array([0.0, -0.033, 0.013]) if hold else 0
        shoulder = np.array([width * s, 1.377, 0.0])
        direction = unit(wrist - elbow)
        rows = [
            [*shoulder + UP * 0.049, 0.017],
            [*shoulder + UP * 0.034, 0.055],
            [*shoulder, 0.072, 0.089],
            [*shoulder - UP * 0.053, 0.081 if lady else 0.064, 0.083],
            [*(elbow * 0.55 + shoulder * 0.45), 0.073 if lady else 0.057, 0.072],
            [*elbow + UP * 0.052, 0.064, 0.069],
            [*elbow, 0.060, 0.063],
            [*(0.66 * elbow + 0.34 * wrist), 0.055, 0.061],
            [*wrist - direction * 0.055, 0.043, 0.048],
            [*wrist, 0.043, 0.049],
        ]
        stitch(m, bone, coat, rows, 15)
        stitch(
            m, bone, LINEN, [[*wrist - direction * 0.006, 0.039], [*wrist + direction * 0.019, 0.041]], 13
        )
        hand = wrist + direction * 0.06
        handcloth = LINEN if lady else FACE
        bulb(m, bone, handcloth, hand, (0.03, 0.033 if hold else 0.051, 0.048 if hold else 0.038), 12, SKIN)
        bulb(
            m, bone, handcloth, hand - X * 0.027 * s + UP * 0.01 + Z * 0.018, (0.014, 0.028, 0.021), 8, SKIN
        )
        for k in range(4):
            if hold:
                pos = hand + (k - 1.6) * 0.015 * UP + 0.034 * Z - s * 0.014 * X
                size = (0.024, 0.008, 0.018)
            else:
                pos = hand + (k - 1.65) * 0.016 * Z - 0.042 * UP - s * 0.007 * X
                size = (0.014, 0.033 - abs(1 - k) * 0.004, 0.01)
            bulb(m, bone, np.multiply(handcloth, 0.98), pos, size, 7, SKIN)
        if student:
            # One half-open book with a gilt spine.
            patch(
                m,
                BODICE,
                NUT,
                [
                    (0, 1.136, 0.308),
                    (s * 0.132, 1.174, 0.268),
                    (s * 0.132, 1.389, 0.384),
                    (0, 1.359, 0.418),
                ],
            )
            patch(
                m,
                BODICE,
                LINEN,
                [(0, 1.147, 0.30), (s * 0.126, 1.178, 0.256), (s * 0.126, 1.381, 0.363), (0, 1.365, 0.402)],
            )
            stitch(m, BODICE, BRASS, [[0, 1.143, 0.311, 0.005], [0, 1.361, 0.421, 0.005]], 7, METAL)
        if lady and hold:
            bag = (0.222, 0.105, 0.067)
            for k in (-1, 1):
                stitch(
                    m,
                    BODICE,
                    HIDE,
                    [
                        [*hand + X * 0.021 * k, 0.009],
                        [*hand + Z * 0.06 * k - UP * 0.054, 0.008],
                        [*hand + Z * 0.077 * k - UP * 0.131, 0.008],
                    ],
                )
            lower = hand - UP * 0.22
            bulb(m, BODICE, bag, lower, (0.062, 0.116, 0.113), 14, LEATHER)
            stitch(
                m,
                BODICE,
                BRASS,
                [[*lower + UP * 0.093 - Z * 0.079, 0.005], [*lower + UP * 0.093 + Z * 0.079, 0.005]],
                7,
                METAL,
            )


def visitors(m):
    for slot in (0, 1, 2):
        start = len(m.faces)
        lady, student = slot == 0, slot == 2
        coat = LINEN if lady else INK if student else (0.592, 0.571, 0.493)
        legs(m, lady, WOOL if not student else INK)
        if lady:
            dress(m)
        else:
            jacket(m, coat, student)
        head(m, lady, student)
        arms(m, lady, student, coat)
        for actor in [1, 3] if slot == 1 else [slot]:
            m.place(start, len(m.faces), [[0, 0, 0, 0, 1, 1, 1, 1]], cast=False)
            m.draws[-1].update(actor=actor, box=[735, 18, 305, 810, 24, 393])
