// Mundo de bloques propio: un pueblo sobre el caparazón de una tortuga gigante que camina hacia el mar.
// Texturas pixeladas de 16x16 pintadas aquí (filtro «nearest»), geometría de cubos, materiales de dos tonos y tinta
// de la skill. No usa recursos ni personajes de ningún juego.
import * as THREE from "three";
import { NOINK } from "./ink";
import { LIGHTS, LOOK } from "./lights";
import { TONE, CHAR, twoTone, untone } from "./shade";
import { FPS, camAt, shotAt, turtleZ, stepPh, lid, smooth, TOWN_Y } from "./story";

const L = { ...LIGHTS.day, el: 55 };
const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
type Px = (x: number, y: number, r: number) => string;
const texCache = new Map<string, THREE.CanvasTexture>();
/** textura pixelada 16x16 con ruido por píxel (cada píxel es un «bloque») */
export const pix = (key: string, fn: Px, n = 16) => {
  let t = texCache.get(key); if (t) return t;
  const cv = document.createElement("canvas"); cv.width = cv.height = n; const g = cv.getContext("2d")!;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = fn(x, y, hh(x * 31 + y * 17 + key.length * 7, key.charCodeAt(0))); g.fillRect(x, y, 1, 1); }
  t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestMipMapNearestFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping; texCache.set(key, t); return t;
};
export const pick = (r: number, a: string[]) => a[Math.floor(r * a.length) % a.length];
export const GRASS = pix("grass", (_x, _y, r) => pick(r, ["#5fb84a", "#56ad42", "#6cc455", "#4fa13c"]));
const DIRT = pix("dirt", (_x, _y, r) => pick(r, ["#8a5a36", "#7a4e2e", "#966640", "#6e4428"]));
const SAND = pix("sand", (_x, _y, r) => pick(r, ["#f0dc9a", "#e8d28c", "#f6e4a8"]));
const WATER = pix("water", (x, y, r) => ((x + y * 2) % 7 === 0 ? "#a8e8ff" : pick(r, ["#2f8fe0", "#2a84d4", "#3a9aea"])));
export const PLANK = pix("plank", (x, y, r) => (y % 4 === 3 ? "#7a5030" : pick(r, ["#c8904e", "#bd8546", "#d29a58"])));
export const WALL = pix("wall", (_x, _y, r) => pick(r, ["#f4ecdc", "#ebe2d0", "#f8f2e6"]));
export const STONE = pix("stone", (x, y, r) => ((x % 8 === 0 || y % 5 === 0) ? "#7e7e86" : pick(r, ["#a2a2aa", "#989aa2", "#acacb4"])));
const ROOF_R = pix("roofR", (x, y, r) => (y % 3 === 2 ? "#8a2a24" : pick(r, ["#d04a3a", "#c44234", "#da5444"])));
const ROOF_B = pix("roofB", (x, y, r) => (y % 3 === 2 ? "#243a7a" : pick(r, ["#3f6fd8", "#3866c8", "#4a7ae0"])));
export const LEAF = pix("leaf", (_x, _y, r) => pick(r, ["#3f9a3a", "#348a30", "#4aa844", "#2e7a2a"]));
const SHELL = pix("shell", (x, y, r) => ((x % 8 === 0 || y % 8 === 0) ? "#3e5a26" : pick(r, ["#6e8a3a", "#668234", "#789440"])));
const SKIN = pix("skin", (_x, _y, r) => pick(r, ["#8aa65a", "#809c52", "#94b064"]));
const BELLY = pix("belly", (_x, _y, r) => pick(r, ["#e8d29a", "#e0c88e"]));
const CLOUD = pix("cloud", () => "#ffffff");
const WIN = pix("window", (x, y) => (x < 2 || x > 13 || y < 2 || y > 13 || x === 7 || x === 8 || y === 7 || y === 8 ? "#5a3a22" : "#9fd8ff"));
const DOOR = pix("door", (x, y) => (x < 2 || x > 13 || y < 1 ? "#4a2e1a" : (x === 11 && y === 8 ? "#e8c45a" : "#8a5a30")));

export const lam = (p: THREE.MeshLambertMaterialParameters) => twoTone(new THREE.MeshLambertMaterial(p));
const mats = new Map<string, THREE.Material>();
export const M = (k: string, t: THREE.Texture | string, rx = 1, ry = 1) => { const key = `${k}|${rx}|${ry}`; let m = mats.get(key); if (!m) { if (typeof t === "string") m = lam({ color: t }); else { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; m = lam({ map: c }); } mats.set(key, m); } return m; };
export const box = (p: THREE.Object3D, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: THREE.Material | THREE.Material[], cast = true) => {
  const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); b.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); b.castShadow = cast; b.receiveShadow = true; p.add(b); return b;
};

// ---- caras pixeladas de los personajes (16x16) ----
export type Face = "smile" | "shock" | "worry" | "grin";
export const faceTex = (skin: string, hair: string, f: Face) => pix(`face|${skin}|${hair}|${f}`, (x, y) => {
  if (y < 4) return hair; if (y < 5 && (x < 2 || x > 13)) return hair;
  const eyeY = f === "shock" ? [7, 8, 9] : [8, 9];
  if ((x === 4 || x === 5 || x === 10 || x === 11) && eyeY.includes(y)) return f === "shock" && (y === 7 || x === 4 || x === 11) ? "#ffffff" : "#241726";
  if (f === "worry" && y === 6 && (x === 3 || x === 4 || x === 11 || x === 12)) return "#3a2a20";
  if (f === "smile" && ((y === 12 && x >= 6 && x <= 9) || (y === 11 && (x === 5 || x === 10)))) return "#7a2a2a";
  if (f === "grin" && y >= 11 && y <= 12 && x >= 5 && x <= 10) return y === 11 ? "#ffffff" : "#7a2a2a";
  if (f === "shock" && y >= 11 && y <= 13 && x >= 6 && x <= 9) return "#5a1e28";
  if (f === "worry" && y === 12 && x >= 6 && x <= 9) return "#7a2a2a";
  return skin;
});
export type Pal = { skin: string; hair: string; shirt: string; pants: string; shoe: string; hat?: string };
export class Person {
  g = new THREE.Group(); head: THREE.Mesh; armL: THREE.Group; armR: THREE.Group; legL: THREE.Group; legR: THREE.Group;
  private faces: Record<Face, THREE.Material>; private side: THREE.Material;
  constructor(parent: THREE.Object3D, pal: Pal, s = 1) {
    parent.add(this.g); this.g.scale.setScalar(s);
    const skinM = M("c" + pal.skin, pal.skin), shirt = M("c" + pal.shirt, pal.shirt), pants = M("c" + pal.pants, pal.pants), shoe = M("c" + pal.shoe, pal.shoe), hair = M("c" + pal.hair, pal.hair);
    this.faces = { smile: lam({ map: faceTex(pal.skin, pal.hair, "smile") }), shock: lam({ map: faceTex(pal.skin, pal.hair, "shock") }), worry: lam({ map: faceTex(pal.skin, pal.hair, "worry") }), grin: lam({ map: faceTex(pal.skin, pal.hair, "grin") }) };
    this.side = lam({ map: pix(`side|${pal.skin}|${pal.hair}`, (_x, y) => (y < 5 ? pal.hair : pal.skin)) });
    const mk = (y0: number, y1: number, x0: number, x1: number, m: THREE.Material) => { const gr = new THREE.Group(); gr.position.set((x0 + x1) / 2, y1, 0); this.g.add(gr); const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.26), m); b.position.y = -(y1 - y0) / 2; b.castShadow = true; gr.add(b); return gr; };
    this.legL = mk(0, 0.72, -0.25, 0, pants); this.legR = mk(0, 0.72, 0, 0.25, pants);
    for (const lg of [this.legL, this.legR]) { const sh = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.12, 0.3), shoe); sh.position.set(0, -0.66, 0.02); lg.add(sh); }
    box(this.g, -0.26, 0.26, 0.72, 1.36, -0.15, 0.15, shirt);
    this.armL = mk(0.72, 1.34, -0.5, -0.26, shirt); this.armR = mk(0.72, 1.34, 0.26, 0.5, shirt);
    for (const a of [this.armL, this.armR]) { const hnd = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.26), skinM); hnd.position.y = -0.55; a.add(hnd); }
    this.head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.56), [this.side, this.side, hair, skinM, this.faces.smile, hair]); this.head.position.y = 1.65; this.head.castShadow = true; this.g.add(this.head);
    if (pal.hat) { box(this.g, -0.31, 0.31, 1.93, 2.05, -0.31, 0.31, M("c" + pal.hat, pal.hat)); box(this.g, -0.2, 0.2, 2.05, 2.2, -0.2, 0.2, M("c" + pal.hat, pal.hat)); box(this.g, -0.31, 0.31, 1.93, 1.98, 0.28, 0.5, M("c" + pal.hat, pal.hat)); }
  }
  face(f: Face) { (this.head.material as THREE.Material[])[4] = this.faces[f]; }
  pose(t: number, mode: "wave" | "walk" | "wobble" | "panic" | "idle") {
    const a = this; a.armL.rotation.set(0, 0, 0); a.armR.rotation.set(0, 0, 0); a.legL.rotation.set(0, 0, 0); a.legR.rotation.set(0, 0, 0); a.g.rotation.z = 0;
    if (mode === "wave") { a.armR.rotation.z = 2.6 + 0.35 * Math.sin(t * 12); }
    if (mode === "walk") { const s = Math.sin(t * 9); a.legL.rotation.x = 0.6 * s; a.legR.rotation.x = -0.6 * s; a.armL.rotation.x = -0.5 * s; a.armR.rotation.x = 0.5 * s; }
    if (mode === "wobble") { a.g.rotation.z = 0.18 * Math.sin(t * 11); a.armL.rotation.z = -1.2 - 0.3 * Math.sin(t * 13); a.armR.rotation.z = 1.2 + 0.3 * Math.sin(t * 13); }
    if (mode === "panic") { a.armL.rotation.z = -2.7 + 0.3 * Math.sin(t * 20); a.armR.rotation.z = 2.7 + 0.3 * Math.sin(t * 20 + 1); a.g.position.y += Math.abs(Math.sin(t * 14)) * 0.08; }
  }
}

// ---- casa de bloques ----
export const house = (p: THREE.Object3D, x: number, z: number, w: number, d: number, h: number, i: number, yaw = 0) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = yaw; p.add(g);
  const wallM = i % 3 === 0 ? M("plank", PLANK, w / 2, h / 2) : i % 3 === 1 ? M("wall", WALL, w / 2, h / 2) : M("stone", STONE, w / 2, h / 2);
  box(g, -w / 2, w / 2, 0, h, -d / 2, d / 2, wallM);
  for (const s of [-1, 1]) box(g, s * w / 2 - 0.25, s * w / 2 + 0.25, 0, h, d / 2 - 0.25, d / 2 + 0.25, M("log", "#6e4628")); // esquinas de troncos
  const roof = i % 2 ? M("roofR", ROOF_R, 2, 1) : M("roofB", ROOF_B, 2, 1);
  for (let k = 0; k < 4; k++) box(g, -w / 2 - 0.4 + k * 0.5, w / 2 + 0.4 - k * 0.5, h + k * 0.5, h + (k + 1) * 0.5, -d / 2 - 0.4, d / 2 + 0.4, roof); // tejado escalonado
  const win = M("win", WIN), door = M("door", DOOR);
  box(g, -0.55, 0.55, 0, 2.0, d / 2, d / 2 + 0.06, door, false);
  for (const s of [-1, 1]) box(g, s * w * 0.3 - 0.5, s * w * 0.3 + 0.5, h * 0.55, h * 0.55 + 1.0, d / 2, d / 2 + 0.06, win, false);
  if (i % 4 === 0) box(g, w * 0.2, w * 0.2 + 0.8, h + 1.2, h + 3, -0.4, 0.4, M("stone", STONE)); // chimenea
  return g;
};
export const tree = (p: THREE.Object3D, x: number, z: number, h: number) => { box(p, x - 0.35, x + 0.35, 0, h, z - 0.35, z + 0.35, M("log", "#6e4628")); box(p, x - 1.6, x + 1.6, h - 0.6, h + 1.6, z - 1.6, z + 1.6, M("leaf", LEAF, 2, 2)); box(p, x - 0.9, x + 0.9, h + 1.6, h + 2.4, z - 0.9, z + 0.9, M("leaf", LEAF)); };

export class World {
  root = new THREE.Group();
  private turtle = new THREE.Group(); private town = new THREE.Group(); private legs: THREE.Group[] = [];
  private lidTop: THREE.Mesh[] = []; private tongue: THREE.Mesh; private head: THREE.Group;
  private hero: Person; private folks: { p: Person; x: number; z: number; ph: number }[] = [];
  private sun: THREE.DirectionalLight; private hemi: THREE.HemisphereLight; private skyMat: THREE.ShaderMaterial; private sky: THREE.Mesh;
  private dust: THREE.Mesh[] = [];
  constructor() {
    const R = this.root;
    this.skyMat = new THREE.ShaderMaterial({ uniforms: { c0: { value: untone("#cfe8ff") }, c1: { value: untone("#7cc0f4") }, c2: { value: untone("#3f8fe6") } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform vec3 c0, c1, c2; varying vec3 vP; void main(){ float e = clamp(vP.y, 0.0, 1.0); vec3 c = mix(c0, c1, smoothstep(0.0, 0.15, e)); c = mix(c, c2, smoothstep(0.15, 0.6, e)); gl_FragColor = vec4(c, 1.0); }", side: THREE.BackSide, depthWrite: false, fog: false });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), this.skyMat); this.sky.layers.set(NOINK); this.sky.renderOrder = -1; R.add(this.sky);
    this.hemi = new THREE.HemisphereLight("#dff0ff", "#6a8a5a", 1.0); this.sun = new THREE.DirectionalLight("#fff4e0", 2.8); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); R.add(this.hemi, this.sun, this.sun.target);
    // nubes de bloques
    for (let k = 0; k < 24; k++) { const a = hh(k, 1) * 6.28, d = 160 + hh(k, 2) * 300, w = 20 + hh(k, 3) * 40; box(R, Math.cos(a) * d - w / 2, Math.cos(a) * d + w / 2, 70 + hh(k, 4) * 40, 74 + hh(k, 4) * 40, Math.sin(a) * d - w * 0.3, Math.sin(a) * d + w * 0.3, M("cloud", CLOUD), false).layers.set(NOINK); }
    // prado, playa y mar
    const gm = new THREE.Mesh(new THREE.PlaneGeometry(2000, 1000).rotateX(-Math.PI / 2).translate(0, 0, -455), M("grassG", GRASS, 500, 250)); gm.receiveShadow = true; R.add(gm);
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(2000, 12).rotateX(-Math.PI / 2).translate(0, 0.01, 51), M("sandG", SAND, 500, 3)); sm.receiveShadow = true; R.add(sm);
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(2000, 1000).rotateX(-Math.PI / 2).translate(0, -0.2, 557), M("waterG", WATER, 400, 200)); wm.receiveShadow = true; R.add(wm);
    for (let k = 0; k < 40; k++) { const x = (hh(k, 5) - 0.5) * 300, z = -30 - hh(k, 6) * 200; if (Math.abs(x) < 30) continue; tree(R, x, z, 5 + hh(k, 7) * 3); }
    for (let k = 0; k < 14; k++) { const x = (hh(k, 8) - 0.5) * 260; if (Math.abs(x) < 30) continue; tree(R, x, 20 + hh(k, 9) * 20, 4 + hh(k, 10) * 2); }
    // ---- la tortuga ----
    R.add(this.turtle);
    const shellM = M("shell", SHELL, 4, 1), skinM = M("skin", SKIN, 2, 2);
    box(this.turtle, -16, 16, 3, 6, -18, 18, M("belly", BELLY, 4, 4));
    for (let k = 0; k < 8; k++) { const r = 20 - k * 0.9 - (k > 4 ? (k - 4) * 0.8 : 0); box(this.turtle, -r, r, 5 + k * 1.15, 5 + (k + 1) * 1.15, -r * 1.08, r * 1.08, shellM); }
    // escudos más oscuros en el borde
    for (let k = 0; k < 24; k++) { const a = (k / 24) * 6.28, x = Math.cos(a) * 20.4, z = Math.sin(a) * 21.6; box(this.turtle, x - 1.3, x + 1.3, 4.6, 6.6, z - 1.3, z + 1.3, M("rim", "#4e6a2e")); }
    this.head = new THREE.Group(); this.head.position.set(0, 0, 0); this.turtle.add(this.head);
    box(this.head, -3, 3, 4, 9, 17, 22, skinM); // cuello
    box(this.head, -5, 5, 3.4, 11.2, 21, 29, skinM); // cabeza
    box(this.head, -5.05, 5.05, 3.4, 5.4, 26, 29.05, M("mouth", "#5e7a3a")); // mandíbula
    box(this.head, -4.2, 4.2, 5.3, 5.6, 28.95, 29.08, M("lip", "#2a3a1a"), false); // boca
    for (const s of [-1, 1]) {
      box(this.head, s * 2.6 - 1.2, s * 2.6 + 1.2, 7.1, 9.5, 28.9, 29.1, M("eyeW", "#ffffff"), false);
      box(this.head, s * 2.6 - 0.45 + 0.25 * s, s * 2.6 + 0.45 + 0.25 * s, 7.4, 8.6, 29.05, 29.2, M("pupil", "#141018"), false);
      const lidM = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 0.3).translate(0, -1.3, 0), skinM); lidM.position.set(s * 2.6, 9.6, 29.15); this.head.add(lidM); this.lidTop.push(lidM);
      box(this.head, s * 2.6 - 1.4, s * 2.6 + 1.4, 9.4, 10.0, 28.9, 29.3, M("brow", "#4e6a2e"), false);
    }
    this.tongue = box(this.head, -1.3, 1.3, 4.6, 5.1, 28.5, 32.5, M("tongue", "#e8607a")); this.tongue.visible = false;
    for (const [x, z] of [[13, 12], [-13, 12], [13, -12], [-13, -12]]) { const lg = new THREE.Group(); lg.position.set(x, 8, z); this.turtle.add(lg); box(lg, -3, 3, -8, 0, -3, 3, skinM); for (const dx of [-2, 0, 2]) box(lg, dx - 0.6, dx + 0.6, -8, -7.2, 2.6, 3.6, M("claw", "#e8e0c8")); this.legs.push(lg); }
    box(this.turtle, -1.5, 1.5, 4, 6, -22, -18, skinM); // cola
    // ---- el pueblo en lo alto ----
    this.town.position.y = TOWN_Y; this.turtle.add(this.town);
    box(this.town, -13, 13, -0.4, 0, -14, 14, M("grassT", GRASS, 13, 14), false);
    box(this.town, -1.6, 1.6, 0.0, 0.05, -14, 14, M("path", STONE, 2, 14), false);
    const H: [number, number, number, number, number][] = [[-5.5, 5, 5, 5, 4], [-5.5, -2.5, 6, 5, 5], [-5.5, -9.5, 5, 5, 4], [5.5, 4.5, 5, 5, 5], [5.5, -3, 6, 5, 4], [5.5, -10, 5, 5, 5], [-10.5, 1, 4, 4, 3.5], [10.5, 1, 4, 4, 3.5]];
    H.forEach(([x, z, w, d, h], i) => house(this.town, x, z, w, d, h, i, x < 0 ? Math.PI / 2 : -Math.PI / 2));
    tree(this.town, -9.5, 9, 3); tree(this.town, 9.5, 9.5, 3.4); tree(this.town, 0, -12.5, 3.2);
    // fuente/pozo en el centro
    box(this.town, -1.2, 1.2, 0, 0.8, 8.6, 11, M("stone", STONE)); box(this.town, -0.9, 0.9, 0.75, 0.82, 8.9, 10.7, M("waterG", WATER, 1, 1), false);
    this.hero = new Person(this.town, { skin: "#f2c8a0", hair: "#4a2e1a", shirt: "#2fb3b8", pants: "#3a4a8a", shoe: "#3a2a1a", hat: "#ff8a1a" });
    this.hero.g.position.set(0, 0, 2);
    const pals: Pal[] = [{ skin: "#c99067", hair: "#1a1410", shirt: "#e8323a", pants: "#2a2a34", shoe: "#2a1a10" }, { skin: "#f5d0b0", hair: "#e8c45a", shirt: "#7a4ad0", pants: "#4a4a52", shoe: "#2a1a10" },
      { skin: "#8a5a3a", hair: "#2a1a10", shirt: "#4caf50", pants: "#6e4a2e", shoe: "#1a1a1a", hat: "#3f6fd8" }, { skin: "#f2c8a0", hair: "#a83a2a", shirt: "#f4d63a", pants: "#3a4a8a", shoe: "#2a1a10" }, { skin: "#e0b088", hair: "#5a3a22", shirt: "#d84aa8", pants: "#2a2a34", shoe: "#2a1a10" }];
    for (let k = 0; k < 7; k++) { const p = new Person(this.town, pals[k % pals.length]); const x = (k % 2 ? 1 : -1) * (0.8 + hh(k, 1) * 0.6), z = -12 + k * 1.6; p.g.position.set(x, 0, z); p.g.rotation.y = hh(k, 2) * 6.28; this.folks.push({ p, x, z, ph: hh(k, 3) * 6 }); }
    // polvo de bloques al pisar
    for (let k = 0; k < 24; k++) { const c = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), M("dustB", "#b89a6a")); c.visible = false; R.add(c); this.dust.push(c); }
  }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / FPS, c = camAt(f), sh = shotAt(f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll); cam.fov = c.fov; cam.near = 0.1; cam.far = 3000; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.layers.enable(NOINK);
    const focus = new THREE.Vector3(...c.look), sunDir = new THREE.Vector3(-0.45, 0.8, 0.4).normalize(), dist = cam.position.distanceTo(focus);
    const Rr = THREE.MathUtils.clamp(dist * 1.2 + 10, 14, 120);
    this.sun.position.copy(focus).addScaledVector(sunDir, 300); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera; sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 10; sc.far = 700; sc.updateProjectionMatrix(); this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift); TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(0, 0, 0); TONE.uSat.value = 1.12;
    CHAR.uCharTint.value.set(...L.charTint);
    this.sky.position.copy(cam.position); scene.background = null;
    const fog = new THREE.Fog(untone("#cfe8ff"), 250, 1400); scene.fog = fog; void LOOK;
    // tortuga: avance, patas, cabeza, párpados, lengua
    const z = turtleZ(f); this.turtle.position.set(0, 0, z);
    const ph = stepPh(f), walking = f >= 132;
    this.legs.forEach((lg, i) => { const o = (i === 0 || i === 3 ? 0 : 0.5), u = (ph + o) % 1, lift = walking ? Math.max(0, Math.sin(u * Math.PI * 2)) * 2.2 : 0; lg.position.y = 8 + lift; lg.position.z = [12, 12, -12, -12][i] + (walking ? Math.cos(u * Math.PI * 2) * 1.6 : 0); });
    this.turtle.rotation.z = walking ? 0.02 * Math.sin(ph * Math.PI * 4) : 0; this.turtle.position.y = walking ? 0.25 * Math.abs(Math.sin(ph * Math.PI * 2)) : 0;
    this.head.rotation.x = sh.id === 8 ? 0.12 * smooth((f - 262) / 20) : 0; this.head.position.y = sh.id === 8 ? -1.2 * smooth((f - 262) / 20) : 0;
    const L0 = lid(f); for (const l of this.lidTop) l.scale.y = Math.max(0.05, sh.id >= 3 ? L0 : 1) * (sh.id === 8 ? 0.4 : 1);
    this.tongue.visible = sh.id === 8 && f > 276; this.tongue.scale.z = 1 + 0.15 * Math.sin(t * 14);
    // protagonista y vecinos
    const hm = sh.id === 1 ? "wave" : sh.id === 4 ? "wobble" : sh.id === 7 ? "panic" : "idle";
    this.hero.g.position.set(0, 0, 2); this.hero.g.rotation.y = 0;
    this.hero.pose(t, hm); this.hero.face(sh.id === 1 ? "smile" : sh.id === 4 ? "worry" : sh.id === 7 ? "shock" : "smile");
    for (const fo of this.folks) { fo.p.g.position.set(fo.x, 0, fo.z); fo.p.pose(t + fo.ph, walking ? (f > 180 ? "panic" : "wobble") : "walk"); fo.p.face(walking ? "shock" : "smile"); if (!walking) fo.p.g.position.z = Math.min(-1.5, fo.z + ((t * 1.2 + fo.ph) % 3)); else fo.p.g.position.z = Math.min(-1.5, fo.z); }
    // polvo cuando las patas tocan el suelo
    let di = 0;
    if (walking) this.legs.forEach((lg, i) => { const o = (i === 0 || i === 3 ? 0 : 0.5), u = (ph + o) % 1; if (u > 0.5 && u < 0.85) for (let k = 0; k < 5 && di < this.dust.length; k++) { const d = this.dust[di++], a = k * 1.26 + i, r = 3.5 + (u - 0.5) * 10; d.visible = true; d.position.set(lg.position.x + Math.cos(a) * r, 0.3 + (u - 0.5) * 3, this.turtle.position.z + lg.position.z + Math.sin(a) * r); d.scale.setScalar(0.9 * (1 - (u - 0.5) * 2)); } });
    for (let i = di; i < this.dust.length; i++) this.dust[i].visible = false;
    return focus;
  }
}
