// ================= 60 s: "La nada nos está mirando" — Parte 1 =================
// father's red eyes (hidden until the end)
const redT = softTex([[0, 'rgba(255,70,40,1)'], [0.3, 'rgba(255,20,10,0.5)'], [1, 'rgba(0,0,0,0)']]);
const dadEyes = [-1, 1].map(s => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: redT, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  sp.scale.set(0.13, 0.08, 1); sp.material.depthTest = false; sp.renderOrder = 6; sp.position.set(s * 0.058, 0.014, 0.17); fDad.head.add(sp); return sp; });
const dadEyeLight = new THREE.PointLight(0xff2010, 0, 0.8, 2); dadEyeLight.position.set(0, 0.02, 0.25); fDad.head.add(dadEyeLight);
// smoke when the fire is put out
const smokeT = softTex([[0, 'rgba(120,120,130,0.5)'], [1, 'rgba(0,0,0,0)']]);
const smoke = []; for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeT, depthWrite: false, transparent: true, opacity: 0 })); fire.add(s); smoke.push(s); }
const lipB = (k, t) => (window.LIP && window.LIP[k] && window.LIP[k][Math.round(t * 24)]) || 0;
const S = (a, b, t) => t >= a && t < b;
const E = (a, b, t) => ease(clamp01((t - a) / (b - a)));
function camFace(ch, dx, dy, dz, fov = 30, ty = 0) { const f = facePt(ch); cam(f.x + dx, f.y + dy, f.z + dz, f.x, f.y + ty, f.z, fov); return f; }
function dadWalk(t, z0, z1, a, b, facing, speed = 0.85, sway = 1) {
  const u = E(a, b, t), z = lerp(z0, z1, u);
  fDad.root.position.set(pathX(z) + 0.12 * sway * Math.sin(t * 1.9), 0, z); fDad.root.rotation.set(0, facing + 0.2 * sway * Math.sin(t * 1.9 + 0.4), 0.06 * sway * Math.sin(t * 1.9 + 1.2));
  fDad.pose('Walk_Loop', t, speed); return z;
}

window.renderAt = function (t) {
  reset(t);
  [fMom].forEach(c => c.root.visible = false); fKid.root.visible = true; fGrand.root.visible = true; fDad.root.visible = false;
  inLight.intensity = 3.5; porchLight.intensity = 0;
  // ---- fire state: dies at 38.6–39.4
  const fireOn = 1 - E(38.6, 39.4, t);
  fireAnim(t); flames.forEach(f => f.visible = fireOn > 0.05); fireGlow.material.opacity = fireOn; fireLight.intensity *= fireOn; sparks.forEach(([s]) => s.visible = s.visible && fireOn > 0.3);
  smoke.forEach((s, i) => { const u = (t - 38.7 - i * 0.12) / 2.5; const on = u > 0 && u < 1; s.material.opacity = on ? 0.5 * (1 - u) : 0; s.position.set(0.1 * Math.sin(i * 2 + t), 0.3 + u * 1.6, 0.1 * Math.cos(i)); s.scale.setScalar(0.4 + u * 1.2); });
  keyFill.color.set(fireOn > 0.5 ? 0xffe6cc : 0x9ab4ff); keyFill.intensity = fireOn > 0.5 ? 1.6 : 0.9;
  if (t > 39.4) inLight.intensity = 0;
  dadEyes.forEach(e => e.material.opacity = 0); dadEyeLight.intensity = 0;
  // ---- default seated family
  const gx = FX - 0.95, gz = FZ + 0.12, kx = FX + 0.85, kz = FZ + 0.28;
  const gRy = Math.atan2(FX - gx, FZ - gz) - 0.15, kRy = Math.atan2(FX - kx, FZ - kz) + 0.1;
  const gSpeak = lipB('g', t), bSpeak = lipB('b', t), dSpeak = lipB('d', t);
  // grandpa
  if (t < 34.2) { sitAt(fGrand, gx, gz, gRy, -0.06); fGrand.pose(gSpeak > 0.02 || S(3.0, 7.7, t) || S(15.6, 17.8, t) ? 'Sitting_Talking_Loop' : 'Sitting_Idle_Loop', t, 0.8); }
  else if (t < 35.6) { sitAt(fGrand, gx, gz, gRy, -0.06); fGrand.pose('Sitting_Exit', (t - 34.2) * 1.1); }
  else if (t < 45.5) { fGrand.root.position.set(gx + 0.1, 0, gz - 0.25); fGrand.root.rotation.set(0, Math.PI + 0.3, 0); fGrand.pose(gSpeak > 0.02 ? 'Idle_Talking_Loop' : 'Idle_Loop', t, 0.7); }
  else { fGrand.root.position.set(kx - 0.35, 0, kz - 0.05); fGrand.root.rotation.set(0, Math.PI - 0.05, 0); fGrand.pose('Idle_Loop', t, 0.5); }
  // boy
  if (t < 37.2) { sitAt(fKid, kx, kz, kRy, -0.03); fKid.pose(S(23.0, 24.8, t) ? 'Sitting_Talking_Loop' : 'Sitting_Idle_Loop', t + 1.1, 0.9); }
  else if (t < 38.4) { sitAt(fKid, kx, kz, kRy, -0.03); fKid.pose('Sitting_Exit', (t - 37.2) * 1.2); }
  else if (t < 39.8) { fKid.root.position.set(FX + 0.45, 0, FZ + 0.35); fKid.root.rotation.set(0, Math.atan2(-0.45, -0.35), 0); fKid.pose('Interact', (t - 38.4) + 0.2); }
  else { fKid.root.position.set(kx - 0.1, 0, kz - 0.35); fKid.root.rotation.set(0, Math.PI + 0.1, 0); fKid.pose('Idle_Loop', t, 0.6); }
  // boy looks toward the dark / the voice
  if (S(7.4, 9.0, t)) fKid.rotBone('Head', 0, -0.9 * E(7.4, 8.0, t), 0);
  if (S(21.7, 27, t)) fKid.rotBone('Head', 0, -0.6, 0);
  // ---- father
  let dadPath = false;
  if (S(9, 12.6, t)) { fDad.root.visible = true; dadWalk(t, FZ - 7, FZ - 1.7, 9, 12.6, 0); dadPath = true; }
  else if (S(12.6, 21.7, t)) { fDad.root.visible = true; fDad.root.position.set(FX + 0.05, 0, FZ - 1.6); fDad.root.rotation.set(0, t < 18 ? -0.5 : 0.2, 0.04 * Math.sin(t * 1.7)); fDad.pose(dSpeak > 0.02 || S(18.3, 21.6, t) ? 'Idle_Talking_Loop' : 'Idle_Loop', t, 0.9); }
  else if (S(21.7, 27, t)) { fDad.root.visible = true; dadWalk(t, FZ - 1.8, FZ - 9, 21.7, 27, Math.PI); }
  else if (S(41.4, 45.5, t)) { fDad.root.visible = true; dadWalk(t, FZ - 12, FZ - 3.4, 41.4, 45.5, 0, 0.5, 0.2); fDad.rotBone('Head', 0.55, 0, 0); }
  else if (t >= 45.5) { fDad.root.visible = true; fDad.root.position.set(pathX(FZ - 3.4), 0, FZ - 3.4); fDad.root.rotation.set(0, 0, 0); fDad.pose('Idle_Loop', t, 0.25);
    const lift = 1 - E(54.2, 56.0, t); fDad.rotBone('Head', 0.55 * lift, 0, 0.1 * (1 - lift));
    if (t > 56.1) { const g = E(56.1, 56.5, t); dadEyes.forEach(e => e.material.opacity = g); dadEyeLight.intensity = 0.18 * g; } }
  // ---- dog
  dog.position.set(FX + 0.2, 0, FZ - 1.2); dog.rotation.y = Math.PI + 0.15;
  let growl = 0.2, glow = 0.3;
  if (t < 9) growl = E(0.6, 1.4, t);
  else if (t < 21.7) growl = 0.35;
  else if (t < 27) { growl = S(24.6, 27, t) ? 0.6 + 0.4 * Math.abs(Math.sin((t - 24.6) * 9)) : 0.4; }
  else if (t < 37.2) growl = 0.7;
  else if (t < 45.5) { growl = 0.9; glow = t > 39.5 ? 1 : 0.4; }
  else { growl = 1; glow = 1; const back = E(48.2, 50.4, t); dog.position.z = FZ - 1.2 + back * 1.1; dog.position.x = FX + 0.2 + back * 0.4; }
  dogPose(t, growl, glow);
  // ---- the lantern far down the road (father walking away) — stops and dies
  if (S(27, 33.2, t)) { const u = E(27, 31.4, t), z = lerp(FZ - 9.5, FZ - 19, u); lantern.position.set(pathX(z) + 0.15, 0.85 + Math.abs(Math.sin(t * 3.2)) * 0.05 * (t < 31.4 ? 1 : 0), z);
    const on = 1 - E(32.3, 32.9, t); lanternLight.intensity = 2.4 * on * (1 + 0.15 * Math.sin(t * 23)); lantern.userData.glass.material.emissiveIntensity = 3 * on; lantern.children.forEach(c => { if (c.isSprite) c.material.opacity = on; }); }
  // ---- the figure? none: the threat is what comes back
  silbon.visible = false;

  // ================= cameras =================
  if (t < 3.0) { const k = E(0, 3, t); cam(FX + 0.35, lerp(0.75, 0.68, k), FZ - lerp(3.3, 2.7, k), FX - 0.05, 0.75, FZ + 0.4, 48); }
  else if (t < 7.7) { const k = E(3, 7.7, t); camFace(fGrand, 0.55, -0.05, -lerp(0.75, 0.55, k), 30); }
  else if (t < 9) { camFace(fKid, -0.45, 0, -0.5, 30); }
  else if (t < 12.6) { const z = fDad.root.position.z; cam(kx + 0.35, 1.0, kz + 0.6, pathX(z), 1.25, z, 40); }
  else if (t < 15.5) { const k = E(12.6, 15.5, t); camFace(fDad, -0.35, -0.06, 0.55 + 0.2 * (1 - k), 32); }
  else if (t < 18.2) { const k = E(15.5, 18.2, t); camFace(fGrand, 0.5, -0.05, -lerp(0.7, 0.5, k), 28); }
  else if (t < 21.7) { const k = E(18.2, 21.7, t); camFace(fDad, 0.3, -0.07, lerp(0.85, 0.65, k), 32); }
  else if (t < 23.1) { const z = fDad.root.position.z; cam(FX + 0.3, 1.1, FZ + 0.3, pathX(z), 1.0, z, 40); }
  else if (t < 24.7) { camFace(fKid, -0.4, 0.02, -0.45, 30); }
  else if (t < 27) { cam(FX + 0.75, 0.62, FZ - 0.9, pathX(FZ - 9), 0.9, FZ - 9, 30); }
  else if (t < 33.2) { const k = E(27, 33.2, t); cam(FX + 0.4, 1.2, FZ - 1.5, pathX(FZ - 16), 0.9, FZ - 16, lerp(26, 16, k)); }
  else if (t < 34.2) { camFace(fKid, -0.38, 0.02, -0.42, 28); }
  else if (t < 37.2) { const f = facePt(fGrand); cam(f.x + 0.6, f.y - 0.2, f.z - 1.1, f.x, f.y - 0.15, f.z, 36); }
  else if (t < 39.8) { cam(FX - 0.6, 1.2, FZ - 1.6, FX + 0.3, 0.5, FZ + 0.2, 44); }
  else if (t < 41.4) { const k = E(39.8, 41.4, t); cam(FX + 1.6, 1.4, FZ + 0.9, FX, 0.6, FZ - 2, lerp(48, 44, k)); }
  else if (t < 45.5) { const z = fDad.root.position.z; cam(kx + 0.2, 0.9, kz - 0.1, pathX(z), 1.2, z, lerp(34, 30, E(41.4, 45.5, t))); }
  else if (t < 47.0) { camFace(fKid, 0.3, 0.02, -0.42, 30); }
  else if (t < 50.6) { const k = E(47, 50.6, t); const f = facePt(fDad); cam(f.x + 0.25, f.y - 0.25, f.z + lerp(1.5, 1.1, k), f.x, f.y - 0.05, f.z, 34); }
  else if (t < 51.6) { cam(FX + 1.1, 0.4, FZ - 0.4, dog.position.x, 0.4, dog.position.z, 40); }
  else if (t < 54.2) { const f = facePt(fGrand); cam(f.x - 0.35, f.y, f.z - 0.55, f.x - 0.05, f.y - 0.05, f.z, 30); }
  else { const k = E(54.2, 57.0, t); const f = facePt(fDad); cam(f.x + 0.08, f.y - 0.03, f.z + lerp(0.9, 0.45, k), f.x, f.y, f.z, 30); }

  // ================= faces =================
  const fearB = t < 7.4 ? 0.5 : t < 21.7 ? 0.6 : 1;
  drawFace(bSpeak, blinkF(t), fearB, t > 45 ? 0 : Math.sin(t * 1.3) * 0.4);
  grandFace.draw(gSpeak, blinkF(t + 0.6), t > 30 ? 0.8 : 0.25, t < 7.7 ? 0.3 : -0.3);
  dadFace.draw(dSpeak, t > 41 ? 0 : blinkF(t + 0.8), t > 41 ? 0.0 : -0.2, 0);
  updateRigid();
  composer.render();
  return renderer.domElement.toDataURL('image/jpeg', 0.94);
};
fetch('lip60b.json').then(r => r.ok ? r.json() : null).catch(() => null).then(j => { window.LIP = j; window.ready = true; });
