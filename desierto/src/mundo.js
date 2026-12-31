// Forma del mundo: alturas del desierto, lugares y choques. Todo sale de una semilla,
// así los dos jugadores ven exactamente el mismo mapa sin tener que descargarlo.
export const LADO = 2400, BORDE = 960;

export function azar(s) {
  let a = s >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const lim = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const mez = (a, b, t) => a + (b - a) * t;
export const suave = (a, b, v) => { v = lim((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const girar = (a, b, t) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return a + d * t; };

export function crearMundo(semilla) {
  const r = azar(semilla), P = new Uint8Array(512), V = new Float32Array(256);
  for (let i = 0; i < 256; i++) { P[i] = i; V[i] = r(); }
  for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0, t = P[i]; P[i] = P[j]; P[j] = t; }
  for (let i = 0; i < 256; i++) P[i + 256] = P[i];
  const ruido = (x, z) => {
    const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, a = xi & 255, b = zi & 255;
    const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fz * fz * fz * (fz * (fz * 6 - 15) + 10);
    const A = P[a] + b, B = P[(a + 1) & 255] + b;
    const p = V[P[A & 511]], q = V[P[B & 511]], s = V[P[(A + 1) & 511]], t = V[P[(B + 1) & 511]];
    return p + (q - p) * u + (s - p) * v + (p - q - s + t) * u * v;
  };
  const viento = r() * 6.28, cv = Math.cos(viento), sv = Math.sin(viento);
  // Perfil de duna: sube despacio por el lado del viento y cae rápido por el otro.
  const duna = u => { u -= Math.floor(u); const s = u < .7 ? u / .7 : (1 - u) / .3; return s * s * (3 - 2 * s) * .6 + s * .4; };

  const llano = (x, z) => suave(.56, .7, ruido(x / 330 + 40, z / 330 - 17));
  const natural = (x, z) => {
    let h = (ruido(x / 430, z / 430) + ruido(x / 170 + 9, z / 170 + 3) * .35) * 26;
    const f = llano(x, z), w = ruido(x / 130 + 5, z / 130) * 1.7;
    const u = (x * cv + z * sv), q = (-x * sv + z * cv);
    h += duna(u / 120 + w + ruido(q / 90, u / 260) * .8) * 13 * (1 - f) * suave(.25, .6, ruido(x / 260 - 7, z / 260 + 21));
    h += duna(u / 37 + w * 2.1 + 3) * 1.9 * (1 - f) + ruido(x / 11, z / 11) * .35;
    const m = ruido(x / 210 + 70, z / 210 + 31), e = suave(.735, .765, m + (ruido(x / 23, z / 23) - .5) * .03);
    h += e * (20 + ruido(x / 60, z / 60) * 9) + suave(.69, .735, m) * 7;
    const d = Math.max(Math.abs(x), Math.abs(z)) + (ruido(x / 90, z / 90) - .5) * 110;
    const b = suave(BORDE - 50, BORDE + 150, d);
    if (b > 0) h += b * (50 + Math.abs(ruido(x / 95, z / 95) - .5) * 190 + ruido(x / 30, z / 30) * 16);
    return h;
  };

  // ---------- lugares ----------
  const lugares = [{ tipo: "pueblo", nombre: "Pueblo Arenal", x: 0, z: 0, r: 72 }];
  const NOM = ["Las Cruces", "Agua Seca", "El Gavilán", "Piedra Sola", "La Tuna", "Dos Palmas", "Tres Vientos", "El Olvido"];
  const poner = (tipo, n, r1, rmin, rmax) => {
    const base = r() * 6.28;
    for (let i = 0; i < n; i++) for (let k = 0; k < 60; k++) {
      const a = base + (i + (r() - .5) * .7) / n * 6.283, d = rmin + r() * (rmax - rmin), x = Math.cos(a) * d, z = Math.sin(a) * d;
      if (lugares.some(l => Math.hypot(l.x - x, l.z - z) < l.r + r1 + 90) || ruido(x / 210 + 70, z / 210 + 31) > .68) continue;
      lugares.push({ tipo, x, z, r: r1, nombre: "" }); break;
    }
  };
  poner("oasis", 1, 30, 170, 230); poner("aldea", 5, 44, 330, 760); poner("oasis", 3, 32, 300, 780);
  poner("avion", 3, 20, 260, 800); poner("campamento", 4, 20, 230, 800);
  let k = 0;
  for (const l of lugares) {
    if (l.tipo === "aldea") l.nombre = NOM[k++];
    else if (!l.nombre) l.nombre = { oasis: "Oasis", avion: "Avión caído", campamento: "Campamento" }[l.tipo];
    l.h = natural(l.x, l.z);
  }
  const altura = (x, z) => {
    let h = natural(x, z);
    for (const l of lugares) {
      const dx = x - l.x, dz = z - l.z, d2 = dx * dx + dz * dz, R = l.r * 2.1;
      if (d2 > R * R) continue;
      const d = Math.sqrt(d2), w = 1 - suave(l.r, R, d);
      let hl = l.h;
      if (l.tipo === "oasis") hl -= 3.2 * (1 - suave(l.r * .22, l.r * .78, d));
      h = mez(h, hl, w);
    }
    return h;
  };
  // Cuánto suelo agrietado hay en un punto (0 arena, 1 barro seco)
  const barro = (x, z) => {
    let b = llano(x, z) * .9;
    for (const l of lugares) { if (l.tipo !== "pueblo" && l.tipo !== "aldea") continue; b = Math.max(b, .55 * (1 - suave(l.r * .6, l.r * 1.3, Math.hypot(x - l.x, z - l.z)))); }
    return b;
  };
  const normal = (x, z, e = 1.2) => { const a = altura(x - e, z) - altura(x + e, z), b = altura(x, z - e) - altura(x, z + e), n = Math.hypot(a, 2 * e, b); return [a / n, 2 * e / n, b / n]; };
  const mundo = { semilla, ruido, altura, normal, barro, lugares, r };

  // ---------- choques ----------
  const T = 16, celdas = new Map();
  const meter = c => {
    const R = c.t === "c" ? c.r : Math.hypot(c.hx, c.hz);
    for (let i = Math.floor((c.x - R) / T); i <= Math.floor((c.x + R) / T); i++) for (let j = Math.floor((c.z - R) / T); j <= Math.floor((c.z + R) / T); j++) {
      const k = i * 4096 + j; let a = celdas.get(k); if (!a) celdas.set(k, a = []); a.push(c);
    }
    return c;
  };
  mundo.circulo = (x, z, r, y0, y1) => meter({ t: "c", x, z, r, y0, y1 });
  mundo.caja = (x, z, hx, hz, rot, y0, y1) => meter({ t: "b", x, z, hx, hz, c: Math.cos(rot), s: Math.sin(rot), y0, y1 });
  const cerca = (x, z) => celdas.get(Math.floor(x / T) * 4096 + Math.floor(z / T)) || [];
  const local = (c, x, z) => { const dx = x - c.x, dz = z - c.z; return [dx * c.c - dz * c.s, dx * c.s + dz * c.c]; };
  // Empuja un cuerpo redondo fuera de paredes, rocas y árboles.
  mundo.empujar = (p, rad, alto = 1.7, paso = .45) => {
    let toco = false;
    for (let it = 0; it < 2; it++) for (const c of cerca(p.x, p.z)) {
      if (p.y + paso >= c.y1 || p.y + alto <= c.y0) continue;
      if (c.t === "c") {
        const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = c.r + rad;
        if (d < m && d > 1e-4) { p.x = c.x + dx / d * m; p.z = c.z + dz / d * m; toco = true; }
      } else {
        const [lx, lz] = local(c, p.x, p.z), qx = lim(lx, -c.hx, c.hx), qz = lim(lz, -c.hz, c.hz);
        let ex = lx - qx, ez = lz - qz, d = Math.hypot(ex, ez), nx = lx, nz = lz;
        if (d >= rad) continue;
        if (d < 1e-5) { if (c.hx - Math.abs(lx) < c.hz - Math.abs(lz)) nx = Math.sign(lx || 1) * (c.hx + rad); else nz = Math.sign(lz || 1) * (c.hz + rad); }
        else { nx = qx + ex / d * rad; nz = qz + ez / d * rad; }
        p.x = c.x + nx * c.c + nz * c.s; p.z = c.z - nx * c.s + nz * c.c; toco = true;
      }
    }
    return toco;
  };
  // Altura donde se apoyan los pies (terreno, pisos, gaviones, techos)
  mundo.suelo = (x, z, y = 1e9, rad = .2) => {
    let h = altura(x, z);
    for (const c of cerca(x, z)) {
      if (c.y1 <= h || c.y1 > y + .5) continue;
      if (c.t === "c") { if (Math.hypot(x - c.x, z - c.z) < c.r) h = c.y1; }
      else { const [lx, lz] = local(c, x, z); if (Math.abs(lx) < c.hx + rad && Math.abs(lz) < c.hz + rad) h = c.y1; }
    }
    return h;
  };
  // Distancia a la que un rayo choca con el terreno o con algo sólido
  mundo.rayo = (o, d, max) => {
    let t = 0;
    while (t < max) {
      const paso = .35 + t * .012, x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
      if (y < altura(x, z)) return t;
      for (const c of cerca(x, z)) {
        if (y < c.y0 || y > c.y1) continue;
        if (c.t === "c") { if (Math.hypot(x - c.x, z - c.z) < c.r) return t; }
        else { const [lx, lz] = local(c, x, z); if (Math.abs(lx) < c.hx + .05 && Math.abs(lz) < c.hz + .05) return t; }
      }
      t += Math.min(paso, .5);
    }
    return max;
  };
  return mundo;
}
