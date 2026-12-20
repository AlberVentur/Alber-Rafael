# Estudio de voz: guía

Un sistema privado para crear voces realistas para videos:

- **Para entrar hace falta usuario y clave.** Solo tú, como dueño, creas los usuarios.
- **Tu panel de Usuarios:** creas usuario y clave (o la generas), pones una fecha de vencimiento si cobras por mes, y le mandas el acceso al cliente por WhatsApp. Puedes **suspender**, **renovar 30 días** o **eliminar** a cualquiera.
- **Estudio:** 21 voces de hombre y de mujer en español, inglés, portugués, francés, italiano y alemán, con buscador por idioma, género, país o nombre. Escribes el guion, ajustas velocidad, expresión y pausas, y descargas el audio en WAV para tu editor de video.

## ¿Por qué es gratis y sin límite?

Las voces son modelos de código abierto (**Piper**). El audio se genera **en el teléfono o la computadora de quien lo usa**, no en un servidor pagado. Por eso no hay créditos ni límite.

- La **primera vez** que alguien usa una voz, se descarga (de 28 a 114 MB) y queda guardada en su navegador. Después carga al momento.
- En computadora, un minuto de audio tarda unos segundos. En teléfonos viejos puede tardar más.
- Funciona en Chrome, Edge, Safari y Firefox actualizados.

## Sobre la calidad

Las voces suenan naturales y sin cortes entre frases, pero **no llegan al nivel de servicios pagados** como ElevenLabs: a veces la entonación es plana o pronuncian raro algunas palabras. Consejos:

- Escribe los números en letras ("dos mil veinticinco").
- Usa comas y puntos donde quieres que respire.
- Deja una línea en blanco entre párrafos para una pausa larga.
- Baja la velocidad a 0.9× para narraciones.

## Licencias de las voces

Solo se incluyeron voces que **se pueden usar en videos comerciales**. Algunas (Sara, Sergio, Alba, Oliver, Siwis) son **CC-BY**: piden mencionar al autor, por ejemplo en la descripción del video ("Voz: Piper / nombre del dataset"). El botón ⓘ de cada voz abre su licencia.

La voz **"Claude"** (español de México) está marcada como "por confirmar": por su tono no se puede saber si es de hombre o de mujer. Escúchala y corrige el género en `voces/catalogo.js`.

## Ponerlo en marcha de verdad (con Firebase, gratis)

Sin Firebase funciona en **modo demostración**: los usuarios y claves solo existen en el navegador donde se crearon. Para que tus clientes entren desde sus teléfonos:

1. Entra a **console.firebase.google.com** y crea un proyecto (puede ser el mismo del sistema de citas o uno nuevo).
2. **Authentication → Comenzar →** activa **Correo electrónico/contraseña**.
3. **Firestore Database → Crear base de datos →** modo de producción.
4. En **Firestore → Reglas**, pega todo el archivo `voces/firestore.rules` y toca **Publicar**.
   - Si usas el mismo proyecto que el sistema de citas, junta las dos reglas en un solo archivo. Pídemelo y te lo preparo.
5. **Configuración del proyecto → Tus apps → `</>` Web**, copia la configuración y pégala en `voces/config.js`.
6. **Authentication → Configuración → Dominios autorizados**, agrega `alberventur.github.io`.
7. **Muy importante:** apenas quede en línea, entra tú primero y **crea tu usuario de dueño**. El primero que entra queda como dueño para siempre.

### Detalles de seguridad

- Las claves las guarda Firebase de forma segura; ni tú puedes verlas después de crearlas. Si un cliente olvida la suya, elimínalo y créale otro usuario.
- Al **eliminar** un usuario, pierde el acceso al instante (aunque esté dentro, no podrá generar más). Su cuenta queda inactiva en Firebase → Authentication; puedes borrarla ahí si quieres.
- La clave protege la página. Como las voces son de código abierto, alguien con conocimientos técnicos podría usar Piper por su cuenta, igual que cualquiera.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La página: entrada, estudio y panel de usuarios |
| `acceso.js` | Usuarios, claves y permisos (Firebase o demostración) |
| `catalogo.js` | Lista de voces: aquí se agregan o quitan voces |
| `motor/` | Motor de voz: ONNX Runtime (MIT), Piper phonemize con eSpeak NG (GPL-3) |
| `firestore.rules` | Reglas de seguridad para Firebase |
