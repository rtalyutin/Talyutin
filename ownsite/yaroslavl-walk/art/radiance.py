"""Decode the upper hemisphere of a Poly Haven 4k .hdr for the game's environment lookup."""

import sys
from pathlib import Path

import bpy
import numpy as np

src = bpy.data.images.load(str(Path(sys.argv[-1]).resolve()))
w, h = src.size
assert (w, h) == (4096, 2048)
p = np.empty(w * h * 4, "f")
src.pixels.foreach_get(p)
sky = p.reshape(h, w, 4)[::-1][: h // 2, :, :3]
peak = np.unravel_index(sky[:, :, 0].argmax(), (h // 2, w))
print(
    peak, [float(v) for v in sky[peak]], np.percentile(sky, [1, 5, 50, 90, 95, 98, 99, 99.9], axis=(0, 1))
)
Path("work/garden").mkdir(parents=True, exist_ok=True)
np.save("work/garden/sky.npy", sky)
