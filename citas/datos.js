// Capa de datos del sistema de citas.
// Usa Firebase si hay configuración en config.js; si no, un modo demostración
// que guarda todo en el navegador (localStorage).
import { firebaseConfig } from "./config.js";

export const DEMO = !firebaseConfig;

// ---------- utilidades compartidas ----------
export const DIAS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
export const DIAS_LARGOS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
export const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const pad = n => String(n).padStart(2, "0");
export const clave = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const deClave = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
export const aMin = t => { const [h, m] = String(t || "0:0").split(":").map(Number); return h * 60 + (m || 0); };
export const hora = m => { const h = Math.floor(m / 60), mi = m % 60; return `${((h + 11) % 12) + 1}:${pad(mi)} ${h < 12 ? "am" : "pm"}`; };
export const dinero = (mon, n) => (mon || "$") + Number(n || 0).toLocaleString("es");
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const fechaLarga = k => { const d = deClave(k); return `${DIAS_LARGOS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`; };
export const slugDe = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "negocio";
// El dueño entra con un "usuario". Si no escribe un correo, se convierte en uno interno.
export const correoDe = u => { u = String(u).trim().toLowerCase(); return u.includes("@") ? u : `${slugDe(u)}@usuarios-citas.app`; };
// Número para WhatsApp: quita espacios y guiones; si tiene 10 dígitos
// (809, 829, 849 en República Dominicana), le agrega el código de país 1.
export const telWa = t => { const d = String(t || "").replace(/\D/g, ""); return d.length === 10 ? "1" + d : d; };
export const idBloqueo = (fecha, emp, min) => `${fecha}_${emp}_${min}`;

export const NEGOCIO_NUEVO = (nombre, owner) => ({
  owner, nombre, whatsapp: "", moneda: "RD$", direccion: "",
  dias: [1, 2, 3, 4, 5, 6], abre: "09:00", cierra: "19:00", intervalo: 30,
  servicios: [
    { id: "s1", n: "Corte de pelo", min: 30, pa: 400, pn: 300 },
    { id: "s2", n: "Corte + barba", min: 60, pa: 650, pn: 0 },
    { id: "s3", n: "Barba", min: 30, pa: 300, pn: 0 }
  ],
  empleados: [{ id: "e1", n: "Principal" }],
  creado: Date.now()
});

export const errorTexto = e => ({
  "auth/invalid-credential": "Usuario o contraseña incorrectos.",
  "auth/wrong-password": "Usuario o contraseña incorrectos.",
  "auth/user-not-found": "Usuario o contraseña incorrectos.",
  "auth/email-already-in-use": "Ese usuario ya existe. Prueba con otro.",
  "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
  "auth/invalid-email": "Ese usuario no es válido. Usa solo letras y números.",
  "auth/too-many-requests": "Demasiados intentos. Espera unos minutos.",
  "auth/network-request-failed": "No hay conexión a internet.",
  "permission-denied": "No tienes permiso para hacer eso.",
  "negocio-existe": "Ya existe un negocio con ese nombre. Agrega algo más, como la ciudad."
}[e?.code] || "Algo salió mal. Inténtalo otra vez.");

// ---------- implementación con Firebase ----------
async function conFirebase() {
  const FB = "https://www.gstatic.com/firebasejs/10.12.2/";
  const [{ initializeApp }, A, F] = await Promise.all([
    import(FB + "firebase-app.js"), import(FB + "firebase-auth.js"), import(FB + "firebase-firestore.js")
  ]);
  const app = initializeApp(firebaseConfig), auth = A.getAuth(app), db = F.getFirestore(app);
  const { doc, getDoc, setDoc, collection, query, where, onSnapshot, writeBatch, getDocs } = F;
  return {
    onUser: cb => A.onAuthStateChanged(auth, u => cb(u && { uid: u.uid, email: u.email })),
    login: (u, p) => A.signInWithEmailAndPassword(auth, correoDe(u), p),
    registrar: async (u, p) => (await A.createUserWithEmailAndPassword(auth, correoDe(u), p)).user.uid,
    salir: () => A.signOut(auth),
    getNegocio: async s => { const d = await getDoc(doc(db, "negocios", s)); return d.exists() ? d.data() : null; },
    crearNegocio: async (s, data) => {
      if (await getDoc(doc(db, "negocios", s)).then(d => d.exists())) throw { code: "negocio-existe" };
      await setDoc(doc(db, "negocios", s), data);
      await setDoc(doc(db, "usuarios", data.owner), { slug: s });
    },
    guardarNegocio: (s, data) => setDoc(doc(db, "negocios", s), data),
    miSlug: async uid => { const d = await getDoc(doc(db, "usuarios", uid)); return d.exists() ? d.data().slug : null; },
    bloqueos: async (s, f) => (await getDocs(query(collection(db, "negocios", s, "bloqueos"), where("fecha", "==", f)))).docs.map(d => d.id),
    reservar: async (s, cita, ids) => {
      const b = writeBatch(db), ref = doc(collection(db, "negocios", s, "citas"));
      b.set(ref, { ...cita, bloqueos: ids, estado: "pendiente", creado: Date.now() });
      ids.forEach(id => b.set(doc(db, "negocios", s, "bloqueos", id), { fecha: cita.fecha, cita: ref.id }));
      try { await b.commit(); } catch (e) { if (e.code === "permission-denied") throw { code: "hora-ocupada" }; throw e; }
      return ref.id;
    },
    citas: (s, f, cb) => onSnapshot(query(collection(db, "negocios", s, "citas"), where("fecha", "==", f)),
      q => cb(q.docs.map(d => ({ id: d.id, ...d.data() }))), e => cb(null, e)),
    estadoCita: async (s, c, estado) => {
      const b = writeBatch(db);
      b.update(doc(db, "negocios", s, "citas", c.id), { estado });
      if (estado === "cancelada") (c.bloqueos || []).forEach(id => b.delete(doc(db, "negocios", s, "bloqueos", id)));
      await b.commit();
    }
  };
}

// ---------- implementación de demostración (localStorage) ----------
function demo() {
  const get = k => { try { return JSON.parse(localStorage.getItem("citas:" + k)); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem("citas:" + k, JSON.stringify(v)); } catch (e) { } };
  const userCbs = [], citaCbs = new Set();
  const avisar = () => citaCbs.forEach(f => f());
  addEventListener("storage", () => { userCbs.forEach(f => f()); avisar(); });
  const espera = () => new Promise(r => setTimeout(r, 150));
  return {
    onUser: cb => { const f = () => cb(get("sesion")); userCbs.push(f); setTimeout(f); },
    login: async (u, p) => {
      await espera(); const e = correoDe(u), us = get("usuarios") || {};
      if (!us[e] || us[e].p !== p) throw { code: "auth/invalid-credential" };
      set("sesion", { uid: us[e].uid, email: e }); userCbs.forEach(f => f());
    },
    registrar: async (u, p) => {
      await espera(); const e = correoDe(u), us = get("usuarios") || {};
      if (us[e]) throw { code: "auth/email-already-in-use" };
      if (p.length < 6) throw { code: "auth/weak-password" };
      const uid = "u" + Date.now(); us[e] = { uid, p }; set("usuarios", us);
      set("sesion", { uid, email: e }); userCbs.forEach(f => f()); return uid;
    },
    salir: async () => { set("sesion", null); userCbs.forEach(f => f()); },
    getNegocio: async s => (get("negocios") || {})[s] || null,
    crearNegocio: async (s, data) => {
      const n = get("negocios") || {}; if (n[s]) throw { code: "negocio-existe" };
      n[s] = data; set("negocios", n);
      const u = get("duenos") || {}; u[data.owner] = s; set("duenos", u);
    },
    guardarNegocio: async (s, data) => { await espera(); const n = get("negocios") || {}; n[s] = data; set("negocios", n); },
    miSlug: async uid => (get("duenos") || {})[uid] || null,
    bloqueos: async (s, f) => Object.keys(get("bloq:" + s) || {}).filter(id => id.startsWith(f + "_")),
    reservar: async (s, cita, ids) => {
      await espera(); const b = get("bloq:" + s) || {};
      if (ids.some(id => b[id])) throw { code: "hora-ocupada" };
      const id = "c" + Date.now(); ids.forEach(i => b[i] = id); set("bloq:" + s, b);
      const c = get("citas:" + s) || {}; c[id] = { ...cita, bloqueos: ids, estado: "pendiente", creado: Date.now() };
      set("citas:" + s, c); avisar(); return id;
    },
    citas: (s, f, cb) => {
      const run = () => cb(Object.entries(get("citas:" + s) || {}).filter(([, c]) => c.fecha === f).map(([id, c]) => ({ id, ...c })));
      citaCbs.add(run); setTimeout(run); return () => citaCbs.delete(run);
    },
    estadoCita: async (s, c, estado) => {
      const all = get("citas:" + s) || {}; if (!all[c.id]) return;
      all[c.id].estado = estado; set("citas:" + s, all);
      if (estado === "cancelada") { const b = get("bloq:" + s) || {}; (c.bloqueos || []).forEach(id => delete b[id]); set("bloq:" + s, b); }
      avisar();
    }
  };
}

export const api = DEMO ? demo() : await conFirebase();

// ---------- lógica de horarios ----------
// Devuelve el primer empleado libre para un servicio a cierta hora, o null.
export function empleadoLibre(neg, fecha, min, dur, ocupados, empElegido, ahora = new Date()) {
  const fin = aMin(neg.cierra), paso = Number(neg.intervalo) || 30;
  if (min + dur > fin) return null;
  if (fecha === clave(ahora) && min <= ahora.getHours() * 60 + ahora.getMinutes()) return null;
  const emps = empElegido && empElegido !== "any" ? [empElegido] : (neg.empleados || []).map(e => e.id);
  return emps.find(e => {
    for (let m = min; m < min + dur; m += paso) if (ocupados.has(idBloqueo(fecha, e, m))) return false;
    return true;
  }) || null;
}
export const idsBloqueo = (neg, fecha, emp, min, dur) => {
  const paso = Number(neg.intervalo) || 30, ids = [];
  for (let m = min; m < min + dur; m += paso) ids.push(idBloqueo(fecha, emp, m));
  return ids;
};
export const horarios = neg => {
  const out = [], paso = Number(neg.intervalo) || 30;
  for (let m = aMin(neg.abre); m < aMin(neg.cierra); m += paso) out.push(m);
  return out;
};
export const proximosDias = (n = 21) => {
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  return Array.from({ length: n }, (_, i) => { const d = new Date(hoy); d.setDate(d.getDate() + i); return d; });
};
