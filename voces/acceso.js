// Control de acceso: el dueño crea usuarios con clave; solo ellos pueden entrar.
// Usa Firebase si hay configuración en config.js; si no, modo demostración (localStorage).
import { firebaseConfig } from "./config.js";

export const DEMO = !firebaseConfig;
const DOMINIO = "@usuarios-voces.app";
export const limpiarUsuario = u => String(u || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9._-]/g, "");
const correo = u => limpiarUsuario(u) + DOMINIO;
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
export const vencido = a => !!a?.vence && a.vence < hoy();

export const errorTexto = e => ({
  "auth/invalid-credential": "Usuario o clave incorrectos.",
  "auth/wrong-password": "Usuario o clave incorrectos.",
  "auth/user-not-found": "Usuario o clave incorrectos.",
  "auth/invalid-email": "Usuario o clave incorrectos.",
  "auth/email-already-in-use": "Ese usuario ya existe. Escoge otro nombre.",
  "auth/weak-password": "La clave debe tener al menos 6 caracteres.",
  "auth/too-many-requests": "Demasiados intentos. Espera unos minutos.",
  "auth/network-request-failed": "No hay conexión a internet.",
  "sin-acceso": "Tu acceso fue eliminado. Habla con el dueño.",
  "suspendido": "Tu acceso está suspendido. Habla con el dueño.",
  "vencido": "Tu acceso venció. Habla con el dueño para renovarlo.",
  "usuario-corto": "El usuario debe tener al menos 3 letras o números.",
  "ya-hay-dueno": "Este sistema ya tiene dueño.",
  "permission-denied": "No tienes permiso para hacer eso."
}[e?.code] || "Algo salió mal. Inténtalo otra vez.");

// Revisa si un acceso permite entrar; si no, lanza el error correspondiente.
function revisar(acc, esAdmin) {
  if (esAdmin) return;
  if (!acc) throw { code: "sin-acceso" };
  if (acc.activo === false) throw { code: "suspendido" };
  if (vencido(acc)) throw { code: "vencido" };
}

// ---------- Firebase ----------
async function conFirebase() {
  const FB = "https://www.gstatic.com/firebasejs/10.12.2/";
  const [{ initializeApp }, A, F] = await Promise.all([
    import(FB + "firebase-app.js"), import(FB + "firebase-auth.js"), import(FB + "firebase-firestore.js")
  ]);
  const app = initializeApp(firebaseConfig), auth = A.getAuth(app), db = F.getFirestore(app);
  // Una segunda conexión para crear usuarios sin cerrar la sesión del dueño.
  const app2 = initializeApp(firebaseConfig, "creador"), auth2 = A.getAuth(app2);
  const { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, onSnapshot } = F;
  const adminDoc = doc(db, "ajustes", "admin");
  let creando = false;

  const quien = async u => {
    const adm = await getDoc(adminDoc), esAdmin = adm.exists() && adm.data().uid === u.uid;
    const acc = esAdmin ? null : await getDoc(doc(db, "accesos", u.uid)).then(d => d.exists() ? d.data() : null);
    revisar(acc, esAdmin);
    return { uid: u.uid, usuario: esAdmin ? adm.data().usuario : acc.usuario, nombre: acc?.nombre || "", admin: esAdmin, vence: acc?.vence || "" };
  };

  return {
    onUser: cb => A.onAuthStateChanged(auth, async u => {
      if (creando) return;
      if (!u) return cb(null);
      try { cb(await quien(u)); } catch (e) { await A.signOut(auth); cb(null, e); }
    }),
    hayDueno: async () => { try { return (await getDoc(adminDoc)).exists(); } catch (e) { return true; } },
    crearDueno: async (usuario, clave) => {
      if (limpiarUsuario(usuario).length < 3) throw { code: "usuario-corto" };
      creando = true;
      try {
        const { user } = await A.createUserWithEmailAndPassword(auth, correo(usuario), clave);
        await setDoc(adminDoc, { uid: user.uid, usuario: limpiarUsuario(usuario), creado: Date.now() });
      } catch (e) { creando = false; if (e.code === "permission-denied") throw { code: "ya-hay-dueno" }; throw e; }
      creando = false; A.signOut(auth).then(() => A.signInWithEmailAndPassword(auth, correo(usuario), clave));
    },
    entrar: (usuario, clave) => A.signInWithEmailAndPassword(auth, correo(usuario), clave),
    salir: () => A.signOut(auth),
    usuarios: cb => onSnapshot(collection(db, "accesos"), q => cb(q.docs.map(d => ({ uid: d.id, ...d.data() }))), e => cb(null, e)),
    crearUsuario: async ({ usuario, clave, nombre, vence }) => {
      if (limpiarUsuario(usuario).length < 3) throw { code: "usuario-corto" };
      const { user } = await A.createUserWithEmailAndPassword(auth2, correo(usuario), clave);
      await A.signOut(auth2);
      await setDoc(doc(db, "accesos", user.uid), { usuario: limpiarUsuario(usuario), nombre: nombre || "", vence: vence || "", activo: true, creado: Date.now() });
    },
    cambiarUsuario: (uid, datos) => updateDoc(doc(db, "accesos", uid), datos),
    // Borra el acceso: la persona ya no puede entrar. (Su cuenta queda inactiva en Firebase;
    // si quieres borrarla del todo, hazlo en Firebase > Authentication.)
    eliminarUsuario: uid => deleteDoc(doc(db, "accesos", uid)),
    revisarAcceso: async uid => { const d = await getDoc(doc(db, "accesos", uid)); revisar(d.exists() ? d.data() : null, false); }
  };
}

// ---------- Demostración ----------
function demo() {
  const get = k => { try { return JSON.parse(localStorage.getItem("voces:" + k)); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem("voces:" + k, JSON.stringify(v)); } catch (e) { } };
  const cbsUser = [], cbsLista = new Set(), espera = () => new Promise(r => setTimeout(r, 120));
  const avisarLista = () => cbsLista.forEach(f => f());
  const sesion = () => {
    const s = get("sesion"); if (!s) return null;
    const adm = get("admin"), esAdmin = adm?.uid === s.uid, acc = (get("accesos") || {})[s.uid];
    revisar(acc, esAdmin);
    return { uid: s.uid, usuario: esAdmin ? adm.usuario : acc.usuario, nombre: acc?.nombre || "", admin: esAdmin, vence: acc?.vence || "" };
  };
  const avisar = () => cbsUser.forEach(f => f());
  addEventListener("storage", () => { avisar(); avisarLista(); });
  return {
    onUser: cb => { const f = () => { try { cb(sesion()); } catch (e) { set("sesion", null); cb(null, e); } }; cbsUser.push(f); setTimeout(f); },
    hayDueno: async () => !!get("admin"),
    crearDueno: async (usuario, clave) => {
      await espera(); if (get("admin")) throw { code: "ya-hay-dueno" };
      if (limpiarUsuario(usuario).length < 3) throw { code: "usuario-corto" };
      if (clave.length < 6) throw { code: "auth/weak-password" };
      const uid = "a" + Date.now(), cs = get("cuentas") || {}; cs[correo(usuario)] = { uid, clave };
      set("cuentas", cs); set("admin", { uid, usuario: limpiarUsuario(usuario) }); set("sesion", { uid }); avisar();
    },
    entrar: async (usuario, clave) => {
      await espera(); const c = (get("cuentas") || {})[correo(usuario)];
      if (!c || c.clave !== clave) throw { code: "auth/invalid-credential" };
      set("sesion", { uid: c.uid }); avisar();
    },
    salir: async () => { set("sesion", null); avisar(); },
    usuarios: cb => { const f = () => cb(Object.entries(get("accesos") || {}).map(([uid, a]) => ({ uid, ...a }))); cbsLista.add(f); setTimeout(f); return () => cbsLista.delete(f); },
    crearUsuario: async ({ usuario, clave, nombre, vence }) => {
      await espera(); if (limpiarUsuario(usuario).length < 3) throw { code: "usuario-corto" };
      if (clave.length < 6) throw { code: "auth/weak-password" };
      const cs = get("cuentas") || {}, k = correo(usuario); if (cs[k]) throw { code: "auth/email-already-in-use" };
      const uid = "u" + Date.now(); cs[k] = { uid, clave }; set("cuentas", cs);
      const a = get("accesos") || {}; a[uid] = { usuario: limpiarUsuario(usuario), nombre: nombre || "", vence: vence || "", activo: true, creado: Date.now() };
      set("accesos", a); avisarLista();
    },
    cambiarUsuario: async (uid, datos) => { const a = get("accesos") || {}; if (a[uid]) { Object.assign(a[uid], datos); set("accesos", a); avisarLista(); } },
    eliminarUsuario: async uid => {
      const a = get("accesos") || {}, u = a[uid]; delete a[uid]; set("accesos", a);
      const cs = get("cuentas") || {}; if (u) delete cs[correo(u.usuario)]; set("cuentas", cs); avisarLista();
    },
    revisarAcceso: async uid => revisar((get("accesos") || {})[uid], false)
  };
}

export const acceso = DEMO ? demo() : await conFirebase();
