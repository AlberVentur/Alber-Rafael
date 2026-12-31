import * as T from "../lib/three.js";
import { crearMundo, lim, mez, suave, girar, BORDE } from "./mundo.js";
import { crearTerreno, uClima } from "./terreno.js";
import { crearCielo } from "./cielo.js";
import { crearEscenario } from "./escenario.js";
import { crearAnimales, ESPECIES } from "./animales.js";
import { Persona, crearArma, ARMAS } from "./personas.js";
import { iniciarSonido, ponerVolumen, ambiente, suena } from "./sonido.js";
import { cuentas } from "./cuentas.js";
import { Sala, nuevoCodigo, limpiarCodigo } from "./red.js";

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], params = new URLSearchParams(location.search);
const V = T.Vector3, tactil = matchMedia("(pointer:coarse)").matches || params.has("tactil");
const ajustes = { calidad: "auto", sens: 1, vol: .8, ...JSON.parse(localStorage.getItem("arenal:ajustes") || "{}") };
const calidad = params.get("calidad") || (ajustes.calidad === "auto" ? (tactil || (navigator.hardwareConcurrency || 8) < 5 ? "media" : "alta") : ajustes.calidad), ALTA = calidad === "alta";
ponerVolumen(ajustes.vol); if (tactil) document.body.classList.add("tactil");

// ============================== imagen ==============================
const lienzo = $("#lienzo"), rend = new T.WebGLRenderer({ canvas: lienzo, antialias: !ALTA, powerPreference: "high-performance" });
rend.shadowMap.enabled = true; rend.shadowMap.type = T.PCFShadowMap; rend.outputColorSpace = T.SRGBColorSpace;
let escala = Math.min(devicePixelRatio || 1, ALTA ? 1.75 : 1.3); if (params.has("px")) escala = +params.get("px");
const cam = new T.PerspectiveCamera(72, 1, .08, 1900), camArma = new T.PerspectiveCamera(55, 1, .01, 6), escArma = new T.Scene();
const solArma = new T.DirectionalLight(0xffffff, 2), ambArma = new T.HemisphereLight(0xffffff, 0x886644, 1), fogonazo = new T.PointLight(0xffb060, 0, 3, 1.5); escArma.add(solArma, solArma.target, ambArma, fogonazo);
let env, compo, pMundo, pBloom, pColor;

// Corrección de color: exposición, curva de cine, sombras frías y luces cálidas, saturación, viñeta y grano
const COLOR = {
  uniforms: { tDiffuse: { value: null }, uExp: { value: 1 }, uNoche: { value: 0 }, uLluvia: { value: 0 }, uDano: { value: 0 }, uT: { value: 0 } },
  vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",
  fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform float uExp,uNoche,uLluvia,uDano,uT;
vec3 aces(vec3 v){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return clamp(b*v,0.,1.);}
void main(){vec3 c=max(texture2D(tDiffuse,u).rgb,0.)*uExp*1.55;c=aces(c);
float l=dot(c,vec3(.2126,.7152,.0722));
vec3 som=mix(vec3(.93,1.,1.07),vec3(.82,.95,1.22),uNoche),luc=mix(vec3(1.07,1.01,.91),vec3(1.,1.,1.03),max(uNoche,uLluvia*.8));
c*=mix(som,luc,smoothstep(.05,.7,l));
l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,mix(1.14,.84,max(uNoche*.7,uLluvia*.8)));
c=mix(c,c*c*(3.-2.*c),.16);
float v=dot(u-.5,u-.5);c*=1.-v*.62;c=mix(c,vec3(l*.9,l*.1,.02),uDano*smoothstep(.06,.4,v));
c=mix(12.92*c,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
c+=(fract(sin(dot(floor(gl_FragCoord.xy)+fract(uT)*71.,vec2(12.9898,78.233)))*43758.5453)-.5)*.02;gl_FragColor=vec4(c,1.);}`
};
function medir() {
  const w = innerWidth, h = innerHeight; rend.setPixelRatio(escala); rend.setSize(w, h, false); cam.aspect = camArma.aspect = w / h; cam.updateProjectionMatrix(); camArma.updateProjectionMatrix();
  if (compo) { compo.setPixelRatio(escala); compo.setSize(w, h); }
}
addEventListener("resize", medir);

// ============================== carga ==============================
const modelos = {}, texturas = {}, NOMBRES = "camello zorro cabra gavilan conejo lobo caballo1 caballo2 caballo3 palma1 palma2 acacia arbolseco arbusto roca1 roca2 roca3 puesto tienda1 tienda2 revolver escopeta fusil francotirador metralleta cactus agave cofre avion sombrero persona1 persona2 persona3 persona4 vendedor".split(" ");
const TEX = "gravelly_sand gravelly_sand_n aerial_beach_01_n rock_face_03 rock_face_03_n mud_cracked_dry_03 mud_cracked_dry_03_n patterned_clay_plaster patterned_clay_plaster_n yellow_plaster yellow_plaster_n weathered_planks weathered_planks_n".split(" ");
const tex = (n, color) => { const t = texturas[n]; if (color) t.colorSpace = T.SRGBColorSpace; return t; };
async function cargar() {
  const gl = new T.GLTFLoader().setMeshoptDecoder(T.MeshoptDecoder), tl = new T.TextureLoader(), n = NOMBRES.length + TEX.length; let k = 0; const ya = () => { $("#carga-b").style.width = ++k / n * 88 + "%"; };
  const reintenta = async f => { for (let i = 0; ; i++) try { return await f(); } catch (e) { if (i > 2) throw e; await new Promise(r => setTimeout(r, 700 * (i + 1))); } };
  await Promise.all([...NOMBRES.map(async m => { modelos[m] = await reintenta(() => gl.loadAsync("modelos/" + m + ".glb")); ya(); }), ...TEX.map(async m => { const t = texturas[m] = await reintenta(() => tl.loadAsync("texturas/" + m + ".webp")); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = ALTA ? 8 : 3; ya(); })]);
}

// ============================== mundo ==============================
let esc, mundo, terreno, cielo, esce, fauna, vendedores = [], particulas;
const W = { hora: 9, lluvia: 0, nubes: 0, mojado: 0, llueve: false, cambio: 170, avionEn: 150 };
function montar(semilla) {
  if (esc) { esc.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.userData.propio || o.isReflector) { o.geometry?.dispose(); o.dispose?.(); } }); terreno.grupo.traverse(o => o.geometry?.dispose()); esce.cajas.forEach(g => g.isGroup && g.children.forEach(m => m.geometry.dispose())); cielo.luz.shadow.map?.dispose(); }
  esc = new T.Scene(); mundo = crearMundo(semilla); cielo = crearCielo(esc, calidad); terreno = crearTerreno(mundo, tex); esc.add(terreno.grupo);
  esce = crearEscenario(esc, mundo, { modelos, tex }, calidad); fauna = crearAnimales(esc, mundo, modelos); vendedores = [];
  for (const v of esce.vendedores) { const p = new Persona(modelos.vendedor); p.raiz.position.set(v.x, v.y, v.z); p.raiz.rotation.y = v.ry + Math.PI; p.pos = v; esc.add(p.raiz); vendedores.push(p); }
  const luz = new T.SpotLight(0xfff0d0, 0, 60, .52, .55, 1.3); cam.add(luz, luz.target); luz.position.set(.2, -.15, 0); luz.target.position.set(0, -.05, -5); esc.add(cam); W.linterna = luz;
  particulas = crearParticulas(); esc.add(particulas.g); cofres3D.clear(); vuelo = null;
  if (ALTA) {
    if (!compo) { compo = new T.EffectComposer(rend, new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 })); pMundo = new T.RenderPass(esc, cam); const pa = new T.RenderPass(escArma, camArma); pa.clear = false; pa.clearDepth = true; pBloom = new T.UnrealBloomPass(new T.Vector2(256, 256), .42, .55, 1.05); pColor = new T.ShaderPass(COLOR); compo.addPass(pMundo); compo.addPass(pa); compo.addPass(pBloom); compo.addPass(pColor); medir(); }
    pMundo.scene = esc;
  } else { rend.toneMapping = T.ACESFilmicToneMapping; rend.autoClear = false; }
}
function crearParticulas() {
  const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(.4, "rgba(255,255,255,.4)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const t = new T.CanvasTexture(c), G = new T.Group(), L = []; for (let i = 0; i < 70; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; G.add(s); L.push({ s, v: new V(), t: 0 }); } let k = 0;
  return { g: G,
    echar(x, y, z, col, tam, vida, vx = 0, vy = .4, vz = 0, crece = 1.5, op = .5, brillo = 1) { const p = L[k++ % L.length]; p.s.position.set(x, y, z); p.s.material.color.set(col).multiplyScalar(brillo > 1 ? brillo : mez(.12, 1, cielo.dia)); p.s.scale.setScalar(tam); Object.assign(p, { t: vida, T: vida, tam, crece, op }); p.v.set(vx, vy, vz); p.s.visible = true; },
    actualizar(dt) { for (const p of L) if (p.t > 0) { p.t -= dt; const q = 1 - p.t / p.T; p.s.position.addScaledVector(p.v, dt); p.v.multiplyScalar(1 - dt * 1.5); p.s.scale.setScalar(p.tam * (1 + q * p.crece)); p.s.material.opacity = p.op * (1 - q); if (p.t <= 0) p.s.visible = false; } } };
}

// ============================== jugador ==============================
const J = { p: new V(), vy: 0, yaw: 0, pitch: 0, vel: 0, caballo: null, piso: true, paso: 0, muerto: false, apunta: 0, retro: 0, enfria: 0, luz: false, dano: 0, montura: null };
let cuenta = null, D = null, jugando = false, sala = null, codigo = "", anfitrion = true, pausa = false, brazos = null, armas3D = {}, armaVista = null, sombraYo = null;
const otros = new Map(), abiertos = new Map(), cofres3D = new Map(), tecla = {}, tac = { x: 0, y: 0, fuego: false };
let vuelo = null;
const sombreroDe = i => i === 3 ? null : modelos.sombrero; // el soldado ya lleva gorra

function vestirme() {
  if (brazos) escArma.remove(brazos.raiz); brazos = new Persona(modelos["persona" + (D.persona + 1)], { soloBrazos: true }); brazos.raiz.position.set(0, -1.68, .1); escArma.add(brazos.raiz);
  if (sombraYo) sombraYo.raiz.removeFromParent(); sombraYo = null;
  if (ALTA) { sombraYo = new Persona(modelos["persona" + (D.persona + 1)], { sombrero: sombreroDe(D.persona) }); sombraYo.raiz.traverse(o => { if (o.isMesh) { o.material = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); o.receiveShadow = false; } }); esc.add(sombraYo.raiz); }
  tomar(D.arma);
}
function tomar(id) { if (!D.armas.includes(id)) return; D.arma = id; if (armaVista) escArma.remove(armaVista); armaVista = armas3D[id] ||= crearArma(modelos, id, env); escArma.add(armaVista); J.enfria = Math.max(J.enfria, .25); J.saca = 1; pintarArmas(); }
const siguienteArma = (n = 1) => { const i = D.armas.indexOf(D.arma); tomar(D.armas[(i + n + D.armas.length) % D.armas.length]); suena.clic(); };

function moverme(dt) {
  if (J.muerto) return;
  let ax = (tecla.KeyD || tecla.ArrowRight ? 1 : 0) - (tecla.KeyA || tecla.ArrowLeft ? 1 : 0) + tac.x, az = (tecla.KeyS || tecla.ArrowDown ? 1 : 0) - (tecla.KeyW || tecla.ArrowUp ? 1 : 0) + tac.y; const m = Math.hypot(ax, az); if (m > 1) { ax /= m; az /= m; }
  const corre = (tecla.ShiftLeft || tecla.ShiftRight || Math.hypot(tac.x, tac.y) > .93) && az < -.3 && J.apunta < .3, hambre = D.hambre <= 0 ? .75 : 1;
  const p = J.p;
  if (J.caballo) {
    const obj = az < -.1 ? (corre ? 13 : 5.2) * Math.min(1, -az * 1.1) : az > .2 ? -1.6 : 0; J.vel += (obj - J.vel) * lim(dt * (obj > J.vel ? 1.1 : 2.4)); if (Math.abs(ax) > .15) J.yaw -= ax * dt * 1.5;
    J.cyaw = girar(J.cyaw, J.yaw, lim(dt * (1 + Math.abs(J.vel) * .22)));
    const q = { x: p.x - Math.sin(J.cyaw) * J.vel * dt, y: p.y, z: p.z - Math.cos(J.cyaw) * J.vel * dt }; if (mundo.empujar(q, .75, 2.2, .3)) J.vel *= 1 - dt * 3; const h = mundo.altura(q.x, q.z);
    if ((h - p.y) / Math.max(Math.abs(J.vel) * dt, .001) < 1.05 && Math.max(Math.abs(q.x), Math.abs(q.z)) < BORDE) { p.x = q.x; p.z = q.z; p.y = h; } else J.vel *= .8;
    J.paso += Math.abs(J.vel) * dt; if (J.paso > (J.vel > 8 ? 1.5 : .95)) { J.paso = 0; suena.casco(lim(.35 + Math.abs(J.vel) / 13)); if (J.vel > 6 && W.mojado < .3) particulas.echar(p.x + Math.sin(J.cyaw) * 1.3, p.y + .2, p.z + Math.cos(J.cyaw) * 1.3, 0xd9b483, .9, 1.3, Math.sin(J.cyaw), .8, Math.cos(J.cyaw), 2.4, .35); }
    const a = fauna.lista.get(J.caballo); if (a) Object.assign(a, { x: p.x, y: p.y, z: p.z, yaw: J.cyaw, vel: Math.abs(J.vel), est: 5 }); else bajar(true);
    J.piso = true; J.vy = 0; J.mueve = Math.abs(J.vel); return;
  }
  const v = (corre ? 6.4 : mez(3.6, 2, J.apunta)) * hambre * (esce.enAgua(p.x, p.z, p.y) ? .5 : 1), s = Math.sin(J.yaw), c = Math.cos(J.yaw);
  J.vx = mez(J.vx || 0, (ax * c + az * s) * v, lim(dt * (J.piso ? 12 : 2.5))); J.vz = mez(J.vz || 0, (-ax * s + az * c) * v, lim(dt * (J.piso ? 12 : 2.5)));
  const intenta = (dx, dz) => { const q = { x: p.x + dx, y: p.y, z: p.z + dz }; mundo.empujar(q, .32); const h = mundo.altura(q.x, q.z), d = Math.hypot(q.x - p.x, q.z - p.z); if (d > 1e-4 && h > p.y - .3 && (mundo.altura(q.x, q.z) - mundo.altura(p.x, p.z)) / d > 1.15) return false; if (Math.max(Math.abs(q.x), Math.abs(q.z)) > BORDE + 25) return false; p.x = q.x; p.z = q.z; return true; };
  const dx = J.vx * dt, dz = J.vz * dt; if (!intenta(dx, dz) && !intenta(dx, 0)) intenta(0, dz);
  if ((tecla.Space || tac.salto) && J.piso) { J.vy = 5; J.piso = false; } tac.salto = false;
  const h = mundo.suelo(p.x, p.z, p.y); J.vy -= 13.5 * dt; p.y += J.vy * dt; if (p.y <= h || (J.piso && J.vy <= 0 && p.y - h < .45)) { if (J.vy < -11) herirme(Math.min(60, (-J.vy - 11) * 9)); p.y = h > p.y && h - p.y < .6 && J.piso ? mez(p.y, h, lim(dt * 18)) : h; J.vy = 0; J.piso = true; } else J.piso = false;
  J.mueve = Math.hypot(J.vx, J.vz); J.vel = J.mueve; J.corre = corre && J.mueve > 4;
  if (J.piso) { J.paso += J.mueve * dt; if (J.paso > (J.corre ? 2.1 : 1.45)) { J.paso = 0; suena.paso(J.corre, W.mojado > .4); } }
}
function herirme(d) { if (J.muerto || !jugando) return; D.vida -= d; J.dano = 1; suena.dano(); $("#vineta").style.opacity = .9; setTimeout(() => { $("#vineta").style.opacity = 0; }, 160); if (D.vida <= 0) { D.vida = 0; J.muerto = true; D.carne = Math.floor(D.carne / 2); if (J.caballo) bajar(); document.exitPointerLock?.(); setTimeout(() => $("#d-muerte").showModal(), 700); guardar(); } }
function revivir() { D.vida = 100; D.hambre = Math.max(D.hambre, 60); J.muerto = false; aparecer(); $("#d-muerte").close(); guardar(); capturar(); }
function aparecer(x = 5 + Math.random() * 3, z = 12 + Math.random() * 3) { const q = { x, y: mundo.altura(x, z), z }; mundo.empujar(q, .5); J.p.set(q.x, mundo.altura(q.x, q.z) + .2, q.z); J.vx = J.vz = J.vy = 0; J.piso = false; }

// ---------- disparo ----------
const dir = new V(), boca = new V(), eje = new V(), ojo = new V();
function trazo(a, b) { const l = a.distanceTo(b); if (l < 4) return; const g = new T.Mesh(trazo.g ||= new T.CylinderGeometry(.008, .008, 1, 5).rotateX(Math.PI / 2), trazo.m ||= new T.MeshBasicMaterial({ color: new T.Color(6, 4, 1.8), transparent: true, opacity: .65, depthWrite: false })); g.scale.z = Math.min(l * .5, 16); g.position.copy(a).lerp(b, .4); g.lookAt(b); esc.add(g); setTimeout(() => g.removeFromParent(), 45); }
function disparar() {
  const A = ARMAS[D.arma]; if (J.enfria > 0 || J.muerto) return; J.enfria = A.cad; J.retro = 1; J.sube = (J.sube || 0) + A.retro * .011; J.yaw += (Math.random() - .5) * A.retro * .006; suena.disparo(A.sonido);
  fogonazo.intensity = 5; J.fogon = .05; destello.visible = J.apunta < .8 || !A.telescopio; destello.rotation.z = Math.random() * 6; destello.scale.setScalar(.75 + Math.random() * .5);
  boca.copy(armaVista.userData.boca).applyMatrix4(armaVista.matrixWorld); destello.position.copy(boca); fogonazo.position.copy(boca).add(eje.set(0, .1, .1)); boca.applyMatrix4(cam.matrixWorld);
  let dio = false, total = new Map();
  for (let i = 0; i < (A.perdigones || 1); i++) {
    const r = A.disp * (1 - J.apunta * .7) * (1 + J.mueve * .12), a = Math.random() * 6.28, q = Math.sqrt(Math.random()) * r; dir.set(Math.cos(a) * q, Math.sin(a) * q, -1).normalize().applyQuaternion(cam.quaternion);
    let t = mundo.rayo(cam.position, dir, A.alcance); const g = fauna.rayo(cam.position, dir, t); if (g) { t = g.t; total.set(g.a.id, (total.get(g.a.id) || 0) + A.dano * (g.cabeza ? 2.2 : 1)); dio = true; }
    const fin = cam.position.clone().addScaledVector(dir, t); if (i < 3) trazo(boca, fin);
    if (t < A.alcance) { if (g) particulas.echar(fin.x, fin.y, fin.z, 0x6b1712, .22, .5, 0, .3, 0, 2, .8); else { particulas.echar(fin.x, fin.y + .05, fin.z, 0xd8b586, .3, .9, 0, 1, 0, 3, .6); if (W.mojado < .3) particulas.echar(fin.x, fin.y + .1, fin.z, 0xc9a271, .15, .6, 0, 2.4, 0, 3, .7); } }
  }
  if (dio) { $("#mira").classList.add("da"); setTimeout(() => $("#mira").classList.remove("da"), 110); }
  for (const [id, d] of total) pedir({ t: "dano", id, d });
  pedir({ t: "tiro", ar: D.arma, x: J.p.x, y: J.p.y + 1.5, z: J.p.z });
}
const destello = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); x.translate(64, 64); for (let i = 0; i < 9; i++) { x.rotate(.7 + i * .13); const g = x.createLinearGradient(0, 0, 62, 0); g.addColorStop(0, "rgba(255,240,190,.95)"); g.addColorStop(1, "rgba(255,130,20,0)"); x.fillStyle = g; x.beginPath(); x.moveTo(0, -9); x.lineTo(30 + (i % 3) * 16, 0); x.lineTo(0, 9); x.fill(); } const m = new T.Mesh(new T.PlaneGeometry(.26, .26), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, blending: T.AdditiveBlending, depthWrite: false, color: new T.Color(4, 3.2, 2) })); m.visible = false; escArma.add(m); return m; })();

// ============================== órdenes: el anfitrión decide y avisa ==============================
const miId = () => sala?.yo || "yo";
function pedir(m) { if (anfitrion) decidir(miId(), m); else sala?.enviar(m); }
function avisar(m) { recibir(m); sala?.enviar(m); }
const quien = id => id === miId() ? { x: J.p.x, y: J.p.y, z: J.p.z, id } : otros.get(id)?.d;
function decidir(id, m) {
  const q = quien(id); if (!q) return;
  if (m.t === "dano") { const a = fauna.herir(m.id, lim(+m.d || 0, 0, 500), { x: q.x, z: q.z, id }); if (a) avisar({ t: "cayo", id: a.id, e: a.tipo, por: id }); }
  else if (m.t === "tiro") { fauna.asustar(m.x, m.z, 75); avisar({ ...m, por: id }); }
  else if (m.t === "desollar") { const a = fauna.lista.get(m.id); if (a && a.est === 3) { fauna.quitar(a.id); avisar({ t: "carne", a: id, n: ESPECIES[a.tipo].carne, e: a.tipo }); } }
  else if (m.t === "abrir") { const c = esce.cofres.find(c => c.id === m.id); if (c && !abiertos.has(c.id)) { avisar({ t: "cofre", id: c.id, n: Math.round((c.especial ? 160 : 35) + Math.random() * (c.especial ? 90 : 75)), por: id }); } }
  else if (m.t === "montar") { const a = fauna.lista.get(m.id); if (a && a.tipo === "caballo" && a.est !== 5) { for (const b of fauna.lista.values()) if (b.de === id) { b.de = null; b.est = 0; } a.est = 5; a.de = id; a.llamado = null; avisar({ t: "monta", id: a.id, a: id }); } }
  else if (m.t === "bajar") { const a = fauna.lista.get(m.id); if (a && a.de === id) { a.de = null; a.est = 0; a.t = 12; a.vel = 0; a.casa = [a.x, a.z]; } }
  else if (m.t === "llamar") { let a = fauna.lista.get(m.id), md = 1e9; if (!a || a.est === 5) { a = null; for (const b of fauna.lista.values()) if (b.tipo === "caballo" && b.est !== 5) { const d = Math.hypot(b.x - q.x, b.z - q.z); if (d < md) { md = d; a = b; } } } if (a) { if (Math.hypot(a.x - q.x, a.z - q.z) > 70) for (let i = 0; i < 20; i++) { const g = Math.random() * 6.28, x = q.x + Math.cos(g) * 55, z = q.z + Math.sin(g) * 55; if (mundo.normal(x, z)[1] > .85 && Math.max(Math.abs(x), Math.abs(z)) < 930) { a.x = x; a.z = z; a.y = mundo.altura(x, z); break; } } a.llamado = id; a.est = 2; } }
  else if (m.t === "puerta") { const p = esce.puertas[m.id]; if (!p) return; if (p.seg && p.seg !== id) return; const seg = m.seg ? id : null, ab = seg ? 0 : m.ab ? 1 : 0; avisar({ t: "puerta", id: p.id, ab, seg, por: id }); }
  else if (m.t === "dormir" && cielo.noche > .5) { W.hora = 6.4; avisar({ t: "amanece" }); }
}
function recibir(m) {
  const yo = miId(), n = id => id === yo ? "Tú" : otros.get(id)?.d?.n || "Tu compañero";
  if (m.t === "cayo") { const e = ESPECIES[m.e]; if (!e) return; if (m.por === yo) { D.cazados++; aviso(`${e.nombre} abatido. Acércate para sacar la carne.`); } }
  else if (m.t === "tiro") { if (m.por !== yo && ARMAS[m.ar]) { suena.disparo(ARMAS[m.ar].sonido, Math.hypot(m.x - J.p.x, m.z - J.p.z)); const o = otros.get(m.por); if (o) o.fogon = .06; } }
  else if (m.t === "carne") { if (m.a === yo) { D.carne += m.n; aviso(`+${m.n} de carne cruda. Ásala en una fogata para que alimente más.`); suena.comer(); hudFijo(); } }
  else if (m.t === "cofre") { abiertos.set(m.id, 480); D.monedas += m.n; D.tesoros++; aviso(`+${m.n} monedas`, 1); if (m.por !== yo) aviso(`${n(m.por)} encontró un tesoro y lo compartió contigo.`); suena.cofre(); suena.moneda(); hudFijo(); }
  else if (m.t === "monta") { if (m.a === yo) { const a = fauna.lista.get(m.id); if (!a) return; J.caballo = J.montura = m.id; J.p.set(a.x, a.y, a.z); J.cyaw = J.yaw = a.yaw; J.vel = 0; suena.relincho(); } }
  else if (m.t === "amanece") { W.hora = 6.4; aviso("Amanece", 1); }
  else if (m.t === "muerde") { if (m.a === yo) herirme(m.d); }
  else if (m.t === "puerta") { const q = esce.puertas[m.id]; if (!q) return; const antes = !!q.seg, ab = q.ab; esce.puerta(m.id, m.ab, m.seg); if (Math.hypot(q.x - J.p.x, q.z - J.p.z) < 25) { if (antes !== !!m.seg) suena.seguro(); if (ab !== q.ab) suena.puerta(m.ab); } if (m.por === yo && antes !== !!m.seg) aviso(m.seg ? "Puerta con seguro" : "Quitaste el seguro"); }
  else if (m.t === "avion") lanzarAvion(m);
  else if (m.t === "abiertos") { for (const i of m.l) if (!abiertos.has(i)) abiertos.set(i, 480); }
}
function bajar(perdido) { if (!J.caballo) return; const id = J.caballo; J.caballo = null; if (!perdido) pedir({ t: "bajar", id }); const s = J.cyaw - Math.PI / 2, q = { x: J.p.x - Math.sin(s) * -1.3, y: J.p.y, z: J.p.z - Math.cos(s) * -1.3 }; mundo.empujar(q, .4); J.p.x = q.x; J.p.z = q.z; J.vel = J.vx = J.vz = 0; }

// ---------- avión que suelta una caja ----------
function lanzarAvion(m) { const c = { id: m.id, x: m.x, z: m.z, y: mundo.altura(m.x, m.z), ry: m.g, especial: 1, cae: 95 }; if (vuelo?.o) esc.remove(vuelo.o); const o = modelos.avion.scene.clone(true); o.scale.setScalar(11.5); esc.add(o); vuelo = { o, c, t: 0, g: m.g, h: c.y + 95, humo: 0 }; aviso("Un avión va a soltar una caja. Sigue el humo rojo."); }
function volar(dt) {
  if (!vuelo) return; const v = vuelo; v.t += dt; const s = (v.t - 11) * 62, dx = -Math.sin(v.g), dz = -Math.cos(v.g);
  if (v.o) { v.o.position.set(v.c.x + dx * s, v.h, v.c.z + dz * s); v.o.rotation.set(0, v.g + Math.PI, Math.sin(v.t * .7) * .06, "YXZ"); if ((v.s = (v.s || 0) - dt) < 0) { v.s = .55; const d = v.o.position.distanceTo(cam.position); if (d < 600) suena.avion(.35 * Math.pow(1 - d / 600, 2)); } if (s > 1100) { esc.remove(v.o); v.o = null; } }
  if (v.t > 11 && !v.puesto) { v.puesto = 1; esce.cofres = esce.cofres.filter(c => !c.especial || c === v.c); esce.cofres.push(v.c); }
  if (v.puesto && !abiertos.has(v.c.id)) { v.c.cae = Math.max(0, v.c.cae - dt * 11); if ((v.humo -= dt) < 0 && v.t < 400) { v.humo = .22; const y = v.c.y + v.c.cae + .6; particulas.echar(v.c.x, y, v.c.z, 0xc4301c, 1.4, 6, .7, 3.6, .4, 3.4, .5); } }
}

// ============================== compañeros ==============================
const yoDatos = () => ({ id: miId(), n: cuenta.nombre, p: D.persona, x: +J.p.x.toFixed(2), y: +J.p.y.toFixed(2), z: +J.p.z.toFixed(2), g: +J.yaw.toFixed(3), i: +J.pitch.toFixed(2), v: +J.mueve.toFixed(1), ar: D.arma, c: J.caballo || 0, m: J.muerto ? 1 : 0 });
function verOtro(d) {
  if (!d || typeof d.id !== "string" || d.id === miId() || !Number.isFinite(d.x + d.y + d.z + d.g)) return; let o = otros.get(d.id);
  if (!o) { o = { d, x: d.x, y: d.y, z: d.z, g: d.g, i: 0 }; otros.set(d.id, o); aviso(`${String(d.n).slice(0, 16)} entró a la partida`, 1); pintarLista(); }
  if (!o.per || o.pers !== d.p) { o.per?.raiz.removeFromParent(); o.pers = lim(d.p | 0, 0, 3); o.per = new Persona(modelos["persona" + (o.pers + 1)], { sombrero: sombreroDe(o.pers) }); const e = letrero(String(d.n).slice(0, 16)); e.position.y = 2.15; o.per.raiz.add(e); esc.add(o.per.raiz); o.arma = null; }
  if (ARMAS[d.ar] && o.arma?.userData.id !== d.ar) { o.arma?.removeFromParent(); o.arma = crearArma(modelos, d.ar, env); o.per.raiz.add(o.arma); }
  o.d = d; o.visto = performance.now();
}
function letrero(t) { const c = document.createElement("canvas"); c.width = 256; c.height = 56; const x = c.getContext("2d"); x.font = "700 32px Barlow,sans-serif"; x.textAlign = "center"; x.lineWidth = 7; x.strokeStyle = "rgba(20,12,5,.8)"; x.strokeText(t, 128, 38); x.fillStyle = "#ffe9c0"; x.fillText(t, 128, 38); const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), depthWrite: false, fog: false })); s.scale.set(1.1, .24, 1); return s; }
function quitarOtro(id) { const o = otros.get(id); if (!o) return; o.per?.raiz.removeFromParent(); otros.delete(id); aviso(`${String(o.d.n).slice(0, 16)} salió de la partida`); if (anfitrion) for (const a of fauna.lista.values()) if (a.de === id) { a.de = null; a.est = 0; } if (anfitrion) for (const q of esce.puertas) if (q.seg === id) avisar({ t: "puerta", id: q.id, ab: 0, seg: null, por: id }); pintarLista(); }
function moverOtros(dt) {
  for (const o of otros.values()) {
    const d = o.d, k = lim(dt * 9), R = o.per.raiz; if (Math.hypot(d.x - o.x, d.z - o.z) > 15) { o.x = d.x; o.z = d.z; o.y = d.y; } o.x += (d.x - o.x) * k; o.y += (d.y - o.y) * k; o.z += (d.z - o.z) * k; o.g = girar(o.g, d.g, k); o.i += (d.i - o.i) * k; const c = d.c && fauna.lista.get(d.c);
    if (c && anfitrion) Object.assign(c, { x: d.x, y: d.y, z: d.z, yaw: d.g, vel: d.v }); if (c?.o) { R.position.set(c.rx, c.ry + .5, c.rz); R.rotation.set(0, c.ryaw, 0); } else { R.position.set(o.x, o.y, o.z); R.rotation.set(d.m ? -1.5 : 0, o.g, 0, "YXZ"); }
    o.per.animar(dt, { vel: c ? 0 : d.v, cab: o.i, montado: !!c, arma: o.arma, trote: d.v / 13 }); if (o.fogon > 0) { o.fogon -= dt; const b = o.arma.userData.boca.clone().applyMatrix4(o.arma.matrixWorld); particulas.echar(b.x, b.y, b.z, 0xffa040, .4, .06, 0, 0, 0, .5, 1, 5); }
  }
}

// ============================== red ==============================
function prepararSala() {
  sala.on("entra", p => { if (anfitrion) sala.enviar({ t: "mundo", s: mundo.semilla, h: W.hora, ll: W.lluvia, ab: [...abiertos.keys()], pu: esce.puertas.filter(q => q.ab || q.seg).map(q => [q.id, q.ab, q.seg]) }, p); })
    .on("sale", p => { if (anfitrion) { quitarOtro(p.id); sala.enviar({ t: "sale", id: p.id }); } else if (jugando) { salirAlMenu("Tu compañero cerró la partida. Tus monedas y armas quedaron guardadas."); } else { errorUnir("Se perdió la conexión con la partida."); } })
    .on("mensaje", (p, m) => { if (anfitrion) { if (m.t === "e") { if (m.j) { m.j.id = p.id; verOtro(m.j); } } else decidir(p.id, m); } else desdeAnfitrion(m); });
}
async function desdeAnfitrion(m) {
  if (m.t === "mundo") { if (jugando) return; estadoUnir("Entrando al desierto…"); await pausaUI(); Object.assign(W, { hora: m.h, lluvia: m.ll, nubes: m.ll }); entrar(m.s, m.ab, m.pu); }
  else if (!jugando) return;
  else if (m.t === "e") { fauna.aplicar(m.a); W.meta = m.h; if (Math.abs(((m.h - W.hora + 36) % 24) - 12) > .05) W.hora = m.h; W.llueve = m.l; W.nubObj = m.nu; for (const d of m.j) verOtro(d); } else if (m.t === "sale") quitarOtro(m.id); else recibir(m);
}
let envio = 0;
function red(dt) { if (!sala || !sala.pares.size) return; envio -= dt; if (envio > 0) return; envio = 1 / 13; if (anfitrion) sala.enviar({ t: "e", h: +W.hora.toFixed(3), l: W.llueve, nu: W.nubObj || 0, a: fauna.foto(), j: [yoDatos(), ...[...otros.values()].map(o => o.d)] }); else sala.enviar({ t: "e", j: yoDatos() }); }

// ============================== entrar y salir ==============================
const pausaUI = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 30)));
function entrar(semilla, ab = [], pu = []) {
  if (!mundo || mundo.semilla !== semilla) montar(semilla); fauna.vaciar(); for (const o of otros.values()) o.per?.raiz.removeFromParent(); otros.clear(); abiertos.clear(); ab.forEach(i => abiertos.set(i, 480));
  esce.cofres = esce.cofres.filter(c => !c.especial); for (const q of esce.puertas) esce.puerta(q.id, 0, null); for (const [i, a, s] of pu) esce.puerta(i, a, s === "yo" ? miId() : s);
  vuelo = null; J.caballo = J.montura = null; J.muerto = false; J.pitch = 0; J.yaw = .5; if (D.vida <= 0) D.vida = 100;
  if (anfitrion) for (const c of esce.corrales) for (let i = 0; i < c.n; i++) fauna.crear("caballo", c.x + (i - .5) * 2.5, c.z);
  const g = D.mundo; if (anfitrion && g && g.semilla === semilla && Number.isFinite(g.x)) { aparecer(g.x, g.z); J.yaw = g.yaw || 0; } else aparecer();
  terreno.actualizar(J.p.x, J.p.z, true); vestirme(); jugando = true; pausa = false; document.body.classList.remove("en-menu"); $("#hud").hidden = false; $("#tactil").hidden = !tactil; hudFijo(); pintarLista(); $("#h-codigo").innerHTML = "Código <b></b>"; $("#h-codigo b").textContent = codigo;
  iniciarSonido(); capturar(); if (tactil) { document.documentElement.requestFullscreen?.().then(() => screen.orientation?.lock?.("landscape")).catch(() => { }); }
  const l = mundo.lugares.find(l => Math.hypot(l.x - J.p.x, l.z - J.p.z) < l.r * 1.2); aviso(l ? l.nombre : "Desierto abierto", 1); aviso(tactil ? "Busca cofres: la brújula te marca los que están cerca." : "WASD para caminar, clic para disparar, E para usar. La brújula marca los tesoros cercanos.");
}
async function iniciar(nuevo) {
  iniciarSonido(); anfitrion = true; if (nuevo || !D.mundo) D.mundo = { semilla: mundo.semilla === D.mundo?.semilla || nuevo ? (Math.random() * 1e9) | 0 : mundo.semilla, hora: 9 };
  codigo = nuevoCodigo(); $("#i-inicio-t").textContent = "Creando el mundo…"; await pausaUI();
  Object.assign(W, { hora: D.mundo.hora ?? 9, lluvia: 0, nubes: 0, nubObj: 0, mojado: 0, llueve: false, cambio: 150 + Math.random() * 90, avionEn: 140 });
  sala = new Sala(codigo, true, { forzarRele: params.has("rele") }); prepararSala(); entrar(D.mundo.semilla, D.mundo.abiertos || [], D.mundo.puertas || []); $("#i-inicio-t").textContent = "Sigue en tu mundo y recibe un código para invitar"; guardar();
  sala.abrir();
}
const estadoUnir = t => { $("#u-error").textContent = t; }, errorUnir = t => { sala?.cerrar(); sala = null; anfitrion = true; $("#f-unir .sec").disabled = false; estadoUnir(t); };
function unirme(c) { codigo = limpiarCodigo(c); if (codigo.length !== 6) return estadoUnir("El código tiene 6 letras y números."); iniciarSonido(); anfitrion = false; $("#f-unir .sec").disabled = true; estadoUnir("Buscando la partida…"); sala = new Sala(codigo, false, { forzarRele: params.has("rele") }); prepararSala(); sala.on("error", errorUnir).on("estado", estadoUnir); sala.abrir().then(() => sala?.unirse()); }
function guardar() { if (!cuenta || !D) return; if (jugando && anfitrion && D.mundo) Object.assign(D.mundo, { hora: +W.hora.toFixed(2), x: J.p.x, z: J.p.z, yaw: J.yaw, abiertos: [...abiertos.keys()].filter(i => i < 900), puertas: esce.puertas.filter(q => q.ab || q.seg).map(q => [q.id, q.ab, q.seg === miId() ? "yo" : null]) }); cuentas.guardar(cuenta); }
function salirAlMenu(t) { guardar(); sala?.cerrar(); sala = null; jugando = false; anfitrion = true; $$("dialog").forEach(d => d.open && d.close()); fauna.vaciar(); for (const id of [...otros.keys()]) { otros.get(id).per?.raiz.removeFromParent(); otros.delete(id); } sombraYo?.raiz.removeFromParent(); document.exitPointerLock?.(); $("#hud").hidden = true; document.body.classList.add("en-menu"); pantalla("inicio"); $("#f-unir .sec").disabled = false; estadoUnir(t || ""); W.linterna.intensity = 0; }
setInterval(() => { if (jugando) guardar(); }, 10000); addEventListener("pagehide", () => { if (jugando) guardar(); }); document.addEventListener("visibilitychange", () => { if (document.hidden && jugando) guardar(); });

// ============================== interacción ==============================
let uso = null;
function buscarUso() {
  uso = null; if (J.muerto) return; if (J.caballo) { uso = { txt: "Bajar del caballo", f: () => bajar() }; return; }
  let md = 1e9; const p = J.p, fx = -Math.sin(J.yaw), fz = -Math.cos(J.yaw), prueba = (x, y, z, r, txt, f, txt2, f2) => { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d > r || Math.abs(y - p.y) > 2.6 || (d > .9 && (dx * fx + dz * fz) / d < .25)) return; if (d < md) { md = d; uso = { txt, f, txt2, f2 }; } };
  for (const q of esce.puertas) { if (Math.abs(q.x - p.x) > 4) continue; const mia = q.seg === miId(), o = q.seg && !mia; prueba(q.x, q.y, q.z, 2.1, o ? "Cerrada con seguro" : q.ab ? "Cerrar la puerta" : "Abrir la puerta", () => o ? suena.no() : pedir({ t: "puerta", id: q.id, ab: !q.ab }), o ? null : mia ? "Quitar seguro" : "Poner seguro", o ? null : () => pedir({ t: "puerta", id: q.id, ab: 0, seg: !mia })); }
  for (const u of esce.usos) { if (Math.abs(u.x - p.x) > 5) continue;
    if (u.t === "tienda") prueba(u.x, u.y, u.z, u.r, "Comprar en la tienda", abrirTienda);
    else if (u.t === "fogata") prueba(u.x, u.y, u.z, 2.6, D.carne ? `Asar ${D.carne} de carne` : "Fogata: trae carne cruda para asarla", () => { if (!D.carne) return suena.no(); D.asada += D.carne; aviso(`Asaste ${D.carne} de carne`); D.carne = 0; suena.comer(); hudFijo(); });
    else if (u.t === "cama") prueba(u.x, u.y, u.z, 2.1, cielo.noche > .5 ? "Dormir hasta que amanezca" : "Cama: solo puedes dormir de noche", () => cielo.noche > .5 ? pedir({ t: "dormir" }) : suena.no()); }
  for (const c of esce.cofres) if (!abiertos.has(c.id) && !(c.cae > 0)) prueba(c.x, c.y, c.z, 2.5, "Abrir el tesoro", () => pedir({ t: "abrir", id: c.id }));
  for (const a of fauna.lista.values()) { if (a.est === 3) prueba(a.rx, a.ry, a.rz, 2.8, `Sacar la carne (${ESPECIES[a.tipo].nombre.toLowerCase()})`, () => pedir({ t: "desollar", id: a.id })); else if (a.tipo === "caballo" && a.est !== 5) prueba(a.rx, a.ry, a.rz, 3.1, "Montar a caballo", () => pedir({ t: "montar", id: a.id })); }
}
const usar = () => { buscarUso(); uso?.f(); };
const asegurar = () => { buscarUso(); uso?.f2?.(); };
function comer() { if (D.asada) { D.asada--; D.hambre = Math.min(100, D.hambre + 40); D.vida = Math.min(100, D.vida + 30); } else if (D.carne) { D.carne--; D.hambre = Math.min(100, D.hambre + 16); D.vida = Math.min(100, D.vida + 5); } else { aviso("No tienes carne. Sal a cazar."); return suena.no(); } suena.comer(); hudFijo(); }
const llamarCaballo = () => { if (J.caballo) return; suena.silbido(); pedir({ t: "llamar", id: J.montura || 0 }); aviso("Silbaste. Tu caballo viene en camino."); };
const linterna = () => { J.luz = !J.luz; suena.clic(); };
function verCofres(dt) {
  for (const c of esce.cofres) {
    const d = Math.hypot(c.x - cam.position.x, c.z - cam.position.z); let o = cofres3D.get(c.id); if (d > (c.especial ? 400 : 130)) { if (o) { esc.remove(o.g); cofres3D.delete(c.id); } continue; }
    if (!o) { const g = new T.Group(), m = T.clonarEsqueleto(modelos.cofre.scene); m.position.set(0, 0, -.27); m.traverse(k => { if (k.isMesh) { k.castShadow = k.receiveShadow = true; k.frustumCulled = false; } }); g.add(m); g.scale.setScalar(c.especial ? 1.25 : 1.05); g.position.set(c.x, c.y, c.z); g.rotation.y = c.ry; const mx = new T.AnimationMixer(m), a = mx.clipAction(modelos.cofre.animations.find(a => /Opening/.test(a.name))); a.setLoop(T.LoopOnce); a.clampWhenFinished = true; esc.add(g); o = { g, mx, a, ab: false }; if (c.especial) { const pc = new T.Mesh(new T.SphereGeometry(1.9, 16, 8, 0, 6.3, 0, 1.45), new T.MeshStandardMaterial({ color: 0xd9c49a, side: T.DoubleSide, roughness: 1 })); pc.position.y = 2; g.add(pc); o.pc = pc; } cofres3D.set(c.id, o); }
    if (c.especial) { o.g.position.y = c.y + (c.cae || 0); o.pc.visible = c.cae > 0; }
    const ab = abiertos.has(c.id); if (ab !== o.ab) { o.ab = ab; if (ab) o.a.reset().play(); else o.a.stop(); } o.mx.update(dt);
  }
}

// ============================== HUD ==============================
function aviso(t, grande) { const p = document.createElement("p"); p.textContent = t; if (grande) p.className = "gr"; const a = $("#avisos"); a.append(p); while (a.children.length > 4) a.firstChild.remove(); setTimeout(() => p.remove(), 4000); }
function hudFijo() { $("#h-monedas b").textContent = D.monedas; $("#h-carne").textContent = D.carne; $("#h-asada").textContent = D.asada; }
const fotos = {};
function pintarArmas() { const a = $("#armas"); a.textContent = ""; Object.keys(ARMAS).forEach((id, i) => { if (!D.armas.includes(id)) return; const d = document.createElement("div"); d.className = id === D.arma ? "on" : ""; d.style.backgroundImage = `url(${fotos[id]})`; d.innerHTML = `<small>${tactil ? "" : i + 1}</small>` + (id === D.arma ? "<em title='Balas ilimitadas'>∞</em>" : ""); a.append(d); }); }
function pintarLista() { const u = $("#h-lista"); u.textContent = ""; for (const o of otros.values()) { const l = document.createElement("li"); l.textContent = String(o.d.n).slice(0, 16); u.append(l); } }
const bx = $("#brujula").getContext("2d");
function brujula() {
  const w = 840, c = w / 2, k = 4.4 * 180 / Math.PI; bx.clearRect(0, 0, w, 116); bx.textAlign = "center"; const pos = a => { let d = (-a + J.yaw) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return c + d * k; }, op = x => lim(1.15 - Math.abs(x - c) / 380);
  for (let i = 0; i < 24; i++) { const a = -i * Math.PI / 12, x = pos(a); if (x < 0 || x > w) continue; bx.globalAlpha = op(x); bx.fillStyle = "#fff6e4"; const l = ["N", "E", "S", "O"][i / 6]; if (l) { bx.font = "800 44px 'Big Shoulders Display',sans-serif"; bx.fillText(l, x, 36); } else bx.fillRect(x - 1.5, 12, 3, i % 3 ? 9 : 15); }
  const puestas = []; const marca = (x, z, col, txt, forma) => { const dx = x - J.p.x, dz = z - J.p.z, X = lim(pos(Math.atan2(-dx, -dz)), 52, w - 52), d = Math.hypot(dx, dz); bx.globalAlpha = Math.max(.55, op(X)); bx.fillStyle = col; bx.strokeStyle = "rgba(20,12,5,.8)"; bx.lineWidth = 3; bx.beginPath(); if (forma === "c") bx.arc(X, 61, 11, 0, 7); else if (forma === "r") { bx.moveTo(X, 47); bx.lineTo(X + 14, 61); bx.lineTo(X, 75); bx.lineTo(X - 14, 61); bx.closePath(); } else { bx.moveTo(X, 46); bx.lineTo(X + 16, 59); bx.lineTo(X + 11, 59); bx.lineTo(X + 11, 74); bx.lineTo(X - 11, 74); bx.lineTo(X - 11, 59); bx.lineTo(X - 16, 59); bx.closePath(); } bx.stroke(); bx.fill(); if (puestas.some(q => Math.abs(q - X) < 80)) return; puestas.push(X); bx.font = "700 32px Barlow,sans-serif"; bx.strokeText(txt || Math.round(d) + " m", X, 106); bx.fillText(txt || Math.round(d) + " m", X, 106); };
  let t = null, td = 190; for (const q of esce.cofres) { const d = Math.hypot(q.x - J.p.x, q.z - J.p.z) - (q.especial ? 900 : 0); if (!abiertos.has(q.id) && d < td) { td = d; t = q; } } if (t) marca(t.x, t.z, "#ffc93c", 0, "r");
  let lg = null, ld = 1e9; for (const l of mundo.lugares) { if (l.tipo !== "pueblo" && l.tipo !== "aldea") continue; const d = Math.hypot(l.x - J.p.x, l.z - J.p.z); if (d > l.r && d < ld) { ld = d; lg = l; } } if (lg) marca(lg.x, lg.z, "#f1dcb4", 0, "p");
  for (const o of otros.values()) marca(o.x, o.z, "#6fd3cd", String(o.d.n).slice(0, 10), "c"); bx.globalAlpha = 1;
}
let hudT = 0;
function hud(dt) {
  brujula(); hudT -= dt; if (hudT > 0) return; hudT = .15; buscarUso(); const u = $("#uso"), tu = $("#t-usar"); u.hidden = !uso; tu.hidden = !uso; $("#uso2").hidden = $("#t-seguro").hidden = !uso?.txt2; if (uso) { $("#uso1").textContent = uso.txt; $("#uso2 span").textContent = uso.txt2 || ""; }
  $(".vida i").style.width = D.vida + "%"; $(".hambre i").style.width = D.hambre + "%"; const m = Math.floor(W.hora % 24 * 60); $("#h-hora").textContent = String(m / 60 | 0).padStart(2, "0") + ":" + String(m % 60 - m % 5).padStart(2, "0");
  $("#h-clima").textContent = (W.lluvia > .15 ? "Lluvia" : W.nubes > .4 ? "Nublado" : cielo.noche > .5 ? "Noche despejada" : "Despejado"); if ($("#h-monedas b").textContent != D.monedas) hudFijo();
}

// ---------- ventanas ----------
const abrirD = d => { document.exitPointerLock?.(); d.showModal(); }; $$("dialog .cerrar").forEach(b => b.onclick = () => { b.closest("dialog").close(); if (jugando && !$("#d-pausa").open) capturar(); });
const DESC = { revolver: "Preciso y fiel. Con él empiezas.", escopeta: "Ocho perdigones. Imbatible de cerca.", metralleta: "Ráfagas muy rápidas para lobos.", fusil: "Automático y certero a media distancia.", francotirador: "Mira telescópica. Un tiro basta." };
function abrirTienda() { pintarTienda(); abrirD($("#d-tienda")); }
function pintarTienda() {
  $(".saldo b").textContent = D.monedas; const L = $("#tienda-l"); L.textContent = ""; const art = (foto, n, d, bt, off, f) => { const a = document.createElement("div"); a.className = "art"; a.innerHTML = `<div class="f"></div><b></b><small></small><button class="${off ? "sec" : "pri"}"></button>`; if (foto) a.querySelector(".f").style.backgroundImage = `url(${foto})`; else a.querySelector(".f").remove(); a.querySelector("b").textContent = n; a.querySelector("small").textContent = d; const b = a.querySelector("button"); b.textContent = bt; b.disabled = off; b.onclick = () => { f(); hudFijo(); pintarTienda(); guardar(); }; L.append(a); };
  for (const id in ARMAS) { const A = ARMAS[id], t = D.armas.includes(id), falta = A.precio - D.monedas; art(fotos[id], A.nombre, DESC[id], t ? "Ya es tuya" : falta > 0 ? `Cuesta ${A.precio}, te faltan ${falta}` : `Comprar por ${A.precio}`, t || falta > 0, () => { D.monedas -= A.precio; D.armas.push(id); suena.moneda(); tomar(id); aviso(A.nombre + " comprada", 1); }); }
  art(null, "Carne asada", "Llena el hambre y cura.", D.monedas < 12 ? "Cuesta 12 monedas" : "Comprar por 12", D.monedas < 12, () => { D.monedas -= 12; D.asada++; suena.moneda(); });
  art(null, "Vender carne cruda", `Tienes ${D.carne}. El tendero paga 6 por cada una.`, D.carne ? `Vender todo por ${D.carne * 6}` : "No tienes carne cruda", !D.carne, () => { D.monedas += D.carne * 6; D.carne = 0; suena.moneda(); });
}
function abrirPausa() { if (!jugando || J.muerto || $$("dialog").some(d => d.open)) return; pausa = true; $("#pausa-cod").textContent = `Código para invitar: ${codigo}`; abrirD($("#d-pausa")); }
$("#d-pausa").addEventListener("close", () => { pausa = false; }); $("#d-seguir").onclick = () => { $("#d-pausa").close(); capturar(); }; $("#d-salir").onclick = () => salirAlMenu(); $("#d-revivir").onclick = revivir; $("#d-muerte").addEventListener("cancel", e => e.preventDefault()); $("#b-menu").onclick = abrirPausa;
const info = (t, h) => { $("#d-info h2").textContent = t; $("#info-c").innerHTML = h; abrirD($("#d-info")); };
const verControles = () => info("Controles", tactil ? "<dl><dt>Caminar</dt><dd>Desliza el pulgar izquierdo; hasta el fondo corres</dd><dt>Mirar</dt><dd>Desliza por el lado derecho</dd><dt>Disparar</dt><dd>Botón rojo; puedes apuntar mientras lo mantienes</dd><dt>Usar</dt><dd>Aparece junto a puertas, cofres, caballos, camas, fogatas y la tienda</dd><dt>Caballo</dt><dd>Silba para que venga</dd><dt>Arma</dt><dd>Cambia de arma</dd></dl>" : "<dl><dt><kbd>W A S D</kbd></dt><dd>Caminar o guiar el caballo</dd><dt><kbd>Shift</kbd></dt><dd>Correr o galopar</dd><dt><kbd>Espacio</kbd></dt><dd>Saltar</dd><dt><kbd>Clic</kbd></dt><dd>Disparar</dd><dt><kbd>Clic derecho</kbd></dt><dd>Apuntar</dd><dt><kbd>1</kbd> a <kbd>5</kbd></dt><dd>Cambiar de arma (también con la rueda)</dd><dt><kbd>E</kbd></dt><dd>Usar: cofres, caballos, puertas, tienda, cama, fogata, carne</dd><dt><kbd>R</kbd></dt><dd>Poner o quitar el seguro de una puerta</dd><dt><kbd>Q</kbd></dt><dd>Comer</dd><dt><kbd>F</kbd></dt><dd>Linterna</dd><dt><kbd>H</kbd></dt><dd>Llamar al caballo</dd><dt><kbd>P</kbd></dt><dd>Pausa</dd></dl>");
const verAjustes = () => { info("Ajustes", `<label>Calidad de imagen<select id="a-cal"><option value="auto">Automática</option><option value="alta">Alta</option><option value="media">Ligera</option></select></label><label>Velocidad de la vista<input type="range" id="a-sens" min=".3" max="2.5" step=".1"></label><label>Volumen<input type="range" id="a-vol" min="0" max="1" step=".05"></label><p>La calidad cambia la próxima vez que abras el juego.</p>`); const g = () => localStorage.setItem("arenal:ajustes", JSON.stringify(ajustes)); $("#a-cal").value = ajustes.calidad; $("#a-sens").value = ajustes.sens; $("#a-vol").value = ajustes.vol; $("#a-cal").onchange = e => { ajustes.calidad = e.target.value; g(); }; $("#a-sens").oninput = e => { ajustes.sens = +e.target.value; g(); }; $("#a-vol").oninput = e => { ajustes.vol = +e.target.value; ponerVolumen(ajustes.vol); g(); }; };
$("#i-ajustes").onclick = $("#d-ajustes").onclick = verAjustes; $("#i-controles").onclick = $("#d-controles").onclick = verControles;
$("#i-creditos").onclick = () => info("Créditos", `<p>Animales, plantas, rocas y puestos: 0 A.D., de Wildfire Games (CC BY-SA 3.0, reducidos para este juego).</p><p>Personajes: Microsoft Rocketbox (MIT). Texturas: Poly Haven (CC0).</p><p>Modelos CC BY 4.0: AK-12, rwroclav. Tommy Gun, Pieter Ferreira. Colt Python, Viper Art. Escopeta, Ryan_Nein. M24, Naudaff3D. Avión P40, Javier Martín Hidalgo. Cofre, Aki_Kato. Sombrero, wolfgar74. Cactus, evolveduk. Agave, aaron_nerlich.</p><p>Motor: three.js (MIT). <a href="CREDITOS.md" target="_blank" rel="noopener">Lista completa con enlaces</a></p>`);
$("#h-codigo").onclick = async () => { const t = `Únete a mi partida de Arenal con el código ${codigo}: ${location.origin + location.pathname}?codigo=${codigo}`; try { if (tactil && navigator.share) await navigator.share({ text: t }); else { await navigator.clipboard.writeText(t); aviso("Invitación copiada. Pégala en el chat de tu compañero."); } } catch (e) { } };

// ---------- menú ----------
function pantalla(n) { for (const p of ["carga", "cuenta", "inicio"]) $("#p-" + p).hidden = p !== n; if (n === "inicio") { D = cuenta.datos; $("#i-nombre").textContent = cuenta.nombre; $("#i-monedas").textContent = D.monedas; $("#i-nuevo").hidden = !D.mundo; $("#i-inicio-t").textContent = D.mundo ? "Sigue en tu mundo y recibe un código para invitar" : "Crea un mundo y recibe un código para invitar"; pintarPersonajes(); const c = params.get("codigo"); if (c && !$("#u-codigo").value) $("#u-codigo").value = limpiarCodigo(c); } }
function pintarPersonajes() { const d = $("#personajes div"); d.textContent = ""; for (let i = 0; i < 4; i++) { const b = document.createElement("button"); b.type = "button"; b.style.backgroundImage = `url(${fotos["persona" + (i + 1)]})`; b.setAttribute("aria-label", "Personaje " + (i + 1)); b.setAttribute("aria-pressed", D.persona === i); b.onclick = () => { D.persona = i; pintarPersonajes(); cuentas.guardar(cuenta); suena.clic(); }; d.append(b); } }
let modo = "registrar"; const ponerModo = m => { modo = m; $$(".dos button").forEach(b => b.setAttribute("aria-selected", b.dataset.modo === m)); $("#c-ok").textContent = m === "registrar" ? "Registrarme" : "Entrar"; $("#c-clave").autocomplete = m === "registrar" ? "new-password" : "current-password"; $("#c-error").textContent = ""; }; $$(".dos button").forEach(b => b.onclick = () => ponerModo(b.dataset.modo));
$("#f-cuenta").onsubmit = async e => { e.preventDefault(); const b = $("#c-ok"); b.disabled = true; $("#c-error").textContent = ""; try { cuenta = await (modo === "registrar" ? cuentas.registrar($("#c-nombre").value, $("#c-clave").value) : cuentas.entrar($("#c-nombre").value, $("#c-clave").value)); $("#c-clave").value = ""; pantalla("inicio"); } catch (x) { $("#c-error").textContent = x.message; } b.disabled = false; };
$("#i-iniciar").onclick = async e => { e.currentTarget.disabled = true; try { await iniciar(); } finally { $("#i-iniciar").disabled = false; } }; $("#i-nuevo").onclick = () => iniciar(true); $("#i-salir").onclick = () => { cuentas.salir(); cuenta = null; ponerModo("entrar"); pantalla("cuenta"); }; $("#f-unir").onsubmit = e => { e.preventDefault(); if (!sala) unirme($("#u-codigo").value); };
function retratar() {
  const s = new T.Scene(), c = new T.PerspectiveCamera(30, 1, .01, 20), cv = document.createElement("canvas"), x = cv.getContext("2d"); s.environment = env; s.environmentIntensity = 1.3; const l = new T.DirectionalLight(0xffe8c8, 2.5); l.position.set(1, 1.5, 1.4); s.add(l); rend.setPixelRatio(1); rend.setClearColor(0, 0); const tm = rend.toneMapping; rend.toneMapping = T.ACESFilmicToneMapping;
  const foto = (n, o, w, h) => { cv.width = w; cv.height = h; rend.setSize(w, h, false); c.aspect = w / h; c.updateProjectionMatrix(); s.add(o); rend.clear(); rend.render(s, c); x.clearRect(0, 0, w, h); x.drawImage(rend.domElement, 0, 0); fotos[n] = cv.toDataURL("image/png"); s.remove(o); };
  for (const id in ARMAS) { const a = crearArma(modelos, id, env), b = new T.Box3().setFromObject(a), q = b.getCenter(new V()), z = b.getSize(new V()); c.position.set(q.x + 4, q.y + .2, q.z); c.fov = Math.atan(Math.max(z.z / 2, z.y) * .57 / 4) * 114.6 * 1.05; c.lookAt(q); foto(id, a, 288, 144); }
  c.fov = 26; for (let i = 1; i < 5; i++) { const p = new Persona(modelos["persona" + i], { sombrero: sombreroDe(i - 1) }); p.animar(.01); p.raiz.rotation.y = Math.PI + .3; c.position.set(0, 1.66, 1.55); c.lookAt(0, 1.63, 0); foto("persona" + i, p.raiz, 168, 196); }
  rend.toneMapping = tm; rend.setClearColor(0, 1); medir();
}

// ============================== controles ==============================
const capturar = () => { if (!tactil && jugando && !J.muerto) { try { const r = lienzo.requestPointerLock(); r?.catch?.(() => { }); } catch (e) { } } }, preso = () => tactil || document.pointerLockElement === lienzo || params.has("libre");
let clic = false, der = false, sueltaGatillo = true;
addEventListener("keydown", e => { if (!jugando || e.repeat || $$("dialog").some(d => d.open)) return; if (/INPUT|SELECT/.test(e.target.tagName)) return; tecla[e.code] = true; if (/Space|Arrow|Tab/.test(e.code)) e.preventDefault(); const k = e.code; if (k === "KeyE") usar(); else if (k === "KeyR") asegurar(); else if (k === "KeyQ") comer(); else if (k === "KeyF") linterna(); else if (k === "KeyH") llamarCaballo(); else if (k === "KeyP") abrirPausa(); else if (/^Digit[1-5]$/.test(k)) { const id = Object.keys(ARMAS)[+k[5] - 1]; if (D.armas.includes(id)) { tomar(id); suena.clic(); } else { aviso(`${ARMAS[id].nombre}: cómprala en la tienda por ${ARMAS[id].precio} monedas`); suena.no(); } } });
addEventListener("keyup", e => { tecla[e.code] = false; }); addEventListener("blur", () => { for (const k in tecla) tecla[k] = false; clic = der = false; });
lienzo.addEventListener("mousedown", e => { if (!jugando || tactil) return; if (!preso()) return capturar(); if (e.button === 0) clic = true; if (e.button === 2) der = true; }); addEventListener("mouseup", e => { if (e.button === 0) clic = false; if (e.button === 2) der = false; }); addEventListener("contextmenu", e => { if (jugando) e.preventDefault(); });
const mirar = (dx, dy) => { const k = .0021 * ajustes.sens * mez(1, ARMAS[D.arma].zoom / 72, J.apunta); J.yaw -= dx * k; J.pitch = lim(J.pitch - dy * k, -1.45, 1.45); };
addEventListener("mousemove", e => { if (jugando && document.pointerLockElement === lienzo) mirar(e.movementX, e.movementY); }); addEventListener("wheel", e => { if (jugando && !$$("dialog").some(d => d.open)) siguienteArma(e.deltaY > 0 ? 1 : -1); }, { passive: true });
document.addEventListener("pointerlockchange", () => { if (!document.pointerLockElement && jugando && !tactil && !J.muerto) setTimeout(() => { if (!document.pointerLockElement && !$$("dialog").some(d => d.open)) abrirPausa(); }, 60); });
if (tactil) {
  const pal = $("#palanca"), pi = pal.firstElementChild; let dedo = null, ox = 0, oy = 0;
  pal.addEventListener("pointerdown", e => { if (dedo !== null) return; dedo = e.pointerId; pal.setPointerCapture(dedo); const r = pal.getBoundingClientRect(); ox = e.clientX; oy = e.clientY; pi.style.setProperty("--px", ox - r.left + "px"); pi.style.setProperty("--py", oy - r.top + "px"); });
  pal.addEventListener("pointermove", e => { if (e.pointerId !== dedo) return; let x = (e.clientX - ox) / 52, y = (e.clientY - oy) / 52; const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } tac.x = Math.abs(x) < .12 ? 0 : x; tac.y = Math.abs(y) < .12 ? 0 : y; pi.style.setProperty("--x", x * 40 + "px"); pi.style.setProperty("--y", y * 40 + "px"); });
  const fin = e => { if (e.pointerId !== dedo) return; dedo = null; tac.x = tac.y = 0; for (const k of ["--x", "--y", "--px", "--py"]) pi.style.removeProperty(k); }; pal.addEventListener("pointerup", fin); pal.addEventListener("pointercancel", fin);
  const vista = new Map(), arr = el => { el.addEventListener("pointerdown", e => { vista.set(e.pointerId, [e.clientX, e.clientY]); el.setPointerCapture(e.pointerId); }); el.addEventListener("pointermove", e => { const p = vista.get(e.pointerId); if (!p || !jugando) return; mirar((e.clientX - p[0]) * 2.3, (e.clientY - p[1]) * 2.3); vista.set(e.pointerId, [e.clientX, e.clientY]); }); for (const n of ["pointerup", "pointercancel"]) el.addEventListener(n, e => vista.delete(e.pointerId)); };
  arr(lienzo); arr($("#t-fuego")); $("#t-fuego").addEventListener("pointerdown", () => { clic = true; }); for (const n of ["pointerup", "pointercancel"]) $("#t-fuego").addEventListener(n, () => { clic = false; });
  const bt = (id, f) => $(id).addEventListener("pointerdown", e => { e.preventDefault(); f(); }); bt("#t-mira", () => { der = !der; $("#t-mira").classList.toggle("on", der); }); bt("#t-salto", () => { tac.salto = true; }); bt("#t-usar", usar); bt("#t-seguro", asegurar); bt("#t-comer", comer); bt("#t-luz", linterna); bt("#t-caballo", llamarCaballo); bt("#t-arma", () => siguienteArma()); $("#armas").addEventListener("pointerdown", () => siguienteArma());
}

// ============================== tiempo y clima ==============================
function tiempo(dt) {
  const vh = cielo.noche > .5 ? 24 / 620 : 24 / 960; W.hora = (W.hora + dt * vh) % 24;
  if (anfitrion && jugando) {
    W.cambio -= dt; if (W.cambio < 0) { if (W.llueve) { W.llueve = false; W.nubObj = .15; W.cambio = 170 + Math.random() * 200; } else if ((W.nubObj || 0) < .5) { W.nubObj = 1; W.cambio = 22; } else { W.llueve = true; W.cambio = 80 + Math.random() * 70; } }
    W.avionEn -= dt; if (W.avionEn < 0) { W.avionEn = 260 + Math.random() * 160; for (let i = 0; i < 30; i++) { const a = Math.random() * 6.28, d = 120 + Math.random() * 130, x = J.p.x + Math.cos(a) * d, z = J.p.z + Math.sin(a) * d; if (Math.max(Math.abs(x), Math.abs(z)) < 900 && mundo.normal(x, z)[1] > .9 && mundo.lugares.every(l => Math.hypot(l.x - x, l.z - z) > l.r)) { avisar({ t: "avion", id: 900 + (Math.random() * 9e5 | 0), x: +x.toFixed(1), z: +z.toFixed(1), g: +(Math.random() * 6.28).toFixed(2) }); break; } } }
    for (const [i, t] of abiertos) { if (t < dt) { if (i < 900) abiertos.delete(i); } else abiertos.set(i, t - dt); }
  }
  W.nubes = mez(W.nubes, W.nubObj || 0, lim(dt * .12)); W.lluvia = lim(W.lluvia + (W.llueve ? dt / 9 : -dt / 12)); W.mojado = lim(W.mojado + (W.lluvia > .3 ? dt / 22 : -dt / 75)); uClima.uMojado.value = W.mojado;
  if (W.lluvia > .5 && Math.random() < dt / 11) { cielo.rayo = 1; suena.trueno(.4 + Math.random() * 2.2); }
  if (jugando && cielo.noche > .6 && Math.random() < dt / 38) suena.aullido(.03 + Math.random() * .05);
}

// ============================== cuadro a cuadro ==============================
const luzV = new V(), qi = new T.Quaternion(); let ult = performance.now(), lento = 0, cuadros = 0, tMenu = 0, tot = 0;
function vistaArma(dt) {
  const A = ARMAS[D.arma], g = armaVista, ap = suave(0, 1, J.apunta), m = J.mueve || 0, F = tot * (J.corre ? 11 : J.caballo ? 4 + m * .5 : 8.2), b = lim(m / 6) * (1 - ap * .85) * (J.piso ? 1 : .2); J.saca = Math.max(0, (J.saca || 0) - dt * 3.4); J.bajaA = mez(J.bajaA || 0, J.corre && !clic ? 1 : 0, lim(dt * 8)); const k = J.bajaA, r = J.retro;
  g.position.set(mez(A.pose[0], 0, ap) + Math.sin(F) * .011 * b, mez(A.pose[1], -A.mira, ap) - Math.abs(Math.cos(F)) * .013 * b + Math.sin(tot * 1.4) * .0018 - J.saca * .22 - k * .04, mez(A.pose[2], A.corta ? -.42 : -.26, ap) + r * r * .055 * Math.min(A.retro, 2)); g.rotation.set(r * r * .055 * A.retro - J.saca * .7 - k * .32, mez(.035, 0, ap) + k * .42, k * .1);
  brazos.raiz.position.set(0, -1.68, A.corta ? -.06 : -.13); brazos.raiz.rotation.y = A.corta ? -.12 : -.5; const ver = !(A.telescopio && ap > .8) && !J.muerto; g.visible = brazos.raiz.visible = ver; if (ver) { escArma.updateMatrixWorld(true); brazos.agarrar(g); }
  J.fogon = (J.fogon || 0) - dt; if (J.fogon < 0) { destello.visible = false; fogonazo.intensity = 0; } J.retro = Math.max(0, J.retro - dt * Math.max(3.4, 1 / A.cad * .6)); $("#telescopio").hidden = !(A.telescopio && ap > .8); $("#mira").style.opacity = ap > .6 ? 0 : 1; $("#mira").style.setProperty("--a", 6 + A.disp * 420 + m * 1.6 + r * 9 + "px");
  qi.copy(cam.quaternion).invert(); solArma.position.copy(luzV.copy(cielo.luz.position).sub(cielo.luz.target.position).normalize().applyQuaternion(qi)); const te = esce.dentro(J.p) ? .12 : 1; solArma.color.copy(cielo.luz.color); solArma.intensity = mez(solArma.intensity, cielo.luz.intensity * te, lim(dt * 5)); ambArma.color.copy(cielo.hemi.color); ambArma.groundColor.copy(cielo.hemi.groundColor); ambArma.intensity = cielo.hemi.intensity * (te < 1 ? .8 : 1.1) + cielo.noche * .35 + (J.luz ? .5 : 0); g.traverse(o => { if (o.isMesh) o.material.envMapIntensity = .08 + cielo.fuerzaAmb * .8; });
}
function cuadro(ahora) {
  requestAnimationFrame(cuadro); if (window.PRUEBA?.quieto) return; const dt = Math.min(.05, (ahora - ult) / 1000); ult = ahora; paso(dt);
  // Si el aparato va lento, baja la resolución poco a poco
  cuadros++; lento += dt > .027 ? 1 : 0; if (cuadros > 150) { if (jugando && !params.has("px") && lento > 95 && escala > .62) { escala *= .85; medir(); } cuadros = lento = 0; }
}
function paso(dt) {
  tot += dt; const parado = pausa && !otros.size;
  if (jugando) {
    if (!parado) {
      tiempo(dt); const A = ARMAS[D.arma], libre = preso() && !$$("dialog").some(d => d.open); J.enfria -= dt; J.apunta = lim(J.apunta + (der && libre && !J.corre ? dt : -dt) * 5.5); if (clic && libre) { if (A.auto || sueltaGatillo) disparar(); sueltaGatillo = false; } else sueltaGatillo = true;
      if (libre) moverme(dt); else { J.mueve = 0; if (J.caballo) J.vel = 0; }
      if (!J.muerto) { D.hambre = Math.max(0, D.hambre - dt / 8.5); if (D.hambre <= 0) { D.vida -= dt * .8; if (D.vida <= 0) herirme(1); } else if (D.hambre > 45 && D.vida < 100) D.vida = Math.min(100, D.vida + dt * .7); }
      if (anfitrion) { const js = [{ id: miId(), x: J.p.x, z: J.p.z, vel: J.mueve, montado: !!J.caballo, muerto: J.muerto }, ...[...otros.values()].map(o => ({ id: o.d.id, x: o.d.x, z: o.d.z, vel: o.d.v, montado: !!o.d.c, muerto: !!o.d.m }))]; fauna.simular(dt, js, cielo.noche); for (const e of fauna.eventos.splice(0)) avisar(e); }
      volar(dt);
    }
    const y = J.caballo ? .5 + 1.68 + Math.sin(J.paso * 4.2) * Math.min(.06, Math.abs(J.vel) * .008) : 1.66 + (J.piso ? Math.abs(Math.cos(tot * (J.corre ? 11 : 8.2))) * .028 * lim(J.mueve / 5) * (1 - J.apunta) : 0); J.sube = (J.sube || 0) * (1 - lim(dt * 9)); J.pitch = lim(J.pitch + (J.sube || 0) * dt * 9, -1.45, 1.45);
    J.oy = J.caballo ? J.p.y : mez(J.oy ?? J.p.y, J.p.y, lim(dt * 22)); if (Math.abs(J.oy - J.p.y) > 1.5) J.oy = J.p.y; cam.position.set(J.p.x, J.muerto ? J.p.y + .35 : J.oy + y, J.p.z); cam.rotation.set(J.pitch, J.yaw, J.muerto ? 1.1 : 0, "YXZ");
    const f = mez(J.corre ? 77 : 72 + (J.caballo ? Math.abs(J.vel) * .7 : 0), ARMAS[D.arma].zoom, suave(0, 1, J.apunta)); cam.fov = mez(cam.fov, f, lim(dt * 12)); cam.updateProjectionMatrix();
  } else { tMenu += dt; W.hora = 17.35; W.nubes = W.nubObj = .1; W.lluvia = W.mojado = 0; uClima.uMojado.value = 0; const a = tMenu * .012 + 2.2, l = mundo.lugares[0], x = l.x + Math.cos(a) * 47, z = l.z + Math.sin(a) * 47; cam.position.set(x, l.h + 7.5, z); cam.lookAt(l.x + Math.cos(a + 1.35) * 22, l.h + 3.5, l.z + Math.sin(a + 1.35) * 22); cam.fov = 58; cam.updateProjectionMatrix(); }
  cam.updateMatrixWorld(); terreno.actualizar(cam.position.x, cam.position.z);
  cielo.casa = esce.casas.reduce((m, c) => { const d = Math.hypot(c.x - cam.position.x, c.z - cam.position.z); return d < 13 && d < (m?.d ?? 99) ? Object.assign(c, { d }) : m; }, null); cielo.actualizar(dt, W.hora, W.lluvia, Math.max(W.nubes, W.lluvia * .9), cam.position); esce.actualizar(dt, cam.position, cielo, W.mojado, W.lluvia);
  if (jugando) {
    W.linterna.intensity = J.luz ? 70 : 0; moverOtros(dt); fauna.dibujar(dt, cam.position, J.caballo); verCofres(dt); hud(dt); red(dt); vistaArma(dt); if (sombraYo) { sombraYo.raiz.position.set(J.p.x, J.p.y + (J.caballo ? .5 : 0), J.p.z); sombraYo.raiz.rotation.y = J.caballo ? J.cyaw : J.yaw; sombraYo.animar(dt, { vel: J.caballo ? 0 : J.mueve, montado: !!J.caballo }); }
    ambiente(tot, W.lluvia, J.mueve || 0, !!esce.dentro(J.p)); J.dano = Math.max(0, J.dano - dt * 2);
  }
  for (const v of vendedores) { const d = Math.hypot(v.pos.x - cam.position.x, v.pos.z - cam.position.z); v.raiz.visible = d < 120; if (d < 50) { v.animar(dt, {}); if (jugando && d < 9) v.raiz.rotation.y = girar(v.raiz.rotation.y, Math.atan2(-(cam.position.x - v.pos.x), -(cam.position.z - v.pos.z)), lim(dt * 3)); } }
  particulas.actualizar(dt); if (!window.PRUEBA?.ciego) dibujar(dt);
}
function dibujar(dt) {
  const ex = mez(1.55, .82, suave(-.12, .25, cielo.altura)) * mez(1, 1.15, W.lluvia); escArma.visible = jugando;
  if (ALTA) { const u = pColor.uniforms; u.uExp.value = ex; u.uNoche.value = cielo.noche; u.uLluvia.value = W.lluvia; u.uDano.value = J.dano; u.uT.value = tot; compo.render(dt); }
  else { rend.toneMappingExposure = ex * 1.35; rend.clear(); rend.render(esc, cam); if (jugando) { rend.clearDepth(); rend.render(escArma, camArma); } }
}

// ============================== arranque ==============================
(async () => {
  try {
    await cargar(); $("#carga-t").textContent = "Levantando las casas…"; await pausaUI(); env = new T.PMREMGenerator(rend).fromScene(new T.RoomEnvironment(), .03).texture; retratar();
    cuenta = cuentas.sesion(); montar(cuenta?.datos.mundo?.semilla ?? ((Math.random() * 1e9) | 0)); terreno.actualizar(40, 0, true); medir(); $("#carga-b").style.width = "100%"; await document.fonts?.ready;
    if (cuenta) pantalla("inicio"); else { ponerModo(cuentas.hay() ? "entrar" : "registrar"); pantalla("cuenta"); } requestAnimationFrame(cuadro);
  } catch (e) { console.error(e); $("#carga-t").textContent = "No se pudo cargar el juego. Revisa tu internet y recarga la página."; }
})();
if (params.has("prueba")) window.PRUEBA = { J, W, get D() { return D; }, get mundo() { return mundo; }, get fauna() { return fauna; }, get esce() { return esce; }, get sala() { return sala; }, get cielo() { return cielo; }, rend, otros, abiertos, verOtro, tomar, usar, disparar, asegurar, abrirTienda, unirme, pedir, paso, cam, tecla, aparecer, terreno: () => terreno, guardar, get codigo() { return codigo; }, get uso() { return uso; } };
