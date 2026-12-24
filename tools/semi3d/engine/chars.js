// Semi-3D cartoon characters drawn on a 600x1000 card (feet ~y=965). Soft gradient shading, ball shoulders,
// big head, big glossy eyes, blush. Locked designs live in CAST (story files reuse them).
const OL = '#2a2030';
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = (c) => Math.max(0, Math.min(255, Math.round(k >= 0 ? c + (255 - c) * k : c * (1 + k))));
  return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1); };
const R = (a) => a * Math.PI / 180;

export const CAST = {
  raka:  { skin: '#fbe6d6', hair: 'spiky', hairCol: '#232633', top: 'jacket', col: '#8b929c', inner: '#d6322f', pads: '#a9b0b9', pants: '#2f3a55', shoes: '#f2f2f2', sole: '#c33', tag: true },
  dimas: { skin: '#f6dcc4', hair: 'curly', hairCol: '#5a3a22', top: 'tee', col: '#3f9a63', pads: '#e9f3ec', pants: '#b39a6a', shoes: '#6b4a32', glasses: true },
  briggs:{ skin: '#f7e0cc', hair: 'captain', hairCol: '#6b5038', top: 'coat', col: '#253a66', pads: '#d9b24a', pants: '#253048', shoes: '#2a2220', beard: '#7a5a3e' },
  sarah: { skin: '#fbe6d6', hair: 'bun', hairCol: '#4a2f22', top: 'dress', col: '#8d4a6a', pads: '#f0d9e2', pants: '#8d4a6a', shoes: '#3a2a2a' },
  sophia:{ skin: '#fde9da', hair: 'pigtail', hairCol: '#a06a3a', top: 'dress', col: '#e7b84a', pads: '#fff3cf', pants: '#e7b84a', shoes: '#c0503a' },
  sailor:{ skin: '#f3d6bd', hair: 'beanie', hairCol: '#b8322f', top: 'stripe', col: '#f4f1ea', col2: '#2d4a8a', pads: '#dfe7f5', pants: '#3e4a5e', shoes: '#3a2a22' },
  sailor2:{ skin: '#d9ad86', hair: 'beanie', hairCol: '#3d6b48', top: 'stripe', col: '#f4f1ea', col2: '#9a3a32', pads: '#f2e1dc', pants: '#5a4a3a', shoes: '#3a2a22', beard: '#3a2a1e' },
  guide: { skin: '#a9714b', hair: 'short', hairCol: '#1e1a1a', top: 'tee', col: '#d27a2c', pads: '#f6dfc9', pants: '#5e5a3a', shoes: '#3a2a22' },
  // series "Bayanganku Telat" (1 Des 2026) — LOCKED
  laras: { skin: '#f8dcc6', hair: 'ponytail', hairCol: '#2a1d18', top: 'tee', col: '#f4c430', pads: '#fff2bf', pants: '#3b4f86', shoes: '#ffffff', sole: '#e0603a' },
  haikal:{ skin: '#e6bf9c', hair: 'short', hairCol: '#1c1818', top: 'hoodie', col: '#8f949c', pads: '#b9bec6', pants: '#3e4450', shoes: '#33333d', glasses: true },
  mama:  { skin: '#f1cfb2', hair: 'bun', hairCol: '#352620', top: 'dress', col: '#c4603f', pads: '#f3d6c8', pants: '#c4603f', shoes: '#6a3a2a', apron: '#f4efe4' },
  // Perang Emu / Jari keriput (1 Des 2026)
  meredith:{ skin: '#f1d2b8', hair: 'slouch', hairCol: '#6b5a3a', top: 'army', col: '#9a8a56', pads: '#b5a670', pants: '#6e6442', shoes: '#3a2a1a', mous: '#6a4a2e' },
  gunner:{ skin: '#e8c4a2', hair: 'slouch', hairCol: '#6b5a3a', top: 'army', col: '#8f8250', pads: '#aa9c66', pants: '#6a6040', shoes: '#3a2a1a' },
  farmer:{ skin: '#efc9a8', hair: 'hat', hairCol: '#c9a86a', top: 'vest', col: '#5e7a9a', inner: '#efe6d2', pads: '#9ab0c8', pants: '#6a5236', shoes: '#4a3424' },
  doc:   { skin: '#d9a982', hair: 'bun', hairCol: '#2a1e1a', top: 'labcoat', col: '#f6f7f9', inner: '#4f8fc0', pads: '#ffffff', pants: '#3e4a5e', shoes: '#2e2e36', glasses: true },
  bima:  { skin: '#f3d2b4', hair: 'curly', hairCol: '#2a1d18', top: 'tee', col: '#3fa6c9', pads: '#e0f4fa', pants: '#2f3a55', shoes: '#f2f2f2', sole: '#3fa6c9' },
  photog:{ skin: '#f3d6bd', hair: 'hat', hairCol: '#c9b07a', top: 'vest', col: '#7f8a5a', inner: '#e9e4d6', pads: '#b9c294', pants: '#6a5a44', shoes: '#4a3a2a' },
  // series "Panggilan Jam Empat S2" (2 Des 2026) — LOCKED for part 1-2
  galih: { skin: '#f0cfae', hair: 'spiky', hairCol: '#1c1818', top: 'jacket', col: '#2e3240', inner: '#f4f4f4', pads: '#4a5064', pants: '#6f7480', shoes: '#22222a', sole: '#ffd23a', tag: true },
  tegar: { skin: '#dcb08a', hair: 'short', hairCol: '#231a16', top: 'tee', col: '#f4f4f2', pads: '#ffffff', pants: '#6f7480', shoes: '#2a2a2a' },
  nadia: { skin: '#f6d8c0', hair: 'ponytail', hairCol: '#3a2418', top: 'hoodie', col: '#6b4fa8', pads: '#9a86c8', pants: '#6f7480', shoes: '#f2f2f2', sole: '#6b4fa8' },
  // series "Patok yang Pulang" (2 Des 2026) — LOCKED for part 1-2
  wulan: { skin: '#f3d0b0', hair: 'pigtail', hairCol: '#2a1d18', top: 'tee', col: '#e8607a', pads: '#ffd6de', pants: '#3e6f8a', shoes: '#f4e6c8', sole: '#e8607a' },
  kakek: { skin: '#d8a982', hair: 'peci', hairCol: '#cfcfcf', top: 'vest', col: '#7a5a3a', inner: '#efe6d2', pads: '#a8865e', pants: '#4a3a5a', shoes: '#3a2a22', mous: '#e8e8e8' },
  mbahsum:{ skin: '#d9ab86', hair: 'bun', hairCol: '#bdbdbd', top: 'dress', col: '#8a5a7a', pads: '#c9a0b8', pants: '#8a5a7a', shoes: '#4a3424', apron: '#6a4a3a' },
  // series "Jaring Bapak" (3 Des 2026) — LOCKED for part 1-2
  fajri: { skin: '#c8905e', hair: 'short', hairCol: '#1a1414', top: 'tee', col: '#e3c766', pads: '#f4e3a6', pants: '#3a64a8', shorts: true, shoes: '#2f86d8', sole: '#9aa0a8' },
  darsa: { skin: '#b97e52', hair: 'caping', hairCol: '#1e1816', top: 'long', col: '#8a8f96', pads: '#a9aeb5', pants: '#b97e52', sarung: '#4a5a8a', shoes: '#3a2a22', mous: '#2a2020' },
  // series "Magnet Kamar Tujuh" (3 Des 2026) — LOCKED for part 1-2
  sekar: { skin: '#f3d2b4', hair: 'lowtail', hairCol: '#2a1d18', top: 'jacket', col: '#c0562e', inner: '#f4efe4', pads: '#d9805a', pants: '#d8c6a0', shoes: '#6a4a32' },
  ningsih:{ skin: '#e2b994', hair: 'kerudung', hairCol: '#e3d3b0', top: 'dress', col: '#6b3f8a', pads: '#9a72b8', pants: '#6b3f8a', shoes: '#5a3a2a', batik: '#e8c86a' },
  tari:  { skin: '#f6d8c0', hair: 'bun', hairCol: '#3a2418', top: 'tee', col: '#8fd9bf', pads: '#d6f5ea', pants: '#6f7480', shoes: '#f4d6e0' },
  ibuk:  { skin: '#d9ab86', hair: 'kerudung', hairCol: '#8a5a3a', top: 'dress', col: '#b8866a', pads: '#d8b49a', pants: '#b8866a', shoes: '#4a3424' },
  // Paus 52 Hertz (3 Des 2026)
  navy:  { skin: '#e8c4a2', hair: 'short', hairCol: '#3a2a1e', top: 'long', col: '#2a3f6a', pads: '#4a5f8a', pants: '#1e2a44', shoes: '#1a1a22', phones: true },
  // series "Buku Ronda" (7 Des 2026) — LOCKED for part 1-2
  arka:  { skin: '#c99064', hair: 'spiky', hairCol: '#1e1816', top: 'jacket', col: '#3e5a3c', inner: '#9a9fa6', pads: '#56744f', pants: '#4a4f5a', shoes: '#2f6fd0', sole: '#1e4fa0', strap: '#6a4a2e', logo: true },
  bapak: { skin: '#b98258', hair: 'peci', hairCol: '#9a9a9a', top: 'tee', col: '#f2f0ea', pads: '#ffffff', pants: '#5a4a3a', shoes: '#3a2a22', mous: '#cfcfcf', sash: '#8a5a34' },
  seno:  { skin: '#c48a5c', hair: 'beanie', hairCol: '#3a3a44', top: 'tee', col: '#d23a32', col2: '#ffffff', pads: '#ff8a7a', pants: '#3a3e48', shoes: '#2a2a2a', wide: true },
  ikut:  { skin: '#8a8a90', hair: 'spiky', hairCol: '#2a2a30', top: 'jacket', col: '#2e4430', inner: '#6a6e74', pads: '#3e5a3c', pants: '#3a3e46', shoes: '#2f5aa0', faceless: true },
  laila: { skin: '#c99064', hair: 'ponytail', hairCol: '#1e1816', top: 'dress', col: '#f2c84a', pads: '#fff0b8', pants: '#f2c84a', shoes: '#f08aa8', batik: '#ffffff' },
  // series "Pinjaman Laut" (7 Des 2026) — LOCKED for part 1-2
  fadil: { skin: '#e2b48c', hair: 'short', hairCol: '#1c1818', top: 'tee', col: '#8cc4e8', pads: '#cfe8f8', pants: '#d8c8a0', shoes: '#f4f4f4', sole: '#b8b8b8', glasses: true },
  sinta: { skin: '#e8bf9a', hair: 'kerudung', hairCol: '#b4482e', top: 'long', col: '#d8a531', pads: '#ecc45a', pants: '#26262c', shoes: '#3a2a22', strap: '#7a4a28', bangle: true },
  lukas: { skin: '#8a5a3a', hair: 'short', hairCol: '#e8e8e8', top: 'long', col: '#3a4a6a', pads: '#56668a', pants: '#2e3a54', shoes: '#1e1e22', nametag: 'LUKAS' },
  nenek: { skin: '#b98a66', hair: 'kerudung', hairCol: '#9a9aa0', top: 'dress', col: '#7a5a3e', pads: '#a8865e', pants: '#7a5a3e', shoes: '#4a3424' },
  petugas:{ skin: '#c48a5c', hair: 'short', hairCol: '#1a1414', top: 'vest', col: '#f07a1e', inner: '#e8e8ec', pads: '#ffb070', pants: '#2e3440', shoes: '#22222a' },
  pen1:  { skin: '#e2b48c', hair: 'short', hairCol: '#2a1d18', top: 'hoodie', col: '#5a6a8a', pads: '#8a9ab8', pants: '#3a3e48', shoes: '#f2f2f2' },
  pen2:  { skin: '#d9ab86', hair: 'kerudung', hairCol: '#4a7a6a', top: 'long', col: '#c8d8d0', pads: '#e8f0ec', pants: '#3a3e48', shoes: '#4a3424' },
  pen3:  { skin: '#b98258', hair: 'hat', hairCol: '#6a6a72', top: 'jacket', col: '#7a4a3a', inner: '#e8e2d4', pads: '#9a6a5a', pants: '#4a4a52', shoes: '#2a2a2a', mous: '#2a2020' },
  // series "Antrean Nol" (8 Des 2026) — LOCKED for part 1-2
  yoga:  { skin: '#e2b48c', hair: 'curly', hairCol: '#1e1816', top: 'hoodie', col: '#4a4e58', pads: '#6a6e78', pants: '#1e1f26', shoes: '#2f86d8', sole: '#1e5aa8' },
  mamay: { skin: '#e8bf9a', hair: 'bun', hairCol: '#8a8480', top: 'dress', col: '#6b3f8a', pads: '#9a72b8', pants: '#6b3f8a', shoes: '#5a3a2a', batik: '#e8c86a' },
  rukmini:{ skin: '#d9ab86', hair: 'bun', hairCol: '#2a1d18', top: 'jacket', col: '#24305a', inner: '#f6f7f9', pads: '#3a4878', pants: '#eef0f3', shoes: '#f4f4f4', sole: '#c8c8d0', nametag: 'RUKMINI' },
  // series "Mesin Nomor Empat" (8 Des 2026) — LOCKED for part 1-2
  iqbal: { skin: '#e8bf9a', hair: 'short', hairCol: '#1a1414', top: 'tee', col: '#f6f6f2', pads: '#ffffff', pants: '#4a6fa8', shorts: true, shoes: '#22222a', sole: '#555555' },
  ratih: { skin: '#f3d2b4', hair: 'ponytail', hairCol: '#1a1414', top: 'stripe', col: '#f4f1ea', col2: '#2d5fa8', pads: '#dfe7f5', pants: '#1e1e24', shoes: '#6a4a32', glasses: true, strap: '#7a4a28' },
  // series "Lampu Merah Kemuning" (9 Des 2026) — LOCKED for part 1-2
  farel: { skin: '#d9a77c', hair: 'helmet', hairCol: '#2fb34a', top: 'jacket', col: '#2fb34a', inner: '#1e1f26', pads: '#5ccf6e', pants: '#2a2e3a', shoes: '#22222a', sole: '#e8e8e8', logo: true },
  ozi:   { skin: '#e2b48c', hair: 'short', hairCol: '#1a1414', top: 'tee', col: '#d8302a', pads: '#ff7a6a', pants: '#f2f2f2', shorts: true, shoes: '#2f2f38', sole: '#d8302a', num: '10' },
  jeki:  { skin: '#b98258', hair: 'short', hairCol: '#9a9a9a', top: 'jacket', col: '#2c5a3c', inner: '#efe8d8', pads: '#3e7a52', pants: '#4a4a52', shoes: '#3a2a22', mous: '#e0e0e0' },
  hantu: { skin: '#c4ccd2', hair: 'helmet', hairCol: '#7fa48a', top: 'jacket', col: '#86a890', inner: '#4a5058', pads: '#9cbaa4', pants: '#4a505c', shoes: '#3a3e46', logo: true },
  zg1:   { skin: '#c8ced4', hair: 'short', hairCol: '#2a2a30', top: 'long', col: '#8a94a8', pads: '#a8b0c0', pants: '#3a3e48', shoes: '#2a2a30' },
  zg2:   { skin: '#ccd0d4', hair: 'kerudung', hairCol: '#7a8a9a', top: 'long', col: '#6a7a8a', pads: '#8a9aa8', pants: '#3a3e48', shoes: '#3a3a40' },
  zg3:   { skin: '#c4cad0', hair: 'spiky', hairCol: '#2a2a30', top: 'tee', col: '#e8ecf0', pads: '#ffffff', pants: '#5a6270', shoes: '#2a2a30' },
  zg4:   { skin: '#c8ccd2', hair: 'beanie', hairCol: '#4a5a6a', top: 'jacket', col: '#5a6474', inner: '#9aa4b0', pads: '#6a7484', pants: '#3a3e48', shoes: '#2a2a30' },
  zg5:   { skin: '#cacfd4', hair: 'ponytail', hairCol: '#2a2a30', top: 'dress', col: '#8a8aa0', pads: '#a8a8bc', pants: '#8a8aa0', shoes: '#3a3a44' },
  kantor:{ skin: '#c8ccd2', hair: 'short', hairCol: '#3a3a40', top: 'long', col: '#e4ecf6', pads: '#f4f8fc', pants: '#2e3440', shoes: '#1e1e24', tie: '#3a4a7a' },
  // series "Driver Menuju Lokasi Anda" (11 Des 2026) — LOCKED for part 1-2
  kirana:{ skin: '#f3d2b4', hair: 'long', hairCol: '#16131a', top: 'tee', col: '#d6d9df', pads: '#eceef2', pants: '#1f2c55', pstripe: '#f4f4f8', shoes: '#f6f6f8', sole: '#dcdce2' },
  driver:{ skin: '#c99064', hair: 'fullface', hairCol: '#1f6a3a', top: 'jacket', col: '#1f5a34', inner: '#2a2e36', pads: '#2a6e44', pants: '#2a2e3a', shoes: '#22222a', refl: '#c4cad2' },
  drvface:{ skin: '#c99064', hair: 'short', hairCol: '#1a1414', top: 'jacket', col: '#1f5a34', inner: '#2a2e36', pads: '#2a6e44', pants: '#2a2e3a', shoes: '#22222a', refl: '#c4cad2', mous: '#2a2020' },
  // Suara di Rekaman (11 Des 2026)
  dafa:  { skin: '#e2b48c', hair: 'short', hairCol: '#1a1414', top: 'tee', col: '#f08a3a', pads: '#ffc890', pants: '#3a4a6a', shoes: '#f2f2f2', sole: '#f08a3a' },
  teman1:{ skin: '#f3d2b4', hair: 'ponytail', hairCol: '#3a2418', top: 'hoodie', col: '#5aa8d8', pads: '#9ad0f0', pants: '#3a3e48', shoes: '#f2f2f2' },
  teman2:{ skin: '#c48a5c', hair: 'curly', hairCol: '#1e1816', top: 'tee', col: '#7ac85a', pads: '#c0eea8', pants: '#5a5048', shoes: '#2a2a2a' },
  tht:   { skin: '#d9ab86', hair: 'kerudung', hairCol: '#3a7a8a', top: 'labcoat', col: '#f6f7f9', inner: '#3a8a9a', pads: '#ffffff', pants: '#3a3e48', shoes: '#2e2e36' },
  drvbaru:{ skin: '#e2b48c', hair: 'curly', hairCol: '#1e1816', top: 'jacket', col: '#34c050', inner: '#f2f2f2', pads: '#62d878', pants: '#3a4a6a', shoes: '#f2f2f2', sole: '#34c050', logo: true },
  // series "Jangan Matikan Komputer Anda" (10 Des 2026) — LOCKED for part 1-2
  gendis:{ skin: '#f3d2b4', hair: 'bun', hairCol: '#2a1d18', top: 'flannel', col: '#2f5a3a', inner: '#f6f6f2', pads: '#3e7050', pants: '#3b5a8a', shoes: '#f4f4f4', sole: '#c8c8d0', glasses: true, lanyard: '#2f6fd0', bag: '#8a8e96' },
  harun: { skin: '#c99064', hair: 'satpam', hairCol: '#b8b8b8', top: 'long', col: '#f4f4f2', pads: '#24305a', pants: '#24305a', shoes: '#1e1e22', mous: '#4a4040', nametag: 'HARUN', ht: true },
  // Kretek jari (10 Des 2026): generic old doctor illustration (not a portrait)
  unger: { skin: '#f1d2b8', hair: 'short', hairCol: '#e4e4e4', top: 'labcoat', col: '#f6f7f9', inner: '#6a7ab0', pads: '#ffffff', pants: '#4a4a52', shoes: '#2e2e36', glasses: true },
  peneliti:{ skin: '#e2b48c', hair: 'short', hairCol: '#2a1d18', top: 'labcoat', col: '#f6f7f9', inner: '#3a8a7a', pads: '#ffffff', pants: '#3a3e48', shoes: '#2e2e36' },
  // Bau Hujan (9 Des 2026)
  pnl1:  { skin: '#f3d6bd', hair: 'bun', hairCol: '#6a4a32', top: 'labcoat', col: '#f6f7f9', inner: '#a85a4a', pads: '#ffffff', pants: '#5a5048', shoes: '#3a2a22', glasses: true },
  pnl2:  { skin: '#f1d2b8', hair: 'short', hairCol: '#8a6a4a', top: 'labcoat', col: '#f6f7f9', inner: '#4a6a8a', pads: '#ffffff', pants: '#4a4a52', shoes: '#2e2e36', mous: '#8a6a4a' },
  attar: { skin: '#a8714a', hair: 'short', hairCol: '#1a1414', top: 'long', col: '#f2ead8', pads: '#fff8e8', pants: '#f2ead8', shoes: '#6a4a2a', mous: '#2a2020' },
  // series "Hapus Objek" (12 Des 2026) — LOCKED for part 1-2
  intan: { skin: '#f3d2b4', hair: 'halfup', hairCol: '#4a2c1c', top: 'hoodie', col: '#b9532e', pads: '#d9805a', pants: '#8a8e96', pstripe: '#e4e6ea', shoes: '#2f7fd8', sole: '#1e5aa8', glasses: true },
  lusi:  { skin: '#efc9a8', hair: 'bob', hairCol: '#141216', top: 'tee', col: '#22222a', pads: '#44444e', pants: '#3a3e48', shoes: '#f2f2f2', moon: '#f6f6f0' },
  // Darah Tidak Pernah Biru (12 Des 2026)
  rio:   { skin: '#e2b48c', hair: 'curly', hairCol: '#2a1d18', top: 'tee', col: '#f4c430', pads: '#fff2bf', pants: '#3b4f86', shoes: '#f2f2f2', sole: '#e0603a' },
  ningrat:{ skin: '#fbf1ea', hair: 'short', hairCol: '#3a2a1e', top: 'coat', col: '#5a2a4a', pads: '#7a4a6a', pants: '#3a2238', shoes: '#2a1e1e', beard: '#3a2a1e', ruff: '#ffffff' },
  // The Buzzer (7 Des 2026)
  // Series "Saldo Bohong" (13 Des 2026, LOCKED part 1-2)
  arum:  { skin: '#f3d2b4', hair: 'lowpony', hairCol: '#17131a', top: 'long', col: '#9cb59a', pads: '#b9cdb7', pants: '#dccdab', shoes: '#6a4a32', collar: true, watch: '#7a4a28' },
  arumP: { skin: '#f3d2b4', hair: 'lowpony', hairCol: '#17131a', top: 'long', col: '#1f2a5a', pads: '#33427a', pants: '#1f2a5a', shoes: '#e8e4f0', stars: '#f4c430' },
  ibuA:  { skin: '#e2b48c', hair: 'kerudung', hairCol: '#7a2032', top: 'cardigan', col: '#8e9298', inner: '#ece6da', pads: '#a8acb2', pants: '#3a3e48', shoes: '#3a2a22', strap: '#1e1e22' },
  nenekA:{ skin: '#d9ab86', hair: 'bun', hairCol: '#ececec', top: 'dress', col: '#6b3f8a', pads: '#9a72b8', pants: '#6b3f8a', shoes: '#5a3a2a', batik: '#e8c86a', glasses: true, gcord: '#c8a040' },
  nenekR:{ skin: '#d9ab86', hair: 'bun', hairCol: '#ececec', top: 'dress', col: '#a8d0ea', pads: '#c8e4f4', pants: '#a8d0ea', shoes: '#5a3a2a', glasses: true, gcord: '#c8a040' },
  // fakta "Cukur" (13 Des 2026)
  cukur: { skin: '#e2b48c', hair: 'short', hairCol: '#1a1414', top: 'tee', col: '#3fa66a', pads: '#8fd9a8', pants: '#3a4a6a', shoes: '#f2f2f2', sole: '#3fa66a' },
  // ARKA — pemandu tetap Brainova (desain TERKUNCI 14 Des 2026, sumber: tokoh/arka.md). Jangan diubah.
  arkabv:{ skin: '#c68a5e', hair: 'wavy', hairCol: '#2b1e16', top: 'hoodie', col: '#e0703a', pads: '#ec8a56', pants: '#3e4450', shoes: '#ffffff', sole: '#2bb3a3',
           strings: '#efe2c4', qlogo: '#efe2c4', pack: '#2bb3a3', cargo: true, mole: true, thickBrow: true },
  pendengar: { skin: '#e2b48c', hair: 'short', hairCol: '#2a1d18', top: 'hoodie', col: '#2f6a6a', pads: '#5a9a9a', pants: '#3a3e48', shoes: '#f2f2f2', phones: true },
  watkins:{ skin: '#f1d2b8', hair: 'short', hairCol: '#d8d8d8', top: 'labcoat', col: '#f6f7f9', inner: '#6a8a5a', pads: '#ffffff', pants: '#4a4a52', shoes: '#2e2e36', glasses: true, mous: '#d0d0d0' },
  // uji Semmelweis (15 Des 2026): figur generik Wina 1846, bukan wajah asli tokoh sejarah
  semmel:{ skin: '#f3d6bd', hair: 'short', hairCol: '#6a4a2e', top: 'coat', col: '#2a2a34', pads: '#44445a', pants: '#26262e', shoes: '#1a1a1e', mous: '#6a4a2e' },
  dok19a:{ skin: '#f1d2b8', hair: 'short', hairCol: '#9a9aa2', top: 'coat', col: '#3a3026', pads: '#5a4a3a', pants: '#2a2420', shoes: '#1a1a1e', beard: '#9a9aa2' },
  dok19b:{ skin: '#f7e0cc', hair: 'short', hairCol: '#2a1e18', top: 'coat', col: '#2e3440', pads: '#4a5262', pants: '#22262e', shoes: '#1a1a1e', mous: '#2a1e18' },
  dok19c:{ skin: '#ecc8a8', hair: 'short', hairCol: '#5a4030', top: 'coat', col: '#4a3a44', pads: '#6a5a64', pants: '#2a2228', shoes: '#1a1a1e', glasses: true },
  kollet:{ skin: '#f1d2b8', hair: 'short', hairCol: '#4a3a2e', top: 'coat', col: '#3e3a32', pads: '#5e5a52', pants: '#2a2622', shoes: '#1a1a1e', beard: '#4a3a2e' },
  ibu19: { skin: '#f6dcc6', hair: 'bun', hairCol: '#5a3a26', top: 'dress', col: '#6a7a9a', pads: '#e8ecf4', pants: '#6a7a9a', shoes: '#3a2a2a' },
  ibu19b:{ skin: '#f1d2b8', hair: 'bun', hairCol: '#3a2a1e', top: 'dress', col: '#8a5a4a', pads: '#f2e4dc', pants: '#8a5a4a', shoes: '#3a2a2a' },
  bidan19:{ skin: '#f3d6bd', hair: 'bun', hairCol: '#6a4a32', top: 'dress', col: '#5a6a5a', pads: '#eef2ea', pants: '#5a6a5a', shoes: '#3a2a2a', apron: '#f6f4ee' },
};

// arm poses: [upper, fore] degrees from straight-down, + = outward
const ARMS = { hang: [10, 4], hip: [42, -95], phone: [14, -150], ear: [100, -152], point: [95, 92], up: [165, 172], wave: [140, 165],
  cross: [22, -118], shock: [58, -148], head: [128, -165], shrug: [48, 128], reach: [78, 82], pocket: [6, -14], fist: [30, -40],
  chin: [20, -165], belly: [30, -112], thumb: [35, -128], hold: [25, -100], mouth: [-87, 169], spyglass: [70, -150], wheel: [35, -60], run: [30, -70] };

const lg = (g, x0, y0, x1, y1, stops) => { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
const rg = (g, x, y, r0, r1, stops, fx, fy) => { const gr = g.createRadialGradient(fx ?? x, fy ?? y, r0, x, y, r1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; };
const ell = (g, x, y, rx_, ry_, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx_, ry_, rot, 0, Math.PI * 2); };
const fillStroke = (g, fill, lw = 5) => { g.fillStyle = fill; g.fill(); g.lineWidth = lw; g.strokeStyle = OL; g.stroke(); };

function tube(g, x0, y0, x1, y1, w, col) {
  g.lineCap = 'round';
  g.strokeStyle = OL; g.lineWidth = w + 9; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  g.strokeStyle = shade(col, -0.18); g.lineWidth = w; g.stroke();
  g.strokeStyle = col; g.lineWidth = w * 0.62; g.beginPath(); g.moveTo(x0 - w * 0.12, y0); g.lineTo(x1 - w * 0.12, y1); g.stroke();
  g.strokeStyle = shade(col, 0.28); g.lineWidth = w * 0.18; g.beginPath(); g.moveTo(x0 - w * 0.25, y0); g.lineTo(x1 - w * 0.25, y1); g.stroke();
}
function ball(g, x, y, r, col) { ell(g, x, y, r, r); fillStroke(g, rg(g, x, y, r * 0.1, r, [[0, shade(col, 0.55)], [0.55, col], [1, shade(col, -0.3)]], x - r * 0.35, y - r * 0.4), 5); }

function arm(g, side, pose, sp, t, lean) {
  const s = side; const p = typeof pose === 'string' ? (ARMS[pose] || ARMS.hang) : pose;
  let a1 = p[0], a2 = p[1];
  if (pose === 'wave') { a2 += 18 * Math.sin(t * 0.5); }
  if (pose === 'run' || pose === 'walk') { const sw = Math.sin((lean || 0) * Math.PI * 2); a1 = 14 + 12 * sw; a2 = a1 - 8 + 10 * sw; }
  const sx = s * 112, sy = 452; const L1 = 112, L2 = 104;
  const ex = sx + s * Math.sin(R(a1)) * L1, ey = sy + Math.cos(R(a1)) * L1;
  const hx = ex + s * Math.sin(R(a2)) * L2, hy = ey + Math.cos(R(a2)) * L2;
  const sleeve = sp.top === 'tee' || sp.top === 'stripe' || sp.top === 'dress' ? 'short' : 'long';
  const armCol = sleeve === 'long' ? sp.col : sp.skin;
  tube(g, sx, sy, ex, ey, 30, armCol); tube(g, ex, ey, hx, hy, 28, armCol);
  if (sleeve === 'short') { // sleeve cuff on upper arm
    const mx = sx + (ex - sx) * 0.45, my = sy + (ey - sy) * 0.45; tube(g, sx, sy, mx, my, 40, sp.top === 'stripe' ? sp.col : sp.col);
    if (sp.top === 'stripe') { g.strokeStyle = sp.col2; g.lineWidth = 7; g.beginPath(); g.moveTo(sx + (mx - sx) * 0.55 - 16, sy + (my - sy) * 0.55); g.lineTo(sx + (mx - sx) * 0.55 + 16, sy + (my - sy) * 0.55); g.stroke(); }
  }
  ball(g, hx, hy, 23, '#ffffff');
  return [hx, hy];
}
function phoneInHand(g, x, y, glowOn) {
  g.save(); g.translate(x, y - 18); g.rotate(-0.12);
  g.beginPath(); g.roundRect(-20, -38, 40, 70, 8); fillStroke(g, '#1d1f2a', 4);
  g.beginPath(); g.roundRect(-15, -32, 30, 56, 4); g.fillStyle = glowOn ? '#bfe3ff' : '#38405a'; g.fill();
  g.restore(); ball(g, x, y + 4, 21, '#ffffff');
}

function hairBack(g, sp) {
  const c = sp.hairCol;
  if (sp.hair === 'long') { g.beginPath(); g.moveTo(-160, 250); g.bezierCurveTo(-170, 60, 170, 60, 160, 250); g.bezierCurveTo(172, 380, 182, 470, 176, 540); g.quadraticCurveTo(150, 575, 110, 570); g.lineTo(-110, 570); g.quadraticCurveTo(-150, 575, -176, 540); g.bezierCurveTo(-182, 470, -172, 380, -160, 250); g.closePath();
    fillStroke(g, lg(g, 0, 80, 0, 570, [[0, shade(c, 0.12)], [1, shade(c, -0.1)]])); g.strokeStyle = shade(c, 0.22); g.lineWidth = 5; for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 150, 320); g.quadraticCurveTo(k * 168, 440, k * 150, 550); g.stroke(); } }
  if (sp.hair === 'bun') { ball(g, 0, 98, 48, c); ell(g, 0, 250, 162, 162); fillStroke(g, c); }
  if (sp.hair === 'halfup') { ball(g, 0, 96, 36, c); g.beginPath(); g.moveTo(-162, 250); g.bezierCurveTo(-170, 60, 170, 60, 162, 250);
    g.bezierCurveTo(176, 330, 160, 380, 176, 440); for (let i = 0; i <= 6; i++) { const x = 176 - i * 352 / 6; g.quadraticCurveTo(x - 29, 482, x - 58.6, 452 + (i % 2 ? 6 : 0)); }
    g.bezierCurveTo(-160, 380, -176, 330, -162, 250); g.closePath(); fillStroke(g, lg(g, 0, 80, 0, 480, [[0, shade(c, 0.12)], [1, shade(c, -0.12)]]));
    g.strokeStyle = shade(c, 0.25); g.lineWidth = 5; for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 150, 300); g.quadraticCurveTo(k * 172, 380, k * 150, 450); g.stroke(); } }
  if (sp.hair === 'bob') { g.beginPath(); g.moveTo(-166, 250); g.bezierCurveTo(-172, 50, 172, 50, 166, 250); g.lineTo(172, 392); g.quadraticCurveTo(172, 404, 158, 404); g.lineTo(-158, 404); g.quadraticCurveTo(-172, 404, -172, 392); g.closePath();
    fillStroke(g, lg(g, 0, 80, 0, 404, [[0, shade(c, 0.18)], [1, shade(c, -0.05)]])); }
  if (sp.hair === 'pigtail') { ball(g, -158, 250, 42, c); ball(g, 158, 250, 42, c); }
  if (sp.hair === 'curly') { ell(g, 0, 240, 168, 160); fillStroke(g, c); }
  if (sp.hair === 'lowtail') { ell(g, 0, 250, 160, 160); fillStroke(g, c); }
  if (sp.hair === 'lowpony') { ell(g, 0, 250, 160, 160); fillStroke(g, c); }
  if (sp.hair === 'ponytail') { g.save(); g.translate(128, 150); g.rotate(R(-38 + (sp.tailSw || 0))); g.beginPath(); g.moveTo(-34, 0); g.bezierCurveTo(-60, 110, 20, 210, 60, 250); g.bezierCurveTo(70, 160, 50, 60, 34, 0); g.closePath(); fillStroke(g, lg(g, 0, 0, 0, 210, [[0, shade(c, 0.2)], [1, shade(c, -0.2)]])); g.restore(); }
}
function hairFront(g, sp) {
  const c = sp.hairCol, gr = lg(g, 0, 90, 0, 260, [[0, shade(c, 0.25)], [1, shade(c, -0.15)]]);
  g.lineWidth = 5; g.strokeStyle = OL;
  if (sp.hair === 'spiky' || sp.hair === 'short') {
    g.beginPath(); g.moveTo(-150, 250); g.bezierCurveTo(-160, 120, -80, 85, 0, 88); g.bezierCurveTo(90, 85, 165, 125, 150, 250);
    if (sp.hair === 'spiky') { g.lineTo(130, 200); g.lineTo(108, 228); g.lineTo(80, 178); g.lineTo(52, 210); g.lineTo(18, 168); g.lineTo(-14, 205); g.lineTo(-48, 170); g.lineTo(-80, 206); g.lineTo(-110, 180); g.lineTo(-128, 222); }
    else { g.bezierCurveTo(120, 160, -110, 150, -150, 250); }
    g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    g.strokeStyle = shade(c, 0.45); g.lineWidth = 6; g.beginPath(); g.arc(-30, 150, 60, R(200), R(250)); g.stroke();
  } else if (sp.hair === 'wavy') {
    const up = sp._tuft || 0; // 0 = small curl, 1 = standing straight (kaget)
    g.beginPath(); g.moveTo(8, 104); g.bezierCurveTo(14 + 10 * (1 - up), 60 - 30 * up, 40 - 26 * up, 40 - 44 * up, 58 - 44 * up, 44 - 40 * up); g.bezierCurveTo(44 - 16 * up, 66 - 20 * up, 40, 86, 44, 106); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-154, 262); g.bezierCurveTo(-168, 96, -80, 78, 0, 82); g.bezierCurveTo(96, 78, 168, 110, 156, 258);
    g.bezierCurveTo(150, 214, 134, 196, 116, 192); g.quadraticCurveTo(98, 212, 74, 196); g.quadraticCurveTo(48, 216, 20, 204); g.quadraticCurveTo(-10, 232, -44, 222);
    g.quadraticCurveTo(-78, 252, -112, 246); g.quadraticCurveTo(-128, 268, -140, 300); g.quadraticCurveTo(-150, 282, -154, 262); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    g.strokeStyle = shade(c, 0.45); g.lineWidth = 6; g.beginPath(); g.arc(-30, 150, 60, R(200), R(250)); g.stroke();
    g.strokeStyle = shade(c, 0.3); g.lineWidth = 4; for (const [x, y] of [[60, 130], [10, 150], [-60, 170]]) { g.beginPath(); g.moveTo(x + 30, y - 10); g.quadraticCurveTo(x, y + 6, x - 30, y + 26); g.stroke(); }
  } else if (sp.hair === 'peci') {
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 150, 260); g.bezierCurveTo(k * 158, 200, k * 140, 170, k * 112, 165); g.lineTo(k * 128, 250); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(-128, 178); g.lineTo(-118, 78); g.quadraticCurveTo(0, 62, 118, 78); g.lineTo(128, 178); g.quadraticCurveTo(0, 158, -128, 178); g.closePath();
    g.fillStyle = lg(g, 0, 70, 0, 180, [[0, '#3a3a44'], [1, '#121218']]); g.fill(); g.stroke();
    g.strokeStyle = '#5a5a66'; g.lineWidth = 5; g.beginPath(); g.moveTo(-110, 96); g.quadraticCurveTo(0, 82, 110, 96); g.stroke();
  } else if (sp.hair === 'satpam') {
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 150, 262); g.bezierCurveTo(k * 158, 205, k * 142, 182, k * 114, 176); g.lineTo(k * 128, 255); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(-134, 182); g.bezierCurveTo(-150, 70, 150, 70, 134, 182); g.quadraticCurveTo(0, 166, -134, 182); g.closePath();
    g.fillStyle = lg(g, 0, 70, 0, 185, [[0, '#3a4a7a'], [1, '#1a2244']]); g.fill(); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
    g.beginPath(); g.moveTo(-136, 168); g.quadraticCurveTo(0, 150, 136, 168); g.lineTo(136, 190); g.quadraticCurveTo(0, 172, -136, 190); g.closePath(); fillStroke(g, '#121a30', 4);
    g.beginPath(); g.moveTo(-120, 190); g.quadraticCurveTo(0, 232, 120, 190); g.quadraticCurveTo(0, 196, -120, 190); g.closePath(); fillStroke(g, '#0e1426', 4);
    g.beginPath(); g.moveTo(0, 104); g.lineTo(20, 124); g.lineTo(14, 150); g.lineTo(-14, 150); g.lineTo(-20, 124); g.closePath(); fillStroke(g, '#e3b941', 4);
  } else if (sp.hair === 'caping') {
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 150, 270); g.bezierCurveTo(k * 158, 210, k * 140, 185, k * 110, 180); g.lineTo(k * 126, 262); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(-250, 196); g.quadraticCurveTo(-120, 120, 0, 40); g.quadraticCurveTo(120, 120, 250, 196); g.quadraticCurveTo(0, 228, -250, 196); g.closePath();
    g.fillStyle = lg(g, 0, 40, 0, 220, [[0, '#f0d898'], [0.6, '#d8b46a'], [1, '#a8823e']]); g.fill(); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
    g.save(); g.clip(); g.strokeStyle = 'rgba(120,84,30,0.55)'; g.lineWidth = 4; for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(0, 40); g.lineTo(i * 44, 230); g.stroke(); } for (let r = 1; r < 5; r++) { g.beginPath(); g.moveTo(-250 * r / 5, 40 + 156 * r / 5); g.quadraticCurveTo(0, 40 + 180 * r / 5, 250 * r / 5, 40 + 156 * r / 5); g.stroke(); } g.restore();
    g.strokeStyle = '#5a3a1a'; g.lineWidth = 4; g.beginPath(); g.moveTo(-120, 205); g.quadraticCurveTo(-140, 330, -100, 380); g.moveTo(120, 205); g.quadraticCurveTo(140, 330, 100, 380); g.stroke();
  } else if (sp.hair === 'helmet') {
    g.save(); g.translate(0, -18); g.beginPath(); g.moveTo(-170, 236); g.bezierCurveTo(-176, 40, 176, 40, 170, 236); g.quadraticCurveTo(0, 196, -170, 236); g.closePath();
    g.fillStyle = lg(g, -170, 60, 170, 230, [[0, shade(c, 0.35)], [0.5, c], [1, shade(c, -0.3)]]); g.fill(); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
    g.beginPath(); g.moveTo(-176, 238); g.quadraticCurveTo(0, 196, 176, 238); g.lineTo(178, 252); g.quadraticCurveTo(0, 212, -178, 252); g.closePath(); fillStroke(g, '#1e1f26', 4);
    g.strokeStyle = shade(c, 0.6); g.lineWidth = 9; g.beginPath(); g.arc(-40, 150, 80, R(205), R(250)); g.stroke();
    g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-46, 120, 92, 26, 8); g.fill();
    g.strokeStyle = '#1e1f26'; g.lineWidth = 6; g.beginPath(); g.moveTo(-150, 252); g.quadraticCurveTo(-120, 380, 0, 420); g.quadraticCurveTo(120, 380, 150, 252); g.stroke(); g.restore();
  } else if (sp.hair === 'long') {
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 156, 240); g.bezierCurveTo(k * 170, 330, k * 172, 420, k * 160, 480); g.quadraticCurveTo(k * 140, 492, k * 122, 470); g.bezierCurveTo(k * 132, 400, k * 130, 320, k * 120, 250); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(-156, 268); g.bezierCurveTo(-168, 28, 168, 28, 156, 268); g.bezierCurveTo(150, 220, 140, 200, 124, 196);
    for (let i = 0; i <= 8; i++) { const x = 124 - i * 31, y = 198 + (i % 2 ? 8 : 0); g.lineTo(x, y); } g.bezierCurveTo(-140, 200, -150, 220, -156, 268); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    g.strokeStyle = shade(c, 0.4); g.lineWidth = 6; g.beginPath(); g.arc(-30, 150, 70, R(200), R(250)); g.stroke();
  } else if (sp.hair === 'fullface') {
    g.beginPath(); g.ellipse(0, 238, 180, 186, 0, 0, Math.PI * 2); g.fillStyle = lg(g, -180, 60, 180, 420, [[0, shade(c, 0.35)], [0.5, c], [1, shade(c, -0.35)]]); g.fill(); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
    g.beginPath(); g.moveTo(-138, 214); g.quadraticCurveTo(0, 180, 138, 214); g.quadraticCurveTo(150, 290, 120, 336); g.quadraticCurveTo(0, 360, -120, 336); g.quadraticCurveTo(-150, 290, -138, 214); g.closePath();
    g.fillStyle = lg(g, 0, 190, 0, 350, [[0, '#2a3038'], [0.5, '#0e1116'], [1, '#1c2128']]); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(200,230,255,0.35)'; g.lineWidth = 10; g.beginPath(); g.moveTo(-100, 228); g.quadraticCurveTo(-40, 212, 10, 218); g.stroke();
    g.beginPath(); g.moveTo(-90, 380); g.quadraticCurveTo(0, 410, 90, 380); g.lineWidth = 8; g.strokeStyle = shade(c, -0.45); g.stroke();
    g.strokeStyle = shade(c, 0.55); g.lineWidth = 9; g.beginPath(); g.arc(-40, 140, 90, R(205), R(250)); g.stroke();
  } else if (sp.hair === 'halfup') {
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 154, 236); g.bezierCurveTo(k * 176, 300, k * 150, 350, k * 170, 420); g.quadraticCurveTo(k * 150, 446, k * 128, 418); g.bezierCurveTo(k * 136, 360, k * 120, 300, k * 118, 250); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(-154, 262); g.bezierCurveTo(-166, 32, 166, 32, 154, 262); g.bezierCurveTo(124, 176, 50, 150, 24, 168); g.bezierCurveTo(-40, 150, -126, 178, -152, 262); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    g.strokeStyle = shade(c, 0.4); g.lineWidth = 6; g.beginPath(); g.arc(-40, 150, 66, R(200), R(250)); g.stroke();
  } else if (sp.hair === 'bob') {
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 156, 240); g.lineTo(k * 168, 398); g.lineTo(k * 120, 398); g.lineTo(k * 120, 250); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(-158, 262); g.bezierCurveTo(-170, 26, 170, 26, 158, 262); g.lineTo(150, 196); g.lineTo(-150, 196); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    g.strokeStyle = shade(c, 0.5); g.lineWidth = 6; g.beginPath(); g.arc(-30, 140, 70, R(200), R(250)); g.stroke();
  } else if (sp.hair === 'kerudung') {
    const kc = sp.hairCol; g.beginPath(); g.moveTo(-170, 250); g.ellipse(0, 250, 170, 172, 0, Math.PI, Math.PI * 2); g.lineTo(168, 300); g.quadraticCurveTo(178, 470, 0, 500); g.quadraticCurveTo(-178, 470, -168, 300); g.closePath();
    g.moveTo(116, 288); g.ellipse(0, 288, 116, 124, 0, 0, Math.PI * 2, true);
    g.fillStyle = lg(g, -170, 0, 170, 0, [[0, shade(kc, 0.18)], [0.5, kc], [1, shade(kc, -0.2)]]); g.fill('evenodd'); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
    g.strokeStyle = shade(kc, -0.25); g.lineWidth = 5; g.beginPath(); g.moveTo(-120, 430); g.quadraticCurveTo(0, 470, 120, 430); g.stroke();
  } else if (sp.hair === 'lowpony') {
    g.beginPath(); g.moveTo(118, 330); g.bezierCurveTo(170, 400, 178, 500, 148, 600); g.bezierCurveTo(120, 530, 112, 430, 96, 360); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-156, 268); g.bezierCurveTo(-168, 28, 168, 28, 156, 268); g.bezierCurveTo(150, 222, 140, 206, 124, 202);
    for (let i = 0; i <= 8; i++) { const x = 124 - i * 31, y = 204 + (i % 2 ? 7 : 0); g.lineTo(x, y); } g.bezierCurveTo(-140, 206, -150, 222, -156, 268); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    ball(g, 112, 345, 15, '#5a3a22');
    g.strokeStyle = shade(c, 0.4); g.lineWidth = 6; g.beginPath(); g.arc(-30, 150, 70, R(200), R(250)); g.stroke();
  } else if (sp.hair === 'lowtail') {
    g.beginPath(); g.moveTo(-154, 262); g.bezierCurveTo(-166, 32, 166, 32, 154, 262); g.bezierCurveTo(120, 170, 30, 160, 0, 185); g.bezierCurveTo(-30, 160, -120, 170, -152, 262); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(118, 330); g.bezierCurveTo(170, 400, 180, 500, 150, 590); g.bezierCurveTo(120, 520, 112, 430, 96, 360); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    ball(g, 112, 345, 17, '#e8a23a');
  } else if (sp.hair === 'curly') {
    g.beginPath(); for (let i = 0; i <= 9; i++) { const a = R(195 + i * 16.7); const x = Math.cos(a) * 150, y = 245 + Math.sin(a) * 150; if (i === 0) g.moveTo(x, y); else g.quadraticCurveTo(Math.cos(a - R(8)) * 182, 245 + Math.sin(a - R(8)) * 182, x, y); }
    g.bezierCurveTo(90, 175, -90, 175, Math.cos(R(195)) * 150, 245 + Math.sin(R(195)) * 150); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
  } else if (sp.hair === 'ponytail') {
    g.beginPath(); g.moveTo(-154, 262); g.bezierCurveTo(-166, 30, 166, 30, 154, 262); g.bezierCurveTo(130, 180, 60, 150, -20, 175); g.bezierCurveTo(-80, 190, -130, 200, -152, 262); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    ball(g, 118, 132, 20, '#e0503a');
    g.strokeStyle = shade(c, 0.45); g.lineWidth = 6; g.beginPath(); g.arc(-20, 160, 70, R(200), R(245)); g.stroke();
  } else if (sp.hair === 'slouch') {
    g.beginPath(); g.moveTo(-150, 245); g.bezierCurveTo(-150, 200, -120, 185, -100, 185); g.lineTo(100, 185); g.bezierCurveTo(120, 185, 150, 200, 150, 245); g.fillStyle = sp.hairCol === '#6b5a3a' ? '#5a4030' : sp.hairCol; g.fill();
    g.beginPath(); g.moveTo(-215, 190); g.quadraticCurveTo(-200, 150, -110, 160); g.lineTo(110, 160); g.quadraticCurveTo(200, 150, 215, 190); g.quadraticCurveTo(0, 215, -215, 190); fillStroke(g, '#7a6a42');
    g.beginPath(); g.moveTo(-125, 165); g.bezierCurveTo(-130, 55, 130, 55, 125, 165); g.closePath(); fillStroke(g, lg(g, 0, 60, 0, 165, [[0, '#9a8a5a'], [1, '#6e6040']]));
    g.fillStyle = '#3a3020'; g.fillRect(-124, 140, 248, 18);
    g.save(); g.translate(-150, 175); g.rotate(-0.5); g.beginPath(); g.ellipse(0, 0, 60, 22, 0, 0, Math.PI * 2); fillStroke(g, '#8a7a4a', 4); g.restore();
  } else if (sp.hair === 'bun' || sp.hair === 'pigtail') {
    g.beginPath(); g.moveTo(-154, 262); g.bezierCurveTo(-166, 32, 166, 32, 154, 262); g.bezierCurveTo(120, 170, 30, 160, 0, 185); g.bezierCurveTo(-30, 160, -120, 170, -152, 262); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
  } else if (sp.hair === 'beanie') {
    g.beginPath(); g.moveTo(-156, 222); g.bezierCurveTo(-150, 70, 150, 70, 156, 222); g.closePath(); fillStroke(g, lg(g, 0, 90, 0, 220, [[0, shade(c, 0.25)], [1, shade(c, -0.2)]]));
    g.beginPath(); g.roundRect(-162, 196, 324, 44, 18); fillStroke(g, shade(c, -0.1)); ball(g, 0, 78, 22, shade(c, 0.2));
  } else if (sp.hair === 'captain') {
    g.beginPath(); g.moveTo(-150, 240); g.bezierCurveTo(-150, 190, -120, 170, -100, 170); g.lineTo(100, 170); g.bezierCurveTo(120, 170, 150, 190, 150, 240); g.fillStyle = sp.hairCol; g.fill();
    g.beginPath(); g.moveTo(-170, 178); g.bezierCurveTo(-170, 60, 170, 60, 170, 178); g.closePath(); fillStroke(g, lg(g, 0, 80, 0, 180, [[0, '#33456f'], [1, '#18223d']]));
    g.beginPath(); g.ellipse(0, 180, 178, 26, 0, 0, Math.PI); fillStroke(g, '#121a2e');
    g.beginPath(); g.roundRect(-150, 150, 300, 22, 6); fillStroke(g, '#f2f2f2', 3); ball(g, 0, 128, 16, '#e3b941');
  } else if (sp.hair === 'hat') {
    g.beginPath(); g.ellipse(0, 172, 210, 34, 0, 0, Math.PI * 2); fillStroke(g, shade(c, -0.05));
    g.beginPath(); g.moveTo(-120, 172); g.bezierCurveTo(-120, 60, 120, 60, 120, 172); g.closePath(); fillStroke(g, lg(g, 0, 70, 0, 170, [[0, shade(c, 0.2)], [1, shade(c, -0.15)]]));
    g.fillStyle = '#5a4a32'; g.fillRect(-120, 148, 240, 18);
  }
}
const mxo = (ox) => ox * 0.6;
function face(g, sp, ps, t) {
  const ex = ps.expr || 'neutral'; const lk = ps.look || [0, 0]; const bl = ps.blink || 0;
  const eyeY = 268 + lk[1] * 6, ox = lk[0] * 9;
  const closed = ex === 'laugh' || ex === 'sleep' || bl >= 0.99;
  const squeeze = ex === 'squint' || ex === 'sneeze'; // 25 Des 2026: mata terpejam rapat >< (mau bersin / bersin)
  for (const s of [-1, 1]) {
    const x = s * 54 + ox;
    if (squeeze) { g.strokeStyle = OL; g.lineWidth = 8; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - s * 22, eyeY - 16); g.lineTo(x + s * 18, eyeY); g.lineTo(x - s * 22, eyeY + 16); g.stroke(); continue; }
    if (closed) { g.strokeStyle = OL; g.lineWidth = 7; g.beginPath(); if (ex === 'laugh') g.arc(x, eyeY + 8, 22, R(200), R(340)); else g.arc(x, eyeY - 4, 22, R(20), R(160)); g.stroke(); continue; }
    const shock = ex === 'shock' || ex === 'scared';
    const rxe = shock ? 24 : 25, rye = (shock ? 33 : 31) * (1 - bl * 0.85);
    ell(g, x, eyeY, rxe + 6, rye + 6); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 4; g.strokeStyle = OL; g.stroke();
    ell(g, x + lk[0] * 3, eyeY + 2, rxe - 2, Math.max(2, rye - 2)); g.fillStyle = rg(g, x, eyeY + 6, 2, rye, [[0, '#7a4a2a'], [0.6, '#4a2a18'], [1, '#1e120c']]); g.fill();
    ell(g, x + lk[0] * 3, eyeY + 4, shock ? 7 : 12, Math.max(1, (shock ? 9 : 15) * (1 - bl))); g.fillStyle = '#120a08'; g.fill();
    if (bl < 0.6) { ell(g, x - 8, eyeY - 10, 8, 9); g.fillStyle = '#fff'; g.fill(); ell(g, x + 9, eyeY + 10, 4, 4); g.fill(); }
  }
  // brows
  g.strokeStyle = shade(sp.hairCol || '#333', -0.2); g.lineWidth = sp.thickBrow ? 13 : 8;
  const bro = { neutral: [0, 0], smile: [0, -2], grin: [-4, -4], shock: [-14, 0], scared: [-10, 10], frown: [8, -14], sad: [-6, 12], skeptic: [0, 0], worry: [-6, 12], talk: [-2, 0], laugh: [-6, 0], sleep: [0, 0], determined: [6, -12], curious: [0, 0], bored: [8, 0], squint: [6, -10], sneeze: [-8, -12] }[ex] || [0, 0];
  for (const s of [-1, 1]) { const x = s * 54 + ox; let up = bro[0], tilt = bro[1]; if (ex === 'skeptic' && s === 1) up -= 12; if (ex === 'curious' && s === -1) up -= 16;
    g.beginPath(); g.moveTo(x - 20, eyeY - 46 + up - s * tilt * 0.5 * -1); g.quadraticCurveTo(x, eyeY - 54 + up, x + 20, eyeY - 46 + up + s * tilt * 0.5 * -1); g.stroke(); }
  // blush
  for (const s of [-1, 1]) { ell(g, s * 92 + ox * 0.5, 318, 24, 13); g.fillStyle = 'rgba(244,128,140,0.45)'; g.fill(); }
  if (sp.mole) { ell(g, 74 + ox * 0.8, 318, 5.5, 5.5); g.fillStyle = '#3a2418'; g.fill(); }
  if (sp.glasses) { g.strokeStyle = OL; g.lineWidth = 6; for (const s of [-1, 1]) { ell(g, s * 54 + ox, eyeY, 40, 38); g.stroke(); } g.beginPath(); g.moveTo(-14 + ox, eyeY - 4); g.lineTo(14 + ox, eyeY - 4); g.stroke(); }
  if (sp.beard) { g.beginPath(); g.moveTo(-138, 300); g.bezierCurveTo(-120, 440, 120, 440, 138, 300); g.bezierCurveTo(100, 395, 40, 392, 0, 392); g.bezierCurveTo(-40, 392, -100, 395, -138, 300); fillStroke(g, sp.beard, 4); g.beginPath(); g.moveTo(-40, 335); g.quadraticCurveTo(0, 318, 40, 335); g.lineWidth = 12; g.strokeStyle = sp.beard; g.stroke(); }
  if (sp.mous) { g.beginPath(); g.moveTo(-50, 330); g.quadraticCurveTo(-20, 312, 0, 326); g.quadraticCurveTo(20, 312, 50, 330); g.quadraticCurveTo(20, 340, 0, 334); g.quadraticCurveTo(-20, 340, -50, 330); fillStroke(g, sp.mous, 3); }
  if (sp.gcord && sp.glasses) { g.strokeStyle = sp.gcord; g.lineWidth = 4; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 94 + ox, eyeY); g.quadraticCurveTo(s * 150, 380, s * 60, 420); g.stroke(); } }
  const stb = ps.stubble || 0; if (stb > 0) { g.fillStyle = `rgba(40,30,30,${0.55 * stb})`; for (let i = 0; i < 70; i++) { const a = R(15 + (i * 37) % 150), rr = 95 + (i * 53) % 50; ell(g, Math.cos(a) * rr * 0.95 + mxo(ox), 300 + Math.sin(a) * rr * 0.75, 3.2, 3.2); g.fill(); }
    for (let i = 0; i < 16; i++) { ell(g, -48 + i * 6.4 + ox * 0.6, 328 + (i % 2) * 5, 3, 3); g.fill(); } }
  // mouth
  const my = 350 + lk[1] * 3, mx = ox * 0.6; let mo = ps.mouth ?? 0; g.lineWidth = 6; g.strokeStyle = OL;
  if (ex === 'talk' || mo > 0.05) { const o = Math.max(0.15, mo); ell(g, mx, my, 18, 6 + 14 * o); fillStroke(g, '#7a2a33', 5); ell(g, mx, my + 4 + 6 * o, 9, 4 * o); g.fillStyle = '#e8737f'; g.fill(); return; }
  g.beginPath();
  switch (ex) {
    case 'smile': g.arc(mx, my - 12, 22, R(30), R(150)); g.stroke(); break;
    case 'grin': case 'laugh': g.moveTo(mx - 30, my - 6); g.quadraticCurveTo(mx, my + 44, mx + 30, my - 6); g.closePath(); fillStroke(g, '#7a2a33', 5); ell(g, mx, my + 14, 12, 6); g.fillStyle = '#e8737f'; g.fill(); break;
    case 'shock': ell(g, mx, my + 4, 13, 18); fillStroke(g, '#5a1f28', 5); break;
    case 'scared': g.moveTo(mx - 24, my + 4); for (let i = 1; i <= 4; i++) g.lineTo(mx - 24 + i * 12, my + (i % 2 ? -4 : 4)); g.stroke(); break;
    case 'frown': case 'determined': g.moveTo(mx - 18, my + 2); g.lineTo(mx + 18, my + 2); g.stroke(); break;
    case 'sad': case 'worry': g.arc(mx, my + 18, 18, R(215), R(325)); g.stroke(); break;
    case 'skeptic': g.moveTo(mx - 18, my + 2); g.quadraticCurveTo(mx + 6, my + 6, mx + 22, my - 6); g.stroke(); break;
    case 'sleep': ell(g, mx, my, 6, 4); g.stroke(); break;
    case 'curious': ell(g, mx + 6, my + 2, 9, 8); fillStroke(g, '#5a1f28', 5); break;
    case 'bored': g.moveTo(mx - 20, my + 2); g.quadraticCurveTo(mx, my - 2, mx + 20, my + 4); g.stroke(); break;
    case 'squint': ell(g, mx, my + 4, 12, 9); fillStroke(g, '#5a1f28', 5); break;
    case 'sneeze': ell(g, mx, my + 10, 30, 26); fillStroke(g, '#5a1f28', 5); ell(g, mx, my + 22, 14, 7); g.fillStyle = '#e8737f'; g.fill(); break;
    default: g.arc(mx, my - 6, 14, R(35), R(145)); g.stroke();
  }
}

function torsoX(g, sp) {
  if (sp.stars) { g.save(); g.beginPath(); g.moveTo(-104, 440); g.bezierCurveTo(-60, 418, 60, 418, 104, 440); g.lineTo(100, 650); g.lineTo(-100, 650); g.closePath(); g.clip(); g.fillStyle = sp.stars;
    for (const [x, y] of [[-60, 480], [40, 470], [-20, 540], [70, 560], [-75, 600], [20, 620]]) star(g, x, y, 13); g.restore();
    g.beginPath(); g.moveTo(-40, 432); g.lineTo(0, 470); g.lineTo(40, 432); g.strokeStyle = sp.stars; g.lineWidth = 6; g.stroke(); }
  if (sp.collar) { for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 8, 446); g.lineTo(k * 62, 420); g.lineTo(k * 50, 470); g.closePath(); fillStroke(g, shade(sp.col, 0.18), 4); }
    g.strokeStyle = shade(sp.col, -0.25); g.lineWidth = 4; g.beginPath(); g.moveTo(0, 450); g.lineTo(0, 648); g.stroke(); for (let i = 0; i < 4; i++) ball(g, 8, 488 + i * 44, 6, '#f4f0e6'); }
  if (sp.moon) { g.fillStyle = sp.moon; g.beginPath(); g.arc(0, 535, 44, 0, Math.PI * 2); g.fill(); g.fillStyle = sp.col; g.beginPath(); g.arc(20, 522, 40, 0, Math.PI * 2); g.fill(); }
  if (sp.ruff) { for (let i = 0; i < 14; i++) { const a = Math.PI * (i / 13); ell(g, Math.cos(a) * -96, 428 + Math.sin(a) * 30, 22, 18); fillStroke(g, sp.ruff, 3); } }
  if (sp.sash) { g.save(); g.beginPath(); g.moveTo(-104, 430); g.lineTo(-40, 418); g.lineTo(110, 640); g.lineTo(40, 652); g.closePath(); fillStroke(g, sp.sash, 5); g.clip();
    g.strokeStyle = shade(sp.sash, -0.35); g.lineWidth = 7; for (let k = -200; k < 300; k += 34) { g.beginPath(); g.moveTo(-120 + k, 400); g.lineTo(-120 + k + 220, 700); g.stroke(); g.beginPath(); g.moveTo(-160, 420 + k); g.lineTo(160, 420 + k - 60); g.stroke(); } g.restore(); }
  if (sp.strap) { g.beginPath(); g.moveTo(-92, 432); g.lineTo(-74, 426); g.lineTo(100, 610); g.lineTo(84, 624); g.closePath(); fillStroke(g, sp.strap, 4); }
  if (sp.logo) { g.beginPath(); g.roundRect(-78, 488, 36, 22, 4); fillStroke(g, '#e8e8ec', 3); g.fillStyle = '#d23a32'; g.fillRect(-72, 494, 24, 10); }
  if (sp.tie) { g.beginPath(); g.moveTo(-14, 440); g.lineTo(14, 440); g.lineTo(9, 456); g.lineTo(22, 590); g.lineTo(0, 615); g.lineTo(-22, 590); g.lineTo(-9, 456); g.closePath(); fillStroke(g, sp.tie, 4); }
  if (sp.num) { g.fillStyle = '#ffffff'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 6; g.strokeStyle = OL; g.strokeText(sp.num, 0, 545); g.fillText(sp.num, 0, 545); g.textBaseline = 'alphabetic'; }
  if (sp.bag) for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 70, 428); g.lineTo(k * 98, 436); g.lineTo(k * 92, 640); g.lineTo(k * 72, 640); g.closePath(); fillStroke(g, sp.bag, 4); }
  if (sp.lanyard) { g.strokeStyle = sp.lanyard; g.lineWidth = 7; g.beginPath(); g.moveTo(-30, 436); g.lineTo(-10, 520); g.moveTo(30, 436); g.lineTo(10, 520); g.stroke();
    g.beginPath(); g.roundRect(-30, 516, 60, 82, 6); fillStroke(g, sp.lanyard, 4); g.fillStyle = '#ffffff'; g.fillRect(-20, 526, 40, 34); g.fillStyle = '#f3d2b4'; g.beginPath(); g.arc(0, 543, 10, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(-20, 570, 40, 8); g.fillRect(-20, 582, 28, 6); }
  if (sp.ht) { g.beginPath(); g.roundRect(-92, 486, 46, 40, 6); fillStroke(g, '#24305a', 3); g.fillStyle = '#e3b941'; g.beginPath(); g.arc(-69, 506, 11, 0, 7); g.fill();
    g.fillStyle = '#1e1e22'; g.fillRect(-104, 612, 208, 18); g.beginPath(); g.roundRect(66, 590, 36, 62, 6); fillStroke(g, '#1e1e22', 4); g.strokeStyle = OL; g.lineWidth = 6; g.beginPath(); g.moveTo(76, 590); g.lineTo(76, 560); g.stroke(); }
  if (sp.refl) { g.fillStyle = sp.refl; for (const y of [548, 596]) { g.fillRect(-100, y, 74, 13); g.fillRect(26, y, 74, 13); } }
  if (sp.qlogo) { // small brain-shaped question mark, character's left chest (viewer right) — not a brand
    const lx = 66, ly = 486; g.beginPath(); for (const [x, y, r] of [[-12, -6, 13], [4, -12, 13], [16, -2, 12], [8, 10, 12], [-8, 10, 12]]) { g.moveTo(lx + x + r, ly + y); g.arc(lx + x, ly + y, r, 0, Math.PI * 2); }
    g.fillStyle = sp.qlogo; g.fill(); g.strokeStyle = shade(sp.col, -0.35); g.lineWidth = 3; g.stroke();
    g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = shade(sp.col, -0.38); g.fillText('?', lx + 2, ly + 3); g.textBaseline = 'alphabetic'; }
  if (sp.pack) { g.beginPath(); g.moveTo(-124, 432); g.lineTo(-96, 424); g.lineTo(-82, 612); g.lineTo(-104, 616); g.closePath(); fillStroke(g, shade(sp.pack, -0.08), 4);
    g.beginPath(); g.roundRect(-108, 520, 30, 22, 5); fillStroke(g, '#c8ccd2', 3); }
  if (sp.nametag) { g.beginPath(); g.roundRect(30, 488, 70, 30, 4); fillStroke(g, '#f2f0e8', 3); g.fillStyle = '#2a3a5a'; g.font = 'bold 20px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(sp.nametag, 65, 504); g.textBaseline = 'alphabetic'; }
}
function star(g, x, y, r) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); }
function torso(g, sp) { torso0(g, sp); torsoX(g, sp); }
function torso0(g, sp) {
  const c = sp.col; const bodyG = lg(g, -110, 0, 110, 0, [[0, shade(c, 0.22)], [0.45, c], [1, shade(c, -0.25)]]);
  const bottom = (sp.top === 'coat' || sp.top === 'labcoat') ? 735 : sp.top === 'dress' ? 830 : 650;
  const flare = sp.top === 'dress' ? 150 : (sp.top === 'coat' || sp.top === 'labcoat') ? 112 : 100;
  g.beginPath(); g.moveTo(-104, 440); g.bezierCurveTo(-60, 418, 60, 418, 104, 440); g.lineTo(flare, bottom - 20); g.quadraticCurveTo(flare, bottom, flare - 20, bottom);
  g.lineTo(-flare + 20, bottom); g.quadraticCurveTo(-flare, bottom, -flare, bottom - 20); g.closePath(); fillStroke(g, bodyG, 6);
  if (sp.top === 'jacket') {
    g.beginPath(); g.moveTo(-26, 430); g.lineTo(26, 430); g.lineTo(20, 650); g.lineTo(-20, 650); g.closePath(); fillStroke(g, lg(g, -26, 0, 26, 0, [[0, shade(sp.inner, 0.2)], [1, shade(sp.inner, -0.2)]]), 4);
    g.strokeStyle = OL; g.lineWidth = 4; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 26, 440); g.lineTo(s * 22, 645); g.stroke(); }
    g.beginPath(); g.moveTo(-70, 420); g.quadraticCurveTo(0, 470, 70, 420); g.quadraticCurveTo(0, 400, -70, 420); fillStroke(g, shade(c, -0.12), 4); // hood collar
    g.strokeStyle = '#eee'; g.lineWidth = 5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 34, 450); g.lineTo(s * 38, 520); g.stroke(); }
    if (sp.tag) { g.beginPath(); g.roundRect(42, 500, 40, 18, 3); fillStroke(g, '#f6f6f6', 3); }
    g.strokeStyle = shade(c, -0.3); g.lineWidth = 4; g.beginPath(); g.moveTo(-90, 600); g.lineTo(-40, 600); g.moveTo(40, 600); g.lineTo(90, 600); g.stroke();
  } else if (sp.top === 'cardigan') {
    g.beginPath(); g.moveTo(-34, 432); g.lineTo(34, 432); g.lineTo(26, 650); g.lineTo(-26, 650); g.closePath(); fillStroke(g, lg(g, -34, 0, 34, 0, [[0, shade(sp.inner, 0.1)], [1, shade(sp.inner, -0.12)]]), 4);
    for (const k of [-1, 1]) { g.strokeStyle = shade(c, -0.3); g.lineWidth = 9; g.beginPath(); g.moveTo(k * 36, 432); g.lineTo(k * 28, 650); g.stroke(); }
    for (let i = 0; i < 4; i++) ball(g, -30, 480 + i * 44, 7, '#d8d0c0');
    g.strokeStyle = shade(c, -0.25); g.lineWidth = 6; g.beginPath(); g.moveTo(-100, 636); g.lineTo(100, 636); g.stroke();
  } else if (sp.top === 'flannel') {
    g.save(); g.beginPath(); g.moveTo(-104, 440); g.bezierCurveTo(-60, 418, 60, 418, 104, 440); g.lineTo(100, 650); g.lineTo(-100, 650); g.closePath(); g.clip();
    g.fillStyle = 'rgba(10,30,18,0.42)'; for (let x = -120; x < 130; x += 46) g.fillRect(x, 400, 16, 260); for (let y = 450; y < 660; y += 46) g.fillRect(-130, y, 260, 16);
    g.fillStyle = 'rgba(200,230,200,0.22)'; for (let x = -100; x < 130; x += 46) g.fillRect(x, 400, 4, 260); for (let y = 472; y < 660; y += 46) g.fillRect(-130, y, 260, 4); g.restore();
    g.beginPath(); g.moveTo(-34, 432); g.lineTo(34, 432); g.lineTo(30, 650); g.lineTo(-30, 650); g.closePath(); fillStroke(g, lg(g, -34, 0, 34, 0, [[0, shade(sp.inner, 0.1)], [1, shade(sp.inner, -0.12)]]), 4);
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 70, 420); g.lineTo(k * 28, 432); g.lineTo(k * 46, 500); g.closePath(); fillStroke(g, shade(c, -0.08), 4); }
    g.beginPath(); g.moveTo(-40, 432); g.quadraticCurveTo(0, 462, 40, 432); g.strokeStyle = OL; g.lineWidth = 4; g.stroke();
  } else if (sp.top === 'tee' || sp.top === 'long') {
    g.beginPath(); g.moveTo(-40, 432); g.quadraticCurveTo(0, 470, 40, 432); g.strokeStyle = OL; g.lineWidth = 5; g.stroke();
  } else if (sp.top === 'stripe') {
    g.save(); g.clip(); g.fillStyle = sp.col2; for (let y = 460; y < 660; y += 34) g.fillRect(-140, y, 280, 13); g.restore();
    g.beginPath(); g.moveTo(-40, 432); g.quadraticCurveTo(0, 465, 40, 432); g.strokeStyle = OL; g.lineWidth = 5; g.stroke();
  } else if (sp.top === 'coat') {
    g.strokeStyle = OL; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 440); g.lineTo(0, 735); g.stroke();
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) ball(g, s * 22, 480 + i * 55, 8, '#e3b941');
    g.beginPath(); g.moveTo(-50, 425); g.lineTo(0, 500); g.lineTo(50, 425); g.closePath(); fillStroke(g, '#f2f2f2', 4);
  } else if (sp.top === 'dress') {
    g.beginPath(); g.moveTo(-40, 432); g.quadraticCurveTo(0, 470, 40, 432); g.strokeStyle = OL; g.lineWidth = 5; g.stroke();
    g.strokeStyle = shade(c, -0.25); g.lineWidth = 8; g.beginPath(); g.moveTo(-98, 600); g.lineTo(98, 600); g.stroke();
    if (sp.batik) { g.save(); g.beginPath(); g.moveTo(-104, 440); g.bezierCurveTo(-60, 418, 60, 418, 104, 440); g.lineTo(150, 810); g.lineTo(-150, 810); g.closePath(); g.clip(); g.fillStyle = sp.batik; g.strokeStyle = sp.batik; g.lineWidth = 4; for (let y = 470; y < 830; y += 52) for (let x = -150; x < 160; x += 52) { const ox = ((y / 52) % 2) * 26; ell(g, x + ox, y, 9, 9); g.fill(); g.beginPath(); g.arc(x + ox, y, 18, 0, Math.PI * 2); g.stroke(); } g.restore(); }
    if (sp.apron) { g.beginPath(); g.moveTo(-70, 520); g.lineTo(70, 520); g.lineTo(98, 800); g.quadraticCurveTo(0, 820, -98, 800); g.closePath(); fillStroke(g, sp.apron, 4); g.beginPath(); g.roundRect(-40, 640, 80, 50, 8); fillStroke(g, shade(sp.apron, -0.06), 3); }
  } else if (sp.top === 'hoodie') {
    g.beginPath(); g.moveTo(-86, 418); g.quadraticCurveTo(0, 500, 86, 418); g.quadraticCurveTo(0, 392, -86, 418); fillStroke(g, shade(c, -0.15), 4);
    g.strokeStyle = sp.strings || '#f2f2f2'; g.lineWidth = 6; for (const s_ of [-1, 1]) { g.beginPath(); g.moveTo(s_ * 22, 455); g.lineTo(s_ * 26, 530); g.stroke(); ball(g, s_ * 26, 534, 6, sp.strings || '#f2f2f2'); }
    g.beginPath(); g.moveTo(-62, 560); g.lineTo(62, 560); g.lineTo(76, 630); g.lineTo(-76, 630); g.closePath(); fillStroke(g, shade(c, -0.08), 4);
  } else if (sp.top === 'army') {
    g.beginPath(); g.moveTo(-46, 424); g.lineTo(0, 480); g.lineTo(46, 424); g.closePath(); fillStroke(g, shade(c, -0.2), 4);
    g.strokeStyle = OL; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 480); g.lineTo(0, 650); g.stroke();
    for (const s_ of [-1, 1]) { g.beginPath(); g.roundRect(s_ * 58 - 26, 490, 52, 46, 6); fillStroke(g, shade(c, -0.08), 3); }
    for (let i = 0; i < 3; i++) ball(g, 0, 505 + i * 45, 7, '#c9a94a');
    g.fillStyle = '#5a4228'; g.fillRect(-102, 598, 204, 22); g.beginPath(); g.roundRect(-16, 594, 32, 30, 4); fillStroke(g, '#c9a94a', 3);
  } else if (sp.top === 'labcoat') {
    g.beginPath(); g.moveTo(-34, 430); g.lineTo(34, 430); g.lineTo(0, 540); g.closePath(); fillStroke(g, sp.inner, 4);
    g.strokeStyle = OL; g.lineWidth = 4; g.beginPath(); g.moveTo(-34, 430); g.lineTo(-8, 650); g.moveTo(34, 430); g.lineTo(8, 650); g.stroke();
    g.beginPath(); g.roundRect(44, 520, 40, 44, 5); fillStroke(g, '#eef0f3', 3); g.strokeStyle = '#3a6aa0'; g.lineWidth = 5; g.beginPath(); g.moveTo(56, 512); g.lineTo(56, 540); g.stroke();
  } else if (sp.top === 'vest') {
    g.beginPath(); g.moveTo(-30, 430); g.lineTo(30, 430); g.lineTo(26, 650); g.lineTo(-26, 650); g.closePath(); fillStroke(g, sp.inner, 4);
    for (const s of [-1, 1]) { g.beginPath(); g.roundRect(s * 62 - 22, 540, 44, 40, 5); fillStroke(g, shade(c, -0.1), 3); }
  }
}

/** Draw a character into g (design 600x1000). ps: pose state. */
/** 25 Des 2026: masker snorkel kartun (lensa biru bening di atas kedua mata, bingkai kuning, tali hitam, pipa snorkel di sisi kanan penonton). */
function snorkelMask(g, ps) { const lk = ps.look || [0, 0]; const ox = lk[0] * 9, ey = 268 + lk[1] * 6;
  g.strokeStyle = '#1e1f26'; g.lineWidth = 16; g.beginPath(); g.moveTo(-150, ey - 30); g.quadraticCurveTo(-158, ey - 6, -150, ey + 14); g.stroke(); g.beginPath(); g.moveTo(150, ey - 30); g.quadraticCurveTo(158, ey - 6, 150, ey + 14); g.stroke();
  g.beginPath(); g.roundRect(-118 + ox, ey - 62, 236, 116, 46); fillStroke(g, '#f2c230', 6);
  g.beginPath(); g.roundRect(-104 + ox, ey - 50, 208, 92, 36); g.fillStyle = 'rgba(150,215,240,0.42)'; g.fill(); g.lineWidth = 4; g.strokeStyle = OL; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.roundRect(-90 + ox, ey - 42, 60, 14, 7); g.fill();
  g.beginPath(); g.moveTo(-12 + ox, ey + 42); g.quadraticCurveTo(ox, ey + 70, 12 + ox, ey + 42); fillStroke(g, '#f2c230', 5);
  g.lineCap = 'round'; g.strokeStyle = OL; g.lineWidth = 30; g.beginPath(); g.moveTo(40, 352); g.quadraticCurveTo(150, 360, 158, 250); g.lineTo(162, 60); g.stroke();
  g.strokeStyle = '#2bb3a3'; g.lineWidth = 20; g.stroke(); g.fillStyle = '#f2c230'; g.beginPath(); g.roundRect(146, 40, 34, 40, 8); g.fill(); g.lineWidth = 5; g.strokeStyle = OL; g.stroke(); g.lineCap = 'butt'; }
export function drawChar(g, sp, ps = {}) {
  if (sp.hair === 'wavy') sp = { ...sp, _tuft: ps.tuft ?? (ps.expr === 'shock' ? 1 : 0) };
  const t = ps.t || 0, step = ps.step ?? null;
  g.save(); g.translate(300, 0);
  const bob = (ps.bob || 0) * 1000 + (step !== null ? -Math.abs(Math.sin(step * Math.PI * 2)) * 12 : 0);
  g.translate(0, bob);
  g.translate(0, 965); g.rotate(R(ps.tilt || 0)); g.translate(0, -965);
  // legs
  const legBottom = 935; const sw = step !== null ? Math.sin(step * Math.PI * 2) * 16 : 0;
  if (!ps.sit) for (const s of [-1, 1]) {
    const hx = s * 44, hy = sp.top === 'dress' ? 800 : 640; const a = R(sw * s);
    const fx = hx + Math.sin(a) * (legBottom - hy) + s * 4, fy = legBottom - (1 - Math.cos(a)) * 30;
    if (sp.shorts) { const mx = hx + (fx - hx) * 0.42, my = hy + (fy - hy) * 0.42; tube(g, mx, my, fx, fy, 30, sp.skin); tube(g, hx, hy, mx + s * 6, my, 54, sp.pants); }
    else tube(g, hx, hy, fx, fy, sp.top === 'dress' ? 26 : 46, sp.top === 'dress' ? sp.skin : sp.pants);
    if (sp.cargo && !sp.shorts) { const px = hx + (fx - hx) * 0.42 + s * 16, py = hy + (fy - hy) * 0.42; g.beginPath(); g.roundRect(px - 20, py - 26, 40, 54, 6); fillStroke(g, shade(sp.pants, 0.1), 4);
      g.strokeStyle = shade(sp.pants, -0.3); g.lineWidth = 3; g.beginPath(); g.moveTo(px - 20, py - 12); g.lineTo(px + 20, py - 12); g.stroke(); }
    if (sp.pstripe && !sp.shorts) { g.strokeStyle = sp.pstripe; g.lineWidth = 4; for (const o of [-9, 9]) { g.beginPath(); g.moveTo(hx + o, hy + 10); g.lineTo(fx + o, fy - 6); g.stroke(); } }
    ell(g, fx + s * 10, fy + 20, 46, 24); fillStroke(g, lg(g, 0, fy, 0, fy + 40, [[0, shade(sp.shoes, 0.25)], [1, shade(sp.shoes, -0.2)]]), 5);
    if (sp.sole) { g.fillStyle = sp.sole; g.fillRect(fx + s * 10 - 40, fy + 30, 80, 6); }
  }
  if (sp.sarung && !ps.sit) { g.beginPath(); g.moveTo(-104, 600); g.lineTo(104, 600); g.lineTo(118, 850); g.quadraticCurveTo(0, 868, -118, 850); g.closePath(); fillStroke(g, sp.sarung, 6);
    g.save(); g.clip(); g.strokeStyle = shade(sp.sarung, -0.3); g.lineWidth = 9; for (let x = -130; x < 140; x += 46) { g.beginPath(); g.moveTo(x, 600); g.lineTo(x + 8, 870); g.stroke(); } for (let y = 640; y < 870; y += 46) { g.beginPath(); g.moveTo(-130, y); g.lineTo(130, y); g.stroke(); } g.restore();
    g.beginPath(); g.moveTo(-104, 600); g.lineTo(104, 600); g.strokeStyle = OL; g.lineWidth = 6; g.stroke(); }
  // back arm order: draw arms after torso so hands read in front
  hairBack(g, sp);
  if (sp.pack && !ps.back) { g.beginPath(); g.roundRect(-168, 450, 92, 196, 30); fillStroke(g, lg(g, -168, 0, -76, 0, [[0, shade(sp.pack, -0.25)], [1, sp.pack]]), 5);
    g.beginPath(); g.roundRect(-170, 560, 50, 62, 12); fillStroke(g, shade(sp.pack, -0.12), 4);
    g.strokeStyle = '#c8ccd2'; g.lineWidth = 4; g.beginPath(); g.moveTo(-150, 640); g.lineTo(-156, 676); g.stroke();
    g.strokeStyle = OL; g.lineWidth = 6; g.beginPath(); g.moveTo(-158, 700); g.lineTo(-166, 722); g.stroke();
    ell(g, -154, 690, 13, 13); g.fillStyle = 'rgba(200,236,255,0.9)'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#d8b040'; g.stroke(); }
  torso(g, sp);
  // neck + head
  g.save(); g.translate(0, 420); g.rotate(R(ps.headTilt || 0)); g.translate(0, -420);
  tube(g, 0, 380, 0, 430, 30, sp.skin);
  ell(g, 0, 255, 152, 150); fillStroke(g, rg(g, 0, 255, 10, 160, [[0, shade(sp.skin, 0.35)], [0.7, sp.skin], [1, shade(sp.skin, -0.12)]], -50, 190), 6);
  if (sp.hair !== 'captain' && sp.hair !== 'hat' && sp.hair !== 'slouch' && sp.hair !== 'kerudung' && sp.hair !== 'fullface') { for (const s of [-1, 1]) { ell(g, s * 150, 278, 18, 26); fillStroke(g, shade(sp.skin, -0.05), 4); } }
  if (ps.back) { const hc = sp.hair === 'satpam' ? '#24305a' : sp.hairCol; ell(g, 0, 246, 158, 156);
    fillStroke(g, lg(g, -150, 120, 150, 380, [[0, shade(hc, 0.3)], [0.5, hc], [1, shade(hc, -0.3)]]), 6);
    if (sp.hair === 'helmet') { g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-60, 150, 120, 30, 10); g.fill(); g.beginPath(); g.moveTo(-158, 300); g.quadraticCurveTo(0, 360, 158, 300); g.lineWidth = 10; g.strokeStyle = '#1e1f26'; g.stroke(); }
    if (sp.hair === 'bun') ball(g, 0, 210, 52, sp.hairCol); if (sp.hair === 'halfup') ball(g, 0, 190, 38, sp.hairCol); }
  else { if (!sp.faceless) face(g, sp, ps, t); else { ell(g, 0, 300, 120, 80); g.fillStyle = 'rgba(30,30,40,0.18)'; g.fill(); }
  hairFront(g, sp);
  if (ps.mask) snorkelMask(g, ps);
  const fo = ps.foam || 0; if (fo > 0) { g.globalAlpha = fo; for (const [x, y, r] of [[-110, 330, 40], [-80, 375, 44], [-30, 398, 46], [30, 398, 46], [80, 375, 44], [110, 330, 40], [0, 372, 34], [-120, 290, 28], [120, 290, 28]]) { ell(g, x, y, r, r * 0.85); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#c8d0dc'; g.stroke(); }
    if (ps.foamCut) { g.save(); g.globalAlpha = 1; g.fillStyle = shade(sp.skin, 0.1); g.beginPath(); g.roundRect(-150 + 0, 300, ps.foamCut * 300, 120, 30); g.restore(); } g.globalAlpha = 1; } }
  if (sp.phones) { g.strokeStyle = OL; g.lineWidth = 22; g.beginPath(); g.arc(0, 250, 172, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); g.strokeStyle = '#3a3e48'; g.lineWidth = 12; g.stroke();
    for (const k of [-1, 1]) { g.beginPath(); g.roundRect(k * 160 - 28, 215, 56, 100, 22); fillStroke(g, '#2a2e38', 6); } }
  if (ps.sweat) { g.beginPath(); g.moveTo(130, 170); g.quadraticCurveTo(146, 205, 130, 215); g.quadraticCurveTo(114, 205, 130, 170); fillStroke(g, '#bfe6ff', 3); }
  g.restore();
  // shoulders + arms
  const hL = arm(g, -1, ps.L || 'hang', sp, t, step), hR = arm(g, 1, ps.R || 'hang', sp, t, step !== null ? step + 0.5 : null);
  for (const s of [-1, 1]) ball(g, s * 112, 452, 40, sp.pads);
  if (ps.phone) phoneInHand(g, hR[0], hR[1], ps.phoneGlow !== false);
  if (ps.propL) ps.propL(g, hL[0], hL[1]);
  if (ps.propR) ps.propR(g, hR[0], hR[1]);
  if (sp.watch) { ell(g, hL[0], hL[1] - 28, 24, 11); g.lineWidth = 12; g.strokeStyle = sp.watch; g.stroke(); ell(g, hL[0] - 2, hL[1] - 30, 12, 12); fillStroke(g, '#f4f0e6', 4); }
  if (sp.bangle) { ell(g, hL[0], hL[1] - 26, 22, 10); g.lineWidth = 9; g.strokeStyle = '#9a6a3a'; g.stroke(); }
  g.restore();
}
export { shade, OL, ell, fillStroke, lg, rg, ball, tube };
