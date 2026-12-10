# ep11 — Babi Hitam Menggesek Dinding

Diproduksi 10 Des 2026 untuk tayang 11 Des 2026 (debut Pepet sebagai hantu utama). check.mjs OK, scan_flicker 1 frame (f258 = kedipan lampu yang disengaja di scene 3), tanpa frame hitam/beku, caption Luckiest Guy (gaya Brainova), durasi 50,8 dtk = VO, −13,8 LUFS.
Tata letak: Pepet menggesek dinding teras di sisi z<-25 (sisi kursi), karena daun pintu yang terbuka (sisi z=-24.55) menutupi kamera dari arah sebaliknya.
Engine (baru, dipakai ep ini):
- director.js: `act: [{ type: 'rub', at, until, amp, period, tilt }]` — maju-mundur pelan sepanjang arah hadap (menggesek dinding); opsi tokoh `redEyes: true` (Pepet).
- cast_hantu.js: `pepet({ redEyes: true })` — pupil merah menyala + cahaya merah kecil; bawaan tetap pupil hitam (desain tidak berubah).
- audio_ep.py: sfx `scrape` (bunyi "sret" gesekan).
Catatan pop teks: kartu pop berjangkar di bawah; pusat teks ≈ y + 1,1 × scale. Teks panjang perlu `size` kecil (≈ 110–160) supaya tidak terpotong tepi kartu.
