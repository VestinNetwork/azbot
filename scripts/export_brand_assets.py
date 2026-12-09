#!/usr/bin/env python3
"""Render the committed AZBOT SVG sources into deployment-ready raster derivatives.

Run from the repository root:
    python scripts/export_brand_assets.py --out .
    python scripts/export_brand_assets.py --out /tmp/azbot-qa --check
Requires: cairosvg, pillow, defusedxml. Never load arbitrary SVG from users.
"""
from __future__ import annotations
import argparse
import io
import json
from pathlib import Path
from defusedxml import ElementTree as ET
import cairosvg
from PIL import Image

SOURCES = {
 "assets/brand/logo-mark-square.svg": [
   ("assets/brand/apple-touch-icon.png", 180, 180, "PNG"),
   ("assets/brand/icon-192.png", 192, 192, "PNG"),
   ("assets/brand/icon-512.png", 512, 512, "PNG"),
 ],
 "assets/social/og-cover.svg": [
   ("assets/social/og-cover.png", 1200, 630, "PNG"),
 ],
 "assets/hero/landing-terminal.svg": [
   ("assets/hero/landing-terminal.webp", 1600, 1000, "WEBP"),
 ],
 "assets/illustrations/token-risk.svg": [
   ("assets/illustrations/token-risk.webp", 1200, 900, "WEBP"),
 ],
}
FORBIDDEN_ELEMENTS = {"script", "foreignObject", "iframe", "image", "use"}
FORBIDDEN_SCHEMES = ("http:", "https:", "data:", "javascript:", "file:")

def assert_safe_elements(element, path: str):
 local = element.tag.rsplit("}", 1)[-1]
 if local.lower() in {tag.lower() for tag in FORBIDDEN_ELEMENTS}:
  raise ValueError(f"{path}: forbidden SVG element {local}")
 for key, val in element.attrib.items():
  attr = key.rsplit("}", 1)[-1].lower()
  if attr.startswith("on") or attr in ("href", "src"):
   raise ValueError(f"{path}: forbidden attribute {attr}")
  low = val.lower()
  if any(s in low for s in FORBIDDEN_SCHEMES) or "@import" in low or "url(" in low and "url(#" not in low:
   raise ValueError(f"{path}: external resource reference")
 for child in element:
  assert_safe_elements(child, path)

def validate_svg(data: bytes, path: str) -> dict:
 if len(data) > 1024 * 1024:
  raise ValueError(f"{path}: oversized SVG")
 txt = data.decode("utf-8")
 root = ET.fromstring(data)
 assert_safe_elements(root, path)
 if not root.tag.endswith("svg") or not root.get("viewBox"):
  raise ValueError(f"{path}: missing SVG root/viewBox")
 if not (root.get("aria-label") or root.find("{http://www.w3.org/2000/svg}title") is not None):
  raise ValueError(f"{path}: missing accessible name")
 return {"viewBox": root.get("viewBox"), "accessible": True}

def export(repo_root: Path, dest: Path, check: bool) -> dict:
 report = {"assets": [], "errors": []}
 for src, targets in SOURCES.items():
  source_path = repo_root / src
  try:
   data = source_path.read_bytes()
   meta = validate_svg(data, src)
   for target, w, h, fmt in targets:
    out_path = dest / target
    out_path.parent.mkdir(parents=True, exist_ok=True)
    rgba = Image.open(io.BytesIO(cairosvg.svg2png(bytestring=data, output_width=w, output_height=h))).convert("RGBA")
    if fmt == "PNG":
     rgba.save(out_path, "PNG", optimize=True)
    else:
     rgba.convert("RGB").save(out_path, "WEBP", quality=88, method=6)
    with Image.open(out_path) as probe:
     assert probe.size == (w,h) and probe.format == fmt
    report["assets"].append({"source":src, "path":target, "format":fmt, "width":w,"height":h,"bytes":out_path.stat().st_size,"source_viewBox":meta["viewBox"]})
  except Exception as e:
   report["errors"].append(f"{src}: {type(e).__name__}: {e}")
 (dest / "asset-export-report.json").write_text(json.dumps(report, indent=2) + "\n")
 if report["errors"] or len(report["assets"]) != 6:
  raise SystemExit("asset export QA failed: " + "; ".join(report["errors"]))
 print("Exported and dimension-verified", len(report["assets"]), "assets to", dest)
 return report

def main():
 parser = argparse.ArgumentParser()
 parser.add_argument("--out",default=".",help="Output root, preserving assets/... paths")
 parser.add_argument("--check",action="store_true",help="Validation-only mode, outputs are still rendered to --out")
 args=parser.parse_args()
 root=Path(__file__).resolve().parents[1]
 export(root,Path(args.out).resolve(), args.check)

if __name__ == "__main__":
 main()
