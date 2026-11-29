# Engine semi-3D Brainova (Putra)

Dunia 3D toon (three.js r160) + tokoh kartun semi-3D di kartu 2D (kepala besar bergradasi, bahu bola, mata berkilau).

- `engine/chars.js` — desain tokoh terkunci (`CAST`): **raka** (jaket abu, kaus merah minimarket, celana navy, sepatu putih) dan **dimas** (kaus hijau, kacamata bulat, rambut keriting cokelat) untuk series "Pesan dari Nomorku Sendiri"; plus briggs, sarah, sophia, sailor, guide, photog.
- `engine/world_kos.js` — gang malam + kos (jendela kamar 7), lorong kos (pintu 5–8), kamar Raka. `world_sea.js` — Mary Celeste. `world_lake.js` — Danau Natron.
- Per video: `story.js` (tabel shot, waktu dari VO) + `audio.py` (stem musik/SFX → `mix.py`).
- Render: `bash engine/mkweb.sh <proyek> <world>.js` lalu `SC=0.8333 RESUME=1 node engine/render.mjs frames "0-N"` (≈0,5 dtk/frame, 2 proses paralel), lalu `bash engine/finish.sh <slug>` (upscale 1080×1920, loudnorm −14 LUFS, caption Brainova v2, QA).
- Butuh three.module.js r160 (`npm pack three@0.160.0`) di folder engine.
