// ================= 10 s SHORT: "Cuando el perro le gruñe a la nada" =================
// grandpa: faceted body on the mocap skeleton, painted face, thick white moustache, dark hat, cream guayabera
const grandFace = makeFace({ skin: '#7a5a48', brow: 0.016, browCol: '#dedad2', age: 1.0, eyeH: 0.012 });
const guayabera = M(0xffffff, { map: clothTex('#ddd2b8', { fold: 'rgba(80,70,50,0.3)', dirt: 0.6, weave: 0.035 }) });
const grandPants = M(0xffffff, { map: clothTex('#8a7c66', { fold: 'rgba(40,30,20,0.35)', dirt: 0.9, weave: 0.03 }) });
const skinGrand = M(0xffffff, { map: skinTex2('#7a5a48') });
const hairGrand = h => { const wh = M(0xd8d4cc);
  [-1, 1].forEach(s => { const side = mesh(new THREE.BoxGeometry(0.05, 0.12, 0.14), wh); side.position.set(s * 0.148, 0.02, -0.05); h.add(side);
    const ear = mesh(new THREE.IcosahedronGeometry(0.036, 0), M(0x7a5a48)); ear.scale.set(0.5, 1, 0.8); ear.position.set(s * 0.155, -0.01, -0.01); h.add(ear); });
  const back = mesh(new THREE.BoxGeometry(0.26, 0.12, 0.06), wh); back.position.set(0, 0.01, -0.15); h.add(back);
  // big bushy white moustache
  const mg = new THREE.Group(); mg.position.set(0, -0.08, 0.16); h.add(mg);
  [-1, 1].forEach(sd => { for (let k = 0; k < 3; k++) { const p = mesh(new THREE.IcosahedronGeometry(0.03 - k * 0.004, 0), wh); p.scale.set(1.4, 0.8, 0.9); p.position.set(sd * (0.022 + k * 0.026), -k * 0.014, -k * 0.008); mg.add(p); } });
  // dark hat, medium brim
  const felt = M(0xffffff, { map: clothTex('#2c241e', { fold: 'rgba(0,0,0,0.3)', dirt: 0.6, weave: 0.04 }) });
  const brim = mesh(new THREE.CylinderGeometry(0.33, 0.34, 0.025, 10), felt); brim.position.y = 0.13; brim.rotation.x = -0.06; h.add(brim);
  const crown = mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.17, 8), felt); crown.position.y = 0.22; h.add(crown);
  const pinch = mesh(new THREE.BoxGeometry(0.04, 0.03, 0.22), M(0x1a1410)); pinch.position.y = 0.31; h.add(pinch);
  const band = mesh(new THREE.CylinderGeometry(0.182, 0.182, 0.03, 8), M(0x120c08)); band.position.y = 0.15; h.add(band); };
const fGrand = await buildFaceted({ face: grandFace, noseCol: 0x7a5a48, jaw: 0.22, skinMat: skinGrand, shirtMat: guayabera, pantsMat: grandPants, sleeve: 'long', pants: 'long', headScale: 0.62, hairFn: hairGrand });
scene.add(fGrand.root); fGrand.headBones = [fGrand.bone('Head')]; fGrand.jaw = () => {};
// straw hat for the boy (on his head group)
{ const h = fKid.head; const sb = new THREE.CylinderGeometry(0.42, 0.44, 0.03, 9); const brim = mesh(sb, hatMat); brim.position.y = 0.14; h.add(brim);
  const cr = mesh(new THREE.CylinderGeometry(0.15, 0.19, 0.15, 7), hatMat); cr.position.y = 0.22; h.add(cr);
  const top = mesh(new THREE.SphereGeometry(0.15, 7, 3, 0, Math.PI * 2, 0, Math.PI / 2), hatMat); top.scale.y = 0.4; top.position.y = 0.29; h.add(top); }

// ---- the black dog (low-poly, procedural pose)
const dogM = M(0x17171a), dog = new THREE.Group(); scene.add(dog);
const dogParts = {};
{ const body = mesh(new THREE.BoxGeometry(0.2, 0.2, 0.56), dogM); body.position.y = 0.42; dog.add(body);
  const chest = mesh(new THREE.BoxGeometry(0.22, 0.24, 0.2), dogM); chest.position.set(0, 0.44, 0.22); dog.add(chest);
  const neck = new THREE.Group(); neck.position.set(0, 0.5, 0.3); dog.add(neck); dogParts.neck = neck;
  const nk = mesh(new THREE.BoxGeometry(0.12, 0.2, 0.12), dogM); nk.position.set(0, 0.06, 0.04); nk.rotation.x = 0.5; neck.add(nk);
  const head = new THREE.Group(); head.position.set(0, 0.16, 0.1); neck.add(head); dogParts.head = head;
  head.add(mesh(new THREE.BoxGeometry(0.15, 0.14, 0.17), dogM));
  const snout = mesh(new THREE.BoxGeometry(0.09, 0.08, 0.14), dogM); snout.position.set(0, -0.03, 0.14); head.add(snout);
  const nose = mesh(new THREE.BoxGeometry(0.04, 0.03, 0.03), M(0x050505)); nose.position.set(0, -0.005, 0.215); head.add(nose);
  [-1, 1].forEach(s => { const ear = mesh(new THREE.ConeGeometry(0.035, 0.1, 4), dogM); ear.position.set(s * 0.05, 0.1, -0.02); ear.rotation.z = -s * 0.2; head.add(ear); });
  const eyeMatD = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xd8ff6a, emissiveIntensity: 0 }); dogParts.eyeMat = eyeMatD;
  const glowT = softTex([[0, 'rgba(220,255,120,1)'], [0.3, 'rgba(180,230,80,0.4)'], [1, 'rgba(0,0,0,0)']]);
  dogParts.glows = [-1, 1].map(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 5), eyeMatD); e.position.set(s * 0.042, 0.03, 0.09); head.add(e);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })); sp.scale.set(0.055, 0.055, 1); sp.material.depthTest = false; sp.renderOrder = 5; sp.position.copy(e.position).add(new THREE.Vector3(0, 0, 0.02)); head.add(sp); return sp; });
  const collar = mesh(new THREE.TorusGeometry(0.075, 0.012, 4, 10), M(0x6a2a18)); collar.position.set(0, 0.06, 0.05); collar.rotation.x = Math.PI / 2 - 0.5; neck.add(collar);
  const tail = new THREE.Group(); tail.position.set(0, 0.5, -0.27); dog.add(tail); dogParts.tail = tail;
  const tl = mesh(new THREE.CylinderGeometry(0.018, 0.012, 0.26, 5), dogM); tl.position.y = 0.12; tail.add(tl);
  dogParts.legs = [[-1, 0.2], [1, 0.2], [-1, -0.2], [1, -0.2]].map(([s, z]) => { const L = new THREE.Group(); L.position.set(s * 0.07, 0.38, z); dog.add(L);
    const up = mesh(new THREE.BoxGeometry(0.06, 0.2, 0.07), dogM); up.position.y = -0.1; L.add(up);
    const lo = new THREE.Group(); lo.position.y = -0.2; L.add(lo); const lm = mesh(new THREE.BoxGeometry(0.045, 0.18, 0.05), dogM); lm.position.y = -0.09; lo.add(lm);
    const paw = mesh(new THREE.BoxGeometry(0.06, 0.03, 0.08), dogM); paw.position.set(0, -0.18, 0.015); lo.add(paw); L.userData.lo = lo; return L; });
}
function dogPose(t, growl, glow) {
  const g = growl; dogParts.neck.rotation.x = 0.35 * g + 0.03 * Math.sin(t * 2); dogParts.head.rotation.x = -0.25 * g;
  dog.children[0].position.y = 0.42 - 0.04 * g; dogParts.tail.rotation.x = lerp(-0.6, 0.35, g) + 0.08 * Math.sin(t * 7) * (1 - g);
  dogParts.legs.forEach((L, i) => { L.rotation.x = (i < 2 ? -0.15 : 0.25) * g; L.userData.lo.rotation.x = (i < 2 ? 0.25 : -0.35) * g; });
  dog.position.y = -0.02 * g + Math.sin(t * 31) * 0.003 * g;               // trembling growl
  dogParts.eyeMat.emissiveIntensity = 4 * glow; dogParts.glows.forEach(s => s.material.opacity = glow * (0.85 + 0.15 * Math.sin(t * 9)));
}

// ---- the fogón (cooking fire) in front of the house
const FX = DOOR_X + 1.6, FZ = DZ - 2.2;
const fire = new THREE.Group(); fire.position.set(FX, 0, FZ); scene.add(fire);
for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const st = mesh(new THREE.DodecahedronGeometry(rr(0.07, 0.1), 0), M(0x4a4440)); st.position.set(Math.cos(a) * 0.32, 0.05, Math.sin(a) * 0.32); fire.add(st); }
for (let i = 0; i < 4; i++) { const lg = mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.5, 6), M(0x2a1a10)); lg.rotation.set(Math.PI / 2 - 0.3, i * Math.PI / 2, 0); lg.position.y = 0.1; fire.add(lg); }
const flameMat = new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
const flames = []; for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(rr(0.06, 0.1), rr(0.25, 0.45), 5), flameMat); f.position.set(rr(-0.08, 0.08), 0.22, rr(-0.08, 0.08)); fire.add(f); flames.push(f); }
const fireGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex([[0, 'rgba(255,170,80,0.9)'], [0.3, 'rgba(255,110,40,0.35)'], [1, 'rgba(0,0,0,0)']]), blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
fireGlow.scale.set(1.6, 1.6, 1); fireGlow.position.y = 0.35; fire.add(fireGlow);
const fireLight = new THREE.PointLight(0xff8a3a, 6, 7, 1.4); fireLight.position.y = 0.5; fireLight.castShadow = true; fireLight.shadow.mapSize.set(512, 512); fire.add(fireLight);
const sparks = []; for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.008, 4, 3), new THREE.MeshBasicMaterial({ color: 0xffc070 })); fire.add(s); sparks.push([s, rnd() * 3, rr(-0.15, 0.15), rr(-0.15, 0.15)]); }
const logL = mesh(new THREE.CylinderGeometry(0.12, 0.13, 1.0, 7), M(0x3a2818)); logL.rotation.z = Math.PI / 2; logL.position.set(FX - 0.9, 0.12, FZ + 0.1); logL.rotation.y = 0.35; scene.add(logL);
const logR = mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.9, 7), M(0x3a2818)); logR.rotation.z = Math.PI / 2; logR.position.set(FX + 0.85, 0.11, FZ + 0.25); logR.rotation.y = -0.4; scene.add(logR);
function fireAnim(t) { flames.forEach((f, i) => { const k = 0.8 + 0.35 * Math.sin(t * (9 + i) + i) * Math.sin(t * 5.3 + i * 2); f.scale.set(1, k, 1); f.rotation.z = 0.15 * Math.sin(t * 6 + i); });
  fireLight.intensity = 6 * (1 + 0.18 * Math.sin(t * 13) * Math.sin(t * 7.7) + 0.08 * Math.sin(t * 29));
  sparks.forEach(([s, ph, x, z]) => { const u = ((t * 0.7 + ph) % 1.4) / 1.4; s.position.set(x + 0.05 * Math.sin(t * 3 + ph), 0.3 + u * 1.3, z); s.material.opacity = 1 - u; s.visible = u < 0.95; }); }

function sitAt(ch, x, z, ry, seatH) { ch.root.position.set(x, seatH, z); ch.root.rotation.set(0, ry, 0); }
window.LIP = null;
const lipT = (k, t) => (window.LIP && window.LIP[k] && window.LIP[k][Math.round(t * 24)]) || 0;

window.renderAt = function (t) {
  reset(t);
  [fDad, fMom].forEach(c => c.root.visible = false); fKid.root.visible = true; fGrand.root.visible = true;
  inLight.intensity = 3.5; porchLight.intensity = 0; fireAnim(t);
  // seated around the fire, facing it
  const gx = FX - 0.95, gz = FZ + 0.12, kx = FX + 0.85, kz = FZ + 0.28;
  sitAt(fGrand, gx, gz, Math.atan2(FX - gx, FZ - gz) - 0.15, -0.06);
  sitAt(fKid, kx, kz, Math.atan2(FX - kx, FZ - kz) + 0.1, -0.03);
  const go = lipT('g', t), bo = lipT('b', t);
  fGrand.pose(go > 0.02 || IN(3.0, 7.7, t) ? 'Sitting_Talking_Loop' : 'Sitting_Idle_Loop', t, 0.8);
  fKid.pose('Sitting_Idle_Loop', t + 1.1, 0.9);
  const look = ease(clamp01((t - 7.2) / 0.6));
  fKid.rotBone('Head', 0, -0.9 * look, 0);
  fGrand.rotBone('Head', 0, t < 3 ? 0.5 : 0.15, 0);
  // dog at the edge of the light, facing the dark savanna
  dog.position.set(FX + 0.2, 0, FZ - 1.2); dog.rotation.y = Math.PI + 0.15;
  const growl = ease(clamp01((t - 0.6) / 0.8)), glow = t > 8.4 ? 1 : 0.35 * growl;
  dogPose(t, growl, glow);
  // the entity, far between the palms
  silbon.position.set(FX + 0.6, 0, FZ - 14); silbon.rotation.y = 0; silbonWalk(30, 0); silbon.userData.head.rotation.set(0.1, 0, 0);
  const ey = silbon.userData; ey.eyeMat.emissiveIntensity = t > 8.6 ? 8 * ease((t - 8.6) / 0.4) : 0;
  silbon.visible = t > 7.9;
  if (t < 3.0) {                       // wide: fire, grandpa, boy, the dog growls at the dark
    const k = ease(t / 3); cam(FX + 0.35, lerp(0.75, 0.68, k), FZ - lerp(3.3, 2.7, k), FX - 0.05, 0.75, FZ + 0.4, 48);
  } else if (t < 7.7) {                // grandpa speaks
    const k = ease((t - 3) / 4.7); const f = facePt(fGrand);
    cam(f.x + 0.55, f.y - 0.05, f.z - lerp(0.75, 0.55, k), f.x, f.y, f.z, 30);
  } else if (t < 8.4) {                // the boy turns: "¿Abuelo...?"
    const f = facePt(fKid); cam(f.x - 0.45, f.y, f.z - 0.5, f.x, f.y, f.z, 30);
  } else if (t < 9.6) {                // over the dog: something stands out there
    const k = ease((t - 8.4) / 1.2); cam(FX + 0.75, 0.62, FZ - 0.9, FX + 0.6, lerp(1.4, 1.9, k), FZ - 14, lerp(22, 16, k));
  } else {                             // the dog's eyes in the dark
    const k = ease((t - 9.6) / 1.4); const hp = new THREE.Vector3(); dogParts.head.getWorldPosition(hp);
    cam(hp.x + 0.08, hp.y + 0.03, hp.z - lerp(0.95, 0.7, k), hp.x, hp.y + 0.02, hp.z, 30);
  }
  drawFace(bo, blinkF(t), 0.7 + 0.3 * look, look * 0.8);
  grandFace.draw(go, blinkF(t + 0.6), 0.25, t < 7.7 ? 0.3 : -0.5);
  updateRigid();
  composer.render();
  return renderer.domElement.toDataURL('image/jpeg', 0.94);
};
fetch('lip10.json').then(r => r.ok ? r.json() : null).catch(() => null).then(j => { window.LIP = j; window.ready = true; });
