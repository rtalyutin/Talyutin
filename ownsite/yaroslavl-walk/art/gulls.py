"""One articulated gull prototype with tapered primaries, instanced high above the river."""

from math import pi, sin

import numpy as np
from garden import UP, unit
from people import bulb

WHITE = (0.88, 0.89, 0.86)
GREY = (0.642, 0.70, 0.738)
DARK = (0.113, 0.138, 0.179)


def gulls(m):
    start = len(m.faces)
    bulb(m, 0, WHITE, (0, 0, 0), (0.066, 0.065, 0.185), 12, 16)
    bulb(m, 0, WHITE, (0, 0.043, 0.157), (0.047, 0.048, 0.067), 11, 16)
    bulb(m, 0, (0.826, 0.539, 0.173), (0, 0.037, 0.219), (0.015, 0.012, 0.048), 8, 16)
    for sign in (-1, 1):
        for j, (reach, high, front, back) in enumerate(
            [
                (0.032, 0.014, 0.101, -0.129),
                (0.135, 0.076, 0.146, -0.128),
                (0.281, 0.108, 0.103, -0.126),
                (0.354, 0.127, 0.066, -0.147),
                (0.447, 0.107, -0.008, -0.169),
                (0.554, 0.091, -0.118, -0.184),
                (0.623, 0.052, -0.204, -0.216),
            ]
        ):
            for i in range(6):
                a = i * 0.2
                depth = front * (1 - a) + back * a
                normal = unit(UP + np.array([0.62 * sign * (reach - 0.27), 0.0, 0.39 - 0.78 * a]))
                color = DARK if j > 4 or i == 5 and j > 3 else WHITE if i == 0 or i > 3 else GREY
                k = m.vertex(
                    (reach * sign, high + 0.022 * sin(pi * a), depth), normal, 17, color, (reach, 0.2 * i)
                )
                if i * j:
                    m.quad(k - 7, k - 6, k, k - 1)
        for i in range(4):
            a = 0.391 + 0.052 * i
            for b in (-1, 1):
                k = m.vertex((sign * (a + 0.026 * b), 0.092, -0.088 - 0.016 * i), UP, 17, DARK, (a, 0.43))
            k = m.vertex((sign * (a + 0.044), 0.071, -0.176 - 0.014 * i), UP, 17, DARK, (a, 1.0))
            m.faces.append((k - 2, k - 1, k))
        k = m.vertex((0, 0.027, -0.114), UP, 16, WHITE)
        m.vertex((sign * 0.1, 0.037, -0.268), UP, 16, WHITE)
        m.vertex((0, 0.037, -0.243), UP, 16, WHITE)
        m.faces.append((k, k + 1, k + 2))
    sky = [
        [789, 39, 356, 1.25, 1.0, 1.0, 1.0, 0.96],
        [796, 42, 358, 1.51, 0.91, 0.91, 0.91, 1.0],
        [779, 43, 367, 1.08, 0.94, 0.94, 0.94, 0.94],
        [819, 34, 385, 3.98, 1.04, 1.04, 1.04, 1.0],
        [811, 36, 382, 3.76, 0.92, 0.92, 0.92, 0.97],
        [754, 48, 363, -2.14, 0.91, 0.91, 0.91, 1.0],
    ]
    m.place(start, len(m.faces), sky, cast=False)
    m.draws[-1]["box"] = [718, 29, 312, 856, 53, 438]
