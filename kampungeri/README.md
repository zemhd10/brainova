# Kampung Ngeri

Nama channel YouTube: **Kampung Ngeri** (folder repo: kampungeri/). Episode 1 sudah tayang; episode berikutnya mulai ep02.

Channel Shorts horor-komedi kampung dalam animasi **clay**. Tayang **1 episode per hari**; tiap episode berdiri sendiri.

## Struktur
- `naskah/epNN-judul.md` — antrean naskah (format skill naskah-shorts, header `Jenis VO: horor`). Nomor NN berurutan; episode berikutnya = nomor terkecil yang belum punya video.
- `vo/epNN-judul.wav` + `.txt` — VO otomatis (Gemini TTS, suara **Enceladus**; cadangan Algieba), `vo/status.txt`.
- `videos/epNN-judul.mp4` — hasil produksi.
- `branding/` — avatar, banner, lembar pemain.
- Engine & tokoh clay: `tools/clay/` (lihat README di sana).

## Otomatis
- **VO:** tugas terjadwal "Brainova VO harian" (06.13 WIB) menjalankan `tools/vo_harian.sh`, yang setelah VO Brainova juga membuat VO untuk setiap `naskah/epNN-*.md` yang belum punya VO, lalu commit `kampungeri/vo/`.
- Manual: `VO_POLA='^ep\d{2}-' python3 tools/vo_gemini.py kampungeri/naskah kampungeri/vo` (butuh akses Gemini; dari sesi chat diblokir proxy).

## Aturan cerita
- Pemain tetap: Poci, Kunti, Gendu, Ucil, Pak Wiryo, Bu Ningsih, Bimo (desain terkunci di `tools/clay/engine/cast.js`).
- Premis harus lolos cek orisinalitas (catat di naskah).
- CTA penutup baku: "Follow Kampung Ngeri, besok ada cerita baru."
