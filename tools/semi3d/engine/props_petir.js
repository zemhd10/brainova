// Fakta "Petir di Tempat yang Sama" (Brainova × Arka, tayang 24 Des 2026). Design space dw x 1000. Pakai world_petir.js.
// HUD: mitosStamp(k) cap merah MITOS?, noaaCard(k, hl, ph) kartu badan cuaca AS (ikon awan+petir generik, tanpa logo) + kertas kutipan,
//      counterCard(n, flash, ph) penghitung sambaran per tahun, leaderCard(k1, k2, k3, hl, ph) diagram jalur turun + jalur ke atas
//      (gedung tinggi & pohon sendirian memancarkan jalur, rumah pendek tidak), calCard(n, ph) kalender badai demi badai + jejak sambaran.
// Semua kartu punya gerak pelan (ph) supaya tidak terbaca frame beku; tidak ada kedip per frame.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
import { drawBolt, boltPath } from './world_petir.js';
const C = (x) => Math.max(0, Math.min(1, x));
const S = (x) => { x = C(x); return x * x * (3 - 2 * x); };
const TAU = Math.PI * 2;
function txt(g, s, x, y, size, col = '#2a2030', align = 'center', font = 'sans-serif') { g.font = `bold ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fff8e8', y = 60, h = 880) => { g.beginPath(); g.roundRect(24, y, dw - 48, h, 50); fillStroke(g, bg, 10); };
export function cloudIcon(g, x, y, w, fill = '#e8eef8') { g.beginPath(); const u = w / 10; g.moveTo(x - 4 * u, y + 1.5 * u);
  g.arc(x - 3 * u, y, 1.6 * u, Math.PI * 0.6, Math.PI * 1.5); g.arc(x - 0.6 * u, y - 1.4 * u, 2.4 * u, Math.PI * 1.1, Math.PI * 1.9); g.arc(x + 2.6 * u, y - 0.2 * u, 1.9 * u, Math.PI * 1.3, Math.PI * 0.4); g.lineTo(x - 4 * u, y + 1.5 * u); g.closePath(); fillStroke(g, fill, Math.max(5, u * 0.5)); }
export function boltIcon(g, x, y, s, fill = '#ffd82a') { g.beginPath(); g.moveTo(x + 0.15 * s, y - 0.5 * s); g.lineTo(x - 0.25 * s, y + 0.05 * s); g.lineTo(x + 0.02 * s, y + 0.05 * s); g.lineTo(x - 0.12 * s, y + 0.5 * s); g.lineTo(x + 0.28 * s, y - 0.1 * s); g.lineTo(x + 0.01 * s, y - 0.1 * s); g.closePath(); fillStroke(g, fill, Math.max(4, s * 0.05)); }
/** red stamp MITOS? (k = pop 0..1) */
export const mitosStamp = (k = 1) => (g, dw) => { const s = 0.6 + 0.4 * S(k); g.save(); g.translate(dw / 2, 500); g.rotate(-0.16); g.scale(s, s); g.globalAlpha = C(k * 1.5);
  g.strokeStyle = '#e0362f'; g.lineWidth = 34; g.beginPath(); g.roundRect(-420, -170, 840, 340, 40); g.stroke(); g.lineWidth = 10; g.beginPath(); g.roundRect(-380, -134, 760, 268, 26); g.stroke();
  txt(g, 'MITOS?', 0, 10, 230, '#e0362f'); g.restore(); };
/** weather agency card (generic icon, no real logo) + quote paper; hl 0..1 underlines "bisa, dan sering" */
export const noaaCard = (k = 1, hl = 0, ph = 0) => (g, dw) => { const a = 0.012 * Math.sin(ph * TAU); const cx = dw / 2;
  g.save(); g.translate(cx - 150, 270); g.rotate(-0.07 + a); g.beginPath(); g.rect(-250, -190, 500, 380); fillStroke(g, '#ffffff', 10); ball(g, 0, -170, 22, '#e0362f');
  g.beginPath(); g.roundRect(-210, -150, 420, 210, 24); fillStroke(g, '#2a4a8a', 6); cloudIcon(g, 0, -70, 250); boltIcon(g, 10, 0, 120);
  txt(g, 'BADAN CUACA AS', 0, 105, 52, '#24305a'); txt(g, '(NOAA)', 0, 158, 40, '#5a6a8a'); g.restore();
  const s = S(k); if (s <= 0) return; g.save(); g.translate(cx + 40, 690); g.rotate(0.04 - a); g.scale(0.7 + 0.3 * s, 0.7 + 0.3 * s); g.globalAlpha = C(k * 1.6);
  g.beginPath(); g.rect(-420, -210, 840, 420); fillStroke(g, '#fff6c8', 10); ball(g, 0, -190, 22, '#e0362f');
  const L1 = '"Petir bisa, dan sering,', L2 = 'menyambar tempat yang sama', L3 = 'berulang kali."';
  txt(g, L1, 0, -100, 60, '#24305a'); txt(g, L2, 0, 0, 52, '#24305a'); txt(g, L3, 0, 95, 52, '#24305a');
  if (hl > 0) { g.font = 'bold 60px sans-serif'; const w0 = g.measureText('"Petir ').width, w1 = g.measureText('bisa, dan sering').width, W = g.measureText(L1).width;
    g.strokeStyle = '#e0362f'; g.lineWidth = 10; g.beginPath(); g.moveTo(-W / 2 + w0, -55); g.lineTo(-W / 2 + w0 + w1 * S(hl), -55); g.stroke(); }
  g.restore(); };
/** strike counter: big number + bolt icon */
export const counterCard = (n, fl = 0, ph = 0) => (g, dw) => { const cx = dw / 2; g.beginPath(); g.roundRect(60, 200, dw - 120, 600, 60); fillStroke(g, 'rgba(18,22,44,0.9)', 12);
  boltIcon(g, cx - 230, 470, 300 * (1 + 0.04 * Math.sin(ph * TAU)), fl > 0.3 ? '#fff6a0' : '#ffd82a');
  txt(g, String(n), cx + 110, 470, 300, '#ffffff'); txt(g, 'KALI / TAHUN', cx, 700, 80, '#ffe81a'); };
/** leader diagram: k1 downward leader, k2 upward streamers, k3 connection flash, hl highlight tall/alone */
export const leaderCard = (k1 = 0, k2 = 0, k3 = 0, hl = 0, ph = 0) => (g, dw) => { const x0 = 30, y0 = 50, w = dw - 60, h = 900;
  g.save(); g.beginPath(); g.roundRect(x0, y0, w, h, 46); g.clip();
  const sky = g.createLinearGradient(0, y0, 0, y0 + h); sky.addColorStop(0, '#1a2050'); sky.addColorStop(1, '#3a4a80'); g.fillStyle = sky; g.fillRect(x0, y0, w, h);
  // ground
  const gy = y0 + h - 120; g.fillStyle = '#3a6a3a'; g.fillRect(x0, gy, w, 120);
  // objects: tall building (x 0.26), small house (x 0.56), lone tree (x 0.8)
  const bx = x0 + w * 0.24, by = gy - 470, hx = x0 + w * 0.55, tx = x0 + w * 0.8, ty = gy - 300;
  g.beginPath(); g.rect(bx - 60, by, 120, gy - by); fillStroke(g, '#8a90a8', 7); g.fillStyle = '#ffd86a'; for (let r = 0; r < 9; r++) for (let c = 0; c < 2; c++) if ((r + c) % 3) g.fillRect(bx - 38 + c * 48, by + 30 + r * 48, 26, 26);
  g.beginPath(); g.moveTo(bx, by - 70); g.lineTo(bx, by); g.lineWidth = 8; g.strokeStyle = OL; g.stroke();
  g.beginPath(); g.rect(hx - 75, gy - 110, 150, 110); fillStroke(g, '#e6d6b6', 7); g.beginPath(); g.moveTo(hx - 95, gy - 110); g.lineTo(hx, gy - 175); g.lineTo(hx + 95, gy - 110); g.closePath(); fillStroke(g, '#b8482e', 7);
  g.beginPath(); g.rect(tx - 14, ty + 120, 28, gy - ty - 120); fillStroke(g, '#6a4a30', 6); ell(g, tx, ty + 70, 80, 90); fillStroke(g, '#3f7a3a', 7);
  // cloud at top
  for (const [x, y, r] of [[0.2, 0.05, 130], [0.45, 0.02, 160], [0.72, 0.05, 140], [0.95, 0.04, 120]]) { ell(g, x0 + w * x, y0 + h * y + 30, r, r * 0.6); fillStroke(g, '#5a6080', 7); }
  // downward leader (jagged, toward building tip), length k1 * 0.62 of the way
  const top = [x0 + w * 0.42, y0 + 140], tipB = [bx, by - 70], tipT = [tx, ty - 20];
  const { pts } = boltPath(5, 6, 0.22); const meet = 0.62 + 0.38 * C(k3);
  const lead = (kk, lw, colr) => { const n = Math.max(2, Math.floor(pts.length * kk)); g.beginPath(); for (let i = 0; i < n; i++) { const [u, v] = pts[i]; const x = top[0] + (tipB[0] - top[0]) * v + u * w * 0.5, y = top[1] + (tipB[1] - top[1]) * v; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.lineWidth = lw; g.strokeStyle = colr; g.stroke(); };
  if (k1 > 0) { const kk = C(k1) * meet; lead(kk, 26, 'rgba(160,190,255,0.35)'); lead(kk, 9, '#ffffff'); }
  // upward streamers (yellow), from building tip and tree top; house: nothing
  const up = (p, len, wob) => { const L = len * C(k2); if (L <= 1) return; g.beginPath(); for (let i = 0; i <= 12; i++) { const t = i / 12 * L; const x = p[0] + Math.sin(i * 1.3 + wob + ph * TAU) * 10, y = p[1] - t; if (i) g.lineTo(x, y); else g.moveTo(x, y); }
    g.lineWidth = 18; g.strokeStyle = 'rgba(255,232,26,0.35)'; g.stroke(); g.lineWidth = 7; g.strokeStyle = '#ffe81a'; g.stroke(); };
  up(tipB, 170 * (1 - C(k3) * 0.0), 0); up(tipT, 120, 2);
  if (k2 > 0) { g.setLineDash([16, 14]); g.lineWidth = 6; g.strokeStyle = '#ffe81a'; for (const p of [tipB, tipT]) { const yy = p[1] - 180 * C(k2) - 30; g.beginPath(); g.moveTo(p[0], yy + 20); g.lineTo(p[0], yy - 40); g.stroke(); g.beginPath(); g.moveTo(p[0] - 20, yy); g.lineTo(p[0], yy - 40); g.lineTo(p[0] + 20, yy); g.stroke(); } g.setLineDash([]); }
  if (k3 > 0.05) { g.globalAlpha = C(k3 * 1.5); lead(1, 36, 'rgba(200,220,255,0.5)'); lead(1, 14, '#ffffff'); g.globalAlpha = 1; }
  // labels
  txtO(g, 'TURUN', top[0] + 130, top[1] + 50, 46, '#bcd0ff', 9); if (k2 > 0.3) txtO(g, 'KE ATAS', x0 + w * 0.55, by - 60, 46, '#ffe81a', 9);
  txtO(g, '—', hx, gy - 230, 60, '#ffffff', 9);
  if (hl > 0) { g.globalAlpha = C(hl * 2); g.lineWidth = 10; g.strokeStyle = '#ffe81a'; ell(g, bx, by + 60, 110 + 6 * Math.sin(ph * TAU), 200); g.stroke(); ell(g, tx, ty + 120, 110 + 6 * Math.sin(ph * TAU + 1), 190); g.stroke();
    txtO(g, 'TINGGI', bx, gy + 60, 54, '#ffe81a', 10); txtO(g, 'SENDIRIAN', tx - 30, gy + 60, 54, '#ffe81a', 10); g.globalAlpha = 1; }
  g.restore(); g.beginPath(); g.roundRect(x0, y0, w, h, 46); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
/** calendar: storm n, with tally of strikes on the same tip */
export const calCard = (n, ph = 0) => (g, dw) => { const cx = dw / 2, a = 0.015 * Math.sin(ph * TAU); g.save(); g.translate(cx, 470); g.rotate(a);
  g.beginPath(); g.roundRect(-330, -330, 660, 660, 40); fillStroke(g, '#ffffff', 12); g.beginPath(); g.roundRect(-330, -330, 660, 170, [40, 40, 0, 0]); fillStroke(g, '#e0362f', 12);
  for (const x of [-200, 200]) { g.beginPath(); g.roundRect(x - 16, -370, 32, 80, 12); fillStroke(g, '#c8ccd4', 6); }
  txt(g, 'BADAI KE-', 0, -245, 70, '#ffffff'); txt(g, String(n), 0, 30, 300, '#24305a');
  const m = Math.min(n, 12); for (let i = 0; i < m; i++) boltIcon(g, -275 + i * 50, 250, 60);
  g.restore(); };
