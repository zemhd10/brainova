// Fakta "Bulan makin jauh" (Brainova × Arka, tayang 16 Des 2026). Design space dw x 1000.
// moonSurface (1969: astronaut generik tanpa logo meletakkan panel cermin), laser (Bumi -> cermin di Bulan -> kembali), ruler (±3,8 cm/tahun),
// tideCard (tonjolan air laut mengikuti Bulan, panah dorong), tapeCard (meteran gulung > 2 m, kartu 3D), driftArrow (hook).
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panelD = (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = '#0c1028'; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
const clip = (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip(); };
const stars = (g, dw) => { g.fillStyle = '#ffffff'; for (let i = 0; i < 60; i++) { const x = 40 + (i * 137) % (dw - 80), y = 80 + (i * 251) % 820; g.globalAlpha = 0.4 + (i % 3) * 0.2; g.fillRect(x, y, 4, 4); } g.globalAlpha = 1; };
export function moonDisc(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); fillStroke(g, rg(g, x, y, r * 0.1, r, [[0, '#fffbe8'], [0.7, '#ece4c8'], [1, '#bdb49a']], x - r * 0.3, y - r * 0.3), Math.max(4, r * 0.05));
  g.fillStyle = 'rgba(160,150,128,.45)'; for (const [a, b, c] of [[-0.3, -0.2, 0.22], [0.25, 0.1, 0.16], [-0.1, 0.35, 0.13], [0.35, -0.35, 0.1]]) { g.beginPath(); g.arc(x + a * r, y + b * r, c * r, 0, Math.PI * 2); g.fill(); } }
export function earthDisc(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); fillStroke(g, rg(g, x, y, r * 0.1, r, [[0, '#7ac8ff'], [0.8, '#2f7ad8'], [1, '#1a4a9a']], x - r * 0.3, y - r * 0.3), Math.max(4, r * 0.05));
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip(); g.fillStyle = '#4fb85a'; for (const [a, b, c, d] of [[-0.4, -0.3, 0.35, 0.25], [0.3, 0.2, 0.3, 0.4], [-0.1, 0.5, 0.25, 0.15]]) { ell(g, x + a * r, y + b * r, c * r, d * r); g.fill(); } g.restore(); }
function astronaut(g, x, y, s, armA) { g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.roundRect(-70, -40, 60, 150, 20); fillStroke(g, '#d8dce4', 6); // backpack
  g.beginPath(); g.roundRect(-50, -30, 130, 170, 50); fillStroke(g, lg(g, -50, 0, 80, 0, [[0, '#ffffff'], [1, '#c8ccd6']]), 7);
  for (const k of [-1, 1]) { g.beginPath(); g.roundRect(k * 30 - 6 - 6, 130, 52, 110, 24); fillStroke(g, '#eef0f4', 6); g.beginPath(); g.roundRect(k * 30 - 16, 225, 64, 36, 14); fillStroke(g, '#9aa0aa', 5); }
  ell(g, 20, -90, 80, 76); fillStroke(g, '#f4f6fa', 7); ell(g, 34, -86, 56, 48); fillStroke(g, lg(g, 0, -130, 0, -40, [[0, '#ffd86a'], [0.5, '#e0a030'], [1, '#a86a10']]), 5);
  g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 8; g.beginPath(); g.arc(30, -92, 34, 3.6, 4.4); g.stroke();
  g.save(); g.translate(60, 10); g.rotate(armA); g.beginPath(); g.roundRect(-20, -10, 130, 44, 22); fillStroke(g, '#eef0f4', 6); ball(g, 120, 12, 24, '#d8dce4'); g.restore();
  g.restore(); }
function reflector(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-90, 60); g.lineTo(-60, 0); g.moveTo(90, 60); g.lineTo(60, 0); g.lineWidth = 8; g.strokeStyle = '#8a8e96'; g.stroke();
  g.beginPath(); g.roundRect(-110, -70, 220, 90, 10); fillStroke(g, '#9aa0aa', 6); for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) { g.beginPath(); g.arc(-90 + i * 20, -52 + j * 26, 8, 0, Math.PI * 2); g.fillStyle = j % 2 ? '#bfe3ff' : '#e8f6ff'; g.fill(); } g.restore(); }
/** 1969: astronaut puts down the mirror panel. k 0..1 (panel lowered) */
export const moonSurface = (k) => (g, dw) => { panelD(g, dw); g.save(); clip(g, dw); stars(g, dw); earthDisc(g, dw - 200, 220, 80);
  g.fillStyle = lg(g, 0, 640, 0, 940, [[0, '#c8c4bc'], [1, '#8a867e']]); g.beginPath(); g.moveTo(24, 680); g.quadraticCurveTo(dw / 2, 620, dw - 24, 690); g.lineTo(dw - 24, 940); g.lineTo(24, 940); g.closePath(); g.fill();
  g.fillStyle = 'rgba(90,86,80,.35)'; for (const [x, y, r] of [[160, 800, 50], [600, 860, 70], [420, 760, 30]]) { ell(g, x, y, r, r * 0.35); g.fill(); }
  const py = 600 + 120 * C(k); reflector(g, dw / 2 + 120, py, 0.9);
  astronaut(g, dw / 2 - 120, 560, 1.15, -0.2 + 0.5 * C(k));
  g.beginPath(); g.roundRect(60, 110, 240, 110, 20); fillStroke(g, '#ffe81a', 8); txt(g, '1969', 180, 167, 80);
  g.restore(); };
/** laser: t 0..1 pulse progress (0..0.5 up, 0.5..1 back), o.time show ±2,5 detik */
export const laser = (t, o = {}) => (g, dw) => { panelD(g, dw); g.save(); clip(g, dw); stars(g, dw);
  moonDisc(g, dw / 2 + 60, 210, 120); reflector(g, dw / 2 + 30, 300, 0.35);
  earthDisc(g, dw / 2, 1180, 420); // big earth at bottom
  g.beginPath(); g.arc(dw / 2 - 40, 790, 60, Math.PI, 0); fillStroke(g, '#e8ecf2', 6); g.fillRect(dw / 2 - 100, 788, 120, 40); g.strokeRect(dw / 2 - 100, 788, 120, 40);
  const x0 = dw / 2 - 40, y0 = 740, x1 = dw / 2 + 30, y1 = 300; const up = C(t * 2), dn = C(t * 2 - 1);
  g.lineCap = 'round'; g.shadowColor = '#5aff7a'; g.shadowBlur = 24; g.strokeStyle = '#5aff7a'; g.lineWidth = 10;
  if (up > 0) { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + (x1 - x0) * up, y0 + (y1 - y0) * up); g.stroke(); }
  if (dn > 0) { g.strokeStyle = '#c8ffd0'; g.lineWidth = 6; g.beginPath(); g.moveTo(x1 + 20, y1); g.lineTo(x1 + 20 + (x0 + 40 - x1 - 20) * dn, y1 + (y0 - y1) * dn); g.stroke(); }
  g.shadowBlur = 0;
  if (o.time) { g.beginPath(); g.roundRect(60, 460, 300, 120, 24); fillStroke(g, '#1e2433', 6); txt(g, '±2,5 dtk', 210, 520, 64, '#7dffb0'); txt(g, 'pulang-pergi', 210, 610, 36, '#ffffff'); }
  g.restore(); };
/** ruler between Earth and Moon: k shifts moon 3,8 cm */
export const ruler = (k) => (g, dw) => { panelD(g, dw); g.save(); clip(g, dw); stars(g, dw);
  earthDisc(g, 150, 300, 90); moonDisc(g, dw - 200 + 60 * C(k), 300, 50);
  g.beginPath(); g.roundRect(60, 520, dw - 120, 160, 16); fillStroke(g, '#f2d24a', 8);
  for (let i = 0; i <= 40; i++) { const x = 90 + i * (dw - 180) / 40; g.strokeStyle = OL; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 520); g.lineTo(x, 520 + (i % 5 ? 30 : 60)); g.stroke(); }
  const xa = dw - 330, xb = xa + 200 * C(k); g.fillStyle = 'rgba(224,54,47,.35)'; g.fillRect(xa, 600, xb - xa, 70); g.strokeStyle = '#e0362f'; g.lineWidth = 8; g.beginPath(); g.moveTo(xa, 590); g.lineTo(xa, 680); g.moveTo(xb, 590); g.lineTo(xb, 680); g.stroke();
  if (k > 0.3) txtO(g, '±3,8 CM', dw / 2 + 120, 790, 100, '#ffe81a', 14); txt(g, 'SETIAP TAHUN', dw / 2 + 120, 880, 50, '#ffffff');
  g.restore(); };
/** tides: Earth with water bulge toward the Moon; k: 0..1 arrow pushes moon outward */
export const tideCard = (k, f) => (g, dw) => { panelD(g, dw); g.save(); clip(g, dw); stars(g, dw);
  const ex = dw / 2 - 40, ey = 640; g.save(); g.translate(ex, ey); g.rotate(-0.95); g.fillStyle = 'rgba(80,170,255,.75)'; ell(g, 0, 0, 250, 190); g.fill(); g.lineWidth = 6; g.strokeStyle = '#1e6ad0'; g.stroke(); g.restore();
  earthDisc(g, ex, ey, 170);
  const mx = dw - 170 + 40 * C(k), my = 200 - 40 * C(k); moonDisc(g, mx, my, 70);
  g.strokeStyle = '#ffe81a'; g.lineWidth = 12; g.lineCap = 'round'; g.setLineDash([6, 22]); g.beginPath(); g.moveTo(ex + 150, ey - 200); g.lineTo(mx - 60, my + 60); g.stroke(); g.setLineDash([]);
  if (k > 0) { const ax = mx + 60, ay = my - 50; g.strokeStyle = '#ff8a3a'; g.lineWidth = 16; g.beginPath(); g.moveTo(mx + 20, my - 10); g.lineTo(ax + 30 * k, ay - 30 * k); g.stroke(); g.fillStyle = '#ff8a3a'; g.beginPath(); g.moveTo(ax + 30 * k + 30, ay - 30 * k - 30); g.lineTo(ax + 30 * k - 20, ay - 30 * k - 10); g.lineTo(ax + 30 * k + 10, ay - 30 * k + 20); g.closePath(); g.fill(); }
  txt(g, 'TONJOLAN AIR LAUT', ex, 880, 52, '#7ac8ff'); g.restore(); };
/** 3D card: tape measure extended vertically; k 0..1. Card asp 0.36, height = 2.25*s m; tape bottom at card bottom. */
export const tapeCard = (k) => (g, dw) => { const H = 965, top = H - 780 * C(k), x = dw / 2;
  g.beginPath(); g.roundRect(x - 34, top, 68, H - top, 6); fillStroke(g, '#f2d24a', 6);
  for (let y = H - 40; y > top + 10; y -= 40) { g.strokeStyle = OL; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 34, y); g.lineTo(x - 34 + ((H - y) % 200 < 40 ? 40 : 20), y); g.stroke(); }
  g.beginPath(); g.roundRect(x - 80, H - 90, 160, 110, 30); fillStroke(g, '#e0362f', 7); ball(g, x, H - 35, 22, '#f4f4f4');
  if (k > 0.9) { g.beginPath(); g.roundRect(x - 140, top - 110, 280, 100, 24); fillStroke(g, '#ffffff', 7); txt(g, '> 2 M', x, top - 58, 64, '#e0362f'); } };
/** hook: dashed drift arrow from moon outward */
export const driftArrow = (k) => (g, dw) => { g.globalAlpha = C(k); g.setLineDash([30, 22]); g.strokeStyle = '#ffe81a'; g.lineWidth = 14; g.beginPath(); g.moveTo(dw * 0.3, 700); g.lineTo(dw * 0.7, 260); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#ffe81a'; g.beginPath(); g.moveTo(dw * 0.7 + 40, 220); g.lineTo(dw * 0.7 - 50, 250); g.lineTo(dw * 0.7 + 10, 320); g.closePath(); g.fill(); g.globalAlpha = 1; };
