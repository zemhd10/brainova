# Engine semi-3D Brainova (Putra)

Dunia 3D toon (three.js r160) + tokoh kartun semi-3D di kartu 2D (kepala besar bergradasi, bahu bola, mata berkilau).

- `engine/chars.js` — desain tokoh terkunci (`CAST`): **raka** (jaket abu, kaus merah minimarket, celana navy, sepatu putih) dan **dimas** (kaus hijau, kacamata bulat, rambut keriting cokelat) untuk series "Pesan dari Nomorku Sendiri"; plus briggs, sarah, sophia, sailor, guide, photog.
- `engine/world_kos.js` — gang malam + kos (jendela kamar 7), lorong kos (pintu 5–8), kamar Raka. `world_sea.js` — Mary Celeste. `world_lake.js` — Danau Natron.
- Per video: `story.js` (tabel shot, waktu dari VO) + `audio.py` (stem musik/SFX → `mix.py`).
- Render: `bash engine/mkweb.sh <proyek> <world>.js` lalu `SC=0.8333 RESUME=1 node engine/render.mjs frames "0-N"` (≈0,5 dtk/frame, 2 proses paralel), lalu `bash engine/finish.sh <slug>` (upscale 1080×1920, loudnorm −14 LUFS, caption Brainova v2, QA).
- Butuh three.module.js r160 (`npm pack three@0.160.0`) di folder engine.

## Aturan anti-glitch (wajib, sejak 29 Nov 2026)
- **Tanpa guncangan kamera.** `kicks` di story diabaikan oleh `engine/motion.js`; jangan menambah shake/gemetar cepat (gerakan tubuh boleh, tapi pelan: periode ≥ ±1 detik).
- **Scan sebelum push:** `python3 engine/scan_flicker.py <proyek>/frames <proyek>/flicker_sheet.jpg` untuk tiap video. Kalau ada frame yang ditandai, lihat sheet-nya (kolom: sebelum | frame | sesudah). Frame kedip/melompat sungguhan (z-fighting, kamera ke langit/lantai, kartu muncul-hilang) harus diperbaiki lalu dirender ulang dengan RESUME=1. Kedipan mata, flash kamera yang disengaja, atau animasi cap/pop boleh dibiarkan.
- Bidang besar (laut/danau) di y=0 jangan berbagi ketinggian dengan lantai/objek datar lain (beri jarak ≥4 cm).
