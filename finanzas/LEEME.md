# Cuadre

App de Android para llevar ingresos, gastos y deudas, saber qué pagar en cada fecha y competir en una batalla de ahorro con un amigo.

- `app/`: la app (HTML, CSS y JS sin compilar). `calculo.js` tiene todas las cuentas; `red.js`, la batalla.
- `android/`: lo nativo (guardar archivos, avisos, compartir) y `construir.sh`, que genera `cuadre.apk`.
- **La llave de firma no está en este repositorio.** Sin la misma llave no se puede actualizar la app encima de la instalada.

Los datos se guardan solo en el teléfono. De la batalla se publican, cifrados con el código, el nombre, la foto y las jugadas en relés Nostr públicos (nos.lol, damus.io, primal.net).

Letra: Archivo, de Omnibus-Type (SIL Open Font License 1.1). Firmas: nostr-tools (dominio público) y noble-curves (MIT).
