# Arka — Tokoh Pemandu Brainova (DESAIN TERKUNCI)

Dibuat 14 Des 2026 oleh pipeline naskah harian, sesuai konsep Brainova yang disetujui pengguna 14 Des 2026 (Brainova = fakta & misteri nyata, dipandu Arka). **Setelah file ini ada, desain di bawah tidak boleh diubah.** Setiap video Brainova menampilkan Arka dengan desain yang sama persis.

## Identitas
- **Nama:** Arka
- **Peran:** pemuda penyelidik, pemandu setiap video Brainova. Menyelidiki satu misteri/fakta nyata per video.
- **Usia:** awal 20-an (±21 tahun).
- **Sifat:** penasaran, teliti, sedikit jahil, cepat kaget lalu cepat tertawa. Menyelidiki, bukan menceramahi.
- **Cara bicara (VO orang pertama):** santai tapi faktual. "Aku nemu kasus aneh…", "Aku cek…", "Ternyata…". Tidak memakai "gue/lo", tidak menggurui.

## Gaya visual
- **Gaya:** semi-3D kartun (setara tokoh Tio dan Nara): bentuk membulat, shading lembut, outline tipis gelap. **Bukan stickman datar.**
- **Proporsi:** kepala ±1/4 tinggi badan, mata besar ekspresif, badan ramping.
- **Kulit:** sawo matang hangat (#C68A5E).
- **Rambut:** hitam kecokelatan (#2B1E16), pendek bergelombang, poni jatuh miring ke kanan (dari sisi penonton ke kiri), satu jambul kecil mencuat di ubun-ubun.
- **Wajah:** alis tebal, mata cokelat tua bulat dengan kilau putih, hidung kecil membulat, tahi lalat kecil di bawah mata kiri. Tanpa kacamata.
- **Hoodie (warna khas):** oranye terakota (#E0703A), tali hoodie krem, kantong kanguru, logo kecil bentuk tanda tanya bergaya otak warna krem di dada kiri (BUKAN logo merek).
- **Bawahan:** celana kargo abu-abu gelap (#3E4450), sneakers putih dengan sol hijau toska (#2BB3A3).
- **Ransel kecil:** hijau toska (#2BB3A3), satu tali di bahu kanan, gantungan kunci kaca pembesar kecil.
- **Properti tetap:** buku catatan kecil sampul kuning mustard (#F2B530) dengan pensil terselip di spiral; senter genggam hitam-perak. Sesuai adegan, salah satunya di tangan, yang lain di saku/ransel.
- **Siluet pengenal:** hoodie oranye + ransel toska + jambul rambut. Harus langsung dikenali walau kecil di layar.

## Pose & ekspresi andalan
1. **Penasaran** — badan condong ke depan, satu tangan mengarahkan senter, alis kanan terangkat, mulut sedikit mengerucut "hmm". Dipakai saat membuka kasus/hook.
2. **Kaget** — mundur setengah langkah, mata membesar, mulut terbuka bulat, buku catatan terangkat ke dada, jambul rambut berdiri. Dipakai saat twist.
3. **Menjelaskan** — menghadap kamera, buku catatan terbuka di satu tangan, tangan lain menunjuk ke diagram/benda, senyum yakin. Dipakai saat penjelasan dan penutup.

## Aturan pemakaian
- Arka muncul di setiap video, minimal di scene pembuka dan penutup; di scene lain boleh sebagai pengamat di sudut layar.
- Arka adalah tokoh fiksi; lokasi, benda, dan kejadian yang ia selidiki adalah nyata dan bersumber.
- Jangan pakai wajah orang nyata atau logo merek. Tokoh sejarah/peneliti digambar sebagai siluet atau figur generik.
- Latar kampung, pos ronda, dan hantu klasik tidak dipakai (wilayah Kampung Ngeri).

## Implementasi (aset terkunci, dipakai ulang di setiap video)
Dibuat 14 Des 2026 oleh Putra untuk video Arka pertama (tayang 15–16 Des 2026). Video berikutnya WAJIB memakai aset ini apa adanya:
- **Desain tubuh:** `tools/semi3d/engine/chars.js` → `CAST.arkabv` (gaya semi-3D sama dengan Tio/Nara). Tipe rambut `wavy` (poni miring ke sisi kanan Arka = kiri penonton, jambul `tuft` berdiri otomatis saat `expr: 'shock'`), `thickBrow`, `mole` (tahi lalat di bawah mata kiri Arka = sisi kanan penonton), hoodie oranye terakota + tali krem (`strings`), logo tanda tanya bergaya otak krem di dada kiri (`qlogo`), ransel toska satu tali di bahu kanan + gantungan kaca pembesar (`pack`), celana kargo abu gelap (`cargo`), sneakers putih sol toska. Tangan = sarung tangan putih bulat seperti semua tokoh engine. (Catatan: `CAST.arka` adalah tokoh lain dari series "Buku Ronda", jangan dipakai.)
- **Properti & pose:** `tools/semi3d/engine/arka.js` → `arka(f, x, z, ps, o)` (skala 0.74 ≈ 1,66 m), `POSE.penasaran / kaget / menjelaskan` (+ `datar`, `tertawa`, `mencatat`), prop `notebookHand`, `notebookOpen`, `notebookChest`, `pencilHand`, `torchHand(sudut, cahaya)`.
- **Ekspresi tambahan:** `curious` (alis kanan terangkat, mulut "hmm") dan `bored` (datar) di `chars.js`.
- **Dunia bersama:** `tools/semi3d/engine/world_arka.js` — MARKAS ARKA (ruang penyelidik, papan gabus + benang merah) di origin, plus zona lab, Gunung Padang, atap gedung malam, pantai malam, desa 1876 (zona aktif lewat `state.zone`).
