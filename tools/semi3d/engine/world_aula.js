// Series "Panggilan Jam Empat S2" (LOCKED for part 1-2): aula sekolah setelah gladi resik pensi (origin only).
// Stage back (z -10.5..-6, top y=0.9), mixer desk at (0,0,4), school horn speaker on the right wall (x=6.75,y=4.1,z=-1.5),
// stage speakers at x=±4.3, door front-left (x=-4.5, z=11). State: {lamp, hall, laptop, cables, reel:[x,y,z,rx,rz], spk, tegarMic}
import { makeKit } from './wkit.js';
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, glow, P, cv } = api; const K = makeKit(api);
  const W = new THREE.Group(); scene.add(W); const R = P.rng(77);
  const flat = (w, d, mat, x, y, z, par = W) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const planks = (() => { const [c, g] = cv(256, 256); for (let i = 0; i < 8; i++) { g.fillStyle = ['#b07a4a', '#a8703f', '#b8834f', '#a26a3c'][i % 4]; g.fillRect(0, i * 32, 256, 32);
    g.fillStyle = 'rgba(60,30,10,.35)'; g.fillRect(0, i * 32, 256, 2); g.fillRect((i * 97) % 256, i * 32, 2, 32); } return c; })();
  // floor + walls
  flat(14, 22, toon({ map: K.tx(planks, 5, 8) }), 0, 0, 0);
  const wallM = toon({ map: K.tx(K.wall('#d9d4e8', '#6a5f8a', 9, 70), 2, 1) });
  add(tbox(14, 6, 0.3, 2), wallM, 0, 3, -10.65, W, { cast: false });
  add(tbox(0.3, 6, 22, 2), wallM, -7.15, 3, 0, W, { cast: false }); add(tbox(0.3, 6, 22, 2), wallM, 7.15, 3, 0, W, { cast: false });
  // front wall with doorway at x=-4.5
  add(tbox(1.35, 6, 0.3, 2), wallM, -6.32, 3, 11.15, W, { cast: false }); add(tbox(9.85, 6, 0.3, 2), wallM, 2.07, 3, 11.15, W, { cast: false });
  add(tbox(1.6, 3.6, 0.3, 2), wallM, -4.5, 4.2, 11.15, W, { cast: false });
  const doorGlow = add(new THREE.PlaneGeometry(1.6, 2.4), glow('#e6e2f4'), -4.5, 1.2, 11.42, W, { cast: false }); doorGlow.rotation.y = Math.PI;
  for (const dx of [-0.85, 0.85]) add(new THREE.BoxGeometry(0.1, 2.4, 0.36), toon({ color: '#5a4a3a' }), -4.5 + dx, 1.2, 11.15, W);
  const ceil = add(new THREE.PlaneGeometry(14, 22), toon({ color: '#3a3448' }), 0, 6, 0, W, { cast: false }); ceil.rotation.x = Math.PI / 2;
  // windows (late afternoon sky) along both side walls
  const winTex = (() => { const [c, g] = cv(128, 256); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#6a6ac8'); gr.addColorStop(0.6, '#d890b8'); gr.addColorStop(1, '#ffc48a'); g.fillStyle = gr; g.fillRect(0, 0, 128, 256);
    g.fillStyle = '#4a3f5e'; g.fillRect(60, 0, 8, 256); g.fillRect(0, 124, 128, 8); return c; })();
  const winM = new THREE.MeshBasicMaterial({ map: K.tx(winTex, 1, 1) });
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = 7.5 - i * 4.2; const w = add(new THREE.PlaneGeometry(1.4, 2.0), winM, s * 6.92, 3.6, z, W, { cast: false }); w.rotation.y = -s * Math.PI / 2;
    const fr = add(new THREE.BoxGeometry(0.06, 2.16, 1.56), toon({ color: '#f2efe8' }), s * 6.99, 3.6, z, W, { cast: false }); fr.material.side = THREE.DoubleSide; }
  // ---------- STAGE ----------
  add(tbox(12, 0.9, 4.5, 2), toon({ map: K.tx(planks, 4, 2) }), 0, 0.45, -8.25, W);
  add(new THREE.BoxGeometry(12.02, 0.9, 0.04), toon({ color: '#2a2438' }), 0, 0.45, -5.99, W, { cast: false });
  for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(1.2, 0.3, 0.4), toon({ color: '#8a5a3a' }), 6.6, 0.15 + i * 0.3, -6.3 - i * 0.4, W);
  const curtain = toon({ color: '#9a2a3a' }); const curtTex = (() => { const [c, g] = cv(256, 64); for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#a8303f' : '#7e1f2e'; g.fillRect(i * 16, 0, 16, 64); } return c; })();
  const curtM = toon({ map: K.tx(curtTex, 2, 1) });
  for (const s of [-1, 1]) add(tbox(1.4, 5.1, 0.3, 2), curtM, s * 5.4, 3.45, -6.3, W);
  add(new THREE.BoxGeometry(12, 0.9, 0.3), curtM, 0, 5.5, -6.3, W);
  const banner = add(new THREE.PlaneGeometry(7, 1.1), K.textMat('PENSI SMA HARAPAN 2026', 1400, 220, '#2b2a6a', '#ffe58a', 'bold 120px sans-serif', false, '#ffe58a'), 0, 3.9, -10.48, W, { cast: false });
  // truss + stage lights
  add(new THREE.BoxGeometry(11, 0.14, 0.14), toon({ color: '#9aa0aa' }), 0, 4.9, -7.2, W, { cast: false });
  const cans = [], spot = [];
  const cols = ['#5a7aff', '#c05aff', '#ffb05a', '#5a7aff', '#c05aff'];
  for (let i = 0; i < 5; i++) { const x = -4 + i * 2; const c = add(new THREE.CylinderGeometry(0.13, 0.16, 0.3, 10), toon({ color: '#2a2a32' }), x, 4.7, -7.2, W, { cast: false });
    c.rotation.x = 0.5; const lens = add(new THREE.CircleGeometry(0.11, 12), glow(cols[i]), x, 4.58, -7.0, W, { cast: false }); lens.rotation.x = Math.PI / 2 + 0.5; cans.push(lens);
    if (i % 2 === 0) { const L = new THREE.PointLight(cols[i], 7, 9, 1.4); L.position.set(x, 4.0, -6.8); scene.add(L); spot.push(L); } }
  // stage speakers (front faces +z)
  const spkTex = (() => { const [c, g] = cv(128, 220); g.fillStyle = '#1c1c22'; g.fillRect(0, 0, 128, 220);
    for (const [y, r] of [[60, 34], [150, 50]]) { g.fillStyle = '#0c0c10'; g.beginPath(); g.arc(64, y, r + 6, 0, 7); g.fill(); g.fillStyle = '#34343c'; g.beginPath(); g.arc(64, y, r, 0, 7); g.fill(); g.fillStyle = '#15151a'; g.beginPath(); g.arc(64, y, r * 0.35, 0, 7); g.fill(); } return c; })();
  const spkM = [toon({ color: '#1c1c22' }), toon({ color: '#1c1c22' }), toon({ color: '#1c1c22' }), toon({ color: '#1c1c22' }), toon({ map: K.tx(spkTex, 1, 1) }), toon({ color: '#1c1c22' })];
  const stageLed = [];
  for (const s of [-1, 1]) { add(new THREE.BoxGeometry(0.7, 1.2, 0.6), spkM, s * 4.3, 1.5, -6.7, W); stageLed.push(add(new THREE.SphereGeometry(0.025, 6, 4), glow('#33ff66'), s * 4.3 + 0.25, 2.0, -6.39, W, { cast: false })); }
  // mic stand centre stage
  add(new THREE.CylinderGeometry(0.015, 0.015, 1.45, 6), toon({ color: '#2a2a2a' }), -0.6, 0.9 + 0.72, -7.3, W);
  add(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 12), toon({ color: '#2a2a2a' }), -0.6, 0.915, -7.3, W);
  add(new THREE.SphereGeometry(0.045, 8, 6), toon({ color: '#555' }), -0.6, 2.38, -7.25, W);
  // ---------- SCHOOL HORN SPEAKER (right wall) ----------
  const H = new THREE.Group(); H.position.set(6.75, 4.1, -1.5); W.add(H);
  add(new THREE.BoxGeometry(0.3, 0.1, 0.1), toon({ color: '#6a6a70' }), 0.12, 0.22, 0, H); add(new THREE.BoxGeometry(0.06, 0.3, 0.1), toon({ color: '#6a6a70' }), 0.28, 0.1, 0, H);
  const hornM = toon({ color: '#a9aeba', side: THREE.DoubleSide });
  const horn = add(new THREE.CylinderGeometry(0.42, 0.1, 0.62, 24, 1, true), hornM, -0.25, 0, 0, H); horn.rotation.z = -Math.PI / 2;
  const rim = add(new THREE.TorusGeometry(0.42, 0.03, 6, 24), toon({ color: '#8a8f9c' }), -0.56, 0, 0, H); rim.rotation.y = Math.PI / 2;
  const throat = add(new THREE.CircleGeometry(0.1, 12), toon({ color: '#1a1a20' }), 0.05, 0, 0, H, { cast: false }); throat.rotation.y = -Math.PI / 2;
  add(new THREE.CylinderGeometry(0.14, 0.14, 0.2, 12), toon({ color: '#8a8f9c' }), 0.13, 0, 0, H).rotation.z = Math.PI / 2;
  const spkLed = add(new THREE.SphereGeometry(0.03, 8, 6), glow('#ff3030'), 0.12, 0.17, 0.0, H, { cast: false });
  const hornLight = new THREE.PointLight('#9fb4ff', 0, 5, 1.6); hornLight.position.set(5.9, 4.0, -1.5); scene.add(hornLight);
  // ---------- MIXER DESK ----------
  const D = new THREE.Group(); D.position.set(0, 0, 4); W.add(D);
  add(new THREE.BoxGeometry(1.9, 0.06, 0.85), toon({ color: '#3a3a44' }), 0, 0.76, 0, D);
  for (const [x, z] of [[-0.88, -0.36], [0.88, -0.36], [-0.88, 0.36], [0.88, 0.36]]) add(new THREE.CylinderGeometry(0.025, 0.025, 0.76, 6), toon({ color: '#9aa0aa' }), x, 0.38, z, D);
  const mixTex = (() => { const [c, g] = cv(256, 128); g.fillStyle = '#2a2c34'; g.fillRect(0, 0, 256, 128);
    for (let i = 0; i < 12; i++) { const x = 14 + i * 20; for (let k = 0; k < 3; k++) { g.fillStyle = ['#e04a3a', '#ffd23a', '#9ab0ff'][k]; g.beginPath(); g.arc(x, 16 + k * 18, 5, 0, 7); g.fill(); }
      g.fillStyle = '#111'; g.fillRect(x - 2, 66, 4, 50); g.fillStyle = '#ddd'; g.fillRect(x - 6, 76 + (i * 13) % 30, 12, 8); } return c; })();
  add(new THREE.BoxGeometry(0.95, 0.07, 0.5), [toon({ color: '#2a2c34' }), toon({ color: '#2a2c34' }), toon({ map: K.tx(mixTex, 1, 1) }), toon({ color: '#2a2c34' }), toon({ color: '#2a2c34' }), toon({ color: '#2a2c34' })], -0.25, 0.825, 0.02, D);
  add(new THREE.BoxGeometry(0.42, 0.02, 0.3), toon({ color: '#b8bcc6' }), 0.6, 0.8, 0.05, D);
  const scrTex = (() => { const [c, g] = cv(256, 170); g.fillStyle = '#121a2e'; g.fillRect(0, 0, 256, 170); g.fillStyle = '#1f2c4a'; g.fillRect(0, 0, 256, 22);
    g.fillStyle = '#7fd0ff'; g.font = 'bold 14px sans-serif'; g.fillText('PLAYLIST GLADI', 10, 16);
    for (let i = 0; i < 6; i++) { g.fillStyle = i === 1 ? '#2f6aff' : '#1a2440'; g.fillRect(8, 30 + i * 22, 240, 18); g.fillStyle = '#d8e4ff'; g.font = '12px sans-serif'; g.fillText(['01 IZIN CEK MIK', '02 TEGAR - HADIR', '03 SALSA - HADIR', '04 BIMO - HADIR', '05 RANI - HADIR', '06 GALIH - HADIR'][i], 14, 43 + i * 22); }
    g.fillStyle = '#ffd23a'; g.fillRect(8, 160, 120, 5); return c; })();
  const scrM = new THREE.MeshBasicMaterial({ map: K.tx(scrTex, 1, 1) });
  const blankTex = (() => { const [c, g] = cv(256, 170); g.fillStyle = '#121a2e'; g.fillRect(0, 0, 256, 170); g.fillStyle = '#1f2c4a'; g.fillRect(0, 0, 256, 22); g.fillStyle = '#7fd0ff'; g.font = 'bold 14px sans-serif'; g.fillText('PLAYLIST', 10, 16); return c; })();
  const scrMaps = { list: scrM.map, blank: K.tx(blankTex, 1, 1) };
  const scr = add(new THREE.PlaneGeometry(0.4, 0.27), scrM, 0.6, 0.94, -0.12, D, { cast: false }); scr.rotation.x = -0.25;
  const scrBack = add(new THREE.BoxGeometry(0.42, 0.29, 0.012), toon({ color: '#b8bcc6' }), 0.6, 0.94, -0.128, D); scrBack.rotation.x = -0.25;
  const scrLight = new THREE.PointLight('#8fb8ff', 0, 2.2, 1.5); scrLight.position.set(0.6, 1.05, 4.15); scene.add(scrLight);
  // headphones on desk
  const hp = add(new THREE.TorusGeometry(0.1, 0.02, 6, 14, Math.PI), toon({ color: '#1a1a1a' }), -0.75, 0.84, 0.15, D); hp.rotation.x = -Math.PI / 2 + 0.3;
  // cables: desk -> floor -> stage (visible when plugged), loose ends on desk when pulled
  const cabM = toon({ color: '#141418' }); const plugged = [], loose = [];
  for (let i = 0; i < 4; i++) { const x = -0.6 + i * 0.12;
    const a = add(new THREE.CylinderGeometry(0.012, 0.012, 0.8, 5), cabM, x, 0.42, -0.42, D, { cast: false }); a.rotation.x = 0.15; plugged.push(a);
    const b = add(new THREE.BoxGeometry(0.03, 0.02, 9.8), cabM, x * 1.5 - 0.5 + i * 0.3, 0.06, -5.3, D, { cast: false }); plugged.push(b);
    const l = add(new THREE.CylinderGeometry(0.012, 0.012, 0.35, 5), cabM, x + 0.05 * i, 0.81, 0.28 + i * 0.02, D, { cast: false }); l.rotation.z = Math.PI / 2 - 0.3 + i * 0.2; loose.push(l);
    const pl = add(new THREE.CylinderGeometry(0.02, 0.02, 0.07, 6), toon({ color: '#c8a040' }), x + 0.05 * i + 0.17, 0.82, 0.28 + i * 0.02, D, { cast: false }); pl.rotation.z = Math.PI / 2; loose.push(pl); }
  // ---------- CABLE REEL (on stage) ----------
  const reel = new THREE.Group(); W.add(reel);
  for (const s of [-1, 1]) { const d = add(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 18), toon({ color: '#e05a2a' }), 0, 0, s * 0.09, reel); d.rotation.x = Math.PI / 2; }
  const core = add(new THREE.CylinderGeometry(0.15, 0.15, 0.17, 16), toon({ color: '#1a1a1e' }), 0, 0, 0, reel); core.rotation.x = Math.PI / 2;
  const tail = add(new THREE.BoxGeometry(0.5, 0.02, 0.03), cabM, 0.3, -0.17, 0, reel, { cast: false });
  // ---------- chairs (empty rows) + stacks ----------
  const chairM = toon({ color: '#3f5a8a' }), legM = toon({ color: '#8a8f9a' });
  const chair = (x, z) => { add(new THREE.BoxGeometry(0.42, 0.04, 0.4), chairM, x, 0.45, z, W); add(new THREE.BoxGeometry(0.42, 0.4, 0.04), chairM, x, 0.7, z + 0.2, W);
    for (const [dx, dz] of [[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]]) add(new THREE.BoxGeometry(0.03, 0.45, 0.03), legM, x + dx, 0.225, z + dz, W, { cast: false }); };
  for (const z of [-2.6, -1.5, -0.4]) for (let i = 0; i < 6; i++) { chair(-5.6 + i * 0.55, z); chair(2.85 + i * 0.55, z); }
  for (let k = 0; k < 6; k++) add(new THREE.BoxGeometry(0.45, 0.06, 0.45), chairM, -6.5, 0.1 + k * 0.12, 8.5, W);
  // fluorescent ceiling lamps
  const tubes = []; for (let i = 0; i < 4; i++) for (const x of [-3, 3]) tubes.push(add(new THREE.BoxGeometry(1.2, 0.05, 0.12), glow('#f4f6ff'), x, 5.93, 7 - i * 4.5, W, { cast: false }));
  const hallLight = new THREE.PointLight('#f2f0ff', 5, 16, 1.2); hallLight.position.set(0, 5.2, 2); scene.add(hallLight);
  const hallLight2 = new THREE.PointLight('#f2f0ff', 4, 14, 1.2); hallLight2.position.set(0, 5.2, -5); scene.add(hallLight2);
  const tubeOn = new THREE.Color('#f4f6ff'), tubeOff = new THREE.Color('#5a5a6a');
  return {
    state(S, f) {
      const lamp = S.lamp ?? 1, hall = S.hall ?? 1;
      spot.forEach((L) => (L.intensity = 7 * lamp)); cans.forEach((c, i) => c.material.color.set(lamp > 0.4 ? cols[i] : '#2a2a32'));
      hallLight.intensity = 5 * hall * lamp; hallLight2.intensity = 4 * hall * lamp;
      tubes.forEach((t) => t.material.color.copy(tubeOff).lerp(tubeOn, Math.min(1, hall * lamp)));
      const want = scrMaps[S.scr || 'list']; if (scr.material.map !== want) { scr.material.map = want; scr.material.needsUpdate = true; } const lap = S.laptop ?? 0; scrLight.intensity = 2.5 * lap; scr.material.color.setScalar(0.35 + 0.65 * lap);
      const cab = S.cables ?? 1; plugged.forEach((m) => (m.visible = cab > 0.5)); loose.forEach((m) => (m.visible = cab <= 0.5));
      const spk = S.spk ?? 0; spkLed.visible = spk > 0; hornLight.intensity = 3 * spk;
      stageLed.forEach((m) => (m.visible = (S.stageOn ?? 1) > 0));
      const r = S.reel || [1.1, 1.1, -7.0, 0, 0]; reel.position.set(r[0], r[1], r[2]); reel.rotation.set(r[3] || 0, 0, r[4] || 0); reel.visible = S.reelOn !== false;
    },
  };
}
