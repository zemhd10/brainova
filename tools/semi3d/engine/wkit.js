// Shared world-building helpers (painted canvas textures + small props).
export function makeKit(api) {
  const { THREE, add, tbox, toon, cv, P } = api;
  const tx = (c, rx = 1, ry = 1) => P.tex(c, rx, ry);
  const textCanvas = (text, w, h, bg, fg, font = 'bold 120px sans-serif', border) => {
    const [c, g] = cv(w, h); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
    if (border) { g.strokeStyle = border; g.lineWidth = Math.max(6, h * 0.06); g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth); }
    g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
    String(text).split('\n').forEach((ln, i, a) => g.fillText(ln, w / 2, h / 2 + (i - (a.length - 1) / 2) * h / (a.length + 0.3)));
    return c; };
  const textMat = (text, w, h, bg, fg, font, basic = false, border) => {
    const t = tx(textCanvas(text, w, h, bg, fg, font, border)); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    return basic ? new THREE.MeshBasicMaterial({ map: t }) : toon({ map: t }); };
  const tiles = (c1, c2, n = 8, seed = 3) => { const [c, g] = cv(256, 256), r = P.rng(seed); const s = 256 / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? c1 : c2; g.fillRect(i * s, j * s, s, s); g.fillStyle = `rgba(0,0,0,${r() * 0.06})`; g.fillRect(i * s, j * s, s, s); }
    g.strokeStyle = 'rgba(40,30,30,.35)'; g.lineWidth = 2; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, 256); g.moveTo(0, i * s); g.lineTo(256, i * s); g.stroke(); } return c; };
  const wall = (base, line, seed = 1, h = 40) => { const [c, g] = cv(256, 256), r = P.rng(seed); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(0,0,0,${0.02 + r() * 0.05})`; g.beginPath(); g.ellipse(r() * 256, r() * 256, 8 + r() * 30, 5 + r() * 14, 0, 0, 7); g.fill(); }
    g.fillStyle = line; g.fillRect(0, 256 - h, 256, h); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 256 - h, 256, 4); return c; };
  const asphalt = (seed = 5) => { const [c, g] = cv(256, 256), r = P.rng(seed); g.fillStyle = '#6d6f78'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 500; i++) { g.fillStyle = `hsla(230,6%,${30 + r() * 40}%,.5)`; g.fillRect(r() * 256, r() * 256, 2 + r() * 3, 2 + r() * 3); }
    for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(30,30,40,.35)'; g.lineWidth = 2; g.beginPath(); let x = r() * 256, y = r() * 256; g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += r() * 40 - 20; y += r() * 40 - 20; g.lineTo(x, y); } g.stroke(); } return c; };
  const bricks = (base = '#a65a42', seed = 2) => { const [c, g] = cv(256, 256), r = P.rng(seed); g.fillStyle = '#d8cfc0'; g.fillRect(0, 0, 256, 256);
    for (let row = 0; row < 8; row++) for (let i = -1; i < 5; i++) { const x = i * 64 + (row % 2) * 32, y = row * 32; g.fillStyle = base; g.globalAlpha = 0.85 + r() * 0.15; g.fillRect(x + 2, y + 2, 60, 28); } g.globalAlpha = 1; return c; };
  const curtainCanvas = (col = '#f3d27a') => { const [c, g] = cv(256, 256); for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? col : '#e7bd5c'; g.fillRect(i * 16, 0, 16, 256); } return c; };
  // street lamp: pole + glowing head; returns {head, light}
  const lamp = (x, z, h = 4.2, dir = 1, parent) => {
    const pole = toon({ color: '#3d4250' });
    add(new THREE.CylinderGeometry(0.06, 0.08, h, 8), pole, x, h / 2, z, parent);
    add(new THREE.CylinderGeometry(0.04, 0.04, 0.8, 6), pole, x + dir * 0.35, h, z, parent).rotation.z = Math.PI / 2;
    const head = add(new THREE.BoxGeometry(0.42, 0.12, 0.26), new THREE.MeshBasicMaterial({ color: '#ffe7a8' }), x + dir * 0.7, h - 0.06, z, parent, { cast: false });
    const light = new THREE.PointLight('#ffd890', 9, 11, 1.6); light.position.set(x + dir * 0.7, h - 0.3, z); (parent || api.scene).add(light);
    return { head, light };
  };
  const plant = (x, z, s = 1, parent) => { add(new THREE.CylinderGeometry(0.18 * s, 0.14 * s, 0.32 * s, 10), toon({ color: '#b5643a' }), x, 0.16 * s, z, parent);
    for (let i = 0; i < 4; i++) add(new THREE.SphereGeometry(0.2 * s, 10, 8), toon({ color: i % 2 ? '#4f8f3a' : '#3f7a33' }), x + Math.cos(i * 1.6) * 0.1 * s, 0.45 * s + i * 0.05 * s, z + Math.sin(i * 1.6) * 0.1 * s, parent); };
  return { tx, textCanvas, textMat, tiles, wall, asphalt, bricks, curtainCanvas, lamp, plant };
}
