"""timing.py proyecto guion.txt frases.json whisper.json voz.wav
Escribe src/tiempos.js (S = inicio de cada frase listada en ST_ de cenas.js, WD = palabras del guion con tiempos),
assets/audio/transcript.json, ui.json (duracao), index.html (duraciones) y el tope CAP de cenas.js."""
import json, re, sys, unicodedata, difflib, subprocess, bisect
P, GUION, FRASES, WJ, VOZ = sys.argv[1:6]
def nw(t):
    t = unicodedata.normalize("NFD", t.lower()); t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.findall(r"[a-z0-9]+", t)
toks = [t for t in open(GUION).read().split() if nw(t)]
G, gtok = [], []
for i, t in enumerate(toks):
    for w in nw(t): G.append(w); gtok.append(i)
ww = []
for x in json.load(open(WJ))["words"]:
    for w in nw(x["text"]): ww.append((w, x["start"]))
sm = difflib.SequenceMatcher(None, [w for w, _ in ww], G, autojunk=False); new = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n): new[b + k] = ww[a + k][1]
print(f"palabras guion {len(G)} | whisper {len(ww)} | coinciden {len(new)}")
kn = sorted(new); tg = []
for k in range(len(G)):
    if k in new: tg.append(new[k]); continue
    i = bisect.bisect_left(kn, k); a = kn[i - 1] if i > 0 else None; b = kn[i] if i < len(kn) else None
    if a is None: tg.append(new[b]); continue
    if b is None: tg.append(new[a] + .2 * (k - a)); continue
    tg.append(new[a] + (new[b] - new[a]) * (k - a) / (b - a))
tg = [round(t, 2) for t in tg]
# inicio de cada frase (por tokens del guion)
fr = json.load(open(FRASES)); first = {}
for k, i in enumerate(gtok): first.setdefault(i, tg[k])
fst, ti = [], 0
for s in fr:
    n = len([t for t in s.split() if nw(t)]); fst.append(first[ti]); ti += n
assert ti == len(toks), (ti, len(toks))
cen = open(f"{P}/src/cenas.js").read()
ST = json.loads(re.search(r"const ST_ = (\[.*?\]);", cen).group(1))
S = [0.0] + [round(max(0, fst[s] - .12), 2) for s in ST[1:]]
D = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", VOZ], capture_output=True, text=True).stdout)
WD = [[G[k], tg[k]] for k in range(len(G))]
open(f"{P}/src/tiempos.js", "w").write("export const S = " + json.dumps(S) + ";\nconst WD = " + json.dumps(WD, ensure_ascii=False) + ";\nexport const FR = " + json.dumps([round(x, 2) for x in fst]) + ";\nexport const wt = (w, t0 = 0) => { for (const [a, s] of WD) if (s >= t0 && a === w) return s; return t0; };\n")
st = [first[i] for i in range(len(toks))]
words = [{"text": toks[i], "start": st[i], "end": round(min(st[i + 1] if i + 1 < len(toks) else D, st[i] + 1.2), 2)} for i in range(len(toks))]
json.dump({"words": words}, open(f"{P}/assets/audio/transcript.json", "w"), ensure_ascii=False)
tot = round(D + 1.8, 1); cap = round(D + 1.3, 1)
u = json.load(open(f"{P}/ui.json")); u["duracao"] = tot; json.dump(u, open(f"{P}/ui.json", "w"), ensure_ascii=False, indent=1)
h = open(f"{P}/index.html").read()
h = re.sub(r'(id="(?:root|film|ui)"[^>]*?data-duration=")[0-9.]+', lambda m: m.group(1) + str(tot), h)
h = re.sub(r'(<audio[^>]*?data-duration=")[0-9.]+', lambda m: m.group(1) + f"{D:.2f}", h)
open(f"{P}/index.html", "w").write(h)
cen = re.sub(r"const CAP_ = [0-9.]+;", f"const CAP_ = {cap};", cen); open(f"{P}/src/cenas.js", "w").write(cen)
print("voz", round(D, 2), "total", tot, "cap", cap, "escenas", len(S), "| S", S[:6], "...", S[-4:])
