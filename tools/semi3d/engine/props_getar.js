// Fakta "Getaran hantu / phantom vibration" (Brainova × Arka, tayang 19 Des 2026). Design space dw x 1000.
// HP generik tanpa logo. Hantu kartun lucu (bukan seram). Figur staf/mahasiswa = ikon generik.
// HUD: pocketCard(ph, buzz) [layar penuh, asp 0.5625], lockScreen(k), phoneQ(k), nameCard(k, ph), barChart(k), students(k, ph),
//      brainRadar(ph), misread(k, ph), relaxCard(k), toggleCard(k), causeCard(k).
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#14203a') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); fillStroke(g, bg, 10); };
const clip = (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip(); };
const rnd = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
/** buzz arcs around (x,y): expanding arcs (slow, no jitter). ph 0..1 */
function buzz(g, x, y, r0, ph, col = '#ffe81a', a = 1) { g.save(); g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const t = (ph + i / 3) % 1; const r = r0 + t * r0 * 1.1; g.globalAlpha = a * (1 - t);
    for (const s of [-1, 1]) { g.strokeStyle = OL; g.lineWidth = 20; g.beginPath(); g.arc(x, y, r, s > 0 ? -0.55 : Math.PI - 0.55, s > 0 ? 0.55 : Math.PI + 0.55); g.stroke();
      g.strokeStyle = col; g.lineWidth = 10; g.stroke(); } }
  g.restore(); }
/** generic phone body (no logo). screen draw cb(x0,y0,w,h) */
function phoneBody(g, cx, cy, w, h, screen, rot = 0) { g.save(); g.translate(cx, cy); g.rotate(rot);
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, w * 0.16); fillStroke(g, lg(g, -w / 2, 0, w / 2, 0, [[0, '#3a3e4a'], [1, '#1e2028']]), 8);
  const m = w * 0.07; g.save(); g.beginPath(); g.roundRect(-w / 2 + m, -h / 2 + m, w - 2 * m, h - 2 * m, w * 0.1); g.clip(); screen(-w / 2 + m, -h / 2 + m, w - 2 * m, h - 2 * m); g.restore();
  ell(g, 0, -h / 2 + m * 1.9, w * 0.05, w * 0.05); g.fillStyle = '#0a0a10'; g.fill();
  g.restore(); }
const lockBg = (g, x, y, w, h) => { g.fillStyle = lg(g, 0, y, 0, y + h, [[0, '#2a3a7a'], [1, '#6a3a8a']]); g.fillRect(x, y, w, h); };
// ---------- full-screen pocket close-up ----------
/** cargo pants pocket close-up (dark gray), phone bulge inside, hoodie hem on top. ph = buzz phase, on = buzz 0..1 */
export const pocketCard = (ph, on = 1) => (g, dw) => { const r = rnd(5);
  g.fillStyle = lg(g, 0, 0, dw, 1000, [[0, '#4a505e'], [1, '#2e333e']]); g.fillRect(0, 0, dw, 1000);
  for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.03 + r() * 0.04})`; g.fillRect(r() * dw, r() * 1000, 2, 6); }
  // side seam
  g.strokeStyle = 'rgba(20,22,28,.6)'; g.lineWidth = 6; g.setLineDash([16, 10]); g.beginPath(); g.moveTo(dw * 0.9, 120); g.lineTo(dw * 0.86, 1000); g.stroke(); g.setLineDash([]);
  // hoodie hem (orange terracotta) at the top
  g.beginPath(); g.moveTo(0, 0); g.lineTo(dw, 0); g.lineTo(dw, 150); g.quadraticCurveTo(dw / 2, 190, 0, 150); g.closePath(); fillStroke(g, lg(g, 0, 0, 0, 190, [[0, '#f08a4a'], [1, '#c85a2a']]), 8);
  g.strokeStyle = 'rgba(120,40,10,.5)'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 120); g.quadraticCurveTo(dw / 2, 158, dw, 120); g.stroke();
  // cargo pocket (patch) with flap
  const px = dw * 0.16, pw = dw * 0.68, py = 330, ph_ = 560;
  g.beginPath(); g.roundRect(px, py, pw, ph_, 30); fillStroke(g, '#434957', 8);
  g.strokeStyle = 'rgba(200,204,212,.35)'; g.lineWidth = 4; g.setLineDash([14, 10]); g.beginPath(); g.roundRect(px + 18, py + 18, pw - 36, ph_ - 36, 22); g.stroke(); g.setLineDash([]);
  // phone bulge (rounded rect lighter) inside pocket
  g.beginPath(); g.roundRect(dw / 2 - 120, py + 90, 240, 420, 40); g.fillStyle = 'rgba(255,255,255,.09)'; g.fill(); g.strokeStyle = 'rgba(15,16,22,.55)'; g.lineWidth = 6; g.stroke();
  // phone top peeking out (dark) above the flap
  g.beginPath(); g.roundRect(dw / 2 - 110, py - 70, 220, 120, 30); fillStroke(g, '#1e2028', 7); ell(g, dw / 2, py - 40, 9, 9); g.fillStyle = '#0a0a10'; g.fill();
  if (on > 0.5) { g.beginPath(); g.roundRect(dw / 2 - 90, py - 50, 180, 70, 18); g.fillStyle = 'rgba(140,180,255,.35)'; g.fill(); }
  g.beginPath(); g.roundRect(px - 8, py - 10, pw + 16, 150, 26); fillStroke(g, '#3c4250', 8); // flap
  g.strokeStyle = 'rgba(200,204,212,.35)'; g.lineWidth = 4; g.setLineDash([14, 10]); g.beginPath(); g.moveTo(px + 20, py + 115); g.lineTo(px + pw - 20, py + 115); g.stroke(); g.setLineDash([]);
  ball(g, dw / 2, py + 70, 22, '#8a8e96');
  if (on > 0) buzz(g, dw / 2, py + 260, 220, ph, '#ffe81a', on); };
/** phone lock screen, empty (no notifications). k = reveal of the "Tidak ada notifikasi" label */
export const lockScreen = (k) => (g, dw) => { phoneBody(g, dw / 2, 500, 520, 900, (x, y, w, h) => { lockBg(g, x, y, w, h);
  txt(g, '07.42', x + w / 2, y + 180, 130, '#ffffff'); txt(g, 'Sabtu, 19 Desember', x + w / 2, y + 270, 36, '#dfe4ff');
  g.globalAlpha = C(k); g.beginPath(); g.roundRect(x + 40, y + 380, w - 80, 120, 30); g.fillStyle = 'rgba(255,255,255,.14)'; g.fill();
  txt(g, 'Tidak ada notifikasi', x + w / 2, y + 440, 38, '#ffffff'); g.globalAlpha = 1;
  g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.roundRect(x + w / 2 - 80, y + h - 40, 160, 10, 5); g.fill(); }); };
/** phone under a magnifier with a question mark (suspect: the phone). k pop */
export const phoneQ = (k) => (g, dw) => { phoneBody(g, dw / 2 - 40, 520, 360, 640, (x, y, w, h) => { lockBg(g, x, y, w, h); txt(g, '07.42', x + w / 2, y + 140, 90, '#ffffff'); }, -0.12);
  g.save(); g.translate(dw / 2 + 150, 380); g.scale(0.6 + 0.4 * C(k), 0.6 + 0.4 * C(k)); g.globalAlpha = C(k * 2);
  ell(g, 0, 0, 150, 150); g.fillStyle = 'rgba(200,240,255,.35)'; g.fill(); g.lineWidth = 26; g.strokeStyle = OL; g.stroke(); g.lineWidth = 16; g.strokeStyle = '#2bb3a3'; g.stroke();
  g.lineCap = 'round'; g.lineWidth = 46; g.strokeStyle = OL; g.beginPath(); g.moveTo(105, 105); g.lineTo(220, 220); g.stroke(); g.lineWidth = 30; g.strokeStyle = '#3a3e48'; g.stroke();
  txtO(g, '?', 0, 10, 190, '#e0362f', 16); g.restore(); };
/** cute small ghost */
function ghost(g, x, y, s, ph = 0) { g.save(); g.translate(x, y + Math.sin(ph * Math.PI * 2) * 10); g.scale(s, s);
  g.beginPath(); g.moveTo(-70, 40); g.lineTo(-70, -20); g.arc(0, -20, 70, Math.PI, 0); g.lineTo(70, 40);
  for (let i = 0; i < 4; i++) g.quadraticCurveTo(70 - i * 35 - 17, 70, 70 - (i + 1) * 35, 40);
  g.closePath(); fillStroke(g, rg(g, -20, -40, 5, 110, [[0, '#ffffff'], [1, '#dfe8f6']]), 7);
  ell(g, -24, -24, 11, 15); g.fillStyle = OL; g.fill(); ell(g, 24, -24, 11, 15); g.fill(); ell(g, -20, -30, 4, 4); g.fillStyle = '#fff'; g.fill(); ell(g, 28, -30, 4, 4); g.fill();
  g.beginPath(); g.arc(0, 0, 14, 0.2, Math.PI - 0.2); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
  ell(g, -44, -2, 12, 7); g.fillStyle = 'rgba(255,140,160,.6)'; g.fill(); ell(g, 44, -2, 12, 7); g.fill(); g.restore(); }
/** case card pinned: GETARAN HANTU / PHANTOM VIBRATION + phone icon buzzing + cute ghost; k reveal of second line, ph buzz phase */
export const nameCard = (k, ph) => (g, dw) => { const cx = dw / 2; g.save(); g.translate(cx, 500); g.rotate(-0.03); g.translate(-cx, -500);
  g.beginPath(); g.roundRect(50, 80, dw - 100, 840, 20); fillStroke(g, '#fff6dc', 10);
  ell(g, cx, 112, 18, 18); fillStroke(g, '#e0362f', 5);
  txt(g, 'NAMANYA:', cx, 190, 50, '#5a4a3a'); txt(g, 'GETARAN HANTU', cx, 275, 92, '#c0281e');
  phoneBody(g, cx - 60, 560, 220, 380, (x, y, w, h) => { lockBg(g, x, y, w, h); }, -0.1); buzz(g, cx - 60, 560, 150, ph, '#ffb81a');
  ghost(g, cx + 150, 480, 0.95, ph);
  g.globalAlpha = C(k); g.beginPath(); g.roundRect(80, 790, dw - 160, 100, 20); g.fillStyle = '#1d2340'; g.fill(); txt(g, 'PHANTOM VIBRATION', cx, 842, 62, '#ffe81a'); g.globalAlpha = 1;
  g.restore(); };
/** bar chart: 68% of hospital staff; k 0..1 growth */
export const barChart = (k) => (g, dw) => { panel(g, dw, '#fbfbf6'); const x0 = 150, x1 = dw - 150, y0 = 820, top = 260;
  txt(g, 'STAF RUMAH SAKIT', dw / 2, 140, 58, '#2a2030'); txt(g, 'yang pernah mengalami', dw / 2, 200, 40, '#6a6070');
  g.strokeStyle = '#c8c4bc'; g.lineWidth = 4; for (let p = 0; p <= 100; p += 25) { const y = y0 - (y0 - top) * p / 100; g.beginPath(); g.moveTo(x0 - 20, y); g.lineTo(x1 + 20, y); g.stroke(); txt(g, p + '%', x0 - 70, y, 30, '#8a8090'); }
  const v = 68 * C(k), h = (y0 - top) * v / 100, bw = 260, bx = dw / 2 - bw / 2 + 30;
  g.beginPath(); g.roundRect(bx, y0 - (y0 - top), bw, y0 - top, 16); g.fillStyle = '#e8e4dc'; g.fill();
  if (h > 2) { g.beginPath(); g.roundRect(bx, y0 - h, bw, h, 16); fillStroke(g, lg(g, bx, 0, bx + bw, 0, [[0, '#ff8a4a'], [1, '#e0602a']]), 8); }
  txtO(g, Math.round(v) + '%', bx + bw / 2, y0 - h - 70, 110, '#ffe81a', 16);
  g.strokeStyle = OL; g.lineWidth = 8; g.beginPath(); g.moveTo(x0 - 20, y0); g.lineTo(x1 + 20, y0); g.stroke();
  txt(g, 'Survei 1 rumah sakit, AS', dw / 2, 880, 34, '#6a6070'); };
/** student icon (generic, no face detail beyond dots) */
function student(g, x, y, s, shirt, buzzOn, ph) { g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.moveTo(-60, 120); g.quadraticCurveTo(-60, 20, 0, 20); g.quadraticCurveTo(60, 20, 60, 120); g.closePath(); fillStroke(g, shirt, 6);
  ball(g, 0, -30, 46, '#d9a982'); g.beginPath(); g.arc(0, -40, 47, Math.PI * 1.05, Math.PI * 1.95); g.lineWidth = 18; g.strokeStyle = '#2a1e1a'; g.stroke();
  ell(g, -15, -28, 5, 7); g.fillStyle = OL; g.fill(); ell(g, 15, -28, 5, 7); g.fill();
  g.beginPath(); g.roundRect(18, 70, 30, 46, 6); fillStroke(g, '#1e2028', 4);
  g.restore(); if (buzzOn > 0) buzz(g, x + 33 * s, y + 93 * s, 34 * s, ph, '#ffe81a', buzzOn); }
/** 10 students (2 rows of 5); 9 get buzz marks one by one (k 0..1); the 10th stays calm */
export const students = (k, ph) => (g, dw) => { panel(g, dw, '#fff8e8'); txt(g, 'MAHASISWA', dw / 2, 140, 60, '#2a2030');
  const shirts = ['#5aa8d8', '#7ac85a', '#f4c430', '#e0703a', '#b07ad8', '#e05a6a', '#3ab0a0', '#f08a3a', '#6a8ad8', '#8a9aa8'];
  const order = [0, 6, 2, 8, 4, 1, 7, 3, 5]; // index 9 never buzzes
  for (let i = 0; i < 10; i++) { const row = Math.floor(i / 5), col = i % 5; const x = 120 + col * (dw - 240) / 4, y = 360 + row * 300;
    const n = order.indexOf(i); const on = n < 0 ? 0 : C(k * 9.6 - n); student(g, x, y, 0.95, shirts[i], on, (ph + i * 0.13) % 1); }
  const cnt = Math.min(9, Math.floor(k * 9.6 + 0.001)); txtO(g, cnt + ' / 10', dw / 2, 860, 90, '#ffe81a', 14); };
/** cartoon brain */
function brain(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; g.arc(Math.cos(a) * 120, Math.sin(a) * 80 + 10, 48, a - 1.2, a + 1.2); }
  g.lineTo(120, 40); g.quadraticCurveTo(0, 120, -120, 40); g.closePath(); fillStroke(g, rg(g, -30, -40, 10, 190, [[0, '#ffd0dc'], [1, '#f08aa8']]), 8);
  g.strokeStyle = 'rgba(160,50,90,.6)'; g.lineWidth = 7; g.lineCap = 'round';
  for (const p of [[[-80, -30], [-40, -10], [-70, 20]], [[0, -60], [10, -20], [-20, 10]], [[60, -40], [40, 0], [80, 20]]]) { g.beginPath(); g.moveTo(...p[0]); g.quadraticCurveTo(...p[1], ...p[2]); g.stroke(); }
  g.beginPath(); g.moveTo(0, -80); g.lineTo(0, 60); g.stroke(); g.restore(); }
/** brain with a radar dish waiting for signals: rings sweep out slowly. ph 0..1 */
export const brainRadar = (ph) => (g, dw) => { panel(g, dw, '#14203a'); g.save(); clip(g, dw);
  const cx = dw / 2, cy = 560;
  g.strokeStyle = 'rgba(122,216,255,.35)'; g.lineWidth = 4; for (let r = 120; r < 700; r += 90) { g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); }
  for (let i = 0; i < 3; i++) { const t = (ph + i / 3) % 1; g.globalAlpha = 1 - t; g.lineWidth = 12; g.strokeStyle = '#7ad8ff'; g.beginPath(); g.arc(cx, cy, 160 + t * 460, 0, 7); g.stroke(); } g.globalAlpha = 1;
  brain(g, cx, cy, 1.3);
  // radar dish on top
  g.strokeStyle = OL; g.lineWidth = 14; g.beginPath(); g.moveTo(cx, cy - 110); g.lineTo(cx, cy - 190); g.stroke();
  g.beginPath(); g.ellipse(cx, cy - 215, 80, 34, -0.2, 0, Math.PI); fillStroke(g, '#d8e0ea', 8); ball(g, cx, cy - 250, 14, '#e0362f');
  g.restore(); txt(g, 'MENUNGGU GETARAN...', dw / 2, 150, 54, '#7ad8ff'); };
/** misread diagram: thigh + pocket at the bottom, fabric rub + muscle twitch signals travel up to the brain, brain stamps NOTIF! (k 0..1) */
export const misread = (k, ph) => (g, dw) => { panel(g, dw, '#fff8e8'); g.save(); clip(g, dw);
  const cx = dw / 2; brain(g, cx, 230, 0.95);
  // thigh in cargo pants
  g.beginPath(); g.roundRect(cx - 200, 660, 400, 360, 80); fillStroke(g, '#434957', 8);
  g.beginPath(); g.roundRect(cx - 40, 720, 170, 200, 20); fillStroke(g, '#3c4250', 6); g.beginPath(); g.roundRect(cx - 10, 690, 110, 80, 14); fillStroke(g, '#1e2028', 5);
  // sources: fabric rub (left, wavy) and muscle twitch (right, small zigzag)
  const a1 = C(k * 2.2), a2 = C(k * 2.2 - 0.4);
  g.strokeStyle = '#f2b530'; g.lineWidth = 9; g.lineCap = 'round'; g.globalAlpha = a1; for (let i = 0; i < 3; i++) { g.beginPath(); for (let x = 0; x <= 90; x += 6) { const y = 760 + i * 32 + Math.sin(x * 0.18 + ph * 6.28) * 8; if (x) g.lineTo(cx - 190 + x, y); else g.moveTo(cx - 190 + x, y); } g.stroke(); }
  g.globalAlpha = a2; g.strokeStyle = '#e0362f'; g.beginPath(); g.moveTo(cx + 140, 900); for (let i = 0; i < 6; i++) g.lineTo(cx + 150 + i * 8, 880 + (i % 2 ? 22 : -10)); g.stroke(); g.globalAlpha = 1;
  // labels
  g.globalAlpha = a1; txt(g, 'GESEKAN BAJU', cx - 150, 625, 36, '#8a5a10'); g.globalAlpha = a2; txt(g, 'KEDUTAN OTOT', cx + 160, 625, 36, '#c0281e'); g.globalAlpha = 1;
  // signals travel up (dots along curves)
  for (const [sx, col, a] of [[cx - 150, '#f2b530', a1], [cx + 160, '#e0362f', a2]]) { if (a <= 0) continue;
    g.setLineDash([16, 14]); g.strokeStyle = col; g.lineWidth = 7; g.globalAlpha = 0.7 * a; g.beginPath(); g.moveTo(sx, 590); g.quadraticCurveTo(sx * 0.5 + cx * 0.5, 450, cx + (sx - cx) * 0.25, 330); g.stroke(); g.setLineDash([]); g.globalAlpha = a;
    for (let i = 0; i < 2; i++) { const t = (ph + i * 0.5) % 1; const x = (1 - t) * (1 - t) * sx + 2 * (1 - t) * t * (sx * 0.5 + cx * 0.5) + t * t * (cx + (sx - cx) * 0.25), y = (1 - t) * (1 - t) * 590 + 2 * (1 - t) * t * 450 + t * t * 330; ball(g, x, y, 16, col); } g.globalAlpha = 1; }
  // stamp
  const st = C((k - 0.72) / 0.12); if (st > 0) { g.save(); g.translate(cx + 150, 150); g.rotate(-0.2); const sc = 1.6 - 0.6 * st; g.scale(sc, sc); g.globalAlpha = st;
    g.beginPath(); g.roundRect(-150, -60, 300, 120, 18); g.fillStyle = 'rgba(255,255,255,.9)'; g.fill(); g.lineWidth = 12; g.strokeStyle = '#e0362f'; g.stroke(); txt(g, 'NOTIF!', 0, 4, 84, '#e0362f'); g.restore(); }
  g.restore(); };
/** relief card: most people are not bothered (k pop of check) */
export const relaxCard = (k) => (g, dw) => { panel(g, dw, '#eafaf0'); const cx = dw / 2;
  txt(g, 'KEBANYAKAN ORANG', cx, 190, 60, '#2a2030');
  const s = C(k * 1.6); g.save(); g.translate(cx, 500); g.scale(0.5 + 0.5 * s, 0.5 + 0.5 * s); g.globalAlpha = s;
  ell(g, 0, 0, 200, 200); fillStroke(g, '#2fbf5a', 12); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 56; g.strokeStyle = '#ffffff'; g.beginPath(); g.moveTo(-90, 5); g.lineTo(-25, 75); g.lineTo(100, -70); g.stroke(); g.restore();
  txt(g, 'TIDAK TERGANGGU', cx, 820, 70, '#1e7a3a'); };
/** phone settings: "Getar" switch ON -> OFF (k 0..1) */
export const toggleCard = (k) => (g, dw) => { phoneBody(g, dw / 2, 500, 600, 920, (x, y, w, h) => { g.fillStyle = '#f4f5f8'; g.fillRect(x, y, w, h);
  txt(g, 'Pengaturan Suara', x + 40, y + 90, 44, '#1e2028', 'left');
  const rows = [['Nada dering', 1, 0], ['Getar', 1 - C(k), 1], ['Mode senyap', 0, 0]];
  rows.forEach(([lab, v, hl], i) => { const ry = y + 200 + i * 150;
    g.beginPath(); g.roundRect(x + 24, ry - 55, w - 48, 110, 24); g.fillStyle = hl ? '#fff4c8' : '#ffffff'; g.fill(); if (hl) { g.lineWidth = 8; g.strokeStyle = '#f2b530'; g.stroke(); }
    txt(g, lab, x + 60, ry, 44, '#1e2028', 'left');
    const sx = x + w - 170, on = v; g.beginPath(); g.roundRect(sx, ry - 34, 120, 68, 34); g.fillStyle = on > 0.5 ? '#2fbf5a' : '#b8bcc6'; g.fill(); g.lineWidth = 5; g.strokeStyle = OL; g.stroke();
    ell(g, sx + 34 + 52 * on, ry, 28, 28); fillStroke(g, '#ffffff', 5); });
  txt(g, k > 0.5 ? 'GETAR: OFF' : 'GETAR: ON', x + w / 2, y + h - 120, 60, k > 0.5 ? '#e0362f' : '#2fbf5a'); }); };
/** pinned card: PENYEBAB PASTI? + big red question mark stamp (k) */
export const causeCard = (k) => (g, dw) => { const cx = dw / 2; g.save(); g.translate(cx, 500); g.rotate(0.03); g.translate(-cx, -500);
  g.beginPath(); g.roundRect(60, 120, dw - 120, 760, 20); fillStroke(g, '#fff6dc', 10); ell(g, cx, 150, 18, 18); fillStroke(g, '#e0362f', 5);
  txt(g, 'PENYEBAB', cx, 250, 84, '#2a2030'); txt(g, 'PASTI?', cx, 350, 100, '#c0281e');
  const s = C(k); if (s > 0) { g.save(); g.translate(cx, 610); const sc = 1.8 - 0.8 * s; g.scale(sc, sc); g.globalAlpha = s; txtO(g, '?', 0, 0, 380, '#e0362f', 22); g.restore(); }
  g.restore(); };
