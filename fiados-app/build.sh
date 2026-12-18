#!/usr/bin/env bash
# Compila la APK sin Android Studio. En Ubuntu/Debian:
#   sudo apt install -y openjdk-17-jdk aapt apksigner zipalign android-sdk-platform-23 dalvik-exchange
set -euo pipefail
cd "$(dirname "$0")"
SDK_JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
B=build; rm -rf $B; mkdir -p $B/gen $B/clases
echo "1/5 Recursos";  aapt package -f -m -J $B/gen -M AndroidManifest.xml -S res -I "$SDK_JAR"
echo "2/5 Java";      javac -source 8 -target 8 -nowarn -Xlint:-options -bootclasspath "$SDK_JAR" -d $B/clases $(find src $B/gen -name '*.java')
echo "3/5 DEX";       dalvik-exchange --dex --output=$B/classes.dex $B/clases
echo "4/5 APK";       aapt package -f -M AndroidManifest.xml -S res -A assets -I "$SDK_JAR" -F $B/sin_firmar.apk
(cd $B && aapt add sin_firmar.apk classes.dex >/dev/null)
zipalign -f 4 $B/sin_firmar.apk $B/alineada.apk
echo "5/5 Firma"
[ -f fiados.keystore ] || keytool -genkeypair -keystore fiados.keystore -alias fiados -keyalg RSA -keysize 2048 \
  -validity 10000 -storepass fiados123 -keypass fiados123 -dname "CN=Fiados" >/dev/null 2>&1
apksigner sign --ks fiados.keystore --ks-pass pass:fiados123 --out Fiados.apk $B/alineada.apk
apksigner verify Fiados.apk && echo "Listo: $(pwd)/Fiados.apk ($(du -h Fiados.apk | cut -f1))"
