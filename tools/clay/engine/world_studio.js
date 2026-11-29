// Clay studio: rounded floor + curved backdrop + soft key/fill/rim lights (character sheets, turnarounds).
export function buildWorld(api) {
  const { THREE, scene, add, toon } = api;
  const floor = add(new THREE.CircleGeometry(14, 64), toon({ color: '#4a5a66' }), 0, 0, 0, scene, { cast: false }); floor.rotation.x = -Math.PI / 2;
  const back = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 10, 64, 1, true, Math.PI * 0.62, Math.PI * 0.76), toon({ color: '#2f3d4f', side: THREE.BackSide }));
  back.position.set(0, 5, 1.5); back.receiveShadow = true; scene.add(back);
  const key = new THREE.SpotLight('#ffe4c4', 60, 30, 0.6, 0.6, 1.2); key.position.set(-3.5, 6, 7); key.target.position.set(0, 0.8, 0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; scene.add(key, key.target);
  const rim = new THREE.PointLight('#9fc4ff', 18, 16, 1.4); rim.position.set(3.5, 3.5, -3); scene.add(rim);
  const fill = new THREE.PointLight('#ffd0a8', 8, 18, 1.3); fill.position.set(4, 2, 6); scene.add(fill);
  return { state() {} };
}
