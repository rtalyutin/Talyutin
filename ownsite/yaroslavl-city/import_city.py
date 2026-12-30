"""Merge the public Y3D1 city survey with a dated Yaroslavl scene, preserving map IDs."""

import argparse
import base64
import gzip
import json
import re
import shutil
import struct
from hashlib import sha256
from pathlib import Path

import numpy as np


def encode(value):
    return json.dumps(value, ensure_ascii=False, allow_nan=False, separators=(",", ":")).encode()


def compress(value):
    return gzip.compress(value, compresslevel=6, mtime=0)


def read_atlas(path):
    html = (path / "index.html").read_bytes()
    record = re.search(rb'<script id="edition" type="application/json">(.*?)</script>', html, re.S)
    return json.loads(record[1])


def unpack(path):
    return json.loads(gzip.decompress(path.read_bytes()))


def reduced(raw, divisions):
    """Vertex clustering for distant views. Keep materials and original local bounds."""
    parts, offset = [], 32
    for _ in range(struct.unpack_from("<I", raw, 4)[0]):
        count, paint = struct.unpack_from("<I4s", raw, offset)
        xyz = np.frombuffer(raw, dtype="<u2", count=count * 3, offset=offset + 8)
        offset += 8 + count * 6
        step = 65535 / divisions
        coords = np.rint(xyz.reshape(-1, 3, 3) / step).astype("i4")
        a, b, c = coords.transpose(1, 0, 2)
        mask = np.any(np.cross(b - a, c - a), axis=1)
        if not mask.any():
            continue
        triangles = np.unique(coords[mask].reshape(-1, 9), axis=0)
        points = np.rint(triangles * step).astype("<u2")
        parts.append(struct.pack("<I4s", len(points) * 3, paint) + points.tobytes())
    if not parts or offset != len(raw):
        raise ValueError("Invalid YAR1 mesh")
    return raw[:4] + struct.pack("<I", len(parts)) + raw[8:32] + b"".join(parts)


def bind_actors_quarter(plan, split, sources):
    """Validate all nine survey bindings before changing any date or house card."""
    registry = json.loads(Path(__file__).with_name("wartime.json").read_bytes())
    actors = registry["actors"]
    sites = {"house-" + site["osm"]: site for site in actors}
    if registry["version"] != 1 or len(actors) != 9 or len(sites) != 9:
        raise ValueError("Invalid Actors' Quarter register")

    # These references belong to the city edition and may be absent from the book.
    missing = {"actorsNine", "actorsPeriod"} - sources.keys()
    additions = {}
    if missing:
        published = json.loads(Path(__file__).with_name("edition.json").read_bytes())["sources"]
        additions = {key: published[key] for key in sorted(missing)}
    changes = []
    for row_id, row in enumerate(plan["extra"], start=split + 1):
        key = row[0]
        site = sites.get(key)
        if site is None:
            continue
        house = plan["houses"].get(key)
        if (row_id != site["id"] or len(row) < 9 or row[8] != site["osm"] or row[6] != "survey" or row[7]
                or row[1] not in (site["previous"], site["first"]) or row[2] != 2027
                or not isinstance(house, list) or len(house) < 8
                or (site["source"] not in sources and site["source"] not in additions)):
            raise ValueError(f"Changed Actors' Quarter binding for {key}")
        title = site["address"] + " · Актёрский квартал"
        changes.append((row, house, title, site["first"], site["source"]))
    if len(changes) != len(sites):
        raise ValueError("Missing Actors' Quarter survey house")

    for row, house, title, first, source in changes:
        row[1] = first
        house[0] = title
        house[4] = source != "actorsPeriod"
        house[7] = source
    sources.update(additions)


def combine(base, book, scene_dir, out):
    before, data = read_atlas(base), read_atlas(book)
    scene = json.loads((scene_dir / "scene.json").read_bytes())
    city = before["city"]
    if (city["format"] != "Y3D1" or scene["world"] != data["world"]
            or data["calendar"] != scene["years"] or scene["eras"] != city["eras"]):
        raise ValueError("Mismatched inputs")
    previous = unpack(base / "profiles.bin")
    profiles = unpack(book / "profiles.bin")
    split = before["count"]
    layout = gzip.decompress((base / "city3d-layout.bin").read_bytes())
    offset = 4 + struct.unpack_from("<I", layout)[0]
    plan = json.loads(layout[4:offset])
    if plan["binding"] != [before["world"], before["catalogue"], before["assets"]["profiles.bin"]]:
        raise ValueError("Stale city survey")
    if scene["names"] != [p[0] for p in profiles["objects"][1:]]:
        raise ValueError("Different object order")
    if scene["names"][:split] != [p[0] for p in previous["objects"][1:]]:
        raise ValueError("Published IDs have changed")
    extra = plan["extra"]
    if split + len(extra) != city["count"] or set(plan["houses"]) & set(profiles["houses"]):
        raise ValueError("Conflicting survey")
    bind_actors_quarter(plan, split, data["sources"])

    # The survey already owns [42592, 43838]. Only shift the new suffix.
    def address(row):
        return row if row <= split else row + len(extra)

    profiles["objects"][split + 1:split + 1] = extra
    profiles["houses"].update(plan["houses"])
    profiles["groups"] = {key: list(map(address, ids)) for key, ids in profiles["groups"].items()}
    profiles["redirects"] = {address(int(k)): address(v) for k, v in profiles["redirects"].items()}
    profiles["gaps"] = {address(int(k)): gap for k, gap in profiles["gaps"].items()}
    for site in data["sites"].values():
        site["row"] = address(site["row"])
    plan["extra"] = []
    plan["houses"] = {}
    plan["palette"].update(scene["materials"])
    plan["growth"] = [[address(int(row)), factors] for row, factors in scene["growth"].items()]
    plan["gardens"] = scene["gardens"]
    plan["surfaces"] = scene["surfaces"]
    width = 13 + len(city["eras"])
    earlier = np.frombuffer(layout, dtype="<f4", offset=offset).reshape(width, city["count"]).T
    positions = np.fromfile(scene_dir / "poses.f32", dtype="<f4").reshape(data["count"], width)
    if not np.allclose(positions[:split, :3], earlier[:split, :3], atol=0.01):
        raise ValueError("City origin or row order changed")
    poses = np.concatenate((positions[:split], earlier[split:], positions[split:]))
    city["count"] = data["count"] = len(poses)
    data["blocks"] = city["blocks"]
    data["city"] = city
    data["survey"] = {"after": split, "count": len(extra)}
    for key, garden in plan["gardens"].items():
        points = [xy for feature in garden["plots"] + garden["ways"] for xy in feature[-1]]
        points += [row[9:11] for row in profiles["objects"][1:] if row[6] == key]
        lo, hi = np.min(points, axis=0), np.max(points, axis=0)
        x, y = (lo + hi) / 2
        data["gardenFocus"][key] = {
            "walk": data["gardenFocus"][key]["walk"],
            "camera": [round(x, 2), round(y, 2), max(54, round(np.linalg.norm(hi - lo) * 1.15)), -24, 48, 0],
        }
    data["entry"] = "city"
    data["path"] = "/yaroslavl/"
    for key in ("chunk", "samples", "fps", "frames", "visible", "seen", "detail"):
        data.pop(key, None)
    old = dict(zip(before["calendar"], plan["dates"], strict=True))
    plan["dates"] = []
    for year in data["calendar"]:
        # Extra dates lie inside existing relief/land-use periods.
        prior = max(y for y in old if y <= year)
        era, a, b, blend, _ = old[prior]
        if era != max(y for y in city["eras"] if y <= year):
            raise ValueError(f"No corresponding terrain for {year}")
        plan["dates"].append([era, a, b, blend, scene["moves"][str(year)]])
    forms = unpack(base / "city3d-forms.bin")
    for key in sorted(set(scene["names"]) - forms["base"].keys()):
        mesh = gzip.decompress((book / f"mesh-{key}.bin").read_bytes())
        if not mesh.startswith(b"YAR1"):
            raise ValueError(key)
        compact = reduced(mesh, 44) if len(mesh) > 40000 else mesh
        forms["base"][key] = base64.b64encode(compact).decode()
        if len(compact) > 8000:
            overview = reduced(mesh, 9)
            if len(overview) < len(compact):
                forms["overview"][key] = base64.b64encode(overview).decode()
    # A retired landmark still owns its original ID, but it no longer has
    # a render batch. Keep its base geometry for the register only.
    batches = {
        row[0] for i, row in enumerate(profiles["objects"])
        if row and i not in profiles["redirects"] and row[0] not in profiles["houses"]
    }
    forms["overview"] = {k: v for k, v in forms["overview"].items() if k in batches}
    out.mkdir(parents=True, exist_ok=True)
    for source, edition, pattern in (
        (base, before, r"city3d-(?:land|tile|cover)-\d+\.(?:bin|webp)"),
        (book, data, r"(?:mesh-[\w-]+\.bin|houses-\d+\.bin|(?:city|model|water)-[\w-]+\.webp|plan-\d+\.jpg|centre\.json\.gz|landmarks\.webp)"),
    ):
        for name, digest in edition["assets"].items():
            if re.fullmatch(pattern, name, flags=re.ASCII):
                if sha256((source / name).read_bytes()).hexdigest() != digest:
                    raise ValueError(f"Stale input {name}")
                shutil.copyfile(source / name, out / name)
    index = compress(encode(profiles))
    plan["binding"] = [data["world"], data["catalogue"], sha256(index).hexdigest()]
    meta = encode(plan)
    meta += b" " * (-len(meta) % 4)
    packed = struct.pack("<I", len(meta)) + meta + poses.T.astype("<f4").tobytes()
    for name, value in (("city3d-layout.bin", packed), ("city3d-forms.bin", encode(forms))):
        payload = compress(value)
        if len(value) > 20 * 1024**2 or len(payload) > 8 * 1024**2:
            raise ValueError(f"Client limit exceeded for {name}: {len(value)}")
        (out / name).write_bytes(payload)
    (out / "profiles.bin").write_bytes(index)
    data["assets"] = {
        file.name: sha256(file.read_bytes()).hexdigest() for file in sorted(out.iterdir())
        if file.is_file() and file.name not in {"index.html", "atlas.js", "style.css", "manifest.json"}
    }
    (out.parent / "edition.json").write_bytes(encode(data) + b"\n")
    print(city["count"], "objects on", len(plan["dates"]), "dates")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("base", "book", "scene_dir", "out"):
        parser.add_argument(name, type=Path)
    combine(**vars(parser.parse_args()))
