// Escenas 3D para las tarjetas de «¿Qué prefieres?»: una por opción, con el motor de la skill (mundo pintado de dos
// tonos, tinta, personajes planos iluminados con sombra de contacto, desenfoque). Se renderiza una foto por opción.
import * as THREE from "three";
import { Pen, bodyFront, Outfit, Expr, SKINS } from "../zanzibar/toon";
import { Pool, Actor, Fx, Stage, tier, tierW, light2D, blob, BODY, WIDE } from "../zanzibar/troop";
import { NOINK } from "../zanzibar/ink";
import { LIGHTS, LOOK } from "../zanzibar/lights";
import { TONE, CHAR, twoTone, untone } from "../zanzibar/shade";
import { rep, ctex, facadeHD, planksHD, grassHD, cloudHD, CLOUD_DAY } from "../zanzibar/paint";

export type Op = "animales" | "idiomas" | "dragon" | "robot" | "pizza" | "seguirme";
export const INK = "#241726";
export const KID: Outfit = { jacket: "#2fb3b8", pants: "#3a4a8a", boots: "#3a2a1a", hat: "cap", cap: "#ff8a1a", skin: SKINS[0] };
export const KID2: Outfit = { jacket: "#e8323a", pants: "#2a2a34", boots: "#3a2a1a", hat: "hair", hair: "#5a3b2a", skin: SKINS[1] };
export const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
export const lam = (p: THREE.MeshLambertMaterialParameters) => twoTone(new THREE.MeshLambertMaterial(p));
export const solid = (c: string) => lam({ color: c });
export const box = (p: THREE.Object3D, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: THREE.Material | THREE.Material[], cast = true) => { const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); b.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); b.castShadow = cast; b.receiveShadow = true; p.add(b); return b; };
export const tree = (p: THREE.Object3D, x: number, z: number, h: number, i: number) => {
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.15 * h / 4, 0.22 * h / 4, h * 0.6, 8), solid("#7a5030")); t.position.set(x, h * 0.3, z); t.castShadow = true; p.add(t);
  for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(h * (0.28 + 0.05 * hh(i * 3 + k)), 1), solid(k % 2 ? "#4f9a3a" : "#5aa844")); c.position.set(x + (hh(i * 3 + k, 2) - 0.5) * h * 0.4, h * (0.72 + 0.12 * k), z + (hh(i * 3 + k, 3) - 0.5) * h * 0.3); c.castShadow = true; c.receiveShadow = true; p.add(c); }
};
export const textTex = (txt: string, w: number, h: number, size: number, fill = INK, bg?: string) => ctex(`txt|${txt}|${w}|${bg}`, w, h, (g) => {
  if (bg) { g.fillStyle = bg; g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, h * 0.3); g.fill(); g.stroke(); }
  g.fillStyle = fill; g.font = `bold ${size}px Arial Rounded MT Bold, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, h / 2 + 4);
});
/** globo de diálogo (tarjeta sin luz) */
export const bubbleDraw = (txt: string, size = 80) => (p: Pen) => { const g = p.g, w = 512, h = 256; g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.roundRect(14, 14, w - 28, h - 70, 50); g.fill(); g.stroke(); g.beginPath(); g.moveTo(200, h - 58); g.lineTo(230, h - 8); g.lineTo(270, h - 58); g.closePath(); g.fill(); g.stroke(); g.fillRect(196, h - 70, 80, 16); g.fillStyle = INK; g.font = `bold ${size}px Arial Rounded MT Bold, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, (h - 56) / 2 + 8); };
// ---- animales y criaturas en el lienzo de diseño (600x1000, pies en 975 / ancho 2000x1400, suelo en 1375) ----
export const dogDraw = (light: number) => (p: Pen) => {
  const g = p.g; g.save(); g.translate(260, 975); g.scale(1.8, 1.8); g.lineWidth = 6; g.strokeStyle = INK;
  const body = "#c88a4a", dark = "#8a5a2e";
  for (const lx of [-58, 58]) { g.fillStyle = dark; g.beginPath(); g.roundRect(lx - 14, -58, 28, 58, 12); g.fill(); g.stroke(); }
  g.fillStyle = body; g.beginPath(); g.ellipse(0, -80, 92, 54, 0, 0, 6.3); g.fill(); g.stroke();
  for (const lx of [-34, 38]) { g.fillStyle = body; g.beginPath(); g.roundRect(lx - 14, -52, 28, 52, 12); g.fill(); g.stroke(); }
  g.fillStyle = "#f2dcb4"; g.beginPath(); g.ellipse(20, -60, 46, 22, 0, 0, 6.3); g.fill();
  g.fillStyle = body; g.beginPath(); g.ellipse(92, -140, 56, 50, 0, 0, 6.3); g.fill(); g.stroke();
  g.fillStyle = "#f2dcb4"; g.beginPath(); g.ellipse(124, -122, 34, 24, 0, 0, 6.3); g.fill(); g.stroke();
  g.fillStyle = dark; g.beginPath(); g.ellipse(62, -170, 20, 46, -0.35, 0, 6.3); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(104, -150, 8, 0, 6.3); g.fill(); g.beginPath(); g.arc(150, -128, 12, 0, 6.3); g.fill();
  g.fillStyle = "#e86e78"; g.beginPath(); g.ellipse(128, -100, 12, 18, 0.2, 0, 6.3); g.fill(); g.stroke();
  g.strokeStyle = body; g.lineWidth = 16; g.lineCap = "round"; g.beginPath(); g.moveTo(-86, -100); g.quadraticCurveTo(-128, -146, -110, -176); g.stroke(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  g.restore(); void light;
};
const birdDraw = (p: Pen) => { const g = p.g; g.save(); g.translate(300, 700); g.scale(2.2, 2.2); g.lineWidth = 5; g.strokeStyle = INK;
  g.fillStyle = "#3f6fd8"; g.beginPath(); g.ellipse(0, 0, 44, 32, 0, 0, 6.3); g.fill(); g.stroke(); g.beginPath(); g.arc(36, -24, 22, 0, 6.3); g.fill(); g.stroke();
  g.fillStyle = "#f2a72e"; g.beginPath(); g.moveTo(56, -28); g.lineTo(78, -22); g.lineTo(56, -16); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(42, -28, 4.5, 0, 6.3); g.fill(); g.fillStyle = "#f4f2ec"; g.beginPath(); g.ellipse(10, 10, 26, 16, 0, 0, 6.3); g.fill();
  g.fillStyle = "#2a52b0"; g.beginPath(); g.ellipse(-12, -8, 30, 16, -0.5, 0, 6.3); g.fill(); g.stroke(); g.restore(); };
const dragonDraw = (p: Pen) => { // tarjeta ancha
  const g = p.g; g.save(); g.translate(1000, 1375); g.scale(2.6, 2.6); g.lineWidth = 6; g.strokeStyle = INK;
  for (const d of [-1, 1]) { g.fillStyle = "#4e9a34"; g.beginPath(); g.moveTo(d * 20, -150); g.lineTo(d * 190, -300); g.lineTo(d * 160, -200); g.lineTo(d * 210, -180); g.lineTo(d * 60, -110); g.closePath(); g.fill(); g.stroke(); }
  g.fillStyle = "#6cbc44"; g.beginPath(); g.moveTo(80, -60); g.quadraticCurveTo(220, -40, 240, -120); g.quadraticCurveTo(250, -150, 270, -130); g.quadraticCurveTo(250, -20, 90, -20); g.closePath(); g.fill(); g.stroke(); // cola
  g.beginPath(); g.ellipse(0, -100, 96, 100, 0, 0, 6.3); g.fill(); g.stroke();
  g.fillStyle = "#f4e08a"; g.beginPath(); g.ellipse(0, -80, 56, 72, 0, 0, 6.3); g.fill(); g.stroke();
  g.strokeStyle = "#c8a84a"; g.lineWidth = 4; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(-44, -120 + k * 26); g.quadraticCurveTo(0, -112 + k * 26, 44, -120 + k * 26); g.stroke(); } g.strokeStyle = INK; g.lineWidth = 6;
  g.fillStyle = "#6cbc44"; g.beginPath(); g.ellipse(0, -250, 76, 64, 0, 0, 6.3); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(40, -226, 52, 34, 0, 0, 6.3); g.fill(); g.stroke();
  for (const d of [-1, 1]) { g.fillStyle = "#f4e08a"; g.beginPath(); g.moveTo(d * 34, -300); g.lineTo(d * 54, -352); g.lineTo(d * 64, -290); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(d * 26 - 4, -262, 18, 20, 0, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(d * 26, -258, 8, 0, 6.3); g.fill(); }
  g.fillStyle = INK; g.beginPath(); g.arc(70, -232, 5, 0, 6.3); g.fill(); g.beginPath(); g.arc(80, -222, 5, 0, 6.3); g.fill();
  g.lineWidth = 5; g.beginPath(); g.arc(30, -214, 26, 0.2, 2.4); g.stroke();
  g.fillStyle = "#ff8a1a"; g.beginPath(); g.moveTo(92, -228); g.quadraticCurveTo(150, -260, 176, -220); g.quadraticCurveTo(150, -212, 168, -186); g.quadraticCurveTo(130, -206, 92, -214); g.fill();
  g.fillStyle = "#ffd84a"; g.beginPath(); g.moveTo(96, -224); g.quadraticCurveTo(130, -240, 146, -220); g.quadraticCurveTo(126, -212, 96, -216); g.fill();
  g.fillStyle = "#6cbc44"; for (const d of [-1, 1]) { g.beginPath(); g.ellipse(d * 56, -6, 36, 20, 0, 0, 6.3); g.fill(); g.stroke(); g.beginPath(); g.ellipse(d * 86, -110, 20, 34, d * 0.6, 0, 6.3); g.fill(); g.stroke(); }
  g.restore();
};

export class Escena {
  root = new THREE.Group();
  private pool = new Pool(); private actors: Actor[] = []; private fxs: Fx[] = [];
  private sun = new THREE.DirectionalLight("#fff0d6", 2.6); private hemi = new THREE.HemisphereLight("#cfe6ff", "#6c5c8c", 1.0);
  private skyMat: THREE.ShaderMaterial;
  constructor(private op: Op) {
    const R = this.root;
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); R.add(this.sun, this.sun.target, this.hemi);
    this.skyMat = new THREE.ShaderMaterial({ uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform vec3 c0, c1, c2; varying vec3 vP; void main(){ float e = clamp(vP.y, 0.0, 1.0); vec3 c = mix(c0, c1, smoothstep(0.0, 0.12, e)); c = mix(c, c2, smoothstep(0.12, 0.5, e)); gl_FragColor = vec4(c, 1.0); }", side: THREE.BackSide, depthWrite: false, fog: false });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(800, 32, 16), this.skyMat); sky.layers.set(NOINK); R.add(sky);
    const sk = op === "dragon" ? ["#fbe3c0", "#9fd0f4", "#4f8fdc"] : ["#d8ecfa", "#9fd0f4", "#3f86d6"]; sk.forEach((c, i) => untone(c, this.skyMat.uniforms["c" + i].value));
    for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: cloudHD(i % 4, CLOUD_DAY), transparent: true, depthWrite: false, fog: false })); const a = -1.2 + i * 0.25; m.position.set(Math.sin(a) * 300, 60 + hh(i) * 60, -Math.cos(a) * 300); m.scale.set(80 + hh(i, 2) * 50, 40 + hh(i, 2) * 25, 1); m.lookAt(0, 60, 0); m.layers.set(NOINK); R.add(m); }
    const grassM = lam({ map: rep(grassHD(), 60, 60) });
    if (op === "animales") {
      const g = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), grassM); g.receiveShadow = true; R.add(g);
      const path = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 60).rotateX(-Math.PI / 2), lam({ color: "#e0c89a" })); path.position.set(-3.5, 0.01, -10); path.rotation.y = 0.4; path.receiveShadow = true; R.add(path);
      for (let k = 0; k < 14; k++) tree(R, -14 + k * 2.3 + hh(k) * 1.4, -7 - hh(k, 5) * 10, 3.2 + hh(k, 6) * 2.4, k);
      tree(R, 3.4, -1.2, 4.2, 40);
      box(R, -3.6, -1.6, 0.45, 0.55, -2.2, -1.6, solid("#a8703a")); box(R, -3.6, -1.6, 0.55, 1.05, -2.25, -2.15, solid("#a8703a")); for (const x of [-3.5, -1.7]) box(R, x - 0.05, x + 0.05, 0, 0.45, -2.1, -1.7, solid("#3a3a42"));
      for (let k = 0; k < 30; k++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 4), solid(["#ffe14a", "#ff6a8a", "#ffffff"][k % 3])); f.position.set(-4 + hh(k, 9) * 8, 0.06, -3 + hh(k, 10) * 4); R.add(f); }
    } else if (op === "idiomas") {
      const g = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), lam({ map: rep(planksHD(), 40, 40), color: "#d8c8b0" })); g.receiveShadow = true; R.add(g);
      const walls = ["#f2b84a", "#e86a5a", "#5ab8d8", "#a8d86a", "#f4e8d0", "#d88ab8"];
      for (let k = 0; k < 9; k++) { const x = -10 + k * 2.6; const w = facadeHD(`plaza${k}`, 2.5, 7, { wall: walls[k % 6], shutter: ["#2f7a6e", "#7a3a2a", "#3f6a8a"][k % 3], door: k % 2 === 0 }); box(R, x - 1.25, x + 1.25, 0, 7, -6, -4, [solid(walls[k % 6]), solid(walls[k % 6]), solid("#c84a3a"), solid("#c84a3a"), lam({ map: w }), lam({ map: w })]); }
      const flags = ["#c8202a", "#1f3a7a", "#2f9a4a", "#f2c230", "#ffffff", "#e86a1a", "#7a4ad0"];
      for (let k = 0; k < 22; k++) { const x = -6 + k * 0.6, y = 4.2 - 0.6 * Math.sin((k / 21) * Math.PI); const fl = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.45, 3), solid(flags[k % flags.length])); fl.position.set(x, y - 0.22, -3); fl.rotation.x = Math.PI; R.add(fl); }
    } else if (op === "dragon") {
      const g = new THREE.Mesh(new THREE.PlaneGeometry(600, 600).rotateX(-Math.PI / 2), grassM); g.receiveShadow = true; R.add(g);
      for (let k = 0; k < 9; k++) { const h = 30 + hh(k) * 40; const c = new THREE.Mesh(new THREE.ConeGeometry(h * 0.7, h, 7), solid(k % 2 ? "#8a8aa8" : "#9a9ab8")); c.position.set(-120 + k * 30, h / 2 - 2, -160 - hh(k, 3) * 40); R.add(c); const snow = new THREE.Mesh(new THREE.ConeGeometry(h * 0.25, h * 0.36, 7), solid("#fbf6f2")); snow.position.set(c.position.x, h - 2 - h * 0.18, c.position.z); R.add(snow); }
      box(R, 10, 14, 0, 6, -30, -26, solid("#c8c0b0")); for (const x of [9.5, 14.5]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 9, 12), solid("#c8c0b0")); t.position.set(x, 4.5, -28); R.add(t); const r = new THREE.Mesh(new THREE.ConeGeometry(1.3, 2.6, 12), solid("#c84a3a")); r.position.set(x, 10.3, -28); R.add(r); }
      for (let k = 0; k < 8; k++) tree(R, -12 + k * 3.4, -12 - hh(k, 7) * 6, 3 + hh(k, 8) * 2, k + 20);
    } else if (op === "robot") {
      box(R, -8, 8, -0.1, 0.02, -6, 6, lam({ map: rep(planksHD(), 3, 3) }), false);
      const wall = lam({ map: ctex("roomWall", 512, 512, (g) => { g.fillStyle = "#f2e2c4"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#e8d2ae"; for (let x = 0; x < 512; x += 64) g.fillRect(x, 0, 28, 512); }) });
      box(R, -8, 8, 0, 5, -4.4, -4, wall, false); box(R, -8.4, -8, 0, 5, -4.4, 6, wall, false); box(R, 8, 8.4, 0, 5, -4.4, 6, wall, false);
      box(R, -3.6, -0.6, 0, 0.5, -2.4, -1.3, solid("#3f6fd8")); box(R, -3.6, -0.6, 0.5, 1.4, -2.6, -2.2, solid("#3f6fd8")); for (const x of [-3.75, -0.45]) box(R, x - 0.15, x + 0.15, 0, 0.85, -2.6, -1.3, solid("#3f6fd8"));
      box(R, -3, 3, 0, 0.03, -1.2, 1.4, solid("#d86a4a"), false);
      const win = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.6), new THREE.MeshBasicMaterial({ color: "#bfe6ff" })); win.position.set(2.6, 2.8, -3.95); R.add(win); box(R, 1.4, 3.8, 1.95, 2.05, -3.98, -3.9, solid("#ffffff")); box(R, 2.55, 2.65, 2, 3.6, -3.98, -3.9, solid("#ffffff"));
      // robot 3D
      const rb = new THREE.Group(); rb.position.set(1.4, 0, -0.6); rb.rotation.y = -0.35; R.add(rb);
      const met = solid("#a8b4c4"), dk = solid("#5a6474");
      box(rb, -0.42, 0.42, 0.5, 1.45, -0.3, 0.3, met); box(rb, -0.32, 0.32, 1.5, 2.05, -0.28, 0.28, met); box(rb, -0.12, 0.12, 0, 0.5, -0.1, 0.1, dk);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.5, 16), dk); wheel.rotation.z = Math.PI / 2; wheel.position.y = 0.22; rb.add(wheel);
      for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.08, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color("#5affff").multiplyScalar(1.4) })); e.position.set(s * 0.13, 1.8, 0.29); e.layers.set(NOINK); rb.add(e); }
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 6), dk); ant.position.set(0, 2.2, 0); rb.add(ant); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ff4a4a").multiplyScalar(1.5) })); bulb.position.set(0, 2.38, 0); rb.add(bulb);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.7, 0.12), met); arm.position.set(0.55, 1.1, 0.25); arm.rotation.z = 0.7; rb.add(arm);
      const broom = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 6), solid("#a8703a")); broom.position.set(0.75, 0.75, 0.35); broom.rotation.z = -0.35; rb.add(broom); const bristle = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.4, 8), solid("#f2c230")); bristle.position.set(1.0, 0.05, 0.35); rb.add(bristle);
      const arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.7, 0.12), met); arm2.position.set(-0.55, 1.3, 0.1); arm2.rotation.z = -2.4; rb.add(arm2);
      ["#e8323a", "#3f6fd8", "#4caf50"].forEach((c, k) => box(rb, -1.1, -0.6, 1.62 + k * 0.1, 1.72 + k * 0.1, -0.1, 0.25, solid(c)));
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.8, 6), dk); lamp.position.set(-4.4, 0.9, -2.8); R.add(lamp); const shade = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.5, 16, 1, true), solid("#f2c230")); shade.position.set(-4.4, 1.9, -2.8); R.add(shade);
    } else if (op === "pizza") {
      box(R, -8, 8, -0.1, 0.02, -6, 6, lam({ map: rep(ctex("tilesK", 256, 256, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#e8e0d0" : "#4a8aa8"; g.fillRect(x * 64, y * 64, 64, 64); } }), 8, 6) }), false);
      box(R, -8, 8, 0, 5, -4.4, -4, solid("#f4e8c8"), false); box(R, -8, 8, 0.9, 2.6, -4.0, -3.4, solid("#6ab0c8")); box(R, -8, 8, 0.85, 0.92, -4.0, -3.2, solid("#e8e0d0"));
      const cloth = ctex("cloth", 256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? "#ffffff" : "#d8323a"; g.fillRect(x * 32, y * 32, 32, 32); } });
      box(R, -0.8, 2.6, 0.8, 0.9, -1.6, 0.4, lam({ map: rep(cloth, 3, 2) })); for (const [x, z] of [[-0.6, -1.4], [2.4, -1.4], [-0.6, 0.2], [2.4, 0.2]]) box(R, x - 0.06, x + 0.06, 0, 0.8, z - 0.06, z + 0.06, solid("#8a5a30"));
      const pz = ctex("pizzaSocks", 1024, 1024, (g) => {
        g.fillStyle = "#e0a848"; g.beginPath(); g.arc(512, 512, 500, 0, 6.3); g.fill(); g.fillStyle = "#d8402a"; g.beginPath(); g.arc(512, 512, 430, 0, 6.3); g.fill();
        g.fillStyle = "#f8e6a0"; for (let k = 0; k < 14; k++) { g.beginPath(); g.ellipse(512 + Math.cos(k * 2.4) * 280, 512 + Math.sin(k * 1.7) * 260, 70, 50, k, 0, 6.3); g.fill(); }
        const sock = (x: number, y: number, r: number, col: string) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(-40, -110); g.lineTo(40, -110); g.lineTo(40, 20); g.quadraticCurveTo(110, 26, 110, 70); g.quadraticCurveTo(110, 110, 40, 110); g.lineTo(-40, 110); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#ffffff"; g.fillRect(-40, -110, 80, 34); g.strokeRect(-40, -110, 80, 34); g.restore(); };
        ["#f4f2ec", "#9aa8b8", "#d84aa8", "#4caf50", "#f2a72e", "#3f6fd8"].forEach((c, k) => sock(512 + Math.cos(k * 1.05) * 250, 512 + Math.sin(k * 1.05) * 230, k * 1.3, c));
        g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.arc(512, 512, 500, 0, 6.3); g.stroke();
      });
      const pzM = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.06, 48), [solid("#c89040"), lam({ map: pz }), solid("#c89040")]); pzM.position.set(0.9, 0.93, -0.6); pzM.castShadow = true; R.add(pzM);
      box(R, -0.4, 0.2, 0.9, 0.95, -0.3, 0.2, solid("#ffffff"));
    } else {
      box(R, -10, 10, -0.1, 0.02, -6, 6, lam({ map: rep(planksHD(), 3, 3), color: "#8a5aa8" }), false);
      const cur = ctex("curtainS", 512, 512, (g) => { for (let x = 0; x < 512; x += 64) { const gr = g.createLinearGradient(x, 0, x + 64, 0); gr.addColorStop(0, "#8a1824"); gr.addColorStop(0.5, "#d8343e"); gr.addColorStop(1, "#7a1420"); g.fillStyle = gr; g.fillRect(x, 0, 64, 512); } });
      box(R, -10, 10, 0, 7, -4.4, -4, lam({ map: rep(cur, 4, 1) }), false);
      const dais = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 0.3, 40), solid("#e8c45a")); dais.position.set(1.2, 0.15, -1.2); dais.receiveShadow = true; dais.castShadow = true; R.add(dais);
      const btnG = new THREE.Group(); btnG.position.set(1.2, 0.3, -1.2); R.add(btnG);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.15, 0.35, 40), solid("#2a2a34")); base.position.y = 0.17; btnG.add(base);
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.45, 40), solid("#e8323a")); btn.position.y = 0.55; btn.castShadow = true; btnG.add(btn);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.1), new THREE.MeshBasicMaterial({ map: textTex("SEGUIR", 1024, 330, 220, "#ffffff", "#e8323a"), transparent: true })); sign.position.set(1.2, 2.6, -1.0); sign.layers.set(NOINK); R.add(sign);
    }
  }
  private actor(i: number) { while (this.actors.length <= i) this.actors.push(new Actor(this.root)); return this.actors[i]; }
  private fx(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  update(cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const op = this.op;
    const CAM: Record<Op, { pos: [number, number, number]; look: [number, number, number]; fov: number }> = {
      animales: { pos: [0.3, 1.5, 6.2], look: [-0.3, 1.15, 0], fov: 34 }, idiomas: { pos: [0, 1.6, 6.6], look: [0, 1.6, 0], fov: 36 },
      dragon: { pos: [0.4, 1.9, 7.2], look: [0.2, 1.8, 0], fov: 36 }, robot: { pos: [-0.9, 1.45, 4.4], look: [-0.5, 1.1, -1.3], fov: 40 },
      pizza: { pos: [0.2, 2.9, 3.4], look: [0.4, 0.95, -0.6], fov: 40 }, seguirme: { pos: [0.4, 1.6, 7.4], look: [0.4, 1.4, -0.6], fov: 36 },
    };
    const c = CAM[op]; cam.position.set(...c.pos); cam.lookAt(...c.look); cam.fov = c.fov; cam.near = 0.1; cam.far = 1000; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.layers.enable(NOINK);
    const L = op === "robot" || op === "pizza" || op === "seguirme" ? { ...LIGHTS.day, el: 60, lit: [1.45, 1.38, 1.22] as [number, number, number], shade: [0.46, 0.42, 0.5] as [number, number, number] } : { ...LIGHTS.day, el: 46 };
    const focus = new THREE.Vector3(...c.look), sunDir = new THREE.Vector3(0.55, 0.75, 0.55).normalize();
    this.sun.position.copy(focus).addScaledVector(sunDir, 60); this.sun.target.position.copy(focus); this.sun.intensity = 2.6;
    const sc = this.sun.shadow.camera; sc.left = -14; sc.right = 14; sc.top = 14; sc.bottom = -14; sc.near = 1; sc.far = 200; sc.updateProjectionMatrix(); this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = 0.02;
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift); TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(0, 0, 0); TONE.uSat.value = 1.08;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad; CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    scene.fog = new THREE.Fog(untone("#d8ecfa"), 40, 400); scene.background = null; void LOOK;
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), light = light2D(sunDir, right);
    const st: Stage = { places: [], fx: [] }, v = new THREE.Vector3();
    const person = (o: Outfit, x: number, y: number, z: number, opts: Parameters<typeof bodyFront>[2], seed = 3, contact = true) => { const d = cam.position.distanceTo(v.set(x, y + 1.2, z)), [w, h, k] = tier(d); const o2 = { ...opts, light, seed }; st.places.push({ key: JSON.stringify(o2) + o.jacket, x, y, z, size: [w, h, k], draw: (p) => bodyFront(p, o, o2) }); if (contact) blob(st, sunDir, x, y, z); };
    const card = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, wide = false, scale = 1) => { const d = cam.position.distanceTo(v.set(x, 1, z)) / scale, size = wide ? tierW(d) : tier(d); st.places.push({ key, x, y, z, size, wide, scale, draw }); };
    const fx = (key: string, draw: (p: Pen) => void, x: number, y: number, z: number, w: number, h: number) => st.fx.push({ key, cw: 512, ch: 256, draw, x, y, z, w, h });
    if (op === "animales") { person(KID, -1.25, 0, 0, { mode: "stand", expr: "grin", wave: 1 }); card("dog", dogDraw(light), 0.6, 0, 0.2); blob(st, sunDir, 0.6, 0, 0.2, 1.4); card("bird", birdDraw, 2.4, 1.8, -0.6, false, 0.45); fx("b1", bubbleDraw("¡Hola!"), -1.6, 2.6, 0.2, 1.3, 0.65); fx("b2", bubbleDraw("¡GUAU!"), 1.0, 1.65, 0.4, 1.2, 0.6); }
    if (op === "idiomas") { person(KID2, 0, 0, 0, { mode: "stand", expr: "laugh", wave: 1 }); const ws = ["Hola", "Hello", "Bonjour", "Ciao", "Olá", "Hallo", "你好", "Привет"]; ws.forEach((w2, i) => { const a = (i / ws.length) * Math.PI * 2 + 0.3; fx("w" + w2, bubbleDraw(w2, w2.length > 5 ? 64 : 80), Math.cos(a) * 1.85, 1.5 + Math.sin(a) * 0.95, 0.3, 1.05, 0.52); }); }
    if (op === "dragon") { card("dragon", dragonDraw, 1.4, 0, -0.4, true, 1.25); blob(st, sunDir, 1.4, 0, -0.4, 3); person(KID, -1.7, 0, 0.6, { mode: "stand", expr: "grin", wave: 1 }); }
    if (op === "robot") { person(KID2, -2.1, 0.45, -1.8, { mode: "sit", expr: "smile_closed" }, 4, false); fx("zzz", bubbleDraw("Zzz…", 76), -2.4, 2.1, -1.5, 1.0, 0.5); }
    if (op === "pizza") { person(KID, -1.25, 0, 0.3, { mode: "stand", expr: "pained" }); for (let k = 0; k < 4; k++) fx("stink" + k, (p) => { const g = p.g; g.strokeStyle = "#6aaa2a"; g.lineWidth = 18; g.lineCap = "round"; g.beginPath(); g.moveTo(256, 250); g.bezierCurveTo(180, 180, 330, 120, 256, 10); g.stroke(); }, 0.3 + k * 0.4, 1.55 + (k % 2) * 0.15, -0.6, 0.4, 0.8); }
    if (op === "seguirme") { person(KID2, -1.4, 0, 0.2, { mode: "stand", expr: "laugh", wave: 1 }); for (let k = 0; k < 40; k++) st.fx.push({ key: "conf" + (k % 6), cw: 64, ch: 64, draw: (p) => { p.g.fillStyle = ["#ffe14a", "#3f6fd8", "#4caf50", "#ff6a8a", "#ffffff", "#ff8a1a"][k % 6]; p.g.fillRect(8, 16, 48, 32); }, x: -3.5 + hh(k, 1) * 8, y: 0.6 + hh(k, 2) * 3.6, z: -1 + hh(k, 3) * 3, w: 0.16, h: 0.11 }); }
    let ai = 0;
    for (const p of st.places) { const a = this.actor(ai++), [w, h, k] = p.size, s = p.scale ?? 1; a.r = this.pool.req(p.key, w, h, k, p.draw); a.mesh.geometry = p.wide ? WIDE : BODY; a.mesh.visible = true; a.mesh.position.set(p.x, p.y, p.z); a.mesh.rotation.set(0, Math.atan2(cam.position.x - p.x, cam.position.z - p.z), 0); a.mesh.scale.set(s, s, s); }
    let fi = 0;
    for (const p of st.fx) { const e = this.fx(fi++); e.r = this.pool.req(p.key, p.cw, p.ch, 1, p.draw); e.use(!!p.soft); e.mesh.visible = true; e.mesh.position.set(p.x, p.y, p.z); if (p.flat) e.mesh.rotation.set(-Math.PI / 2, 0, p.rot ?? 0); else { e.mesh.rotation.order = "YXZ"; e.mesh.rotation.set(0, Math.atan2(cam.position.x - p.x, cam.position.z - p.z), (p as { lean?: number }).lean ?? 0); } e.mesh.scale.set(p.w, p.h, 1); }
    this.pool.flush(); for (let i = 0; i < ai; i++) this.actors[i].bind(); for (let i = 0; i < fi; i++) this.fxs[i].bind();
    return focus;
  }
}
export { Expr };
