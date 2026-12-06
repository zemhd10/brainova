# Engine clay Kampungeri

Gaya **clay (plastisin)** untuk channel **Kampungeri** (horor lokal, 1 episode per hari). Tokoh dan set adalah model 3D sungguhan
(bukan kartu 2D seperti engine semi-3D Brainova): permukaan bergelombang + bekas jari (`clayBump`), cahaya lembut, bayangan halus, DOF miniatur, tanpa outline tinta.

## Pemain tetap (desain terkunci — jangan didesain ulang per episode)
Semua di `engine/cast.js` (`SPEC` + builder) dan pocong di `engine/clay.js`.

| Tokoh | Peran | Ciri terkunci |
|---|---|---|
| **Poci** | pocong, maskot | kain krem, ikatan kepala & kaki, "telinga" kain, wajah hijau pucat, mata ungu besar |
| **Kunti** | kuntilanak | rambut hitam panjang, gaun putih melayang, wajah pucat, bibir merah, lingkar mata ungu |
| **Gendu** | genderuwo | besar berbulu cokelat, mata merah, taring kecil, pemalu |
| **Ucil** | tuyul | kecil, botak, kulit hijau-abu, telinga runcing, celana kolor putih, koin emas |
| **Pak Wiryo** | ketua ronda | peci hitam, kumis, kaus putih, sarung kotak merah-kuning di leher, celana hijau |
| **Bu Ningsih** | pemilik warung | kerudung marun, daster hijau motif bunga kuning |
| **Bimo** | pemuda kampung | kupluk biru, jaket oranye, celana navy, sepatu putih, pegang HP |
| **Mbah Gombel** | wewe gombel | nenek jangkung bungkuk, rambut uban mengembang + sanggul miring, kebaya ungu tua, jarik batik cokelat, tangan panjang, satu gigi |
| **Banas** | banaspati | bola api oranye melayang, lidah api di kepala, tangan api kecil, pipi merah, memancarkan cahaya hangat |
| **Pepet** | babi ngepet | babi hitam gemuk berkaki empat, moncong merah muda, alis licik, kantong koin di punggung, ekor keriting |
| **Yaya** | kuyang | kepala melayang bersanggul (bunga merah, tusuk emas), anting emas, ekor cahaya hijau pucat (bukan organ) |
| **Jeje** | jenglot | mungil, kulit cokelat keriput, rambut hitam sampai tanah, dua taring kecil, kuku panjang |

Hantu tambahan (Mbah Gombel s.d. Jeje) ada di `engine/cast_hantu.js` (`makeHantu(api)`), ditambahkan 6 Des 2026. Lembar karakter: `kampungeri/branding/kampungeri-hantu-baru.jpg`.

Lembar karakter: `kampungeri/branding/kampungeri-pemain.jpg`. Avatar & banner channel juga di folder itu.

## Pakai
```js
import { makeCast } from './cast.js';
export const INK = 0;                       // clay: tanpa outline
export function update3d(api, f) {          // dipanggil main_clay.js tiap frame
  if (!C) { const K = makeCast(api);
    C = { poci: K.pocong({ expr: 'grin' }), wiryo: K.person('wiryo', { pose: 'sit', expr: 'sleep' }), gendu: K.gendu() };
    /* posisikan, rotation.y = Math.PI/2 kalau menghadap +x, lalu api.scene.add(...) */ }
  /* animasi per frame: ubah position/rotation/scale grup (lompat Poci, dsb.) */
}
```
- `K.person(nama, { pose: 'stand'|'sit', expr: 'smile'|'grin'|'sleep', L/R/arms: 'hang'|'lap'|'front'|'phone'|'up'|'reach'|'coin', look:[x,y], headTilt, headTurn })`
- Pose `stand`: kaki di y=0. Pose `sit`: pinggul di y=0 → taruh grup di tinggi kursi (bale pos ronda = 0.49).
- Ekspresi wajah dibangun saat grup dibuat: untuk ganti ekspresi, siapkan beberapa grup dan tukar `visible` (cache per ekspresi).
- Dunia: `world_ronda.js` (gang malam + pos ronda), `world_studio.js` (studio untuk lembar karakter/turnaround).

## Proyek & render
```bash
cd tools/semi3d/engine && npm pack three@0.160.0 && tar xzf three-0.160.0.tgz && cp package/build/three.module.js . && cd -   # sekali
bash tools/clay/engine/mkclay.sh ~/shorts/kg-ep01 world_ronda.js
cp tools/clay/examples/pemain/story.js ~/shorts/kg-ep01/story.js   # contoh, lalu tulis story episode
cd ~/shorts/kg-ep01 && ln -sfn <node_modules berisi playwright> node_modules
CHROME_PATH=/usr/bin/google-chrome SC=1 W=1080 H=1920 RESUME=1 node render.mjs frames "0-N"
```
±1–1,5 dtk/frame di 2 CPU (kira-kira 2× semi-3D) → 1 episode 60 dtk ≈ 30–45 menit dengan 2 proses paralel.
Audio, timing, caption, dan finishing sama seperti engine semi-3D (`tools/semi3d/engine`: timing.py, sfxlib.py, mix.py, finish.sh, scan_flicker.py).

## Aturan
- Tetap berlaku aturan anti-glitch Brainova: **tanpa guncangan kamera**, jalankan `scan_flicker.py` sebelum push.
- Gerak halus 30 fps (bukan stop-motion 12 fps yang patah-patah).
- Tidak ada tokoh dari film/IP lain; hantu digambarkan lucu, tidak sadis.

## Produksi otomatis (episode baru)
Episode harian memakai **sutradara otomatis**: `world_kampung.js` (pos ronda, gang, warung, rumah, beringin) + `marks.js` (titik, kamera wide, solids)
+ `director.js` (episode.js → shot, kamera berframing otomatis, aktor, prop, fx) + `check.mjs` (cek framing sebelum render) + `audio_ep.py` (musik & SFX dari sound.json).
Panduan lengkap: `kampungeri/PRODUKSI.md`. Contoh: `examples/director/`.

## Status (29 Nov 2026)
Tokoh & avatar/banner sudah jadi. Belum: set pos ronda versi clay penuh (sekarang masih tekstur lukis dengan bump clay), klip tes bergerak 10 dtk, dan rig animasi (jalan/lompat/bicara) untuk tiap tokoh.
