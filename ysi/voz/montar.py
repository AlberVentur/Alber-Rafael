"""Elige tomas, alinea cada palabra del guion y monta la narración de 598 s. Salidas: public/voz.flac, src/tiempos.json, salida/informe_voz.txt"""
import difflib, json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
R = Path(__file__).resolve().parent.parent; sys.path.insert(0, str(R / "voz"))
from voz import limites, norm, tono, transcribir
from episodio_tomas import A, BLOQUES, EP, P, SAL
FIN, INICIO = A.get("fin", 598.0), 0.15; DUR = int(FIN + 2)  # duración total del episodio
CIF = {"30": "treinta", "27": "veintisiete", "500": "quinientos", "100": "cien", "200": "doscientos", "300": "trescientos", "400": "cuatrocientos", "10": "diez", "1000": "mil", "1": "un", "2": "dos", "3": "tres", "4": "cuatro", "5": "cinco", "6": "seis", "9": "nueve", "12": "doce", "16": "dieciseis", "7": "siete", "40": "cuarenta", "41": "cuarentayun", "90": "noventa", "26": "veintiseis", "11": "once", "50": "cincuenta", "20": "veinte", "80": "ochenta", "8": "ocho"}
def lim(p): p = norm(p); return CIF.get(p, p)

def analizar(i, js, f):
    c = f.with_suffix(".json")
    if c.exists(): return json.loads(c.read_text())
    o, sr = sf.read(f); a, b = limites(o, sr); ws = transcribir(o, sr)
    guion = " ".join(P[j] for j in js).split(); g = [lim(x) for x in guion]; d = [lim(w["palabra"]) for w in ws]
    ti = [None] * len(g); fallos = []
    for op, a1, a2, b1, b2 in difflib.SequenceMatcher(None, g, d, autojunk=False).get_opcodes():
        if op == "equal" or (op == "replace" and a2 - a1 == b2 - b1):
            for k in range(a2 - a1): ti[a1 + k] = [ws[b1 + k]["inicio"], ws[b1 + k]["fin"]]
        if op != "equal":
            x, y = "".join(g[a1:a2]), "".join(d[b1:b2])
            if difflib.SequenceMatcher(None, x, y).ratio() < 0.72: fallos.append(f"{' '.join(guion[a1:a2])} -> {' '.join(w['palabra'] for w in ws[b1:b2])}")
    k = 0
    while k < len(g):  # rellena huecos entre palabras conocidas
        if ti[k] is None:
            m = k
            while m < len(g) and ti[m] is None: m += 1
            t0 = ti[k - 1][1] if k else a / sr; t1 = ti[m][0] if m < len(g) else b / sr
            for q in range(k, m): ti[q] = [t0 + (t1 - t0) * (q - k) / (m - k), t0 + (t1 - t0) * (q - k + 1) / (m - k)]
            k = m
        k += 1
    f0 = tono(o, sr); r = dict(ini=a / sr, fin=b / sr, fallos=fallos, ti=ti, f0=float(np.median(f0)), var=float(np.std(12 * np.log2(f0 / np.median(f0)))), ppm=len(g) / ((b - a) / sr) * 60, prob=float(np.mean([w["prob"] for w in ws])))
    c.write_text(json.dumps(r)); return r

def main():
    ref, sr0 = sf.read(R / "voz/referencia/ysi_voz.wav"); f_ref = np.median(tono(ref, sr0)); inf, sel = [], []
    for i, js in BLOQUES:
        op = []
        for f in sorted(SAL.glob(f"{i:02d}_*.wav")):
            r = analizar(i, js, f); nota = 6 * len(r["fallos"]) + abs(12 * np.log2(r["f0"] / f_ref)) * 1.2 + max(0, r["ppm"] - 185) / 10 + max(0, 150 - r["ppm"]) / 8 - r["var"] * .5 + 12 * (1 - r["prob"]); op.append((nota, f, r))
        n, f, r = min(op, key=lambda x: x[0]); sel.append((js, f, r)); inf.append(f"{i:02d} {f.name} {r['ppm']:.0f} ppm {r['f0']:.0f} Hz var {r['var']:.1f} {r['fallos'] or ''}")
    # Silencio entre bloques y párrafos según el momento de la historia
    peso = {0: 1, 2: 1.8, 7: 1.4, 10: 1.6, 13: 1.4, 16: 1.6, 18: 1.8, 20: 1.4, 26: 1.5, 35: 1.5, 36: 1.3, 40: 1.3} if not EP else {int(k): v for k, v in A["peso"].items()}
    trozos = []
    for js, f, r in sel:
        o, sr = sf.read(f); a = max(0, int((r["ini"] - .04) * sr)); b = min(len(o), int((r["fin"] + .12) * sr)); x = o[a:b].copy()
        m = int(.012 * sr); x[:m] *= np.linspace(0, 1, m); x[-m:] *= np.linspace(1, 0, m)
        v = x[np.abs(x) > .02]; x *= .11 / np.sqrt(np.mean(v ** 2)); 
        if not EP and js[0] == 14: x *= .72  # discusión nocturna, más bajo
        t = [[max(.04, p - a / sr), q - a / sr] for p, q in r["ti"]]; k = A.get("tempos", {}).get(str(js[0]), A.get("tempo", 1))  # tempo general o por bloque
        if k != 1:
            x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", "-af", f"atempo={k}", "-f", "f32le", "-"], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32).astype(float)
            t = [[p / k, q / k] for p, q in t]
        trozos.append([js, x, t])
    sr = 24000; voz = sum(len(x) for _, x, _ in trozos) / sr; pesos = [peso.get(js[-1], 1.0) for js, _, _ in trozos[:-1]]
    FIJA = {32: .40} if not EP else {int(k): v for k, v in A["fija"].items()}; libres = [k for k, (js, _, _) in enumerate(trozos[:-1]) if js[-1] not in FIJA]
    falta = FIN - INICIO - voz - .35 - sum(FIJA.values()); media = falta / len(libres); extra = 0
    # Si sobra tiempo, parte se reparte después de cada frase
    ends = [[k for k, w in enumerate(" ".join(P[j] for j in js).split()[:-1]) if re.search(r"[.?!…]»?[.,]?$", w)] for js, _, _ in trozos]
    nf = sum(map(len, ends))
    if media > 1.0: extra = min(.42, (falta - 1.0 * len(libres)) / nf)
    falta -= extra * nf
    if falta / len(libres) < .3: print("AVISO: la voz es demasiado larga", falta)
    S = sum(pesos[k] for k in libres); pista = np.zeros(int(DUR * sr)); pos = INICIO; palabras = []
    for k, (js, x, t) in enumerate(trozos):
        partes, corte, des, add = [], 0, [0.0] * len(t), 0.0
        if extra > .02:
            for e in ends[k]:
                c = int(sr * (t[e][1] + t[e + 1][0]) / 2); z = slice(max(0, c - int(.16 * sr)), c + int(.16 * sr)); n = int(.01 * sr); s = x[z]
                en = [np.mean(s[q:q + n] ** 2) for q in range(0, len(s) - n, n)]; q = int(np.argmin(en)); c = z.start + q * n + n // 2
                if en[q] > 4e-5: continue  # no hay silencio: no se toca
                partes += [x[corte:c], np.zeros(int(extra * sr))]; corte = c; add += int(extra * sr) / sr
                for w in range(e + 1, len(t)): des[w] = add
        y = np.concatenate(partes + [x[corte:]]); a = int(pos * sr); pista[a:a + len(y)] += y
        for w, (p, q), d in zip(" ".join(P[j] for j in js).split(), t, des): palabras.append(dict(palabra=w, inicio=round(pos + p + d, 3), fin=round(pos + q + d, 3)))
        pos += len(y) / sr
        if k < len(trozos) - 1: pos += FIJA.get(js[-1], falta * pesos[k] / S if k in libres else 0)
    C = R / "voz/cache" / f"episodio_bruto{EP}.wav"; sf.write(C, pista, sr); base = "highpass=f=70,equalizer=f=3200:t=q:w=1:g=1.5"
    med = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(C), "-af", base + ",ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    l = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", med)[-1])
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(C), "-af", f"{base},aresample=48000,volume={-16 - l}dB,alimiter=limit=0.8:level=false:latency=true", "-t", str(DUR), "-c:a", "flac", str(R / f"public/voz{EP and '_' + EP}.flac")], check=True)
    n = sr // 30; env = [float(np.sqrt(np.mean(pista[i * n:(i + 1) * n] ** 2))) for i in range(DUR * 30)]; mx = np.percentile([e for e in env if e > .01], 92)
    frases, k = [], 0
    for j, w in enumerate(palabras):
        if re.search(r"[.?!…]»?[.,]?$", w["palabra"]) or j == len(palabras) - 1: frases.append(dict(texto=" ".join(x["palabra"] for x in palabras[k:j + 1]), inicio=palabras[k]["inicio"], fin=w["fin"])); k = j + 1
    (R / f"src/tiempos{EP and '_' + EP}.json").write_text(json.dumps(dict(duracion=DUR, frases=frases, palabras=palabras, boca=[round(min(1, e / mx), 2) for e in env]), ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (R / f"salida/informe_voz{EP and '_' + EP}.txt").write_text("\n".join(inf), encoding="utf-8")
    print("\n".join(l for l in inf if "[" in l) or "sin diferencias"); print(f"voz {voz:.1f} s, pausa media {falta / len(libres):.2f} s, extra por frase {extra:.2f} s, última palabra {palabras[-1]['fin']:.2f} s, LUFS {l:.1f}")
main()
