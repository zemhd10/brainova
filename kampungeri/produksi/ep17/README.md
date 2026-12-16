# ep17 — Koin di Gang Tengah Malam

Diproduksi 16 Des 2026 (tugas produksi harian, tayang 17 Des 2026). check.mjs OK, scan_flicker 0 frame mencurigakan, tanpa frame hitam/beku (freezedetect/blackdetect bersih), caption Luckiest Guy (dicek berdampingan dengan video Brainova "tambora-frankenstein" 17 Des), durasi 53,63 dtk = VO, −14,1 LUFS.
Catatan timing: timing.py menempelkan "Tap." ketiga ke "Lampu gang padam"; di words.json dikoreksi sesuai energi audio (Tap 22,28–22,40; "Lampu" 22,44). VO tidak diubah.
Engine (baru, dipakai ep ini):
- cast.js: opsi `glowEyes: true | '#warna'` untuk tokoh manusia/Ucil — pupil menyala + cahaya kecil. Bawaan tetap pupil gelap (desain tidak berubah).
- director.js: opsi tokoh `shade: true` — tokoh jadi siluet gelap (bagian MeshBasicMaterial seperti glowEyes tetap menyala); dipakai untuk "bayangan kecil berkepala botak" dan Ucil sebelum twist.
- director.js: prop `coin` (koin emas kecil tergeletak di tanah). Lengan `R: 'coin'` (koin di tangan) sudah ada di cast.js dan dipakai Bimo.
Tata letak rumah: pot tanaman di (-2.7, -23.8) dan (-2.7, -28.2), kursi teras di (-3.05, -27.0) — kamera di dekat pot memunculkan gumpalan hijau besar. Siluet Ucil menyusuri dinding di sisi z<-28 (jauh dari kursi), kamera (-1.5, 0.95, -26.3).
Twist: Ucil mundur ke halaman (-1.7, 0, -25.6) ry -0.3 (setengah menghadap kamera), Bimo di rumah.door menghadapnya; kamera (-1.0, 1.2, -21.0) fov 50. Shot `wide` pos ronda bawaan terlalu sempit untuk pos.front1 (Bimo terpotong) → pakai kamera bebas ep16 (2.8, 1.4, -5.1).
Naskah meminta bayangan di dinding; dipakai siluet Ucil (shade + glowEyes) yang berjalan menempel dinding teras, cahaya mata memantul hijau di dinding.
