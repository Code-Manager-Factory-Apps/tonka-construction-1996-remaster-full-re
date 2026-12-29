#!/usr/bin/env python3
"""Check that every manifest audio file ships and the web bundle fits the cap."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
LIMIT = 120_000_000


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument('bundle', nargs='?', type=Path, default=ROOT / 'dist')
    parser.add_argument('--assets', type=Path, default=ROOT / 'public' / 'assets')
    args = parser.parse_args()
    manifest_path = args.assets / 'manifest.json'
    if not manifest_path.is_file():
        print(f'FAIL: missing asset manifest: {manifest_path}', file=sys.stderr)
        return 2
    manifest = json.loads(manifest_path.read_text())
    audio = manifest.get('audio', {}).get('files', [])
    missing_source = [p for p in audio if not (args.assets / p).is_file()]
    missing_bundle = [p for p in audio if not (args.bundle / 'assets' / p).is_file()]
    total = sum(p.stat().st_size for p in args.bundle.rglob('*') if p.is_file()) if args.bundle.exists() else 0
    print(f'Audio expected: {len(audio)}; source present: {len(audio) - len(missing_source)}; bundle present: {len(audio) - len(missing_bundle)}')
    print(f'Bundle: {total:,} bytes ({total / 1024 / 1024:.2f} MiB); limit: 120,000,000 bytes (120 MB)')
    if missing_source:
        print('Missing source audio: ' + ', '.join(missing_source))
    if missing_bundle:
        print('Missing bundled audio: ' + ', '.join(missing_bundle))
    if missing_source or missing_bundle or total > LIMIT or not args.bundle.exists():
        print('FAIL: bundle audit did not pass')
        return 1
    print('PASS: all manifest WAVs are bundled and bundle is within the cap')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
