// Rigged characters (Quaternius UBC + outfits + UAL animations, CC0) with clip-time control and a jaw-drop morph for lip sync.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const loader = new GLTFLoader();
const load = url => new Promise((res, rej) => loader.load(url, res, undefined, rej));
let CLIPS = null;
export async function loadClips() { const g = await load('q/anim/UAL1_Standard.glb'); CLIPS = {}; g.animations.forEach(a => CLIPS[a.name] = a); return CLIPS; }

function keepHeadOnly(mesh) {   // strip the base body, keep head + neck triangles
  const g = mesh.geometry, sk = mesh.skeleton, idx = g.index, J = g.attributes.skinIndex, Wt = g.attributes.skinWeight;
  const keepBones = new Set(sk.bones.map((b, i) => (b.name === 'Head' || b.name === 'neck_01') ? i : -1).filter(i => i >= 0));
  const dom = v => { let best = -1, bw = -1; for (let k = 0; k < 4; k++) { const w = Wt.getComponent(v, k); if (w > bw) { bw = w; best = J.getComponent(v, k); } } return best; };
  const out = [];
  for (let i = 0; i < idx.count; i += 3) { const a = idx.getX(i), b = idx.getX(i + 1), c = idx.getX(i + 2); if (keepBones.has(dom(a)) && keepBones.has(dom(b)) && keepBones.has(dom(c))) out.push(a, b, c); }
  g.setIndex(out);
}
// add a "jaw open" morph: vertices around the mouth/chin move down and slightly back (head-local bind space)
function addJawMorph(mesh, headBone) {
  const g = mesh.geometry, P = g.attributes.position, J = g.attributes.skinIndex, sk = mesh.skeleton;
  const hi = sk.bones.indexOf(headBone);
  mesh.updateMatrixWorld(true); sk.pose(); headBone.updateMatrixWorld(true);
  // bind positions in world (rest pose); find head bbox using head-weighted vertices
  const v = new THREE.Vector3(), pts = [];
  for (let i = 0; i < P.count; i++) { if (J.getX(i) !== hi && J.getY(i) !== hi) continue; v.fromBufferAttribute(P, i).applyMatrix4(mesh.bindMatrix); pts.push([i, v.x, v.y, v.z]); }
  if (!pts.length) return null;
  let ymin = 1e9, ymax = -1e9, zmax = -1e9; pts.forEach(([, x, y, z]) => { ymin = Math.min(ymin, y); ymax = Math.max(ymax, y); zmax = Math.max(zmax, z); });
  const H = ymax - ymin, mouthY = ymin + H * 0.30, chinY = ymin + H * 0.12;
  const disp = new Float32Array(P.count * 3);
  pts.forEach(([i, x, y, z]) => { if (z < zmax - H * 0.35) return; if (y > mouthY + H * 0.01) return; if (y < chinY - H * 0.15) return;
    const f = Math.min(1, (mouthY + H * 0.01 - y) / (H * 0.06)) * Math.max(0, 1 - Math.abs(x) / (H * 0.42));
    disp[i * 3 + 1] = -H * 0.11 * f; disp[i * 3 + 2] = -H * 0.025 * f; });
  // disp is in bind (world-ish) space; convert to mesh local
  const inv = new THREE.Matrix4().copy(mesh.bindMatrix).invert(), m3 = new THREE.Matrix3().setFromMatrix4(inv);
  for (let i = 0; i < P.count; i++) { v.set(disp[i * 3], disp[i * 3 + 1], disp[i * 3 + 2]).applyMatrix3(m3); disp[i * 3] = v.x; disp[i * 3 + 1] = v.y; disp[i * 3 + 2] = v.z; }
  g.morphAttributes.position = [new THREE.Float32BufferAttribute(disp, 3)]; g.morphTargetsRelative = true;
  mesh.morphTargetInfluences = [0]; mesh.updateMorphTargets(); mesh.morphTargetInfluences = [0];
  return mesh;
}

const TL = new THREE.TextureLoader();
const tex = url => { const t = TL.load(url); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; return t; };
export async function makeCharacter({ faceted = false, outfit, base, hair = [], scale = 1, headScale = 1, skinTint = null, clothTint = null, clothMap = null, skinMap = null, headMap = null, hairColor = 0x1c140e }) {
  if (typeof clothMap === 'string') clothMap = tex(clothMap); if (typeof skinMap === 'string') skinMap = tex(skinMap); if (typeof headMap === 'string') headMap = tex(headMap);
  const root = new THREE.Group(); const parts = [];
  const add = async (url, fn) => { const g = await load(url); g.scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; } }); fn && fn(g.scene); root.add(g.scene); parts.push(g.scene); return g.scene; };
  let jawMesh = null, headBones = [];
  await add(`q/outfits/${outfit}.gltf`, s => s.traverse(o => { if (o.isMesh && o.material) {
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    mats.forEach(m => { if (/Peasant/.test(m.name)) { if (clothMap) { m.map = clothMap; m.needsUpdate = true; } if (clothTint) m.color.set(clothTint); } else { if (skinMap) { m.map = skinMap; m.needsUpdate = true; } if (skinTint) m.color.set(skinTint); } }); } }));
  await add(`q/base/${base}.gltf`, s => { let body = null; s.traverse(o => { if (o.isSkinnedMesh && (!body || o.geometry.attributes.position.count > body.geometry.attributes.position.count)) body = o; });
    console.log('base body mesh:', body && body.name, body && body.geometry.attributes.position.count);
    s.traverse(o => {
    if (o.isMesh && o.material && /Hair/.test(o.material.name)) o.material.color.set(hairColor);
    if (o === body) { keepHeadOnly(o); if (headMap) { o.material.map = headMap; o.material.needsUpdate = true; } if (skinTint) o.material.color.set(skinTint);
      const hb = o.skeleton.bones.find(b => b.name === 'Head'); jawMesh = addJawMorph(o, hb); }
  }); });
  for (const h of hair) await add(`q/hair/${h}.gltf`, sc => sc.traverse(o => { if (o.isMesh) o.material.color.set(hairColor); }));
  root.traverse(o => { if (o.isBone && o.name === 'Head') headBones.push(o); });
  root.scale.setScalar(scale);
  if (faceted) root.traverse(o => { if (o.isMesh) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => { m.flatShading = true; m.normalMap = null; m.roughness = 0.95; m.metalness = 0; m.needsUpdate = true; }); } });
  const mixers = parts.map(p => new THREE.AnimationMixer(p));
  const ch = { root, parts, mixers, headBones, jawMesh, headScale, actions: {} };
  ch.pose = (clipName, time, speed = 1) => {      // stateless: set the clip time for every part
    mixers.forEach((mx, i) => { mx.stopAllAction(); const a = mx.clipAction(CLIPS[clipName]); a.reset(); a.play(); a.time = (time * speed) % CLIPS[clipName].duration; a.weight = 1; mx.update(0); });
    if (headScale !== 1) headBones.forEach(b => b.scale.setScalar(headScale));
  };
  ch.jaw = v => { if (jawMesh) jawMesh.morphTargetInfluences[0] = Math.max(0, Math.min(1, v)); };
  ch.bone = name => parts.map(p => p.getObjectByName(name)).filter(Boolean);   // same bone in every part
  ch.rotBone = (name, x = 0, y = 0, z = 0) => ch.bone(name).forEach(b => { b.rotation.x += x; b.rotation.y += y; b.rotation.z += z; });
  ch.attach = (obj, boneName = 'Head') => { const b = ch.bone(boneName)[0]; b.add(obj); return obj; };
  return ch;
}
