# Produksi harian Kampung Ngeri (clay) — panduan agent

Channel YouTube **Kampung Ngeri** — logo/banner bertuliskan "KAMPUNGERI" (biarkan, jangan diubah), tapi di VO, judul, dan deskripsi selalu ditulis dan diucapkan "Kampung Ngeri". (Buffer channelId `6b0c2db68541f09ecbe4654b`, organisasi "My organization" `6b04463c1dab9ea78526528c`).
Tayang **1 episode per hari**, tiap episode berdiri sendiri. **Video diproduksi H-1:** episode yang dibuat hari ini tayang BESOK (sejak 7 Des 2026: ep08 dibuat 7 Des untuk tayang 8 Des, ep09 dibuat 8 Des untuk 9 Des, dst.). Gaya: animasi **clay** (engine `tools/clay/`), VO Gemini TTS suara **Enceladus**.
Semua langkah di bawah dijalankan tanpa ditunggui: ambil keputusan paling masuk akal, catat di laporan, jangan berhenti untuk bertanya.

## Antrean
- Naskah: `kampungeri/naskah/epNN-judul.md` (header `Jenis VO: horor`, bagian `## Naskah VO (utuh)`, `## Scene`, `## Metadata final`).
- VO: `kampungeri/vo/epNN-judul.wav` + `.txt` (teks persis yang dibacakan). Dibuat tugas "Brainova VO harian" jam 06.13.
- Video: `kampungeri/videos/epNN-judul.mp4`. Episode yang diproduksi = nomor terkecil yang punya VO tapi belum punya video.
- File produksi per episode: `kampungeri/produksi/epNN/` (episode.js, sound.json, anchors.json, words.json).

## Dunia & pemain (jangan didesain ulang)
- Pemain (`tools/clay/engine/cast.js`): `poci` (pocong, maskot), `kunti`, `gendu` (genderuwo), `ucil` (tuyul), `wiryo` (Pak Wiryo, ketua ronda), `ningsih` (Bu Ningsih, warung), `bimo` (pemuda).
- Hantu tambahan (`tools/clay/engine/cast_hantu.js`, sejak 6 Des 2026): `gombel` (Mbah Gombel, wewe gombel), `banas` (Banas, banaspati), `pepet` (Pepet, babi ngepet), `yaya` (Yaya, kuyang), `jeje` (Jeje, jenglot).
  - Hanya pose berdiri/melayang (jangan pakai `pose: 'sit'` atau mark duduk). Ekspresi: smile | grin | shock | flat | sleep. Lengan hanya Mbah Gombel: `arms: 'up'` (mengangkat tangan); selain itu menjuntai. `hold` tidak berlaku.
  - Untuk `enter`/`exit`: Banas dan Yaya pakai `by: 'float'`, Pepet `walk` atau `run`, Mbah Gombel `walk`, Jeje `walk`/`run`.
  - Banas dan Yaya memancarkan cahaya sendiri (bagus untuk shot `light: 'dark'` atau `lampOff`). Pepet badannya panjang: pakai `side` supaya kepalanya terlihat, jangan dari belakang.
  - Sifat (usulan, boleh dikembangkan): Mbah Gombel galak tapi sayang anak, menyuruh anak yang main lewat magrib pulang; Banas pemalu, makin panik makin besar apinya, sering jadi lampu darurat; Pepet sok licik, selalu mengincar uang kas ronda dan selalu gagal; Yaya ramah dan kepo, kepalanya suka keliling kampung malam-malam; Jeje mengaku pusaka sakti, tukang pamer, minta "sesajen" jajanan warung.
- Lokasi (`world_kampung.js`), titik di `marks.js`:
  - **pos** — pos ronda: duduk `pos.bale1/2/3`, `pos.back1/2` (tokoh kecil di belakang), berdiri di depan bale `pos.front1..4`, `pos.kentongan`, melayang di belakang `pos.behind`.
  - **gang** — `gang.near`, `gang.mid`, `gang.far`, `gang.dark`, `gang.end` (jalur masuk/keluar).
  - **warung** — `warung.counter` (penjual), `warung.buyer`, `warung.buyer2`, bangku `warung.bench1/2`, `warung.road`.
  - **rumah** — `rumah.door`, `rumah.teras`, kursi `rumah.chair`, halaman `rumah.yard/yard2`. Pintu bisa dibuka: `world: { door: [0, 1] }`.
  - **beringin** — lapangan ujung gang: `beringin.front/left/right/under/approach`.
  - Objek untuk insert: `kentongan`, `sign_pos`, `board_rule`, `sign_warung`, `counter`, `door`, `tree`.
- Hanya pakai lokasi & pemain di atas. Butuh lokasi baru → tambahkan dulu ke `world_kampung.js` + `marks.js` (dengan SOLIDS & WIDES) dan uji dengan stills.

## Langkah produksi
```bash
R=/path/ke/repo   # clone zemhd10/brainova
cd $R/tools/semi3d/engine && [ -f three.module.js ] || (npm pack three@0.160.0 && tar xzf three-0.160.0.tgz && cp package/build/three.module.js .)
P=~/shorts/kg-epNN && bash $R/tools/clay/engine/mkclay.sh $P world_kampung.js && cd $P
mkdir -p node_modules && ln -sfn "$(npm root -g)/playwright" node_modules/playwright   # Playwright + Chromium (atau CHROME_PATH=/usr/bin/google-chrome)
cp $R/tools/clay/engine/story_ep.js story.js
cp $R/kampungeri/vo/epNN-*.wav voice.wav && cp $R/kampungeri/vo/epNN-*.txt work/script.txt
python3 $R/tools/semi3d/engine/timing.py voice.wav work/script.txt --out work           # words.json / phrases.json
# tulis work/anchors.json, episode.js, sound.json (lihat format di bawah)
python3 $R/tools/clay/engine/cues.py work/script.txt work/anchors.json work/words.json --dur $(ffprobe -v error -show_entries format=duration -of csv=p=0 voice.wav) > web/cues.js
node $R/tools/clay/engine/check.mjs .                                                     # WAJIB "OK" sebelum render
SC=0.5 W=540 H=960 node render.mjs stills "$(python3 -c "import json;print(','.join(map(str,json.load(open('work/check.json'))['stills'])))")"
# lihat stills (gabungkan jadi sheet), perbaiki episode.js kalau ada yang jelek, ulangi check
export SC=1 W=1080 H=1920 RESUME=1; N=$(grep -o 'TOTAL = [0-9]*' web/cues.js | grep -o '[0-9]*')
node render.mjs frames "0-$((N/2))" & node render.mjs frames "$((N/2+1))-$((N-1))" & wait
python3 $R/tools/clay/engine/audio_ep.py . && python3 $R/tools/semi3d/engine/mix.py voice.wav music.wav sfx.wav
ffmpeg -y -i mix_raw.wav -af "loudnorm=I=-14:TP=-1.5:LRA=7" -ar 48000 -ac 2 mix.wav
ffmpeg -y -framerate 30 -i frames/f%04d.jpg -i mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out/raw.mp4
python3 $R/tools/caption_brainova.py out/raw.mp4 work/words.json out/epNN-judul.mp4 --crf 20
python3 $R/tools/semi3d/engine/scan_flicker.py frames flicker.jpg    # lihat sheet; frame rusak → hapus, render ulang dengan RESUME=1
```
Render ±1,2 dtk/frame per proses (2 proses paralel) → episode 60 dtk ≈ 30–40 menit.

## Format episode.js
```js
export const EP = { title: 'Kentongan Tiga Kali', shots: [
  { at: 's1', loc: 'pos', light: 'night', cam: { type: 'insert', on: 'kentongan' }, world: { kentongan: [] },
    cast: { bimo: { at: 'pos.bale2', pose: 'sit', expr: 'flat', hold: 'phone' }, wiryo: { at: 'pos.bale1', pose: 'sit', expr: 'sleep' } },
    fx: [{ type: 'zzz', on: 'wiryo' }] },
  { at: 's2', loc: 'pos', cam: { type: 'wide' } },                                   // tanpa cast → mewarisi cast shot sebelumnya
  { at: 's3', loc: 'pos', cam: { type: 'cu', on: 'bimo', move: 'push' }, inherit: true, cast: { bimo: { at: 'pos.bale2', pose: 'sit', expr: 'shock' } } },
  { at: 's4', loc: 'gang', light: 'dark', cam: { type: 'medium', on: 'poci' },
    cast: { poci: { at: 'gang.mid', expr: 'grin', enter: { from: 'gang.dark', by: 'hop', hops: 5, until: 's5' } } } },
  { at: 's5', loc: 'pos', cam: { type: 'two', on: ['bimo', 'poci'] }, inherit: true, cast: { poci: { at: 'pos.front2' } },
    fx: [{ type: 'pop', text: '!', at: 's5', near: 'bimo', size: 500 }] },
] };
```
- **at**: nama cue dari anchors.json (atau nomor frame). Shot berlaku sampai shot berikutnya.
- **loc**: pos | gang | warung | rumah | beringin (menentukan shot wide). **light**: night | dark | dusk | day.
- **cam.type**: `wide` / `est` (preset lokasi; est = turun dari atas), `cu`, `mcu`, `medium`, `full` (pada `on`), `two` (`on: [a, b]`),
  `pov` (`from`, `on`; `from` disembunyikan), `over` (dari belakang bahu `from` ke `on`), `insert` (`on`: objek), `free` (`pos`, `look`, `fov`).
  Opsi: `side: 'left'|'right'|'front'`, `move: 'creep'|'push'|'pull'|'static'|'crane'`, `loose: 1.2` (lebih longgar), `fov`.
- **cast.nama**: `at` (mark atau [x,y,z]), `ry` (opsional), `pose: 'stand'|'sit'` (sit hanya di mark duduk), `expr: smile|grin|shock|flat|sleep`,
  lengan `L`/`R`/`arms`: hang | front | reach | up | phone | lap | carry | belly | book | hit, `look: [x, y]`, `headTurn`, `headTilt`, `scale`,
  `hold`: phone | book | gorengan | stick | rantang (gendu), `enter: { from, by: walk|run|hop|float, until | dur }`, `exit: { to, by, start | dur }`,
  `act: [{ type: 'turn', at, to: 'cam'|mark }, { type: 'hit', at: [cue…] }, { type: 'tilt', at, deg }, { type: 'jump', at }]`.
  `null` menghapus tokoh dari cast warisan.
- **props**: `[{ id: 'rantang'|'rantang_open'|'gorengan'|'book'|'book_open'|'phone'|'stick'|'sign', at, ry, names: [...], lines: [...], fall: { at, from } }]`.
- **fx**: `pop` (text, at, near, color, size, dy, scale, dur), `zzz` (on), `steam` (on: id prop).
- **world**: `lampOff: [0, 5]` (lampu gang padam bertahap), `kentongan: [cue…]` (ayunan), `door: [0, 1]`, `hut`, `warung`, `rumah`, `field` (0–1), `flicker: cue`.
- Kamera dihitung otomatis dari posisi kepala tokoh dan diuji terhadap tembok/benda/garis pandang; `check.mjs` menolak kamera di dalam benda,
  subjek terpotong/tertutup, dan tulisan papan yang terpotong tepi frame. Kalau check gagal: ganti `side`, `type`, `loose`, atau mark tokoh.

## Aturan visual
- Tanpa guncangan kamera; gerak pelan. Variasikan ukuran shot (wide → cu → two → insert → reaksi). Satu shot per kalimat VO kira-kira.
- Hook visual di frame 0. Shot terakhir: semua tokoh hadir/menoleh ke kamera saat CTA.
- Tulisan papan (POS RONDA, WARUNG BU NINGSIH, papan aturan) harus utuh atau tidak terlihat sama sekali.
- Caption: **gaya Brainova persis** — `python3 $R/tools/caption_brainova.py` (v2 anti-kedip, karaoke kuning #FFE81A, font **Luckiest Guy** putih outline hitam tebal, 2–3 kata, KAPITAL, ±78% tinggi layar). Font ikut repo di `tools/fonts/`; skrip berhenti dengan ERROR kalau font tidak ketemu — jangan pakai `--allow-fallback`, jangan ganti font. (ep02–ep07 sempat tampil dengan font cadangan tipis karena font tidak terpasang.)
- Setelah caption: ambil 3 frame dari video jadi dan 1 frame dari video Brainova terbaru di `videos/`, gabung jadi satu sheet, dan pastikan tampilan caption sama (font tebal, outline tebal, ukuran & posisi sama). Simpan `work/words.json` ke `kampungeri/produksi/epNN/`.
- Penutup VO baku: "Follow Kampung Ngeri, besok ada cerita baru."

## Buffer (draft saja)
YouTube "Kampung Ngeri": `metadata.youtube` = { type: short, title (dari Metadata final), categoryId: "1", madeForKids: false, isAiGenerated: true },
text = deskripsi. Video lewat link raw GitHub dengan commit SHA. `saveToDraft: true` — jangan publish/jadwalkan. Draft ini untuk tayang **besok**; pengguna yang mempublikasikannya.
