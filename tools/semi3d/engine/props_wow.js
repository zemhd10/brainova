// Props for "Sinyal Wow! 1977" (2 Des 2026). Design space dw x 1000.
import { OL, ell, fillStroke, ball } from './chars.js';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rr = (g, x, y, w, h, r, fill, lw = 10) => { g.beginPath(); g.roundRect(x, y, w, h, r); fillStroke(g, fill, lw); };
/** green-bar printout: k letters of 6EQUJ5 highlighted (0..6), circ 0..1 red circle drawn, wow 0..1 "Wow!" written */
export function printout(g, dw, k = 0, circ = 0, wow = 0) {
  const x0 = 60, y0 = 40, w = dw - 120, h = 920;
  g.save(); g.beginPath(); g.roundRect(x0, y0, w, h, 24); g.clip();
  for (let y = y0; y < y0 + h; y += 70) { g.fillStyle = ((y - y0) / 70) % 2 ? '#f7f7ef' : '#d4ebcf'; g.fillRect(x0, y, w, 70); }
  g.fillStyle = '#e8e8e0'; g.fillRect(x0, y0, 46, h); g.fillRect(x0 + w - 46, y0, 46, h);
  g.fillStyle = '#bbb'; for (let y = y0 + 30; y < y0 + h; y += 60) { g.beginPath(); g.arc(x0 + 23, y, 9, 0, 7); g.arc(x0 + w - 23, y, 9, 0, 7); g.fill(); }
  g.restore(); g.beginPath(); g.roundRect(x0, y0, w, h, 24); g.lineWidth = 10; g.strokeStyle = OL; g.stroke();
  const cols = 9, cx = (i) => x0 + 90 + i * (w - 180) / (cols - 1), code = '6EQUJ5', hc = 4;
  const base = ['1', '1', ' ', '2', '1', '1', '1', ' ', '1', '2', '1', '1'];
  g.font = 'bold 64px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let r = 0; r < 12; r++) for (let i = 0; i < cols; i++) {
    const y = y0 + 60 + r * 72; let ch = base[(r * 5 + i * 3) % base.length];
    if (i === hc && r >= 3 && r < 9) { const j = r - 3; ch = code[j]; const on = k > j; g.fillStyle = on ? '#d0302a' : '#333'; if (on) { g.font = 'bold 82px monospace'; } g.fillText(ch, cx(i), y); g.font = 'bold 64px monospace'; continue; }
    g.fillStyle = '#4a4a55'; g.fillText(ch, cx(i), y);
  }
  if (circ > 0) { g.strokeStyle = '#d0302a'; g.lineWidth = 12; g.beginPath(); g.ellipse(cx(hc), y0 + 60 + 5.5 * 72, 70, 250, 0.05, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(circ)); g.stroke(); }
  if (wow > 0) { g.save(); g.beginPath(); g.rect(cx(hc) + 90, 0, (dw - cx(hc) - 90) * clamp(wow), 1000); g.clip(); g.translate(cx(hc) + 230, y0 + 60 + 4.2 * 72); g.rotate(-0.18);
    g.font = 'italic bold 120px "Comic Sans MS", cursive, sans-serif'; g.fillStyle = '#d0302a'; g.fillText('Wow!', 0, 0); g.restore(); }
  g.textBaseline = 'alphabetic';
}
/** signal graph: noise line + spike (0..1) above the "sky background" dashed line */
export function signal(g, dw, spike = 0, opts = {}) {
  rr(g, 30, 140, dw - 60, 720, 40, 'rgba(14,20,44,0.92)', 10);
  const x0 = 80, x1 = dw - 80, base = 720; g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 2;
  for (let x = x0; x <= x1; x += 80) { g.beginPath(); g.moveTo(x, 200); g.lineTo(x, base + 60); g.stroke(); }
  g.setLineDash([18, 14]); g.strokeStyle = '#8fa0c8'; g.lineWidth = 5; g.beginPath(); g.moveTo(x0, base - 70); g.lineTo(x1, base - 70); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#8fa0c8'; g.font = 'bold 40px sans-serif'; g.textAlign = 'left'; g.fillText(opts.bgLabel || 'SUARA LATAR LANGIT', x0 + 4, base + 50);
  g.beginPath(); const N = 120, mid = (x0 + x1) / 2;
  for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N; const n = (Math.sin(i * 1.7) * 0.5 + Math.sin(i * 3.1 + 1) * 0.3 + Math.sin(i * 7.3) * 0.2) * 34 * (opts.flat ? 0.4 : 1);
    const sp = spike * 470 * Math.exp(-Math.pow((x - mid) / 46, 2)); const y = base - 60 + n - sp; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.strokeStyle = opts.col || '#7ff0ff'; g.lineWidth = 8; g.stroke();
  if (opts.title) { g.fillStyle = '#ffffff'; g.font = 'bold 56px sans-serif'; g.textAlign = 'center'; g.fillText(opts.title, dw / 2, 225); }
  if (spike > 0.6 && opts.tag) { g.fillStyle = '#ffe81a'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.fillText(opts.tag, mid, base - 60 - spike * 470 - 34); }
  g.textAlign = 'left';
}
/** date card: big day + month + year */
export function dateCard(g, dw, d, m, y) {
  const x = dw / 2 - 330, w = 660; rr(g, x, 120, w, 760, 50, '#ffffff', 12);
  g.save(); g.beginPath(); g.roundRect(x, 120, w, 760, 50); g.clip(); g.fillStyle = '#2f5fb8'; g.fillRect(x, 120, w, 190); g.restore();
  g.beginPath(); g.roundRect(x, 120, w, 760, 50); g.lineWidth = 12; g.strokeStyle = OL; g.stroke();
  g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = 'bold 110px sans-serif'; g.fillText(y, dw / 2, 255);
  g.fillStyle = '#2a2030'; g.font = 'bold 330px sans-serif'; g.fillText(d, dw / 2, 620); g.fillStyle = '#d0302a'; g.font = 'bold 110px sans-serif'; g.fillText(m, dw / 2, 800); g.textAlign = 'left';
}
/** frequency card: hydrogen atom + 1420 MHz */
export function freqCard(g, dw, k = 1) {
  rr(g, 40, 120, dw - 80, 760, 50, 'rgba(255,255,255,0.95)', 10);
  const cx = dw / 2, cy = 400; g.strokeStyle = '#2f5fb8'; g.lineWidth = 8; ell(g, cx, cy, 190, 190); g.stroke();
  ball(g, cx, cy, 58, '#e0362f'); const a = k * Math.PI * 2; ball(g, cx + Math.cos(a) * 190, cy + Math.sin(a) * 190, 30, '#3fa6ff');
  g.textAlign = 'center'; g.fillStyle = '#2a2030'; g.font = 'bold 150px sans-serif'; g.fillText('1420 MHz', cx, 760); g.font = 'bold 70px sans-serif'; g.fillStyle = '#2f5fb8'; g.fillText('HIDROGEN', cx, 850); g.textAlign = 'left';
}
/** listening attempts: n crosses popped in */
export function attempts(g, dw, n = 0) {
  rr(g, 40, 200, dw - 80, 560, 50, 'rgba(14,20,44,0.92)', 10);
  g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = 'bold 66px sans-serif'; g.fillText('DIDENGARKAN LAGI', dw / 2, 310);
  for (let i = 0; i < 5; i++) { const x = dw / 2 + (i - 2) * 150, y = 520; rr(g, x - 60, y - 80, 120, 140, 20, '#ffffff', 6);
    if (n > i) { const s = clamp((n - i) * 1.5); g.strokeStyle = '#e0362f'; g.lineWidth = 18; g.beginPath(); g.moveTo(x - 36 * s, y - 50 * s); g.lineTo(x + 36 * s, y + 30 * s); g.moveTo(x + 36 * s, y - 50 * s); g.lineTo(x - 36 * s, y + 30 * s); g.stroke(); } }
  g.fillStyle = '#8fa0c8'; g.font = 'bold 50px sans-serif'; g.fillText('TITIK YANG SAMA', dw / 2, 700); g.textAlign = 'left';
}
/** red rubber stamp */
export function stamp(g, dw, text, sub = '') {
  g.save(); g.translate(dw / 2, 500); g.rotate(-0.16); g.strokeStyle = '#e0362f'; g.lineWidth = 22; g.beginPath(); g.roundRect(-dw / 2 + 50, -170, dw - 100, 340, 30); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.roundRect(-dw / 2 + 80, -140, dw - 160, 280, 20); g.stroke();
  g.fillStyle = '#e0362f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 150px sans-serif'; g.fillText(text, 0, sub ? -45 : 0);
  if (sub) { g.font = 'bold 110px sans-serif'; g.fillText(sub, 0, 85); } g.restore(); g.textBaseline = 'alphabetic'; g.textAlign = 'left';
}
/** location tag pill */
export function pill(g, dw, text, col = '#1d2340', fg = '#ffffff') {
  g.font = 'bold 170px sans-serif'; const w = Math.min(dw - 40, g.measureText(text).width + 140);
  rr(g, (dw - w) / 2, 380, w, 240, 120, col, 12); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, dw / 2, 505); g.textBaseline = 'alphabetic'; g.textAlign = 'left';
}
/** 72 s timer bar */
export function timer(g, dw, sec) {
  rr(g, 40, 330, dw - 80, 340, 60, 'rgba(14,20,44,0.92)', 12);
  g.textAlign = 'center'; g.fillStyle = '#7ff0ff'; g.font = 'bold 170px monospace'; g.fillText('00:' + String(Math.floor(sec)).padStart(2, '0'), dw / 2, 540);
  rr(g, 100, 580, dw - 200, 46, 23, '#2a3460', 5); if (sec > 0.5) { g.beginPath(); g.roundRect(104, 584, (dw - 208) * clamp(sec / 72), 38, 19); g.fillStyle = '#7ff0ff'; g.fill(); }
  g.textAlign = 'left';
}
