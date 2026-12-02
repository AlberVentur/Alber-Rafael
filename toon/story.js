// ======== "NO MIRES POR LA VENTANA" (60 s, horizontal) ========
const RX0 = 3.0, RX1 = 6.6, RZ0 = -2.2, RZ1 = 2.6, RH = 2.8;          // Luis's bedroom (window wall at x = RX0, facing the street)
const room = new THREE.Group(); scene.add(room);
const wallM = T(0x6b5aa8), wallM2 = T(0x5a4a96), floorM = T(0x4a3a30), woodM = T(0x6a4428);
const box = (w, h, d, m, x, y, z) => { const b = mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); room.add(b); return b; };
box(RX1 - RX0, 0.06, RZ1 - RZ0, floorM, (RX0 + RX1) / 2, 0.15, (RZ0 + RZ1) / 2);
box(0.12, RH, RZ1 - RZ0, wallM, RX1, RH / 2, (RZ0 + RZ1) / 2);                                  // back wall
box(RX1 - RX0, RH, 0.12, wallM2, (RX0 + RX1) / 2, RH / 2, RZ1);                                  // side wall (+z)
box(RX1 - RX0 - 1.3, RH, 0.12, wallM2, (RX0 + RX1) / 2 + 0.65, RH / 2, RZ0);                     // side wall (-z) with door gap
box(1.3, 0.6, 0.12, wallM2, RX0 + 0.65, RH - 0.3, RZ0);
box((RX1 - RX0), 0.1, RZ1 - RZ0, T(0x2a2050), (RX0 + RX1) / 2, RH, (RZ0 + RZ1) / 2);             // ceiling
// window wall with opening (window 1.4 wide x 1.1 tall centred at z=0.2, y=1.55)
const WZ = 0.2, WY = 1.55, WW = 1.4, WH = 1.1;
box(0.12, RH, (WZ - WW / 2) - RZ0, wallM, RX0, RH / 2, (RZ0 + WZ - WW / 2) / 2);
box(0.12, RH, RZ1 - (WZ + WW / 2), wallM, RX0, RH / 2, (RZ1 + WZ + WW / 2) / 2);
box(0.12, WY - WH / 2, WW, wallM, RX0, (WY - WH / 2) / 2, WZ);
box(0.12, RH - (WY + WH / 2), WW, wallM, RX0, (RH + WY + WH / 2) / 2, WZ);
for (const dz of [-WW / 2, 0, WW / 2]) box(0.1, WH, 0.06, T(0xeae6f0), RX0, WY, WZ + dz);
for (const dy of [-WH / 2, 0, WH / 2]) box(0.1, 0.06, WW, T(0xeae6f0), RX0, WY + dy, WZ);
const curtains = [-1, 1].map(s => { const c = mesh(new THREE.BoxGeometry(0.04, WH + 0.3, WW / 2), T(0xc23a4a)); c.position.set(RX0 + 0.12, WY, WZ + s * WW / 4); room.add(c); return c; });
// bed with pillow + blanket (bed along z, pillow toward -z)
const BX = RX1 - 0.65, BZ = 0.6;
box(1.0, 0.45, 2.1, woodM, BX, 0.38, BZ); box(0.9, 0.12, 2.0, T(0xf0eee8), BX, 0.66, BZ);
const pillow = box(0.6, 0.12, 0.35, T(0xffffff), BX, 0.78, BZ - 0.75);
const blanket = mesh(new THREE.BoxGeometry(0.95, 0.14, 1.4), T(0x3a7ad0)); blanket.position.set(BX, 0.78, BZ + 0.25); room.add(blanket);
// door (swings open)
const doorH = new THREE.Group(); doorH.position.set(RX0 + 0.05, 0, RZ0); room.add(doorH);
const doorLeaf = mesh(new THREE.BoxGeometry(1.2, 2.2, 0.08), T(0x7a5030)); doorLeaf.position.set(0.62, 1.1, 0); doorH.add(doorLeaf);
const hallLight = new THREE.PointLight(0xffc070, 0, 4, 1.5); hallLight.position.set(RX0 + 0.7, 1.6, RZ0 - 0.8); scene.add(hallLight);
const roomMoon = new THREE.PointLight(0x7a8cff, 2.2, 6, 1.3); roomMoon.position.set(RX0 + 0.6, 1.8, WZ); scene.add(roomMoon);
// characters
const luisWrap = new THREE.Group(); scene.add(luisWrap); scene.remove(luis.g); luisWrap.add(luis.g); luis.g.position.y = -0.82;
const sofi = cartoon({ skin: 0xd89a6e, shirt: 0xe86aa8, pants: 0xe86aa8, shoes: 0xffffff, hair: 0x2a1408, scale: 0.68 }); scene.add(sofi.g);
[-1, 1].forEach(s => { const pt = mesh(new THREE.SphereGeometry(0.12, 12, 10), T(0x2a1408)); pt.position.set(s * 0.3, 0.12, -0.05); sofi.head.add(pt);
  const bow = mesh(new THREE.BoxGeometry(0.12, 0.06, 0.06), T(0xffe14a)); bow.position.set(s * 0.25, 0.16, 0.02); sofi.head.add(bow); });
const skirt = mesh(new THREE.CylinderGeometry(0.22, 0.34, 0.32, 14), T(0xe86aa8)); skirt.position.y = 0.8; sofi.g.add(skirt);
const sofiEyes = [-1, 1].map(s => { const g = mesh(new THREE.SphereGeometry(0.05, 12, 10), B(0xffe14a)); g.position.set(s * 0.115, 0.03, 0.31); g.visible = false; sofi.head.add(g); return g; });
// the town in the street, all facing the house
const crowd = [];
for (let i = 0; i < 46; i++) { const f = shade.clone(true); f.scale.setScalar(rr(0.75, 0.95)); f.position.set(rr(-5.4, 0.2), 0, rr(-9, 7)); f.rotation.y = Math.PI / 2 + rr(-0.15, 0.15); scene.add(f); crowd.push(f); }
shade.visible = false;
phone.rotation.set(-0.2, 0, 0);
const S = (a, b, t) => t >= a && t < b;
window.LIP = null; const lipS = (k, t) => (window.LIP && window.LIP[k] && window.LIP[k][Math.round(t * 24)]) || 0;
// phone alert screens
function phoneScreen(lines) { const c = document.createElement('canvas'); c.width = 256; c.height = 480; const g = c.getContext('2d');
  g.fillStyle = '#0b0b12'; g.fillRect(0, 0, 256, 480); g.fillStyle = '#d61f1f'; g.fillRect(20, 50, 216, 66); g.fillStyle = '#fff'; g.font = 'bold 48px DejaVu Sans'; g.textAlign = 'center'; g.fillText('ALERTA', 128, 101);
  lines.forEach(([txt, col, sz, y]) => { g.fillStyle = col; g.font = `bold ${sz}px DejaVu Sans`; g.fillText(txt, 128, y); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const scr1 = phoneScreen([['3:00 A.M.', '#bbb', 26, 160], ['NO MIRES', '#fff', 40, 240], ['POR LA', '#fff', 40, 290], ['VENTANA', '#ff4a4a', 44, 345]]);
const scr2 = phoneScreen([['SU FAMILIA', '#fff', 32, 200], ['YA ESTÁ', '#fff', 32, 245], ['A SALVO EN', '#fff', 32, 290], ['EL REFUGIO', '#ffd21f', 34, 340], ['3:12 A.M.', '#bbb', 22, 430]]);
const setScreen = tex => { [phone, phoneCU].forEach(p => p.children.forEach(c => { if (c.material && c.material.map) { c.material.map = tex; c.material.needsUpdate = true; } })); };

window.renderAt = function (t) {
  phoneCU.visible = false; luis.stand(); sofi.stand(); luis.head.rotation.set(0, 0, 0); sofi.head.rotation.set(0, 0, 0);
  setScreen(t < 40 ? scr1 : scr2);
  // ---- Luis: lying -> sits up -> hides -> sits on the bed edge
  const lieK = t < 9.6 ? 1 : t < 10.4 ? 1 - E(9.6, 10.4, t) : t < 12.4 ? 0 : t < 13.0 ? E(12.4, 13.0, t) : t < 21.6 ? 1 : 1 - E(21.6, 22.2, t);
  luisWrap.position.set(BX, 0.82 + 0.02, BZ - 0.05 + lieK * 0.0); luisWrap.rotation.set(-Math.PI / 2 * lieK, Math.PI * 0, 0);
  luis.g.rotation.y = 0; luisWrap.rotation.y = -Math.PI / 2 * (1 - lieK) * 0 + Math.PI;     // face toward the window side (-x is +z after?), simple
  luisWrap.rotation.order = 'YXZ'; luisWrap.rotation.set(-Math.PI / 2 * lieK, -Math.PI / 2, 0);
  luis.legs.forEach(L => { L.rotation.x = -Math.PI / 2 * (1 - lieK) * 0.9; L.userData.kn.rotation.x = 0; });
  blanket.scale.set(1, 1, t >= 12.4 && t < 21.6 ? lerp(1, 1.45, E(12.4, 13.0, t)) : 1); blanket.position.z = BZ + 0.25 - (blanket.scale.z - 1) * 0.7;
  blanket.position.y = 0.78 + (1 - lieK) * 0.0;
  // phone in hand: reading in bed (1.6–8) and later (42.4–50)
  const read = Math.max(E(1.8, 2.4, t) * (1 - E(7.6, 8.0, t)), E(42.4, 43.0, t) * (1 - E(49.6, 50.0, t)));
  luis.arms[1].rotation.x = -1.05 * read; luis.arms[1].userData.el.rotation.x = lerp(-0.15, -1.0, read); luis.arms[1].rotation.z = 0.12 - 0.35 * read;
  phoneGlow.intensity = 2.2 * (read + (S(1.4, 2.0, t) || S(42.2, 42.6, t) ? 1 : 0));
  // ---- Sofi
  sofi.g.visible = t > 16.3;
  doorH.rotation.y = -1.4 * E(16.0, 16.8, t); hallLight.intensity = 3 * E(16.0, 16.8, t) * (t < 34 ? 1 : 0.3);
  if (t < 19.5) { const u = E(16.4, 19.2, t); sofi.g.position.set(lerp(RX0 + 0.7, BX - 0.9, u), 0.15, lerp(RZ0 - 0.4, BZ - 0.2, u)); sofi.g.rotation.y = Math.atan2((BX - 0.9) - (RX0 + 0.7), (BZ - 0.2) - (RZ0 - 0.4)); if (t < 19.2) sofi.walk(t * 8, 0.4); }
  else if (t < 23.6) { sofi.g.position.set(BX - 0.9, 0.15, BZ - 0.2); sofi.g.rotation.y = Math.PI / 2; }
  else if (t < 25.6) { const u = E(23.6, 25.4, t); sofi.g.position.set(lerp(BX - 0.9, RX0 + 0.45, u), 0.15, lerp(BZ - 0.2, WZ, u)); sofi.g.rotation.y = -Math.PI / 2; sofi.walk(t * 8, 0.4 * (1 - E(25.2, 25.5, t))); }
  else { sofi.g.position.set(RX0 + 0.45, 0.15, WZ); sofi.g.rotation.y = t < 52 ? -Math.PI / 2 : lerp(-Math.PI / 2, Math.PI / 2 - 0.3, E(52, 54, t)); }
  // curtains open
  const op = E(25.4, 26.2, t); curtains.forEach((c, i) => { c.scale.z = lerp(1, 0.25, op); c.position.z = WZ + (i ? 1 : -1) * lerp(WW / 4, WW / 2 - WW / 16, op); });
  if (S(25.3, 26.3, t)) sofi.arms.forEach(A => { A.rotation.x = -1.6; A.rotation.z = (A === sofi.arms[0] ? -0.5 : 0.5); });
  // the crowd: visible from the reveal, perfectly still, eyes on the house
  crowd.forEach((f, i) => { f.visible = t > 26; f.rotation.y = Math.PI / 2 + Math.sin(i) * 0.12; });
  // final reveal
  sofiEyes.forEach(e => e.visible = t > 53.8 && t < 56.8);
  // ---- faces
  const lo = lipS('l', t), so = lipS('s', t);
  const fearL = t < 9.6 ? 0.2 : t < 42 ? 0.8 : 1;
  luis.face({ look: S(10, 12.4, t) ? -0.8 : S(34, 42, t) ? 0.7 : S(47, 60, t) ? -0.6 : 0, lookY: read > 0.5 ? -0.5 : 0, pupil: t > 47 ? 0.5 : 1, fear: fearL, open: lo, blink: t < 1.6 ? 1 : (Math.abs(t - 20.1) < 0.08 ? 1 : 0) });
  sofi.face({ look: 0, pupil: t > 53.8 ? 0.01 : 1, fear: t > 52 ? -0.6 : 0.3, open: so, blink: 0 });
  sofi.mouth.scale.x = t > 53.5 ? 2.0 : sofi.mouth.scale.x;
  // ---- cameras
  const ld = new THREE.Vector3(); luis.head.getWorldPosition(ld); const sd = new THREE.Vector3(); sofi.head.getWorldPosition(sd);
  if (t < 3.2) { const k = E(0, 3.2, t); cam(BX - 1.6, 2.0, BZ - lerp(1.8, 1.4, k), BX, 0.9, BZ - 0.3, 46); }
  else if (t < 8) { const k = E(3.2, 8, t); cam(ld.x - 0.55, ld.y + 0.05, ld.z + 0.1, ld.x - 2, ld.y, ld.z, 40); phoneCU.visible = true; phoneCU.position.set(ld.x - 0.5 - lerp(0.36, 0.3, k), ld.y + 0.04, ld.z + 0.1); phoneCU.rotation.set(0, -Math.PI / 2, 0); }
  else if (t < 12.4) { const k = E(8, 12.4, t); cam(BX - 1.4, 1.5, BZ + 1.1, BX - 0.2, 1.1, BZ - 0.2, 44); }
  else if (t < 16) { cam(RX0 + 0.6, 1.4, BZ + 0.2, BX, 0.9, BZ, 42); }
  else if (t < 19.4) { cam(BX - 0.3, 1.5, BZ + 1.6, RX0 + 0.6, 1.0, RZ0, 48); }
  else if (t < 21.6) { cam(sd.x - 0.9, sd.y + 0.05, sd.z + 0.55, sd.x, sd.y, sd.z, 34); }
  else if (t < 23.6) { cam(ld.x - 0.85, ld.y + 0.1, ld.z - 0.4, ld.x, ld.y, ld.z, 34); }
  else if (t < 26.4) { cam(BX - 0.2, 1.3, BZ + 0.9, RX0, 1.4, WZ, 44); }
  else if (t < 31.5) { const k = E(26.4, 31.5, t); cam(RX0 + lerp(1.3, 0.8, k), 1.45, WZ + 0.35, RX0 - 6, 1.1, WZ - 1, lerp(48, 38, k)); }
  else if (t < 34) { cam(ld.x - 0.75, ld.y + 0.05, ld.z + 0.25, ld.x, ld.y, ld.z, 32); }
  else if (t < 42.2) { const k = E(34, 42.2, t); cam(BX - 1.5, 1.3, BZ + 1.4, RX0 + 0.6, 1.2, RZ0, lerp(46, 40, k)); }
  else if (t < 47) { const k = E(42.6, 47, t); cam(ld.x - 0.55, ld.y + 0.05, ld.z + 0.1, ld.x - 2, ld.y, ld.z, 40); phoneCU.visible = true; phoneCU.position.set(ld.x - 0.5 - lerp(0.36, 0.3, k), ld.y + 0.04, ld.z + 0.1); phoneCU.rotation.set(0, -Math.PI / 2, 0); }
  else if (t < 52) { const k = E(47, 52, t); cam(ld.x - lerp(0.9, 0.7, k), ld.y + 0.03, ld.z + 0.15, ld.x, ld.y, ld.z, 32); }
  else { const k = E(52, 56.8, t); cam(sd.x - lerp(1.1, 0.6, k), sd.y + 0.02, sd.z + 0.05, sd.x, sd.y, sd.z, 32); }
  outline.render(scene, camera);
  return renderer.domElement.toDataURL('image/jpeg', 0.95);
};
fetch('lipw.json').then(r => r.ok ? r.json() : null).catch(() => null).then(j => { window.LIP = j; window.ready = true; });
