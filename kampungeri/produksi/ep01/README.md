# Produksi ep01 — Kentongan Tiga Kali
1. `bash tools/clay/engine/mkclay.sh ~/shorts/kg-ep01 world_ronda.js` lalu salin `story.js`, `audio.py` ke proyek dan `anchors.json` ke `work/`.
2. Teks VO → `work/script.txt` (dari `kampungeri/vo/ep01-kentongan-tiga-kali.txt`), VO → `voice.wav`.
3. `python3 tools/semi3d/engine/timing.py voice.wav work/script.txt --out work`
4. `python3 tools/clay/engine/cues.py work/script.txt work/anchors.json work/words.json > web/cues.js`
5. Stills → render penuh (`SC=1 W=1080 H=1920 RESUME=1 node render.mjs frames 0-N`, 2 proses) → `python3 audio.py` → `mix.py voice.wav music.wav sfx.wav` → encode → caption (`tools/caption_brainova.py`) → `scan_flicker.py`.
Tanpa words.json, cues.py memakai perkiraan tempo sehingga gambar bisa diblok sebelum VO ada.
