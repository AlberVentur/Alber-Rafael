// Lugar 3: centro comercial "Plaza Luna" de noche (Turno de noche).
// Mismo estilo: low-poly, sombreado "toon" y contornos negros.
// Zonas: cuarto de seguridad (4 cámaras en vivo), pasillo con tiendas, tienda de maniquíes con reja,
// escaleras eléctricas a un entrepiso, cine al fondo y entrada de cristal (de noche y al amanecer).
import * as THREE from 'three';

const lienzo = document.getElementById('c');
const capa = document.getElementById('capa');
const g2 = capa.getContext('2d');
let P, W, H, renderer, scene, camera;
const M = {};
const PI = Math.PI;

// ------------------------------------------------------------------ utilidades
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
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
function borde(m, t = 0.02) {
  if (t <= 0) return m;
  const bb = new THREE.Box3().setFromBufferAttribute(m.geometry.attributes.position), s = bb.getSize(new THREE.Vector3());
  const o = new THREE.Mesh(m.geometry, NEGRO);
  o.scale.set(1 + 2 * t / Math.max(s.x, 1e-3), 1 + 2 * t / Math.max(s.y, 1e-3), 1 + 2 * t / Math.max(s.z, 1e-3));
  m.add(o); return m;
}
function malla(geo, c, x, y, z, par, t) { const m = new THREE.Mesh(geo, mat(c)); m.position.set(x, y, z); borde(m, t); (par || scene).add(m); return m; }
const caja = (w, h, d, c, x, y, z, par, t = 0.02) => malla(new THREE.BoxGeometry(w, h, d), c, x, y, z, par, t);
const bola = (r, c, x, y, z, par, det = 1, t = 0.014) => malla(new THREE.IcosahedronGeometry(r, det), c, x, y, z, par, t);
function cilindro(r, l, c, x, y, z, par, eje = 'y', t = 0.012, r2 = r) {
  const g = new THREE.CylinderGeometry(r, r2, l, 10);
  if (eje === 'z') g.rotateX(PI / 2); if (eje === 'x') g.rotateZ(PI / 2);
  return malla(g, c, x, y, z, par, t);
}
function textura(w, h, dibujo) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; dibujo(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.lienzo = cv; return t;
}
const FUENTE = '"DejaVu Sans", Arial, sans-serif';
function rrect(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
const toon = map => new THREE.MeshToonMaterial({ map, gradientMap: grad });
const plano = (w, h, material, x, y, z, ry = 0, par) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material); m.position.set(x, y, z); m.rotation.y = ry; (par || scene).add(m); return m;
};
function letrero(texto, fondo, color, w = 512, h = 128, size = 64) {
  return textura(w, h, (g) => {
    g.fillStyle = fondo; g.fillRect(0, 0, w, h);
    g.fillStyle = color; g.font = `bold ${size}px ${FUENTE}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(texto, w / 2, h / 2 + 4);
  });
}

// ------------------------------------------------------------------ texturas
const texPiso = textura(256, 256, (g, w, h) => {
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#d9ccb2' : '#cbbb9c'; g.fillRect(x * 64, y * 64, 64, 64); }
  g.strokeStyle = '#a8977a'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); }
});
texPiso.wrapS = texPiso.wrapT = THREE.RepeatWrapping; texPiso.repeat.set(3, 12);
const texEscalon = textura(64, 64, (g, w, h) => {
  g.fillStyle = '#7b8086'; g.fillRect(0, 0, w, h); g.fillStyle = '#4a4e53'; for (let i = 0; i < 4; i++) g.fillRect(0, i * 16, w, 5);
  g.fillStyle = '#e8b030'; g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h);
});
texEscalon.wrapS = texEscalon.wrapT = THREE.RepeatWrapping; texEscalon.repeat.set(1, 30);
const texReja = textura(128, 128, (g, w, h) => {
  g.clearRect(0, 0, w, h); g.strokeStyle = '#b8bcc2'; g.lineWidth = 6;
  for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(0, i * 16); g.lineTo(w, i * 16); g.stroke(); }
  g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, h); g.stroke(); }
});
texReja.wrapS = texReja.wrapT = THREE.RepeatWrapping; texReja.repeat.set(3, 3);
const texCine = textura(1024, 200, (g, w, h) => {
  g.fillStyle = '#7a1420'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffd34a'; g.font = `bold 110px ${FUENTE}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CINE ESTRELLA', w / 2, h / 2 + 6);
  for (let x = 16; x < w; x += 32) { g.beginPath(); g.arc(x, 12, 7, 0, 2 * PI); g.arc(x, h - 12, 7, 0, 2 * PI); g.fill(); }
});
const texPoster = (titulo, c1, c2) => textura(200, 300, (g, w, h) => {
  const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, c1); l.addColorStop(1, c2); g.fillStyle = l; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(w / 2, h * .45, 55, 0, 2 * PI); g.fill();
  g.fillStyle = '#fff'; g.font = `bold 26px ${FUENTE}`; g.textAlign = 'center'; titulo.split('\n').forEach((l2, i) => g.fillText(l2, w / 2, h - 60 + i * 30));
});
const texReglas = textura(256, 340, (g, w, h) => {
  g.fillStyle = '#f4efe2'; g.fillRect(0, 0, w, h); g.fillStyle = '#b3261e'; g.font = `bold 26px ${FUENTE}`; g.textAlign = 'center';
  g.fillText('REGLAS DEL TURNO', w / 2, 40); g.fillStyle = '#222'; g.font = `17px ${FUENTE}`; g.textAlign = 'left';
  ['1. Ronda cada hora', '2. No contestes al cine', '3. Maniquíes: no entrar', '4. Escaleras: no subir', '5. Café después de 3: NO', '6. No salir antes de 6'].forEach((r, i) => g.fillText(r, 18, 90 + i * 40));
});

// ------------------------------------------------------------------ personajes
function cara(cab, z, piel, o = {}) {
  const ojos = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(s * .07, .03, z); cab.add(e);
    const b = bola(o.ojo || .05, 0xf8f6ee, 0, 0, 0, e, 2, .01); b.scale.z = .45;
    const iris = bola((o.ojo || .05) * .5, o.iris || 0x4a2c16, 0, 0, .02, e, 1, 0); iris.scale.z = .4;
    const pup = bola((o.ojo || .05) * .28, 0x0b0b0b, 0, 0, .03, e, 1, 0); pup.scale.z = .4;
    const negro = bola((o.ojo || .05) * .95, 0x050505, 0, 0, .006, e, 2, 0); negro.scale.z = .5; negro.visible = false;
    caja(.08, .016, .02, o.ceja || 0x2a2018, 0, .07, .01, e, 0).rotation.z = s * -.12;
    ojos.push({ b, iris, pup, negro });
  }
  bola(.035, piel, 0, -.035, z + .03, cab, 1, .01);
  for (const s of [-1, 1]) { const m = bola(.035, 0xe88a8a, s * .11, -.06, z - .02, cab, 1, 0); m.scale.z = .4; }
  const boca = caja(.07, .02, .02, 0x6a1414, 0, -.11, z + .01, cab, .008);
  const sonrisa = new THREE.Mesh(new THREE.TorusGeometry(.07, .012, 6, 16, PI), mat(0x0c0a0e)); sonrisa.position.set(0, -.08, z + .015); sonrisa.rotation.z = PI; sonrisa.visible = false; cab.add(sonrisa);
  return { ojos, boca, sonrisa };
}

function crearRosa() {
  const g = new THREE.Group(); scene.add(g);
  const piel = 0xb9774a;
  caja(.46, .62, .3, 0x3f6fae, 0, 1.08, 0, g);                         // uniforme azul
  caja(.4, .5, .02, 0xdfe7f2, 0, 1.0, .16, g, .01);                    // mandil
  caja(.48, .7, .32, 0x2e3b55, 0, .42, 0, g);                           // falda
  bola(.1, 0x3f6fae, -.24, 1.3, 0, g, 0); bola(.1, 0x3f6fae, .24, 1.3, 0, g, 0);
  const brazoD = new THREE.Group(); brazoD.position.set(.27, 1.3, 0); g.add(brazoD);
  caja(.09, .5, .1, 0x3f6fae, 0, -.25, 0, brazoD); bola(.05, piel, 0, -.52, 0, brazoD, 1);
  caja(.09, .5, .1, 0x3f6fae, -.27, 1.05, 0, g); bola(.05, piel, -.27, .78, 0, g, 1);
  const taza = new THREE.Group(); taza.position.set(0, -.6, .1); brazoD.add(taza);
  cilindro(.045, .09, 0xf4f1e8, 0, 0, 0, taza, 'y', .008, .04); cilindro(.04, .01, 0x3a1e10, 0, .045, 0, taza, 'y', 0);
  taza.visible = false;
  const cab = new THREE.Group(); cab.position.set(0, 1.6, 0); g.add(cab);
  bola(.06, piel, 0, -.14, 0, cab, 1, .01);
  bola(.18, piel, 0, 0, 0, cab, 2, .016);
  const pelo = new THREE.Mesh(new THREE.SphereGeometry(.188, 12, 8, 0, 2 * PI, 0, PI * .42), mat(0x3a2a22)); pelo.rotation.x = -.3; borde(pelo, .012); cab.add(pelo);
  bola(.08, 0x3a2a22, 0, .1, -.15, cab, 1);
  const gorro = cilindro(.17, .06, 0x3f6fae, 0, .15, -.02, cab, 'y', .01); gorro.rotation.x = -.25;
  const c = cara(cab, .155, piel);
  // carrito de limpieza
  const carro = new THREE.Group(); scene.add(carro);
  caja(.5, .06, .8, 0x6a6e74, 0, .18, 0, carro); caja(.5, .06, .8, 0x6a6e74, 0, .7, 0, carro);
  for (const [x, z] of [[-.22, -.36], [.22, -.36], [-.22, .36], [.22, .36]]) caja(.03, .55, .03, 0x6a6e74, x, .45, z, carro, .008);
  cilindro(.17, .3, 0xf2c230, 0, .9, -.18, carro, 'y', .012, .15);
  caja(.03, 1.3, .03, 0xa07040, .1, 1.1, .2, carro, .008).rotation.z = .15;
  caja(.16, .2, .12, 0x3aa05a, -.12, .85, .2, carro, .01);
  M.rosa = { g, cab, brazoD, taza, carro, ...c };
}

function crearErnesto() {
  const g = new THREE.Group(); g.position.set(.3, 0, 6.9); scene.add(g);
  const piel = 0xa86a40;
  caja(.5, .7, .3, 0x6b4a2e, 0, 1.12, 0, g); caja(.44, .8, .28, 0x2b2f3a, 0, .4, 0, g);
  bola(.11, 0x6b4a2e, -.26, 1.38, 0, g, 0); bola(.11, 0x6b4a2e, .26, 1.38, 0, g, 0);
  caja(.1, .55, .11, 0x6b4a2e, -.29, 1.1, 0, g); caja(.1, .55, .11, 0x6b4a2e, .29, 1.1, 0, g);
  caja(.12, .14, .02, 0xd8d8d0, 0, 1.38, .16, g, .006);
  const cab = new THREE.Group(); cab.position.set(0, 1.7, 0); g.add(cab);
  bola(.06, piel, 0, -.14, 0, cab, 1, .01); bola(.18, piel, 0, 0, 0, cab, 2, .016);
  cilindro(.19, .09, 0x1f2a44, 0, .13, 0, cab, 'y', .012); caja(.2, .025, .14, 0x1f2a44, 0, .09, .18, cab);
  const c = cara(cab, .155, piel, { ceja: 0x3a3a3a });
  caja(.15, .035, .03, 0x3a3a3a, 0, -.075, .165, cab, .008);                      // bigote
  M.ernesto = { g, cab, ...c };
}

function silueta(x, y, z, alto = 1.9) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  const m = new THREE.MeshBasicMaterial({ color: 0x000000 });
  const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(.5, alto * .55, .28), m); cuerpo.position.y = alto * .5; g.add(cuerpo);
  const cab = new THREE.Mesh(new THREE.IcosahedronGeometry(.17, 1), m); cab.position.y = alto * .87; g.add(cab);
  for (const s of [-1, 1]) {
    const brazo = new THREE.Mesh(new THREE.BoxGeometry(.1, alto * .5, .1), m); brazo.position.set(s * .3, alto * .5, 0); g.add(brazo);
    const pierna = new THREE.Mesh(new THREE.BoxGeometry(.16, alto * .4, .16), m); pierna.position.set(s * .12, alto * .2, 0); g.add(pierna);
    const ojo = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff6d0 })); ojo.position.set(s * .06, alto * .88, .16); g.add(ojo);
  }
  g.userData.brazo = g.children[2];
  g.visible = false; return g;
}

function maniqui(x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  const c = 0xefe8dc;
  cilindro(.22, .04, 0x2a2a2a, 0, .02, 0, g, 'y', .01); cilindro(.02, .35, 0x2a2a2a, 0, .2, 0, g, 'y', .006);
  caja(.13, .78, .13, c, -.09, .78, 0, g, .012); caja(.13, .78, .13, c, .09, .78, 0, g, .012);
  caja(.4, .55, .22, c, 0, 1.45, 0, g, .014).scale.set(1, 1, 1);
  caja(.34, .22, .2, c, 0, 1.12, 0, g, .012);
  for (const s of [-1, 1]) { const b = caja(.09, .62, .09, c, s * .26, 1.38, 0, g, .01); b.rotation.z = s * .12; g.userData['brazo' + s] = b; }
  cilindro(.05, .12, c, 0, 1.78, 0, g, 'y', .01);
  const cab = bola(.13, c, 0, 1.96, 0, g, 2, .014); cab.scale.y = 1.25;
  g.userData.cab = cab;
  return g;
}

// ------------------------------------------------------------------ construcción del centro comercial
const Z_ENT = 8, Z_FIN = -38, Z_ENTRE = -30;
function tienda(lado, z0, z1, nombre, fondo, color, relleno) {
  const x0 = lado * 6, x1 = lado * 11, zc = (z0 + z1) / 2, largo = z0 - z1;
  caja(5, .05, largo, 0xbdb3a0, lado * 8.5, -.02, zc, null, 0);
  caja(.1, 4, largo, 0xd8d2c4, x1, 2, zc, null, 0);
  caja(5, .1, largo, 0xe6e0d2, lado * 8.5, 4, zc, null, 0);
  caja(5, 4, .1, 0xcfc8b8, lado * 8.5, 2, z0, null, 0); caja(5, 4, .1, 0xcfc8b8, lado * 8.5, 2, z1, null, 0);
  // fachada: marco, vidrio y letrero
  caja(.18, 4, .18, 0x3b3e45, x0, 2, z0 - .09); caja(.18, 4, .18, 0x3b3e45, x0, 2, z1 + .09);
  caja(.18, .12, largo, 0x3b3e45, x0, .06, zc);
  const vidrio = new THREE.MeshBasicMaterial({ color: 0x9fc3d8, transparent: true, opacity: .14, depthWrite: false, side: THREE.DoubleSide });
  plano(largo, 3.9, vidrio, x0, 2, zc, PI / 2);
  const t = letrero(nombre, fondo, color, 768, 128, 70);
  const l = new THREE.Mesh(new THREE.BoxGeometry(.12, .7, largo - .6), toon(t)); l.position.set(x0 - lado * .12, 4.45, zc); borde(l, .02); scene.add(l);
  const luz = new THREE.Mesh(new THREE.BoxGeometry(2.4, .03, largo * .6), new THREE.MeshBasicMaterial({ color: 0xfff1cc })); luz.position.set(lado * 8.5, 3.96, zc); scene.add(luz);
  relleno && relleno(lado, z0, z1);
}

function construir() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070912);
  M.hemi = new THREE.HemisphereLight(0xfff2dc, 0x4a4038, 1.35); scene.add(M.hemi);
  M.sol = new THREE.DirectionalLight(0xffffff, 1.3); M.sol.position.set(2, 6, 3); scene.add(M.sol);

  // pasillo principal
  const piso = new THREE.Mesh(new THREE.BoxGeometry(12, .05, Z_ENT - Z_FIN), toon(texPiso)); piso.position.set(0, -.025, (Z_ENT + Z_FIN) / 2); scene.add(piso);
  caja(12.4, .1, Z_ENT + 26, 0xe9e3d6, 0, 6.05, (Z_ENT - 26) / 2, null, 0);
  caja(12.4, .1, Z_FIN * -1 - 26, 0xe9e3d6, 0, 7.6, (-26 + Z_FIN) / 2, null, 0);          // techo alto sobre el entrepiso
  caja(12.4, 1.6, .2, 0xe3dccd, 0, 6.85, -26, null, .02);
  for (const l of [-1, 1]) caja(.2, 1.6, 12, 0xe3dccd, l * 6.1, 6.85, -32, null, .02);
  caja(12.4, 1.6, .2, 0xd7cfbe, 0, 6.85, Z_FIN, null, .02);
  M.lucesTecho = [];
  for (let z = 6; z > Z_ENTRE; z -= 3) for (const x of [-3, 3]) {
    const l = new THREE.Mesh(new THREE.BoxGeometry(1.4, .04, .5), new THREE.MeshBasicMaterial({ color: 0xfff6de })); l.position.set(x, 5.98, z); scene.add(l); M.lucesTecho.push(l);
  }
  for (const lado of [-1, 1]) {
    caja(.2, 1.9, Z_ENT - Z_FIN, 0xe3dccd, lado * 6.1, 5.05, (Z_ENT + Z_FIN) / 2, null, .02);    // muro sobre tiendas
    caja(.2, 4.1, 6, 0xd7cfbe, lado * 6.1, 2.05, 5, null, .02);                                   // muro de entrada
    caja(.2, 4.1, Z_ENTRE + 22 - .1, 0xd7cfbe, lado * 6.1, 2.05, -26, null, .02);                 // muro del fondo
    for (let z = 8; z > Z_FIN; z -= 8) caja(.4, 6, .4, 0xcfc6b2, lado * 5.9, 3, z);                 // columnas
  }
  // tiendas
  tienda(-1, 2, -6, 'CAFÉ AROMA', '#4a2c1c', '#ffd9a0', (l, z0, z1) => {
    for (const z of [-1, -4]) { cilindro(.35, .05, 0x8a5a3a, -8, .75, z); cilindro(.04, .72, 0x333, -8, .37, z); cilindro(.18, .05, 0x2a2a2a, -8.6, .45, z); }
    caja(1.4, 1.1, .6, 0x6a3e24, -10, .55, -2.5);
  });
  tienda(-1, -6, -14, 'MODA ELENA', '#1c1c22', '#f2e6d8');
  tienda(-1, -14, -22, 'JUGUETES TOTO', '#e8452c', '#fff4c2', () => {
    semilla = 9; for (let i = 0; i < 14; i++) caja(.4, .4, .4, [0xe84a3c, 0x3a8ae8, 0xf2c230, 0x3ac06a][i % 4], -7.2 - rnd() * 3, .2 + Math.floor(i / 7) * .42, -15 - rnd() * 6);
  });
  tienda(1, 2, -6, 'ZAPATOS PASO', '#203a60', '#ffffff', () => {
    for (let k = 0; k < 3; k++) { caja(.3, 2.4, 3.5, 0xd8d0c0, 10.7, 1.2, -1 - k * 0); for (let j = 0; j < 5; j++) caja(.28, .14, .3, [0xc23a2a, 0x2a2a2a, 0xe8e2d4][j % 3], 10.4, .5 + j * .45, -.2 - k * 1.1); }
  });
  tienda(1, -6, -14, 'ELECTRÓNICA', '#0e3a50', '#7fe0ff', () => {
    for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) {
      const tv = caja(.08, .7, 1.2, 0x111, 10.8, 1.2 + i * .9, -7.5 - j * 1.6, null, .015);
      plano(1.1, .6, new THREE.MeshBasicMaterial({ color: [0x3a6ae8, 0x2ab0a0, 0x7a4ae8][(i + j) % 3] }), 10.74, 1.2 + i * .9, -7.5 - j * 1.6, -PI / 2);
    }
  });
  tienda(1, -14, -22, 'FARMACIA +', '#ffffff', '#1a9a4a');

  // tienda de maniquíes: reja y maniquíes
  M.reja = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.9), new THREE.MeshBasicMaterial({ map: texReja, transparent: true, alphaTest: .4, side: THREE.DoubleSide, color: 0xc8ccd2 }));
  M.reja.position.set(-6.05, 1.95, -10); M.reja.rotation.y = PI / 2; scene.add(M.reja);
  caja(.3, .3, 3.3, 0x5a5e66, -6.1, 4.05, -10);
  const luzMod = new THREE.Mesh(new THREE.BoxGeometry(1.2, .03, 1.2), new THREE.MeshBasicMaterial({ color: 0xffe9c0 })); luzMod.position.set(-8.5, 3.96, -10); scene.add(luzMod);
  M.maniquies = [maniqui(-6.9, -7.2), maniqui(-6.9, -12.8), maniqui(-9.6, -10), maniqui(-10.1, -8.4)];
  caja(1.6, .2, 1.6, 0x2a2a30, -7, .1, -7.2, null, .015); caja(1.6, .2, 1.6, 0x2a2a30, -7, .1, -12.8, null, .015);

  // banca, macetas, botes
  for (const [x, z] of [[-2.6, -3], [2.6, -9], [-2.6, -21]]) { caja(1.8, .1, .5, 0x8a5a3a, x, .48, z); caja(.1, .45, .45, 0x3a3a3a, x - .8, .22, z); caja(.1, .45, .45, 0x3a3a3a, x + .8, .22, z); }
  for (const [x, z] of [[2.5, -1], [-2.5, -14], [2.2, -32]]) { cilindro(.45, .7, 0xc9b28a, x, .35, z, null, 'y', .02, .38); bola(.5, 0x3f8f45, x, 1.1, z, null, 1); bola(.35, 0x4fa850, x + .2, 1.45, z - .1, null, 1); }
  // banderines del techo
  semilla = 3;
  for (let z = 4; z > -26; z -= 6) { const b = caja(2.6, .9, .04, [0xe84a3c, 0x3a8ae8, 0xf2c230][Math.floor(rnd() * 3)], 0, 5.2, z, null, .02); b.material = toon(letrero('OFERTAS', ['#e84a3c', '#3a8ae8', '#e8a030'][Math.floor(z / 6 + 9) % 3], '#fff', 256, 90, 48)); }

  // escaleras eléctricas hacia el entrepiso
  const ang = Math.atan2(4.5, 13), L = Math.hypot(4.5, 13);
  const esc = new THREE.Group(); esc.position.set(3.5, 2.25, -23.5); esc.rotation.x = ang; scene.add(esc);
  M.escalones = new THREE.Mesh(new THREE.BoxGeometry(1.3, .3, L), toon(texEscalon)); borde(M.escalones, .02); esc.add(M.escalones);
  for (const s of [-1, 1]) { caja(.12, 1.0, L + .4, 0xd8dde2, s * .72, .5, 0, esc); caja(.16, .08, L + .6, 0x141414, s * .72, 1.04, 0, esc); }
  caja(1.6, .5, L * .95, 0x9aa0a6, 0, -.45, 0, esc);
  caja(1.6, .06, 1.2, 0x8a8f95, 3.5, .03, -16.6);
  // entrepiso y barandal
  caja(12.4, .35, Z_ENTRE - Z_FIN, 0xd7cfbe, 0, 4.5, (Z_ENTRE + Z_FIN) / 2);
  const vidrioB = new THREE.MeshBasicMaterial({ color: 0xa8d0e8, transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide });
  plano(12, 1.0, vidrioB, 0, 5.2, Z_ENTRE + .05); caja(12, .08, .1, 0x9aa0a6, 0, 5.72, Z_ENTRE + .05);
  caja(12.4, 1.4, .2, 0xd7cfbe, 0, 5.35, Z_FIN, null, .02);                        // pared del entrepiso
  const lE = new THREE.Mesh(new THREE.BoxGeometry(4, .04, 1), new THREE.MeshBasicMaterial({ color: 0xfff1cc })); lE.position.set(3, 5.96, -34); scene.add(lE);
  plano(4, 1.2, new THREE.MeshBasicMaterial({ color: 0xe8dcc0 }), 3.3, 5.2, Z_FIN + .12);
  M.figuraArriba = silueta(1.4, 4.68, -31.0, 1.85);

  // cine al fondo (debajo del entrepiso)
  caja(12.4, 4.4, .3, 0x3a1218, 0, 2.2, Z_FIN, null, .02);
  const marquesina = new THREE.Mesh(new THREE.BoxGeometry(7, 1.2, .3), toon(texCine)); marquesina.position.set(0, 3.55, Z_FIN + .35); borde(marquesina, .03); scene.add(marquesina);
  M.marquesina = marquesina;
  for (const s of [-1, 1]) {
    caja(1.15, 2.4, .1, 0x1a0c0e, s * .62, 1.2, Z_FIN + .2, null, .03);
    bola(.12, 0x0a0a0a, s * .62, 1.7, Z_FIN + .27, null, 1, .02).scale.z = .3;
  }
  [['LA CASA\nDEL FONDO', '#2a3a6a', '#0a0a1a'], ['NOCHE\nSIN LUNA', '#6a2a2a', '#140808'], ['EL ÚLTIMO\nPISO', '#2a5a3a', '#081408'], ['NO\nCONTESTES', '#5a2a6a', '#100814']]
    .forEach(([t, a, b], i) => { const p = new THREE.Mesh(new THREE.BoxGeometry(1, 1.5, .06), toon(texPoster(t, a, b))); p.position.set([-4.6, -2.8, 2.8, 4.6][i], 1.7, Z_FIN + .2); borde(p, .02); scene.add(p); });
  caja(1.4, 2.2, 1.0, 0x7a1420, -4.6, 1.1, Z_FIN + 1.2);
  const taq = new THREE.Mesh(new THREE.BoxGeometry(1.1, .3, .05), toon(letrero('TAQUILLA', '#ffd34a', '#7a1420', 256, 64, 40))); taq.position.set(-4.6, 2.05, Z_FIN + 1.73); borde(taq, .01); scene.add(taq);

  // entrada principal (cristal) y exterior
  for (const x of [-6, -4.5, -1.5, 1.5, 4.5, 6]) caja(.14, 4, .14, 0x3b3e45, x, 2, Z_ENT);
  caja(12.2, .16, .16, 0x3b3e45, 0, 4, Z_ENT); caja(12.2, 2, .2, 0xd7cfbe, 0, 5, Z_ENT);
  const vidrioE = new THREE.MeshBasicMaterial({ color: 0xaecde0, transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide });
  for (const x of [-5.25, -3, 3, 5.25]) plano(x === -3 || x === 3 ? 3 : 1.5, 3.9, vidrioE, x, 2, Z_ENT);
  M.puertas = [-.75, .75].map(x => { const g = new THREE.Group(); g.position.set(x, 0, Z_ENT); scene.add(g); plano(1.5, 3.9, vidrioE, 0, 2, 0, 0, g); caja(.06, 3.9, .06, 0x3b3e45, x < 0 ? .72 : -.72, 2, 0, g, .01); caja(.05, .5, .05, 0xb8bcc2, x < 0 ? .62 : -.62, 1.2, .05, g, .008); g.userData.x0 = x; return g; });
  const ent = new THREE.Mesh(new THREE.BoxGeometry(3, .45, .08), toon(letrero('PLAZA LUNA', '#1e2a4a', '#ffe08a', 512, 80, 54))); ent.position.set(0, 4.6, Z_ENT - .15); borde(ent, .02); scene.add(ent);
  M.exteriorPiso = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshBasicMaterial({ color: 0x15171f })); M.exteriorPiso.rotation.x = -PI / 2; M.exteriorPiso.position.set(0, -.01, 28); scene.add(M.exteriorPiso);
  M.cielo = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), new THREE.MeshBasicMaterial({ color: 0x0a0e22 })); M.cielo.position.set(0, 10, 36); M.cielo.rotation.y = PI; scene.add(M.cielo);
  M.faroles = [];
  for (const x of [-7, 7]) { caja(.12, 4, .12, 0x2a2a2a, x, 2, 14, null, .015); const f = bola(.22, 0xffd27a, x, 4.1, 14, null, 1, .015); f.material = new THREE.MeshBasicMaterial({ color: 0xffd27a }); M.faroles.push(f); }
  semilla = 5; for (let i = 0; i < 6; i++) { const w = 4 + rnd() * 5, h = 5 + rnd() * 8; const b = caja(w, h, 3, 0x1c2034, -16 + i * 6.5, h / 2, 30, null, 0); b.material = new THREE.MeshBasicMaterial({ color: 0x141828 }); M.faroles.push(b); }
  // parada de autobús iluminada al otro lado de la calle: la silueta se recorta contra ella
  M.parada = plano(4.5, 2.6, new THREE.MeshBasicMaterial({ color: 0x9cc0e8 }), 0, 1.5, 14, PI);
  caja(4.7, .15, .3, 0x2a2a2a, 0, 2.9, 14.05, null, .02);
  M.figuraPuerta = silueta(.55, 0, 10.3, 1.95);

  // cuarto de seguridad (aparte, en x = 30)
  const X = 30;
  caja(4, .05, 4, 0x55585e, X, -.02, 0, null, 0); caja(4.2, .08, 4.2, 0xd8d8d2, X, 3, 0, null, 0);
  caja(.1, 3, 4, 0x8a96a2, X - 2, 1.5, 0, null, .02); caja(4, 3, .1, 0x8a96a2, X, 1.5, -2, null, .02); caja(4, 3, .1, 0x8a96a2, X, 1.5, 2, null, .02);
  caja(.1, 3, 1.2, 0x8a96a2, X + 2, 1.5, -1.4, null, .02); caja(.1, .8, 1.6, 0x8a96a2, X + 2, 2.6, .6, null, .02); caja(.1, 3, .6, 0x8a96a2, X + 2, 1.5, 1.7, null, .02);
  caja(.12, 2.2, .12, 0x3a3e46, X + 2, 1.1, -.2); caja(.12, 2.2, .12, 0x3a3e46, X + 2, 1.1, 1.4);
  plano(3, 3, new THREE.MeshBasicMaterial({ color: 0x0a0b10 }), X + 3, 1.5, .6, -PI / 2);           // pasillo oscuro tras la puerta
  const fl = new THREE.Mesh(new THREE.BoxGeometry(1.6, .04, .3), new THREE.MeshBasicMaterial({ color: 0xf6fbff })); fl.position.set(X, 2.96, -.4); scene.add(fl);
  caja(3.2, .08, .8, 0x5a4a3a, X, .76, -1.55); caja(.08, .74, .7, 0x3a3a3a, X - 1.5, .38, -1.55); caja(.08, .74, .7, 0x3a3a3a, X + 1.5, .38, -1.55);
  caja(.7, .04, .22, 0x222222, X, .82, -1.3, null, .01);                                              // teclado
  cilindro(.05, .1, 0xf0f0e8, X + .8, .85, -1.3, null, 'y', .01, .045);                               // café frío
  const reg = new THREE.Mesh(new THREE.BoxGeometry(.5, .66, .02), toon(texReglas)); reg.position.set(X - 1.3, 1.85, -1.94); borde(reg, .01); scene.add(reg);
  caja(.5, .8, .5, 0x2a3a6a, X + .2, .45, .1);                                                        // silla
  caja(.5, .7, .1, 0x2a3a6a, X + .2, 1.0, .38);
  // monitores con las cámaras en vivo
  M.camaras = [];
  const defs = [
    { p: [4.8, 4.4, 3.2], m: [.4, 1.3, 10.5], n: 'CAM 1 · ENTRADA' },
    { p: [-6.5, 3.6, -6.5], m: [-9, .9, -11.2], n: 'CAM 2 · MODA ELENA' },
    { p: [5, 4, -24], m: [0, 1.6, -38], n: 'CAM 3 · CINE' },
    { p: [-4.5, 4.6, -11], m: [3.5, 2.2, -24], n: 'CAM 4 · ESCALERAS' },
  ];
  M.pantallas = [];
  defs.forEach((d, i) => {
    const cam = new THREE.PerspectiveCamera(70, 16 / 9, .05, 80); cam.position.set(...d.p); cam.lookAt(...d.m);
    const rt = new THREE.WebGLRenderTarget(512, 288); rt.texture.colorSpace = THREE.SRGBColorSpace;
    const x = X + (i % 2 ? .37 : -.37), y = i < 2 ? 1.62 : 1.16;
    caja(.7, .42, .1, 0x1a1a1e, x, y, -1.82, null, .015);
    plano(.64, .36, new THREE.MeshBasicMaterial({ map: rt.texture, color: 0xc8f0d0 }), x, y, -1.765);
    const et = textura(512, 288, () => {}); const pe = plano(.64, .36, new THREE.MeshBasicMaterial({ map: et, transparent: true }), x, y, -1.76);
    M.camaras.push({ cam, rt, et, nombre: d.n, pos: [x, y, -1.76] });
  });
  caja(1.6, .1, .3, 0x1a1a1e, X, .87, -1.8);
}

function pintarEtiquetas(t, hora) {
  for (const c of M.camaras) {
    const g = c.et.lienzo.getContext('2d'); g.clearRect(0, 0, 512, 288);
    g.fillStyle = 'rgba(0,0,0,.08)'; for (let y = 0; y < 288; y += 4) g.fillRect(0, y, 512, 2);
    g.font = `bold 26px ${FUENTE}`; g.fillStyle = '#fff'; g.shadowColor = '#000'; g.shadowBlur = 4;
    g.fillText(c.nombre, 16, 36); g.textAlign = 'right'; g.fillText(hora, 496, 276); g.textAlign = 'left';
    if (Math.floor(t * 2) % 2) { g.fillStyle = '#ff3030'; g.beginPath(); g.arc(486, 26, 10, 0, 2 * PI); g.fill(); }
    g.shadowBlur = 0; c.et.needsUpdate = true;
  }
}

// ------------------------------------------------------------------ objetos en la mano (radio y teléfono)
function mano(par, objeto) {
  const piel = 0xe0904c;
  caja(.07, .1, .025, piel, -.012, -.03, -.022, par, .004);
  for (let i = 0; i < 4; i++) caja(.03, .021, .024, piel, -.048, .02 - i * .023, -.004, par, .004);
  caja(.02, .05, .02, piel, .045, -.045, -.004, par, .004).rotation.z = .35;
  caja(.075, .075, .3, 0x1f2a44, -.03, -.1, -.13, par, .005).rotation.x = .9;
}
function crearRadio() {
  const g = new THREE.Group(); camera.add(g);
  const r = new THREE.Group(); g.add(r);
  caja(.068, .13, .036, 0x24262b, 0, 0, 0, r, .005);
  cilindro(.007, .1, 0x111111, -.022, .11, 0, r, 'y', .004);
  const rej = textura(64, 64, (c) => { c.fillStyle = '#1a1b1f'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#3a3c42'; for (let y = 4; y < 64; y += 8) for (let x = 4; x < 64; x += 8) c.fillRect(x, y, 4, 4); });
  plano(.05, .05, new THREE.MeshBasicMaterial({ map: rej }), 0, -.025, .0185, 0, r);
  const lcd = plano(.04, .018, new THREE.MeshBasicMaterial({ map: letrero('CH 1', '#c8a040', '#2a2000', 128, 56, 36) }), 0, .03, .0185, 0, r);
  M.led = new THREE.Mesh(new THREE.SphereGeometry(.005, 6, 4), new THREE.MeshBasicMaterial({ color: 0x113311 })); M.led.position.set(.022, .058, .012); r.add(M.led);
  caja(.012, .03, .012, 0xd8302a, .028, .07, 0, r, .003);
  mano(r);
  r.rotation.set(-.1, .2, -.08);
  M.radio = g;
}
function crearTelefono() {
  const g = new THREE.Group(); camera.add(g);
  const tel = new THREE.Group(); g.add(tel);
  caja(.082, .165, .01, 0x121216, 0, 0, 0, tel, .004);
  M.pantalla = textura(300, 600, () => {});
  plano(.074, .152, new THREE.MeshBasicMaterial({ map: M.pantalla, toneMapped: false }), 0, 0, .0056, 0, tel);
  mano(tel);
  tel.rotation.set(-.12, -.08, .1);
  M.tel = g;
}
function pintarLlamada(t, t0) {
  const g = M.pantalla.lienzo.getContext('2d'), w = 300, h = 600;
  const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#1f3a4a'); l.addColorStop(1, '#0a1218'); g.fillStyle = l; g.fillRect(0, 0, w, h);
  g.fillStyle = '#5a7a8a'; g.beginPath(); g.arc(w / 2, 170, 62, 0, 2 * PI); g.fill();
  g.fillStyle = '#dfeaf0'; g.beginPath(); g.arc(w / 2, 150, 26, 0, 2 * PI); g.fill(); g.beginPath(); g.arc(w / 2, 220, 44, PI, 2 * PI); g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `bold 26px ${FUENTE}`; g.fillText((P.chat || {}).nombre || 'Llamada', w / 2, 290);
  const s = Math.max(0, Math.floor(t - t0)); g.font = `22px ${FUENTE}`; g.fillStyle = '#b8d0dc';
  g.fillText(`00:${String(s).padStart(2, '0')}`, w / 2, 326);
  g.fillStyle = '#e8402c'; g.beginPath(); g.arc(w / 2, 500, 36, 0, 2 * PI); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath(); g.arc(w / 2, 512, 16, PI * 1.15, PI * 1.85); g.stroke();
  M.pantalla.needsUpdate = true;
}

// ------------------------------------------------------------------ cámara
const POSES = {
  entrada_dentro: { p: [0, 1.65, 6.4], m: [0, 1.5, -30], fov: 64 },
  pasillo:        { p: [-1.2, 1.65, 1], m: [-.3, 1.4, -30], fov: 64 },
  pasillo_atras:  { p: [.6, 1.65, -26], m: [0, 1.5, 8], fov: 64 },
  cine_lejos:     { p: [0, 1.65, -12], m: [0, 2.2, -38], fov: 58 },
  cine:           { p: [-.4, 1.65, -25], m: [0, 2.0, -38], fov: 62 },
  cine_cerca:     { p: [0, 1.65, -33.6], m: [0, 1.75, -38], fov: 58 },
  maniquies:      { p: [-2.2, 1.65, -8.6], m: [-7.5, 1.3, -10.4], fov: 64 },
  maniquies_cerca:{ p: [-4.5, 1.65, -9.8], m: [-7.5, 1.45, -10.1], fov: 54 },
  escaleras:      { p: [-.6, 1.65, -11], m: [3.5, 2.3, -24], fov: 62 },
  escaleras_arriba:{ p: [.4, 1.65, -17], m: [1.4, 5.2, -31.2], fov: 52 },
  entrada:        { p: [0, 1.65, 4], m: [0, 1.5, 10], fov: 62 },
  entrada_cerca:  { p: [0, 1.65, 6.6], m: [0, 1.65, 10.3], fov: 52 },
  rosa_pasillo:   { p: [0, 1.65, 4.6], m: [1.6, 1.5, 1.8], fov: 56 },
  ernesto:        { p: [-.2, 1.65, 3.6], m: [.3, 1.6, 6.9], fov: 54 },
  sala:           { p: [30, 1.52, .95], m: [30, 1.3, -1.8], fov: 58 },
  rosa_sala:      { p: [29.7, 1.52, .55], m: [31.3, 1.45, .75], fov: 56 },
  rosa_falsa:     { p: [30.5, 1.52, .72], m: [31.3, 1.52, .78], fov: 44 },
  monitor1:       { p: [29.63, 1.62, -1.05], m: [29.63, 1.62, -1.76], fov: 44 },
  monitor2:       { p: [30.37, 1.62, -1.05], m: [30.37, 1.62, -1.76], fov: 44 },
  monitor3:       { p: [29.63, 1.16, -1.05], m: [29.63, 1.16, -1.76], fov: 44 },
  monitor4:       { p: [30.37, 1.16, -1.05], m: [30.37, 1.16, -1.76], fov: 44 },
};
const MANO = ['radio', 'telefono'];
const bloqueEn = t => { let i = 0; P.bloques.forEach((b, k) => { if (b.inicio <= t) i = k; }); return i; };
function poseDe(i) {
  // "radio" y "telefono" usan el lugar del último plano normal, mirando un poco hacia abajo
  let k = i; while (k > 0 && MANO.includes(P.bloques[k].camara)) k--;
  const base = POSES[P.bloques[k].camara] || POSES.pasillo;
  if (!MANO.includes(P.bloques[i].camara)) return base;
  const d = base.m.map((v, j) => v - base.p[j]), n = Math.hypot(...d);
  return { p: base.p, m: [base.p[0] + d[0] / n, base.p[1] - .45, base.p[2] + d[2] / n], fov: base.fov };
}
function camaraEn(t) {
  const i = bloqueEn(t), b = P.bloques[i], cur = poseDe(i), prev = i > 0 ? poseDe(i - 1) : cur;
  const dist = Math.hypot(...cur.p.map((v, j) => v - prev.p[j]));
  const dur = b.transicion ?? (dist > 9 ? 0 : .6 + dist * .22);
  const k = dur <= .02 ? 1 : ease((t - b.inicio) / Math.min(3.2, dur));
  const p = cur.p.map((v, j) => lerp(prev.p[j], v, k)), m = cur.m.map((v, j) => lerp(prev.m[j], v, k));
  const anda = dist > .8 && k > 0 && k < 1 ? Math.sin((t - b.inicio) * 9) * .03 : 0;      // paso al caminar
  const emp = .05 * ease((t - b.inicio) / Math.max(.5, b.fin - b.inicio));
  const d = m.map((v, j) => v - p[j]), n = Math.hypot(...d);
  return { p: [p[0] + d[0] / n * emp, p[1] + anda + d[1] / n * emp, p[2] + d[2] / n * emp], m, fov: lerp(prev.fov, cur.fov, k), corte: dur <= .02 };
}
function estado(t) {
  const e = { reja: 'cerrada', maniquies: 0, escaleras: false, rosa: null, rosa_rara: false, cafe: false, figura_puerta: false, figura_arriba: false, manana: false, ernesto: false, puertas: false, hora: '11:00 PM', t_hora: -9 };
  for (const b of P.bloques) {
    if (b.inicio > t) break;
    for (const k of Object.keys(e)) if (k in b) e[k] = b[k];
    if (b.hora) e.t_hora = b.inicio;
  }
  return e;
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
    const y0 = H * (vert ? .72 : .885) - (lineas.length - 1) * size * .6;
    g2.globalAlpha = clamp((t - a) / .08);
    lineas.forEach((ln, i) => {
      const y = y0 + i * size * 1.2;
      g2.lineWidth = size * .2; g2.strokeStyle = '#000'; g2.strokeText(ln, W / 2, y);
      g2.fillStyle = `rgb(${(col || [255, 255, 255]).join(',')})`; g2.fillText(ln, W / 2, y);
    });
    g2.globalAlpha = 1; return;
  }
}
function reloj(e, t) {
  const s = Math.min(W, H) / 1080;
  // reloj de la esquina (siempre visible)
  g2.font = `bold ${Math.round(40 * s)}px ${FUENTE}`; g2.textAlign = 'left'; g2.textBaseline = 'middle';
  const txt = e.hora, w = g2.measureText(txt).width + 70 * s;
  g2.fillStyle = 'rgba(0,0,0,.55)'; rrect(g2, 32 * s, 30 * s, w, 64 * s, 14 * s); g2.fill();
  g2.fillStyle = e.manana ? '#ffd34a' : '#ff4040'; g2.beginPath(); g2.arc(60 * s, 62 * s, 10 * s, 0, 2 * PI); g2.fill();
  g2.fillStyle = '#fff'; g2.fillText(txt, 80 * s, 63 * s);
  // tarjeta grande al cambiar de hora
  const lt = t - e.t_hora;
  if (lt >= 0 && lt < 2.4) {
    const a = Math.min(clamp(lt / .3), 1 - clamp((lt - 1.8) / .6));
    g2.globalAlpha = a; g2.fillStyle = 'rgba(0,0,0,.45)'; g2.fillRect(0, H * .36, W, H * .2);
    g2.font = `bold ${Math.round(120 * s)}px ${FUENTE}`; g2.textAlign = 'center'; g2.lineJoin = 'round';
    g2.lineWidth = 12 * s; g2.strokeStyle = '#000'; g2.strokeText(txt, W / 2, H * .46); g2.fillStyle = e.manana ? '#ffd34a' : '#ffffff'; g2.fillText(txt, W / 2, H * .46);
    g2.globalAlpha = 1;
  }
}
function vineta(fuerza) {
  const r = g2.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.hypot(W, H) * .58);
  r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, `rgba(0,0,0,${fuerza})`); g2.fillStyle = r; g2.fillRect(0, 0, W, H);
}

// ------------------------------------------------------------------ fotograma
window.renderAt = t => {
  const i = bloqueEn(t), b = P.bloques[i], e = estado(t);
  const c = camaraEn(t);
  const lt = t - b.inicio;
  camera.position.set(c.p[0] + Math.sin(t * .7) * .01, c.p[1] + Math.sin(t * 1.1) * .006, c.p[2]);
  camera.fov = H > W ? c.fov * 1.45 : c.fov; camera.updateProjectionMatrix();
  camera.lookAt(c.m[0] + Math.sin(t * .9) * .02, c.m[1] + Math.sin(t * 1.3) * .015, c.m[2]);
  if (b.temblor) camera.rotation.z += Math.sin(t * 31) * .008;

  // día o noche
  scene.background.setHex(e.manana ? 0xbfe2ff : 0x070912);
  M.cielo.material.color.setHex(e.manana ? 0x9fd2ff : 0x0a0e22);
  M.exteriorPiso.material.color.setHex(e.manana ? 0x9a9a94 : 0x2a3042);
  M.faroles.forEach(f => { if (f.material.color.getHex() !== 0xffd27a) f.material.color.setHex(e.manana ? 0x8a9ab0 : 0x141828); });
  M.parada.material.color.setHex(e.manana ? 0xdfe8f0 : 0x9cc0e8);
  M.hemi.intensity = e.manana ? 2.0 : 1.35;
  M.puertas.forEach(p => { const k = e.puertas ? ease((t - (P.bloques.find(q => q.puertas)?.inicio || 0)) / 1.5) : 0; p.position.x = p.userData.x0 + Math.sign(p.userData.x0) * 1.4 * k; });
  // tienda de maniquíes
  M.reja.position.y = e.reja === 'abierta' ? 5.5 : 1.95;
  const etapas = [
    [[-6.9, -7.2, PI / 2], [-6.9, -12.8, PI / 2], [-9.6, -10, PI / 2], [-10.1, -8.4, PI / 2]],
    [[-6.9, -7.2, PI / 2], [-6.9, -12.8, PI / 2], [-8.1, -10, PI / 2], [-10.1, -8.4, 2.2]],
    [[-6.9, -7.2, 1.2], [-6.9, -12.8, 1.9], [-6.9, -9.8, null], [-7.8, -9.1, null]],
    [[-6.9, -7.2, null], [-6.9, -12.8, null], [-6.3, -10.1, null], [-6.8, -10.9, null]],
  ];
  etapas[clamp(e.maniquies, 0, 3)].forEach(([x, z, ry], k) => {
    const mq = M.maniquies[k]; mq.position.set(x, 0, z);
    mq.rotation.y = ry ?? Math.atan2(camera.position.x - x, camera.position.z - z);
    const brazos = e.maniquies >= 3 ? -1.2 : 0; mq.userData['brazo-1'].rotation.x = brazos; mq.userData['brazo1'].rotation.x = brazos;
    mq.userData.cab.rotation.z = e.maniquies >= 2 ? .35 : 0;
  });
  // escaleras eléctricas y figuras
  if (e.escaleras) M.escalones.material.map.offset.y = -t * .6;
  M.figuraArriba.visible = e.figura_arriba;
  M.figuraArriba.userData.brazo.rotation.z = Math.sin(t * 3) * .6 + .8;
  M.figuraPuerta.visible = e.figura_puerta && !e.manana;
  M.figuraPuerta.userData.brazo.rotation.z = Math.sin(t * 4) * .5 + .9;
  M.marquesina.material.color.setScalar(.85 + .15 * Math.sin(t * 6));
  // Doña Rosa
  const R = M.rosa, lugares = { sala: [31.3, .75], pasillo: [1.6, 1.8], pasillo_lejos: [-3, -16] };
  R.g.visible = R.carro.visible = !!e.rosa;
  if (e.rosa) {
    const [x, z] = lugares[e.rosa]; R.g.position.set(x, 0, z);
    R.g.rotation.y = e.rosa === 'pasillo_lejos' ? PI * .8 : Math.atan2(camera.position.x - x, camera.position.z - z);
    R.carro.position.set(x + (e.rosa === 'sala' ? 1.2 : .7), 0, z - .4); R.carro.visible = e.rosa !== 'sala';
    R.cab.rotation.z = e.rosa_rara ? .3 : 0;
    R.ojos.forEach(o => { o.negro.visible = e.rosa_rara; o.iris.visible = o.pup.visible = !e.rosa_rara; o.b.scale.y = (t % 3.3) < .12 ? .15 : 1; });
    R.sonrisa.visible = e.rosa_rara; R.boca.visible = !e.rosa_rara;
    R.boca.scale.y = habla('rosa', t) || habla('rosa_falsa', t) ? (.02 + .03 * Math.abs(Math.sin(t * 16))) / .02 : .7;
    R.taza.visible = e.cafe; R.brazoD.rotation.x = e.cafe ? -1.2 : (e.rosa === 'pasillo_lejos' ? -.4 + Math.sin(t * 2) * .3 : 0);
  }
  // Don Ernesto (de día)
  M.ernesto.g.visible = e.ernesto;
  if (e.ernesto) { M.ernesto.g.rotation.y = Math.atan2(camera.position.x - .3, camera.position.z - 6.9); M.ernesto.boca.scale.y = habla('ernesto', t) ? (.02 + .03 * Math.abs(Math.sin(t * 15))) / .02 : .7; M.ernesto.ojos.forEach(o => o.b.scale.y = (t % 3.9) < .12 ? .15 : 1); }
  // luces: en la noche algunas fallan
  M.lucesTecho.forEach((l, k) => l.visible = e.manana || !(k % 7 === 3 && Math.floor(t * 8 + k) % 9 === 0));
  // radio y teléfono en la mano
  const enMano = (cual) => { let k = 0; for (const q of P.bloques) if (q.camara === cual && t >= q.inicio - .2 && t < q.fin + .2) k = Math.max(k, ease((t - q.inicio + .2) / .45) * (1 - ease((t - q.fin) / .3))); return k; };
  const kr = enMano('radio'), kt = enMano('telefono');
  M.radio.visible = kr > .01; M.radio.position.set(.05, -.02 - (1 - kr) * .3, -.22);
  M.led.material.color.setHex(habla('radio', t) ? 0x40ff60 : 0x113311);
  M.tel.visible = kt > .01; M.tel.position.set(0, -.01 - (1 - kt) * .3, -.2);
  if (M.tel.visible) pintarLlamada(t, P.bloques.find(q => q.camara === 'telefono' && q.inicio <= t + .3)?.inicio || 0);

  // cámaras de seguridad (solo cuando estás en el cuarto)
  if (camera.position.x > 20) {
    pintarEtiquetas(t, e.hora);
    for (const cm of M.camaras) { renderer.setRenderTarget(cm.rt); renderer.render(scene, cm.cam); }
    renderer.setRenderTarget(null);
  }
  renderer.render(scene, camera);

  g2.clearRect(0, 0, W, H);
  vineta(e.manana ? .25 : .5);
  if (!e.manana) { g2.fillStyle = 'rgba(20,30,80,.13)'; g2.fillRect(0, 0, W, H); }   // tono azulado de noche
  let oscuro = b.oscuro || 0;
  if (b.parpadeo && [0, 2].includes(Math.floor(t * 12) % 5)) oscuro = Math.max(oscuro, .55);
  if (c.corte && lt < .12 && i > 0) oscuro = Math.max(oscuro, 1 - lt / .12);
  oscuro = Math.max(oscuro, 1 - clamp(t / .5), ease((t - (P.duracion - 1.2)) / 1.0));
  if (oscuro > 0) { g2.fillStyle = `rgba(0,0,0,${oscuro})`; g2.fillRect(0, 0, W, H); }
  if (!P.sin_hud) { reloj(e, t); subtitulo(t); }
  return true;
};

window.iniciar = plan => {
  P = plan; W = plan.W; H = plan.H;
  lienzo.width = capa.width = W; lienzo.height = capa.height = H;
  renderer = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  camera = new THREE.PerspectiveCamera(60, W / H, .02, 120);
  construir(); crearRosa(); crearErnesto(); scene.add(camera); crearRadio(); crearTelefono();
  return true;
};
window.listo = true;
