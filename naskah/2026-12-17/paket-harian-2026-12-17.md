# Paket Harian Brainova – Kamis, 17 Desember 2026

Disusun otomatis Selasa, 15 Des 2026 ±05.45 WIB (tugas terjadwal, jadwal produksi H-2). Paket susulan untuk besok (16 Des) tidak diperlukan: `naskah/2026-12-16/paket-harian-2026-12-16.md` sudah ada. Konsep Brainova (disetujui 14 Des 2026): fakta & misteri nyata, dipandu Arka (`tokoh/arka.md`). 2 video, masing-masing berdiri sendiri.

## Daftar video

| # | File | Jam tayang (WIB) | Pilar | Jenis pembuka | Judul YouTube | Jenis VO | Kata |
|---|------|------------------|-------|---------------|---------------|----------|------|
| 01 | `01-brain-freeze-es-teh.md` | 08.00 | 2 — sains tubuh & kehidupan sehari-hari | (a) pengalaman yang bisa dicek sendiri | Minum Es Kecepatan, Kenapa yang Sakit Malah Kepala? | fakta (Charon) | 101 |
| 02 | `02-tambora-frankenstein.md` | 12.00 | 4 — misteri nyata Indonesia | (b) klaim viral yang diuji | Monster Frankenstein Lahir Gara-Gara Gunung di Indonesia? | fakta (Charon) | 111 |

YouTube dan TikTok di jam yang sama. Pilar 17 Des (2 dan 4) berbeda satu sama lain dan tidak ada yang sama dengan 16 Des (pilar 3 dan 1).

## Pelajaran analisis yang dipakai

- Rekomendasi 1 (analisis 14 Des): minimal 1 video/hari tentang tubuh penonton yang bisa dicek → video 01 (brain freeze, jangkar es teh).
- Rekomendasi 3: uji dua jenis pembuka dan catat jenisnya → 01 = (a) pengalaman yang dicek sendiri, 02 = (b) klaim viral yang diuji. Patokan: median YouTube 1.183, TikTok 153; nilai YouTube di ±36–48 jam.
- Judul berupa situasi biasa yang janggal / klaim yang diuji, ditulis sebagai pertanyaan, tidak membongkar jawaban (insight 8).
- Fakta ≤55 detik (±100–120 kata); loop ke frame pertama. Penutup divariasikan: 01 pertanyaan komentar, 02 CTA follow.
- Catatan: rekomendasi 2 analisis (isi slot kedua dengan stok fakta lama tanpa Arka) tidak dipakai, karena konsep yang disetujui pengguna mewajibkan Arka muncul di setiap video dan 2 video per tanggal tayang. Stok lama (Kretek Jari, Cukur, Darah Biru, Suara Rekaman) tetap ada di Buffer kalau pengguna ingin memakainya.

## Naskah VO bersih

### 01-brain-freeze-es-teh.md — Minum Es Kecepatan, Kenapa yang Sakit Malah Kepala? (08.00 WIB)
Yang kena es itu mulutmu. Tapi kenapa yang nyut-nyutan malah kepalamu?
Minum es teh kecepatan, lalu dahi rasanya seperti ditusuk. Pernah, kan?
Aku cari tahu, ternyata ini pernah diteliti.
Tahun dua ribu dua belas, peneliti di Amerika menyuruh sekelompok relawan menyedot air es, tepat ke langit-langit mulut.
Selama itu, aliran darah di kepala mereka dipantau.
Hasilnya bikin aku kaget. Tepat sebelum rasa sakit datang, satu pembuluh darah besar di kepala tiba-tiba melebar. Darah membanjir masuk.
Untungnya, rasa sakit ini biasanya hilang dalam waktu kurang dari semenit.
Cara mencegahnya juga gampang: minum pelan-pelan.
Kamu paling sering kena gara-gara es apa? Tulis komentarmu.

### 02-tambora-frankenstein.md — Monster Frankenstein Lahir Gara-Gara Gunung di Indonesia? (12.00 WIB)
Katanya, novel monster Frankenstein lahir gara-gara satu gunung di Indonesia. Kedengarannya ngawur. Aku cek.
April seribu delapan ratus lima belas, Gunung Tambora di Sumbawa meletus. Ini letusan gunung api terbesar yang pernah tercatat dalam sejarah.
Dentumannya terdengar sampai Sumatra, sekitar dua ribu kilometer jauhnya. Puluhan ribu orang meninggal, saat letusan dan dalam kelaparan sesudahnya.
Setahun kemudian, cuaca dunia kacau. Amerika diguyur salju di bulan Juni. Panen di Eropa gagal.
Di tepi Danau Jenewa, Swiss, hujan dan dingin mengurung sekelompok penulis di dalam rumah. Untuk mengusir bosan, mereka saling bercerita seram.
Salah satunya, Mary Shelley. Dari liburan yang gagal itu, lahirlah Frankenstein.
Jadi klaimnya tidak ngawur. Follow Brainova, untuk cerita menarik lainnya.

## Catatan untuk Putra

- **Kedua video menampilkan Arka sesuai `tokoh/arka.md` — desain sama persis setiap hari:** pakai aset terkunci `CAST.arkabv` + `tools/semi3d/engine/arka.js` (pose penasaran / kaget / menjelaskan) dan dunia `world_arka.js`. Semi-3D (bukan stickman datar), hoodie oranye terakota dengan logo tanda tanya-otak krem, ransel kecil hijau toska, buku catatan kuning mustard, senter, rambut hitam kecokelatan dengan poni miring + jambul, tahi lalat kecil di bawah mata kiri. (Jangan pakai `CAST.arka` — itu tokoh Buku Ronda.)
- Arka muncul minimal di scene pertama dan terakhir. Tidak ada wajah orang nyata atau logo merek; peneliti, relawan, dan Mary Shelley = figur generik/siluet. Monster Frankenstein = desain kartun generik, bukan versi film tertentu.
- Tidak ada latar kampung/pos ronda/hantu klasik. Adegan "cerita seram" di video 02 cukup siluet di sekitar lilin, tanpa sosok hantu.

- **01 (08.00) — lokasi/visual utama:** Markas Arka (papan gabus) dengan gelas es teh polos tanpa merek; zona lab: relawan generik menyedot air es, monitor grafik aliran darah; diagram kepala transparan dengan pembuluh darah yang melebar; stopwatch < 1 menit.
- **02 (12.00) — lokasi/visual utama (zona baru, perlu dibuat):** papan gabus Markas Arka (buku "FRANKENSTEIN" + foto gunung + benang merah); peta Nusantara dengan Gunung Tambora meletus di Sumbawa (tanpa korban digambar); desa kayu Amerika 1816 bersalju + kalender "JUNI 1816"; rumah abad ke-19 di tepi Danau Jenewa saat hujan; siluet penulis dengan pena bulu. Zona `desa 1876` di `world_arka.js` bisa dimodifikasi untuk desa Amerika bersalju.

Detail scene per video: tabel `## Scene` di masing-masing file. VO dibuat otomatis oleh tugas "Brainova VO harian" (06.13 WIB) ke `vo/2026-12-17/`.

## Perlu dicek manual

- 01: penjelasan "pembuluh darah melebar" berasal dari satu studi kecil 2012 (poster konferensi, belum terlihat sebagai jurnal di sumber yang dibaca). Alodokter menulis kebalikannya ("menyempit"). Naskah menyebutnya sebagai hasil penelitian itu; kalau ingin lebih hati-hati, ubah jadi "menurut penelitian itu".
- 02: tidak ada.
