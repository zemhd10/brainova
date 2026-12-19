# ep20 — Jangan Mendongak Kalau Dipanggil dari Atas

Diproduksi 19 Des 2026 (tugas produksi harian, tayang 20 Des 2026). check.mjs OK, scan_flicker 0 frame mencurigakan, tanpa frame hitam/beku (freezedetect/blackdetect bersih), caption Luckiest Guy (dicek berdampingan dengan video Brainova "bulan-terbit-raksasa" 20 Des), durasi 51,83 dtk = VO (51,84), −14,0 LUFS.
Timing: words.json dari timing.py (silence-align) dipakai apa adanya; VO tidak diubah.
Engine (baru, opsi per shot; desain bawaan tidak berubah):
- `headUp` (rad) untuk tokoh manusia: kepala menengadah/mendongak (cast.js + director.js).
- `redGlow: true` untuk Yaya: ekor & cahaya merah sebelum wujudnya terungkap; dipadu `shade: true` jadi siluet kepala dengan cahaya merah (cast_hantu.js).
- audio_ep.py: SFX `tetes` (plik tetesan air) dan `krek` (leher berbunyi).
Penyesuaian dari tabel Scene:
- "Cahaya merah" = Yaya `shade + redGlow`; twist (s12) berganti ke Yaya normal (hijau pucat) dengan flash.
- Scene 7 "menutup hidung" tidak ada animasinya → CU Bimo kaget (pemukul disembunyikan di shot ini supaya tidak menutupi wajah).
- Tidak ada efek kabut merah di engine; diganti cahaya merah Yaya dari atas frame.
- Scene 15: badan Yaya tidak punya model → bale ditutupi punggung Pak Wiryo (kamera rendah dari belakangnya), pop "BANGUN!".
- Montase subuh: warung (01.00) → rumah (03.00) → beringin (04.30, light dusk).
