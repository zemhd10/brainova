// 2D prop/insert cards: phone UI, speech bubbles, fx. Drawn in design space (dw x 1000).
import { drawChar, CAST, shade, OL, ell, fillStroke, lg, rg, ball } from './chars.js';

const wrap = (g, text, maxW) => { const words = text.split(' '); const lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (g.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur); return lines; };
export function avatar(g, x, y, r, who, expr = 'neutral') {
  g.save(); ell(g, x, y, r, r); g.fillStyle = '#cfe3f5'; g.fill(); g.clip();
  const k = r / 120; g.translate(x - 300 * k, y - 285 * k); g.scale(k, k); drawChar(g, CAST[who], { expr }); g.restore();
  ell(g, x, y, r, r); g.lineWidth = 4; g.strokeStyle = OL; g.stroke();
}
function battery(g, x, y, pct) { g.strokeStyle = '#222'; g.lineWidth = 3; g.strokeRect(x, y, 44, 20); g.fillStyle = '#222'; g.fillRect(x + 44, y + 6, 4, 8);
  g.fillStyle = pct < 15 ? '#e0362f' : '#2f9a4a'; g.fillRect(x + 3, y + 3, Math.max(3, 38 * pct / 100), 14);
  g.font = 'bold 22px sans-serif'; g.fillStyle = pct < 15 ? '#e0362f' : '#222'; g.textAlign = 'right'; g.fillText(pct + '%', x - 6, y + 18); }

/** Phone held in hand. st = {mode, time, batt, msgs:[{t,time,me,hl}], name, who, buzz, typing, press, callTime, ring} */
export function phone(g, dw, st) {
  const x0 = 80, y0 = 70, w = dw - 160, h = 860, cx = x0 + w / 2;
  if (st.buzz) { g.strokeStyle = '#ffffff'; g.lineWidth = 7; for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { g.beginPath(); g.arc(cx + s * (w / 2 + 6), y0 + 220, 30 + i * 22, s > 0 ? -0.6 : Math.PI - 0.6, s > 0 ? 0.6 : Math.PI + 0.6); g.stroke(); } }
  // body
  g.beginPath(); g.roundRect(x0, y0, w, h, 54); fillStroke(g, lg(g, x0, 0, x0 + w, 0, [[0, '#3a3e4e'], [0.5, '#1d202b'], [1, '#2a2d3a']]), 7);
  const sx = x0 + 18, sy = y0 + 22, sw = w - 36, sh = h - 44;
  g.save(); g.beginPath(); g.roundRect(sx, sy, sw, sh, 38); g.clip();
  const dark = st.mode === 'call' || st.mode === 'incall';
  g.fillStyle = dark ? lg(g, 0, sy, 0, sy + sh, [[0, '#2b3a5c'], [1, '#121827']]) : '#efe7da'; g.fillRect(sx, sy, sw, sh);
  if (!dark) { g.fillStyle = 'rgba(160,140,110,.12)'; for (let i = 0; i < 40; i++) { ell(g, sx + (i * 97) % sw, sy + (i * 53) % sh, 10, 10); g.fill(); } }
  // status bar
  g.font = 'bold 24px sans-serif'; g.textAlign = 'left'; g.fillStyle = dark ? '#fff' : '#222'; g.fillText(st.time || '23.12', sx + 34, sy + 40);
  if (st.hlNow) { g.strokeStyle = '#e0362f'; g.lineWidth = 5; ell(g, sx + 72, sy + 32, 58, 26); g.stroke(); }
  battery(g, sx + sw - 80, sy + 22, st.batt ?? 9);
  if (st.mode === 'chat' || st.mode === 'typing') {
    g.fillStyle = '#2f7d6b'; g.fillRect(sx, sy + 56, sw, 96);
    g.fillStyle = '#fff'; g.font = 'bold 40px sans-serif'; g.fillText('‹', sx + 18, sy + 118);
    avatar(g, sx + 92, sy + 104, 36, st.who || 'raka');
    g.textAlign = 'left'; g.font = 'bold 28px sans-serif'; g.fillText(st.name || 'Raka (Saya)', sx + 140, sy + 98); g.font = '22px sans-serif'; g.fillStyle = '#d6f2ea'; g.fillText(st.sub || 'online', sx + 140, sy + 128);
    let y = sy + 190;
    for (const m of st.msgs || []) {
      if (m.a !== undefined && m.a <= 0) continue;
      g.font = 'bold 30px sans-serif'; const lines = wrap(g, m.t, sw * 0.62); const bw = Math.max(...lines.map((l) => g.measureText(l).width)) + 46, bh = lines.length * 40 + 56;
      const bx = m.me ? sx + sw - bw - 22 : sx + 22; const sc = m.a ?? 1;
      g.save(); g.translate(bx + (m.me ? bw : 0), y); g.scale(sc, sc); g.translate(-(bx + (m.me ? bw : 0)), -y);
      g.beginPath(); g.roundRect(bx, y, bw, bh, 22); fillStroke(g, m.me ? '#d3f5c4' : '#ffffff', 3);
      g.fillStyle = '#1e1e24'; g.textAlign = 'left'; lines.forEach((l, i) => g.fillText(l, bx + 22, y + 42 + i * 40));
      g.font = 'bold 20px sans-serif'; g.fillStyle = m.hl ? '#e0362f' : '#7a7a80'; g.textAlign = 'right'; g.fillText((m.time || '00.12') + (m.me ? '  ✓✓' : ''), bx + bw - 16, y + bh - 14);
      if (m.hl) { g.strokeStyle = '#e0362f'; g.lineWidth = 5; ell(g, bx + bw - 50, y + bh - 21, 46, 22); g.stroke(); }
      g.restore(); y += bh * sc + 22;
    }
    if (st.mode === 'typing') {
      const ky = sy + sh - 300; g.fillStyle = '#d5d8de'; g.fillRect(sx, ky, sw, 300);
      for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(sx + 12 + k * (sw - 24) / 9, ky + 70 + r * 56, (sw - 24) / 9 - 8, 46, 8); g.fill(); }
      g.fillStyle = '#fff'; g.beginPath(); g.roundRect(sx + 14, ky + 10, sw - 100, 50, 25); g.fill(); g.fillStyle = '#222'; g.font = 'bold 22px sans-serif'; g.textAlign = 'left';
      const tt = st.typing || ''; g.fillText(tt.length > 26 ? '…' + tt.slice(-26) : tt, sx + 30, ky + 44);
      ell(g, sx + sw - 44, ky + 35, 25, 25); g.fillStyle = '#2f7d6b'; g.fill(); g.fillStyle = '#fff'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.fillText('➤', sx + sw - 43, ky + 44);
    }
  } else if (st.mode === 'lock') {
    g.fillStyle = lg(g, 0, sy, 0, sy + sh, [[0, '#3b2f6a'], [1, '#141a33']]); g.fillRect(sx, sy, sw, sh);
    g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = 'bold 120px sans-serif'; g.fillText(st.big || '23.11', cx, sy + 260);
    g.font = '28px sans-serif'; g.fillText('Minggu, 29 November', cx, sy + 310);
    if (st.bigBatt) { const bx = cx - 110, by = sy + 400; g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(bx, by, 200, 90); g.fillStyle = '#fff'; g.fillRect(bx + 200, by + 28, 16, 34);
      g.fillStyle = '#e0362f'; g.fillRect(bx + 10, by + 10, 18, 70); g.font = 'bold 64px sans-serif'; g.fillStyle = '#ff5a50'; g.fillText((st.batt ?? 9) + '%', cx, by + 170); }
    if (st.notif) { const ny = sy + 380; const a = st.notif.a ?? 1; g.globalAlpha = a; g.beginPath(); g.roundRect(sx + 20, ny, sw - 40, 140, 26); g.fillStyle = 'rgba(255,255,255,.92)'; g.fill();
      avatar(g, sx + 80, ny + 70, 40, st.notif.who || 'raka'); g.textAlign = 'left'; g.fillStyle = '#1e1e24'; g.font = 'bold 28px sans-serif'; g.fillText(st.notif.name || 'Raka (Saya)', sx + 136, ny + 58);
      g.font = '26px sans-serif'; g.fillText(st.notif.text || '1 pesan baru', sx + 136, ny + 98); g.globalAlpha = 1; }
  } else if (dark) {
    g.textAlign = 'center'; g.fillStyle = '#fff';
    const rr = st.ring ? 1 + 0.05 * Math.sin(st.ring) : 1;
    if (st.ring) { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 6; for (let i = 0; i < 2; i++) { ell(g, cx, sy + 300, 110 + i * 26 + (st.ring % 6) * 3, 110 + i * 26 + (st.ring % 6) * 3); g.stroke(); } }
    avatar(g, cx, sy + 300, 95 * rr, st.who || 'dimas', st.whoExpr || 'smile');
    g.font = 'bold 44px sans-serif'; g.fillText(st.name || 'Dimas Kos', cx, sy + 470);
    g.font = '28px sans-serif'; g.fillStyle = '#c9d6f0'; g.fillText(st.mode === 'call' ? 'Panggilan masuk…' : (st.callTime || '00:04'), cx, sy + 515);
    if (st.mode === 'call') { for (const [dx, col, sym] of [[-120, '#e0362f', '✕'], [120, '#2fbf5a', '✆']]) { const k = (dx > 0 && st.press) ? 0.9 : 1; ell(g, cx + dx, sy + sh - 160, 52 * k, 52 * k); fillStroke(g, col, 4); g.fillStyle = '#fff'; g.font = 'bold 46px sans-serif'; g.fillText(sym, cx + dx, sy + sh - 144); } }
    else { ell(g, cx, sy + sh - 160, 52, 52); fillStroke(g, '#e0362f', 4); g.fillStyle = '#fff'; g.font = 'bold 46px sans-serif'; g.fillText('✆', cx, sy + sh - 144); }
  }
  g.restore();
  // notch + thumb
  g.beginPath(); g.roundRect(cx - 60, y0 + 30, 120, 26, 13); g.fillStyle = '#111'; g.fill();
  const thumbX = st.press ? cx + 120 : x0 + w - 10, thumbY = st.press ? y0 + 22 + (h - 44) - 160 : y0 + h - 150;
  ball(g, x0 - 6, y0 + h - 260, 46, '#ffffff'); ball(g, thumbX, thumbY, 44, '#ffffff');
}

export function bubble(g, dw, text, opts = {}) {
  g.font = `bold ${opts.size || 64}px sans-serif`; const lines = wrap(g, text, dw * 0.8); const bw = Math.max(...lines.map((l) => g.measureText(l).width)) + 80, bh = lines.length * (opts.size || 64) * 1.2 + 70;
  const x = (dw - bw) / 2, y = 500 - bh / 2;
  g.beginPath(); g.roundRect(x, y, bw, bh, 50); g.moveTo(dw / 2 - 30, y + bh - 2); g.lineTo(dw / 2 + (opts.tail ?? -60), y + bh + 70); g.lineTo(dw / 2 + 30, y + bh - 2);
  fillStroke(g, opts.bg || '#ffffff', 8); g.fillStyle = opts.fg || '#1e1e24'; g.textAlign = 'center';
  lines.forEach((l, i) => g.fillText(l, dw / 2, y + 35 + (opts.size || 64) * (0.95 + i * 1.2)));
}
export function sound(g, dw, ph = 0) { g.strokeStyle = '#ffffff'; g.lineWidth = 16; for (let i = 0; i < 3; i++) { const r = 80 + i * 70 + (ph % 1) * 40; g.globalAlpha = 1 - i * 0.25; g.beginPath(); g.arc(dw * 0.2, 500, r, -0.7, 0.7); g.stroke(); } g.globalAlpha = 1; }
export function mark(g, dw, ch = '!', col = '#ffe81a') { g.font = 'bold 520px sans-serif'; g.textAlign = 'center'; g.lineWidth = 26; g.strokeStyle = OL; g.strokeText(ch, dw / 2, 760); g.fillStyle = col; g.fillText(ch, dw / 2, 760); }
export function heat(g, dw, ph = 0) { g.strokeStyle = 'rgba(255,170,90,.85)'; g.lineWidth = 18; for (let i = 0; i < 3; i++) { const x = dw * (0.25 + i * 0.25); g.beginPath(); for (let y = 900; y > 300; y -= 20) { const xx = x + Math.sin(y * 0.03 + ph + i) * 26; if (y === 900) g.moveTo(xx, y); else g.lineTo(xx, y); } g.stroke(); } }
export function bigText(g, dw, text, col = '#ffffff', size = 150, bg) {
  g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const lines = String(text).split('\n');
  if (bg) { const bw = Math.max(...lines.map((l) => g.measureText(l).width)) + 80, bh = lines.length * size * 1.15 + 60; g.beginPath(); g.roundRect((dw - bw) / 2, 500 - bh / 2, bw, bh, 30); fillStroke(g, bg, 8); }
  lines.forEach((l, i) => { const y = 500 + (i - (lines.length - 1) / 2) * size * 1.15; g.lineWidth = size * 0.14; g.strokeStyle = OL; g.strokeText(l, dw / 2, y); g.fillStyle = col; g.fillText(l, dw / 2, y); });
  g.textBaseline = 'alphabetic';
}
