// ================= PART 1 — "Me falta un hueso" (narrated, 16:9) =================
const clamp01 = x => Math.max(0, Math.min(1, x));
const pathX = z => Math.sin(z * 0.05) * 0.6;
const BLINKS = [3.1, 14.2, 25.0, 34.6, 52.2, 75.5, 79.8, 92.1, 99.6, 113.0];
function blinkAt(t) { let b = 0; BLINKS.forEach(x => { const d = Math.abs(t - x); if (d < 0.09) b = Math.max(b, 1 - d / 0.09); }); return b; }
function cam(px, py, pz, tx, ty, tz, fov = 35, overhead = false) { camera.up.set(0, overhead ? 0 : 1, overhead ? -1 : 0); camera.position.set(px, py, pz); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(tx, ty, tz); }
boy.rotation.order = 'YXZ'; mother.rotation.order = 'YXZ';
const silMats = new Set(); silbon.traverse(o => { if (o.material) silMats.add(o.material); });
const armM = mother.userData['arm-1'], armW = mother.userData['arm1'];
const MOM_HOME = mother.position.clone(), MOM_ROT = mother.rotation.y;
const W2L = (x, z) => new THREE.Vector3(x, 0, z);
const DOOR_X = -2.3 + DX, DOOR_Z = 10.2 - HD / 2;     // world door centre (front wall)

// ---- door on a hinge (replaces the old open leaf), with a gap under it ----
house.userData.oldDoor.visible = false;
const hinge = new THREE.Group(); hinge.position.set(DOOR_X + DW / 2, 0, DOOR_Z); scene.add(hinge);
const doorLeaf = mesh(new THREE.BoxGeometry(DW * 0.96, DH - 0.09, 0.05), M(0x3e2c1c)); doorLeaf.position.set(-DW / 2, (DH - 0.09) / 2 + 0.09, 0); hinge.add(doorLeaf);
for (let i = 0; i < 3; i++) { const pl = mesh(new THREE.BoxGeometry(DW * 0.9, 0.06, 0.02), M(0x2e2014)); pl.position.set(-DW / 2, 0.35 + i * 0.65, 0.035); hinge.add(pl); }
// tranca (wooden bar) inside
const tranca = mesh(new THREE.BoxGeometry(DW + 0.35, 0.09, 0.07), M(0x5a4028)); tranca.position.set(DOOR_X, 1.0, DOOR_Z + 0.16); scene.add(tranca);
[-1, 1].forEach(s => { const b = mesh(new THREE.BoxGeometry(0.06, 0.16, 0.1), M(0x3a2a1a)); b.position.set(DOOR_X + s * (DW / 2 + 0.12), 1.0, DOOR_Z + 0.13); scene.add(b); });
// interior: hammock (chinchorro) along z, posts, table + lamp, moon fill
const HX = -3.25, HZ0 = 9.0, HZ1 = 11.5;
[HZ0, HZ1].forEach(z => { const p = mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.6, 6), M(0x4a3524)); p.position.set(HX, 0.8, z); scene.add(p); });
const hamTex = canvasTex(64, 256, (g, w, h) => { const cols = ['#b8322a', '#e2b33c', '#2f6b8a', '#e8dcc0', '#3c8a4a']; for (let y = 0; y < h; y += 10) { g.fillStyle = cols[(y / 10) % cols.length]; g.fillRect(0, y, w, 10); } for (let x = 0; x < w; x += 4) { g.fillStyle = 'rgba(0,0,0,0.15)'; g.fillRect(x, 0, 1, h); } });
{ const U = 24, V = 8, pos = [], uv = [], idx = [];
  for (let i = 0; i <= U; i++) for (let j = 0; j <= V; j++) { const u = i / U, v = j / V;
    const z = lerp(HZ0 + 0.25, HZ1 - 0.25, u), x = HX + (v - 0.5) * 0.95 * Math.sin(Math.PI * Math.min(1, u * 1.2 + 0.1));
    const y = 1.15 - 0.55 * Math.sin(Math.PI * u) + Math.pow((v - 0.5) * 2, 2) * 0.18 * Math.sin(Math.PI * u);
    pos.push(x, y, z); uv.push(v, u); }
  for (let i = 0; i < U; i++) for (let j = 0; j < V; j++) { const a = i * (V + 1) + j, b = a + V + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  scene.add(mesh(g, M(0xffffff, { map: hamTex, side: THREE.DoubleSide }))); }
const table = mesh(new THREE.BoxGeometry(0.6, 0.75, 0.45), M(0x4a3524)); table.position.set(-0.75, 0.375, 9.15); scene.add(table);
const lamp2 = new THREE.Group(); lamp2.position.set(-0.75, 0.75, 9.15); scene.add(lamp2);
const lampGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.14, 8), new THREE.MeshStandardMaterial({ color: 0xffb060, emissive: 0xff8a2a, emissiveIntensity: 3 })); lampGlass.position.y = 0.1; lamp2.add(lampGlass);
lamp2.add(mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.03, 8), M(0x2a2420)));
const lamp2Light = new THREE.PointLight(0xffa050, 4, 6, 1.5); lamp2Light.position.y = 0.2; lamp2.add(lamp2Light);
const moonFill = new THREE.PointLight(0x5a78c0, 0, 7, 1.2); moonFill.position.set(-2.3, 2.0, 10.0); scene.add(moonFill);
// light leaking under the door + red eyes behind it
const gapLight = new THREE.PointLight(0x8aa4ff, 0, 2.5, 1.5); gapLight.position.set(DOOR_X, 0.06, DOOR_Z - 0.25); scene.add(gapLight);
const redGlowTex = softTex([[0, 'rgba(255,60,30,1)'], [0.25, 'rgba(255,20,10,0.5)'], [1, 'rgba(0,0,0,0)']]);
const gapEyes = [-1, 1].map(s => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: redGlowTex, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); sp.position.set(DOOR_X + s * 0.07, 0.055, DOOR_Z - 0.07); sp.scale.set(0.045, 0.022, 1); scene.add(sp); return sp; });
const redLight = new THREE.PointLight(0xff2010, 0, 2.2, 1.5); redLight.position.set(DOOR_X, 0.1, DOOR_Z + 0.25); scene.add(redLight);
// bones
const boneMat = M(0xd8cfb6);
function makeBone() { const g = new THREE.Group(); const sh = mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.26, 5), boneMat); sh.rotation.z = Math.PI / 2; g.add(sh);
  [-1, 1].forEach(s => [-1, 1].forEach(q => { const k = mesh(new THREE.IcosahedronGeometry(0.026, 0), boneMat); k.position.set(s * 0.13, 0.01, q * 0.018); g.add(k); })); return g; }
const BONE_T = [64.8, 65.85, 67.0, 81.6, 82.5, 83.4, 84.4, 85.55];
const bones = BONE_T.map((_, i) => { const b = makeBone(); b.position.set(DOOR_X - 0.45 + (i % 4) * 0.22 + rr(-0.03, 0.03), 0.03, DOOR_Z - 0.75 - Math.floor(i / 4) * 0.2); b.rotation.y = rr(-0.5, 0.5); scene.add(b); return b; });
// father's bottle
const bottle = mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.24, 7), new THREE.MeshStandardMaterial({ color: 0x3a5a2a, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.85 }));
bottle.position.y = -0.4; father.userData['arm1'].userData.fo.add(bottle);
// hat parts of the boy (removed indoors)
const boyHat = [brim, crown, ctop, band];
const sack = silbon.userData.sack, SACK0 = sack.position.clone();

function lieDown(ch, x, y, z) { ch.position.set(x, y, z); ch.rotation.set(-Math.PI / 2 + 0.12, 0, 0); }
function reset(t) {
  boy.position.set(0, -60, 0); boy.rotation.set(0, 0, 0); boyLegs.forEach(l => l.rotation.x = 0); armL.rotation.set(0.1, 0, 0.12); armR.rotation.set(-0.9, 0, -0.15);
  head.rotation.set(0.05, 0, 0); boyHat.forEach(h => h.visible = true); torso.scale.set(1, 1, 1);
  mother.position.copy(MOM_HOME); mother.rotation.set(0, MOM_ROT, 0); armM.rotation.set(-0.4, 0, -1.0); armW.rotation.set(-0.15, 0, 0.12); armW.userData.fo.rotation.x = -0.5; mHead.rotation.set(0, 0, 0);
  father.position.set(0, -60, 0); father.rotation.set(0, 0, 0); fLegs.forEach(l => l.rotation.x = 0); bottle.visible = false;
  father.userData['arm-1'].rotation.set(0, 0, -0.1); father.userData['arm1'].rotation.set(0, 0, 0.1);
  silbon.position.set(0, -60, 0); silbon.rotation.set(0, 0, 0); silbon.userData.head.rotation.set(0, 0, 0); silbon.userData.arms[1].rotation.set(-2.6, 0, -0.25);
  sack.position.copy(SACK0); sack.rotation.set(0, 0, 0);
  const ey = silbon.userData; ey.eyeMat.emissiveIntensity = 0; ey.eyeLight.intensity = 0;
  lantern.position.set(0, -60, 0); hinge.rotation.y = 0;
  if (t >= 27.1) mother.position.set(0, -60, 0);
  bones.forEach((b, i) => b.visible = t >= BONE_T[i] && t < 118);
  const night = t >= 31.0;                              // lamp off from here on
  const lampOn = t < 30.7 ? 1 : t < 31.0 ? 1 - (t - 30.7) / 0.3 : 0;
  lamp2Light.intensity = 4 * lampOn * (1 + 0.1 * Math.sin(t * 17)); lampGlass.material.emissiveIntensity = 3 * lampOn;
  inLight.intensity = night ? 0 : 5 * (1 + 0.08 * Math.sin(t * 13));
  porchLight.intensity = night ? 0 : 2.4 * (1 + 0.1 * Math.sin(t * 19)); porch.children.forEach(c => { if (c.isSprite) c.material.opacity = night ? 0 : 1; if (c.material && c.material.emissive) c.material.emissiveIntensity = night ? 0 : 3; });
  moonFill.intensity = night ? 0.9 : 0; gapLight.intensity = night ? 0.6 : 0;
  gapEyes.forEach(e => e.material.opacity = 0); redLight.intensity = 0;
  lanternLight.intensity = 2.4 * (1 + 0.15 * Math.sin(t * 23) * Math.sin(t * 7)); lantern.userData.glass.material.emissiveIntensity = 3;
  mists.forEach((m, i) => { m.position.x = ((i * 7.3) % 28 - 14) + m.userData.v * t * 2; });
}
// faces
function faces(t, boyFear, momFear, momSmile = 0) {
  drawFace(0, blinkAt(t), boyFear, Math.sin(t * 1.3) * 0.5);
  momFace.draw(0, blinkAt(t + 0.4), momFear, -0.2, momSmile);
  dadFace.draw(0, blinkAt(t + 0.8), 0.1, 0);
}
const IN = (a, b, t) => t >= a && t < b;
const K = (a, b, t) => ease((t - a) / (b - a));

window.renderAt = function (t) {
  reset(t);
  const ey = silbon.userData;
  let bf = 0, mf = 0.3, ms = 0;
  // ---------------- shots ----------------
  if (t < 3.5) {                                   // A hook: eyes on the path
    const k = K(0, 3.5, t); const sz = -16; silbon.position.set(pathX(sz), 0, sz); silbonWalk(t, 2.5);
    ey.eyeMat.emissiveIntensity = t > 0.8 ? 9 : 0;
    cam(0.4, 1.3, lerp(-6, -9, k), pathX(sz), 2.0, sz, lerp(30, 22, k));
  } else if (t < 6.1) {                            // B1 empty path, moon
    const k = K(3.5, 6.1, t); cam(pathX(4) + 0.3, 1.0, lerp(4, 3, k), pathX(-30) - 1.5, 2.6, -40, 40);
  } else if (t < 9.1) {                            // B2 its eyes, very close
    const k = K(6.1, 9.1, t); silbon.position.set(0, 0, -3); silbonWalk(6.1, 2); ey.eyeMat.emissiveIntensity = 10; ey.eyeLight.intensity = 0.05;
    silbon.userData.head.rotation.x = 0.25;
    cam(0.25, 2.0, lerp(-0.4, -0.9, k), 0, 2.3, -3, lerp(30, 24, k));
  } else if (t < 12.6) {                           // C1 the llano and the house
    const k = K(9.1, 12.6, t); cam(lerp(5.5, 3.0, k), lerp(9, 4, k), lerp(-4, 0, k), -2.3, 1.2, 10, 40);
  } else if (t < 16.0) {                           // C2 Pedrito by his house
    const k = K(12.6, 16.0, t); boy.position.set(-1.0, 0, 7.4); boy.rotation.y = Math.PI + 0.25; placeLantern();
    cam(lerp(-0.2, -0.45, k), 1.15, lerp(5.9, 6.3, k), -1.0, 1.05, 7.4, 34);
  } else if (t < 18.9) {                           // D1 the father, by day a good man
    const k = K(16.0, 18.9, t); father.position.set(-1.2, 0, 7.9); father.rotation.y = Math.PI + 0.15;
    cam(lerp(-0.6, -0.8, k), 1.75, lerp(6.4, 6.7, k), -1.2, 1.7, 7.9, 34);
  } else if (t < 23.4) {                           // D2 ...at night lost in parrandas
    const u = (t - 18.9) / 4.5, z = lerp(5, 0.5, u); father.position.set(pathX(z) + Math.sin(t * 2.2) * 0.12, 0, z); father.rotation.set(0, Math.PI + Math.sin(t * 2.2) * 0.2, Math.sin(t * 2.2 + 1) * 0.08);
    const ph = (t - 18.9) * 6; fLegs[0].rotation.x = Math.sin(ph) * 0.4; fLegs[1].rotation.x = -Math.sin(ph) * 0.4; bottle.visible = true;
    father.userData['arm1'].rotation.set(-0.3 + Math.sin(ph) * 0.2, 0, 0.15); fHead.rotation.set(0.2, 0, Math.sin(t * 1.7) * 0.15);
    cam(pathX(z) + 0.6, 1.3, z + 3.2, pathX(z - 20), 1.4, z - 20, 40);
  } else if (t < 27.1) {                           // E mother warns
    const k = K(23.4, 27.1, t), mp = MOM_HOME; mf = 0.6;
    cam(mp.x + lerp(0.6, 0.4, k), 1.6, mp.z - lerp(1.5, 1.1, k), mp.x - 0.1, 1.55, mp.z, 30);
  } else if (t < 29.6) {                           // F the empty road
    const k = K(27.1, 29.6, t); cam(DOOR_X, 1.55, DOOR_Z - lerp(0.6, 1.4, k), pathX(-30), 1.2, -30, 36);
  } else if (t < 33.2) {                           // G1 she puts out the lamp
    const k = K(29.6, 33.2, t); mother.position.set(-0.75, 0, 9.8); mother.rotation.y = Math.PI; armW.rotation.set(-1.0, 0, 0.1); armW.userData.fo.rotation.x = -0.4; mf = 0.4;
    cam(-1.3, 1.4, lerp(8.82, 8.9, k), -0.8, 1.3, 9.8, 58);
  } else if (t < 37.4) {                           // G2 in the hammock, in the dark
    const k = K(33.2, 37.4, t); boyHat.forEach(h => h.visible = false);
    lieDown(boy, HX - 0.14, 0.78, 10.95); lieDown(mother, HX + 0.16, 0.8, 11.2); armM.rotation.set(-0.3, 0, -0.2); armW.rotation.set(-0.3, 0, 0.2);
    cam(HX + 0.25, lerp(2.0, 1.85, k), lerp(11.4, 11.1, k), HX, 0.85, 9.8, 44);
  } else if (t < 42.3) {                           // H the house at midnight
    const k = K(37.4, 42.3, t); cam(lerp(1.6, 1.0, k), 1.3, lerp(2.0, 3.2, k), -2.3, 1.4, 10, 40);
  } else if (t < 46.5) {                           // I1 far down the road...
    const u = (t - 42.3) / 4.2, sz = lerp(-30, -26, u); silbon.position.set(pathX(sz), 0, sz); silbonWalk(t, 4.2);
    if (t > 45.0) ey.eyeMat.emissiveIntensity = 7 * ease((t - 45.0) / 0.6);
    cam(DOOR_X + 0.2, 1.6, DOOR_Z - 1.0, pathX(sz) - 1.2, lerp(0.8, 1.4, u), sz, lerp(30, 22, u));
  } else if (t < 50.6) {                           // I2 do re mi... its steps
    const u = (t - 46.5) / 4.1, sz = lerp(2.0, 4.6, u); silbon.position.set(pathX(sz), 0, sz); silbonWalk(t, 3.2); ey.eyeMat.emissiveIntensity = 8;
    cam(pathX(sz) + 0.5, 0.18, sz + lerp(1.6, 1.3, u), pathX(sz), lerp(0.6, 1.9, ease(u)), sz, 42);
  } else if (t < 53.6) {                           // J Pedrito's eyes open in the dark
    boyHat.forEach(h => h.visible = false); lieDown(boy, HX - 0.14, 0.78, 10.95); lieDown(mother, HX + 0.16, 0.8, 11.2); bf = 0.8;
    boy.updateMatrixWorld(true); const hp = new THREE.Vector3(); head.getWorldPosition(hp);
    cam(hp.x + 0.03, hp.y + 0.6, hp.z + 0.06, hp.x, hp.y, hp.z, 34, true);
  } else if (t < 56.4) {                           // K1 something falls at the door
    const k = K(53.6, 56.4, t); silbon.position.set(DOOR_X + 0.15, 0, DOOR_Z - 1.1); ey.eyeMat.emissiveIntensity = 8;
    const drop = clamp01((t - 54.2) / 0.3); silbon.userData.arms[1].rotation.set(lerp(-2.6, -0.3, ease(clamp01((t - 54.0) / 0.4))), 0, -0.15);
    sack.position.set(SACK0.x, lerp(SACK0.y, 0.32, drop * drop), lerp(SACK0.z, 0.35, drop)); sack.rotation.x = drop * 0.4;
    cam(DOOR_X - 2.6, 1.5, DOOR_Z - 4.4, DOOR_X, 1.25, DOOR_Z - 0.8, lerp(42, 38, k));
  } else if (t < 59.6) {                           // K2 heavy, like a sack of stones
    const k = K(56.4, 59.6, t); silbon.position.set(DOOR_X + 0.15, 0, DOOR_Z - 1.1); silbon.userData.arms[1].rotation.set(-0.3, 0, -0.15);
    sack.position.set(SACK0.x, 0.32, 0.35); sack.rotation.x = 0.4;
    cam(DOOR_X - 0.6, 0.35, DOOR_Z - lerp(2.0, 1.75, k), DOOR_X + 0.3, 0.3, DOOR_Z - 0.8, 38);
  } else if (t < 64.6) {                           // L a hoarse voice began to count
    const k = K(59.6, 64.6, t); silbon.position.set(DOOR_X + 0.15, 0, DOOR_Z - 1.1); silbon.userData.arms[1].rotation.set(-0.3, 0, -0.15);
    sack.position.set(SACK0.x, 0.32, 0.35); sack.rotation.x = 0.4; silbon.userData.head.rotation.x = 0.45; ey.eyeMat.emissiveIntensity = 10; ey.eyeLight.intensity = 0.3;
    cam(DOOR_X - lerp(2.4, 2.0, k), 1.65, DOOR_Z - 1.5, DOOR_X + 0.15, 1.85, DOOR_Z - 1.1, lerp(36, 30, k));
  } else if (t < 73.5 || IN(81.6, 83.4, t)) {      // M/N/P bones, one by one
    const a = t < 73.5 ? 64.6 : 81.6, k = K(a, a + 8, t);
    silbon.position.set(DOOR_X + 0.15, 0, DOOR_Z - 1.1); silbon.userData.arms[1].rotation.set(-0.3, 0, -0.15); sack.position.set(SACK0.x, 0.32, 0.35); sack.rotation.x = 0.4;
    const hand = silbon.userData.arms[0]; hand.rotation.set(-0.9 + Math.sin(t * 6) * 0.1, 0, 0.3);
    cam(DOOR_X - 0.15, lerp(0.75, 0.9, k), DOOR_Z - lerp(0.25, 0.35, k), DOOR_X - 0.15, 0.03, DOOR_Z - 0.95, 44);
  } else if (t < 81.6) {                           // O mother whispers in the hammock
    const k = K(73.5, 81.6, t); boyHat.forEach(h => h.visible = false); bf = 0.9; mf = 0.8;
    lieDown(boy, HX - 0.14, 0.78, 10.95); lieDown(mother, HX + 0.16, 0.8, 11.2); mHead.rotation.set(0, 0, 0.5);
    cam(HX + 0.02, lerp(1.75, 1.6, k), 9.75, HX + 0.02, 0.85, 9.72, 40, true);
  } else if (t < 85.2) {                           // P2 Pedrito counts with it
    boyHat.forEach(h => h.visible = false); lieDown(boy, HX - 0.14, 0.78, 10.95); lieDown(mother, HX + 0.16, 0.8, 11.2); bf = 1;
    boy.updateMatrixWorld(true); const hp = new THREE.Vector3(); head.getWorldPosition(hp);
    cam(hp.x + 0.03, hp.y + 0.55, hp.z + 0.05, hp.x, hp.y, hp.z, lerp(34, 26, K(83.4, 85.2, t)), true);
  } else if (t < 91.3) {                           // Q the door from inside; the voice stops; silence
    const k = K(85.2, 91.3, t); cam(DOOR_X + 0.3, 1.0, DOOR_Z + lerp(3.0, 2.2, k), DOOR_X, 0.8, DOOR_Z, 40);
  } else if (t < 93.4) {                           // Q2 he thinks it's gone
    boyHat.forEach(h => h.visible = false); lieDown(boy, HX - 0.14, 0.78, 10.95); lieDown(mother, HX + 0.16, 0.8, 11.2); bf = 0.4;
    boy.updateMatrixWorld(true); const hp = new THREE.Vector3(); head.getWorldPosition(hp);
    cam(hp.x + 0.03, hp.y + 0.55, hp.z + 0.05, hp.x, hp.y, hp.z, 32, true);
  } else if (t < 97.7 || IN(101.4, 106.4, t)) {    // R/S2 two red points under the door
    const a = t < 97.7 ? 93.4 : 101.4, k = K(a, a + 4.5, t);
    const on = t < 97.7 ? ease((t - 95.3) / 0.5) : 1;
    gapEyes.forEach(e => { e.material.opacity = on * (0.85 + 0.15 * Math.sin(t * 9)); }); redLight.intensity = on * (t < 97.7 ? 0.5 : 0.25);
    const near = t < 97.7 ? lerp(2.4, 1.6, k) : lerp(1.2, 0.7, k);
    cam(DOOR_X + Math.sin(t * 13) * 0.004 * (t > 101 ? 1 : 0), 0.1, DOOR_Z + near, DOOR_X, 0.07, DOOR_Z, t < 97.7 ? 34 : 26);
  } else if (t < 101.4) {                          // S1 Pedrito hears his name
    boyHat.forEach(h => h.visible = false); lieDown(boy, HX - 0.14, 0.78, 10.95); lieDown(mother, HX + 0.16, 0.8, 11.2); bf = 1;
    redLight.intensity = 1.2; gapEyes.forEach(e => e.material.opacity = 1);
    boy.updateMatrixWorld(true); const hp = new THREE.Vector3(); head.getWorldPosition(hp);
    cam(hp.x + 0.03, hp.y + 0.5, hp.z + 0.05, hp.x, hp.y, hp.z, lerp(32, 22, K(97.7, 101.4, t)), true);
  } else if (t < 110.0) {                          // T1 the mother gets up and walks to the door
    const u = K(106.4, 109.8, t); boyHat.forEach(h => h.visible = false); lieDown(boy, HX - 0.14, 0.78, 10.95);
    redLight.intensity = 1.2; gapEyes.forEach(e => e.material.opacity = 1);
    mother.position.set(lerp(HX + 0.6, DOOR_X, u), Math.abs(Math.sin(u * 14)) * 0.02, lerp(10.0, DOOR_Z + 0.45, u)); mother.rotation.y = Math.atan2(DOOR_X - (HX + 0.6), DOOR_Z - 10.0) + 0.0; mf = 0;
    cam(HX + 0.2, 1.45, 11.6, lerp(HX + 0.6, DOOR_X, u), 1.1, lerp(10.0, DOOR_Z, u), 44);
  } else if (t < 111.8) {                          // T2 her hand on the tranca
    redLight.intensity = 1.2; gapEyes.forEach(e => e.material.opacity = 1);
    mother.position.set(DOOR_X - 0.1, 0, DOOR_Z + 0.45); mother.rotation.y = Math.PI; armW.rotation.set(-1.55, 0, -0.1); armW.userData.fo.rotation.x = -0.15;
    cam(DOOR_X + 1.2, 1.4, DOOR_Z + 1.4, DOOR_X - 0.05, 1.2, DOOR_Z + 0.3, 40);
  } else if (t < 115.0) {                          // U1 Pedrito realises
    boyHat.forEach(h => h.visible = false); lieDown(boy, HX - 0.14, 0.78, 10.95); bf = 1; head.rotation.set(0.05, 0, -0.45);
    boy.updateMatrixWorld(true); const hp = new THREE.Vector3(); head.getWorldPosition(hp);
    cam(hp.x + 0.12, hp.y + 0.5, hp.z + 0.02, hp.x, hp.y, hp.z, 30, true);
  } else if (t < 117.8) {                          // U2 ...his mother was smiling
    const k = K(115.0, 117.8, t); redLight.intensity = 0.6; gapEyes.forEach(e => e.material.opacity = 1);
    mother.position.set(DOOR_X - 0.1, 0, DOOR_Z + 0.45); mother.rotation.y = lerp(Math.PI, 0.25, ease(clamp01((t - 115.0) / 0.8)));
    armW.rotation.set(-0.3, 0, 0.1); mHead.rotation.set(0.05, 0, 0.12);
    ms = ease(clamp01((t - 115.5) / 1.4)); mf = -0.4; moonFill.intensity = 1.6;
    cam(DOOR_X + 0.1, 1.58, DOOR_Z + lerp(1.6, 1.15, k), DOOR_X - 0.1, 1.58, DOOR_Z + 0.45, lerp(30, 22, k));
  } else {                                         // V the door, from outside... it opens
    const k = K(117.8, 124.6, t); silbon.position.set(DOOR_X + 0.1, 0, DOOR_Z - 0.95); silbon.rotation.y = 0; ey.eyeMat.emissiveIntensity = 8;
    silbon.userData.arms[1].rotation.set(-0.3, 0, -0.15); sack.position.set(SACK0.x, 0.32, 0.35); sack.rotation.x = 0.4; moonFill.intensity = 0.4;
    hinge.rotation.y = -0.6 * ease(clamp01((t - 120.4) / 3));
    redLight.intensity = 0;
    cam(DOOR_X + 0.9, 1.7, DOOR_Z - lerp(3.8, 3.0, k), DOOR_X, 1.3, DOOR_Z, 40);
  }
  faces(t, bf, mf, ms);
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/jpeg', 0.94);
};
window.ready = true;
