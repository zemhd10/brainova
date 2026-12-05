// Kampungeri world map: named marks (where actors stand/sit), objects (inserts / text signs) and verified wide cameras.
// Facing: ry = rotation.y of the actor group (local +z looks along (sin ry, cos ry)). Seat marks give the seat height in y.
const PI = Math.PI, E = PI / 2, Wd = -PI / 2;   // E: faces +x, Wd: faces -x
export const MARKS = {
  // ---- pos ronda (bale top y=0.49, front edge x=-2.05) ----
  'pos.bale1': { p: [-2.36, 0.49, -4.1], ry: E, seat: 1 }, 'pos.bale2': { p: [-2.36, 0.49, -5.0], ry: E, seat: 1 }, 'pos.bale3': { p: [-2.36, 0.49, -5.85], ry: E, seat: 1 },
  'pos.back1': { p: [-2.75, 0.49, -4.1], ry: E, seat: 1 }, 'pos.back2': { p: [-2.78, 0.49, -5.85], ry: E, seat: 1 }, 'pos.behind': { p: [-3.25, 0.1, -4.95], ry: E },
  'pos.front1': { p: [-1.25, 0, -4.0], ry: Wd }, 'pos.front2': { p: [-1.2, 0, -4.7], ry: Wd }, 'pos.front3': { p: [-1.25, 0, -5.4], ry: Wd }, 'pos.front4': { p: [-0.8, 0, -6.2], ry: Wd },
  'pos.kentongan': { p: [-1.9, 0, -5.55], ry: -2.76 },
  // ---- gang (alley, x in [-1.5, 1.5]) ----
  'gang.near': { p: [0.2, 0, -2.0], ry: PI }, 'gang.mid': { p: [0, 0, -9], ry: 0 }, 'gang.far': { p: [-0.3, 0, -14.5], ry: 0 }, 'gang.dark': { p: [0.3, 0, -20], ry: 0 },
  'gang.end': { p: [0, 0, -38], ry: PI },
  // ---- warung Bu Ningsih (right side, front faces -x at x=2.05, centre z=-16) ----
  'warung.counter': { p: [2.6, 0, -16.0], ry: Wd }, 'warung.buyer': { p: [1.25, 0, -16.0], ry: E }, 'warung.buyer2': { p: [1.2, 0, -15.2], ry: E },
  'warung.bench1': { p: [2.35, 0.45, -18.5], ry: Wd, seat: 1 }, 'warung.bench2': { p: [2.35, 0.45, -19.25], ry: Wd, seat: 1 }, 'warung.road': { p: [0.1, 0, -16.5], ry: E },
  // ---- rumah warga (left side, facade x=-3.85, door at z=-25, teras y=0.15) ----
  'rumah.door': { p: [-3.3, 0.15, -25.0], ry: E }, 'rumah.teras': { p: [-2.85, 0.15, -23.9], ry: E }, 'rumah.chair': { p: [-3.05, 0.6, -27.0], ry: E, seat: 1 },
  'rumah.yard': { p: [-1.9, 0, -25.0], ry: Wd }, 'rumah.yard2': { p: [-1.6, 0, -24.2], ry: Wd },
  // ---- pohon beringin (field at the end of the alley, trunk at z=-49) ----
  'beringin.front': { p: [0, 0, -45.8], ry: 0 }, 'beringin.left': { p: [-1.3, 0, -46.2], ry: 0.3 }, 'beringin.right': { p: [1.3, 0, -46.2], ry: -0.3 },
  'beringin.under': { p: [0.7, 0, -47.6], ry: 0 }, 'beringin.approach': { p: [0, 0, -41.5], ry: PI },
};
// inserts and text: t = text sign (must be fully in or fully out of frame), half = half size [w, h]
export const OBJECTS = {
  kentongan: { p: [-2.15, 1.3, -6.12], n: [1, 0, 0], half: [0.1, 0.3] },
  sign_pos: { p: [-2.08, 2.12, -5.0], n: [1, 0, 0], half: [0.63, 0.18], t: 1 },
  board_rule: { p: [-2.08, 1.55, -3.78], n: [1, 0, 0], half: [0.31, 0.21], t: 1 },
  sign_warung: { p: [1.8, 2.72, -16.0], n: [-1, 0, 0], half: [0.6, 0.25], t: 1 },
  counter: { p: [2.15, 0.9, -16.0], n: [-1, 0, 0], half: [0.4, 0.2] },
  door: { p: [-3.84, 1.05, -25.0], n: [1, 0, 0], half: [0.45, 1.0] },
  tree: { p: [0, 2.6, -49], n: [0, 0, 1], half: [3, 3] },
};
// verified wide / establishing cameras per location (vertical 9:16 frame)
export const WIDES = {
  pos: { pos: [1.25, 1.48, -4.85], look: [-2.55, 1.1, -5.1], fov: 45 },
  pos_est: { pos: [2.05, 1.9, -2.95], look: [-2.6, 1.5, -5.05], fov: 42 },
  gang: { pos: [0.4, 1.5, -2.5], look: [0, 1.3, -20], fov: 42 },
  warung: { pos: [-1.25, 1.6, -16.2], look: [2.8, 1.75, -16.0], fov: 48 },
  rumah: { pos: [1.3, 1.5, -25.3], look: [-3.2, 1.35, -25.0], fov: 46 },
  beringin: { pos: [0.3, 1.5, -38.8], look: [0, 2.7, -49], fov: 52 },
};
// solid boxes the camera must never sit inside or look through to the subject: [x0,x1,y0,y1,z0,z1]
export const SOLIDS = [
  [-3.75, -2.05, 0, 0.49, -6.35, -3.65], [-3.72, -3.64, 0, 1.4, -6.3, -3.7],                         // bale, gedek back wall
  [-2.22, -2.08, 0, 2.45, -3.82, -3.68], [-2.22, -2.08, 0, 2.45, -6.32, -6.18], [-3.72, -3.58, 0, 2.45, -3.82, -3.68], [-3.72, -3.58, 0, 2.45, -6.32, -6.18], // posts
  [-6.3, -5.7, 0, 3, -9.8, -0.2],
  [1.9, 2.4, 0, 0.84, -17.2, -14.8], [4.35, 4.65, 0, 3, -17.7, -14.3], [1.9, 4.6, 0, 3, -17.75, -17.55], [1.9, 4.6, 0, 3, -14.45, -14.25], // warung
  [-4.2, -3.85, 0, 3.3, -29.5, -20.5], [-4.0, -2.35, 0, 0.15, -29.4, -20.6], [-2.53, -2.37, 0, 2.75, -28.68, -28.52], [-2.53, -2.37, 0, 2.75, -21.48, -21.32],   // rumah facade, teras, teras pillars
  [-0.6, 0.6, 0, 4, -49.6, -48.4],                                                                     // beringin trunk
  [-6.0, -1.8, 0, 1.2, -0.62, -0.38], [-6.0, -1.8, 0, 1.2, -9.62, -9.38], [4.47, 4.73, 0, 1.1, -9.8, -0.2], // low brick walls (pos ronda yard)
  [-9.0, 9.0, 0, 0.9, -40.6, -40.4],                                                                   // bamboo fence at the field
  ...[[1.5, -34], [-1.5, -27], [-1.5, -19], [1.5, -11], [1.5, -3.5], [-1.5, 9]].map(([x, z]) => [x - 0.1, x + 0.1, 0, 4.3, z - 0.1, z + 0.1]),   // street-lamp poles
];
// alley walls: everything with |x| > 1.65 is wall except the clearings
export const CLEAR = { left: [[-9.6, -0.4], [-29.5, -20.5]], right: [[-9.6, -0.4], [-19.6, -12.4]] };
export function inWall(x, z) {
  if (z < -38.5) return false;                       // open field
  if (Math.abs(x) < 1.65 || Math.abs(x) > 2.05) return false;
  const cl = x < 0 ? CLEAR.left : CLEAR.right; return !cl.some(([a, b]) => z > a && z < b);
}
