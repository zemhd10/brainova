// Fakta "Berat Awan" (Brainova × Arka, tayang 22 Des 2026). Design space dw x 1000. Pakai world_awan.js (atap rumah siang + awan).
// HUD: scaleCard(k, ph) timbangan gantung, cubeCard(k, ph) 1 m³ = 0,5 g, kmCard(k) 1 km × 1 km × 1 km, mathCard(k, ph) hitungan di buku catatan,
//      dropsCard(k, ph) tetes awan vs tetes hujan, updraftCard(k, ph) jatuh pelan + udara hangat naik, layerCard(k, ph) lebih ringan (minyak di atas air),
//      mergeCard(k, ph) tetes bergabung → hujan. Semua kartu punya gerak pelan (ph) supaya tidak terbaca frame beku.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const S = (x) => { x = C(x); return x * x * (3 - 2 * x); };
const TAU = Math.PI * 2;
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fff8e8') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); fillStroke(g, bg, 10); };
const rnd = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
/** cartoon cloud outline centred at (x,y), width w */
export function cloudShape(g, x, y, w, fill = '#ffffff', lw = 8) {
  const s = w / 600; g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(-280, 90); g.bezierCurveTo(-330, 90, -330, 0, -260, 0); g.bezierCurveTo(-270, -90, -150, -110, -110, -60); g.bezierCurveTo(-80, -160, 80, -170, 100, -70);
  g.bezierCurveTo(160, -120, 270, -80, 250, 0); g.bezierCurveTo(330, 0, 330, 90, 270, 90); g.closePath();
  g.fillStyle = fill; g.fill(); g.lineWidth = lw / s; g.strokeStyle = OL; g.stroke(); g.restore(); }
function drop(g, x, y, r, col = '#4aa8e8', lw = 6) { g.beginPath(); g.moveTo(x, y - r * 1.7); g.bezierCurveTo(x + r * 0.4, y - r * 0.9, x + r, y - r * 0.4, x + r, y + r * 0.1); g.arc(x, y + r * 0.1, r, 0, Math.PI); g.bezierCurveTo(x - r, y - r * 0.4, x - r * 0.4, y - r * 0.9, x, y - r * 1.7); g.closePath();
  g.fillStyle = rg(g, x, y, r * 0.1, r * 1.4, [[0, shade(col, 0.5)], [0.6, col], [1, shade(col, -0.25)]], x - r * 0.35, y - r * 0.2); g.fill(); g.lineWidth = lw; g.strokeStyle = OL; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.75)'; ell(g, x - r * 0.38, y - r * 0.1, r * 0.16, r * 0.28, -0.4); g.fill(); }
function arrowUp(g, x, y, len, w, col = '#ff8a2a') { g.beginPath(); g.moveTo(x - w * 0.35, y); g.lineTo(x - w * 0.35, y - len + w); g.lineTo(x - w, y - len + w); g.lineTo(x, y - len); g.lineTo(x + w, y - len + w); g.lineTo(x + w * 0.35, y - len + w); g.lineTo(x + w * 0.35, y); g.closePath(); fillStroke(g, col, 6); }
function arrowDn(g, x, y, len, w, col = '#4aa8e8') { g.save(); g.translate(x, y); g.scale(1, -1); arrowUp(g, 0, 0, len, w, col); g.restore(); }
/** isometric cube (front-bottom-left at x,y), side a px */
function isoCube(g, x, y, a, fillA = 'rgba(255,228,106,.28)', lw = 7) { const dx = a * 0.5, dy = a * 0.32;
  const P0 = [x, y], P1 = [x + a, y], P2 = [x + a, y - a], P3 = [x, y - a], Q0 = [x + dx, y - dy], Q1 = [x + a + dx, y - dy], Q2 = [x + a + dx, y - a - dy], Q3 = [x + dx, y - a - dy];
  const poly = (pts, fill) => { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fillStyle = fill; g.fill(); };
  poly([P3, P2, Q2, Q3], 'rgba(255,240,170,.35)'); poly([P1, Q1, Q2, P2], 'rgba(230,200,80,.3)'); poly([P0, P1, P2, P3], fillA);
  g.strokeStyle = '#d8a810'; g.lineWidth = lw; g.setLineDash([]);
  for (const [a_, b_] of [[P0, P1], [P1, P2], [P2, P3], [P3, P0], [P1, Q1], [P2, Q2], [P3, Q3], [Q1, Q2], [Q2, Q3]]) { g.beginPath(); g.moveTo(...a_); g.lineTo(...b_); g.stroke(); }
  g.setLineDash([12, 12]); g.lineWidth = lw * 0.6; for (const [a_, b_] of [[P0, Q0], [Q0, Q1], [Q0, Q3]]) { g.beginPath(); g.moveTo(...a_); g.lineTo(...b_); g.stroke(); } g.setLineDash([]);
  return { dx, dy }; }
// ---------------- HUD cards ----------------
/** hanging spring scale under the cloud; k = needle 0..1 (overshoot handled by caller), ph = slow sway */
export const scaleCard = (k, ph = 0) => (g, dw) => { const sw = 0.04 * Math.sin(ph * TAU); g.save(); g.translate(dw / 2, 0); g.rotate(sw);
  g.strokeStyle = OL; g.lineWidth = 14; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 200); g.stroke(); g.strokeStyle = '#c8ccd2'; g.lineWidth = 7; g.stroke();
  g.lineWidth = 12; g.strokeStyle = OL; g.beginPath(); g.arc(0, 215, 26, Math.PI * 1.1, Math.PI * 2.4); g.stroke();
  const cy = 520; ell(g, 0, cy, 270, 270); fillStroke(g, lg(g, 0, cy - 270, 0, cy + 270, [[0, '#f0f2f6'], [1, '#b8bec8']]), 12);
  ell(g, 0, cy, 220, 220); fillStroke(g, '#ffffff', 8);
  for (let i = 0; i <= 10; i++) { const a = -Math.PI * 0.75 + i * Math.PI * 1.5 / 10; g.strokeStyle = i === 10 ? '#e0362f' : '#2a2030'; g.lineWidth = i % 5 ? 6 : 10; const r0 = i % 5 ? 180 : 165;
    g.beginPath(); g.moveTo(Math.sin(a) * r0, cy - Math.cos(a) * r0); g.lineTo(Math.sin(a) * 210, cy - Math.cos(a) * 210); g.stroke(); }
  g.fillStyle = 'rgba(224,54,47,.25)'; g.beginPath(); g.moveTo(0, cy); g.arc(0, cy, 210, -Math.PI / 2 + Math.PI * 0.45, -Math.PI / 2 + Math.PI * 0.75); g.closePath(); g.fill();
  const a = -Math.PI * 0.75 + C(k) * Math.PI * 1.5; g.strokeStyle = '#e0362f'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, cy); g.lineTo(Math.sin(a) * 190, cy - Math.cos(a) * 190); g.stroke(); ball(g, 0, cy, 26, '#e0362f');
  txt(g, 'kg', 0, cy + 110, 60, '#2a2030'); g.beginPath(); g.roundRect(-210, cy + 300, 420, 110, 30); fillStroke(g, '#1d2340', 8); txt(g, k > 0.9 ? '500.000?' : k < 0.2 ? '?' : Math.round(C(k) * 555555).toLocaleString('id-ID'), 0, cy + 356, 70, '#ffe81a');
  g.restore(); };
/** 1 m³ cube with tiny droplets + teaspoon with a small drop "0,5 g". k reveals the spoon */
export const cubeCard = (k, ph = 0) => (g, dw) => { panel(g, dw, '#eef6ff');
  txt(g, '1 m³ awan kumulus', dw / 2, 140, 64, '#24305a');
  const x = 110, y = 660, a = 400; isoCube(g, x, y, a);
  const r = rnd(5); for (let i = 0; i < 70; i++) { const px = x + 20 + r() * (a + 140), py = y - 30 - r() * (a + 80); if (px - x > a + (y - py) * 0.4 || px - x < (y - py - a) * 0.5) continue; const bob = 4 * Math.sin((ph + r()) * TAU); ell(g, px, py + bob, 5, 5); g.fillStyle = '#4aa8e8'; g.fill(); }
  txt(g, '1 m', x + a / 2, y + 44, 50, '#8a6a00'); txt(g, '1 m', x - 50, y - a / 2, 50, '#8a6a00');
  const kk = S(k); if (kk > 0) { g.globalAlpha = kk; const sx = dw * 0.79, sy = 560;
    g.save(); g.translate(sx, sy); g.rotate(-0.5); g.beginPath(); g.roundRect(-14, 40, 28, 240, 12); fillStroke(g, '#c8ccd2', 6); ell(g, 0, 0, 72, 52); fillStroke(g, lg(g, 0, -52, 0, 52, [[0, '#f0f2f6'], [1, '#9aa2b2']]), 7); g.restore();
    drop(g, sx - 2, sy - 6 + 3 * Math.sin(ph * TAU), 20);
    g.beginPath(); g.roundRect(sx - 120, sy + 150, 240, 100, 30); fillStroke(g, '#ffe81a', 7); txt(g, '0,5 g', sx, sy + 200, 66, '#2a2030'); g.globalAlpha = 1; }
  txt(g, 'sumber: Survei Geologi AS (USGS)', dw / 2, 880, 38, '#5a6a8a'); };
/** small cube grows into 1 km cube around a cloud; k 0..1 */
export const kmCard = (k, ph = 0) => (g, dw) => { panel(g, dw, '#dff0ff');
  const kk = S(k), a = 120 + kk * 440, x = dw / 2 - a * 0.62, y = 640 + kk * 140;
  cloudShape(g, dw / 2 + 10 * Math.sin(ph * TAU), 560, 470, '#ffffff', 8);
  isoCube(g, x, y, a, 'rgba(255,228,106,.25)', 8);
  const lab = kk > 0.5 ? '1 km' : '1 m'; txt(g, lab, x + a / 2, y + 46, 54, '#8a6a00'); txt(g, lab, x - 64, y - a / 2, 54, '#8a6a00');
  txt(g, kk > 0.5 ? '1.000 m × 1.000 m × 1.000 m' : '1 m × 1 m × 1 m', dw / 2, 140, 54, '#24305a'); };
/** notebook math: lines revealed by k; ph = pencil wiggle; cloud with water sacks */
export const mathCard = (k, ph = 0) => (g, dw) => { const x = 60, y = 70, w = dw - 120, h = 860;
  g.beginPath(); g.roundRect(x, y, w, h, 30); fillStroke(g, '#fffbe8', 10); g.fillStyle = '#f2b530'; g.beginPath(); g.roundRect(x, y, w, 70, [30, 30, 0, 0]); g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.beginPath(); g.roundRect(x, y, w, h, 30); g.stroke();
  g.strokeStyle = '#9cc3e6'; g.lineWidth = 4; for (let yy = y + 170; yy < y + h - 20; yy += 86) { g.beginPath(); g.moveTo(x + 30, yy); g.lineTo(x + w - 30, yy); g.stroke(); }
  const lines = [['0,5 g × 1.000.000.000', '#24305a'], ['= 500.000.000 g', '#24305a'], ['= ±500.000 kg', '#e0362f']];
  const n = k * 3; lines.forEach(([t, c], i) => { const a = C(n - i); if (a <= 0) return; g.globalAlpha = a; txt(g, t, dw / 2, y + 150 + i * 86, i === 2 ? 82 : 68, c); g.globalAlpha = 1; });
  // cloud full of sacks
  const kc = C(n - 2.2) / 0.8; if (kc > 0) { g.globalAlpha = C(kc); cloudShape(g, dw / 2, 700, 560, '#ffffff', 8);
    for (let i = 0; i < 7; i++) { const sx = dw / 2 - 180 + (i % 4) * 120 + (i >= 4 ? 60 : 0), sy = i >= 4 ? 660 : 735; g.beginPath(); g.roundRect(sx - 46, sy - 34, 92, 72, 18); fillStroke(g, '#d8b878', 5); txt(g, 'AIR', sx, sy + 4, 30, '#5a3a1a'); }
    g.globalAlpha = 1; }
  // pencil
  g.save(); g.translate(dw - 150, 300 + 6 * Math.sin(ph * TAU)); g.rotate(0.6); g.beginPath(); g.roundRect(-12, -120, 24, 120, 6); fillStroke(g, '#f4d24a', 4); g.fillStyle = '#f2c8a0'; g.beginPath(); g.moveTo(-12, 0); g.lineTo(0, 26); g.lineTo(12, 0); g.fill(); g.restore(); };
/** cloud droplet vs raindrop; k reveals magnifier + label */
export const dropsCard = (k, ph = 0) => (g, dw) => { panel(g, dw, '#eef6ff');
  cloudShape(g, 300, 330, 420, '#ffffff', 8); const r = rnd(9); for (let i = 0; i < 40; i++) { const px = 140 + r() * 320, py = 280 + r() * 110; ell(g, px, py + 3 * Math.sin((ph + r()) * TAU), 3, 3); g.fillStyle = '#4aa8e8'; g.fill(); }
  const kk = S(k * 1.6); if (kk > 0) { g.globalAlpha = kk; g.strokeStyle = OL; g.lineWidth = 9; g.beginPath(); g.moveTo(300, 350); g.lineTo(240, 560); g.stroke();
    ell(g, 230, 640, 90, 90); fillStroke(g, 'rgba(255,255,255,.9)', 10); ell(g, 230, 640, 9, 9); g.fillStyle = '#4aa8e8'; g.fill(); g.lineWidth = 3; g.strokeStyle = OL; g.stroke();
    g.beginPath(); g.moveTo(300, 705); g.lineTo(350, 770); g.lineWidth = 22; g.strokeStyle = OL; g.stroke(); txt(g, 'tetes awan', 230, 820, 50, '#24305a'); g.globalAlpha = 1; }
  drop(g, 740, 560 + 6 * Math.sin(ph * TAU), 130); txt(g, 'tetes hujan', 740, 820, 50, '#24305a');
  const kl = S(k * 1.6 - 0.6); if (kl > 0) { g.globalAlpha = kl; g.beginPath(); g.roundRect(dw / 2 - 340, 120, 680, 100, 34); fillStroke(g, '#ffe81a', 8); txt(g, '±1 JUTA KALI LEBIH KECIL', dw / 2, 172, 52, '#2a2030'); g.globalAlpha = 1; } };
/** rooftops + cloud: droplets drift down slowly; k1 = arrows of warm rising air (0..1) */
export const updraftCard = (k1, ph = 0) => (g, dw) => { panel(g, dw, '#cfe6fb');
  cloudShape(g, dw / 2, 270, 700, '#ffffff', 8);
  // rooftops
  for (let i = 0; i < 5; i++) { const x = 70 + i * 180, w = 150, top = 790 - (i % 2) * 30; g.beginPath(); g.rect(x, top, w, 940 - top); fillStroke(g, ['#f4e6c8', '#e8f0e0', '#f6d8c8', '#e0e8f4', '#fff0d0'][i], 6);
    g.beginPath(); g.moveTo(x - 14, top); g.lineTo(x + w / 2, top - 70); g.lineTo(x + w + 14, top); g.closePath(); fillStroke(g, '#d2582e', 6); }
  // droplets: slow fall, held up
  const r = rnd(21); for (let i = 0; i < 34; i++) { const bx = 120 + r() * (dw - 240), by0 = 260 + r() * 160; const fall = (1 - k1 * 0.8) * 60 * ((ph + r()) % 1); ell(g, bx, by0 + 140 + fall, 7, 7); g.fillStyle = '#4aa8e8'; g.fill(); g.lineWidth = 3; g.strokeStyle = OL; g.stroke(); }
  // slow down-arrow (falls slowly) on the left
  arrowDn(g, 150, 470, 120 - 0 * ph, 34, '#7ac0f0'); txt(g, 'pelan', 150, 640, 40, '#24305a');
  const ka = S(k1); if (ka > 0) { g.globalAlpha = ka; for (let i = 0; i < 4; i++) { const x = 250 + i * 170, base = 760 - ((ph * 2 + i * 0.25) % 1) * 90; arrowUp(g, x, base, 200, 44, '#ff8a2a'); } g.globalAlpha = 1;
    g.globalAlpha = ka; g.beginPath(); g.roundRect(dw / 2 - 300, 860, 600, 0, 0); g.globalAlpha = 1; } };
/** glass: oil floats on water; right: cloud air vs dry air layers. k reveals the right side */
export const layerCard = (k, ph = 0) => (g, dw) => { panel(g, dw, '#fff8e8');
  // glass
  const gx = 120, gy = 250, gw = 300, gh = 520; const wob = 6 * Math.sin(ph * TAU);
  g.save(); g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + 20, gy + gh); g.lineTo(gx + gw - 20, gy + gh); g.lineTo(gx + gw, gy); g.closePath(); g.clip();
  g.fillStyle = '#5ab0e8'; g.fillRect(gx, gy + 260, gw, gh); g.fillStyle = '#f6c84a'; g.beginPath(); g.moveTo(gx, gy + 150); g.quadraticCurveTo(gx + gw / 2, gy + 150 + wob, gx + gw, gy + 150); g.lineTo(gx + gw, gy + 262); g.quadraticCurveTo(gx + gw / 2, gy + 262 - wob, gx, gy + 262); g.closePath(); g.fill(); g.restore();
  g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + 20, gy + gh); g.lineTo(gx + gw - 20, gy + gh); g.lineTo(gx + gw, gy); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  txt(g, 'minyak', gx + gw / 2, gy + 205, 44, '#5a3a00'); txt(g, 'air', gx + gw / 2, gy + 400, 50, '#ffffff'); txt(g, 'mengapung', gx + gw / 2, 860, 44, '#24305a');
  const kk = S(k); if (kk > 0) { g.globalAlpha = kk; const x = 520, w = 400;
    g.beginPath(); g.roundRect(x, 180, w, 300, 30); fillStroke(g, '#ffffff', 8); cloudShape(g, x + w / 2, 300 + 5 * Math.sin(ph * TAU), 220, '#eef6ff', 6); txt(g, 'udara di awan', x + w / 2, 425, 40, '#24305a');
    g.beginPath(); g.roundRect(x, 500, w, 300, 30); fillStroke(g, '#e8d0a8', 8); txt(g, 'udara kering', x + w / 2, 650, 44, '#5a3a1a');
    g.beginPath(); g.roundRect(x + 40, 110, w - 80, 70, 30); fillStroke(g, '#ffe81a', 6); txt(g, 'LEBIH RINGAN', x + w / 2, 146, 40, '#2a2030'); g.globalAlpha = 1; } };
/** small drops merge into one big drop, then it falls. k 0..1 */
export const mergeCard = (k, ph = 0) => (g, dw) => { panel(g, dw, '#dfe8f2');
  cloudShape(g, dw / 2, 260, 720, '#d8dee8', 8);
  const km = S(k / 0.55), kf = S((k - 0.55) / 0.45); const cx = dw / 2, cy = 330;
  const r = rnd(33); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, d = 220 * (1 - km), x = cx + Math.cos(a) * d * 1.3, y = cy + Math.sin(a) * d * 0.5; if (km < 0.98) { ell(g, x, y, 14, 14); g.fillStyle = '#4aa8e8'; g.fill(); g.lineWidth = 4; g.strokeStyle = OL; g.stroke(); } }
  const R = 20 + 60 * km; if (km > 0.3) drop(g, cx, cy + kf * 420, R, '#3a98e0', 8);
  if (kf > 0) { g.strokeStyle = 'rgba(58,152,224,.6)'; g.lineWidth = 8; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * 30, cy + kf * 420 - 120); g.lineTo(cx + i * 30, cy + kf * 420 - 200); g.stroke(); } }
  txt(g, km < 1 ? 'bergabung…' : kf < 0.9 ? 'berat → jatuh' : 'HUJAN!', cx, 860, 64, '#24305a'); };
