# ep19 — Jangan Tanya Kenapa Dia Menangis

Diproduksi 18 Des 2026 (tugas produksi harian, tayang 19 Des 2026). check.mjs OK, scan_flicker 0 frame mencurigakan, tanpa frame hitam/beku (freezedetect/blackdetect bersih), caption Luckiest Guy (dicek berdampingan dengan video Brainova "manusia-flores-setinggi-anak-tk" 19 Des), durasi 54,53 dtk = VO (54,55), −14,4 LUFS.
Timing: words.json dari timing.py (silence-align) dipakai apa adanya; VO tidak diubah.
Engine (baru): audio_ep.py — SFX `isak` (isak tangis perempuan dari kejauhan: 3 sedu pendek + rintih bergetar, teredam).
Penyesuaian dari tabel Scene:
- Wajah Kunti disembunyikan sampai twist dengan menghadapkannya membelakangi kamera (rambut panjang + gaun putih), bukan rambut menutup wajah (model tidak punya varian itu).
- Scene 8 "rambut menyentuh pundak": kamera rendah di depan-kanan Bimo, Kunti melayang turun di belakang-atasnya membelakangi kamera (ry 0.25) sampai massa rambutnya di samping pundak Bimo.
- "Angin berhenti" = world `sway` 0.6 → 0 di s7, jangkrik (ambient) berhenti di s7; tidak ada efek kabut di engine (pakai light `dusk`/`dark`).
- "Daun berguguran" = pop 🍂; "menyeka mata" tidak ada animasinya → pop 😭/🥲; "mata bengkak" Bimo = expr `sleep` + 😭.
- Lengan `phone` memunculkan HP di tangan Kunti → diganti `front`. "Menutup telinga" tidak ada → Bimo `belly` (memeluk badan) + pop 🙈.
- Teks pop panjang harus dipecah baris ("SABAR,\nKAK", "200\nTAHUN") — kartu pop berasio 1:1, teks satu baris yang panjang terpotong.
- s13: Kunti di-cheat menghadap kamera (ry 0.35) supaya wajahnya tidak tertutup lengan/rambut.
- CTA pos ronda: kamera bebas ep18 (2.9, 1.5, -4.7) fov 54; Kunti di `pos.behind`.
