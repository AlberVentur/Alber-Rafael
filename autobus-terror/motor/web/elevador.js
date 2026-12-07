// Lugar 2: elevador de un edificio viejo, de noche. Mismo estilo: low-poly, "toon" y contornos negros.
// Vas de pie al fondo del elevador; el vecino del sombrero está delante, frente a las puertas.
// En la pared izquierda hay un espejo: detrás del vidrio hay una copia volteada de la cabina
// donde sales tú... pero el vecino no.
import * as THREE from 'three';

const lienzo = document.getElementById('c');
const capa = document.getElementById('capa');
const g2 = capa.getContext('2d');
let P, W, H, renderer, scene, camera;
const M = {};
const PI = Math.PI;

// ------------------------------------------------------------------ utilidades (iguales al micro)
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const back = x => { x = clamp(x); const c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
const lerp = (a, b, k) => a + (b - a) * k;
let semilla = 7;
const rnd = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
const grad = (() => {
  const d = new Uint8Array([105, 105, 105, 255, 185, 185, 185, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
})();
const mats = {};
const mat = c => typeof c !== 'number' ? c : (mats[c] || (mats[c] = new THREE.MeshToonMaterial({ color: c, gradientMap: grad })));
const NEGRO = new THREE.MeshBasicMaterial({ color: 0x0c0a0e, side: THREE.BackSide });
function borde(m, t = 0.014) {
  if (t <= 0) return m;
  const bb = new THREE.Box3().setFromBufferAttribute(m.geometry.attributes.position), s = bb.getSize(new THREE.Vector3());
  const o = new THREE.Mesh(m.geometry, NEGRO);
  o.scale.set(1 + 2 * t / Math.max(s.x, 1e-3), 1 + 2 * t / Math.max(s.y, 1e-3), 1 + 2 * t / Math.max(s.z, 1e-3));
  m.add(o); return m;
}
function malla(geo, c, x, y, z, par, t) { const m = new THREE.Mesh(geo, mat(c)); m.position.set(x, y, z); borde(m, t); (par || scene).add(m); return m; }
const caja = (w, h, d, c, x, y, z, par, t = 0.014) => malla(new THREE.BoxGeometry(w, h, d), c, x, y, z, par, t);
const bola = (r, c, x, y, z, par, det = 1, t = 0.012) => malla(new THREE.IcosahedronGeometry(r, det), c, x, y, z, par, t);
function cilindro(r, l, c, x, y, z, par, eje = 'y', t = 0.01, r2 = r) {
  const g = new THREE.CylinderGeometry(r, r2, l, 10);
  if (eje === 'z') g.rotateX(PI / 2); if (eje === 'x') g.rotateZ(PI / 2);
  return malla(g, c, x, y, z, par, t);
}
function textura(w, h, dibujo) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; dibujo(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.lienzo = cv; return t;
}
const FUENTE = '"DejaVu Sans", Arial, sans-serif';
function rrect(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
const toon = map => new THREE.MeshToonMaterial({ map, gradientMap: grad });

// ------------------------------------------------------------------ texturas
const texMadera = textura(128, 256, (g, w, h) => {
  g.fillStyle = '#8a5634'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#74452a'; for (let i = 0; i < 4; i++) g.fillRect(i * w / 4, 0, 3, h);
  g.strokeStyle = '#6a3e24'; g.lineWidth = 5; g.strokeRect(10, 14, w - 20, h - 28);
});
const texPiso = textura(128, 128, (g, w, h) => {
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#3b3a3f' : '#55535a'; g.fillRect(x * 32, y * 32, 32, 32); }
});
const texAcero = textura(128, 256, (g, w, h) => {
  const l = g.createLinearGradient(0, 0, w, 0); l.addColorStop(0, '#9aa1a8'); l.addColorStop(.5, '#c5cbd1'); l.addColorStop(1, '#8e959c');
  g.fillStyle = l; g.fillRect(0, 0, w, h);
  g.globalAlpha = .12; g.fillStyle = '#fff'; for (let i = 0; i < 40; i++) g.fillRect(0, Math.random() * h, w, 1); g.globalAlpha = 1;
});
const texPanel = textura(160, 420, () => {});
const texPantallaPiso = textura(160, 80, () => {});
const texAviso = textura(200, 130, (g, w, h) => {
  g.fillStyle = '#f3ead2'; g.fillRect(0, 0, w, h); g.fillStyle = '#222'; g.textAlign = 'center';
  g.font = `bold 20px ${FUENTE}`; g.fillText('CAPACIDAD', w / 2, 36); g.font = `bold 34px ${FUENTE}`; g.fillText('6 PERSONAS', w / 2, 80);
  g.font = `15px ${FUENTE}`; g.fillText('Ascensores Hnos. Ruiz · 1987', w / 2, 112);
});

function pintarPanel(t) {
  const g = texPanel.lienzo.getContext('2d'), w = 160, h = 420;
  g.fillStyle = '#b9c0c6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#555'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
  const on13 = M.trece !== undefined && t >= M.trece;
  const botones = [13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
  botones.forEach((n, i) => {
    const col = i % 2, fila = Math.floor((i + 1) / 2), x = n === 13 ? w / 2 : 48 + col * 64, y = 42 + fila * 50;
    const encendido = (n === 13 && on13) || (n === 12 && t > (M.doce ?? 1e9));
    if (n === 13 && !on13) { g.fillStyle = '#7d848a'; g.beginPath(); g.arc(x, y, 17, 0, 2 * PI); g.fill(); return; }
    g.fillStyle = encendido ? (n === 13 ? '#ff2a2a' : '#ffcf5a') : '#e9ecef';
    g.strokeStyle = '#333'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 19, 0, 2 * PI); g.fill(); g.stroke();
    g.fillStyle = encendido && n === 13 ? '#fff' : '#222'; g.font = `bold 17px ${FUENTE}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(String(n), x, y + 1);
  });
  g.fillStyle = '#d8302a'; g.beginPath(); g.arc(w / 2, h - 34, 20, 0, 2 * PI); g.fill();
  g.fillStyle = '#fff'; g.font = `bold 12px ${FUENTE}`; g.fillText('ALARMA', w / 2, h - 34);
  texPanel.needsUpdate = true;
}
function pintarPiso(piso, t) {
  const g = texPantallaPiso.lienzo.getContext('2d');
  g.fillStyle = '#120606'; g.fillRect(0, 0, 160, 80);
  g.fillStyle = piso === '13' ? '#ff2020' : '#ff6a3a'; g.font = `bold 50px ${FUENTE}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(String(piso), 96, 42);
  if (piso !== '13' || Math.floor(t * 3) % 2) { g.beginPath(); g.moveTo(24, 52); g.lineTo(44, 52); g.lineTo(34, 30); g.fill(); }
  texPantallaPiso.needsUpdate = true;
}

// ------------------------------------------------------------------ elevador
const X0 = -0.82, X1 = 0.82, Z0 = -0.85, Z1 = 0.85, ALTO = 2.45;
const XM = X0 + .02;   // plano del espejo (cara interior de la pared izquierda)
function construir() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050507);
  scene.add(new THREE.HemisphereLight(0xfff0d8, 0x4a3a30, 1.6));
  const luz = new THREE.DirectionalLight(0xffffff, 1.5); luz.position.set(.3, 3, 1.2); scene.add(luz);
  const real = new THREE.Group(); scene.add(real);
  // el reflejo: una copia de la cabina volteada respecto al plano del espejo (truco clásico de videojuegos)
  const reflejo = new THREE.Group(); reflejo.scale.x = -1; reflejo.position.x = 2 * XM; scene.add(reflejo);
  M.puertas = [...sala(real, false), ...sala(reflejo, true)];
  // vidrio del espejo: casi transparente, deja ver el reflejo
  const vidrio = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.5),
    new THREE.MeshBasicMaterial({ color: 0xcfe6ff, transparent: true, opacity: .1, depthWrite: false }));
  vidrio.position.set(XM + .001, 1.4, 0); vidrio.rotation.y = PI / 2; real.add(vidrio);
  M.reflejo = reflejo;
  vecino();   // el vecino solo existe en la cabina real
}

function sala(par, esReflejo) {
  const c = (w, h, d, col, x, y, z, t) => caja(w, h, d, col, x, y, z, par, t);
  const piso = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0, .05, Z1 - Z0), toon(texPiso)); piso.position.y = -.025; borde(piso); par.add(piso);
  c(X1 - X0, .05, Z1 - Z0, 0xe8e2d4, 0, ALTO, 0);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(.9, .03, .9), new THREE.MeshBasicMaterial({ color: 0xfff6dc }));
  lamp.position.set(0, ALTO - .03, 0); borde(lamp, .02); par.add(lamp);
  const madera = toon(texMadera);
  for (const z of [-.42, .42]) c(.04, ALTO, .84, madera, X1, ALTO / 2, z);
  for (const x of [-.42, .42]) c(.84, ALTO, .04, madera, x, ALTO / 2, Z1);
  if (!esReflejo) {
    // pared izquierda con hueco para el espejo + marco dorado
    c(.04, .65, Z1 - Z0, 0x6a3e24, X0, .325, 0); c(.04, .3, Z1 - Z0, 0x6a3e24, X0, ALTO - .15, 0);
    c(.04, 1.5, .2, 0x6a3e24, X0, 1.4, -.75); c(.04, 1.5, .2, 0x6a3e24, X0, 1.4, .75);
    c(.04, .08, 1.42, 0xc9a24a, X0 + .03, 2.19, 0); c(.04, .08, 1.42, 0xc9a24a, X0 + .03, .61, 0);
    c(.04, 1.66, .08, 0xc9a24a, X0 + .03, 1.4, -.7); c(.04, 1.66, .08, 0xc9a24a, X0 + .03, 1.4, .7);
  }
  cilindro(.022, 1.5, 0xd8b04a, X1 - .07, .95, 0, par, 'z'); cilindro(.022, 1.5, 0xd8b04a, 0, .95, Z1 - .07, par, 'x');
  const acero = toon(texAcero);
  c(.36, ALTO, .05, 0x8e959c, X0 + .18, ALTO / 2, Z0); c(.36, ALTO, .05, 0x8e959c, X1 - .18, ALTO / 2, Z0);
  c(X1 - X0, .35, .05, 0x8e959c, 0, ALTO - .175, Z0);
  const puertas = [c(.46, 2.1, .04, acero, -.23, 1.05, Z0 + .02), c(.46, 2.1, .04, acero, .23, 1.05, Z0 + .02)];
  puertas.forEach((p, i) => p.userData.lado = i ? 1 : -1);
  c(3, 3, .05, 0x120a0a, 0, 1.3, Z0 - 2.5, 0); c(3, .05, 2.6, 0x1a1414, 0, -.03, Z0 - 1.3, 0);
  const foco = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff3020 })); foco.position.set(.2, 2.1, Z0 - 1.6); par.add(foco);
  const pp = new THREE.Mesh(new THREE.BoxGeometry(.36, .18, .02), new THREE.MeshBasicMaterial({ map: texPantallaPiso }));
  pp.position.set(0, 2.32, Z0 + .03); borde(pp, .012); par.add(pp);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(.16, .42, .02), new THREE.MeshToonMaterial({ map: texPanel, gradientMap: grad }));
  panel.position.set(X1 - .18, 1.25, Z0 + .04); borde(panel, .01); par.add(panel);
  const aviso = new THREE.Mesh(new THREE.BoxGeometry(.01, .13, .2), toon(texAviso));
  aviso.position.set(X1 - .03, 1.75, -.35); aviso.rotation.y = PI; borde(aviso, .008); par.add(aviso);
  return puertas;
}

function vecino() {
  // señor alto con sombrero y abrigo gris; empieza de espaldas, mirando a las puertas
  const g = new THREE.Group(); g.position.set(-.3, 0, -.4); g.scale.setScalar(.95); scene.add(g);
  caja(.42, .9, .26, 0x5c6068, 0, .98, 0, g);                                       // abrigo
  caja(.44, .7, .27, 0x4c5058, 0, .45, 0, g).scale.x = .9;                          // faldón
  bola(.11, 0x5c6068, -.22, 1.38, 0, g, 0); bola(.11, 0x5c6068, .22, 1.38, 0, g, 0);
  caja(.08, .6, .1, 0x5c6068, -.25, 1.05, 0, g); caja(.08, .6, .1, 0x5c6068, .25, 1.05, 0, g); // brazos
  bola(.045, 0xb58a6a, -.25, .72, 0, g, 1); bola(.045, 0xb58a6a, .25, .72, 0, g, 1);       // manos
  caja(.12, .06, .14, 0x2a2420, -.1, .03, .02, g); caja(.12, .06, .14, 0x2a2420, .1, .03, .02, g); // zapatos
  caja(.12, .14, .02, 0xe8e2d4, 0, 1.36, -.13, g, .006);                              // camisa (cuello)
  const cab = new THREE.Group(); cab.position.set(0, 1.62, 0); g.add(cab);
  bola(.06, 0xb58a6a, 0, -.15, 0, cab, 1, .01);                                     // cuello
  bola(.17, 0xb58a6a, 0, 0, 0, cab, 2, .014);
  bola(.04, 0xb58a6a, -.17, -.01, 0, cab, 1, .008); bola(.04, 0xb58a6a, .17, -.01, 0, cab, 1, .008);
  bola(.08, 0xc8c8c8, -.13, -.03, -.06, cab, 1, .008); bola(.08, 0xc8c8c8, .13, -.03, -.06, cab, 1, .008); // pelo canoso
  cilindro(.15, .16, 0x3a2a20, 0, .17, 0, cab, 'y', .012, .16);                        // sombrero
  cilindro(.27, .025, 0x3a2a20, 0, .1, 0, cab, 'y', .012);
  caja(.31, .03, .31, 0x8a2a20, 0, .12, 0, cab, 0).scale.set(1, 1, 1);
  // cara hacia +z del grupo cab
  const ojos = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(s * .065, .03, .14); cab.add(e);
    const b = bola(.045, 0xf4f1e8, 0, 0, 0, e, 2, .01); b.scale.z = .45;
    const n = bola(.022, 0x151515, 0, -.004, .022, e, 1, 0); n.scale.z = .4;
    caja(.08, .018, .02, 0x9a9a9a, 0, .065, .01, e, 0).rotation.z = s * .25;          // cejas caídas
    ojos.push({ b, n });
  }
  bola(.045, 0xa0745a, 0, -.04, .17, cab, 1, .01);                                   // nariz
  const bigote = caja(.14, .03, .03, 0xc8c8c8, 0, -.085, .155, cab, .008);
  const boca = caja(.07, .02, .02, 0x3a0e0e, 0, -.12, .15, cab, .006);
  M.vecino = { g, cab, ojos, boca };
}

function yo() {
  // tu cuerpo: solo lo ve el espejo (la cámara va en tu cabeza)
  const g = new THREE.Group();
  caja(.42, .62, .24, 0x2b3a6a, 0, 1.12, 0, g); caja(.36, .78, .22, 0x2a2a30, 0, .4, 0, g);
  bola(.1, 0x2b3a6a, -.22, 1.38, 0, g, 0); bola(.1, 0x2b3a6a, .22, 1.38, 0, g, 0);
  const cab = new THREE.Group(); cab.position.set(0, 1.62, 0); g.add(cab);
  bola(.16, 0xe0904c, 0, 0, 0, cab, 2);
  const pelo = new THREE.Mesh(new THREE.SphereGeometry(.168, 10, 8, 0, 2 * PI, 0, PI * .45), mat(0x241810)); pelo.rotation.x = .15; borde(pelo, .01); cab.add(pelo);
  for (const s of [-1, 1]) { const e = bola(.035, 0xfafaf5, s * .06, .02, -.14, cab, 1, .008); e.scale.z = .5; }
  M.reflejo.add(g); M.yo = g;
}

function telefono() {
  const g = new THREE.Group(); camera.add(g);
  const tel = new THREE.Group(); g.add(tel);
  caja(.082, .165, .01, 0x121216, 0, 0, 0, tel, .004);
  M.pantalla = textura(300, 600, () => {});
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.074, .152), new THREE.MeshBasicMaterial({ map: M.pantalla, toneMapped: false }));
  scr.position.z = .0056; tel.add(scr);
  const piel = 0xe0904c;
  caja(.07, .1, .025, piel, -.012, -.03, -.018, tel, .004);
  for (let i = 0; i < 4; i++) caja(.03, .021, .024, piel, -.046, .018 - i * .023, -.002, tel, .004);
  caja(.02, .05, .02, piel, .046, -.045, -.002, tel, .004).rotation.z = .35;
  caja(.075, .075, .3, 0x2b3a6a, -.03, -.1, -.13, tel, .005).rotation.x = .9;
  tel.rotation.set(-.12, -.08, .1);
  M.tel = g;
}
function pintarPantalla(t) {
  const cv = M.pantalla.lienzo, g = cv.getContext('2d'), w = cv.width, h = cv.height;
  const chat = P.chat || {};
  g.fillStyle = '#16302b'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#1d4a40'; g.fillRect(0, 0, w, 86);
  g.fillStyle = '#7a8cf0'; g.beginPath(); g.arc(48, 46, 26, 0, 2 * PI); g.fill();
  g.fillStyle = '#fff'; g.font = `bold 26px ${FUENTE}`; g.textAlign = 'left'; g.fillText(chat.nombre || 'Contacto', 88, 56);
  g.fillStyle = '#2f7d62'; rrect(g, 70, 112, 210, 76, 12); g.fill();
  g.fillStyle = '#fff'; g.font = `bold 17px ${FUENTE}`; g.textAlign = 'center';
  (chat.enviado || []).forEach((l, i) => g.fillText(l, 175, 144 + i * 24)); g.textAlign = 'left';
  const bq = P.bloques[bloqueEn(t)], n = bq.nota_t ? { t0: bq.nota_t[0], t1: bq.nota_t[1] } : (P.nota || { t0: 0, t1: 1 });
  const p = clamp((t - n.t0) / Math.max(.1, n.t1 - n.t0));
  g.fillStyle = '#244a40'; rrect(g, 16, 220, 250, 96, 16); g.fill();
  g.fillStyle = '#4fb4f0'; g.beginPath(); g.arc(56, 266, 24, 0, 2 * PI); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(48, 254); g.lineTo(48, 278); g.lineTo(68, 266); g.fill();
  semilla = 3;
  for (let k = 0; k < 18; k++) { const a = 8 + rnd() * 34; g.fillStyle = k / 18 <= p ? '#7fd0ff' : '#8aa39b'; g.fillRect(94 + k * 9, 266 - a / 2, 5, a); }
  g.fillStyle = '#cfe0da'; g.font = `15px ${FUENTE}`; g.fillText(`0:0${Math.min(8, Math.floor(p * 8))}`, 222, 306);
  M.pantalla.needsUpdate = true;
}

// ------------------------------------------------------------------ cámara y guion
const POSES = {
  vecino:       { p: [.4, 1.64, .75], m: [-.3, 1.4, -.85], fov: 70 },
  vecino_cerca: { p: [.18, 1.62, .4], m: [-.3, 1.52, -.4], fov: 56 },
  panel:        { p: [.3, 1.62, .45], m: [.62, 1.22, -.85], fov: 56 },
  puertas:      { p: [.3, 1.64, .78], m: [-.05, 1.3, -.85], fov: 72 },
  espejo:       { p: [.12, 1.62, .45], m: [-.82, 1.42, .12], fov: 64 },
  telefono:     { p: [.4, 1.64, .72], m: [.2, .95, -.4], fov: 64 },
};
const VECINO = { frente: PI, camara: .6, hombro: 1.9 };
const pose = n => POSES[n] || POSES.puertas;
const bloqueEn = t => { let i = 0; P.bloques.forEach((b, k) => { if (b.inicio <= t) i = k; }); return i; };
function camaraEn(t) {
  const i = bloqueEn(t), b = P.bloques[i], cur = pose(b.camara), prev = i > 0 ? pose(P.bloques[i - 1].camara) : cur;
  const k = ease((t - b.inicio) / (b.transicion || .7));
  const p = cur.p.map((v, j) => lerp(prev.p[j], v, k)), m = cur.m.map((v, j) => lerp(prev.m[j], v, k));
  const emp = .04 * ease((t - b.inicio) / Math.max(.5, b.fin - b.inicio));
  const d = m.map((v, j) => v - p[j]), n = Math.hypot(...d);
  return { p: p.map((v, j) => v + d[j] / n * emp), m, fov: lerp(prev.fov, cur.fov, k) };
}
function giroVecino(t) {
  let a = VECINO.frente;
  for (const b of P.bloques) {
    if (b.inicio > t) break;
    if (b.vecino_mira) { const prev = a; a = lerp(prev, VECINO[b.vecino_mira] ?? prev, ease((t - b.inicio - (b.giro_retraso || 0)) / (b.giro_dur || .9))); }
  }
  return a;
}
const habla = (q, t) => (P.habla[q] || []).some(([a, b]) => t >= a - .03 && t <= b + .02);

// ------------------------------------------------------------------ capa 2D
function subtitulo(t) {
  for (const [a, b, txt, col, cursiva] of P.subs) {
    if (t < a || t >= b) continue;
    const vert = H > W, size = Math.round(vert ? W * .058 : H * .047);
    g2.font = `${cursiva ? 'italic ' : ''}bold ${size}px ${FUENTE}`; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.lineJoin = 'round';
    const lineas = []; let act = '';
    for (const w of txt.split(' ')) { const pr = (act + ' ' + w).trim(); if (g2.measureText(pr).width > W * .86 && act) { lineas.push(act); act = w; } else act = pr; }
    lineas.push(act);
    const y0 = H * (vert ? .7 : .885) - (lineas.length - 1) * size * .6;
    g2.globalAlpha = clamp((t - a) / .08);
    lineas.forEach((ln, i) => {
      const y = y0 + i * size * 1.2;
      g2.lineWidth = size * .2; g2.strokeStyle = '#000'; g2.strokeText(ln, W / 2, y);
      g2.fillStyle = `rgb(${(col || [255, 255, 255]).join(',')})`; g2.fillText(ln, W / 2, y);
    });
    g2.globalAlpha = 1; return;
  }
}
function notificacion(t) {
  for (const tn of P.notif) {
    const lt = t - tn; if (lt < 0 || lt > 3.4) continue;
    const k = lt < 3 ? back(lt / .35) : 1 - ease((lt - 3) / .4);
    const s = Math.min(W, H) / 1080, w = Math.min(W * .9, 640 * s), h = 104 * s, x = (W - w) / 2, y = -h - 10 + (h + 36 * s) * k;
    g2.fillStyle = 'rgba(32,32,38,.94)'; rrect(g2, x, y, w, h, 24 * s); g2.fill();
    g2.fillStyle = '#34c759'; g2.beginPath(); g2.arc(x + 54 * s, y + h / 2, 28 * s, 0, 2 * PI); g2.fill();
    g2.fillStyle = '#fff'; rrect(g2, x + 47 * s, y + h / 2 - 16 * s, 14 * s, 24 * s, 7 * s); g2.fill();
    g2.strokeStyle = '#fff'; g2.lineWidth = 3 * s; g2.beginPath(); g2.arc(x + 54 * s, y + h / 2, 13 * s, .2, PI - .2); g2.stroke();
    g2.textAlign = 'left'; g2.textBaseline = 'alphabetic';
    g2.font = `bold ${30 * s}px ${FUENTE}`; g2.fillText((P.chat || {}).nombre || 'Contacto', x + 98 * s, y + 44 * s);
    g2.fillStyle = '#c8c8cc'; g2.font = `${25 * s}px ${FUENTE}`; g2.fillText('Mensaje de voz (0:08)', x + 98 * s, y + 80 * s);
    g2.textAlign = 'right'; g2.fillText('ahora', x + w - 24 * s, y + 44 * s);
  }
}
function cartel() {
  // título fijo arriba (estilo Shorts): engancha a quien pasa el dedo
  if (!P.cartel) return;
  const s = Math.min(W, H) / 1080, size = Math.round(62 * s);
  g2.font = `bold ${size}px ${FUENTE}`; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.lineJoin = 'round';
  const lineas = P.cartel.split('\n'), y0 = H * (H > W ? .11 : .08);
  lineas.forEach((ln, i) => {
    const w = g2.measureText(ln).width + 40 * s, y = y0 + i * size * 1.25;
    g2.fillStyle = i ? '#ffffff' : '#ff3b30'; rrect(g2, W / 2 - w / 2, y - size * .62, w, size * 1.24, 14 * s); g2.fill();
    g2.fillStyle = i ? '#111' : '#fff'; g2.fillText(ln, W / 2, y + 2 * s);
  });
}
function vineta() {
  const r = g2.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.hypot(W, H) * .58);
  r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(0,0,0,.5)'); g2.fillStyle = r; g2.fillRect(0, 0, W, H);
}

// ------------------------------------------------------------------ fotograma
window.renderAt = t => {
  const i = bloqueEn(t), b = P.bloques[i];
  const c = camaraEn(t);
  const vib = Math.sin(t * 29) * .0012 + Math.sin(t * 1.7) * .004;
  camera.position.set(c.p[0] + Math.sin(t * .8) * .006, c.p[1] + vib, c.p[2]);
  camera.fov = H > W ? c.fov * 1.45 : c.fov; camera.updateProjectionMatrix();
  camera.lookAt(c.m[0] + Math.sin(t * .9) * .02, c.m[1] + Math.sin(t * 1.3) * .015, c.m[2]);
  if (b.temblor) camera.rotation.z += Math.sin(t * 31) * .006;
  M.yo.visible = !P.bloques.some(q => q.sin_reflejo && t >= q.inicio);
  M.yo.position.set(c.p[0], 0, c.p[2]); M.yo.rotation.y = Math.atan2(-(c.m[0] - c.p[0]), -(c.m[2] - c.p[2]));

  // piso en la pantalla y botones
  let piso = '1'; for (const q of P.bloques) if (q.inicio <= t && q.piso) piso = q.piso;
  pintarPiso(piso, t); pintarPanel(t);
  // puertas
  let abre = 0; for (const q of P.bloques) if (q.puertas === 'abrir' && t >= q.inicio) abre = ease((t - q.inicio - (q.puertas_retraso || 0)) / 1.6);
  for (const p of M.puertas) p.position.x = p.userData.lado * (.23 + abre * .42);
  // vecino
  const v = M.vecino;
  v.cab.rotation.y = giroVecino(t);
  const parp = (t % 4.1) < .12; v.ojos.forEach(o => o.b.scale.y = parp ? .15 : 1);
  v.boca.scale.y = habla('vecino', t) ? (.02 + .03 * Math.abs(Math.sin(t * 16))) / .02 : .6;
  const sonrie = P.bloques.some(q => q.vecino_sonrie && t >= q.inicio);
  v.ojos.forEach(o => { o.n.scale.setScalar(sonrie ? .5 : 1); o.n.scale.z = .4; });
  // teléfono
  let telK = 0;
  for (const q of P.bloques) if (q.camara === 'telefono' && t >= q.inicio - .2 && t < q.fin + .2) telK = ease((t - q.inicio + .2) / .5) * (1 - ease((t - q.fin) / .3));
  M.tel.visible = telK > .01; M.tel.position.set(0, -.01 - (1 - telK) * .3, -.2);
  if (M.tel.visible) pintarPantalla(t);

  renderer.render(scene, camera);

  g2.clearRect(0, 0, W, H);
  vineta();
  let oscuro = b.oscuro || 0;
  if (b.parpadeo && [0, 2].includes(Math.floor(t * 12) % 5)) oscuro = Math.max(oscuro, .55);
  oscuro = Math.max(oscuro, P.bucle ? 0 : 1 - clamp(t / .35), P.bucle ? 0 : ease((t - (P.duracion - .9)) / .7));
  if (oscuro > 0) { g2.fillStyle = `rgba(0,0,0,${oscuro})`; g2.fillRect(0, 0, W, H); }
  notificacion(t); subtitulo(t); cartel();
  return true;
};

window.iniciar = plan => {
  P = plan; W = plan.W; H = plan.H;
  lienzo.width = capa.width = W; lienzo.height = capa.height = H;
  renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  camera = new THREE.PerspectiveCamera(60, W / H, .02, 100); scene = null;
  construir(); yo(); scene.add(camera); telefono();
  // momentos en que se encienden los botones
  for (const q of P.bloques) { if (q.boton === 13 && M.trece === undefined) M.trece = q.inicio + .5; if (q.boton === 12 && M.doce === undefined) M.doce = q.inicio + .4; }
  return true;
};
window.listo = true;
