// Pueblo de bloques de noche con la luna dormida en la plaza. Reutiliza las piezas propias del video de la tortuga
// (texturas pixeladas 16x16, casas, árboles, personas de bloques) y los materiales de dos tonos de la skill.
import * as THREE from "three";
import { NOINK } from "../tortuga/ink";
import { LIGHTS } from "../tortuga/lights";
import { TONE, CHAR, twoTone, untone } from "../tortuga/shade";
import { pix, pick, M, box, Person, house, tree, lam, GRASS, STONE, PLANK } from "../tortuga/world";
import { FPS, camAt, shotAt, MOON, HERO, BRO, SIGN, DOG, HEN, WINDOW_HOUSE, moonY, moonEyes, moonYawn, moonTurn, snore, HIPS, smooth } from "./story";

const hh = (i: number, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
const NIGHT = { ...LIGHTS.day, lit: [0.95, 1.0, 1.25] as [number, number, number], shade: [0.16, 0.18, 0.36] as [number, number, number], lift: [0.03, 0.04, 0.1] as [number, number, number] };
const DARK = { ...NIGHT, lit: [0.32, 0.34, 0.5] as [number, number, number], shade: [0.06, 0.07, 0.16] as [number, number, number] };
const MOONTEX = pix("moon", (x, y, r) => ((x * 7 + y * 3) % 23 === 0 || (x * 5 + y * 11) % 29 === 0 ? "#d8cc9a" : pick(r, ["#fff4c8", "#fbeebc", "#fff8d8"])));
const MOONRED = pix("moonRed", (_x, _y, r) => pick(r, ["#ff6a4a", "#f25a3a", "#ff7a5a"]));
const canvasTex = (key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d")!); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; void key; return t; };
const textCard = (txt: string, fill: string, w = 512, h = 256, size = 150) => canvasTex(txt, w, h, (g) => { g.font = `bold ${size}px Arial Rounded MT Bold, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 22; g.strokeStyle = "#141018"; g.strokeText(txt, w / 2, h / 2); g.fillStyle = fill; g.fillText(txt, w / 2, h / 2); });

export class World {
  root = new THREE.Group();
  private moon = new THREE.Group(); private moonBody: THREE.Mesh; private eyes: THREE.Mesh[] = []; private lids: THREE.Mesh[] = []; private mouth: THREE.Mesh; private mouthIn: THREE.Mesh; private brows: THREE.Mesh[] = [];
  private moonMat: THREE.MeshBasicMaterial; private moonMeshes: THREE.Mesh[] = []; private moonRedMat: THREE.MeshBasicMaterial; private glow: THREE.Mesh;
  private hero: Person; private bro: Person; private folks: Person[] = []; private dog = new THREE.Group(); private dogTail: THREE.Mesh; private hen = new THREE.Group();
  private windows: THREE.Mesh[] = []; private winOn: THREE.MeshBasicMaterial; private winOff: THREE.MeshBasicMaterial; private rattle: THREE.Group;
  private zs: THREE.Mesh[] = []; private hip: THREE.Mesh; private candles: THREE.Mesh[] = [];
  private sun: THREE.DirectionalLight; private hemi: THREE.HemisphereLight; private skyMat: THREE.ShaderMaterial; private sky: THREE.Mesh; private stars: THREE.Points;

  constructor() {
    const R = this.root;
    this.skyMat = new THREE.ShaderMaterial({ uniforms: { c0: { value: untone("#2a3a7a") }, c1: { value: untone("#141c4a") }, c2: { value: untone("#070a24") }, k: { value: 1 } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform vec3 c0, c1, c2; uniform float k; varying vec3 vP; void main(){ float e = clamp(vP.y, 0.0, 1.0); vec3 c = mix(c0, c1, smoothstep(0.0, 0.2, e)); c = mix(c, c2, smoothstep(0.2, 0.7, e)); gl_FragColor = vec4(c * k, 1.0); }", side: THREE.BackSide, depthWrite: false, fog: false });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), this.skyMat); this.sky.layers.set(NOINK); this.sky.renderOrder = -1; R.add(this.sky);
    { const n = 1500, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = hh(i, 1) * 6.28, e = 0.08 + hh(i, 2) * 1.3; p.set([Math.cos(a) * Math.cos(e) * 1000, Math.sin(e) * 1000, Math.sin(a) * Math.cos(e) * 1000], i * 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); this.stars = new THREE.Points(g, new THREE.PointsMaterial({ color: "#ffffff", size: 3.2, sizeAttenuation: false, fog: false })); this.stars.layers.set(NOINK); R.add(this.stars); }
    this.hemi = new THREE.HemisphereLight("#8aa0ff", "#1a1a3a", 0.6); this.sun = new THREE.DirectionalLight("#dfe6ff", 2.2); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); R.add(this.hemi, this.sun, this.sun.target);
    const gm = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200).rotateX(-Math.PI / 2), M("grassN", GRASS, 300, 300)); gm.receiveShadow = true; R.add(gm);
    const plaza = new THREE.Mesh(new THREE.CircleGeometry(19, 48).rotateX(-Math.PI / 2), M("plaza", STONE, 10, 10)); plaza.position.y = 0.02; plaza.receiveShadow = true; R.add(plaza);
    const street = new THREE.Mesh(new THREE.PlaneGeometry(60, 6).rotateX(-Math.PI / 2), M("street", STONE, 30, 3)); street.position.set(0, 0.025, 31); street.receiveShadow = true; R.add(street);
    // casas alrededor de la plaza mirando al centro, con ventanas encendidas
    this.winOn = new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffd27a").multiplyScalar(1.3) }); this.winOff = new THREE.MeshBasicMaterial({ color: "#1a1f3a" });
    let hi = 0;
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2 + 0.11, rr = 27 + (k % 2) * 3, x = Math.cos(a) * rr, z = Math.sin(a) * rr; if (z > 16 && Math.abs(x) < 12) continue; const g = house(R, x, z, 6, 5, 4 + (k % 3), hi++, Math.atan2(-x, -z)); this.addWindows(g, 6, 5, 4 + (k % 3)); }
    for (let k = 0; k < 6; k++) { const x = -15 + k * 6; const g = house(R, x, 38, 5, 5, 4 + (k % 2), hi++, Math.PI); this.addWindows(g, 5, 5, 4 + (k % 2)); }
    { const g = house(R, WINDOW_HOUSE.x, WINDOW_HOUSE.z, 6, 5, 5, 99, Math.atan2(-WINDOW_HOUSE.x, -WINDOW_HOUSE.z)); this.rattle = g; this.addWindows(g, 6, 5, 5); }
    for (const [x, z] of [[-20, 6], [20, 4], [-10, -22], [14, -20], [-24, -10]]) tree(R, x, z, 4);
    // la luna: bloque redondeado brillante con cara
    this.moonMat = new THREE.MeshBasicMaterial({ map: MOONTEX, color: new THREE.Color(1.25, 1.22, 1.1) }); this.moonRedMat = new THREE.MeshBasicMaterial({ map: MOONRED, color: new THREE.Color(1.2, 1.1, 1.1) });
    R.add(this.moon);
    this.moonBody = new THREE.Mesh(new THREE.BoxGeometry(24, 24, 24), this.moonMat); this.moonBody.layers.set(NOINK); this.moon.add(this.moonBody); this.moonMeshes.push(this.moonBody);
    for (const [sx, sy, sz] of [[26, 18, 18], [18, 26, 18], [18, 18, 26]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), this.moonMat); b.layers.set(NOINK); this.moon.add(b); this.moonMeshes.push(b); }
    this.glow = new THREE.Mesh(new THREE.SphereGeometry(19, 24, 16), new THREE.MeshBasicMaterial({ color: "#fff2b0", transparent: true, opacity: 0.12, depthWrite: false })); this.glow.layers.set(NOINK); this.moon.add(this.glow);
    const ink = new THREE.MeshBasicMaterial({ color: "#2a2030" }), white = new THREE.MeshBasicMaterial({ color: "#ffffff" });
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(4.2, 4.2, 0.4), white); eye.position.set(s * 4.5, 3, 13.05); eye.layers.set(NOINK); this.moon.add(eye); this.eyes.push(eye);
      const pup = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.2, 0.3), ink); pup.position.set(s * 0.3, -0.3, 0.3); eye.add(pup);
      const lidM = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.7, 0.6), ink); lidM.position.set(s * 4.5, 2.4, 13.2); lidM.layers.set(NOINK); this.moon.add(lidM); this.lids.push(lidM);
      const br = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.8, 0.5), ink); br.position.set(s * 4.5, 6.2, 13.1); br.layers.set(NOINK); this.moon.add(br); this.brows.push(br);
    }
    this.mouth = new THREE.Mesh(new THREE.BoxGeometry(5, 1, 0.5), ink); this.mouth.position.set(0, -4.5, 13.1); this.mouth.layers.set(NOINK); this.moon.add(this.mouth);
    this.mouthIn = new THREE.Mesh(new THREE.BoxGeometry(4, 1, 0.55), new THREE.MeshBasicMaterial({ color: "#c84a5a" })); this.mouthIn.position.set(0, -4.9, 13.12); this.mouthIn.layers.set(NOINK); this.moon.add(this.mouthIn);
    for (const s of [-1, 1]) { const ch = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.4, 0.3), new THREE.MeshBasicMaterial({ color: "#ffb0a0" })); ch.position.set(s * 7.5, -1.4, 13.05); ch.layers.set(NOINK); this.moon.add(ch); }
    // Z de los ronquidos y el «¡hip!»
    const zt = textCard("Z", "#cfe0ff", 256, 256, 200);
    for (let k = 0; k < 6; k++) { const z = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: zt, transparent: true, depthWrite: false })); z.layers.set(NOINK); z.visible = false; R.add(z); this.zs.push(z); }
    this.hip = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.31), new THREE.MeshBasicMaterial({ map: textCard("¡HIP!", "#ffe14a"), transparent: true, depthWrite: false })); this.hip.layers.set(NOINK); this.hip.visible = false; R.add(this.hip);
    // cartel «NO DESPERTAR»
    { const g = new THREE.Group(); g.position.set(...SIGN); R.add(g); box(g, -0.08, 0.08, 0, 1.6, -0.08, 0.08, M("post", "#6e4628")); const sgn = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.0, 0.1), [M("plankS", PLANK), M("plankS", PLANK), M("plankS", PLANK), M("plankS", PLANK), lam({ map: canvasTex("sign", 512, 220, (c) => { c.fillStyle = "#c8904e"; c.fillRect(0, 0, 512, 220); c.strokeStyle = "#5a3a22"; c.lineWidth = 14; c.strokeRect(0, 0, 512, 220); c.fillStyle = "#3a1a10"; c.font = "bold 70px Arial Rounded MT Bold, Arial, sans-serif"; c.textAlign = "center"; c.fillText("¡SHHH!", 256, 92); c.font = "bold 46px Arial, sans-serif"; c.fillText("NO DESPERTAR", 256, 166); }) }), M("plankS", PLANK)]); sgn.position.y = 1.8; sgn.castShadow = true; g.add(sgn); }
    // personas
    this.hero = new Person(R, { skin: "#f2c8a0", hair: "#4a2e1a", shirt: "#2fb3b8", pants: "#3a4a8a", shoe: "#3a2a1a", hat: "#ff8a1a" });
    this.bro = new Person(R, { skin: "#f2c8a0", hair: "#4a2e1a", shirt: "#f4d63a", pants: "#3a4a8a", shoe: "#3a2a1a" }, 0.68);
    const pals = [{ skin: "#c99067", hair: "#1a1410", shirt: "#e8323a", pants: "#2a2a34", shoe: "#2a1a10" }, { skin: "#f5d0b0", hair: "#e8c45a", shirt: "#7a4ad0", pants: "#4a4a52", shoe: "#2a1a10" }, { skin: "#8a5a3a", hair: "#2a1a10", shirt: "#4caf50", pants: "#6e4a2e", shoe: "#1a1a1a", hat: "#3f6fd8" }, { skin: "#e0b088", hair: "#5a3a22", shirt: "#d84aa8", pants: "#2a2a34", shoe: "#2a1a10" }];
    for (let k = 0; k < 4; k++) this.folks.push(new Person(R, pals[k]));
    // perro de bloques
    { const d = this.dog, br = M("dogB", "#c88a4a"), dk = M("dogD", "#7a4a2a"); d.position.set(...DOG); R.add(d); box(d, -0.35, 0.35, 0.35, 0.8, -0.6, 0.4, br); box(d, -0.3, 0.3, 0.6, 1.15, 0.35, 0.9, br); box(d, -0.18, 0.18, 0.62, 0.85, 0.85, 1.12, M("dogN", "#e8c890"));
      for (const s of [-1, 1]) { box(d, s * 0.3 - 0.08, s * 0.3 + 0.08, 0.95, 1.3, 0.5, 0.65, dk); box(d, s * 0.14 - 0.05, s * 0.14 + 0.05, 0.95, 1.03, 0.9, 0.92, M("eyeK", "#141018"), false); }
      for (const [x, z] of [[-0.22, -0.45], [0.22, -0.45], [-0.22, 0.25], [0.22, 0.25]]) box(d, x - 0.1, x + 0.1, 0, 0.38, z - 0.1, z + 0.1, br);
      this.dogTail = box(d, -0.06, 0.06, 0.65, 1.05, -0.72, -0.6, dk); box(d, -0.15, 0.15, 0.68, 0.72, 1.1, 1.13, M("eyeK", "#141018"), false); }
    // gallo castigado mirando a la pared, con cartelito
    { const h = this.hen, wh = M("henW", "#f4f2ec"); h.position.set(...HEN); R.add(h); box(h, -0.3, 0.3, 0.3, 0.8, -0.35, 0.3, wh); box(h, -0.18, 0.18, 0.75, 1.15, -0.45, -0.1, wh); box(h, -0.05, 0.05, 1.15, 1.35, -0.4, -0.1, M("comb", "#e8323a")); box(h, -0.08, 0.08, 0.9, 0.98, -0.6, -0.45, M("beak", "#f2a72e"));
      for (const s of [-1, 1]) box(h, s * 0.12 - 0.03, s * 0.12 + 0.03, 0, 0.3, -0.03, 0.03, M("beak", "#f2a72e")); box(h, -0.28, 0.28, 0.5, 0.95, 0.25, 0.55, M("tail", "#2a4a2a"));
      box(R, HEN[0] - 1.6, HEN[0] + 1.6, 0, 2.2, HEN[2] - 1.15, HEN[2] - 0.95, M("wallH", STONE, 2, 1));
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.55), lam({ map: canvasTex("castigado", 512, 200, (c) => { c.fillStyle = "#f4ecdc"; c.fillRect(0, 0, 512, 200); c.strokeStyle = "#141018"; c.lineWidth = 12; c.strokeRect(0, 0, 512, 200); c.fillStyle = "#b0262c"; c.font = "bold 74px Arial, sans-serif"; c.textAlign = "center"; c.fillText("CASTIGADO", 256, 128); }) })); tag.position.set(HEN[0], 1.6, HEN[2] - 0.92); R.add(tag); }
    // velas de la noche a oscuras
    for (let k = 0; k < 5; k++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffcf6a").multiplyScalar(2) })); c.layers.set(NOINK); c.visible = false; R.add(c); this.candles.push(c); }
  }
  private addWindows(g: THREE.Group, w: number, d: number, h: number) {
    for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), this.winOn); m.position.set(s * w * 0.3, h * 0.55 + 0.5, d / 2 + 0.08); m.layers.set(NOINK); g.add(m); this.windows.push(m); }
  }

  update(f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / FPS, c = camAt(f), sh = shotAt(f), dark = !!sh.dark;
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll); cam.fov = c.fov; cam.near = 0.1; cam.far = 2500; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.layers.enable(NOINK);
    const L = dark ? DARK : NIGHT, focus = new THREE.Vector3(...c.look);
    // la luz principal viene de la luna (arriba, detrás de la plaza)
    const my = sh.id === 8 ? 12 + 70 * smooth((f - 392) / 34) : moonY(f), moonPos = new THREE.Vector3(MOON.x, my, MOON.z);
    const sunDir = new THREE.Vector3(0.25, 0.75, -0.6).normalize(), dist = cam.position.distanceTo(focus), Rr = THREE.MathUtils.clamp(dist * 1.2 + 10, 14, 90);
    this.sun.position.copy(focus).addScaledVector(sunDir, 200); this.sun.target.position.copy(focus); this.sun.intensity = dark ? 0.5 : 2.2;
    const sc = this.sun.shadow.camera; sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 10; sc.far = 500; sc.updateProjectionMatrix(); this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift); TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(0, 0, 0); TONE.uSat.value = 1.1;
    CHAR.uCharTint.value.set(...L.charTint);
    this.sky.position.copy(cam.position); this.skyMat.uniforms.k.value = dark ? 0.35 : 1; scene.background = null; scene.fog = new THREE.Fog(untone(dark ? "#05070f" : "#141c4a"), 120, 900);
    // luna
    const show = !dark; this.moon.visible = show; this.moon.position.copy(moonPos); this.moon.rotation.set(0, moonTurn(f), sh.id === 2 ? 0.1 * Math.sin(t * 3) * (1 - smooth((f - 110) / 10)) : 0);
    const angry = !!sh.angry, mat = angry ? this.moonRedMat : this.moonMat; for (const m of this.moonMeshes) m.material = mat;
    const sn = snore(f), [e0, e1] = moonEyes(f, sh.id), yawn = moonYawn(f);
    [e0, e1].forEach((e, i) => { this.eyes[i].scale.y = Math.max(0.02, e); this.eyes[i].visible = e > 0.03; this.lids[i].visible = e < 0.5; this.lids[i].position.y = 2.4 + e * 2; });
    this.brows.forEach((b, i) => { b.rotation.z = angry ? (i ? 0.35 : -0.35) : 0; b.position.y = angry ? 5.6 : 6.2 + 0.6 * Math.max(e0, e1); });
    const mo = angry ? 0.3 : Math.max(sn * 0.6, yawn * 6), mh = 1 + mo * 1.4; this.mouth.scale.set(1 + yawn * 0.2, mh, 1); this.mouthIn.visible = mo > 0.3; this.mouthIn.scale.set(1, Math.max(0.1, mh - 1.2), 1); this.mouthIn.position.y = -4.5 - 0.0;
    this.glow.scale.setScalar(1 + 0.05 * Math.sin(t * 2));
    // Z de los ronquidos
    this.zs.forEach((z, i) => { const u = ((t * 0.45 + i / 6) % 1); z.visible = show && !angry && (f < 790 || f > 1000) && sh.id !== 2 && sh.id !== 8; z.position.set(moonPos.x + 8 + u * 6, moonPos.y + 6 + u * 12, moonPos.z + 10); z.scale.setScalar(0.6 + u); z.quaternion.copy(cam.quaternion); (z.material as THREE.MeshBasicMaterial).opacity = Math.sin(u * Math.PI); });
    // ventanas: tiemblan con los ronquidos; apagadas en la noche a oscuras
    for (const w of this.windows) w.material = dark ? this.winOff : this.winOn;
    this.rattle.position.x = WINDOW_HOUSE.x + (sh.id === 5 ? 0.08 * sn * (f % 2 ? 1 : -1) : 0); this.rattle.rotation.z = sh.id === 5 ? 0.02 * sn * (f % 2 ? 1 : -1) : 0;
    // protagonista y hermanito
    this.hero.g.position.set(...HERO); this.hero.g.rotation.y = 0; this.bro.g.position.set(...BRO); this.bro.g.rotation.y = 0;
    const hipNow = HIPS.some((h) => f >= h && f < h + 8);
    this.hero.pose(t, sh.id === 1 || sh.id === 19 ? "wave" : sh.id === 9 ? "idle" : "idle");
    this.hero.face(sh.id === 6 ? "worry" : sh.id >= 13 && sh.id <= 16 ? (sh.id === 16 ? "worry" : "shock") : sh.id === 18 ? "grin" : "smile");
    if (sh.id === 6) { this.hero.armR.rotation.set(-1.1, 0, 2.2); } // dedo en la boca: ¡shhh!
    if (sh.id === 16 || (sh.id === 17 && f < 990)) { this.hero.armR.rotation.set(-0.6, 0, 1.0); this.hero.g.position.x = BRO[0] - 1.0; } // le tapa la boca al hermanito
    if (sh.id === 18) { this.hero.armL.rotation.z = -0.6; this.hero.armR.rotation.z = 0.6; this.hero.g.rotation.y = 0.1 * Math.sin(t * 2); } // se encoge de hombros
    this.bro.pose(t, sh.id === 19 ? "wave" : "idle"); this.bro.face(hipNow ? "shock" : sh.id === 16 ? "worry" : "smile");
    if (hipNow) this.bro.g.position.y += 0.25 * Math.sin(((f % 8) / 8) * Math.PI);
    this.hip.visible = hipNow && !dark; this.hip.position.set(BRO[0] + 0.05, 1.55 + ((f % 8) / 8) * 0.12, BRO[2] + 0.4); this.hip.quaternion.copy(cam.quaternion); this.hip.scale.setScalar(0.8 + ((f % 8) / 8) * 0.4);
    // vecinos de puntillas (toma 10) o con velas (toma 9)
    this.folks.forEach((p, k) => {
      if (sh.id === 10) { const x = -2.6 + k * 1.25 + ((f - 484) / 100) * 3.4; p.g.position.set(x, 0.12 + 0.06 * Math.abs(Math.sin(t * 6 + k)), 30.5); p.g.rotation.y = Math.PI / 2; p.pose(t * 0.5 + k, "walk"); p.armL.rotation.z = -0.8; p.armR.rotation.z = 0.8; p.face("worry"); }
      else if (sh.id === 9) { p.g.position.set(-3 + k * 2.2, 0, 23 + (k % 2)); p.g.rotation.y = 0; p.pose(t, "idle"); p.armR.rotation.x = -1.2; p.face("worry"); }
      else { p.g.position.set(-40 - k * 2, 0, 60); }
    });
    this.candles.forEach((c2, k) => { c2.visible = sh.id === 9 && k < 4; c2.position.set(-3 + k * 2.2 + 0.25, 1.35, 23 + (k % 2) + 0.55); c2.scale.y = 1 + 0.3 * Math.sin(t * 20 + k); });
    // perro callado (mueve la cola en silencio) y gallo castigado
    this.dogTail.rotation.z = 0.5 * Math.sin(t * 10); this.dog.rotation.y = 0.3;
    this.hen.rotation.y = Math.PI; this.hen.position.y = 0.02 * Math.abs(Math.sin(t * 4));
    return focus;
  }
}
