// ================= RIGGED CHARACTERS (mocap animation) for the 30 s dialogue =================

const hairBoy = h => { const hm = M(0x140e0b);
  const cap = mesh(new THREE.IcosahedronGeometry(0.175, 1), hm); cap.scale.set(1.0, 0.95, 0.98); cap.position.set(0, 0.06, -0.035); h.add(cap);
  for (let i = 0; i < 14; i++) { const a = rr(-2.6, 2.6); const tuft = mesh(new THREE.ConeGeometry(0.04, rr(0.08, 0.13), 4), hm); tuft.position.set(Math.sin(a) * 0.15, rr(0.05, 0.12), Math.cos(a) * 0.14 - 0.04); tuft.lookAt(tuft.position.clone().multiplyScalar(3).add(new THREE.Vector3(0, -0.3, -0.2))); tuft.rotateX(Math.PI / 2); h.add(tuft); }
  for (let i = 0; i < 6; i++) { const f = mesh(new THREE.ConeGeometry(0.032, 0.1, 4), hm); f.position.set(-0.09 + i * 0.036, 0.12, 0.12); f.rotation.set(2.5, 0, rr(-0.4, 0.4)); h.add(f); }
  [-1, 1].forEach(s => { const ear = mesh(new THREE.IcosahedronGeometry(0.035, 0), M(0x8e6b55)); ear.scale.set(0.5, 1, 0.8); ear.position.set(s * 0.15, -0.01, -0.01); h.add(ear); }); };
const hairMom = h => { const hm = M(0x0e0a08);
  const cap = mesh(new THREE.IcosahedronGeometry(0.176, 1), hm); cap.scale.set(1.03, 1.12, 1.02); cap.position.set(0, 0.06, -0.045); h.add(cap);
  const bun = mesh(new THREE.IcosahedronGeometry(0.085, 1), hm); bun.position.set(0, 0.05, -0.2); h.add(bun);
  [-1, 1].forEach(s => { const side = mesh(new THREE.BoxGeometry(0.05, 0.2, 0.13), hm); side.position.set(s * 0.15, -0.02, -0.04); side.rotation.z = s * 0.12; h.add(side);
    const ear = mesh(new THREE.IcosahedronGeometry(0.032, 0), M(0x86634f)); ear.scale.set(0.5, 1, 0.8); ear.position.set(s * 0.15, -0.01, -0.01); h.add(ear); }); };
const hairDad = h => { const hm = M(0x0e0a08);
  const cap = mesh(new THREE.IcosahedronGeometry(0.174, 1), hm); cap.scale.set(1.0, 0.98, 0.99); cap.position.set(0, 0.05, -0.04); h.add(cap);
  [-1, 1].forEach(s => { const ear = mesh(new THREE.IcosahedronGeometry(0.034, 0), M(0x7e5e4a)); ear.scale.set(0.5, 1, 0.8); ear.position.set(s * 0.152, -0.01, -0.01); h.add(ear); });
  const mm = M(0x1a120c); const mg = new THREE.Group(); mg.position.set(0, -0.078, 0.158); h.add(mg);
  [-1, 1].forEach(sd => { const a = mesh(new THREE.BoxGeometry(0.05, 0.024, 0.03), mm); a.position.set(sd * 0.026, 0, 0); a.rotation.z = sd * -0.25; mg.add(a);
    const d = mesh(new THREE.BoxGeometry(0.018, 0.045, 0.024), mm); d.position.set(sd * 0.05, -0.028, -0.004); d.rotation.z = sd * 0.12; mg.add(d); });
  const felt = M(0xffffff, { map: clothTex('#3a2c20', { fold: 'rgba(0,0,0,0.25)', dirt: 0.8, weave: 0.04 }) });
  const brimG = new THREE.CylinderGeometry(0.46, 0.48, 0.028, 10); const p = brimG.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); if (r > 0.3) p.setY(i, p.getY(i) + (r - 0.3) * 0.38 * Math.abs(x) / r); }
  brimG.computeVertexNormals(); const brim = mesh(brimG, felt); brim.position.y = 0.13; h.add(brim);
  const crown = mesh(new THREE.CylinderGeometry(0.13, 0.175, 0.19, 8), felt); crown.position.y = 0.23; h.add(crown);
  const band = mesh(new THREE.CylinderGeometry(0.178, 0.178, 0.035, 8), M(0x1a120c)); band.position.y = 0.155; h.add(band); };
const shirtF = M(0xffffff, { map: clothTex('#d4cec2', { fold: 'rgba(60,55,50,0.3)', dirt: 0.9, weave: 0.03, rep: 1 }) });
const pantsF = M(0xffffff, { map: clothTex('#c8c0ae', { fold: 'rgba(60,50,40,0.34)', dirt: 1.4, weave: 0.03 }) });
const shortsF = M(0xffffff, { map: clothTex('#b5a37f', { fold: 'rgba(60,45,25,0.3)', dirt: 1.0, weave: 0.03 }) });
const blouseF = M(0xffffff, { map: clothTex('#cfc6b4', { fold: 'rgba(70,60,50,0.3)', dirt: 0.7, weave: 0.03 }) });
const skirtF = M(0xffffff, { map: dressTex, side: THREE.DoubleSide });
const skinBoy = M(0xffffff, { map: skinTex2('#8e6b55') }), skinMom = M(0xffffff, { map: skinTex2('#86634f') }), skinDad = M(0xffffff, { map: skinTex2('#7e5e4a') });
const fDad = await buildFaceted({ face: dadFace, noseCol: 0x7e5e4a, jaw: 0.2, skinMat: skinDad, shirtMat: shirtF, pantsMat: pantsF, sleeve: 'rolled', pants: 'long', headScale: 0.62, hairFn: hairDad });
const fMom = await buildFaceted({ face: momFace, noseCol: 0x86634f, jaw: 0.36, skinMat: skinMom, shirtMat: blouseF, sleeve: 'rolled', skirt: skirtF, headScale: 0.6, hairFn: hairMom });
const fKid = await buildFaceted({ face: boyFace, noseCol: 0x8e6b55, skinMat: skinBoy, shirtMat: shirtF, pantsMat: shortsF, sleeve: 'short', pants: 'rolled', headScale: 0.76, hairFn: hairBoy });
fMom.root.scale.setScalar(0.94); fKid.root.scale.setScalar(0.72);
const CH = [fDad, fMom, fKid]; CH.forEach(c => scene.add(c.root));
[boy, mother, father].forEach(o => { o.visible = false; });
const qDad = fDad, qMom = fMom, qKid = fKid;
qDad.headBones = [fDad.bone('Head')]; qMom.headBones = [fMom.bone('Head')]; qKid.headBones = [fKid.bone('Head')];
CH.forEach(c => { c.jaw = () => {}; });
// bottle in the father's right hand
const qBottle = mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.22, 8), new THREE.MeshStandardMaterial({ color: 0x3a5a2a, roughness: 0.15, transparent: true, opacity: 0.85 }));
{ const nk = mesh(new THREE.CylinderGeometry(0.012, 0.025, 0.08, 8), qBottle.material); nk.position.y = 0.15; qBottle.add(nk); }
{ const hr = fDad.restBone('hand_r'); qBottle.rotation.set(0, 0, Math.PI / 2); fDad.attach(qBottle, 'hand_r', new THREE.Vector3(hr.x - 0.09, hr.y - 0.02, hr.z + 0.04)); }
const updateRigid = updateRig;
const IN = (a, b, t) => t >= a && t < b;
const K = (a, b, t) => ease((t - a) / (b - a));
const DZ = DOOR_Z;
window.LIP = null;
const lip = (k, t) => (window.LIP && window.LIP[k] && window.LIP[k][Math.round(t * 24)]) || 0;
function lie(ch, x, y, z) { ch.root.position.set(x, y, z); ch.root.rotation.set(-Math.PI / 2 + 0.1, 0, 0); }
function headPt(ch) { ch.root.updateMatrixWorld(true); const v = new THREE.Vector3(); ch.headBones[0].getWorldPosition(v); return v; }
function facePt(ch, lying = false) {      // a point on the face, from the head bone
  const h = headPt(ch); const s = ch.root.scale.x * 1.0;
  if (lying) return h.add(new THREE.Vector3(0, 0.07 * s, -0.09 * s));
  const ry = ch.root.rotation.y; return h.add(new THREE.Vector3(Math.sin(ry) * 0.07 * s, 0.1 * s, Math.cos(ry) * 0.07 * s));
}
function reset(t) {
  CH.forEach(c => { c.root.visible = false; c.root.position.set(0, -60, 0); c.root.rotation.set(0, 0, 0); c.jaw(0); });
  silbon.position.set(0, -60, 0); silbon.rotation.set(0, 0, 0); silbon.userData.head.rotation.set(0, 0, 0); silbon.userData.arms[1].rotation.set(-2.6, 0, -0.25); silbon.userData.arms[0].rotation.set(0, 0, 0);
  sack.position.copy(SACK0); sack.rotation.set(0, 0, 0);
  const ey = silbon.userData; ey.eyeMat.emissiveIntensity = 0; ey.eyeLight.intensity = 0;
  lantern.position.set(0, -60, 0); hinge.rotation.y = 0; bones.forEach(b => b.visible = false);
  const lampOn = t < 8.85 ? 1 : t < 9.1 ? 1 - (t - 8.85) / 0.25 : 0;
  lamp2Light.intensity = 3.2 * lampOn * (1 + 0.1 * Math.sin(t * 17)); lampGlass.material.emissiveIntensity = 3 * lampOn;
  inLight.intensity = 0; porchLight.intensity = 0; porch.children.forEach(c => { if (c.isSprite) c.material.opacity = 0; if (c.material && c.material.emissive) c.material.emissiveIntensity = 0; });
  moonFill.intensity = 1.0; gapLight.intensity = 0.6; gapEyes.forEach(e => e.material.opacity = 0); redLight.intensity = 0;
  mists.forEach((m, i) => { m.position.x = ((i * 7.3) % 28 - 14) + m.userData.v * t * 2; });
}
function show(ch) { ch.root.visible = true; }
const BLF = [1.5, 4.1, 7.3, 11.6, 15.2, 19.4, 23.0, 26.0];
function blinkF(t) { let b = 0; BLF.forEach(x => { const d = Math.abs(t - x); if (d < 0.09) b = Math.max(b, 1 - d / 0.09); }); return b; }

window.renderAt = function (t) {
  reset(t);
  const ey = silbon.userData;
  const bo = lip('b', t), mo = lip('m', t), dO = lip('d', t);
  const jawK = 0.85;
  if (t < 2.6) {                                     // A: far down the road
    const u = t / 2.6, sz = lerp(-30, -27, u); silbon.position.set(pathX(sz), 0, sz); silbonWalk(t, 4.2);
    if (t > 1.1) ey.eyeMat.emissiveIntensity = 7 * ease((t - 1.1) / 0.5);
    cam(DOOR_X + 0.2, 1.6, DZ - 1.0, pathX(sz) - 1.2, lerp(0.9, 1.3, u), sz, lerp(28, 22, u));
  } else if (t < 8.45 || IN(21.8, 24.6, t)) {        // B/C/H: in the hammock
    show(qKid); show(qMom); lie(qKid, HX - 0.15, 0.7, 10.85); lie(qMom, HX + 0.17, 0.72, 11.25);
    qKid.pose('Idle_Loop', t); qMom.pose('Idle_Loop', t + 1.3, 0.8);
    qKid.jaw(bo * jawK); qMom.jaw(mo * jawK);
    if (t < 5.0 || t >= 21.8) { const f = facePt(qKid, true); cam(f.x + 0.02, f.y + 0.48, f.z + 0.05, f.x, f.y, f.z, t < 5 ? lerp(34, 30, K(2.6, 5, t)) : lerp(32, 26, K(21.8, 24.6, t)), true); }
    else { const a = facePt(qKid, true), b = facePt(qMom, true); const m = a.clone().lerp(b, 0.5); cam(m.x, m.y + lerp(0.78, 0.68, K(5, 8.45, t)), m.z + 0.08, m.x, m.y, m.z, 40, true); }
  } else if (t < 9.4) {                              // D: the lamp goes out
    cam(-1.05, 1.0, 9.75, -0.75, 0.85, 9.15, 40);
  } else if (t < 13.2) {                             // E: the father arrives, drunk
    show(qDad); const u = K(9.4, 12.9, t), fz = lerp(DZ - 4.2, DZ - 1.2, u);
    qDad.root.position.set(DOOR_X + 0.15 * Math.sin(t * 1.9), 0, fz); qDad.root.rotation.set(0, 0.22 * Math.sin(t * 1.9 + 0.4), 0.07 * Math.sin(t * 1.9 + 1.2));
    if (t < 12.9) qDad.pose('Walk_Loop', t - 9.4, 0.85); else qDad.pose('Interact', (t - 12.9) + 0.3);
    qDad.jaw(dO * jawK);
    const f = facePt(qDad); cam(DOOR_X - 0.3, 1.62, DZ - 0.3, f.x, f.y, f.z, 34);
  } else if (t < 17.0 || IN(24.6, 27.5, t)) {        // F/I: mother inside by the door
    show(qMom); const a = t < 17 ? 13.2 : 24.6, k = K(a, a + 3.6, t);
    qMom.root.position.set(DOOR_X - 0.15, 0, DZ + 1.15); qMom.root.rotation.set(0, Math.PI + 0.25, 0);
    if (t < 17) qMom.pose('Idle_Talking_Loop', t - 13.2 + 2.0); else qMom.pose('Idle_Loop', t, 0.6);
    qMom.jaw(mo * jawK); moonFill.intensity = 1.6; gapLight.intensity = 0.9;
    const f = facePt(qMom); const near = t < 17 ? lerp(0.95, 0.75, k) : lerp(0.72, 0.52, k);
    cam(f.x + 0.18, f.y + 0.02, f.z - near, f.x, f.y - 0.02, f.z, t < 17 ? 34 : 30);
  } else if (t < 21.8) {                             // G: he laughs at the legend
    show(qDad); const k = K(17, 21.8, t), fz = DZ - 1.4;
    qDad.root.position.set(DOOR_X, 0, fz); qDad.root.rotation.set(0, Math.PI + 0.12, 0.04 * Math.sin(t * 1.6));
    qDad.pose('Idle_Talking_Loop', t - 17 + 4.0); qDad.jaw(dO * jawK);
    const f = facePt(qDad); cam(f.x + 0.42, f.y + 0.02, f.z - lerp(1.5, 1.15, k), f.x, f.y, f.z, 34);
  } else if (t < 30.4) {                             // J: something touches his shoulder
    show(qDad); const k = K(27.5, 30.4, t), fz = DZ - 1.9;
    qDad.root.position.set(DOOR_X, 0, fz); qDad.root.rotation.set(0, Math.PI, 0);
    qDad.pose('Idle_Loop', t, 0.35); qDad.jaw(dO * jawK);
    const freeze = ease(clamp01((t - 28.4) / 0.4)); qDad.rotBone('Head', 0, 0.45 * freeze, 0); qDad.rotBone('hand_r', Math.sin(t * 25) * 0.05 * freeze, 0, 0);
    silbon.position.set(DOOR_X + 0.1, 0, fz + 0.85); silbon.rotation.y = Math.PI; silbonWalk(30, 0);
    silbon.userData.arms[0].rotation.set(lerp(0, -0.85, ease(clamp01((t - 27.4) / 1.0))), 0, -0.2); silbon.userData.head.rotation.set(0.45 + 0.05 * Math.sin(t * 1.3), 0, 0.15 * ease(clamp01((t - 29) / 1)));
    ey.eyeMat.emissiveIntensity = t > 28.6 ? 9 * ease((t - 28.6) / 0.3) : 0; ey.eyeLight.intensity = t > 28.6 ? 0.2 : 0;
    const f = facePt(qDad); cam(f.x + 0.3 + Math.sin(t * 11) * 0.003, f.y - 0.05, f.z - lerp(1.6, 1.25, k), f.x + 0.05, f.y + 0.42, f.z + 0.5, 46);
  } else {                                           // K: its eyes over his shoulder
    show(qDad); const k = K(30.4, 31.6, t), fz = DZ - 1.9;
    qDad.root.position.set(DOOR_X, 0, fz); qDad.root.rotation.set(0, Math.PI, 0); qDad.pose('Idle_Loop', t, 0.35); qDad.rotBone('Head', 0, 0.45, 0);
    silbon.position.set(DOOR_X + 0.1, 0, fz + 0.85); silbon.rotation.y = Math.PI; silbonWalk(30, 0);
    silbon.userData.arms[0].rotation.set(-0.85, 0, -0.2); silbon.userData.head.rotation.set(0.45, 0, 0.15 + 0.1 * k); ey.eyeMat.emissiveIntensity = 10; ey.eyeLight.intensity = 0.15;
    cam(DOOR_X + 0.2, 2.12, fz - lerp(0.35, 0.15, k), DOOR_X + 0.1, 2.36, fz + 0.85, lerp(36, 26, k));
  }
  drawFace(bo, blinkF(t), t < 18 ? 0.5 : 1, Math.sin(t * 1.3) * 0.4);
  momFace.draw(mo, blinkF(t + 0.4), 0.8, -0.2);
  dadFace.draw(dO, blinkF(t + 0.8), t > 27 ? 1 : 0.1, 0);
  updateRigid();
  composer.render();
  return renderer.domElement.toDataURL('image/jpeg', 0.94);
};
fetch('lip30.json').then(r => r.ok ? r.json() : null).catch(() => null).then(j => { window.LIP = j; window.ready = true; });
