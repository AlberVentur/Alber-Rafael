// La Vitrina: servidor de la página de un solo anuncio
// Uso: node server.js   (configura .env o variables de entorno, ver .env.example)
const express = require("express");
const multer = require("multer");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

// ---------- configuración ----------
try { // carga .env simple (CLAVE=valor)
  for (const l of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split("\n")) {
    const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/); if (m && !(m[1] in process.env)) process.env[m[1]] = m[2];
  }
} catch {}
const E = process.env;
const CFG = {
  puerto: Number(E.PORT || 3000),
  usuario: E.ADMIN_USUARIO, clave: E.ADMIN_CLAVE,
  marca: E.MARCA || "La Vitrina",
  precioInicial: Number(E.PRECIO_INICIAL || 5), aumento: Number(E.AUMENTO || 5), tasaPesos: Number(E.TASA_PESOS || 63),
  banco: { nombre: E.BANCO_NOMBRE || "Banreservas", tipo: E.BANCO_TIPO || "Cuenta corriente", numero: E.BANCO_NUMERO || "", titular: E.BANCO_TITULAR || "" },
  datos: E.CARPETA_DATOS || path.join(__dirname, "data"),
};
if (!CFG.usuario || !CFG.clave) { console.error("Falta ADMIN_USUARIO o ADMIN_CLAVE en .env"); process.exit(1); }
const SUBIDAS = path.join(CFG.datos, "subidas");
fs.mkdirSync(SUBIDAS, { recursive: true });

// ---------- base de datos (archivo JSON) ----------
const DBF = path.join(CFG.datos, "db.json");
let db = { compras: [], precio: CFG.precioInicial, activo: null };
try { db = JSON.parse(fs.readFileSync(DBF, "utf8")); } catch {}
function guardar() { const t = DBF + ".tmp"; fs.writeFileSync(t, JSON.stringify(db, null, 2)); fs.renameSync(t, DBF); }

// ---------- subida de fotos ----------
const TIPOS = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/heic": ".heic", "image/heif": ".heif" };
const subir = multer({
  storage: multer.diskStorage({
    destination: SUBIDAS,
    filename: (req, f, cb) => cb(null, crypto.randomBytes(12).toString("hex") + (TIPOS[f.mimetype] || ".img")),
  }),
  limits: { fileSize: 8 * 1024 * 1024, files: 2 },
  fileFilter: (req, f, cb) => cb(null, f.mimetype in TIPOS),
});

// ---------- sesiones del administrador ----------
const sesiones = new Map(); // token -> vence
const intentos = new Map(); // ip -> {n, hasta}
const igual = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
function token(req) { const m = (req.headers.cookie || "").match(/(?:^|;\s*)vitrina=([a-f0-9]{64})/); return m && m[1]; }
function esAdmin(req) { const t = token(req), v = t && sesiones.get(t); return v && v > Date.now(); }
function soloAdmin(req, res, next) { esAdmin(req) ? next() : res.status(401).json({ error: "Inicia sesión" }); }

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: false, limit: "20kb" }));
app.use((req, res, next) => { res.set("X-Content-Type-Options", "nosniff"); res.set("Referrer-Policy", "same-origin"); next(); });

const limpio = (s, n) => String(s || "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);
const publico = c => c && { id: c.id, negocio: c.negocio, texto: c.texto, contacto: c.contacto, pagado: c.precio, fecha: c.aprobada, logo: c.logo ? "/logo/" + c.id : null };

// ---------- API pública ----------
app.get("/api/estado", (req, res) => {
  const hist = db.compras.filter(c => c.estado === "aprobada" && c.id !== db.activo).sort((a, b) => b.aprobada.localeCompare(a.aprobada)).slice(0, 30);
  res.json({ marca: CFG.marca, precio: db.precio, aumento: CFG.aumento, tasaPesos: CFG.tasaPesos, banco: CFG.banco,
    actual: publico(db.compras.find(c => c.id === db.activo)), historial: hist.map(c => ({ negocio: c.negocio, pagado: c.precio })) });
});

app.post("/api/compras", subir.fields([{ name: "comprobante", maxCount: 1 }, { name: "logo", maxCount: 1 }]), (req, res) => {
  const f = req.files || {}, b = req.body || {};
  const comp = f.comprobante && f.comprobante[0], logo = f.logo && f.logo[0];
  const borrar = () => [comp, logo].forEach(x => x && fs.unlink(x.path, () => {}));
  const c = { negocio: limpio(b.negocio, 40), texto: limpio(b.texto, 120), contacto: limpio(b.contacto, 80), nombre: limpio(b.nombre, 40), telefono: limpio(b.telefono, 30) };
  if (!c.negocio || !c.texto || !c.contacto || !c.nombre || !c.telefono) { borrar(); return res.status(400).json({ error: "Completa todos los datos." }); }
  if (!comp || !logo) { borrar(); return res.status(400).json({ error: "Sube la foto del comprobante y la foto de tu publicidad (JPG, PNG o WEBP, máximo 8 MB)." }); }
  if (db.compras.filter(x => x.estado === "pendiente").length > 200) { borrar(); return res.status(429).json({ error: "Hay muchas compras pendientes. Intenta más tarde." }); }
  const compra = { id: crypto.randomBytes(6).toString("hex"), ...c, precio: db.precio, estado: "pendiente",
    comprobante: path.basename(comp.path), logo: logo ? path.basename(logo.path) : null, creada: new Date().toISOString(), aprobada: null };
  db.compras.push(compra); guardar();
  res.json({ ok: true, precio: compra.precio });
});

app.get("/logo/:id", (req, res) => {
  const c = db.compras.find(x => x.id === req.params.id && x.estado === "aprobada" && x.logo);
  if (!c) return res.sendStatus(404);
  res.sendFile(path.join(SUBIDAS, c.logo));
});

// ---------- administrador ----------
app.post("/api/admin/entrar", (req, res) => {
  const ip = req.ip, a = intentos.get(ip) || { n: 0, hasta: 0 };
  if (a.hasta > Date.now()) return res.status(429).json({ error: "Demasiados intentos. Espera 15 minutos." });
  const { usuario, clave } = req.body || {};
  if (!igual(usuario, CFG.usuario) || !igual(clave, CFG.clave)) {
    a.n++; if (a.n >= 5) { a.n = 0; a.hasta = Date.now() + 15 * 60e3; } intentos.set(ip, a);
    return res.status(401).json({ error: "Usuario o contraseña incorrectos." });
  }
  intentos.delete(ip);
  const t = crypto.randomBytes(32).toString("hex"); sesiones.set(t, Date.now() + 12 * 3600e3);
  const seguro = req.secure || req.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
  res.set("Set-Cookie", `vitrina=${t}; HttpOnly; SameSite=Strict; Path=/; Max-Age=43200${seguro}`);
  res.json({ ok: true });
});
app.post("/api/admin/salir", (req, res) => { sesiones.delete(token(req)); res.set("Set-Cookie", "vitrina=; Path=/; Max-Age=0"); res.json({ ok: true }); });
app.get("/api/admin/compras", soloAdmin, (req, res) => {
  res.json({ precio: db.precio, activo: db.activo, compras: [...db.compras].sort((a, b) => b.creada.localeCompare(a.creada)) });
});
app.get("/api/admin/foto/:archivo", soloAdmin, (req, res) => {
  const n = path.basename(req.params.archivo);
  if (!db.compras.some(c => c.comprobante === n || c.logo === n)) return res.sendStatus(404);
  res.set("Cache-Control", "private, no-store"); res.sendFile(path.join(SUBIDAS, n));
});
app.post("/api/admin/compras/:id/:accion", soloAdmin, (req, res) => {
  const c = db.compras.find(x => x.id === req.params.id);
  if (!c) return res.status(404).json({ error: "No existe" });
  if (c.estado !== "pendiente") return res.status(400).json({ error: "Esta compra ya fue revisada." });
  if (req.params.accion === "aprobar") {
    c.estado = "aprobada"; c.aprobada = new Date().toISOString();
    db.activo = c.id; db.precio = Math.max(db.precio, c.precio) + CFG.aumento;
  } else if (req.params.accion === "rechazar") {
    c.estado = "rechazada"; c.nota = limpio(req.body && req.body.nota, 200);
  } else return res.status(400).json({ error: "Acción inválida" });
  guardar(); res.json({ ok: true, precio: db.precio });
});

app.use(express.static(path.join(__dirname, "public"), { extensions: ["html"] }));
app.use((err, req, res, next) => res.status(400).json({ error: err.code === "LIMIT_FILE_SIZE" ? "La foto pesa más de 8 MB." : "No se pudo procesar el envío." }));

app.listen(CFG.puerto, () => console.log(`${CFG.marca} en http://localhost:${CFG.puerto}  (privado: /admin)`));
