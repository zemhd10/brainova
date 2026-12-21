# ep22 — Bisikan dari Balik Beringin

Diproduksi 21 Des 2026 (tugas produksi harian, tayang 22 Des 2026). check.mjs OK, scan_flicker 1 frame (630 = kedipan senter HP, disengaja), tanpa frame hitam/beku (freezedetect/blackdetect bersih), caption Luckiest Guy (dicek berdampingan dengan video Brainova "banjir-tetes-tebu-boston" 22 Des), durasi 64,93 dtk = VO (64,94), −14,3 LUFS.
Timing: words.json dari timing.py; kalimat 1, 13–19 dtk, 31–40 dtk, dan 50–59 dtk dibetulkan manual lewat spektrogram (bisikan "Tolong…" 16,3 dan 31,1; "lepaskan…" 32,2; "Pak Wiryo menoleh" 34,3; "Ternyata" 36,0; "Pak Wiryooo" 53,6; "Malam ini" 57,0). VO tidak diubah.
Engine (opsi baru per shot; desain bawaan tidak berubah):
- `torch: true | { flicker: [cue…], off: cue }`: HP di tangan (lengan `phone`) jadi senter yang bisa berkedip/mati.
- `hold: 'stick_low'` (pemukul dijinjing rendah, tidak menutupi wajah) dan `hold: 'garuk'` + `garuk: { period, amp }` (lengan kanan mengayun di poros bahu).
- Lengan `hidung` (menutup hidung), ekspresi Poci `memelas`, act `sway` (bergoyang kiri-kanan), fx `mist` (kabut tipis).
- clay.js: perbaikan bug wajah Poci belang (kain bodi menembus wajah); berlaku untuk semua episode berikutnya.
- audio_ep.py: SFX `garuk`, `dengung`, `daun`, dan `duck` (musik & SFX diturunkan saat VO berbisik).
Penyesuaian dari tabel Scene:
- Kain putih = Poci membelakangi kamera, sebagian tertutup batang; siluet scene 9–11 = Poci `shade` membelakangi kamera, skala 0,98.
- Ikon tali diganti pop "TANGAN: TERIKAT"; keringat dan bibir gemetar tidak ada di engine.
- Scene 17 disisipi satu shot Poci mengintip dari balik beringin ("dari balik beringin terdengar").
