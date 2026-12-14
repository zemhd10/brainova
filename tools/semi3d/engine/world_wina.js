// Uji Semmelweis (15 Des 2026, fakta, Brainova × Arka): world_arka.js (MARKAS di origin, dst.) + 3 zona baru.
//  WB (400,0,0) BANGSAL 1846: ruang bersalin Wina (ilustratif). Lantai kayu x -5..5, z -3..3, dinding kapur krem, 3 jendela tinggi
//               melengkung di dinding belakang z=-3, 6 ranjang besi berseprai putih berjajar di z=-1.9 (x = -4..4 step 1.6),
//               lampu gas dinding. Wastafel + baskom di WASH (4.1, 0, 1.2). state: tone 'cold'|'warm', basin 0..1 (cairan kaporit putih),
//               rule 0..1 (kertas aturan di dinding dekat baskom), torn 0..1 (kertas robek/jatuh).
//  JZ (460,0,0) RUANG JENAZAH: dinding batu gelap, meja bedah di (0,0,-0.6) dengan jenazah tertutup kain putih (tanpa gore),
//               lampu gantung kuning redup, baki alat. state lamp 0..1.
//  RS (520,0,0) RUMAH SAKIT MODERN: ubin putih, wastafel stainless + keran di (0,0,-2.5), dispenser sabun hijau, poster "CUCI TANGAN".
import { buildWorld as baseArka, MK, RF, PT } from './world_arka.js';
import { makeKit } from './wkit.js';
export const WB = [400, 0, 0], JZ = [460, 0, 0], RS = [520, 0, 0], WASH = [4.1, 0, 1.2];
export { MK, RF, PT };
export function buildWorld(api) {
  const { THREE, scene, add, tbox, toon, P, cv } = api; const K = makeKit(api);
  const B = baseArka(api);
  const Z = {}; const mkZone = (name, pos) => { const g = new THREE.Group(); g.position.set(...pos); scene.add(g); Z[name] = { g, lights: [] }; return g; };
  const flat = (w, d, mat, x, y, z, par) => { const m = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, par, { cast: false }); m.rotation.x = -Math.PI / 2; return m; };
  const wb = (w, h, d, x, y, z, m, par) => add(tbox(w, h, d, 2), m, x, y, z, par);
  const L = (zone, c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(x, y, z); Z[zone].g.add(l); Z[zone].lights.push([l, i]); return l; };
  const col = (c) => toon({ color: c });
  // ======================= BANGSAL 1846 =======================
  const W = mkZone('bangsal', WB);
  flat(10.4, 6.4, toon({ map: K.tx(P.planks(71), 4, 3), color: '#d8c0a0' }), 0, 0, 0, W);
  const lime = toon({ map: K.tx(K.wall('#efe6d2', '#d8ccb2', 72, 40), 3, 1) });
  wb(10.4, 3.6, 0.16, 0, 1.8, -3.08, lime, W); wb(0.16, 3.6, 6.4, -5.2, 1.8, 0, lime, W); wb(0.16, 3.6, 6.4, 5.2, 1.8, 0, lime, W);
  add(new THREE.PlaneGeometry(10.4, 6.4), col('#e6dcc6'), 0, 3.6, 0, W, { cast: false }).rotation.x = Math.PI / 2;
  wb(10.4, 0.5, 0.05, 0, 0.25, -2.98, col('#8a6a4a'), W); // wainscot strip
  const winC = (() => { const [c, g] = cv(160, 320); const gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, '#9fb8d8'); gr.addColorStop(1, '#dfe8f2'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(0, 320); g.lineTo(0, 80); g.arc(80, 80, 80, Math.PI, 0); g.lineTo(160, 320); g.closePath(); g.fill();
    g.fillStyle = '#ffffff'; for (let i = 0; i < 26; i++) { g.globalAlpha = 0.6; g.fillRect((i * 53) % 150 + 5, (i * 97) % 300 + 10, 4, 4); } g.globalAlpha = 1;
    g.strokeStyle = '#6a4a32'; g.lineWidth = 9; g.beginPath(); g.moveTo(80, 0); g.lineTo(80, 320); g.moveTo(0, 170); g.lineTo(160, 170); g.moveTo(0, 250); g.lineTo(160, 250); g.stroke();
    g.beginPath(); g.moveTo(4, 320); g.lineTo(4, 80); g.arc(80, 80, 76, Math.PI, 0); g.lineTo(156, 320); g.stroke(); return c; })();
  const winM = new THREE.MeshBasicMaterial({ map: K.tx(winC), transparent: true });
  for (const x of [-3.2, 0, 3.2]) { const w = add(new THREE.PlaneGeometry(1.0, 2.0), winM, x, 2.1, -2.99, W, { cast: false, recv: false }); w.material.polygonOffset = true; w.material.polygonOffsetFactor = -2; }
  // iron beds with white sheets + pillow
  const iron = col('#3a3e46'), sheet = col('#f6f4ee'), pil = col('#ffffff'), blanket = col('#b8c4d0');
  const beds = [];
  for (let i = 0; i < 6; i++) { const x = -4 + i * 1.6, z = -1.9, g = new THREE.Group(); g.position.set(x, 0, z); W.add(g);
    for (const [px, pz, h] of [[-0.42, -0.95, 0.95], [0.42, -0.95, 0.95], [-0.42, 0.95, 0.6], [0.42, 0.95, 0.6]]) add(new THREE.CylinderGeometry(0.025, 0.025, h, 8), iron, px, h / 2, pz, g);
    add(new THREE.BoxGeometry(0.86, 0.04, 0.04), iron, 0, 0.9, -0.95, g); add(new THREE.BoxGeometry(0.86, 0.04, 0.04), iron, 0, 0.56, 0.95, g);
    add(new THREE.BoxGeometry(0.82, 0.14, 1.86), sheet, 0, 0.5, 0, g); add(new THREE.BoxGeometry(0.84, 0.1, 1.1), blanket, 0, 0.58, 0.35, g);
    const p = add(new THREE.SphereGeometry(0.2, 12, 8), pil, 0, 0.62, -0.7, g); p.scale.set(1.6, 0.45, 0.9); beds.push(g); }
  // gas lamps between windows
  for (const x of [-1.6, 1.6]) { add(new THREE.BoxGeometry(0.05, 0.3, 0.05), col('#6a5a3a'), x, 2.4, -2.95, W); add(new THREE.SphereGeometry(0.1, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe8a8' }), x, 2.6, -2.88, W, { cast: false }); }
  // wash stand + basin (near the door, right)
  const WS = new THREE.Group(); WS.position.set(WASH[0], 0, WASH[2]); W.add(WS); WS.rotation.y = -Math.PI / 2;
  wb(0.7, 0.05, 0.45, 0, 0.82, 0, toon({ map: K.tx(P.planks(73), 1, 1) }), WS);
  for (const [x, z] of [[-0.3, -0.18], [0.3, -0.18], [-0.3, 0.18], [0.3, 0.18]]) add(new THREE.BoxGeometry(0.05, 0.82, 0.05), col('#5a3a22'), x, 0.41, z, WS);
  add(new THREE.CylinderGeometry(0.25, 0.16, 0.14, 20, 1, true), toon({ color: '#e8ecf0', side: THREE.DoubleSide }), 0, 0.92, 0, WS);
  add(new THREE.CylinderGeometry(0.16, 0.16, 0.01, 20), col('#d8dce0'), 0, 0.855, 0, WS);
  const liq = add(new THREE.CylinderGeometry(0.235, 0.235, 0.01, 20), toon({ color: '#f2f6ee' }), 0, 0.95, 0, WS, { cast: false });
  add(new THREE.CylinderGeometry(0.08, 0.1, 0.26, 12), col('#c8d0c0'), 0.26, 0.98, -0.1, WS); // jug
  // rule paper on the right wall above the basin
  const ruleC = (() => { const [c, g] = cv(256, 320); g.fillStyle = '#fbf6e4'; g.fillRect(0, 0, 256, 320); g.strokeStyle = '#8a6a3a'; g.lineWidth = 8; g.strokeRect(4, 4, 248, 312);
    g.fillStyle = '#2a2030'; g.font = 'bold 34px serif'; g.textAlign = 'center'; g.fillText('ATURAN', 128, 56); g.fillStyle = '#5a4a3a'; for (let i = 0; i < 7; i++) g.fillRect(36, 90 + i * 30, 184 - (i % 3) * 30, 9);
    g.fillStyle = '#2bb3a3'; g.beginPath(); g.arc(128, 290, 14, 0, 7); g.fill(); return c; })();
  const rule = add(new THREE.PlaneGeometry(0.5, 0.62), toon({ map: K.tx(ruleC) }), 5.1, 1.8, 1.2, W, { cast: false }); rule.rotation.y = -Math.PI / 2;
  rule.material.polygonOffset = true; rule.material.polygonOffsetFactor = -2;
  // door frame (front right)
  wb(0.08, 2.3, 1.1, 5.12, 1.15, -0.5, col('#6a4a32'), W); add(new THREE.PlaneGeometry(1.0, 2.2), col('#7a5a3a'), 5.1, 1.1, -0.5, W, { cast: false }).rotation.y = -Math.PI / 2;
  const lCold = L('bangsal', '#cfe0ff', 4.5, 12, 0, 3, 1.5), lLamp1 = L('bangsal', '#ffd890', 2.2, 6, -1.6, 2.5, -2.4), lLamp2 = L('bangsal', '#ffd890', 2.2, 6, 1.6, 2.5, -2.4);
  // ======================= RUANG JENAZAH =======================
  const J = mkZone('jenazah', JZ);
  flat(7, 6, toon({ map: K.tx(P.stone(81, 60, 10, 50), 3, 3), color: '#7a7a82' }), 0, 0, 0, J);
  const stoneW = toon({ map: K.tx(P.stone(82, 40, 8, 40), 3, 1), color: '#6a6a74' });
  wb(7, 3.2, 0.2, 0, 1.6, -3.1, stoneW, J); wb(0.2, 3.2, 6, -3.5, 1.6, 0, stoneW, J); wb(0.2, 3.2, 6, 3.5, 1.6, 0, stoneW, J);
  add(new THREE.PlaneGeometry(7, 6), col('#2a2a32'), 0, 3.2, 0, J, { cast: false }).rotation.x = Math.PI / 2;
  wb(2.1, 0.12, 0.9, 0, 0.86, -0.6, col('#8a8e96'), J); add(new THREE.BoxGeometry(0.16, 0.8, 0.16), col('#5a5e66'), -0.7, 0.4, -0.6, J); add(new THREE.BoxGeometry(0.16, 0.8, 0.16), col('#5a5e66'), 0.7, 0.4, -0.6, J);
  const body = add(new THREE.CapsuleGeometry(0.24, 1.3, 6, 12), col('#d8dade'), 0, 1.06, -0.6, J); body.rotation.z = Math.PI / 2; body.scale.set(1, 1, 0.8);
  const cloth = add(new THREE.BoxGeometry(2.0, 0.04, 0.86), col('#c8ccd0'), 0, 0.94, -0.6, J);
  wb(0.6, 0.04, 0.35, 1.5, 0.95, -0.4, col('#9aa0aa'), J); add(new THREE.BoxGeometry(0.06, 0.9, 0.06), col('#4a4e56'), 1.5, 0.47, -0.4, J);
  for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(0.22, 0.012, 0.025), col('#d8dce4'), 1.44 + (i % 2) * 0.05, 0.98, -0.52 + i * 0.07, J);
  add(new THREE.CylinderGeometry(0.01, 0.01, 1.0, 6), col('#2a2a30'), 0, 2.7, -0.6, J);
  const jl = add(new THREE.ConeGeometry(0.3, 0.25, 16, 1, true), toon({ color: '#3a3a40', side: THREE.DoubleSide }), 0, 2.15, -0.6, J);
  const bulb = add(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe0a0' }), 0, 2.08, -0.6, J, { cast: false });
  for (const [x, z] of [[-2.6, -2.6], [2.6, -2.6]]) { wb(0.9, 1.8, 0.45, x, 0.9, z, col('#4a3a2e'), J); for (let k = 0; k < 3; k++) add(new THREE.CylinderGeometry(0.06, 0.06, 0.2, 10), col(['#8fb0a0', '#c8b080', '#a0a8c0'][k]), x - 0.25 + k * 0.25, 1.9, z, J); }
  const jL = L('jenazah', '#ffd8a0', 5, 6, 0, 2.0, -0.6); L('jenazah', '#6a7aa8', 1.4, 10, 0, 2.5, 2.5);
  // ======================= RS MODERN =======================
  const R = mkZone('rsmodern', RS);
  flat(7, 6, toon({ map: K.tx(K.tiles('#e8eef2', '#dce4ea', 10, 91), 3, 3) }), 0, 0, 0, R);
  const tileW = toon({ map: K.tx(K.tiles('#f4f8fa', '#e4ecf0', 8, 92), 3, 1) });
  wb(7, 3, 0.14, 0, 1.5, -3.07, tileW, R); wb(0.14, 3, 6, -3.5, 1.5, 0, tileW, R); wb(0.14, 3, 6, 3.5, 1.5, 0, tileW, R);
  add(new THREE.PlaneGeometry(7, 6), col('#f6f8fa'), 0, 3, 0, R, { cast: false }).rotation.x = Math.PI / 2;
  wb(1.2, 0.12, 0.55, 0, 0.88, -2.7, col('#c8d0d8'), R); add(new THREE.BoxGeometry(0.9, 0.08, 0.4), col('#9aa4ae'), 0, 0.95, -2.68, R);
  add(new THREE.BoxGeometry(0.3, 0.82, 0.3), col('#d8e0e6'), 0, 0.41, -2.8, R);
  add(new THREE.CylinderGeometry(0.025, 0.025, 0.3, 8), col('#c8ccd2'), 0, 1.1, -2.9, R); const sp = add(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8), col('#c8ccd2'), 0, 1.24, -2.8, R); sp.rotation.x = Math.PI / 2;
  add(new THREE.BoxGeometry(0.14, 0.26, 0.1), col('#2bb3a3'), 0.45, 1.3, -2.95, R); add(new THREE.BoxGeometry(0.03, 0.06, 0.06), col('#e8f0f0'), 0.45, 1.16, -2.88, R);
  add(new THREE.PlaneGeometry(0.9, 0.6), toon({ color: '#cfe6f2' }), 0, 1.75, -2.99, R, { cast: false }); // mirror
  const posterC = (() => { const [c, g] = cv(256, 360); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 360); g.fillStyle = '#2bb3a3'; g.fillRect(0, 0, 256, 70);
    g.fillStyle = '#ffffff'; g.font = 'bold 38px sans-serif'; g.textAlign = 'center'; g.fillText('CUCI', 128, 34); g.fillText('TANGAN', 128, 66);
    g.fillStyle = '#7ac8f0'; for (let i = 0; i < 6; i++) { const x = 50 + (i % 2) * 156, y = 110 + Math.floor(i / 2) * 82; g.beginPath(); g.arc(x - 25 + (i % 2 ? -52 : 52), y, 28, 0, 7); g.fill(); }
    g.fillStyle = '#2a2030'; g.font = 'bold 22px sans-serif'; for (let i = 0; i < 6; i++) g.fillText(String(i + 1), 128, 112 + Math.floor(i / 2) * 82 + (i % 2) * 22); return c; })();
  add(new THREE.PlaneGeometry(0.55, 0.78), toon({ map: K.tx(posterC) }), 1.1, 1.65, -2.99, R, { cast: false }).material.polygonOffset = true;
  L('rsmodern', '#ffffff', 5, 10, 0, 2.7, 0); L('rsmodern', '#e8fff8', 2, 8, 0, 1.6, 2);
  // ======================= state =======================
  const zones = Object.keys(Z);
  return { state(S, f) {
    const z = S.zone || 'markas', mine = zones.includes(z);
    B.state({ ...S, zone: mine ? '__none' : z }, f);
    for (const n of zones) { const on = n === z; Z[n].g.visible = on; for (const [l, i] of Z[n].lights) { l.visible = on; l.intensity = on ? i : 0; } }
    if (z === 'bangsal') { const warm = S.tone === 'warm'; lCold.color.set(warm ? '#ffe8c8' : '#cfe0ff'); lCold.intensity = warm ? 4.0 : 3.6;
      const b = S.basin ?? 0; liq.visible = b > 0.01; liq.position.y = 0.87 + 0.08 * b;
      const r = S.rule ?? 0, t = S.torn ?? 0; rule.visible = r > 0.01 && t < 0.99; rule.scale.set(1, Math.max(0.01, r), 1); rule.position.y = 1.8 - 1.6 * t * t; rule.rotation.z = t * 0.8; }
    if (z === 'jenazah') { const k = S.lamp ?? 1; jL.intensity = 5 * k; }
  } };
}
