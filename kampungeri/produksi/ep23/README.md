# ep23 — Ambil Saja Anak Ini

Diproduksi 22 Des 2026 (tugas produksi harian, tayang 23 Des 2026). check.mjs OK, scan_flicker 0 frame mencurigakan, tanpa frame hitam/beku (blackdetect/freezedetect bersih), caption Luckiest Guy (dicek berdampingan dengan video Brainova "lupa-setelah-lewat-pintu" 23 Des), durasi 56,50 dtk = VO (56,51), −14,4 LUFS.
Timing: words.json dari timing.py, dicocokkan dengan jeda VO (silencedetect) — tidak perlu koreksi manual. VO tidak diubah.
Engine (tambahan kecil; desain tokoh tidak berubah):
- cast.js: pose lengan `pinggang` (tangan di pinggang) dan `kepala` (garuk kepala).
- audio_ep.py: SFX `senandung` (nenek bersenandung lirih, 5 nada bervibrato).
Penyesuaian dari tabel Scene:
- Siluet Mbah Gombel = `shade` gelap (#3a3350 di balik batang, #1c1826 di belakang Bu Ningsih); di scene 11 ia muncul pelan dari balik batang (enter, face:false).
- Scene 3–5 pakai `light: 'dusk'` ("sore itu"); scene 7 warung kosong tanpa Bu Ningsih (fokus ke tempat Bimo + gorengan tertinggal).
- SFX azan tidak disintesis (diganti angin pelan) supaya tidak terdengar seperti tiruan azan yang janggal.
- Kartu bergambar Poci/Kunti/Ucil diganti pop teks "BON: POCI / BON: KUNTI / BON: UCIL!"; Bu Ningsih tidak ikut di frame setelah twist (scene 15) supaya tidak terpotong tepi.
- Papan "BIMO DILARANG NAIK" = prop sign berpatok di depan beringin (siang).
