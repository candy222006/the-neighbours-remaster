#!/usr/bin/env python3
"""Fetch two individually reviewed Poly Haven CC0 sources for the Rao-house proof.

Sources:
- overcast_soil_puresky: 2K HDRI, edited sky-only environment by Jarod Guest
  and Sergej Majboroda (original HDRI by Sergej Majboroda).
- pachira_aquatica_01: 1K Blender model, Rico Cilliers (modeling),
  Rob Tuytel (scanning), 77K triangles, 6.9m wide.

Poly Haven API usage follows https://polyhaven.com/our-api.
The downloaded source files remain in the render workspace, not the game runtime.
"""
import json
import pathlib
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent / "assets"
ROOT.mkdir(parents=True, exist_ok=True)
API = "https://api.polyhaven.com"
UA = "TheNeighboursRemaster/1.0 (https://github.com/candy222006/the-neighbours-remaster; Blender environment proof)"

def get_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as response:
        return json.loads(response.read().decode("utf-8"))

def download(url, destination):
    destination.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=180) as response:
        destination.write_bytes(response.read())
    print(f"Downloaded {destination.name}: {destination.stat().st_size:,} bytes")

# Pure-sky HDRI: provides a real photographed overcast sky and soft illumination.
hdri_id = "overcast_soil_puresky"
hdri_files = get_json(f"{API}/files/{hdri_id}")
hdri = hdri_files["hdri"]["2k"]["hdr"]
download(hdri["url"], ROOT / "overcast_soil_puresky_2k.hdr")

# High-quality scanned tropical broadleaf specimen. Keep all dependencies adjacent
# to the .blend so its relative texture paths continue to resolve in Blender.
model_id = "pachira_aquatica_01"
model_files = get_json(f"{API}/files/{model_id}")
blend = model_files["blend"]["1k"]["blend"]
download(blend["url"], ROOT / f"{model_id}_1k.blend")
for relative_name, entry in blend.get("include", {}).items():
    download(entry["url"], ROOT / relative_name)

metadata = {
    "provider": "Poly Haven",
    "license": "CC0 1.0",
    "assets": [
        {
            "id": hdri_id,
            "name": "Overcast Soil (Pure Sky)",
            "authors": {"Jarod Guest": "Sky edits", "Sergej Majboroda": "Original"},
            "source": f"https://polyhaven.com/a/{hdri_id}",
            "file": "overcast_soil_puresky_2k.hdr",
            "resolution": "2K",
            "use": "World lighting and visible sky only"
        },
        {
            "id": model_id,
            "name": "Pachira Aquatica 01",
            "authors": {"Rico Cilliers": "Modeling", "Rob Tuytel": "Scanning"},
            "source": f"https://polyhaven.com/a/{model_id}",
            "file": f"{model_id}_1k.blend",
            "resolution": "1K",
            "polycount": 77000,
            "dimensions": "6.9m wide",
            "use": "One background broadleaf tree specimen"
        }
    ]
}
(ROOT / "polyhaven_sources.json").write_text(json.dumps(metadata, indent=2) + "\n")
print("Poly Haven CC0 environment sources are ready.")
