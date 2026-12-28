// Ambientes del vídeo "¿Y si tú y tu crush estuvierais solos en una isla? Día 2":
// estación meteorológica abandonada en la selva (fuera y dentro), radio, lata, diario,
// mapa, letra V de troncos en la arena, montones de leña y barco con las luces apagadas.
import * as THREE from 'three';
import { OUT } from './motor/char.js';
OUT.hugo = { a: '#3A5BA8', b: '#2C4A8C', c: '#1F3768', s: '#7A98D8', kind: 'hoodie', cuff: '#F4F4EE' };
import { AMBS, box, std, cut, glowSprite, canvasTex, beam, rng } from './mundo.js';
import { tree } from './motor/kit.js';
import { stars } from './motor/kit2.js';
import { sunLight } from './comum.js';
import { palmera, helecho, hojaGrande, roca } from './amb8.js';

const addTick = (c, fn) => { const prev = c.userData.tick; c.userData.tick = prev ? (u, t, cam) => { prev(u, t, cam); fn(u, t, cam); } : fn; };
const TX = {};
const tx = (k, w, h, f) => TX[k] || (TX[k] = canvasTex(w, h, f));

// ---------- texturas ----------
const cementoT = () => tx('cem', 512, 512, (x) => { x.fillStyle = '#A8A69A'; x.fillRect(0, 0, 512, 512); const R = rng(3); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${60 + R() * 60},${60 + R() * 50},${40 + R() * 40},${R() * .12})`; x.fillRect(R() * 512, R() * 512, 2 + R() * 6, 2 + R() * 6); }
  for (let i = 0; i < 14; i++) { const gx = R() * 512; const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, 'rgba(60,70,50,.35)'); g.addColorStop(1, 'rgba(60,70,50,0)'); x.fillStyle = g; x.fillRect(gx, 0, 6 + R() * 18, 160 + R() * 300); }
  x.fillStyle = 'rgba(70,90,50,.35)'; for (let i = 0; i < 40; i++) { x.beginPath(); x.ellipse(R() * 512, 470 + R() * 42, 20 + R() * 40, 10 + R() * 20, 0, 0, 7); x.fill(); } });
const cartelT = () => tx('cart', 640, 200, (x) => { x.fillStyle = '#D8D4C4'; x.fillRect(0, 0, 640, 200); x.strokeStyle = '#5A5A50'; x.lineWidth = 8; x.strokeRect(6, 6, 628, 188); x.fillStyle = '#3A4A6A'; x.font = '800 44px Inter'; x.textAlign = 'center'; x.fillText('ESTACIÓN', 320, 82); x.fillText('METEOROLÓGICA', 320, 140);
  const R = rng(8); for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(216,212,196,${.5 + R() * .5})`; x.fillRect(R() * 640, R() * 200, 4 + R() * 16, 3 + R() * 10); } x.fillStyle = 'rgba(120,70,30,.4)'; for (let i = 0; i < 12; i++) { x.beginPath(); x.ellipse(R() * 640, R() * 200, 10 + R() * 30, 6 + R() * 14, 0, 0, 7); x.fill(); } });
const placaT = () => tx('placa', 256, 256, (x) => { x.fillStyle = '#1A2A4A'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#8AA0C8'; x.lineWidth = 3; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke(); }
  const R = rng(5); for (let i = 0; i < 18; i++) { x.fillStyle = ['#3A6A2A', '#5A8A3A', '#6A5A2A'][i % 3]; x.save(); x.translate(R() * 256, R() * 256); x.rotate(R() * 6); x.beginPath(); x.ellipse(0, 0, 22, 9, 0, 0, 7); x.fill(); x.restore(); } });
const mapaT = () => tx('mapa', 640, 480, (x) => { x.fillStyle = '#E8DEC0'; x.fillRect(0, 0, 640, 480); x.fillStyle = '#7AB0C8'; x.fillRect(20, 20, 600, 440); x.fillStyle = '#C8B878'; x.beginPath(); x.moveTo(170, 240); x.bezierCurveTo(160, 120, 300, 80, 420, 130); x.bezierCurveTo(520, 170, 500, 330, 400, 360); x.bezierCurveTo(300, 400, 180, 360, 170, 240); x.fill();
  x.fillStyle = '#5A8A4A'; x.beginPath(); x.ellipse(330, 240, 120, 80, .2, 0, 7); x.fill(); x.strokeStyle = 'rgba(40,60,80,.35)'; x.lineWidth = 2; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(20 + i * 100, 20); x.lineTo(20 + i * 100, 460); x.stroke(); x.beginPath(); x.moveTo(20, 20 + i * 75); x.lineTo(620, 20 + i * 75); x.stroke(); }
  x.fillStyle = '#C8402A'; x.beginPath(); x.arc(345, 225, 10, 0, 7); x.fill(); x.fillStyle = '#2A2A34'; x.font = '700 26px "IBM Plex Mono"'; x.fillText('LAT ··°··\'', 40, 445); x.fillText('LON ···°··\'', 360, 445); x.fillStyle = 'rgba(120,90,40,.25)'; const R = rng(4); for (let i = 0; i < 10; i++) { x.beginPath(); x.ellipse(R() * 640, R() * 480, 20 + R() * 50, 10 + R() * 30, 0, 0, 7); x.fill(); } });
const radioT = () => tx('radio', 512, 300, (x) => { x.fillStyle = '#4A5040'; x.fillRect(0, 0, 512, 300); x.fillStyle = '#2A2E26'; x.fillRect(20, 20, 300, 120); x.fillStyle = '#E8C87A'; x.fillRect(30, 30, 280, 100); x.strokeStyle = '#3A2A1A'; x.lineWidth = 2; for (let i = 0; i < 28; i++) { x.beginPath(); x.moveTo(40 + i * 10, 110); x.lineTo(40 + i * 10, i % 5 ? 120 : 100); x.stroke(); }
  x.fillStyle = '#C8402A'; x.fillRect(180, 34, 4, 92); x.fillStyle = '#2A2E26'; x.font = '700 20px "IBM Plex Mono"'; x.fillText('MHz', 40, 60); for (const [cx, cy, r] of [[400, 80, 50], [120, 220, 40], [240, 220, 30], [350, 220, 30], [450, 220, 30]]) { x.fillStyle = '#1A1C18'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = '#6A6E60'; x.beginPath(); x.arc(cx, cy, r * .7, 0, 7); x.fill(); x.fillStyle = '#E8E4D8'; x.fillRect(cx - 2, cy - r * .7, 4, r * .4); } });
const diarioT = () => tx('diario', 640, 420, (x) => { x.fillStyle = '#F4EAD0'; x.fillRect(0, 0, 640, 420); x.fillStyle = '#C8B890'; x.fillRect(316, 0, 8, 420); x.strokeStyle = 'rgba(80,110,160,.35)'; x.lineWidth = 2; for (let y = 50; y < 420; y += 30) { x.beginPath(); x.moveTo(20, y); x.lineTo(300, y); x.stroke(); x.beginPath(); x.moveTo(340, y); x.lineTo(620, y); x.stroke(); }
  x.fillStyle = '#3A3A5A'; x.font = '700 22px Caveat'; const L = ['14/03 viento NE 12 nudos', 'presión 1012 hPa', 'lluvia 4 mm', '15/03 viento E 8 nudos', 'presión 1010', 'despejado']; L.forEach((l, i) => x.fillText(l, 30, 44 + i * 30)); });
const barcoT = () => tx('barco', 1024, 300, (x) => { x.clearRect(0, 0, 1024, 300); x.fillStyle = '#05070C'; x.beginPath(); x.moveTo(60, 200); x.lineTo(960, 200); x.lineTo(900, 280); x.lineTo(130, 280); x.closePath(); x.fill(); x.fillRect(500, 120, 260, 82); x.fillRect(560, 60, 120, 62); x.fillRect(610, 10, 10, 52); x.fillRect(300, 150, 120, 52); });

// ---------- objetos ----------
export function radio() { const g = new THREE.Group(); const m = std('#4A5040', { roughness: .6, metalness: .3 }); g.add(box(.62, .36, .32, m, 0, .18, 0)); const f = new THREE.Mesh(new THREE.PlaneGeometry(.6, .35), new THREE.MeshStandardMaterial({ map: radioT(), roughness: .5, emissive: '#FFFFFF', emissiveMap: radioT(), emissiveIntensity: .12 })); f.position.set(0, .18, .162); g.add(f);
  const led = new THREE.Mesh(new THREE.SphereGeometry(.018, 10, 8), new THREE.MeshBasicMaterial({ color: '#FF3020' })); led.position.set(.26, .32, .165); g.add(led); const lg = glowSprite('#FF3020', .18, 0); lg.position.copy(led.position); lg.position.z += .01; g.add(lg);
  const mic = new THREE.Group(); mic.add(box(.07, .12, .05, std('#1A1A1C'), 0, 0, 0)); mic.add(box(.03, .02, .03, std('#3A3A3C'), 0, -.08, 0)); mic.position.set(-.45, .06, .12); mic.rotation.z = 1.2; g.add(mic);
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .6, 6), std('#C8CCD4', { metalness: .8, roughness: .3 })); ant.position.set(.25, .66, -.1); ant.rotation.z = -.25; g.add(ant);
  g.userData.led = (k) => { led.material.color.set(k > .5 ? '#FF3020' : '#3A1010'); lg.material.opacity = k * .9; }; g.userData.mic = mic; g.userData.led(1); return g; }
export function lata(lleno = .5) { const g = new THREE.Group(); const c0 = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .11, 18, 1, true), std('#B8BCC4', { metalness: .8, roughness: .35, side: THREE.DoubleSide })); c0.position.y = .055; g.add(c0); const et = new THREE.Mesh(new THREE.CylinderGeometry(.061, .061, .07, 18, 1, true), std('#C8402A', { roughness: .6 })); et.position.y = .055; g.add(et);
  const fondo = new THREE.Mesh(new THREE.CircleGeometry(.058, 18), std('#8A5A2A')); fondo.rotation.x = -Math.PI / 2; fondo.position.y = .02 + lleno * .07; g.add(fondo); const tapa = new THREE.Mesh(new THREE.CircleGeometry(.06, 18), std('#C8CCD4', { metalness: .8, roughness: .3, side: THREE.DoubleSide })); tapa.position.set(.05, .14, 0); tapa.rotation.set(-.4, 0, -1.2); g.add(tapa);
  const cu = new THREE.Group(); cu.add(box(.012, .17, .006, std('#D8DCE4', { metalness: .9, roughness: .2 }), 0, .085, 0)); cu.add(new THREE.Mesh(new THREE.SphereGeometry(.022, 10, 6), std('#D8DCE4', { metalness: .9, roughness: .2 }))); cu.children[1].scale.set(1, .4, 1.4); cu.position.set(-.01, .04, 0); cu.rotation.z = .35; g.add(cu); g.castShadow = true; return g; }
export function diario(abierto = false) { const g = new THREE.Group(); if (!abierto) { g.add(box(.3, .05, .4, std('#5A3A22', { roughness: .8 }), 0, .025, 0)); g.add(box(.29, .04, .39, std('#F4EAD0'), .006, .025, 0)); return g; }
  g.add(box(.62, .02, .42, std('#5A3A22'), 0, .01, 0)); const p = new THREE.Mesh(new THREE.PlaneGeometry(.6, .4), new THREE.MeshStandardMaterial({ map: diarioT(), roughness: .9, emissive: '#FFFFFF', emissiveMap: diarioT(), emissiveIntensity: .25 })); p.rotation.x = -Math.PI / 2; p.position.y = .022; g.add(p); return g; }
export function barcoOscuro(w = 14) { const m = cut(barcoT(), w, w * 300 / 1024); m.renderOrder = 1; m.castShadow = false; return m; }
// V de troncos y piedras en la arena (vista desde arriba se lee "V")
export function letraV(c, x, z, s = 1) { const g = new THREE.Group(); const w = std('#7A5A3A', { roughness: 1 }); for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(.11 * s, .13 * s, 1.5 * s, 8), w); t.rotation.z = Math.PI / 2; t.rotation.y = sx * .45; const d = (i + .5) * 1.35 * s; t.position.set(sx * Math.sin(.45) * d, .12 * s, -Math.cos(.45) * d); t.castShadow = true; g.add(t); }
  for (let i = 0; i < 10; i++) { const sx = i % 2 ? 1 : -1; const d = .4 + (i >> 1) * .9; const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.1 * s, 0), std('#8A8278', { flatShading: true })); r.position.set(sx * (Math.sin(.45) * d + .25), .06, -Math.cos(.45) * d + .1); g.add(r); } g.position.set(x, 0, z); c.add(g); return g; }
// montón de leña (tipi)
export function lena(c, x, z, s = 1) { const g = new THREE.Group(); const w = std('#6A4A2E', { roughness: 1 }); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const p = new THREE.Mesh(new THREE.CylinderGeometry(.025 * s, .035 * s, 1.1 * s, 6), w); p.position.set(Math.cos(a) * .22 * s, .48 * s, Math.sin(a) * .22 * s); p.rotation.set(Math.sin(a) * .4, 0, -Math.cos(a) * .4); p.castShadow = true; g.add(p); }
  const hv = std('#4A8A3A', { roughness: 1 }); for (let i = 0; i < 4; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(.14 * s, 8, 6), hv); h.scale.set(1.3, .5, 1); h.position.set((i - 1.5) * .12 * s, .1 * s, .2 * s); g.add(h); } g.position.set(x, 0, z); c.add(g); return g; }

// ---------- selva sin árboles en la zona del edificio ----------
const selvaLimpia = (c, o, libre) => { const night = !!o.night; c.background = new THREE.Color(night ? '#04080A' : '#2A4A32'); c.fog = new THREE.FogExp2(night ? '#06100C' : '#5A7A58', night ? .045 : .03);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), std(night ? '#141E14' : '#3A4A2A', { roughness: 1 })); s.rotation.x = -Math.PI / 2; s.receiveShadow = true; c.add(s); const R = rng(o.seed || 61);
  const PAL = night ? ['#0A160E', '#0E1C12', '#122416', '#16301C'] : ['#1E3E22', '#2A5A2C', '#3A7A38', '#7AA84A'];
  const ok = (x, z) => !(x > libre[0] && x < libre[1] && z > libre[2] && z < libre[3]);
  for (let i = 0; i < 46; i++) { const x = (R() - .5) * 34, z = -2 - R() * 24; if (ok(x, z)) tree(c, x, z, 1.2 + R() * 1.1, PAL, i); }
  for (let i = 0; i < 5; i++) { const x = (i % 2 ? 1 : -1) * (6 + R() * 5), z = -4 - R() * 7; palmera(c, x, z, 5.5 + R() * 2, .2, i + 9, { night, cocos: 2 }); }
  for (let i = 0; i < 26; i++) { const x = (i % 2 ? 1 : -1) * (2.2 + R() * 7), z = -1 - R() * 9; if (ok(x, z)) helecho(c, x, z, .7 + R() * .7, night ? '#0E2412' : ['#2E6A30', '#3A7A34', '#25582A'][i % 3]); }
  for (let i = 0; i < 8; i++) { const s0 = .8 + R() * .9; hojaGrande(c, (i % 2 ? 1 : -1) * (3.2 + R() * 2.4), s0 * .6, 1.6 + R() * 2.2, s0, (i % 2 ? -1 : 1) * (.2 + R() * .5), night ? '#0E2412' : undefined); }
  if (night) stars(c, 600, 200, 3); else for (let i = 0; i < 5; i++) { const b = beam(1.4, 14, '#FFF0C0', .14); b.position.set(-6 + i * 3, 4.5, -2 - (i % 3) * 2); b.rotation.set(0, 0, .35); c.add(b); }
  c.add(new THREE.HemisphereLight(night ? '#3A4A6A' : '#D8F0C8', night ? '#0A0A10' : '#2A3A20', night ? .4 : .95)); c.add(sunLight(night ? '#8A9AE8' : '#FFE8B0', night ? .35 : 2.3, [-6, 16, 6], 14, 50)); };

// ---------- estación por fuera ----------
// o.night, o.puerta (0 cerrada … 1 abierta), luz roja que parpadea en c.userData.luz(k) (k = -1: parpadeo automático)
AMBS.estacion = (c, o = {}) => { const night = !!o.night; selvaLimpia(c, o, [-4.2, 4.2, -7.5, -1]);
  const ce = new THREE.MeshStandardMaterial({ map: cementoT(), roughness: .95, color: night ? '#8A8A90' : '#FFFFFF' }); const Z = -4.2;
  const ed = box(5, 2.7, 3.2, ce, 0, 1.35, Z); ed.castShadow = ed.receiveShadow = true; c.add(ed); c.add(box(5.3, .14, 3.5, std('#7A786E', { roughness: 1 }), 0, 2.77, Z));
  c.add(box(1.0, 1.95, .08, std('#4A3A2A', { roughness: .8 }), 0, .98, Z + 1.61)); const pu = new THREE.Group(); pu.add(box(.96, 1.9, .06, std('#6A7A6A', { roughness: .7, metalness: .2 }), .48, .95, 0)); pu.add(box(.06, .06, .06, std('#C8B060', { metalness: .7 }), .85, .95, .05)); pu.position.set(-.48, 0, Z + 1.66); c.add(pu);
  for (const sx of [-1, 1]) { c.add(box(.9, .7, .06, std('#1A2028', { roughness: .1, metalness: .4 }), sx * 1.6, 1.6, Z + 1.62)); c.add(box(1.0, .08, .1, std('#7A786E'), sx * 1.6, 1.22, Z + 1.64)); }
  const ca = cut(cartelT(), 1.2, .375); ca.position.set(1.6, 2.2, Z + 1.66); ca.castShadow = false; c.add(ca);
  const rust = std('#7A4A2A', { roughness: .8, metalness: .4 }); for (const [x, h] of [[-1.6, 3.4], [-1.2, 2.6]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, h, 6), rust); m.position.set(x, 2.84 + h / 2, Z - .4); c.add(m); for (let i = 1; i < 4; i++) c.add(box(.7 - i * .12, .03, .03, rust, x, 2.84 + h * i / 4, Z - .4)); }
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.1), new THREE.MeshStandardMaterial({ map: placaT(), roughness: .3, metalness: .5 })); pl.position.set(1.2, 3.25, Z - .2); pl.rotation.x = -.9; c.add(pl); c.add(box(.05, .6, .05, std('#5A5A5A', { metalness: .6 }), 1.2, 3.0, Z - .5));
  for (let i = 0; i < 6; i++) { const h = cut(canvasTex(128, 64, (x) => { x.clearRect(0, 0, 128, 64); x.fillStyle = '#3A6A2A'; x.beginPath(); x.ellipse(64, 32, 58, 22, 0, 0, 7); x.fill(); }), .5, .25); h.position.set(-2.4 + i * .95, 2.3 + (i % 2) * .4, Z + 1.66); h.rotation.z = (i - 3) * .3; c.add(h); }
  const lz = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), new THREE.MeshBasicMaterial({ color: '#FF2A1A' })); lz.position.set(0, 2.1, Z + 1.7); c.add(lz); const lg = glowSprite('#FF2A1A', 1.0, 0); lg.position.set(0, 2.1, Z + 1.75); lg.material.fog = false; c.add(lg); const pl2 = new THREE.PointLight('#FF2A1A', 0, 5, 1.6); pl2.position.set(0, 2.1, Z + 2.0); c.add(pl2);
  let man = -1; c.userData.luz = (k) => { man = k; }; c.userData.puerta = (k) => { pu.rotation.y = -k * 1.4; }; c.userData.puerta(o.puerta || 0);
  addTick(c, (u) => { const k = man >= 0 ? man : (Math.sin(u * 3.2) > .2 ? 1 : 0); lz.material.color.set(k > .5 ? '#FF2A1A' : '#3A0A08'); lg.material.opacity = k * (night ? .95 : .7); pl2.intensity = k * (night ? 2.2 : .8); });
  for (let i = 0; i < 5; i++) roca(c, (i % 2 ? 1 : -1) * (2.8 + i * .2), Z + 2 + i * .1, .18 + (i % 3) * .08, '#6A6A60', i + 30); };

// ---------- estación por dentro ----------
// o.night (luz de luna por la ventana), c.userData.radio (objeto radio), c.userData.lata, c.userData.diario
AMBS.estacionIn = (c, o = {}) => { const night = !!o.night; c.background = new THREE.Color(night ? '#06080E' : '#2A2C28'); c.fog = new THREE.FogExp2(night ? '#0A0E18' : '#3A3A34', .05);
  const ce = new THREE.MeshStandardMaterial({ map: cementoT(), roughness: .95, color: night ? '#6A6E7A' : '#D8D4C8' });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(8, 7), std(night ? '#3A3C44' : '#7A766A', { roughness: 1 })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; c.add(f);
  const W = (w, h, x, y, z, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), ce); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; c.add(m); return m; };
  W(7, 3, 0, 1.5, -2.6); W(6, 3, -3.2, 1.5, .4, Math.PI / 2); W(6, 3, 3.2, 1.5, .4, -Math.PI / 2); const te = W(7, 6, 0, 3, .4); te.rotation.x = Math.PI / 2;
  // ventana izquierda con luz
  c.add(box(.06, .9, 1.2, std('#2A2A30'), -3.17, 1.8, -.8)); const vl = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .8), new THREE.MeshBasicMaterial({ color: night ? '#2A3A6A' : '#CFE8C8' })); vl.position.set(-3.13, 1.8, -.8); vl.rotation.y = Math.PI / 2; c.add(vl); c.add(box(.07, .05, 1.2, std('#2A2A30'), -3.15, 1.8, -.8));
  const bm = beam(1.2, 6, night ? '#9AB0FF' : '#FFF0C8', night ? .14 : .2); bm.position.set(-1.8, 1.2, -.8); bm.rotation.set(0, Math.PI / 2, 1.0); c.add(bm);
  // puerta derecha
  c.add(box(.08, 2.0, 1.0, std('#4A3A2A'), 3.16, 1.0, 1.2)); const pu = new THREE.Group(); pu.add(box(.06, 1.95, .96, std('#6A7A6A', { roughness: .7, metalness: .2 }), 0, .98, .48)); pu.position.set(3.1, 0, .72); c.add(pu); c.userData.puerta = (k) => { pu.rotation.y = k * 1.3; }; c.userData.puerta(o.puerta ?? 0);
  // mapa
  const mp = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.125), new THREE.MeshStandardMaterial({ map: mapaT(), roughness: .9, emissive: '#FFFFFF', emissiveMap: mapaT(), emissiveIntensity: night ? .05 : .15 })); mp.position.set(1.3, 1.75, -2.58); c.add(mp); c.add(box(.04, .04, .04, std('#C8402A'), 1.3, 2.3, -2.55));
  // mesa con lata y diario
  const wd = std('#6A4A30', { roughness: .8 }); c.add(box(1.5, .06, .8, wd, 1.2, .78, -1.3)); for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) c.add(box(.06, .76, .06, wd, 1.2 + sx * .68, .38, -1.3 + sz * .34));
  const di = diario(false); di.position.set(1.45, .81, -1.25); di.rotation.y = .3; c.add(di); const la = lata(.5); la.position.set(1.45, .86, -1.25); c.add(la); c.userData.lata = la; c.userData.diario = di;
  // silla rota
  const si = new THREE.Group(); si.add(box(.44, .04, .44, wd, 0, .44, 0)); si.add(box(.44, .5, .04, wd, 0, .7, -.2)); for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1]]) si.add(box(.04, .44, .04, wd, sx * .2, .22, sz * .2)); si.position.set(.3, 0, -.3); si.rotation.set(0, .6, .22); c.add(si);
  // escritorio de la radio
  c.add(box(1.3, .06, .7, std('#5A5E58', { metalness: .4, roughness: .5 }), -1.6, .76, -2.1)); for (const sx of [-1, 1]) c.add(box(.06, .74, .66, std('#5A5E58', { metalness: .4 }), -1.6 + sx * .6, .37, -2.1)); const ra = radio(); ra.position.set(-1.6, .79, -2.15); c.add(ra); c.userData.radio = ra;
  // batería vieja y cables
  c.add(box(.4, .3, .25, std('#2A2A2E'), -2.6, .15, -2.2)); for (const sx of [-1, 1]) c.add(box(.05, .05, .05, std(sx < 0 ? '#C8402A' : '#2A2A2A'), -2.6 + sx * .12, .33, -2.2));
  // estanterías y cajas
  for (let i = 0; i < 3; i++) c.add(box(1.4, .04, .4, std('#5A5A50', { metalness: .3 }), -2.9 + .7, .6 + i * .6, -2.38)); const R = rng(17); for (let i = 0; i < 7; i++) c.add(box(.2 + R() * .2, .2 + R() * .15, .25, std(['#8A7A5A', '#6A7A8A', '#A88A5A'][i % 3]), -2.7 + R() * 1.1, .72 + (i % 3) * .6, -2.38));
  c.add(new THREE.HemisphereLight(night ? '#4A5A8A' : '#E8E4D8', night ? '#0A0A14' : '#3A3428', night ? .35 : .7));
  const L = new THREE.DirectionalLight(night ? '#8AA0FF' : '#FFF0D0', night ? 1.0 : 2.0); L.position.set(-6, 4, -.8); L.target.position.set(0, 0, -.8); L.castShadow = true; L.shadow.mapSize.set(1024, 1024); Object.assign(L.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, far: 20 }); c.add(L); c.add(L.target);
  const fill = new THREE.PointLight(night ? '#6A7AB8' : '#FFE8C0', night ? .6 : 1.2, 8, 1.4); fill.position.set(.5, 2.5, 1.5); c.add(fill); };
