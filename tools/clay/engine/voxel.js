// Voxel character kit: describe a part as layered shapes (later layers win), rasterise to cubes,
// drop hidden interior cubes, draw with one InstancedMesh per part. Characters face +z.
export function makeVoxel(api, V = 0.032) {
  const { THREE } = api;
  const geo = new THREE.BoxGeometry(V * 0.995, V * 0.995, V * 0.995);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0 });
  // shapes: return true when point (x,y,z) is inside
  const S = {
    box: (cx, cy, cz, hx, hy, hz, r = 0) => (x, y, z) => { const qx = Math.max(Math.abs(x - cx) - hx + r, 0), qy = Math.max(Math.abs(y - cy) - hy + r, 0), qz = Math.max(Math.abs(z - cz) - hz + r, 0);
      return Math.hypot(qx, qy, qz) <= r && Math.abs(x - cx) <= hx && Math.abs(y - cy) <= hy && Math.abs(z - cz) <= hz; },
    ell: (cx, cy, cz, rx, ry, rz) => (x, y, z) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2 <= 1,
    cyl: (cx, cz, r, y0, y1) => (x, y, z) => y >= y0 && y <= y1 && (x - cx) ** 2 + (z - cz) ** 2 <= r * r,
    and: (...fs) => (x, y, z) => fs.every((f) => f(x, y, z)),
    not: (f) => (x, y, z) => !f(x, y, z),
  };
  const hex = (c) => new THREE.Color(c);
  // layers: [[shapeFn, colour | (x,y,z)=>colour], ...]; bounds [x0,x1,y0,y1,z0,z1]
  function part(layers, b, jitter = 0.035) {
    const nx = Math.ceil((b[1] - b[0]) / V), ny = Math.ceil((b[3] - b[2]) / V), nz = Math.ceil((b[5] - b[4]) / V);
    const grid = new Array(nx * ny * nz).fill(null); const id = (i, j, k) => (i * ny + j) * nz + k;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) {
      const x = b[0] + (i + 0.5) * V, y = b[2] + (j + 0.5) * V, z = b[4] + (k + 0.5) * V; let c = null;
      for (const [f, col] of layers) if (f(x, y, z)) c = typeof col === 'function' ? col(x, y, z) : col;
      grid[id(i, j, k)] = c; }
    const keep = [];
    const filled = (i, j, k) => i >= 0 && j >= 0 && k >= 0 && i < nx && j < ny && k < nz && grid[id(i, j, k)] !== null;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) {
      if (grid[id(i, j, k)] === null) continue;
      if (filled(i + 1, j, k) && filled(i - 1, j, k) && filled(i, j + 1, k) && filled(i, j - 1, k) && filled(i, j, k + 1) && filled(i, j, k - 1)) continue;
      keep.push([i, j, k]); }
    const m = new THREE.InstancedMesh(geo, mat, keep.length); const o = new THREE.Object3D(); const c = new THREE.Color();
    keep.forEach(([i, j, k], n) => { o.position.set(b[0] + (i + 0.5) * V, b[2] + (j + 0.5) * V, b[4] + (k + 0.5) * V); o.updateMatrix(); m.setMatrixAt(n, o.matrix);
      const h = ((i * 73856093) ^ (j * 19349663) ^ (k * 83492791)) >>> 0; c.copy(hex(grid[id(i, j, k)])).multiplyScalar(1 - jitter + (h % 1000) / 1000 * jitter * 2); m.setColorAt(n, c); });
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; m.castShadow = m.receiveShadow = true; return m;
  }
  // a part hung from a pivot: shapes are written in the part's own space (pivot at origin)
  const pivot = (parent, px, py, pz, mesh) => { const g = new THREE.Group(); g.position.set(px, py, pz); g.add(mesh); parent.add(g); return g; };
  return { V, S, part, pivot };
}
