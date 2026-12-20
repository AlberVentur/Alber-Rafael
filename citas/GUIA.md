# Sistema de citas: guía para ponerlo en marcha

Este sistema tiene dos páginas:

| Página | Quién la usa | Para qué |
|---|---|---|
| `admin.html` | El dueño del negocio | Entra con su usuario y contraseña, cambia días, horario, servicios, precios de niño y adulto y empleados, ve su agenda y copia su enlace |
| `index.html?n=nombre-del-negocio` | Los clientes | Escogen servicio, día y hora libre y reservan |

Un solo sistema sirve para **muchos negocios**: cada dueño crea su cuenta y recibe su propio enlace.

---

## Paso 1: crear el proyecto en Firebase (gratis, unos 10 minutos)

Mientras no hagas esto, el sistema funciona en **modo demostración**: todo se guarda solo en el navegador de quien lo usa y aparece un aviso amarillo arriba.

1. Entra a **console.firebase.google.com** con tu cuenta de Google.
2. Toca **"Crear un proyecto"**. Ponle un nombre, por ejemplo `mis-citas`. Google Analytics no hace falta, puedes desactivarlo.
3. **Activar el inicio de sesión:**
   - En el menú de la izquierda: **Compilación → Authentication → Comenzar**.
   - En "Proveedores de acceso" elige **Correo electrónico/contraseña**, actívalo y guarda.
4. **Crear la base de datos:**
   - Menú: **Compilación → Firestore Database → Crear base de datos**.
   - Elige la ubicación más cercana a tu país (por ejemplo `us-east1` para América).
   - Elige **"Comenzar en modo de producción"**.
5. **Poner las reglas de seguridad:**
   - En Firestore, abre la pestaña **Reglas**.
   - Borra lo que hay, pega todo el contenido del archivo `citas/firestore.rules` y toca **Publicar**.
6. **Copiar la configuración:**
   - Toca el engrane ⚙️ → **Configuración del proyecto**.
   - Abajo, en "Tus apps", toca el ícono **`</>`** (Web). Ponle un nombre y regístrala. No hace falta Firebase Hosting.
   - Te muestra un bloque `const firebaseConfig = { apiKey: ..., ... }`. Copia esos datos.
7. **Pegar la configuración:**
   - Abre `citas/config.js` y cambia `export const firebaseConfig = null;` por tus datos:

```js
export const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "mis-citas.firebaseapp.com",
  projectId: "mis-citas",
  storageBucket: "mis-citas.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123"
};
```

   Estos datos no son secretos: Firebase los usa en la página para saber a qué proyecto conectarse. La seguridad la dan las reglas del paso 5.

8. **Permitir tu dominio:** en **Authentication → Configuración → Dominios autorizados**, agrega `alberventur.github.io`.

## Paso 2: publicar las páginas

Las páginas se publican gratis con GitHub Pages desde este repositorio. Cuando la carpeta `citas` esté en la rama que publica GitHub Pages (normalmente `main`), quedan en:

- Panel del dueño: `https://alberventur.github.io/Alber-Rafael/citas/admin.html`
- Enlace de clientes: lo copia cada dueño desde su panel, en la pestaña **Mi enlace**.

## Paso 3: venderlo

1. Entra a `admin.html`, toca **"Crea tu negocio"** y crea la cuenta del cliente con él al lado. Él escoge su usuario y contraseña.
2. Configura con él los días, el horario, los servicios y los precios, y toca **Guardar cambios**.
3. En **Mi enlace**, compártele el enlace y el código QR para su local.

## Datos útiles

- **El plan gratis de Firebase** aguanta unas 20 000 citas nuevas al día y 50 000 lecturas al día. Es más que suficiente para decenas de negocios pequeños.
- **Contraseñas:** si el dueño se registró con una palabra en lugar de un correo, no puede recuperar la contraseña él solo. Tú puedes cambiársela desde Firebase → Authentication → Usuarios.
- **Si un cliente cancela por WhatsApp**, el dueño toca **Cancelar** en su agenda y esa hora queda libre otra vez.
- **Si se cambia "Citas cada" (el intervalo)** con citas ya reservadas, revisa la agenda de los días siguientes.
