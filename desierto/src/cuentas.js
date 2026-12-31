// Usuarios guardados en este navegador. La contraseña nunca se guarda: solo una huella (PBKDF2) que no se puede leer.
const K = "arenal:usuarios", KS = "arenal:sesion", enc = new TextEncoder();
const leer = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } };
const escribir = u => { try { localStorage.setItem(K, JSON.stringify(u)); return true; } catch (e) { return false; } };
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const huella = async (clave, sal) => hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(sal), iterations: 210000 }, await crypto.subtle.importKey("raw", enc.encode(clave), "PBKDF2", false, ["deriveBits"]), 256));
const limpio = n => String(n || "").trim().replace(/\s+/g, " ");
const id = n => "u:" + limpio(n).toLowerCase();
export const nuevoDatos = () => ({ monedas: 0, armas: ["revolver"], arma: "revolver", carne: 0, asada: 1, vida: 100, hambre: 100, persona: 0, mundo: null, cazados: 0, tesoros: 0 });

export const cuentas = {
  hay: () => Object.keys(leer()).length > 0,
  async registrar(nombre, clave) {
    const n = limpio(nombre), u = leer();
    if (n.length < 3) throw Error("El nombre debe tener al menos 3 letras."); if (n.length > 16) throw Error("El nombre puede tener hasta 16 letras.");
    if (clave.length < 4) throw Error("La contraseña debe tener al menos 4 caracteres."); if (u[id(n)]) throw Error("Ese nombre ya está registrado en este aparato. Entra con tu contraseña.");
    const sal = hex(crypto.getRandomValues(new Uint8Array(16))); u[id(n)] = { nombre: n, sal, huella: await huella(clave, sal), datos: nuevoDatos() };
    if (!escribir(u)) throw Error("Tu navegador no deja guardar datos. Sal del modo incógnito e inténtalo otra vez."); return this.abrir(n);
  },
  async entrar(nombre, clave) { const c = leer()[id(nombre)]; if (!c || c.huella !== await huella(clave, c.sal)) throw Error("El nombre o la contraseña no coinciden."); return this.abrir(nombre); },
  abrir(nombre) { const c = leer()[id(nombre)]; if (!c) return null; try { localStorage.setItem(KS, c.nombre); } catch (e) { } return { nombre: c.nombre, datos: { ...nuevoDatos(), ...c.datos } }; },
  sesion() { try { const n = localStorage.getItem(KS); return n ? this.abrir(n) : null; } catch (e) { return null; } },
  salir() { try { localStorage.removeItem(KS); } catch (e) { } },
  guardar(j) { const u = leer(), c = u[id(j.nombre)]; if (c) { c.datos = j.datos; escribir(u); } }
};
