// Fakta "Danau Kelimutu" (Brainova × Arka, tayang 21 Des 2026). Design space dw x 1000. Pakai world_kelimutu.js (markas + puncak Kelimutu).
// Uang = ilustrasi kartun generik "5000" (BUKAN reproduksi uang asli: tanpa lambang negara, tanpa tulisan bank, tanpa nomor seri).
// Hand prop: billHand(cols) (lembar uang kartun kecil di tangan).
// HUD: billCard(cols, ph), mapCard(k), yearCard(k, cols), tubesCard(k1, k2, kd), suspectsCard(ks, k1, k2, k3), lakesTrio(cols)
// mixHex untuk transisi warna danau. Tanpa logo lembaga; peneliti = tidak digambar wajahnya.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
import { mapFlores } from './props_flores.js';
const C = (x) => Math.max(0, Math.min(1, x));
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#1d2340') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
const rnd = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
export const mixHex = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * C(t)).toString(16).padStart(2, '0')).join(''); };
export const TOSKA = '#3fc8c0', HIJAU = '#246a30', HITAM = '#2a2220', MERAH = '#8a2a24', COKLAT = '#4a3424';
/** three crater lakes on a mountain top, drawn into a box (x, y, w, h). cols = 3 hex, ink = line colour */
export function lakesTrio(g, x, y, w, h, cols, ink = OL, lw = 5) {
  g.save(); g.translate(x, y); g.scale(w / 400, h / 220);
  g.beginPath(); g.moveTo(0, 220); g.quadraticCurveTo(80, 120, 150, 70); g.quadraticCurveTo(200, 50, 250, 70); g.quadraticCurveTo(320, 120, 400, 220); g.closePath(); g.fillStyle = 'rgba(120,96,70,.35)'; g.fill(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke();
  const L = [[120, 140, 58, 26], [230, 130, 52, 24], [300, 92, 40, 18]];
  L.forEach(([cx, cy, rx, ry], i) => { ell(g, cx, cy, rx + 8, ry + 6); g.fillStyle = 'rgba(200,184,150,.8)'; g.fill(); ell(g, cx, cy, rx, ry); g.fillStyle = cols[i]; g.fill(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - rx * 0.5, cy - ry * 0.3); g.lineTo(cx - rx * 0.1, cy - ry * 0.3); g.stroke(); });
  g.restore(); }
function billArt(g, x, y, w, h, cols) { // generic cartoon note, NOT a real banknote
  g.beginPath(); g.roundRect(x, y, w, h, h * 0.06); fillStroke(g, lg(g, x, y, x + w, y + h, [[0, '#e8d8b0'], [0.5, '#d8c890'], [1, '#c8b47a']]), Math.max(4, h * 0.02));
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, h * 0.06); g.clip();
  g.strokeStyle = 'rgba(120,90,50,.18)'; g.lineWidth = Math.max(1, h * 0.008); for (let i = -10; i < 30; i++) { g.beginPath(); g.moveTo(x + i * w / 20, y); g.lineTo(x + i * w / 20 + h, y + h); g.stroke(); }
  g.beginPath(); g.roundRect(x + w * 0.05, y + h * 0.08, w * 0.9, h * 0.84, h * 0.05); g.lineWidth = Math.max(2, h * 0.015); g.strokeStyle = 'rgba(110,80,40,.6)'; g.stroke();
  g.fillStyle = 'rgba(160,190,220,.45)'; g.fillRect(x + w * 0.3, y + h * 0.16, w * 0.62, h * 0.66);
  lakesTrio(g, x + w * 0.3, y + h * 0.2, w * 0.62, h * 0.6, cols, '#4a3424', Math.max(2, h * 0.012));
  g.font = `bold ${Math.round(h * 0.3)}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#6a4424'; g.fillText('5000', x + w * 0.16, y + h * 0.34);
  ell(g, x + w * 0.16, y + h * 0.7, h * 0.14, h * 0.14); g.lineWidth = Math.max(2, h * 0.015); g.strokeStyle = 'rgba(110,80,40,.6)'; g.stroke();
  g.font = `bold ${Math.round(h * 0.12)}px sans-serif`; g.fillText('5000', x + w * 0.84, y + h * 0.9); g.textBaseline = 'alphabetic';
  g.restore(); }
// ---------- hand prop ----------
const billCache = {};
export const billHand = (cols) => { const k = 'bH' + cols.join(''); return billCache[k] || (billCache[k] = mk(k, (g, x, y) => { g.save(); g.translate(x + 10, y - 60); g.rotate(-0.18); billArt(g, -80, -46, 160, 82, cols); g.restore(); ball(g, x, y, 22, '#ffffff'); })); };
// ---------- HUD ----------
/** big cartoon note (generic) with the three-lake picture; ph = gentle tilt so the card is never frozen */
export const billCard = (cols, ph = 0, noLabel = false) => (g, dw) => { const a = 0.03 * Math.sin(ph * Math.PI * 2); g.save(); g.translate(dw / 2, 500); g.rotate(-0.05 + a); g.translate(-dw / 2, -500);
  g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.roundRect(54, 330, dw - 88, 400, 24); g.fill(); billArt(g, 40, 300, dw - 80, 400, cols); g.restore();
  if (!noLabel) { g.beginPath(); g.roundRect(dw / 2 - 210, 760, 420, 90, 30); fillStroke(g, '#ffffff', 6); txt(g, 'ilustrasi', dw / 2, 806, 44, '#6a6a7a'); } };
/** map of Indonesia, Flores highlighted, pin + label ENDE / KELIMUTU */
export const mapCard = (k) => (g, dw) => { mapFlores(C(k * 1.3))(g, dw); const a = C(k * 2 - 1); if (a > 0) { g.globalAlpha = a; const x = dw * 0.86, y = 600;
  g.beginPath(); g.roundRect(x - 190, y - 130, 230, 80, 24); fillStroke(g, '#ffffff', 6); txt(g, 'ENDE', x - 75, y - 89, 50, '#e0362f'); g.globalAlpha = 1; } };
/** calendar pages flipping: "TAHUN INI" -> "TAHUN DEPAN", with three lake swatches changing. k 0..1 */
export const yearCard = (k, cols) => (g, dw) => { panel(g, dw, '#fbf6e8'); const x = dw / 2 - 260, y = 130, w = 520, h = 420;
  g.beginPath(); g.roundRect(x, y, w, h, 30); fillStroke(g, '#ffffff', 8); g.save(); g.beginPath(); g.roundRect(x, y, w, h, 30); g.clip(); g.fillStyle = '#e0362f'; g.fillRect(x, y, w, 110); g.restore();
  for (const s of [-1, 1]) { g.beginPath(); g.roundRect(dw / 2 + s * 150 - 16, y - 40, 32, 80, 12); fillStroke(g, '#c9ccd4', 5); }
  const lab = k < 0.5 ? 'TAHUN INI' : 'TAHUN DEPAN'; txt(g, 'KALENDER', dw / 2, y + 58, 50, '#ffffff'); txtO(g, lab, dw / 2, y + 250, 78, k < 0.5 ? '#3a8ad0' : '#e0703a', 10);
  const flip = Math.sin(C(k) * Math.PI); if (flip > 0.02) { g.fillStyle = `rgba(240,236,226,${flip})`; g.beginPath(); g.moveTo(x, y + 110); g.lineTo(x + w, y + 110); g.lineTo(x + w - 80 * flip, y + 110 + (h - 110) * (1 - flip)); g.lineTo(x + 80 * flip, y + 110 + (h - 110) * (1 - flip)); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = OL; g.stroke(); }
  lakesTrio(g, 80, 600, dw - 160, 300, cols); };
/** two cartoon test tubes: O2 sedikit (green) and O2 banyak (dark red -> black, kd). k1/k2 pop */
export const tubesCard = (k1, k2, kd, ph = 0) => (g, dw) => { panel(g, dw, '#eaf4f6'); const r = rnd(4);
  const tube = (cx, k, col, label, o2, bub) => { if (k <= 0) return; g.save(); g.globalAlpha = C(k * 2); const s = 0.7 + 0.3 * C(k); g.translate(cx, 520); g.scale(s, s);
    g.beginPath(); g.moveTo(-90, -330); g.lineTo(-90, 200); g.arc(0, 200, 90, Math.PI, 0, true); g.lineTo(90, -330); g.fillStyle = 'rgba(255,255,255,.7)'; g.fill();
    g.save(); g.clip(); g.fillStyle = col; g.fillRect(-100, -170, 200, 480); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 6; g.beginPath(); g.moveTo(-60, -150); g.lineTo(-60, 220); g.stroke();
    for (let i = 0; i < bub; i++) { const yy = 260 - ((i * 97 + ph * 400) % 420), xx = -60 + ((i * 53) % 120); g.beginPath(); g.arc(xx, yy, 10 + (i % 3) * 4, 0, 7); g.fillStyle = 'rgba(255,255,255,.65)'; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(40,40,60,.5)'; g.stroke();
      if (i % 2 === 0) txt(g, 'O₂', xx, yy, 14, '#2a2030'); }
    g.restore(); g.beginPath(); g.moveTo(-90, -330); g.lineTo(-90, 200); g.arc(0, 200, 90, Math.PI, 0, true); g.lineTo(90, -330); g.lineWidth = 9; g.strokeStyle = OL; g.stroke();
    g.beginPath(); g.roundRect(-110, -360, 220, 40, 14); fillStroke(g, '#c9ccd4', 6); g.restore();
    g.globalAlpha = C(k * 2); g.beginPath(); g.roundRect(cx - 170, 140, 340, 100, 28); fillStroke(g, '#ffffff', 6); txt(g, o2, cx, 190, 52, '#2a2030');
    txtO(g, label, cx, 880, 60, '#ffffff', 10); g.globalAlpha = 1; };
  tube(dw * 0.27, k1, HIJAU, 'HIJAU', 'O₂ SEDIKIT', 2);
  tube(dw * 0.73, k2, mixHex(MERAH, HITAM, kd), kd < 0.5 ? 'MERAH TUA' : 'S/D HITAM', 'O₂ BANYAK', 8); };
/** cork board: three suspects (rain cloud, thermometer, gas bubbles from below the lake) tied by red string to a big "?". ks = BELUM PASTI stamp */
export const suspectsCard = (ks, k1, k2, k3, ph = 0) => (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 40); fillStroke(g, '#c89a62', 10);
  const r = rnd(9); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${90 + r() * 60},${60 + r() * 30},20,.25)`; g.fillRect(30 + r() * (dw - 60), 66 + r() * 860, 3, 3); }
  const Q = [dw / 2, 330]; const P = [[dw * 0.2, 690], [dw * 0.5, 760], [dw * 0.8, 690]];
  const card = (i, k, label, art) => { if (k <= 0) return; const [x, y] = P[i]; const a = C(k * 2);
    g.globalAlpha = a; g.strokeStyle = '#d82a2a'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y - 120); g.lineTo(Q[0], Q[1] + 120); g.stroke();
    g.save(); g.translate(x, y); g.rotate((i - 1) * 0.06); const s = 0.6 + 0.4 * C(k); g.scale(s, s); g.beginPath(); g.roundRect(-130, -150, 260, 300, 14); fillStroke(g, '#fffbe8', 6); art(); txt(g, label, 0, 110, 42, '#2a2030'); g.restore();
    ball(g, x, y - 140 * (0.6 + 0.4 * C(k)), 12, '#e0362f'); g.globalAlpha = 1; };
  card(0, k1, 'HUJAN', () => { for (const [a, b, c] of [[-40, -50, 44], [10, -70, 54], [55, -45, 40], [0, -35, 50]]) { ell(g, a, b, c, c * 0.8); g.fillStyle = '#c8d4e4'; g.fill(); }
    ell(g, 5, -45, 95, 40); g.lineWidth = 0; g.strokeStyle = 'rgba(0,0,0,0)'; g.strokeStyle = '#3a8ad0'; g.lineWidth = 7; for (let i = 0; i < 5; i++) { const yy = 10 + ((i * 17 + ph * 60) % 50); g.beginPath(); g.moveTo(-60 + i * 30, yy); g.lineTo(-68 + i * 30, yy + 22); g.stroke(); } });
  card(1, k2, 'SUHU', () => { g.beginPath(); g.roundRect(-18, -120, 36, 160, 18); fillStroke(g, '#ffffff', 6); ball(g, 0, 50, 34, '#e0362f'); g.fillStyle = '#e0362f'; g.fillRect(-8, -60 + 20 * Math.sin(ph * Math.PI * 2), 16, 100);
    g.strokeStyle = OL; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(18, -100 + i * 26); g.lineTo(34, -100 + i * 26); g.stroke(); } });
  card(2, k3, 'GAS GUNUNG', () => { g.fillStyle = '#3a6a8a'; g.fillRect(-110, -40, 220, 90); g.fillStyle = '#6a4a34'; g.fillRect(-110, 40, 220, 30);
    for (let i = 0; i < 6; i++) { const yy = 40 - ((i * 23 + ph * 120) % 150); g.beginPath(); g.arc(-70 + i * 28, yy, 9 + (i % 3) * 3, 0, 7); g.fillStyle = 'rgba(230,240,200,.85)'; g.fill(); g.lineWidth = 3; g.strokeStyle = OL; g.stroke(); } });
  g.beginPath(); g.arc(Q[0], Q[1], 120, 0, 7); fillStroke(g, '#ffffff', 8); txtO(g, '?', Q[0], Q[1] + 10, 200, '#e0362f', 14); ball(g, Q[0], Q[1] - 116, 14, '#e0362f');
  txt(g, 'PEMICU PERUBAHAN', dw / 2, 150, 46, '#2a2030');
  if (ks > 0) { g.save(); g.globalAlpha = C(ks * 2); g.translate(dw / 2, 470); g.rotate(-0.1); const s = 1.4 - 0.4 * C(ks); g.scale(s, s); g.beginPath(); g.roundRect(-300, -60, 600, 120, 18); g.lineWidth = 12; g.strokeStyle = '#ff3a2a'; g.stroke(); txt(g, 'BELUM PASTI', 0, 4, 76, '#ff3a2a'); g.restore(); } };
