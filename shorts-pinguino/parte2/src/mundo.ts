// «Pingüinito contra mil piratas»: mundo 3D propio (hielo, ejército pirata, letrero, pingüinos) con el motor de la skill.
import * as THREE from "three";
import { NOINK } from "../zanzibar/ink";
import { untone } from "../zanzibar/shade";
import { ctex, rep } from "../zanzibar/paint";
import { lam, solid, hh } from "../cartas/world";

export const FPS = 30;
export const TOTAL = 1200; // 40 s
const S = (t: number) => t * FPS;
const cl = (x: number) => Math.max(0, Math.min(1, x));
export const sstep = (x: number) => { const u = cl(x); return u * u * u * (u * (u * 6 - 15) + 10); };
export const back = (x: number) => { const u = cl(x), c = 1.7; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

// ---------- tiempos (s) sacados de la voz ----------
export const T = {
  cartel: 7.2, guerrero: 10.2, arquero: 13.9, flecha: 16.0, jinete: 18.1, obedece: 21.3,
  horas: 23.6, manana: 25.25, ejercito: 28.8, tres: 31.0, cero: 33.25, unete: 37.0, comenta: 38.1,
};

// ---------- cámara: tomas con llaves {t, pos, look, fov} ----------
type K = { t: number; p: THREE.Vector3; l: THREE.Vector3; fov: number };
const k = (t: number, p: number[], l: number[], fov = 42): K => ({ t, p: V(p[0], p[1], p[2]), l: V(l[0], l[1], l[2]), fov });
const SHOTS: K[][] = [
  [k(0, [0.15, 0.55, 1.55], [0, 0.48, 0], 40), k(2.4, [0.35, 0.7, 2.3], [0, 0.55, 0], 40), k(4.3, [0.3, 0.9, 2.9], [0, 0.8, -2], 42), k(5.8, [0, 2.3, 5.8], [0, 1.3, -8], 46), k(7.2, [0.4, 2.1, 5.2], [0, 1.2, -8], 46)],
  [k(7.2, [-0.9, 1.9, 3.8], [-2.3, 2.4, -1], 40), k(9.6, [-0.7, 1.7, 3.3], [-2.0, 2.2, -1], 40)],
  [k(9.6, [-0.2, 1.5, 3.4], [-0.7, 0.9, 0], 42), k(11.0, [-0.3, 1.2, 3.0], [-0.8, 0.7, 0], 42), k(13.4, [-0.4, 1.05, 2.6], [-0.8, 0.65, 0], 42)],
  [k(13.4, [2.2, 1.4, 3.2], [1.2, 1.0, -0.4], 42), k(15.6, [2.0, 1.45, 2.9], [1.2, 1.15, -0.4], 42), k(17.4, [2.4, 1.8, 3.6], [0.6, 2.2, -10], 46)],
  [k(17.4, [3.4, 1.4, 3.4], [3.4, 0.8, -0.9], 42), k(19.6, [2.9, 1.35, 2.9], [2.3, 0.9, -0.9], 42), k(21.2, [2.7, 1.3, 2.6], [2.1, 0.95, -0.9], 42)],
  [k(21.2, [0.25, 1.0, 6.6], [0.25, 1.05, -0.4], 46), k(25.25, [0.25, 1.25, 7.4], [0.25, 1.1, -0.4], 46)],
  [k(25.25, [-1.4, 2.9, 3.0], [-2.3, 3.2, -1], 40), k(26.6, [-1.2, 2.6, 3.4], [-2.2, 2.9, -1], 40), k(28.8, [-1.1, 2.4, 4.8], [-1.7, 2.1, -2], 44)],
  [k(28.8, [0, 9.5, 27], [0, 0.5, -10], 50), k(31.0, [0, 8.2, 23], [0, 0.6, -10], 50)],
  [k(31.0, [0.7, 1.05, 3.7], [0.6, 0.7, 0], 42), k(33.25, [0.6, 0.95, 3.1], [0.6, 0.7, 0], 42)],
  [k(33.25, [0.0, 0.42, 2.3], [0, 1.1, -10], 46), k(37.0, [0.0, 0.42, 1.75], [0, 1.0, -10], 44)],
  [k(37.0, [0.0, 0.5, 1.9], [0, 0.55, 0], 42), k(40.0, [0.0, 0.55, 1.4], [0, 0.55, 0], 40)],
];
export const camAt = (t: number) => {
  let sh = SHOTS[SHOTS.length - 1];
  for (const s of SHOTS) if (t >= s[0].t && t < s[s.length - 1].t) { sh = s; break; }
  let i = 0; while (i < sh.length - 2 && t > sh[i + 1].t) i++;
  const a = sh[i], b = sh[i + 1], u = sstep((t - a.t) / (b.t - a.t));
  return { p: a.p.clone().lerp(b.p, u), l: a.l.clone().lerp(b.l, u), fov: a.fov + (b.fov - a.fov) * u, wide: sh === SHOTS[7] };
};

// ---------- texturas ----------
export const snowTex = () => ctex("snowP", 512, 512, (g, r) => { g.fillStyle = "#eef5fb"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "rgba(170,200,230,0.35)" : "rgba(255,255,255,0.7)"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 4 + r() * 18, 2 + r() * 6, 0, 0, 6.3); g.fill(); } });
export const woodTex = () => ctex("woodP", 256, 256, (g, r) => { g.fillStyle = "#8a5a30"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 40; i++) { g.strokeStyle = r() < 0.5 ? "rgba(60,35,15,0.5)" : "rgba(170,120,70,0.5)"; g.lineWidth = 1 + r() * 3; g.beginPath(); const y = r() * 256; g.moveTo(0, y); g.bezierCurveTo(80, y + r() * 10 - 5, 170, y + r() * 10 - 5, 256, y); g.stroke(); } });
export const plankTex = (lines: string[], w: number, h: number, arrow = false) => ctex("plank|" + lines.join("/"), w, h, (g, r) => {
  g.fillStyle = "#9a6636"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 30; i++) { g.strokeStyle = r() < 0.5 ? "rgba(60,35,15,0.45)" : "rgba(190,140,80,0.4)"; g.lineWidth = 2 + r() * 4; g.beginPath(); const y = r() * h; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + r() * 14 - 7, w * 0.7, y + r() * 14 - 7, w, y); g.stroke(); }
  g.strokeStyle = "#3a2410"; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  g.fillStyle = "#fff4dc"; g.textAlign = "center"; g.textBaseline = "middle";
  const fs = (h * 0.62) / lines.length; g.font = `900 ${fs}px Arial Black, Arial, sans-serif`;
  const tw = arrow ? w * 0.8 : w; lines.forEach((s, i) => { let f = fs; while (g.measureText(s).width > tw - 60 && f > 10) { f -= 4; g.font = `900 ${f}px Arial Black, Arial, sans-serif`; } g.fillText(s, (arrow ? w * 0.42 : w / 2), h / 2 + (i - (lines.length - 1) / 2) * fs * 1.15 + 4); });
});
export const stripeTex = () => ctex("stripesP", 64, 128, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#e8e2d8"; g.fillRect(0, i * 16, 64, 16); } });
export const skullTex = () => ctex("skullP", 256, 192, (g) => { g.fillStyle = "#1a1a20"; g.fillRect(0, 0, 256, 192); g.fillStyle = "#f4f0e6"; g.beginPath(); g.arc(128, 80, 42, 0, 6.3); g.fill(); g.fillRect(104, 100, 48, 32); g.fillStyle = "#1a1a20"; g.beginPath(); g.arc(112, 80, 11, 0, 6.3); g.arc(144, 80, 11, 0, 6.3); g.fill(); g.strokeStyle = "#f4f0e6"; g.lineWidth = 12; g.beginPath(); g.moveTo(60, 140); g.lineTo(196, 176); g.moveTo(196, 140); g.lineTo(60, 176); g.stroke(); });

// ---------- piezas ----------
export const ball = (p: THREE.Object3D, r: number, col: string | THREE.Material, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, seg = 28) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), typeof col === "string" ? solid(col) : col);
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; m.receiveShadow = true; p.add(m); return m;
};
export type Kind = "bebe" | "guerrero" | "arquero" | "jinete" | "tropa" | "luchador" | "tanquista" | "domador";
export class Pingu {
  g = new THREE.Group(); body = new THREE.Group(); fl: THREE.Group[] = []; eyes: THREE.Mesh[] = [];
  constructor(kind: Kind, private seed = 0) {
    const B = this.body; this.g.add(B);
    const baby = kind === "bebe";
    const dark = baby ? "#8e97a4" : kind === "luchador" ? "#ff8a1a" : "#20263a", s = baby ? 0.9 : 1;
    B.scale.setScalar(s);
    ball(B, 0.42, dark, 0, 0.48, 0, 1, 1.18, 0.92);
    ball(B, 0.34, "#fbfbf6", 0, 0.44, 0.2, 0.86, 1.02, 0.66);
    if (baby) { ball(B, 0.3, "#fbfbf6", 0, 0.7, 0.12, 1.05, 0.8, 0.8); for (const [x, a] of [[-0.06, 0.5], [0.03, -0.1], [0.1, -0.6]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 8), solid(dark)); c.position.set(x, 0.98, 0); c.rotation.z = a; B.add(c); } }
    const ey = baby ? 0.72 : 0.74, ex = baby ? 0.12 : 0.11, er = baby ? 0.095 : 0.075;
    for (const sx of [-1, 1]) {
      const e = new THREE.Group(); e.position.set(sx * ex, ey, 0.31); B.add(e);
      ball(e, er, "#ffffff", 0, 0, 0, 1, 1.1, 0.6, 18); const pu = ball(e, er * 0.62, "#120c16", 0, -0.005, er * 0.42, 1, 1.1, 0.5, 16); ball(e, er * 0.2, new THREE.MeshBasicMaterial({ color: "#ffffff" }), er * 0.2, er * 0.28, er * 0.72, 1, 1, 1, 10);
      this.eyes.push(e as unknown as THREE.Mesh); void pu;
    }
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.15, 12).rotateX(Math.PI / 2), solid("#ff9a1a")); beak.position.set(0, ey - 0.09, 0.38); B.add(beak);
    for (const sx of [-1, 1]) ball(B, 0.09, "#ff9a1a", sx * 0.13, 0.03, 0.12, 1, 0.4, 1.4, 14);
    for (const sx of [-1, 1]) { const f = new THREE.Group(); f.position.set(sx * 0.38, 0.62, 0); B.add(f); ball(f, 0.1, dark, sx * 0.05, -0.18, 0, 0.55, 1.9, 0.9, 16); f.rotation.z = sx * 0.25; this.fl.push(f); }
    if (kind === "guerrero") {
      const h = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), solid("#c8ccd8")); h.position.set(0, 0.86, 0); h.castShadow = true; B.add(h);
      ball(B, 0.06, "#e8323a", 0, 1.17, -0.02, 0.8, 1.6, 2.6, 12);
      const sw = new THREE.Group(); sw.position.set(0.06, -0.33, 0.06); this.fl[1].add(sw);
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.5, 0.015), solid("#e4e8f0")); bl.position.y = 0.3; sw.add(bl); const gu = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.035, 0.05), solid("#d8a83a")); gu.position.y = 0.05; sw.add(gu);
    }
    if (kind === "arquero") {
      const hood = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.42, 20), solid("#3a9a4a")); hood.position.set(0, 1.06, -0.04); hood.rotation.x = -0.25; hood.castShadow = true; B.add(hood);
      ball(B, 0.04, "#e8323a", 0.14, 1.06, -0.05, 0.6, 3, 0.6, 10);
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.022, 8, 24, Math.PI), solid("#8a5a30")); bow.rotation.z = -Math.PI / 2; bow.position.set(-0.08, -0.2, 0.12); this.fl[0].add(bow);
    }
    if (kind === "luchador") {
      const belt = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.045, 10, 28), solid("#2a4ad8")); belt.rotation.x = Math.PI / 2; belt.position.set(0, 0.36, 0.02); B.add(belt);
      const hb = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 8, 26), solid("#e8323a")); hb.rotation.x = Math.PI / 2 - 0.1; hb.position.set(0, 0.86, 0); B.add(hb);
      for (const x of [-0.08, 0.08]) { const tl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.02), solid("#e8323a")); tl.position.set(x, 0.78, -0.3); tl.rotation.z = x * 3; B.add(tl); }
    }
    if (kind === "tanquista") {
      const h = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), solid("#4a6a2a")); h.position.set(0, 0.86, 0); h.castShadow = true; B.add(h);
      for (const sx of [-1, 1]) { const gg = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.02, 8, 16), solid("#3a2a1a")); gg.position.set(sx * 0.11, 0.95, 0.22); gg.rotation.x = -0.4; B.add(gg); }
    }
    if (kind === "domador") {
      const cr = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 24), solid("#ffd23a")); cr.rotation.x = Math.PI / 2; cr.position.set(0, 0.93, 0); B.add(cr);
      for (let i = 0; i < 6; i++) { const lf = ball(B, 0.05, "#7ac83a", Math.cos(i) * 0.2, 0.95, Math.sin(i) * 0.2, 1.6, 0.5, 0.8, 8); void lf; }
      const cape = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.7), solid("#8a3ad8")); (cape.material as THREE.Material).side = THREE.DoubleSide; cape.position.set(0, 0.45, -0.38); cape.rotation.x = 0.15; B.add(cape);
    }
    if (kind === "jinete") {
      const sc = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.06, 10, 24), solid("#3f7ae8")); sc.rotation.x = Math.PI / 2; sc.position.set(0, 0.62, 0.02); B.add(sc);
      const lz = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.3, 8), solid("#8a5a30")); lz.position.set(0.05, 0.1, 0.05); this.fl[1].add(lz); const tip = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 8), solid("#e4e8f0")); tip.position.set(0.05, 0.82, 0.05); this.fl[1].add(tip);
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.14), solid("#e8323a")); (fl.material as THREE.Material).side = THREE.DoubleSide; fl.position.set(0.16, 0.66, 0.05); this.fl[1].add(fl);
    }
  }
  /** idle: respiración, parpadeo y aleteo */
  anim(f: number, wave = 0, cheer = 0) {
    const t = f / FPS + this.seed * 3.1;
    this.body.position.y = Math.abs(Math.sin(t * 2.2)) * 0.012 * (1 + 4 * cheer);
    this.body.scale.y = this.body.scale.x * (1 + Math.sin(t * 2.2) * 0.015);
    const blink = (t % (1.4 + (this.seed % 1) * 1.3)) < 0.1 ? 0.12 : 1; for (const e of this.eyes) e.scale.y = blink;
    this.fl[0].rotation.z = -0.25 - 0.08 * Math.sin(t * 2.2) - wave * (1.6 + 0.4 * Math.sin(t * 14));
    this.fl[1].rotation.z = 0.25 + 0.08 * Math.sin(t * 2.2) + cheer * (2.0 + 0.3 * Math.sin(t * 11));
  }
}

export const seal = () => {
  const g = new THREE.Group(), c = "#7f8a98";
  ball(g, 0.5, c, 0, 0.42, 0, 1.6, 0.8, 0.85);
  ball(g, 0.3, "#c8ccd4", 0.15, 0.26, 0.2, 1.8, 0.5, 0.8, 16);
  ball(g, 0.3, c, -0.85, 0.7, 0, 1.05, 0.95, 0.95);
  ball(g, 0.12, "#a8b0bc", -1.08, 0.64, 0.12, 1, 0.8, 1, 14);
  ball(g, 0.05, "#120c16", -1.18, 0.68, 0.16, 1, 1, 1, 10);
  for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(-0.98, 0.82, s * 0.17); g.add(e); ball(e, 0.07, "#ffffff", 0, 0, 0, 0.7, 1.1, 1, 12); ball(e, 0.045, "#120c16", -0.03, 0, s * 0.015, 0.7, 1.1, 1, 10); }
  for (const s of [-1, 1]) ball(g, 0.16, c, -0.2, 0.15, s * 0.42, 1.4, 0.3, 0.6, 12);
  ball(g, 0.2, c, 0.92, 0.18, 0, 1.2, 0.3, 1.5, 12);
  return g;
};

export const iceBlock = () => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.55, 0.65), new THREE.MeshLambertMaterial({ color: "#bfe6fb", transparent: true, opacity: 0.92 })); m.castShadow = true; m.receiveShadow = true; m.position.y = 0.275; return m; };

// ---------- mundo ----------
export class Mundo {
  root = new THREE.Group();
  private sun = new THREE.DirectionalLight("#fff3e2", 2.4);
  private hemi = new THREE.HemisphereLight("#dff0ff", "#8aa0c8", 1.15);
  hero = new Pingu("bebe", 0.3); gue = new Pingu("guerrero", 1.7); arq = new Pingu("arquero", 2.9); jin = new Pingu("jinete", 4.1);
  private block = iceBlock(); private foca = seal(); private focaG = new THREE.Group();
  private planks: { m: THREE.Group; t: number }[] = [];
  private pir: { meshes: THREE.InstancedMesh[]; base: { x: number; z: number; ph: number; s: number }[] };
  private army = new THREE.Group(); private armyP: Pingu[] = [];
  private arrow = new THREE.Group(); private snow: THREE.Points; private flags: THREE.Mesh[] = [];
  private dummy = new THREE.Object3D();
  constructor() {
    const R = this.root;
    this.sun.position.set(6, 11, 9); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera; sc.left = -9; sc.right = 9; sc.top = 9; sc.bottom = -9; sc.near = 1; sc.far = 40; this.sun.shadow.bias = -0.0004;
    R.add(this.sun, this.sun.target, this.hemi);
    // cielo
    const sky = new THREE.ShaderMaterial({ uniforms: { c0: { value: untone("#e6f1fb") }, c1: { value: untone("#a8d2f4") }, c2: { value: untone("#4a8fdc") } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform vec3 c0, c1, c2; varying vec3 vP; void main(){ float e = clamp(vP.y, 0.0, 1.0); vec3 c = mix(c0, c1, smoothstep(0.0, 0.12, e)); c = mix(c, c2, smoothstep(0.12, 0.55, e)); gl_FragColor = vec4(c, 1.0); }", side: THREE.BackSide, depthWrite: false, fog: false });
    const skyM = new THREE.Mesh(new THREE.SphereGeometry(800, 32, 16), sky); skyM.renderOrder = -1; skyM.layers.set(NOINK); R.add(skyM);
    // suelo de nieve y montañas de hielo
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2), lam({ map: rep(snowTex(), 90, 90) })); ground.receiveShadow = true; R.add(ground);
    for (let i = 0; i < 16; i++) { const h = 45 + hh(i, 1) * 70, r = 40 + hh(i, 2) * 50, x = -330 + i * 44 + hh(i, 3) * 20; const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), solid(i % 2 ? "#cfe3f4" : "#b8d6ee")); m.position.set(x, h / 2 - 2, -260 - hh(i, 4) * 80); m.rotation.y = hh(i, 5) * 3; R.add(m); const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.36, h * 0.36, 7), solid("#ffffff")); cap.position.set(x, h - 2 - h * 0.18 + 0.5, m.position.z); cap.rotation.y = m.rotation.y; R.add(cap); }
    for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.25 + hh(i, 7) * 0.5, 0), solid(i % 3 ? "#cde9fa" : "#a9d6f2")); const a = hh(i, 8) * 6.28, d = 3.5 + hh(i, 9) * 9; m.position.set(Math.cos(a) * d, 0.08, 1.5 + Math.sin(a) * d * 0.6); if (m.position.z > -1.5 && Math.abs(m.position.x) < 5.5) m.visible = false; m.scale.y = 0.6; m.castShadow = true; R.add(m); }
    // ejército pirata (instanciado)
    const base: { x: number; z: number; ph: number; s: number }[] = [];
    for (let z = -6; z > -80; z -= 1.5) for (let x = -40; x <= 40; x += 1.35) base.push({ x: x + (hh(base.length, 1) - 0.5) * 0.5, z: z + (hh(base.length, 2) - 0.5) * 0.5, ph: hh(base.length, 3) * 6.28, s: 0.92 + hh(base.length, 4) * 0.18 });
    const n = base.length;
    const legs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.6, 0.3).translate(0, 0.3, 0), solid("#2a2430"), n);
    const torso = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3, 0.34, 0.68, 14).translate(0, 0.94, 0), lam({ map: stripeTex() }), n);
    const head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.24, 16, 12).translate(0, 1.47, 0), solid("#f0b48a"), n);
    const hat = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.36, 0.38, 0.1, 3).translate(0, 1.66, 0), solid("#1a1a22"), n);
    const hatTop = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.17, 0.22, 0.2, 12).translate(0, 1.78, 0), solid("#1a1a22"), n);
    const band = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.245, 0.245, 0.08, 14).translate(0, 1.58, 0), solid("#ffffff"), n);
    const sword = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.75, 0.02).translate(0.42, 1.25, 0.1), solid("#dfe4ee"), n);
    const cols = ["#d8403a", "#c8302a", "#3a62c8", "#a82a4a", "#d8403a"].map((c) => new THREE.Color(c));
    for (let i = 0; i < n; i++) { torso.setColorAt(i, cols[Math.floor(hh(i, 6) * cols.length)]); band.setColorAt(i, cols[Math.floor(hh(i, 7) * cols.length)]); }
    const meshes = [legs, torso, head, hat, hatTop, band, sword];
    for (const m of meshes) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; R.add(m); }
    this.pir = { meshes, base };
    for (let i = 0; i < 26; i++) { const x = -34 + i * 2.8 + hh(i, 11) * 1.5, z = -8 - hh(i, 12) * 40; const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.6, 6), solid("#5a3a20")); pole.position.set(x, 1.8, z); R.add(pole); const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.72, 8, 1).translate(0.5, 0, 0), lam({ map: skullTex(), side: THREE.DoubleSide })); fl.position.set(x, 3.2, z); R.add(fl); this.flags.push(fl); }
    // letrero
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.7, 0.14), lam({ map: woodTex() })); post.position.set(-2.3, 1.85, -1.0); post.castShadow = true; R.add(post);
    const plank = (lines: string[], w: number, h: number, y: number, t: number, arrow = false) => {
      const g = new THREE.Group(); g.position.set(-2.3, y, -0.9); R.add(g);
      const wood = lam({ color: "#7a4a24" }), face = lam({ map: plankTex(lines, Math.round(w * 400), Math.round(h * 400), arrow) });
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.07), [wood, wood, wood, wood, face, wood]); m.castShadow = true; g.add(m);
      if (arrow) { const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.001, h * 0.75, 0.07, 3).rotateX(Math.PI / 2).rotateZ(-Math.PI / 2), lam({ color: "#9a6636" })); tip.position.set(w / 2 + h * 0.3, 0, 0); g.add(tip); }
      this.planks.push({ m: g, t });
    };
    plank(["1 COMENTARIO", "= 1 SOLDADO"], 1.7, 0.6, 2.85, T.cartel);
    plank(["GUERRERO"], 1.2, 0.3, 2.33, T.guerrero);
    plank(["ARQUERO"], 1.2, 0.3, 1.98, T.arquero);
    plank(["JINETE"], 1.2, 0.3, 1.63, T.jinete);
    plank(["MAÑANA: BATALLA"], 1.6, 0.34, 3.42, T.manana, true);
    // pingüinos
    R.add(this.hero.g);
    this.gue.g.position.set(-1.0, 0, 0.15); R.add(this.gue.g);
    this.block.position.set(1.15, 0.275, -0.3); R.add(this.block); this.arq.g.position.set(1.15, 0.55, -0.3); R.add(this.arq.g);
    this.focaG.add(this.foca); this.jin.g.position.set(0.1, 0.72, 0); this.jin.g.scale.setScalar(0.9); this.focaG.add(this.jin.g); R.add(this.focaG);
    // flecha
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.6, 6).rotateX(Math.PI / 2), solid("#8a5a30")); this.arrow.add(shaft);
    const head2 = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 8).rotateX(Math.PI / 2), solid("#dfe4ee")); head2.position.z = -0.34; this.arrow.add(head2);
    const fe = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.12), solid("#e8323a")); fe.position.z = 0.27; fe.rotation.y = Math.PI / 2; this.arrow.add(fe); R.add(this.arrow);
    // ejército de 300 pingüinos (solo en la toma amplia)
    for (let i = 0; i < 300; i++) { const kinds: Kind[] = ["tropa", "guerrero", "arquero", "jinete"]; const p = new Pingu(kinds[i % 4] === "jinete" ? "guerrero" : kinds[i % 4], i * 0.37); const c = i % 25, r = Math.floor(i / 25); p.g.position.set(-12 + c * 1.0 + (hh(i, 1) - 0.5) * 0.4, 0, 2 + r * 1.05 + (hh(i, 2) - 0.5) * 0.3); p.g.rotation.y = Math.PI; this.army.add(p.g); this.armyP.push(p); }
    R.add(this.army);
    // nieve que cae
    const N = 900, pos = new Float32Array(N * 3); for (let i = 0; i < N; i++) { pos[i * 3] = (hh(i, 21) - 0.5) * 16; pos[i * 3 + 1] = hh(i, 22) * 6; pos[i * 3 + 2] = (hh(i, 23) - 0.5) * 16; }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dot = ctex("flakeP", 64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
    this.snow = new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.045, map: dot, transparent: true, depthWrite: false, color: new THREE.Color(1.4, 1.4, 1.45) })); this.snow.layers.set(NOINK); this.snow.frustumCulled = false; R.add(this.snow);
  }

  /** coloca todo en el cuadro f y la cámara; devuelve el punto de enfoque */
  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / FPS, c = camAt(t);
    scene.fog = new THREE.Fog(untone("#e6f1fb"), c.wide ? 30 : 18, c.wide ? 170 : 120);
    scene.background = null;
    // sacudida suave en el impacto de la caída del guerrero
    const shake = (t0: number) => { const d = t - t0; return d > 0 && d < 0.25 ? Math.sin(d * 120) * 0.02 * (1 - d / 0.25) : 0; };
    cam.position.copy(c.p); cam.position.y += shake(T.guerrero + 0.75) + shake(T.arquero + 0.95);
    cam.fov = c.fov; cam.near = 0.05; cam.far = 1200; cam.updateProjectionMatrix(); cam.lookAt(c.l);
    // piratas
    const d = this.dummy, { meshes, base } = this.pir, angry = t > T.manana ? 1 : 0;
    for (let i = 0; i < base.length; i++) { const b = base[i], bob = Math.abs(Math.sin(t * 3 + b.ph)) * 0.05 * (1 + angry); d.position.set(b.x, bob, b.z); d.rotation.set(0, Math.sin(t * 0.7 + b.ph) * 0.12, 0); d.scale.setScalar(b.s); d.updateMatrix(); for (const m of meshes) m.setMatrixAt(i, d.matrix); }
    for (const m of meshes) m.instanceMatrix.needsUpdate = true;
    this.flags.forEach((fl, i) => { fl.rotation.y = Math.sin(t * 2 + i) * 0.35; });
    // letrero
    for (const p of this.planks) { const u = (t - p.t) / 0.32; p.m.visible = u > 0; p.m.scale.setScalar(Math.max(0.001, back(u))); p.m.rotation.z = u > 0 ? Math.sin((t - p.t) * 9) * 0.12 * Math.exp(-(t - p.t) * 3) : 0; }
    // pingüinos
    const alone = t >= T.cero, cheer = t > T.obedece && t < T.horas ? sstep((t - T.obedece) / 0.3) : 0;
    this.hero.anim(f, t > T.unete ? sstep((t - T.unete) / 0.3) : 0, cheer);
    this.hero.g.rotation.y = alone ? 0 : 0.0;
    const drop = (p: Pingu, t0: number, x: number, y0: number, z: number) => { const u = (t - t0) / 0.75; p.g.visible = u > 0 && !alone; const y = u < 1 ? (1 - u * u) * 6 : Math.abs(Math.sin((u - 1) * 7)) * 0.25 * Math.exp(-(u - 1) * 6); p.g.position.set(x, y0 + y, z); p.body.scale.y = p.body.scale.x * (u > 1 && u < 1.25 ? 0.85 + 0.15 * (u - 1) / 0.25 : 1); };
    drop(this.gue, T.guerrero + 0.05, -1.0, 0, 0.15); this.gue.anim(f, 0, cheer);
    const bu = (t - T.arquero - 0.05) / 0.45; this.block.visible = bu > 0 && !alone; this.block.scale.set(1, Math.max(0.001, back(bu)), 1); this.block.position.y = 0.275 * Math.max(0.001, back(bu));
    drop(this.arq, T.arquero + 0.25, 1.15, 0.55, -0.3); this.arq.anim(f, 0, cheer);
    // el arquero apunta hacia los piratas y dispara
    const aim = sstep((t - (T.flecha - 0.9)) / 0.5) * (1 - sstep((t - (T.flecha + 1.2)) / 0.4));
    this.arq.g.rotation.y = -aim * 2.6; this.arq.fl[0].rotation.z += -aim * 1.2;
    const au = (t - T.flecha) / 1.3; this.arrow.visible = au > 0 && au < 1;
    if (this.arrow.visible) { const p0 = V(1.15, 1.25, -0.5), p1 = V(0.2, 1.4, -22); const p = p0.clone().lerp(p1, au); p.y += Math.sin(au * Math.PI) * 2.2; const nx = p0.clone().lerp(p1, au + 0.01); nx.y += Math.sin((au + 0.01) * Math.PI) * 2.2; this.arrow.position.copy(p); this.arrow.lookAt(nx); this.arrow.rotateY(Math.PI); }
    // la foca entra deslizándose
    const ju = sstep((t - (T.jinete + 0.4)) / 1.6); this.focaG.visible = t > T.jinete && !alone;
    this.focaG.position.set(2.0 + (1 - ju) * 7, Math.abs(Math.sin(t * 7)) * 0.04 * (1 - ju), -0.9); this.focaG.rotation.y = 0.35 * ju; this.jin.anim(f, 0, cheer); this.jin.g.rotation.y = -0.35 * ju;
    // ejército de 300
    this.army.visible = t >= T.ejercito && t < T.tres; if (this.army.visible) this.armyP.forEach((p) => p.anim(f, 0, 0.6));
    for (const p of [this.gue, this.arq, this.jin, this.hero]) if (this.army.visible) p.g.visible = p === this.hero ? true : p.g.visible;
    // nieve
    const arr = (this.snow.geometry.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
    for (let i = 0; i < arr.length / 3; i++) { const y0 = hh(i, 22) * 6, sp = 0.35 + hh(i, 24) * 0.4; arr[i * 3 + 1] = (((y0 - t * sp) % 6) + 6) % 6; arr[i * 3] = (hh(i, 21) - 0.5) * 16 + Math.sin(t * 0.8 + i) * 0.2 + c.p.x; arr[i * 3 + 2] = (hh(i, 23) - 0.5) * 16 + c.p.z - 4; }
    this.snow.geometry.getAttribute("position").needsUpdate = true;
    // sol relativo a la cámara (siempre con algo de luz lateral)
    this.sun.position.set(c.l.x + 6, 11, c.l.z + 9); this.sun.target.position.set(c.l.x, 0, c.l.z); this.sun.target.updateMatrixWorld();
    return c.l.clone().sub(c.p).setLength(Math.min(c.l.distanceTo(c.p), c.wide ? 30 : (t >= T.cero && t < T.unete ? 1.8 : c.l.distanceTo(c.p)))).add(c.p);
  }
}
