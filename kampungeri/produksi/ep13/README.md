# ep13 — Pocong Tidak Punya Rem

Diproduksi 12 Des 2026 untuk tayang 13 Des 2026. check.mjs OK, scan_flicker 0 frame mencurigakan, tanpa frame hitam/beku, caption Luckiest Guy (gaya Brainova), durasi 55,09 dtk = VO, −14,3 LUFS.
Catatan timing: timing.py (silence-align) tidak menangkap "Duk" yang sangat pendek (±0,1 dtk) dan menaruh semua "Duk/Bruk" terlalu awal; di words.json sudah dikoreksi manual sesuai energi audio
(Duk 10,44 / 11,16 / 11,92; Duk 20,72 / 21,60, Bruk 22,44; Duk 47,32 / 48,12 / 48,84 dtk; "Bimo menoleh pelan" 23,32, "Ternyata" 24,88, "Poci" 26,0) — VO tidak diubah. Hasil otomatis asli tidak disimpan.
Tata letak gang: Bimo berjalan ke arah +z (ke pos ronda), Poci melompat dari belakang (z lebih negatif). Bimo berhenti di (0.15, -5.0), Poci menabrak di (0.15, -5.52).
Papan baru gang = prop `sign` dengan `post: 1.2` di (1.15, 0, -7.6), ry -0.45 (sisi kanan lorong) — papan ini tidak diperiksa check.mjs, cek manual dengan stills.
Kamera free yang melihat ke arah -x dari sisi kanan lorong dekat z=-5 bisa memotong "sign_pos" (POS RONDA): turunkan look atau geser kamera.
Naskah meminta goyang kamera di "Bruk!" — tidak dipakai (aturan tanpa guncangan kamera); diganti pop "BRUK!", Bimo melonjak, Poci miring.
