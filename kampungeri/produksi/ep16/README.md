# ep16 — Jangan Bilang Pengin Kaya

Diproduksi 15 Des 2026 (tugas produksi harian, tayang 16 Des 2026). check.mjs OK, scan_flicker 0 frame mencurigakan, tanpa frame hitam/beku (freezedetect bersih), caption Luckiest Guy (dicek berdampingan dengan video Brainova "bulan-makin-jauh" 16 Des), durasi 54,96 dtk = VO, −14,2 LUFS.
Catatan timing: timing.py menaruh "Pengin kaya…" dan "Dari ujung gang" terlalu rapat (16,18–16,98). Dikoreksi di words.json sesuai jeda audio: "Lalu dia berbisik" 13,41–14,08; "Pengin kaya…" 14,61–15,28 (lalu helaan napas); "Dari ujung gang" 16,18–16,97. VO tidak diubah.
Tata letak: Bimo duduk di pos.bale2 (bukan bale1 seperti naskah) supaya papan aturan (board_rule) di tiang z=-3.78 tidak terpotong di close-up. Pepet di bale tepat di belakang Bimo (-3.12, 0.49, -5.32) untuk adegan napas/"Mau kaya?" (kamera dari depan, mata merah di balik bahu Bimo).
Twist di pos: Pepet berdiri (-1.6, 0, -6.0) ry 0.4, Bimo ry 2.0; kamera bebas (2.4, 0.85, -5.4) → (-1.9, 0.68, -5.4) fov 48 — dari sisi +x, papan POS RONDA & board_rule utuh/di luar frame. Shot `two` otomatis di sini memperlihatkan Pepet dari belakang (keduanya saling berhadapan).
Cahaya subuh: LIGHTS.kgDawn didefinisikan di episode.js (import LIGHTS dari slib.js), dipakai dengan `light: 'kgDawn'`.
Pop teks dekat kepala dari kamera depan pos (s11) selalu jatuh di tepi frame → dihapus; caption sudah menampilkan "MAU KAYA?".
Freezedetect: shot gelap dengan kamera `push` bisa dibatalkan jadi diam kalau papan terpotong saat bergerak (s8b 'padam' → diganti medium side left creep).
