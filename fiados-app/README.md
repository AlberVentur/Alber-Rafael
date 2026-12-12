# Fiados: cuaderno de deudas de clientes (Android)

Esta app es para tiendas y vendedores que fían. Sirve para anotar quién te debe, cuánto y desde cuándo, y para cobrar por WhatsApp con un toque. Funciona sin internet y los datos se guardan solo en el teléfono.

**Instalar:** copia `Fiados.apk` al celular, ábrelo y permite "instalar apps de origen desconocido".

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
- La interfaz completa está en `assets/index.html`. Puedes abrirla en el navegador para probarla.
- `MainActivity.java` solo abre el WebView y conecta WhatsApp, las llamadas y la opción de compartir.
- La primera vez que compilas, `build.sh` crea `fiados.keystore`, la llave con la que se firma la app. Esa llave no se sube al repositorio. Guárdala tú, porque las actualizaciones tienen que ir firmadas con la misma.
