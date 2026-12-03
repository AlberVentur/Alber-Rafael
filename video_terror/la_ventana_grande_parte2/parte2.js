// ======================= PARTE 2: elementos y tomas nuevas =======================
// Lucía (la hija del vecino) y el conejo Pelusa
const lucia = makePerson({ scale: 0.62, bodyR: 0.3, bodyH: 0.72, legLen: 0.5, armLen: 0.42, head: 0.25,
  skin: '#e8b896', shirt: '#3f6b52', stain: 'rgba(20,30,20,.5)', pants: '#3f6b52', hair: '#151010', shoes: '#333', long: true });
ALL.push(lucia);
const pelusa = new THREE.Group(); scene.add(pelusa);
{ const wm = M('#f1eee8', { roughness: .95 });
  mesh(new THREE.SphereGeometry(0.07, 14, 10), wm, 0, 0, 0, pelusa).scale.set(1, 1.2, 0.9);
  mesh(new THREE.SphereGeometry(0.055, 14, 10), wm, 0, 0.1, 0.01, pelusa);
  [-1, 1].forEach(sd => { const e = mesh(new THREE.CapsuleGeometry(0.014, 0.08, 4, 8), wm, sd * 0.025, 0.18, 0, pelusa); e.rotation.z = sd * 0.2; });
  [-1, 1].forEach(sd => mesh(new THREE.SphereGeometry(0.008, 6, 6), M('#111'), sd * 0.02, 0.11, 0.05, pelusa)); }
pelusa.visible = false;
// valijas
const bags = new THREE.Group(); ext.add(bags);
box(0.45, 0.6, 0.2, M('#6b2a2a', { roughness: .6 }), 0, 0.32, 0, bags); box(0.1, 0.04, 0.04, M('#222'), 0, 0.64, 0, bags);
box(0.38, 0.5, 0.18, M('#2a3a5a', { roughness: .6 }), 0.5, 0.27, 0.1, bags);
bags.position.set(8.3, 0, 3.0); bags.visible = false;
// pared con puerta en el cuarto del papá (para la última escena)
box(2.5, 2.8, 0.1, dwM, 0.55, 1.4, 2.1, droom); box(0.5, 2.8, 0.1, dwM, -1.55, 1.4, 2.1, droom); box(0.8, 0.7, 0.1, dwM, -0.9, 2.45, 2.1, droom);
box(3.6, 0.05, 2.0, M('#bdb8ae'), 0, 2.8, 3.1, droom); mesh(new THREE.PlaneGeometry(1.4, 2.4), M('#3a3a3a'), -0.9, 0.01, 3.1, droom).rotation.x = -Math.PI / 2;
box(0.1, 2.8, 2.0, dwM, -1.6, 1.4, 3.1, droom); box(0.1, 2.8, 2.0, dwM, -0.2, 1.4, 3.1, droom); box(1.4, 2.8, 0.1, dwM, -0.9, 1.4, 4.1, droom);
LIGHTS.dhall = pt(0x8090c0, 0, 4, DX - 0.9, 2.2, 3.4);
// paredes de la casa nueva (beige)
const wallNewMap = grunge('#c9b58e', '240,230,200', 3, 2, .12);
const wallOldMap = wallM.map;

function lights2(preset) {
  bags.visible = false; pelusa.visible = false; ward.visible = true; wallM.map = wallOldMap;
  LIGHTS.dhall.visible = false;
  if (preset === 'night_ext') {
    lights('day'); scene.background = skyTex('#04060f', '#1b2440');
    hemi.color.set(0x5060a0); hemi.groundColor.set(0x101018); hemi.intensity = 0.45;
    sun.color.set(0x8fa8ff); sun.intensity = 0.9; sun.position.set(-6, 14, 10);
    LIGHTS.winRoom.visible = true; LIGHTS.winRoom.intensity = 9; LIGHTS.winRoom.color.set(0xffb070);
    LIGHTS.hall0.intensity = 2.5; renderer.toneMappingExposure = 1.35;
    return;
  }
  if (preset === 'day') { lights('day'); LIGHTS.winRoom.visible = true; LIGHTS.winRoom.intensity = 4; LIGHTS.winRoom.color.set(0xfff0dc); return; }
  lights(preset);
}
const carry = (k, d) => {        // nena en brazos del papá (mirando hacia atrás por el hombro)
  const r = d.root.rotation.y, fx = Math.sin(r), fz = Math.cos(r);
  place(k, d.root.position.x + fx * 0.22, 0.62, d.root.position.z + fz * 0.22, r + Math.PI);
};
const sp2 = (sh, lt) => speaking(sh, lt);
const M_ = (sp, who) => sp && sp.lip === who ? mouthOf(who) : 0;

// ---- dos Sofis sentadas en la cama ----
SHOT.cold_two = (lt, sh) => {
  lights2('room_ir'); hideAll(); bedNormal(); wdPiv.rotation.y = -0.35;
  const L0 = lineAt(sh, 0), up = ease((lt - (L0.s - 1.6)) / 0.6), glow = ease((lt - L0.e - 0.8) / 0.5);
  [[kid, -0.22], [fakeKid, 0.22]].forEach(([c, dx]) => {
    place(c, RB.x + dx, 0.55 - 0.5 * 0.62 * 0.2, -1.95); pose(c, { sit: 1, nod: 0.35 * (1 - up), look: up * 0.55, eyes: glow, tiltZ: up * 0.12 * Math.sign(dx) });
  });
  cctvCam();
};
// ---- pasillo: la prueba ----
SHOT.hall_choice = (lt, sh) => {
  lights2('hall'); hideAll(); sDoorPiv.rotation.y = 0;
  const sp = sp2(sh, lt);
  place(dad, HX + 0.22, 0, -3.0, Math.PI); pose(dad, { mouth: M_(sp, 'papa'), look: sp && sp.lip === '' ? -1.2 : 0, reachR: 0.2 });
  place(fakeKid, HX, 0, -8.0, 0); pose(fakeKid, { tiltZ: 0.15, mouth: M_(sp, 'falsa'), eyes: 0 });
  phone.visible = true; phone.position.set(HX + 0.4, 1.0, -3.25); LIGHTS.phone.visible = true; LIGHTS.phone.intensity = 2.0;
  LIGHTS.hface.visible = true; LIGHTS.hface.intensity = 1.6;
  if (!sp) camMove(V(HX + 0.1, 1.6, -1.6), V(HX + 0.05, 1.0, -8), V(HX + 0.1, 1.55, -2.3), V(HX + 0.05, 0.9, -8), ease(lt / 4), 45);
  else if (sp.lip === 'falsa') camMove(V(HX + 0.05, 1.1, -5.6), V(HX, 0.72, -8), V(HX + 0.03, 0.95, -6.4), V(HX, 0.72, -8), ease((lt - sp.s) / 3), 40);
  else if (sp.lip === '') cam(V(HX - 0.45, 1.5, -2.0), V(HX + 0.6, 1.2, -3.1), 48);
  else cam(V(HX - 0.1, 1.55, -3.9), V(HX + 0.22, 1.45, -3.0), 45);
};
SHOT.hall_think = (lt, sh) => {
  lights2('hall'); hideAll(); const sp = sp2(sh, lt);
  place(dad, HX + 0.22, 0, -3.0, Math.PI); pose(dad, { mouth: M_(sp, 'papa'), nod: sp && sp.fx === 'whisper' ? 0.15 : -0.05 });
  place(fakeKid, HX, 0, -8.0, 0); pose(fakeKid, { tiltZ: 0.15 });
  phone.visible = true; phone.position.set(HX + 0.4, 1.0, -3.25); LIGHTS.phone.visible = true; LIGHTS.phone.intensity = 2.0;
  const k = ease(lt / sh.dur);
  cam(V(HX + 0.05, 1.55, -3.95 + k * 0.25), V(HX + 0.22, 1.45, -3.0), 42);
};
SHOT.hall_reveal2 = (lt, sh) => {
  lights2('hall'); hideAll(); const sp = sp2(sh, lt), L = i => lineAt(sh, i);
  const kick = ease((lt - L(2).e - 0.15) / 0.25);
  place(dad, HX + 0.22, 0, -3.0, Math.PI - kick * Math.PI / 2); pose(dad, { mouth: M_(sp, 'papa') });
  if (kick > 0) dad.legs[1].rotation.x = -1.3 * Math.sin(Math.PI * cl((lt - L(2).e - 0.25) / 0.35));
  sDoorPiv.rotation.y = -1.4 * ease((lt - L(2).e - 0.5) / 0.2);
  place(fakeKid, HX, 0, -8.0 + ease((lt - 1) / 3) * 0.0, 0); pose(fakeKid, { tiltZ: 0.15 + ease((lt - L(1).s) / 1) * 0.25, mouth: M_(sp, 'falsa'), eyes: ease((lt - L(1).s) / 0.5) });
  LIGHTS.hface.visible = true; LIGHTS.hface.intensity = 1.6 + Math.sin(lt * 31) * 0.8 * (lt > L(1).s);
  LIGHTS.hmoon.intensity = 5 + Math.sin(lt * 23) * 1.5 * (lt > L(1).s);
  if (lt < L(2).s - 0.1) camMove(V(HX + 0.1, 1.3, -4.5), V(HX, 0.75, -8), V(HX + 0.02, 0.85, -6.9), V(HX, 0.75, -8), ease(lt / (L(2).s)), 42);
  else cam(V(HX - 0.5, 1.55, -1.8), V(HX + 0.4, 1.2, -3.0), 50);
};
// ---- rescate en el cuarto ----
SHOT.room_rescue = (lt, sh) => {
  lights2('room_moon'); hideAll(); bedNormal(); const sp = sp2(sh, lt), L = i => lineAt(sh, i);
  rDoorPiv.rotation.y = 1.3;
  const k = ease(lt / 1.4), run = ease((lt - 0.6) / 1.2);
  place(dad, lerp(RX + 1.65, RX + 0.75, k), 0, lerp(2.3, 0.8, k), Math.PI + 0.55);
  pose(dad, { walk: lt * 8, amt: k < 1 ? 1 : 0, mouth: M_(sp, 'papa'), armsFwd: run * 0.8 });
  place(kid, lerp(RB.x, RX + 0.5, run), 0, lerp(-1.3, 0.4, run), 0.55 + Math.PI * 0);
  kid.root.rotation.y = Math.atan2(0.75 - (-1.2), 0.8 - (-1.3)) * 0 + 0.75;
  pose(kid, { walk: lt * 10, amt: run > 0 && run < 1 ? 1 : 0, up: run >= 1 ? 0.8 : 0, mouth: M_(sp, 'sofi') });
  const look = sp && sp.lip === 'sofi' && sp === lineAt(sh, 2);
  if (lt < 2.2) cam(V(RX - 1.8, 1.5, -0.2), V(RX + 1.0, 1.0, 1.4), 55);
  else if (lt > L(2).s - 0.1 && lt < L(3).s) cam(V(RX - 0.2, 1.5, -0.6), V(RX + 1.65, 1.2, 2.6), 45);
  else if (sp && sp.lip === 'sofi') cam(V(RX + 1.6, 1.1, 1.6), V(RX + 0.5, 0.75, 0.4), 45);
  else cam(V(RX - 0.6, 1.4, -0.4), V(RX + 0.75, 1.45, 0.8), 45);
};
// ---- huida por el pasillo (sin darse vuelta) ----
SHOT.hall_escape = (lt, sh) => {
  lights2('hall'); hideAll(); sDoorPiv.rotation.y = -1.4; const sp = sp2(sh, lt);
  const z = lerp(-3.0, 0.6, ease(lt / sh.dur));
  place(dad, HX + 0.1, 0, z, 0); pose(dad, { walk: lt * 5, amt: 1, mouth: M_(sp, 'papa'), armsFwd: 0.7 });
  carry(kid, dad); pose(kid, { sit: 1, mouth: M_(sp, 'sofi'), up: 0.3 });
  cam(V(HX - 0.1, 1.5, z + 1.6), V(HX + 0.1, 1.2, z - 2.5), 50);
};
// ---- salen de noche: la otra Sofi en la ventana ----
SHOT.ext_night = (lt, sh) => {
  lights2('night_ext'); hideAll(); const sp = sp2(sh, lt), L = i => lineAt(sh, i);
  const k = ease((lt - 0.3) / 6.0);
  place(dad, 0.8, 0, lerp(0.9, 5.8, k), 0); pose(dad, { walk: lt * 5.5, amt: k < 1 ? 1 : 0, mouth: M_(sp, 'papa'), armsFwd: 0.7 });
  carry(kid, dad); pose(kid, { sit: 1, mouth: M_(sp, 'sofi'), up: 0.3, look: -0.4 });
  place(fakeKid, 4.5, 0.45, -1.0, 0); pose(fakeKid, { up: lt > L(2).s - 0.3 ? 0.55 : 0, wave: lt * 5, tiltZ: 0.15, eyes: ease((lt - L(2).s) / 0.6) * 0.8 });
  if (lt < L(0).s) cam(V(2.2, 1.6, 9.5), V(1.5, 1.2, 1.5), 45);
  else if (lt < L(2).s - 0.4) cam(V(1.5, 1.55, 8.6), V(1.0, 1.3, 4.0), 42);
  else camMove(V(4.0, 1.6, 6.5), V(4.55, 1.55, -0.8), V(4.4, 1.6, 3.6), V(4.55, 1.55, -0.8), ease((lt - L(2).s + 0.4) / 2.5), 32);
};
SHOT.secreto = (lt, sh) => {
  lights2('night_ext'); hideAll(); const sp = sp2(sh, lt);
  place(dad, 0.8, 0, 6.2, Math.PI * 0.15); pose(dad, { armsFwd: 0.7, mouth: M_(sp, 'papa'), look: sp && sp.lip === 'sofi' ? 0.3 : 0 });
  carry(kid, dad); pose(kid, { sit: 1, mouth: M_(sp, 'sofi'), up: 0.3, look: 0.4 });
  const k = ease(lt / sh.dur);
  cam(V(1.7, 1.55, 7.6 - k * 0.3), V(0.85, 1.35, 6.1), 42);
};
// ---- el vecino confiesa (con valijas) ----
SHOT.fence2 = (lt, sh) => {
  lights2('day'); hideAll(); bags.visible = true; const sp = sp2(sh, lt);
  place(dad, 8.6, 0, 3.5, Math.PI / 2); pose(dad, { mouth: M_(sp, 'papa') });
  place(kid, 8.4, 0, 2.6, Math.PI / 2 - 0.3); pose(kid, {});
  place(vecino, 10.15, 0, 3.4, -Math.PI / 2); pose(vecino, { mouth: M_(sp, 'vecino'), nod: sp && sp.lip === 'vecino' ? 0.08 : 0.15 });
  const n = sh.lines.length, last = lineAt(sh, n - 1);
  if (lt < 2.8) cam(V(9.0, 1.5, 7.8), V(9.3, 1.1, 3.4), 45);
  else if (lt > last.s - 0.2) camMove(V(7.6, 1.6, 4.3), V(10.15, 1.45, 3.3), V(9.0, 1.5, 3.55), V(10.15, 1.5, 3.4), ease((lt - last.s) / 2.5), 40);
  else if (!sp) cam(V(9.0, 1.45, 6.8), V(9.3, 1.15, 3.4), 45);
  else if (sp.lip === 'vecino') cam(V(7.6, 1.6, 4.3), V(10.15, 1.45, 3.3), 42);
  else cam(V(11.0, 1.6, 2.7), V(8.6, 1.45, 3.6), 42);
};
// ---- Lucía en la ventana con Pelusa ----
SHOT.window_day = (lt, sh) => {
  lights2('day'); hideAll(); const sp = sp2(sh, lt), L = i => lineAt(sh, i);
  place(dad, 3.7, 0, 6.6, Math.PI); pose(dad, { mouth: M_(sp, 'papa'), look: sp && sp.lip === 'papa' ? -0.5 : 0 });
  const wv = lt > L(3).s - 0.2 && lt < L(3).e + 1.0;
  place(kid, 4.35, 0, 6.5, Math.PI); pose(kid, { mouth: M_(sp, 'sofi'), up: wv ? 0.6 : 0, wave: lt * 8, look: sp && sp.lip === 'sofi' && !wv ? 0.5 : 0 });
  place(lucia, 4.5, 0.45, -1.0, 0); pose(lucia, { armsFwd: 0.7, up: wv ? 0.5 : 0, wave: lt * 5, tiltZ: 0.12 });
  pelusa.visible = true; pelusa.position.set(4.5, 0.45 + 0.62, -0.72); pelusa.rotation.set(0, 0, 0);
  if (lt < L(0).s) cam(V(4.0, 1.6, 10.5), V(4.4, 1.4, 0), 40);
  else if (sp && sp.lip === 'sofi' && !wv) cam(V(4.1, 0.9, 5.2), V(4.3, 0.8, 6.5), 45);
  else if (sp && sp.lip === 'papa') cam(V(3.2, 1.5, 5.0), V(3.7, 1.4, 6.6), 45);
  else cam(V(4.2, 1.5, 7.6), V(4.55, 1.45, -0.6), 26);
};
// ---- casa nueva: la arropa ----
SHOT.new_tuck = (lt, sh) => {
  const off = lt > lineAt(sh, 4).e + 1.6;
  lights2(off ? 'room_moon' : 'room_lamp'); hideAll(); wallM.map = wallNewMap; ward.visible = false;
  const sp = sp2(sh, lt), L = i => lineAt(sh, i);
  kidAsleep(lt); pose(kid, { lie: 1, mouth: M_(sp, 'sofi') }); kid.head.rotation.x = -0.15;
  if (!off) { place(dad, RB.x + 0.85, 0, -1.55, -Math.PI / 2); pose(dad, { mouth: M_(sp, 'papa'), nod: 0.35, reach: 0.5 }); }
  if (off) { cam(V(RX - 0.2, 1.4, 0.3), V(RB.x, 0.8, -1.9), 45); return; }
  if (lt > L(4).s - 0.3) camMove(V(RX - 0.6, 1.25, -1.2), V(RB.x, 0.75, -2.2), V(RX - 0.85, 1.05, -1.75), V(RB.x, 0.72, -2.2), ease((lt - L(4).s) / 2), 40);
  else if (sp && sp.lip === 'sofi') cam(V(RX - 0.6, 1.25, -1.2), V(RB.x, 0.75, -2.2), 42);
  else cam(V(RX - 1.6, 1.2, 0.2), V(RX - 0.35, 1.5, -1.55), 45);
};
// ---- casa nueva: el papá en la cama ----
function dadRoom2(lt, sh, clock, opts = {}) {
  dadRoom(lt, sh, clock, opts);
  const nt = opts.notif ?? -1;
  phoneScreen.material.color.set(nt >= 0 && lt > nt && lt < nt + 1.5 && Math.floor(lt * 6) % 2 ? '#ff6060' : '#9fe8a8');
}
SHOT.new_bed = (lt, sh) => { lights2('dadroom'); dadRoom2(lt, sh, '03:16', { notif: lineAt(sh, 0).e + 1.6, sitUp: ease((lt - lineAt(sh, 1).s) / 0.6) }); };
SHOT.new_realize = (lt, sh) => { lights2('dadroom'); dadRoom2(lt, sh, '03:17', { sitUp: 1, push: 0.6, look: -0.6 * ease((lt - lineAt(sh, 2).e - 0.8) / 1.0) }); };
SHOT.doorway = (lt, sh) => {
  lights2('dadroom'); hideAll(); setClock('03:18'); LIGHTS.dhall.visible = true; LIGHTS.dhall.intensity = 3;
  const sp = sp2(sh, lt), L0 = lineAt(sh, 0);
  dadInBed(lt, { sitUp: 1, look: -0.8 });
  place(fakeKid, DX - 0.9, 0, 2.35, Math.PI); pose(fakeKid, { mouth: M_(sp, 'falsa'), tiltZ: 0.12, eyes: ease((lt - L0.e - 0.8) / 0.6) });
  const k = ease((lt - L0.s) / (sh.dur - L0.s));
  cam(V(DX + 0.55, 1.45, -0.6 + k * 1.2), V(DX - 0.9, 0.95, 2.35), 45 - k * 10);
};
// ---- cámara de la casa vieja ----
SHOT.cctv_old = (lt, sh) => {
  lights2('room_ir'); hideAll(); kidAsleep(lt * 1.6); wdPiv.rotation.y = -1.0;
  place(ent, RB.x + 0.85, 0, -1.45, -Math.PI / 2 + 0.2); ent.torso.rotation.x = 0.35; ent.arms[1].rotation.x = -0.7;
  cctvCam();
};
SHOT.cctv_old_end = (lt, sh) => {
  lights2('room_ir'); hideAll(); bedNormal(); wdPiv.rotation.y = -1.0; const sp = sp2(sh, lt), L0 = lineAt(sh, 0);
  kidSitBed(0.55, M_(sp, 'sofi'));
  pose(kid, { sit: 1, look: 0.55, mouth: M_(sp, 'sofi'), up: lt > L0.e + 0.6 ? 0.55 : 0, wave: lt * 4 });
  place(ent, RB.x + 0.75, 0, -1.7, -Math.PI / 2 + 0.6); ent.glow.opacity = ease((lt - L0.e - 0.3) / 0.5);
  ent.head.rotation.y = 0.9 * ease((lt - L0.e) / 0.6); ent.arms[0].rotation.x = -1.0; ent.arms[0].rotation.z = 0.4;
  cctvCam();
};
