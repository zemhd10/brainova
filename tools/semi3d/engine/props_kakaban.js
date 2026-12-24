// Fakta "Danau Ubur-Ubur Kakaban" (Brainova × Arka, tayang 25 Des 2026). Design space dw x 1000. Pakai world_kakaban.js.
// HUD: mapCard(k, zoom, ph) peta Nusantara kartun + pin Kalimantan Timur → inset gugus Derawan (Kakaban, Derawan, Maratua, Sangalaki; bentuk disederhanakan),
//      atolCard(k1, k2, k3, ph) penampang: atol + laguna terbuka → terangkat (panah) → laguna tertutup jadi danau, air laut terkunci,
//      payauCard(k, mix, ph) hujan + air tanah masuk danau, warna air bergeser (asin → payau),
//      fourCard(n, ph) empat ubur-ubur gaya sendiri (berbintik, bulat bening, kotak kecil, terbalik di dasar) dengan angka 1–4,
//      islandCard(k, ph) danau dari atas, "tembok" pulau; ikan/penyu pemangsa generik di laut luar memantul,
//      stingCard(k, ph) tentakel kartun + meteran kekuatan sengat merah → hijau + jam pasir berputar.
// Semua kartu punya gerak pelan (ph) supaya tidak terbaca frame beku; tidak ada kedip per frame. Bukan salinan foto/peta resmi.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const S = (x) => { x = C(x); return x * x * (3 - 2 * x); };
const B = (x) => { x = C(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const TAU = Math.PI * 2;
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fff8e8', y = 60, h = 880) => { g.beginPath(); g.roundRect(24, y, dw - 48, h, 50); fillStroke(g, bg, 10); };
const clipP = (g, dw) => { g.save(); g.beginPath(); g.roundRect(30, 66, dw - 60, 868, 46); g.clip(); };
function poly(g, pts, fill = '#9ccc6a', lw = 6) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); fillStroke(g, fill, lw); }
/** generic cartoon jellyfish (bell + 4 wavy arms), type: 'spot' | 'moon' | 'box' | 'upside' */
export function jelly(g, x, y, s, type = 'spot', ph = 0) { g.save(); g.translate(x, y); g.scale(s, s); const p = Math.sin(ph * TAU);
  const bodyC = { spot: '#f2c890', moon: 'rgba(220,240,255,0.75)', box: 'rgba(200,230,255,0.8)', upside: '#c8d89a' }[type];
  if (type === 'upside') { // bell down on the sand, arms up like a little bush
    g.fillStyle = '#e8d8a8'; g.fillRect(-120, 40, 240, 30);
    for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.36; g.beginPath(); g.moveTo(0, 20); g.quadraticCurveTo(Math.cos(a) * 50 + 10 * p, 20 + Math.sin(a) * 50, Math.cos(a) * 85, 20 + Math.sin(a) * 85); g.lineWidth = 22; g.strokeStyle = OL; g.stroke(); g.lineWidth = 14; g.strokeStyle = '#8ab86a'; g.stroke();
      ball(g, Math.cos(a) * 85, 20 + Math.sin(a) * 85, 13, '#a8d47a'); }
    ell(g, 0, 32, 80, 22); fillStroke(g, bodyC, 6); g.restore(); return; }
  const w = type === 'box' ? 62 : 90, h = type === 'box' ? 80 : 62 * (1 + 0.1 * p);
  for (let k = 0; k < 4; k++) { const ax = (k - 1.5) * w * 0.4; g.beginPath(); g.moveTo(ax, 0); for (let i = 1; i <= 6; i++) g.lineTo(ax + Math.sin(i * 1.1 + ph * TAU + k) * 10, i * (type === 'box' ? 26 : 18)); g.lineWidth = type === 'box' ? 5 : 14; g.strokeStyle = type === 'spot' ? '#d89a58' : 'rgba(150,190,230,0.9)'; g.stroke(); }
  g.beginPath(); if (type === 'box') { g.moveTo(-w, 0); g.lineTo(-w * 0.9, -h); g.quadraticCurveTo(0, -h * 1.15, w * 0.9, -h); g.lineTo(w, 0); g.closePath(); } else { g.moveTo(-w, 0); g.bezierCurveTo(-w, -h * 1.4, w, -h * 1.4, w, 0); g.quadraticCurveTo(0, 14, -w, 0); }
  fillStroke(g, bodyC, 6);
  if (type === 'spot') { g.fillStyle = '#fff8e0'; for (const [sx, sy, r] of [[-40, -30, 9], [-8, -50, 8], [28, -36, 10], [50, -14, 7], [-58, -10, 7], [8, -20, 7]]) { ell(g, sx, sy, r, r); g.fill(); } }
  if (type === 'moon') { g.strokeStyle = 'rgba(210,120,200,0.8)'; g.lineWidth = 6; for (const sx of [-30, -10, 10, 30]) { ell(g, sx, -26, 10, 10); g.stroke(); } }
  g.restore(); }
/** map of the archipelago with a pin on East Kalimantan; zoom 0..1 opens the Derawan inset */
export const mapCard = (k = 1, zoom = 0, ph = 0) => (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = '#7ac0e8'; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  clipP(g, dw); g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 3; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, 140 + i * 110); g.lineTo(dw, 140 + i * 110); g.stroke(); }
  const sx = dw / 1000; g.save(); g.scale(sx, 1); g.translate(0, -60);
  poly(g, [[40, 250], [110, 300], [200, 400], [280, 520], [310, 590], [270, 600], [200, 520], [120, 420], [50, 330], [20, 270]]);
  poly(g, [[300, 640], [420, 625], [560, 640], [600, 668], [540, 690], [420, 685], [320, 675]]);
  poly(g, [[350, 300], [480, 240], [560, 280], [590, 400], [540, 520], [440, 540], [370, 470], [340, 380]]);
  poly(g, [[480, 240], [560, 280], [590, 400], [540, 520], [520, 470], [520, 330]], '#ffd25a', 6); // East Kalimantan highlight
  poly(g, [[640, 330], [700, 310], [690, 390], [740, 400], [760, 450], [710, 440], [690, 520], [660, 480], [650, 420]]);
  poly(g, [[610, 675], [640, 672], [645, 690], [612, 692]]); poly(g, [[655, 678], [690, 676], [690, 694], [657, 694]]); poly(g, [[705, 672], [790, 664], [800, 690], [720, 698]]); poly(g, [[820, 690], [900, 686], [905, 702], [822, 704]]);
  poly(g, [[860, 330], [960, 360], [1000, 420], [1000, 560], [930, 520], [880, 440], [850, 380]]);
  // pin + string (Derawan islands off the east coast)
  const px = 604, py = 322, pk = S(k);
  if (pk > 0) { g.strokeStyle = '#d82a2a'; g.lineWidth = 6; g.beginPath(); g.moveTo(px, py); g.lineTo(px + (900 - px) * pk, py - (py - 180) * pk); g.stroke();
    ell(g, px, py, 14 * B(k), 14 * B(k)); fillStroke(g, '#e0362f', 5); }
  txt(g, 'KALIMANTAN', 450, 400, 34, '#3a5a2a'); txt(g, 'TIMUR', 545, 445, 30, '#7a5a10');
  g.restore();
  const z = S(zoom); if (z > 0) { const cx = dw / 2 + 90, cy = 640; g.save(); g.translate(cx, cy); g.scale(0.4 + 0.6 * z, 0.4 + 0.6 * z); g.globalAlpha = C(zoom * 1.5); const W = 560, H = 420;
    g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 30); fillStroke(g, '#5ab0e0', 10);
    g.save(); g.beginPath(); g.roundRect(-W / 2, -H / 2, W, H, 30); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.3)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-W / 2, -H / 2 + 40 + i * 70 + 8 * Math.sin(ph * TAU + i)); g.lineTo(W / 2, -H / 2 + 40 + i * 70 + 8 * Math.sin(ph * TAU + i + 1)); g.stroke(); } g.restore();
    // small islands (simplified shapes)
    poly(g, [[-220, -120], [-170, -140], [-150, -110], [-190, -95]], '#9ccc6a', 5); txt(g, 'Derawan', -185, -60, 30, '#24305a');
    poly(g, [[150, -150], [190, -160], [230, -120], [215, -60], [195, -100], [170, -120]], '#9ccc6a', 5); txt(g, 'Maratua', 200, -20, 30, '#24305a');
    poly(g, [[-160, 120], [-130, 110], [-120, 135], [-150, 145]], '#9ccc6a', 5); txt(g, 'Sangalaki', -140, 175, 28, '#24305a');
    // Kakaban: island ring with the lake inside, highlighted
    const kx = 30, ky = 30; g.save(); g.translate(kx, ky); g.rotate(0.2); ell(g, 0, 0, 92, 66); fillStroke(g, '#7ab84a', 6); ell(g, -6, 2, 56, 36); fillStroke(g, '#3aa894', 5); g.restore();
    g.strokeStyle = '#e0362f'; g.lineWidth = 8; ell(g, kx, ky, 128 + 6 * Math.sin(ph * TAU), 100 + 6 * Math.sin(ph * TAU)); g.stroke();
    txtO(g, 'KAKABAN', kx, ky + 140, 46, '#ffe81a', 10); g.restore(); }
  g.restore(); };
/** atoll cross-section: k1 atoll + open lagoon, k2 uplift (arrows), k3 lagoon closed, sea water locked */
export const atolCard = (k1 = 1, k2 = 0, k3 = 0, ph = 0) => (g, dw) => { panel(g, dw, '#dff1fa'); clipP(g, dw);
  const sea0 = 560, lift = 150 * S(k2), cx = dw / 2;
  // sky / sea
  g.fillStyle = '#bfe6fa'; g.fillRect(0, 60, dw, sea0 - 60);
  const sea = g.createLinearGradient(0, sea0, 0, 940); sea.addColorStop(0, '#3a9ad0'); sea.addColorStop(1, '#1a4a8a'); g.fillStyle = sea; g.fillRect(0, sea0, dw, 900);
  // waves on the surface
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 5; g.beginPath(); for (let x = 30; x < dw - 30; x += 10) { const y = sea0 + 5 * Math.sin(x * 0.05 + ph * TAU); x === 30 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  // reef ring cross-section: two rims + floor between, lifted by k2
  const rimH = 28 + 30 * S(k3), base = 880 - lift;
  const rim = (x0) => { g.beginPath(); g.moveTo(x0 - 130, 940); g.lineTo(x0 - 90, sea0 - lift - rimH * 0.2 + 30); g.quadraticCurveTo(x0, sea0 - lift - rimH, x0 + 90, sea0 - lift - rimH * 0.2 + 30); g.lineTo(x0 + 130, 940); g.closePath(); fillStroke(g, lg(g, 0, sea0 - 200, 0, 940, [[0, '#e8d8a8'], [1, '#b89a6a']]), 7); };
  // lagoon water inside (closed when k3)
  const lagTop = sea0 - lift * 0.45 * S(k3);
  g.fillStyle = mix('#3a9ad0', '#3aa894', S(k3)); g.fillRect(cx - 200, Math.min(sea0, lagTop) - (S(k3) * 6), 400, 940);
  g.beginPath(); g.moveTo(cx - 230, 940); g.lineTo(cx - 230, base); g.quadraticCurveTo(cx, base + 40, cx + 230, base); g.lineTo(cx + 230, 940); g.closePath(); fillStroke(g, '#c8b080', 6);
  rim(cx - 260); rim(cx + 260);
  // trees on rims after uplift
  if (k2 > 0.5) for (const x0 of [cx - 260, cx + 260]) for (const dx of [-40, 0, 40]) { const a = S((k2 - 0.5) * 2); ball(g, x0 + dx, sea0 - lift - rimH - 18 * a + 10, 26 * a, '#4a8a3a'); }
  // opening in the ring (gap) closes with k3: a channel through the right rim
  if (k3 < 1) { g.fillStyle = '#3a9ad0'; g.globalAlpha = 1 - S(k3); g.fillRect(cx + 200, sea0 - lift + 10, 130, 60); g.globalAlpha = 1; }
  // arrows up during uplift
  if (k2 > 0 && k2 < 1) { const a = Math.sin(k2 * Math.PI); g.globalAlpha = a; for (const x0 of [cx - 300, cx, cx + 300]) { g.fillStyle = '#ffd21a'; g.beginPath(); g.moveTo(x0, 760 - lift); g.lineTo(x0 - 40, 820 - lift); g.lineTo(x0 - 16, 820 - lift); g.lineTo(x0 - 16, 900 - lift); g.lineTo(x0 + 16, 900 - lift); g.lineTo(x0 + 16, 820 - lift); g.lineTo(x0 + 40, 820 - lift); g.closePath(); fillStroke(g, '#ffd21a', 5); } g.globalAlpha = 1; }
  // labels
  g.globalAlpha = S(k1); txt(g, k3 > 0.5 ? 'DANAU' : 'LAGUNA', cx, Math.min(sea0, lagTop) + 70, 44, '#ffffff'); if (k3 > 0.5) txt(g, '(air laut terkunci)', cx, Math.min(sea0, lagTop) + 120, 32, '#ffffff');
  txt(g, k2 > 0.5 ? 'PULAU TERANGKAT' : 'CINCIN KARANG (ATOL)', cx, 150, 50, '#24305a'); g.globalAlpha = 1;
  if (k3 > 0.6) { g.save(); g.globalAlpha = S((k3 - 0.6) * 2.5); ell(g, cx + 300, 250, 40, 40); g.lineWidth = 10; g.strokeStyle = '#e0362f'; g.stroke(); g.fillStyle = '#e0362f'; g.fillRect(cx + 266, 245, 68, 10); g.restore(); }
  g.restore(); };
function mix(a, b, t) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), Bc = p(b); return '#' + A.map((v, i) => Math.round(v + (Bc[i] - v) * C(t)).toString(16).padStart(2, '0')).join(''); }
/** rain + groundwater mixing into the lake; mix 0..1 shifts colour from salty blue to brackish green */
export const payauCard = (k = 1, mx = 0, ph = 0) => (g, dw) => { panel(g, dw, '#e8f4f0'); clipP(g, dw); const cx = dw / 2;
  // cloud + rain
  g.fillStyle = '#c8d4e0'; for (const [x, y, r] of [[cx - 120, 170, 70], [cx - 40, 140, 90], [cx + 60, 160, 80], [cx + 140, 185, 60]]) { ell(g, x, y, r, r * 0.7); g.fill(); }
  g.strokeStyle = '#5a7ab0'; g.lineWidth = 6; for (let i = 0; i < 12; i++) { const x = cx - 170 + i * 30, y0 = 230 + ((ph * 300 + i * 47) % 140) * S(k); g.beginPath(); g.moveTo(x, y0); g.lineTo(x - 6, y0 + 30); g.stroke(); }
  // ground + lake basin
  g.fillStyle = '#b89a6a'; g.fillRect(0, 470, dw, 600); g.fillStyle = '#7ab84a'; g.fillRect(0, 450, dw, 30);
  g.beginPath(); g.moveTo(cx - 300, 470); g.quadraticCurveTo(cx, 780, cx + 300, 470); g.closePath(); fillStroke(g, mix('#3a8ad0', '#3aa894', S(mx)), 7);
  // groundwater arrows (seeping in from the sides)
  const a = S(k); g.strokeStyle = '#5ab0ff'; g.lineWidth = 12; g.setLineDash([24, 18]); g.lineDashOffset = -ph * 200;
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(cx + sd * 440, 720); g.quadraticCurveTo(cx + sd * 360, 640, cx + sd * (360 - 120 * a), 580); g.stroke(); }
  g.setLineDash([]);
  txt(g, 'AIR HUJAN', cx + 250, 120, 40, '#24305a'); txt(g, 'AIR TANAH', cx - 260, 800, 40, '#24305a'); txt(g, 'AIR TANAH', cx + 260, 800, 40, '#24305a');
  txtO(g, mx > 0.5 ? 'PAYAU' : 'ASIN', cx, 560, 70, mx > 0.5 ? '#c8f0a0' : '#bfe3ff', 12);
  g.restore(); };
/** four jellyfish types numbered 1-4, n 0..4 (fractional pop) */
export const fourCard = (n = 4, ph = 0) => (g, dw) => { panel(g, dw, '#1a4a5a'); clipP(g, dw);
  for (let i = 0; i < 14; i++) { ell(g, 80 + (i * 137) % (dw - 160), 900 - ((ph * 220 + i * 90) % 800), 6, 6); g.strokeStyle = 'rgba(200,240,255,0.5)'; g.lineWidth = 3; g.stroke(); }
  const T = ['spot', 'moon', 'box', 'upside'], pos = [[0.28, 330], [0.72, 330], [0.28, 690], [0.72, 690]];
  for (let i = 0; i < 4; i++) { const kk = C(n - i); if (kk <= 0) continue; const s = B(kk); const [px, py] = pos[i]; const x = dw * px, y = py + 10 * Math.sin((ph + i * 0.25) * TAU);
    jelly(g, x, y, (i === 2 ? 1.25 : i === 3 ? 1.1 : 1.35) * s, T[i], ph + i * 0.2);
    g.save(); g.globalAlpha = C(kk * 2); ell(g, x - 130, py - 110, 40, 40); fillStroke(g, '#ffd21a', 6); txt(g, String(i + 1), x - 130, py - 108, 52, '#24305a'); g.restore(); }
  g.restore(); };
/** top view: island ring with the lake, predators outside bounce off. k 0..1 approach/bounce, ph slow */
export const islandCard = (k = 1, ph = 0) => (g, dw) => { panel(g, dw, '#3a8ad0'); clipP(g, dw); const cx = dw / 2, cy = 500;
  g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 4; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(cx, cy, 330 + i * 40 + (ph * 40) % 40, 0, TAU); g.stroke(); }
  ell(g, cx, cy, 290, 230); fillStroke(g, '#7ab84a', 8); for (let i = 0; i < 22; i++) { const a = i / 22 * TAU; ball(g, cx + Math.cos(a) * 250, cy + Math.sin(a) * 195, 26, i % 2 ? '#4a8a3a' : '#56963f'); }
  ell(g, cx, cy, 190, 140); fillStroke(g, '#3aa894', 7);
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + ph * 0.6; jelly(g, cx + Math.cos(a) * 100 * (0.5 + (i % 3) * 0.25), cy + Math.sin(a) * 70 * (0.5 + (i % 3) * 0.25) + 10, 0.32, 'spot', ph + i * 0.1); }
  // predators: fish + turtle approach from outside and bounce back at the island wall
  const preds = [[-0.6, 'fish'], [0.9, 'turtle'], [2.4, 'fish'], [3.7, 'fish']];
  preds.forEach(([a0, type], i) => { const u = S(k); const bounce = Math.sin(Math.min(1, Math.max(0, (k - 0.15 * i) * 1.3)) * Math.PI); const R = 470 - 120 * bounce;
    const a = a0 + 0.05 * Math.sin(ph * TAU + i); const x = cx + Math.cos(a) * R * 1.05, y = cy + Math.sin(a) * R * 0.85;
    g.save(); g.translate(x, y); g.rotate(a + Math.PI); g.globalAlpha = 0.3 + 0.7 * u;
    if (type === 'fish') { g.beginPath(); g.ellipse(0, 0, 46, 22, 0, 0, TAU); fillStroke(g, '#6a7a8a', 5); g.beginPath(); g.moveTo(-40, 0); g.lineTo(-74, -22); g.lineTo(-74, 22); g.closePath(); fillStroke(g, '#5a6a7a', 5); ell(g, 26, -5, 5, 5); g.fillStyle = OL; g.fill(); }
    else { ell(g, 0, 0, 50, 40); fillStroke(g, '#6a8a4a', 5); for (const [dx, dy] of [[30, -36], [30, 36], [-30, -32], [-30, 32]]) { ell(g, dx, dy, 14, 10); fillStroke(g, '#8aa86a', 4); } ell(g, 58, 0, 18, 15); fillStroke(g, '#8aa86a', 4); }
    g.restore();
    if (bounce > 0.8) { g.save(); g.globalAlpha = (bounce - 0.8) * 5; g.strokeStyle = '#ffffff'; g.lineWidth = 6; const bx = cx + Math.cos(a) * 360, by = cy + Math.sin(a) * 300; for (let j = -1; j <= 1; j++) { g.beginPath(); g.moveTo(bx + Math.cos(a + j * 0.5) * 20, by + Math.sin(a + j * 0.5) * 20); g.lineTo(bx + Math.cos(a + j * 0.5) * 46, by + Math.sin(a + j * 0.5) * 46); g.stroke(); } g.restore(); } });
  g.restore(); };
/** sting strength meter: tentacle + meter red→green as hourglass turns; k 0..1 */
export const stingCard = (k = 0, ph = 0) => (g, dw) => { panel(g, dw, '#fff8e8'); clipP(g, dw); const u = S(k);
  // hourglass (left)
  g.save(); g.translate(220, 470); g.rotate(u * Math.PI * 2); g.beginPath(); g.moveTo(-90, -150); g.lineTo(90, -150); g.lineTo(14, 0); g.lineTo(90, 150); g.lineTo(-90, 150); g.lineTo(-14, 0); g.closePath(); fillStroke(g, 'rgba(220,240,255,0.9)', 8);
  g.fillStyle = '#f2c860'; g.beginPath(); g.moveTo(-60, -130 + 120 * ((u * 4) % 1)); g.lineTo(60, -130 + 120 * ((u * 4) % 1)); g.lineTo(10, -10); g.lineTo(-10, -10); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-70, 140); g.lineTo(70, 140); g.lineTo(0, 140 - 100 * ((u * 4) % 1)); g.closePath(); g.fill();
  g.fillStyle = '#8a5a3a'; g.fillRect(-110, -170, 220, 22); g.fillRect(-110, 148, 220, 22); g.restore();
  txt(g, 'RIBUAN GENERASI', 220, 700, 34, '#5a6a8a');
  // meter (right): vertical bar from red (top) to green (bottom), needle drops with u
  const mx = 640, top = 170, bot = 770; g.beginPath(); g.roundRect(mx - 60, top, 120, bot - top, 40); fillStroke(g, lg(g, 0, top, 0, bot, [[0, '#e0362f'], [0.5, '#ffd21a'], [1, '#3ab84a']]), 8);
  const ny = top + 40 + (bot - top - 80) * u; g.beginPath(); g.moveTo(mx - 110, ny); g.lineTo(mx - 64, ny - 24); g.lineTo(mx - 64, ny + 24); g.closePath(); fillStroke(g, '#24305a', 5);
  txt(g, 'SENGAT', mx, 120, 44, '#24305a'); txt(g, 'KUAT', mx + 130, top + 30, 34, '#e0362f', 'left'); txt(g, 'LEMAH', mx + 100, bot - 30, 34, '#2a8a3a', 'left');
  // tentacle at the bottom
  g.strokeStyle = '#d89a58'; g.lineWidth = 18; g.beginPath(); for (let x = 60; x < dw - 60; x += 12) { const y = 860 + 20 * Math.sin(x * 0.03 + ph * TAU); x === 60 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  for (let x = 90; x < dw - 60; x += 60) { const y = 860 + 20 * Math.sin(x * 0.03 + ph * TAU); ell(g, x, y, 9, 9); g.fillStyle = mix('#e0362f', '#3ab84a', u); g.fill(); }
  g.restore(); };
