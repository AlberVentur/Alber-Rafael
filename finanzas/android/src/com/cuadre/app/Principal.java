package com.cuadre.app;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.*;
import android.widget.FrameLayout;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

/** Muestra la app (archivos en assets) y le presta al código web lo que solo puede hacer Android. */
public class Principal extends Activity {
  static final String SITIO = "appassets.androidplatform.net";
  private static final int FOTO = 1, COPIA = 2;
  private WebView web;
  private FrameLayout raiz;
  private ValueCallback<Uri[]> espera;
  private String porExportar;
  private int arriba, abajo;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    raiz = new FrameLayout(this);
    raiz.setBackgroundColor(0xFFFFD21F);
    web = new WebView(this);
    web.setBackgroundColor(0xFFFFD21F);
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    raiz.addView(web, new FrameLayout.LayoutParams(-1, -1));
    setContentView(raiz);
    if (Build.VERSION.SDK_INT >= 28) {
      WindowManager.LayoutParams l = getWindow().getAttributes();
      l.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
      getWindow().setAttributes(l);
    }
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    web.addJavascriptInterface(new Puente(), "Cuadre");
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
        Uri u = r.getUrl();
        if (!SITIO.equals(u.getHost())) return null;
        String p = u.getPath() == null || u.getPath().equals("/") ? "index.html" : u.getPath().substring(1);
        Map<String, String> h = new HashMap<>();
        h.put("Cache-Control", "no-cache");
        try { return new WebResourceResponse(tipo(p), "utf-8", 200, "OK", h, getAssets().open(p)); }
        catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "No existe", h, new ByteArrayInputStream(new byte[0])); }
      }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        if (SITIO.equals(r.getUrl().getHost())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (Exception e) { /* nadie lo abre */ }
        return true;
      }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> c, FileChooserParams p) {
        if (espera != null) espera.onReceiveValue(null);
        espera = c;
        boolean foto = p.getAcceptTypes().length > 0 && p.getAcceptTypes()[0].startsWith("image");
        Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(foto ? "image/*" : "*/*");
        try { startActivityForResult(i, FOTO); } catch (Exception e) { espera = null; return false; }
        return true;
      }
    });
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false);
      getWindow().setStatusBarColor(Color.TRANSPARENT);
      raiz.setOnApplyWindowInsetsListener((v, w) -> {
        Insets x = w.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()), t = w.getInsets(WindowInsets.Type.ime());
        boolean teclado = t.bottom > x.bottom;
        raiz.setPadding(x.left, 0, x.right, teclado ? t.bottom : 0);
        float d = getResources().getDisplayMetrics().density;
        arriba = Math.round(x.top / d); abajo = teclado ? 0 : Math.round(x.bottom / d);
        recorte();
        return WindowInsets.CONSUMED;
      });
    }
    web.loadUrl("https://" + SITIO + "/index.html");
  }

  private void recorte() { web.evaluateJavascript("window.recorte&&recorte(" + arriba + "," + abajo + ")", null); }

  private static String tipo(String p) {
    return p.endsWith(".html") ? "text/html" : p.endsWith(".js") ? "text/javascript" : p.endsWith(".css") ? "text/css" : p.endsWith(".woff2") ? "font/woff2" : "application/octet-stream";
  }

  @Override public void onBackPressed() {
    web.evaluateJavascript("!!(window.atras&&atras())", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
  }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }
  @Override protected void onDestroy() { raiz.removeAllViews(); web.destroy(); super.onDestroy(); }

  @Override protected void onActivityResult(int q, int r, Intent d) {
    super.onActivityResult(q, r, d);
    Uri u = r == RESULT_OK && d != null ? d.getData() : null;
    if (q == FOTO && espera != null) { espera.onReceiveValue(u == null ? null : new Uri[]{u}); espera = null; }
    if (q == COPIA) {
      boolean ok = false;
      if (u != null && porExportar != null) try (OutputStream o = getContentResolver().openOutputStream(u, "wt")) { o.write(porExportar.getBytes(StandardCharsets.UTF_8)); ok = true; } catch (Exception e) { ok = false; }
      porExportar = null;
      web.evaluateJavascript("copiaLista(" + ok + ")", null);
    }
  }

  /** Métodos que llama app.js como window.Cuadre. */
  private class Puente {
    private File f(String n) { return new File(getFilesDir(), n); }

    @JavascriptInterface public synchronized boolean guardar(String t) {
      File nuevo = f("datos.tmp"), datos = f("datos.json"), copia = f("datos-antes.json");
      try (FileOutputStream o = new FileOutputStream(nuevo)) { o.write(t.getBytes(StandardCharsets.UTF_8)); o.getFD().sync(); } catch (IOException e) { return false; }
      // Una vez al día se conserva la versión anterior, por si algo saliera mal.
      if (datos.exists() && System.currentTimeMillis() - copia.lastModified() > 864e5) { copia.delete(); datos.renameTo(copia); copia.setLastModified(System.currentTimeMillis()); }
      return nuevo.renameTo(datos);
    }
    private String leer(String n) {
      File a = f(n);
      if (!a.exists()) return "";
      try (FileInputStream i = new FileInputStream(a)) {
        ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[16384]; int k;
        while ((k = i.read(b)) > 0) o.write(b, 0, k);
        return o.toString("UTF-8");
      } catch (IOException e) { return ""; }
    }
    @JavascriptInterface public synchronized String leer() { return leer("datos.json"); }
    @JavascriptInterface public synchronized String leerCopia() { return leer("datos-antes.json"); }
    @JavascriptInterface public void exportar(String nombre, String t) {
      runOnUiThread(() -> {
        porExportar = t;
        try { startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json").putExtra(Intent.EXTRA_TITLE, nombre), COPIA); }
        catch (Exception e) { web.evaluateJavascript("copiaLista(false)", null); }
      });
    }
    @JavascriptInterface public void compartir(String t) { runOnUiThread(() -> startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, t), null))); }
    @JavascriptInterface public void avisos(String lista, int hora) { Avisos.guardar(Principal.this, lista, hora); }
    @JavascriptInterface public void pedirAvisos() {
      if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 3));
    }
    @JavascriptInterface public void lista() { runOnUiThread(() -> recorte()); }
    @JavascriptInterface public void barra(boolean oscura) {
      runOnUiThread(() -> {
        raiz.setBackgroundColor(oscura ? 0xFF15130D : 0xFFFFD21F);
        if (Build.VERSION.SDK_INT >= 30) getWindow().getInsetsController().setSystemBarsAppearance(oscura ? 0 : WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS, WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS);
        else { getWindow().setStatusBarColor(oscura ? 0xFF15130D : 0xFFFFD21F); getWindow().getDecorView().setSystemUiVisibility(oscura ? 0 : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR); }
      });
    }
  }
}
