# ep12 — Jenglot di Teras

Diproduksi 11 Des 2026 untuk tayang 12 Des 2026 (debut Jeje sebagai hantu utama). check.mjs OK, scan_flicker 1 frame (f565 = langkah Jeje + pop "TIK", bukan frame rusak), tanpa frame hitam/beku, caption Luckiest Guy (gaya Brainova), durasi 57,42 dtk = VO, −14,2 LUFS.
Catatan timing: timing.py (silence-align) menaruh tiga "Tik." di 15,3 dtk; di words.json sudah dikoreksi manual sesuai audio (16,40 / 17,48 / 18,52 dtk) — VO tidak diubah.
Tata letak: Jeje berdiri di samping kursi teras di sisi z>-27 (JS = [-2.62, 0.15, -26.4]); "rumah sebelah" = sisi teras seberang pintu di depan pot (JN = [-3.15, 0.15, -24.45]); pot tanaman ada di (-2.7, -23.8) dan (-2.7, -28.2), jangan taruh tokoh di situ.
Engine (baru, dipakai ep ini):
- cast_hantu.js: `jeje({ redEyes: true })` — pupil merah menyala + cahaya merah kecil; `jeje({ headTurn })`. Bawaan tetap pupil cokelat-emas (desain tidak berubah).
- episode.js: helper `scr(cam, sx, sy, d, scale)` menaruh pop pada posisi layar kamera free supaya tidak terpotong tepi frame / tertutup kepala tokoh.
Kamera `over` dari tokoh yang duduk selalu ditandai "tertutup" oleh check.mjs (bahu tokoh sendiri) → pakai kamera free dari atas bahu.
