// Props for series "Hapus Objek" (12 Des 2026, LOCKED part 1-2): generic gallery app (no brand), mint second-hand phone with yellowed clear case
// + crack top-right, white glowing selection circle, dust of light, Lusi's photo (SAME drawing in both parts), notes, seller chat, laptop. Design: dw x 1000.
import { drawChar, CAST, OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
const C = (x) => Math.max(0, Math.min(1, x));
export const MINT = '#9fe0c8', CASE = '#e8dca0', RED = '#e0362f', GREYB = '#b8bcc4', ORANGE = '#c0562e';
function txt(g, s, x, y, size, col = '#ffffff', align = 'center', weight = 'bold') {
  g.font = `${weight} ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic';
}
const rnd = (s) => { let x = s * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
/** white glowing selection ring (k = drawn fraction 0..1) */
export function selCircle(g, cx, cy, rx, ry, k = 1, lw = 10) {
  if (k <= 0) return; const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * C(k);
  g.save(); g.lineCap = 'round'; g.shadowColor = 'rgba(255,255,255,0.95)'; g.shadowBlur = lw * 3;
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = lw * 2.4; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, a0, a1); g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = lw; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, a0, a1); g.stroke(); g.restore();
}
/** dust of white light rising from (cx,cy) region, k 0..1 */
export function dust(g, cx, cy, w, h, k, seed = 3, n = 60) {
  if (k <= 0 || k >= 1) return; const r = rnd(seed); g.save(); g.shadowColor = '#ffffff'; g.shadowBlur = 12;
  for (let i = 0; i < n; i++) { const x0 = cx + (r() - 0.5) * w, y0 = cy + (r() - 0.5) * h, sp = 0.4 + r() * 0.8, sz = 3 + r() * 7;
    const t = C(k * 1.25 - r() * 0.25); if (t <= 0) continue; const a = Math.sin(Math.PI * t);
    g.globalAlpha = a; g.fillStyle = '#ffffff'; ell(g, x0 + Math.sin(i + t * 3) * 14 * t, y0 - t * h * 0.7 * sp, sz * (1 - 0.5 * t), sz * (1 - 0.5 * t)); g.fill(); }
  g.restore(); g.globalAlpha = 1;
}
/** 3D card: dust sparkle cloud (dw x 1000). */
export const dustCard = (k, seed = 3) => mk('dust', (g, dw) => dust(g, dw / 2, 650, dw * 0.8, 500, k, seed, 80));
// ---------- small drawings ----------
function cups(g, x, y, s, a = 1) { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  const C_ = ['#f4f0e8', '#7ab8d8', '#e8c44a', '#f4f0e8', '#d87a6a'];
  [[-60, 0], [0, 0], [60, 0], [-30, -70], [30, -70]].forEach(([cx, cy], i) => { g.beginPath(); g.moveTo(cx - 28, cy - 60); g.lineTo(cx + 28, cy - 60); g.lineTo(cx + 22, cy); g.lineTo(cx - 22, cy); g.closePath(); fillStroke(g, C_[i], 4);
    ell(g, cx, cy - 60, 28, 7); fillStroke(g, '#5a3a24', 3); });
  g.restore(); g.globalAlpha = 1; }
function motorSide(g, x, y, s, a = 1) { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s);
  for (const wx of [-80, 80]) { ell(g, wx, 0, 34, 34); fillStroke(g, '#1e2026', 5); ell(g, wx, 0, 14, 14); g.fillStyle = '#c8ccd2'; g.fill(); }
  g.beginPath(); g.moveTo(-60, -20); g.lineTo(100, -20); g.quadraticCurveTo(120, -60, 80, -70); g.lineTo(-20, -70); g.lineTo(-70, -40); g.closePath(); fillStroke(g, '#9aa0a8', 5);
  g.beginPath(); g.roundRect(-10, -88, 100, 22, 8); fillStroke(g, '#1e2026', 4); g.beginPath(); g.moveTo(-70, -40); g.lineTo(-95, -120); g.strokeStyle = OL; g.lineWidth = 10; g.stroke();
  g.beginPath(); g.moveTo(-115, -120); g.lineTo(-75, -120); g.lineWidth = 8; g.stroke(); g.restore(); g.globalAlpha = 1; }
function gate(g, x, y, w, h) { g.fillStyle = '#e8dcc4'; g.fillRect(x, y, w * 0.08, h); g.fillRect(x + w * 0.92, y, w * 0.08, h);
  g.strokeStyle = '#1fa89a'; g.lineWidth = 6; for (let i = 1; i < 16; i++) { const xx = x + w * 0.08 + i * w * 0.84 / 16; g.beginPath(); g.moveTo(xx, y + h * 0.1); g.lineTo(xx, y + h); g.stroke(); }
  g.strokeStyle = '#14786e'; g.lineWidth = 10; for (const yy of [0.1, 0.55, 0.95]) { g.beginPath(); g.moveTo(x + w * 0.08, y + h * yy); g.lineTo(x + w * 0.92, y + h * yy); g.stroke(); } }
export function phoneMini(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.beginPath(); g.roundRect(-46, -90, 92, 180, 16); fillStroke(g, CASE, 5); g.beginPath(); g.roundRect(-40, -84, 80, 168, 12); g.fillStyle = MINT; g.fill();
  g.beginPath(); g.roundRect(-34, -76, 68, 150, 8); g.fillStyle = '#1e2433'; g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.beginPath(); g.moveTo(34, -60); g.lineTo(18, -48); g.lineTo(22, -36); g.stroke(); g.restore(); }
/** Lusi asleep under the yellow-white checked blanket, lying head-left. In box (x,y,w,h) ~ 2:1. turn=1 -> turned toward the wall (back). */
export function sleeperAt(g, x, y, w, h, turn = 0) {
  const s = Math.min(w / 1050, h / 520); g.save(); g.translate(x + w / 2, y + h / 2); g.scale(s, s);
  ell(g, -330, 120, 210, 80); fillStroke(g, '#f6f2ea', 5); // pillow
  g.save(); g.translate(-330, 40); g.rotate(-1.2); g.translate(-300, -300); g.beginPath(); g.rect(-100, 0, 800, 470); g.clip(); drawChar(g, CAST.lusi, { expr: 'sleep', back: turn > 0.5, headTilt: turn > 0.5 ? 0 : 14 }); g.restore();
  // blanket (checked yellow-white) over the body
  g.save(); g.beginPath(); g.moveTo(-170, -150); g.bezierCurveTo(-60, -200, 300, -190, 470, -120); g.quadraticCurveTo(520, 40, 470, 190); g.lineTo(-180, 200); g.quadraticCurveTo(-230, 30, -170, -150); g.closePath();
  g.fillStyle = '#fff6d8'; g.fill(); g.clip(); g.fillStyle = 'rgba(240,196,48,0.75)'; for (let i = -260; i < 520; i += 70) g.fillRect(i, -220, 32, 440); for (let j = -220; j < 220; j += 70) g.fillRect(-260, j, 800, 32);
  g.restore(); g.beginPath(); g.moveTo(-170, -150); g.bezierCurveTo(-60, -200, 300, -190, 470, -120); g.quadraticCurveTo(520, 40, 470, 190); g.lineTo(-180, 200); g.quadraticCurveTo(-230, 30, -170, -150); g.closePath(); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
  g.strokeStyle = 'rgba(160,120,30,0.5)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-100, -40); g.quadraticCurveTo(150, -10, 420, -60); g.stroke();
  g.restore();
}
export const sleeperCard = (turn = 0) => mk('sl' + turn, (g, dw) => sleeperAt(g, dw * 0.04, 330, dw * 0.92, 620, turn));
/** Lusi's photo (identical in part 1 and 2): bed with blanket, night, from Intan's bed. */
export function lusiPhoto(g, x, y, w, h) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = lg(g, 0, y, 0, y + h, [[0, '#5a4038'], [1, '#3a2a26']]); g.fillRect(x, y, w, h);
  g.fillStyle = '#2a3048'; g.fillRect(x + w * 0.62, y + h * 0.08, w * 0.3, h * 0.26); g.fillStyle = 'rgba(255,170,80,0.55)'; ell(g, x + w * 0.85, y + h * 0.14, w * 0.12, h * 0.08); g.fill();
  g.fillStyle = '#6a4a32'; g.fillRect(x, y + h * 0.62, w, h * 0.38); g.fillStyle = '#f0ead8'; g.fillRect(x + w * 0.02, y + h * 0.52, w * 0.96, h * 0.16);
  sleeperAt(g, x + w * 0.02, y + h * 0.18, w * 0.96, h * 0.6, 0);
  g.fillStyle = 'rgba(255,160,70,0.12)'; g.fillRect(x, y, w, h); g.restore();
}
/** Photo of the room taken from the wardrobe mirror angle: Lusi asleep (left) + Intan at the desk looking at the laptop (right). */
export function roomPhoto(g, x, y, w, h, c1 = 0, c2 = 0) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = lg(g, 0, y, 0, y + h, [[0, '#6a4a38'], [1, '#4a3428']]); g.fillRect(x, y, w, h); g.fillStyle = '#7a5434'; g.fillRect(x, y + h * 0.66, w, h * 0.34);
  g.fillStyle = '#f0ead8'; g.fillRect(x, y + h * 0.5, w * 0.5, h * 0.2); sleeperAt(g, x - w * 0.02, y + h * 0.2, w * 0.54, h * 0.42, 0);
  g.fillStyle = '#c8a070'; g.fillRect(x + w * 0.56, y + h * 0.52, w * 0.42, h * 0.04); g.fillStyle = '#9a9ea6'; g.fillRect(x + w * 0.7, y + h * 0.4, w * 0.16, h * 0.12);
  g.fillStyle = '#e8f0ff'; g.fillRect(x + w * 0.715, y + h * 0.41, w * 0.13, h * 0.1);
  g.save(); g.translate(x + w * 0.72, y + h * 0.18); g.scale(w * 0.0006, w * 0.0006); drawChar(g, CAST.intan, { expr: 'shock', sit: true, look: [-0.8, 0.2], L: 'hold', R: 'hold' }); g.restore();
  if (c1) selCircle(g, x + w * 0.25, y + h * 0.43, w * 0.25, h * 0.2, c1, w * 0.012);
  if (c2) selCircle(g, x + w * 0.9, y + h * 0.45, w * 0.13, h * 0.3, c2, w * 0.012);
  g.restore();
}
function finger(g, x, y, s = 1, press = 0) { g.save(); g.translate(x, y + press * 6); g.scale(s, s); g.rotate(-0.45);
  g.beginPath(); g.roundRect(-40, 60, 120, 260, 40); fillStroke(g, ORANGE, 6); g.beginPath(); g.roundRect(-34, -40, 64, 150, 32); fillStroke(g, '#f3d2b4', 6);
  g.beginPath(); g.roundRect(-22, -32, 40, 36, 14); g.fillStyle = '#f8e6d8'; g.fill(); g.restore(); }
function photoScene(g, x, y, w, h, S) {
  const sc = S.scene || 'desk', e = C(S.erase || 0);
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  if (sc === 'desk') { g.fillStyle = '#e8c49a'; g.fillRect(x, y, w, h); g.fillStyle = '#c8a070'; g.fillRect(x, y + h * 0.62, w, h * 0.06); g.fillStyle = '#9a6a42'; g.fillRect(x, y + h * 0.68, w, h * 0.32);
    g.fillStyle = '#5a8a6a'; g.fillRect(x + w * 0.78, y + h * 0.45, w * 0.1, h * 0.17); g.fillStyle = '#3a6aa0'; g.fillRect(x + w * 0.08, y + h * 0.5, w * 0.2, h * 0.04); g.fillStyle = '#e8c44a'; g.fillRect(x + w * 0.1, y + h * 0.46, w * 0.17, h * 0.04);
    cups(g, x + w * 0.5, y + h * 0.62, w / 380, 1 - e); dust(g, x + w * 0.5, y + h * 0.5, w * 0.4, h * 0.3, e, 5, 50);
    if (e > 0.9) { g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x + w * 0.36, y + h * 0.64); g.lineTo(x + w * 0.44, y + h * 0.64); g.stroke(); } }
  else if (sc === 'motor') { g.fillStyle = '#9ac8ee'; g.fillRect(x, y, w, h); g.fillStyle = '#f0e0c0'; g.fillRect(x, y + h * 0.05, w, h * 0.45); g.fillStyle = '#8ab0c0'; g.fillRect(x + w * 0.15, y + h * 0.15, w * 0.2, h * 0.15); g.fillRect(x + w * 0.62, y + h * 0.15, w * 0.2, h * 0.15);
    g.fillStyle = '#b8b4ac'; g.fillRect(x, y + h * 0.72, w, h * 0.28); gate(g, x + w * 0.02, y + h * 0.38, w * 0.96, h * 0.36);
    motorSide(g, x + w * 0.5, y + h * 0.78, w / 520, 1 - e); dust(g, x + w * 0.5, y + h * 0.68, w * 0.5, h * 0.25, e, 9, 60); }
  else if (sc === 'mirror') { g.fillStyle = lg(g, 0, y, 0, y + h, [[0, '#a8bcc8'], [1, '#7a90a0']]); g.fillRect(x, y, w, h); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x + w * 0.1, y, w * 0.06, h);
    g.save(); g.translate(x + w * 0.5 - w * 0.36, y + h * 0.08); g.scale(w / 830, w / 830); drawChar(g, CAST.intan, { expr: 'determined', R: 'phone', propR: e < 1 ? phoneHandAlpha(1 - e) : null, look: [0, 0] }); g.restore();
    dust(g, x + w * 0.63, y + h * 0.5, w * 0.25, h * 0.2, e, 13, 40); }
  g.restore();
}
export const phoneHandAlpha = (a) => mk('hpa' + Math.round(a * 20), (g, x, y) => { g.save(); g.globalAlpha = a; g.translate(x, y - 46); g.rotate(-0.1);
  g.beginPath(); g.roundRect(-36, -64, 72, 116, 14); fillStroke(g, CASE, 5); g.beginPath(); g.roundRect(-30, -58, 60, 104, 10); g.fillStyle = MINT; g.fill();
  g.fillStyle = '#1e2433'; g.fillRect(-24, -50, 48, 88); g.fillStyle = '#ffffff'; g.fillRect(-20, -44, 40, 30); g.restore(); g.globalAlpha = 1; ball(g, x, y, 22, '#ffffff'); });
export const phoneHandM = phoneHandAlpha(1);
/** Gallery/phone screen. S: {mode, scene, circle 0..1, erase 0..1, btn (press Hapus 0/1), finger [x,y] in 0..1 of screen | null, lines n, msgs, pulse 0..1, batal 0/1, clock, notif 0..1} */
export function screen(g, x, y, w, h, S = {}) {
  const u = w / 500, mode = S.mode || 'photo';
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#12151c'; g.fillRect(x, y, w, h);
  txt(g, S.clock || '21.14', x + 40 * u, y + 20 * u, 18 * u, '#ffffff', 'left');
  if (mode === 'photo' || mode === 'menu') {
    txt(g, '‹  Edit', x + 24 * u, y + 62 * u, 28 * u, '#ffffff', 'left'); txt(g, 'Simpan', x + w - 24 * u, y + 62 * u, 26 * u, '#8ad8ff', 'right');
    const py = y + 100 * u, ph = h - 330 * u; photoScene(g, x, py, w, ph, S);
    const c = S.scene === 'motor' ? [0.5, 0.66, 0.3, 0.2] : S.scene === 'mirror' ? [0.63, 0.5, 0.17, 0.14] : [0.5, 0.52, 0.27, 0.2];
    if (S.circle) selCircle(g, x + w * c[0], py + ph * c[1], w * c[2], ph * c[3], S.circle, 8 * u);
    // toolbar
    const ty = y + h - 220 * u; g.fillStyle = '#1e222c'; g.fillRect(x, ty, w, 220 * u);
    const tools = ['crop', 'adj', 'erase', 'filter'];
    tools.forEach((t, i) => { const cx = x + (70 + i * 120) * u, cy = ty + 60 * u, on = t === 'erase';
      if (on) { ell(g, cx, cy, 44 * u, 44 * u); g.fillStyle = mode === 'menu' ? '#ffffff' : '#3a4256'; g.fill(); }
      g.strokeStyle = on && mode === 'menu' ? '#1e222c' : '#e8ecf4'; g.lineWidth = 5 * u; g.beginPath();
      if (t === 'crop') { g.moveTo(cx - 20 * u, cy - 26 * u); g.lineTo(cx - 20 * u, cy + 20 * u); g.lineTo(cx + 26 * u, cy + 20 * u); g.moveTo(cx - 26 * u, cy - 20 * u); g.lineTo(cx + 20 * u, cy - 20 * u); g.lineTo(cx + 20 * u, cy + 26 * u); g.stroke(); }
      else if (t === 'adj') { for (const k of [-1, 0, 1]) { g.moveTo(cx - 24 * u, cy + k * 14 * u); g.lineTo(cx + 24 * u, cy + k * 14 * u); } g.stroke(); }
      else if (t === 'filter') { ell(g, cx - 8 * u, cy, 16 * u, 16 * u); g.stroke(); ell(g, cx + 8 * u, cy, 16 * u, 16 * u); g.stroke(); }
      else { g.save(); g.translate(cx - 4 * u, cy + 4 * u); g.rotate(-0.7); g.beginPath(); g.roundRect(-24 * u, -12 * u, 48 * u, 24 * u, 6 * u); g.stroke(); g.beginPath(); g.moveTo(0, -12 * u); g.lineTo(0, 12 * u); g.stroke(); g.restore();
        g.fillStyle = on && mode === 'menu' ? '#e8a020' : '#ffd23a'; const sx = cx + 22 * u, sy = cy - 22 * u; g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 4 * u : 11 * u, a = k * Math.PI / 4; g.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } g.closePath(); g.fill(); } });
    txt(g, mode === 'menu' ? 'Hapus objek' : 'Lingkari objek untuk dihapus', x + w / 2, ty + 125 * u, (mode === 'menu' ? 30 : 22) * u, mode === 'menu' ? '#ffffff' : '#a8b0c0');
    if (mode === 'photo') { g.fillStyle = S.btn ? '#a82018' : RED; g.beginPath(); g.roundRect(x + w / 2 - 110 * u, ty + 150 * u, 220 * u, 56 * u, 28 * u); g.fill(); txt(g, 'Hapus', x + w / 2, ty + 178 * u, 28 * u); }
  } else if (mode === 'market') {
    g.fillStyle = '#2a8a7a'; g.fillRect(x, y + 34 * u, w, 70 * u); txt(g, 'Pasar Bekas', x + 24 * u, y + 69 * u, 30 * u, '#ffffff', 'left');
    g.fillStyle = '#ffffff'; g.fillRect(x, y + 104 * u, w, h); g.fillStyle = '#eef0ec'; g.fillRect(x + 24 * u, y + 128 * u, w - 48 * u, 380 * u);
    phoneMini(g, x + w / 2, y + 318 * u, 1.7 * u, -0.12); txt(g, 'HP bekas, mulus', x + 24 * u, y + 550 * u, 32 * u, '#1e2433', 'left');
    txt(g, 'Rp 1.500.000', x + 24 * u, y + 600 * u, 26 * u, '#9aa0a8', 'left', 'normal'); g.strokeStyle = '#9aa0a8'; g.lineWidth = 3 * u; g.beginPath(); g.moveTo(x + 22 * u, y + 600 * u); g.lineTo(x + 190 * u, y + 600 * u); g.stroke();
    txt(g, 'Rp 350.000', x + 24 * u, y + 652 * u, 44 * u, RED, 'left');
    txt(g, '★ 4,9 · Penjual Terpercaya', x + 24 * u, y + 708 * u, 22 * u, '#5a6070', 'left', 'normal');
    g.fillStyle = '#2a8a7a'; g.beginPath(); g.roundRect(x + 24 * u, y + h - 120 * u, w - 48 * u, 70 * u, 20 * u); g.fill(); txt(g, S.bought ? 'Terjual ✓' : 'Beli sekarang', x + w / 2, y + h - 85 * u, 28 * u);
  } else if (mode === 'note') {
    g.fillStyle = '#fbf6e4'; g.fillRect(x, y + 34 * u, w, h); txt(g, '‹ Catatan', x + 24 * u, y + 70 * u, 26 * u, '#c89a2a', 'left');
    txt(g, '14 Des 2025', x + 24 * u, y + 120 * u, 22 * u, '#9a907a', 'left', 'normal'); txt(g, 'jangan dihapus', x + 24 * u, y + 168 * u, 36 * u, '#2a2420', 'left');
    const L = ['Barang boleh.', 'Orang jangan.', 'Dan tiap yang', 'kamu hapus,', 'ada harganya.'];
    L.slice(0, S.lines || 0).forEach((l, i) => txt(g, l, x + 24 * u, y + (250 + i * 64) * u, 38 * u, i === 1 ? RED : '#2a2420', 'left', i === 1 ? 'bold' : 'normal'));
    g.strokeStyle = 'rgba(200,180,120,0.35)'; g.lineWidth = 2 * u; for (let i = 0; i < 11; i++) { g.beginPath(); g.moveTo(x, y + (282 + i * 64) * u); g.lineTo(x + w, y + (282 + i * 64) * u); g.stroke(); }
  } else if (mode === 'lock' || mode === 'suggest') {
    if (mode === 'lock') { g.fillStyle = lg(g, 0, y, 0, y + h, [[0, '#1a2034'], [1, '#2a1e2a']]); g.fillRect(x, y, w, h); txt(g, S.clock || '23.47', x + w / 2, y + 190 * u, 110 * u, '#ffffff'); txt(g, 'Jumat, 11 Desember', x + w / 2, y + 270 * u, 24 * u, '#c8d0e0', 'center', 'normal');
      const k = C(S.notif ?? 1); if (k > 0) { g.globalAlpha = k; const by = y + (360 - 30 * (1 - k)) * u; g.fillStyle = 'rgba(240,242,248,0.96)'; g.beginPath(); g.roundRect(x + 22 * u, by, w - 44 * u, 140 * u, 26 * u); g.fill();
        g.fillStyle = '#3a4256'; g.beginPath(); g.roundRect(x + 44 * u, by + 26 * u, 56 * u, 56 * u, 14 * u); g.fill(); selCircle(g, x + 72 * u, by + 54 * u, 18 * u, 18 * u, 1, 3 * u);
        txt(g, 'GALERI · sekarang', x + 118 * u, by + 40 * u, 20 * u, '#7a8090', 'left', 'normal'); txt(g, 'Saran hapus: 1 objek', x + 118 * u, by + 80 * u, 30 * u, '#1e2433', 'left'); txt(g, 'Ketuk untuk melihat', x + 118 * u, by + 116 * u, 20 * u, '#5a6070', 'left', 'normal'); g.globalAlpha = 1; } }
    else { g.fillStyle = '#12151c'; g.fillRect(x, y + 30 * u, w, h); txt(g, 'Saran hapus: ' + (S.n || 1) + ' objek', x + w / 2, y + 74 * u, 32 * u, '#ffffff');
      const py = y + 110 * u, ph = h - 330 * u; lusiPhoto(g, x, py, w, ph); if (S.circle) selCircle(g, x + w * 0.42, py + ph * 0.5, w * 0.4, ph * 0.24, S.circle, 8 * u);
      const ty = y + h - 210 * u; g.fillStyle = '#1e222c'; g.fillRect(x, ty, w, 210 * u);
      g.fillStyle = S.batal ? '#8a8e96' : GREYB; g.beginPath(); g.roundRect(x + 30 * u, ty + 60 * u, 200 * u, 70 * u, 35 * u); g.fill(); txt(g, 'Batal', x + 130 * u, ty + 95 * u, 30 * u, '#6a6e78');
      const pz = 1 + 0.06 * (S.pulse || 0); g.save(); g.translate(x + w - 130 * u, ty + 95 * u); g.scale(pz, pz); g.fillStyle = RED; g.shadowColor = 'rgba(255,60,40,0.8)'; g.shadowBlur = 30 * u * (S.pulse || 0);
      g.beginPath(); g.roundRect(-100 * u, -35 * u, 200 * u, 70 * u, 35 * u); g.fill(); g.restore(); txt(g, 'Hapus', x + w - 130 * u, ty + 95 * u, 30 * u); }
  } else if (mode === 'chat') {
    g.fillStyle = '#2a8a7a'; g.fillRect(x, y + 34 * u, w, 90 * u); ell(g, x + 54 * u, y + 79 * u, 30 * u, 30 * u); g.fillStyle = '#c8cbd0'; g.fill(); g.fillStyle = '#a8acb4'; ell(g, x + 54 * u, y + 70 * u, 11 * u, 11 * u); g.fill(); ell(g, x + 54 * u, y + 100 * u, 20 * u, 12 * u); g.fill();
    txt(g, 'Penjual Terpercaya', x + 100 * u, y + 66 * u, 26 * u, '#ffffff', 'left'); txt(g, 'terakhir dilihat setahun lalu', x + 100 * u, y + 98 * u, 18 * u, '#cfeee8', 'left', 'normal');
    g.fillStyle = '#e8ece8'; g.fillRect(x, y + 124 * u, w, h); let yy = y + 160 * u;
    (S.msgs || []).forEach((m) => { const L = m.t.split('\n'), bh = (24 + L.length * 34) * u, bw = Math.min(w - 70 * u, (Math.max(...L.map((l) => l.length)) * 14.5 + 44) * u);
      const bx = m.me ? x + w - bw - 22 * u : x + 22 * u; g.fillStyle = m.me ? '#d8f2ea' : (m.red ? '#ffe2de' : '#ffffff'); g.beginPath(); g.roundRect(bx, yy, bw, bh, 18 * u); g.fill();
      L.forEach((l, i) => txt(g, l, bx + 20 * u, yy + (30 + i * 34) * u, 24 * u, m.red ? '#c0281e' : '#1e2433', 'left', m.red ? 'bold' : 'normal')); yy += bh + 16 * u; });
  }
  if (S.finger) finger(g, x + w * S.finger[0], y + h * S.finger[1], u * 1.1, S.btn || 0);
  g.restore();
}
/** HUD: big mint phone with yellowed clear case + crack top-right. */
export const galPhone = (S) => (g, dw) => {
  const w = 560, h = 950, x = dw / 2 - w / 2, y = 25;
  g.beginPath(); g.roundRect(x - 22, y - 22, w + 44, h + 44, 80); g.fillStyle = 'rgba(232,220,160,0.75)'; g.fill(); g.lineWidth = 8; g.strokeStyle = OL; g.stroke();
  g.beginPath(); g.roundRect(x - 10, y - 10, w + 20, h + 20, 70); fillStroke(g, lg(g, x, 0, x + w, 0, [[0, shade(MINT, 0.25)], [1, shade(MINT, -0.2)]]), 6);
  g.beginPath(); g.roundRect(x + 6, y + 6, w - 12, h - 12, 60); g.fillStyle = '#0e1016'; g.fill();
  g.save(); g.beginPath(); g.roundRect(x + 22, y + 22, w - 44, h - 44, 44); g.clip(); screen(g, x + 22, y + 22, w - 44, h - 44, S);
  // crack (top-right corner of the screen)
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + w - 22, y + 70); g.lineTo(x + w - 70, y + 92); g.lineTo(x + w - 96, y + 82); g.moveTo(x + w - 70, y + 92); g.lineTo(x + w - 84, y + 130); g.moveTo(x + w - 60, y + 22); g.lineTo(x + w - 70, y + 92); g.stroke();
  g.restore();
};
/** HUD laptop (grey, planet sticker on the bezel corner). S: {mode:'sync'|'suggest', toast 0..1, c1, c2, cursor 0..1} */
export const laptopCard = (S) => (g, dw) => {
  const w = dw - 40, x = 20, y = 140, h = w * 0.66;
  g.beginPath(); g.roundRect(x, y, w, h, 30); fillStroke(g, '#8a8e96', 10); g.beginPath(); g.roundRect(x + 26, y + 26, w - 52, h - 52, 10); g.fillStyle = '#0e1016'; g.fill();
  g.beginPath(); g.moveTo(x - 30, y + h + 6); g.lineTo(x + w + 30, y + h + 6); g.lineTo(x + w + 60, y + h + 70); g.lineTo(x - 60, y + h + 70); g.closePath(); fillStroke(g, '#9a9ea6', 10);
  const sx = x + 34, sy = y + 34, sw = w - 68, sh = h - 68; g.save(); g.beginPath(); g.rect(sx, sy, sw, sh); g.clip();
  g.fillStyle = lg(g, 0, sy, 0, sy + sh, [[0, '#3a4a6a'], [1, '#2a2a40']]); g.fillRect(sx, sy, sw, sh);
  if (S.mode === 'suggest') { g.fillStyle = '#12151c'; g.fillRect(sx, sy, sw, sh); txt(g, 'Saran hapus: 2 objek', sx + sw / 2, sy + 40, 34, '#ffffff');
    roomPhoto(g, sx + 20, sy + 70, sw - 40, sh - 160, S.c1 || 0, S.c2 || 0);
    g.fillStyle = GREYB; g.beginPath(); g.roundRect(sx + sw / 2 - 250, sy + sh - 74, 200, 56, 28); g.fill(); txt(g, 'Batal', sx + sw / 2 - 150, sy + sh - 46, 28, '#6a6e78');
    g.fillStyle = RED; g.beginPath(); g.roundRect(sx + sw / 2 + 50, sy + sh - 74, 200, 56, 28); g.fill(); txt(g, 'Hapus', sx + sw / 2 + 150, sy + sh - 46, 28);
    if (S.cursor) { const cx = sx + sw / 2 + 60 + 90 * C(S.cursor), cy = sy + sh - 30 - 120 * (1 - C(S.cursor)); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 44); g.lineTo(cx + 12, cy + 32); g.lineTo(cx + 26, cy + 56); g.lineTo(cx + 34, cy + 52); g.lineTo(cx + 22, cy + 28); g.lineTo(cx + 38, cy + 28); g.closePath(); fillStroke(g, '#ffffff', 4); } }
  else { for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.roundRect(sx + 30 + (i % 3) * 120, sy + 30 + Math.floor(i / 3) * 110, 80, 80, 14); g.fill(); }
    const k = C(S.toast || 0); if (k > 0) { g.globalAlpha = k; const tx = sx + sw - 430, ty = sy + sh - 190 + 30 * (1 - k); g.fillStyle = 'rgba(244,246,250,0.97)'; g.beginPath(); g.roundRect(tx, ty, 410, 160, 22); g.fill();
      g.fillStyle = '#5a9ae8'; ell(g, tx + 62, ty + 70, 34, 22); g.fill(); ell(g, tx + 46, ty + 78, 22, 16); g.fill(); ell(g, tx + 82, ty + 80, 22, 14); g.fill();
      txt(g, 'CLOUD', tx + 120, ty + 40, 20, '#7a8090', 'left', 'normal'); txt(g, '1 foto baru', tx + 120, ty + 80, 32, '#1e2433', 'left'); txt(g, 'disinkronkan', tx + 120, ty + 120, 26, '#3a4256', 'left', 'normal'); g.globalAlpha = 1; } }
  g.restore();
  g.save(); g.translate(x + w - 70, y + h - 4); ell(g, 0, 0, 22, 22); g.fillStyle = '#3a3aa8'; g.fill(); g.strokeStyle = '#ffb84a'; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 38, 10, -0.3, 0, 7); g.stroke(); g.restore();
};
/** HUD: tally like a receipt. kind 'barang' (glass + motor) | 'orang' (one person + empty slot). n = items shown */
export function tally(g, dw, kind = 'barang', n = 2) {
  const w = 620, x = dw / 2 - w / 2, y = 120, h = 640;
  g.save(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x + 14, y + 16, w, h); g.fillStyle = '#fbf8ee'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w, y + h);
  for (let i = 0; i <= 12; i++) g.lineTo(x + w - i * w / 12, y + h + (i % 2 ? 18 : 0)); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
  txt(g, kind === 'barang' ? 'SUDAH DIHAPUS' : 'TAGIHAN', dw / 2, y + 70, 54, '#2a2420'); g.setLineDash([14, 10]); g.lineWidth = 4; g.beginPath(); g.moveTo(x + 30, y + 120); g.lineTo(x + w - 30, y + 120); g.stroke(); g.setLineDash([]);
  if (kind === 'barang') { if (n >= 1) { cups(g, x + 170, y + 360, 1.2); txt(g, 'GELAS', x + 170, y + 430, 44, '#2a2420'); } if (n >= 2) { motorSide(g, x + 450, y + 330, 1.1); txt(g, 'MOTOR', x + 450, y + 430, 44, '#2a2420'); }
    if (n >= 2) txt(g, '= 2 BARANG', dw / 2, y + 550, 64, RED); }
  else { const person = (cx, cy, on) => { g.save(); if (!on) { g.setLineDash([16, 12]); g.strokeStyle = '#9a907a'; g.lineWidth = 8; ell(g, cx, cy - 80, 56, 56); g.stroke(); g.beginPath(); g.roundRect(cx - 90, cy, 180, 150, 60); g.stroke(); }
      else { ell(g, cx, cy - 80, 56, 56); fillStroke(g, '#22222a', 6); g.beginPath(); g.roundRect(cx - 90, cy, 180, 150, 60); fillStroke(g, '#22222a', 6); g.fillStyle = '#f6f6f0'; g.beginPath(); g.arc(cx, cy + 70, 28, 0, 7); g.fill(); g.fillStyle = '#22222a'; g.beginPath(); g.arc(cx + 12, cy + 62, 26, 0, 7); g.fill(); } g.restore(); };
    person(x + 180, y + 330, n >= 1); person(x + 440, y + 330, false); if (n >= 1) txt(g, 'LUSI', x + 180, y + 530, 48, '#2a2420'); txt(g, '?', x + 440, y + 360, 120, '#9a907a'); }
  g.restore();
}
