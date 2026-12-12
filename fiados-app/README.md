# Fiados: cuaderno de deudas de clientes (Android)

Esta app es para tiendas y vendedores que fían. Sirve para anotar quién te debe, cuánto y desde cuándo, y para cobrar por WhatsApp con un toque. Funciona sin internet y los datos se guardan solo en el teléfono.

## Instalar

**Android:** copia `Fiados.apk` al celular, ábrelo y permite "instalar apps de origen desconocido".
(También funciona igual que en iPhone, desde Chrome: menú ⋮ → "Instalar app".)

**iPhone:** la carpeta `assets/` es una app web instalable (PWA).
1. Publica `assets/` en una página web con https. Por ejemplo, con GitHub Pages: une esta rama a `main` y la app queda en `https://<usuario>.github.io/<repo>/fiados-app/assets/`.
2. En el iPhone, abre ese enlace en **Safari**, toca **Compartir** y luego **"Agregar a inicio"**.
3. Aparece un ícono "Fiados" que abre la app a pantalla completa y funciona sin internet.

Para publicarla en la App Store hace falta una Mac con Xcode y una cuenta de Apple Developer (99 USD al año).

## Funciones
- Muestra el total por cobrar y cuántos clientes deben (y cuántos llevan más de 30 días sin pagar).
- Tiene buscador y filtros: Todos, Deben, +30 días, Al día.
- En cada cliente anotas lo que fió y lo que pagó, con una nota y botones rápidos (Todo, Mitad, $20…). Ahí ves su historial y puedes editar o borrar cualquier movimiento.
- El botón **Cobrar por WhatsApp** abre el chat con un mensaje de cobro que ya lleva el saldo (el mensaje se puede cambiar). También puedes llamar al cliente desde la app.
- En los ajustes eliges el nombre del negocio, la moneda, el código de país y el texto del mensaje, y haces la copia de seguridad (enviar y restaurar).

## Compilar
```bash
sudo apt install -y openjdk-17-jdk aapt apksigner zipalign android-sdk-platform-23 dalvik-exchange
./build.sh          # -> Fiados.apk
```
- La interfaz completa está en `assets/index.html` y es la misma para Android y iPhone (`manifest.json` y `sw.js` la hacen instalable y le permiten abrir sin internet). Puedes abrirla en el navegador para probarla.
- `MainActivity.java` solo abre el WebView y conecta WhatsApp, las llamadas y la opción de compartir.
- La primera vez que compilas, `build.sh` crea `fiados.keystore`, la llave con la que se firma la app. Esa llave no se sube al repositorio. Guárdala tú, porque las actualizaciones tienen que ir firmadas con la misma.

## Publicar en App Store y Google Play (GitHub Actions + Fastlane)

`movil/` es la app empaquetada con Capacitor: es la misma pantalla de `assets/index.html`, dentro de un proyecto nativo de iPhone (`movil/ios`) y otro de Android (`movil/android`). El flujo `.github/workflows/fiados.yml` compila los dos a la vez: iPhone en una Mac real de GitHub y Android en Ubuntu. Como el repositorio es público, no cuesta nada.

- **En cualquier rama:** comprueba que las dos versiones compilan y deja la APK de Android para descargar en *Actions → la ejecución → Artifacts*.
- **Al subir a `main`** (o con *Actions → Fiados iPhone y Android → Run workflow → publicar*): firma la app y la sube a TestFlight y a Google Play, siempre que estén los secretos.

### Lo que tienes que hacer una sola vez

**Apple (99 USD al año):**
1. Inscríbete en el Apple Developer Program.
2. En App Store Connect, crea la app: *Apps → ＋ → Nueva app*, con el bundle ID `com.cuadernofiados.app`.
3. En *Usuarios y acceso → Integraciones → App Store Connect API*, crea una llave con rol **Admin**. Descarga el archivo `.p8` y anota el *Key ID* y el *Issuer ID*.
4. Tu *Team ID* aparece en developer.apple.com → Membership.

**Google Play (25 USD, un solo pago):**
1. Crea la app en Play Console.
2. Crea la llave de firma en tu computadora:
   `keytool -genkeypair -keystore fiados-subida.jks -alias fiados -keyalg RSA -keysize 2048 -validity 10000`
   Guárdala bien: sin ella no se pueden publicar actualizaciones.
3. Ejecuta el flujo una vez y descarga `app-release.aab` desde Artifacts. La primera versión hay que subirla **a mano** en Play Console (*Pruebas internas*); Google lo exige.
4. En Google Cloud, crea una cuenta de servicio, descarga su JSON y dale acceso de "Lanzamientos" en Play Console (*Usuarios y permisos*).

**Secretos en GitHub** (*Settings → Secrets and variables → Actions → New repository secret*):

| Secreto | Qué poner |
|---|---|
| `ASC_KEY_ID` | El Key ID de la llave de App Store Connect |
| `ASC_ISSUER_ID` | El Issuer ID |
| `ASC_KEY_P8` | El contenido completo del archivo `.p8` (desde `-----BEGIN PRIVATE KEY-----`) |
| `APPLE_TEAM_ID` | Tu Team ID de Apple (10 caracteres) |
| `ANDROID_KEYSTORE` | La llave en base64: `base64 -w0 fiados-subida.jks` (en Mac: `base64 -i fiados-subida.jks`) |
| `ANDROID_KEYSTORE_PASSWORD` | La contraseña de esa llave |
| `PLAY_STORE_JSON` | El contenido del JSON de la cuenta de servicio |

En lugar de *Fastlane Match* (que pide otro repositorio privado para los certificados), aquí se usa la firma automática de Apple con la llave de la API, por eso no hay `MATCH_PASSWORD`. En Google Play, las versiones se suben como borrador a *Pruebas internas*; desde Play Console las pasas a producción.

### Actualizar la app
1. Cambia `assets/index.html`.
2. Sube los cambios a `main`.

El número de compilación sube solo. Para cambiar la versión visible, edita `APP_VERSION` en el flujo.
