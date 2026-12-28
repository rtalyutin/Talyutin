"""Obtain the CC0 maps listed in scans.json, or check an existing download."""

import hashlib
import json
import sys
import urllib.request
from pathlib import Path

assets = json.loads(Path(__file__).with_name("scans.json").read_text())
folder = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("work/scans")
folder.mkdir(exist_ok=True, parents=True)
for name, source in assets.items():
    path = folder / name
    if (
        not name.isascii()
        or Path(name).name != name
        or not source["url"].startswith("https://dl.polyhaven.org/file/ph-assets/")
    ):
        raise ValueError(f"Unexpected asset {name}")
    if path.exists():
        data = path.read_bytes()
    else:
        request = urllib.request.Request(
            source["url"], headers={"User-Agent": "Strelka-1911 art tools (talyutin.ru)"}
        )
        with urllib.request.urlopen(request, timeout=60) as response:
            data = response.read(32 * 1024 * 1024)
    if hashlib.sha256(data).hexdigest() != source["sha256"]:
        raise ValueError(f"Unexpected bytes in {name}. Verify the source and use a clean download folder.")
    if not path.exists():
        path.write_bytes(data)
    print("OK", name)
