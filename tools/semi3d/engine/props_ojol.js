// Props for series "Driver Menuju Lokasi Anda" (11 Des 2026, LOCKED part 1-2): generic ride app (green-white, no brand),
// chat, cancel toast, escape route map, rating screen, DICARI poster, driver photo, mustard phone. Design space dw x 1000.
import { drawChar, CAST, OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
const C = (x) => Math.max(0, Math.min(1, x));
export const GREEN = '#17a55a', GREEN2 = '#0d7a40', MUSTARD = '#d9a62a';
function txt(g, s, x, y, size, col = '#ffffff', align = 'center', weight = 'bold') {
  g.font = `${weight} ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic';
}
/** Driver face photo (same face for profile + poster). gray = blank grey silhouette. */
export function drvPhoto(g, x, y, w, h, gray = false, k = 1) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = gray ? '#c8cbd0' : '#d8e6dc'; g.fillRect(x, y, w, h);
  if (gray || k < 1) { g.fillStyle = '#a4a8b0'; ell(g, x + w / 2, y + h * 0.42, w * 0.22, w * 0.24); g.fill(); ell(g, x + w / 2, y + h * 1.02, w * 0.44, h * 0.4); g.fill(); }
  if (!gray && k > 0) { g.globalAlpha = k; g.fillStyle = '#d8e6dc'; g.fillRect(x, y, w, h); const s = w / 330; g.translate(x + w / 2 - 300 * s, y + h * 0.04 - 60 * s); g.scale(s, s);
    drawChar(g, CAST.drvface, { expr: 'neutral', look: [0, 0] }); }
  g.restore(); g.strokeStyle = '#8a9098'; g.lineWidth = Math.max(2, w * 0.02); g.strokeRect(x, y, w, h);
}
function motor(g, x, y, s) {
  ell(g, x, y, 30 * s, 30 * s); g.fillStyle = GREEN; g.fill(); g.lineWidth = 5 * s; g.strokeStyle = '#ffffff'; g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 4 * s; for (const k of [-1, 1]) { ell(g, x + k * 12 * s, y + 8 * s, 7 * s, 7 * s); g.stroke(); }
  g.beginPath(); g.moveTo(x - 12 * s, y + 8 * s); g.lineTo(x - 2 * s, y - 6 * s); g.lineTo(x + 12 * s, y + 8 * s); g.moveTo(x - 2 * s, y - 6 * s); g.lineTo(x + 6 * s, y - 14 * s); g.stroke();
}
function pin(g, x, y, s, col = '#e0362f') {
  g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - 30 * s, y - 34 * s, x - 26 * s, y - 70 * s, x, y - 70 * s); g.bezierCurveTo(x + 26 * s, y - 70 * s, x + 30 * s, y - 34 * s, x, y); g.closePath();
  g.fillStyle = col; g.fill(); g.lineWidth = 4 * s; g.strokeStyle = '#ffffff'; g.stroke(); ell(g, x, y - 46 * s, 9 * s, 9 * s); g.fillStyle = '#ffffff'; g.fill();
}
const ROUTE = [[0.12, 0.86], [0.12, 0.62], [0.44, 0.62], [0.44, 0.36], [0.74, 0.36], [0.74, 0.18]];
const along = (pts, t) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let r = C(t) * tot; for (let i = 1; i < pts.length; i++) { if (r <= L[i - 1] || i === pts.length - 1) { const u = C(r / L[i - 1]); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u, i]; } r -= L[i - 1]; } return pts[pts.length - 1]; };
function streetMap(g, x, y, w, h, p) {
  g.fillStyle = '#eef1ec'; g.fillRect(x, y, w, h);
  g.fillStyle = '#dfe6dc'; for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) g.fillRect(x + 14 + i * w / 5, y + 14 + j * h / 6, w / 5 - 28, h / 6 - 28);
  g.strokeStyle = '#ffffff'; g.lineWidth = 16; for (let i = 0; i <= 5; i++) { g.beginPath(); g.moveTo(x + i * w / 5, y); g.lineTo(x + i * w / 5, y + h); g.stroke(); } for (let j = 0; j <= 6; j++) { g.beginPath(); g.moveTo(x, y + j * h / 6); g.lineTo(x + w, y + j * h / 6); g.stroke(); }
  g.strokeStyle = '#f4d88a'; g.lineWidth = 26; g.beginPath(); g.moveTo(x, y + h * 0.62); g.lineTo(x + w, y + h * 0.62); g.stroke(); // main road
  txt(g, 'Jl. Raya', x + w * 0.86, y + h * 0.62, 18, '#9a8a5a');
  // route from motor to pin
  const P = ROUTE.map(([u, v]) => [x + u * w, y + v * h]); const m = along(P, p);
  g.strokeStyle = GREEN; g.lineWidth = 12; g.beginPath(); g.moveTo(m[0], m[1]); for (let i = m[2]; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.stroke();
  // apartment block + pin
  const ax = P[P.length - 1][0], ay = P[P.length - 1][1]; g.fillStyle = '#9aa6b8'; g.fillRect(ax - 34, ay - 10, 68, 54); g.strokeStyle = '#5a6476'; g.lineWidth = 3; g.strokeRect(ax - 34, ay - 10, 68, 54);
  g.fillStyle = '#ffe58a'; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g.fillRect(ax - 26 + i * 20, ay - 2 + j * 15, 10, 8);
  pin(g, ax, ay - 12, 0.9); motor(g, m[0], m[1], 1);
}
/** Ride-app screen. S: {mode:'track'|'chat'|'escape'|'arrived'|'rating', dist, p (motor 0..1 along route), toast 0..1, press, msgs:[{t,me,a}], k (escape line 0..1), face 0..1, stars 0..5, typing} */
export function appScreen(g, x, y, w, h, S = {}) {
  const u = w / 500, mode = S.mode || 'track';
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#ffffff'; g.fillRect(x, y, w, h);
  // status bar + header
  g.fillStyle = GREEN2; g.fillRect(x, y, w, 34 * u); txt(g, S.clock || '02.00', x + 40 * u, y + 17 * u, 18 * u, '#ffffff');
  if (mode === 'chat') {
    g.fillStyle = GREEN; g.fillRect(x, y + 34 * u, w, 90 * u); drvPhotoCircle(g, x + 54 * u, y + 79 * u, 30 * u, S.face || 0);
    txt(g, 'Driver', x + 100 * u, y + 66 * u, 28 * u, '#ffffff', 'left'); txt(g, S.dist ? `${S.dist} dari lokasi Anda` : 'online', x + 100 * u, y + 98 * u, 18 * u, '#d6f5e2', 'left', 'normal');
    g.fillStyle = '#ecefe9'; g.fillRect(x, y + 124 * u, w, h); let yy = y + 160 * u;
    (S.msgs || []).forEach((m) => { const L = m.t.split('\n'), bh = (24 + L.length * 34) * u, bw = Math.min(w - 70 * u, (Math.max(...L.map((l) => l.length)) * 15.5 + 44) * u);
      const bx = m.me ? x + w - bw - 22 * u : x + 22 * u; g.globalAlpha = m.a ?? 1;
      g.fillStyle = m.me ? '#cdf2d8' : (m.red ? '#ffe2de' : '#ffffff'); g.beginPath(); g.roundRect(bx, yy, bw, bh, 18 * u); g.fill();
      L.forEach((l, i) => txt(g, l, bx + 20 * u, yy + (30 + i * 34) * u, 25 * u, m.red ? '#c0281e' : '#1e2433', 'left', m.red ? 'bold' : 'normal')); g.globalAlpha = 1; yy += bh + 16 * u; });
    if (S.typing) { g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(x + w - 360 * u, y + h - 82 * u, 340 * u, 58 * u, 29 * u); g.fill(); txt(g, S.typing, x + w - 340 * u, y + h - 53 * u, 24 * u, '#1e2433', 'left', 'normal'); }
    g.restore(); return; }
  g.fillStyle = GREEN; g.fillRect(x, y + 34 * u, w, 70 * u);
  const head = mode === 'arrived' ? 'Driver telah tiba' : mode === 'rating' ? 'Perjalanan selesai' : 'Driver menuju lokasi Anda';
  txt(g, head, x + w / 2, y + 69 * u, 27 * u);
  if (mode === 'rating') {
    txt(g, 'Beri rating untuk', x + w / 2, y + 160 * u, 30 * u, '#1e2433'); txt(g, 'driver Anda', x + w / 2, y + 198 * u, 30 * u, '#1e2433');
    const ps = 230 * u; drvPhoto(g, x + w / 2 - ps / 2, y + 240 * u, ps, ps * 1.15, false, S.face ?? 0);
    const st = S.stars || 0; for (let i = 0; i < 5; i++) star(g, x + w / 2 + (i - 2) * 76 * u, y + 580 * u, 30 * u, C(st - i));
    g.fillStyle = GREEN; g.beginPath(); g.roundRect(x + 40 * u, y + h - 120 * u, w - 80 * u, 70 * u, 35 * u); g.fill(); txt(g, 'Kirim', x + w / 2, y + h - 85 * u, 28 * u);
    g.restore(); return; }
  // map
  const my = y + 104 * u, mh = h * 0.56;
  if (mode === 'escape') escapeMap(g, x, my, w, mh, S.k || 0); else streetMap(g, x, my, w, mh, S.p ?? 0);
  // distance badge
  const bw = 250 * u; g.fillStyle = 'rgba(0,0,0,0.18)'; g.beginPath(); g.roundRect(x + w / 2 - bw / 2 + 4 * u, my + 20 * u, bw, 86 * u, 43 * u); g.fill();
  g.fillStyle = mode === 'arrived' ? GREEN : '#ffffff'; g.beginPath(); g.roundRect(x + w / 2 - bw / 2, my + 14 * u, bw, 86 * u, 43 * u); g.fill(); g.lineWidth = 4 * u; g.strokeStyle = GREEN; g.stroke();
  txt(g, S.dist || '2,4 km', x + w / 2, my + 58 * u, 52 * u, mode === 'arrived' ? '#ffffff' : GREEN2);
  // driver card
  const cy = my + mh; g.fillStyle = '#ffffff'; g.fillRect(x, cy, w, h - (cy - y)); g.fillStyle = '#e4e8e2'; g.fillRect(x, cy, w, 3 * u);
  drvPhotoCircle(g, x + 70 * u, cy + 70 * u, 44 * u, 0);
  txt(g, 'Nama driver:', x + 130 * u, cy + 48 * u, 20 * u, '#7a8088', 'left', 'normal'); txt(g, '— — —', x + 130 * u, cy + 84 * u, 32 * u, '#1e2433', 'left');
  txt(g, 'Jemput: Apt. Lt 17 · Unit 1708', x + 40 * u, cy + 150 * u, 21 * u, '#3a4048', 'left', 'normal');
  const by = cy + 186 * u; g.fillStyle = '#e8f6ee'; g.beginPath(); g.roundRect(x + 30 * u, by, w / 2 - 45 * u, 62 * u, 31 * u); g.fill(); txt(g, 'Chat', x + 30 * u + (w / 2 - 45 * u) / 2, by + 31 * u, 26 * u, GREEN2);
  g.fillStyle = S.press ? '#e0362f' : '#fbe9e7'; g.beginPath(); g.roundRect(x + w / 2 + 15 * u, by, w / 2 - 45 * u, 62 * u, 31 * u); g.fill(); txt(g, 'Batalkan', x + w / 2 + 15 * u + (w / 2 - 45 * u) / 2, by + 31 * u, 26 * u, S.press ? '#ffffff' : '#c0281e');
  const ta = S.toast || 0; if (ta > 0) { g.globalAlpha = ta; g.fillStyle = '#2a2e36'; g.beginPath(); g.roundRect(x + 24 * u, y + h * 0.42, w - 48 * u, 120 * u, 22 * u); g.fill();
    txt(g, 'Pesanan ini tidak bisa', x + w / 2, y + h * 0.42 + 42 * u, 28 * u, '#ffd0c8'); txt(g, 'dibatalkan.', x + w / 2, y + h * 0.42 + 82 * u, 28 * u, '#ffd0c8'); g.globalAlpha = 1; }
  g.restore();
}
function drvPhotoCircle(g, x, y, r, face) { g.save(); ell(g, x, y, r, r); g.clip(); drvPhoto(g, x - r, y - r, 2 * r, 2 * r, face <= 0, face); g.restore(); ell(g, x, y, r, r); g.lineWidth = 3; g.strokeStyle = '#ffffff'; g.stroke(); }
function star(g, x, y, r, k) {
  g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath();
  g.fillStyle = k > 0.5 ? '#ffc61a' : '#dfe2e6'; g.fill(); g.lineWidth = 3; g.strokeStyle = k > 0.5 ? '#c89400' : '#b8bcc4'; g.stroke();
}
/** Floor plan escape route: unit 1708 -> balkon -> balkon sebelah -> tangga darurat. k = line drawn 0..1 */
export function escapeMap(g, x, y, w, h, k) {
  g.fillStyle = '#f2f4f0'; g.fillRect(x, y, w, h);
  const X = (u) => x + u * w, Y = (v) => y + v * h;
  g.strokeStyle = '#4a5260'; g.lineWidth = 5; g.fillStyle = '#e0e4ea';
  const room = (a, b, c, d, label, col = '#e0e4ea') => { g.fillStyle = col; g.fillRect(X(a), Y(b), X(c) - X(a), Y(d) - Y(b)); g.strokeRect(X(a), Y(b), X(c) - X(a), Y(d) - Y(b)); if (label) txt(g, label, (X(a) + X(c)) / 2, (Y(b) + Y(d)) / 2, 19 * w / 500, '#5a6270'); };
  room(0.08, 0.26, 0.46, 0.66, 'UNIT 1708'); room(0.46, 0.26, 0.78, 0.66, '1709');
  room(0.08, 0.66, 0.46, 0.80, 'BALKON', '#d4e8f4'); room(0.46, 0.66, 0.78, 0.80, 'BALKON', '#d4e8f4');
  room(0.78, 0.26, 0.95, 0.88, '', '#e8dcc8'); for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(X(0.79), Y(0.32 + i * 0.08)); g.lineTo(X(0.94), Y(0.32 + i * 0.08)); g.lineWidth = 3; g.stroke(); }
  g.save(); g.translate(X(0.865), Y(0.2)); txt(g, 'TANGGA', 0, 0, 17 * w / 500, '#b0402a'); txt(g, 'DARURAT', 0, 22 * w / 500, 17 * w / 500, '#b0402a'); g.restore();
  g.lineWidth = 5; g.strokeStyle = '#4a5260';
  const P = [[0.27, 0.46], [0.27, 0.73], [0.62, 0.73], [0.865, 0.73], [0.865, 0.84]].map(([a, b]) => [X(a), Y(b)]);
  const m = along(P, k);
  g.strokeStyle = GREEN; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < m[2]; i++) g.lineTo(P[i][0], P[i][1]); g.lineTo(m[0], m[1]); g.stroke();
  ell(g, P[0][0], P[0][1], 14, 14); g.fillStyle = '#e0362f'; g.fill(); motor(g, m[0], m[1], 0.9);
}
/** HUD: big mustard phone with app screen. */
export const phoneCard = (S) => (g, dw) => {
  const w = 560, h = 950, x = dw / 2 - w / 2, y = 25;
  g.beginPath(); g.roundRect(x - 14, y - 14, w + 28, h + 28, 74); fillStroke(g, lg(g, x, 0, x + w, 0, [[0, shade(MUSTARD, 0.2)], [1, shade(MUSTARD, -0.2)]]), 10);
  g.beginPath(); g.roundRect(x + 6, y + 6, w - 12, h - 12, 62); g.fillStyle = '#15171e'; g.fill();
  g.save(); g.beginPath(); g.roundRect(x + 24, y + 24, w - 48, h - 48, 44); g.clip(); appScreen(g, x + 24, y + 24, w - 48, h - 48, S); g.restore();
};
/** HUD: lock-screen notification banner (hook). */
export function notif(g, dw, dist = '2,4 km') {
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.roundRect(46, 336, dw - 80, 300, 46); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(40, 320, dw - 80, 300, 46); g.fill(); g.lineWidth = 8; g.strokeStyle = GREEN; g.stroke();
  g.fillStyle = GREEN; g.beginPath(); g.roundRect(80, 360, 90, 90, 22); g.fill(); motor(g, 125, 405, 1.3);
  txt(g, 'APLIKASI OJOL · sekarang', 195, 385, 34, '#7a8088', 'left', 'normal');
  txt(g, 'Driver menuju lokasi Anda', 195, 440, 46, '#1e2433', 'left');
  txt(g, dist, dw / 2, 545, 110, GREEN2);
}
/** HUD: DICARI poster (A4 paper). */
export function poster(g, dw) {
  const w = 600, h = 860, x = dw / 2 - w / 2, y = 70;
  g.save(); g.translate(dw / 2, 500); g.rotate(-0.03); g.translate(-dw / 2, -500);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x + 12, y + 14, w, h); g.fillStyle = '#f4efe0'; g.fillRect(x, y, w, h); g.strokeStyle = '#c8bfa8'; g.lineWidth = 4; g.strokeRect(x, y, w, h);
  txt(g, 'DICARI', dw / 2, y + 100, 120, '#c0281e');
  drvPhoto(g, x + 130, y + 170, 340, 390, false, 1);
  txt(g, 'Driver ojol', dw / 2, y + 625, 50, '#1e2433');
  txt(g, 'Hilang di lantai 17', dw / 2, y + 700, 40, '#3a4048', 'center', 'normal');
  txt(g, 'setahun lalu', dw / 2, y + 760, 40, '#3a4048', 'center', 'normal');
  g.fillStyle = '#c8c0a8'; ell(g, x + 40, y + 30, 14, 14); g.fill(); ell(g, x + w - 40, y + 30, 14, 14); g.fill();
  g.restore();
}
/** HUD end card: two choices. */
export function twoChoices(g, dw, a, b, ca = GREEN, cb = '#c0281e') {
  for (const [i, t, c] of [[0, a, ca], [1, b, cb]]) { const y = 270 + i * 260; g.fillStyle = c; g.beginPath(); g.roundRect(60, y, dw - 120, 180, 34); g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
    g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText(t, dw / 2, y + 92); g.textBaseline = 'alphabetic'; }
  g.font = 'bold 70px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.lineWidth = 12; g.strokeStyle = OL; g.strokeText('ATAU', dw / 2, 512); g.fillText('ATAU', dw / 2, 512);
}
/** HUD: the green helmet lying on the floor (close-up insert). */
export function helmetFloor(g, dw) {
  g.fillStyle = 'rgba(0,0,0,0.35)'; ell(g, dw / 2, 760, 300, 60); g.fill();
  g.save(); g.translate(dw / 2, 560); g.rotate(-0.25);
  ell(g, 0, 0, 260, 230); g.fillStyle = lg(g, -260, -200, 260, 230, [[0, '#4ac078'], [0.5, '#1f6a3a'], [1, '#0e3a20']]); g.fill(); g.lineWidth = 12; g.strokeStyle = OL; g.stroke();
  g.beginPath(); g.moveTo(-200, -20); g.quadraticCurveTo(0, -70, 200, -20); g.quadraticCurveTo(210, 90, 160, 140); g.quadraticCurveTo(0, 170, -160, 140); g.quadraticCurveTo(-210, 90, -200, -20); g.closePath();
  g.fillStyle = '#12161c'; g.fill(); g.stroke(); g.strokeStyle = 'rgba(200,230,255,0.35)'; g.lineWidth = 16; g.beginPath(); g.moveTo(-150, -10); g.quadraticCurveTo(-60, -36, 20, -30); g.stroke();
  g.restore();
}
export const phoneHandK = mk('hpk', (g, x, y) => { g.save(); g.translate(x, y - 40); g.rotate(-0.1); g.beginPath(); g.roundRect(-32, -58, 64, 104, 12); fillStroke(g, MUSTARD, 5);
  g.fillStyle = '#d8f5e2'; g.fillRect(-24, -50, 48, 86); g.fillStyle = GREEN; g.fillRect(-24, -50, 48, 16); g.restore(); ball(g, x, y, 22, '#ffffff'); });
