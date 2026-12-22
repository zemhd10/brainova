// Fakta "Lupa Setelah Lewat Pintu" (Brainova × Arka, tayang 23 Des 2026). Design space dw x 1000. Pakai world_pintu.js.
// 3D card: qCard(ph) tanda tanya besar melayang.
// HUD: laptopCard(ph) laptop generik + kertas jurnal bergaris, caseBoard(a, b, c, ph) papan gabus 2011 · NOTRE DAME (AS) · siluet ilmuwan generik,
//      splitCard(k, ph, hl) atas = lewat pintu, bawah = ruangan sama, penggaris kuning sama panjang, forgetCard(k1, k2, k3, ph) isi kotak menguap jadi "?"
//      + jam pasir + silang merah, bookCard(flip, fade, ph) otak sebagai buku: BAB 1 → BAB 2, catatan "ambil charger" memudar,
//      choiceCard(k, ph) DAPUR vs KAMAR. Semua kartu punya gerak pelan (ph) supaya tidak terbaca frame beku.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
import { mark } from './props2d.js';
const C = (x) => Math.max(0, Math.min(1, x));
const S = (x) => { x = C(x); return x * x * (3 - 2 * x); };
const TAU = Math.PI * 2;
function txt(g, s, x, y, size, col = '#2a2030', align = 'center', font = 'sans-serif') { g.font = `bold ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fff8e8', y = 60, h = 880) => { g.beginPath(); g.roundRect(24, y, dw - 48, h, 50); fillStroke(g, bg, 10); };
/** tiny blocky avatar (generic), feet at (x,y), height h, walking phase ph, carrying box */
function avatar(g, x, y, h, ph = 0, box = true, col = '#2bb3a3') { const u = h / 10; const sw = Math.sin(ph * TAU) * 0.35;
  g.save(); g.translate(x, y); g.lineWidth = Math.max(3, u * 0.5); g.strokeStyle = OL;
  for (const s of [-1, 1]) { g.save(); g.translate(s * u * 0.9, -u * 4.2); g.rotate(s * sw); g.beginPath(); g.rect(-u * 0.7, 0, u * 1.4, u * 4.2); g.fillStyle = '#3e4a6a'; g.fill(); g.stroke(); g.restore(); }
  g.beginPath(); g.rect(-u * 1.9, -u * 7.6, u * 3.8, u * 3.6); g.fillStyle = col; g.fill(); g.stroke();
  g.beginPath(); g.rect(-u * 1.5, -u * 10.4, u * 3, u * 2.8); g.fillStyle = '#f0c8a0'; g.fill(); g.stroke(); g.fillStyle = '#3a2a20'; g.fillRect(-u * 1.5, -u * 10.4, u * 3, u * 0.8);
  g.fillStyle = OL; g.fillRect(u * 0.3, -u * 9.3, u * 0.4, u * 0.6);
  if (box) { g.beginPath(); g.rect(u * 1.2, -u * 7.4, u * 3, u * 2.6); g.fillStyle = '#c8904e'; g.fill(); g.stroke(); g.fillStyle = '#e8c890'; g.fillRect(u * 1.2, -u * 6.4, u * 3, u * 0.5); }
  g.restore(); }
function table(g, x, y, w, lab) { g.lineWidth = 6; g.strokeStyle = OL; g.beginPath(); g.rect(x - w / 2, y - 14, w, 14); g.fillStyle = '#ffffff'; g.fill(); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.rect(x + s * (w / 2 - 14) - 5, y, 10, 70); g.fillStyle = '#8a8ea8'; g.fill(); g.stroke(); }
  if (lab) { g.beginPath(); g.roundRect(x - 30, y - 110, 60, 60, 10); fillStroke(g, '#2bb3a3', 5); txt(g, lab, x, y - 80, 44, '#ffffff'); } }
/** 3D card: big floating question mark */
export const qCard = (g, dw) => mark(g, dw, '?', '#ffe81a');
/** generic laptop with a lined journal page */
export const laptopCard = (ph = 0) => (g, dw) => { const cx = dw / 2, by = 760;
  g.beginPath(); g.roundRect(cx - 380, 170, 760, 520, 30); fillStroke(g, '#9aa0aa', 10); g.beginPath(); g.roundRect(cx - 350, 200, 700, 460, 14); fillStroke(g, '#eaf2ff', 6);
  g.beginPath(); g.moveTo(cx - 440, by); g.lineTo(cx + 440, by); g.lineTo(cx + 380, 690); g.lineTo(cx - 380, 690); g.closePath(); fillStroke(g, '#b8bec8', 10);
  const sc = 230 + Math.sin(ph * TAU) * 10; // page scrolls gently
  g.save(); g.beginPath(); g.rect(cx - 350, 200, 700, 460); g.clip();
  g.beginPath(); g.rect(cx - 250, sc - 10, 500, 600); fillStroke(g, '#ffffff', 5);
  txt(g, 'JURNAL', cx, sc + 40, 46, '#24305a'); g.fillStyle = '#9aa8c8'; for (let i = 0; i < 9; i++) g.fillRect(cx - 210, sc + 90 + i * 40, 420 - (i % 3) * 60, 12);
  g.restore(); };
/** cork board: 2011, NOTRE DAME (AS), generic scientist silhouette, red strings (k reveals) */
export const caseBoard = (a = 1, b = 1, c = 1, ph = 0) => (g, dw) => { const x0 = 40, y0 = 90, w = dw - 80, h = 800;
  g.beginPath(); g.roundRect(x0, y0, w, h, 24); fillStroke(g, '#7a5232', 12); g.beginPath(); g.rect(x0 + 30, y0 + 30, w - 60, h - 60); g.fillStyle = '#c89a62'; g.fill();
  const note = (x, y, rot, wv, hv, bg, kk, fn) => { if (kk <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(S(kk), S(kk)); g.beginPath(); g.rect(-wv / 2, -hv / 2, wv, hv); fillStroke(g, bg, 6); fn(); g.restore(); ball(g, x, y - hv / 2 + 10, 12, '#e0362f'); };
  const P1 = [dw * 0.3, 300], P2 = [dw * 0.7, 360], P3 = [dw * 0.5, 650];
  g.strokeStyle = '#d82a2a'; g.lineWidth = 7; g.beginPath(); if (c > 0) { g.moveTo(...P1); g.lineTo(P1[0] + (P3[0] - P1[0]) * c, P1[1] + (P3[1] - P1[1]) * c); }
  if (b > 0) { g.moveTo(...P3); g.lineTo(P3[0] + (P2[0] - P3[0]) * b, P3[1] + (P2[1] - P3[1]) * b); g.moveTo(...P1); g.lineTo(P1[0] + (P2[0] - P1[0]) * b, P1[1] + (P2[1] - P1[1]) * b); } g.stroke();
  note(P1[0], P1[1], -0.06 + Math.sin(ph * TAU) * 0.01, 300, 180, '#fff6c8', a, () => txt(g, '2011', 0, 10, 110, '#24305a'));
  note(P2[0], P2[1], 0.05, 340, 200, '#ffffff', b, () => { txt(g, 'NOTRE DAME', 0, -20, 56, '#24305a'); txt(g, '(AS)', 0, 50, 50, '#7a5a3a'); });
  note(P3[0], P3[1], -0.03, 300, 300, '#e8eef6', c, () => { g.fillStyle = '#3a4258'; ell(g, 0, -40, 60, 66); g.fill(); g.beginPath(); g.moveTo(-110, 140); g.quadraticCurveTo(-100, 30, 0, 30); g.quadraticCurveTo(100, 30, 110, 140); g.closePath(); g.fill();
    txt(g, 'PSIKOLOG', 0, 120, 34, '#ffffff'); }); };
/** split: top = through a door, bottom = same room; same distance ruler. k: ruler 0..1, hl: 0 none, 1 top, 2 bottom */
export const splitCard = (k = 1, ph = 0, hl = 0) => (g, dw) => { const x0 = 40, w = dw - 80;
  const pan = (y, hgt, door, label, on, t) => { g.beginPath(); g.roundRect(x0, y, w, hgt, 34); fillStroke(g, on ? '#fff6c8' : '#eaf6ff', on ? 12 : 8);
    if (on) { g.lineWidth = 8; g.strokeStyle = '#ffd21a'; g.beginPath(); g.roundRect(x0 + 10, y + 10, w - 20, hgt - 20, 28); g.stroke(); }
    const fy = y + hgt - 120; g.fillStyle = '#c8b8f0'; g.fillRect(x0 + 30, fy, w - 60, 16);
    table(g, x0 + 110, fy, 120, 'A'); table(g, x0 + w - 110, fy, 120, 'B');
    if (door) { const dx = x0 + w / 2; g.lineWidth = 6; g.strokeStyle = OL; g.fillStyle = '#c8b8f0'; g.beginPath(); g.rect(dx - 16, y + 40, 32, fy - y - 230); g.fill(); g.stroke();
      g.fillStyle = '#f2b530'; g.beginPath(); g.rect(dx - 22, fy - 190, 44, 14); g.fill(); g.stroke(); g.beginPath(); g.rect(dx - 22, fy - 190, 8, 190); g.fill(); g.stroke(); g.beginPath(); g.rect(dx + 14, fy - 190, 8, 190); g.fill(); g.stroke(); }
    const ax = x0 + 150 + (w - 300) * (0.5 - 0.5 * Math.cos(t * TAU)); avatar(g, ax, fy, 150, t * 6, true);
    txt(g, label, dw / 2, y + 46, 40, '#24305a');
    // ruler
    const rk = S(k), rx0 = x0 + 110, rx1 = rx0 + (w - 220) * rk, ry = fy + 76; if (rk > 0) { g.beginPath(); g.rect(rx0, ry - 14, rx1 - rx0, 28); fillStroke(g, '#ffe24a', 6);
      g.strokeStyle = OL; g.lineWidth = 4; for (let xx = rx0 + 30; xx < rx1 - 10; xx += 30) { g.beginPath(); g.moveTo(xx, ry - 14); g.lineTo(xx, ry - (xx % 90 < 30 ? 0 : 6)); g.stroke(); } } };
  pan(70, 420, true, 'LEWAT PINTU', hl === 1, (ph * 0.9) % 1); pan(510, 420, false, 'RUANGAN SAMA', hl === 2, (ph * 0.9 + 0.5) % 1);
 };
/** box contents evaporate into ?, hourglass (k2), red X (k3) */
export const forgetCard = (k1 = 1, k2 = 0, k3 = 0, ph = 0) => (g, dw) => { panel(g, dw, '#f2f0ff');
  const cx = dw / 2, by = 620; const e = S(k1);
  for (let i = 0; i < 4; i++) { const t = ((ph * 0.7 + i / 4) % 1); const yy = by - 120 - (60 + t * 260) * e; const a = e * (1 - t);
    g.globalAlpha = a; txtO(g, '?', cx - 90 + i * 60 + Math.sin(t * 6 + i) * 20, yy, 70 + i * 10, '#ffe81a', 10); g.globalAlpha = 1; }
  const items = [['#e0362f', -60], ['#2bb3a3', 0], ['#f2b530', 60]]; items.forEach(([c, dx], i) => { const a = 1 - C(e * 1.4 - i * 0.15); if (a <= 0) return; g.globalAlpha = a; ell(g, cx + dx, by - 110 - (1 - a) * 60, 36, 36); fillStroke(g, c, 6); g.globalAlpha = 1; });
  g.beginPath(); g.moveTo(cx - 170, by - 90); g.lineTo(cx + 170, by - 90); g.lineTo(cx + 150, by + 120); g.lineTo(cx - 150, by + 120); g.closePath(); fillStroke(g, '#c8904e', 10);
  g.fillStyle = '#e8c890'; g.fillRect(cx - 160, by - 50, 320, 30);
  if (k2 > 0) { const s = S(k2), x = dw * 0.2, y = 250; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(Math.sin(ph * TAU) * 0.08);
    g.beginPath(); g.rect(-70, -110, 140, 20); fillStroke(g, '#8a5a34', 6); g.beginPath(); g.rect(-70, 90, 140, 20); fillStroke(g, '#8a5a34', 6);
    g.beginPath(); g.moveTo(-56, -90); g.lineTo(56, -90); g.lineTo(8, 0); g.lineTo(56, 90); g.lineTo(-56, 90); g.lineTo(-8, 0); g.closePath(); fillStroke(g, '#dff0ff', 6);
    g.fillStyle = '#f2b530'; g.beginPath(); g.moveTo(-30, -60); g.lineTo(30, -60); g.lineTo(4, -10); g.lineTo(-4, -10); g.fill(); g.beginPath(); g.moveTo(-50, 86); g.lineTo(50, 86); g.lineTo(0, 40); g.fill(); g.restore();
    txt(g, 'LEBIH LAMBAT', x, 410, 34, '#24305a'); }
  if (k3 > 0) { const s = S(k3), x = dw * 0.8, y = 250; g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = 'round';
    g.lineWidth = 56; g.strokeStyle = OL; g.beginPath(); g.moveTo(-70, -70); g.lineTo(70, 70); g.moveTo(70, -70); g.lineTo(-70, 70); g.stroke();
    g.lineWidth = 36; g.strokeStyle = '#e0362f'; g.beginPath(); g.moveTo(-70, -70); g.lineTo(70, 70); g.moveTo(70, -70); g.lineTo(-70, 70); g.stroke(); g.restore();
    txt(g, 'LEBIH SERING SALAH', x, 410, 30, '#24305a'); } };
/** brain as a book: page flips from BAB 1 to BAB 2 (flip 0..1); note "ambil charger" fades (fade 0..1); door pictogram on the page */
export const bookCard = (flip = 0, fade = 0, ph = 0) => (g, dw) => { const cx = dw / 2, cy = 520, pw = 400, ph2 = 560;
  // brain-pink cover behind the pages
  g.beginPath(); g.roundRect(cx - pw - 40, cy - ph2 / 2 - 40, pw * 2 + 80, ph2 + 80, 60); fillStroke(g, '#f4a6b8', 10);
  g.strokeStyle = shade('#f4a6b8', -0.25); g.lineWidth = 8; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(cx - pw + 40 + i * 190, cy - ph2 / 2 - 20, 40, 0.2, Math.PI - 0.2); g.stroke(); }
  txtO(g, 'OTAK', cx, cy - ph2 / 2 - 78, 70, '#f4a6b8', 12);
  const page = (x, w, bg, fn) => { g.beginPath(); g.rect(x, cy - ph2 / 2, w, ph2); fillStroke(g, bg, 6); if (fn) { g.save(); g.beginPath(); g.rect(x, cy - ph2 / 2, w, ph2); g.clip(); fn(x, w); g.restore(); } };
  const pg1 = (x) => { txt(g, 'BAB 1', x + pw / 2, cy - 200, 60, '#24305a'); txt(g, 'KAMAR', x + pw / 2, cy - 130, 44, '#7a5a3a');
    g.globalAlpha = 1 - 0.85 * S(fade); g.beginPath(); g.roundRect(x + 50, cy - 50, pw - 100, 180, 16); fillStroke(g, '#fff6a8', 5); txt(g, 'ambil', x + pw / 2, cy + 10, 50, '#d03a2a', 'center', 'cursive'); txt(g, 'charger', x + pw / 2, cy + 75, 50, '#d03a2a', 'center', 'cursive'); g.globalAlpha = 1; };
  const pg2 = (x) => { txt(g, 'BAB 2', x + pw / 2, cy - 200, 60, '#24305a'); txt(g, 'RUANGAN BARU', x + pw / 2, cy - 130, 38, '#7a5a3a');
    g.lineWidth = 6; g.strokeStyle = OL; g.fillStyle = '#f2b530'; g.beginPath(); g.rect(x + pw / 2 - 70, cy - 40, 140, 230); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.rect(x + pw / 2 - 50, cy - 20, 100, 210); g.fill(); g.stroke(); };
  const fl = S(flip);
  page(cx - pw, pw, '#fffbe8', pg1); // left: BAB 1 (note fades)
  page(cx, pw, '#fffbe8', fl < 0.5 ? (x) => { g.fillStyle = '#d8dcea'; for (let i = 0; i < 8; i++) g.fillRect(x + 50, cy - 200 + i * 55, pw - 100 - (i % 3) * 40, 10); } : pg2);
  if (fl > 0.02 && fl < 0.98) { const w = pw * Math.abs(Math.cos(fl * Math.PI)); const x = fl < 0.5 ? cx : cx - w; page(x, w, '#fff2c8', null); }
  g.strokeStyle = '#8a8e96'; g.lineWidth = 6; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(cx, cy - ph2 / 2 + 40 + i * 80 + Math.sin(ph * TAU) * 2, 12, 0, TAU); g.stroke(); } };
/** DAPUR vs KAMAR */
export const choiceCard = (k = 1, ph = 0) => (g, dw) => { const s1 = S(k * 2), s2 = S(k * 2 - 1);
  const opt = (x, s, label, icon, wob) => { if (s <= 0) return; g.save(); g.translate(x, 470 + Math.sin((ph + wob) * TAU) * 8); g.scale(s, s);
    g.beginPath(); g.roundRect(-190, -250, 380, 470, 40); fillStroke(g, '#ffffff', 10); icon(); txt(g, label, 0, 160, 66, '#24305a'); g.restore(); };
  opt(dw * 0.27, s1, 'DAPUR', () => { g.beginPath(); g.rect(-110, -140, 220, 170); fillStroke(g, '#c8ccd4', 8); for (const dx of [-55, 55]) { ell(g, dx, -150, 40, 14); fillStroke(g, '#2a2a30', 6); }
    g.beginPath(); g.ellipse(-55, -175, 60, 22, 0, 0, TAU); fillStroke(g, '#5a5e66', 6); g.beginPath(); g.rect(-160, -185, 50, 14); fillStroke(g, '#2a2a30', 5); g.beginPath(); g.rect(-80, -90, 160, 90); fillStroke(g, '#7a808a', 6); }, 0);
  opt(dw * 0.73, s2, 'KAMAR', () => { g.beginPath(); g.rect(-130, -90, 260, 90); fillStroke(g, '#f4f2ea', 8); g.beginPath(); g.rect(-130, -170, 26, 200); fillStroke(g, '#8a6a4a', 6); g.beginPath(); g.rect(-100, -130, 80, 40); fillStroke(g, '#ffffff', 6);
    g.beginPath(); g.rect(-20, -110, 150, 30); fillStroke(g, '#5a8ac8', 6); }, 0.5);
  if (s2 > 0.9) txtO(g, 'ATAU', dw / 2, 480, 60, '#ffe81a', 12); };
