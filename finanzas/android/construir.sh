#!/usr/bin/env bash
# Construye la APK sin Gradle. Necesita ANDROID_HOME (build-tools 35 y platform 35), LLAVE (.jks) y CLAVE.
# Firma siempre con la MISMA llave: si cambia, Android no deja actualizar encima y se perderían los datos.
set -euo pipefail
cd "$(dirname "$0")"; B=$ANDROID_HOME/build-tools/35.0.0; J=$ANDROID_HOME/platforms/android-35/android.jar; O=${SALIDA:-/tmp/cuadre-obra}; APK=${APK:-../cuadre.apk}
rm -rf "$O"; mkdir -p "$O/gen" "$O/cls"
"$B/aapt2" compile --dir res -o "$O/res.zip"
"$B/aapt2" link ${EXTRA:-} -o "$O/base.apk" -I "$J" --manifest AndroidManifest.xml --java "$O/gen" -A ../app "$O/res.zip"
javac -nowarn -source 8 -target 8 -bootclasspath "$J:$B/core-lambda-stubs.jar" -d "$O/cls" $(find src "$O/gen" -name '*.java') 2>&1 | { grep -v "warning\|Picked up" || :; }
"$B/d8" --release --min-api 26 --lib "$J" --output "$O" $(find "$O/cls" -name '*.class')
(cd "$O" && zip -qj base.apk classes.dex)
"$B/zipalign" -f -p 4 "$O/base.apk" "$O/lista.apk"
"$B/apksigner" sign --ks "$LLAVE" --ks-pass env:CLAVE --out "$APK" "$O/lista.apk"
rm -f "$APK.idsig"; "$B/apksigner" verify --print-certs "$APK" | head -2; ls -lh "$APK"
