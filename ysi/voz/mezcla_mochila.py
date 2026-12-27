"""Monta voz, diálogo y efectos del corto de la mochila; escribe public/corto_mochila.wav y src/tiempos_mochila.json"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
from voz import transcribir, norm, limites
R = Path(__file__).resolve().parent.parent; SR = 48000; DUR = 10
def ff(x, sr, filtro):
    sf.write("/tmp/_a.wav", x, sr); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/_a.wav", "-af", filtro + f",aresample={SR}", "/tmp/_b.wav"], check=True); return sf.read("/tmp/_b.wav")[0]
def bordes(x, m=.012): n = int(m * SR); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
def lufs(x):
    sf.write("/tmp/_l.wav", x, SR); return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", subprocess.run(["ffmpeg", "-hide_banner", "-i", "/tmp/_l.wav", "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr)[-1])
o, s = sf.read(R / "voz/cache/corto1/2.wav"); w = transcribir(o, s); q = {norm(x["palabra"]): x for x in w}
def corte(a, b):  # punto más silencioso entre dos palabras
    n = int(.02 * s); i = np.arange(int(a * s), int(b * s), n // 2); return int(i[np.argmin([np.sum(o[k:k + n] ** 2) for k in i])]) + n // 2
c1, c2 = corte(q["sonar"]["fin"] - .1, q["metes"]["inicio"] + .1), corte(q["reia"]["fin"] - .1, q["es"]["inicio"] + .1); ini, fin = limites(o, s)
def recorta(x): a, b = limites(x, s); return x[max(0, a - int(.02 * s)):b + int(.05 * s)]
A = bordes(ff(recorta(o[ini:c1]), s, "atempo=1.04")); B = bordes(ff(recorta(o[c1:c2]), s, "atempo=1.04")); C = bordes(ff(recorta(o[c2:fin]), s, f"asetrate={s}*1.16,aresample={s},atempo=0.95"))
v = np.zeros(DUR * SR); ta = .12; tb = ta + len(A) / SR + 1.1; tc = tb + len(B) / SR + .45
for t, x in ((ta, A), (tb, B), (tc, C)): k = int(t * SR); v[k:k + len(x)] += x[:len(v) - k]
W = transcribir(v, SR); print(" ".join(f"{x['palabra']}@{x['inicio']:.2f}" for x in W)); z = {norm(x["palabra"]): x for x in W}
suena = z["sonar"]["inicio"] + .02; tiempos = dict(dur=DUR, suena=suena, mano=z["mano"]["inicio"] - .22, contesta=z["contestas"]["inicio"] + .18, miras=z["miras"]["inicio"], dialogo=tc, fin=tc + len(C) / SR)
# la boca solo se mueve con el diálogo del chico
n = SR // 30; e = np.array([np.sqrt(np.mean(v[i:i + n] ** 2)) for i in range(0, len(v), n)]); m = e[int(tc * 30):int(tiempos["fin"] * 30)].max()
tiempos["boca"] = [round(float(min(1, (x / m) ** .7)), 2) if tc - .02 <= i / 30 < tiempos["fin"] - .03 else 0 for i, x in enumerate(e)]
(R / "src/tiempos_mochila.json").write_text(json.dumps({k: (round(float(x), 3) if k != "boca" else x) for k, x in tiempos.items()}))
v *= 10 ** ((-16.5 - lufs(v)) / 20); fx = np.zeros((len(v), 2))
def pon(nombre, t, g, pan=0, hasta=None):
    x, sr = sf.read(nombre if "/" in str(nombre) else R / f"public/efectos/{nombre}.wav"); x = x if x.ndim == 1 else x.mean(1)
    if sr != SR: x = ff(x, sr, "anull")
    if hasta: x = bordes(x[:int((hasta - t) * SR)], .03)
    k = int(max(0, t) * SR); x = x[:len(v) - k]; fx[k:k + len(x), 0] += x * g * (1 - max(0, pan)); fx[k:k + len(x), 1] += x * g * (1 + min(0, pan))
T = tiempos; cae = T["contesta"] + .05
for f, g, p in ((0, .22, -.5), (1, .14, .5), (2, .16, .3)):
    r = R / f"voz/cache/risas/{(sys.argv[1:] or ['0', '1', '2'])[f]}.wav"
    if r.exists():
        x, sr = sf.read(r); a, _ = limites(x, sr); sf.write(f"/tmp/_r{f}.wav", x[a:] / np.abs(x).max(), sr); pon(f"/tmp/_r{f}.wav", .02 + f * .13, g, p, T["suena"] + .12)
t = T["suena"]
while t < cae - .1: pon("timbre", t, .3, .15, min(cae, t + 1.0)); t += 1.05
pon("tela", T["mano"], .35, .1); pon("descuelga", T["contesta"], .6, .1); pon("tela", T["miras"] + .05, .2, .1); pon("zas", T["dialogo"] - .16, .22, 0); pon("tin", T["fin"] + .3, .2, .1)
x = np.stack([v, v], 1) + fx; x *= min(1, .84 / np.abs(x).max()); sf.write(R / "public/corto_mochila.wav", x, SR, subtype="PCM_16"); print({k: a for k, a in T.items() if k != "boca"}, round(lufs(x), 1), np.abs(x).max().round(2))
