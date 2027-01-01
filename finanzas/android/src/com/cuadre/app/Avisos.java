package com.cuadre.app;

import android.app.*;
import android.content.*;
import java.text.SimpleDateFormat;
import java.util.*;
import org.json.*;

/** Una alarma al día: muestra los pagos que la app dejó anotados para esa fecha. */
public class Avisos extends BroadcastReceiver {
  private static final String TOCA = "com.cuadre.app.TOCA";

  static SharedPreferences pref(Context c) { return c.getSharedPreferences("avisos", 0); }

  static void guardar(Context c, String lista, int hora) { pref(c).edit().putString("lista", lista).putInt("hora", hora).apply(); programar(c); }

  static void programar(Context c) {
    Calendar k = Calendar.getInstance();
    k.set(Calendar.HOUR_OF_DAY, pref(c).getInt("hora", 9)); k.set(Calendar.MINUTE, 0); k.set(Calendar.SECOND, 0);
    if (k.getTimeInMillis() <= System.currentTimeMillis()) k.add(Calendar.DAY_OF_YEAR, 1);
    PendingIntent p = PendingIntent.getBroadcast(c, 0, new Intent(c, Avisos.class).setAction(TOCA), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    c.getSystemService(AlarmManager.class).setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, k.getTimeInMillis(), p);
  }

  @Override public void onReceive(Context c, Intent i) {
    if (TOCA.equals(i.getAction())) mostrar(c);
    programar(c);
  }

  private void mostrar(Context c) {
    NotificationManager n = c.getSystemService(NotificationManager.class);
    n.createNotificationChannel(new NotificationChannel("pagos", "Pagos por vencer", NotificationManager.IMPORTANCE_DEFAULT));
    String hoy = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
    PendingIntent abre = PendingIntent.getActivity(c, 0, new Intent(c, Principal.class), PendingIntent.FLAG_IMMUTABLE);
    try {
      JSONArray L = new JSONArray(pref(c).getString("lista", "[]"));
      for (int k = 0, num = 0; k < L.length() && num < 8; k++) {
        JSONObject o = L.getJSONObject(k);
        if (!hoy.equals(o.getString("fecha"))) continue;
        n.notify(100 + num++, new Notification.Builder(c, "pagos").setSmallIcon(R.drawable.aviso).setColor(0xFF15130D).setContentTitle(o.getString("titulo")).setContentText(o.getString("texto")).setContentIntent(abre).setAutoCancel(true).build());
      }
    } catch (JSONException e) { /* lista dañada: la app la vuelve a escribir al abrirse */ }
  }
}
