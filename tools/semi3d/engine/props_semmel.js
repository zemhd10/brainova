// Uji Semmelweis (15 Des 2026). Kartu HUD 2D, ruang desain dw x 1000.
// hospital (fasad RS Wina bersalju), wards (ruang dokter ±10% vs ruang bidan <4%), match (dua berkas, gejala sama),
// path (jejak dari RUANG JENAZAH ke ranjang ibu, tangan berkuman), drop (grafik ±10% -> ±1%), choice (dua tim).
import { OL, ell, fillStroke, lg, ball } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
function txt(g, s, x, y, size, col = '#2a2030', align = 'center', font = 'sans-serif') { g.font = `bold ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, c = '#fbf6e8') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); fillStroke(g, c, 10); };
function bed(g, x, y, s, red) { g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.roundRect(-46, -10, 92, 34, 8); fillStroke(g, red ? '#f2c4c0' : '#ffffff', 5);
  g.beginPath(); g.roundRect(-46, -30, 24, 26, 8); fillStroke(g, '#ffffff', 4);
  g.lineWidth = 6; g.strokeStyle = '#3a3e46'; g.beginPath(); g.moveTo(-46, -40); g.lineTo(-46, 44); g.moveTo(46, 6); g.lineTo(46, 44); g.stroke();
  if (red) { g.beginPath(); g.arc(26, -26, 14, 0, 7); fillStroke(g, '#e0362f', 4); } g.restore(); }

/** Fasad rumah sakit Wina 1846 (ilustratif), salju turun. ph 0..1 animasi salju. */
export const hospital = (ph = 0) => (g, dw) => { panel(g, dw, '#c8d8ec');
  g.save(); g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip();
  g.fillStyle = lg(g, 0, 60, 0, 700, [[0, '#8aa4c8'], [1, '#dfe8f2']]); g.fillRect(0, 0, dw, 1000);
  g.fillStyle = '#f4f6fa'; g.fillRect(0, 780, dw, 220);
  const bx = 70, bw = dw - 140; g.beginPath(); g.rect(bx, 330, bw, 450); fillStroke(g, '#e6d8bc', 8);
  g.beginPath(); g.moveTo(bx - 20, 335); g.lineTo(dw / 2, 230); g.lineTo(bx + bw + 20, 335); g.closePath(); fillStroke(g, '#8a5a4a', 8);
  g.beginPath(); g.moveTo(bx - 20, 335); g.lineTo(dw / 2, 230); g.lineTo(bx + bw + 20, 335); g.lineTo(bx + bw, 318); g.lineTo(dw / 2, 248); g.lineTo(bx, 318); g.closePath(); g.fillStyle = '#ffffff'; g.fill();
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = bx + 30 + i * (bw - 60) / 5.4, y = 380 + r * 120; g.beginPath(); g.roundRect(x, y, 56, 86, [28, 28, 4, 4]); fillStroke(g, (i + r) % 3 ? '#ffe8a8' : '#9fb8d8', 5); }
  g.beginPath(); g.roundRect(dw / 2 - 50, 650, 100, 130, [50, 50, 0, 0]); fillStroke(g, '#6a4a32', 6);
  g.fillStyle = '#ffffff'; for (let i = 0; i < 70; i++) { const x = (i * 137) % dw, y = ((i * 251) % 900 + ph * 900) % 900 + 60; g.beginPath(); g.arc(x, y, 4 + (i % 3) * 2, 0, 7); g.fill(); }
  g.restore(); g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  g.beginPath(); g.roundRect(dw / 2 - 260, 110, 520, 96, 24); fillStroke(g, '#fbf6e8', 7); txt(g, 'WINA, 1846', dw / 2, 160, 66, '#2a2030'); };

/** Dua ruang bersalin. k 0..1 (ikon merah muncul). */
export const wards = (k = 1, side = 2) => (g, dw) => { const half = (dw - 72) / 2;
  const box = (x, title, c, pct, reds, on) => { g.globalAlpha = on ? 1 : 0.35; g.beginPath(); g.roundRect(x, 80, half, 840, 40); fillStroke(g, c, 9);
    txt(g, title, x + half / 2, 150, 46, '#ffffff'); txt(g, 'RUANG', x + half / 2, 110, 30, 'rgba(255,255,255,.85)');
    for (let i = 0; i < 10; i++) { const cx = x + half / 2 + ((i % 2) ? 80 : -80), cy = 250 + Math.floor(i / 2) * 105; bed(g, cx, cy, 0.95, reds.includes(i) && k > 0.5); }
    g.beginPath(); g.roundRect(x + 30, 790, half - 60, 100, 26); fillStroke(g, '#ffffff', 6); txt(g, pct, x + half / 2, 842, pct.length > 10 ? 44 : 60, c === '#3a4a6a' ? '#e0362f' : '#2a8a5a'); g.globalAlpha = 1; };
  box(24, 'DOKTER', '#3a4a6a', '±1 DARI 10', [6], true);
  box(48 + half, 'BIDAN', '#2a8a7a', 'LEBIH SEDIKIT', [], side >= 2);
  if (k > 0.5) { g.font = 'bold 44px sans-serif'; } };

/** Dua berkas medis dengan benang merah: gejala sama. k 0..1 (benang tergambar). */
export const match = (k = 1) => (g, dw) => { panel(g, dw, '#c89a62');
  const file = (x, y, title, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); g.roundRect(-150, -210, 300, 420, 14); fillStroke(g, '#fbf6e4', 7);
    g.beginPath(); g.roundRect(-150, -210, 300, 70, [14, 14, 0, 0]); fillStroke(g, '#e0c890', 5); txt(g, title, 0, -175, 34);
    const sy = ['DEMAM', 'NYERI PERUT', 'SESAK', 'MENGIGAU']; sy.forEach((s, i) => { g.beginPath(); g.arc(-110, -90 + i * 80, 12, 0, 7); g.fillStyle = '#e0362f'; g.fill(); txt(g, s, -86, -90 + i * 80, 30, '#2a2030', 'left'); }); g.restore(); };
  file(dw * 0.27, 470, 'PARA IBU', -0.06); file(dw * 0.73, 470, 'SAHABATNYA', 0.05);
  g.strokeStyle = '#d82a2a'; g.lineWidth = 7; const ys = [380, 460, 540, 620]; ys.forEach((y, i) => { const t = C(k * 4 - i); if (t <= 0) return; const x0 = dw * 0.27 + 20, x1 = dw * 0.73 - 120; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + (x1 - x0) * t, y + (y > 500 ? 12 : -8) * t); g.stroke(); });
  if (k > 0.95) { g.beginPath(); g.roundRect(dw / 2 - 170, 760, 340, 110, 30); fillStroke(g, '#e0362f', 8); txt(g, 'SAMA!', dw / 2, 816, 70, '#ffffff'); } };

/** Jejak dari pintu RUANG JENAZAH ke ranjang ibu; tangan dengan noda kuman hijau. k 0..1 (jejak berjalan). */
export const path = (k = 1) => (g, dw) => { panel(g, dw, '#eef2f6');
  g.beginPath(); g.roundRect(60, 120, 230, 330, 16); fillStroke(g, '#5a5e66', 7); g.beginPath(); g.roundRect(80, 200, 190, 250, 10); fillStroke(g, '#3a3e46', 5);
  g.beginPath(); g.roundRect(40, 90, 270, 70, 18); fillStroke(g, '#2a2030', 5); txt(g, 'R. JENAZAH', 175, 126, 36, '#ffffff');
  bed(g, dw - 190, 760, 2.0, false); g.beginPath(); g.roundRect(dw - 330, 600, 280, 60, 16); fillStroke(g, '#3a4a6a', 5); txt(g, 'RANJANG IBU', dw - 190, 631, 32, '#ffffff');
  const steps = 9; for (let i = 0; i < steps; i++) { if (i / steps > k) break; const t = i / (steps - 1), x = 180 + (dw - 400) * t, y = 500 + 200 * t + (i % 2 ? 26 : -26);
    g.save(); g.translate(x, y); g.rotate(0.5); ell(g, 0, 0, 20, 32); g.fillStyle = 'rgba(42,32,48,.75)'; g.fill(); g.restore(); }
  if (k > 0.4) { const a = C((k - 0.4) / 0.4); g.save(); g.globalAlpha = a; g.translate(dw * 0.5, 330); g.rotate(-0.2);
    ell(g, 0, 0, 120, 140); fillStroke(g, '#f3d6bd', 8); for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(-90 + i * 50, -230, 42, 130, 21); fillStroke(g, '#f3d6bd', 7); }
    g.beginPath(); g.roundRect(108, -60, 42, 110, 21); g.save(); g.translate(0, 0); fillStroke(g, '#f3d6bd', 7); g.restore();
    const gr = [[-50, -20], [30, 30], [-10, 70], [60, -60], [-70, -150], [10, -170], [70, -140], [-30, 20]];
    gr.forEach(([x, y], i) => { g.beginPath(); g.arc(x, y, 14 + (i % 3) * 4, 0, 7); fillStroke(g, i % 2 ? '#6ac85a' : '#4aa84a', 4); }); g.restore(); }
  if (k > 0.85) { g.beginPath(); g.roundRect(dw / 2 - 250, 860, 500, 64, 20); fillStroke(g, '#e0362f', 6); txt(g, 'TANPA CUCI TANGAN', dw / 2, 892, 40, '#ffffff'); } };

/** Grafik kematian: ±10% (1846) turun ke ±1% (1848). k 0..1 (garis tergambar). */
export const drop = (k = 1) => (g, dw) => { panel(g, dw, '#fbf6e8');
  txt(g, 'KEMATIAN IBU', dw / 2, 130, 52, '#2a2030'); const x0 = 120, x1 = dw - 80, y0 = 820, y1 = 220;
  g.strokeStyle = OL; g.lineWidth = 7; g.beginPath(); g.moveTo(x0, y1 - 20); g.lineTo(x0, y0); g.lineTo(x1, y0); g.stroke();
  txt(g, '10%', x0 - 16, y1 + 40, 30, '#2a2030', 'right'); txt(g, '0%', x0 - 16, y0, 30, '#2a2030', 'right');
  const pts = [[0, 0.95], [0.18, 1.0], [0.36, 0.9], [0.48, 0.95], [0.58, 0.3], [0.72, 0.16], [0.86, 0.12], [1, 0.12]];
  const P = (p) => [x0 + 20 + (x1 - x0 - 40) * p[0], y0 - (y0 - y1 - 40) * p[1]];
  g.strokeStyle = '#e0362f'; g.lineWidth = 14; g.lineJoin = 'round'; g.beginPath(); let last = P(pts[0]); g.moveTo(...last);
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1][0], b = pts[i][0]; if (k < a) break; const t = C((k - a) / (b - a)); const pa = P(pts[i - 1]), pb = P(pts[i]); last = [pa[0] + (pb[0] - pa[0]) * t, pa[1] + (pb[1] - pa[1]) * t]; g.lineTo(...last); }
  g.stroke(); ball(g, last[0], last[1], 18, '#e0362f');
  const xm = P([0.53, 0])[0]; g.setLineDash([16, 12]); g.strokeStyle = '#2bb3a3'; g.lineWidth = 6; g.beginPath(); g.moveTo(xm, y1 - 10); g.lineTo(xm, y0); g.stroke(); g.setLineDash([]);
  g.beginPath(); g.roundRect(xm - 120, y1 - 70, 240, 56, 18); fillStroke(g, '#2bb3a3', 5); txt(g, 'CUCI TANGAN', xm, y1 - 42, 30, '#ffffff');
  txt(g, '1846', P([0.05, 0])[0], y0 + 46, 34); txt(g, '1848', P([0.95, 0])[0], y0 + 46, 34);
  if (k > 0.9) { g.beginPath(); g.roundRect(dw - 330, 560, 250, 100, 26); fillStroke(g, '#ffffff', 7); txt(g, '±1%', dw - 205, 612, 66, '#2a8a5a'); } };

/** Pilihan penutup: dua tim. hi 0..1 kedipan sorot. */
export const choice = (hi = 0) => (g, dw) => { const half = (dw - 72) / 2;
  const box = (x, c, l1, l2, icon) => { g.beginPath(); g.roundRect(x, 140, half, 720, 44); fillStroke(g, c, 9); icon(x + half / 2, 400); txt(g, 'TIM', x + half / 2, 640, 50, '#ffffff'); txt(g, l1, x + half / 2, 720, l1.length > 7 ? 50 : 60, '#ffffff'); if (l2) txt(g, l2, x + half / 2, 790, 50, '#ffffff'); };
  box(24, '#2bb3a3', 'CUCI', 'TANGAN', (x, y) => { g.beginPath(); g.ellipse(x, y + 40, 120, 60, 0, 0, Math.PI); fillStroke(g, '#e8ecf0', 7); for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(x - 70 + i * 28, y - 20 - (i % 2) * 40, 22 + (i % 3) * 6, 0, 7); fillStroke(g, 'rgba(255,255,255,.95)', 4); } });
  box(48 + half, '#e0703a', 'TERTAWA', '', (x, y) => { g.beginPath(); g.arc(x, y, 110, 0, 7); fillStroke(g, '#ffd84a', 8); for (const k of [-1, 1]) { g.beginPath(); g.arc(x + k * 40, y - 25, 22, Math.PI, 0); g.lineWidth = 9; g.strokeStyle = OL; g.stroke(); }
    g.beginPath(); g.moveTo(x - 60, y + 20); g.quadraticCurveTo(x, y + 100, x + 60, y + 20); g.closePath(); fillStroke(g, '#7a2a2a', 7); });
  txtO(g, 'ATAU', dw / 2, 500, 54, '#ffe81a', 14); };
