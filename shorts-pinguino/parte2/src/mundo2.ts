// «Pingüinito contra mil piratas — Parte 2: llegaron los comentarios». 30 s. Reutiliza piezas de mundo.ts.
import * as THREE from "three";
import { NOINK } from "../zanzibar/ink";
import { untone } from "../zanzibar/shade";
import { ctex, rep } from "../zanzibar/paint";
import { lam, solid, hh } from "../cartas/world";
import { Pingu, sstep, FPS, back, snowTex, woodTex, plankTex, stripeTex, skullTex, ball, seal, iceBlock } from "./mundo";

export const TOTAL2 = 900; // 30 s
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const cl = (x: number) => Math.max(0, Math.min(1, x));

// tiempos (s) de la voz
export const T2 = {
  guerreros: 3.84, g2: 5.25, g3: 5.85, jinete: 7.12, luchador: 10.64, brilla: 13.2, tanque: 14.88, tanqueLlega: 15.4, disparo: 17.5,
  dragon: 18.44, dragonLlega: 19.0, aterriza: 22.2, piratas: 23.3, falta: 25.9, comenta: 27.56,
};

type K = { t: number; p: THREE.Vector3; l: THREE.Vector3; fov: number };
const k = (t: number, p: number[], l: number[], fov = 42): K => ({ t, p: V(p[0], p[1], p[2]), l: V(l[0], l[1], l[2]), fov });
const SHOTS: K[][] = [
  [k(0, [0.1, 0.58, 1.6], [0, 0.5, 0], 40), k(1.8, [0.2, 0.75, 2.4], [0, 0.6, 0], 42), k(3.84, [0.4, 1.4, 6.0], [0.2, 0.8, -0.5], 46)],
  [k(3.84, [-1.0, 1.35, 4.3], [-1.15, 0.75, 0.6], 42), k(7.12, [-0.95, 1.15, 3.6], [-1.15, 0.7, 0.6], 42)],
  [k(7.12, [-2.4, 1.35, 4.4], [-3.1, 0.85, 0.4], 42), k(10.64, [-2.6, 1.2, 3.6], [-3.3, 0.85, 0.4], 42)],
  [k(10.64, [1.0, 1.1, 4.4], [0.8, 0.75, 1.0], 42), k(13.2, [0.95, 1.0, 3.9], [0.8, 0.7, 1.0], 42), k(14.88, [0.9, 0.95, 3.5], [0.8, 0.75, 1.0], 42)],
  [k(14.88, [4.8, 1.7, 6.4], [3.5, 0.7, 1.3], 42), k(17.4, [4.5, 1.5, 5.8], [3.4, 0.8, 1.3], 42), k(18.44, [4.4, 1.45, 5.5], [3.3, 0.85, 1.1], 42)],
  [k(18.44, [0.4, 1.4, 6.2], [0.6, 4.5, -4], 46), k(20.6, [0.4, 1.5, 6.6], [0.3, 2.6, -3], 46), k(23.3, [0.3, 1.7, 7.2], [0, 1.3, -2.2], 46)],
  [k(23.3, [0, 1.8, 8.6], [0, 1.4, -8], 48), k(27.56, [0, 5.0, 12.5], [0, 1.4, -16], 52)],
  [k(27.56, [0, 0.55, 3.95], [0, 0.55, 2.0], 42), k(30.0, [0, 0.56, 3.4], [0, 0.55, 2.0], 40)],
];
export const camAt2 = (t: number) => {
  let sh = SHOTS[SHOTS.length - 1];
  for (const s of SHOTS) if (t >= s[0].t && t < s[s.length - 1].t) { sh = s; break; }
  let i = 0; while (i < sh.length - 2 && t > sh[i + 1].t) i++;
  const a = sh[i], b = sh[i + 1], u = sstep((t - a.t) / (b.t - a.t));
  return { p: a.p.clone().lerp(b.p, u), l: a.l.clone().lerp(b.l, u), fov: a.fov + (b.fov - a.fov) * u, wide: sh === SHOTS[6], sky: sh === SHOTS[5] };
};

const glow = (r: number, c: string, op: number) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1.6), transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending })); m.layers.set(NOINK); return m; };

const tank = () => {
  const g = new THREE.Group(), turret = new THREE.Group(), G = "#5f8a3a";
  const hull = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.5, 1.15), solid(G)); hull.position.y = 0.5; hull.castShadow = true; g.add(hull);
  const front = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.35, 1.1), solid("#557a34")); front.position.set(-1.0, 0.48, 0); front.rotation.z = 0.5; g.add(front);
  for (const z of [-0.62, 0.62]) { const tr = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 1.6, 6, 12).rotateZ(Math.PI / 2), solid("#2a2a30")); tr.position.set(0, 0.24, z); tr.castShadow = true; g.add(tr); for (let i = 0; i < 5; i++) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.08, 14).rotateX(Math.PI / 2), solid("#8a8a96")); w.position.set(-0.8 + i * 0.4, 0.24, z * 1.07); g.add(w); } }
  turret.position.set(0.1, 0.75, 0); g.add(turret);
  const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.32, 20), solid(G)); tb.position.y = 0.16; tb.castShadow = true; turret.add(tb);
  const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.4, 12).rotateX(Math.PI / 2), solid("#4a6a2a")); gun.position.set(0, 0.18, -0.9); turret.add(gun);
  const star = new THREE.Mesh(new THREE.CircleGeometry(0.13, 5), solid("#ffffff")); star.position.set(0.95, 0.55, 0); star.rotation.y = Math.PI / 2; g.add(star);
  return { g, turret };
};

const dragon = () => {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const C = "#3aa84a", D = "#2a7a3a", B = "#f2d27a";
  ball(body, 0.7, C, 0, 1.0, 0, 1.0, 0.85, 1.45);
  ball(body, 0.55, B, 0, 0.85, 0.45, 0.85, 0.75, 0.9);
  const neck = ball(body, 0.3, C, 0, 1.55, 0.95, 0.9, 1.4, 0.9); neck.rotation.x = 0.5;
  const head = new THREE.Group(); head.position.set(0, 2.0, 1.25); body.add(head);
  ball(head, 0.42, C, 0, 0, 0, 1, 0.9, 1.1); ball(head, 0.28, C, 0, -0.12, 0.38, 1, 0.75, 1.2); ball(head, 0.2, B, 0, -0.2, 0.38, 1, 0.5, 1.2);
  for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.35, 10), solid("#fff4d8")); h.position.set(s * 0.22, 0.38, -0.12); h.rotation.set(-0.5, 0, s * -0.3); head.add(h);
    const e = new THREE.Group(); e.position.set(s * 0.22, 0.12, 0.3); head.add(e); ball(e, 0.12, "#ffffff", 0, 0, 0, 1, 1.1, 0.6, 16); ball(e, 0.07, "#120c16", 0, 0, 0.06, 1, 1.15, 0.5, 12);
    ball(head, 0.035, "#1a3a20", s * 0.1, -0.08, 0.7, 1, 1, 1, 8); }
  for (let i = 0; i < 4; i++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.25, 8), solid("#ff9a1a")); sp.position.set(0, 1.6 - i * 0.02, 0.5 - i * 0.45); sp.rotation.x = -0.3; body.add(sp); }
  let prev = V(0, 0.9, -0.9); for (let i = 0; i < 6; i++) { const r = 0.32 - i * 0.045; const p = V(0, 0.75 - i * 0.08, -1.0 - i * 0.38); ball(body, r, C, p.x, p.y, p.z); prev = p; }
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.35, 4).rotateX(-Math.PI / 2), solid("#ff9a1a")); tip.position.set(0, prev.y, prev.z - 0.3); body.add(tip);
  for (const s of [-1, 1]) for (const z of [0.45, -0.45]) ball(body, 0.17, D, s * 0.45, 0.3, z, 0.9, 1.7, 1, 12);
  const wings: THREE.Group[] = [];
  for (const s of [-1, 1]) { const wg = new THREE.Group(); wg.position.set(s * 0.5, 1.45, 0.1); body.add(wg); const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(s * 2.0, 0.9); sh.lineTo(s * 1.7, 0.1); sh.lineTo(s * 1.3, -0.3); sh.lineTo(s * 0.8, -0.2); sh.lineTo(s * 0.4, -0.5); sh.lineTo(0, -0.4); const w = new THREE.Mesh(new THREE.ShapeGeometry(sh).rotateX(Math.PI / 2), solid("#2f8a3e")); (w.material as THREE.Material).side = THREE.DoubleSide; w.castShadow = true; wg.add(w); wings.push(wg); }
  return { g, body, wings };
};

const shark = () => {
  const g = new THREE.Group();
  ball(g, 0.35, "#6f8aa8", 0, 0, 0, 0.75, 0.7, 1.8, 20); ball(g, 0.27, "#f0f4f8", 0, -0.1, 0.1, 0.7, 0.5, 1.6, 16);
  const fin = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.4, 4), solid("#6f8aa8")); fin.position.set(0, 0.32, -0.05); fin.rotation.x = -0.4; g.add(fin);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.45, 4).rotateX(Math.PI / 2), solid("#6f8aa8")); tail.position.set(0, 0.05, -0.75); tail.scale.set(0.3, 1.2, 1); g.add(tail);
  for (const s of [-1, 1]) { ball(g, 0.06, "#ffffff", s * 0.15, 0.08, 0.45, 1, 1, 0.6, 10); ball(g, 0.035, "#120c16", s * 0.16, 0.08, 0.48, 1, 1, 0.6, 8); }
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.02, 6, 12, Math.PI), solid("#ffffff")); mouth.position.set(0, -0.08, 0.58); mouth.rotation.z = Math.PI; g.add(mouth);
  return g;
};

export class Mundo2 {
  root = new THREE.Group();
  private sun = new THREE.DirectionalLight("#fff3e2", 2.4);
  private hemi = new THREE.HemisphereLight("#dff0ff", "#8aa0c8", 1.15);
  hero = new Pingu("bebe", 0.3);
  // de la parte 1
  private old = [new Pingu("guerrero", 1.7), new Pingu("arquero", 2.9), new Pingu("jinete", 4.1)];
  private block = iceBlock(); private foca1 = new THREE.Group();
  // nuevos de los comentarios
  private g2 = new Pingu("guerrero", 5.3); private g3 = new Pingu("guerrero", 6.1);
  private jin2 = new Pingu("jinete", 7.7); private foca2 = new THREE.Group();
  private luch = new Pingu("luchador", 8.3); private aura: THREE.Mesh[] = []; private pillar: THREE.Mesh;
  private tq = tank(); private tqP = new Pingu("tanquista", 9.1); private flash: THREE.Mesh; private smoke: THREE.Mesh[] = [];
  private dr = dragon(); private dom = new Pingu("domador", 10.3); private sharks: THREE.Group[] = []; private magic: THREE.Points;
  private pir: { meshes: THREE.InstancedMesh[]; base: { x: number; z: number; ph: number; s: number }[] };
  private snow: THREE.Points; private flags: THREE.Mesh[] = []; private dummy = new THREE.Object3D();
  private everyone: Pingu[];
  constructor() {
    const R = this.root;
    this.sun.position.set(6, 11, 9); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera; sc.left = -10; sc.right = 10; sc.top = 10; sc.bottom = -10; sc.near = 1; sc.far = 45; this.sun.shadow.bias = -0.0004;
    R.add(this.sun, this.sun.target, this.hemi);
    const sky = new THREE.ShaderMaterial({ uniforms: { c0: { value: untone("#e6f1fb") }, c1: { value: untone("#a8d2f4") }, c2: { value: untone("#4a8fdc") } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform vec3 c0, c1, c2; varying vec3 vP; void main(){ float e = clamp(vP.y, 0.0, 1.0); vec3 c = mix(c0, c1, smoothstep(0.0, 0.12, e)); c = mix(c, c2, smoothstep(0.12, 0.55, e)); gl_FragColor = vec4(c, 1.0); }", side: THREE.BackSide, depthWrite: false, fog: false });
    const skyM = new THREE.Mesh(new THREE.SphereGeometry(800, 32, 16), sky); skyM.renderOrder = -1; skyM.layers.set(NOINK); R.add(skyM);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2), lam({ map: rep(snowTex(), 90, 90) })); ground.receiveShadow = true; R.add(ground);
    for (let i = 0; i < 16; i++) { const h = 45 + hh(i, 1) * 70, r = 40 + hh(i, 2) * 50, x = -330 + i * 44 + hh(i, 3) * 20; const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), solid(i % 2 ? "#cfe3f4" : "#b8d6ee")); m.position.set(x, h / 2 - 2, -260 - hh(i, 4) * 80); m.rotation.y = hh(i, 5) * 3; R.add(m); const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.36, h * 0.36, 7), solid("#ffffff")); cap.position.set(x, h - 2 - h * 0.18 + 0.5, m.position.z); cap.rotation.y = m.rotation.y; R.add(cap); }
    for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.25 + hh(i, 7) * 0.5, 0), solid(i % 3 ? "#cde9fa" : "#a9d6f2")); const a = hh(i, 8) * 6.28, d = 3.5 + hh(i, 9) * 9; m.position.set(Math.cos(a) * d, 0.08, 1.5 + Math.sin(a) * d * 0.6); if (m.position.z > -1.5 && Math.abs(m.position.x) < 6.5) m.visible = false; m.scale.y = 0.6; m.castShadow = true; R.add(m); }
    // ejército pirata
    const base: { x: number; z: number; ph: number; s: number }[] = [];
    for (let z = -6.5; z > -80; z -= 1.5) for (let x = -40; x <= 40; x += 1.35) base.push({ x: x + (hh(base.length, 1) - 0.5) * 0.5, z: z + (hh(base.length, 2) - 0.5) * 0.5, ph: hh(base.length, 3) * 6.28, s: 0.92 + hh(base.length, 4) * 0.18 });
    const n = base.length;
    const meshes = [
      new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.6, 0.3).translate(0, 0.3, 0), solid("#2a2430"), n),
      new THREE.InstancedMesh(new THREE.CylinderGeometry(0.3, 0.34, 0.68, 14).translate(0, 0.94, 0), lam({ map: stripeTex() }), n),
      new THREE.InstancedMesh(new THREE.SphereGeometry(0.24, 16, 12).translate(0, 1.47, 0), solid("#f0b48a"), n),
      new THREE.InstancedMesh(new THREE.CylinderGeometry(0.36, 0.38, 0.1, 3).translate(0, 1.66, 0), solid("#1a1a22"), n),
      new THREE.InstancedMesh(new THREE.CylinderGeometry(0.17, 0.22, 0.2, 12).translate(0, 1.78, 0), solid("#1a1a22"), n),
      new THREE.InstancedMesh(new THREE.CylinderGeometry(0.245, 0.245, 0.08, 14).translate(0, 1.58, 0), solid("#ffffff"), n),
      new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.75, 0.02).translate(0.42, 1.25, 0.1), solid("#dfe4ee"), n),
    ];
    const cols = ["#d8403a", "#c8302a", "#3a62c8", "#a82a4a", "#d8403a"].map((c) => new THREE.Color(c));
    for (let i = 0; i < n; i++) { meshes[1].setColorAt(i, cols[Math.floor(hh(i, 6) * cols.length)]); meshes[5].setColorAt(i, cols[Math.floor(hh(i, 7) * cols.length)]); }
    for (const m of meshes) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; R.add(m); }
    this.pir = { meshes, base };
    for (let i = 0; i < 26; i++) { const x = -34 + i * 2.8 + hh(i, 11) * 1.5, z = -8 - hh(i, 12) * 40; const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.6, 6), solid("#5a3a20")); pole.position.set(x, 1.8, z); R.add(pole); const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.72, 8, 1).translate(0.5, 0, 0), lam({ map: skullTex(), side: THREE.DoubleSide })); fl.position.set(x, 3.2, z); R.add(fl); this.flags.push(fl); }
    // letrero (ya completo desde la parte 1), un poco más atrás
    const SX = -4.3, SZ = -1.6;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.7, 0.14), lam({ map: woodTex() })); post.position.set(SX, 1.85, SZ); post.castShadow = true; R.add(post);
    const plank = (lines: string[], w: number, h: number, y: number, arrow = false) => {
      const g = new THREE.Group(); g.position.set(SX, y, SZ + 0.1); R.add(g);
      const wood = lam({ color: "#7a4a24" }), face = lam({ map: plankTex(lines, Math.round(w * 400), Math.round(h * 400), arrow) });
      g.add(Object.assign(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.07), [wood, wood, wood, wood, face, wood]), { castShadow: true }));
      if (arrow) { const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.001, h * 0.75, 0.07, 3).rotateX(Math.PI / 2).rotateZ(-Math.PI / 2), lam({ color: "#9a6636" })); tip.position.set(w / 2 + h * 0.3, 0, 0); g.add(tip); }
    };
    plank(["1 COMENTARIO", "= 1 SOLDADO"], 1.7, 0.6, 2.85); plank(["GUERRERO"], 1.2, 0.3, 2.33); plank(["ARQUERO"], 1.2, 0.3, 1.98); plank(["JINETE"], 1.2, 0.3, 1.63); plank(["MAÑANA: BATALLA"], 1.6, 0.34, 3.42, true);
    // escuadrón
    R.add(this.hero.g);
    this.old[0].g.position.set(-1.0, 0, 0.15); R.add(this.old[0].g);
    this.block.position.set(1.15, 0.275, -0.3); R.add(this.block); this.old[1].g.position.set(1.15, 0.55, -0.3); R.add(this.old[1].g);
    const f1 = seal(); this.foca1.add(f1); this.old[2].g.position.set(0.1, 0.72, 0); this.old[2].g.scale.setScalar(0.9); this.foca1.add(this.old[2].g); this.foca1.position.set(2.1, 0, -1.0); this.foca1.rotation.y = 0.35; this.old[2].g.rotation.y = -0.35; R.add(this.foca1);
    R.add(this.g2.g, this.g3.g);
    const f2 = seal(); this.foca2.add(f2); this.jin2.g.position.set(0.1, 0.72, 0); this.jin2.g.scale.setScalar(0.9); this.foca2.add(this.jin2.g); R.add(this.foca2);
    // luchador con aura
    this.luch.g.position.set(0.8, 0, 1.0); R.add(this.luch.g);
    for (const [r, o] of [[0.58, 0.07]] as const) { const a = glow(r, "#ffd23a", o); a.scale.set(1, 1.35, 1); a.position.y = 0.55; this.luch.g.add(a); this.aura.push(a); }
    this.pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 30, 24, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffe88a").multiplyScalar(1.8), transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    this.pillar.position.set(0.8, 15, 1.0); this.pillar.layers.set(NOINK); R.add(this.pillar);
    // tanque
    this.tq.turret.add(this.tqP.g); this.tqP.g.position.set(0.05, 0.05, 0.12); this.tqP.g.scale.setScalar(0.62); R.add(this.tq.g);
    this.flash = glow(0.35, "#ffb030", 0.9); this.tq.turret.add(this.flash); this.flash.position.set(0, 0.18, -1.7);
    for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 10), lam({ color: "#d8dce4", transparent: true, opacity: 0.85 })); s.layers.set(NOINK); R.add(s); this.smoke.push(s); }
    // dragón con su domador y tiburones
    this.dom.g.position.set(0, 1.55, -0.1); this.dom.g.scale.setScalar(0.85); this.dr.body.add(this.dom.g); R.add(this.dr.g);
    for (let i = 0; i < 2; i++) { const s = shark(); R.add(s); this.sharks.push(s); }
    const M = 160, mp = new Float32Array(M * 3); const mg = new THREE.BufferGeometry(); mg.setAttribute("position", new THREE.BufferAttribute(mp, 3));
    const dot = ctex("flakeP", 64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
    this.magic = new THREE.Points(mg, new THREE.PointsMaterial({ size: 0.12, map: dot, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(0.6, 1.4, 2.0) })); this.magic.layers.set(NOINK); this.magic.frustumCulled = false; R.add(this.magic);
    // nieve
    const N = 900, pos = new Float32Array(N * 3); const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    this.snow = new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.045, map: dot, transparent: true, depthWrite: false, color: new THREE.Color(1.4, 1.4, 1.45) })); this.snow.layers.set(NOINK); this.snow.frustumCulled = false; R.add(this.snow);
    this.everyone = [this.hero, ...this.old, this.g2, this.g3, this.jin2, this.luch, this.tqP, this.dom];
  }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / FPS, c = camAt2(t);
    scene.fog = new THREE.Fog(untone("#e6f1fb"), c.wide ? 30 : 18, c.wide ? 170 : 120); scene.background = null;
    const shake = (t0: number, a = 0.02) => { const d = t - t0; return d > 0 && d < 0.3 ? Math.sin(d * 120) * a * (1 - d / 0.3) : 0; };
    cam.position.copy(c.p); cam.position.y += shake(T2.g2 + 0.75) + shake(T2.g3 + 0.75) + shake(T2.brilla, 0.04) + shake(T2.disparo, 0.05) + shake(T2.aterriza, 0.06);
    cam.fov = c.fov; cam.near = 0.05; cam.far = 1200; cam.updateProjectionMatrix(); cam.lookAt(c.l);
    // piratas
    const d = this.dummy, { meshes, base } = this.pir, angry = t > T2.piratas ? 1 : 0;
    for (let i = 0; i < base.length; i++) { const b = base[i], bob = Math.abs(Math.sin(t * 3 + b.ph)) * 0.05 * (1 + angry); d.position.set(b.x, bob, b.z); d.rotation.set(0, Math.sin(t * 0.7 + b.ph) * 0.12, 0); d.scale.setScalar(b.s); d.updateMatrix(); for (const m of meshes) m.setMatrixAt(i, d.matrix); }
    for (const m of meshes) m.instanceMatrix.needsUpdate = true;
    this.flags.forEach((fl, i) => { fl.rotation.y = Math.sin(t * 2 + i) * 0.35; });
    // ánimos: todos celebran al llegar los comentarios y al final
    const cheer = Math.max(t < 3.6 ? sstep(t / 0.4) * (1 - sstep((t - 3.2) / 0.4)) : 0, t > T2.comenta ? 0.7 : 0);
    for (const p of this.everyone) p.anim(f, p === this.hero && t > T2.comenta ? sstep((t - T2.comenta) / 0.3) : 0, p === this.hero ? (t < 3.6 ? cheer : 0) : cheer);
    this.hero.g.position.z = t >= T2.comenta ? 2.0 : 0;
    // guerreros caen del cielo
    const drop = (p: Pingu, t0: number, x: number, y0: number, z: number) => { const u = (t - t0) / 0.75; p.g.visible = u > 0; const y = u < 1 ? (1 - u * u) * 6 : Math.abs(Math.sin((u - 1) * 7)) * 0.25 * Math.exp(-(u - 1) * 6); p.g.position.set(x, y0 + y, z); p.body.scale.y = p.body.scale.x * (u > 1 && u < 1.25 ? 0.85 + 0.15 * (u - 1) / 0.25 : 1); };
    drop(this.g2, T2.g2, -1.75, 0, 0.75); drop(this.g3, T2.g3, -0.55, 0, 1.0);
    // segundo jinete entra por la izquierda
    const ju = sstep((t - (T2.jinete + 0.5)) / 1.6); this.foca2.visible = t > T2.jinete;
    this.foca2.position.set(-3.3 - (1 - ju) * 7, Math.abs(Math.sin(t * 7)) * 0.04 * (1 - ju), 0.3); this.foca2.rotation.y = Math.PI - 0.35 * ju; this.jin2.g.rotation.y = Math.PI + 0.35 * ju;
    // luchador: columna de luz y aura
    const lu = t - T2.brilla; this.luch.g.visible = lu > 0; this.pillar.visible = lu > -0.25 && lu < 0.45;
    (this.pillar.material as THREE.MeshBasicMaterial).opacity = 0.7 * (lu < 0 ? sstep((lu + 0.25) / 0.25) : 1 - sstep(lu / 0.45)); this.pillar.scale.set(1 + Math.max(0, lu) * 2, 1, 1 + Math.max(0, lu) * 2);
    this.aura.forEach((a, i) => { const pulse = 1 + 0.08 * Math.sin(t * 18 + i * 2); a.scale.set(pulse, 1.35 * pulse, pulse); (a.material as THREE.MeshBasicMaterial).opacity = (i ? 0.05 : 0.09) * (lu < 0.3 ? 3 - 2 * cl(lu / 0.3) : 1); });
    // tanque entra por la derecha, gira la torreta y dispara
    const tu = sstep((t - T2.tanqueLlega) / 1.7); this.tq.g.visible = t > T2.tanque;
    this.tq.g.position.set(3.4 + (1 - tu) * 8, Math.abs(Math.sin(t * 20)) * 0.02 * (1 - tu), 1.3); this.tq.g.rotation.y = 0;
    const rot = sstep((t - (T2.disparo - 0.6)) / 0.5); this.tq.turret.rotation.y = Math.PI / 2 * (1 - rot) * 0 + (1 - rot) * 0.9;
    const fu = t - T2.disparo; this.flash.visible = fu > 0 && fu < 0.18; this.flash.scale.setScalar(1 + fu * 8);
    this.tq.turret.position.z = fu > 0 && fu < 0.25 ? Math.sin(fu / 0.25 * Math.PI) * 0.12 : 0;
    const muzzle = new THREE.Vector3(0, 0.18, -1.7); this.tq.turret.localToWorld(muzzle);
    this.smoke.forEach((s, i) => { const u = (fu - i * 0.03) / 1.2; s.visible = u > 0 && u < 1 && this.tq.g.visible; s.position.copy(muzzle).add(V((hh(i, 31) - 0.5) * 0.6 * u, u * 0.9 + hh(i, 32) * 0.2, -u * 1.2 - hh(i, 33) * 0.4)); s.scale.setScalar(0.5 + u * 2.2); (s.material as THREE.MeshLambertMaterial).opacity = 0.85 * (1 - u); });
    // dragón baja volando con los tiburones
    const du = cl((t - T2.dragonLlega) / (T2.aterriza - T2.dragonLlega)), ds = sstep(du); this.dr.g.visible = t > T2.dragon;
    const p0 = V(7, 10, -10), p1 = V(0, 0, -3.0); const dp = p0.clone().lerp(p1, ds); dp.y += Math.sin(du * Math.PI) * 1.5;
    this.dr.g.position.copy(dp); this.dr.g.rotation.set(0.25 * (1 - ds), -0.7 * (1 - ds), 0.2 * Math.sin(t * 2) * (1 - ds));
    const flap = du < 1 ? Math.sin(t * 9) * 0.7 : Math.sin(t * 2.5) * 0.12 + 0.3; this.dr.wings[0].rotation.z = flap; this.dr.wings[1].rotation.z = -flap;
    this.dr.body.position.y = du >= 1 ? Math.abs(Math.sin(t * 2.2)) * 0.03 : 0;
    this.sharks.forEach((s, i) => { const a = t * 1.6 + i * Math.PI; const cx = dp.x, cz = dp.z; s.visible = this.dr.g.visible; s.position.set(cx + Math.cos(a) * 2.3, dp.y + 2.2 + Math.sin(t * 3 + i) * 0.25, cz + Math.sin(a) * 1.6); s.rotation.set(0, -a, Math.sin(t * 4 + i) * 0.2); });
    const mp = (this.magic.geometry.getAttribute("position") as THREE.BufferAttribute).array as Float32Array; this.magic.visible = this.dr.g.visible;
    for (let i = 0; i < mp.length / 3; i++) { const s = this.sharks[i % 2], ph = hh(i, 41), back2 = ((t * 0.8 + ph) % 1); mp[i * 3] = s.position.x + Math.cos(i) * 0.3 * back2 - Math.cos(t * 1.6 + (i % 2) * Math.PI + Math.PI / 2) * back2 * 1.5; mp[i * 3 + 1] = s.position.y + (hh(i, 42) - 0.5) * 0.4; mp[i * 3 + 2] = s.position.z + Math.sin(i) * 0.3 * back2 - Math.sin(t * 1.6 + (i % 2) * Math.PI + Math.PI / 2) * back2 * 1.5; }
    this.magic.geometry.getAttribute("position").needsUpdate = true;
    // nieve
    const arr = (this.snow.geometry.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
    for (let i = 0; i < arr.length / 3; i++) { const y0 = hh(i, 22) * 6, sp = 0.35 + hh(i, 24) * 0.4; arr[i * 3 + 1] = (((y0 - t * sp) % 6) + 6) % 6 + (c.sky ? 1.5 : 0); arr[i * 3] = (hh(i, 21) - 0.5) * 16 + Math.sin(t * 0.8 + i) * 0.2 + c.p.x; arr[i * 3 + 2] = (hh(i, 23) - 0.5) * 16 + c.p.z - 4; }
    this.snow.geometry.getAttribute("position").needsUpdate = true;
    this.sun.position.set(c.l.x + 6, 11, c.l.z + 9); this.sun.target.position.set(c.l.x, 0, c.l.z); this.sun.target.updateMatrixWorld();
    void back;
    return c.wide ? c.p.clone().add(c.l.clone().sub(c.p).setLength(12)) : c.l.clone();
  }
}
