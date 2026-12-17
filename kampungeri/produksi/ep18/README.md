# ep18 — Kerikil di Genteng Tengah Malam

Diproduksi 17 Des 2026 (tugas produksi harian, tayang 18 Des 2026). check.mjs OK, scan_flicker 0 frame mencurigakan, tanpa frame hitam/beku (freezedetect/blackdetect bersih), caption Luckiest Guy (dicek berdampingan dengan video Brainova "langit-malam-gelap" 18 Des), durasi 57,97 dtk = VO, −14,5 LUFS.
Catatan timing: timing.py menaruh tiga "Tik." terlalu awal/terlambat; di words.json dikoreksi sesuai energi audio (Tik 13,40 / 16,50 / 17,32; "Makin" 18,06; "Bau" 19,30). VO tidak diubah.
Engine (baru): audio_ep.py — SFX `kerikil` (tik kerikil di genteng, klik keramik + pantulan) dan `napas` (napas berat makhluk besar).
Penyesuaian dari tabel Scene:
- Rumah tanpa interior: Bimo di teras (scene 3–5), lalu dianggap masuk; scene 6–8 tanpa Bimo (pintu tertutup + asap `steam`, lampu padam, siluet Gendu di gang depan rumah dilihat dari ambang pintu), scene 9 Bimo muncul di pintu yang terbuka. Shot `over` dari belakang Bimo tidak mungkin (kamera masuk tembok).
- Gendu tidak punya ekspresi/lengan: "membungkuk" = act `lean`, "malu-malu/tersipu" = pop psst…/💘/😳, "tangan di dada" diganti `hit` + pop ♪.
- Daun pintu terbuka menghalangi kamera dari sisi z>-25 → shot twist (scene 11–13) diambil dari sisi kursi teras (z≈-27…-28), Gendu ry Wd-0.9 dan Bimo ry E+0.7 (setengah menghadap kamera).
- Papan tulisan = prop `sign` dengan tiang (post 1.2): beringin (-0.95, -45.2), halaman rumah (-1.35, -26.5), beringin (-1.0, -46.4) — dicek manual dengan stills.
- CTA pos ronda: kamera bebas (2.9, 1.5, -4.7) fov 54, Gendu di (-1.6, 0, -5.4) supaya Bimo tidak tertutup.
