# Paket Harian Brainova – Sabtu, 26 Desember 2026

Disusun otomatis Kamis, 24 Des 2026 ±05.45 WIB (tugas terjadwal, jadwal produksi H-2). Paket susulan untuk besok (25 Des) tidak diperlukan: `naskah/2026-12-25/paket-harian-2026-12-25.md` sudah ada. Konsep Brainova (disetujui 14 Des 2026): fakta & misteri nyata, dipandu Arka (`tokoh/arka.md`, sudah ada — tidak diubah). 2 video, masing-masing berdiri sendiri.

> ℹ️ Laporan analisis 24 Des belum ada di repo saat run ini; yang dipakai `analisis/insight.md` (diperbarui 24 Des ±05.25) dan `analisis/2026-12-23.md`. Insight menyebut stok video jadi cukup ±8 hari dan masalah utama adalah penjadwalan, bukan naskah. VO kedua naskah ini tidak menyebut tanggal, jadi bisa digeser tanpa perubahan isi.

## Daftar video

| # | File | Jam tayang (WIB) | Pilar | Jenis pembuka | Judul YouTube | Jenis VO | Kata |
|---|------|------------------|-------|---------------|---------------|----------|------|
| 01 | `01-air-wastafel-bukan-karena-bumi.md` | 08.00 | 3 — fenomena alam & luar angkasa | (a) ajakan mencoba/situasi penonton ("Air di wastafelmu… muter ke kiri atau ke kanan?") + (b) anggapan umum dibalik | Air Wastafelmu Muter ke Mana? Bukan Gara-Gara Bumi | fakta (Charon) | 119 |
| 02 | `02-kota-terbakar-centralia.md` | 12.00 | 1 — misteri nyata dunia | (c) "bayangin kamu…" ("Bayangin… tanah di bawah rumahmu terbakar") + pilihan A/B di penutup | Bayangin Tanah di Bawah Rumahmu Terbakar 60 Tahun | fakta (Charon) | 120 |

YouTube dan TikTok di jam yang sama. Pilar 26 Des (3 dan 1) berbeda satu sama lain dan tidak ada yang sama dengan 25 Des (pilar 2 dan 4).

**Keputusan yang diambil (run tanpa ditunggui):** insight poin 4 meminta fakta tubuh di slot 08.00, tetapi fakta tubuh (pilar 2) baru dipakai 25 Des, dan konsep meminta pilar tidak berturut-turut antar hari. Jalan tengahnya: slot 08.00 diisi topik pilar 3 yang tetap **bisa dicoba langsung oleh penonton di rumah** (jenis a), sesuai insight poin 2 ("minimal 1 dari 2 video per hari jenis d atau a"). Topik sejarah (Centralia) ditaruh di 12.00 dan dibuka "bayangin kamu…" sesuai insight poin 3 dan 4 — kalimat pertama dan caption TikTok bukan klaim.

## Riset ide (ringkas)

Kandidat (skor hook + penasaran + cocok channel + momentum, maks 20):
- **Air wastafel bukan berputar karena Bumi / mitos Coriolis** (pilar 3) — 17. Dipilih untuk 08.00: semua orang pernah melihatnya, bisa langsung dicoba, membalik anggapan umum.
- **Centralia, kota yang tanahnya terbakar sejak 1962** (pilar 1) — 17. Dipilih untuk 12.00: terdengar mustahil tapi nyata, mudah diikat ke "rumahmu", ada pilihan A/B alami (pindah atau bertahan).
- Dipertimbangkan, tidak dipilih: "bintang yang kamu lihat sudah mati?" (pilar 3, dicadangkan — perlu cek fakta lebih dalam), Tunguska 1908 (pilar 3/1, banyak konten serupa).
- Semua dicek tidak ada di `naskah/` (grep: coriolis, wastafel, pusaran air, centralia); tidak menyentuh topik suara bawah laut/hidrofon/NOAA, kampung, atau hantu.

## Naskah VO bersih

### 01 — Air Wastafelmu Muter ke Mana? Bukan Gara-Gara Bumi (08.00 WIB)
Air di wastafelmu, waktu dibuang, muter ke kiri atau ke kanan? Katanya itu karena Bumi berputar. Aku cek. Ternyata hampir pasti bukan.
Putaran Bumi memang membelokkan gerak udara dan air. Namanya efek Coriolis. Tapi efek ini baru menang di skala raksasa, misalnya badai tropis.
Di wastafel, airnya habis dalam hitungan detik. Yang menentukan arah putarannya adalah bentuk wadah dan sisa gerakan air waktu kamu mengisinya.
Bukti paling niat datang dari MIT, tahun seribu sembilan ratus enam puluh dua. Air di bak bundar didiamkan dua puluh empat jam, lalu dibuang pelan sekitar dua puluh menit. Baru di situ, putaran Bumi kelihatan.
Jadi demo air di garis khatulistiwa itu? Trik cara menuang.
Cabut sumbat wastafelmu sekarang. Muter ke mana? Tulis komentarmu.

### 02 — Bayangin Tanah di Bawah Rumahmu Terbakar 60 Tahun (12.00 WIB)
Bayangin kamu tinggal di kota kecil, dan tanah di bawah rumahmu terbakar. Bukan sehari, tapi lebih dari enam puluh tahun.
Aku nemu kasusnya. Centralia, kota tambang batu bara di Pennsylvania, Amerika Serikat.
Mei seribu sembilan ratus enam puluh dua, sampah di bekas lubang tambang dibakar. Itu versi umum, penyebab pastinya masih diperdebatkan.
Apinya merambat ke lapisan batu bara di bawah tanah, dan nggak pernah padam.
Asap keluar dari retakan tanah. Seorang anak dua belas tahun terperosok ke lubang yang tiba-tiba terbuka.
Memadamkannya diperkirakan butuh ratusan juta dolar. Jadi pemerintah memilih membeli rumah warga.
Dari sekitar seribu warga, sekarang tinggal segelintir.
Dan apinya? Ada perkiraan, bisa bertahan sampai dua ratus lima puluh tahun.
Kalau kamu warganya, pindah atau bertahan? Tulis komentarmu.

## Catatan untuk Putra

- **Kedua video menampilkan Arka sesuai `tokoh/arka.md`** — desain sama persis tiap hari: `CAST.arkabv` + `tools/semi3d/engine/arka.js` (hoodie oranye terakota, ransel toska, jambul, tahi lalat, buku catatan kuning, senter). Jangan pakai `CAST.arka` (tokoh Buku Ronda). Pose: penasaran (hook/penyelidikan), kaget (twist), menjelaskan (penjelasan/penutup), tertawa (trik khatulistiwa di video 01).
- **01 – Air wastafel:** butuh **zona baru**: kamar mandi kos/apartemen modern dengan wastafel, tampilan close-up dari atas lubang wastafel dengan pusaran air (frame pertama dan loop). Visual kunci: dua panah melingkar kiri/kanan; bola Bumi kartun berputar + tanda tanya; papan gabus Markas dengan Bumi dan panah angin membelok; pusaran badai raksasa dari atas (gaya peta cuaca sederhana) vs ikon wastafel mungil; penampang wastafel tidak simetris + air keran dari samping; **zona lab Markas** bergaya 1960-an: bak bundar datar ditutup plastik, peneliti = siluet generik berjas lab, jam "24 JAM", pelampung kecil diam lama lalu berputar berlawanan jarum jam; garis kuning "KHATULISTIWA" dengan tiga baskom generik dan tangan menuang miring + cap "TRIK". Tidak ada orang nyata atau logo kampus.
- **02 – Centralia:** butuh **zona baru**: kota tambang kecil bergaya Amerika (rumah kayu generik, trotoar dan jalan retak mengepulkan uap/asap), ditampilkan juga sebagai **penampang tanah** dengan lapisan batu bara menyala merah-oranye di bawah rumah (frame pertama dan loop). Visual kunci: peta AS timur di papan gabus dengan kartu "CENTRALIA"; kilas balik sepia lubang tambang berisi sampah terbakar + kalender "MEI 1962" + cap "DIPERDEBATKAN"; garis api merambat di lorong tambang; lubang ambles di halaman dengan siluet anak generik tanpa wajah yang ditarik keluar (jangan dramatis/berdarah); uang kartun generik (bukan desain mata uang asli); papan "DIJUAL" + truk pindahan generik; ikon rumah memudar sampai tinggal beberapa; garis waktu "S/D 250 TAHUN?"; tombol pilihan "PINDAH / BERTAHAN". Jangan pakai rujukan game/film horor dan jangan gambar jalan grafiti yang khas.
- Tidak ada wajah orang nyata atau logo merek di kedua video.

## Cek fakta & orisinalitas (ringkas)

- **01:** arah putaran air wastafel ditentukan bentuk wadah dan cara air masuk, bukan Coriolis (Live Science/Library of Congress + The Conversation + ABC10); Coriolis berlaku di skala badai (The Conversation + MIT Technology Review); eksperimen Shapiro MIT 1962: didiamkan 24 jam, pengurasan ±20 menit, berputar berlawanan jarum jam (MIT Technology Review + Live Science); demo khatulistiwa = trik menuang (ABC10 + The Conversation) — semua dikonfirmasi ≥2 sumber. Sudut "cek wastafelmu sendiri" + satu bukti MIT; tidak meniru video eksperimen kolam dua belahan bumi atau format "bongkar trik turis".
- **02:** mulai Mei 1962 dan belum padam (PopSci + Mental Floss + History.com); versi sampah dibakar di bekas lubang tambang dengan penyebab diperdebatkan (Mental Floss + Science News + History.com + Salon); asap dari lubang/retakan (History.com + Science News); anak 12 tahun terperosok (History.com + Salon); biaya pemadaman ratusan juta dolar → warga dibeli rumahnya (Science News + Mental Floss + History.com); penduduk ±1.000 → segelintir (PopSci + Science News; Mental Floss + History.com); perkiraan sampai ±250 tahun (Science News + Mental Floss + PopSci) — dikonfirmasi. Sudut "bayangin rumahmu" + pilihan pindah/bertahan; tanpa sudut Silent Hill, jalan grafiti, atau listicle.
- **Perlu dicek manual (opsional):** (1) Live Science dan ABC10 terbaca dari salinan tersimpan tanpa tanggal terbit. (2) Perkiraan lama api Centralia berbeda antar sumber (seabad, 200, hingga 250 tahun); VO memakai "ada perkiraan… sampai dua ratus lima puluh tahun". (3) Jumlah penduduk Centralia saat ini tidak disebut angka pastinya (sumber: "segelintir"/tujuh warga); angka sensus 2020 tidak diverifikasi di run ini dan tidak dipakai.
- Catatan proses: skill riset-ide-shorts, naskah-shorts, dan metadata-shorts dipakai; metadata **tidak** disimpan ke Buffer sesuai instruksi.
