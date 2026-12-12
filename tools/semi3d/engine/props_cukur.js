// Fakta "Cukur Bulu Bikin Tebal? Mitos" (13 Des 2026). Generic razor (no brand), MITOS stamp, skin cross-section (dead shaft above skin = grey,
// living follicle/root below skin = warm pink), 1928 clinical trial card, "tetap" icons, tapered vs blunt tips, sun-faded tips. Design: dw x 1000.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
const C = (x) => Math.max(0, Math.min(1, x));
function txt(g, s, x, y, size, col = '#2a2030', align = 'center', weight = 'bold') {
  g.font = `${weight} ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = '#fffaf0'; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
const clip = (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip(); };
/** razor drawn at (x,y), head width ~ 300*s, rot radians */
export function razor(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.beginPath(); g.roundRect(-26, 40, 52, 380, 26); fillStroke(g, lg(g, -26, 0, 26, 0, [[0, '#7ad0e0'], [1, '#2a8aa8']]), 8);
  for (let i = 0; i < 6; i++) { g.beginPath(); g.roundRect(-20, 120 + i * 40, 40, 16, 8); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill(); }
  g.beginPath(); g.roundRect(-160, -40, 320, 90, 26); fillStroke(g, '#e8eef4', 8);
  g.beginPath(); g.roundRect(-140, -22, 280, 50, 12); g.fillStyle = '#9aa6b4'; g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 6; for (const yy of [-10, 6, 20]) { g.beginPath(); g.moveTo(-132, yy); g.lineTo(132, yy); g.stroke(); }
  g.restore(); }
export function stamp(g, x, y, text, k = 1, rot = -0.22, col = '#e0362f') { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); const sc = 1 + 0.6 * (1 - k); g.scale(sc, sc); g.globalAlpha = Math.min(1, k * 1.5);
  g.lineWidth = 18; g.strokeStyle = col; g.beginPath(); g.roundRect(-250, -95, 500, 190, 26); g.stroke(); g.lineWidth = 6; g.beginPath(); g.roundRect(-226, -72, 452, 144, 16); g.stroke();
  txt(g, text, 0, 6, 140, col); g.restore(); }
/** hook card: razor + MITOS stamp */
export const razorMitos = (k) => mk('rm' + k, (g, dw) => { razor(g, dw / 2 - 40, 250, 1.1, -0.35); stamp(g, dw / 2, 620, 'MITOS', k); });
/** razor in hand (prop) */
export const razorHand = mk('rzh', (g, x, y) => { razor(g, x - 10, y - 60, 0.28, 0.25); ball(g, x, y, 22, '#ffffff'); });
/** skin cross-section. S: {cut 0..1 (razor progress, shafts cut), live 0..1 (root glow), labels 0/1/2, razorOn} */
export function hairSection(g, dw, S = {}) {
  panel(g, dw); g.save(); clip(g, dw);
  const sy = 470, x0 = 24, x1 = dw - 24;
  g.fillStyle = lg(g, 0, 60, 0, sy, [[0, '#dff2ff'], [1, '#f6fbff']]); g.fillRect(x0, 60, x1 - x0, sy - 60);
  g.fillStyle = lg(g, 0, sy, 0, 940, [[0, '#f6c8a8'], [0.25, '#eeb090'], [1, '#d88a70']]); g.fillRect(x0, sy, x1 - x0, 940 - sy);
  g.fillStyle = '#e8a888'; g.fillRect(x0, sy, x1 - x0, 26); g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.moveTo(x0, sy); g.lineTo(x1, sy); g.stroke();
  const cut = C(S.cut || 0), live = C(S.live || 0), xs = [170, 330, 500, 670, 830];
  xs.forEach((x, i) => { const top = 150 + (i % 2) * 40, done = cut * 1.15 * (x1 - x0) > x - 40; const tipY = done ? sy - 18 : top;
    // root + bulb (alive)
    g.strokeStyle = OL; g.lineWidth = 26; g.beginPath(); g.moveTo(x, sy); g.lineTo(x - 10, 760); g.stroke();
    g.strokeStyle = live > 0 ? `rgb(${200 + 40 * live},${90 + 20 * live},${90})` : '#7a4a3a'; g.lineWidth = 16; g.beginPath(); g.moveTo(x, sy); g.lineTo(x - 10, 760); g.stroke();
    if (live > 0) { g.save(); g.globalAlpha = 0.45 * live; ell(g, x - 10, 790, 70, 70); g.fillStyle = '#ffe36a'; g.fill(); g.restore(); }
    ell(g, x - 10, 790, 40, 46); fillStroke(g, live > 0 ? '#ff7a7a' : '#c07060', 7);
    // shaft above skin (dead, grey)
    g.strokeStyle = OL; g.lineWidth = 24; g.beginPath(); g.moveTo(x, sy); g.lineTo(x + 6, tipY); g.stroke(); g.strokeStyle = '#8a8a90'; g.lineWidth = 14; g.stroke();
    if (done) { ell(g, x + 6, tipY, 9, 5); g.fillStyle = '#5a5a60'; g.fill(); } });
  // falling cut pieces
  if (cut > 0 && cut < 1) xs.forEach((x, i) => { if (cut * 1.15 * (x1 - x0) > x - 40) { const k = C((cut * 1.15 * (x1 - x0) - (x - 40)) / 250); g.save(); g.globalAlpha = 1 - k; g.translate(x + 40 * k, 300 + 120 * k); g.rotate(0.8 * k); g.strokeStyle = '#8a8a90'; g.lineWidth = 12; g.beginPath(); g.moveTo(0, -120); g.lineTo(0, 120); g.stroke(); g.restore(); } });
  if (S.razorOn) { const rx = x0 + cut * 1.15 * (x1 - x0) - 60; g.save(); g.translate(rx, sy - 40); g.rotate(Math.PI / 2); razor(g, 0, 0, 0.45, 0); g.restore(); }
  g.restore();
  if ((S.labels || 0) >= 1) { g.beginPath(); g.roundRect(dw / 2 - 210, 90, 420, 86, 20); fillStroke(g, '#ffffff', 6); txt(g, 'MATI', dw / 2, 134, 64, '#5a5a62'); }
  if ((S.labels || 0) >= 2) { g.beginPath(); g.roundRect(dw / 2 - 210, 855, 420, 70, 20); fillStroke(g, '#ffe36a', 6); txt(g, 'HIDUP', dw / 2, 891, 56, '#b02a2a'); }
  txt(g, 'KULIT', 36, sy + 120, 34, '#7a3a2a', 'left');
}
/** 1928 clinical trial card: two equal bars */
export function trial(g, dw, k = 1) {
  g.beginPath(); g.roundRect(40, 70, dw - 80, 860, 30); fillStroke(g, '#f1e6c8', 10);
  g.strokeStyle = 'rgba(120,90,40,0.25)'; g.lineWidth = 3; for (let y = 200; y < 900; y += 46) { g.beginPath(); g.moveTo(80, y); g.lineTo(dw - 80, y); g.stroke(); }
  txt(g, '1928', dw / 2, 170, 130, '#6a3a1a'); txt(g, 'UJI KLINIS', dw / 2, 270, 60, '#2a2030');
  const base = 800, h = 380 * C(k);
  for (const [i, l, c] of [[0, 'DICUKUR', '#2f9ad8'], [1, 'TIDAK', '#9aa2b2']]) { const x = 190 + i * (dw - 540); g.beginPath(); g.roundRect(x, base - h, 160, Math.max(h, 1), 14); fillStroke(g, c, 8); txt(g, l, x + 80, base + 60, 44); }
  if (k > 0.95) txt(g, '=', dw / 2, base - 200, 160, '#2fbf5a');
}
/** three "tetap" rows revealed n (0..3) */
export function sameThree(g, dw, n = 3) {
  g.beginPath(); g.roundRect(40, 120, dw - 80, 760, 40); fillStroke(g, '#fffaf0', 10);
  [['TEBAL', '#3a3a44'], ['WARNA', '#7a4a2a'], ['KECEPATAN', '#2f9ad8']].forEach(([t, c], i) => { if (i >= n) return; const y = 260 + i * 220;
    g.strokeStyle = OL; g.lineWidth = 20; g.beginPath(); g.moveTo(110, y + 60); g.lineTo(130, y - 60); g.stroke(); g.strokeStyle = c; g.lineWidth = 11; g.stroke();
    txt(g, t, 180, y, 74, '#2a2030', 'left'); txt(g, '= TETAP', dw - 80, y, 64, '#2fbf5a', 'right'); });
}
/** tapered vs blunt tips (n: 1 = left only, 2 = both) */
export function tips(g, dw, n = 2) {
  g.beginPath(); g.roundRect(30, 60, dw - 60, 880, 50); fillStroke(g, '#fffaf0', 10);
  g.strokeStyle = '#d0c8b8'; g.lineWidth = 6; g.beginPath(); g.moveTo(dw / 2, 100); g.lineTo(dw / 2, 900); g.stroke();
  const hair = (cx, blunt) => { g.beginPath(); if (blunt) { g.moveTo(cx - 55, 860); g.lineTo(cx - 55, 300); g.lineTo(cx + 55, 300); g.lineTo(cx + 55, 860); }
      else { g.moveTo(cx - 55, 860); g.lineTo(cx - 55, 520); g.quadraticCurveTo(cx - 40, 300, cx, 200); g.quadraticCurveTo(cx + 40, 300, cx + 55, 520); g.lineTo(cx + 55, 860); }
    g.closePath(); fillStroke(g, lg(g, cx - 55, 0, cx + 55, 0, [[0, '#5a4a40'], [0.5, '#2a201c'], [1, '#4a3a30']]), 8); if (blunt) { ell(g, cx, 300, 55, 14); fillStroke(g, '#6a5a50', 6); } };
  hair(dw * 0.25, false); txt(g, 'BELUM', dw * 0.25, 120, 50); txt(g, 'DICUKUR', dw * 0.25, 170, 44); g.beginPath(); g.roundRect(dw * 0.25 - 130, 880 - 10, 260, 0, 1);
  txt(g, 'RUNCING', dw * 0.25, 905, 48, '#2f9ad8');
  if (n >= 2) { hair(dw * 0.75, true); txt(g, 'SETELAH', dw * 0.75, 120, 50); txt(g, 'DICUKUR', dw * 0.75, 170, 44); txt(g, 'TUMPUL', dw * 0.75, 905, 48, '#e0362f'); }
}
/** sun fades old tips; new hair stays dark (k = sun strength 0..1) */
export function sunFade(g, dw, k = 1) {
  g.beginPath(); g.roundRect(30, 60, dw - 60, 880, 50); fillStroke(g, '#eaf6ff', 10);
  g.save(); g.translate(dw / 2, 210); g.rotate(k * 0.3); g.strokeStyle = '#ffb62a'; g.lineWidth = 16; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(Math.cos(a) * 100, Math.sin(a) * 100); g.lineTo(Math.cos(a) * 140, Math.sin(a) * 140); g.stroke(); } g.restore();
  ell(g, dw / 2, 210, 78, 78); fillStroke(g, '#ffd84a', 8);
  const hair = (cx, faded) => { g.beginPath(); g.roundRect(cx - 40, 400, 80, 440, 40); fillStroke(g, faded ? lg(g, 0, 400, 0, 840, [[0, '#c8a070'], [0.45, '#7a5a40'], [1, '#2a201c']]) : '#2a201c', 8); };
  hair(dw * 0.3, true); hair(dw * 0.7, false);
  txt(g, 'LAMA', dw * 0.3, 370, 48, '#7a5a40'); txt(g, 'BARU', dw * 0.7, 370, 48, '#2a201c');
  txt(g, 'PUDAR', dw * 0.3, 890, 46, '#c88a3a'); txt(g, 'GELAP', dw * 0.7, 890, 46, '#2a2030');
}
