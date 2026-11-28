// Escenario de concurso para «Elige un número»: suelo de baldosas, telón, ruleta de 10 números con bombillas,
// flecha que se dobla al pasar cada separador, presentador de caricatura y confeti al detenerse.
// Piezas de la skill: materiales de dos tonos, tinta del mundo, texturas pintadas, tarjetas planas iluminadas.
import * as THREE from "three";
import { Pen, bodyFront, Outfit, Expr, SKINS, fxBurst } from "./toon";
import { Pool, Actor, Fx, Stage, tier, light2D, blob, BODY } from "./troop";
import { NOINK } from "./ink";
import { LIGHTS } from "./lights";
import { TONE, CHAR, twoTone } from "./shade";
import { ctex } from "./paint";
import { FPS, WHEEL, SPIN, WIN, wheelDeg, camAt, smooth } from "./story";

const L = { ...LIGHTS.day, el: 58, lit: [1.5, 1.4, 1.25] as [number, number, number], shade: [0.42, 0.36, 0.5] as [number, number, number], lift: [0.08, 0.06, 0.1] as [number, number, number] };
const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const lam = (p: THREE.MeshLambertMaterialParameters) => twoTone(new THREE.MeshLambertMaterial(p));
const solid = (c: string) => lam({ color: c });
const COLS = ["#e8323a", "#f2a72e", "#f4d63a", "#4caf50", "#2fb3b8", "#3f6fd8", "#7a4ad0", "#d84aa8", "#ff7a3a", "#2f9a6a"];
const HOST: Outfit = { jacket: "#6a3a96", pants: "#2a2a34", boots: "#151520", hat: "tophat", moustache: "#3a2a20", buttons: "#e8c45a", skin: SKINS[1], sash: "#e8c45a" };

const wheelTex = () => ctex("wheel10", 1024, 1024, (g) => {
  const c = 512, R = 500;
  for (let k = 0; k < 10; k++) {
    const a0 = -Math.PI / 2 + ((k - 0.5) * Math.PI * 2) / 10, a1 = a0 + (Math.PI * 2) / 10;
    g.fillStyle = COLS[k]; g.beginPath(); g.moveTo(c, c); g.arc(c, c, R, a0, a1); g.closePath(); g.fill();
    g.strokeStyle = "#241726"; g.lineWidth = 12; g.stroke();
    const am = (a0 + a1) / 2; g.save(); g.translate(c + Math.cos(am) * 340, c + Math.sin(am) * 340); g.rotate(am + Math.PI / 2);
    g.fillStyle = "#ffffff"; g.strokeStyle = "#241726"; g.lineWidth = 16; g.font = "bold 150px Arial Rounded MT Bold, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.strokeText(String(k + 1), 0, 0); g.fillText(String(k + 1), 0, 0); g.restore();
  }
  g.fillStyle = "#f4d63a"; g.beginPath(); g.arc(c, c, 90, 0, 6.3); g.fill(); g.lineWidth = 14; g.strokeStyle = "#241726"; g.stroke();
  g.fillStyle = "#e8323a"; g.beginPath(); g.arc(c, c, 40, 0, 6.3); g.fill(); g.stroke();
});
const tileTex = () => ctex("stageTiles", 512, 512, (g) => {
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#3a2a6a" : "#e8c45a"; g.fillRect(x * 128, y * 128, 128, 128); }
  g.strokeStyle = "rgba(36,23,38,0.6)"; g.lineWidth = 4; for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(k * 128, 0); g.lineTo(k * 128, 512); g.moveTo(0, k * 128); g.lineTo(512, k * 128); g.stroke(); }
});
const curtainTex = () => ctex("curtain", 512, 512, (g) => {
  for (let x = 0; x < 512; x += 64) { const gr = g.createLinearGradient(x, 0, x + 64, 0); gr.addColorStop(0, "#8a1824"); gr.addColorStop(0.5, "#d8343e"); gr.addColorStop(1, "#7a1420"); g.fillStyle = gr; g.fillRect(x, 0, 64, 512); }
  g.fillStyle = "#e8c45a"; g.fillRect(0, 470, 512, 42);
});
const confettiDraw = (k: number) => (p: Pen) => { const g = p.g; g.fillStyle = COLS[k % 10]; g.strokeStyle = "#241726"; g.lineWidth = 6; g.save(); g.translate(64, 64); g.rotate(k); if (k % 3) { g.fillRect(-40, -18, 80, 36); g.strokeRect(-40, -18, 80, 36); } else { g.beginPath(); g.arc(0, 0, 30, 0, 6.3); g.fill(); g.stroke(); } g.restore(); };
const burstDraw = (t: number) => (p: Pen) => fxBurst(p, t, "#ffe14a", 14, 60, 240);

export class World {
  root = new THREE.Group();
  private pool = new Pool(); private actors: Actor[] = []; private fxs: Fx[] = [];
  private sun: THREE.DirectionalLight; private hemi: THREE.HemisphereLight;
  private wheel: THREE.Group; private flap: THREE.Group; private bulbs: THREE.Mesh[] = [];
  private bulbOn = new THREE.MeshBasicMaterial({ color: "#fff2a8" }); private bulbOff = new THREE.MeshBasicMaterial({ color: "#b8902a" });
  private v = new THREE.Vector3(); private frustum = new THREE.Frustum(); private m4 = new THREE.Matrix4(); private sph = new THREE.Sphere();

  constructor() {
    const R = this.root;
    this.hemi = new THREE.HemisphereLight("#ffe8f0", "#5a3a6a", 1.0);
    this.sun = new THREE.DirectionalLight("#fff0d6", 2.6); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048);
    R.add(this.hemi, this.sun, this.sun.target);
    const floorT = tileTex().clone(); floorT.repeat.set(6, 6); floorT.wrapS = floorT.wrapT = THREE.RepeatWrapping; floorT.needsUpdate = true;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24).rotateX(-Math.PI / 2), lam({ map: floorT })); floor.receiveShadow = true; R.add(floor);
    const curT = curtainTex().clone(); curT.repeat.set(5, 1); curT.wrapS = THREE.RepeatWrapping; curT.needsUpdate = true;
    const back = new THREE.Mesh(new THREE.PlaneGeometry(24, 12), lam({ map: curT })); back.position.set(0, 6, -4); back.receiveShadow = true; R.add(back);
    for (const s of [-1, 1]) { const side = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), lam({ map: curT })); side.rotation.y = -s * Math.PI / 2; side.position.set(s * 9, 6, 4); R.add(side); }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(24, 24).rotateX(Math.PI / 2), solid("#2a1a3a")); ceil.position.y = 11; R.add(ceil);
    // tarima redonda
    const dais = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.6, 0.35, 48), solid("#e8c45a")); dais.position.set(WHEEL.x, 0.175, WHEEL.z); dais.castShadow = true; dais.receiveShadow = true; R.add(dais);
    // soporte de la ruleta
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.7, WHEEL.y, 16), solid("#6a3a96")); stand.position.set(WHEEL.x, WHEEL.y / 2 + 0.35, WHEEL.z - 0.35); stand.castShadow = true; R.add(stand);
    // la ruleta: disco con números, aro dorado con bombillas
    this.wheel = new THREE.Group(); this.wheel.position.set(WHEEL.x, WHEEL.y + 0.35, WHEEL.z); R.add(this.wheel);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(WHEEL.r, WHEEL.r, 0.18, 64).rotateX(Math.PI / 2), solid("#e8c45a"));
    disc.castShadow = true; this.wheel.add(disc);
    const face = new THREE.Mesh(new THREE.CircleGeometry(WHEEL.r, 96), lam({ map: wheelTex() })); face.position.z = 0.095; this.wheel.add(face);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(WHEEL.r + 0.12, 0.14, 12, 72), solid("#d9a441")); rim.castShadow = true; R.add(rim); rim.position.copy(this.wheel.position);
    for (let k = 0; k < 20; k++) { const a = (k / 20) * Math.PI * 2, b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), this.bulbOn); b.position.set(this.wheel.position.x + Math.cos(a) * (WHEEL.r + 0.12), this.wheel.position.y + Math.sin(a) * (WHEEL.r + 0.12), WHEEL.z + 0.14); b.layers.set(NOINK); this.bulbs.push(b); R.add(b); }
    // flecha arriba (se dobla al pasar cada separador)
    this.flap = new THREE.Group(); this.flap.position.set(WHEEL.x, this.wheel.position.y + WHEEL.r + 0.55, WHEEL.z + 0.2); R.add(this.flap);
    const sh = new THREE.Shape(); sh.moveTo(-0.32, 0.2); sh.lineTo(0.32, 0.2); sh.lineTo(0, -0.55); sh.closePath();
    const arrow = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false }), solid("#e8323a")); arrow.castShadow = true; this.flap.add(arrow);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.3, 16).rotateX(Math.PI / 2), solid("#e8c45a")); knob.position.set(0, 0.2, 0.06); this.flap.add(knob);
    // focos del escenario
    for (const s of [-1, 1]) { const g = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.4, 0.7, 16), solid("#2a2a34")); g.position.set(s * 4.5, 9.5, 2); g.rotation.z = s * 0.5; R.add(g); }
  }
  private actor(i: number) { while (this.actors.length <= i) this.actors.push(new Actor(this.root)); return this.actors[i]; }
  private fx(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / FPS, c = camAt(f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.fov = c.fov; cam.near = 0.1; cam.far = 200; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.layers.enable(NOINK);
    const focus = new THREE.Vector3(...c.look), sunDir = new THREE.Vector3(0.35, 0.85, 0.55).normalize();
    this.sun.position.copy(focus).addScaledVector(sunDir, 40); this.sun.target.position.copy(focus); this.sun.intensity = 2.6;
    const sc = this.sun.shadow.camera; sc.left = -14; sc.right = 14; sc.top = 14; sc.bottom = -14; sc.near = 1; sc.far = 100; sc.updateProjectionMatrix(); this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = 0.02;
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift); TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(0, 0, 0); TONE.uSat.value = 1.0;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad; CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    scene.fog = null; scene.background = new THREE.Color("#2a1a3a");
    // ruleta y flecha
    const deg = wheelDeg(f); this.wheel.rotation.z = -THREE.MathUtils.degToRad(deg);
    const ph = (((deg + 18) % 36) + 36) % 36, speed = Math.abs(wheelDeg(f + 1) - deg);
    this.flap.rotation.z = (ph < 9 ? -(1 - ph / 9) : 0) * Math.min(0.55, 0.12 + speed * 0.02) * (speed > 0.05 ? 1 : 0);
    // bombillas: se persiguen mientras gira; parpadean todas al detenerse
    const won = f >= SPIN.b;
    this.bulbs.forEach((b, i) => { const on = won ? Math.floor(t * 6) % 2 === 0 : (i + Math.floor(t * (f >= SPIN.a ? 14 : 4))) % 3 !== 0; b.material = on ? this.bulbOn : this.bulbOff; });

    // presentador y efectos
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), light = light2D(sunDir, right);
    const st: Stage = { places: [], fx: [] };
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const lid = (() => { let s = -20; for (let n = 0; s <= f && n < 80; n++) { const k = f - s; if (k >= 0 && k < 4) return [0.5, 1, 1, 0.5][k]; s += Math.round(20 + 50 * hh(n, 13)); } return 0; })();
    const expr: Expr = f < 200 ? "grin" : f < SPIN.b - 120 ? "laugh" : f < SPIN.b ? "nervous" : f < SPIN.b + 30 ? "shock" : "laugh";
    const wave = f < 200 ? (Math.sin(t * 7) + 1) / 2 : f >= SPIN.b + 30 ? (Math.sin(t * 9) + 1) / 2 : undefined;
    const hx = 2.1, hz = 1.3, d = cam.position.distanceTo(this.v.set(hx, 1.2, hz)), [w, h, k] = tier(d);
    const o = { mode: "stand" as const, expr, facing: 0 as const, wave, light, seed: 3, blink: lid };
    st.places.push({ key: `host|${JSON.stringify(o)}`, x: hx, y: 0, z: hz, size: [w, h, k], draw: (p) => bodyFront(p, HOST, o) });
    blob(st, sunDir, hx, 0, hz);
    if (won) {
      const u = f - SPIN.b;
      if (u < 16) st.fx.push({ key: `burst|${u}`, cw: 500, ch: 500, draw: burstDraw(u / 16), x: WHEEL.x, y: this.wheel.position.y + WHEEL.r + 0.4, z: WHEEL.z + 0.35, w: 3.4, h: 3.4 });
      for (let i = 0; i < 90; i++) {
        const t0 = (i % 30) * 2, uu = (u - t0) / 30; if (uu < 0) continue;
        const x = (hh(i, 1) - 0.5) * 9, y = 9 - ((uu * (2.4 + hh(i, 2) * 1.4)) % 9.5), z = -1 + hh(i, 3) * 6, kk = (i + Math.floor(u / 3)) % 10;
        st.fx.push({ key: `conf|${kk}`, cw: 128, ch: 128, draw: confettiDraw(kk), x: x + Math.sin(t * 3 + i) * 0.3, y, z, w: 0.22, h: 0.22 });
      }
    }
    let ai = 0;
    for (const p of st.places) { const a = this.actor(ai++), [w2, h2, k2] = p.size; a.r = this.pool.req(p.key, w2, h2, k2, p.draw); a.mesh.geometry = BODY; a.mesh.visible = true; a.mesh.position.set(p.x, p.y, p.z); a.mesh.rotation.set(0, Math.atan2(cam.position.x - p.x, cam.position.z - p.z), 0); a.mesh.scale.set(1, 1, 1); }
    for (let i = ai; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    let fi = 0;
    for (const p of st.fx) {
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y, p.z), Math.max(p.w, p.h)))) continue;
      const e = this.fx(fi++); e.r = this.pool.req(p.key, p.cw, p.ch, 1, p.draw); e.use(!!p.soft); e.mesh.visible = true; e.mesh.position.set(p.x, p.y, p.z);
      if (p.flat) e.mesh.rotation.set(-Math.PI / 2, 0, p.rot ?? 0); else { e.mesh.rotation.order = "YXZ"; e.mesh.rotation.set(0, Math.atan2(cam.position.x - p.x, cam.position.z - p.z), 0); }
      e.mesh.scale.set(p.w, p.h, 1);
    }
    for (let i = fi; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    this.pool.flush(); for (let i = 0; i < ai; i++) this.actors[i].bind(); for (let i = 0; i < fi; i++) this.fxs[i].bind();
    return focus;
  }
}
export { WIN, smooth };
