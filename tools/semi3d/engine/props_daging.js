// Fakta "Hujan daging Kentucky 1876" (Brainova × Arka, tayang 16 Des 2026). Daging digambar kartun (potongan merah muda polos), tidak gore.
// archive (map arsip 1876), chunk5 (potongan ±5×5 cm + penggaris), tasteBubble (rusa / domba), samples (7 botol + mikroskop kuningan + label),
// vulture (burung nasar kartun lucu; huek), bigQ.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fffaf0') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
export function meat(g, x, y, w, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); g.roundRect(-w / 2, -w * 0.4, w, w * 0.8, w * 0.22); fillStroke(g, lg(g, 0, -w * 0.4, 0, w * 0.4, [[0, '#f49aa8'], [1, '#d8687a']]), Math.max(4, w * 0.05));
  g.strokeStyle = '#ffe6ea'; g.lineWidth = w * 0.09; g.beginPath(); g.moveTo(-w * 0.36, -w * 0.08); g.quadraticCurveTo(0, w * 0.06, w * 0.36, -w * 0.12); g.stroke(); g.restore(); }
/** archive folder with 1876 stamp; k opens */
export const archive = (k) => (g, dw) => { g.save(); g.translate(dw / 2, 520);
  g.beginPath(); g.moveTo(-360, -300); g.lineTo(-120, -300); g.lineTo(-90, -350); g.lineTo(100, -350); g.lineTo(130, -300); g.lineTo(360, -300); g.lineTo(360, 360); g.lineTo(-360, 360); g.closePath(); fillStroke(g, '#d8b878', 10);
  g.beginPath(); g.roundRect(-320, -260, 640, 580, 10); fillStroke(g, '#fffaf0', 6);
  txt(g, 'LAPORAN', 0, -190, 60, '#5a4a3a'); txt(g, '"HUJAN DAGING"', 0, -110, 70, '#c0281e'); txt(g, 'Olympia Springs, Kentucky', 0, -30, 40, '#5a4a3a');
  g.fillStyle = '#c8bca8'; for (let i = 0; i < 5; i++) g.fillRect(-250, 30 + i * 44, 500 - (i % 2) * 120, 16);
  if (k > 0) { g.save(); g.translate(150, 230); g.rotate(-0.2); const sc = 1 + 0.6 * (1 - C(k)); g.scale(sc, sc); g.globalAlpha = C(k * 1.5); g.lineWidth = 14; g.strokeStyle = '#c0281e'; g.beginPath(); g.roundRect(-150, -60, 300, 120, 18); g.stroke(); txt(g, '1876', 0, 4, 90, '#c0281e'); g.restore(); }
  g.restore(); };
/** chunk next to a ruler (5 cm) */
export const chunk5 = (k) => (g, dw) => { panel(g, dw); meat(g, dw / 2, 470, 340, -0.05);
  g.beginPath(); g.roundRect(dw / 2 - 230, 700, 460, 110, 10); fillStroke(g, '#f2d24a', 8);
  for (let i = 0; i <= 50; i++) { const x = dw / 2 - 200 + i * 8; g.strokeStyle = OL; g.lineWidth = i % 10 ? 3 : 6; g.beginPath(); g.moveTo(x, 700); g.lineTo(x, 700 + (i % 10 ? 26 : 50)); g.stroke(); if (i % 10 === 0) txt(g, String(i / 10), x, 780, 32); }
  if (k > 0) { g.strokeStyle = '#e0362f'; g.lineWidth = 8; g.beginPath(); g.moveTo(dw / 2 - 170, 660); g.lineTo(dw / 2 - 170 + 340 * C(k), 660); g.stroke(); txtO(g, '±5 × 5 CM', dw / 2, 160, 100, '#ffe81a', 14); } };
function deer(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); ell(g, 0, 40, 90, 60); fillStroke(g, '#c08a5a', 6); ell(g, 70, -30, 40, 38); fillStroke(g, '#c08a5a', 6);
  g.strokeStyle = '#6a4a2a'; g.lineWidth = 8; g.beginPath(); g.moveTo(60, -60); g.lineTo(40, -120); g.moveTo(45, -95); g.lineTo(15, -110); g.moveTo(85, -62); g.lineTo(105, -120); g.moveTo(98, -98); g.lineTo(128, -108); g.stroke();
  for (const lx of [-50, -20, 30, 60]) { g.strokeStyle = OL; g.lineWidth = 12; g.beginPath(); g.moveTo(lx, 90); g.lineTo(lx, 150); g.stroke(); } ell(g, 84, -34, 6, 6); g.fillStyle = OL; g.fill(); g.restore(); }
function sheep(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); for (const [a, b] of [[-60, 20], [-20, 0], [20, 0], [60, 20], [-40, 60], [0, 70], [40, 60]]) { ell(g, a, b, 48, 44); fillStroke(g, '#f6f4ee', 6); }
  ell(g, 90, -10, 36, 42); fillStroke(g, '#3a3a44', 6); ell(g, 100, -20, 6, 6); g.fillStyle = '#fff'; g.fill(); for (const lx of [-40, 40]) { g.strokeStyle = OL; g.lineWidth = 12; g.beginPath(); g.moveTo(lx, 100); g.lineTo(lx, 150); g.stroke(); } g.restore(); }
/** taste bubble: which 0 deer, 1 sheep */
export const tasteBubble = (which) => (g, dw) => { g.fillStyle = '#ffffff'; ell(g, dw / 2, 430, dw / 2 - 40, 330); g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  g.beginPath(); g.moveTo(dw / 2 - 60, 740); g.lineTo(dw / 2 - 120, 900); g.lineTo(dw / 2 + 30, 750); g.closePath(); g.fill(); g.stroke();
  if (which === 0) deer(g, dw / 2 - 20, 420, 1.6); else sheep(g, dw / 2 - 20, 400, 1.5); txt(g, which === 0 ? 'RUSA?' : 'DOMBA?', dw / 2, 700, 70, '#2a2030'); };
/** 7 sample jars + brass microscope; n labels shown 0..3 */
export const samples = (n) => (g, dw) => { panel(g, dw, '#f4ead8');
  g.fillStyle = '#8a5a34'; g.fillRect(24, 640, dw - 48, 60); g.fillStyle = '#6a4224'; g.fillRect(24, 700, dw - 48, 240);
  for (let i = 0; i < 7; i++) { const x = 90 + i * 92; g.beginPath(); g.roundRect(x - 34, 470, 68, 170, 16); fillStroke(g, 'rgba(220,240,255,.85)', 6); meat(g, x, 590, 44, i * 0.4); g.beginPath(); g.roundRect(x - 38, 452, 76, 28, 6); fillStroke(g, '#5a4a3a', 4); txt(g, String(i + 1), x, 530, 34, '#5a4a3a'); }
  // brass microscope (right top)
  g.save(); g.translate(dw - 170, 300); g.lineWidth = 6; g.strokeStyle = OL; g.fillStyle = '#d8a840';
  g.beginPath(); g.roundRect(-70, 110, 140, 30, 8); g.fill(); g.stroke(); g.beginPath(); g.roundRect(-14, -40, 28, 160, 8); g.fill(); g.stroke(); g.save(); g.rotate(-0.4); g.beginPath(); g.roundRect(-20, -160, 40, 140, 10); g.fill(); g.stroke(); g.restore(); g.restore();
  txtO(g, '7 SAMPEL', 230, 160, 90, '#ffe81a', 14);
  const L = [['PARU-PARU', '#e07a8a'], ['OTOT', '#c0281e'], ['TULANG RAWAN', '#4a8ad0']]; for (let i = 0; i < n; i++) { const y = 752 + i * 66; g.beginPath(); g.roundRect(60, y - 30, dw - 120, 60, 16); fillStroke(g, '#fffaf0', 5); txt(g, '✓ ' + L[i][0], dw / 2, y, 50, L[i][1]); } };
/** 3D card: cartoon vulture (wings spread), flap 0..1 (slow), sick = holding belly + HUEK */
export const vulture = (flap, sick) => (g, dw) => { const cx = dw / 2, cy = 520; const a = 0.25 + 0.35 * flap;
  for (const k of [-1, 1]) { g.save(); g.translate(cx + k * 60, cy); g.rotate(k * (-a)); g.beginPath(); g.moveTo(0, -30); g.quadraticCurveTo(k * 220, -120, k * 330, -20); for (let i = 0; i < 4; i++) g.lineTo(k * (300 - i * 50), 10 + (i % 2) * 20); g.quadraticCurveTo(k * 120, 40, 0, 40); g.closePath(); fillStroke(g, '#3a3230', 7); g.restore(); }
  ell(g, cx, cy + 30, 90, 110); fillStroke(g, '#4a4040', 7); ell(g, cx, cy - 60, 70, 30); fillStroke(g, '#f2eee4', 6);
  ell(g, cx, cy - 120, 52, 50); fillStroke(g, '#e8a0a0', 6); for (const k of [-1, 1]) { ell(g, cx + k * 18, cy - 130, 11, 13); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 3; g.stroke(); ell(g, cx + k * 18 + 2, cy - 128, 5, 6); g.fillStyle = OL; g.fill(); }
  g.beginPath(); g.moveTo(cx - 14, cy - 110); g.lineTo(cx + 14, cy - 110); g.lineTo(cx, cy - 80); g.closePath(); fillStroke(g, '#e8c060', 4);
  if (sick) { ball(g, cx - 40, cy + 40, 20, '#3a3230'); ball(g, cx + 40, cy + 40, 20, '#3a3230'); g.fillStyle = 'rgba(160,210,90,.9)'; ell(g, cx - 100, cy - 30, 20, 14); g.fill(); txtO(g, 'HUEK!', cx - 40, cy - 230, 90, '#b8f06a', 12); } };
export const bigQ = (g, dw) => { txtO(g, '?', dw / 2, 520, 700, '#ffe81a', 30); };
