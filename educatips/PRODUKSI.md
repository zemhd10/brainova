# Educatips — panduan produksi (dibaca agent harian)

Channel YouTube Shorts **Educatips** (bahasa Inggris, penonton luar negeri; YouTube saja, tanpa TikTok, **tanpa Buffer** — pengguna upload manual).
Tagline: *The facts behind the world.* Gaya: maket 3D low-poly krem/emas, angka emas raksasa, label kotak navy, caption per kata dengan kotak emas yang berpindah mengikuti VO.

Niche (urut prioritas):
1. **Behind the scenes tempat/bangunan terkenal** — cara tempat terkenal beroperasi (angka logistik yang mengejutkan).
2. **Skala sejarah & keajaiban kuno** — piramida, Colosseum, Tembok Besar, dsb.
3. **How things work** — hanya kalau bisa dimodelkan dengan balok/silinder (bendungan, terowongan, lift, kanal). Hindari mesin rumit.

Alur harian (H-1, video dibuat hari ini untuk diunggah pengguna BESOK jam 04.30 WIB):
- 05.2x **Educatips – naskah harian** → `educatips/naskah/epNN-slug.md`
- 06.13 **Brainova VO harian** (skrip `tools/vo_harian.sh`, Gemini TTS suara **Sadaltager**) → `educatips/vo/epNN-slug.wav/.txt`
- 07.5x **Educatips – produksi harian** → `educatips/videos/epNN-slug.mp4` + kirim MP4 & metadata ke pengguna

Sesi produksi TIDAK boleh memanggil API Gemini (diblokir di environment ini).

## Format naskah (`educatips/naskah/epNN-slug.md`)

Header: `Channel: Educatips | Format: … | Jenis VO: educatips | Perkiraan durasi: … | Jumlah kata: …`
Bagian wajib: `## Naskah VO (utuh)` (teks bahasa Inggris yang dibacakan persis), `## Arahan suara` (bahasa Inggris), `## Scene` (tabel VO | visual | angka/label), `## Fakta & sumber`, `## Cek orisinalitas`, `## Metadata final`.
- 85–105 kata (VO ±35–45 dtk). Kalimat pertama = hook dengan angka/kejutan. 4–7 angka besar yang bisa jadi angka emas.
- Angka ditulis dengan digit dan koma ribuan ("24,348", "828 metres"); angka kecil boleh ditulis kata ("twelve").
- Kalimat terakhir persis: `Follow Educatips for the facts behind the world.` (tulis "Educatips" biasa; skrip VO otomatis mengirim "Edu-ka-tips" ke TTS supaya pelafalannya benar)
- Fakta: minimal 2 sumber kredibel per angka; tulis sumbernya. Hitungan sendiri (perbandingan) ditandai "hitungan sendiri".
- Metadata: Judul ≤60 karakter (bahasa Inggris), Deskripsi 1–2 kalimat + tagline + 3 hashtag, Kategori 27 (Education), Made for kids: tidak, Label AI: aktif, Jam tayang saran 04.30 WIB.

## Produksi satu episode

Semua perintah dari root repo.

1. **Timing kata**: `pip install --break-system-packages -q num2words` lalu
   `python3 educatips/engine/timing_en.py educatips/vo/epNN-slug.wav educatips/vo/epNN-slug.txt --out educatips/produksi/epNN/work`
   Cek daftar frasa: jumlah frasa ≈ jumlah segmen suara, tidak ada frasa yang jatuh di jeda yang salah.
2. **Tulis `educatips/produksi/epNN/episode.js`** (contoh lengkap: `educatips/produksi/ep01/episode.js`). Ikuti tabel `## Scene`.
   - `init(ctx)`: bangun semua objek sekali; simpan anchor waktu dengan `W.at('kata', n, setelah)` (awal kata ke-n yang cocok, mulai dari waktu `setelah`). Jangan menulis waktu detik secara manual.
   - `frame(t, ctx)`: per shot atur kamera (`cam.position`, `cam.lookAt`, `cam.fov`), visibilitas objek, angka `OV.num(t, t0, t1, nilai, LABEL)`, tag `OV.tag(t, t0, t1, 'TEKS')`, kartu penutup `OV.endcard(t, W.at('Follow'))` + `OV.hideCaptionsFrom(...)`.
   - `cuts()` daftar waktu pergantian shot (untuk whoosh), `duration()` = `W.end + 1.4`.
   - `keywords`: kata yang tetap berwarna emas setelah kotak lewat (angka otomatis emas). `sources`: teks sumber kecil di kartu penutup.
   - 6–9 shot; selang-seling wide / medium / close-up. Satu angka emas per shot, muncul tepat di kata angkanya, hilang sebelum cut.
   - Kamera: gerak pelan dengan `eio` (dolly, orbit, naik). **Tanpa guncangan**, tanpa lompat di tengah shot, kamera tidak boleh masuk ke dalam objek.
   - Skala: pilih skala tetap dan tulis di komentar (mis. 1 unit = 20 m). Bangunan dibuat dari balok/silinder ala maket; jangan logo/merek, jangan wajah orang nyata.
   - Komposisi layar 720×1280 (dirender 1.5×): angka emas di y≈200–330 px, tag di y≈505, caption di y≈905. Jaga objek utama tidak tertutup angka/caption; langit/latar polos di area angka paling bagus.
3. **Cek stills (WAJIB)**: `python3 educatips/engine/render.py educatips/produksi/epNN stills t1,t2,…` (tengah tiap shot + momen penting) lalu LIHAT `work/sheet.jpg`. Perbaiki: objek terpotong/tertutup angka, kamera di dalam objek, frame kosong/gelap, objek melayang, angka salah, anchor hilang (`ANCHOR_MISSING` di log). Ulangi sampai bersih.
4. **Render penuh** (2 proses paralel, ±10 menit):
   `python3 educatips/engine/render.py educatips/produksi/epNN frames --part 1/2 & python3 educatips/engine/render.py educatips/produksi/epNN frames --part 2/2 & wait`
   Terputus? ulangi dengan `RESUME=1`.
5. **Finishing**: `bash educatips/engine/finish.sh educatips/produksi/epNN educatips/vo/epNN-slug.wav educatips/videos/epNN-slug.mp4`
   (musik latar prosedural + whoosh di cut, VO penuh, −14 LUFS, 1080×1920 30 fps).
6. **Scan frame**: `python3 tools/semi3d/engine/scan_flicker.py educatips/produksi/epNN/frames educatips/produksi/epNN/work/flicker.jpg` lalu lihat sheet-nya; frame rusak sungguhan → perbaiki & render ulang frame itu (hapus file frame-nya, RESUME=1). Pergantian shot dan pop-in angka boleh.
   Cek durasi MP4 = durasi VO + ±1.4 dtk, tanpa frame hitam/beku, caption mengikuti suara.
7. **Push** ke main: MP4 (`educatips/videos/`, kecilkan kalau >50 MB) + `episode.js`, `work/words.json`, `work/phrases.json`, `work/meta.json`. Jangan push folder `frames/` dan `out/`.
8. **Laporan** ke pengguna (bahasa Indonesia): judul, siap diunggah besok jam 04.30 WIB, durasi, hasil cek stills & scan, lalu metadata siap salin (Title, Description, hashtag, kategori Education, made for kids: no, altered/synthetic content: yes). Kirim MP4-nya.

## API `engine/lib.js` (ringkas)

- Stage: `stage.setSky('desert'|'day'|'dusk'|'studio')`, `stage.setSun(arah, fokus, ukuran)` (arahkan cahaya ke sisi yang dilihat kamera!), `stage.setFog(near, far)`, `stage.cam`, `stage.scene`.
- Primitif: `L.box(w,h,d,warna,x,y,z)` (alas di y), `L.cyl(rt,rb,h,warna,x,y,z)`, `L.mat(warna,{roughness,metalness,emissive,opacity,map})`, `L.GOLD()`, `L.facadeTex()`.
- Builder `L.B`: `pyramid({half,height,layers})`, `setbackTower({height,core,wingW,tiers,spire})` (menara Y bertingkat), `tower({w,d,h})`, `city({inner,outer,count,maxH})`, `plaza`, `water`, `palm`, `person(warna,skala)`, `gondola(w,warna,skala)`, `pitch()` (lapangan bola 105×68 m pada skala 1u=20m), `measure(tinggi)` (garis ukur emas, `.userData.set(p,q)`), `band`.
- Easing: `L.eo`, `L.eio`, `L.eback`, `L.span(t,t0,t1)`, `L.lerpV`, `L.V(x,y,z)`, `L.rnd(seed)`, `L.fmt`.
- Overlay: `OV.num(t,t0,t1,'12'|{to,from,dur,prefix,suffix,fmt},LABEL,{top,size})`, `OV.tag(t,t0,t1,TEKS,top)`, `OV.endcard(t,t0)`, `OV.hideCaptionsFrom(t)`; caption per kata otomatis dari `words.json`.
