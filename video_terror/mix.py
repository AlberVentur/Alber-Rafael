"""Diseño de sonido + mezcla de voces (10 s, 48 kHz estéreo)."""
import sys, numpy as np, soundfile as sf

D = sys.argv[1]
SR, DUR = 48000, 10.0
N = int(SR * DUR)
t = np.arange(N) / SR
rng = np.random.default_rng(7)
L = np.zeros(N); R = np.zeros(N)

def env(a, b, fi=0.05, fo=0.05):
    e = np.zeros(N); i0, i1 = int(a*SR), min(int(b*SR), N)
    seg = np.ones(i1-i0)
    nfi, nfo = int(fi*SR), int(fo*SR)
    seg[:nfi] *= np.linspace(0, 1, nfi); seg[len(seg)-nfo:] *= np.linspace(1, 0, nfo)
    e[i0:i1] = seg; return e

def lp(x, a):  # pasa-bajos simple de 1 polo
    from scipy.signal import lfilter
    return lfilter([1-a], [1, -a], x)

def bp(x, lo, hi):
    from scipy.signal import butter, sosfilt
    return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)

def add(sig, pan=0.0, at=0.0):
    i = int(at*SR); s = sig[:N-i]
    L[i:i+len(s)] += s * (1-pan) ; R[i:i+len(s)] += s * (1+pan)

# 1) Drone grave con batido (toda la pieza, corta en 9.4)
drone = (np.sin(2*np.pi*41*t) + 0.8*np.sin(2*np.pi*41.6*t) + 0.35*np.sin(2*np.pi*82.3*t)
         + 0.25*lp(rng.standard_normal(N), 0.995)*8)
add(drone * 0.11 * env(0, 9.42, 1.2, 0.02))

# 2) Tono de cuarto (escena 1) y estática de cámara (escena 2)
add(bp(rng.standard_normal(N), 200, 900) * 0.02 * env(0, 3.1, 0.3, 0.02))
hiss = bp(rng.standard_normal(N), 2500, 9000) * 0.035
hum = 0.02*np.sin(2*np.pi*60*t) + 0.01*np.sin(2*np.pi*180*t)
add((hiss + hum) * env(3.1, 9.42, 0.01, 0.01))

# 3) "Clic" de corte a cámara + golpe grave cuando aparece la figura
def boom(dur=1.8, f0=55, f1=28, amp=0.6):
    n = int(dur*SR); tt = np.arange(n)/SR
    f = f0 + (f1-f0)*tt/dur
    s = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt*2.2)
    s += lp(rng.standard_normal(n), 0.97) * np.exp(-tt*9) * 2.5
    return s * amp
def glitch(dur=0.25, amp=0.25):
    n = int(dur*SR); s = rng.standard_normal(n)
    s *= (np.sin(2*np.pi*35*np.arange(n)/SR) > 0)  # tartamudeo digital
    return bp(s, 800, 6000) * amp
add(glitch(0.12, 0.3), at=3.08)
add(boom(2.2, 60, 25, 0.75), at=4.9)
add(glitch(0.3, 0.22), -0.3, at=4.88)

# 4) Tensión creciente: cluster agudo desafinado con trémolo (6.4 → 9.4)
tt = t - 6.4
cl = sum(np.sin(2*np.pi*(f*(1 + 0.03*np.clip(tt, 0, 3)))*t + k) for k, f in enumerate([622, 659, 698, 1244]))
trem = 0.6 + 0.4*np.sin(2*np.pi*(6 + 3*np.clip(tt, 0, 3))*t)
rise = np.clip(tt/3.0, 0, 1)**2
add(cl * trem * rise * 0.03 * env(6.4, 9.42, 0.5, 0.01), 0.25)
add(cl * trem * rise * 0.03 * env(6.4, 9.42, 0.5, 0.01), -0.25)

# 5) Latidos (7.0 → 9.3, acelerando)
beat = 7.0; gap = 0.62
while beat < 9.3:
    for off, a in ((0, 0.55), (0.16, 0.35)):
        n = int(0.25*SR); tb = np.arange(n)/SR
        add(np.sin(2*np.pi*48*tb)*np.exp(-tb*22)*a, at=beat+off)
    beat += gap; gap *= 0.86

# 6) Golpe final (susto) + cola en negro
add(boom(0.9, 90, 30, 0.9), at=9.4)
add(glitch(0.18, 0.45), at=9.38)
n = int(0.6*SR); ts = np.arange(n)/SR
add(bp(rng.standard_normal(n), 300, 5000)*np.exp(-ts*7)*0.35, at=9.4)

# 7) Voces
narr, _ = sf.read(f"{D}/narr_fx.wav"); kid, _ = sf.read(f"{D}/kid_fx.wav")
add(narr * 0.85, at=0.40)
# susurro: voz + aire (ruido modulado por la envolvente de la propia voz)
envk = lp(np.abs(kid), 0.995) * 3
air = bp(rng.standard_normal(len(kid)), 1500, 7000) * envk * 0.5
add((kid * 0.75 + air) , -0.15, at=7.15)
add(kid * 0.18, 0.6, at=7.15 + 0.09)  # eco a la derecha, como si estuviera detrás

mix = np.stack([L, R], 1)
mix = np.tanh(mix * 1.4) / np.tanh(1.4)       # saturación suave
mix *= 0.95 / np.max(np.abs(mix))
sf.write(sys.argv[2], mix.astype(np.float32), SR)
print("ok", mix.shape)
