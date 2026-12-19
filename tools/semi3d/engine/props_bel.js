// Fakta "Oxford Electric Bell" (Brainova × Arka, tayang 20 Des 2026). Design space dw x 1000. Pakai world_oxford.js.
// Hand props: remoteHand (remote TV generik tanpa logo), screwdriverHand (obeng).
// HUD: remoteCard(k), tagCard(k), mapUK(k), bellCard(ph, o), counterCard(k), earCard(k), pileQ(k).
// Perangkat digambar sesuai aslinya: tumpukan baterai kering (dry pile, lapisan belerang kuning) di atas, lonceng kuningan di bawahnya, bola logam di antara lonceng.
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const C = (x) => Math.max(0, Math.min(1, x));
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
function txt(g, s, x, y, size, col = '#2a2030', align = 'center') { g.font = `bold ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#1d2340') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };
const clip = (g, dw) => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.clip(); };
// ---------- hand props ----------
export const remoteHand = mk('rmH', (g, x, y) => { g.save(); g.translate(x + 6, y - 40); g.rotate(-0.25); g.beginPath(); g.roundRect(-24, -80, 48, 150, 16); fillStroke(g, lg(g, -24, 0, 24, 0, [[0, '#3a3e48'], [1, '#16181e']]), 5);
  g.fillStyle = '#e0362f'; g.beginPath(); g.arc(0, -56, 8, 0, 7); g.fill(); g.fillStyle = '#8a90a0'; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.fillRect(-14 + j * 18, -34 + i * 20, 10, 10); g.restore(); ball(g, x, y, 22, '#ffffff'); });
export const screwdriverHand = mk('sdH', (g, x, y) => { g.save(); g.translate(x, y - 20); g.rotate(-0.4); g.beginPath(); g.roundRect(-8, -150, 16, 110, 4); fillStroke(g, lg(g, -8, 0, 8, 0, [[0, '#e8ecf2'], [1, '#9aa0aa']]), 4);
  g.beginPath(); g.roundRect(-20, -50, 40, 80, 14); fillStroke(g, '#e0362f', 5); g.restore(); ball(g, x, y, 22, '#ffffff'); });
// ---------- HUD ----------
function aa(g, x, y, w, h, low) { g.beginPath(); g.roundRect(x, y, w, h, 18); fillStroke(g, lg(g, x, 0, x + w, 0, [[0, '#4a4e58'], [0.5, '#8a909c'], [1, '#3a3e48']]), 6);
  g.fillStyle = '#2bb3a3'; g.fillRect(x + 6, y + h * 0.18, w - 12, h * 0.5); g.beginPath(); g.roundRect(x + w * 0.3, y - 16, w * 0.4, 18, 4); fillStroke(g, '#c8ccd4', 4);
  txt(g, '+', x + w / 2, y + 40, 50, '#ffffff'); }
/** back of the remote: cover slides off (k), two generic AA cells, red LOW icon */
export const remoteCard = (k) => (g, dw) => { panel(g, dw, '#efe6d2'); const cx = dw / 2;
  g.beginPath(); g.roundRect(cx - 200, 110, 400, 800, 90); fillStroke(g, lg(g, cx - 200, 0, cx + 200, 0, [[0, '#3a3e48'], [1, '#1a1c22']]), 8);
  g.beginPath(); g.roundRect(cx - 150, 300, 300, 500, 30); g.fillStyle = '#0e0f14'; g.fill();
  aa(g, cx - 130, 330, 115, 440, true); aa(g, cx + 15, 330, 115, 440, true);
  const off = 520 * C(k); g.beginPath(); g.roundRect(cx - 160, 290 + off, 320, 520, 30); fillStroke(g, lg(g, cx - 160, 0, cx + 160, 0, [[0, '#4a4e58'], [1, '#22252c']]), 6);
  g.strokeStyle = '#5a5e68'; g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(cx - 50, 340 + off + i * 22); g.lineTo(cx + 50, 340 + off + i * 22); g.stroke(); }
  if (k > 0.6) { g.globalAlpha = C((k - 0.6) * 3); g.beginPath(); g.roundRect(cx - 150, 150, 300, 110, 24); fillStroke(g, '#ffffff', 6); g.beginPath(); g.roundRect(cx - 110, 175, 160, 60, 10); g.lineWidth = 8; g.strokeStyle = '#e0362f'; g.stroke();
    g.fillStyle = '#e0362f'; g.fillRect(cx - 100, 185, 30, 40); g.fillRect(cx + 50, 192, 12, 26); txt(g, 'LOW', cx + 100, 206, 40, '#e0362f'); g.globalAlpha = 1; } };
/** paper tag "1840" on a string; k pop */
export const tagCard = (k) => (g, dw) => { const cx = dw / 2; g.strokeStyle = '#c8a060'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, 40); g.lineTo(cx, 220); g.stroke();
  g.save(); g.translate(cx, 560); g.rotate(-0.06); g.beginPath(); g.moveTo(-320, -300); g.lineTo(220, -300); g.lineTo(320, -200); g.lineTo(320, 300); g.lineTo(-320, 300); g.closePath(); fillStroke(g, lg(g, 0, -300, 0, 300, [[0, '#f6e8c0'], [1, '#e2cc94']]), 10);
  ell(g, 230, -210, 26, 26); g.fillStyle = '#c8a060'; g.fill(); txt(g, 'SEJAK', 0, -150, 80, '#7a4a2a'); txtO(g, '1840', 0, 60, 250, '#e0362f', 16); txt(g, 'MASIH JALAN', 0, 230, 64, '#2a2030'); g.restore(); };
/** British Isles + edge of mainland; pin at Oxford (k drops it) */
export const mapUK = (k) => (g, dw) => { panel(g, dw, '#7ac0e8'); g.save(); clip(g, dw); const sx = dw / 1000; g.save(); g.scale(sx, 1);
  const land = (pts, c = '#a8d07a') => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); fillStroke(g, c, 7); };
  // Great Britain (stylised)
  land([[470, 110], [560, 100], [600, 170], [560, 230], [600, 300], [640, 390], [690, 470], [730, 560], [760, 650], [720, 700], [640, 720], [540, 760], [430, 780], [470, 720], [520, 690], [470, 650], [420, 600], [450, 540], [500, 500], [470, 420], [430, 330], [460, 260], [420, 180]]);
  land([[180, 380], [300, 340], [360, 400], [370, 500], [320, 600], [220, 620], [160, 540], [150, 450]], '#9cc872'); // Ireland
  land([[800, 760], [1000, 700], [1000, 1000], [760, 1000], [720, 860]], '#c8d48a'); // mainland edge
  g.restore();
  const px = 640 * sx, py = 650; const d = C(k); const yy = py - 160 * (1 - d);
  if (d > 0) { g.globalAlpha = d; g.fillStyle = 'rgba(0,0,0,.25)'; ell(g, px, py + 6, 26, 10); g.fill(); g.beginPath(); g.moveTo(px, yy); g.bezierCurveTo(px - 70, yy - 70, px - 50, yy - 150, px, yy - 150); g.bezierCurveTo(px + 50, yy - 150, px + 70, yy - 70, px, yy); fillStroke(g, '#e0362f', 7); ball(g, px, yy - 100, 22, '#ffffff');
    g.beginPath(); g.roundRect(px - 330, yy - 300, 330, 100, 24); fillStroke(g, '#ffffff', 6); txt(g, 'OXFORD', px - 165, yy - 250, 64, '#2a2030'); g.globalAlpha = 1; }
  txt(g, 'INGGRIS', 560 * sx, 400, 46, '#2a5a2a'); g.restore(); };
/** the bell device close-up. ph = phase 0..1 of a 1-second cycle (ball hits left at 0, right at 0.5).
 *  o: { labels, mm, pause (0..1 ball held centre + cloud), glass, q, pos (override ball -1..1) } */
export const bellCard = (ph, o = {}) => (g, dw) => { panel(g, dw, '#3a2a22'); g.save(); clip(g, dw); const cx = dw / 2;
  g.fillStyle = rg(g, cx, 450, 40, 520, [[0, '#6a4a34'], [1, '#2a1c16']]); g.fillRect(0, 0, dw, 1000);
  g.beginPath(); g.roundRect(cx - 330, 820, 660, 70, 14); fillStroke(g, lg(g, 0, 820, 0, 890, [[0, '#8a5a34'], [1, '#5a3a22']]), 6);
  const X = [cx - 150, cx + 150];
  for (const x of X) { g.fillStyle = '#9aa0aa'; g.fillRect(x - 8, 560, 16, 260); g.strokeStyle = OL; g.lineWidth = 4; g.strokeRect(x - 8, 560, 16, 260);
    g.beginPath(); g.roundRect(x - 70, 140, 140, 330, 24); fillStroke(g, lg(g, x - 70, 0, x + 70, 0, [[0, '#c8a428'], [0.45, '#f4dc60'], [1, '#b8921e']]), 7);
    g.strokeStyle = 'rgba(120,90,20,.45)'; g.lineWidth = 3; for (let yy = 170; yy < 460; yy += 18) { g.beginPath(); g.moveTo(x - 66, yy); g.lineTo(x + 66, yy); g.stroke(); }
    for (const yy of [130, 470]) { g.beginPath(); g.roundRect(x - 80, yy - 12, 160, 24, 8); fillStroke(g, '#e0b040', 5); }
    g.fillStyle = '#9aa0aa'; g.fillRect(x - 6, 482, 12, 50);
    g.beginPath(); g.moveTo(x - 80, 640); g.quadraticCurveTo(x - 80, 530, x, 530); g.quadraticCurveTo(x + 80, 530, x + 80, 640); g.closePath(); fillStroke(g, lg(g, x - 80, 0, x + 80, 0, [[0, '#b8862a'], [0.4, '#ffe08a'], [1, '#a8761a']]), 7); }
  // ball on a thread
  const p = o.pos !== undefined ? o.pos : (o.pause ? 0 : -Math.cos(ph * Math.PI * 2)); const bx = cx + p * 52;
  g.strokeStyle = '#2a2030'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, 470); g.lineTo(bx, 600); g.stroke(); ball(g, bx, 604, 22, '#d8dce4');
  if (!o.pause && Math.abs(p) > 0.85) { g.globalAlpha = C((Math.abs(p) - 0.85) / 0.12); const sx = p > 0 ? X[1] - 60 : X[0] + 60; g.strokeStyle = '#ffe81a'; g.lineWidth = 7; g.lineCap = 'round';
    for (const [a, l] of [[-0.6, 40], [0, 46], [0.6, 40]]) { const ang = (p > 0 ? 0 : Math.PI) + a; g.beginPath(); g.moveTo(sx + Math.cos(ang) * 110, 600 + Math.sin(ang) * 110); g.lineTo(sx + Math.cos(ang) * (110 + l), 600 + Math.sin(ang) * (110 + l)); g.stroke(); }
    txtO(g, 'TING', p > 0 ? dw - 130 : 130, 700, 50, '#ffe81a', 8); g.globalAlpha = 1; }
  if (o.glass) { for (const [r, a] of [[300, 0.35], [350, 0.25]]) { g.strokeStyle = `rgba(200,236,255,${a + 0.3})`; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - r, 900); g.lineTo(cx - r, 260); g.quadraticCurveTo(cx - r, 100, cx, 100 - (r - 300) * 0.3); g.quadraticCurveTo(cx + r, 100, cx + r, 260); g.lineTo(cx + r, 900); g.stroke(); } }
  if (o.labels) { const a = C(o.labels); g.globalAlpha = a; for (const [x, y, s] of [[cx, 300, 'BATERAI KERING'], [cx, 720, 'LONCENG']]) { g.beginPath(); g.roundRect(x - 190, y - 40, 380, 80, 22); fillStroke(g, '#ffffff', 6); txt(g, s, x, y, 46, '#2a2030'); } g.globalAlpha = 1; }
  if (o.mm) { g.globalAlpha = C(o.mm); g.strokeStyle = '#ff5a3a'; g.lineWidth = 6; g.beginPath(); g.arc(bx, 604, 40, 0, 7); g.stroke(); g.beginPath(); g.roundRect(cx - 110, 660, 220, 80, 22); fillStroke(g, '#ff5a3a', 6); txt(g, '4 MM', cx, 700, 52, '#ffffff'); g.globalAlpha = 1; }
  if (o.pause) { const a = C(o.pause); g.globalAlpha = a; g.fillStyle = 'rgba(235,245,255,0.92)'; g.strokeStyle = OL; g.lineWidth = 6;
    for (const [x, y, r] of [[cx - 90, 220, 70], [cx, 190, 90], [cx + 100, 220, 70], [cx + 20, 250, 70]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    txt(g, 'LEMBAP', cx, 225, 60, '#3a6ab0'); for (const [x, y] of [[cx - 80, 330], [cx + 40, 350], [cx + 110, 320]]) { g.beginPath(); g.moveTo(x, y - 18); g.quadraticCurveTo(x + 14, y + 6, x, y + 12); g.quadraticCurveTo(x - 14, y + 6, x, y - 18); fillStroke(g, '#8ac8ff', 3); } g.globalAlpha = 1; }
  if (o.q) { const a = C(o.q); g.globalAlpha = a; for (const x of X) txtO(g, '?', x, 300, 200, '#ff4a3a', 14); g.globalAlpha = 1; }
  g.restore(); };
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
/** counter rolling to 10.000.000.000 + years 1840 -> 2026. k 0..1 (quantised by caller) */
export const counterCard = (k) => (g, dw) => { panel(g, dw, '#151a34'); const cx = dw / 2;
  const yr = 1840 + Math.round(186 * C(k)); g.beginPath(); g.roundRect(cx - 220, 130, 440, 230, 30); fillStroke(g, '#ffffff', 8); g.fillStyle = '#e0362f'; g.fillRect(cx - 216, 134, 432, 60);
  txt(g, 'TAHUN', cx, 165, 40, '#ffffff'); txt(g, String(yr), cx, 280, 130, '#2a2030');
  const n = Math.round(1e10 * Math.pow(C(k), 2.2)); g.beginPath(); g.roundRect(50, 470, dw - 100, 200, 30); fillStroke(g, '#0a0c18', 8);
  txt(g, fmt(n), cx, 572, 96, '#7dffb0'); txtO(g, 'DENTING', cx, 790, 110, '#ffe81a', 14); };
/** sound waves leaving the bell, weakened by two glass layers, reaching a cartoon ear. k reveal */
export const earCard = (k) => (g, dw) => { panel(g, dw, '#1d2340'); g.save(); clip(g, dw);
  const bx = 180, by = 520; g.beginPath(); g.moveTo(bx - 70, by + 60); g.quadraticCurveTo(bx - 70, by - 50, bx, by - 50); g.quadraticCurveTo(bx + 70, by - 50, bx + 70, by + 60); g.closePath(); fillStroke(g, lg(g, bx - 70, 0, bx + 70, 0, [[0, '#b8862a'], [0.4, '#ffe08a'], [1, '#a8761a']]), 7);
  const G = [380, 520]; for (const x of G) { g.fillStyle = 'rgba(190,230,255,.35)'; g.fillRect(x - 14, 180, 28, 680); g.strokeStyle = '#cfe8ff'; g.lineWidth = 5; g.strokeRect(x - 14, 180, 28, 680); }
  txt(g, 'KACA 1', G[0], 150, 36, '#cfe8ff'); txt(g, 'KACA 2', G[1], 150, 36, '#cfe8ff');
  const W = [[250, 1, 1], [320, 1, 0.9], [450, 0.5, 0.55], [600, 0.2, 0.25], [700, 0.08, 0.12]];
  W.forEach(([x, amp, al], i) => { const t = C(k * 2.2 - i * 0.28); if (t <= 0) return; g.globalAlpha = al * t; g.strokeStyle = '#ffe81a'; g.lineWidth = 10; g.beginPath(); g.arc(x - 60, by, 60 + 130 * amp, -0.7, 0.7); g.stroke(); });
  g.globalAlpha = 1;
  const ex = dw - 150, ey = by; ell(g, ex, ey, 70, 110); fillStroke(g, '#c68a5e', 7); g.strokeStyle = shade('#c68a5e', -0.35); g.lineWidth = 8; g.beginPath(); g.arc(ex + 6, ey - 10, 40, 2.2, 5.2); g.stroke();
  if (k > 0.75) { g.globalAlpha = C((k - 0.75) * 4); txtO(g, '...?', ex - 20, ey - 180, 80, '#ffffff', 10); g.globalAlpha = 1; }
  g.restore(); };
/** dry pile cut open: many thin discs + sulfur coat; big question mark. k reveal of "?" */
export const pileQ = (k) => (g, dw) => { panel(g, dw, '#24203a'); const cx = dw / 2;
  g.beginPath(); g.roundRect(cx - 170, 140, 340, 700, 40); fillStroke(g, lg(g, cx - 170, 0, cx + 170, 0, [[0, '#c8a428'], [0.45, '#f4dc60'], [1, '#b8921e']]), 8);
  g.save(); g.beginPath(); g.roundRect(cx - 120, 190, 240, 600, 20); g.clip(); for (let i = 0; i < 40; i++) { g.fillStyle = ['#b8bcc4', '#7a5a3a', '#e8e0c8'][i % 3]; g.fillRect(cx - 120, 190 + i * 15, 240, 15); }
  g.fillStyle = `rgba(20,16,40,${0.75 * C(k * 1.5)})`; g.fillRect(cx - 120, 190, 240, 600); g.restore(); g.lineWidth = 6; g.strokeStyle = OL; g.beginPath(); g.roundRect(cx - 120, 190, 240, 600, 20); g.stroke();
  if (k > 0.2) { g.globalAlpha = C((k - 0.2) * 2.5); txtO(g, '?', cx, 520, 380, '#ffe81a', 20); g.globalAlpha = 1; }
  g.beginPath(); g.roundRect(cx - 230, 860, 460, 70, 20); fillStroke(g, '#ffffff', 6); txt(g, 'ISI BATERAI?', cx, 896, 50, '#2a2030'); };
