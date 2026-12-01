# Engine semi-3D Brainova (Putra)

Dunia 3D toon (three.js r160) + tokoh kartun semi-3D di kartu 2D (kepala besar bergradasi, bahu bola, mata berkilau).

- `engine/chars.js` — desain tokoh terkunci (`CAST`): **raka** (jaket abu, kaus merah minimarket, celana navy, sepatu putih) dan **dimas** (kaus hijau, kacamata bulat, rambut keriting cokelat) untuk series "Pesan dari Nomorku Sendiri"; plus briggs, sarah, sophia, sailor, guide, photog.
- `engine/world_kos.js` — gang malam + kos (jendela kamar 7), lorong kos (pintu 5–8), kamar Raka. `world_sea.js` — Mary Celeste. `world_lake.js` — Danau Natron.
- Per video: `story.js` (tabel shot, waktu dari VO) + `audio.py` (stem musik/SFX → `mix.py`).
- Render: `bash engine/mkweb.sh <proyek> <world>.js` lalu `SC=0.8333 RESUME=1 node engine/render.mjs frames "0-N"` (≈0,5 dtk/frame, 2 proses paralel), lalu `bash engine/finish.sh <slug>` (upscale 1080×1920, loudnorm −14 LUFS, caption Brainova v2, QA).
- Tambahan 1 Des 2026:
  - `engine/world_laras.js` — series "Bayanganku Telat" (TERKUNCI): teras rumah Laras (origin), kampus + lapangan + gerbang "KAMPUS NUSANTARA" (x=60), dapur (x=120), gang malam satu lampu (x=180). Tokoh terkunci di `CAST`: **laras** (kaus kuning, rambut kuncir + ikat merah, jeans), **haikal** (hoodie abu, kacamata), **mama** (daster oranye + celemek, sanggul).
  - `engine/world_emu.js` (ladang gandum WA + kamp tentara, senapan Lewis 3D), `engine/world_bath.js` (kamar mandi + lab). Tokoh: meredith, gunner, farmer, doc, bima.
  - `engine/lag.js` — bayangan tertunda (`wallShadow`, `groundShadow`): kartu tokoh hitam transparan di tembok/tanah, pose diambil dari frame `f - delay`.
  - `engine/props_bv.js` — HUD (`hudText`, `hudCard`) + prop 2D (stopwatch, kalender, grafik, buku catatan, logo BRAINOVA, emu, tangan keriput, penampang kulit, dll).
  - HUD: `story.hudAt(f)` (opsional) menggambar kartu 2D datar SETELAH DOF (tidak ikut blur). Simpan teks HUD di atas (y > 0.4); caption Brainova ada di ±79% tinggi layar.
  - `lift: 0.22` di shot close-up menaikkan wajah supaya tidak tertutup caption.
  - Node mencari `playwright` dari lokasi asli render.mjs: buat `ln -sfn ~/.npm-global/lib/node_modules /home/claude/node_modules`.
  - `2026-12-01/run.sh <proyek> <N>` (2 proses paralel, RESUME=1), `fin.sh <proyek> <slug>` (finish.sh di latar belakang).
- Butuh three.module.js r160 (`npm pack three@0.160.0`) di folder engine.

- Tambahan 2 Des 2026:
  - `engine/world_aula.js` — series "Panggilan Jam Empat S2" (TERKUNCI part 1–2): aula sekolah (panggung z −10,5..−6, meja mixer + laptop di (0,0,4), speaker corong sekolah di dinding kanan (6,75; 4,1; −1,5), pintu kiri depan). State: `lamp`, `hall`, `laptop`, `scr` ('list'|'blank'), `cables`, `reel`, `spk`, `stageOn`. Props: `engine/props_aula.js` (playlist, clock, waveEdit, countdown, stamp, nameTag, micHand).
  - `engine/world_desa.js` — series "Patok yang Pulang" (TERKUNCI part 1–2): rumah kayu Kakek Sastro, kebun singkong, patok "TANAH SUMIRAH", kamar belakang, rumah Mbah Sum. Props: `engine/props_patok.js`.
  - `engine/world_wow.js` + `engine/props_wow.js` — video fakta Sinyal Wow! (Big Ear, ruang kontrol 1977, luar angkasa).
  - Tokoh baru di `CAST`: **galih** (jaket kru hitam, rambut jabrik), **tegar** (seragam putih-abu), **nadia** (hoodie ungu, kuncir), **wulan** (kaus pink, kuncir dua), **kakek** (peci, rompi cokelat, kumis putih; tipe rambut baru `peci`), **mbahsum** (sanggul abu, kebaya ungu).
  - Setup sesi baru: `ln -sfn /home/claude/brainova/tools/semi3d ~/bv; mkdir -p ~/shorts/kit; ln -sfn $(npm root -g) ~/shorts/kit/node_modules` (mkweb.sh memakai ~/bv dan ~/shorts/kit).
  - `2026-12-02/watch.sh` menunggu frame lengkap → scan_flicker → fin.sh otomatis (lewati proyek yang punya file `HOLD`).
  - caption_brainova.py: kata seperti `"hadir".` sekarang bersih jadi HADIR (dulu tersisa tanda kutip).

## Aturan anti-glitch (wajib, sejak 29 Nov 2026)
- **Tanpa guncangan kamera.** `kicks` di story diabaikan oleh `engine/motion.js`; jangan menambah shake/gemetar cepat (gerakan tubuh boleh, tapi pelan: periode ≥ ±1 detik).
- **Scan sebelum push:** `python3 engine/scan_flicker.py <proyek>/frames <proyek>/flicker_sheet.jpg` untuk tiap video. Kalau ada frame yang ditandai, lihat sheet-nya (kolom: sebelum | frame | sesudah). Frame kedip/melompat sungguhan (z-fighting, kamera ke langit/lantai, kartu muncul-hilang) harus diperbaiki lalu dirender ulang dengan RESUME=1. Kedipan mata, flash kamera yang disengaja, atau animasi cap/pop boleh dibiarkan.
- Bidang besar (laut/danau) di y=0 jangan berbagi ketinggian dengan lantai/objek datar lain (beri jarak ≥4 cm).
- Lokasi di x berbeda dalam satu world: pastikan bidang tanah besar tidak menjangkau lokasi lain (rumput kampus x=60 sempat menembus lantai teras/dapur → lantai berkedip). Bayangan/kartu datar di tanah ≥4 cm di atas bidang di bawahnya.
