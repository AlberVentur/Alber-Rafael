// ================= PART 2 — "¿Quién estaba en la puerta?" (narrated, 16:9) =================
// (appended after the Part 1 scene + helpers; Part 1 renderAt is replaced)
const ENV = __ENV__;                                   // narration loudness per 1/24 s (for lip-sync)
const env = t => ENV[Math.max(0, Math.min(ENV.length - 1, Math.round(t * 24)))] || 0;
const talk = (t, a, b, g = 1) => IN(a, b, t) ? Math.min(1, env(t) * 1.3 * g) : 0;
const hemi = scene.children.find(o => o.isHemisphereLight);
const MOON_COL = moonLight.color.clone(), MOON_I = moonLight.intensity, HEMI_I = hemi.intensity;

// ---- second mother (the real one, in the hammock) with her own face ----
function cloneNoUD(o) { const saved = []; o.traverse(c => { saved.push([c, c.userData]); c.userData = {}; });
  const k = o.clone(true); saved.forEach(([c, u]) => c.userData = u); return k; }
const realMom = cloneNoUD(mother); scene.add(realMom); realMom.rotation.order = 'YXZ';
const rmHead = realMom.children.find(c => c.isGroup && Math.abs(c.position.y - 1.6) < 1e-3);
const momFace2 = makeFace({ skin: '#8f5a3c', lashes: true, lip: '#7a3a30', brow: 0.0075, age: 0.7, eyeH: 0.015 });
rmHead.remove(rmHead.children[0]); rmHead.add(makeHeadMesh(momFace2, 0x9a6448, 0.36));
const rmArms = realMom.children.filter(c => c.isGroup && Math.abs(c.position.y - 1.34) < 1e-3);

// ---- the impostor's long fingers + black nails, red glints in her eyes ----
const claw = new THREE.Group(); claw.position.y = -0.29; armW.userData.fo.add(claw);
{ const sk = M(0x8a5a40), nail = M(0x0a0806);
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set((i - 1.5) * 0.018, 0, 0.01); f.rotation.set(0.15 * (i % 2), 0, (i - 1.5) * 0.09); claw.add(f);
    const L = 0.2 + (i === 1 || i === 2 ? 0.05 : 0); const g = new THREE.BoxGeometry(0.013, L, 0.013); g.translate(0, -L / 2, 0); f.add(mesh(g, sk));
    const j = mesh(new THREE.IcosahedronGeometry(0.01, 0), sk); j.position.y = -L * 0.5; f.add(j);
    const n = mesh(new THREE.ConeGeometry(0.009, 0.04, 4), nail); n.rotation.x = Math.PI; n.position.y = -L - 0.015; f.add(n); }
  const th = new THREE.Group(); th.position.set(0.035, 0, 0.02); th.rotation.z = 0.7; claw.add(th);
  const g = new THREE.BoxGeometry(0.014, 0.12, 0.014); g.translate(0, -0.06, 0); th.add(mesh(g, sk)); }
const momEyes = [-1, 1].map(s => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: redGlowTex, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true, opacity: 0 }));
  sp.position.set(s * 0.055, 0.005, 0.165); sp.scale.set(0.05, 0.035, 1); mHead.add(sp); return sp; });

// ---- props: sack on the ground, cookie tin, bone, steam, mist entering, the caño ----
const sackG2 = sack.clone(); scene.add(sackG2); sackG2.position.set(DOOR_X + 0.35, 0.3, DOOR_Z - 0.85); sackG2.rotation.set(0.4, 0.6, 0.2);
const tin = new THREE.Group(); scene.add(tin);
const tinTex = canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#1f4f8a'; g.fillRect(0, 0, w, h); g.fillStyle = '#d8b04a'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#e8dcc0' : '#c8423a'; g.beginPath(); g.arc(16 + i * 32, h / 2, 10, 0, 7); g.fill(); }
  for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(90,60,30,0.35)'; g.fillRect(Math.random() * w, Math.random() * h, 3, 2); } });
{ const body = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.09, 18, 1, true), M(0xffffff, { map: tinTex, metalness: 0.5, roughness: 0.45, side: THREE.DoubleSide })); body.position.y = 0.045; tin.add(body);
  const bot = mesh(new THREE.CircleGeometry(0.15, 18), M(0x1a1a1a)); bot.rotation.x = -Math.PI / 2; bot.position.y = 0.004; tin.add(bot); }
const tinLid = new THREE.Group(); tin.add(tinLid);
{ const l = mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.02, 18), M(0x1f4f8a, { metalness: 0.5, roughness: 0.4 })); tinLid.add(l);
  const r = mesh(new THREE.TorusGeometry(0.15, 0.006, 4, 18), M(0xd8b04a, { metalness: 0.6 })); r.rotation.x = Math.PI / 2; r.position.y = 0.011; tinLid.add(r); }
const tinBone = makeBone(); tinBone.scale.setScalar(0.95); tinBone.position.set(0, 0.035, 0); tinBone.rotation.y = 0.5; tin.add(tinBone);
const steamTex = softTex([[0, 'rgba(230,235,245,0.55)'], [0.5, 'rgba(200,210,230,0.18)'], [1, 'rgba(0,0,0,0)']]);
const steam = Array.from({ length: 6 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, depthWrite: false, transparent: true, opacity: 0, fog: false })); tin.add(s); return s; });
const mudBone = makeBone(); mudBone.scale.setScalar(1.25); scene.add(mudBone);
const inMist = Array.from({ length: 9 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: mistTex, depthWrite: false, transparent: true, opacity: 0, fog: false })); s.userData.o = rr(0, 1); s.userData.x = rr(-0.5, 0.5); scene.add(s); return s; });
// caño (stream) west of the path
const CX = 5.2, CANO = new THREE.Group(); scene.add(CANO);
{ const pts = []; for (let z = -16; z <= 6; z += 0.5) pts.push([CX + Math.sin(z * 0.25) * 0.6, z]);
  const water = new THREE.BufferGeometry(), mud = new THREE.BufferGeometry(); const wp = [], mp = [], wi = [], mi = [];
  pts.forEach(([x, z], i) => { wp.push(x - 0.65, 0.035, z, x + 0.65, 0.035, z); mp.push(x - 1.35, 0.055, z, x - 0.55, 0.045, z, x + 0.55, 0.045, z, x + 1.35, 0.055, z);
    if (i) { const a = (i - 1) * 2; wi.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); const b = (i - 1) * 4; mi.push(b, b + 4, b + 1, b + 1, b + 4, b + 5, b + 2, b + 6, b + 3, b + 3, b + 6, b + 7); } });
  water.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3)); water.setIndex(wi); water.computeVertexNormals();
  mud.setAttribute('position', new THREE.Float32BufferAttribute(mp, 3)); mud.setIndex(mi); mud.computeVertexNormals();
  CANO.add(mesh(water, M(0x1c3a4a, { metalness: 0.7, roughness: 0.12, side: THREE.DoubleSide })));
  CANO.add(mesh(mud, M(0x3a2c1e, { roughness: 1, side: THREE.DoubleSide })));
  for (let i = 0; i < 40; i++) { const z = rr(-15, 5), s = rnd() < 0.5 ? -1 : 1; const r = mesh(new THREE.ConeGeometry(0.03, rr(0.6, 1.2), 3), M(0x4d5a2a)); r.position.set(CX + Math.sin(z * 0.25) * 0.6 + s * rr(0.7, 1.3), 0.4, z); r.rotation.z = rr(-0.2, 0.2); CANO.add(r); } }
const caX = z => CX + Math.sin(z * 0.25) * 0.6;
{ const im = scene.children.find(o => o.isInstancedMesh && o.count === 9000); const m4 = new THREE.Matrix4(), v = new THREE.Vector3(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < im.count; i++) { im.getMatrixAt(i, m4); v.setFromMatrixPosition(m4); if (v.z > -16 && v.z < 6 && Math.abs(v.x - caX(v.z)) < 1.7) im.setMatrixAt(i, zero); } im.instanceMatrix.needsUpdate = true; }
// moonlight through the open door: light + patch on the back wall + the tall man's shadow
const doorLight = new THREE.PointLight(0x9ab4ff, 0, 7, 1.2); doorLight.position.set(DOOR_X, 1.3, DOOR_Z - 1.0); scene.add(doorLight);
const WALLZ = 10.2 + HD / 2 - 0.1;
const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.3), new THREE.MeshBasicMaterial({ map: softTex([[0, 'rgba(150,175,255,0.55)'], [0.6, 'rgba(110,140,230,0.25)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false }));
patch.position.set(-1.75, 1.15, WALLZ - 0.005); patch.rotation.y = Math.PI; scene.add(patch);
const shadowTex = canvasTex(256, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.filter = 'blur(5px)'; g.fillStyle = 'rgba(0,0,0,0.92)';
  const cx = w / 2; g.beginPath(); g.ellipse(cx, 70, 105, 14, 0, 0, 7); g.fill(); g.fillRect(cx - 34, 26, 68, 46); g.beginPath(); g.ellipse(cx, 100, 22, 30, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(cx - 44, 130); g.lineTo(cx + 44, 130); g.lineTo(cx + 34, 300); g.lineTo(cx - 34, 300); g.fill();
  g.beginPath(); g.moveTo(cx - 44, 135); g.lineTo(cx - 70, 330); g.lineTo(cx - 60, 335); g.lineTo(cx - 34, 150); g.fill();
  g.beginPath(); g.moveTo(cx + 44, 135); g.lineTo(cx + 66, 340); g.lineTo(cx + 56, 345); g.lineTo(cx + 34, 150); g.fill();
  g.fillRect(cx - 32, 295, 26, h - 295); g.fillRect(cx + 6, 295, 26, h - 295); });
const shadowMan = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.9 * 1.25), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0, fog: false }));
shadowMan.position.set(-1.75, 1.15, WALLZ - 0.01); shadowMan.rotation.y = Math.PI; scene.add(shadowMan);

const BOY_MID = [-2.45, 10.15];
function boyIndoorStand(x, z, ry) { boy.position.set(x, 0.02, z); boy.rotation.set(0, ry, 0); boyHat.forEach(h => h.visible = false); armL.rotation.set(0.1, 0, 0.12); armR.rotation.set(0.1, 0, -0.12); armR.userData.fore.rotation.x = -0.1; armL.userData.fore.rotation.x = -0.1; }
function holdTin(t, shake = 0) {
  armL.rotation.set(-0.95, 0, 0.06); armR.rotation.set(-0.95, 0, -0.06); armL.userData.fore.rotation.x = -0.55; armR.userData.fore.rotation.x = -0.55;
  boy.updateMatrixWorld(true); const a = new THREE.Vector3(0, -0.24, 0), b = new THREE.Vector3(0, -0.24, 0); armL.userData.fore.localToWorld(a); armR.userData.fore.localToWorld(b);
  tin.position.copy(a.add(b).multiplyScalar(0.5)).add(new THREE.Vector3(Math.sin(t * 41) * shake, -0.05 + Math.sin(t * 37) * shake, Math.cos(t * 53) * shake)); tin.rotation.set(0, boy.rotation.y, 0);
}
function head3(obj) { obj.updateMatrixWorld(true); const v = new THREE.Vector3(); obj.getWorldPosition(v); return v; }
const FAKE = [DOOR_X - 0.05, DOOR_Z + 0.42];
function fakeAtDoor() { mother.position.set(FAKE[0], 0, FAKE[1]); mother.rotation.set(0, 0.12, 0); armM.rotation.set(-0.05, 0, -0.12); armM.userData.fo.rotation.x = -0.1; armW.rotation.set(-0.05, 0, 0.12); armW.userData.fo.rotation.x = -0.1; }
function realInHammock() { lieDown(realMom, HX + 0.05, 0.8, 11.2); rmArms.forEach(a => a.rotation.set(0.05, 0, a.position.x < 0 ? -0.12 : 0.12)); }

function reset2(t) {
  reset(200);                                        // part-1 night state; then part-2 defaults
  mists.forEach((m, i) => { m.position.x = ((i * 7.3) % 28 - 14) + m.userData.v * t * 2; });
  realMom.position.set(0, -60, 0); claw.visible = false; momEyes.forEach(e => e.material.opacity = 0);
  tranca.position.set(DOOR_X, 1.0, DOOR_Z + 0.16); tranca.rotation.set(0, 0, 0);
  hinge.rotation.y = t < 1.0 ? 0 : -1.35 * ease(clamp01((t - 1.0) / 1.6));
  const open = hinge.rotation.y < -0.05; gapLight.intensity = open ? 0 : 0.6;
  doorLight.intensity = open ? 2.2 : 0; patch.material.opacity = open ? 1 : 0; shadowMan.material.opacity = 0;
  sackG2.visible = true; tinLid.visible = true; tin.position.set(HX + 0.1, 0.0, 10.25); tin.rotation.set(0, 0.3, 0); tinLid.position.set(0, 0.1, 0); tinLid.rotation.set(0, 0, 0); tinBone.visible = true;
  steam.forEach(s => s.material.opacity = 0); mudBone.position.set(0, -60, 0); inMist.forEach(s => s.material.opacity = 0);
  moonLight.color.copy(MOON_COL); moonLight.intensity = MOON_I; hemi.intensity = HEMI_I; CANO.visible = false;
  momFill.position.set(FAKE[0] + 0.35, 1.75, FAKE[1] + 1.0); momFill.color.set(0x8aa0e0); momFill.intensity = 0.9;
  fakeAtDoor(); realInHammock(); boyIndoorStand(BOY_MID[0], BOY_MID[1], Math.PI * 0.85);
}
function flashbackLight(day) { moonLight.color.set(0xffc888); moonLight.intensity = 3.2; hemi.intensity = 2.2; CANO.visible = true;
  if (day === 'in') { lamp2Light.intensity = 4; lampGlass.material.emissiveIntensity = 3; inLight.intensity = 5; } }
function faces2(t, o) {
  drawFace(o.bo || 0, blinkAt(t), o.bf || 0, o.bl !== undefined ? o.bl : Math.sin(t * 1.3) * 0.5);
  momFace.draw(o.mo || 0, o.mb !== undefined ? o.mb : blinkAt(t + 0.4), o.mf || 0, o.ml || 0, o.ms || 0);
  momFace2.draw(o.ro || 0, blinkAt(t + 1.1), o.rf || 0, o.rl || 0, 0);
}

window.renderAt = function (t) {
  reset2(t);
  const F = {};
  const MS = 0.85;                                   // the impostor's fixed smile
  if (t < 3.0) {                                   // A she lifts the tranca and opens the door (from behind her)
    const k = K(0, 3.0, t); mother.rotation.y = Math.PI; armW.rotation.set(-1.4, 0, -0.1); armM.rotation.set(-1.3, 0, 0.1);
    const lift = ease(clamp01(t / 0.8)); tranca.position.set(DOOR_X - lift * 0.8, 1.0 + Math.sin(lift * Math.PI) * 0.15, DOOR_Z + 0.16 + lift * 0.1); tranca.rotation.z = lift * 1.2;
    if (t > 0.8) { armW.rotation.set(-1.2, 0, 0.1); armM.rotation.set(-0.3, 0, -0.1); }
    cam(DOOR_X + 0.45, 1.65, DOOR_Z + lerp(2.0, 1.75, k), DOOR_X - 0.05, 1.25, DOOR_Z, 46); F.ms = MS;
  } else if (t < 5.0) {                            // B nobody outside (over her shoulder)
    const k = K(3.0, 5.0, t); mother.position.set(0, -60, 0);
    cam(DOOR_X - 0.12, 1.5, DOOR_Z + 0.9, pathX(-25) - 0.8, 1.3, -25, lerp(38, 32, k)); F.ms = MS;
  } else if (t < 7.5) {                            // C only the sack, on the dirt
    const k = K(5.0, 7.5, t); mother.position.set(0, -60, 0);
    cam(DOOR_X - 1.6, lerp(0.75, 0.6, k), DOOR_Z - lerp(3.2, 2.8, k), sackG2.position.x, 0.3, sackG2.position.z, 38);
  } else if (t < 11.1) {                           // D the smell of wet monte creeps into the house (mist over the floor)
    const k = K(7.5, 11.1, t); mother.position.set(0, -60, 0);
    inMist.forEach((s, i) => { const u = ((t - 7.5) * 0.25 + s.userData.o) % 1; s.position.set(DOOR_X + s.userData.x + u * 0.3, 0.15 + i % 3 * 0.12, lerp(DOOR_Z - 0.6, DOOR_Z + 2.6, u)); s.scale.set(1.6, 0.5, 1); s.material.opacity = 0.7 * Math.sin(Math.PI * u) * clamp01((t - 7.5) / 0.8); });
    boy.position.set(0, -60, 0); cam(DOOR_X + 1.15, 0.32, DOOR_Z + lerp(2.9, 2.5, k), DOOR_X, 0.3, DOOR_Z, 46);
  } else if (t < 13.1) {                           // E Pedrito does not move
    const k = K(11.1, 13.1, t); boyIndoorStand(BOY_MID[0], BOY_MID[1], Math.PI * 0.95); F.bf = 0.9; F.bl = 0;
    const hp = head3(head); cam(hp.x - 0.15, hp.y + 0.02, hp.z - lerp(0.75, 0.6, k), hp.x, hp.y, hp.z, 32);
  } else if (t < 16.3) {                           // F ...he knew where that bone was (under the hammock)
    const k = K(13.1, 16.3, t); boy.position.set(0, -60, 0);
    cam(HX + lerp(1.5, 0.9, k), lerp(0.45, 0.3, k), 10.25 - lerp(0.9, 0.5, k), tin.position.x, 0.05, tin.position.z, 40);
  } else if (t < 31.0) {                           // G flashback, three weeks earlier (graded sepia in the edit)
    flashbackLight(t > 23.6 ? 'in' : 'out'); boyHat.forEach(h => h.visible = t < 23.6); mother.position.set(0, -60, 0); realMom.position.set(0, -60, 0); sackG2.visible = false;
    hinge.rotation.y = -1.35; doorLight.intensity = 0; patch.material.opacity = 0;
    if (t < 19.3) {                                // G1 playing by the caño
      const k = K(16.3, 19.3, t), z = lerp(-1.5, -3.2, k), x = caX(z) + 1.0;
      boy.position.set(x, 0, z); boy.rotation.set(0, Math.PI + 0.5, 0); const ph = t * 8; boyLegs[0].rotation.x = Math.sin(ph) * 0.45; boyLegs[1].rotation.x = -Math.sin(ph) * 0.45;
      armL.rotation.set(Math.sin(ph) * 0.5, 0, 0.15); armR.rotation.set(-Math.sin(ph) * 0.5, 0, -0.15); boy.position.y = Math.abs(Math.sin(ph)) * 0.04; F.bf = -0.2;
      cam(x + 2.2, 1.9, z + lerp(2.8, 2.4, k), caX(z - 1.5) - 0.3, 0.2, z - 1.8, 44);
    } else if (t < 23.6) {                         // G2 a long white bone buried in the mud
      const k = K(19.3, 23.6, t), z = -3.6, bx = caX(z) + 0.62; mudBone.position.set(bx, 0.13 + 0.06 * ease(clamp01((t - 21.4) / 1.2)), z); mudBone.rotation.set(0.25 - 0.25 * ease(clamp01((t - 21.4) / 1.2)), 0.4, 0.3);
      boy.position.set(bx + 0.42, -0.36, z + 0.2); boy.rotation.set(0.35, -Math.PI / 2 - 0.2, 0); boyLegs.forEach(l => l.rotation.x = -1.3);
      armR.rotation.set(-1.0 - 0.3 * ease(clamp01((t - 20.5) / 1.0)), 0, 0.1); armL.rotation.set(-0.6, 0, 0.2); F.bf = 0.2; F.bl = 0;
      if (t > 21.4) { boy.updateMatrixWorld(true); const hnd = new THREE.Vector3(0, -0.24, 0); armR.userData.fore.localToWorld(hnd); mudBone.position.lerp(hnd, ease(clamp01((t - 22.2) / 0.8))); }
      cam(bx - lerp(0.75, 0.6, k), 0.5, z - lerp(0.55, 0.45, k), bx + 0.05, 0.16, z, 36);
    } else if (t < 26.3) {                         // G3 the bone goes into the cookie tin
      const k = K(23.6, 26.3, t); tin.position.set(HX + 0.6, 0.02, 10.25); tinLid.position.set(0.25, 0.01, 0.05); tinLid.rotation.set(0, 0, 0.1);
      if (t > 25.0) { const u = ease(clamp01((t - 25.0) / 0.9)); tinLid.position.set(lerp(0.25, 0, u), lerp(0.01, 0.1, u) + Math.sin(u * Math.PI) * 0.08, lerp(0.05, 0, u)); tinLid.rotation.z = lerp(0.1, 0, u); }
      tinBone.position.y = 0.035 + (1 - ease(clamp01((t - 23.6) / 0.9))) * 0.25; boy.position.set(0, -60, 0);
      cam(HX + 0.6 + 0.25, lerp(0.75, 0.62, k), 10.25 - 0.35, HX + 0.6, 0.04, 10.25, 44);
    } else if (t < 28.8) {                         // G4 ...and hid it under the hammock
      const k = K(26.3, 28.8, t), u = ease(clamp01((t - 26.6) / 1.6)); tin.position.set(lerp(HX + 0.6, HX + 0.1, u), 0.02, 10.25);
      boy.position.set(HX + 0.95, -0.36, 10.2); boy.rotation.set(0.25, -Math.PI / 2, 0); boyLegs.forEach(l => l.rotation.x = -1.3); armR.rotation.set(-1.2, 0, 0); armL.rotation.set(-1.2, 0, 0);
      cam(HX + 2.0, 0.55, lerp(11.3, 11.0, k), HX + 0.4, 0.3, 10.2, 46);
    } else {                                       // G5 he never told anyone
      const k = K(28.8, 31.0, t); boyIndoorStand(HX + 0.9, 10.2, -Math.PI / 2 + 0.3); F.bf = -0.3; F.bl = 0.3;
      const hp = head3(head); cam(hp.x - 0.8, hp.y + 0.05, hp.z + lerp(0.5, 0.4, k), hp.x, hp.y - 0.02, hp.z, lerp(30, 26, k));
    }
  } else if (t < 34.0) {                           // H she turns slowly and looks at him
    const k = K(31.0, 34.0, t); mother.rotation.y = lerp(Math.PI, 0.12, ease(clamp01((t - 31.2) / 2.0))); F.ms = MS; F.mf = -0.2;
    cam(FAKE[0] + 0.15, 1.6, FAKE[1] + lerp(2.2, 1.7, k), FAKE[0], 1.45, FAKE[1], 36);
  } else if (t < 35.6) {                           // H2 ...still smiling
    const k = K(34.0, 35.6, t); F.ms = MS + 0.15; F.mf = -0.3; F.ml = 0;
    cam(FAKE[0] + 0.05, 1.6, FAKE[1] + lerp(1.0, 0.8, k), FAKE[0], 1.6, FAKE[1], 28);
  } else if (t < 38.9) {                           // I "Pedrito… dame lo que encontraste en el caño."
    const k = K(35.6, 38.9, t); F.ms = MS; F.mf = -0.3; F.mo = talk(t, 35.6, 38.3) * 0.7; F.ml = 0;
    cam(FAKE[0] + 0.1, 1.62, FAKE[1] + lerp(0.75, 0.6, k), FAKE[0], 1.6, FAKE[1], 28);
  } else if (t < 41.9) {                           // J he had never told her about the caño
    const k = K(38.9, 41.9, t); boyIndoorStand(BOY_MID[0], BOY_MID[1], Math.PI * 0.95); F.bf = 1; F.bl = 0;
    const hp = head3(head); cam(hp.x - 0.1, hp.y + 0.03, hp.z - lerp(0.6, 0.45, k), hp.x, hp.y, hp.z, 30);
  } else if (t < 44.5) {                           // K he takes out the tin, hands shaking
    const k = K(41.9, 44.5, t); boyIndoorStand(BOY_MID[0], BOY_MID[1], Math.PI * 0.95); holdTin(t, 0.006); F.bf = 1; F.bl = 0;
    const tp = tin.position; cam(BOY_MID[0] + 0.156 * lerp(1.4, 1.15, k) - 0.25, 1.15, BOY_MID[1] - 0.988 * lerp(1.4, 1.15, k), tp.x, tp.y + 0.15, tp.z, 38);
  } else if (t < 49.4) {                           // L inside, the bone was warm… as if someone had just let go of it
    const k = K(44.5, 49.4, t); boyIndoorStand(BOY_MID[0], BOY_MID[1], Math.PI * 0.95); holdTin(t, 0.003);
    tinLid.visible = false;
    steam.forEach((s, i) => { const u = ((t * 0.35) + i / steam.length) % 1; s.position.set(Math.sin(i * 2.1 + t) * 0.04, 0.06 + u * 0.35, Math.cos(i * 1.7) * 0.04); s.scale.setScalar(0.08 + u * 0.16); s.material.opacity = 0.55 * Math.sin(Math.PI * u) * clamp01((t - 44.8) / 1.0); });
    const tp = tin.position; cam(tp.x + 0.02, tp.y + lerp(0.55, 0.4, k), tp.z + 0.2, tp.x, tp.y, tp.z - 0.02, 40);
  } else if (t < 51.3) {                           // M she reaches out her hand
    const k = K(49.4, 51.3, t), u = ease(clamp01((t - 49.6) / 1.2)); armW.rotation.set(lerp(-0.05, -1.45, u), 0, lerp(0.12, -0.05, u)); armW.userData.fo.rotation.x = lerp(-0.1, -0.05, u); claw.visible = true; F.ms = MS; F.mf = -0.2;
    cam(FAKE[0] + 0.9, 1.4, FAKE[1] + lerp(2.2, 2.0, k), FAKE[0], 1.25, FAKE[1] + 0.4, 40);
  } else if (t < 53.7) {                           // N her fingers were far too long
    const k = K(51.3, 53.7, t); armW.rotation.set(-1.45, 0, -0.05); armW.userData.fo.rotation.x = -0.05; claw.visible = true; claw.children.forEach((f, i) => { if (i < 4) f.rotation.x = 0.15 * (i % 2) + Math.sin(t * 3 + i) * 0.12; });
    const hp = new THREE.Vector3(0, -0.4, 0); mother.updateMatrixWorld(true); armW.userData.fo.localToWorld(hp);
    cam(hp.x + 0.45, hp.y + 0.12, hp.z + lerp(0.55, 0.42, k), hp.x, hp.y - 0.02, hp.z, 34);
  } else if (t < 56.1) {                           // O the nails, black with earth
    const k = K(53.7, 56.1, t); armW.rotation.set(-1.45, 0, -0.05); armW.userData.fo.rotation.x = -0.05; claw.visible = true; claw.children.forEach((f, i) => { if (i < 4) f.rotation.x = 0.4 + Math.sin(t * 2 + i) * 0.1; });
    const hp = new THREE.Vector3(0, -0.5, 0); mother.updateMatrixWorld(true); armW.userData.fo.localToWorld(hp);
    cam(hp.x - 0.15, hp.y - 0.05, hp.z + lerp(0.3, 0.22, k), hp.x, hp.y, hp.z, 34);
  } else if (t < 59.0) {                           // P1 and her shadow on the wall… was not a woman's
    const k = K(56.1, 59.0, t); armW.rotation.set(-1.45, 0, -0.05); claw.visible = true; shadowMan.material.opacity = 0.85; F.ms = MS;
    cam(-0.55, 1.35, lerp(9.3, 9.6, k), lerp(-1.9, -1.8, k), 1.3, lerp(9.6, 11.2, k), 54);
  } else if (t < 63.4) {                           // P2 ...a very tall, very thin man, with a hat
    const k = K(59.0, 63.4, t); armW.rotation.set(-1.45, 0, -0.05); claw.visible = true; shadowMan.material.opacity = 0.9; F.ms = MS;
    cam(-1.75 + 0.05, lerp(1.0, 1.35, k), WALLZ - lerp(1.9, 1.5, k), -1.75, lerp(1.3, 1.95, ease(k)), WALLZ, 44);
  } else if (t < 68.3) {                           // Q "Dámelo, mijo… y me voy."
    const k = K(63.4, 68.3, t); F.ms = MS + 0.15; F.mf = -0.35; F.mo = talk(t, 63.6, 68.1) * 0.6; F.ml = 0; armW.rotation.set(-1.3, 0, -0.05); claw.visible = true;
    momEyes.forEach(e => e.material.opacity = 0.25 * clamp01((t - 64.5) / 2));
    cam(FAKE[0] + 0.05, 1.6, FAKE[1] + lerp(0.8, 0.52, k), FAKE[0], 1.6, FAKE[1], 28);
  } else if (t < 73.2) {                           // R Pedrito takes a step toward the door… and then, behind him
    const k = K(68.3, 73.2, t), u = ease(clamp01((t - 68.6) / 1.6)); armW.rotation.set(-1.3, 0, -0.05); claw.visible = true; F.ms = MS;
    boyIndoorStand(lerp(BOY_MID[0], -2.25, u), lerp(BOY_MID[1], 9.8, u), Math.PI * 0.95); holdTin(t, 0.004); F.bf = 0.8;
    if (u > 0 && u < 1) { const ph = t * 9; boyLegs[0].rotation.x = Math.sin(ph) * 0.3; boyLegs[1].rotation.x = -Math.sin(ph) * 0.3; }
    cam(-2.7, 1.05, lerp(11.0, 10.8, k), FAKE[0], 1.2, FAKE[1], 44);
  } else if (t < 76.6) {                           // S1 from the hammock… a whisper
    const k = K(73.2, 76.6, t); boyIndoorStand(-2.25, 9.8, Math.PI * 0.95); holdTin(t, 0.004); F.ms = MS; F.rf = 1;
    cam(HX + 0.6, lerp(1.9, 1.75, k), lerp(9.4, 9.6, k), HX + 0.05, 0.9, 10.6, 42);
  } else if (t < 80.4) {                           // S2 his mother's voice. His REAL mother. Trembling
    const k = K(76.6, 80.4, t); F.rf = 1; F.rl = 0.6; F.ro = 0.1 + Math.abs(Math.sin(t * 23)) * 0.08;
    realMom.position.x += Math.sin(t * 47) * 0.004; rmHead.rotation.set(0, 0, 0.45 + Math.sin(t * 31) * 0.03);
    const hp = head3(rmHead); cam(hp.x + 0.02, hp.y + lerp(0.75, 0.6, k), hp.z + 0.03, hp.x, hp.y, hp.z, 34, true);
  } else if (t < 84.6) {                           // T "Pedrito… no se lo des. Esa no soy yo."
    const k = K(80.4, 84.6, t); F.rf = 1; F.rl = 0.6; F.ro = talk(t, 80.5, 84.3) * 0.6;
    realMom.position.x += Math.sin(t * 47) * 0.004; rmHead.rotation.set(0, 0, 0.45 + Math.sin(t * 31) * 0.03);
    const hp = head3(rmHead); cam(hp.x + 0.02, hp.y + lerp(0.6, 0.48, k), hp.z + 0.03, hp.x, hp.y, hp.z, 32, true);
  } else if (t < 87.3) {                           // U Pedrito, in the middle of the two
    const k = K(84.6, 87.3, t); boyIndoorStand(-2.25, 9.8, Math.PI * 0.95); holdTin(t, 0.004); F.bf = 1; F.ms = MS; F.rf = 1; armW.rotation.set(-1.3, 0, -0.05); claw.visible = true;
    boy.rotation.y = Math.PI * 0.95 + Math.sin(clamp01((t - 85.2) / 1.6) * Math.PI) * 1.2;
    cam(lerp(-0.6, -0.75, k), 1.75, 10.0, -2.5, 0.95, 10.0, 62);
  } else if (t < 89.9) {                           // V the one at the door stopped smiling
    const k = K(87.3, 89.9, t); const u = ease(clamp01((t - 87.8) / 0.9)); F.ms = MS * (1 - u); F.mf = lerp(-0.3, -0.9, u); F.ml = 0; armW.rotation.set(-1.3, 0, -0.05); claw.visible = true;
    momEyes.forEach(e => e.material.opacity = 0.25 + 0.55 * u);
    cam(FAKE[0] + 0.04, 1.6, FAKE[1] + lerp(0.6, 0.48, k), FAKE[0], 1.6, FAKE[1], 28);
  } else if (t < 92.4) {                           // W1 far away, very far, down the road (past her shoulder)
    const k = K(89.9, 92.4, t); mother.rotation.y = 0.12; armW.rotation.set(-1.3, 0, -0.05); claw.visible = true; F.mf = -0.9; momEyes.forEach(e => e.material.opacity = 0.8);
    cam(FAKE[0] + 0.25, 1.55, FAKE[1] + 1.4, pathX(-40), 1.3, -40, lerp(30, 24, k));
  } else if (t < 96.0) {                           // W2 the whistle on the empty road
    const k = K(92.4, 96.0, t); mother.position.set(0, -60, 0); sackG2.visible = true;
    cam(DOOR_X + 0.1, 1.2, DOOR_Z - lerp(1.6, 2.6, k), pathX(-45), 1.7, -45, lerp(38, 30, k));
  } else if (t < 100.6) {                          // X Pedrito remembers what the old folks said: if you hear it far…
    const k = K(96.0, 100.6, t); boyIndoorStand(-2.25, 9.8, Math.PI * 0.95); holdTin(t, 0.004); F.bf = 1; F.bl = 0;
    const hp = head3(head); cam(hp.x - 0.08, hp.y + 0.02, hp.z - lerp(0.75, 0.38, ease(k)), hp.x, hp.y, hp.z, 30);
  } else if (t < 102.3) {                          // X2 …it's because it's CLOSE (her eyes flare, head tilts)
    const k = K(100.6, 102.3, t); F.mf = -1; F.ms = 0; F.mo = 0.25; armW.rotation.set(-1.3, 0, -0.05); claw.visible = true;
    mHead.rotation.set(0.05, 0, 0.35 * ease(clamp01((t - 100.7) / 0.4))); momEyes.forEach(e => { e.material.opacity = 1; e.scale.set(0.07, 0.05, 1); });
    cam(FAKE[0] + 0.03, 1.58, FAKE[1] + lerp(0.5, 0.42, k), FAKE[0], 1.6, FAKE[1], 28);
  } else if (t < 105.8) {                          // Y so… who was standing at the door?
    const k = K(102.3, 105.8, t); F.mf = -1; armW.rotation.set(-1.3, 0, -0.05); claw.visible = true; mHead.rotation.set(0.05, 0, 0.35);
    momEyes.forEach(e => e.material.opacity = 1); moonFill.intensity = 0.2;
    boyIndoorStand(-2.25, 9.8, Math.PI * 0.95); holdTin(t, 0.004);
    cam(-2.35, 1.2, lerp(11.3, 10.6, ease(k)), FAKE[0], 1.35, FAKE[1], lerp(46, 34, k));
  } else {                                         // Z outside: the open door, the figure inside… and the sack moves
    const k = K(105.8, 110.1, t); mHead.rotation.set(0.05, 0, 0.35); momEyes.forEach(e => e.material.opacity = 1); F.mf = -1; armW.rotation.set(-1.3, 0, -0.05); claw.visible = true;
    mother.rotation.y = 0.12 + Math.PI; inLight.intensity = 0;
    if (t > 107.6) { sackG2.rotation.z = 0.2 + Math.sin(t * 22) * 0.08 * clamp01((109.3 - t) / 0.5); sackG2.position.y = 0.3 + Math.abs(Math.sin(t * 15)) * 0.02; }
    cam(DOOR_X - lerp(1.3, 0.8, k), 1.1, DOOR_Z - lerp(4.2, 3.2, k), DOOR_X, 1.1, DOOR_Z, 40);
  }
  faces2(t, F);
  renderer.render(scene, camera);
  return renderer.domElement.toDataURL('image/jpeg', 0.94);
};
window.ready = true;
