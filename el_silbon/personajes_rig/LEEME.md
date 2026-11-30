# Personajes con esqueleto (captura de movimiento)

Modelos y animaciones gratuitos de **Quaternius** (licencia CC0, uso libre incluso comercial):
- Universal Base Characters — cabezas y cuerpos con esqueleto
- Modular Character Outfits – Fantasy — ropa de campesino (recoloreada a llanero)
- Universal Animation Library — 43 animaciones de captura (caminar, hablar, idle, etc.)

Descarga (no se suben al repo por tamaño, ~400 MB):
```
./itchdl.sh universal-base-characters ubc
./itchdl.sh universal-animation-library ual
./itchdl.sh modular-character-outfits-fantasy outfits
```
`q_chars.js` carga personaje = ropa + cabeza del personaje base + pelo, todos con el mismo esqueleto,
reproduce cualquier clip por tiempo (render determinista) y añade un "morph" de mandíbula para sincronizar la boca.
