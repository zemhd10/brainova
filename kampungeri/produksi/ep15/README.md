# ep15 — Jangan Bilang Wangi

Diproduksi 14 Des 2026 (tugas produksi harian, tayang 15 Des 2026). check.mjs OK, scan_flicker 0 frame mencurigakan, tanpa frame hitam/beku, caption Luckiest Guy (dicek berdampingan dengan video Brainova 15 Des), durasi 54,43 dtk = VO, −14,6 LUFS.
Catatan timing: timing.py menaruh "Wangi…" dan "Sosok putih mendekat ke telinganya" ±1 dtk terlalu awal; di words.json dikoreksi sesuai jeda audio ("Wangi…" 29,66; "Sosok" 31,30). VO tidak diubah.
Tata letak gang sama dengan ep14: Bimo pulang ke arah +z, berhenti di (0.15, -10.4); Kunti datang dari arah beringin, di belakangnya (0.15, -11.05) → (0.3, -10.82) → (0.42, -10.66). Wajah Kunti disembunyikan (kamera dari belakang Kunti / samping-belakang) sampai twist s12.
Papan "JANGAN BILANG WANGI!" dan "PARFUM MELATI KUNTI — DAFTAR RESELLER 50 RIBU" = prop `sign` (post 1.2) di (1.15, 0, -12.5), ry -0.45 (posisi papan parkir ep14).
Aroma melati / napas beruap: prop tanpa tipe (grup kosong, id `ar1`…) + fx `steam` → garis wangi putih tipis.
Shot s4: kamera push panjang otomatis dibatalkan (jadi diam) kalau papan warung terpotong di tengah gerak — look dibuat dekat (z -14) supaya push pendek dan tetap jalan; cek freezedetect setelah render.
Caption: caption_brainova.py diberi batas keras 20 huruf per baris (sebelumnya "YANG TERAKHIR MENGUCAPKANNYA" 28 huruf melebar keluar layar).
