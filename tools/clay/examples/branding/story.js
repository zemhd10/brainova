import { build, card } from './slib.js';
import { bigText } from './props2d.js';
import { makeClay } from './clay.js';
export const INK = 0;
const L = { sky: '#9aa6d8', ground: '#5a4030', hemi: 1.25, sun: '#c8d4ff', sunI: 0.8, sat: 1.15, vig: 0.3, gain: '#fff4e8' };
const shots = [
  { f0: 0, light: 'night', lightMod: () => L, dof: { focus: 4.25, cinf: 7 }, cam: [{ u: 0, pos: [1.8, 1.25, -5.4], look: [-2.5, 1.22, -5.4], fov: 34 }],
    actors: () => [card('zz', (g, dw) => { [[0.35, 760, 130], [0.5, 520, 170], [0.66, 260, 210]].forEach(([x, y, s]) => { g.save(); g.translate(dw * x, y); bigText(g, 0, 'Z', '#ffffff', s); g.restore(); }); }, -2.3, 1.38, -3.95, 0.26, { asp: 1, fog: false })] },
  { f0: 1, light: 'night', lightMod: () => ({ ...L, hemi: 1.4 }), dof: { cinf: 12 }, cam: [{ u: 0, pos: [0.08, 1.0, -6.45], look: [0.05, 1.02, -8], fov: 31 }] },
];
const S = build(2, shots, { world: () => ({ hut: 2.2 }) });
export const { shotAt, camAt, dofAt, lightFor, worldAt, actorsAt } = S;
export const TOTAL = 2;
let C = null;
export function update3d(api, f) {
  if (!C) { const K = makeClay(api);
    const d = K.darto({ expr: 'sleep' }); d.position.set(-2.45, 0.49, -4.25); d.rotation.y = Math.PI / 2;
    const p = K.pocong({ expr: 'grin', look: [0.4, 0] }); p.position.set(-2.5, 0.49, -5.0); p.rotation.y = Math.PI / 2; p.scale.setScalar(0.74);
    const a = K.pocong({ expr: 'grin' }); a.position.set(0, 0, -8); a.scale.setScalar(0.85);
    // a street lamp-lit spot for the avatar: warm key from the camera side
    const key = new api.THREE.PointLight('#ffe2b8', 5, 6, 1.5); key.position.set(0.8, 1.9, -6.6); api.scene.add(key);
    const key2 = new api.THREE.PointLight('#ffdcae', 6, 8, 1.4); key2.position.set(0.2, 2.2, -4.9); api.scene.add(key2);
    api.scene.add(d, p, a); C = { d, p, a, key, key2 }; }
  C.d.visible = C.p.visible = C.key2.visible = f === 0; C.a.visible = C.key.visible = f === 1;
}
