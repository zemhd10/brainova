// Props for "Magnet Kamar Tujuh" (3 Des 2026): hand props + phone/book HUD cards.
import { OL, ell, fillStroke, lg, ball } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
export const bagHand = mk('bag', (g, x, y) => { g.beginPath(); g.moveTo(x - 70, y + 10); g.lineTo(x + 70, y + 10); g.lineTo(x + 60, y + 170); g.lineTo(x - 60, y + 170); g.closePath(); fillStroke(g, '#f4f4f0', 6);
  g.strokeStyle = OL; g.lineWidth = 6; g.beginPath(); g.arc(x, y + 10, 34, Math.PI, 0); g.stroke(); g.fillStyle = '#4a9a4a'; ell(g, x - 25, y + 6, 18, 26); g.fill(); g.fillStyle = '#e8c84a'; ell(g, x + 25, y + 2, 14, 22); g.fill();
  ball(g, x, y, 22, '#ffffff'); });
export const keyHand = mk('key7', (g, x, y) => { g.strokeStyle = '#c8c8d0'; g.lineWidth = 8; g.beginPath(); g.moveTo(x, y + 10); g.lineTo(x, y + 70); g.stroke();
  g.beginPath(); g.roundRect(x - 28, y + 70, 56, 56, 10); fillStroke(g, '#ffe14a', 5); g.fillStyle = OL; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('7', x, y + 99); g.textBaseline = 'alphabetic'; ball(g, x, y, 22, '#ffffff'); });
export const bowlHand = mk('bowl', (g, x, y) => { g.beginPath(); g.moveTo(x - 80, y - 40); g.quadraticCurveTo(x, y + 60, x + 80, y - 40); g.closePath(); fillStroke(g, '#f4f4f0', 6);
  g.strokeStyle = '#e8c86a'; g.lineWidth = 6; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(x - 60 + i * 28, y - 40); g.bezierCurveTo(x - 50 + i * 28, y - 80, x - 30 + i * 28, y - 60, x - 40 + i * 28, y - 100); g.stroke(); } ball(g, x, y, 22, '#ffffff'); });
export const ticketHand = mk('ticket', (g, x, y) => { g.save(); g.translate(x, y - 40); g.rotate(-0.25); g.beginPath(); g.roundRect(-70, -40, 140, 80, 6); fillStroke(g, '#ffe9b0', 5);
  g.fillStyle = '#c0302a'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.fillText('TIKET BUS', 0, -6); g.fillStyle = '#2a2030'; g.font = 'bold 20px sans-serif'; g.fillText('05.10 WIB', 0, 22); g.restore(); ball(g, x, y, 22, '#ffffff'); });
/** Phone HUD. mode: 'missed' {n,name} | 'chat' {name, lines:[{t,me}], k} | 'gallery' */
export function phoneCard(g, dw, st) {
  const x0 = 90, y0 = 60, w = dw - 180, h = 880, cx = dw / 2;
  g.beginPath(); g.roundRect(x0, y0, w, h, 60); fillStroke(g, lg(g, x0, 0, x0 + w, 0, [[0, '#3a3e4e'], [0.5, '#1d202b'], [1, '#2a2d3a']]), 8);
  const sx = x0 + 20, sy = y0 + 24, sw = w - 40, sh = h - 48; g.save(); g.beginPath(); g.roundRect(sx, sy, sw, sh, 42); g.clip();
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (st.mode === 'missed') {
    g.fillStyle = lg(g, 0, sy, 0, sy + sh, [[0, '#2b3a5c'], [1, '#121827']]); g.fillRect(sx, sy, sw, sh);
    g.fillStyle = '#ffffff'; g.font = 'bold 40px sans-serif'; g.fillText('02.07', cx, sy + 70);
    g.beginPath(); g.roundRect(sx + 30, sy + 150, sw - 60, 300, 36); g.fillStyle = 'rgba(255,255,255,0.92)'; g.fill();
    ell(g, sx + 110, sy + 300, 52, 52); g.fillStyle = '#e0362f'; g.fill(); g.fillStyle = '#fff'; g.font = 'bold 54px sans-serif'; g.fillText('✆', sx + 110, sy + 302);
    g.textAlign = 'left'; g.fillStyle = '#1e1e28'; g.font = 'bold 50px sans-serif'; g.fillText(st.name || 'Ibu', sx + 190, sy + 255);
    g.fillStyle = '#e0362f'; g.font = 'bold 40px sans-serif'; g.fillText(`${st.n} panggilan`, sx + 190, sy + 320); g.fillText('tak terjawab', sx + 190, sy + 368);
    g.textAlign = 'center'; g.fillStyle = '#ffe14a'; g.font = 'bold 200px sans-serif'; g.fillText(String(st.n), cx, sy + 620);
  } else if (st.mode === 'chat') {
    g.fillStyle = '#efe7da'; g.fillRect(sx, sy, sw, sh); g.fillStyle = '#2f7a5a'; g.fillRect(sx, sy, sw, 120);
    g.fillStyle = '#fff'; g.font = 'bold 46px sans-serif'; g.textAlign = 'left'; g.fillText(st.name, sx + 120, sy + 70); ell(g, sx + 65, sy + 66, 34, 34); g.fillStyle = st.avatar || '#7fe0a0'; g.fill();
    let y = sy + 190; const n = Math.floor((st.k ?? 1) * st.lines.length + 1e-6);
    st.lines.slice(0, n).forEach((l) => { g.font = 'bold 38px sans-serif'; const tw = Math.min(sw - 120, g.measureText(l.t).width + 50); const bx = l.me ? sx + sw - 30 - tw : sx + 30;
      if (l.img) { g.beginPath(); g.roundRect(bx, y, 380, 300, 22); g.fillStyle = '#ffffff'; g.fill(); l.img(g, bx + 20, y + 20, 340, 260); y += 330; return; }
      g.beginPath(); g.roundRect(bx, y, tw, 74, 24); g.fillStyle = l.me ? '#d6f5c8' : '#ffffff'; g.fill(); g.fillStyle = '#1e1e28'; g.textAlign = 'left'; g.fillText(l.t, bx + 25, y + 39); y += 100; });
  }
  g.restore(); g.textAlign = 'left'; g.textBaseline = 'alphabetic';
}
export function ketupat(g, x, y, w, h) { g.fillStyle = '#fff4d6'; g.fillRect(x, y, w, h); for (let i = 0; i < 3; i++) { const cx = x + w * (0.25 + i * 0.25), cy = y + h * 0.5;
  g.save(); g.translate(cx, cy); g.rotate(Math.PI / 4); g.fillStyle = '#7ab84a'; g.fillRect(-42, -42, 84, 84); g.strokeStyle = '#4a8a2a'; g.lineWidth = 6; for (let k = -42; k < 42; k += 20) { g.beginPath(); g.moveTo(k, -42); g.lineTo(k, 42); g.moveTo(-42, k); g.lineTo(42, k); g.stroke(); } g.restore(); } }
/** Old brown residents' book; k reveals the handwritten notes. */
export function oldBook(g, dw, k = 0) {
  g.beginPath(); g.roundRect(30, 120, dw - 60, 780, 20); fillStroke(g, '#6a4224', 10);
  g.beginPath(); g.roundRect(60, 145, dw - 120, 730, 10); fillStroke(g, '#f2e6c4', 5);
  g.strokeStyle = '#c8b48a'; g.lineWidth = 3; for (let y = 240; y < 860; y += 78) { g.beginPath(); g.moveTo(80, y); g.lineTo(dw - 80, y); g.stroke(); }
  g.fillStyle = '#3a2a1a'; g.font = 'bold 42px serif'; g.textAlign = 'left'; g.fillText('DAFTAR PENGHUNI', 90, 210);
  const rows = [['1983', 'Sumiati', 1], ['1987', 'Rahayu', 0], ['1991', 'Endang', 1], ['1998', 'Lilis', 1], ['2004', 'Yuni', 0], ['2012', 'Ratna', 1], ['2019', 'Desi', 1]];
  rows.forEach(([yr, n, note], i) => { const y = 290 + i * 78; g.fillStyle = '#2a2030'; g.font = 'bold 34px serif'; g.fillText(yr + '  ' + n, 90, y);
    if (note && k > i / rows.length) { g.save(); g.fillStyle = '#a02a2a'; g.font = 'italic 24px serif'; g.fillText('Sudah pulang.', dw * 0.52, y - 12); g.fillText('Ibunya menunggu.', dw * 0.52, y + 16); g.restore(); } });
}
