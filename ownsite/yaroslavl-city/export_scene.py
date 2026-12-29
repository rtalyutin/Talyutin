"""Export just the dated placements and garden vectors from a Yaroslavl scene."""

import argparse
import json
from pathlib import Path

def export(target: Path) -> None:
    try:
        import numpy as np
        from river.materials import PALETTE
        from yar import fixtures, landscape
        from yar.atlas_mesh import materials
        from yar.capture import scene_signature
        from yar.scene import CALENDAR, Scene
    except ImportError as exc:
        raise SystemExit(
            f"Missing Y3D1 source dependency ({exc}). Check yar.fixtures and "
            "yar.landscape. Use npm run walk:stage for the existing web edition."
        ) from exc

    edition = json.loads(Path(__file__).with_name("edition.json").read_bytes())
    if list(CALENDAR) != edition["calendar"]:
        raise SystemExit("Different Y3D1 calendar. Migrate the paired edition first.")
    scene = Scene()
    target.mkdir(exist_ok=True, parents=True)
    # Pose columns follow Y3D1, in metres relative to the same local origin.
    poses = np.asarray([
        [p.x, p.y, p.angle, *p.scale, *p.tint, *p.roof, p.slope, *p.levels]
        for p in scene.items
    ], dtype="<f4")
    if poses.shape != (len(scene.items), 13 + len(scene.eras)) or not np.isfinite(poses).all():
        raise ValueError("Invalid pose matrix")
    poses.tofile(target / "poses.f32")
    growth = {
        row: [
            landscape.growth(p.model, p.start, y, p.x, p.y) if p.active(y) else 0
            for y in CALENDAR
        ]
        for row, p in enumerate(scene.items, 1)
        if p.model in fixtures.FOLIAGE
    }
    navigation = [
        [p.model, i, row]
        for key in ("boat", "steam", "sail")
        for i, row in enumerate(scene.rows[key])
        if (p := scene.items[row - 1]).origin == "navigation"
    ]
    moves = {}
    for year in CALENDAR:
        current = {key: scene.matrix(key, year) for key in ("boat", "steam", "sail")}
        moves[year] = [
            [row, round(float(current[key][i, 0]), 3), round(float(current[key][i, 1]), 3)]
            for key, i, row in navigation if scene.items[row - 1].active(year)
        ]
    plots = {}
    for phase in landscape.PHASES:
        plots[phase.key] = {
            "plots": [
                [material, list(polygon.exterior.coords)]
                for material, polygon in phase.plots
            ],
            "ways": phase.ways,
        }
    data = {
        "world": scene_signature(scene),
        "years": CALENDAR,
        "eras": scene.eras,
        "names": [p.model for p in scene.items],
        "growth": growth,
        "moves": moves,
        "gardens": plots,
        "surfaces": {**landscape.PLANTING, **landscape.SURFACE},
        "materials": {bytes(code).hex(): PALETTE[name][0] for code, name in materials().items()},
    }
    (target / "scene.json").write_text(json.dumps(data, ensure_ascii=False, allow_nan=False))
    print("Scene exported", len(scene.items), "objects", len(plots), "landscapes")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("target", type=Path)
    export(parser.parse_args().target)
