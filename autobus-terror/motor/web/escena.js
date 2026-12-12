// Escena 3D low-poly con sombreado "toon" y contornos negros (técnica de casco invertido).
// Primera persona: vas sentado en el micro de noche, la señora a tu izquierda junto a la ventana.
// La controla render3d.js: window.iniciar(plan) una vez y window.renderAt(t) por fotograma.
import * as THREE from 'three';

const lienzo = document.getElementById('c');
const capa = document.getElementById('capa');
const g2 = capa.getContext('2d');
let P, W, H, renderer, scene, camera;
const M = {};                       // objetos animados
const PI = Math.PI;

// ------------------------------------------------------------------ utilidades
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const back = x => { x = clamp(x); const c = 1.7; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
const lerp = (a, b, k) => a + (b - a) * k;
let semilla = 7;
const rnd = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;

const grad = (() => {
  const d = new Uint8Array([105, 105, 105, 255, 185, 185, 185, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 3, 1);
  t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t;
})();
const mats = {};
function mat(c) {
  if (typeof c !== 'number') return c;
  return mats[c] || (mats[c] = new THREE.MeshToonMaterial({ color: c, gradientMap: grad }));
}
const NEGRO = new THREE.MeshBasicMaterial({ color: 0x0c0a0e, side: THREE.BackSide });

function borde(m, t = 0.016) {
  if (t <= 0) return m;
  const bb = new THREE.Box3().setFromBufferAttribute(m.geometry.attributes.position);
  const s = bb.getSize(new THREE.Vector3());
  const o = new THREE.Mesh(m.geometry, NEGRO);
  o.scale.set(1 + 2 * t / Math.max(s.x, 1e-3), 1 + 2 * t / Math.max(s.y, 1e-3), 1 + 2 * t / Math.max(s.z, 1e-3));
  m.add(o); return m;
}
function malla(geo, c, x, y, z, par, t) {
  const m = new THREE.Mesh(geo, mat(c)); m.position.set(x, y, z); borde(m, t); (par || scene).add(m); return m;
}
const caja = (w, h, d, c, x, y, z, par, t = 0.016) => malla(new THREE.BoxGeometry(w, h, d), c, x, y, z, par, t);
const bola = (r, c, x, y, z, par, det = 1, t = 0.014) => malla(new THREE.IcosahedronGeometry(r, det), c, x, y, z, par, t);
function cilindro(r, l, c, x, y, z, par, eje = 'y', t = 0.012) {
  const g = new THREE.CylinderGeometry(r, r, l, 8);
  if (eje === 'z') g.rotateX(PI / 2); if (eje === 'x') g.rotateZ(PI / 2);
  return malla(g, c, x, y, z, par, t);
}
function textura(w, h, dibujo) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  dibujo(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.lienzo = cv; return t;
}
const FUENTE = '"DejaVu Sans", Arial, sans-serif';
function rrect(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

// ------------------------------------------------------------------ texturas
const texAsiento = textura(128, 128, (g, w, h) => {
  g.fillStyle = '#b5352b'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#8f2620'; for (let i = 1; i < 4; i++) g.fillRect(i * w / 4 - 2, 0, 4, h);
  g.fillStyle = '#c94a3c'; g.fillRect(0, 0, w, 10);
});
const texSueter = textura(64, 128, (g, w, h) => {
  g.fillStyle = '#2c3a58'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e2a83a'; for (let i = 0; i < 6; i++) g.fillRect(0, 30 + i * 16, w, 6);
});
function texEdificio(s) {
  semilla = s;
  return textura(128, 256, (g, w, h) => {
    g.fillStyle = ['#151a33', '#1b1f3a', '#121629'][s % 3]; g.fillRect(0, 0, w, h);
    for (let y = 10; y < h - 10; y += 22) for (let x = 8; x < w - 12; x += 20) {
      const r = rnd();
      g.fillStyle = r < .14 ? '#ffd76a' : r < .19 ? '#9fd8ff' : r < .21 ? '#ff7aa8' : '#202642';
      g.fillRect(x, y, 12, 14);
    }
  });
}
const texTimbre = textura(160, 220, (g, w, h) => {
  g.fillStyle = '#f2eee4'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#d8302a'; g.strokeStyle = '#111'; g.lineWidth = 7;
  g.beginPath(); g.arc(w / 2, 88, 52, 0, 2 * PI); g.fill(); g.stroke();
  g.fillStyle = '#ff8a80'; g.beginPath(); g.ellipse(w / 2 - 16, 70, 13, 9, -.4, 0, 2 * PI); g.fill();
  g.fillStyle = '#222'; g.font = `bold 30px ${FUENTE}`; g.textAlign = 'center'; g.fillText('TIMBRE', w / 2, 192);
});
const texAnuncio = textura(160, 100, (g, w, h) => {
  g.fillStyle = '#e8622c'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffe2c8'; g.font = `bold 18px ${FUENTE}`; g.textAlign = 'center';
  g.fillText('SE VENDEN', w / 2, 44); g.fillText('DULCES', w / 2, 68);
});

// ------------------------------------------------------------------ piezas
const PIEL = [0x8a5232, 0x9b5e38, 0x7a4528, 0xa86a40];
const PELO = [0x3a2416, 0x24170f, 0x4a2c1a];

function persona(x, z, o) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  caja(.44, .6, .26, o.ropa, 0, .8, 0, g);                       // torso
  bola(.1, o.ropa, -.2, 1.05, 0, g, 0);  bola(.1, o.ropa, .2, 1.05, 0, g, 0); // hombros
  const cab = new THREE.Group(); cab.position.set(0, 1.28, 0); g.add(cab);
  bola(.06, o.piel, 0, -.15, 0, cab, 1, .01);
  bola(.165, o.piel, 0, 0, 0, cab);
  const pelo = new THREE.Mesh(new THREE.SphereGeometry(.172, 10, 8, 0, 2 * PI, 0, PI * .36), mat(o.pelo));
  pelo.rotation.x = .3; borde(pelo, .012); cab.add(pelo);
  if (o.monos) { bola(.075, o.pelo, -.16, .05, .03, cab); bola(.075, o.pelo, .16, .05, .03, cab); }
  if (o.mono) bola(.085, o.pelo, 0, .08, .15, cab);
  if (o.lazo) { caja(.12, .06, .04, 0xd42a2a, -.07, .16, .08, cab); caja(.12, .06, .04, 0xd42a2a, .07, .16, .08, cab); }
  if (o.gorra) { cilindro(.17, .07, 0xc8282a, 0, .12, 0, cab); caja(.2, .025, .14, 0xc8282a, 0, .09, -.17, cab); }
  // cara (mira hacia -z por defecto: los pasajeros van de espaldas a ti)
  const ojos = [];
  for (const s of [-1, 1]) ojos.push(bola(.035, 0xfafaf5, s * .06, .02, -.15, cab, 1, .008));
  ojos.forEach(e => e.scale.z = .5);
  g.userData.cab = cab; return g;
}

function senora() {
  const g = new THREE.Group(); g.position.set(-1.03, 0, -0.05); scene.add(g);
  const sueter = new THREE.MeshToonMaterial({ map: texSueter, gradientMap: grad });
  caja(.5, .54, .3, sueter, 0, .74, 0, g);
  bola(.105, sueter, -.23, .96, 0, g, 0); bola(.105, sueter, .23, .96, 0, g, 0);
  caja(.5, .14, .44, 0x2c3a58, 0, .5, -.16, g);                        // piernas
  // regazo: bolsa morada y canasta con cebollín y jitomate
  bola(.13, 0x5a2d6e, .12, .64, -.3, g, 1);
  caja(.2, .1, .16, 0xb5352b, -.1, .62, -.32, g);
  for (let i = 0; i < 5; i++) caja(.025, .24, .025, 0x3f9a3a, -.16 + i * .03, .77, -.32 + (i % 2) * .03, g, .008);
  bola(.06, 0xd8302a, -.03, .72, -.34, g, 1);
  // cabeza (la cara mira hacia +z del grupo "cab")
  const cab = new THREE.Group(); cab.position.set(0, 1.21, 0); g.add(cab);
  bola(.2, 0xc27a44, 0, 0, 0, cab, 2, .016);
  const pelo = new THREE.Mesh(new THREE.SphereGeometry(.208, 12, 8, 0, 2 * PI, 0, PI * .42), mat(0xb9b4ad));
  pelo.rotation.x = -.25; borde(pelo, .014); cab.add(pelo);
  bola(.085, 0xb9b4ad, 0, .17, -.12, cab, 1);                              // chongo
  for (const s of [-1, 1]) {
    bola(.045, 0xc27a44, s * .2, -.01, -.01, cab, 1, .01);                // orejas
    bola(.022, 0xe8c040, s * .205, -.07, .0, cab, 1, .008);                // aretes
  }
  const ojo = s => {
    const e = new THREE.Group(); e.position.set(s * .082, .03, .165); cab.add(e);
    const blanco = bola(.07, 0xfbfbf7, 0, 0, 0, e, 2, .012); blanco.scale.z = .45;
    const iris = bola(.036, 0x5a3418, 0, 0, .03, e, 1, 0); iris.scale.z = .4;
    const pupila = bola(.02, 0x0b0b0b, 0, 0, .042, e, 1, 0); pupila.scale.z = .4;
    bola(.009, 0xffffff, .012, .014, .05, e, 1, 0);
    const parpado = caja(.15, .15, .03, 0xc27a44, 0, .16, .03, e, .008);
    caja(.12, .02, .02, 0x2a2018, 0, .1, .02, e, 0).rotation.z = s * -.12; // ceja
    return { e, parpado, iris, pupila };
  };
  const ojos = [ojo(-1), ojo(1)];
  bola(.035, 0xb0693a, 0, -.04, .2, cab, 1, .01);                          // nariz
  for (const s of [-1, 1]) { const m = bola(.04, 0xe88a8a, s * .12, -.07, .16, cab, 1, 0); m.scale.z = .4; }
  const boca = caja(.08, .02, .02, 0x7a1a1a, 0, -.12, .185, cab, .01);
  M.senora = { g, cab, ojos, boca };
}

function telefono() {
  const g = new THREE.Group(); camera.add(g);
  const tel = new THREE.Group(); g.add(tel);
  caja(.082, .165, .01, 0x121216, 0, 0, 0, tel, .004);
  M.pantalla = textura(300, 600, () => {});
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.074, .152), new THREE.MeshBasicMaterial({ map: M.pantalla, toneMapped: false }));
  scr.position.z = .0056; tel.add(scr);
  const piel = 0xe0904c;
  caja(.07, .1, .025, piel, -.012, -.03, -.018, tel, .004);                 // palma
  for (let i = 0; i < 4; i++) caja(.03, .021, .024, piel, -.046, .018 - i * .023, -.002, tel, .004); // dedos
  caja(.02, .05, .02, piel, .046, -.045, -.002, tel, .004).rotation.z = .35; // pulgar
  const manga = caja(.075, .075, .3, 0x2b3a6a, -.03, -.1, -.13, tel, .005); manga.rotation.x = .9;
  tel.rotation.set(-.12, -.08, .1);
  M.tel = g;
}

function pintarPantalla(t) {
  const cv = M.pantalla.lienzo, g = cv.getContext('2d'), w = cv.width, h = cv.height;
  g.fillStyle = '#16302b'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#1d4a40'; g.fillRect(0, 0, w, 86);
  g.fillStyle = '#f0903c'; g.beginPath(); g.arc(48, 46, 26, 0, 2 * PI); g.fill();
  g.fillStyle = '#fff'; g.font = `bold 30px ${FUENTE}`; g.fillText('Mamá', 88, 57);
  g.fillStyle = '#2f7d62'; rrect(g, 90, 112, 190, 76, 12); g.fill();
  g.fillStyle = '#fff'; g.font = `bold 17px ${FUENTE}`; g.textAlign = 'center';
  g.fillText('Ya voy, me subí', 185, 144); g.fillText('al micro de las 11', 185, 168); g.textAlign = 'left';
  const n = P.nota || { t0: 0, t1: 1 }, p = clamp((t - n.t0) / Math.max(.1, n.t1 - n.t0));
  g.fillStyle = '#244a40'; rrect(g, 16, 220, 250, 96, 16); g.fill();
  g.fillStyle = '#4fb4f0'; g.beginPath(); g.arc(56, 266, 24, 0, 2 * PI); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(48, 254); g.lineTo(48, 278); g.lineTo(68, 266); g.fill();
  semilla = 3;
  for (let k = 0; k < 18; k++) {
    const a = 8 + rnd() * 34;
    g.fillStyle = k / 18 <= p ? '#7fd0ff' : '#8aa39b'; g.fillRect(94 + k * 9, 266 - a / 2, 5, a);
  }
  g.fillStyle = '#cfe0da'; g.font = `15px ${FUENTE}`; g.fillText(`0:0${Math.min(6, Math.floor(p * 6))}`, 222, 306);
  if (t > n.t1 - 1.2) { g.fillStyle = '#244a40'; rrect(g, 16, 336, 220, 52, 14); g.fill();
    g.fillStyle = '#ffd6d6'; g.font = `bold 17px ${FUENTE}`; g.fillText('¡¡Contesta, mijo!!', 32, 368); }
  M.pantalla.needsUpdate = true;
}

// ------------------------------------------------------------------ autobús y ciudad
function construir() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070a1c);
  scene.add(new THREE.HemisphereLight(0xfff3dc, 0x5a4a40, 1.5));
  const sol = new THREE.DirectionalLight(0xffffff, 1.7); sol.position.set(.6, 3, 1.4); scene.add(sol);

  const Z0 = 2.4, Z1 = -11.6, L = Z0 - Z1, ZC = (Z0 + Z1) / 2;
  caja(2.72, .06, L, 0x6b6158, 0, -.03, ZC);                                 // suelo
  caja(2.72, .06, L, 0xe9dfc8, 0, 2.33, ZC);                                 // techo
  const luz = new THREE.MeshBasicMaterial({ color: 0xfffbe6 });
  for (let z = 1.2; z > Z1; z -= 2.1) { const m = new THREE.Mesh(new THREE.BoxGeometry(.2, .03, .8), luz); m.position.set(0, 2.29, z); scene.add(m); }
  caja(.5, .05, .7, 0x9a9a96, .45, 2.28, -3.4);                               // rejilla del aire
  for (const s of [-1, 1]) {
    caja(.06, .96, L, 0xd6c49c, s * 1.33, .48, ZC);                          // pared baja
    caja(.14, .06, L, 0xe6d6b0, s * 1.28, .98, ZC);                          // repisa ventana
    caja(.06, .6, L, 0x2f8a4e, s * 1.33, 2.03, ZC);                          // franja verde
    caja(.09, .07, L, 0xe6d6b0, s * 1.29, 1.73, ZC);                         // marco superior
    for (let z = Z0; z > Z1; z -= .95) caja(.08, .76, .07, 0xe6d6b0, s * 1.29, 1.35, z);
    for (let z = -1.6; z > Z1 + 1; z -= 3.3) {                               // anuncios
      const a = new THREE.Mesh(new THREE.BoxGeometry(.03, .26, .42), new THREE.MeshToonMaterial({ map: texAnuncio, gradientMap: grad }));
      a.position.set(s * 1.29, 2.03, z); a.rotation.y = s * PI / 2 - s * PI / 2; borde(a, .01); scene.add(a);
    }
    cilindro(.022, L, 0xe8b030, s * .45, 2.08, ZC, null, 'z');               // pasamanos del techo
    for (let z = .4; z > Z1 + .5; z -= 1.25) {                              // agarraderas
      cilindro(.008, .22, 0x2a2a2a, s * .45, 1.96, z, null, 'y', .006);
      bola(.05, 0xf0e6cc, s * .45, 1.82, z, null, 1, .01);
    }
  }
  caja(2.72, 2.36, .06, 0xd6c49c, 0, 1.15, Z0);                              // pared de atrás
  // frente: tablero, parabrisas, chofer
  caja(2.6, .95, .5, 0x34343a, 0, .48, Z1 + .3);
  for (const x of [-1.3, -.05, 1.3]) caja(.09, 1.3, .09, 0x2a2a30, x, 1.65, Z1 + .05);
  caja(2.7, .3, .1, 0x2a2a30, 0, 2.2, Z1 + .05);
  caja(.7, .04, .3, 0x111111, -.75, 1.0, Z1 + .62);                           // volante (base)
  const vol = new THREE.Mesh(new THREE.TorusGeometry(.18, .025, 6, 16), mat(0x111111)); vol.position.set(-.75, 1.05, Z1 + .9); vol.rotation.x = -1.1; scene.add(vol);
  caja(.5, .14, .12, 0x222222, 0, 2.05, Z1 + .4);                             // espejo
  M.chofer = persona(-.75, Z1 + 1.15, { ropa: 0xe8e8e8, piel: 0x7a4528, pelo: 0x1a120c, gorra: true });
  caja(.6, .9, .1, 0x2a2a30, -.75, .85, Z1 + 1.5);                            // mampara del chofer

  // asientos (filas de 2 a cada lado)
  const asiento = new THREE.MeshToonMaterial({ map: texAsiento, gradientMap: grad });
  for (let z = 0; z > Z1 + 2.2; z -= .92) for (const s of [-1, 1]) {
    const x = s * .78;
    caja(.98, .12, .48, asiento, x, .44, z);
    caja(.98, .5, .1, asiento, x, .73, z + .25);
    caja(1.0, .05, .14, 0x8c8a86, x, 1.0, z + .25);
    caja(1.0, .06, .06, 0xe8b030, x, 1.05, z + .3);
    caja(.06, .42, .4, 0x8c8a86, x + s * .46, .21, z);
  }
  // postes con timbres
  for (const [x, z] of [[-.26, -.6], [.26, -2.4], [-.26, -4.3], [.26, -6.1], [-.26, -8]]) {
    cilindro(.026, 2.33, 0xe8b030, x, 1.16, z);
    const tb = new THREE.Mesh(new THREE.BoxGeometry(.2, .28, .035), new THREE.MeshToonMaterial({ map: texTimbre, gradientMap: grad }));
    tb.position.set(x + (x < 0 ? .1 : -.1), 1.24, z + .03); borde(tb, .01); scene.add(tb);
    if (!M.timbre) M.timbre = tb;
  }
  // pasajeros (casi todos de espaldas)
  semilla = 21;
  M.pasajeros = [];
  const fijos = [
    [-1.02, -.92, { ropa: 0x6a4a8a, monos: true }], [.55, -.92, { ropa: 0x2a9a86 }], [1.0, -.92, { ropa: 0xf0902c, lazo: true }],
    [-.55, -1.84, { ropa: 0x2a9a86, mono: true }], [1.02, -1.84, { ropa: 0xc8442c }], [-1.02, -2.76, { ropa: 0xf0902c }],
    [.55, -3.68, { ropa: 0x3a6ab0, monos: true }], [-.55, -4.6, { ropa: 0xe0c040 }], [1.0, -5.52, { ropa: 0x2a9a86, lazo: true }],
    [-1.02, -6.44, { ropa: 0xc8442c }], [.55, -7.36, { ropa: 0x6a4a8a }], [-.55, -8.28, { ropa: 0x2a9a86 }],
  ];
  for (const [x, z, o] of fijos) {
    const p = persona(x, z, { piel: PIEL[Math.floor(rnd() * 4)], pelo: PELO[Math.floor(rnd() * 3)], ...o });
    M.pasajeros.push(p);
  }
  senora();

  // ciudad que pasa por las ventanas
  M.edificios = [];
  const texs = [texEdificio(3), texEdificio(5), texEdificio(8)];
  semilla = 4;
  for (const s of [-1, 1]) for (let z = -70; z < 30; z += 4 + rnd() * 3) {
    const w = 3 + rnd() * 3, h = 4 + rnd() * 14, d = 3 + rnd() * 2;
    const t = texs[Math.floor(rnd() * 3)].clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 3, h / 5); t.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.BoxGeometry(d, h, w), new THREE.MeshBasicMaterial({ map: t }));
    const x = s * (5 + d / 2 + rnd() * 6);
    m.position.set(x, h / 2 - 1.2, z); m.userData.z0 = z; scene.add(m); M.edificios.push(m);
    if (rnd() < .3) {
      const n = new THREE.Mesh(new THREE.BoxGeometry(.1, .5, w * .8), new THREE.MeshBasicMaterial({ color: rnd() < .5 ? 0xff4f8a : 0xff3a3a }));
      n.position.set(x - s * d / 2, 2.2 + rnd() * 2, z); n.userData.z0 = z; scene.add(n); M.edificios.push(n);
    }
  }
  for (const s of [-1, 1]) for (let z = -70; z < 30; z += 12) {
    const f = new THREE.Mesh(new THREE.SphereGeometry(.25, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffb060 }));
    f.position.set(s * 3.4, 4.5, z); f.userData.z0 = z; scene.add(f); M.edificios.push(f);
  }
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(80, 200), new THREE.MeshBasicMaterial({ color: 0x14161f }));
  piso.rotation.x = -PI / 2; piso.position.set(0, -1.2, -20); scene.add(piso);
}

// ------------------------------------------------------------------ cámara y guion
const POSES = {
  senora:       { p: [-.36, 1.3, .2], m: [-1.4, 1.1, -.85], fov: 66 },
  senora_cerca: { p: [-.44, 1.28, .14], m: [-1.32, 1.16, -.5], fov: 56 },
  pasillo:      { p: [-.34, 1.3, .16], m: [.05, 1.06, -8], fov: 64 },
  timbre:       { p: [-.36, 1.28, .14], m: [-.02, .98, -1.3], fov: 62 },
  telefono:     { p: [-.4, 1.3, .14], m: [-.32, .62, -.95], fov: 62 },
};
const SENORA = { camara: 1.22, frente: PI, ventana: PI + .9 };

function bloqueEn(t) {
  let i = 0; for (let k = 0; k < P.bloques.length; k++) if (P.bloques[k].inicio <= t) i = k; return i;
}
function pose(nombre) { return POSES[nombre] || POSES.pasillo; }
function camaraEn(t) {
  const i = bloqueEn(t), b = P.bloques[i];
  const cur = pose(b.camara);
  const prev = i > 0 ? pose(P.bloques[i - 1].camara) : cur;
  const k = ease((t - b.inicio) / (b.transicion || .7));
  const p = cur.p.map((v, j) => lerp(prev.p[j], v, k));
  const m = cur.m.map((v, j) => lerp(prev.m[j], v, k));
  const fov = lerp(prev.fov, cur.fov, k);
  // empuje lento hacia lo que miras
  const emp = .05 * ease((t - b.inicio) / Math.max(.5, b.fin - b.inicio));
  const d = m.map((v, j) => v - p[j]); const n = Math.hypot(...d);
  return { p: p.map((v, j) => v + d[j] / n * emp), m, fov };
}
function giroSenora(t) {
  let a = SENORA.camara, prev = a;
  for (const b of P.bloques) {
    if (b.inicio > t) break;
    if (b.senora_mira) {
      prev = a; const fin = SENORA[b.senora_mira] ?? a;
      const k = ease((t - b.inicio - (b.giro_retraso || 0)) / (b.giro_dur || .9));
      a = lerp(prev, fin, k);
    }
  }
  return a;
}
function habla(quien, t) {
  return (P.habla[quien] || []).some(([a, b]) => t >= a - .03 && t <= b + .02);
}

// ------------------------------------------------------------------ capa 2D: subtítulos, notificación, viñeta
function subtitulo(t) {
  for (const [a, b, txt, col, cursiva] of P.subs) {
    if (t < a || t >= b) continue;
    const vert = H > W, size = Math.round(vert ? W * .058 : H * .047);
    g2.font = `${cursiva ? 'italic ' : ''}bold ${size}px ${FUENTE}`;
    g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.lineJoin = 'round';
    const lineas = []; let act = '';
    for (const w of txt.split(' ')) {
      const pr = (act + ' ' + w).trim();
      if (g2.measureText(pr).width > W * .86 && act) { lineas.push(act); act = w; } else act = pr;
    }
    lineas.push(act);
    const y0 = H * (vert ? .78 : .885) - (lineas.length - 1) * size * .6;
    const al = clamp((t - a) / .08);
    lineas.forEach((ln, i) => {
      const y = y0 + i * size * 1.2;
      g2.globalAlpha = al;
      g2.lineWidth = size * .2; g2.strokeStyle = '#000'; g2.strokeText(ln, W / 2, y);
      g2.fillStyle = `rgb(${(col || [255, 255, 255]).join(',')})`; g2.fillText(ln, W / 2, y);
      g2.globalAlpha = 1;
    });
    return;
  }
}
function notificacion(t) {
  for (const tn of P.notif) {
    const lt = t - tn; if (lt < 0 || lt > 3.4) continue;
    const k = lt < 3 ? back(lt / .35) : 1 - ease((lt - 3) / .4);
    const s = Math.min(W, H) / 1080, w = Math.min(W * .9, 620 * s), h = 104 * s;
    const x = (W - w) / 2, y = -h - 10 + (h + 36 * s) * k;
    g2.fillStyle = 'rgba(32,32,38,.94)'; rrect(g2, x, y, w, h, 24 * s); g2.fill();
    g2.fillStyle = '#34c759'; g2.beginPath(); g2.arc(x + 54 * s, y + h / 2, 28 * s, 0, 2 * PI); g2.fill();
    g2.fillStyle = '#fff'; rrect(g2, x + 47 * s, y + h / 2 - 16 * s, 14 * s, 24 * s, 7 * s); g2.fill();
    g2.strokeStyle = '#fff'; g2.lineWidth = 3 * s; g2.beginPath(); g2.arc(x + 54 * s, y + h / 2, 13 * s, .2, PI - .2); g2.stroke();
    g2.textAlign = 'left'; g2.textBaseline = 'alphabetic';
    g2.font = `bold ${30 * s}px ${FUENTE}`; g2.fillText('Mamá', x + 98 * s, y + 44 * s);
    g2.fillStyle = '#c8c8cc'; g2.font = `${25 * s}px ${FUENTE}`; g2.fillText('Mensaje de voz (0:06)', x + 98 * s, y + 80 * s);
    g2.textAlign = 'right'; g2.fillText('ahora', x + w - 24 * s, y + 44 * s);
  }
}
function vineta() {
  const r = g2.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.hypot(W, H) * .58);
  r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(0,0,0,.5)');
  g2.fillStyle = r; g2.fillRect(0, 0, W, H);
}

// ------------------------------------------------------------------ fotograma
window.renderAt = t => {
  const i = bloqueEn(t), b = P.bloques[i];
  // cámara con vaivén del micro y pulso de "mano"
  const c = camaraEn(t);
  const vib = [Math.sin(t * 23) * .0018 + Math.sin(t * 1.3) * .006, Math.sin(t * 17 + 1) * .0025 + Math.abs(Math.sin(t * 2.4)) * .006, 0];
  camera.position.set(c.p[0] + vib[0], c.p[1] + vib[1], c.p[2]);
  camera.fov = H > W ? c.fov * 1.45 : c.fov; camera.updateProjectionMatrix();
  camera.lookAt(c.m[0] + Math.sin(t * .9) * .03, c.m[1] + Math.sin(t * 1.4) * .02, c.m[2]);
  if (b.temblor) camera.rotation.z += Math.sin(t * 31) * .006;

  // ciudad
  for (const m of M.edificios) m.position.z = ((m.userData.z0 + t * 9 + 70) % 100 + 100) % 100 - 70;
  // señora: giro de cabeza, parpadeo, boca
  const s = M.senora;
  s.cab.rotation.y = giroSenora(t);
  const parp = (t % 3.7) < .12;
  for (const o of s.ojos) { o.parpado.visible = parp; o.parpado.position.y = .02; }
  const abre = habla('senora', t) ? .02 + .035 * Math.abs(Math.sin(t * 17)) : .012;
  s.boca.scale.y = abre / .02;
  // los demás pasajeros giran la cabeza hacia ti al final si el bloque lo pide
  const giro = b.pasajeros_miran ? ease((t - b.inicio) / 1.2) : 0;
  M.pasajeros.forEach((p, k) => { p.userData.cab.rotation.y = giro * (k % 2 ? 2.6 : -2.6); });
  // chofer: mira por el espejo
  M.chofer.userData.cab.rotation.y = habla('chofer', t) ? .25 : 0;
  // teléfono
  const telK = (() => {
    for (let k = 0; k < P.bloques.length; k++) { const q = P.bloques[k]; if (q.camara === 'telefono' && t >= q.inicio - .2 && t < q.fin + .2) return ease((t - q.inicio + .2) / .5) * (1 - ease((t - q.fin) / .3)); }
    return 0;
  })();
  M.tel.visible = telK > .01;
  M.tel.position.set(.0, -.01 - (1 - telK) * .3, -.2);
  if (M.tel.visible) pintarPantalla(t);

  renderer.render(scene, camera);

  g2.clearRect(0, 0, W, H);
  vineta();
  let oscuro = b.oscuro || 0;
  if (b.parpadeo && [0, 2].includes(Math.floor(t * 12) % 5)) oscuro = Math.max(oscuro, .5);
  const fin = P.duracion;
  oscuro = Math.max(oscuro, 1 - clamp(t / .35), ease((t - (fin - .9)) / .7));
  if (oscuro > 0) { g2.fillStyle = `rgba(0,0,0,${oscuro})`; g2.fillRect(0, 0, W, H); }
  notificacion(t);
  subtitulo(t);
  return true;
};

window.iniciar = plan => {
  P = plan; W = plan.W; H = plan.H;
  lienzo.width = capa.width = W; lienzo.height = capa.height = H;
  renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  camera = new THREE.PerspectiveCamera(60, W / H, .02, 250);
  construir();
  scene.add(camera);
  telefono();
  return true;
};
window.listo = true;
