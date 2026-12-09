// Props for series "Jangan Matikan Komputer Anda" (10 Des 2026, LOCKED part 1-2): update screen, user dialog, chat card,
// evacuation map, wrist screen, laptop notification, hand props. All drawings scale with w (design 1024 wide).
import { drawChar, CAST, OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
const C = (x) => Math.max(0, Math.min(1, x));
export const BLUE = '#1b62c4', BLUE2 = '#0d3f8f';

function spinner(g, x, y, r, ang, alpha = 1) {
  for (let i = 0; i < 6; i++) { const a = ang - i * 0.42; g.globalAlpha = alpha * (1 - i * 0.14); g.fillStyle = '#ffffff';
    g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.16, 0, 7); g.fill(); }
  g.globalAlpha = 1;
}
function txt(g, s, x, y, size, col = '#ffffff', align = 'center', weight = 'bold') {
  g.font = `${weight} ${size}px sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic';
}
/** Gendis ID photo (head) drawn into a box. */
export function idPhoto(g, x, y, w, h) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#cfe0f4'; g.fillRect(x, y, w, h);
  const k = w / 330; g.translate(x + w / 2 - 300 * k, y + h * 0.06 - 40 * k); g.scale(k, k);
  drawChar(g, { ...CAST.gendis, bag: null }, { expr: 'neutral', look: [0, 0] }); g.restore();
  g.strokeStyle = '#8aa0c0'; g.lineWidth = Math.max(2, w * 0.02); g.strokeRect(x, y, w, h);
}
/** Monitor screen. S: {mode:'warn'|'user'|'paused'|'white'|'black', pct, ang, snooze (0..1 visibility), hl (0..1 highlight on snooze), cur:[u,v], press} */
export function drawScreen(g, w, h, S = {}) {
  const u = w / 1024, mode = S.mode || 'warn', pct = S.pct ?? 1;
  if (mode === 'black') { g.fillStyle = '#05070c'; g.fillRect(0, 0, w, h); return; }
  g.fillStyle = lg(g, 0, 0, 0, h, [[0, '#2370d4'], [1, BLUE2]]); g.fillRect(0, 0, w, h);
  if (mode === 'warn') {
    spinner(g, w / 2, h * 0.33, 58 * u, S.ang || 0);
    txt(g, 'Jangan matikan komputer Anda', w / 2, h * 0.58, 58 * u);
    txt(g, `Memperbarui ${pct}%`, w / 2, h * 0.73, 64 * u, '#ffffff');
  } else if (mode === 'paused') {
    txt(g, 'Pembaruan ditunda', w / 2, h * 0.36, 56 * u, '#dfe9ff');
    txt(g, `${pct}%`, w / 2, h * 0.6, 150 * u, '#ffffff');
    txt(g, 'Ingatkan saya nanti', w / 2, h * 0.82, 34 * u, '#b8c8e8', 'center', 'normal');
  } else if (mode === 'user') {
    const x0 = w * 0.1, y0 = h * 0.07, dw = w * 0.8, dh = h * 0.74;
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.roundRect(x0 + 10 * u, y0 + 14 * u, dw, dh, 26 * u); g.fill();
    g.fillStyle = '#f6f8fc'; g.beginPath(); g.roundRect(x0, y0, dw, dh, 26 * u); g.fill();
    txt(g, 'Pengguna baru ditemukan:', x0 + 40 * u, y0 + 62 * u, 44 * u, '#1e2a44', 'left');
    idPhoto(g, x0 + 40 * u, y0 + 108 * u, 170 * u, 200 * u);
    txt(g, 'GENDIS', x0 + 240 * u, y0 + 160 * u, 92 * u, '#0d3f8f', 'left');
    txt(g, 'Magang IT · Lantai 9', x0 + 244 * u, y0 + 240 * u, 32 * u, '#5a6a88', 'left', 'normal');
    const bx = x0 + 240 * u, by = y0 + 290 * u, bw = 470 * u, bh = 88 * u;
    g.fillStyle = S.press ? '#0f4fa8' : '#1b6be0'; g.beginPath(); g.roundRect(bx, by, bw, bh, 16 * u); g.fill();
    txt(g, 'Pasang sekarang', bx + bw / 2, by + bh / 2, 46 * u);
    const sn = S.snooze ?? 0.3, hl = S.hl || 0;
    if (hl > 0) { g.fillStyle = `rgba(255,232,26,${0.35 * hl})`; g.beginPath(); g.roundRect(bx + 120 * u, by + bh + 8 * u, 230 * u, 34 * u, 8 * u); g.fill(); }
    g.globalAlpha = sn; g.fillStyle = '#c4c9d2'; g.beginPath(); g.roundRect(bx + 130 * u, by + bh + 12 * u, 210 * u, 26 * u, 6 * u); g.fill();
    txt(g, 'Ingatkan saya nanti', bx + 235 * u, by + bh + 25 * u, 19 * u, '#6a7080', 'center', 'normal'); g.globalAlpha = 1;
    // progress bar
    const py = h * 0.88; g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.roundRect(w * 0.1, py, w * 0.64, 26 * u, 13 * u); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(w * 0.1, py, w * 0.64 * pct / 100, 26 * u, 13 * u); g.fill();
    txt(g, `${pct}%`, w * 0.84, py + 13 * u, 60 * u);
  }
  if (mode === 'white') { g.fillStyle = '#eef4ff'; g.fillRect(0, 0, w, h); }
  if (S.cur) cursor(g, S.cur[0] * w, S.cur[1] * h, 46 * u);
}
export function cursor(g, x, y, s) {
  g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + s); g.lineTo(x + s * 0.27, y + s * 0.76); g.lineTo(x + s * 0.48, y + s * 1.12); g.lineTo(x + s * 0.62, y + s * 1.05); g.lineTo(x + s * 0.42, y + s * 0.7); g.lineTo(x + s * 0.74, y + s * 0.7); g.closePath();
  g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = s * 0.08; g.strokeStyle = '#111'; g.stroke();
}
/** HUD: monitor close-up with bezel. asp 1.0 recommended (dw = 1000). */
export const screenCard = (S) => (g, dw) => {
  const w = dw - 80, h = w * 0.625, x = 40, y = 500 - h / 2 - 20;
  g.beginPath(); g.roundRect(x - 22, y - 22, w + 44, h + 44, 22); fillStroke(g, '#1a1c22', 10);
  g.save(); g.translate(x, y); g.beginPath(); g.rect(0, 0, w, h); g.clip(); drawScreen(g, w, h, S); g.restore();
};
/** Phone with group chat "Satpam Gedung" (generic chat app). n = bubbles shown (0..3). */
export function chatPhone(g, dw, n = 3) {
  const x = dw / 2 - 260, y = 40, w = 520, h = 920;
  g.beginPath(); g.roundRect(x, y, w, h, 60); fillStroke(g, '#1d1f2a', 12);
  g.save(); g.beginPath(); g.roundRect(x + 22, y + 22, w - 44, h - 44, 42); g.clip();
  g.fillStyle = '#e9e2d6'; g.fillRect(x, y, w, h);
  g.fillStyle = '#1f7a5c'; g.fillRect(x, y, w, 170);
  ball(g, x + 80, y + 115, 34, '#c9d4e2'); txt(g, 'Satpam Gedung', x + 130, y + 100, 40, '#ffffff', 'left');
  txt(g, 'Pak Harun, Gendis, +4', x + 130, y + 140, 24, '#cfeee2', 'left', 'normal');
  const B = ['Mbak, jangan dimatikan.', 'Tahun lalu ada yang\ncabut kabelnya.', 'Orangnya ikut padam.'];
  let yy = y + 220;
  B.slice(0, Math.ceil(n)).forEach((b, i) => { const L = b.split('\n'), bh = 50 + L.length * 44;
    g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(x + 40, yy, w - 120, bh, 22); g.fill();
    if (i === 0) txt(g, 'Pak Harun', x + 64, yy + 30, 24, '#c0502a', 'left');
    L.forEach((l, k) => txt(g, l, x + 64, yy + (i === 0 ? 68 : 48) + k * 44, 34, i === 2 ? '#c0302a' : '#1e2433', 'left', i === 2 ? 'bold' : 'normal'));
    yy += bh + (i === 0 ? 24 : 18); });
  g.restore();
}
/** Evacuation map. exits: 3..1 (fractional = fading), blink 0..1 brightness of the last one. */
export function evacMap(g, w, h, exits = 3, blink = 1) {
  const u = w / 1024;
  g.fillStyle = '#f6f4ec'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c03a2a'; g.lineWidth = 16 * u; g.strokeRect(8 * u, 8 * u, w - 16 * u, h - 16 * u);
  txt(g, 'DENAH EVAKUASI · LANTAI 9', w / 2, 62 * u, 46 * u, '#c03a2a');
  g.strokeStyle = '#2a2a34'; g.lineWidth = 8 * u; g.fillStyle = '#e4e0d4';
  g.beginPath(); g.rect(90 * u, 130 * u, 500 * u, 330 * u); g.fill(); g.stroke(); // office
  g.beginPath(); g.rect(590 * u, 300 * u, 360 * u, 90 * u); g.fill(); g.stroke(); // corridor
  txt(g, 'RUANG KERJA', 340 * u, 300 * u, 34 * u, '#6a6a74');
  ball(g, 300 * u, 380 * u, 18 * u, '#e0302a'); txt(g, 'ANDA DI SINI', 300 * u, 425 * u, 24 * u, '#e0302a');
  const ex = [[680 * u, 270 * u, 'TANGGA'], [800 * u, 420 * u, 'LIFT'], [950 * u, 345 * u, 'KELUAR']];
  ex.forEach(([x, y, l], i) => { let a = C(exits - i); if (i === 2) a = Math.max(a, 1) * blink; if (i < 2 && a <= 0.01) return;
    g.globalAlpha = a; g.fillStyle = '#18a84a'; g.beginPath(); g.roundRect(x - 44 * u, y - 26 * u, 88 * u, 52 * u, 8 * u); g.fill();
    txt(g, '➜', x, y, 36 * u); txt(g, l, x, y + (i === 1 ? 50 : -48) * u, 24 * u, '#18a84a'); g.globalAlpha = 1; });
  // dotted route
  g.setLineDash([14 * u, 12 * u]); g.strokeStyle = '#18a84a'; g.lineWidth = 6 * u; g.beginPath(); g.moveTo(320 * u, 380 * u); g.lineTo(560 * u, 380 * u); g.lineTo(560 * u, 345 * u); g.lineTo(900 * u, 345 * u); g.stroke(); g.setLineDash([]);
  txt(g, 'Jangan gunakan lift saat kebakaran', w / 2, h - 50 * u, 26 * u, '#5a5a64', 'center', 'normal');
}
/** Wall clock showing hh:mm. */
export function clockFace(g, w, h, hh = 23, mm = 0) {
  const cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.46;
  ell(g, cx, cy, r, r); fillStroke(g, '#ffffff', r * 0.08);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.strokeStyle = '#2a2030'; g.lineWidth = r * 0.05; g.beginPath(); g.moveTo(cx + Math.sin(a) * r * 0.78, cy - Math.cos(a) * r * 0.78); g.lineTo(cx + Math.sin(a) * r * 0.9, cy - Math.cos(a) * r * 0.9); g.stroke(); }
  const ah = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, am = mm / 60 * Math.PI * 2;
  g.lineWidth = r * 0.09; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(ah) * r * 0.5, cy - Math.cos(ah) * r * 0.5); g.stroke();
  g.lineWidth = r * 0.06; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(am) * r * 0.75, cy - Math.cos(am) * r * 0.75); g.stroke();
  ball(g, cx, cy, r * 0.07, '#c0302a');
}
/** HUD: forearm with a screen-like tattoo (Pak Harun). k = glow 0..1 (slow pulse), own = Gendis variant (faint glow only, no text). */
export function wrist(g, dw, k = 1, own = false) {
  const skin = own ? '#f3d2b4' : '#c99064';
  g.save(); g.translate(dw / 2, 520); g.rotate(-0.18);
  g.beginPath(); g.roundRect(-520, -150, 1040, 300, 150); fillStroke(g, lg(g, 0, -150, 0, 150, [[0, shade(skin, 0.18)], [0.6, skin], [1, shade(skin, -0.2)]]), 12);
  if (!own) { g.beginPath(); g.roundRect(-620, -175, 260, 350, 40); fillStroke(g, '#f4f4f2', 12); g.strokeStyle = '#c8c8c4'; g.lineWidth = 8; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-600 + i * 80, -160); g.lineTo(-580 + i * 80, 160); g.stroke(); } }
  else { g.beginPath(); g.roundRect(-620, -175, 260, 350, 40); fillStroke(g, '#2f5a3a', 12); }
  const gl = 0.35 + 0.65 * k;
  if (!own) {
    g.shadowColor = '#4aa8ff'; g.shadowBlur = 40 * gl; g.globalAlpha = 0.5 + 0.5 * gl;
    txt(g, 'Memperbarui 99%', 60, -10, 84, '#3a9bff'); spinner(g, 60, 80, 34, 1.1, 1); g.globalAlpha = 1; g.shadowBlur = 0;
    g.fillStyle = 'rgba(58,155,255,0.9)'; for (let i = 0; i < 6; i++) { g.globalAlpha = 0.5 + 0.5 * gl; g.beginPath(); g.arc(60 + Math.cos(1.1 - i * 0.42) * 34, 80 + Math.sin(1.1 - i * 0.42) * 34, 6, 0, 7); g.fill(); } g.globalAlpha = 1;
  } else { g.fillStyle = `rgba(80,160,255,${0.22 * gl})`; ell(g, 60, 0, 240, 90); g.fill(); g.fillStyle = `rgba(160,210,255,${0.25 * gl})`; ell(g, 60, 0, 110, 40); g.fill(); }
  g.restore();
}
/** HUD: laptop with update notification; hov 0..1 cursor on "Nanti", n = click count shown (0..3 small toasts) */
export function laptopNotif(g, dw, hov = 1, press = 0) {
  const x = dw / 2 - 440, y = 170, w = 880, h = 560;
  g.beginPath(); g.roundRect(x - 26, y - 26, w + 52, h + 52, 30); fillStroke(g, '#3a3e48', 10);
  g.fillStyle = lg(g, 0, y, 0, y + h, [[0, '#f0a87a'], [1, '#8a5aa8']]); g.fillRect(x, y, w, h);
  g.beginPath(); g.moveTo(x - 90, y + h + 40); g.lineTo(x + w + 90, y + h + 40); g.lineTo(x + w + 40, y + h + 26); g.lineTo(x - 40, y + h + 26); g.closePath(); fillStroke(g, '#5a5e68', 8);
  const nx = x + w - 470, ny = y + h - 250;
  g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(nx, ny, 440, 220, 18); g.fill();
  txt(g, 'Pembaruan tersedia', nx + 30, ny + 50, 40, '#1e2433', 'left');
  txt(g, 'Pasang sekarang?', nx + 30, ny + 98, 30, '#5a6070', 'left', 'normal');
  g.fillStyle = '#1b6be0'; g.beginPath(); g.roundRect(nx + 30, ny + 140, 170, 56, 10); g.fill(); txt(g, 'Pasang', nx + 115, ny + 168, 30);
  g.fillStyle = press ? '#a8adb8' : '#d4d8e0'; g.beginPath(); g.roundRect(nx + 230, ny + 140, 170, 56, 10); g.fill(); txt(g, 'Nanti', nx + 315, ny + 168, 30, '#2a2e38');
  cursor(g, nx + 300 + (1 - hov) * 120, ny + 160 - (1 - hov) * 160, 56);
}
/** HUD end card: two big buttons. */
export function twoButtons(g, dw) {
  g.fillStyle = '#1b6be0'; g.beginPath(); g.roundRect(60, 280, dw - 120, 170, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); txt(g, 'PASANG SEKARANG', dw / 2, 365, 84);
  g.fillStyle = '#c4c9d2'; g.beginPath(); g.roundRect(60, 520, dw - 120, 170, 30); g.fill(); g.stroke(); txt(g, 'INGATKAN NANTI', dw / 2, 605, 84, '#3a3e48');
}
export const coffeeHand = mk('kopi', (g, x, y) => { g.beginPath(); g.moveTo(x - 34, y - 70); g.lineTo(x + 34, y - 70); g.lineTo(x + 26, y + 20); g.lineTo(x - 26, y + 20); g.closePath(); fillStroke(g, '#f4efe4', 5);
  g.fillStyle = '#8a5a3a'; g.fillRect(x - 34, y - 40, 68, 22); ball(g, x, y, 21, '#ffffff'); });
export const plugHand = mk('plug', (g, x, y) => { g.beginPath(); g.roundRect(x - 26, y - 70, 52, 60, 10); fillStroke(g, '#2a2a30', 5); g.strokeStyle = '#c8c8d0'; g.lineWidth = 8; g.beginPath(); g.moveTo(x - 10, y - 70); g.lineTo(x - 10, y - 96); g.moveTo(x + 10, y - 70); g.lineTo(x + 10, y - 96); g.stroke();
  g.strokeStyle = '#2a2a30'; g.lineWidth = 10; g.beginPath(); g.moveTo(x, y - 10); g.quadraticCurveTo(x + 40, y + 80, x + 10, y + 160); g.stroke(); ball(g, x, y, 21, '#ffffff'); });
export const phoneHandC = mk('phc', (g, x, y) => { g.save(); g.translate(x, y - 40); g.rotate(-0.1); g.beginPath(); g.roundRect(-30, -55, 60, 100, 10); fillStroke(g, '#1d1f2a', 5); g.fillStyle = '#bfe8d8'; g.fillRect(-23, -47, 46, 82); g.fillStyle = '#1f7a5c'; g.fillRect(-23, -47, 46, 16); g.restore(); ball(g, x, y, 22, '#ffffff'); });
