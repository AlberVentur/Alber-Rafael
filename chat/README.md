# Chat por código

Chat privado entre dos personas, en tiempo real.

## Cómo usarlo

```bash
cd chat
npm install
npm start
```

Abre http://localhost:3000

1. Escribe tu nombre.
2. **Generar código**: crea un chat nuevo y te da un código de 6 letras (ej. `AB3K9Z`). Envíaselo a la otra persona.
3. **Agregar código**: la otra persona escribe ese código y entra al mismo chat.
4. Lo que escribe uno le llega al otro al instante.

## Notas

- Máximo 2 personas por chat.
- Los mensajes se guardan en memoria: si reinicias el servidor, se borran.
- Para usarlo con alguien fuera de tu red, sube el servidor a un hosting con Node.js (Render, Railway, etc.) o usa un túnel como `ngrok http 3000`.
