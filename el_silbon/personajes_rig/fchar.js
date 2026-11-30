// ================= FACETED CHARACTERS ON A MOCAP SKELETON =================
// One continuous low-poly body (flat shaded, painted cloth) skinned to the Quaternius skeleton,
// painted-face heads + hands + props as rigid parts that follow their bones.
const GLL = new GLTFLoader();
const gload = url => new Promise((res, rej) => GLL.load(url, res, undefined, rej));
const ANIM = await gload('q/anim/UAL1_Standard.glb'); const CLIP = {}; ANIM.animations.forEach(a => CLIP[a.name] = a);

function tubeGeo(rings, seg, close0 = false, close1 = false) {
  // rings: [{p:Vector3, r, sx, sz, w:[[boneIdx,w],..], v}]
  const pos = [], uv = [], si = [], sw = [], idx = [];
  const frame = (i) => { const a = rings[Math.max(0, i - 1)].p, b = rings[Math.min(rings.length - 1, i + 1)].p;
    const d = b.clone().sub(a).normalize(); const ref = Math.abs(d.y) > 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
    const ax = new THREE.Vector3().crossVectors(d, ref).normalize(); const bx = new THREE.Vector3().crossVectors(ax, d).normalize(); return [ax, bx]; };
  rings.forEach((R, i) => { const [ax, bx] = frame(i);
    for (let k = 0; k <= seg; k++) { const th = k / seg * Math.PI * 2 + (R.rot || 0);
      const v = R.p.clone().addScaledVector(ax, Math.cos(th) * R.r * (R.sx || 1)).addScaledVector(bx, Math.sin(th) * R.r * (R.sz || 1));
      pos.push(v.x, v.y, v.z); uv.push(k / seg, R.v !== undefined ? R.v : i / (rings.length - 1));
      const w = R.w.slice(0, 4); while (w.length < 4) w.push([0, 0]); const tot = w.reduce((s, x) => s + x[1], 0) || 1;
      w.forEach(([bi, ww]) => { si.push(bi); sw.push(ww / tot); }); } });
  for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < seg; k++) { const a = i * (seg + 1) + k, b = a + seg + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const cap = (i, flip) => { const R = rings[i]; const c = pos.length / 3; pos.push(R.p.x, R.p.y, R.p.z); uv.push(0.5, 0.5); const w = R.w.slice(0, 4); while (w.length < 4) w.push([0, 0]); const tot = w.reduce((s, x) => s + x[1], 0) || 1; w.forEach(([bi, ww]) => { si.push(bi); sw.push(ww / tot); });
    for (let k = 0; k < seg; k++) { const a = i * (seg + 1) + k; flip ? idx.push(c, a + 1, a) : idx.push(c, a, a + 1); } };
  if (close0) cap(0, false); if (close1) cap(rings.length - 1, true);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

async function buildFaceted(o) {
  // o: { face, skinCol, shirtMat, pantsMat, skinMat, sleeve:'long'|'short'|'rolled', pants:'long'|'rolled', skirt:mat|null, headScale, hairFn(head), scale }
  const base = await gload('q/base/Superhero_Male_FullBody.gltf');
  const root = new THREE.Group(); root.rotation.order = 'YXZ'; const model = base.scene; root.add(model);
  let skel = null; model.traverse(x => { if (x.isMesh) x.visible = false; if (x.isSkinnedMesh && !skel) skel = x.skeleton; });
  skel.pose(); root.updateMatrixWorld(true);
  const bones = skel.bones, bi = n => bones.findIndex(b => b.name === n), BP = n => { const v = new THREE.Vector3(); bones[bi(n)].getWorldPosition(v); return v; };
  const W = (...pairs) => { const out = []; for (let i = 0; i < pairs.length; i += 2) out.push([bi(pairs[i]), pairs[i + 1]]); return out; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const meshes = [];
  const skinned = (geo, mat) => { const m = new THREE.SkinnedMesh(geo, mat); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; root.add(m); meshes.push(m); return m; };
  const P = BP('pelvis'), S1 = BP('spine_01'), S2 = BP('spine_02'), S3 = BP('spine_03'), NK = BP('neck_01'), HD = BP('Head');
  // ---- torso (shirt or blouse)
  const zt = 0.0;
  skinned(tubeGeo([
    { p: V(0, P.y - 0.07, zt), r: 0.165, sz: 0.74, w: W('pelvis', 1) },
    { p: V(0, P.y + 0.03, zt), r: 0.158, sz: 0.72, w: W('pelvis', 0.6, 'spine_01', 0.4) },
    { p: V(0, S1.y, zt + 0.01), r: 0.15, sz: 0.7, w: W('spine_01', 1) },
    { p: V(0, S2.y, zt + 0.015), r: 0.163, sz: 0.7, w: W('spine_02', 1) },
    { p: V(0, S3.y, zt + 0.02), r: 0.185, sz: 0.72, w: W('spine_03', 1) },
    { p: V(0, S3.y + 0.1, zt + 0.01), r: 0.2, sz: 0.68, w: W('spine_03', 0.8, 'clavicle_l', 0.1, 'clavicle_r', 0.1) },
    { p: V(0, NK.y - 0.01, zt - 0.01), r: 0.16, sz: 0.62, w: W('spine_03', 0.5, 'neck_01', 0.5) },
    { p: V(0, NK.y + 0.015, NK.z + 0.005), r: 0.07, sz: 0.9, w: W('neck_01', 1) },
  ], 8, true, false), o.shirtMat);
  // neck (skin)
  skinned(tubeGeo([
    { p: V(0, NK.y - 0.02, NK.z), r: 0.058, w: W('neck_01', 1) },
    { p: V(0, HD.y + 0.01, HD.z), r: 0.054, w: W('neck_01', 0.4, 'Head', 0.6) },
    { p: V(0, HD.y + 0.06, HD.z), r: 0.05, w: W('Head', 1) }], 7), o.skinMat);
  // ---- arms
  ['l', 'r'].forEach(sd => { const sg = sd === 'l' ? 1 : -1;
    const UA = BP('upperarm_' + sd), LA = BP('lowerarm_' + sd), HA = BP('hand_' + sd), z = UA.z;
    const ring = (x, r, w) => ({ p: V(sg * x, UA.y, z), r, sz: 1.0, w });
    const pts = [
      [0.13, 0.075, W('spine_03', 0.6, 'clavicle_' + sd, 0.4)],
      [Math.abs(UA.x), 0.07, W('upperarm_' + sd, 0.75, 'clavicle_' + sd, 0.25)],
      [Math.abs(UA.x) + 0.12, 0.064, W('upperarm_' + sd, 1)],
      [Math.abs(LA.x) - 0.02, 0.056, W('upperarm_' + sd, 0.6, 'lowerarm_' + sd, 0.4)],
      [Math.abs(LA.x) + 0.02, 0.054, W('upperarm_' + sd, 0.3, 'lowerarm_' + sd, 0.7)],
      [Math.abs(LA.x) + 0.12, 0.05, W('lowerarm_' + sd, 1)],
      [Math.abs(HA.x) - 0.01, 0.038, W('lowerarm_' + sd, 0.5, 'hand_' + sd, 0.5)]];
    const cut = o.sleeve === 'short' ? 3 : o.sleeve === 'rolled' ? 5 : 6;     // sleeve ends after point index
    const sl = pts.slice(0, cut + 1).map(([x, r, w]) => ring(x, r * 1.12, w));
    skinned(tubeGeo(sl, 7, false, true), o.shirtMat);
    const sk = pts.slice(cut - 0).map(([x, r, w]) => ring(x - 0.005, r * 0.92, w));
    if (sk.length >= 2) skinned(tubeGeo(sk, 7, false, true), o.skinMat);
    // rigid hand
    const h = makeHand(o.skinMat, 1.05, sg); const hg = new THREE.Group(); hg.add(h); hg.rotation.set(0, 0, sg * Math.PI / 2); hg.rotation.y = sg * 0.0;
    attachTo(hg, 'hand_' + sd, V(HA.x + sg * 0.015, HA.y, HA.z));
  });
  // ---- legs
  ['l', 'r'].forEach(sd => {
    const TH = BP('thigh_' + sd), CA = BP('calf_' + sd), FT = BP('foot_' + sd), x = TH.x;
    const pts = [
      [P.y + 0.03, 0.1, W('pelvis', 0.6, 'thigh_' + sd, 0.4)],
      [TH.y - 0.05, 0.095, W('thigh_' + sd, 0.85, 'pelvis', 0.15)],
      [TH.y - 0.22, 0.085, W('thigh_' + sd, 1)],
      [CA.y + 0.04, 0.068, W('thigh_' + sd, 0.6, 'calf_' + sd, 0.4)],
      [CA.y - 0.04, 0.066, W('thigh_' + sd, 0.25, 'calf_' + sd, 0.75)],
      [CA.y - 0.2, 0.062, W('calf_' + sd, 1)],
      [FT.y + 0.06, 0.045, W('calf_' + sd, 0.6, 'foot_' + sd, 0.4)]];
    const ring = (y, r, w) => ({ p: V(x, y, TH.z + 0.01), r, sz: 1.0, w });
    if (o.skirt) { const sk = pts.slice(4).map(([y, r, w]) => ring(y, r * 0.92, w)); skinned(tubeGeo(sk, 7, false, true), o.skinMat); }
    else { const cut = o.pants === 'rolled' ? 5 : 6;
      skinned(tubeGeo(pts.slice(0, cut + 1).map(([y, r, w]) => ring(y, r * 1.08, w)), 7, false, cut === 6), o.pantsMat);
      if (cut < 6) skinned(tubeGeo(pts.slice(cut).map(([y, r, w]) => ring(y, r * 0.86, w)), 7, false, true), o.skinMat);
      if (cut < 6) skinned(tubeGeo([ring(pts[cut][0] + 0.025, pts[cut][1] * 1.2, pts[cut][2]), ring(pts[cut][0] - 0.02, pts[cut][1] * 1.2, pts[cut][2])], 7), o.pantsMat); }
    // alpargata / foot
    const BL = BP('ball_' + sd); const foot = new THREE.Group();
    const sole = mesh(new THREE.BoxGeometry(0.09, 0.025, 0.25), o.soleMat || M(0x4a3020)); sole.position.y = -0.065; foot.add(sole);
    const top = mesh(new THREE.BoxGeometry(0.08, 0.06, 0.19), o.skirt ? o.skinMat : o.footMat || o.skinMat); top.position.set(0, -0.03, -0.01); foot.add(top);
    attachTo(foot, 'foot_' + sd, V(FT.x, FT.y, (FT.z + BL.z) / 2 + 0.03));
  });
  if (o.skirt) skinned(tubeGeo([
    { p: V(0, S1.y + 0.02, 0.005), r: 0.158, sz: 0.74, w: W('spine_01', 1) },
    { p: V(0, P.y - 0.02, 0), r: 0.2, sz: 0.8, w: W('pelvis', 1) },
    { p: V(0, P.y - 0.25, 0), r: 0.24, sz: 0.85, w: W('pelvis', 0.6, 'thigh_l', 0.2, 'thigh_r', 0.2) },
    { p: V(0, BP('calf_l').y, 0), r: 0.27, sz: 0.88, w: W('pelvis', 0.4, 'thigh_l', 0.3, 'thigh_r', 0.3) },
    { p: V(0, BP('calf_l').y - 0.32, 0.01), r: 0.3, sz: 0.9, w: W('pelvis', 0.3, 'calf_l', 0.35, 'calf_r', 0.35) }], 10), o.skirt);
  // bind every skinned part to the skeleton in this rest pose
  meshes.forEach(m => m.bind(skel, m.matrixWorld));
  // ---- painted-face head
  const head = new THREE.Group(); head.add(makeHeadMesh(o.face, o.noseCol, o.jaw || 0.28)); o.hairFn && o.hairFn(head);
  head.scale.setScalar(o.headScale || 0.66);
  attachTo(head, 'Head', V(0, HD.y + 0.095, HD.z + 0.02));
  const mixer = new THREE.AnimationMixer(model);
  const ch = { root, model, skel, head, mixer, bone: n => bones[bi(n)] };
  ch.pose = (clip, time, speed = 1) => { mixer.stopAllAction(); const a = mixer.clipAction(CLIP[clip]); a.reset(); a.play(); a.time = (time * speed) % CLIP[clip].duration; mixer.update(0); };
  ch.rotBone = (n, x = 0, y = 0, z = 0) => { const b = bones[bi(n)]; b.rotation.x += x; b.rotation.y += y; b.rotation.z += z; };
  function attachTo(obj, boneName, restWorldPos) {
    const b = bones[bi(boneName)]; const mo = new THREE.Matrix4().compose(restWorldPos, new THREE.Quaternion().setFromEuler(obj.rotation), obj.scale.clone());
    const L = new THREE.Matrix4().copy(b.matrixWorld).invert().multiply(mo); const holder = new THREE.Group(); obj.rotation.set(0, 0, 0); obj.scale.set(1, 1, 1);
    holder.add(obj); holder.matrixAutoUpdate = false; holder.userData = { b, L, obj }; root.parent ? 0 : 0; RIG.push({ holder, b, L, root }); scene.add(holder);
  }
  ch.attach = (obj, boneName, restWorldPos) => attachTo(obj, boneName, restWorldPos);
  ch.restBone = BP;
  return ch;
}
const RIG = [];
function updateRig() { scene.updateMatrixWorld(true); RIG.forEach(r => { r.b.updateMatrixWorld(true); r.holder.matrix.multiplyMatrices(r.b.matrixWorld, r.L); r.holder.visible = r.root.visible; }); }
