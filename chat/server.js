// Servidor de chat privado por código.
// Una persona genera un código, lo comparte, y la otra entra con ese código.
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

const MAX_PERSONAS = 2;      // chat entre dos personas
const MAX_HISTORIAL = 200;   // mensajes guardados por sala
const salas = new Map();     // codigo -> { miembros: Map(socketId -> nombre), mensajes: [] }

function nuevoCodigo() {
  const letras = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sin 0/O ni 1/I para evitar confusiones
  let codigo;
  do {
    codigo = Array.from({ length: 6 }, () => letras[Math.floor(Math.random() * letras.length)]).join("");
  } while (salas.has(codigo));
  return codigo;
}

function limpiarNombre(nombre) {
  return String(nombre || "").trim().slice(0, 30) || "Anónimo";
}

function entrar(socket, codigo, nombre) {
  const sala = salas.get(codigo);
  socket.join(codigo);
  socket.data.codigo = codigo;
  socket.data.nombre = nombre;
  sala.miembros.set(socket.id, nombre);
  socket.to(codigo).emit("sistema", `${nombre} entró al chat`);
  io.to(codigo).emit("miembros", [...sala.miembros.values()]);
}

io.on("connection", (socket) => {
  socket.on("generar", ({ nombre }, responder) => {
    const codigo = nuevoCodigo();
    salas.set(codigo, { miembros: new Map(), mensajes: [] });
    entrar(socket, codigo, limpiarNombre(nombre));
    responder({ ok: true, codigo, historial: [] });
  });

  socket.on("unirse", ({ nombre, codigo }, responder) => {
    codigo = String(codigo || "").trim().toUpperCase();
    const sala = salas.get(codigo);
    if (!sala) return responder({ ok: false, error: "Ese código no existe." });
    if (sala.miembros.size >= MAX_PERSONAS) return responder({ ok: false, error: "Ese chat ya está lleno." });
    entrar(socket, codigo, limpiarNombre(nombre));
    responder({ ok: true, codigo, historial: sala.mensajes });
  });

  socket.on("mensaje", (texto) => {
    const codigo = socket.data.codigo;
    const sala = salas.get(codigo);
    texto = String(texto || "").trim().slice(0, 2000);
    if (!sala || !texto) return;
    const msg = { de: socket.data.nombre, id: socket.id, texto, hora: Date.now() };
    sala.mensajes.push(msg);
    if (sala.mensajes.length > MAX_HISTORIAL) sala.mensajes.shift();
    io.to(codigo).emit("mensaje", msg);
  });

  socket.on("escribiendo", () => {
    if (socket.data.codigo) socket.to(socket.data.codigo).emit("escribiendo", socket.data.nombre);
  });

  socket.on("disconnect", () => {
    const codigo = socket.data.codigo;
    const sala = salas.get(codigo);
    if (!sala) return;
    sala.miembros.delete(socket.id);
    io.to(codigo).emit("sistema", `${socket.data.nombre} salió del chat`);
    io.to(codigo).emit("miembros", [...sala.miembros.values()]);
    // Si la sala queda vacía, se borra a los 30 minutos (por si alguien vuelve a entrar).
    if (sala.miembros.size === 0) {
      setTimeout(() => {
        const s = salas.get(codigo);
        if (s && s.miembros.size === 0) salas.delete(codigo);
      }, 30 * 60 * 1000);
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Chat listo en http://localhost:${PORT}`));
