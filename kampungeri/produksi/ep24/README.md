# ep24 — Jangan Potong Kuku Malam-Malam

Diproduksi 23 Des 2026 (tugas produksi harian, tayang 24 Des 2026). check.mjs OK, scan_flicker 0 frame mencurigakan, tanpa frame hitam/beku (blackdetect/freezedetect bersih), caption Luckiest Guy (dicek berdampingan dengan video Brainova "buku-voynich-tak-terbaca" 24 Des), durasi 67,45 dtk = VO (67,45), −14,3 LUFS.
Timing: words.json dari timing.py dikoreksi manual di dua bagian "Tik" (13–25 dtk dan 59–65 dtk): timing.py menaruh "Tik" pertama terlalu lambat dan menggeser "Lalu, dari ujung gang…" s.d. "Lampu teras padam". Waktu baru diambil dari jeda VO (silencedetect). VO tidak diubah.
Engine (tambahan kecil; desain tokoh tidak berubah):
- audio_ep.py: SFX `kuku` (klik gunting kuku) dan `ketuk` (kuku mengetuk tanah dari jauh).
- director.js: fx `kuku` (pop grafis 2D kuku hitam panjang melengkung di lantai) dan opsi shot `fill` (intensitas lampu isi di kamera; dipakai untuk adegan gelap).
- world_kampung.js: jendela & bohlam teras rumah ikut meredup bersama `world.rumah` (lampu teras padam).
Penyesuaian dari tabel Scene:
- Siluet Jeje = `shade` gelap + `redEyes` (gang & teras) sampai twist; "Kecil." = siluet utuh dengan mata terpejam, "Matanya merah." = mata merah menyala.
- Lampu teras padam = `world.rumah` 0,25→0,03 + lampu jalan depan rumah mati (`lampOff: 6`), `fill` diturunkan.
- Pop "✨" dan "🙏" tidak dipakai (emoji tidak terjamin tampil di render); diganti pop "JEJE" dan "SEKALIAN, MAS".
- Subuh dibuat 3 shot: malam → fajar (`dusk`) → pagi (`day`) dengan penghitung "KUKU 1/20 … 20/20!"; kokok ayam tidak disintesis.
- Scene 19: Bimo tidak memakai pose tangan di belakang (tidak ada pose itu); diganti menoleh gugup ke arah gang.
