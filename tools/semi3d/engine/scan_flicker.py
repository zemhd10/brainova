#!/usr/bin/env python3
"""Scan rendered frames for glitch frames BEFORE pushing.
Usage: python3 scan_flicker.py <frames_dir> [<out_sheet.jpg>]
Flags frames where part of the picture changes for 1-2 frames and then returns
(A-B-A or A-B-B-A): z-fighting/flicker, camera jumping to sky/floor, popping cards.
Normal moves and shot cuts are NOT flagged. Blinks in close-ups can be flagged too,
so ALWAYS look at the sheet (prev | frame | next per row) and fix only real glitches.
Exit code 1 if anything is flagged."""
import sys, glob, os, numpy as np
from PIL import Image
d = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(d.rstrip('/')) or '.', 'flicker_sheet.jpg')
fs = sorted(glob.glob(f'{d}/f*.jpg'))
A = [np.asarray(Image.open(f).convert('L').resize((90, 160)), dtype=np.float32) for f in fs]
hits = []
for i in range(1, len(A) - 2):
    d1 = np.abs(A[i] - A[i - 1])
    aba = ((d1 > 25) & (np.abs(A[i + 1] - A[i - 1]) < 8)).mean()
    abba = ((d1 > 25) & (np.abs(A[i + 2] - A[i - 1]) < 8) & (np.abs(A[i + 1] - A[i]) < 8)).mean()
    s = max(aba, abba)
    if s > 0.04: hits.append((i, round(float(s), 3)))
print(d, 'frame mencurigakan:', len(hits), hits[:40])
if hits:
    rows = hits[:24]; W, H = 180, 320
    sh = Image.new('RGB', (W * 3, H * len(rows)), 'black')
    for r, (i, _) in enumerate(rows):
        for c, j in enumerate((i - 1, i, i + 1)):
            sh.paste(Image.open(fs[j]).resize((W, H)), (c * W, r * H))
    sh.save(out, quality=85); print('sheet:', out)
sys.exit(1 if hits else 0)
