// Ambientes del vídeo "¿Y si tu crush te invitara a cenar en Nochebuena?":
// salón de Navidad con mesa larga, terraza de noche con la ciudad, centro comercial, portal de su casa.
// Piezas: guantes rojos, mandarina con carita, "patata con lazo" (regalo mal envuelto), turrón,
// papel de regalo, tijeras, celo, platos de la cena, gorro rojo con pompón, jersey de reno.
import * as THREE from 'three';
import { OUT } from './motor/char.js';
OUT.camisa = { a: '#EEF2F8', b: '#D4DAE4', c: '#B8C0CC', s: '#FFFFFF', kind: 'blouse', cuff: '#111', pants: '#2E3648' };
OUT.reno = { a: '#B8323A', b: '#962830', c: '#781E26', s: '#D85A60', kind: 'blouse', cuff: '#111', pants: '#3a3f55' };
OUT.abrigo = { a: '#3A4A6A', b: '#2C3A56', c: '#202C44', s: '#5A6E94', kind: 'coat', cuff: '#202C44', pants: '#2E3648' };
import { AMBS, box, std, cut, glowSprite, canvasTex, rng } from './mundo.js';
import { sky, skyline } from './motor/kit.js';
import { stars } from './motor/kit2.js';
import { woodFloor, tileFloor, plant, poster, lightPanel, sunLight } from './comum.js';

const papelT = (col = '#2E7D4A', dot = '#F2C14E') => canvasTex(256, 256, (x) => { x.fillStyle = col; x.fillRect(0, 0, 256, 256); x.fillStyle = dot; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const cx = 32 + i * 64 + (j % 2) * 32, cy = 32 + j * 64; x.save(); x.translate(cx, cy); x.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 7 : 16, a = k * Math.PI / 5 - Math.PI / 2; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill(); x.restore(); } });
const paredT = (a, b) => { const t = canvasTex(256, 256, (x) => { x.fillStyle = a; x.fillRect(0, 0, 256, 256); x.fillStyle = b; for (let i = 0; i < 8; i++) x.fillRect(i * 32 + 12, 0, 8, 256); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const ventanaN = (c, x, y, z, w, h, nieve = true) => { const t = canvasTex(256, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0A1030'); gr.addColorStop(1, '#2A3060'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); const R = rng(5); g.fillStyle = '#FFFFFF'; if (nieve) for (let i = 0; i < 60; i++) { g.globalAlpha = .4 + R() * .6; g.beginPath(); g.arc(R() * 256, R() * 256, 1 + R() * 2.5, 0, 7); g.fill(); } g.globalAlpha = 1; g.fillStyle = '#F2F0FA'; g.fillRect(0, 226, 256, 30); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); c.add(m); const f = std('#F2EEE4'); c.add(box(w + .14, .08, .14, f, x, y + h / 2, z + .02)); c.add(box(w + .14, .08, .14, f, x, y - h / 2, z + .02)); c.add(box(.08, h, .14, f, x - w / 2, y, z + .02)); c.add(box(.08, h, .14, f, x + w / 2, y, z + .02)); c.add(box(.05, h, .1, f, x, y, z + .02)); };
// guirnalda de bombillas de colores (devuelve fn de parpadeo)
export const bombillas = (c, x0, x1, y, z, n = 22, sag = .25) => { const B = []; for (let i = 0; i <= n; i++) { const f = i / n; const g = glowSprite(['#FF5A5A', '#F2C14E', '#5AC8FF', '#9AFF8A', '#FFFFFF'][i % 5], .22, .9); g.position.set(x0 + (x1 - x0) * f, y - Math.sin(f * Math.PI) * sag, z); c.add(g); B.push(g); } return (u) => B.forEach((g, i) => (g.material.opacity = .55 + .45 * Math.sin(u * 3 + i * 1.7))); };

// ---------- salón de Navidad (mesa larga) ----------
export const MESA = { x: 0, z: -.7, y: .8, w: 3.8, d: 1.2 };
AMBS.salonN = (c, o = {}) => { c.background = new THREE.Color('#1A0E0A'); c.fog = new THREE.FogExp2('#2A1810', .02);
  const pt = paredT('#B8563E', '#A84A34'); pt.repeat.set(12, 1); const w = new THREE.Mesh(new THREE.PlaneGeometry(22, 5.4), std('#fff', { roughness: .95 })); w.material.map = pt; w.position.set(0, 2.7, -3.2); w.receiveShadow = true; c.add(w);
  for (const s of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(12, 5.4), std('#A84A34', { roughness: .95 })); sw.rotation.y = -s * Math.PI / 2; sw.position.set(s * 6.5, 2.7, 1); c.add(sw); }
  c.add(box(22, .9, .06, std('#6A3A26'), 0, .45, -3.15)); c.add(box(22, .06, .1, std('#E8D8B8'), 0, .92, -3.12));
  c.add(woodFloor(22, 14, '#7A4E30'));
  const al = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.2), std('#6A2A2A', { roughness: 1 })); al.rotation.x = -Math.PI / 2; al.position.set(0, .012, -.6); al.receiveShadow = true; c.add(al);
  ventanaN(c, -2.6, 2.4, -3.17, 1.4, 1.6); ventanaN(c, 2.6, 2.4, -3.17, 1.4, 1.6);
  // cuadros
  for (const [x, col] of [[-.9, '#F2E2B8'], [.9, '#CFE2E4']]) { const p = poster(.7, .55, (g) => { g.fillStyle = col; g.fillRect(0, 0, 168, 128); g.fillStyle = '#2E4F6A'; g.beginPath(); g.moveTo(10, 120); g.lineTo(70, 40); g.lineTo(120, 100); g.lineTo(150, 70); g.lineTo(168, 120); g.fill(); }, '#4A2A18'); p.position.set(x, 2.6, -3.14); c.add(p); }
  // aparador con belén pequeño y velas
  c.add(box(2.4, .9, .5, std('#5A3420'), 0, .45, -2.85)); for (const x of [-.8, .8]) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .22, 12), std('#F4EEDC')); v.position.set(x, 1.01, -2.85); c.add(v); const g = glowSprite('#FFC870', .28, .9); g.position.set(x, 1.17, -2.85); c.add(g); }
  // espumillón en la pared
  for (let i = 0; i <= 30; i++) { const f = i / 30; const g = glowSprite(i % 2 ? '#F2C14E' : '#E8344A', .14, .8); g.position.set(-5 + f * 10, 3.6 - Math.sin(f * Math.PI * 3) * .14, -3.1); c.add(g); }
  if (o.mesa !== false) { const { x, z, y, w: mw, d } = MESA; const mt = std('#5A3420', { roughness: .6 }); c.add(box(mw, .07, d, mt, x, y, z)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) c.add(box(.08, y, .08, mt, x + a * (mw / 2 - .12), y / 2, z + b * (d / 2 - .1)));
    const mn = new THREE.Mesh(new THREE.PlaneGeometry(mw + .1, d + .1), std('#C8282E', { roughness: .9 })); mn.rotation.x = -Math.PI / 2; mn.position.set(x, y + .04, z); mn.receiveShadow = true; c.add(mn);
    const cm = new THREE.Mesh(new THREE.PlaneGeometry(mw - .2, .3), std('#F2E2B8', { roughness: .9 })); cm.rotation.x = -Math.PI / 2; cm.position.set(x, y + .045, z); c.add(cm);
    for (let i = 0; i < 6; i++) { const px = x - mw / 2 + .35 + i * ((mw - .7) / 5); for (const pz of [z - d / 2 + .2, z + d / 2 - .2]) { const pl = new THREE.Mesh(new THREE.CylinderGeometry(.15, .12, .025, 24), std('#F6F2EA', { roughness: .3 })); pl.position.set(px, y + .06, pz); c.add(pl); } }
    for (const vx of [x - .5, x + .5]) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .26, 12), std('#F4EEDC')); v.position.set(vx, y + .17, z); c.add(v); const g = glowSprite('#FFC870', .32, .9); g.position.set(vx, y + .36, z); c.add(g); }
    if (o.comida !== false) comida(c, x, y + .05, z); }
  c.add(new THREE.HemisphereLight('#FFD8B0', '#3A2018', .7));
  const s = sunLight('#FFD0A0', .7, [3, 6, 5], 8, 30); s.target.position.set(0, 0, -1); c.add(s, s.target);
  const l = new THREE.PointLight('#FFB870', 5, 10, 1.3); l.position.set(0, 2.6, .4); l.castShadow = false; c.add(l);
  const lamp = new THREE.Mesh(new THREE.ConeGeometry(.5, .35, 24, 1, true), std('#E8C890', { side: THREE.DoubleSide, emissive: '#FFB870', emissiveIntensity: .9 })); lamp.position.set(0, 3.1, MESA.z); c.add(lamp); c.add(box(.02, 2.2, .02, '#222', 0, 4.3, MESA.z));
  c.userData.bomb = bombillas(c, -5.5, 5.5, 4.1, -3.05, 30, .2); };
// comida de Nochebuena sobre la mesa
const comida = (c, x, y, z) => { const fu = (r, col, px, pz, h = .06) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * .8, h, 20), std(col, { roughness: .5 })); m.position.set(px, y + h / 2 + .02, pz); m.castShadow = true; c.add(m); return m; };
  // fuente de langostinos
  fu(.26, '#F6F2EA', x - 1.2, z, .03); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; const t = new THREE.Mesh(new THREE.TorusGeometry(.05, .02, 6, 10, Math.PI * 1.3), std('#F27A4A')); t.position.set(x - 1.2 + Math.cos(a) * .15, y + .07, z + Math.sin(a) * .15); t.rotation.x = -Math.PI / 2; c.add(t); }
  // sopera
  const so = fu(.17, '#F4F0E8', x - .3, z - .05, .2); const tp = new THREE.Mesh(new THREE.SphereGeometry(.17, 16, 8, 0, 6.28, 0, Math.PI / 2), std('#F4F0E8')); tp.position.set(x - .3, y + .24, z - .05); c.add(tp);
  // cordero
  fu(.3, '#E8E2D6', x + .5, z, .03); const co = new THREE.Mesh(new THREE.SphereGeometry(.2, 16, 10), std('#8A4A2A', { roughness: .6 })); co.scale.set(1.3, .55, .9); co.position.set(x + .5, y + .13, z); co.castShadow = true; c.add(co);
  // croquetas
  fu(.22, '#F6F2EA', x + 1.3, z + .05, .03); for (let i = 0; i < 6; i++) { const k = new THREE.Mesh(new THREE.CapsuleGeometry(.035, .07, 4, 8), std('#C8823A', { roughness: .8 })); k.rotation.z = Math.PI / 2; k.rotation.y = i; k.position.set(x + 1.3 + Math.cos(i) * .1, y + .08, z + .05 + Math.sin(i) * .1); c.add(k); } };

// ---------- terraza de noche ----------
AMBS.terraza = (c, o = {}) => { c.background = new THREE.Color('#05060E'); c.fog = new THREE.FogExp2('#0A0C1C', .006);
  sky(c, -120, 500, 260, [[0, '#04050C'], [.6, '#0E1230'], [1, '#2A2450']]); stars(c, 1400, 220, 4); skyline(c, -60, 300, 40, ['#0C0E1E', '#12142A', '#181A34'], true, 9);
  // torre de la iglesia a lo lejos
  const ig = new THREE.Group(); ig.add(box(3, 14, 3, std('#2A2838', { roughness: 1 }), 0, 7, 0)); const cp = new THREE.Mesh(new THREE.ConeGeometry(2.2, 5, 4), std('#22202E')); cp.position.y = 16.5; cp.rotation.y = Math.PI / 4; ig.add(cp); const vg = glowSprite('#FFD890', 2.2, .8); vg.position.set(0, 11, 1.6); ig.add(vg); ig.position.set(14, 0, -50); c.add(ig);
  const f = tileFloor(14, 8, '#7A6E66', '#6A5E56', 8); f.position.z = -.5; c.add(f);
  // barandilla
  const rm = std('#2A2A30', { metalness: .6, roughness: .4 }); c.add(box(10, .06, .06, rm, 0, 1.05, -2.0)); c.add(box(10, .05, .05, rm, 0, .1, -2.0)); for (let i = 0; i <= 40; i++) c.add(box(.025, 1.0, .025, rm, -5 + i * .25, .55, -2.0));
  // pared de la casa detrás de la cámara a los lados + puerta acristalada con luz cálida a la izquierda
  c.add(box(.3, 4, 6, std('#8A6A5A'), -4.6, 2, .5)); const pu = lightPanel(.1, 2.2, '#FFB870', .8); pu.position.set(-4.44, 1.1, .2); pu.rotation.y = Math.PI / 2; pu.scale.set(14, 1, 1); c.add(pu); const pl = new THREE.PointLight('#FFB870', 4, 7, 1.4); pl.position.set(-3.8, 1.6, .2); c.add(pl);
  for (const x of [-3.4, 3.6]) c.add(plant(x, 0, -1.6, .9));
  c.userData.bomb = bombillas(c, -4.4, 4.4, 2.7, -1.9, 24, .35);
  c.add(new THREE.HemisphereLight('#6A78C8', '#1A1420', .5)); const s = sunLight('#9AAAF0', .55, [-5, 9, 6], 9, 40); s.target.position.set(0, 0, -1); c.add(s, s.target); };

// ---------- centro comercial ----------
const tiendaT = (txt, bg, fg) => canvasTex(768, 160, (x) => { x.fillStyle = bg; x.fillRect(0, 0, 768, 160); x.fillStyle = fg; x.font = '900 92px Fraunces'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 384, 86); });
AMBS.centroC = (c, o = {}) => { c.background = new THREE.Color('#1A1620'); c.fog = new THREE.FogExp2('#2A2430', .025);
  const fl = tileFloor(30, 16, '#E8E2D8', '#D4CCC0', 12); c.add(fl); fl.traverse?.((m) => { if (m.material) { m.material.roughness = .15; m.material.metalness = .1; } });
  c.add(box(30, 6, .3, std('#E8E0D4', { roughness: .8 }), 0, 3, -4.2));
  const T = [['PERFUMES', '#2A2A34', '#F2C14E', '#F6E8D0'], ['ELECTRÓNICA', '#2E6AD8', '#FFFFFF', '#D0E4FF'], ['JUGUETES', '#E8463A', '#FFFFFF', '#FFE0D0'], ['MODA', '#6A3AB8', '#FFFFFF', '#EEDCFF'], ['JOYERÍA', '#1A1A24', '#E8D08A', '#FFF4D8']];
  T.forEach(([t, bg, fg, glass], i) => { const x = -8 + i * 4; const ld = lightPanel(3.4, 2.4, glass, .9); ld.position.set(x, 1.5, -4.03); c.add(ld); c.add(box(3.6, .12, .2, std('#C8C0B4'), x, 2.75, -4.0)); c.add(box(.12, 2.8, .2, std('#C8C0B4'), x - 1.8, 1.4, -4.0)); const s = cut(tiendaT(t, bg, fg), 3.0, .62); s.position.set(x, 3.3, -4.0); s.castShadow = false; c.add(s);
    for (let k = 0; k < 3; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(.4, .5 + k * .1, .3), std(['#E8667F', '#F2C14E', '#43C4B4'][k])); p.position.set(x - .8 + k * .8, .4, -3.7); p.castShadow = true; c.add(p); } });
  // columnas
  for (const x of [-6, 6]) c.add(box(.6, 6, .6, std('#F2EEE6'), x, 3, -1.5));
  for (let i = 0; i < 3; i++) bombillas(c, -9, 9, 4.6 - i * .05, -3.4 + i * 1.6, 34, .5);
  c.add(new THREE.HemisphereLight('#FFF0E0', '#6A5A50', 1.0)); const s = sunLight('#FFF4E8', 1.2, [2, 8, 6], 10, 40); s.target.position.set(0, 0, -1); c.add(s, s.target); };

// ---------- portal de su casa (de noche) ----------
AMBS.portalN = (c, o = {}) => { c.background = new THREE.Color('#06070E'); c.fog = new THREE.FogExp2('#0A0C18', .04);
  c.add(tileFloor(14, 10, '#5A5450', '#4A4440', 8));
  const fm = std('#C8B49A', { roughness: 1 }); c.add(box(5.6, 5, .3, fm, -3.6, 2.5, -2.2)); c.add(box(5.6, 5, .3, fm, 3.6, 2.5, -2.2)); c.add(box(1.6, 2.6, .3, fm, 0, 3.7, -2.2));
  const fondo = lightPanel(1.6, 2.4, '#FFB870', o.abierta === false ? .05 : .9); fondo.position.set(0, 1.2, -3.0); c.add(fondo);
  const piv = new THREE.Group(); piv.position.set(-.78, 0, -2.1); const hoja = box(1.56, 2.4, .08, std('#7A2A22', { roughness: .5 }), .78, 1.2, 0); piv.add(hoja); piv.add(box(.05, .05, .08, std('#E8C870', { metalness: .8 }), 1.4, 1.15, .06)); c.add(piv); c.userData.puerta = piv;
  // corona de Navidad en la puerta
  const co = new THREE.Mesh(new THREE.TorusGeometry(.22, .07, 10, 24), std('#2E7D4A', { roughness: .8 })); co.position.set(.78, 1.8, .07); piv.add(co); const lz = new THREE.Mesh(new THREE.SphereGeometry(.06, 10, 8), std('#C8282E')); lz.position.set(.78, 1.6, .12); piv.add(lz);
  const fu = new THREE.PointLight('#FFB870', 0, 6, 1.4); fu.position.set(0, 1.4, -1.5); c.add(fu); c.userData.luzDentro = fu;
  c.add(box(1.1, .03, .6, std('#8A6A3A', { roughness: 1 }), 0, .015, -1.6));
  const ap = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 10), std('#FFE8B0', { emissive: '#FFD890', emissiveIntensity: 1 })); ap.position.set(1.2, 2.7, -2.0); c.add(ap); const gl = glowSprite('#FFD890', .9, .8); gl.position.copy(ap.position); c.add(gl); const al = new THREE.PointLight('#FFD8A0', 3, 6, 1.4); al.position.set(1.0, 2.6, -1.4); c.add(al);
  c.add(plant(-1.6, 0, -1.7, .7));
  c.add(new THREE.HemisphereLight('#5A64A0', '#2A1E1A', .45)); const s = sunLight('#8E9EE8', .4, [4, 7, 6], 8, 30); s.target.position.set(0, 0, -1); c.add(s, s.target); };

// ---------- piezas ----------
export const guantes = (s = 1) => { const g = new THREE.Group(); const m = std('#C8282E', { roughness: .9 }); for (const sx of [-1, 1]) { const p = new THREE.Group(); p.add(box(.14, .2, .05, m, 0, 0, 0)); const d = box(.05, .09, .045, m, .06 * sx, -.02, 0); d.rotation.z = -sx * .6; p.add(d); p.add(box(.15, .05, .06, std('#F4EEDC'), 0, -.11, 0)); const hole = box(.025, .025, .01, std('#F2C8A8'), -.03 * sx, .09, .03); p.add(hole); p.position.x = sx * .1; p.rotation.z = sx * .15; g.add(p); } g.scale.setScalar(s); g.traverse((q) => (q.castShadow = true)); return g; };
export const mandarina = (cara = true, s = 1) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 18, 12), std('#F2882A', { roughness: .7 })); m.scale.y = .88; g.add(m); const h = box(.05, .015, .02, std('#3E8A52'), .02, .085, 0); h.rotation.z = .5; g.add(h);
  if (cara) { const t = canvasTex(128, 128, (x) => { x.clearRect(0, 0, 128, 128); x.strokeStyle = '#1A1A24'; x.fillStyle = '#1A1A24'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.arc(44, 52, 8, 0, 7); x.arc(84, 52, 8, 0, 7); x.fill(); x.beginPath(); x.arc(64, 70, 24, .2, Math.PI - .2); x.stroke(); }); const f = new THREE.Mesh(new THREE.PlaneGeometry(.12, .12), new THREE.MeshBasicMaterial({ map: t, transparent: true })); f.position.z = .092; g.add(f); }
  g.scale.setScalar(s); g.traverse((q) => (q.castShadow = true)); return g; };
// regalo mal envuelto: bulto con papel arrugado, mucho celo y lazo torcido
export const patata = (s = 1) => { const g = new THREE.Group(); const geo = new THREE.SphereGeometry(.2, 14, 10); const pos = geo.attributes.position; const R = rng(7); for (let i = 0; i < pos.count; i++) { const k = .82 + R() * .32; pos.setXYZ(i, pos.getX(i) * k * 1.35, pos.getY(i) * k * .8, pos.getZ(i) * k); } geo.computeVertexNormals(); const t = papelT(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1); const m = new THREE.Mesh(geo, std('#fff', { roughness: .6 })); m.material.map = t; g.add(m);
  for (let i = 0; i < 7; i++) { const c = box(.3, .03, .005, std('#E8F0F4', { roughness: .1, transparent: true, opacity: .7 }), 0, 0, 0); const a = R() * 6.28, b = R() * 1.2 - .6; c.position.set(Math.cos(a) * .2, b * .12, Math.sin(a) * .16); c.rotation.set(R(), a, R() * .6); g.add(c); }
  const lm = std('#E8344A', { roughness: .5 }); for (const r of [-.7, .5]) { const l = new THREE.Mesh(new THREE.TorusGeometry(.06, .018, 8, 14), lm); l.position.set(.06, .17, 0); l.rotation.set(.3, r, .4); g.add(l); }
  g.scale.setScalar(s); g.traverse((q) => (q.castShadow = true)); return g; };
export const paquetito = (s = 1) => { const g = patata(.45 * s); return g; };
export const turron = (s = 1) => { const g = new THREE.Group(); g.add(box(.36, .08, .14, std('#E8D8A8', { roughness: .5 }), 0, 0, 0)); const t = canvasTex(256, 64, (x) => { x.fillStyle = '#B8282E'; x.fillRect(0, 0, 256, 64); x.fillStyle = '#F2C14E'; x.font = '900 40px Fraunces'; x.textAlign = 'center'; x.fillText('TURRÓN', 128, 46); }); const f = new THREE.Mesh(new THREE.PlaneGeometry(.34, .07), new THREE.MeshBasicMaterial({ map: t })); f.position.z = .071; g.add(f); g.scale.setScalar(s); g.traverse((q) => (q.castShadow = true)); return g; };
export const papelRegalo = (w = 1.0, d = .7) => { const t = papelT(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), std('#fff', { roughness: .7 })); m.material.map = t; m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m; };
export const tijeras = () => { const g = new THREE.Group(); const m = std('#B8BCC4', { metalness: .8, roughness: .2 }); for (const r of [-.25, .25]) { const b = box(.22, .015, .02, m, .1, 0, 0); const p = new THREE.Group(); p.add(b); const a = new THREE.Mesh(new THREE.TorusGeometry(.035, .012, 6, 14), std('#E8463A')); a.position.x = -.04; a.rotation.x = Math.PI / 2; p.add(a); p.rotation.y = r; g.add(p); } g.traverse((q) => (q.castShadow = true)); return g; };
export const celo = () => { const g = new THREE.Group(); const r = new THREE.Mesh(new THREE.TorusGeometry(.05, .02, 8, 20), std('#E8F0F4', { roughness: .1, transparent: true, opacity: .8 })); r.rotation.x = Math.PI / 2; g.add(r); g.traverse((q) => (q.castShadow = true)); return g; };
// gorro rojo con pompón (recorte 2D pegado a la cabeza)
const gorroT = () => canvasTex(256, 220, (x) => { x.clearRect(0, 0, 256, 220); x.fillStyle = '#C8282E'; x.strokeStyle = '#1A1A24'; x.lineWidth = 6; x.beginPath(); x.moveTo(24, 170); x.quadraticCurveTo(30, 40, 128, 40); x.quadraticCurveTo(226, 40, 232, 170); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#F4EEDC'; x.beginPath(); x.roundRect(14, 150, 228, 52, 22); x.fill(); x.stroke(); x.beginPath(); x.arc(128, 36, 30, 0, 7); x.fill(); x.stroke(); x.strokeStyle = '#A81E24'; x.lineWidth = 5; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(60 + i * 34, 70); x.lineTo(56 + i * 36, 150); x.stroke(); } });
let _gT = null;
export const gorroR = (k) => { if (k.gorroR) return; _gT = _gT || gorroT(); const m = cut(_gT, .62, .53); m.position.set(0, .4, .02); m.castShadow = false; k.head.add(m); k.gorroR = m; };
// jersey con un reno enorme
const renoT = () => canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.strokeStyle = '#6A4224'; x.lineWidth = 12; x.lineCap = 'round'; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(128 + s * 30, 90); x.lineTo(128 + s * 60, 30); x.moveTo(128 + s * 48, 55); x.lineTo(128 + s * 85, 50); x.moveTo(128 + s * 55, 42); x.lineTo(128 + s * 52, 12); x.stroke(); } x.fillStyle = '#A86A3A'; x.beginPath(); x.ellipse(128, 140, 58, 70, 0, 0, 7); x.fill(); x.fillStyle = '#1A1A24'; x.beginPath(); x.arc(104, 120, 9, 0, 7); x.arc(152, 120, 9, 0, 7); x.fill(); x.fillStyle = '#FF2A2A'; x.beginPath(); x.arc(128, 190, 22, 0, 7); x.fill(); x.fillStyle = '#FFFFFF'; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(16 + i * 32, 246, 6, 0, 7); x.fill(); } });
let _rT = null;
export const renoOn = (k) => { if (k.reno) return; _rT = _rT || renoT(); const m = cut(_rT, .42, .42); m.position.set(0, -.36, .012); m.castShadow = false; k.torso.add(m); k.reno = m; };
