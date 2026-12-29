"""Import the review kit or the verified research exchange. Standard library only."""

import argparse
import csv
from collections import defaultdict
from hashlib import sha256
import io
import json
import math
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

# Hash of a sorted "sha256  relative/path.csv\n" list. Hash the bytes
# actually parsed, never follow paths or commands from a supplied manifest.
EDITION = {
    "cfffe6e5042aa657d529a7e8418798cc79f3be562b9ae2cb2abb2d699681d42e": "archive",
    "2a1472b63b81662a0285211f07c66d288a598ebfa09856a0ac934bf43510e365": "exchange",
}
PHYSICAL = {
    "bridge",
    "buildings",
    "crest",
    "details",
    "fences",
    "gates",
    "historic_channel",
    "parcels",
    "paths",
    "revetment",
    "surface",
    "toe",
    "trees",
    "underpass",
}
BANKS = {"Z01-K1", "Z01-V1", "Z04-K1", "Z12-I1", "Z12-V1"}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def read_inputs(root):
    paths = sorted([*root.glob("data/*.csv"), *root.glob("build/tables/*.csv")])
    require(len(paths) == 102, "Expected 102 CSV files")
    digest = sha256()
    files = {}
    for path in paths:
        name = path.relative_to(root).as_posix()
        require(path.resolve() == path and path.is_file(), name)
        require(re.fullmatch(r"[a-zA-Z0-9_]+", path.stem), name)
        with path.open("rb") as stream:
            content = stream.read(8 * 1024**2 + 1)
        require(len(content) <= 8 * 1024**2, name)
        digest.update(f"{sha256(content).hexdigest()}  {name}\n".encode())
        files[name] = content
    require(
        digest.hexdigest() in EDITION, f"Unknown research digest: {digest.hexdigest()}"
    )

    def read(name, key="id"):
        folder = (
            "data"
            if name
            in {
                "model",
                "routes",
                "sources",
                "parameters",
                "unplaced",
                "variants",
                "decisions",
            }
            else "build/tables"
        )
        data = io.StringIO(
            files[f"{folder}/{name}.csv"].decode("utf-8-sig"), newline=""
        )
        reader = csv.DictReader(data, strict=True)
        headers = reader.fieldnames or []
        require(headers and len(headers) == len(set(headers)), name)
        records = {}
        for n, row in enumerate(reader):
            require(None not in row and None not in row.values(), f"{name}:{n + 2}")
            code = row[key] if key else n + 1
            require(
                code and code not in records, f"{name}: duplicate or missing {code}"
            )
            records[code] = row
        return records

    return read


def finite(text, limit=100000):
    require(re.fullmatch(r"-?\d+(?:\.\d+)?(?:[Ee][+-]?\d+)?", text), text)
    x = float(text)
    require(math.isfinite(x) and abs(x) <= limit, text)
    return int(x) if x.is_integer() else x


def pair(e, n):
    return [finite(e, 5000), finite(n, 5000)]


def geometry(read):
    shapes = read("geometry")
    objects = read("objects")
    models = read("model", "model")
    unplaced = read("unplaced")
    require(len(shapes) == 808 and len(models) == 16, "Wrong GIS edition")
    require(
        len(unplaced) == 12 and not shapes.keys() & unplaced.keys(), "Unplaced object"
    )
    for key, row in shapes.items():
        require(
            row["revision"] == "EN-1911.1" and row["period"] and row["accuracy"], key
        )
        require(not row["model"] or row["model"] in models, key)
        east, north = pair(row["representative_E_m"], row["representative_N_m"])
        require(north == -finite(row["walk_z_m"]), key)
        # Only the independently indexed vertices below can create a contour.
        # In particular the rounded AREA-Z02 in the original kit is not a mesh.
        wkt = row["WKT_EN_m"]
        require(
            re.fullmatch(
                r"(POINT|LINESTRING|POLYGON|MULTIPOLYGON) \([0-9()eE+., -]+\)", wkt
            ),
            key,
        )
        row["points"] = [
            pair(*p.split())
            for p in re.sub(r"[()]", "", wkt[wkt.index("(") :]).split(",")
        ]
    vertices = defaultdict(list)
    for vertex in read("vertices", None).values():
        key = vertex["object"]
        en = pair(vertex["E_m"], vertex["N_m"])
        require(en == [finite(vertex["walk_x_m"]), -finite(vertex["walk_z_m"])], key)
        require(int(vertex["vertex"]) == len(vertices[key]) + 1, key)
        vertices[key].append(en)
    contours = {}
    for key, points in vertices.items():
        item = shapes[key]
        require(key in objects and item["model"] == objects[key]["model"], key)
        require(
            all(any(math.dist(p, q) <= 0.001 for q in points) for p in item["points"]),
            key,
        )
        if item["layer"] not in PHYSICAL and key not in BANKS:
            continue
        if key in {"Z07-04", "Z07-05", "Z07-06"}:
            continue
        contours[key] = points
    anchors = {}
    for key, row in models.items():
        anchor = pair(row["E_m"], row["N_m"])
        require(shapes["MODEL-" + key]["points"] == [anchor], key)
        anchors[key] = anchor
    routes = {}
    checks = read("routes_check")
    for key, row in read("routes").items():
        points = [pair(*point.split(",")) for point in row["EN_m"].split()]
        length = sum(map(math.dist, points, points[1:]))
        require(abs(length - finite(checks[key]["length_m"])) <= 0.0051, key)
        require(shapes[key]["points"] == points, key)
        routes[key] = {"title": row["name"], "points": points, "level": row["level"]}
    return shapes, contours, anchors, routes, sorted(unplaced)


def link(card):
    url = urlsplit(card)
    require(
        url.scheme == "https" and url.netloc and not url.username and not url.password,
        card,
    )
    require(not re.search(r'[<>"\\\x00-\x20]', card), card)
    return card


def research(read):
    shapes, contours, anchors, routes, unplaced = geometry(read)
    sizes = read("working_sizes")
    parameters = read("parameters")
    require(sizes.keys() == parameters.keys(), "Different parameters")
    variants = read("variants", "task")
    tasks = read("working", "task")
    decisions = read("decisions", "task")
    require(tasks.keys() == decisions.keys() == variants.keys(), "Different decisions")
    observations = read("observations")
    sources = read("sources", "source")
    refs = {}
    by_task = defaultdict(list)
    for row in read("working_links", None).values():
        ref = row["reference"]
        source = sources[row["source"]]
        require(source["response"] in {"200", "Git b16a318"}, ref)
        require(row["task"] in tasks, ref)
        # Prefer catalogue cards. The reviewed PDF page is a public link,
        # no local scans or binary reproductions are included.
        url = link(row["url"])
        if not row["pdf_page"]:
            url = link(source["card_url"])
        fields = {
            "title": row["title"],
            "holder": source["holder"],
            "author": source["author"],
            "url": url,
            "date": row["dating"],
            "signature": source["signature"],
        }
        require(refs.setdefault(ref, fields) == fields, ref)
        by_task[row["task"]].append(ref)
    decisions_out = {}
    for key, row in tasks.items():
        require(row["historical"] == decisions[key]["status"], key)
        require(
            all(
                row[k if k != "references" else "refs"] == v
                for k, v in variants[key].items()
            ),
            key,
        )
        require(row["refs"].split() == by_task[key] and by_task[key], key)
        require(all(obs in observations for obs in row["observations"].split()), key)
        ids = [ident for ident, s in sizes.items() if s["task"] == key]
        require(len(ids) == int(row["count"]), key)
        decisions_out[key] = {
            k: row[k]
            for k in (
                "zone",
                "priority",
                "subject",
                "historical",
                "mode",
                "confidence",
                "choice",
                "fact",
                "hypothesis",
                "limit",
                "observations",
            )
        }
        decisions_out[key]["refs"] = by_task[key]
    metrics = {}
    for key, row in sizes.items():
        require(row["task"] in tasks and row["object"] in shapes, key)
        require(key.startswith(row["task"] + "."), key)
        details = {
            k: row[k]
            for k in (
                "object",
                "dimension",
                "unit",
                "confidence",
                "kind",
                "role",
                "basis",
                "note",
            )
        }
        require(all(parameters[key][k] == value for k, value in details.items()), key)
        require(row["task"] == parameters[key]["task"], key)
        numbers = {
            k: finite(row[k])
            for k in ("minimum", "nominal", "maximum", "minus", "plus")
        }
        lo, value, hi, minus, plus = numbers.values()
        require(lo <= value <= hi and minus >= 0 and plus >= 0, key)
        require(max(abs(value - lo - minus), abs(hi - value - plus)) <= 1.01e-5, key)
        metrics[key] = {**details, **numbers}
    objects = {row["object"] for row in sizes.values()}
    return {
        "version": "EN-1911.1",
        "tasks": decisions_out,
        "parameters": metrics,
        "references": refs,
        "objects": {
            key: [shapes[key]["layer"], shapes[key]["model"]] for key in sorted(objects)
        },
        "unplaced": unplaced,
        "anchors": anchors,
        "routes": routes,
        "contours": contours,
    }


def control_readings(read):
    """Keep the original readings for independent tests outside the client."""
    measurements = read("measurements")
    photographs = read("photo_estimates", "sample")
    d03 = read("matrices", "map")["D03"]
    ruler = {}

    def line(text):
        points = [pair(*p.split(",")) for p in text.split()]
        require(len(points) == 2, text)
        return points

    for key in ("M069", "M070", "M071"):
        row = measurements[key]
        ruler[key] = [
            line(row["endpoints_px"]),
            line(row["bar_endpoints_px"]),
            finite(row["bar_m_or_id"]),
        ]
    for key in ("F05a", "F05b", "F25c", "F25d", "F25e"):
        row = photographs[key]
        require(finite(row["correction"]) == finite(row["transfer_mid"]) == 1, key)
        ruler[key] = [
            line(row["target_px"]),
            line(row["reference_px"]),
            finite(row["ref_m"]),
        ]
    banks = {
        prefix + str(i): []
        for i in range(1, 5)
        for prefix in ("Z01-V", "Z01-K", "Z04-K")
    }
    banks["Z02-W1"] = []
    for row in read("vertices", None).values():
        if row["object"] in banks:
            banks[row["object"]].append(pair(row["E_m"], row["N_m"]))
    trials = read("shore_trials", "shore")
    fleet = read("fleet")["F07"]
    require(fleet["ship"] == "№ 5002" and fleet["inspection"] == "1912", "F07")
    early = read("observations")
    marks = {}
    for key in ("O304", "O305"):
        span = re.search(r"u (\d+)–(\d+)", early[key]["region"])
        require(span and early[key]["period"] == "1875–1877", key)
        marks[key] = [int(span[1]), int(span[2])]
    return {
        "banks": banks,
        "gaps": {key: finite(row["to_search_m"]) for key, row in trials.items()},
        "project": [finite(d03[k]) for k in "abde"],
        "vectors": {
            key: line(measurements[key]["endpoints_px"])
            for key in ("M019", "M020", "M021", "M037")
        },
        "ruler": ruler,
        "marks": marks,
        "ferry": [finite(fleet["length_m"]), finite(fleet["width_m"])],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    read = read_inputs(args.directory.resolve())
    items = {"register": research(read), "readings": control_readings(read)}
    root = Path(__file__).resolve().parents[1] / "yaroslavl-walk/research"
    for key, result in items.items():
        target = root / (key + ".json")
        payload = (
            json.dumps(result, indent=2, ensure_ascii=False, allow_nan=False) + "\n"
        ).encode()
        if args.check:
            require(payload == target.read_bytes(), "Stale " + target.name)
        else:
            target.parent.mkdir(exist_ok=True)
            target.write_bytes(payload)
        print(
            f"{target.name}: {len(payload)} bytes, SHA-256 {sha256(payload).hexdigest()}"
        )


if __name__ == "__main__":
    try:
        main()
    except (OSError, KeyError, ValueError, csv.Error) as error:
        sys.exit(f"Research import failed: {error}")
