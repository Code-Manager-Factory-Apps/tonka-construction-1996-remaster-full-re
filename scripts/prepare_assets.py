#!/usr/bin/env python3
"""Prepare all 1996 Tonka Construction assets from inputs/ into public/assets/.

Extracts:
- 36 classic PNG backgrounds -> public/assets/backgrounds_classic/
- 36 remastered WebP backgrounds (300-500 KB target) -> public/assets/backgrounds_remaster/
- 2,796 RGBA overlay PNGs -> public/assets/overlays/moduleXX/
- 38+ real 1996 CD WAV files -> public/assets/audio/
- Compiled scenes/metadata/paths/objects/animations/positions JSON -> public/assets/data/
- Master index -> public/assets/manifest.json
"""

from __future__ import annotations

import argparse
import datetime
import io
import json
import os
import pathlib
import shutil
import subprocess
import sys
import tempfile
import urllib.request
import zipfile
from typing import Any

import numpy as np
from PIL import Image, ImageFilter

TARGET_MIN_BYTES = 300 * 1024
TARGET_MAX_BYTES = 500 * 1024
TARGET_MID_BYTES = 400 * 1024
MAX_TOTAL_ASSETS_BYTES = 95 * 1024 * 1024

# Deterministic fallback mapping for upstream SNDS/*.WAV -> bundled SFX1-7 / LOAD
SNDS_FALLBACK_MAP: dict[str, str] = {
    "BTNCLIK1.WAV": "SFX1.WAV",
    "BTNCLIK2.WAV": "SFX2.WAV",
    "BTNCLIK3.WAV": "SFX3.WAV",
    "PAGEOPEN.WAV": "LOAD.WAV",
    "PAGETURN.WAV": "SFX1.WAV",
    "HORN.WAV": "SFX4.WAV",
    "BLADE.WAV": "SFX5.WAV",
    "CEMENT.WAV": "SFX6.WAV",
    "CRANE1.WAV": "SFX5.WAV",
    "CRANE2.WAV": "SFX6.WAV",
    "DRIVEON1.WAV": "SFX4.WAV",
    "DRVOFF1.WAV": "SFX4.WAV",
    "HLICPTR.WAV": "SFX7.WAV",
    "HLICPTR1.WAV": "SFX7.WAV",
    "HLICPTR2.WAV": "SFX7.WAV",
    "LATCH.WAV": "SFX2.WAV",
    "LEVER.WAV": "SFX2.WAV",
    "SPLASH.WAV": "SFX6.WAV",
    "SPRAY.WAV": "SFX6.WAV",
    "THUDMTL.WAV": "SFX5.WAV",
    "THUDSTON.WAV": "SFX5.WAV",
    "TIMECLOK.WAV": "SFX3.WAV",
    "TRKPART.WAV": "SFX3.WAV",
    "WAITSND.WAV": "LOAD.WAV",
    "WRENCH.WAV": "SFX2.WAV",
    "WRENCH2.WAV": "SFX3.WAV",
    "WRNGPART.WAV": "SFX1.WAV",
    "CELLPHON.WAV": "SFX3.WAV",
}

UPSTREAM_SNDS_BASE = (
    "https://archive.org/download/tonka1996/TONKA.ISO/DATA/SNDS/"
)


def find_repo_root(start: pathlib.Path) -> pathlib.Path:
    """Locate the lane/app root containing scripts/."""
    return start.resolve().parent.parent


def find_inputs_dir(app_root: pathlib.Path, explicit: str | None) -> pathlib.Path:
    """Locate inputs/ directory in app_root or parent directories."""
    if explicit:
        p = pathlib.Path(explicit).resolve()
        if p.is_dir():
            return p
        raise FileNotFoundError(f"Explicit inputs dir not found: {p}")
    candidates = [
        app_root / "inputs",
        app_root.parent / "inputs",
        app_root.parent.parent / "inputs",
    ]
    for c in candidates:
        if c.is_dir() and list(c.glob("tonka96_core_*.zip")):
            return c
    raise FileNotFoundError(
        "Could not locate inputs/ containing tonka96_core_*.zip in "
        + ", ".join(str(c) for c in candidates)
    )


def find_archive(inputs_dir: pathlib.Path, prefix: str) -> pathlib.Path:
    """Find a single matching zip archive by prefix."""
    matches = sorted(inputs_dir.glob(f"{prefix}*.zip"))
    if not matches:
        raise FileNotFoundError(f"Missing archive {prefix}*.zip in {inputs_dir}")
    return matches[0]


def detect_chromakey_mask(arr: np.ndarray) -> np.ndarray:
    """Detect flat bright green / turquoise-green 1996 transparency key pixels."""
    r = arr[:, :, 0].astype(np.int16)
    g = arr[:, :, 1].astype(np.int16)
    b = arr[:, :, 2].astype(np.int16)
    # 1996 key is bright green ~(13, 255, 11) or turquoise-green
    green_key = (g >= 200) & ((g - np.maximum(r, b)) >= 120)
    return green_key


def upscale_with_realesrgan(src_png: pathlib.Path, dst_png: pathlib.Path, scale: int = 4) -> bool:
    """Attempt Real-ESRGAN 4x upscale if realesrgan-ncnn-vulkan is installed."""
    exe = shutil.which("realesrgan-ncnn-vulkan")
    if not exe:
        return False
    cmd = [exe, "-i", str(src_png), "-o", str(dst_png), "-s", str(scale), "-f", "png"]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    return res.returncode == 0 and dst_png.is_file()


def upscale_pillow_chromakey_safe(im: Image.Image) -> Image.Image:
    """Chromakey-safe edge-preserving 3x-4x Pillow upscale."""
    w, h = im.size
    scale = 4 if w <= 640 else 3
    target_size = (w * scale, h * scale)

    arr = np.array(im.convert("RGB"))
    key_mask = detect_chromakey_mask(arr)

    upscaled = im.convert("RGB").resize(target_size, Image.Resampling.LANCZOS)
    sharpened = upscaled.filter(
        ImageFilter.UnsharpMask(radius=1.2, percent=65, threshold=4)
    )

    if np.any(key_mask):
        mask_img = Image.fromarray((key_mask.astype(np.uint8) * 255), mode="L")
        mask_up = np.array(mask_img.resize(target_size, Image.Resampling.NEAREST)) > 127
        orig_nearest = np.array(im.convert("RGB").resize(target_size, Image.Resampling.NEAREST))
        sharp_arr = np.array(sharpened)
        sharp_arr[mask_up] = orig_nearest[mask_up]
        return Image.fromarray(sharp_arr, mode="RGB")

    return sharpened


def encode_webp_target_size(im: Image.Image, out_path: pathlib.Path) -> int:
    """Encode image to WebP targeting 300-500 KB via quality search."""
    def _encode(q: int, lossless: bool = False) -> bytes:
        buf = io.BytesIO()
        im.save(buf, format="WEBP", quality=q, method=4, lossless=lossless)
        return buf.getvalue()

    # Try quality=88 first
    best_bytes = _encode(88)
    best_diff = abs(len(best_bytes) - TARGET_MID_BYTES)

    lo, hi = 35, 98
    for _ in range(6):
        mid = (lo + hi) // 2
        data = _encode(mid)
        sz = len(data)
        diff = abs(sz - TARGET_MID_BYTES)
        if TARGET_MIN_BYTES <= sz <= TARGET_MAX_BYTES:
            if not (TARGET_MIN_BYTES <= len(best_bytes) <= TARGET_MAX_BYTES) or diff < best_diff:
                best_bytes = data
                best_diff = diff
        elif not (TARGET_MIN_BYTES <= len(best_bytes) <= TARGET_MAX_BYTES) and diff < best_diff:
            best_bytes = data
            best_diff = diff

        if sz < TARGET_MIN_BYTES:
            lo = mid + 1
        elif sz > TARGET_MAX_BYTES:
            hi = mid - 1
        else:
            break

    # If still under 300 KB at q=98 (very flat certificate/board art), test q=100 or lossless
    if len(best_bytes) < TARGET_MIN_BYTES:
        q100 = _encode(100)
        if len(q100) <= TARGET_MAX_BYTES and len(q100) > len(best_bytes):
            best_bytes = q100
        if len(best_bytes) < TARGET_MIN_BYTES:
            ll = _encode(100, lossless=True)
            if TARGET_MIN_BYTES <= len(ll) <= TARGET_MAX_BYTES:
                best_bytes = ll

    out_path.write_bytes(best_bytes)
    return len(best_bytes)


def try_fetch_upstream_snds(audio_dir: pathlib.Path) -> list[str]:
    """Optionally fetch upstream SNDS/*.WAV when --fetch-upstream-snds is passed."""
    fetched: list[str] = []
    for name in sorted(SNDS_FALLBACK_MAP):
        dst = audio_dir / name
        if dst.is_file():
            fetched.append(name)
            continue
        url = UPSTREAM_SNDS_BASE + name
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Tonka96Remaster/1.0"})
            with urllib.request.urlopen(req, timeout=8) as resp:
                if resp.status == 200:
                    dst.write_bytes(resp.read())
                    fetched.append(name)
        except Exception:
            pass
    return fetched


def main() -> int:
    parser = argparse.ArgumentParser(description="Prepare Tonka 1996 assets.")
    parser.add_argument("--inputs-dir", default=None, help="Path to inputs/ directory")
    parser.add_argument(
        "--fetch-upstream-snds",
        action="store_true",
        help="Attempt to fetch optional SNDS/*.WAV from archive.org (never fails offline)",
    )
    parser.add_argument(
        "--skip-remaster-if-exists",
        action="store_true",
        help="Skip regenerating existing remaster WebPs",
    )
    args = parser.parse_args()

    app_root = find_repo_root(pathlib.Path(__file__))
    inputs_dir = find_inputs_dir(app_root, args.inputs_dir)

    core_zip = find_archive(inputs_dir, "tonka96_core_")
    overlays_zip = find_archive(inputs_dir, "tonka96_overlays_")
    refshots_zip = find_archive(inputs_dir, "tonka96_reference_shots_")

    assets_root = app_root / "public" / "assets"
    bg_classic_dir = assets_root / "backgrounds_classic"
    bg_remaster_dir = assets_root / "backgrounds_remaster"
    overlays_dir = assets_root / "overlays"
    audio_dir = assets_root / "audio"
    data_dir = assets_root / "data"

    for d in (bg_classic_dir, bg_remaster_dir, overlays_dir, audio_dir, data_dir):
        d.mkdir(parents=True, exist_ok=True)

    print(f"[prepare_assets] app_root={app_root}")
    print(f"[prepare_assets] inputs_dir={inputs_dir}")

    # 1. Extract core archive contents
    classic_bgs: dict[str, str] = {}
    remaster_bgs: dict[str, dict[str, Any]] = {}
    audio_files: list[str] = []
    data_files: dict[str, list[str]] = {
        "scenes": [],
        "modules": [],
        "metadata": [],
        "paths": [],
        "objects": [],
        "animations": [],
        "positions": [],
    }

    has_realesrgan = shutil.which("realesrgan-ncnn-vulkan") is not None
    print(f"[prepare_assets] remaster backend: {'realesrgan-ncnn-vulkan' if has_realesrgan else 'Pillow chromakey-safe 3x-4x'}")

    with zipfile.ZipFile(core_zip) as zf, tempfile.TemporaryDirectory() as tmpdir:
        tmp_path = pathlib.Path(tmpdir)
        for info in sorted(zf.infolist(), key=lambda i: i.filename):
            if info.is_dir():
                continue
            fn = info.filename

            # Classic backgrounds + Remaster WebPs
            if fn.startswith("backgrounds/") and fn.endswith(".png"):
                base = pathlib.Path(fn).name  # e.g. module01_background.png
                mod_code = base.replace("module", "").replace("_background.png", "")
                raw = zf.read(fn)
                classic_out = bg_classic_dir / base
                classic_out.write_bytes(raw)
                classic_bgs[mod_code] = f"backgrounds_classic/{base}"

                webp_name = f"module{mod_code}_background.webp"
                webp_out = bg_remaster_dir / webp_name
                if args.skip_remaster_if_exists and webp_out.is_file():
                    sz = webp_out.stat().st_size
                else:
                    im = Image.open(io.BytesIO(raw))
                    upscaled_im: Image.Image | None = None
                    if has_realesrgan:
                        src_tmp = tmp_path / base
                        dst_tmp = tmp_path / f"up_{base}"
                        src_tmp.write_bytes(raw)
                        scale = 4 if im.width <= 640 else 3
                        if upscale_with_realesrgan(src_tmp, dst_tmp, scale=scale):
                            upscaled_im = Image.open(dst_tmp).convert("RGB")
                    if upscaled_im is None:
                        upscaled_im = upscale_pillow_chromakey_safe(im)
                    sz = encode_webp_target_size(upscaled_im, webp_out)

                remaster_bgs[mod_code] = {
                    "path": f"backgrounds_remaster/{webp_name}",
                    "bytes": sz,
                }

            # Bundled 1996 WAV audio
            elif fn.startswith("audio/") and fn.upper().endswith(".WAV"):
                base = pathlib.Path(fn).name
                (audio_dir / base).write_bytes(zf.read(fn))
                audio_files.append(base)

            # Data JSONs
            else:
                parts = fn.split("/")
                if len(parts) == 2 and parts[0] in data_files and parts[1].endswith(".json"):
                    cat = parts[0]
                    sub_dir = data_dir / cat
                    sub_dir.mkdir(parents=True, exist_ok=True)
                    out_json = sub_dir / parts[1]
                    out_json.write_bytes(zf.read(fn))
                    data_files[cat].append(f"data/{cat}/{parts[1]}")

    # Optional upstream SNDS/*.WAV
    fetched_snds: list[str] = []
    if args.fetch_upstream_snds:
        fetched_snds = try_fetch_upstream_snds(audio_dir)
        for name in fetched_snds:
            if name not in audio_files:
                audio_files.append(name)

    audio_files.sort()

    # 2. Extract 2,796 RGBA overlay PNGs from overlays zip
    overlays_by_module: dict[str, list[str]] = {}
    overlay_count = 0
    with zipfile.ZipFile(overlays_zip) as zf:
        for info in sorted(zf.infolist(), key=lambda i: i.filename):
            if info.is_dir():
                continue
            fn = info.filename
            # Only extract overlays/moduleXX/overlay_*.png
            parts = fn.split("/")
            if len(parts) == 3 and parts[0] == "overlays" and parts[1].startswith("module") and parts[2].startswith("overlay_") and parts[2].endswith(".png"):
                mod_dir_name = parts[1]
                mod_code = mod_dir_name.replace("module", "")
                dst_dir = overlays_dir / mod_dir_name
                dst_dir.mkdir(parents=True, exist_ok=True)
                (dst_dir / parts[2]).write_bytes(zf.read(fn))
                overlays_by_module.setdefault(mod_code, []).append(
                    f"overlays/{mod_dir_name}/{parts[2]}"
                )
                overlay_count += 1

    # 3. Compile module summary + scene_map.json + manifest.json
    modules_manifest: dict[str, Any] = {}
    ambient_by_module: dict[str, str | None] = {}
    audio_set = set(audio_files)

    for mod_code in sorted(classic_bgs.keys()):
        mod_num = int(mod_code)
        amb_name = f"AMBNT{mod_num}.WAV"
        ambient_file = f"audio/{amb_name}" if amb_name in audio_set else None
        ambient_by_module[mod_code] = ambient_file

        scene_path = data_dir / "scenes" / f"module{mod_code}.json"
        scene_json = json.loads(scene_path.read_text(encoding="utf-8"))
        nav_modules = sorted(
            {
                int(e["nav_module"])
                for e in scene_json.get("entries", [])
                if e.get("nav_module", 0) > 0
            }
        )

        modules_manifest[mod_code] = {
            "id": mod_num,
            "code": mod_code,
            "bg_width": scene_json.get("bg_width", 640),
            "bg_height": scene_json.get("bg_height", 480),
            "background_original_path": scene_json.get("background_original_path", ""),
            "background_classic": classic_bgs[mod_code],
            "background_remaster": remaster_bgs[mod_code]["path"],
            "background_remaster_bytes": remaster_bgs[mod_code]["bytes"],
            "ambient_audio": ambient_file,
            "nav_modules": nav_modules,
            "overlay_count": len(overlays_by_module.get(mod_code, [])),
            "overlays": overlays_by_module.get(mod_code, []),
            "scene_data": f"data/scenes/module{mod_code}.json",
            "module_data": f"data/modules/module{mod_code}.json",
            "metadata_data": f"data/metadata/module{mod_code}.json",
        }

    scene_map_out = data_dir / "scene_map.json"
    scene_map_out.write_text(
        json.dumps(
            {
                mod_code: {
                    "id": m["id"],
                    "bg_width": m["bg_width"],
                    "bg_height": m["bg_height"],
                    "background_original_path": m["background_original_path"],
                    "nav_modules": m["nav_modules"],
                    "ambient_audio": m["ambient_audio"],
                }
                for mod_code, m in modules_manifest.items()
            },
            indent=2,
        ),
        encoding="utf-8",
    )

    # Verify refshots archive exists (for Slice 12 QA)
    with zipfile.ZipFile(refshots_zip) as zf:
        refshot_count = len([i for i in zf.infolist() if not i.is_dir() and i.filename.endswith(".png")])

    manifest = {
        "version": "1.0.0",
        "generated_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "counts": {
            "backgrounds_classic": len(classic_bgs),
            "backgrounds_remaster": len(remaster_bgs),
            "overlays": overlay_count,
            "audio": len(audio_files),
            "modules": len(modules_manifest),
            "refshots": refshot_count,
        },
        "modules": modules_manifest,
        "audio": {
            "files": [f"audio/{f}" for f in audio_files],
            "ambient_by_module": ambient_by_module,
            "sfx_files": [f"audio/{f}" for f in audio_files if not f.startswith("AMBNT")],
            "snds_mapping": {
                k: f"audio/{k if k in audio_set else v}"
                for k, v in SNDS_FALLBACK_MAP.items()
            },
        },
        "data": {k: sorted(v) for k, v in data_files.items()},
    }

    manifest_path = assets_root / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    # Size check
    total_bytes = sum(
        p.stat().st_size for p in assets_root.rglob("*") if p.is_file()
    )
    total_mb = total_bytes / (1024 * 1024)
    print(f"[prepare_assets] backgrounds_classic: {len(classic_bgs)}")
    print(f"[prepare_assets] backgrounds_remaster: {len(remaster_bgs)}")
    print(f"[prepare_assets] overlays: {overlay_count}")
    print(f"[prepare_assets] audio: {len(audio_files)}")
    print(f"[prepare_assets] total public/assets/ size: {total_mb:.2f} MB (limit 95.00 MB)")

    if total_bytes > MAX_TOTAL_ASSETS_BYTES:
        print(f"ERROR: public/assets/ exceeds 95 MB ({total_mb:.2f} MB)", file=sys.stderr)
        return 1

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
