// Fakta "Ilusi Bulan" (Brainova × Arka, tayang 20 Des 2026). Design space dw x 1000. Pakai world_arka.js (atap + markas; bulan oranye via state moonCol).
// Hand props: cameraBack (kamera generik tanpa logo + ransel, untuk Arka dilihat dari belakang), tubeBack (tabung kertas ke arah bulan, dari belakang),
//             paperRoll (kertas digulung di depan dada), tubeHand (tabung kertas di tangan, tampak depan).
// HUD: photoPair(stage, k), distCard(k, small), caseCard(k), whyCard(k), brainCard(k), tubeView(k).
// Figur sejarah = siluet generik (tanpa wajah nyata).
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panelD = (g, dw, bg = '#0c1028') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
const clip = (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip(); };
const rnd = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
function stars(g, x0, y0, w, h, n = 40, seed = 3) { const r = rnd(seed); g.fillStyle = '#ffffff'; for (let i = 0; i < n; i++) { g.globalAlpha = 0.35 + r() * 0.5; g.fillRect(x0 + r() * w, y0 + r() * h, 4, 4); } g.globalAlpha = 1; }
export function moon(g, x, y, r, col = 'white') { const st = col === 'orange' ? [[0, '#ffd08a'], [0.7, '#f4a050'], [1, '#d07a30']] : [[0, '#fffbe8'], [0.7, '#ece4c8'], [1, '#bdb49a']];
  if (col === 'orange') { g.fillStyle = rg(g, x, y, r, r * 1.6, [[0, 'rgba(255,170,90,.45)'], [1, 'rgba(255,170,90,0)']]); g.beginPath(); g.arc(x, y, r * 1.6, 0, 7); g.fill(); }
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); fillStroke(g, rg(g, x, y, r * 0.1, r, st, x - r * 0.3, y - r * 0.3), Math.max(4, r * 0.06));
  g.fillStyle = col === 'orange' ? 'rgba(170,90,40,.35)' : 'rgba(160,150,128,.45)'; for (const [a, b, c] of [[-0.3, -0.2, 0.22], [0.25, 0.1, 0.16], [-0.1, 0.35, 0.13], [0.35, -0.35, 0.1]]) { g.beginPath(); g.arc(x + a * r, y + b * r, c * r, 0, Math.PI * 2); g.fill(); } }
function earth(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); fillStroke(g, rg(g, x, y, r * 0.1, r, [[0, '#7ac8ff'], [0.8, '#2f7ad8'], [1, '#1a4a9a']], x - r * 0.3, y - r * 0.3), Math.max(5, r * 0.04));
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip(); g.fillStyle = '#4fb85a'; for (const [a, b, c, d] of [[-0.4, -0.3, 0.35, 0.25], [0.3, 0.2, 0.3, 0.4], [-0.1, 0.5, 0.25, 0.15]]) { ell(g, x + a * r, y + b * r, c * r, d * r); g.fill(); } g.restore(); }
function skyline(g, x0, w, base, seed = 5) { const r = rnd(seed); let x = x0; while (x < x0 + w) { const bw = 40 + r() * 50, bh = 50 + r() * 120; g.fillStyle = '#151b36'; g.fillRect(x, base - bh, bw, bh + 4);
  g.fillStyle = '#ffd86a'; for (let yy = base - bh + 12; yy < base - 10; yy += 22) for (let xx = x + 8; xx < x + bw - 10; xx += 16) if (r() < 0.35) g.fillRect(xx, yy, 7, 9); x += bw + 4; } }
// ---------- hand props ----------
// back view: backpack (teal, one strap on right shoulder) drawn over the hoodie back — used with spec { ...CAST.arkabv, qlogo: null }
function packBack(g) { g.beginPath(); g.roundRect(-78, 470, 156, 190, 34); fillStroke(g, lg(g, -78, 0, 78, 0, [[0, shade('#2bb3a3', -0.2)], [1, '#2bb3a3']]), 5);
  g.beginPath(); g.roundRect(-56, 560, 112, 74, 14); fillStroke(g, shade('#2bb3a3', -0.12), 4);
  g.strokeStyle = shade('#2bb3a3', -0.35); g.lineWidth = 16; g.beginPath(); g.moveTo(60, 478); g.quadraticCurveTo(92, 440, 100, 420); g.stroke();
  g.strokeStyle = '#c8ccd2'; g.lineWidth = 4; g.beginPath(); g.moveTo(-50, 650); g.lineTo(-56, 690); g.stroke(); ell(g, -58, 704, 13, 13); g.fillStyle = 'rgba(200,236,255,0.9)'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#d8b040'; g.stroke(); }
export const cameraBack = mk('camB', (g, x, y) => { packBack(g); ball(g, x, y, 22, '#ffffff');
  g.save(); g.translate(x - 48, y - 86); g.rotate(-0.08); g.beginPath(); g.roundRect(-70, -44, 140, 88, 16); fillStroke(g, lg(g, 0, -44, 0, 44, [[0, '#4a4e58'], [1, '#1e2028']]), 5);
  g.beginPath(); g.roundRect(-50, -58, 40, 16, 5); fillStroke(g, '#3a3e48', 4); g.fillStyle = '#9ab0c8'; g.fillRect(-46, -30, 92, 56); g.fillStyle = 'rgba(255,190,110,.9)'; g.beginPath(); g.arc(0, -2, 15, 0, 7); g.fill(); g.restore(); });
export const tubeBack = mk('tubB', (g, x, y) => { packBack(g); ball(g, x, y, 22, '#ffffff');
  g.save(); g.translate(x - 20, y - 70); g.rotate(-0.75); g.beginPath(); g.roundRect(-40, -26, 170, 52, 10); fillStroke(g, lg(g, 0, -26, 0, 26, [[0, '#fffbe8'], [1, '#e8dcb4']]), 5);
  g.strokeStyle = 'rgba(122,138,176,.7)'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-30 + i * 40, -24); g.lineTo(-10 + i * 40, 24); g.stroke(); } ell(g, 132, 0, 9, 26); g.fillStyle = '#2a2030'; g.fill(); g.restore(); });
export const paperRoll = mk('pRl', (g, x, y) => { g.save(); g.translate(x + 20, y - 40); g.rotate(-0.3); g.beginPath(); g.roundRect(-30, -70, 60, 140, 12); fillStroke(g, lg(g, -30, 0, 30, 0, [[0, '#e8dcb4'], [0.5, '#fffbe8'], [1, '#e0d2a8']]), 5);
  g.strokeStyle = 'rgba(122,138,176,.7)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-26, -50 + i * 26); g.lineTo(26, -40 + i * 26); g.stroke(); } ell(g, 0, -70, 30, 10); fillStroke(g, '#f4ecd0', 4); g.restore(); ball(g, x, y, 22, '#ffffff'); });
export const tubeHand = mk('tubH', (g, x, y) => { g.save(); g.translate(x + 10, y - 50); g.rotate(0.5); g.beginPath(); g.roundRect(-26, -90, 52, 160, 10); fillStroke(g, lg(g, -26, 0, 26, 0, [[0, '#e8dcb4'], [0.5, '#fffbe8'], [1, '#e0d2a8']]), 5);
  g.strokeStyle = 'rgba(122,138,176,.7)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-22, -70 + i * 28); g.lineTo(22, -60 + i * 28); g.stroke(); } ell(g, 0, -90, 26, 9); g.fillStyle = '#2a2030'; g.fill(); g.restore(); ball(g, x, y, 22, '#ffffff'); });
// ---------- HUD ----------
/** two photos side by side. stage 1 = left only, 2 = both, k (0..1) = measuring lines + "SAMA" */
export const photoPair = (stage, k = 0) => (g, dw) => { const W = (dw - 90) / 2, H = 560, y0 = 220;
  const ph = (i, label) => { const x0 = 30 + i * (W + 30); g.save(); g.translate(x0 + W / 2, y0 + H / 2); g.rotate(i ? 0.03 : -0.03); g.translate(-(x0 + W / 2), -(y0 + H / 2));
    g.beginPath(); g.roundRect(x0, y0, W, H + 90, 14); fillStroke(g, '#fbf8f0', 8);
    g.save(); g.beginPath(); g.rect(x0 + 22, y0 + 22, W - 44, H - 30); g.clip(); const gr = g.createLinearGradient(0, y0, 0, y0 + H); gr.addColorStop(0, '#060a22'); gr.addColorStop(1, i ? '#18204a' : '#3a2a4a'); g.fillStyle = gr; g.fillRect(x0, y0, W, H);
    stars(g, x0 + 22, y0 + 22, W - 44, H - 200, 18, 4 + i); const mx = x0 + W / 2, my = i ? y0 + 170 : y0 + H - 170; moon(g, mx, my, 70, i ? 'white' : 'orange');
    if (!i) skyline(g, x0 + 10, W, y0 + H - 8, 11); else skyline(g, x0 + 10, W, y0 + H - 8, 12);
    if (k > 0) { const a = C(k * 2); g.globalAlpha = a; g.strokeStyle = '#ff3a3a'; g.lineWidth = 6; g.setLineDash([16, 12]); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(mx + s * 70, y0 + 22); g.lineTo(mx + s * 70, y0 + H); g.stroke(); } g.setLineDash([]); g.globalAlpha = 1; }
    g.restore(); txt(g, label, x0 + W / 2, y0 + H + 40, 54, '#2a2030'); g.restore(); };
  if (stage >= 1) ph(0, 'TERBIT'); if (stage >= 2) ph(1, 'TINGGI');
  if (k > 0.45) { const a = C((k - 0.45) * 3); g.globalAlpha = a; g.beginPath(); g.roundRect(dw / 2 - 170, 80, 340, 120, 30); fillStroke(g, '#2fbf5a', 8); txt(g, 'SAMA!', dw / 2, 142, 86, '#ffffff'); g.globalAlpha = 1; } };
/** Earth–Moon geometry: observer on top of Earth; overhead moon at D−R, horizon moon ≈ D. k reveal, small: horizon moon drawn a bit smaller */
export const distCard = (k, small = 0) => (g, dw) => { panelD(g, dw); g.save(); clip(g, dw); stars(g, 40, 80, dw - 80, 840, 50, 9);
  const cx = 290, cy = 730, R = 190, D = 560; const ox = cx, oy = cy - R;
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 4; g.setLineDash([10, 14]); g.beginPath(); g.arc(cx, cy, D, -Math.PI / 2 - 0.25, -0.15); g.stroke(); g.setLineDash([]);
  earth(g, cx, cy, R);
  // observer (tiny figure) on top
  g.fillStyle = '#e0703a'; g.beginPath(); g.roundRect(ox - 12, oy - 46, 24, 34, 8); g.fill(); ball(g, ox, oy - 58, 13, '#c68a5e'); g.strokeStyle = OL; g.lineWidth = 5; g.beginPath(); g.moveTo(ox - 6, oy - 12); g.lineTo(ox - 8, oy); g.moveTo(ox + 6, oy - 12); g.lineTo(ox + 8, oy); g.stroke();
  const ax = cx, ay = cy - D, bx = cx + Math.sqrt(D * D - R * R), by = oy;
  moon(g, ax, ay, 46, 'white'); moon(g, bx, by, 46 * (1 - 0.12 * C(small)), 'orange');
  const L1 = C(k * 2), L2 = C(k * 2 - 0.5);
  g.lineCap = 'round'; g.lineWidth = 8;
  if (L1 > 0) { g.strokeStyle = '#7dffb0'; g.beginPath(); g.moveTo(ox, oy - 70); g.lineTo(ox, oy - 70 - (oy - 70 - (ay + 50)) * L1); g.stroke(); }
  if (L2 > 0) { g.strokeStyle = '#ffe81a'; g.beginPath(); g.moveTo(ox + 24, oy - 20); g.lineTo(ox + 24 + (bx - 56 - ox - 24) * L2, oy - 20); g.stroke(); }
  // radius bracket: extra distance ≈ Earth radius
  if (k > 0.6) { const a = C((k - 0.6) * 3); g.globalAlpha = a; g.strokeStyle = '#ff8a3a'; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 6, cy); g.lineTo(cx - 6, oy); g.stroke();
    txt(g, 'TINGGI', ax + 120, ay, 40, '#ffffff'); txt(g, 'TERBIT', bx - 10, by - 80, 40, '#ffb070');
    g.beginPath(); g.roundRect(dw / 2 + 10, 560, dw / 2 - 70, 150, 28); fillStroke(g, '#ffe81a', 7); txt(g, '+6.400 KM', dw * 0.75 - 20, 615, 62, '#2a2030'); txt(g, '≈ jari-jari Bumi', dw * 0.75 - 20, 675, 34, '#2a2030'); g.globalAlpha = 1; }
  g.restore(); };
/** case card pinned: "ILUSI BULAN" + scroll with a generic philosopher silhouette (no face). k: scroll appears */
export const caseCard = (k) => (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 40); fillStroke(g, '#c89a62', 10);
  const r = rnd(5); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${90 + r() * 60},${60 + r() * 30},20,.25)`; g.fillRect(30 + r() * (dw - 60), 66 + r() * 860, 3, 3); }
  g.save(); g.translate(dw / 2, 230); g.rotate(-0.03); g.beginPath(); g.roundRect(-300, -100, 600, 200, 14); fillStroke(g, '#fffbe8', 6); txt(g, 'KASUS:', 0, -46, 44, '#e0362f'); txt(g, 'ILUSI BULAN', 0, 26, 96, '#2a2030'); g.restore();
  ball(g, dw / 2, 140, 14, '#e0362f');
  const a = C(k * 2); if (a > 0) { g.globalAlpha = a; g.save(); g.translate(dw / 2, 620); g.rotate(0.04);
    g.beginPath(); g.roundRect(-280, -230, 560, 460, 18); fillStroke(g, lg(g, 0, -230, 0, 230, [[0, '#f4e2b0'], [1, '#e2c890']]), 6);
    for (const s of [-1, 1]) { ell(g, 0, s * 230, 300, 26); fillStroke(g, '#c8a060', 6); }
    // generic robed silhouette pointing at a moon, no facial features
    g.fillStyle = '#5a3a24'; g.beginPath(); g.moveTo(-170, 190); g.quadraticCurveTo(-180, 40, -120, -10); g.lineTo(-60, -10); g.quadraticCurveTo(-10, 60, -20, 190); g.closePath(); g.fill();
    g.beginPath(); g.arc(-92, -50, 40, 0, 7); g.fill(); g.lineWidth = 18; g.strokeStyle = '#5a3a24'; g.lineCap = 'round'; g.beginPath(); g.moveTo(-70, 10); g.lineTo(30, -70); g.stroke();
    g.strokeStyle = '#7a5a34'; g.lineWidth = 5; g.beginPath(); g.moveTo(-200, 190); g.lineTo(240, 190); g.stroke();
    g.fillStyle = '#b8742a'; g.beginPath(); g.arc(150, -90, 56, 0, 7); g.fill(); txt(g, 'abad ke-4 SM', 120, 120, 40, '#5a3a24');
    g.restore(); g.globalAlpha = 1; } };
/** big question mark card "PENYEBAB?"; k pop of the "BELUM PASTI" stamp */
export const whyCard = (k) => (g, dw) => { panelD(g, dw, '#1d2340'); txtO(g, '?', dw / 2, 360, 440, '#ffe81a', 22); txtO(g, 'PENYEBAB?', dw / 2, 850, 96, '#ffffff', 14);
  if (k > 0) { g.save(); g.globalAlpha = C(k * 2); g.translate(dw / 2, 680); g.rotate(-0.12); g.beginPath(); g.roundRect(-340, -80, 680, 160, 20); g.lineWidth = 14; g.strokeStyle = '#ff4a3a'; g.stroke();
    txt(g, 'BELUM PASTI', 0, 4, 80, '#ff4a3a'); g.restore(); } };
/** cartoon brain misjudges distance: ruler arrow grows ("JAUH!") and the horizon moon's ghost outline swells. k 0..1 */
export const brainCard = (k) => (g, dw) => { panelD(g, dw, '#18204a'); g.save(); clip(g, dw); stars(g, 40, 80, dw - 80, 400, 26, 13);
  skyline(g, 24, dw - 48, 760, 21); g.fillStyle = '#0e1430'; g.fillRect(24, 756, dw - 48, 200);
  const mx = dw * 0.68, my = 640, base = 70, big = base * (1 + 0.9 * C(k));
  moon(g, mx, my, base, 'orange');
  if (k > 0.05) { g.strokeStyle = '#ff8a3a'; g.lineWidth = 7; g.setLineDash([18, 12]); g.beginPath(); g.arc(mx, my, big, 0, 7); g.stroke(); g.setLineDash([]); }
  // brain
  const bx = 190, by = 300; ell(g, bx, by, 130, 100); fillStroke(g, rg(g, bx, by, 10, 130, [[0, '#ffc8d8'], [1, '#e88aa8']]), 7);
  g.strokeStyle = '#c05a7a'; g.lineWidth = 6; for (const [a, b, c] of [[-60, -30, 40], [10, -50, 36], [60, 10, 34], [-30, 30, 30], [-90, 20, 22]]) { g.beginPath(); g.arc(bx + a, by + b, c, 0.4, 2.6); g.stroke(); }
  for (const s of [-1, 1]) { ell(g, bx + s * 34, by + 10, 16, 20); fillStroke(g, '#ffffff', 4); ball(g, bx + s * 34 + 6, by + 14, 8, '#1a1a22'); }
  // ruler arrow from brain toward moon, overshooting
  const L = 0.35 + 0.65 * C(k); const x0 = bx + 90, y0 = by + 80, x1 = x0 + (mx - x0 + 120) * L, y1 = y0 + (my - y0 - 40) * L;
  g.strokeStyle = '#ffe81a'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  const an = Math.atan2(y1 - y0, x1 - x0); g.fillStyle = '#ffe81a'; g.beginPath(); g.moveTo(x1 + Math.cos(an) * 30, y1 + Math.sin(an) * 30); g.lineTo(x1 + Math.cos(an + 2.4) * 30, y1 + Math.sin(an + 2.4) * 30); g.lineTo(x1 + Math.cos(an - 2.4) * 30, y1 + Math.sin(an - 2.4) * 30); g.closePath(); g.fill();
  if (k > 0.4) { g.globalAlpha = C((k - 0.4) * 3); g.beginPath(); g.roundRect(bx + 80, 110, 260, 100, 40); fillStroke(g, '#ffffff', 6); txt(g, '"JAUH!"', bx + 210, 162, 56, '#e0362f'); g.globalAlpha = 1; }
  g.restore(); };
/** full-screen view through a paper tube: black around a circle; inside, night sky with a normal-size moon. k opens the circle */
export const tubeView = (k, ph = 0) => (g, dw) => { const cx = dw / 2 + 14 * Math.sin(ph * Math.PI * 2), cy = 470 + 10 * Math.cos(ph * Math.PI * 2), r = 60 + 200 * C(k);
  g.fillStyle = '#05060c'; g.fillRect(0, 0, dw, 1000);
  g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.clip(); const gr = g.createLinearGradient(0, cy - r, 0, cy + r); gr.addColorStop(0, '#060a22'); gr.addColorStop(1, '#2a2a5a'); g.fillStyle = gr; g.fillRect(0, 0, dw, 1000);
  stars(g, cx - 260, cy - 260, 520, 360, 24, 17); moon(g, cx + 20, cy + 40, 30, 'orange'); skyline(g, cx - 270, 560, cy + r + 4, 31); g.restore();
  g.lineWidth = 30; g.strokeStyle = '#e8dcb4'; g.beginPath(); g.arc(cx, cy, r + 14, 0, 7); g.stroke(); g.lineWidth = 6; g.strokeStyle = OL; g.beginPath(); g.arc(cx, cy, r + 30, 0, 7); g.stroke(); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); };
