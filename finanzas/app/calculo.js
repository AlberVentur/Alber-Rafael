// Cuentas puras: fechas, vencimientos, saldos de deudas, proyección y consejos. Sin pantalla.
export const r2 = n => Math.round((n + Number.EPSILON) * 100) / 100;
const p2 = n => String(n).padStart(2, "0");
export const aTxt = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const hoy = () => aTxt(new Date());
const utc = f => { const [a, m, d] = f.split("-").map(Number); return Date.UTC(a, m - 1, d); };
export const dif = (a, b) => Math.round((utc(b) - utc(a)) / 864e5); // días de a hasta b
export const suma = (f, n) => new Date(utc(f) + n * 864e5).toISOString().slice(0, 10);
export const diasMes = f => { const [a, m] = f.split("-").map(Number); return new Date(Date.UTC(a, m, 0)).getUTCDate(); };
export const masMeses = (f, n, dia) => { let [a, m, d] = f.split("-").map(Number); m += n; a += Math.floor((m - 1) / 12); m = ((m - 1) % 12 + 12) % 12 + 1; const b = `${a}-${p2(m)}-01`; return b.slice(0, 8) + p2(Math.min(dia || d, diasMes(b))); };
export const FREC = { mensual: "Cada mes", quincenal: "Cada quincena (15 y fin de mes)", semanal: "Cada semana", unica: "Una sola vez" };
export function siguiente(f, frec, dia) {
  if (frec === "semanal") return suma(f, 7);
  if (frec === "quincenal") { const d = +f.slice(8); return d < 15 ? f.slice(0, 8) + "15" : d < diasMes(f) ? f.slice(0, 8) + p2(diasMes(f)) : masMeses(f.slice(0, 8) + "15", 1); }
  return frec === "mensual" ? masMeses(f, 1, dia) : null;
}
const alMes = { mensual: 1, quincenal: 2, semanal: 52 / 12, unica: 0 };
export const cuotaMes = d => d.cuota * (alMes[d.frec] ?? 1);

// Dinero que tienes: lo que sale del ahorro no lo toca, porque ya se había apartado.
export const disponible = (E, hasta) => r2(E.movs.reduce((s, m) => hasta && m.fecha > hasta ? s : m.delAhorro || m.tipo === "deuda" ? s : s + (m.tipo === "ingreso" || m.tipo === "ajuste" ? m.monto : -m.monto), E.saldo0 || 0));

// Saldo de una deuda a una fecha: interés simple diario; cada pago cubre primero el interés.
export function saldoDeuda(d, movs, hasta = hoy()) {
  let cap = d.saldo0, int = 0, pagado = 0, intPag = 0, f = d.desde;
  const corre = a => { if (a > f) { int += cap * d.tasa / 100 / 365 * dif(f, a); f = a; } };
  for (const m of movs.filter(m => m.deudaId === d.id && m.fecha <= hasta).sort((a, b) => a.fecha < b.fecha ? -1 : a.fecha > b.fecha ? 1 : a.t - b.t)) {
    corre(m.fecha);
    if (m.tipo === "deuda") { if (m.fijar != null) { cap = m.fijar; int = 0; } else cap += m.monto; continue; }
    const i = Math.min(int, m.monto); int -= i; intPag += i; cap = Math.max(0, cap - (m.monto - i)); pagado += m.monto;
  }
  corre(hasta); return { total: r2(cap + int), interes: r2(int), pagado: r2(pagado), intPagado: r2(intPag) };
}
export const vivas = E => E.deudas.map(d => ({ ...d, ...saldoDeuda(d, E.movs) })).filter(d => d.total > .009);

// Todo lo que vence (y lo que entra) hasta una fecha, en orden.
export function vencimientos(E, hasta) {
  const L = [], h = hoy();
  const serie = (x, base, queda) => { let f = x.prox, n = 0; while (f && f <= hasta && n < 120 && queda > .009) { const monto = r2(Math.min(x.fuente === "deuda" ? x.cuota : x.monto, queda)); L.push({ ...base, monto, fecha: f, primera: n === 0, atraso: Math.max(0, dif(f, h)) }); if (x.fuente === "deuda") queda -= monto; f = siguiente(f, x.frec, x.dia); n++; } };
  for (const x of E.fijos) serie(x, { fuente: "fijo", id: x.id, nombre: x.nombre, tipo: x.tipo, cat: x.cat, tasa: 0 }, 1e15);
  for (const d of vivas(E)) if (d.cuota > 0) serie({ ...d, fuente: "deuda" }, { fuente: "deuda", id: d.id, nombre: d.nombre, tipo: "gasto", tasa: d.tasa }, d.total);
  return L.sort((a, b) => a.fecha < b.fecha ? -1 : a.fecha > b.fecha ? 1 : (a.tipo === "ingreso" ? 0 : 1) - (b.tipo === "ingreso" ? 0 : 1) || b.tasa - a.tasa);
}

// Cómo queda tu dinero día por día si pagas todo a tiempo. Un ingreso atrasado no se cuenta hasta que lo confirmes.
export function proyeccion(E, dias = 30) {
  const h = hoy(), fin = suma(h, dias), V = vencimientos(E, fin).filter(v => !(v.tipo === "ingreso" && v.fecha < h));
  let s = disponible(E); const inicio = s; let min = s, fMin = h, corto = null, entra = 0, sale = 0; const serie = [];
  for (let i = 0; i <= dias; i++) {
    const f = suma(h, i), hoyV = V.filter(v => i ? v.fecha === f : v.fecha <= f);
    for (const v of hoyV) { if (v.tipo === "ingreso") { s += v.monto; entra += v.monto; } else { s -= v.monto; sale += v.monto; } if (s < -.009 && !corto) corto = { fecha: f, falta: r2(-s), v }; }
    if (s < min) { min = s; fMin = f; } serie.push({ f, s: r2(s), v: hoyV });
  }
  return { inicio, serie, min: r2(min), fMin, libre: r2(Math.max(0, min)), falta: r2(Math.max(0, -min)), corto, entra: r2(entra), sale: r2(sale) };
}

// Simula pagar las deudas mes a mes. metodo: interes (más cara primero), pequena (más chica primero), minimos.
export function plan(deudas, extra = 0, metodo = "interes") {
  const L = deudas.map(d => ({ id: d.id, nombre: d.nombre, b: d.total, r: d.tasa / 1200, c: cuotaMes(d) })), total = L.reduce((s, d) => s + d.c, 0) + (metodo === "minimos" ? 0 : extra), orden = []; let mes = 0, interes = 0;
  while (L.some(d => d.b > .009) && mes < 600) {
    mes++; let bolsa = total;
    for (const d of L) if (d.b > .009) { const i = d.b * d.r; interes += i; d.b += i; const p = Math.min(d.c, d.b); d.b -= p; bolsa -= p; }
    if (metodo !== "minimos") for (const d of L.filter(d => d.b > .009).sort((a, b) => metodo === "pequena" ? a.b - b.b : b.r - a.r || a.b - b.b)) { const p = Math.min(bolsa, d.b); d.b -= p; bolsa -= p; }
    for (const d of L) if (d.b <= .009 && !orden.some(o => o.id === d.id)) orden.push({ id: d.id, nombre: d.nombre, mes });
  }
  return { ok: mes < 600 || !L.some(d => d.b > .009), meses: mes, interes: r2(interes), orden };
}

export const delMes = (E, mes) => { const M = E.movs.filter(m => m.fecha.startsWith(mes)); const s = f => r2(M.filter(f).reduce((a, m) => a + m.monto, 0)); const cats = {}; for (const m of M) if (m.tipo === "gasto") cats[m.cat || "Otros"] = r2((cats[m.cat || "Otros"] || 0) + m.monto); return { entra: s(m => m.tipo === "ingreso"), gasto: s(m => m.tipo === "gasto"), pagos: s(m => m.tipo === "pago"), ahorro: s(m => m.tipo === "ahorro"), cats: Object.entries(cats).sort((a, b) => b[1] - a[1]) }; };

// Lo que conviene hacer, de lo más urgente a lo menos. $ da formato al dinero; F a la fecha.
export function consejos(E, $, F) {
  const C = [], h = hoy(), P = proyeccion(E), D = vivas(E), caras = D.filter(d => d.tasa > 0).sort((a, b) => b.tasa - a.tasa), V = vencimientos(E, suma(h, 30));
  const tarde = V.filter(v => v.tipo !== "ingreso" && v.primera && v.fecha < h), sinCobrar = V.filter(v => v.tipo === "ingreso" && v.primera && v.fecha < h);
  for (const v of sinCobrar) C.push({ t: "ojo", ti: `¿Ya te llegó ${v.nombre}?`, tx: `Lo esperabas el ${F(v.fecha)}. Hasta que lo confirmes no cuento esos ${$(v.monto)}.`, a: "cobrar", id: v.id, b: "Sí, ya llegó" });
  if (tarde.length) { const v = [...tarde].sort((a, b) => b.tasa - a.tasa || b.atraso - a.atraso)[0]; C.push({ t: "mal", ti: `Paga primero ${v.nombre}`, tx: `Lleva ${v.atraso} ${v.atraso === 1 ? "día" : "días"} de atraso${v.tasa ? ` y cobra ${v.tasa}% al año` : ""}. Son ${$(v.monto)}.`, a: "pagar", f: v.fuente, id: v.id, b: "Ya lo pagué" }); }
  if (P.corto) { const n = Math.max(1, dif(h, P.corto.fecha)); C.push({ t: "mal", ti: `Te faltarían ${$(P.corto.falta)} el ${F(P.corto.fecha)}`, tx: P.corto.fecha === h ? `Con ${$(P.inicio)} no alcanza para todo lo que vence hoy. Cubre primero lo atrasado y lo que cobra más interés, y pide mover lo demás.` : `Al pagar ${P.corto.v.nombre} el dinero no alcanza. Necesitas conseguir o recortar unos ${$(Math.ceil(P.corto.falta / n))} al día desde hoy.${P.falta > P.corto.falta + 1 ? ` Si no, para el ${F(P.fMin)} faltarían ${$(P.falta)}.` : ""}` }); }
  for (const d of D) { const i = r2(d.total * d.tasa / 1200); if (d.cuota > 0 && cuotaMes(d) <= i) C.push({ t: "mal", ti: `${d.nombre} no está bajando`, tx: `Pagas ${$(r2(cuotaMes(d)))} al mes, pero genera ${$(i)} de interés. Sube la cuota por encima de eso para salir de la deuda.`, a: "deuda", id: d.id, b: "Ver la deuda" }); else if (!d.cuota) C.push({ t: "ojo", ti: `Ponle una cuota a ${d.nombre}`, tx: `Debes ${$(d.total)} y no tiene pago programado, así que no puedo recordártelo.`, a: "deuda", id: d.id, b: "Programar pago" }); }
  if (!P.corto && !tarde.length && caras.length && P.libre >= 100) {
    const d = caras[0], ab = Math.min(d.total, Math.floor(P.libre / 2 / 50) * 50), A = plan(D, 0), B = plan(D.map(x => x.id === d.id ? { ...x, total: x.total - ab } : x), 0), g = r2(A.interes - B.interes);
    if (ab > 0 && A.ok && g > 0) C.push({ t: "bien", ti: `Abona ${$(ab)} a ${d.nombre}`, tx: `Es la deuda que más te cobra (${d.tasa}% al año). Te ahorrarías unos ${$(g)} en intereses y te queda la otra mitad como colchón.`, a: "abonar", id: d.id, m: ab, b: "Registrar abono" });
  }
  const mes = h.slice(0, 7), ant = masMeses(mes + "-01", -1).slice(0, 7), dia = h.slice(8), act = delMes(E, mes), prev = delMes({ movs: E.movs.filter(m => m.fecha.slice(8) <= dia) }, ant), pc = Object.fromEntries(prev.cats);
  const sube = act.cats.map(([c, v]) => [c, v, v - (pc[c] || 0)]).filter(x => pc[x[0]] && x[2] > pc[x[0]] * .2).sort((a, b) => b[2] - a[2])[0];
  if (sube) C.push({ t: "ojo", ti: `Gastas más en ${sube[0].toLowerCase()}`, tx: `Vas por ${$(sube[1])}. A esta fecha del mes pasado llevabas ${$(pc[sube[0]])}.` });
  if (act.entra && act.gasto + act.pagos > act.entra) C.push({ t: "ojo", ti: "Este mes sale más de lo que entra", tx: `Entraron ${$(act.entra)} y salieron ${$(r2(act.gasto + act.pagos))}.` });
  if (!E.fijos.some(f => f.tipo === "ingreso")) C.push({ t: "ojo", ti: "Dime cuándo cobras", tx: "Con la fecha de tu sueldo o tus ventas sabré si llegas bien a cada pago.", a: "nuevoFijo", id: "ingreso", b: "Agregar ingreso fijo" });
  else if (!P.corto && !tarde.length && !caras.length && P.libre >= 100) C.push({ t: "bien", ti: `Aparta ${$(Math.floor(P.libre / 4 / 50) * 50 || 50)} para ahorrar`, tx: "Tus próximos 30 días están cubiertos y no tienes deudas con interés.", a: "ir", id: "batalla", b: "Ir a la batalla" });
  return C;
}

// Batalla: total de ahorro y el momento en que se llegó a la meta.
export function marcador(movs, meta) { let s = 0, llego = null; for (const m of movs.filter(m => !m.x).sort((a, b) => a.t - b.t)) { s = r2(s + m.m); if (!llego && s >= meta) llego = m.t; } return { total: s, llego }; }
export function resultado(b, yo, el) {
  const gana = (q, por) => ({ q, por });
  if (yo.llego || el?.llego) return gana(!el?.llego || (yo.llego && yo.llego <= el.llego) ? "yo" : "el", "meta");
  if (b.fin && b.fin < hoy() && el) return gana(yo.total === el.total ? "empate" : yo.total > el.total ? "yo" : "el", "fecha");
  return null;
}
