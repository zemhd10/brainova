// Clay props for Kampungeri episodes. Each returns a THREE.Group (origin at its base/centre).
export function makeProps(api, C) {
  const { THREE } = api; const { mesh, sph, cap, lump, toonOf } = C.K; const tex = C.tex;
  const textTex = (lines, w = 512, h = 512, bg = '#e9dcc0', fg = '#3a2414', font = 'bold 64px sans-serif', ruled = false) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    if (ruled) { g.strokeStyle = 'rgba(60,90,160,.35)'; g.lineWidth = 3; for (let y = 70; y < h; y += 58) { g.beginPath(); g.moveTo(20, y); g.lineTo(w - 20, y); g.stroke(); } g.strokeStyle = 'rgba(200,60,60,.5)'; g.beginPath(); g.moveTo(70, 0); g.lineTo(70, h); g.stroke(); }
    g.fillStyle = fg; g.font = font; g.textBaseline = 'middle';
    lines.forEach((l, i) => { const t = typeof l === 'string' ? { t: l } : l; g.save(); g.fillStyle = t.c || fg; g.font = t.f || font; g.textAlign = t.a || 'center';
      g.fillText(t.t, t.a === 'left' ? 90 : w / 2, t.y ?? (h / 2 + (i - (lines.length - 1) / 2) * (h / (lines.length + 0.8)))); g.restore(); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  // post: height of the board centre above the ground (sign planted on a wooden stake); without post the origin is the board centre
  function sign(lines, post) { const G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    mesh(lump(new THREE.BoxGeometry(0.62, 0.42, 0.04, 8, 6, 1), 0.006), '#8a5a32', B);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.36), toonOf({ map: textTex(lines, 560, 360, '#e9d6a8', '#6a1a12', 'bold 52px sans-serif') })); face.position.z = 0.022; B.add(face);
    if (post) { B.position.y = post; const st = mesh(lump(new THREE.BoxGeometry(0.06, post, 0.05, 2, 6, 2), 0.004), '#6a4426', G); st.position.set(0, post / 2 - 0.05, -0.05); }
    return G; }
  function stick() { const G = new THREE.Group(); const s = mesh(cap(0.018, 0.3, 0.002), '#7a4a26', G); s.position.y = 0.17; return G; }
  function rantang(cols = ['#d8392b', '#e6a229', '#2f7d5a']) { const G = new THREE.Group();
    cols.forEach((c, i) => { mesh(lump(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 28, 2), 0.004), toonOf({ color: c, roughness: 0.45 }), G, 0, 0.05 + i * 0.105, 0);
      const r = mesh(new THREE.TorusGeometry(0.121, 0.008, 6, 28), '#d9d9d9', G, 0, 0.1 + i * 0.105, 0); r.rotation.x = Math.PI / 2; });
    mesh(lump(new THREE.CylinderGeometry(0.11, 0.12, 0.03, 28), 0.003), '#d9d9d9', G, 0, 0.33, 0);
    const h = mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 24, Math.PI), '#bdbdbd', G, 0, 0.34, 0); return G; }
  function gorengan(n = 6) { const G = new THREE.Group(); mesh(lump(new THREE.CylinderGeometry(0.16, 0.12, 0.03, 28), 0.004), '#f2efe8', G, 0, 0.015, 0);
    if (n === 1) { bakwan(G, 0, 0.05, 0); return G; }
    for (let i = 0; i < n; i++) { const a = i * 1.05; const g = mesh(sph(0.05, 14, 0.008, i), i % 2 ? '#c98a3a' : '#b36f28', G, Math.cos(a) * 0.07, 0.05, Math.sin(a) * 0.07, 1.3, 0.6, 0.9); g.rotation.y = a; } return G; }
  // one bakwan (lumpy vegetable fritter) with bits of carrot and cabbage; added to G at (x, y, z)
  function bakwan(G = new THREE.Group(), x = 0, y = 0, z = 0) { const b = mesh(sph(0.07, 18, 0.014, 3), '#c0782c', G, x, y, z, 1.25, 0.5, 1.05);
    [[0.03, 0.02, '#e8742a'], [-0.04, -0.01, '#8ab84a'], [0.0, -0.04, '#e8742a'], [-0.02, 0.04, '#d8c060']].forEach(([a, c, col], i) => mesh(sph(0.014, 8, 0.002, i), col, G, x + a, y + 0.03, z + c, 1.6, 0.5, 0.8));
    return G; }
  const batik = () => tex((g) => { g.fillStyle = '#6a2a1a'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#e0b060'; g.lineWidth = 6;
    for (let x = 0; x < 256; x += 64) for (let y = 0; y < 256; y += 64) { g.beginPath(); g.arc(x + 32, y + 32, 20, 0, 7); g.stroke(); g.beginPath(); g.arc(x + 32, y + 32, 7, 0, 7); g.stroke(); } }, [1, 1]);
  function bookClosed() { const G = new THREE.Group(); const cover = toonOf({ map: batik() }); mesh(new THREE.BoxGeometry(0.26, 0.035, 0.34), [toonOf({ color: '#f2ead8' }), toonOf({ color: '#f2ead8' }), cover, cover, toonOf({ color: '#f2ead8' }), toonOf({ color: '#5a2214' })], G); return G; }
  function bookOpen(names, title = 'ARISAN', sub = 'Giliran tuan rumah:') { const G = new THREE.Group(); const cover = toonOf({ map: batik() });
    mesh(new THREE.BoxGeometry(0.56, 0.02, 0.38), cover, G, 0, 0.01, 0);
    const lines = [{ t: title, f: 'bold 54px sans-serif', y: 50 }, { t: sub, f: 'italic 34px sans-serif', y: 112, a: 'left' }]
      .concat(names.map((n, i) => ({ t: `${i + 1}. ${n.t}`, y: 180 + i * 58, a: 'left', f: n.big ? 'bold 52px sans-serif' : '38px sans-serif', c: n.big ? '#b01818' : '#2a2a6a' })));
    for (const s of [-1, 1]) { const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.36), toonOf({ map: s > 0 ? textTex(lines, 512, 700, '#f4ecda', '#2a2a6a', '38px sans-serif', true) : textTex([], 512, 700, '#f4ecda', '#2a2a6a', '38px sans-serif', true) }));
      pg.rotation.x = -Math.PI / 2; pg.rotation.y = -s * 0.06; pg.position.set(s * 0.135, 0.028, 0); G.add(pg); }
    return G; }
  function phone() { const G = new THREE.Group(); mesh(new THREE.BoxGeometry(0.06, 0.012, 0.11), '#1d1f2a', G); const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.09), new THREE.MeshBasicMaterial({ color: '#bfe3ff' })); sc.rotation.x = -Math.PI / 2; sc.position.y = 0.007; G.add(sc); return G; }
  return { sign, stick, rantang, gorengan, bakwan, bookClosed, bookOpen, phone, textTex };
}
