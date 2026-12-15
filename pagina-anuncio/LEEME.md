# La Vitrina: página de un solo anuncio

- `index.html`: la página (no hace falta tocarla).
- `datos.js`: tu WhatsApp, banco, precios y el anuncio actual. **Solo editas este archivo.**
- `img/`: pon aquí el logo de cada negocio.

## Cuando alguien paga
1. Revisa en tu app de Banreservas que llegó el dinero.
2. En `datos.js`, mueve el `anuncioActual` anterior al principio de `historial`.
3. Pon el nuevo en `anuncioActual` con lo que pagó en `pagado` (el precio siguiente se calcula solo).
4. Guarda el logo en `img/` y pon su ruta en `imagen`.
