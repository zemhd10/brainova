# ep25 — Pak Wiryo Datang Dua Kali

Diproduksi 24 Des 2026 (tugas produksi harian, tayang 25 Des 2026). check.mjs OK, scan_flicker 0 frame mencurigakan, tanpa frame hitam/beku (blackdetect/freezedetect bersih), caption Luckiest Guy (dicek berdampingan dengan video Brainova "ubur-ubur-kakaban-tak-menyengat" 25 Des), durasi 58,03 dtk = VO (58,05), −14,0 LUFS.
Timing: words.json dari timing.py (silence-align), batas frasa cocok dengan silencedetect; tidak ada koreksi manual. VO tidak diubah.
Engine: tidak ada perubahan (hanya opsi yang sudah ada: shade, grow, torch, mist, flicker, lampOff, fall).
Penyesuaian dari tabel Scene:
- "Pak Wiryo kedua" = model Pak Wiryo dengan `shade` gelap (siluet), sesuai catatan naskah.
- Scene 5 "Berat.": bayangan di tanah tidak ada di engine → shot rendah, siluet melangkah keluar dari kabut.
- Scene 7: tangan siluet terulur (`R: 'reach'`) ke arah Bimo, papan pantangan ikut terlihat; lambaian berulang tidak ada di engine.
- Scene 11: bayangan membesar = siluet `grow` 1→1,55 dari sudut pandang Bimo (bukan pop grafis).
- Scene 12: Gendu `shade` skala 1,25 — hanya mata merah yang menyala; mata tidak "terbuka pelan" (tidak ada animasi kelopak).
- Pop "✨"/"🙏" tidak dipakai (emoji tidak terjamin tampil); diganti pop "GENDU" dan "JAGA DI SINI, MAS". Piring kosong diganti pop "?".
- Scene 16: Ucil menunjukkan dua tangan kosong (`arms: 'front'`), tidak ada animasi membalik kantong.
- Scene 17: pemukul tergeletak di bale pakai `fall` (prop rebah).
- Scene 20: Pak Wiryo asli menggaruk kepala (`R: 'kepala'`) sambil menoleh ke kamera; papan pantangan ikut di frame.
