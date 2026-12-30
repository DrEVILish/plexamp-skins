#!/usr/bin/env python3
"""Package skins/<slug>/ into dist/<slug>.json (inlined shaders) and dist/<slug>.plexampskin (zip)."""

from __future__ import annotations

import json
import pathlib
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKINS_DIR = ROOT / "skins"
DIST_DIR = ROOT / "dist"
BUNDLE_DIRS = ("shaders", "pictures", "sounds", "fonts")


def package_skin(skin_dir: pathlib.Path) -> tuple[pathlib.Path, pathlib.Path]:
    slug = skin_dir.name
    skin_json_path = skin_dir / "skin.json"
    data = json.loads(skin_json_path.read_text(encoding="utf-8"))

    # Inline shaders/*.sksl where not already defined inline in skin.json.
    shader_dir = skin_dir / "shaders"
    if shader_dir.is_dir():
        shaders = dict(data.get("shaders") or {})
        for sksl_path in sorted(shader_dir.glob("*.sksl")):
            name = sksl_path.stem
            if name not in shaders:
                shaders[name] = sksl_path.read_text(encoding="utf-8")
        if shaders:
            data["shaders"] = shaders

    DIST_DIR.mkdir(parents=True, exist_ok=True)
    out_json = DIST_DIR / f"{slug}.json"
    out_json.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    out_zip = DIST_DIR / f"{slug}.plexampskin"
    with zipfile.ZipFile(out_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.write(skin_json_path, arcname="skin.json")
        for sub in BUNDLE_DIRS:
            sub_dir = skin_dir / sub
            if not sub_dir.is_dir():
                continue
            for item in sorted(sub_dir.rglob("*")):
                if item.is_file():
                    zf.write(item, arcname=item.relative_to(skin_dir).as_posix())
        preview = skin_dir / "preview.png"
        if preview.is_file():
            zf.write(preview, arcname="preview.png")

    return out_json, out_zip


def main() -> None:
    if not SKINS_DIR.is_dir():
        raise SystemExit("No skins/ directory found.")
    dirs = sorted(p for p in SKINS_DIR.iterdir() if p.is_dir() and (p / "skin.json").is_file())
    if not dirs:
        raise SystemExit("No skins found in skins/.")
    for skin_dir in dirs:
        out_json, out_zip = package_skin(skin_dir)
        print(f"{skin_dir.name}: {out_json.relative_to(ROOT)} ({out_json.stat().st_size} B), {out_zip.relative_to(ROOT)} ({out_zip.stat().st_size} B)")


if __name__ == "__main__":
    main()
