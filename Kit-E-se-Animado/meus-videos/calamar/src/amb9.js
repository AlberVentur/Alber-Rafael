// Ambientes del vídeo "¿Y si te encontraras a tu crush en el juego del calamar?":
// dormitorio gigante con literas, campo con cielo pintado y muñeca, sala de la galleta,
// torres del tira y afloja, andén del metro, puesto de galletas en una calle coreana.
import * as THREE from 'three';
import { AMBS, box, std, cut, glowSprite, canvasTex, lightPanel, beam, rng } from './mundo.js';
import { OUT } from './motor/char.js';
import { tileFloor, sunLight } from './comum.js';

// chándal verde de los jugadores y mono rojo de los guardias
OUT.chandal = { a: '#3E9A7E', b: '#2C7C63', c: '#1F5E4A', s: '#6CC4A8', kind: 'hoodie', cuff: '#F4F4EE' };
OUT.guardia = { a: '#D2483A', b: '#B03428', c: '#87251C', s: '#EF7E70', kind: 'hoodie', cuff: '#2A1A1A' };

const chao = (c, mat, w = 200, l = 200) => { const g = new THREE.Mesh(new THREE.PlaneGeometry(w, l), mat); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; c.add(g); return g; };
const frio = (c, k = 1) => { c.add(new THREE.HemisphereLight('#D8E4F0', '#3A4048', .75 * k)); };

// ---------- litera de metal (varios pisos) ----------
export function litera(c, x, z, pisos = 3, o = {}) { const g = new THREE.Group(); const fr = std(o.frame || '#5E6E6A', { metalness: .5, roughness: .45 }); const h = o.h || .95, w = o.w || 2.1, d = o.d || 1.0;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(.06, pisos * h + .3, .06, fr, sx * w / 2, (pisos * h + .3) / 2, sz * d / 2));
  const R = rng(o.seed || (x * 13 + z * 7) | 0);
  for (let i = 0; i < pisos; i++) { const y = .55 + i * h; g.add(box(w, .06, d, fr, 0, y - .06, 0)); g.add(box(w - .1, .16, d - .08, std(['#ECEAE2', '#E2E0D8', '#F2F0E8'][i % 3], { roughness: .95 }), 0, y + .06, 0));
    g.add(box(.42, .1, d - .2, std('#FFFFFF', { roughness: .95 }), -w / 2 + .3, y + .19, 0));
    if (R() < .6) { const m = box(w * (.4 + R() * .3), .08, d - .12, std(['#B8C4C8', '#C8BEA8', '#A8B8C0'][i % 3], { roughness: 1 }), (R() - .5) * .5, y + .16, 0); m.rotation.y = (R() - .5) * .2; g.add(m); }
    if (i > 0) g.add(box(w, .04, .04, fr, 0, y + .3, d / 2)); }
  g.position.set(x, 0, z); c.add(g); return g; }

// ---------- público en chándal verde (siluetas planas, baratas) ----------
const genteT = (i) => canvasTex(192, 384, (x) => { x.translate(96, 0); const cols = [['#3E9A7E', '#2C7C63'], ['#46A486', '#2E7E66'], ['#3A9076', '#276E58']][i % 3];
  x.lineCap = 'round'; x.strokeStyle = '#17161e'; x.lineWidth = 11; x.beginPath(); x.moveTo(-20, 270); x.lineTo(-22, 378); x.moveTo(20, 270); x.lineTo(22, 378); x.stroke();
  x.fillStyle = cols[1]; x.fillRect(-30, 250, 60, 70); x.fillStyle = cols[0]; x.beginPath(); x.roundRect(-46, 130, 92, 140, 22); x.fill(); x.strokeStyle = '#F4F4EE'; x.lineWidth = 4; x.beginPath(); x.moveTo(-46, 200); x.lineTo(46, 200); x.stroke();
  x.fillStyle = '#F4F4EE'; x.fillRect(-18, 160, 36, 20); x.strokeStyle = cols[0]; x.lineWidth = 15; x.beginPath(); x.moveTo(-42, 150); x.lineTo(-56, 240 + (i % 2) * 10); x.moveTo(42, 150); x.lineTo(56, 240); x.stroke();
  x.fillStyle = '#111'; x.beginPath(); x.arc(0, 82, 50, 0, 7); x.fill(); if (i % 4 === 1) { x.fillStyle = '#3A2418'; x.beginPath(); x.arc(0, 70, 52, Math.PI, 0); x.fill(); }
  x.fillStyle = '#fff'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(s * 17, 86, 7, 11, 0, 0, 7); x.fill(); } });
export function gente(c, spots, o = {}) { const g = new THREE.Group(); const T = [0, 1, 2, 3].map(genteT); const R = rng(o.seed || 5); const h = o.h || 1.7;
  spots.forEach(([x, z, y = 0], i) => { const m = cut(T[Math.floor(R() * 4)], h * .5, h); m.position.set(x, y + h / 2, z); m.material.color.set(o.tint || '#FFFFFF'); m.castShadow = true; m.userData.ph = R() * 6; g.add(m); });
  c.add(g); return (u, cam) => g.children.forEach((m, i) => { if (cam) m.rotation.y = Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z); if (o.move) m.position.y = (spots[i][2] || 0) + h / 2 + Math.abs(Math.sin(u * 5 + m.userData.ph)) * o.move; }); }

// ---------- dormitorio gigante ----------
AMBS.dormG = (c, o = {}) => { const noche = !!o.night; c.background = new THREE.Color(noche ? '#10141C' : '#4A5058'); c.fog = new THREE.FogExp2(noche ? '#151A24' : '#5A6068', noche ? .05 : .035);
  c.add(tileFloor(60, 60, '#8A8E90', '#7E8284', 30));
  c.add(box(60, 16, .4, std('#9EA4A6', { roughness: 1 }), 0, 8, -9)); c.add(box(.4, 16, 40, std('#949A9C', { roughness: 1 }), -14, 8, 0)); c.add(box(.4, 16, 40, std('#949A9C', { roughness: 1 }), 14, 8, 0));
  // pared del fondo: torres de literas en escalera
  for (let i = -6; i <= 6; i++) { const n = 6 - Math.min(3, Math.abs(i) > 3 ? 3 : 0) - (Math.abs(i) % 2); litera(c, i * 2.25, -7.9, Math.max(3, n), { seed: 40 + i }); }
  for (let j = 0; j < 4; j++) { litera(c, -12.6, -5 + j * 3, 5, { seed: 80 + j }).rotation.y = Math.PI / 2; litera(c, 12.6, -5 + j * 3, 5, { seed: 90 + j }).rotation.y = -Math.PI / 2; }
  // literas cercanas (la tuya a la izquierda, la de ella a la derecha)
  litera(c, -1.45, -1.3, 2, { seed: 7 }); litera(c, 1.45, -1.3, 2, { seed: 8 });
  // puerta enorme
  const pm = std('#5A6266', { metalness: .6, roughness: .4 }); const door = new THREE.Group(); door.add(box(4.6, 6.4, .2, pm, 0, 3.2, 0)); door.add(box(.2, 6.4, .25, std('#3A4044', { metalness: .6 }), 0, 3.2, .05)); for (const y of [1.2, 3.2, 5.2]) door.add(box(4.6, .12, .25, std('#3A4044', { metalness: .6 }), 0, y, .05)); door.position.set(8.5, 0, -8.7); c.add(door);
  const dl = lightPanel(4.4, .3, '#FF5A4A', o.open ? 2.5 : .6); dl.position.set(8.5, 6.8, -8.7); c.add(dl);
  // luces del techo
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const p = lightPanel(2.8, .5, noche ? '#5A7090' : '#F2F6FF', noche ? .4 : 2.0); p.rotation.x = Math.PI / 2; p.position.set(-7.5 + i * 5, 11, -5 + j * 6); c.add(p); }
  frio(c, noche ? .35 : 1); const sp = new THREE.SpotLight(noche ? '#7A90C0' : '#F4F8FF', noche ? 30 : 120, 26, .55, .6, 1.2); sp.position.set(-2, 12, 6); sp.target.position.set(0, 0, -2); sp.castShadow = true; sp.shadow.mapSize.set(1024, 1024); c.add(sp, sp.target);
  if (noche) { const l = new THREE.PointLight('#8AA0D0', 4, 8, 1.5); l.position.set(0, 3.2, 1); c.add(l); }
  if (o.gente !== false) { const R = rng(12); const sp2 = []; for (let i = 0; i < 46; i++) { const x = (R() - .5) * 22, z = -3.5 - R() * 4; if (Math.abs(x) < 3.2 && z > -4.5) continue; sp2.push([x, z]); } const G = gente(c, sp2, { seed: 3, move: o.move ?? 0 }); c.userData.tick = (u, t, cam) => { G(u, cam); if (c.userData.alarma) c.userData.alarma(u); }; }
  if (o.alarma) { const r = new THREE.PointLight('#FF3A2A', 0, 30, 1.2); r.position.set(0, 9, -2); c.add(r); if (!c.userData.tick) c.userData.tick = (u) => c.userData.alarma(u); c.userData.alarma = (u) => { r.intensity = 60 * (Math.sin(u * 7) > 0 ? 1 : .2); }; }
};

// ---------- cielo pintado (paredes) ----------
const cieloT = () => canvasTex(2048, 512, (x) => { const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#4E9AD8'); g.addColorStop(.7, '#9CCAEE'); g.addColorStop(1, '#D8ECF6'); x.fillStyle = g; x.fillRect(0, 0, 2048, 512);
  const R = rng(9); x.fillStyle = '#FFFFFF'; for (let i = 0; i < 22; i++) { const cx = R() * 2048, cy = 60 + R() * 260, s = 30 + R() * 50; for (let j = 0; j < 5; j++) { x.beginPath(); x.ellipse(cx + j * s * .7 - s * 1.4, cy + Math.sin(j * 2) * s * .2, s * (.7 + R() * .5), s * .55, 0, 0, 7); x.fill(); } }
  x.strokeStyle = 'rgba(40,60,80,.18)'; x.lineWidth = 3; for (let i = 0; i < 2048; i += 256) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 512); x.stroke(); } });
export function paredCielo(c, w, h, pos, ry = 0) { const t = cieloT(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / 40, 1); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 1, emissive: '#FFFFFF', emissiveMap: t, emissiveIntensity: .35 })); m.position.set(...pos); m.rotation.y = ry; c.add(m); return m; }
const arenaT = () => canvasTex(512, 512, (x) => { x.fillStyle = '#D9C49A'; x.fillRect(0, 0, 512, 512); const R = rng(4); for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${R() < .5 ? '120,90,50' : '255,245,220'},${.06 + R() * .1})`; x.fillRect(R() * 512, R() * 512, 2 + R() * 3, 2 + R() * 3); } });

// ---------- muñeca gigante ----------
export function muneca(c, pos = [0, 0, -24], s = 1) { const g = new THREE.Group(); const vest = std('#E89A3A', { roughness: .7 }), cam = std('#F4E36A', { roughness: .7 }), piel = std('#E8C8A0', { roughness: .6 }), pelo = std('#2A1A10', { roughness: .8 });
  const fal = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 2.3, 3.2, 28), vest); fal.position.y = 3.4; fal.castShadow = true; g.add(fal);
  const tor = new THREE.Mesh(new THREE.CylinderGeometry(.95, 1.1, 1.8, 24), cam); tor.position.y = 5.8; tor.castShadow = true; g.add(tor);
  for (const sx of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.32, .3, 2.0, 12), piel); p.position.set(sx * .7, 1.0, 0); p.castShadow = true; g.add(p); const zap = box(.7, .35, 1.0, std('#3A2A22'), sx * .7, .18, .15); g.add(zap);
    const b = new THREE.Mesh(new THREE.CylinderGeometry(.24, .2, 2.4, 12), piel); b.position.set(sx * 1.3, 5.2, 0); b.rotation.z = sx * .25; b.castShadow = true; g.add(b); }
  const cab = new THREE.Group(); cab.position.y = 7.9; const hd = new THREE.Mesh(new THREE.SphereGeometry(1.45, 32, 24), std('#111114', { roughness: .45 })); hd.castShadow = true; cab.add(hd);
  const ojos = cut(canvasTex(256, 128, (x) => { x.clearRect(0, 0, 256, 128); x.fillStyle = '#fff'; for (const sx of [-1, 1]) { x.beginPath(); x.ellipse(128 + sx * 52, 64, 24, 38, 0, 0, 7); x.fill(); } }), 1.5, .75); ojos.position.set(0, .05, 1.43); cab.add(ojos);
  const pel = new THREE.Mesh(new THREE.SphereGeometry(1.5, 32, 16, 0, Math.PI * 2, 0, 1.25), pelo); pel.position.y = .08; pel.rotation.x = -.35; cab.add(pel);
  for (const sx of [-1, 1]) { const cola = new THREE.Mesh(new THREE.SphereGeometry(.55, 16, 12), pelo); cola.scale.set(.8, 1.4, .8); cola.position.set(sx * 1.55, -.5, -.2); cab.add(cola); const lazo = box(.5, .3, .3, std('#E8447A'), sx * 1.45, .2, -.1); cab.add(lazo); }
  g.add(cab); g.position.set(...pos); g.scale.setScalar(s); c.add(g);
  const ld = new THREE.SpotLight('#FFF2D8', 80, 40, .5, .6, 1.2); ld.position.set(pos[0] + 4, 14, pos[2] + 10); ld.target.position.set(pos[0], 4, pos[2]); c.add(ld, ld.target);
  return { g, cab, set: (ang) => { g.rotation.y = ang; } }; }

// ---------- campo de "luz roja, luz verde" ----------
AMBS.campoG = (c, o = {}) => { c.background = new THREE.Color('#9CCAEE'); c.fog = new THREE.FogExp2('#C8DCEA', .012);
  const at = arenaT(); at.wrapS = at.wrapT = THREE.RepeatWrapping; at.repeat.set(30, 30); chao(c, new THREE.MeshStandardMaterial({ map: at, roughness: 1 }));
  paredCielo(c, 90, 30, [0, 15, -40]); paredCielo(c, 90, 30, [-30, 15, -10], Math.PI / 2); paredCielo(c, 90, 30, [30, 15, -10], -Math.PI / 2); paredCielo(c, 90, 30, [0, 15, 30], Math.PI);
  // línea de salida y de meta
  c.add(box(40, .02, .25, std('#F4F2EA'), 0, .01, 2.6, false)); c.add(box(40, .02, .35, std('#D83A2A'), 0, .012, -20, false));
  // árbol seco al fondo y valla
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(.25, .5, 7, 10), std('#5A4632')); tr.position.set(-6, 3.5, -30); c.add(tr); for (let i = 0; i < 5; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.06, .14, 3, 6), std('#5A4632')); r.position.set(-6 + (i - 2) * .6, 7 + (i % 2) * .5, -30); r.rotation.z = (i - 2) * .45; c.add(r); }
  c.add(new THREE.HemisphereLight('#EEF6FF', '#B8A078', 1.1)); c.add(sunLight('#FFF0D0', 3.0, [-12, 22, 14], 26, 90));
  c.userData.mun = muneca(c, o.dollPos || [0, 0, -24], o.dollS || 1); c.userData.mun.set(o.dollAng ?? Math.PI);
  if (o.gente !== false) { const R = rng(o.seed || 21); const sp = []; const n = o.n || 70; for (let i = 0; i < n; i++) { const x = (R() - .5) * 26, z = (o.z0 ?? 1.5) - R() * (o.zr ?? 12); if (Math.abs(x) < 2.4 && z > -3.5) continue; sp.push([x, z]); } const G = gente(c, sp, { seed: 6, move: o.move ?? 0 }); c.userData.tick = (u, t, cam) => G(u, cam); }
  if (o.guardias !== false) for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const gd = cut(canvasTex(192, 384, (x) => { x.translate(96, 0); x.fillStyle = '#C8382C'; x.beginPath(); x.roundRect(-48, 120, 96, 170, 24); x.fill(); x.fillRect(-34, 280, 26, 100); x.fillRect(8, 280, 26, 100); x.fillStyle = '#B02E24'; x.beginPath(); x.arc(0, 80, 56, 0, 7); x.fill(); x.fillStyle = '#111'; x.beginPath(); x.ellipse(0, 86, 40, 44, 0, 0, 7); x.fill(); }), .85, 1.7); gd.position.set(sx * (12 + i * 1.6), .85, -6 - i * 5); c.add(gd); }
};

// ---------- sala de la galleta ----------
export const formaT = (f, col = '#C2701E', lw = 10, fill) => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.strokeStyle = col; x.lineWidth = lw; x.lineJoin = 'round'; x.lineCap = 'round'; x.beginPath();
  if (f === 'circulo') x.arc(128, 128, 70, 0, 7);
  else if (f === 'triangulo') { x.moveTo(128, 46); x.lineTo(206, 190); x.lineTo(50, 190); x.closePath(); }
  else if (f === 'estrella') { for (let i = 0; i < 10; i++) { const r = i % 2 ? 34 : 82, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(128 + Math.cos(a) * r, 136 + Math.sin(a) * r); } x.closePath(); }
  else { x.moveTo(52, 124); x.quadraticCurveTo(60, 50, 128, 46); x.quadraticCurveTo(196, 50, 204, 124); x.quadraticCurveTo(186, 112, 166, 124); x.quadraticCurveTo(147, 110, 128, 124); x.quadraticCurveTo(109, 110, 90, 124); x.quadraticCurveTo(70, 112, 52, 124); x.moveTo(128, 124); x.lineTo(128, 196); x.quadraticCurveTo(128, 218, 108, 216); x.quadraticCurveTo(94, 214, 96, 200); }
  if (fill) { x.fillStyle = fill; x.fill(); } x.stroke(); });
// galleta dalgona: disco de azúcar con la figura marcada. roto: 0..1 (trozo que se cae)
export function dalgona(c, pos, f = 'paraguas', s = 1) { const g = new THREE.Group(); const t = canvasTex(512, 512, (x) => { const gr = x.createRadialGradient(256, 256, 30, 256, 256, 250); gr.addColorStop(0, '#E8A040'); gr.addColorStop(.85, '#C97A22'); gr.addColorStop(1, '#8A4A12'); x.fillStyle = gr; x.beginPath(); x.arc(256, 256, 248, 0, 7); x.fill(); const R = rng(3); for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(255,230,160,${R() * .25})`; x.beginPath(); x.arc(R() * 512, R() * 512, 2 + R() * 6, 0, 7); x.fill(); } x.drawImage(formaT(f, '#7A3E0A', 7).image, 64, 64, 384, 384); });
  const d = new THREE.Mesh(new THREE.CylinderGeometry(.16 * s, .16 * s, .012, 40), [std('#B8701E', { roughness: .4 }), new THREE.MeshStandardMaterial({ map: t, roughness: .35, metalness: .05 }), std('#B8701E')]); d.castShadow = true; g.add(d);
  const lata = new THREE.Mesh(new THREE.CylinderGeometry(.19 * s, .19 * s, .05, 36, 1, true), std('#C8CCD0', { metalness: .85, roughness: .3, side: THREE.DoubleSide })); lata.position.y = -.015; g.add(lata); const fondo = new THREE.Mesh(new THREE.CylinderGeometry(.19 * s, .19 * s, .01, 36), std('#B8BCC0', { metalness: .85, roughness: .3 })); fondo.position.y = -.04; g.add(fondo);
  const trozo = new THREE.Mesh(new THREE.CylinderGeometry(.04 * s, .04 * s, .012, 3), std('#C97A22', { roughness: .4 })); trozo.position.set(.11 * s, .01, .04 * s); g.add(trozo);
  const fig = cut(formaT(f, '#F2B860', 0, '#E0A048'), .24 * s, .24 * s); fig.rotation.x = -Math.PI / 2; fig.position.y = .4; fig.visible = false; g.add(fig);
  g.position.set(...pos); c.add(g); return { g, trozo, fig, rompe: (k) => { trozo.position.set(.11 * s + k * .05, .01 - k * .04, .04 * s + k * .06); trozo.rotation.z = k * 1.2; }, saca: (k) => { fig.visible = k > 0; fig.position.y = .014 + k * .25; d.visible = k < .5; } }; }
export function aguja(c) { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.CylinderGeometry(.004, .0005, .16, 6), std('#E8ECF0', { metalness: 1, roughness: .2 })); m.rotation.z = Math.PI / 2; g.add(m); c.add(g); return g; }
AMBS.galletaG = (c, o = {}) => { c.background = new THREE.Color('#E8C8D0'); c.fog = new THREE.FogExp2('#EAD0D4', .03);
  const at = arenaT(); at.wrapS = at.wrapT = THREE.RepeatWrapping; at.repeat.set(20, 20); chao(c, new THREE.MeshStandardMaterial({ map: at, roughness: 1 }));
  // paredes pastel con dibujos infantiles
  const pared = canvasTex(1024, 512, (x) => { x.fillStyle = '#F2B8C4'; x.fillRect(0, 0, 1024, 512); const cols = ['#F7D774', '#8FD0E8', '#A8E0B0', '#F29A8A']; const R = rng(8); for (let i = 0; i < 26; i++) { x.fillStyle = cols[i % 4]; const px = R() * 1024, py = 80 + R() * 380, s = 30 + R() * 50; x.beginPath(); if (i % 3 === 0) x.arc(px, py, s, 0, 7); else if (i % 3 === 1) { x.moveTo(px, py - s); x.lineTo(px + s, py + s); x.lineTo(px - s, py + s); } else x.rect(px - s, py - s, s * 2, s * 2); x.fill(); } x.fillStyle = '#E89AAE'; x.fillRect(0, 440, 1024, 72); });
  pared.wrapS = THREE.RepeatWrapping; pared.repeat.set(3, 1); const pm = new THREE.MeshStandardMaterial({ map: pared, roughness: 1 });
  const w1 = new THREE.Mesh(new THREE.PlaneGeometry(40, 12), pm); w1.position.set(0, 6, -10); c.add(w1); const w2 = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), pm); w2.position.set(-12, 6, 0); w2.rotation.y = Math.PI / 2; c.add(w2); const w3 = w2.clone(); w3.position.x = 12; w3.rotation.y = -Math.PI / 2; c.add(w3);
  // tobogán gigante de colores al fondo
  const tob = new THREE.Group(); tob.add(box(2.2, 5, 2.2, std('#F7D774'), 0, 2.5, 0)); const rampa = box(1.4, .2, 7, std('#E8667F'), 0, 2.6, 3.6); rampa.rotation.x = .62; tob.add(rampa); for (let i = 0; i < 8; i++) tob.add(box(1.0, .12, .3, std('#8FD0E8'), -1.7, .4 + i * .6, -.4 + i * .1)); tob.position.set(6.5, 0, -7.5); c.add(tob);
  if (o.formas) [['circulo', -4.5], ['triangulo', -1.5], ['estrella', 1.5], ['paraguas', 4.5]].forEach(([f, x0]) => { const m = cut(formaT(f, '#FBF7EC', 14), 2.4, 2.4); m.rotation.x = -Math.PI / 2; m.position.set(x0, .02, -2.2); c.add(m); const p = box(2.2, 3.2, .1, std('#3A4A5A', { roughness: .6 }), x0, 1.6, -6.8); c.add(p); const s = cut(formaT(f, '#FBF7EC', 14), 1.4, 1.4); s.position.set(x0, 2.0, -6.74); c.add(s); });
  c.add(new THREE.HemisphereLight('#FFF0F4', '#B89A88', 1.0)); c.add(sunLight('#FFF4E0', 2.6, [-8, 16, 10], 16, 60));
  if (o.gente !== false) { const R = rng(31); const sp = []; for (let i = 0; i < 30; i++) { const x = (R() - .5) * 18, z = -3 - R() * 5; if (Math.abs(x) < 2.6 && z > -4.5) continue; sp.push([x, z]); } const G = gente(c, sp, { seed: 8, h: 1.7 }); c.userData.tick = (u, t, cam) => G(u, cam); }
};

// ---------- torres del tira y afloja ----------
AMBS.torreG = (c, o = {}) => { c.background = new THREE.Color('#0E1016'); c.fog = new THREE.FogExp2('#12141C', .03); const H0 = 6;
  const mm = std('#4A5058', { metalness: .4, roughness: .6 });
  for (const sx of [-1, 1]) { const t = new THREE.Group(); t.add(box(10, H0, 3.4, mm, 0, H0 / 2, 0)); t.add(box(10.2, .2, 3.6, std('#6A7078', { metalness: .5 }), 0, H0, 0)); for (let i = 0; i < 6; i++) t.add(box(.15, H0, 3.5, std('#3A3E44', { metalness: .5 }), -4.8 + i * 1.9, H0 / 2, 0)); t.position.set(sx * 6.8, 0, 0); c.add(t); }
  // borde amarillo y negro
  for (const sx of [-1, 1]) for (let i = 0; i < 10; i++) c.add(box(.12, .04, 3.4 / 10, std(i % 2 ? '#F2C14E' : '#111'), sx * 1.84, H0 + .12, -1.7 + (i + .5) * .34, false));
  // suelo muy abajo
  chao(c, std('#1A1C22', { roughness: 1 })); if (o.cielo) paredCielo(c, 80, 30, [0, 16, -16]); else c.add(box(60, 30, .4, std('#22262E'), 0, 15, -16));
  // cuerda
  const cu = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 26, 10), std('#C8A86A', { roughness: .95 })); cu.rotation.z = Math.PI / 2; cu.position.set(0, H0 + 1.05, 0); c.add(cu); c.userData.cuerda = cu;
  const nudo = new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 10), std('#C8382C')); nudo.position.set(0, H0 + 1.05, 0); c.add(nudo); c.userData.nudo = nudo;
  c.add(new THREE.HemisphereLight('#B8C4E0', '#1A1A20', .45));
  for (const sx of [-1, 1]) { const sp = new THREE.SpotLight('#F4F0E0', 160, 30, .42, .55, 1.2); sp.position.set(sx * 7, 18, 6); sp.target.position.set(sx * 5, H0, 0); sp.castShadow = true; sp.shadow.mapSize.set(1024, 1024); c.add(sp, sp.target); const b = beam(3.2, 12, '#F4F0E0', .12); b.position.set(sx * 6.3, H0 + 6, 2.6); b.rotation.z = sx * -.15; c.add(b); }
  const top = new THREE.PointLight('#FFE8B8', 10, 12, 1.4); top.position.set(0, H0 + 4, 3); c.add(top);
};
export const TORRE_H = 6;

// ---------- andén del metro ----------
AMBS.andenG = (c, o = {}) => { c.background = new THREE.Color('#14161C'); c.fog = new THREE.FogExp2('#1C2028', .05);
  c.add(tileFloor(30, 8, '#8A8478', '#7E786C', 16)); const az = new THREE.Mesh(new THREE.PlaneGeometry(30, .3), std('#F2C14E')); az.rotation.x = -Math.PI / 2; az.position.set(0, .012, 1.9); c.add(az);
  const pt = canvasTex(512, 512, (x) => { x.fillStyle = '#E8E4DA'; x.fillRect(0, 0, 512, 512); x.strokeStyle = '#C8C2B4'; x.lineWidth = 4; for (let i = 0; i <= 512; i += 32) { x.beginPath(); x.moveTo(0, i); x.lineTo(512, i); x.stroke(); x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 512); x.stroke(); } x.fillStyle = '#3E9A7E'; x.fillRect(0, 300, 512, 40); }); pt.wrapS = THREE.RepeatWrapping; pt.repeat.set(8, 1);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(30, 5), new THREE.MeshStandardMaterial({ map: pt, roughness: .5 })); w.position.set(0, 2.5, -3); c.add(w);
  const cart = canvasTex(1024, 256, (x) => { x.fillStyle = '#1E3A5A'; x.fillRect(0, 0, 1024, 256); x.fillStyle = '#F4F2EA'; x.font = '900 120px Inter'; x.textAlign = 'center'; x.fillText('LÍNEA 2', 512, 170); }); const cs = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .6), new THREE.MeshBasicMaterial({ map: cart })); cs.position.set(-3, 3.6, -2.95); c.add(cs);
  c.add(box(30, 1.2, 4, std('#2A2C30'), 0, -.6, 4)); // vía (más baja)
  // vagón con ventanas encendidas
  const vg = new THREE.Group(); vg.add(box(24, 3.2, 3, std('#B8C0C8', { metalness: .6, roughness: .35 }), 0, 1.6, 0)); vg.add(box(24, .4, 3.05, std('#3E9A7E', { metalness: .3 }), 0, .9, 0)); for (let i = 0; i < 8; i++) { const v = lightPanel(1.6, 1.0, '#FFF2D0', 1.4); v.position.set(-10 + i * 2.9, 2.2, -1.53); v.rotation.y = Math.PI; vg.add(v); } vg.position.set(0, -.2, 5.3); if (o.tren) c.add(vg);
  for (let i = 0; i < 5; i++) { const p = lightPanel(2.4, .3, '#F2F6FF', 2.0); p.rotation.x = Math.PI / 2; p.position.set(-8 + i * 4, 4.6, 0); c.add(p); }
  c.add(new THREE.HemisphereLight('#D8E0F0', '#3A3630', .7)); const sp = new THREE.SpotLight('#F4F8FF', 60, 16, .6, .7, 1.2); sp.position.set(0, 7, 4); sp.target.position.set(0, 0, -1); sp.castShadow = true; c.add(sp, sp.target);
};

// ---------- calle coreana con puesto de galletas (años 60) ----------
AMBS.puestoG = (c, o = {}) => { c.background = new THREE.Color('#E8D4B0'); c.fog = new THREE.FogExp2('#E8D8BC', .03);
  chao(c, std('#9A8A72', { roughness: 1 })); c.add(new THREE.HemisphereLight('#FFF4E0', '#8A7A60', 1.0)); c.add(sunLight('#FFE2B0', 2.8, [-10, 14, 10], 14, 60));
  // casas bajas y escuela
  const R = rng(14); for (let i = 0; i < 8; i++) { const w = 3 + R() * 2, h = 3 + R() * 2; const x = -14 + i * 4; c.add(box(w, h, 3, std(['#C8B898', '#B8A888', '#D8C8A8'][i % 3]), x, h / 2, -7)); const tj = new THREE.Mesh(new THREE.CylinderGeometry(.01, w * .78, 1.2, 4), std('#5A6A7A')); tj.rotation.y = Math.PI / 4; tj.scale.z = .7; tj.position.set(x, h + .6, -7); c.add(tj); }
  const esc = canvasTex(1024, 200, (x) => { x.fillStyle = '#F4F0E4'; x.fillRect(0, 0, 1024, 200); x.fillStyle = '#2A3A4A'; x.font = '900 110px Inter'; x.textAlign = 'center'; x.fillText('ESCUELA', 512, 140); }); const es = new THREE.Mesh(new THREE.PlaneGeometry(3, .6), new THREE.MeshBasicMaterial({ map: esc })); es.position.set(3, 3.9, -5.45); c.add(es); c.add(box(8, 4.2, .5, std('#D8C8A8'), 3, 2.1, -5.8));
  // puesto: mesita, brasero y cazo
  const p = new THREE.Group(); p.add(box(1.4, .08, .8, std('#8E6242'), 0, .7, 0)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p.add(box(.06, .7, .06, std('#5A3A22'), a * .62, .35, b * .32));
  const br = new THREE.Mesh(new THREE.CylinderGeometry(.18, .15, .2, 16), std('#3A3A3E', { metalness: .6 })); br.position.set(-.35, .84, 0); p.add(br); const fu = glowSprite('#FF9A40', .5, .9); fu.position.set(-.35, .98, 0); p.add(fu);
  const cz = new THREE.Mesh(new THREE.CylinderGeometry(.1, .08, .05, 16), std('#C8CCD0', { metalness: .9, roughness: .3 })); cz.position.set(-.35, 1.0, 0); p.add(cz); const mg = box(.02, .02, .3, std('#5A3A22'), -.35, 1.02, .2); p.add(mg);
  for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .01, 24), std('#D8902E', { roughness: .4 })); d.position.set(.15 + (i % 2) * .2, .75, -.12 + Math.floor(i / 2) * .22); p.add(d); }
  p.position.set(0, 0, -1.2); c.add(p); const pl = new THREE.PointLight('#FF9A40', 2, 2, 1.5); pl.position.set(-.35, 1.2, -1.2); c.add(pl);
};
