# ep21 — Jangan Bilang Dingin di Pos Ronda

Diproduksi 20 Des 2026 (tugas produksi harian, tayang 21 Des 2026). check.mjs OK, scan_flicker 0 frame mencurigakan, tanpa frame hitam/beku (freezedetect/blackdetect bersih), caption Luckiest Guy (dicek berdampingan dengan video Brainova "danau-kelimutu-ganti-warna" 21 Des), durasi 67,10 dtk = VO (67,10), loudnorm −14 LUFS (terukur −14,6 setelah encode akhir).
Timing: words.json dari timing.py; bagian 15–24 dtk dibetulkan manual (silence-align menggeser satu frasa: bisikan "Dingin…" terdeteksi di 17,7–18,25 dtk lewat energi rendah + zero-crossing tinggi). VO tidak diubah.
Engine (opsi baru per shot; desain bawaan tidak berubah):
- `redGlow: true` untuk Banas: gumpalan cahaya merah tanpa wajah sebelum wujudnya terungkap (cast_hantu.js).
- `tan: '#warna'` untuk tokoh manusia: kulit gosong/kecokelatan (director.js; hanya material kulit dari SPEC).
- audio_ep.py: SFX `kretek` (api berderak).
Penyesuaian dari tabel Scene:
- Pos ronda gelap memakai `world: { hut: 0.22 }` + `lightMod` (hemi/gain diturunkan) supaya cahaya merah menonjol.
- Pemukul ronda di samping Bimo tidak dipakai (prop `stick` hanya bisa berdiri tegak, tampak seperti tiang).
- Siluet/bayangan memanjang di dinding (scene 8) tidak ada di engine → shot samping dengan cahaya merah di belakang bale.
- Uap/asap tipis dan gerak "menutup hidung" tidak ada animasinya → CU/medium Bimo kaget.
- Bimo menoleh (scene 11) = badan berputar ke samping; twist dengan `headTurn` ke belakang.
- Pop emoji 😳 dibuang (tertutup api Banas); "🔥 HANGAT" jadi "HANGAT~".
- Montase subuh: satu shot wide light dusk dengan pop jam 01.00 → 03.00 → 05.00.
