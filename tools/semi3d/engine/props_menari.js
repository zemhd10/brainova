// Fakta "Wabah Menari 1518" (Brainova × Arka, tayang 18 Des 2026). Semua figur generik abad ke-16 (tanpa wajah tokoh nyata).
// Spec tokoh generik (pakai lewat ch(name, ..., {spec: TOWN.x})): troffea (perempuan bergaun + tudung putih), warga1..6, pejabat (kerah renda),
// tukang (pekerja), pemusik (drum / seruling).
// Hand props: drumHand, fluteHand, hammerHand, coinHand, scrollHand. dancePose(f, seed, energy) -> ps.
// 3D card: feet(ph) (dua kaki bersepatu kulit kuno di jalan batu, asp 1).
// HUD: scroll(k), euroMap(k), dayCycle(ph, day), counter(n, k), payCard(k), evidence(k), choices(k).
import { OL, ell, fillStroke, lg, rg, ball, shade } from './chars.js';
import { q } from './motion.js';
const C = (x) => Math.max(0, Math.min(1, x));
const mk = (name, fn) => { Object.defineProperty(fn, 'name', { value: name }); return fn; };
function txt(g, s, x, y, size, col = '#2a2030', align = 'center', font = 'sans-serif') { g.font = `bold ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
function txtO(g, s, x, y, size, col = '#ffffff', lw = 12) { g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = lw; g.strokeStyle = OL; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
const panel = (g, dw, bg = '#fffaf0') => { g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 50); g.fillStyle = bg; g.fill(); g.lineWidth = 10; g.strokeStyle = OL; g.stroke(); };

export const TOWN = {
  troffea: { skin: '#f3d6bd', hair: 'bun', hairCol: '#7a4a2a', top: 'dress', col: '#a8402e', pads: '#c8604a', pants: '#a8402e', shoes: '#5a3a22', apron: '#efe2c4' },
  warga1: { skin: '#efc9a8', hair: 'hat', hairCol: '#6a4a32', top: 'vest', col: '#5a4a32', inner: '#e8dcc0', pads: '#7a6a52', pants: '#6a3a2e', shoes: '#4a3020', beard: '#6a4a32' },
  warga2: { skin: '#f3d2b4', hair: 'lowtail', hairCol: '#3a2418', top: 'dress', col: '#3a5a7a', pads: '#5a7a9a', pants: '#3a5a7a', shoes: '#4a3020', apron: '#efe6d2' },
  warga3: { skin: '#e2b48c', hair: 'beanie', hairCol: '#8a2a2a', top: 'long', col: '#7a6a3a', pads: '#9a8a5a', pants: '#4a4a3a', shoes: '#4a3020' },
  warga4: { skin: '#f6dcc6', hair: 'bun', hairCol: '#7a4a2a', top: 'dress', col: '#5a7a3a', pads: '#7a9a5a', pants: '#5a7a3a', shoes: '#4a3020', apron: '#e8dcc0' },
  warga5: { skin: '#d9ab86', hair: 'short', hairCol: '#3a2a1e', top: 'long', col: '#8a3a4a', pads: '#aa5a6a', pants: '#3e3a32', shoes: '#4a3020', mous: '#3a2a1e' },
  warga6: { skin: '#f1d2b8', hair: 'bun', hairCol: '#a8a098', top: 'dress', col: '#6a4a6a', pads: '#8a6a8a', pants: '#6a4a6a', shoes: '#4a3020' },
  pejabat: { skin: '#f6e2d0', hair: 'short', hairCol: '#4a3a2e', top: 'coat', col: '#2a2a4a', pads: '#4a4a6a', pants: '#2a2a3a', shoes: '#1e1a1a', beard: '#4a3a2e', ruff: '#ffffff' },
  tukang: { skin: '#d9a982', hair: 'beanie', hairCol: '#5a6a3a', top: 'vest', col: '#7a5a3a', inner: '#e8dcc0', pads: '#9a7a5a', pants: '#4a4038', shoes: '#4a3020' },
  pemusik1: { skin: '#e8c4a2', hair: 'hat', hairCol: '#a83a2a', top: 'long', col: '#2f6a5a', pads: '#4f8a7a', pants: '#a83a2a', shoes: '#4a3020' },
  pemusik2: { skin: '#f3d6bd', hair: 'beanie', hairCol: '#f2b530', top: 'long', col: '#6a3a7a', pads: '#8a5a9a', pants: '#f2b530', shoes: '#4a3020' },
};
export const DANCERS = ['warga1', 'warga2', 'warga3', 'warga4', 'warga5', 'warga6'];
/** dancing pose: arm pairs hold ~15 f each, step cycles slowly (period 1.2 s), sway tilt. energy 0..1, tired -> lower arms */
const ARMSETS = [['up', 'hip'], ['wave', 'wave'], ['hip', 'up'], ['shrug', 'shrug'], ['up', 'up'], ['hip', 'wave']];
export function dancePose(f, seed = 0, energy = 1, expr) {
  const i = Math.floor((f + seed * 11) / 15) % ARMSETS.length; const [L, R] = energy < 0.5 ? (i % 2 ? ['shrug', 'hang'] : ['hang', 'shrug']) : ARMSETS[i];
  const step = q(((f + seed * 9) / 36) % 1, 1); const tilt = q(Math.sin((f + seed * 13) / 36 * Math.PI * 2) * (energy < 0.5 ? 4 : 8), 0);
  return { expr: expr || (energy < 0.5 ? 'worry' : ['grin', 'scared', 'shock', 'worry'][seed % 4]), L, R, step, tilt, look: [0, -0.1] };
}
// ---------- hand props ----------
export const drumHand = mk('drH', (g, x, y) => { g.save(); g.translate(x + 40, y + 70); ell(g, 0, -60, 90, 26); fillStroke(g, '#f4ead8', 5);
  g.beginPath(); g.moveTo(-90, -60); g.lineTo(-90, 40); g.quadraticCurveTo(0, 70, 90, 40); g.lineTo(90, -60); g.quadraticCurveTo(0, -34, -90, -60); fillStroke(g, '#b8482e', 5);
  g.strokeStyle = '#f2b530'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i < 6; i++) { g.moveTo(-90 + i * 36, -50); g.lineTo(-72 + i * 36, 44); } g.stroke(); g.restore(); ball(g, x, y, 22, '#ffffff'); });
export const stickHand = mk('stH', (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.9); g.beginPath(); g.roundRect(-6, -110, 12, 110, 5); fillStroke(g, '#8a6040', 3); ball(g, 0, -112, 14, '#f4ead8'); g.restore(); ball(g, x, y, 22, '#ffffff'); });
export const fluteHand = mk('flH', (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.35); g.beginPath(); g.roundRect(-150, -10, 230, 20, 8); fillStroke(g, '#c89a5a', 4);
  g.fillStyle = OL; for (let i = 0; i < 5; i++) { ell(g, -110 + i * 30, 0, 5, 4); g.fill(); } g.restore(); ball(g, x, y, 22, '#ffffff'); });
export const hammerHand = mk('hmH', (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.4); g.beginPath(); g.roundRect(-7, -120, 14, 130, 5); fillStroke(g, '#9a6a40', 3);
  g.beginPath(); g.roundRect(-36, -146, 72, 34, 6); fillStroke(g, '#6a6e78', 4); g.restore(); ball(g, x, y, 22, '#ffffff'); });
export const plankHand = mk('plH', (g, x, y) => { g.save(); g.translate(x, y - 20); g.rotate(0.1); g.beginPath(); g.roundRect(-160, -16, 320, 32, 6); fillStroke(g, '#c89a5a', 4); g.restore(); ball(g, x, y, 22, '#ffffff'); });
export const coinHand = mk('cnH', (g, x, y) => { for (let i = 0; i < 3; i++) { ell(g, x + 10 - i * 6, y - 40 - i * 14, 26, 10); fillStroke(g, '#f2c230', 4); } ball(g, x, y, 22, '#ffffff'); });
export const scrollHand = mk('scH', (g, x, y) => { g.save(); g.translate(x + 30, y - 60); g.rotate(-0.1); g.beginPath(); g.roundRect(-70, -80, 140, 160, 6); fillStroke(g, '#f2e2b8', 4);
  g.strokeStyle = '#8a6a4a'; g.lineWidth = 4; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-50, -50 + i * 24); g.lineTo(40 - (i % 2) * 20, -50 + i * 24); g.stroke(); }
  for (const yy of [-84, 84]) { g.beginPath(); g.roundRect(-82, yy - 12, 164, 24, 12); fillStroke(g, '#d8c090', 4); } txt(g, '1518', 0, 64, 30, '#8a2a1e'); g.restore(); ball(g, x, y, 22, '#ffffff'); });
// ---------- 3D card: stomping feet (old leather shoes) ----------
/** ph 0..1 (one stomp cycle = left up, right up). Feet stand at the card bottom (y=1000). asp 1. */
export const feet = (ph) => (g, dw) => { const cx = dw / 2;
  const leg = (s, lift) => { const hx = cx + s * 80, fy = 930 - lift * 170, fx = cx + s * 95;
    g.lineCap = 'round'; g.strokeStyle = OL; g.lineWidth = 92; g.beginPath(); g.moveTo(hx, 470); g.lineTo(fx, fy - 70); g.stroke();
    g.strokeStyle = '#7a2e24'; g.lineWidth = 78; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 18; g.beginPath(); g.moveTo(hx - 18, 490); g.lineTo(fx - 18, fy - 90); g.stroke();
    // pointed old leather shoe, toe pointing outward (s)
    g.save(); g.translate(fx, fy); g.scale(s, 1); g.rotate(-lift * 0.3);
    g.beginPath(); g.moveTo(-50, -80); g.lineTo(40, -80); g.quadraticCurveTo(70, -20, 170, 10); g.quadraticCurveTo(180, 40, 120, 44); g.lineTo(-40, 44); g.quadraticCurveTo(-70, 40, -66, -10); g.closePath();
    fillStroke(g, lg(g, 0, -80, 0, 44, [[0, '#9a6a3e'], [1, '#4a2e1a']]), 8);
    g.fillStyle = '#2e1c10'; g.fillRect(-56, 30, 200, 14); g.strokeStyle = '#2e1c10'; g.lineWidth = 7; g.beginPath(); g.moveTo(-40, -50); g.lineTo(50, -50); g.stroke(); ball(g, 4, -50, 10, '#c8a040');
    g.restore();
    if (lift < 0.05) { g.fillStyle = 'rgba(220,210,190,.75)'; for (const d of [-1, 1]) { ell(g, fx + s * 60 + d * 110, fy + 40, 36, 12); g.fill(); } } };
  const a = Math.max(0, Math.sin(ph * Math.PI * 2)), b = Math.max(0, -Math.sin(ph * Math.PI * 2));
  leg(-1, a); leg(1, b);
  // tunic hem above the knees (swings with the stomp)
  const sw = (a - b) * 18; g.beginPath(); g.moveTo(cx - 175, -10); g.lineTo(cx + 175, -10); g.lineTo(cx + 215 + sw * 1.6, 520);
  for (let i = 0; i <= 6; i++) g.quadraticCurveTo(cx + 215 - i * 72 + 36 + sw * 1.6, 560, cx + 215 - (i + 1) * 72 + sw * 1.6, 520);
  g.closePath(); fillStroke(g, lg(g, 0, 0, 0, 560, [[0, '#7a8a4a'], [1, '#4a5a28']]), 8);
  g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(cx - 140 + sw * 0.5, 20, 40, 480); g.fillStyle = '#5a3a22'; g.fillRect(cx - 175, 60, 350, 34); };
// ---------- HUD ----------
/** old city record scroll: "STRASBOURG 1518" + text lines + little dancing doodles; k = unroll */
export const scroll = (k) => (g, dw) => { const cx = dw / 2, h = 140 + 620 * C(k);
  g.beginPath(); g.roundRect(cx - 330, 500 - h / 2, 660, h, 10); fillStroke(g, lg(g, 0, 500 - h / 2, 0, 500 + h / 2, [[0, '#f6e6c0'], [1, '#e8d0a0']]), 8);
  g.save(); g.beginPath(); g.rect(cx - 330, 500 - h / 2 + 20, 660, h - 40); g.clip();
  txt(g, 'STRASBOURG', cx, 230, 76, '#6a2a1e', 'center', 'serif'); txt(g, 'ANNO 1518', cx, 310, 60, '#8a3a24', 'center', 'serif');
  g.strokeStyle = '#8a6a4a'; g.lineWidth = 8; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(cx - 260, 390 + i * 52); g.lineTo(cx + 260 - (i % 3) * 70, 390 + i * 52); g.stroke(); }
  // doodle dancers
  g.strokeStyle = '#6a2a1e'; g.lineWidth = 7; for (let i = 0; i < 3; i++) { const x = cx - 160 + i * 160, y = 760; ell(g, x, y - 50, 16, 16); g.stroke();
    g.beginPath(); g.moveTo(x, y - 34); g.lineTo(x, y + 10); g.moveTo(x, y - 20); g.lineTo(x - 30, y - 50 + (i % 2) * 40); g.moveTo(x, y - 20); g.lineTo(x + 30, y - 50 + ((i + 1) % 2) * 40); g.moveTo(x, y + 10); g.lineTo(x - 22, y + 50); g.moveTo(x, y + 10); g.lineTo(x + 26, y + 44); g.stroke(); }
  g.restore();
  for (const yy of [500 - h / 2, 500 + h / 2]) { g.beginPath(); g.roundRect(cx - 360, yy - 26, 720, 52, 26); fillStroke(g, lg(g, 0, yy - 26, 0, yy + 26, [[0, '#e0c890'], [1, '#a88a58']]), 8); } };
/** stylised Europe (cartoon, not to scale) with a red pin at Strasbourg. k = pin drop */
export const euroMap = (k) => (g, dw) => { panel(g, dw, '#7ac0e8'); g.save(); g.beginPath(); g.roundRect(30, 66, dw - 60, 868, 46); g.clip();
  const sx = dw / 1000; g.save(); g.scale(sx, 1);
  const land = (pts, c = '#9ccc72') => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); fillStroke(g, c, 6); };
  // mainland mass (France-Germany-Poland strip), Iberia, Italy, Scandinavia, British Isles
  land([[230, 470], [300, 400], [360, 330], [430, 300], [520, 290], [640, 280], [820, 260], [1000, 250], [1000, 620], [880, 640], [760, 600], [700, 640], [600, 610], [540, 640], [480, 600], [420, 620], [330, 590], [270, 540]]);
  land([[110, 620], [250, 590], [330, 600], [350, 650], [300, 760], [230, 800], [130, 790], [90, 720]], '#c8d48a'); // Iberia
  land([[560, 640], [600, 620], [640, 660], [700, 760], [760, 820], [740, 860], [700, 840], [640, 760], [580, 700]], '#a8d07a'); // Italy
  land([[560, 240], [600, 120], [700, 70], [780, 90], [760, 170], [700, 230], [650, 270]], '#b8dc8a'); // Scandinavia
  land([[250, 160], [300, 140], [330, 220], [320, 300], [280, 330], [240, 290], [260, 230]], '#a8d07a'); land([[180, 220], [220, 210], [230, 260], [190, 280]], '#a8d07a');
  g.restore();
  // Rhine (blue line) + pin
  const px = 470 * sx, py = 420;
  g.strokeStyle = '#3a8ad0'; g.lineWidth = 9; g.beginPath(); g.moveTo(455 * sx, 600); g.quadraticCurveTo(470 * sx, 470, 480 * sx, 300); g.stroke();
  const d = 1 - C(k); g.save(); g.translate(px, py - 260 * d * d); g.globalAlpha = C(k * 3);
  g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-60, -70, -50, -130, 0, -130); g.bezierCurveTo(50, -130, 60, -70, 0, 0); fillStroke(g, '#e0362f', 8); ball(g, 0, -88, 20, '#ffffff'); g.restore();
  if (k > 0.9) { g.beginPath(); g.roundRect(px - 230, py + 30, 460, 100, 24); fillStroke(g, '#fffaf0', 7); txt(g, 'STRASBOURG', px, py + 82, 64, '#2a2030'); }
  txtO(g, 'EROPA', dw * 0.8, 860, 70, '#ffffff', 10);
  g.restore(); };
/** day counter: little sky panel; ph 0..1 sun arc (night when ph > 0.5), day number */
export const dayCycle = (ph, day) => (g, dw) => { const cx = dw / 2; const night = ph > 0.5;
  g.beginPath(); g.roundRect(cx - 300, 150, 600, 520, 50); fillStroke(g, night ? '#1c2650' : '#8ccaf0', 10);
  g.save(); g.beginPath(); g.roundRect(cx - 295, 155, 590, 510, 46); g.clip();
  const t = night ? (ph - 0.5) * 2 : ph * 2; const ax = cx - 240 + 480 * t, ay = 560 - Math.sin(t * Math.PI) * 300;
  if (night) { g.fillStyle = '#fff'; for (let i = 0; i < 16; i++) g.fillRect(cx - 280 + (i * 97) % 560, 180 + (i * 53) % 300, 6, 6); ball(g, ax, ay, 50, '#fff6dc'); }
  else { g.fillStyle = 'rgba(255,230,120,.5)'; ell(g, ax, ay, 90, 90); g.fill(); ball(g, ax, ay, 60, '#ffd23a'); }
  g.fillStyle = '#5a8a4a'; g.fillRect(cx - 300, 580, 600, 100); g.restore();
  g.beginPath(); g.roundRect(cx - 220, 700, 440, 150, 30); fillStroke(g, '#fffaf0', 8); txt(g, 'HARI KE-' + day, cx, 777, 90, '#c0281e'); };
/** dancer counter: figure icon + number (string) */
export const counter = (label) => (g, dw) => { const cx = dw / 2;
  g.beginPath(); g.roundRect(cx - 360, 260, 720, 420, 50); fillStroke(g, '#fffaf0', 10);
  g.save(); g.translate(cx - 220, 470); g.strokeStyle = OL; g.lineWidth = 16; g.lineCap = 'round'; ball(g, 0, -100, 44, '#e0703a');
  g.beginPath(); g.moveTo(0, -56); g.lineTo(0, 50); g.moveTo(0, -30); g.lineTo(-60, -100); g.moveTo(0, -30); g.lineTo(60, -90); g.moveTo(0, 50); g.lineTo(-40, 130); g.moveTo(0, 50); g.lineTo(50, 120); g.stroke(); g.restore();
  txt(g, label, cx + 90, 450, label.length > 4 ? 150 : 190, '#c0281e'); txt(g, 'ORANG', cx + 90, 600, 70, '#5a4a3a'); };
/** pay card: coins -> music notes. k reveal */
export const payCard = (k) => (g, dw) => { const cx = dw / 2; panel(g, dw, '#fffaf0');
  txt(g, 'SOLUSI PEJABAT:', cx, 170, 66, '#5a4a3a');
  // stage icon
  g.save(); g.translate(cx - 200, 470); g.globalAlpha = C(k * 3); g.beginPath(); g.rect(-150, 0, 300, 70); fillStroke(g, '#c89a5a', 8);
  for (const x of [-130, 130]) { g.beginPath(); g.rect(x - 12, 70, 24, 90); fillStroke(g, '#8a6040', 6); }
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-140 + i * 56, -110); g.lineTo(-112 + i * 56, -110); g.lineTo(-126 + i * 56, -60); g.closePath(); fillStroke(g, ['#d23a32', '#f2b530', '#2f6a9a'][i % 3], 4); }
  txt(g, 'PANGGUNG', 0, 230, 54, '#2a2030'); g.restore();
  // drum + flute + notes
  g.save(); g.translate(cx + 200, 470); g.globalAlpha = C(k * 3 - 0.8); ell(g, 0, -40, 90, 26); fillStroke(g, '#f4ead8', 6); g.beginPath(); g.moveTo(-90, -40); g.lineTo(-90, 60); g.quadraticCurveTo(0, 90, 90, 60); g.lineTo(90, -40); fillStroke(g, '#b8482e', 6);
  g.font = 'bold 90px serif'; g.fillStyle = OL; g.textAlign = 'center'; g.fillText('♪', -70, -110); g.fillText('♫', 60, -130); txt(g, 'MUSIK', 0, 230, 54, '#2a2030'); g.restore();
  // coins
  g.save(); g.globalAlpha = C(k * 3 - 1.6); for (let i = 0; i < 5; i++) { ell(g, cx - 120 + i * 60, 830 - (i % 2) * 20, 46, 18); fillStroke(g, '#f2c230', 6); txt(g, '¤', cx - 120 + i * 60, 832 - (i % 2) * 20, 30, '#a07a10'); } txt(g, 'DIBAYAR', cx, 740, 60, '#a07a10'); g.restore(); };
/** evidence board: centre card 1518; GAGAL PANEN, WABAH, STRES linked by red string; RACUN JAMUR? with dashed string + ? */
export const evidence = (k) => (g, dw) => { const cx = dw / 2;
  g.beginPath(); g.roundRect(24, 60, dw - 48, 880, 40); fillStroke(g, '#c89a62', 10);
  g.fillStyle = 'rgba(90,60,20,.18)'; for (let i = 0; i < 300; i++) g.fillRect((i * 97) % dw, 60 + (i * 61) % 880, 4, 4);
  const nodes = [[cx, 500, '1518', '#fff6c8', '#c0281e', 120], [cx - 230, 230, 'GAGAL\nPANEN', '#ffffff', '#2a2030', 56], [cx + 230, 230, 'WABAH', '#ffffff', '#2a2030', 60], [cx - 230, 780, 'STRES', '#ffd8e0', '#c0281e', 64], [cx + 230, 780, 'RACUN\nJAMUR?', '#e8e8e8', '#7a7a80', 52]];
  const show = (i) => C(k * 6 - i);
  g.strokeStyle = '#d82a2a'; g.lineWidth = 10;
  for (let i = 1; i < 5; i++) { const t = show(i + 0.5); if (t <= 0) continue; const [x, y] = nodes[i]; g.setLineDash(i === 4 ? [26, 20] : []); g.strokeStyle = i === 4 ? '#8a8a90' : '#d82a2a';
    g.beginPath(); g.moveTo(cx, 500); g.lineTo(cx + (x - cx) * t, 500 + (y - 500) * t); g.stroke(); } g.setLineDash([]);
  nodes.forEach(([x, y, s, bg, fc, size], i) => { const a = show(i); if (a <= 0) return; g.save(); g.translate(x, y); g.rotate((i % 2 ? -1 : 1) * 0.05); g.globalAlpha = a; const w = i ? 300 : 340, h = i ? 190 : 210;
    g.beginPath(); g.rect(-w / 2, -h / 2, w, h); fillStroke(g, bg, 7); s.split('\n').forEach((l, j, A) => txt(g, l, 0, (j - (A.length - 1) / 2) * size * 1.1, size, fc)); ball(g, 0, -h / 2 + 8, 16, '#e0362f');
    if (i === 4 && k > 0.95) txtO(g, '?', 120, -60, 120, '#e0362f', 10); g.restore(); });
  if (k > 0.85) { g.save(); g.translate(cx - 230, 780); g.strokeStyle = '#2bb34a'; g.lineWidth = 14; g.beginPath(); g.ellipse(0, 0, 190, 130, 0, 0, Math.PI * 2 * C((k - 0.85) / 0.15)); g.stroke(); g.restore(); } };
/** two signs IKUT (green) / KABUR (red) */
export const choices = (k) => (g, dw) => { const cx = dw / 2;
  [['IKUT', '#2fbf5a', -1], ['KABUR', '#e0362f', 1]].forEach(([s, c, d], i) => { const a = C(k * 2 - i * 0.6); if (a <= 0) return; g.save(); g.translate(cx + d * 225, 500); g.rotate(d * 0.06); g.scale(0.7 + 0.3 * a, 0.7 + 0.3 * a); g.globalAlpha = a;
    g.beginPath(); g.rect(-12, 60, 24, 260); fillStroke(g, '#8a6040', 6); g.beginPath(); g.roundRect(-200, -130, 400, 230, 30); fillStroke(g, c, 10); txtO(g, s, 0, -15, 110, '#ffffff', 14); g.restore(); }); };
/** distant crowd card (asp 2.4, feet at bottom): 3 rows of small dancers; ph 0..3 step, tired = arms lower */
import { drawChar } from './chars.js';
export const crowdCard = (ph, tired = false) => (g, dw) => { const names = Object.keys(TOWN).filter((n) => n.startsWith('warga') || n === 'troffea');
  for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) { const sd = row * 9 + i; const s = 0.42 - row * 0.06; const x = dw * (0.06 + i * 0.11 + (row % 2) * 0.05), y = 1000 - row * 70;
    const fr = (ph * 15 + sd * 7) % 90; const ps = dancePose(fr, sd, tired ? 0.3 : 1);
    g.save(); g.translate(x - 300 * s, y - 965 * s); g.scale(s, s); drawChar(g, TOWN[names[sd % names.length]], { ...ps, blink: 0 }); g.restore(); } };
