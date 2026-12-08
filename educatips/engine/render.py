#!/usr/bin/env python3
"""Render an Educatips episode to frames (1080x1920) with headless Chromium.

Usage (run from repo root):
  python3 educatips/engine/render.py <proyek> frames [--part i/n]     # all frames -> <proyek>/frames/fNNNNN.jpg
  python3 educatips/engine/render.py <proyek> stills t1,t2,...        # check stills -> <proyek>/work/sheet.jpg
Env RESUME=1 skips frames that already exist. <proyek> is a path relative to the repo root,
e.g. educatips/produksi/ep01. The project needs episode.js and work/words.json.
"""
import asyncio, json, os, subprocess, sys, time
from playwright.async_api import async_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))   # repo root
EDU = os.path.join(ROOT, "educatips")
FPS = 30
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']


def ensure_three():
    if not os.path.exists(os.path.join(EDU, "node_modules", "three")):
        subprocess.run(["npm", "i", "--no-audit", "--no-fund", "--prefix", EDU, "three@0.170"], check=True)


async def main():
    proj, mode = sys.argv[1].rstrip('/'), sys.argv[2]
    rel = os.path.relpath(os.path.abspath(proj), EDU)
    ensure_three()
    port = 8700 + (os.getpid() % 200)
    srv = subprocess.Popen(['python3', '-m', 'http.server', str(port)], cwd=EDU, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.2)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(args=ARGS)
            pg = await b.new_page(viewport={'width': 720, 'height': 1280}, device_scale_factor=1.5)
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: print('console:', m.text) if ('ANCHOR' in m.text or m.type == 'error') else None)
            await pg.goto(f'http://localhost:{port}/engine/index.html?p={rel}')
            try:
                await pg.wait_for_function('window.ready===true', timeout=90000)
            except Exception:
                print('PAGE ERRORS:', errs); raise
            await pg.evaluate('document.fonts.ready')
            await pg.wait_for_timeout(300)
            dur = await pg.evaluate('window.EP_DURATION')
            cuts = await pg.evaluate('window.EP_CUTS')
            os.makedirs(os.path.join(proj, 'work'), exist_ok=True)
            json.dump({'duration': dur, 'cuts': cuts}, open(os.path.join(proj, 'work', 'meta.json'), 'w'))
            if mode == 'stills':
                ts = [float(x) for x in sys.argv[3].split(',')]
                outs = []
                for t in ts:
                    await pg.evaluate(f'renderFrame({t})')
                    f = os.path.join(proj, 'work', f'still_{t:06.2f}.jpg'); await pg.screenshot(path=f, type='jpeg', quality=88); outs.append(f)
                from PIL import Image, ImageDraw
                ims = [Image.open(f).resize((360, 640)) for f in outs]; cols = min(6, len(ims)); rows = (len(ims) + cols - 1) // cols
                sh = Image.new('RGB', (cols * 360, rows * 660), 'white'); d = ImageDraw.Draw(sh)
                for i, (im, t) in enumerate(zip(ims, ts)):
                    x, y = (i % cols) * 360, (i // cols) * 660; sh.paste(im, (x, y)); d.text((x + 6, y + 643), f't={t:.2f}s', fill='black')
                sh.save(os.path.join(proj, 'work', 'sheet.jpg'), quality=85); print('sheet:', os.path.join(proj, 'work', 'sheet.jpg'))
            else:
                n = int(round(dur * FPS)); part = '1/1'
                if '--part' in sys.argv: part = sys.argv[sys.argv.index('--part') + 1]
                i, k = map(int, part.split('/')); a, z = (i - 1) * n // k, i * n // k
                fd = os.path.join(proj, 'frames'); os.makedirs(fd, exist_ok=True); t0 = time.time()
                for f in range(a, z):
                    out = os.path.join(fd, f'f{f:05d}.jpg')
                    if os.environ.get('RESUME') == '1' and os.path.exists(out) and os.path.getsize(out) > 0: continue
                    await pg.evaluate(f'renderFrame({f / FPS})')
                    await pg.screenshot(path=out, type='jpeg', quality=93)
                    if (f - a) % 150 == 0: print(f'part {part}: frame {f}/{z} ({time.time() - t0:.0f}s)', flush=True)
                print(f'part {part} done: {z - a} frames, total {n}')
            if errs: print('PAGE ERRORS:', errs)
            await b.close()
    finally:
        srv.terminate()

asyncio.run(main())
