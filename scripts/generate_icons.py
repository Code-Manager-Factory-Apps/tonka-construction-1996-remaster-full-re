#!/usr/bin/env python3
"""Generate Tauri v2 desktop icons directly from the 1996 Tonka title lockup (refshots/s1.png)."""

from __future__ import annotations

import argparse
import io
import pathlib
import zipfile

from PIL import Image, ImageDraw


def find_repo_root(start: pathlib.Path) -> pathlib.Path:
    return start.resolve().parent.parent


def find_inputs_dir(app_root: pathlib.Path, explicit: str | None) -> pathlib.Path:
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
        if c.is_dir() and list(c.glob("tonka96_reference_shots_*.zip")):
            return c
    raise FileNotFoundError("Could not locate inputs/ containing tonka96_reference_shots_*.zip")


def load_s1_image(inputs_dir: pathlib.Path) -> Image.Image:
    zips = sorted(inputs_dir.glob("tonka96_reference_shots_*.zip"))
    if not zips:
        raise FileNotFoundError(f"Missing tonka96_reference_shots_*.zip in {inputs_dir}")
    with zipfile.ZipFile(zips[0]) as zf:
        return Image.open(io.BytesIO(zf.read("s1.png"))).convert("RGBA")


def build_master_icon(s1: Image.Image, size: int = 1024) -> Image.Image:
    """Compose a 1024x1024 icon from the 1996 s1.png dirt texture and Tonka CONSTRUCTION lockup."""
    # Sample authentic 1996 gold/amber dirt background from bottom strip of s1.png
    dirt_strip = s1.crop((0, 362, 640, 480)).resize((size, size // 4), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (196, 140, 12, 255))
    for idx, y_off in enumerate(range(0, size, dirt_strip.height)):
        tile = dirt_strip if idx % 2 == 0 else dirt_strip.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
        canvas.paste(tile, (0, y_off))

    # Add subtle dark vignette border + Tonka yellow/black construction frame
    draw = ImageDraw.Draw(canvas)
    pad = int(size * 0.03)
    border_w = int(size * 0.025)
    draw.rectangle(
        [pad, pad, size - pad - 1, size - pad - 1],
        outline=(20, 20, 20, 255),
        width=border_w,
    )
    inner_pad = pad + border_w
    draw.rectangle(
        [inner_pad, inner_pad, size - inner_pad - 1, size - inner_pad - 1],
        outline=(255, 204, 0, 255),
        width=int(size * 0.015),
    )

    # Extract the authentic "Tonka CONSTRUCTION" lockup from s1.png
    lockup = s1.crop((8, 128, 632, 356))
    target_w = int(size * 0.86)
    target_h = int(lockup.height * (target_w / lockup.width))
    lockup_scaled = lockup.resize((target_w, target_h), Image.Resampling.LANCZOS)

    lx = (size - target_w) // 2
    ly = (size - target_h) // 2
    canvas.alpha_composite(lockup_scaled, (lx, ly))

    return canvas


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate Tauri v2 desktop icons from 1996 Tonka art.")
    parser.add_argument("--inputs-dir", default=None, help="Path to inputs/ directory")
    args = parser.parse_args()

    app_root = find_repo_root(pathlib.Path(__file__))
    inputs_dir = find_inputs_dir(app_root, args.inputs_dir)
    icons_dir = app_root / "src-tauri" / "icons"
    icons_dir.mkdir(parents=True, exist_ok=True)

    s1 = load_s1_image(inputs_dir)
    master = build_master_icon(s1, size=1024)

    master.resize((32, 32), Image.Resampling.LANCZOS).save(icons_dir / "32x32.png", format="PNG")
    master.resize((128, 128), Image.Resampling.LANCZOS).save(icons_dir / "128x128.png", format="PNG")
    master.resize((256, 256), Image.Resampling.LANCZOS).save(icons_dir / "128x128@2x.png", format="PNG")
    master.resize((512, 512), Image.Resampling.LANCZOS).save(icons_dir / "icon.png", format="PNG")

    master.save(
        icons_dir / "icon.ico",
        format="ICO",
        sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
    )
    master.save(icons_dir / "icon.icns", format="ICNS")

    print(f"[generate_icons] Wrote Tauri icons to {icons_dir}")
    for p in sorted(icons_dir.iterdir()):
        print(f"  {p.name}: {p.stat().st_size} B")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
