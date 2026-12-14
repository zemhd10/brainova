// Fakta "Piramida Gunung Padang" (Brainova × Arka, tayang 15 Des 2026). Design space dw x 1000.
// pyrOverlay (piramida samar + 27.000 TAHUN), journal (dokumen jurnal generik 2023, tanpa logo asli; stempel DITARIK), section (penampang bukit berlapis),
// compare (27.000 vs ±4.500 tahun piramida Mesir), news (notifikasi berita), sample (tabung tanah "UMUR" vs batu bersegi), twoCards (TANAH: TUA ✔ / BANGUNAN: ?).
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fffaf0') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
export function hexCol(g, x, y, w, h, col = '#5a5e66') { // standing hexagonal column (side view)
  g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h); g.lineTo(x - w / 4, y - h - w * 0.18); g.lineTo(x + w / 4, y - h - w * 0.18); g.lineTo(x + w / 2, y - h); g.lineTo(x + w / 2, y); g.closePath();
  fillStroke(g, lg(g, x - w / 2, 0, x + w / 2, 0, [[0, shade(col, 0.25)], [0.5, col], [1, shade(col, -0.3)]]), 6);
  g.strokeStyle = shade(col, -0.35); g.lineWidth = 4; g.beginPath(); g.moveTo(x - w / 6, y - h - 2); g.lineTo(x - w / 6, y); g.moveTo(x + w / 6, y - h - 2); g.lineTo(x + w / 6, y); g.stroke(); }
/** faint pyramid outline + glowing 27.000 TAHUN. k = opacity 0..1 */
export const pyrOverlay = (k) => (g, dw) => { g.globalAlpha = C(k);
  g.setLineDash([34, 22]); g.lineWidth = 12; g.strokeStyle = 'rgba(255,232,26,0.9)'; g.beginPath(); g.moveTo(dw / 2, 120); g.lineTo(dw - 60, 900); g.lineTo(60, 900); g.closePath(); g.stroke(); g.setLineDash([]);
  g.fillStyle = 'rgba(255,232,26,0.12)'; g.fill();
  g.shadowColor = '#ffe81a'; g.shadowBlur = 40; txtO(g, '27.000', dw / 2, 560, 200, '#ffe81a', 18); txtO(g, 'TAHUN', dw / 2, 720, 120, '#ffffff', 14); g.shadowBlur = 0; g.globalAlpha = 1; };
/** generic journal page. o: {year, stamp 0..1, lines} */
export const journal = (o = {}) => (g, dw) => { g.save(); g.translate(dw / 2, 500); g.rotate(-0.03);
  g.beginPath(); g.roundRect(-330, -420, 660, 840, 20); fillStroke(g, '#ffffff', 10);
  g.fillStyle = '#24305a'; g.fillRect(-330, -420, 660, 120); txt(g, 'JURNAL ILMIAH', 0, -362, 64, '#ffffff');
  txt(g, o.year || '2023', 0, -230, 130, '#24305a');
  txt(g, '"Bagian terdalam', 0, -110, 50, '#2a2030'); txt(g, 'dibentuk manusia', 0, -50, 50, '#2a2030'); txt(g, '±27.000 tahun lalu"', 0, 10, 50, '#e0362f');
  g.fillStyle = '#c8ccd6'; for (let i = 0; i < 6; i++) g.fillRect(-270, 90 + i * 46, 540 - (i % 3) * 90, 18);
  const st = C(o.stamp || 0); if (st > 0) { g.save(); g.rotate(-0.25); const sc = 1 + 0.7 * (1 - st); g.scale(sc, sc); g.globalAlpha = Math.min(1, st * 1.4);
    g.lineWidth = 22; g.strokeStyle = '#e0362f'; g.beginPath(); g.roundRect(-300, -100, 600, 200, 26); g.stroke(); g.lineWidth = 7; g.beginPath(); g.roundRect(-274, -76, 548, 152, 16); g.stroke(); txt(g, 'DITARIK', 0, 6, 150, '#e0362f'); g.restore(); }
  g.restore(); };
/** hill cross-section with 4 layers; k reveals depth; lab = show "27.000 TH?" on deepest layer */
export const section = (k, lab) => (g, dw) => { panel(g, dw, '#dff2ff'); g.save(); g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip();
  const top = (x) => 330 + Math.abs(x - dw / 2) * 0.55;
  const cols = ['#7ac85a', '#b88a5a', '#9a6a44', '#6a4430']; const ys = [0, 110, 250, 420];
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(24, 940); for (let x = 24; x <= dw - 24; x += 20) g.lineTo(x, top(x) + ys[i]); g.lineTo(dw - 24, 940); g.closePath(); g.fillStyle = cols[i]; g.fill(); g.lineWidth = 5; g.strokeStyle = 'rgba(40,30,30,.45)'; g.stroke(); }
  for (let i = 0; i < 5; i++) hexCol(g, dw / 2 - 120 + i * 60, 335 + Math.abs(-120 + i * 60) * 0.55, 34, 50 + (i % 2) * 20);
  const labels = ['UNIT 1 (TERAS BATU)', 'UNIT 2', 'UNIT 3', 'UNIT 4 (TERDALAM)']; const mid = [0.5 * (0 + 110) + 20, 0.5 * (110 + 250), 0.5 * (250 + 420), 470];
  for (let i = 0; i < 4; i++) { if (k < (i + 1) / 4 - 0.01) break; const y = 330 + mid[i];
    g.font = 'bold 36px sans-serif'; const w = g.measureText(labels[i]).width + 40; g.beginPath(); g.roundRect(50, y - 30, w, 60, 16); fillStroke(g, 'rgba(255,255,255,.92)', 5); txt(g, labels[i], 70, y, 36, '#2a2030', 'left'); }
  if (lab) { g.shadowColor = '#ffe81a'; g.shadowBlur = 30; txtO(g, '27.000 TH?', dw / 2 + 150, 880, 84, '#ffe81a', 14); g.shadowBlur = 0; }
  g.restore(); };
/** age comparison bars, k 0..1 grows bars */
export const compare = (k) => (g, dw) => { panel(g, dw);
  txt(g, 'UMUR (TAHUN)', dw / 2, 150, 60, '#24305a');
  const x0 = 80, W = dw - 160; const a = C(k * 1.4), b = C(k * 1.4 - 0.3);
  g.beginPath(); g.roundRect(x0, 260, W * a, 150, 24); fillStroke(g, '#7a4e34', 8);
  if (a > 0.3) txtO(g, '27.000', x0 + 40 + W * a / 2, 335, 100, '#ffffff', 12);
  txt(g, 'Klaim Gunung Padang (2023)', x0, 450, 46, '#7a4e34', 'left');
  g.beginPath(); g.roundRect(x0, 560, Math.max(10, W * 0.167 * b), 150, 24); fillStroke(g, '#f2b530', 8);
  for (let i = 0; i < 1; i++) { g.beginPath(); g.moveTo(x0 + W * 0.167 * b + 40, 700); g.lineTo(x0 + W * 0.167 * b + 140, 700); g.lineTo(x0 + W * 0.167 * b + 90, 590); g.closePath(); fillStroke(g, '#f2c860', 6); }
  if (b > 0.5) txt(g, '±4.500', x0 + W * 0.167 * b + 280, 640, 90, '#2a2030');
  txt(g, 'Piramida Mesir (Giza)', x0, 760, 50, '#9a6a10', 'left'); };
/** flying news notifications; n how many visible */
export const news = (n) => (g, dw) => { const items = [['BERITA', 'Piramida tertua di Indonesia?'], ['VIRAL', '27.000 tahun!'], ['SAINS', 'Peneliti dunia berdebat'], ['TRENDING', '#GunungPadang']];
  items.slice(0, n).forEach(([h, t], i) => { const y = 120 + i * 210, x = 60 + (i % 2) * 40; g.beginPath(); g.roundRect(x, y, dw - 160, 170, 34); fillStroke(g, '#ffffff', 8);
    g.beginPath(); g.roundRect(x + 24, y + 30, 110, 110, 24); fillStroke(g, ['#e0362f', '#2f6fd0', '#2bb3a3', '#6b4fa8'][i], 5); txt(g, '!', x + 79, y + 86, 80, '#ffffff');
    txt(g, h, x + 160, y + 60, 40, '#7a7a88', 'left'); txt(g, t, x + 160, y + 116, 48, '#2a2030', 'left'); }); };
/** soil sample tube "UMUR" ? hex stone */
export const sample = (k) => (g, dw) => { panel(g, dw);
  const tx = dw * 0.27; g.beginPath(); g.roundRect(tx - 80, 220, 160, 520, 70); fillStroke(g, 'rgba(220,240,255,.8)', 9);
  g.save(); g.beginPath(); g.roundRect(tx - 70, 230, 140, 500, 62); g.clip(); g.fillStyle = '#8a5a38'; g.fillRect(tx - 80, 420, 160, 330); g.fillStyle = '#6a4228'; for (let i = 0; i < 40; i++) { ell(g, tx - 60 + (i * 37) % 120, 440 + (i * 53) % 280, 8, 6); g.fill(); } g.restore();
  g.beginPath(); g.roundRect(tx - 110, 170, 220, 70, 18); fillStroke(g, '#e0362f', 7); txt(g, 'UMUR', tx, 206, 50, '#ffffff');
  txt(g, 'TANAH', tx, 800, 64, '#8a5a38');
  hexCol(g, dw * 0.75, 740, 170, 420); txt(g, 'BATU', dw * 0.75, 800, 64, '#4a4e58');
  if (k > 0) { g.globalAlpha = C(k * 2); txtO(g, '?', dw / 2, 460, 260, '#ffe81a', 18); g.globalAlpha = 1; } };
/** two cards: TANAH TUA ✔ / BANGUNAN ? ; k reveals second */
export const twoCards = (k) => (g, dw) => {
  g.beginPath(); g.roundRect(40, 80, dw - 80, 380, 40); fillStroke(g, '#e8f8e8', 10); txt(g, 'TANAH', dw / 2, 190, 100, '#2a2030'); txt(g, 'TUA ✔', dw / 2, 330, 110, '#2fa850');
  if (k > 0) { g.globalAlpha = C(k); g.beginPath(); g.roundRect(40, 520, dw - 80, 380, 40); fillStroke(g, '#fff0e8', 10); txt(g, 'BANGUNAN', dw / 2, 630, 100, '#2a2030'); txt(g, 'BELUM TERBUKTI', dw / 2, 780, 76, '#e0362f'); g.globalAlpha = 1; } };
/** soil tube in hand (prop) */
export const tubeHand = mk('tubeH', (g, x, y) => { g.beginPath(); g.roundRect(x - 16, y - 120, 32, 110, 14); fillStroke(g, 'rgba(220,240,255,.9)', 4); g.fillStyle = '#8a5a38'; g.fillRect(x - 12, y - 70, 24, 56);
  g.beginPath(); g.roundRect(x - 22, y - 132, 44, 18, 5); fillStroke(g, '#e0362f', 3); ball(g, x, y, 22, '#ffffff'); });
