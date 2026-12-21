// Clay (plasticine) 3D characters built from primitives with hand-made wobble. Each builder returns a THREE.Group facing +z.
export function makeClay(api) {
  const { THREE, toonOf } = api;
  const h3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
  const vn = (x, y, z) => { const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), fx = x - ix, fy = y - iy, fz = z - iz;
    const sm = (t) => t * t * (3 - 2 * t), u = sm(fx), v = sm(fy), w = sm(fz); let o = 0;
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) o += h3(ix + a, iy + b, iz + c) * (a ? u : 1 - u) * (b ? v : 1 - v) * (c ? w : 1 - w);
    return o - 0.5; };
  // displace along normals: lumpy, thumb-pressed clay
  const lump = (geo, amp = 0.012, freq = 9, seed = 1) => { const p = geo.attributes.position, n = geo.attributes.normal; if (!n) geo.computeVertexNormals();
    const nn = geo.attributes.normal;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const d = amp * (vn(x * freq + seed, y * freq, z * freq) + 0.5 * vn(x * freq * 2.3, y * freq * 2.3 + seed, z * freq * 2.3));
      p.setXYZ(i, x + nn.getX(i) * d, y + nn.getY(i) * d, z + nn.getZ(i) * d); }
    geo.computeVertexNormals(); return geo; };
  const mats = {}; const M = (col, rough = 0.85) => mats[col + rough] || (mats[col + rough] = toonOf({ color: col, roughness: rough }));
  const mesh = (geo, col, parent, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo, typeof col === 'string' ? M(col) : col);
    m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const sph = (r, seg = 32, amp = 0.006, seed = 1) => lump(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.75)), amp, 10, seed);
  const cap = (r, l, amp = 0.006, seed = 2) => lump(new THREE.CapsuleGeometry(r, l, 10, 20), amp, 10, seed);
  const tor = (R, r, arc = Math.PI * 2) => new THREE.TorusGeometry(R, r, 10, 28, arc);
  // limb between two points
  const limb = (parent, a, b, r, col) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B);
    const m = mesh(cap(r, Math.max(0.001, L), 0.004, a[0] * 7), col, parent); m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return m; };
  const eye = (parent, x, y, z, s = 1, look = [0, 0], pupil = '#2a1e3a') => {
    mesh(sph(0.045 * s, 20, 0.001), '#fbfaf6', parent, x, y, z, 1, 1.12, 0.55);
    mesh(sph(0.03 * s, 16, 0.001), pupil, parent, x + look[0] * 0.01 * s, y - 0.004 * s + look[1] * 0.008, z + 0.02 * s, 1, 1.15, 0.5);
    mesh(sph(0.009 * s, 8, 0), '#ffffff', parent, x - 0.01 * s, y + 0.014 * s, z + 0.034 * s, 1, 1, 0.6); };
  const closedEye = (parent, x, y, z, s = 1) => { const m = mesh(tor(0.026 * s, 0.006 * s, Math.PI), '#2a2026', parent, x, y, z); m.rotation.z = Math.PI; };
  const smile = (parent, x, y, z, r = 0.025, col = '#3a1e24') => { const m = mesh(tor(r, 0.0065, Math.PI * 0.8), col, parent, x, y, z); m.rotation.z = Math.PI + Math.PI * 0.1; };
  const blush = (parent, x, y, z) => mesh(sph(0.03, 12, 0), '#f2a0a8', parent, x, y, z, 1.3, 0.7, 0.3);

  function pocong(o = {}) {
    const G = new THREE.Group(); const CL = '#f6efe2';
    const prof = [[0.001, 0], [0.16, 0.01], [0.21, 0.06], [0.16, 0.13], [0.23, 0.24], [0.27, 0.46], [0.255, 0.68], [0.2, 0.8], [0.27, 0.9], [0.3, 1.06], [0.28, 1.22], [0.2, 1.33], [0.08, 1.38], [0.001, 1.39]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    const body = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(70), 64);
    { const p = body.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z), r = Math.hypot(x, z);
        const band = y > 0.2 && y < 0.78 ? Math.sin((y - 0.2) / 0.58 * Math.PI) : (y > 0.9 && y < 1.3 ? 0.35 * Math.sin((y - 0.9) / 0.4 * Math.PI) : 0);
        const fold = 1 + band * (0.045 * Math.sin(a * 7 + y * 3) + 0.025 * Math.sin(a * 13 - y * 5)) * (Math.abs(a) < 0.9 && y > 0.85 ? 0.2 : 1);
        p.setXYZ(i, x * fold, y, z * fold); } body.computeVertexNormals(); }
    { const p = body.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const k = 1 + 0.06 * vn(x * 2.2 + 4, y * 2.2, z * 2.2) * (y < 0.8 ? 1 : 0.4); p.setXYZ(i, x * k + 0.03 * y * y, y, z * k); } body.computeVertexNormals(); }
    lump(body, 0.02, 7, 3); lump(body, 0.006, 22, 9);
    // kain di balik lubang wajah ditekan ke dalam supaya tidak menembus wajah (perbaikan bug ep22: wajah belang; desain sama)
    { const p = body.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i); if (z <= 0) continue; const q2 = (p.getX(i) / 0.165) ** 2 + ((p.getY(i) - 1.07) / 0.178) ** 2;
        if (q2 < 1) p.setZ(i, Math.min(z, 0.2 + 0.03 * q2)); } body.computeVertexNormals(); }
    mesh(body, CL, G);
    for (const [y, R] of [[0.8, 0.205], [0.135, 0.165]]) { const t = mesh(lump(tor(R, 0.026), 0.004), '#d6ccb6', G, 0, y, 0); t.rotation.x = Math.PI / 2; }
    mesh(sph(0.06, 16, 0.004), '#e6dfcf', G, 0, 1.39, 0);
    for (const s of [-1, 1]) { const e = mesh(sph(0.05, 16, 0.003), CL, G, s * 0.05, 1.5, 0, 0.45, 1.6, 0.35); e.rotation.z = -s * 0.5; }
    // face hole
    const F = new THREE.Group(); F.position.set(0, 1.07, 0.235); G.add(F);
    const ring = mesh(lump(tor(0.15, 0.03), 0.004), '#e2d6bf', F, 0, 0, 0.025, 1, 1.08, 1);
    mesh(sph(0.15, 32, 0.003), '#dde5cf', F, 0, 0, 0.0, 1, 1.08, 0.42);
    const ex = o.expr || 'smile';
    for (const s of [-1, 1]) { mesh(sph(0.05, 14, 0), '#bfb5cc', F, s * 0.058, 0.02, 0.04, 1.05, 1.0, 0.3);
      if (ex === 'sleep') closedEye(F, s * 0.058, 0.02, 0.075); else eye(F, s * 0.058, 0.025, 0.06, 1, o.look || [0, 0]); blush(F, s * 0.1, -0.045, 0.05); }
    if (ex === 'grin') { const m = mesh(sph(0.03, 14, 0), '#5a2232', F, 0, -0.07, 0.06, 1.1, 0.6, 0.4); mesh(new THREE.BoxGeometry(0.012, 0.012, 0.01), '#ffffff', F, -0.008, -0.06, 0.072); }
    else if (ex === 'memelas') { const m = mesh(tor(0.02, 0.0065, Math.PI * 0.8), '#3a1e24', F, 0, -0.078, 0.062); m.rotation.z = Math.PI * 0.1; }   // mulut melengkung ke bawah (ekspresi saja, sejak ep22)
    else smile(F, 0, -0.058, 0.064, 0.022);
    return G;
  }

  function darto(o = {}) {
    const G = new THREE.Group(); const SK = '#e7bf98', TEE = '#f1ede4', PANTS = '#3f5040';
    // seated legs: hips at y=0
    for (const s of [-1, 1]) { limb(G, [s * 0.1, 0.03, 0], [s * 0.11, 0.03, 0.3], 0.07, PANTS); limb(G, [s * 0.11, 0.03, 0.3], [s * 0.115, -0.27, 0.33], 0.06, PANTS);
      mesh(sph(0.07, 16, 0.004), '#6b4a32', G, s * 0.115, -0.34, 0.37, 0.85, 0.45, 1.35); }
    mesh(cap(0.17, 0.2, 0.008, 4), TEE, G, 0, 0.27, 0, 1.18, 1, 0.82);
    // sarung slung over the shoulder (check pattern texture)
    const [c, g] = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; return [c, c.getContext('2d')]; })();
    g.fillStyle = '#8a2f2f'; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(217,164,65,.75)'; for (let i = 0; i < 128; i += 32) { g.fillRect(i, 0, 10, 128); g.fillRect(0, i, 128, 10); }
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(2, 4);
    const sm = toonOf({ map: tx });
    const sar = mesh(lump(tor(0.17, 0.065), 0.01, 8, 4), sm, G, 0, 0.44, 0.0, 1.12, 1, 0.92); sar.rotation.x = Math.PI / 2 - 0.25;
    const tail = mesh(cap(0.06, 0.22, 0.008, 8), sm, G, 0.11, 0.3, 0.15, 1.3, 1, 0.55); tail.rotation.z = 0.15;
    // arms: short sleeves, hands resting on the lap
    for (const s of [-1, 1]) { mesh(sph(0.075, 16, 0.004), TEE, G, s * 0.2, 0.4, 0, 1, 1, 1); limb(G, [s * 0.21, 0.38, 0.0], [s * 0.23, 0.2, 0.06], 0.045, SK);
      limb(G, [s * 0.23, 0.2, 0.06], [s * 0.1, 0.1, 0.2], 0.042, SK); mesh(sph(0.052, 16, 0.004), SK, G, s * 0.08, 0.09, 0.23); }
    limb(G, [0, 0.42, 0], [0, 0.5, 0], 0.06, SK);
    // head (tilted when asleep)
    const H = new THREE.Group(); H.position.set(0, 0.5, 0); H.rotation.z = o.headTilt ?? 0.22; G.add(H);
    mesh(sph(0.2, 40, 0.005, 6), SK, H, 0, 0.18, 0, 1, 0.96, 0.95);
    for (const s of [-1, 1]) mesh(sph(0.045, 14, 0.003), SK, H, s * 0.2, 0.18, -0.01, 0.5, 1, 0.8);
    mesh(sph(0.19, 24, 0.004), '#2a2226', H, 0, 0.23, -0.04, 1.02, 0.7, 0.92);       // hair under the peci
    const peci = mesh(lump(new THREE.CylinderGeometry(0.148, 0.17, 0.14, 32, 2), 0.004, 8, 2), toonOf({ color: '#1e1d24', roughness: 0.55 }), H, 0, 0.34, -0.01);
    peci.rotation.x = -0.08;
    const fz = 0.178, ex = o.expr || 'sleep';
    for (const s of [-1, 1]) { if (ex === 'sleep') closedEye(H, s * 0.07, 0.2, fz + 0.005); else eye(H, s * 0.07, 0.2, fz - 0.01, 1.05, o.look || [0, 0], '#3a2214');
      const b = mesh(cap(0.01, 0.05, 0.001), '#2a2226', H, s * 0.07, 0.265, fz - 0.012); b.rotation.z = Math.PI / 2 + s * 0.15;
      blush(H, s * 0.12, 0.13, fz - 0.04);
      const mu = mesh(cap(0.022, 0.05, 0.002, 5), '#2a201c', H, s * 0.04, 0.115, fz + 0.012); mu.rotation.z = Math.PI / 2 - s * 0.35; }
    mesh(sph(0.032, 14, 0.002), shadeHex(SK, -0.06), H, 0, 0.15, fz + 0.018);
    if (ex === 'sleep') mesh(sph(0.022, 12, 0), '#4a1e26', H, 0.0, 0.07, fz - 0.005, 1, 1.2, 0.5);
    return G;
  }
  return { pocong, darto, lump, sph, mesh, limb, eye, closedEye, smile, blush, cap, tor, M, vn, toonOf };
}
function shadeHex(hex, k) { const n = parseInt(hex.slice(1), 16); const f = (c) => Math.max(0, Math.min(255, Math.round(c * (1 + k))));
  return '#' + ((1 << 24) + (f(n >> 16) << 16) + (f((n >> 8) & 255) << 8) + f(n & 255)).toString(16).slice(1); }
