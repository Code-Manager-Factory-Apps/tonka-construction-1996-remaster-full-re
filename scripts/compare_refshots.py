#!/usr/bin/env python3
"""Compare gallery captures with s1-s20 using Pillow; emit a CSV and summary."""
from __future__ import annotations

import argparse
import csv
from pathlib import Path
import sys
import tempfile
import zipfile

try:
    from PIL import Image, ImageChops, ImageStat
except ImportError:
    Image = None

ROOT = Path(__file__).resolve().parents[1]
INPUTS = ROOT.parent.parent / 'inputs'


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument('--gallery', type=Path, default=ROOT / 'qa-gallery')
    parser.add_argument('--refshots', type=Path, default=INPUTS / 'tonka96_reference_shots_85kqaay30t.zip')
    parser.add_argument('--output', type=Path, default=ROOT / 'qa-gallery' / 'refshot-comparison.csv')
    args = parser.parse_args()
    if Image is None:
        print('FAIL: Pillow is required (python -m pip install Pillow)', file=sys.stderr)
        return 2
    rows = []
    temp = tempfile.TemporaryDirectory()
    ref_root = args.refshots
    if args.refshots.is_file() and zipfile.is_zipfile(args.refshots):
        with zipfile.ZipFile(args.refshots) as archive:
            archive.extractall(temp.name)
        ref_root = Path(temp.name)
    for n in range(1, 21):
        ref = ref_root / f's{n}.png'
        if not ref.is_file():
            matches = list(ref_root.rglob(f's{n}.png'))
            ref = matches[0] if matches else ref
        candidate = args.gallery / f's{n}.png'
        if not candidate.is_file():
            candidate = args.gallery / f'module-s{n}.png'
        if not ref.is_file() or not candidate.is_file():
            rows.append((f's{n}.png', 'missing', '', '', str(candidate)))
            continue
        with Image.open(ref).convert('RGB') as a, Image.open(candidate).convert('RGB') as b:
            size_match = a.size == b.size
            if not size_match:
                b = b.resize(a.size)
            rmse = ImageStat.Stat(ImageChops.difference(a, b)).rms
            mean_rmse = sum(rmse) / len(rmse)
            rows.append((f's{n}.png', 'compared', f'{mean_rmse:.4f}', str(size_match), str(candidate)))
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with args.output.open('w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['reference', 'status', 'mean_channel_rmse_0_255', 'same_dimensions', 'candidate'])
        writer.writerows(rows)
    compared = sum(r[1] == 'compared' for r in rows)
    print(f'Compared {compared}/20; missing {20-compared}/20; report: {args.output}')
    return 0 if compared == 20 else 1


if __name__ == '__main__':
    raise SystemExit(main())
