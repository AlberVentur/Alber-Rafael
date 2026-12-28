// Ambientes del vídeo "¿Y si cambiaras de cuerpo con un papá violento?":
// cocina de casa (día / noche), baño con espejo, pasillo, dormitorio de los padres, oficina.
// Más piezas: vaso (entero y roto), caja de fotos, fotos viejas, mochila, llamadas perdidas.
import * as THREE from 'three';
import { OUT } from './motor/char.js';
OUT.papa = { a: '#5E5A52', b: '#4A463F', c: '#36332E', s: '#7E786C', kind: 'hoodie', cuff: '#2A2824' };
OUT.papaT = { a: '#5A6470', b: '#444C58', c: '#323842', s: '#7A8490', kind: 'suit', cuff: '#F2EFE8' };
import { AMBS, box, std, cut, glowSprite, canvasTex, rng } from './mundo.js';
import { sky, skyline } from './motor/kit.js';
import { woodFloor, tileFloor, plant, poster, lightPanel, sunLight } from './comum.js';

const ventanaT = (night) => canvasTex(256, 256, (x) => { const g = x.createLinearGradient(0, 0, 0, 256); if (night) { g.addColorStop(0, '#0A1030'); g.addColorStop(1, '#2A2A5A'); } else { g.addColorStop(0, '#8FC0E8'); g.addColorStop(1, '#F6DDB8'); } x.fillStyle = g; x.fillRect(0, 0, 256, 256); x.fillStyle = night ? '#1A1A34' : '#B8A0A8'; for (let i = 0; i < 6; i++) x.fillRect(i * 44, 170 - (i % 3) * 26, 40, 100); if (night) { x.fillStyle = '#FFE8A0'; for (let i = 0; i < 9; i++) x.fillRect(8 + (i * 29) % 240, 190 - (i % 3) * 22, 6, 8); x.fillStyle = '#F4F0E0'; x.beginPath(); x.arc(200, 50, 16, 0, 7); x.fill(); } });
const ventana = (c, x, y, z, w, h, night, ry = 0) => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: ventanaT(night), toneMapped: true })); g.add(m); const f = std('#F2EEE4'); g.add(box(w + .14, .08, .14, f, 0, h / 2, .02)); g.add(box(w + .14, .1, .22, f, 0, -h / 2, .05)); g.add(box(.08, h, .14, f, -w / 2, 0, .02)); g.add(box(.08, h, .14, f, w / 2, 0, .02)); g.add(box(.05, h, .08, f, 0, 0, .02)); g.position.set(x, y, z); g.rotation.y = ry; c.add(g); return g; };
const pared = (c, col, z = -3, w = 18, h = 5.2) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std(col, { roughness: .95 })); m.position.set(0, h / 2, z); m.receiveShadow = true; c.add(m); return m; };
// pared con hueco rectangular (para ventanas o espejo): x0..x1, y0..y1
const paredHueco = (c, col, z, x0, x1, y0, y1, w = 18, h = 5.2, mat) => { const M = mat || std(col, { roughness: .95 }); const P = (pw, ph, px, py) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), M); m.position.set(px, py, z); m.receiveShadow = true; c.add(m); };
  P(x0 + w / 2, h, (-w / 2 + x0) / 2, h / 2); P(w / 2 - x1, h, (x1 + w / 2) / 2, h / 2); P(x1 - x0, y0, (x0 + x1) / 2, y0 / 2); P(x1 - x0, h - y1, (x0 + x1) / 2, (y1 + h) / 2); };
const zocalo = (c, z = -2.97, col = '#F2EEE4') => c.add(box(18, .14, .04, std(col), 0, .07, z));
const luces = (c, night, o = {}) => { c.add(new THREE.HemisphereLight(night ? '#5A64A0' : '#DDE4F4', night ? '#2A1E1A' : '#6A5040', night ? .45 : .95));
  const s = sunLight(night ? '#8E9EE8' : '#FFE0B4', night ? .5 : 2.2, o.sun || [4, 6, 6], 9, 40); s.target.position.set(0, 0, -1); c.add(s, s.target); };
const lampara = (c, x, y, z, night, k = 1) => { const sh = new THREE.Mesh(new THREE.ConeGeometry(.36, .3, 24, 1, true), std('#E8E0CC', { side: THREE.DoubleSide, emissive: '#FFC27A', emissiveIntensity: night ? .9 : .3 })); sh.position.set(x, y, z); c.add(sh); c.add(box(.02, 5.2 - y, .02, '#222', x, y + (5.2 - y) / 2, z, false)); const g = glowSprite('#FFC07A', .9, night ? .5 : .2); g.position.set(x, y - .1, z); c.add(g); const l = new THREE.PointLight('#FFC88A', (night ? 9 : 3) * k, 7, 1.5); l.position.set(x, y - .25, z); l.castShadow = !!night; if (night) { l.shadow.mapSize.set(512, 512); } c.add(l); return l; };

// ---------- cocina ----------
const azulejoT = (a = '#F2F0EA', b = '#D8D4CA') => { const t = canvasTex(256, 256, (x) => { x.fillStyle = b; x.fillRect(0, 0, 256, 256); x.fillStyle = a; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) x.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
AMBS.cocina = (c, o = {}) => { const night = !!o.night; c.background = new THREE.Color(night ? '#0E1020' : '#E8D8C0'); c.fog = new THREE.FogExp2(night ? '#141226' : '#EAD6BC', night ? .03 : .012);
  const wall = night ? '#7A6E62' : '#E6D2B0'; paredHueco(c, wall, -3, -2.3, -.7, 2.0, 3.2);
  ventana(c, -1.5, 2.6, -3.02, 1.6, 1.2, night);
  const at = azulejoT(); at.repeat.set(16, 1.6); const tl = new THREE.Mesh(new THREE.PlaneGeometry(14, .95), new THREE.MeshStandardMaterial({ map: at, roughness: .35 })); tl.position.set(-.2, 1.45, -2.98); c.add(tl);
  c.add(tileFloor(18, 12, night ? '#8A8478' : '#D9D2C2', night ? '#6E685E' : '#B8AE9A', 10));
  const cab = std(night ? '#4A6A62' : '#5E8A7E', { roughness: .6 }); const top = std('#E8E2D6', { roughness: .3 });
  for (let x = -5.2; x <= 2.6; x += .8) { c.add(box(.78, .86, .6, cab, x, .43, -2.68)); c.add(box(.05, .05, .02, '#C8CCD4', x + .25, .75, -2.37, false)); }
  c.add(box(8.6, .06, .66, top, -1.3, .89, -2.66));
  for (const x of [-5.2, -4.4, -3.6, .1, .9, 1.7, 2.5]) c.add(box(.78, .7, .4, cab, x, 2.75, -2.78));
  // fregadero bajo la ventana
  c.add(box(.9, .04, .5, std('#B8BCC4', { metalness: .7, roughness: .25 }), -1.5, .92, -2.62)); c.add(box(.04, .3, .04, std('#C8CCD4', { metalness: .8, roughness: .2 }), -1.5, 1.07, -2.82));
  // fogones y cazo
  c.add(box(.76, .03, .56, std('#22242A', { roughness: .3 }), 1.3, .93, -2.62)); const caz = new THREE.Mesh(new THREE.CylinderGeometry(.16, .14, .16, 20), std('#C8402A', { roughness: .4 })); caz.position.set(1.2, 1.03, -2.62); caz.castShadow = true; c.add(caz);
  // nevera
  c.add(box(1.0, 2.2, .75, std('#EDEDEA', { roughness: .35 }), 3.6, 1.1, -2.6)); c.add(box(.04, .5, .04, '#B8BCC4', 3.2, 1.5, -2.21)); c.add(box(.96, .02, .02, '#C8C8C0', 3.6, 1.45, -2.22, false));
  const iman = (col, x, y) => c.add(box(.08, .08, .02, col, x, y, -2.21, false)); iman('#E8667F', 3.8, 1.8); iman('#F2C14E', 3.5, 1.95); iman('#43C4B4', 3.9, 1.65);
  // dibujo infantil en la nevera
  const di = poster(.42, .32, (x) => { x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, 168, 128); x.strokeStyle = '#2E6AD8'; x.lineWidth = 5; x.beginPath(); x.arc(50, 50, 18, 0, 7); x.moveTo(50, 68); x.lineTo(50, 105); x.stroke(); x.strokeStyle = '#E8667F'; x.beginPath(); x.arc(110, 56, 14, 0, 7); x.moveTo(110, 70); x.lineTo(110, 105); x.stroke(); x.fillStyle = '#F2C14E'; x.beginPath(); x.arc(145, 20, 14, 0, 7); x.fill(); }, '#FFFFFF'); di.position.set(3.75, 1.75, -2.2); c.add(di);
  // mesa con mantel y sillas
  const mt = std('#A87A52', { roughness: .7 }); c.add(box(2.2, .07, 1.1, mt, -.3, .78, -.1)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) c.add(box(.07, .76, .07, mt, -.3 + a * 1.0, .38, -.1 + b * .45));
  const mn = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.14), std('#E8EEF4', { roughness: .9 })); mn.rotation.x = -Math.PI / 2; mn.position.set(-.3, .82, -.1); c.add(mn);
  if (!o.vacia) { const tz = new THREE.Mesh(new THREE.CylinderGeometry(.06, .05, .11, 16), std('#F4F0E8')); tz.position.set(-.7, .88, -.2); c.add(tz); const pl = new THREE.Mesh(new THREE.CylinderGeometry(.17, .14, .03, 24), std('#F4F2EC')); pl.position.set(.2, .84, -.15); c.add(pl); }
  for (const x of [-1.1, .5]) { const g = new THREE.Group(); const sm = std('#7A5236'); g.add(box(.46, .05, .46, sm, 0, .48, 0)); g.add(box(.46, .6, .05, sm, 0, .8, -.2)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(box(.04, .48, .04, sm, a * .19, .24, b * .19)); g.position.set(x, 0, -.95); c.add(g); }
  // reloj de pared
  const rl = new THREE.Mesh(new THREE.CircleGeometry(.28, 32), std('#F4F0E8')); rl.position.set(-4.0, 3.6, -2.98); c.add(rl); c.add(box(.02, .2, .01, '#222', -4.0, 3.66, -2.96, false)); c.add(box(.14, .02, .01, '#222', -3.94, 3.6, -2.96, false));
  c.add(plant(-6.0, 0, -2.4, .9));
  // radio pequeña en la encimera
  c.add(box(.42, .24, .18, std('#C8402A', { roughness: .5 }), -3.6, 1.04, -2.62)); const rr = new THREE.Mesh(new THREE.CircleGeometry(.08, 18), std('#2A2A2A')); rr.position.set(-3.7, 1.04, -2.52); c.add(rr);
  luces(c, night, { sun: [-3, 5, -6] }); lampara(c, -.3, 2.9, -.1, night, night ? 1 : .6);
  if (!night) { const l = new THREE.PointLight('#FFE8C8', 2.5, 9, 1.4); l.position.set(0, 3, 3); c.add(l); }
  else { const l = new THREE.PointLight('#6A7AC8', 1.2, 9, 1.4); l.position.set(-1.5, 2.4, -2.2); c.add(l); } };

// ---------- baño con espejo (la "habitación reflejada" está detrás del hueco) ----------
AMBS.banoC = (c, o = {}) => { c.background = new THREE.Color('#1A1E22'); c.fog = new THREE.FogExp2('#C8D4D8', .01);
  const at = azulejoT('#CFE2E4', '#A8C0C4'); at.repeat.set(36, 10); const tm = new THREE.MeshStandardMaterial({ map: at, roughness: .3 });
  paredHueco(c, '#CFE2E4', -3, -.75, .75, 1.05, 2.75, 18, 5.2, tm);
  // marco del espejo y cristal
  const fr = std('#E8E4DA', { roughness: .4 }); c.add(box(1.66, .08, .1, fr, 0, 2.79, -2.98)); c.add(box(1.66, .08, .1, fr, 0, 1.01, -2.98)); c.add(box(.08, 1.86, .1, fr, -.79, 1.9, -2.98)); c.add(box(.08, 1.86, .1, fr, .79, 1.9, -2.98));
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.7), new THREE.MeshStandardMaterial({ color: '#BFE0F0', transparent: true, opacity: .12, roughness: .05, metalness: .6, depthWrite: false })); gl.position.set(0, 1.9, -2.99); gl.renderOrder = 3; c.add(gl);
  // habitación reflejada
  const r = new THREE.Group(); const back = new THREE.Mesh(new THREE.PlaneGeometry(6, 5.2), tm); back.position.set(0, 2.6, -6.2); r.add(back); for (const s of [-1, 1]) { const sd = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 5.2), tm); sd.position.set(s * 2.2, 2.6, -4.6); sd.rotation.y = -s * Math.PI / 2; r.add(sd); } const fl = tileFloor(6, 3.3, '#E8E8E2', '#C8CCCA', 6); fl.position.set(0, 0, -4.6); r.add(fl); const toalla = box(.5, .9, .05, std('#E8667F'), 1.5, 1.6, -6.15); r.add(toalla); c.add(r);
  const lr = new THREE.PointLight('#F4F0E4', 5, 6, 1.4); lr.position.set(0, 2.8, -4.0); c.add(lr);
  // lavabo
  c.add(box(1.4, .82, .55, std('#F2F0EA', { roughness: .4 }), 0, .41, -2.7)); const lv = new THREE.Mesh(new THREE.CylinderGeometry(.3, .24, .12, 28), std('#FFFFFF', { roughness: .2 })); lv.position.set(0, .88, -2.65); c.add(lv); c.add(box(.04, .22, .04, std('#C8CCD4', { metalness: .8, roughness: .2 }), 0, 1.0, -2.85));
  c.add(box(.06, .16, .06, std('#43C4B4'), .5, .92, -2.7)); c.add(box(.05, .2, .05, std('#F2C14E'), .62, .94, -2.72));
  c.add(tileFloor(18, 12, '#E8E8E2', '#C8CCCA', 8));
  const toa = box(.6, 1.0, .06, std('#4A86C7'), -2.2, 1.6, -2.95); c.add(toa);
  c.add(new THREE.HemisphereLight('#E8F0F4', '#6A7070', .9)); const l = new THREE.PointLight('#F8F4EA', 6, 9, 1.4); l.position.set(0, 3.4, 1.5); l.castShadow = true; c.add(l); const l2 = new THREE.PointLight('#FFF0D8', 3, 6, 1.4); l2.position.set(0, 3.0, -2.2); c.add(l2);
  const fl2 = lightPanel(1.6, .1, '#FFF4E0', 2); fl2.position.set(0, 2.95, -2.94); c.add(fl2); };

// ---------- pasillo ----------
AMBS.pasilloC = (c, o = {}) => { const night = !!o.night; c.background = new THREE.Color('#1A1612'); c.fog = new THREE.FogExp2(night ? '#1A1626' : '#D8C4A8', night ? .03 : .014);
  pared(c, night ? '#6E6458' : '#D8C6A4'); zocalo(c);
  c.add(woodFloor(18, 12, '#7A5236'));
  const alf = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.2), std('#8A3A3A', { roughness: 1 })); alf.rotation.x = -Math.PI / 2; alf.position.set(0, .005, .2); alf.receiveShadow = true; c.add(alf);
  const puerta = (x, col) => { c.add(box(1.14, 2.26, .06, std('#F2EEE4'), x, 1.13, -2.97)); c.add(box(1.0, 2.16, .06, std(col, { roughness: .6 }), x, 1.08, -2.93)); const p = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 10), std('#C8B068', { metalness: .8, roughness: .3 })); p.position.set(x + .38, 1.05, -2.88); c.add(p); };
  puerta(-3.4, '#B88A5A'); puerta(0, '#B88A5A'); puerta(3.4, '#B88A5A');
  const cua = (x, y, draw) => { const p = poster(.7, .5, draw); p.position.set(x, y, -2.95); c.add(p); };
  cua(-1.7, 2.1, (x) => { x.fillStyle = '#8FB8D8'; x.fillRect(0, 0, 280, 200); x.fillStyle = '#5A8A5A'; x.beginPath(); x.moveTo(0, 200); x.lineTo(90, 80); x.lineTo(180, 200); x.fill(); x.fillStyle = '#F2C14E'; x.beginPath(); x.arc(220, 50, 22, 0, 7); x.fill(); });
  cua(1.7, 2.1, (x) => { x.fillStyle = '#F2E6CC'; x.fillRect(0, 0, 280, 200); x.fillStyle = '#2A2A34'; for (const [px, s] of [[90, 1], [150, .8], [200, .6]]) { x.beginPath(); x.arc(px, 90, 22 * s, 0, 7); x.fill(); x.fillRect(px - 14 * s, 112, 28 * s, 60 * s); } });
  luces(c, night, { sun: [2, 6, 6] }); lampara(c, 0, 3.6, -.6, night, night ? .9 : .5);
  if (!night) { const l = new THREE.PointLight('#FFE8C8', 2.2, 9, 1.4); l.position.set(0, 3, 3); c.add(l); } };

// ---------- dormitorio de los padres ----------
AMBS.cuartoP = (c, o = {}) => { const night = !!o.night; c.background = new THREE.Color('#10121C'); c.fog = new THREE.FogExp2(night ? '#151428' : '#D4C8B8', night ? .028 : .012);
  paredHueco(c, night ? '#4A5468' : '#8A9AB0', -3, 2.4, 4.0, 1.4, 3.0); ventana(c, 3.2, 2.2, -3.02, 1.6, 1.6, night); zocalo(c);
  c.add(woodFloor(18, 12, '#6A4A32'));
  // cama doble
  c.add(box(2.4, 1.1, .12, std('#5A3A26'), .6, .8, -2.9)); c.add(box(2.4, .4, 2.3, std('#5A3A26'), .6, .2, -1.8)); c.add(box(2.3, .26, 2.2, std('#F4F0E8'), .6, .53, -1.8)); c.add(box(2.34, .14, 1.5, std('#7A8AB0', { roughness: .95 }), .6, .7, -1.45)); for (const s of [-1, 1]) c.add(box(.8, .16, .4, std('#FFFFFF'), .6 + s * .55, .74, -2.6));
  for (const s of [-1, 1]) { c.add(box(.5, .55, .45, std('#6A4A32'), .6 + s * 1.55, .28, -2.7)); const lm = new THREE.Mesh(new THREE.CylinderGeometry(.1, .15, .2, 16), std('#F4E4C4', { emissive: '#FFC27A', emissiveIntensity: night ? 1 : .2 })); lm.position.set(.6 + s * 1.55, .78, -2.7); c.add(lm); }
  const ln = new THREE.PointLight('#FFC88A', night ? 4 : 1, 4, 1.6); ln.position.set(2.15, 1.1, -2.4); c.add(ln);
  // armario (puertas abiertas con estante y caja)
  const wd = std('#7A5638', { roughness: .7 }); c.add(box(1.8, 2.6, .7, std('#3A2A1E'), -3.0, 1.3, -2.6)); c.add(box(1.6, .04, .6, wd, -3.0, 2.0, -2.55)); c.add(box(1.6, .04, .6, wd, -3.0, 1.0, -2.55));
  const pu = new THREE.Group(); pu.add(box(.86, 2.5, .05, wd, .43, 0, 0)); pu.position.set(-2.1, 1.3, -2.25); pu.rotation.y = -1.25; c.add(pu); const pu2 = new THREE.Group(); pu2.add(box(.86, 2.5, .05, wd, -.43, 0, 0)); pu2.position.set(-3.9, 1.3, -2.25); pu2.rotation.y = 1.25; c.add(pu2);
  for (let i = 0; i < 5; i++) c.add(box(.14, .6, .4, std(['#4A86C7', '#E8667F', '#5E5A52', '#F2C14E', '#43C4B4'][i]), -3.6 + i * .3, 1.4, -2.55));
  c.add(box(.9, .5, .02, std('#D8D2C4'), -3.0, 2.3, -2.25, false));
  if (!o.sinCaja) { const cj = box(.7, .36, .5, std('#B8925A', { roughness: .9 }), -3.0, 2.2, -2.55); c.add(cj); }
  luces(c, night, { sun: [6, 5, -6] }); const l = new THREE.PointLight(night ? '#FFC88A' : '#FFE8C8', night ? 3 : 2, 8, 1.4); l.position.set(-1.0, 3.0, 2.0); c.add(l); };

// ---------- oficina ----------
AMBS.oficina = (c, o = {}) => { c.background = new THREE.Color('#2A3040'); c.fog = new THREE.FogExp2('#B8C4D0', .016);
  sky(c, -40, 160, 80, [[0, '#7FA6D8'], [.6, '#C8D4E0'], [1, '#E8E0D0']]); skyline(c, -30, 160, 26, ['#8A98AC', '#7A8AA0', '#9AA6B8'], false, 7);
  // ventanal
  for (let x = -6; x <= 6; x += 2) c.add(box(.1, 5.2, .1, std('#3A4250', { metalness: .5 }), x, 2.6, -3)); c.add(box(18, .5, .2, std('#C8CCD4'), 0, .25, -3)); c.add(box(18, .12, .12, std('#3A4250'), 0, 4.2, -3));
  const cr = new THREE.Mesh(new THREE.PlaneGeometry(18, 5.2), new THREE.MeshStandardMaterial({ color: '#CFE4F4', transparent: true, opacity: .12, roughness: .05, metalness: .5, depthWrite: false })); cr.position.set(0, 2.6, -2.98); c.add(cr);
  const mo = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), std('#5A6272', { roughness: 1 })); mo.rotation.x = -Math.PI / 2; mo.receiveShadow = true; c.add(mo);
  const mesaO = (x, z) => { c.add(box(1.8, .05, .8, std('#E8E4DC', { roughness: .4 }), x, .75, z)); for (const s of [-1, 1]) c.add(box(.05, .74, .7, std('#8A8E98', { metalness: .5 }), x + s * .85, .37, z)); c.add(box(.7, .42, .04, std('#1A1C22', { roughness: .3 }), x, 1.05, z - .2)); const sc = new THREE.Mesh(new THREE.PlaneGeometry(.64, .36), new THREE.MeshBasicMaterial({ color: '#8AB4E8', toneMapped: false })); sc.position.set(x, 1.05, z - .177); c.add(sc); c.add(box(.06, .2, .06, '#2A2C34', x, .84, z - .22)); c.add(box(.5, .02, .16, '#2A2C34', x, .78, z + .1)); };
  mesaO(-3.6, -1.6); mesaO(3.6, -1.6); mesaO(-1.2, -1.9);
  for (const [x, z] of [[-3.6, -.9], [3.6, -.9]]) { const s = new THREE.Group(); s.add(box(.5, .08, .5, std('#2A2C34'), 0, .5, 0)); s.add(box(.5, .6, .08, std('#2A2C34'), 0, .85, .22)); s.add(box(.06, .46, .06, '#888', 0, .25, 0)); s.position.set(x, 0, z); c.add(s); }
  // despacho del jefe (mampara de cristal a la derecha)
  c.add(box(.06, 2.6, 2.4, std('#CFE4F4', { transparent: true, opacity: .25, roughness: .05 }), 5.4, 1.3, -1.6)); c.add(box(.1, .1, 2.4, std('#3A4250'), 5.4, 2.6, -1.6));
  c.add(plant(-5.4, 0, -2.4, 1.1)); c.add(plant(5.0, 0, -.3, .8));
  c.add(new THREE.HemisphereLight('#E4ECF8', '#5A6070', 1.0)); const s = sunLight('#FFF0D8', 2.0, [-4, 8, -10], 10, 40); s.target.position.set(0, 0, 0); c.add(s, s.target);
  for (const x of [-3, 0, 3]) { const p = lightPanel(1.6, .5, '#F4F8FF', 1.6); p.rotation.x = Math.PI / 2; p.position.set(x, 4.0, -.5); c.add(p); } const l = new THREE.PointLight('#F4F8FF', 3, 10, 1.4); l.position.set(0, 3.6, 2); c.add(l); };

// ---------- piezas ----------
export const vaso = () => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.06, .05, .15, 18), new THREE.MeshStandardMaterial({ color: '#D8ECF4', transparent: true, opacity: .55, roughness: .05, metalness: .1 })); m.castShadow = true; return m; };
export const cristales = (c, x, z, n = 9) => { const R = rng(9); const G = []; for (let i = 0; i < n; i++) { const g = new THREE.Mesh(new THREE.TetrahedronGeometry(.03 + R() * .04), new THREE.MeshStandardMaterial({ color: '#E4F4FA', transparent: true, opacity: .7, roughness: .05 })); g.position.set(x + (R() - .5) * .7, .02, z + (R() - .5) * .5); g.rotation.set(R() * 3, R() * 3, R() * 3); c.add(g); G.push(g); } return G; };
export const caja = (open = false) => { const g = new THREE.Group(); const m = std('#B8925A', { roughness: .9 }); g.add(box(.7, .34, .5, m, 0, .17, 0)); if (!open) g.add(box(.74, .06, .54, std('#A8824A'), 0, .37, 0)); else { const t = box(.74, .04, .54, std('#A8824A'), 0, 0, 0); t.position.set(0, .4, -.32); t.rotation.x = -1.2; g.add(t); for (let i = 0; i < 4; i++) { const f = box(.26, .02, .2, std(['#F4ECD8', '#E8DCC0', '#F0E4CC', '#DCD0B4'][i]), -.15 + i * .1, .3 + i * .012, (i % 2) * .06, false); f.rotation.y = i * .3; g.add(f); } } return g; };
// foto vieja: kind 'nino' (niño solo), 'abuelo' (niño + hombre enorme), 'moraton' (niño con moratón)
export const fotoT = (kind) => canvasTex(400, 480, (x) => { x.fillStyle = '#F4ECD8'; x.fillRect(0, 0, 400, 480); x.fillStyle = '#B8A888'; x.fillRect(24, 24, 352, 352); const g = x.createLinearGradient(0, 24, 0, 376); g.addColorStop(0, '#C8B898'); g.addColorStop(1, '#8A7A5E'); x.fillStyle = g; x.fillRect(28, 28, 344, 344);
  const persona = (cx, base, s, ceno) => { x.fillStyle = '#3A3026'; x.beginPath(); x.roundRect(cx - 50 * s, base - 150 * s, 100 * s, 150 * s, 24 * s); x.fill(); x.fillStyle = '#1A1612'; x.beginPath(); x.arc(cx, base - 190 * s, 50 * s, 0, 7); x.fill(); x.fillStyle = '#E8E0D0'; x.beginPath(); x.ellipse(cx - 17 * s, base - 192 * s, 8 * s, 12 * s, 0, 0, 7); x.ellipse(cx + 17 * s, base - 192 * s, 8 * s, 12 * s, 0, 0, 7); x.fill(); if (ceno) { x.strokeStyle = '#E8E0D0'; x.lineWidth = 5 * s; x.beginPath(); x.moveTo(cx - 30 * s, base - 214 * s); x.lineTo(cx - 6 * s, base - 204 * s); x.moveTo(cx + 30 * s, base - 214 * s); x.lineTo(cx + 6 * s, base - 204 * s); x.stroke(); } return cx; };
  if (kind === 'abuelo') { persona(140, 372, 1.45, true); persona(285, 372, .7); }
  else { const cx = persona(200, 372, kind === 'moraton' ? 1.0 : .85); if (kind === 'moraton') { x.fillStyle = '#5A3A6A'; x.globalAlpha = .9; x.beginPath(); x.ellipse(cx - 58, 300, 16, 22, 0, 0, 7); x.fill(); x.globalAlpha = 1; x.fillStyle = '#3A3026'; x.fillRect(cx - 74, 240, 22, 110); x.fillStyle = '#6A4A7A'; x.beginPath(); x.ellipse(cx - 63, 290, 11, 15, 0, 0, 7); x.fill(); } }
  x.fillStyle = 'rgba(120,90,40,.18)'; x.fillRect(0, 0, 400, 480); x.fillStyle = '#6A5A44'; x.font = '700 34px Caveat'; x.textAlign = 'center'; x.fillText(kind === 'abuelo' ? 'con papá' : kind === 'moraton' ? '1989' : 'yo, 7 años', 200, 435); });
export const foto = (kind, w = .5) => { const t = fotoT(kind); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 1.2), new THREE.MeshStandardMaterial({ map: t, roughness: .8, emissive: '#FFFFFF', emissiveMap: t, emissiveIntensity: .35, side: THREE.DoubleSide })); m.castShadow = true; return m; };
export const mochilaE = () => { const g = new THREE.Group(); g.add(box(.42, .5, .2, std('#2E6AD8', { roughness: .8 }), 0, 0, 0)); g.add(box(.32, .22, .06, std('#2456B8'), 0, -.08, .12)); return g; };
export const carpeta = () => box(.4, .04, .3, std('#C8402A', { roughness: .6 }), 0, 0, 0);
export const manta = () => { const g = new THREE.Group(); g.add(box(.6, .3, .4, std('#C8A06A', { roughness: 1 }), 0, 0, 0)); g.add(box(.6, .04, .4, std('#A87A4A'), 0, .06, 0, false)); return g; };
