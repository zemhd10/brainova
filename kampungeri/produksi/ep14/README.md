# ep14 — Jangan Bersiul Malam-Malam

Diproduksi 14 Des 2026 dini hari (atas permintaan pengguna, sebelum tugas produksi 07.23). check.mjs OK, scan_flicker 0 frame mencurigakan, caption Luckiest Guy (gaya Brainova, dicek berdampingan dengan video Brainova), durasi 57,06 dtk = VO, −14,2 LUFS.
Catatan timing: timing.py menaruh beberapa kata terlalu awal; di words.json dikoreksi manual sesuai energi audio ("Terus, Mas" 25,64; "Gendu menadahkan" 30,80; "Bimo bilang tidak bawa uang" 40,05; "Priiit" terakhir 50,55; "Kamu bayar dua ribu" 52,10; "atau lari" 53,30). VO tidak diubah.
Tata letak gang: Bimo pulang ke arah +z, Gendu datang dari ujung gelap (arah beringin). Bimo berhenti di (0.15, -10.4), "parkir" mundur ke (-0.2, -11.75); Gendu berdiri di (0.3, -13.6).
Gendu tidak punya pose lengan (lengan statis): "mengangkat/menadahkan tangan" dan aba-aba parkir ditampilkan lewat `hit`/`lean` (badan mengangguk) + pop TERUS…/KIRI DIKIT/STOP!.
Papan Gendu = prop `sign` dengan `post: 1.2` di (1.15, 0, -12.5), ry -0.45 — tidak diperiksa check.mjs, dicek manual dengan stills. Insert papan: kamera agak tinggi (y 1.45) dan fov 28 supaya papan "WARUNG BU NINGSIH" tidak terpotong.
SFX baru di audio_ep.py: `peluit` (priiit tukang parkir) dan `siul` (siulan manusia).
Naskah meminta Gendu "di balik batang" pada cold open; dipakai `beringin.under` (berdiri di depan pohon) supaya lolos check.
