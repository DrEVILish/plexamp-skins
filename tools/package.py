#!/usr/bin/env python3
"""Validate and package skins/<slug>/ into dist/<slug>.json and dist/<slug>.plexampskin."""

from __future__ import annotations

import json
import os
import pathlib
import re
import struct
import sys
import wave
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKINS_DIR = ROOT / "skins"
DIST_DIR = ROOT / "dist"
BUNDLE_DIRS = ("shaders", "pictures", "sounds", "fonts")
PICTURE_EXTS = {".png", ".jpg", ".webp"}
FONT_EXTS = {".ttf", ".otf"}
MAX_FONT_BYTES = 1_048_576
VALID_SAMPLE_RATES = {44100, 48000}
NOT_NODES = {"shaders", "settings", "author", "credits"}
NON_REF_KEYS = {"shaders", "author", "credits", "program", "library"}
ASSET_REF_RE = re.compile(r"^(?:pictures|sounds|fonts)/.+$")


def is_junk(rel: pathlib.PurePosixPath) -> bool:
    return any(part.startswith(".") or part == "__MACOSX" for part in rel.parts)


def collect_refs(value: object, shaders: set[str], icon_exprs: list[str], path: str = "") -> None:
    if isinstance(value, list):
        for i, item in enumerate(value):
            collect_refs(item, shaders, icon_exprs, f"{path}[{i}]")
    elif isinstance(value, dict):
        shader = value.get("shader")
        if isinstance(shader, str):
            shaders.add(shader)
        icon = value.get("icon")
        if isinstance(icon, str) and icon.startswith("="):
            icon_exprs.append(f"{path}.icon={icon!r}")
        with_map = value.get("with")
        if isinstance(with_map, dict):
            for gk in ("glyph", "glyphOn"):
                glyph = with_map.get(gk)
                if isinstance(glyph, str) and glyph.startswith("="):
                    icon_exprs.append(f"{path}.with.{gk}={glyph!r}")
        for key, child in value.items():
            if key in NOT_NODES:
                continue
            collect_refs(child, shaders, icon_exprs, f"{path}.{key}" if path else key)


def collect_asset_refs(value: object, assets: set[str]) -> None:
    if isinstance(value, str):
        if ASSET_REF_RE.match(value):
            assets.add(value)
    elif isinstance(value, list):
        for item in value:
            collect_asset_refs(item, assets)
    elif isinstance(value, dict):
        for key, child in value.items():
            if key not in NON_REF_KEYS:
                collect_asset_refs(child, assets)


def validate_font(path: pathlib.Path, label: str) -> None:
    data = path.read_bytes()
    if len(data) > MAX_FONT_BYTES:
        raise ValueError(f"{label}: font {path.name} exceeds 1 MB limit ({len(data)} B)")
    if len(data) < 12 or data[:4] not in (b"\x00\x01\x00\x00", b"OTTO", b"true"):
        raise ValueError(f"{label}: font {path.name} is not a valid TTF/OTF file")
    num_tables = struct.unpack(">H", data[4:6])[0]
    for i in range(num_tables):
        off = 12 + i * 16
        if off + 4 <= len(data) and data[off : off + 4] == b"fvar":
            raise ValueError(f"{label}: font {path.name} is a variable font (fvar); Caldera requires static fonts")
    if b"reserved font name" in data.lower() or "reserved font name" in data.decode("utf-16-be", errors="ignore").lower():
        raise ValueError(f"{label}: font {path.name} declares a Reserved Font Name (RFN); use a zero-RFN or built-in font")


def minify_sksl(src: str) -> str:
    """Strip comments and redundant whitespace from SkSL for smaller, faster-parsing bundles."""
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)
    lines = []
    for line in src.splitlines():
        line = re.sub(r"//.*", "", line).strip()
        if line:
            lines.append(re.sub(r"\s+", " ", line))
    return "\n".join(lines) + "\n"


def validate_wav(path: pathlib.Path, label: str) -> None:
    try:
        with wave.open(str(path), "rb") as wf:
            if wf.getcomptype() != "NONE":
                raise ValueError(f"{label}: {path.name} must be uncompressed PCM WAV")
            if wf.getsampwidth() != 2:
                raise ValueError(f"{label}: {path.name} must be 16-bit PCM WAV")
            if wf.getnchannels() != 1:
                raise ValueError(f"{label}: {path.name} must be mono WAV")
            if wf.getframerate() not in VALID_SAMPLE_RATES:
                raise ValueError(f"{label}: {path.name} sample rate must be 44100 or 48000 Hz")
    except wave.Error as exc:
        raise ValueError(f"{label}: invalid WAV {path.name}: {exc}") from exc


def validate_skin(skin_dir: pathlib.Path, seen_names: dict[str, str]) -> tuple[dict, dict[str, pathlib.Path]]:
    slug = skin_dir.name
    data = json.loads((skin_dir / "skin.json").read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise ValueError(f"{slug}: skin.json must be a JSON object")
    fmt = data.get("format")
    if isinstance(fmt, bool) or fmt != 0:
        raise ValueError(f"{slug}: format must be 0, got {fmt!r}")
    name = data.get("name")
    if not isinstance(name, str) or not name.strip():
        raise ValueError(f"{slug}: name must be a non-empty string")
    if "frame" in data:
        raise ValueError(f"{slug}: legacy 'frame' key is rejected by Caldera Skins; use SkSL 'program'")
    if name in seen_names:
        raise ValueError(f"{slug}: duplicate skin name {name!r} (already used by {seen_names[name]})")
    seen_names[name] = slug

    files: dict[str, pathlib.Path] = {}
    for sub in BUNDLE_DIRS:
        sub_dir = skin_dir / sub
        if not sub_dir.is_dir():
            continue
        for item in sorted(sub_dir.rglob("*")):
            if not item.is_file():
                continue
            rel = pathlib.PurePosixPath(item.relative_to(skin_dir).as_posix())
            if is_junk(rel):
                continue
            ext = item.suffix.lower()
            if sub == "shaders" and ext != ".sksl":
                raise ValueError(f"{slug}: unsupported shader file {rel}")
            elif sub == "pictures" and ext not in PICTURE_EXTS:
                raise ValueError(f"{slug}: unsupported picture file {rel}")
            elif sub == "sounds":
                if ext != ".wav":
                    raise ValueError(f"{slug}: unsupported sound file {rel}")
                validate_wav(item, slug)
            elif sub == "fonts":
                if ext in FONT_EXTS:
                    validate_font(item, slug)
                elif ext != ".txt":
                    raise ValueError(f"{slug}: unsupported font file {rel}")
            files[str(rel)] = item

    shader_refs: set[str] = set()
    icon_exprs: list[str] = []
    asset_refs: set[str] = set()
    collect_refs(data, shader_refs, icon_exprs)
    collect_asset_refs(data, asset_refs)

    if icon_exprs:
        raise ValueError(f"{slug}: icon/glyph must be a static icon name, not an expression: {icon_exprs[0]}")

    inline_shaders = data.get("shaders") or {}
    if not isinstance(inline_shaders, dict):
        raise ValueError(f"{slug}: shaders must be a JSON object")
    external_shaders = {pathlib.PurePosixPath(rel).stem for rel in files if rel.startswith("shaders/")}
    for sref in sorted(shader_refs):
        if sref not in inline_shaders and sref not in external_shaders:
            raise ValueError(f"{slug}: referenced shader {sref!r} not found inline or in shaders/{sref}.sksl")

    for aref in sorted(asset_refs):
        if aref not in files:
            raise ValueError(f"{slug}: referenced asset {aref!r} missing from bundle")

    for rel in sorted(files):
        if rel.startswith("shaders/"):
            sname = pathlib.PurePosixPath(rel).stem
            if sname not in shader_refs:
                raise ValueError(f"{slug}: unreferenced shader {rel!r} in shaders/ (delete dead shader)")
        elif rel.startswith(("sounds/", "pictures/")):
            if rel not in asset_refs:
                raise ValueError(f"{slug}: unreferenced asset {rel!r} (delete dead file)")
        elif rel.startswith("fonts/") and pathlib.PurePosixPath(rel).suffix.lower() in FONT_EXTS:
            if rel not in asset_refs:
                raise ValueError(f"{slug}: unreferenced font {rel!r} in fonts/ (delete dead font)")

    return data, files


def verify_archive(out_zip: pathlib.Path) -> None:
    with zipfile.ZipFile(out_zip, "r") as zf:
        bad = zf.testzip()
        if bad is not None:
            raise ValueError(f"{out_zip.name}: corrupt zip entry {bad!r}")
        names = zf.namelist()
        if "skin.json" not in names:
            raise ValueError(f"{out_zip.name}: skin.json missing at archive root")
        for entry in names:
            if entry.startswith("/") or entry.startswith(".") or "\\" in entry:
                raise ValueError(f"{out_zip.name}: invalid archive path {entry!r}")
            parts = entry.split("/")
            if ".." in parts or any(p.startswith(".") or p == "__MACOSX" for p in parts):
                raise ValueError(f"{out_zip.name}: forbidden archive path {entry!r}")


def package_skin(skin_dir: pathlib.Path, data: dict, files: dict[str, pathlib.Path]) -> tuple[pathlib.Path, pathlib.Path]:
    slug = skin_dir.name
    skin_json_path = skin_dir / "skin.json"

    # Inline minified shaders/*.sksl where not already defined inline in skin.json.
    inlined = dict(data)
    shaders = {k: minify_sksl(v) for k, v in (data.get("shaders") or {}).items()}
    for rel, path in sorted(files.items()):
        if rel.startswith("shaders/"):
            name = pathlib.PurePosixPath(rel).stem
            if name not in shaders:
                shaders[name] = minify_sksl(path.read_text(encoding="utf-8"))
    if shaders:
        inlined["shaders"] = shaders

    DIST_DIR.mkdir(parents=True, exist_ok=True)
    out_json = DIST_DIR / f"{slug}.json"
    tmp_json = DIST_DIR / f"{slug}.json.tmp"
    tmp_json.write_text(json.dumps(inlined, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    os.replace(tmp_json, out_json)

    compact_skin = json.dumps(data, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    out_zip = DIST_DIR / f"{slug}.plexampskin"
    tmp_zip = DIST_DIR / f"{slug}.plexampskin.tmp"
    with zipfile.ZipFile(tmp_zip, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        zf.writestr("skin.json", compact_skin)
        for rel, path in sorted(files.items()):
            if rel.startswith("shaders/"):
                zf.writestr(rel, minify_sksl(path.read_text(encoding="utf-8")).encode("utf-8"))
            else:
                zf.write(path, arcname=rel)
        preview = skin_dir / "preview.png"
        if preview.is_file():
            zf.write(preview, arcname="preview.png")

    try:
        verify_archive(tmp_zip)
        os.replace(tmp_zip, out_zip)
    except Exception:
        tmp_zip.unlink(missing_ok=True)
        raise
    return out_json, out_zip


def main() -> None:
    if not SKINS_DIR.is_dir():
        raise SystemExit("No skins/ directory found.")
    requested = [a for a in sys.argv[1:] if not a.startswith("-")]
    if requested:
        dirs = []
        for slug in requested:
            d = SKINS_DIR / slug
            if not (d / "skin.json").is_file():
                raise SystemExit(f"Unknown skin slug: {slug}")
            dirs.append(d)
    else:
        dirs = sorted(p for p in SKINS_DIR.iterdir() if p.is_dir() and (p / "skin.json").is_file())
    if not dirs:
        raise SystemExit("No skins found in skins/.")
    seen_names: dict[str, str] = {}
    validated = [(d, *validate_skin(d, seen_names)) for d in dirs]
    if not requested and DIST_DIR.is_dir():
        active_slugs = {d.name for d, _, _ in validated}
        for stale in list(DIST_DIR.glob("*.json")) + list(DIST_DIR.glob("*.plexampskin")):
            if stale.stem not in active_slugs:
                stale.unlink()
    for skin_dir, data, files in validated:
        out_json, out_zip = package_skin(skin_dir, data, files)
        print(f"{skin_dir.name}: {out_json.relative_to(ROOT)} ({out_json.stat().st_size} B), {out_zip.relative_to(ROOT)} ({out_zip.stat().st_size} B)")


if __name__ == "__main__":
    main()
