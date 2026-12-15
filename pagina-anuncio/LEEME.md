# La Vitrina: una sola publicidad

Una sola publicidad en pantalla. El primero paga **US$5** y pone su foto.
Para quitarla y poner la suya, el siguiente paga **US$10**, luego **US$15**, y así (sube de 5 en 5).

## Cómo funciona
1. El cliente llena su anuncio, transfiere a Banreservas y sube **la foto del comprobante** y **la foto de su publicidad**.
2. Tú entras por **Usuario privado** (arriba a la derecha) y ves cada compra con sus fotos.
3. Revisas en tu app del banco que llegó el dinero y tocas **Aprobar y publicar**.
   La publicidad sale en pantalla, la anterior pasa al historial y el precio sube US$5.
4. Si el pago no llegó, tocas **Rechazar**.

## Archivos
- `server.js`: el servidor (guarda compras y fotos, protege el panel privado).
- `public/index.html`: la página pública. `public/admin.html`: el panel privado.
- `.env`: tu usuario, contraseña, banco y precios. **No se sube a GitHub.** Usa `.env.example` como modelo.
- `data/`: compras y fotos guardadas (se crea sola, no se sube a GitHub).

## Probar en tu computadora
```
npm install
cp .env.example .env     # y llena ADMIN_USUARIO y ADMIN_CLAVE
node server.js
```
Abre http://localhost:3000 (privado: http://localhost:3000/admin).

## Ponerla en internet
Necesita un hosting que corra Node.js y guarde archivos (disco permanente),
por ejemplo Railway con un volumen, Render con disco, o un VPS.
Configura las variables de `.env.example` en el hosting y apunta `CARPETA_DATOS` al disco permanente.
