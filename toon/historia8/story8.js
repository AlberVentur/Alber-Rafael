// =====================================================================
//  "NO MIRES POR LA VENTANA" — Parts 2–8 (toon, horizontal). Shot engine.
//  Each shot line:  [part, dur, /*C: cues*/ /*S: sfx*/ fn(lt, k)]
// =====================================================================
let GT = 0;
const L8 = k => (window.LIP && window.LIP[k] && window.LIP[k][Math.round(GT * 24)]) || 0;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const headOf = ch => { const v = new THREE.Vector3(); ch.head.getWorldPosition(v); return v; };
function faceDir(ch) { const ry = ch.g.rotation.y + (ch.g.parent && ch.g.parent !== scene ? ch.g.parent.rotation.y : 0); return V3(Math.sin(ry), 0, Math.cos(ry)); }
function camFront(ch, dist, dy = 0.02, side = 0.15, fov = 34) { dist *= 1.75; side *= 1.4; const h = headOf(ch), f = faceDir(ch), r = V3(f.z, 0, -f.x); cam(h.x + f.x * dist + r.x * side, h.y + dy, h.z + f.z * dist + r.z * side, h.x, h.y - 0.02, h.z, fov); }
function camOTS(a, b, dist = 0.9, side = 0.35, fov = 36) { const ha = headOf(a), hb = headOf(b), d = hb.clone().sub(ha).setY(0).normalize(), r = V3(d.z, 0, -d.x);
  cam(ha.x - d.x * dist + r.x * side, ha.y + 0.12, ha.z - d.z * dist + r.z * side, hb.x, hb.y - 0.05, hb.z, fov); }
function place(ch, x, z, ry, y = 0) { ch.g.visible = true; ch.g.position.set(x, y, z); ch.g.rotation.set(0, ry, 0); }
function sit(ch, x, y, z, ry) { place(ch, x, z, ry); ch.legs.forEach(L => { L.rotation.x = -1.45; L.userData.kn.rotation.x = 1.5; }); ch.g.position.y = y - 0.82 * ch.g.scale.x; }
const toward = (x0, z0, x1, z1) => Math.atan2(x1 - x0, z1 - z0);
function mkRoom(x0, x1, z0, z1, h, wallCol, floorCol) {
  const g = new THREE.Group(); scene.add(g); const bx = (w, hh, d, m, x, y, z) => { const b = mesh(new THREE.BoxGeometry(w, hh, d), m); b.position.set(x, y, z); g.add(b); return b; };
  const wm = T(wallCol);
  bx(x1 - x0, 0.06, z1 - z0, T(floorCol), (x0 + x1) / 2, -0.025, (z0 + z1) / 2); bx(x1 - x0, 0.08, z1 - z0, T(0x221a40), (x0 + x1) / 2, h, (z0 + z1) / 2);
  bx(0.12, h, z1 - z0, wm, x0, h / 2, (z0 + z1) / 2); bx(0.12, h, z1 - z0, wm, x1, h / 2, (z0 + z1) / 2); bx(x1 - x0, h, 0.12, wm, (x0 + x1) / 2, h / 2, z1);
  return { g, bx };
}
const hemi = scene.children.find(o => o.isHemisphereLight);
const luisPupil = luis.eyes[0].p.material, yellowM = B(0xffe14a);

// ---------------- new characters ----------------
const ana = cartoon({ skin: 0xc98a62, shirt: 0x2f9a6a, pants: 0x2f9a6a, shoes: 0x5a3a2a, hair: 0x1a0e08, scale: 0.97 }); scene.add(ana.g);
{ const hair = mesh(new THREE.CylinderGeometry(0.29, 0.33, 0.6, 16, 1, true, Math.PI * 0.6, Math.PI * 0.8), T(0x1a0e08)); hair.material.side = THREE.DoubleSide; hair.position.set(0, -0.14, -0.03); ana.head.add(hair);
  const dress = mesh(new THREE.CylinderGeometry(0.24, 0.42, 0.62, 14), T(0x2f9a6a)); dress.position.y = 0.7; ana.g.add(dress);
  [-1, 1].forEach(s => { const e = mesh(new THREE.SphereGeometry(0.03, 8, 6), B(0xffd21f)); e.position.set(s * 0.3, -0.05, 0.02); ana.head.add(e); }); }
const anaEyes = [-1, 1].map(s => { const g = mesh(new THREE.SphereGeometry(0.05, 12, 10), B(0xffe14a)); g.position.set(s * 0.115, 0.03, 0.31); g.visible = false; ana.head.add(g); return g; });
const beto = cartoon({ skin: 0xb07a58, shirt: 0x7a5236, pants: 0x4a4a52, shoes: 0x2a1a10, hair: 0xb8b8c0, scale: 1.0 }); scene.add(beto.g);
{ [-1, 1].forEach(s => { const r = mesh(new THREE.TorusGeometry(0.1, 0.014, 6, 18), B(0x151515)); r.position.set(s * 0.115, 0.03, 0.33); beto.head.add(r); });
  const br = mesh(new THREE.BoxGeometry(0.06, 0.014, 0.014), B(0x151515)); br.position.set(0, 0.04, 0.34); beto.head.add(br);
  const mus = mesh(new THREE.BoxGeometry(0.24, 0.055, 0.05), B(0xd8d8e0)); mus.position.set(0, -0.085, 0.285); beto.head.add(mus); }
const flash = new THREE.SpotLight(0xfff2c8, 0, 9, 0.45, 0.5, 1.2); scene.add(flash); scene.add(flash.target);
const luis2 = cartoon({ skin: 0xc98a5e, shirt: 0x2f6fd0, pants: 0x2d4f8f, shoes: 0xc0392b, hair: 0x121212 }); luis2.g.scale.setScalar(1.12); scene.add(luis2.g);
{ const mus = mesh(new THREE.BoxGeometry(0.24, 0.05, 0.05), B(0x121212)); mus.position.set(0, -0.085, 0.285); mus.rotation.x = -0.15; luis2.head.add(mus);
  const beard = mesh(new THREE.SphereGeometry(0.3, 18, 12, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38), new THREE.MeshToonMaterial({ color: 0x3a2418, gradientMap: ramp, transparent: true, opacity: 0.55 }));
  beard.scale.set(1.01, 1.07, 0.97); luis2.head.add(beard); luis2.head.scale.set(0.95, 1.05, 0.95); }
[luis, luis2].forEach(c => { const sc = mesh(new THREE.TorusGeometry(0.084, 0.011, 6, 20), B(0x8a1a12)); sc.rotation.set(1.2, 0.4, 0); c.arms[0].userData.hand.add(sc); });
const cat = new THREE.Group(); scene.add(cat);
{ const body = mesh(new THREE.SphereGeometry(0.16, 12, 10), T(0x111111)); body.scale.set(0.8, 0.8, 1.4); body.position.y = 0.2; cat.add(body);
  const hd = mesh(new THREE.SphereGeometry(0.11, 12, 10), T(0x111111)); hd.position.set(0, 0.34, 0.2); cat.add(hd);
  [-1, 1].forEach(s => { const e = mesh(new THREE.ConeGeometry(0.04, 0.08, 4), T(0x111111)); e.position.set(s * 0.06, 0.45, 0.2); cat.add(e);
    const ey = mesh(new THREE.SphereGeometry(0.025, 8, 6), B(0xd8ff5a)); ey.position.set(s * 0.045, 0.35, 0.3); cat.add(ey); });
  const tail = mesh(new THREE.CylinderGeometry(0.02, 0.015, 0.4, 6), T(0x111111)); tail.position.set(0, 0.35, -0.25); tail.rotation.x = -0.6; cat.add(tail); }
const folk = [];
[[0xd0a070, 0xc04040], [0x8a5a3a, 0x3a8ac0], [0xe0b088, 0x9a6ac0], [0xa06848, 0xe0c040], [0xc89060, 0x40a080], [0x704830, 0xd06030], [0xd8a878, 0x5060c0], [0x9a6040, 0xa0a0a0], [0xb88058, 0x2a9a9a], [0x885030, 0xc07090]].forEach(([sk, sh], i) => {
  const c = cartoon({ skin: sk, shirt: sh, pants: 0x3a3a50, shoes: 0x222222, hair: [0x111111, 0x5a3a1a, 0x2a1a0a, 0xa0a0a8][i % 4], scale: rr(0.85, 1.02) }); scene.add(c.g);
  const ph = mesh(new THREE.BoxGeometry(0.1, 0.18, 0.015), B(0xff6a6a)); ph.position.set(0, -0.05, 0.08); ph.visible = false; c.arms[1].userData.hand.add(ph); c.ph = ph; folk.push(c); });
const FOLKPOS = folk.map((c, i) => [-39.5 + (i % 5) * 2.4, i < 5 ? -4.5 : 4.5, i < 5 ? 0 : Math.PI]);
function folkSit(readPh = false) { folk.forEach((c, i) => { const [x, z, ry] = FOLKPOS[i]; sit(c, x, 0.42, z, ry); c.face({ fear: 0.5, look: Math.sin(i) * 0.6 }); if (readPh) { readPhone(c, 1); c.ph.visible = true; } }); }

// ---------------- sets ----------------
const LR = mkRoom(6.8, 12, -2.2, 2.6, 2.8, 0x5a4a96, 0x4a3a30);
{ const wz = -2.2, wm = T(0x5a4a96); LR.bx(1.6, 2.8, 0.12, wm, 7.6, 1.4, wz); LR.bx(1.6, 2.8, 0.12, wm, 11.2, 1.4, wz); LR.bx(2.0, 0.9, 0.12, wm, 9.4, 0.45, wz); LR.bx(2.0, 0.6, 0.12, wm, 9.4, 2.5, wz);
  for (const dx of [-1, -0.5, 0, 0.5, 1]) LR.bx(0.06, 1.3, 0.1, T(0xeae6f0), 9.4 + dx, 1.55, wz); LR.bx(2.0, 0.06, 0.1, T(0xeae6f0), 9.4, 2.2, wz); LR.bx(2.0, 0.06, 0.1, T(0xeae6f0), 9.4, 0.9, wz);
  LR.bx(1.8, 0.45, 0.8, T(0x8a3040), 9.6, 0.25, 1.9); LR.bx(1.8, 0.6, 0.2, T(0x8a3040), 9.6, 0.6, 2.3);
  LR.bx(0.8, 0.5, 0.5, T(0x6a4428), 11.4, 0.25, -1.6); const tv = LR.bx(0.7, 0.45, 0.06, B(0x10101a), 11.4, 0.75, -1.6); tv.rotation.y = -0.5;
  LR.bx(0.6, 0.45, 0.04, T(0xd8b060), 8.2, 1.7, 2.53); }
{ const c = document.createElement('canvas'); c.width = 256; c.height = 192; const g = c.getContext('2d'); g.fillStyle = '#f4d58a'; g.fillRect(0, 0, 256, 192); g.fillStyle = '#7ec0ff'; g.fillRect(10, 10, 236, 172);
  [[70, 80, 34, '#c98a5e', '#e0a92a'], [140, 86, 30, '#c98a62', '#2f9a6a'], [200, 112, 22, '#d89a6e', '#e86aa8']].forEach(([x, y, r, sk, sh]) => { g.fillStyle = sh; g.fillRect(x - r, y + r - 4, 2 * r, 90); g.fillStyle = sk; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x - r * 0.35, y - 4, r * 0.25, 0, 7); g.arc(x + r * 0.35, y - 4, r * 0.25, 0, 7); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(x - r * 0.35, y - 4, r * 0.1, 0, 7); g.arc(x + r * 0.35, y - 4, r * 0.1, 0, 7); g.fill();
    g.strokeStyle = '#000'; g.lineWidth = 3; g.beginPath(); g.arc(x, y + r * 0.35, r * 0.35, 0.2, Math.PI - 0.2); g.stroke(); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = mesh(new THREE.PlaneGeometry(0.54, 0.4), new THREE.MeshBasicMaterial({ map: t })); m.position.set(8.2, 1.7, 2.505); m.rotation.y = Math.PI; scene.add(m); }
const lrLamp = new THREE.PointLight(0x7a8cff, 2.0, 7, 1.3); lrLamp.position.set(9.4, 1.8, -1.2); scene.add(lrLamp);
const bedroomDoor2 = LR.bx(0.1, 2.2, 1.0, T(0x7a5030), 6.88, 1.1, 0.3);
const knob = mesh(new THREE.SphereGeometry(0.045, 10, 8), T(0xe0c060)); knob.position.set(6.95, 1.0, 0.68); scene.add(knob);
const backDoor = LR.bx(0.1, 2.2, 1.0, T(0x7a5030), 11.94, 1.1, 1.0);
const winCrowd = []; for (let i = 0; i < 11; i++) { const f = shade.clone(true); f.position.set(7.9 + i * 0.36 + rr(-0.1, 0.1), 0, -3.3 - rr(0, 2.6)); f.scale.setScalar(rr(0.8, 0.95)); scene.add(f); winCrowd.push(f); }
const WCP = winCrowd.map(f => f.position.clone());
const yardG = mesh(new THREE.PlaneGeometry(12, 20), T(0x1c3a2a)); yardG.rotation.x = -Math.PI / 2; yardG.position.set(18, 0.02, -6); scene.add(yardG);
for (let z = 2; z > -14; z -= 0.5) { const p = mesh(new THREE.BoxGeometry(0.12, 1.5, 0.42), T(0x6a4a30)); p.position.set(14.0, 0.75, z); scene.add(p); }
for (let i = 0; i < 6; i++) { const b = mesh(new THREE.SphereGeometry(rr(0.4, 0.7), 8, 6), T(0x1e5a32)); b.position.set(rr(19.5, 22), 0.3, rr(-12, 0)); scene.add(b); }
const line = mesh(new THREE.BoxGeometry(0.02, 0.02, 6), B(0x888888)); line.position.set(19, 2.0, -5); scene.add(line);
for (let i = 0; i < 4; i++) { const sh = mesh(new THREE.BoxGeometry(0.03, 0.7, 0.5), T([0xd0d0e0, 0xc04040, 0x4060c0, 0xe0c040][i])); sh.position.set(19, 1.65, -7 + i * 1.3); scene.add(sh); }
const yardCrowd = []; for (let i = 0; i < 12; i++) { const f = shade.clone(true); f.position.set(12.9 - rr(0, 1.3), 0, 1.5 - i * 1.25 + rr(-0.3, 0.3)); f.scale.setScalar(rr(0.85, 1.0)); scene.add(f); yardCrowd.push(f); }
const can = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 10), T(0xb0b0b8)); scene.add(can);
const betoHouse = new THREE.Group(); betoHouse.position.set(18, 0, -14.5); scene.add(betoHouse);
{ const w = mesh(new THREE.BoxGeometry(7, 3.2, 0.3), T(0x2f5f8f)); w.position.y = 1.6; betoHouse.add(w);
  const r = mesh(new THREE.BoxGeometry(7.3, 0.25, 1.0), T(0x1a1440)); r.position.set(0, 3.3, 0.2); betoHouse.add(r);
  const d = mesh(new THREE.BoxGeometry(1.0, 2.1, 0.1), T(0x7a5030)); d.position.set(0, 1.05, 0.2); betoHouse.add(d); betoHouse.userData.door = d;
  const wi = mesh(new THREE.BoxGeometry(1.0, 0.8, 0.06), B(0xffd890)); wi.position.set(-2, 1.7, 0.18); betoHouse.add(wi);
  const bulb = mesh(new THREE.SphereGeometry(0.1, 10, 8), B(0xffe6a0)); bulb.position.set(0.9, 2.4, 0.3); betoHouse.add(bulb); }
const porch2 = new THREE.PointLight(0xffd27a, 3, 6, 1.4); porch2.position.set(18.9, 2.3, -13.9); scene.add(porch2);
const KT = mkRoom(30, 35, -2, 3, 2.8, 0x8a6a3a, 0x5a4030); KT.bx(5, 2.8, 0.12, T(0x8a6a3a), 32.5, 1.4, -2);
KT.bx(1.4, 0.8, 0.8, T(0x6a4428), 32.6, 0.4, 0.6); KT.bx(0.7, 1.9, 0.6, T(0xe8e8ee), 34.5, 0.95, 2.5); KT.bx(2.2, 0.9, 0.6, T(0x6a4428), 31.4, 0.45, 2.6);
KT.g.children[2].visible = false; { const km = T(0x8a6a3a); KT.bx(0.12, 2.8, 2.1, km, 30, 1.4, -0.95); KT.bx(0.12, 2.8, 2.1, km, 30, 1.4, 1.95); KT.bx(0.12, 1.2, 1.0, km, 30, 0.6, 0.4); KT.bx(0.12, 0.8, 1.0, km, 30, 2.4, 0.4);
  for (const dz of [-0.5, 0, 0.5]) KT.bx(0.08, 0.8, 0.05, T(0xeae6f0), 30, 1.6, 0.4 + dz); }
const kCurt = KT.bx(0.04, 1.0, 1.1, T(0xd0a040), 30.12, 1.6, 0.4);
const kLamp = new THREE.PointLight(0xffb060, 3.2, 7, 1.3); kLamp.position.set(32.6, 2.2, 0.6); scene.add(kLamp);
const kBulb = mesh(new THREE.SphereGeometry(0.1, 10, 8), B(0xffe6a0)); kBulb.position.set(32.6, 2.35, 0.6); scene.add(kBulb);
const keys = mesh(new THREE.TorusGeometry(0.04, 0.01, 6, 12), B(0xe0c060)); keys.position.set(32.4, 0.82, 0.5); keys.rotation.x = Math.PI / 2; scene.add(keys);
const cup = mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.1, 10), T(0xe8e8f0)); cup.position.set(32.9, 0.85, 0.7); scene.add(cup);
const car = new THREE.Group(); scene.add(car);
{ const bodyM = T(0x8a2a2a); const b = mesh(new THREE.BoxGeometry(1.7, 0.6, 3.8), bodyM); b.position.y = 0.55; car.add(b);
  const cab = mesh(new THREE.BoxGeometry(1.5, 0.55, 1.9), bodyM); cab.position.set(0, 1.12, -0.2); car.add(cab); car.userData.cab = cab;
  [-1, 1].forEach(s => [1.2, -1.2].forEach(z => { const w = mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.25, 14), T(0x151515)); w.rotation.z = Math.PI / 2; w.position.set(s * 0.85, 0.33, z); car.add(w); }));
  [-1, 1].forEach(s => { const h = mesh(new THREE.SphereGeometry(0.1, 8, 6), B(0xfff4c8)); h.position.set(s * 0.6, 0.62, 1.91); car.add(h); const r = mesh(new THREE.BoxGeometry(0.25, 0.1, 0.05), B(0xff2a2a)); r.position.set(s * 0.6, 0.7, -1.91); car.add(r); });
  const wheel = mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 16), T(0x151515)); wheel.position.set(0.35, 1.18, 0.55); wheel.rotation.x = -0.9; car.add(wheel);
  const hl = new THREE.SpotLight(0xfff0c0, 14, 24, 0.5, 0.5, 1.2); hl.position.set(0, 0.7, 1.9); car.add(hl); hl.target.position.set(0, 0, 12); car.add(hl.target); }
const streetCrowd = []; for (let i = 0; i < 44; i++) { const f = shade.clone(true); const side = i % 2 ? 1 : -1; f.position.set(-2.2 + side * rr(2.4, 3.2), 0, 8 - i * 1.0 + rr(-0.3, 0.3)); f.scale.setScalar(rr(0.8, 0.95)); scene.add(f); streetCrowd.push(f); }
const GY = mkRoom(-42, -26, -8, 8, 4.2, 0x3a6a7a, 0x8a6a40); GY.bx(16, 4.2, 0.12, T(0x3a6a7a), -34, 2.1, -8);
for (let i = 0; i < 5; i++) { GY.bx(0.9, 0.3, 2.0, T(0x6a7a5a), -39.5 + i * 2.4, 0.25, -4.5); GY.bx(0.9, 0.3, 2.0, T(0x6a7a5a), -39.5 + i * 2.4, 0.25, 4.5); }
for (let i = 0; i < 8; i++) GY.bx(0.08, 1.4, 0.9, T([0xc04040, 0x40a0c0, 0xe0c040][i % 3]), -41.9, 1.2, -6 + i * 1.7);
GY.bx(0.1, 1.2, 1.0, T(0xeeeeee), -41.9, 3.0, 0);
{ const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#f2e6c8'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#7a1a1a'; g.font = 'bold 56px DejaVu Sans'; g.textAlign = 'center'; g.fillText('ESCUELA', 256, 64); g.font = 'bold 30px DejaVu Sans'; g.fillText('REFUGIO', 256, 108);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = mesh(new THREE.PlaneGeometry(3.2, 0.8), new THREE.MeshBasicMaterial({ map: t })); m.position.set(-25.88, 3.4, 0); m.rotation.y = Math.PI / 2; scene.add(m); }
GY.bx(0.12, 2.4, 1.8, B(0xffe6a8), -26.0, 1.2, 0);
const doorGlow = new THREE.PointLight(0xffe0a0, 3, 6, 1.4); doorGlow.position.set(-24.8, 2.6, 0); scene.add(doorGlow);
const gymLights = [-38, -34, -30].map(x => { const l = new THREE.PointLight(0xfff0c8, 4, 11, 1.2); l.position.set(x, 3.8, 0); scene.add(l); const b = mesh(new THREE.BoxGeometry(1.2, 0.08, 0.3), B(0xfff6d8)); b.position.set(x, 4.1, 0); scene.add(b); return [l, b]; });

// ---------------- helpers per frame ----------------
const ALL = [luis, sofi, ana, beto, luis2, ...folk];
const title = { text: '' };
function resetAll() {
  ALL.forEach(c => { c.g.visible = false; c.stand(); c.head.rotation.set(0, 0, 0); c.g.rotation.set(0, 0, 0); c.face({}); c.torso.rotation.set(0, 0, 0); c.mouth.scale.set(1.2, 0.25, 0.3);
    c.arms.forEach((A, i) => A.rotation.set(0, 0, (i ? 1 : -1) * 0.12)); if (c.ph) c.ph.visible = false; });
  sofi.g.scale.setScalar(0.68);
  luisWrap.rotation.order = 'YXZ'; luisWrap.position.set(0, 0, 0); luisWrap.rotation.set(0, 0, 0); luis.g.position.set(0, 0, 0); luis.g.visible = false; luis.eyes.forEach(e => e.p.material = luisPupil);
  phoneCU.visible = false; phoneGlow.intensity = 0; sofiEyes.forEach(e => e.visible = false); anaEyes.forEach(e => e.visible = false);
  crowd.forEach(f => f.visible = false); winCrowd.forEach((f, i) => { f.visible = false; f.rotation.y = Math.PI; f.position.copy(WCP[i]); }); yardCrowd.forEach(f => f.visible = false); streetCrowd.forEach(f => f.visible = false);
  cat.visible = false; car.visible = false; flash.intensity = 0; can.visible = false; car.userData.cab.visible = true; keys.visible = true;
  gymLights.forEach(([l, b]) => { l.intensity = 4; b.visible = true; }); hemi.intensity = 1.2; moonL.intensity = 1.6;
  doorH.rotation.y = 0; hallLight.intensity = 0; curtains.forEach((c, i) => { c.scale.z = 0.25; c.position.z = WZ + (i ? 1 : -1) * (WW / 2 - WW / 16); });
  betoHouse.userData.door.position.x = 0; knob.rotation.z = 0; bedroomDoor2.position.x = 6.88; kCurt.position.z = 0.4; cup.position.set(32.9, 0.85, 0.7); title.text = '';
}
function luisAt(x, z, ry) { const inBed = x > RX0 && x < RX1 && z > RZ0 && z < RZ1; luisWrap.position.set(x, inBed ? 0.18 : 0, z); luisWrap.rotation.set(0, ry, 0); luis.g.position.set(0, 0, 0); luis.g.visible = true; }
function luisSeat(x, y, z, ry) { luisWrap.position.set(x, y, z); luisWrap.rotation.set(0, ry, 0); luis.g.position.set(0, -0.82 * 1.12, 0); luis.legs.forEach(L => { L.rotation.x = -1.45; L.userData.kn.rotation.x = 1.5; }); luis.g.visible = true; }
function readPhone(ch, on) { ch.arms[1].rotation.x = -1.05 * on; ch.arms[1].userData.el.rotation.x = lerp(-0.15, -1.0, on); ch.arms[1].rotation.z = 0.12 - 0.35 * on; }
function phoneEar(ch) { ch.arms[1].rotation.x = -2.5; ch.arms[1].userData.el.rotation.x = -1.9; ch.arms[1].rotation.z = 0.2; }
const scr3 = phoneScreen([['NO LES', '#fff', 40, 200], ['HABLES', '#ff4a4a', 44, 250], ['IMITAN LO', '#fff', 32, 320], ['QUE OYEN', '#ffd21f', 34, 365]]);
const scr4 = phoneScreen([['SI ALGUIEN', '#fff', 30, 190], ['TE PIDE QUE', '#fff', 30, 230], ['VAYAS CON ÉL,', '#fff', 28, 270], ['PREGÚNTALE', '#ffd21f', 32, 320], ['TU NOMBRE', '#ffd21f', 32, 360], ['COMPLETO', '#ffd21f', 32, 400]]);
const scr5 = phoneScreen([['HAY DOS', '#fff', 42, 210], ['DE USTEDES', '#fff', 36, 260], ['SOLO UNO', '#ff4a4a', 40, 330], ['PUEDE', '#ff4a4a', 40, 375], ['QUEDARSE', '#ff4a4a', 40, 420]]);
const callScr = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 480; const g = c.getContext('2d'); g.fillStyle = '#10141c'; g.fillRect(0, 0, 256, 480);
  g.fillStyle = '#556'; g.beginPath(); g.arc(128, 120, 50, 0, 7); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = 'bold 30px DejaVu Sans'; g.fillText('DON BETO', 128, 220); g.font = '22px DejaVu Sans'; g.fillStyle = '#9ab'; g.fillText('(vecino)', 128, 252); g.fillText('llamada entrante...', 128, 290);
  g.fillStyle = '#2ecc71'; g.beginPath(); g.arc(70, 400, 38, 0, 7); g.fill(); g.fillStyle = '#e74c3c'; g.beginPath(); g.arc(186, 400, 38, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
function phoneShot(ch, k, tex) { setScreen(tex); phoneGlow.intensity = 2; const h = headOf(ch), f = faceDir(ch); const cx = h.x + f.x * 0.5, cz = h.z + f.z * 0.5;
  cam(cx, h.y, cz, h.x + f.x * 3, h.y, h.z + f.z * 3, 40); phoneCU.visible = true; const d = lerp(0.42, 0.36, k); phoneCU.position.set(cx + f.x * d, h.y, cz + f.z * d); phoneCU.rotation.set(0, Math.atan2(-f.x, -f.z), Math.sin(k * 6) * 0.02); }
const BED = () => { crowd.forEach(f => f.visible = true); };
const LBED = () => { luisSeat(BX - 0.4, 0.8, BZ - 0.1, -Math.PI / 2); };
const SWIN = (ry = Math.PI / 2 + 0.2) => { place(sofi, RX0 + 0.45, WZ, ry, 0.15); sofiEyes.forEach(e => e.visible = true); };
const shake = (a = 0.02) => { camera.position.x += Math.sin(GT * 47) * a; camera.position.y += Math.sin(GT * 61) * a; };
const CAR = z => { car.visible = true; car.position.set(-1.6, 0, z); car.rotation.y = Math.PI; };
const INCAR = z => { CAR(z); car.userData.cab.visible = false; luisSeat(-1.6 + 0.35, 0.9, z + 0.1, Math.PI); sit(beto, -1.6 - 0.35, 0.9, z + 0.1, Math.PI);
  beto.arms.forEach(A => { A.rotation.x = -1.25; A.userData.el.rotation.x = -0.4; }); streetCrowd.forEach(f => { f.visible = true; f.rotation.y = toward(f.position.x, f.position.z, -1.6, z); }); };
const GYMIN = () => folkSit(false);
const TITLE = (n, name) => [n, 3.4, () => { title.text = `PARTE ${n}|${name}`; cam(0, -50, 0, 0, -60, 0, 40); }];

// ---------------- the shots ----------------
const SH = [
  // ===== PARTE 2: IMITAN LO QUE OYEN =====
  TITLE(2, 'IMITAN LO QUE OYEN'),
  [2, 5.2, /*C:0.5 p2_s1 s*/ /*S:0 drone*/ (lt, k) => { BED(); LBED(); SWIN(); sofi.face({ open: L8('s'), fear: -0.6, pupil: 0.01 }); sofi.mouth.scale.x = 2; camFront(sofi, lerp(1.3, 1.05, k), 0.02, -0.2, 32); }],
  [2, 4.0, /*S:0.2 heart*/ (lt, k) => { BED(); LBED(); SWIN(); luis.face({ fear: 1, pupil: 0.5, look: -0.3 }); camFront(luis, lerp(1.4, 1.1, k), 0.02, 0.2, 34); shake(0.006); }],
  [2, 4.6, /*S:0.3 alert*/ (lt, k) => { BED(); LBED(); readPhone(luis, 1); phoneShot(luis, k, scr3); }],
  [2, 4.0, (lt, k) => { BED(); LBED(); SWIN(); luis.face({ fear: 1, pupil: 0.55 }); sofi.head.rotation.z = 0.15; cam(BX - 0.2, 1.9, BZ + 1.6, RX0 + 0.5, 1.0, WZ, 46); }],
  [2, 5.0, /*C:0.6 p2_l1 l*/ (lt, k) => { BED(); LBED(); SWIN(); luis.face({ fear: 1, pupil: 0.6, open: L8('l') }); const h = headOf(luis); cam(h.x + 0.55, h.y + 0.3, h.z + 0.7, RX0 + 0.45, 1.1, WZ, 40); }],
  [2, 4.2, /*C:0.8 p2_s2 x*/ /*S:0.8 sting*/ (lt, k) => { BED(); SWIN(); sofi.head.rotation.z = 0.35 * ease(lt / 0.8); sofi.face({ open: L8('x'), fear: -0.6, pupil: 0.01 }); sofi.mouth.scale.x = 2.2; camFront(sofi, lerp(1.1, 0.72, ease(k)), 0.02, 0, 30); }],
  [2, 6.0, /*S:0.3 steps_slow;4.3 door_slam;4.9 lock*/ (lt, k) => { BED(); const u = ease(lt / 4.2); luisAt(lerp(BX - 0.6, RX0 + 0.7, u), lerp(BZ - 0.1, RZ0 - 0.1, u), Math.PI * 0.78); if (lt < 4.2) luis.walk(lt * 5, 0.25);
    luis.face({ fear: 1, pupil: 0.55, look: 0.5 }); SWIN(Math.PI / 2 + 0.2 + 0.9 * u); doorH.rotation.y = -1.4 * (1 - ease((lt - 4.2) / 0.5)); hallLight.intensity = 2;
    if (lt > 4.25) luis.g.visible = false; cam(BX - 0.2, 2.2, BZ + 1.6, RX0 + 0.6, 1.0, RZ0, 48); }],
  [2, 5.0, /*S:0 breath*/ (lt, k) => { luisAt(7.3, 0.3, Math.PI / 2 + 0.25); luis.face({ fear: 1, pupil: 0.5, blink: 0.1 * Math.sin(lt * 3) }); luisWrap.position.y += Math.sin(lt * 5) * 0.008; camFront(luis, lerp(1.6, 1.3, k), 0.05, -0.35, 36); }],
  [2, 7.0, /*C:0.3 p2_x1 -*/ /*S:0.1 knock3*/ (lt, k) => { luisAt(7.3, 0.3, Math.PI / 2 + 0.25); bedroomDoor2.position.x = 6.88 + (lt < 0.8 ? Math.sin(lt * 60) * 0.01 : 0);
    luis.face({ fear: 1, pupil: lt > 2.4 ? 0.4 : 0.7 }); if (lt > 2.6) { const u = ease((lt - 2.6) / 0.4); luis.arms[1].rotation.x = -2.2 * u; luis.arms[1].userData.el.rotation.x = -1.6 * u; luis.arms[1].rotation.z = 0.12 + 0.4 * u; }
    if (lt < 2.6) cam(8.4, 1.5, 1.3, 6.9, 1.3, 0.3, 42); else camFront(luis, lerp(1.2, 0.9, k), 0.05, -0.2, 32); }],
  [2, 5.0, /*S:0 steps_slow*/ (lt, k) => { const u = ease(lt / 3.5); luisAt(lerp(7.6, 9.3, u), lerp(0.6, -1.0, u), Math.PI); if (lt < 3.5) luis.walk(lt * 5, 0.22); luis.face({ fear: 1, pupil: 0.7 }); winCrowd.forEach(f => f.visible = true);
    cam(11.4, 1.7, 1.9, 9.2, 1.4, -2.2, 48); }],
  [2, 5.0, /*S:2.5 sting;2.5 shuffle*/ (lt, k) => { luisAt(9.3, -1.0, Math.PI); winCrowd.forEach((f, i) => { f.visible = true; f.rotation.y = lt < 2.4 + i * 0.07 ? Math.PI : 0; }); luis.face({ fear: 1 });
    cam(10.3, 2.05, 0.3, 9.3, 1.5, -4.5, lerp(44, 36, k)); }],
  [2, 4.0, /*S:0.2 heart*/ (lt, k) => { luisAt(9.3, -1.0, 0.4 * ease(lt)); winCrowd.forEach(f => { f.visible = true; f.rotation.y = 0; }); luis.face({ fear: 1, pupil: 0.35 }); camFront(luis, lerp(1.2, 0.85, k), 0.03, 0, 30); }],
  // ===== PARTE 3: LA LLAMADA =====
  TITLE(3, 'LA LLAMADA'),
  [3, 5.0, /*S:0.4 ring;2.4 ring*/ (lt, k) => { luisAt(9.6, 1.2, Math.PI + 0.4); readPhone(luis, ease(lt / 0.8)); phoneGlow.intensity = 2; luis.face({ fear: 0.9, lookY: -0.5 });
    if (lt < 2.2) cam(7.6, 1.7, -0.6, 9.6, 1.4, 1.2, 44); else phoneShot(luis, (lt - 2.2) / 2.8, callScr); }],
  [3, 8.4, /*C:0.2 p3_l1 l;1.3 p3_b1 -*/ (lt, k) => { luisAt(9.6, 1.2, Math.PI + 0.4); phoneEar(luis); luis.face({ fear: 0.9, open: L8('l'), look: 0.4 }); camFront(luis, 1.2, 0.03, 0.25, 34); }],
  [3, 4.0, /*S:0 shuffle*/ (lt, k) => { winCrowd.forEach(f => { f.visible = true; f.rotation.y = 0; }); cam(9.4, 1.6, -0.6, 9.4, 1.4, -4.4, lerp(40, 32, k)); }],
  [3, 4.6, /*C:0.2 p3_l2 l;1.8 p3_b2 -*/ (lt, k) => { luisAt(9.6, 1.2, Math.PI + 0.4); phoneEar(luis); luis.face({ fear: 1, open: L8('l'), look: -0.3, pupil: 0.7 }); camFront(luis, lerp(1.4, 1.1, k), 0.03, -0.25, 32); }],
  [3, 5.4, /*C:0.2 p3_l3 l;1.8 p3_b3 -*/ /*S:4.9 sting*/ (lt, k) => { luisAt(9.6, 1.2, Math.PI + 0.4); phoneEar(luis); luis.face({ fear: lt > 4.8 ? 1 : 0.8, open: L8('l'), pupil: lt > 4.8 ? 0.4 : 0.8 }); camFront(luis, lerp(1.1, 0.8, ease(k)), 0.03, 0, 30); }],
  [3, 4.0, /*S:0.2 heart*/ (lt, k) => { luisAt(9.6, 1.2, Math.PI + 0.4 + 0.9 * ease(lt)); luis.face({ fear: 1, pupil: 0.45, look: -0.8 }); cam(10.9, 2.3, 2.4, 7.0, 1.1, 0.3, 46); }],
  [3, 5.0, /*S:0.6 glass;0.6 sting*/ (lt, k) => { winCrowd.forEach(f => { f.visible = true; f.rotation.y = 0; }); const f = winCrowd[5]; f.position.set(9.4, 0, lerp(-3.4, -2.55, ease(lt / 0.6))); cam(9.4, 1.65, -0.7, 9.4, 1.75, -2.4, lerp(40, 30, k)); shake(lt > 0.6 && lt < 1.0 ? 0.02 : 0); }],
  [3, 5.0, /*S:0.8 rattle;2.6 rattle*/ (lt, k) => { const r = (lt > 0.8 && lt < 1.8) || (lt > 2.6 && lt < 3.8); knob.rotation.z = r ? Math.sin(lt * 30) * 0.6 : 0; bedroomDoor2.position.x = 6.88 + (r ? Math.sin(lt * 70) * 0.008 : 0); cam(7.9, 1.15, 0.7, 6.95, 1.0, 0.68, lerp(32, 24, k)); }],
  [3, 4.0, /*S:0 breath*/ (lt, k) => { luisAt(8.2, 1.4, 0); luis.face({ fear: 0.3, lookY: 0.2 }); luis.head.rotation.x = -0.05; cam(8.2, 1.72, lerp(2.0, 2.15, k), 8.2, 1.7, 2.55, 34); }],
  [3, 3.6, (lt, k) => { luisAt(8.2, 1.4, 0); luis.face({ fear: 0.2, blink: 0.4 }); luis.head.rotation.x = 0.1; cam(8.75, 1.95, 2.3, 8.2, 1.95, 1.4, 34); camera.lookAt(headOf(luis)); }],
  [3, 4.5, /*S:0 run;3.6 door_open*/ (lt, k) => { const u = ease(k); luisAt(lerp(9.6, 11.6, u), lerp(1.2, 1.0, u), Math.PI / 2); luis.walk(lt * 9, 0.55); luis.face({ fear: 1, pupil: 0.5 }); cam(8.0, 1.6, 2.3, luisWrap.position.x, 1.3, 1.0, 46); }],
  // ===== PARTE 4: EL PATIO =====
  TITLE(4, 'EL PATIO'),
  [4, 5.0, /*S:0 wind*/ (lt, k) => { yardCrowd.forEach(f => { f.visible = true; f.rotation.y = -Math.PI / 2; }); luisAt(14.7, 1.3, Math.PI); luisWrap.position.y -= 0.18; luisWrap.rotation.x = 0.25; cam(21.5, lerp(4.5, 3.6, k), 4.5, 15.5, 0.8, -6, 50); }],
  [4, 6.0, /*S:0 steps_soft*/ (lt, k) => { yardCrowd.forEach(f => { f.visible = true; f.rotation.y = -Math.PI / 2; }); const z = lerp(1.0, -3.5, k); luisAt(14.7, z, Math.PI); luis.walk(lt * 4, 0.3); luisWrap.position.y -= 0.18; luisWrap.rotation.x = 0.25;
    luis.face({ fear: 1, pupil: 0.6, look: -0.7 }); cam(17.5, 2.6, z + 3.5, 14.5, 0.8, z - 1, 46); }],
  [4, 4.0, (lt, k) => { yardCrowd.forEach(f => { f.visible = true; f.rotation.y = -Math.PI / 2; }); cam(14.3, 1.65, -2.0, 12.0, 1.9, -4.5, lerp(40, 34, k)); }],
  [4, 5.0, /*S:0 steps_soft*/ (lt, k) => { yardCrowd.forEach(f => { f.visible = true; f.rotation.y = -Math.PI / 2; }); const z = lerp(-3.5, -6.0, k); luisAt(14.7, z, Math.PI); luis.walk(lt * 4, 0.3); luisWrap.position.y -= 0.18; luisWrap.rotation.x = 0.25;
    luis.face({ fear: 1, pupil: 0.6, look: -0.7 }); camFront(luis, 1.4, 0.05, -0.5, 34); }],
  [4, 2.4, /*S:0.6 can*/ (lt, k) => { can.visible = true; const u = ease((lt - 0.6) / 0.2); can.position.set(14.75 - u * 0.1, 0.06, -6.25 - u * 0.15); can.rotation.z = u * Math.PI / 2; luisAt(14.7, -6.0 + 0.3 * ease(lt / 0.6), Math.PI); luis.walk(lt * 4, 0.3);
    luisWrap.position.y -= 0.18; cam(15.6, 0.35, -5.4, 14.75, 0.1, -6.25, 36); }],
  [4, 4.5, /*S:0.3 sting;0.3 shuffle*/ (lt, k) => { yardCrowd.forEach((f, i) => { f.visible = true; f.rotation.y = lt > 0.3 + i * 0.05 ? Math.PI / 2 - 0.1 : -Math.PI / 2; }); cam(15.4, 1.7, -4.0, 12.4, 1.5, -5.0, 44); shake(lt < 0.6 ? 0.02 : 0); }],
  [4, 4.5, /*S:0 heart*/ (lt, k) => { luisAt(14.7, -6.0, Math.PI); luisWrap.position.y -= 0.18; luis.face({ fear: 1, pupil: 0.3, open: 0.25 }); luisWrap.position.x += Math.sin(lt * 40) * 0.004; camFront(luis, lerp(1.1, 0.85, k), 0.03, 0, 30); }],
  [4, 4.5, /*S:0.4 creak;1.2 sting*/ (lt, k) => { yardCrowd.forEach(f => { f.visible = true; f.rotation.y = Math.PI / 2 - 0.1; }); const f = yardCrowd[6]; f.position.x = 13.55; f.position.y = lerp(-1.1, 0, ease((lt - 0.3) / 1.0)); cam(15.6, 1.35, -7.2, 13.8, 1.8, f.position.z, 40); }],
  [4, 5.0, /*S:1.2 cat;2.0 shuffle*/ (lt, k) => { cat.visible = true; const u = ease((lt - 1.2) / 1.0); cat.position.set(14.0 - u * 1.5, lerp(1.5, 0, u), -8.0); cat.rotation.y = -Math.PI / 2;
    yardCrowd.forEach((f, i) => { f.visible = true; f.rotation.y = lt > 1.8 + i * 0.04 ? Math.PI + 0.3 : Math.PI / 2 - 0.1; }); cam(16.0, 1.6, -5.0, 13.6, 1.2, -8.0, 44); }],
  [4, 4.2, /*S:0 run*/ (lt, k) => { const z = lerp(-6.0, -12.6, k); luisAt(16.5, z, Math.PI); luis.walk(lt * 8, 0.45); luis.face({ fear: 0.8, pupil: 0.8 }); cam(18.5, 1.6, -6.5, luisWrap.position.x, 1.2, z, 44); }],
  [4, 5.2, /*C:1.4 p4_b1 b*/ /*S:0.3 knock3;0.9 door_open*/ (lt, k) => { luisAt(17.9, -12.9, Math.PI); place(beto, 18.0, -14.0, 0); betoHouse.userData.door.position.x = lt > 0.9 ? -0.8 : 0; beto.g.visible = lt > 0.9;
    flash.intensity = lt > 0.9 ? 6 : 0; flash.position.set(18.1, 1.4, -13.9); flash.target.position.set(17.9, 1.5, -12.5); beto.arms[1].rotation.x = -1.4;
    beto.face({ open: L8('b'), fear: 0.4 }); luis.face({ fear: 1 }); cam(20.3, 1.8, -11.5, 18.0, 1.6, -13.9, 42); }],
  // ===== PARTE 5: EL NOMBRE COMPLETO =====
  TITLE(5, 'EL NOMBRE COMPLETO'),
  [5, 4.5, /*S:0.3 lock;0 fridge*/ (lt, k) => { luisAt(31.2, 0.2, Math.PI / 2 + 0.5); place(beto, 30.6, 0.9, -Math.PI / 2); beto.arms[1].rotation.x = -1.3; luis.face({ fear: 0.7 }); cam(34.6, 2.2, -1.4, 31.4, 1.2, 0.5, 50); }],
  [5, 4.0, /*S:0 fridge*/ (lt, k) => { place(beto, 30.7, 0.4, -Math.PI / 2); beto.arms[0].rotation.x = -1.6; beto.head.rotation.y = -0.7; beto.face({ fear: 0.4, look: 0.8 }); cam(32.4, 1.75, 1.9, 30.4, 1.5, 0.3, 42); }],
  [5, 4.6, /*S:0.3 alert*/ (lt, k) => { luisAt(31.6, 0.2, Math.PI / 2 + 0.5); readPhone(luis, 1); phoneShot(luis, k, scr4); }],
  [5, 4.0, /*S:0 heart*/ (lt, k) => { luisAt(31.6, 0.2, Math.PI / 2 + 0.5); place(beto, 33.6, 1.0, -Math.PI / 2 - 0.4); luis.face({ fear: 0.9, look: 0.3, pupil: 0.7 }); cam(32.6, 1.8, -1.5, 32.6, 1.5, 0.6, 44); }],
  [5, 3.6, /*C:0.6 p5_l1 l*/ (lt, k) => { luisAt(31.6, 0.2, Math.PI / 2 + 0.5); place(beto, 33.6, 1.0, -Math.PI / 2 - 0.4); luis.face({ fear: 0.9, open: L8('l') }); camFront(luis, 1.3, 0.03, -0.3, 34); }],
  [5, 3.0, (lt, k) => { place(beto, 33.6, 1.0, -Math.PI / 2 - 0.4); beto.face({ fear: 0.3, look: 0.4, pupil: 0.8 }); camFront(beto, lerp(1.2, 0.85, k), 0.04, 0, 30); }],
  [5, 6.2, /*C:0.4 p5_b1 b*/ (lt, k) => { place(beto, 33.6, 1.0, -Math.PI / 2 - 0.4); beto.face({ open: L8('b'), fear: 0.1 }); if (lt > 3.4) { beto.arms[0].rotation.x = -0.6; beto.arms[0].userData.el.rotation.x = -0.6; } camFront(beto, 1.3, 0.04, 0.3, 34); }],
  [5, 3.8, /*C:0.5 p5_l2 l*/ (lt, k) => { luisAt(31.6, 0.2, Math.PI / 2 + 0.5); luis.face({ fear: 0.3, open: L8('l'), lookY: -0.3 }); luis.head.rotation.x = 0.15; camFront(luis, 1.25, 0.03, 0.2, 34); }],
  [5, 4.4, /*S:0.5 pour*/ (lt, k) => { luisAt(31.6, 0.2, Math.PI / 2 + 0.5); place(beto, 33.0, 0.8, -Math.PI / 2 - 0.4); const u = ease((lt - 0.4) / 1.4); beto.arms[1].rotation.x = -1.2 * u; luis.arms[0].rotation.x = -1.1 * ease((lt - 1.6) / 0.8);
    cup.position.set(lerp(32.9, 32.25, u), lerp(0.85, 1.15, u), lerp(0.7, 0.55, u)); luis.face({ fear: 0.2 }); beto.face({ fear: 0.1 }); cam(32.4, 1.65, -1.6, 32.3, 1.3, 0.5, 46); }],
  [5, 4.6, /*C:0.4 p5_b2 b*/ /*S:3.9 keys*/ (lt, k) => { luisAt(31.6, 0.2, Math.PI / 2 + 0.5); place(beto, 33.6, 1.0, -Math.PI / 2 - 0.4); beto.face({ open: L8('b') }); if (lt > 3.6) { beto.arms[1].rotation.x = -1.0; keys.visible = false; } cam(33.9, 1.9, -1.5, 32.6, 1.3, 0.6, 50); }],
  [5, 4.5, /*S:1.6 shuffle;1.6 sting*/ (lt, k) => { kCurt.position.z = 0.4 + 0.5 * ease(lt - 0.5); [0, 1, 2].forEach(i => { const f = winCrowd[i]; f.visible = lt > 1.5; f.position.set(29.2, 0, 0.1 + i * 0.35); f.rotation.y = Math.PI / 2; });
    cam(31.5, 1.6, 0.4, 30.0, 1.6, 0.4, 30); }],
  // ===== PARTE 6: NO PARES =====
  TITLE(6, 'NO PARES'),
  [6, 5.0, /*S:0 engine_start*/ (lt, k) => { CAR(lerp(9.5, 7.5, ease(k))); streetCrowd.forEach(f => { f.visible = true; f.rotation.y = toward(f.position.x, f.position.z, -1.6, 8); }); cam(-0.2, 1.25, 3.4, -1.6, 0.9, 8.5, 46); }],
  [6, 6.0, /*C:0.4 p6_r1 -*/ /*S:0 engine*/ (lt, k) => { const z = lerp(8, -4, k); CAR(z); streetCrowd.forEach(f => { f.visible = true; f.rotation.y = toward(f.position.x, f.position.z, -1.6, z); }); cam(1.6, 2.4, z - 9, -1.6, 0.8, z, 46); }],
  [6, 6.0, /*S:0 engine*/ (lt, k) => { const z = lerp(-2, -12, k); CAR(z); streetCrowd.forEach(f => { f.visible = true; f.rotation.y = toward(f.position.x, f.position.z, -1.6, z); }); cam(3.5, 8.5, z + 7, -1.6, 0.5, z - 3, 46); }],
  [6, 6.0, /*S:0 engine*/ (lt, k) => { const z = lerp(-4, -10, k); INCAR(z); luis.face({ fear: 0.8, look: 0.7 }); beto.face({ fear: 0.4 }); cam(-1.6, 1.55, z - 2.6, -1.6, 1.4, z, 44); }],
  [6, 5.0, /*S:0 engine*/ (lt, k) => { const z = lerp(-10, -14, k); INCAR(z); luis.face({ fear: 1, look: 1 }); cam(-1.25, 2.4, z + 1.1, 3.0, 1.2, z - 2.5, 50); }],
  [6, 5.4, /*C:0.2 p6_a1 a*/ /*S:0 engine_low*/ (lt, k) => { place(ana, -1.6, -26, 0, 0.25 + 0.03 * Math.sin(lt * 3)); ana.arms.forEach((A, i) => { A.rotation.x = -2.6 + 0.4 * Math.sin(lt * 8 + i); A.rotation.z = (i ? 1 : -1) * 0.3; });
    ana.face({ open: L8('a'), fear: 0.5 }); streetCrowd.forEach(f => f.visible = true); cam(-1.6, 1.5, lerp(-19, -21, k), -1.6, 1.4, -26, 34); }],
  [6, 3.6, /*C:0.3 p6_l1 l*/ /*S:0 engine_low*/ (lt, k) => { const z = -16 - k * 0.6; INCAR(z); luis.face({ fear: 0.4, open: L8('l') }); luis.arms[0].rotation.x = -1.4; camFront(luis, 1.1, 0.03, -0.1, 34); }],
  [6, 2.6, /*C:0.3 p6_b1 b*/ /*S:0 engine_low*/ (lt, k) => { INCAR(-17); beto.face({ open: L8('b'), fear: 1 }); camFront(beto, 1.0, 0.03, 0.1, 32); }],
  [6, 3.2, /*S:0.2 sting*/ (lt, k) => { place(ana, -1.6, -26, 0, 0.25 + 0.03 * Math.sin(lt * 3)); cam(-1.1, 0.3, -24.2, -1.6, 0.15, -26, lerp(42, 34, k)); }],
  [6, 4.4, /*S:0 engine_rev;1.6 whoosh*/ (lt, k) => { const z = lerp(-20, -32, k); CAR(z); place(ana, -1.6 + 1.9 * ease((k - 0.4) * 5), -26, toward(-1.6, -26, -1.6, Math.min(z, -26.5)), 0.25);
    anaEyes.forEach(e => e.visible = k > 0.45); ana.face({ fear: -0.5 }); ana.mouth.scale.set(2.6, 0.5, 0.3); streetCrowd.forEach(f => f.visible = true); cam(1.0, 1.4, -28.5, -1.6, 1.2, -25.5, 40); }],
  [6, 4.5, /*S:0 engine*/ (lt, k) => { CAR(-36 - 6 * k); place(ana, 0.3, -26, Math.PI, 0.25); anaEyes.forEach(e => e.visible = true); ana.mouth.scale.set(2.6, 0.5, 0.3); streetCrowd.forEach(f => f.visible = true); cam(-1.6, 1.6, -36 - 6 * k + 1.0, -0.3, 1.2, -26, 30); }],
  // ===== PARTE 7: EL REFUGIO =====
  TITLE(7, 'EL REFUGIO'),
  [7, 5.0, /*S:0 engine_stop;2.0 door_car*/ (lt, k) => { car.visible = true; car.position.set(-19.5, 0, 2.5); car.rotation.y = -Math.PI / 2; luisAt(lerp(-21, -24.6, ease((lt - 1.5) / 3)), 1.0, -Math.PI / 2); if (lt > 1.5) luis.walk(lt * 7, 0.4);
    cam(-17.5, lerp(3.2, 2.4, k), 7.5, -26, 2.0, 0, 46); }],
  [7, 5.0, /*S:0 murmur;0 steps_slow*/ (lt, k) => { GYMIN(); luisAt(lerp(-26.8, -28.6, k), 0, -Math.PI / 2); luis.walk(lt * 5, 0.3 * (1 - k)); luis.face({ fear: 0.6, look: Math.sin(lt) * 0.7 }); cam(-37, 3.2, 1.5, -28, 1.2, 0, 52); }],
  [7, 4.0, /*S:0 murmur*/ (lt, k) => { GYMIN(); folk[2].face({ fear: 0.8, look: 0.7 }); cam(-34.7 + lerp(-0.6, 0.6, k), 1.5, -2.0, -34.7, 1.1, -4.5, 44); }],
  [7, 5.4, /*C:1.7 p7_a1 a*/ /*S:0 murmur;0 run_light*/ (lt, k) => { GYMIN(); luisAt(-29, 0, -Math.PI / 2); const u = ease(lt / 1.6); place(ana, lerp(-33, -29.9, u), 0.3, Math.PI / 2); place(sofi, lerp(-33.2, -29.7, u), -0.35, Math.PI / 2 + 0.2);
    if (lt < 1.6) { ana.walk(lt * 9, 0.5); sofi.walk(lt * 10, 0.5); } else { ana.arms.forEach(A => { A.rotation.x = -1.4; }); sofi.arms.forEach(A => { A.rotation.x = -1.4; }); luis.arms.forEach(A => { A.rotation.x = -1.1; }); }
    ana.face({ open: L8('a'), fear: 0.2 }); luis.face({ fear: 0.1 }); cam(-29.4, 1.7, 2.6, -29.6, 1.3, 0, 44); }],
  [7, 4.0, /*S:0 murmur*/ (lt, k) => { GYMIN(); luisAt(-29, 0, -Math.PI / 2); place(ana, -29.9, 0.3, Math.PI / 2); place(sofi, -29.7, -0.35, Math.PI / 2 + 0.2); [ana, sofi, luis].forEach(c => c.arms.forEach(A => A.rotation.x = -1.3));
    luis.face({ fear: 0, blink: 0.6 }); luis.mouth.scale.set(1.5, 0.3, 0.3); cam(-29.5, 1.9, 2.4, -29.5, 1.5, 0, 42); }],
  [7, 6.0, /*C:0.4 p7_s1 s*/ /*S:0 murmur*/ (lt, k) => { GYMIN(); luisAt(-29, 0, -Math.PI / 2); place(sofi, -29.7, -0.35, Math.PI / 2 + 0.2); sofi.face({ open: L8('s'), look: 0.2 }); sofi.head.rotation.z = 0.12; camFront(sofi, 1.15, 0.05, 0.2, 32); }],
  [7, 3.0, /*C:0.3 p7_l1 l*/ /*S:0 murmur*/ (lt, k) => { GYMIN(); luisAt(-29, 0, -Math.PI / 2); luis.face({ fear: 0.8, open: L8('l'), pupil: 0.7 }); camFront(luis, 1.2, 0.03, 0.2, 32); }],
  [7, 4.8, /*C:0.3 p7_a2 a*/ /*S:0 murmur;3.9 sting*/ (lt, k) => { GYMIN(); place(ana, -29.9, 0.3, Math.PI / 2); ana.face({ open: L8('a'), fear: 0.2 }); camFront(ana, lerp(1.25, 1.0, k), 0.03, -0.2, 32); }],
  [7, 4.0, /*S:0 heart*/ (lt, k) => { GYMIN(); luisAt(-29, 0, lerp(-Math.PI / 2, Math.PI / 2, ease(lt / 2.2))); luis.face({ fear: 1, pupil: 0.45 }); const h = headOf(luis); cam(h.x + 1.8, h.y + 0.05, h.z + 0.3, h.x, h.y, h.z, 34); }],
  [7, 5.0, /*S:1.0 sting*/ (lt, k) => { GYMIN(); place(luis2, -26.8, 0.9, -Math.PI / 2); luis2.arms[1].rotation.x = -2.6 + 0.3 * Math.sin(lt * 6); luis2.arms[1].rotation.z = 0.3; luis2.face({ fear: -0.5 }); luis2.mouth.scale.set(2.2, 0.4, 0.3);
    cam(-31.5, 1.75, 0.5, -26.8, 1.8, 0.9, lerp(30, 16, ease(k))); }],
  [7, 4.0, /*S:0 heart*/ (lt, k) => { GYMIN(); luisAt(-29, 0, Math.PI / 2); place(luis2, -26.8, 0.9, -Math.PI / 2); luis2.mouth.scale.set(2.2, 0.4, 0.3); luis.face({ fear: 1, pupil: 0.4 }); camOTS(luis, luis2, 1.1, 0.7, 38); }],
  // ===== PARTE 8: SOLO UNO =====
  TITLE(8, 'SOLO UNO'),
  [8, 4.6, /*S:0.2 alert_many*/ (lt, k) => { GYMIN(); luisAt(-29, 0, Math.PI / 2); readPhone(luis, 1); phoneShot(luis, k, scr5); }],
  [8, 4.0, /*S:0 murmur_up*/ (lt, k) => { folkSit(true); cam(-28.5, 2.6, 0, -37, 1.0, 0, lerp(58, 52, k)); }],
  [8, 4.5, /*S:0 heart*/ (lt, k) => { GYMIN(); luisAt(-29, 0, Math.PI / 2); place(luis2, -26.8, 0.9, -Math.PI / 2); place(ana, -30.6, 0.9, 0.5); place(sofi, -30.4, 0.2, 0.7); [ana, sofi].forEach(c => c.face({ fear: 1, pupil: 0.6, look: 0.6 }));
    cam(-27.9, 2.7, 4.6, -28.3, 1.2, 0.4, 44); }],
  [8, 5.6, /*C:0.6 p8_d1 d*/ (lt, k) => { GYMIN(); const u = ease(k); place(luis2, lerp(-26.8, -27.6, u), 0.6, -Math.PI / 2 - 0.2); if (k < 1) luis2.walk(lt * 4, 0.2 * (1 - u)); luis2.face({ open: L8('d'), fear: -0.5 }); luis2.mouth.scale.x = Math.max(luis2.mouth.scale.x, 1.8);
    camFront(luis2, 1.35, 0.03, 0.2, 34); }],
  [8, 4.0, (lt, k) => { GYMIN(); const u = ease(k); place(ana, lerp(-30.6, -31.4, u), 0.6, Math.PI / 2); place(sofi, lerp(-30.4, -31.2, u), -0.1, Math.PI / 2 + 0.2); ana.face({ fear: 0.9, pupil: 0.6, look: -0.4 }); sofi.face({ fear: 0.9, pupil: 0.6, look: 0.4 });
    cam(-28.4, 1.5, 0.2, -31.3, 1.2, 0.2, 40); }],
  [8, 3.8, /*C:0.3 p8_l1 l*/ (lt, k) => { GYMIN(); luisAt(-29, 0, -Math.PI / 2); luis.face({ fear: 1, open: L8('l') }); luis.arms.forEach(A => { A.rotation.x = -1.2; }); camFront(luis, 1.2, 0.03, 0, 32); shake(0.004); }],
  [8, 3.2, /*C:0.4 p8_s1 s*/ (lt, k) => { GYMIN(); place(sofi, -31.2, -0.1, Math.PI / 2 + 0.2); sofi.face({ open: L8('s'), fear: 0.6 }); camFront(sofi, 1.1, 0.05, 0, 30); }],
  [8, 3.5, (lt, k) => { GYMIN(); luisAt(-29, 0, -Math.PI / 2); luis.face({ fear: 0.4, lookY: -0.8 }); const u = ease(lt / 1.2); luis.arms[0].rotation.x = -1.5 * u; luis.arms[0].userData.el.rotation.x = -1.0 * u;
    scene.updateMatrixWorld(true); const hp = new THREE.Vector3(); luis.arms[0].userData.hand.getWorldPosition(hp); cam(hp.x - 0.75, hp.y + 0.35, hp.z + 0.25, hp.x, hp.y, hp.z, 30); }],
  [8, 5.0, /*C:0.9 p8_d2 d*/ /*S:0.2 sting*/ (lt, k) => { GYMIN(); place(luis2, -27.6, 0.6, -Math.PI / 2 - 0.2); const u = ease(lt / 0.8); luis2.arms[0].rotation.x = -1.5 * u; luis2.arms[0].userData.el.rotation.x = -1.0 * u; luis2.face({ open: L8('d'), fear: -0.5 }); luis2.mouth.scale.x = Math.max(luis2.mouth.scale.x, 1.8);
    if (lt < 2.0) { scene.updateMatrixWorld(true); const hp = new THREE.Vector3(); luis2.arms[0].userData.hand.getWorldPosition(hp); cam(hp.x + 0.7, hp.y + 0.35, hp.z - 0.2, hp.x, hp.y, hp.z, 30); } else camFront(luis2, lerp(1.2, 0.9, k), 0.03, -0.2, 32); }],
  [8, 2.6, /*C:0.4 p8_a1 a*/ (lt, k) => { GYMIN(); place(ana, -31.4, 0.6, Math.PI / 2); ana.face({ open: L8('a'), fear: 1 }); camFront(ana, 1.1, 0.03, 0, 30); }],
  [8, 2.8, /*S:0.2 flicker;1.6 clunk*/ (lt, k) => { GYMIN(); luisAt(-29, 0, -Math.PI / 2); place(luis2, -27.6, 0.6, -Math.PI / 2 - 0.2); place(ana, -31.4, 0.6, Math.PI / 2); place(sofi, -31.2, -0.1, Math.PI / 2 + 0.2);
    const on = lt < 0.25 || (lt > 0.45 && lt < 0.6) || (lt > 0.9 && lt < 1.1) || (lt > 1.3 && lt < 1.6); gymLights.forEach(([l, b]) => { l.intensity = on ? 4 : 0; b.visible = on; }); if (!on) { hemi.intensity = 0.15; moonL.intensity = 0.1; }
    cam(-29.3, 3.0, 4.2, -29.3, 1.0, 0, 52); }],
  [8, 2.6, /*S:0.3 scuffle;1.4 gasp*/ (lt, k) => { gymLights.forEach(([l, b]) => { l.intensity = 0; b.visible = false; }); hemi.intensity = 0.05; moonL.intensity = 0.0; cam(-29.3, 3.0, 4.2, -29.3, 1.0, 0, 52); }],
  [8, 5.0, /*S:0 clunk;0.2 murmur_low*/ (lt, k) => { GYMIN(); place(ana, -29.3, 0.95, Math.PI / 2); place(sofi, -29.3, -0.45, Math.PI / 2); luisAt(-29.3, 0.2, Math.PI / 2); ana.arms[1].rotation.x = -0.6; ana.arms[1].rotation.z = 0.9; sofi.arms[0].rotation.x = -0.4; luis.arms.forEach((A, i) => { A.rotation.z = (i ? 1 : -1) * 0.9; });
    luis.face({ fear: -0.3 }); luis.mouth.scale.set(1.6, 0.35, 0.3); cam(lerp(-26.4, -27.2, k), 1.6, 0.2, -29.8, 1.3, 0.2, 44); }],
  [8, 5.4, /*S:3.0 sting*/ (lt, k) => { GYMIN(); luisAt(-29.3, 0.2, Math.PI / 2); luis.face({ fear: -0.4, pupil: lt > 3.0 ? 0.7 : 0.9 }); luis.mouth.scale.set(1.7, 0.4, 0.3); if (lt > 3.0) luis.eyes.forEach(e => e.p.material = yellowM);
    const h = headOf(luis); cam(h.x + lerp(2.4, 1.05, ease(k)), h.y + 0.02, h.z, h.x, h.y, h.z, 30); }],
];
const STARTS = []; { let a = 0; SH.forEach(s => { STARTS.push(a); a += s[1]; }); window.TOTAL8 = a; }
window.renderAt = function (t) {
  GT = t; resetAll();
  let i = STARTS.findIndex((a, j) => t >= a && t < a + SH[j][1]); if (i < 0) i = SH.length - 1;
  const lt = t - STARTS[i], d = SH[i][1];
  scene.updateMatrixWorld(true); SH[i][2](lt, Math.min(1, lt / d));
  [crowd, winCrowd, yardCrowd, streetCrowd].forEach(A => A.forEach(f => { if (f.visible && Math.hypot(f.position.x - camera.position.x, f.position.z - camera.position.z) < (A === streetCrowd ? 2.6 : 1.4)) f.visible = false; })); scene.updateMatrixWorld(true);
  outline.render(scene, camera);
  return renderer.domElement.toDataURL('image/jpeg', 0.95);
};
fetch('lip8.json').then(r => r.ok ? r.json() : null).catch(() => null).then(j => { window.LIP = j; window.ready = true; });
