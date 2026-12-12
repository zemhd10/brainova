// Props for series "Saldo Bohong" (13 Des 2026, LOCKED part 1-2). Generic digital-wallet app (teal wallet icon + gold coin, NO brand),
// black phone with LAVENDER case, gold "Saldo masuk" banner, transaction notes (grey = small lies, RED = "Dibayar. Sekarang jadi kenyataan."),
// incoming call from Ibu, failed transfer, Nenek lying in the hospital bed, Nenek's hand, ugly frog gift, two choices. Design: dw x 1000.
import { drawChar, CAST, OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
const C = (x) => Math.max(0, Math.min(1, x));
export const TEAL = '#14a39a', TEAL2 = '#0c766f', GOLD = '#f2b731', LAV = '#b9a4e0', RED = '#d8282a', NOTE_RED = 'Dibayar. Sekarang jadi kenyataan.';
function txt(g, s, x, y, size, col = '#ffffff', align = 'center', weight = 'bold') {
  g.font = `${weight} ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
/** app icon: teal rounded square, white wallet, gold coin */
export function appIcon(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s);
  g.beginPath(); g.roundRect(-50, -50, 100, 100, 26); g.fillStyle = TEAL; g.fill();
  g.beginPath(); g.roundRect(-32, -20, 64, 44, 8); g.fillStyle = '#ffffff'; g.fill(); g.beginPath(); g.roundRect(8, -6, 26, 18, 5); g.fillStyle = TEAL2; g.fill();
  ell(g, 26, -28, 17, 17); g.fillStyle = GOLD; g.fill(); g.lineWidth = 3; g.strokeStyle = '#b8841a'; g.stroke(); txt(g, 'Rp', 26, -28, 13, '#8a5a0a'); g.restore(); }
/** gold "Saldo masuk" banner at screen-top (k = slide-in 0..1) */
function banner(g, x, y, w, u, B) { const k = C(B.k ?? 1); if (k <= 0) return; g.save(); g.globalAlpha = Math.min(1, k * 1.5);
  const by = y + (60 - 90 * (1 - k)) * u, bh = 150 * u; g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 20 * u;
  g.fillStyle = lg(g, 0, by, 0, by + bh, [[0, '#ffd866'], [1, GOLD]]); g.beginPath(); g.roundRect(x + 18 * u, by, w - 36 * u, bh, 28 * u); g.fill(); g.shadowBlur = 0;
  g.lineWidth = 4 * u; g.strokeStyle = '#b8841a'; g.stroke(); appIcon(g, x + 80 * u, by + bh / 2, 0.9 * u);
  txt(g, 'Saldo masuk', x + 140 * u, by + 42 * u, 26 * u, '#5a3a06', 'left'); txt(g, B.amt, x + 140 * u, by + 92 * u, (B.amt.length > 12 ? 38 : 46) * u, '#3a2400', 'left');
  txt(g, 'sekarang', x + w - 40 * u, by + 42 * u, 20 * u, '#7a5410', 'right', 'normal'); g.restore(); }
function statusBar(g, x, y, w, u, clock = '07.12', dark = false) { const c = dark ? '#1e2433' : '#ffffff'; txt(g, clock, x + 40 * u, y + 22 * u, 20 * u, c, 'left');
  g.fillStyle = c; for (let i = 0; i < 4; i++) g.fillRect(x + w - 110 * u + i * 10 * u, y + (26 - i * 4) * u, 7 * u, (6 + i * 4) * u); g.fillRect(x + w - 60 * u, y + 14 * u, 34 * u, 16 * u); }
/** phone screen. S: {mode:'chat'|'home'|'detail'|'transfer'|'call'|'lock', clock, banner:{amt,k}, ...} */
export function screen(g, x, y, w, h, S = {}) {
  const u = w / 500, mode = S.mode || 'chat';
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  if (mode === 'chat') {
    g.fillStyle = '#e9efed'; g.fillRect(x, y, w, h); g.fillStyle = '#2b3a4a'; g.fillRect(x, y, w, 130 * u); statusBar(g, x, y, w, u, S.clock);
    ell(g, x + 60 * u, y + 88 * u, 28 * u, 28 * u); g.fillStyle = S.avCol || '#f0a060'; g.fill(); txt(g, (S.name || 'Dita')[0], x + 60 * u, y + 89 * u, 28 * u, '#ffffff');
    txt(g, S.name || 'Dita', x + 102 * u, y + 76 * u, 28 * u, '#ffffff', 'left'); txt(g, S.sub || 'online', x + 102 * u, y + 106 * u, 18 * u, '#b8d8d0', 'left', 'normal');
    let yy = y + 160 * u; const msgs = S.msgs || [];
    msgs.forEach((m, i) => { let t = m.t; if (i === msgs.length - 1 && S.typed !== undefined && m.me) t = t.slice(0, Math.max(0, Math.round(S.typed * t.length)));
      const L = t.length ? wrap(t, 24) : ['']; const bh = (26 + L.length * 36) * u, bw = Math.min(w - 70 * u, (Math.max(...L.map((l) => l.length), 3) * 15 + 50) * u);
      const bx = m.me ? x + w - bw - 22 * u : x + 22 * u; g.fillStyle = m.me ? '#c8f0e4' : '#ffffff'; g.beginPath(); g.roundRect(bx, yy, bw, bh, 18 * u); g.fill();
      L.forEach((l, j) => txt(g, l, bx + 20 * u, yy + (32 + j * 36) * u, 26 * u, '#1e2433', 'left', 'normal'));
      if (m.me && t === m.t) txt(g, '✓✓', bx + bw - 16 * u, yy + bh - 14 * u, 14 * u, '#2a9ad8', 'right');
      yy += bh + 18 * u; });
    const iy = y + h - 90 * u; g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(x + 20 * u, iy, w - 120 * u, 64 * u, 32 * u); g.fill();
    if (S.typing) { txt(g, S.typing, x + 44 * u, iy + 32 * u, 24 * u, '#1e2433', 'left', 'normal'); }
    else txt(g, 'Ketik pesan', x + 44 * u, iy + 32 * u, 22 * u, '#9aa0aa', 'left', 'normal');
    ell(g, x + w - 56 * u, iy + 32 * u, 32 * u, 32 * u); g.fillStyle = TEAL; g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(x + w - 68 * u, iy + 18 * u); g.lineTo(x + w - 40 * u, iy + 32 * u); g.lineTo(x + w - 68 * u, iy + 46 * u); g.closePath(); g.fill();
  } else if (mode === 'home' || mode === 'detail' || mode === 'transfer') {
    g.fillStyle = '#f2f6f5'; g.fillRect(x, y, w, h); g.fillStyle = lg(g, 0, y, 0, y + 330 * u, [[0, '#1cb8ac'], [1, TEAL2]]); g.fillRect(x, y, w, 330 * u); statusBar(g, x, y, w, u, S.clock);
    appIcon(g, x + 66 * u, y + 96 * u, 0.62 * u); txt(g, 'Dompet', x + 110 * u, y + 96 * u, 30 * u, '#ffffff', 'left');
    if (mode === 'home') {
      txt(g, 'Saldo kamu', x + 40 * u, y + 170 * u, 22 * u, '#d4f4f0', 'left', 'normal'); txt(g, S.bal || 'Rp0', x + 40 * u, y + 230 * u, 60 * u, '#ffffff', 'left');
      g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(x + 20 * u, y + 300 * u, w - 40 * u, h - 330 * u, 26 * u); g.fill(); txt(g, 'Riwayat', x + 44 * u, y + 340 * u, 24 * u, '#1e2433', 'left');
      (S.tx || []).forEach((t, i) => { const ty = y + (380 + i * 112) * u; g.fillStyle = '#eef4f3'; g.beginPath(); g.roundRect(x + 34 * u, ty, w - 68 * u, 98 * u, 18 * u); g.fill();
        ell(g, x + 76 * u, ty + 49 * u, 24 * u, 24 * u); g.fillStyle = GOLD; g.fill(); txt(g, '+', x + 76 * u, ty + 49 * u, 30 * u, '#5a3a06');
        txt(g, t.amt, x + 116 * u, ty + 32 * u, 26 * u, '#0c766f', 'left'); txt(g, '"' + t.note + '"', x + 116 * u, ty + 70 * u, 20 * u, t.red ? RED : '#7a808a', 'left', t.red ? 'bold' : 'normal'); });
    } else if (mode === 'detail') {
      txt(g, 'Detail transaksi', x + 40 * u, y + 170 * u, 24 * u, '#d4f4f0', 'left', 'normal');
      g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(x + 20 * u, y + 210 * u, w - 40 * u, h - 250 * u, 26 * u); g.fill();
      const n = S.lines ?? 3; ell(g, x + w / 2, y + 300 * u, 46 * u, 46 * u); g.fillStyle = S.red ? RED : '#2fbf6a'; g.fill(); txt(g, S.red ? '!' : '✓', x + w / 2, y + 302 * u, 46 * u);
      txt(g, 'Uang masuk', x + w / 2, y + 380 * u, 24 * u, '#7a808a', 'center', 'normal'); txt(g, S.amt || 'Rp50.000', x + w / 2, y + 440 * u, 56 * u, '#0c766f');
      const row = (i, k, v, col = '#1e2433', bold = false) => { const ry = y + (530 + i * 90) * u; g.strokeStyle = '#e4e8ec'; g.lineWidth = 2 * u; g.beginPath(); g.moveTo(x + 50 * u, ry - 30 * u); g.lineTo(x + w - 50 * u, ry - 30 * u); g.stroke();
        txt(g, k, x + 50 * u, ry, 22 * u, '#7a808a', 'left', 'normal'); wrap(v, 17).forEach((l, j) => txt(g, l, x + w - 50 * u, ry + j * 32 * u, 25 * u, col, 'right', bold ? 'bold' : 'normal')); };
      if (n >= 1) row(0, 'Pengirim', 'Tidak dikenal'); if (n >= 2) row(1, 'Waktu', S.time || 'Hari ini, 07.12');
      if (n >= 3) { const ry = y + 720 * u; g.fillStyle = S.red ? 'rgba(216,40,42,0.1)' : '#f2f4f6'; g.beginPath(); g.roundRect(x + 40 * u, ry - 40 * u, w - 80 * u, 150 * u, 18 * u); g.fill();
        if (S.red) { g.lineWidth = 4 * u; g.strokeStyle = RED; g.stroke(); }
        txt(g, 'Catatan', x + 60 * u, ry - 10 * u, 22 * u, S.red ? RED : '#7a808a', 'left', S.red ? 'bold' : 'normal');
        wrap('"' + (S.note || 'Sudah di jalan.') + '"', 22).forEach((l, j) => txt(g, l, x + 60 * u, ry + (34 + j * 36) * u, 28 * u, S.red ? RED : '#8a8e96', 'left', 'bold')); }
    } else {
      txt(g, 'Kirim balik', x + 40 * u, y + 170 * u, 24 * u, '#d4f4f0', 'left', 'normal');
      g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(x + 20 * u, y + 210 * u, w - 40 * u, h - 250 * u, 26 * u); g.fill();
      txt(g, 'Ke', x + 50 * u, y + 270 * u, 22 * u, '#7a808a', 'left', 'normal'); txt(g, 'Pengirim tidak dikenal', x + 50 * u, y + 310 * u, 28 * u, '#1e2433', 'left');
      txt(g, 'Jumlah', x + 50 * u, y + 380 * u, 22 * u, '#7a808a', 'left', 'normal'); txt(g, S.amt || 'Rp5.000.000', x + 50 * u, y + 440 * u, 56 * u, '#0c766f', 'left');
      const by = y + 520 * u; g.fillStyle = S.btn ? TEAL2 : TEAL; g.beginPath(); g.roundRect(x + 50 * u, by, w - 100 * u, 80 * u, 40 * u); g.fill(); txt(g, 'Kirim', x + w / 2, by + 40 * u, 32 * u);
      const e = S.err || 0; if (e >= 1) { const ey = y + 650 * u; g.fillStyle = 'rgba(216,40,42,0.12)'; g.beginPath(); g.roundRect(x + 40 * u, ey, w - 80 * u, e >= 2 ? 170 * u : 100 * u, 20 * u); g.fill(); g.lineWidth = 4 * u; g.strokeStyle = RED; g.stroke();
        ell(g, x + 90 * u, ey + 50 * u, 26 * u, 26 * u); g.fillStyle = RED; g.fill(); txt(g, '✕', x + 90 * u, ey + 51 * u, 28 * u); txt(g, 'Transfer gagal', x + 130 * u, ey + 50 * u, 32 * u, RED, 'left');
        if (e >= 2) txt(g, 'Penerima tidak ditemukan', x + 70 * u, ey + 122 * u, 26 * u, '#5a2020', 'left', 'normal'); }
    }
  } else if (mode === 'call') {
    g.fillStyle = lg(g, 0, y, 0, y + h, [[0, '#4a2a3a'], [1, '#1a1424']]); g.fillRect(x, y, w, h); statusBar(g, x, y, w, u, S.clock);
    const cx = x + w / 2, cy = y + 330 * u, ph = S.ring || 0; g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 6 * u;
    for (let i = 0; i < 2; i++) { const r = (130 + i * 44 + ((ph * 2) % 1) * 30) * u; ell(g, cx, cy, r, r); g.stroke(); }
    g.save(); ell(g, cx, cy, 120 * u, 120 * u); g.fillStyle = '#e8c4c8'; g.fill(); g.clip(); const k = 0.42 * u; g.translate(cx - 300 * k, cy - 300 * k); g.scale(k, k); drawChar(g, CAST.ibuA, { expr: S.ibuExpr || 'worry' }); g.restore();
    ell(g, cx, cy, 120 * u, 120 * u); g.lineWidth = 6 * u; g.strokeStyle = OL; g.stroke();
    txt(g, 'Ibu', cx, y + 540 * u, 64 * u); txt(g, S.live ? 'Terhubung · 00:0' + (S.sec || 3) : 'Panggilan masuk…', cx, y + 600 * u, 26 * u, '#e8d0dc', 'center', 'normal');
    for (const [dx, col, ic] of [[-120, '#e0362f', '✕'], [120, '#2fbf5a', '✆']]) { if (S.live && dx > 0) continue; ell(g, cx + (S.live ? 0 : dx) * u, y + h - 150 * u, 60 * u, 60 * u); g.fillStyle = col; g.fill(); txt(g, ic, cx + (S.live ? 0 : dx) * u, y + h - 148 * u, 44 * u); }
  } else if (mode === 'lock') {
    g.fillStyle = lg(g, 0, y, 0, y + h, [[0, '#13235a'], [1, '#0a0f24']]); g.fillRect(x, y, w, h); txt(g, S.clock || '07.00', x + w / 2, y + 260 * u, 110 * u); txt(g, S.day || 'Senin, 14 Desember', x + w / 2, y + 340 * u, 26 * u, '#c8d4f0', 'center', 'normal');
  }
  if (S.banner) banner(g, x, y, w, u, S.banner);
  g.restore();
}
function wrap(s, n) { const out = []; let cur = ''; for (const wd of s.split(' ')) { if ((cur + ' ' + wd).trim().length > n && cur) { out.push(cur); cur = wd; } else cur = (cur + ' ' + wd).trim(); } if (cur) out.push(cur); return out; }
/** HUD: big black phone with lavender case. */
export const salPhone = (S) => (g, dw) => {
  const w = 560, h = 950, x = dw / 2 - w / 2, y = 25;
  g.beginPath(); g.roundRect(x - 24, y - 24, w + 48, h + 48, 84); fillStroke(g, lg(g, x, 0, x + w, 0, [[0, shade(LAV, 0.25)], [1, shade(LAV, -0.18)]]), 8);
  g.beginPath(); g.roundRect(x - 6, y - 6, w + 12, h + 12, 70); g.fillStyle = '#14151a'; g.fill();
  g.save(); g.beginPath(); g.roundRect(x + 14, y + 14, w - 28, h - 28, 50); g.clip(); screen(g, x + 14, y + 14, w - 28, h - 28, S); g.restore();
  g.fillStyle = '#14151a'; g.beginPath(); g.roundRect(dw / 2 - 60, y + 22, 120, 26, 13); g.fill();
};
/** the RED note card (identical in part 1 scene 9 and part 2 scenes 1 & 10) */
export function noteRed(g, dw, k = 1) {
  const x = 50, y = 290, w = dw - 100, h = 420; g.save(); g.globalAlpha = C(k);
  g.shadowColor = 'rgba(0,0,0,0.4)'; g.shadowBlur = 30; g.fillStyle = '#fff6f4'; g.beginPath(); g.roundRect(x, y, w, h, 40); g.fill(); g.shadowBlur = 0; g.lineWidth = 12; g.strokeStyle = RED; g.stroke();
  appIcon(g, x + 80, y + 80, 0.8); txt(g, 'Catatan transaksi', x + 140, y + 80, 44, '#7a2020', 'left');
  g.fillStyle = RED; g.font = 'bold 78px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('"Dibayar.', dw / 2, y + 200); g.fillText('Sekarang jadi', dw / 2, y + 285); g.fillText('kenyataan."', dw / 2, y + 365); g.textBaseline = 'alphabetic';
  g.restore();
}
/** phone in hand (lavender case) */
export const phoneHandL = mk('hpl', (g, x, y) => { g.save(); g.translate(x, y - 46); g.rotate(-0.1);
  g.beginPath(); g.roundRect(-36, -64, 72, 116, 14); fillStroke(g, LAV, 5); g.fillStyle = '#14151a'; g.beginPath(); g.roundRect(-28, -56, 56, 100, 9); g.fill();
  g.fillStyle = '#bfe8e2'; g.fillRect(-22, -48, 44, 84); g.fillStyle = TEAL; g.fillRect(-22, -48, 44, 22); g.restore(); ball(g, x, y, 22, '#ffffff'); });
export const phoneHandGlow = mk('hplg', (g, x, y) => { g.save(); g.translate(x, y - 46); g.fillStyle = 'rgba(255,216,102,0.45)'; ell(g, 0, -6, 70, 80); g.fill(); g.restore(); phoneHandL(g, x, y); });
/** ugly gift: green ceramic frog with gold crown */
export const frogHand = mk('frog', (g, x, y) => { g.save(); g.translate(x, y - 60);
  ell(g, 0, 10, 62, 48); fillStroke(g, rg(g, 0, 10, 4, 66, [[0, '#a8e05a'], [1, '#5a9a2a']], -20, -10), 6);
  for (const s of [-1, 1]) { ell(g, s * 30, -34, 20, 20); fillStroke(g, '#8ed04a', 5); ell(g, s * 30, -34, 9, 11); g.fillStyle = '#1a1a1a'; g.fill(); }
  g.beginPath(); g.arc(0, 18, 30, 0.2, Math.PI - 0.2); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
  g.beginPath(); g.moveTo(-26, -52); g.lineTo(-18, -78); g.lineTo(-6, -60); g.lineTo(0, -82); g.lineTo(8, -60); g.lineTo(18, -78); g.lineTo(26, -52); g.closePath(); fillStroke(g, GOLD, 4);
  g.fillStyle = '#e8507a'; for (const [a, b] of [[-30, 30], [24, 40], [0, -6]]) { ell(g, a, b, 6, 6); g.fill(); } g.restore(); ball(g, x, y, 22, '#ffffff'); });
/** Nenek lying in the hospital bed (head LEFT), pale blue-white blanket. In box (x,y,w,h) ~ 2:1. ps: {expr, look} */
export function lyingAt(g, x, y, w, h, ps = {}, sp = CAST.nenekR) {
  const s = Math.min(w / 1050, h / 520); g.save(); g.translate(x + w / 2, y + h / 2); g.scale(s, s);
  ell(g, -330, 120, 210, 80); fillStroke(g, '#ffffff', 5);
  g.save(); g.translate(-330, 40); g.rotate(-1.2); g.translate(-300, -300); g.beginPath(); g.rect(-100, 0, 800, 470); g.clip(); drawChar(g, sp, { expr: 'sleep', headTilt: 14, ...ps }); g.restore();
  const path = () => { g.beginPath(); g.moveTo(-170, -150); g.bezierCurveTo(-60, -200, 300, -190, 470, -120); g.quadraticCurveTo(520, 40, 470, 190); g.lineTo(-180, 200); g.quadraticCurveTo(-230, 30, -170, -150); g.closePath(); };
  g.save(); path(); g.fillStyle = '#e8f2fa'; g.fill(); g.clip(); g.fillStyle = 'rgba(120,170,210,0.35)'; for (let i = -260; i < 520; i += 90) g.fillRect(i, -220, 14, 440); g.restore();
  path(); g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
  g.strokeStyle = 'rgba(90,130,170,0.5)'; g.lineWidth = 5; g.beginPath(); g.moveTo(-100, -40); g.quadraticCurveTo(150, -10, 420, -60); g.stroke();
  if (ps.hand !== undefined) { const k = ps.hand; g.save(); g.translate(-80, -140); ell(g, 0, 0, 34, 24); fillStroke(g, sp.skin, 5); g.save(); g.translate(26, -6); g.rotate(-0.9 * k); g.beginPath(); g.roundRect(0, -8, 46, 16, 8); fillStroke(g, sp.skin, 4); g.restore(); g.restore(); }
  g.restore();
}
export const lyingCard = (ps = {}) => mk('ly' + JSON.stringify(ps), (g, dw) => lyingAt(g, dw * 0.04, 330, dw * 0.92, 620, ps));
/** HUD: Nenek's wrinkled hand on the blanket, index finger lifts by k (0..1) */
export function nenekHand(g, dw, k = 0) {
  g.beginPath(); g.roundRect(30, 120, dw - 60, 760, 60); fillStroke(g, '#e8f2fa', 10);
  g.save(); g.beginPath(); g.roundRect(30, 120, dw - 60, 760, 60); g.clip(); g.strokeStyle = 'rgba(120,170,210,0.35)'; g.lineWidth = 14; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(60 + i * 120, 120); g.lineTo(60 + i * 120, 880); g.stroke(); }
  const sk = '#d9ab86', cx = dw / 2 - 40, cy = 600;
  g.beginPath(); g.roundRect(cx - 420, cy - 70, 300, 150, 70); fillStroke(g, '#a8d0ea', 8);
  ell(g, cx, cy, 170, 110); fillStroke(g, rg(g, cx, cy, 10, 180, [[0, shade(sk, 0.2)], [1, sk]], cx - 40, cy - 40), 8);
  [[-120, 60, 0], [-40, 95, 0], [50, 100, 1], [130, 80, 0]].forEach(([dx, len, idx]) => { g.save(); g.translate(cx + dx * 0.9 + 60, cy - 60 + Math.abs(dx) * 0.25); g.rotate(idx ? -0.15 - 0.8 * k : -0.1); g.beginPath(); g.roundRect(-22, -len - 30, 44, len + 40, 22); fillStroke(g, sk, 7);
    g.strokeStyle = 'rgba(120,70,50,0.5)'; g.lineWidth = 4; for (const yy of [-len * 0.4, -len * 0.75]) { g.beginPath(); g.moveTo(-12, yy); g.lineTo(12, yy); g.stroke(); } g.restore(); });
  g.save(); g.translate(cx - 150, cy + 10); g.rotate(0.5); g.beginPath(); g.roundRect(-20, -20, 90, 40, 20); fillStroke(g, sk, 7); g.restore();
  g.strokeStyle = 'rgba(140,90,70,0.45)'; g.lineWidth = 5; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(cx - 90 + i * 30, cy - 10); g.quadraticCurveTo(cx - 80 + i * 30, cy + 20, cx - 90 + i * 30, cy + 50); g.stroke(); }
  if (k > 0.2) { g.strokeStyle = '#ffe81a'; g.lineWidth = 10; for (const a of [-0.6, -0.2, 0.2]) { g.beginPath(); g.moveTo(cx + 160 + Math.cos(a - 1.4) * 120, cy - 260 + Math.sin(a - 1.4) * 120); g.lineTo(cx + 160 + Math.cos(a - 1.4) * 170, cy - 260 + Math.sin(a - 1.4) * 170); g.stroke(); } }
  g.restore();
}
/** two big choices, 2-line labels */
export function choices2(g, dw, a, b, ca = TEAL, cb = RED) {
  for (const [i, t, c] of [[0, a, ca], [1, b, cb]]) { const y = 150 + i * 400; g.fillStyle = c; g.beginPath(); g.roundRect(50, y, dw - 100, 280, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
    g.font = 'bold 76px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; t.split('\n').forEach((l, j, A) => g.fillText(l, dw / 2, y + 140 + (j - (A.length - 1) / 2) * 86)); g.textBaseline = 'alphabetic'; }
  g.font = 'bold 70px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.lineWidth = 12; g.strokeStyle = OL; g.strokeText('ATAU', dw / 2, 490); g.fillText('ATAU', dw / 2, 490); g.textBaseline = 'alphabetic';
}
/** coin rain particles (k = time 0..1) */
export function coins(g, dw, k = 0) { for (let i = 0; i < 14; i++) { const x = ((i * 137) % 900) + 50, y = ((k * 900 + i * 173) % 1100) - 100, r = 26 + (i % 3) * 8; g.save(); g.translate(x, y); g.scale(Math.abs(Math.cos(k * 6 + i)), 1); ell(g, 0, 0, r, r); fillStroke(g, GOLD, 4); g.restore(); } }
/** standalone big gold "Saldo masuk" banner (HUD, asp ~1.6) */
export const bannerHud = (amt) => mk('bn' + amt, (g, dw) => { const u = dw / 500; banner(g, 0, -40 * u, dw, u, { amt, k: 1 }); });
/** dim layer for HUD-heavy moments */
export const dim = (a) => mk('dim' + a, (g, dw) => { g.fillStyle = `rgba(6,10,24,${a})`; g.fillRect(0, 0, dw, 1000); });
