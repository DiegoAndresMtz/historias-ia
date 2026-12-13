"""Música + efectos procedurales, mezclados bajo la voz.
Uso: python3 engine/sfx.py stories/<historia> <parte>  -> build/p<parte>/mix.wav
"""
import sys, json, re, importlib.util
import numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, butter, sosfilt

STORY, PART = sys.argv[1].rstrip("/"), int(sys.argv[2])
spec = importlib.util.spec_from_file_location("guion", f"{STORY}/guion.py"); G = importlib.util.module_from_spec(spec); spec.loader.exec_module(G)
B = f"{STORY}/build/p{PART}"
SR = 44100
D = json.load(open(f"{B}/timeline.json")); TL = D["lines"]; END = D["END"]; N = int(END * SR)
IDX = {l["scene"]: i for i, l in enumerate(TL)}
rng = np.random.default_rng(PART * 11)
out = np.zeros(N); rev = np.zeros(N); mus = np.zeros(N)
def T(s): return np.arange(int(s * SR)) / SR
def put(buf, sig, t0, g=1.0):
    i = int(t0 * SR)
    if i >= N or i < 0: return
    j = min(N, i + len(sig)); buf[i:j] += sig[:j - i] * g
def add(sig, t0, g=1.0, r=0.25): put(out, sig, t0, g); put(rev, sig, t0, g * r)
def lp(x, f): return sosfilt(butter(2, f, btype="low", fs=SR, output="sos"), x)
def hp(x, f): return sosfilt(butter(2, f, btype="high", fs=SR, output="sos"), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], btype="band", fs=SR, output="sos"), x)
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def clean(x): return re.sub(r"[^\wáéíóúñü]", "", x.lower())
def S(sc): return TL[IDX[sc]]["start"]
def W(sc, tok):
    for x, a, b in TL[IDX[sc]]["words"]:
        if clean(x).startswith(clean(tok)): return a
    return S(sc)

# ---------- efectos ----------
def ping(f=1760, d=0.4): t = T(d); return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t)) * env(len(t), 0.002, 0.09)
def pop_(): t = T(0.12); return np.sin(2 * np.pi * (500 + 1500 * t / 0.12) * t) * env(len(t), 0.002, 0.03)
def whoosh(d=0.5): t = T(d); return bp(rng.normal(0, 1, len(t)), 500, 4000) * np.sin(np.pi * t / d) ** 2 * 0.5
def boom(d=2.5, f0=50):
    t = T(d); f = f0 * (1 + 1.5 * np.exp(-t * 8)); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env(len(t), 0.005, 0.7) + lp(rng.normal(0, 1, len(t)), 200) * env(len(t), 0.002, 0.25) * 0.8
def heart():
    t = T(0.7); s = np.zeros(len(t))
    for off, a in ((0, 1), (0.22, 0.7)):
        i = int(off * SR); tt = t[:len(t) - i]; s[i:] += a * np.sin(2 * np.pi * 50 * tt) * env(len(tt), 0.004, 0.07)
    return s
def riser(d, f0=200, f1=1200):
    t = T(d); f = f0 * (f1 / f0) ** (t / d); ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * 0.3 + np.sin(ph * 1.06) * 0.2) * (t / d) ** 2 + bp(rng.normal(0, 1, len(t)), 300, 6000) * (t / d) ** 2 * 0.2
def doorbell():
    return np.concatenate([ping(659, 0.55) * 1.2, ping(523, 0.9) * 1.2])
def scrape():
    t = T(0.9); n = bp(rng.normal(0, 1, len(t)), 200, 1500); m = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 23 * t))
    return n * m * np.sin(np.pi * t / 0.9) * 0.9
def paper():
    t = T(0.5); return hp(rng.normal(0, 1, len(t)), 2500) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 9 * t))) * np.sin(np.pi * t / 0.5) * 0.5
def steps():
    s = np.zeros(int(2.2 * SR))
    for k in range(4):
        i = int(k * 0.5 * SR); m = int(0.12 * SR); s[i:i + m] += lp(rng.normal(0, 1, m), 300) * env(m, 0.002, 0.03) * 2
    return s
def creak():
    t = T(1.4); f = 90 + 40 * np.sin(2 * np.pi * 0.7 * t) + 15 * rng.normal(0, 1, len(t)).cumsum() / SR * 30
    ph = 2 * np.pi * np.cumsum(np.abs(f)) / SR; s = np.sign(np.sin(ph)) * 0.3 + np.sin(ph * 3) * 0.2
    return bp(s, 200, 2500) * np.sin(np.pi * t / 1.4) * 0.8
def knock1():
    m = int(0.18 * SR); return lp(rng.normal(0, 1, m), 400) * env(m, 0.001, 0.035) * 2.5 + np.sin(2 * np.pi * 110 * T(0.18)) * env(m, 0.001, 0.05)
def knock3():
    s = np.zeros(int(2.4 * SR))
    for k in range(3): i = int(k * 0.75 * SR); kk = knock1(); s[i:i + len(kk)] += kk
    return s
def lock():
    a = hp(rng.normal(0, 1, int(0.05 * SR)), 1500) * env(int(0.05 * SR), 0.001, 0.01)
    s = np.zeros(int(0.3 * SR)); s[:len(a)] += a; s[int(0.12 * SR):int(0.12 * SR) + len(a)] += a * 1.4; return s
def whisper():
    t = T(1.6); return bp(rng.normal(0, 1, len(t)), 2000, 7000) * (0.5 + 0.5 * np.sin(2 * np.pi * 5 * t) ** 2) * np.sin(np.pi * t / 1.6) * 0.4
def lamento(d=3.2):
    """Gemido de mujer a lo lejos: voz que se quiebra, baja de tono y tiembla, con aire."""
    t = T(d); f = 640 * np.exp(-0.32 * t) + 25 * np.sin(2 * np.pi * 5.2 * t) * (t / d)
    ph = 2 * np.pi * np.cumsum(f) / SR
    v = np.sin(ph) + 0.5 * np.sin(2 * ph + 0.3) + 0.25 * np.sin(3 * ph) + 0.12 * np.sin(5 * ph)
    v = bp(v, 300, 3200) + bp(rng.normal(0, 1, len(t)), 900, 4000) * 0.25
    e = np.minimum(1, t / 0.35) * np.clip((d - t) / 1.2, 0, 1) * (0.75 + 0.25 * np.sin(2 * np.pi * 1.3 * t))
    return v * e * 0.5
def piar(f0=3100, f1=2000, n=3, gap=0.42, d=0.16, rasp=0.0):
    """Pío del Pollo Maligno: chirridos cortos que bajan de tono, con un eco desafinado (agudo = niño, grave = grande)."""
    s = np.zeros(int((gap * n + 0.6) * SR))
    for k in range(n):
        t = T(d); f = f0 * (f1 / f0) ** (t / d) * (1 - 0.04 * k)
        ph = 2 * np.pi * np.cumsum(f) / SR
        v = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.5 * np.sin(ph * 0.503)
        if rasp: v = v + rasp * np.sign(np.sin(ph)) * 0.6 + rasp * bp(rng.normal(0, 1, len(t)), 200, 1800) * 0.8
        v = v * np.sin(np.pi * t / d) ** 0.6
        i = int(k * gap * SR); s[i:i + len(v)] += v
        j = i + int(0.11 * SR); s[j:j + len(v)] += v * 0.35
    return s * 0.45
ESCALA = [523.3, 587.3, 659.3, 698.5, 784.0, 880.0, 987.8]   # do re mi fa sol la si
def silbido(lejos=False, n=7, nd=0.3):
    """El Silbón: silbido humano que sube la escala do-re-mi-fa-sol-la-si, con soplo, vibrato y un quiebre al final.
    lejos=True: apagado, con eco de sabana."""
    s = np.zeros(int((nd * n + 1.6) * SR))
    for k in range(n):
        d = nd * (1.6 if k == n - 1 else 1.0); t = T(d)
        f0 = ESCALA[k % 7] * (1.0 if not lejos else 0.995)
        f = f0 * (1 + 0.018 * np.sin(2 * np.pi * 6.2 * t)) * (1 - 0.03 * np.exp(-t / 0.03))
        if k == n - 1: f = f * (1 + 0.06 * (t / d) ** 2)       # el último se tuerce hacia arriba
        ph = 2 * np.pi * np.cumsum(f) / SR
        v = np.sin(ph) + 0.08 * np.sin(2 * ph) + bp(rng.normal(0, 1, len(t)), f0 * 0.8, min(f0 * 1.6, 9000)) * 0.35
        v = v * np.sin(np.pi * t / d) ** 0.5
        i = int(k * nd * SR); s[i:i + len(v)] += v
    if lejos:
        s = lp(s, 1800) * 0.55; e = np.zeros_like(s)
        for dl, g in ((0.18, 0.5), (0.41, 0.33), (0.7, 0.2)): j = int(dl * SR); e[j:] += s[:-j] * g
        s = s + e
    return s * 0.42
def huesos(n=7):
    """Huesos que caen del costal y se cuentan: golpes secos de hueso contra madera."""
    s = np.zeros(int(3.2 * SR)); tt = 0.0
    for k in range(n):
        m = int(0.07 * SR); t = T(0.07); f = rng.uniform(900, 1500)
        v = (np.sin(2 * np.pi * f * t) * 0.6 + bp(rng.normal(0, 1, m), 1200, 5000)) * env(m, 0.0005, 0.012)
        v += np.sin(2 * np.pi * rng.uniform(180, 260) * t) * env(m, 0.001, 0.03) * 0.6
        i = int(tt * SR); s[i:i + m] += v * rng.uniform(0.7, 1.0); tt += rng.uniform(0.32, 0.48)
    return s * 0.8
def ladrido(n=3):
    s = np.zeros(int(1.6 * SR))
    for k in range(n):
        d = 0.16; t = T(d); f = 520 * np.exp(-t * 4) + 200
        ph = 2 * np.pi * np.cumsum(f) / SR
        v = np.sign(np.sin(ph)) * 0.4 + np.sin(ph) + bp(rng.normal(0, 1, len(t)), 400, 2500) * 0.9
        v = bp(v, 250, 3000) * env(len(t), 0.004, 0.07)
        i = int(k * 0.3 * SR); s[i:i + len(v)] += v
    return s * 0.6
def aullido(d=2.8):
    t = T(d); f = 430 + 300 * np.sin(np.pi * t / d) ** 1.5 - 80 * (t / d) + 9 * np.sin(2 * np.pi * 5 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    v = np.sin(ph) + 0.45 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph) + bp(rng.normal(0, 1, len(t)), 500, 2000) * 0.12
    return v * np.minimum(1, t / 0.4) * np.clip((d - t) / 0.9, 0, 1) * 0.35
def latigo():
    w = whoosh(0.25) * 0.7; m = int(0.05 * SR)
    crack = hp(rng.normal(0, 1, m), 1500) * env(m, 0.0002, 0.006) * 2.2
    s = np.zeros(int(0.6 * SR)); s[:len(w)] += w; j = len(w) - int(0.02 * SR); s[j:j + m] += crack
    return s
def grito(d=1.6):
    """Alarido del espanto quemado: voz rasgada que baja de tono."""
    t = T(d); f = 820 * np.exp(-t * 0.9) + 140 + 30 * np.sin(2 * np.pi * 9 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    v = np.tanh(3 * (np.sin(ph) + 0.6 * np.sin(2.01 * ph) + 0.4 * np.sin(3.02 * ph))) + bp(rng.normal(0, 1, len(t)), 800, 4000) * 0.6
    return bp(v, 200, 5000) * np.minimum(1, t / 0.05) * np.clip((d - t) / 0.6, 0, 1) * 0.5
def growl(d=1.1):
    """Gruñido de zombi: ronquido grave y áspero que se quiebra."""
    t = T(d); f = 70 + 25 * np.sin(2 * np.pi * 3.3 * t) + 15 * np.sin(2 * np.pi * 11 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    v = np.tanh(4 * (np.sin(ph) + 0.6 * np.sin(2.03 * ph))) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 17 * t)))
    v = bp(v + bp(rng.normal(0, 1, len(t)), 200, 1800) * 0.9, 90, 2600)
    return v * np.minimum(1, t / 0.08) * np.clip((d - t) / 0.4, 0, 1) * 0.6
FX = {"growl": growl, "silbido_cerca": silbido, "silbido_lejos": lambda: silbido(True), "huesos": huesos, "ladrido": ladrido, "aullido": aullido,
      "latigo": latigo, "grito": grito, "piar": piar, "piar_grave": lambda: piar(520, 300, 3, 0.55, 0.32, 0.7), "whoosh": lambda: whoosh(0.9) * 1.6, "lamento": lamento, "creak": creak, "knock3": knock3, "lock": lock, "whisper": whisper, "pop": lambda: pop_(), "ping": lambda: ping(1568, 0.5), "boom": lambda: boom(2.8, 45), "boom_s": lambda: boom(1.6, 65) * 0.7,
      "heart": lambda: np.concatenate([heart(), heart()]), "doorbell": doorbell, "scrape": scrape, "paper": paper, "steps": steps,
      "riser_end": lambda: riser(1.2, 200, 900) * 0.6}

# ---------- sonidos grabados reales (Mixkit / CC0), descargados por engine/get_sfx.sh ----------
import os as _os
REAL_DIR = _os.environ.get("SFX_REAL", "/home/claude/assets/sfx_real")
_RC = {}
def real(name):
    if name not in _RC:
        sr0, x = wavfile.read(f"{REAL_DIR}/{name}.wav"); x = x.astype(float) / 32768
        if x.ndim > 1: x = x.mean(1)
        if sr0 != SR: x = np.interp(np.arange(int(len(x) * SR / sr0)) * sr0 / SR, np.arange(len(x)), x)
        _RC[name] = x / (np.abs(x).max() + 1e-9)
    return _RC[name]
def whine(d=1.6):
    """Chillido de perro (dos quejidos que suben y bajan, nasales y con aire). La cosa lo imita casi bien."""
    o = np.zeros(int(d * SR))
    for s, dd in ((0.0, 0.62), (0.75, 0.8)):
        t = T(dd); f = 820 + 380 * np.sin(np.pi * t / dd) ** 1.5 + 25 * np.sin(2 * np.pi * 6 * t)
        ph = 2 * np.pi * np.cumsum(f) / SR
        v = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)
        v = bp(v, 600, 3800) + bp(rng.normal(0, 1, len(t)), 1500, 5000) * 0.12
        v *= np.sin(np.pi * t / dd) ** 0.7
        f2 = f * 0.5 + 8 * np.sin(2 * np.pi * 2.1 * t); ph2 = 2 * np.pi * np.cumsum(f2) / SR    # debajo, algo grave imita el mismo quejido
        v += bp(np.tanh(2.5 * np.sin(ph2)), 150, 1400) * 0.45 * np.sin(np.pi * t / dd) ** 2
        put(o, v, s)
    o += np.concatenate([np.zeros(int(0.03 * SR)), o[:-int(0.03 * SR)]]) * 0.35                 # eco corto: suena «hueco»
    return o * 0.6
def scratch(n=6):
    """Uñas rascando madera."""
    o = np.zeros(int((n * 0.22 + 0.4) * SR))
    for i in range(n):
        m = int(rng.uniform(0.12, 0.2) * SR); s = bp(rng.normal(0, 1, m), 1800, 7000) * np.sin(np.pi * np.arange(m) / m) ** 2
        s *= 1 + 0.6 * np.sin(2 * np.pi * 90 * np.arange(m) / SR)
        put(o, s * 0.5, i * 0.22 + rng.uniform(0, 0.05))
    return o
def knock_real():
    """Tres golpes en una puerta de madera (golpe grabado + cuerpo grave)."""
    o = np.zeros(int(1.6 * SR)); k = real("cc0_impact-wood-light"); sub = real("knocking-sub-bass-2300")[:int(0.5 * SR)] * 0.5
    for i, s in enumerate((0.0, 0.38, 0.76)): put(o, lp(k, 2500) * (1 - 0.1 * i), s); put(o, sub, s)
    return o
def rooster():
    """Canto de gallo (quiquiriquí sintetizado, lejano)."""
    o = np.zeros(int(1.9 * SR))
    for s0, d, f0, f1 in ((0.0, 0.18, 520, 760), (0.2, 0.16, 760, 820), (0.38, 0.22, 820, 900), (0.62, 0.9, 900, 620)):
        t = T(d); f = f0 + (f1 - f0) * t / d + 30 * np.sin(2 * np.pi * 7 * t); ph = 2 * np.pi * np.cumsum(f) / SR
        v = np.tanh(2 * (np.sin(ph) + 0.6 * np.sin(2 * ph) + 0.4 * np.sin(3 * ph))) * np.sin(np.pi * t / d) ** 0.6
        put(o, bp(v, 400, 4200), s0)
    return o * 0.5
def phonebuzz():
    """Celular vibrando sobre madera."""
    t = T(1.2); v = np.sign(np.sin(2 * np.pi * 170 * t)) * (np.sin(2 * np.pi * 2.5 * t) > 0)
    return lp(v, 900) * 0.35
def alerta(d=3.0):
    """Tono de alerta de emergencia del celular (dos tonos juntos, 853 + 960 Hz, en pulsos largos y cortos)."""
    t = T(d); v = 0.5 * (np.sin(2 * np.pi * 853 * t) + np.sin(2 * np.pi * 960 * t))
    g = np.zeros(len(t))
    for a, b in ((0.0, 1.1), (1.35, 1.95), (2.2, 2.85)):
        ia, ib = int(a * SR), min(len(t), int(b * SR)); n = ib - ia
        g[ia:ib] = np.minimum(1, np.minimum(np.arange(n), np.arange(n)[::-1]) / (0.01 * SR))
    return np.tanh(1.6 * v * g) * 0.55
def monitor(n=3, gap=0.85):
    """Monitor de signos vitales de clínica: pitidos cortos a 1 kHz."""
    o = np.zeros(int((n * gap + 0.3) * SR)); t = T(0.14)
    b = (np.sin(2 * np.pi * 980 * t) + 0.25 * np.sin(2 * np.pi * 1960 * t)) * np.minimum(1, np.minimum(np.arange(len(t)), np.arange(len(t))[::-1]) / (0.006 * SR))
    for i in range(n): put(o, b * 0.45, i * gap)
    return o
def flatline(d=3.2):
    """Monitor en línea plana: un pitido largo y continuo."""
    t = T(d); v = np.sin(2 * np.pi * 980 * t) + 0.25 * np.sin(2 * np.pi * 1960 * t)
    return v * np.minimum(1, t / 0.01) * np.minimum(1, (d - t) / 0.4) * 0.4
def cascabel(d=1.1, n=9):
    """Cascabeles de duende navideño: golpecitos metálicos inarmónicos, irregulares."""
    out_ = np.zeros(int((d + 0.5) * SR))
    for i in range(n):
        t0 = (i / n) * d + rng.uniform(0, 0.06); m = int(0.35 * SR); tt = T(0.35)
        f = rng.uniform(2300, 3000); v = sum(a * np.sin(2 * np.pi * f * r * tt + rng.uniform(0, 6)) for r, a in ((1, 1), (1.47, 0.6), (2.09, 0.45), (2.76, 0.3)))
        v = v * env(m, 0.001, 0.07) * rng.uniform(0.5, 1.0) + hp(rng.normal(0, 1, m), 5000) * env(m, 0.0005, 0.01) * 0.3
        a0 = int(t0 * SR); out_[a0:a0 + m] += v[:len(out_) - a0]
    return out_ * 0.35
FX.update({"cascabel": cascabel})
FX.update({"whine": whine, "scratch": scratch, "knock": knock_real, "rooster": rooster, "buzz": phonebuzz, "alerta": alerta,
           "monitor": monitor, "flatline": flatline})

def salto(n=4, gap=0.46):
    """Un solo pie saltando sobre un techo de zinc (la Patasola): golpe sordo + lámina que vibra, siempre al mismo ritmo."""
    o = np.zeros(int((n * gap + 0.9) * SR))
    for i in range(n):
        m = int(0.7 * SR); tt = T(0.7)
        th = np.sin(2 * np.pi * (95 - 40 * tt) * tt) * env(m, 0.001, 0.07) * 1.2
        ring = sum(a * np.sin(2 * np.pi * f * tt + rng.uniform(0, 6)) for f, a in ((233, 0.7), (377, 0.5), (611, 0.35), (947, 0.22), (1433, 0.12)))
        ring = ring * env(m, 0.002, 0.16) * (1 + 0.3 * np.sin(2 * np.pi * 7 * tt))
        nz = bp(rng.normal(0, 1, m), 300, 3000) * env(m, 0.0008, 0.02) * 0.8
        put(o, (th + 0.55 * ring + nz) * (0.85 + 0.15 * rng.uniform()), i * gap + rng.uniform(0, 0.02))
    return o * 0.7
FX.update({"salto": salto, "salto2": lambda: salto(2), "salto8": lambda: salto(8, 0.3)})

# «Las reglas del Sombrerón» (10-dic): caballo, cadenas de los perros, cascos en la calle empedrada, campana de la iglesia, ronquido
def relincho(d=1.5):
    """Relincho de caballo: chillido nasal que sube y tiembla rápido (trino) y cae, con resoplido al final."""
    t = T(d); u = t / d
    f = 520 + 900 * np.sin(np.pi * np.clip(u * 1.3, 0, 1)) ** 0.7 - 300 * u + 120 * np.sin(2 * np.pi * 21 * t) * np.clip(u * 2, 0, 1)
    ph = 2 * np.pi * np.cumsum(f) / SR
    v = np.tanh(2.5 * (np.sin(ph) + 0.7 * np.sin(2 * ph) + 0.45 * np.sin(3 * ph) + 0.2 * np.sin(5 * ph)))
    v = bp(v + bp(rng.normal(0, 1, len(t)), 900, 4000) * 0.35, 300, 5000) * np.minimum(1, t / 0.04) * np.clip((d - t) / 0.5, 0, 1)
    m = int(0.45 * SR); sn = bp(rng.normal(0, 1, m), 200, 1500) * np.sin(np.pi * np.arange(m) / m) ** 2 * 0.8
    o = np.zeros(len(t) + m); o[:len(t)] += v * 0.55; o[len(t) - int(0.1 * SR):len(t) - int(0.1 * SR) + m] += sn
    return o
def cadenas(d=1.6, n=16):
    """Cadenas de hierro arrastradas sobre piedra: eslabones que chocan (metal inarmónico) + roce."""
    o = np.zeros(int((d + 0.4) * SR))
    for i in range(n):
        t0 = rng.uniform(0, d); m = int(0.18 * SR); tt = T(0.18); f = rng.uniform(1800, 3600)
        v = sum(a * np.sin(2 * np.pi * f * r * tt + rng.uniform(0, 6)) for r, a in ((1, 1), (1.53, 0.6), (2.31, 0.4))) * env(m, 0.0005, 0.03)
        v += hp(rng.normal(0, 1, m), 3000) * env(m, 0.0003, 0.006) * 0.8
        put(o, v * rng.uniform(0.4, 1.0), t0)
    m = int(d * SR); put(o, bp(rng.normal(0, 1, m), 1500, 6000) * (0.4 + 0.6 * np.abs(np.sin(np.arange(m) / SR * 9))) * np.sin(np.pi * np.arange(m) / m) * 0.22, 0)
    return o * 0.5
def cascos(n=6, gap=0.34):
    """Cascos de caballo en calle empedrada: tac-toc al paso."""
    o = np.zeros(int((n * gap + 0.4) * SR))
    for i in range(n):
        for k, dt in enumerate((0, 0.09)):
            m = int(0.09 * SR); tt = T(0.09); f = rng.uniform(700, 1000) if k == 0 else rng.uniform(500, 700)
            v = (np.sin(2 * np.pi * f * tt) * 0.7 + bp(rng.normal(0, 1, m), 800, 5000)) * env(m, 0.0005, 0.015)
            v += np.sin(2 * np.pi * 140 * tt) * env(m, 0.001, 0.03) * 0.6
            put(o, v * (0.9 - 0.25 * k), i * gap + dt + rng.uniform(0, 0.02))
    return o * 0.6
def campana(n=3, gap=1.25):
    """Campana de la iglesia dando la hora: parciales inarmónicos con cola larga."""
    o = np.zeros(int((n * gap + 3.5) * SR)); f0 = 196.0
    for i in range(n):
        tt = T(3.5); m = len(tt)
        v = sum(a * np.sin(2 * np.pi * f0 * r * tt) * np.exp(-tt / dd) for r, a, dd in ((0.5, 0.6, 2.8), (1, 1, 2.2), (1.19, 0.5, 1.6), (1.5, 0.45, 1.2), (2, 0.4, 0.9), (2.51, 0.3, 0.6), (3.01, 0.2, 0.4)))
        v = v * np.minimum(1, tt / 0.003) + hp(rng.normal(0, 1, m), 2000) * env(m, 0.0005, 0.01) * 0.4
        put(o, v, i * gap)
    return o * 0.3
def ronquido(n=2, gap=1.6):
    """Ronquido lejano de una persona mayor, apagado por la pared."""
    o = np.zeros(int((n * gap + 0.5) * SR))
    for i in range(n):
        d = 1.0; tt = T(d); f = 38 + 8 * np.sin(np.pi * tt / d)
        ph = 2 * np.pi * np.cumsum(f) / SR
        v = np.tanh(3 * np.sin(ph)) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 26 * tt))) + bp(rng.normal(0, 1, len(tt)), 150, 900) * 0.6
        v = lp(v, 700) * np.sin(np.pi * tt / d) ** 1.5
        put(o, v, i * gap)
    return o * 0.8
FX.update({"relincho": relincho, "cadenas": cadenas, "cascos": cascos, "campana": campana, "ronquido": ronquido})
def notif():
    """Notificación de video nuevo en el celular (dos notas que suben, cortas y limpias)."""
    o = np.zeros(int(0.5 * SR))
    for i, f in enumerate((1175, 1760)):
        t = T(0.18); put(o, (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * env(len(t), 0.003, 0.06), i * 0.11)
    return o * 0.7
def rec():
    """La cámara empieza a grabar sola: bip agudo + clic del obturador."""
    o = np.zeros(int(0.6 * SR)); t = T(0.22)
    put(o, np.sin(2 * np.pi * 2093 * t) * env(len(t), 0.002, 0.08) * 0.6, 0.0)
    m = int(0.05 * SR); put(o, hp(rng.normal(0, 1, m), 1500) * env(m, 0.0005, 0.01) * 0.9, 0.25)
    put(o, hp(rng.normal(0, 1, m), 1500) * env(m, 0.0005, 0.008) * 0.6, 0.33)
    return o
FX.update({"notif": notif, "rec": rec})
# 13-dic: espacio / océano / novena
def burbujas(d=1.4, n=22):
    """Saliva hirviendo: burbujitas húmedas que revientan (tonos cortos que suben, al azar)."""
    o = np.zeros(int(d * SR))
    for k in range(n):
        f = rng.uniform(500, 1400); dd = rng.uniform(0.03, 0.07); tt = T(dd)
        put(o, np.sin(2 * np.pi * (f + 2200 * tt / dd) * tt) * env(len(tt), 0.002, dd / 3) * rng.uniform(0.3, 0.8), rng.uniform(0, d - 0.08))
    return o
def sonar(d=2.6):
    """Ping de sonar submarino: tono limpio con eco largo que se apaga."""
    tt = T(d); o = np.sin(2 * np.pi * 1180 * tt) * env(len(tt), 0.004, 0.35) * 0.8
    for k, g in ((0.55, 0.35), (1.1, 0.16), (1.65, 0.07)): put(o, lp(o[:int(0.9 * SR)], 2500) * g, k)
    return o
def maracas(n=8, gap=0.24):
    """Maracas de novena: chasquidos de semillas (ruido agudo corto), doble golpe."""
    o = np.zeros(int((n * gap + 0.3) * SR)); m = int(0.07 * SR)
    for k in range(n):
        g = 1.0 if k % 2 == 0 else 0.6
        put(o, bp(rng.normal(0, 1, m), 3500, 9000) * env(m, 0.004, 0.025) * g, k * gap)
        put(o, bp(rng.normal(0, 1, m), 3500, 9000) * env(m, 0.004, 0.02) * g * 0.5, k * gap + 0.06)
    return o
def pandereta(n=6, gap=0.36):
    """Pandereta: golpe de cuero + sonajas metálicas inarmónicas."""
    o = np.zeros(int((n * gap + 0.5) * SR)); tt = T(0.35)
    for k in range(n):
        jing = sum(np.sin(2 * np.pi * f * tt) for f in (5200, 6830, 7710, 9150)) * env(len(tt), 0.002, 0.09) * 0.25
        skin = np.sin(2 * np.pi * (180 + 80 * np.exp(-tt * 40)) * tt) * env(len(tt), 0.001, 0.05)
        put(o, jing + skin * 0.6, k * gap)
    return o
def mecedora(n=3, gap=1.1):
    """Mecedora de madera: crujido que va y viene."""
    o = np.zeros(int((n * gap + 0.8) * SR))
    for k in range(n):
        tt = T(0.55); f = 260 + 120 * np.sin(np.pi * tt / 0.55) * (1 if k % 2 else -0.6)
        c = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR * 0.5)) * 0.3 * np.sin(np.pi * tt / 0.55) ** 2
        put(o, bp(c + rng.normal(0, 0.15, len(tt)), 300, 2500) * 0.9, k * gap)
    return o
def soplo(d=0.9):
    """Las velas se apagan de un soplo: aire que pasa + flama que chasquea."""
    tt = T(d); o = bp(rng.normal(0, 1, len(tt)), 200, 2200) * np.sin(np.pi * tt / d) ** 3 * 0.9
    m = int(0.04 * SR); put(o, hp(rng.normal(0, 1, m), 2500) * env(m, 0.001, 0.01) * 0.5, d * 0.55)
    return o
FX.update({"burbujas": burbujas, "sonar": sonar, "maracas": maracas, "pandereta": pandereta, "mecedora": mecedora, "soplo": soplo})

hits = []
for sc, lst in getattr(G, "CUES", {}).items():
    if sc not in IDX: continue
    for tok, kind, g in lst:
        tw = W(sc, tok)
        if kind.startswith("r:"):
            add(real(kind[2:]), tw - 0.05, g * 0.8, 0.25)
            if g >= 0.95: hits.append(tw)
            continue
        if kind == "riser_end": add(FX[kind](), tw - 1.2, g, 0.4)
        else: add(FX[kind](), tw - (0.05 if kind.startswith("boom") else 0.1), g, 0.4 if kind.startswith("boom") else 0.2)
        if kind == "boom" and g >= 0.9: hits.append(tw)
# ruleta de leyendas: un clic cada vez que el puntero cruza una porción
if getattr(G, "RULETA", None) and G.RULETA["scene"] in IDX:
    import os as _os; sys.path.insert(0, _os.path.dirname(_os.path.abspath(__file__)))
    import leyendas
    R_ = G.RULETA; t0 = S(R_["scene"]) - 0.35 + R_["start"] if IDX[R_["scene"]] else R_["start"]
    m = int(0.03 * SR); clk = hp(rng.normal(0, 1, m), 2000) * env(m, 0.0005, 0.006) * 1.2 + np.sin(2 * np.pi * 1800 * T(0.03)) * env(m, 0.0005, 0.01) * 0.6
    for tk in leyendas.ticks(R_["dur"], R_["target"]): add(clk, t0 + tk, 0.55, 0.05)
    add(riser(R_["dur"], 120, 700) * 0.5, t0, 0.5, 0.3)
# golpe inicial (gancho) + transiciones suaves entre escenas
if getattr(G, "STYLE", "") == "3d": add(real("terror-sweep-of-darkness-2630"), 0.0, 0.5, 0.3)
else: add(boom(2.2, 55) * 0.8, 0.0, 0.9, 0.5); add(whoosh(0.4), 0.0, 0.4)
for l in TL[1:]: add(whoosh(0.35), l["start"] - 0.3, 0.18, 0.1)
for x, a, b in TL[-1]["words"]:
    if clean(x) in ("a", "b"): add(pop_(), a - 0.15, 0.6); add(ping(1320 if clean(x) == "a" else 1568, 0.4), a - 0.1, 0.4)

# ---------- música por tramos ----------
t = np.arange(N) / SR
def piano(f, d=1.6):
    tt = T(d); return (np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(4 * np.pi * f * tt) * np.exp(-tt * 3) + 0.2 * np.sin(6 * np.pi * f * tt) * np.exp(-tt * 5)) * env(len(tt), 0.005, 0.6)
SAD = [(220.0, 261.6, 329.6), (174.6, 220.0, 261.6), (261.6, 329.6, 392.0), (196.0, 246.9, 293.7)]
WARM = [(261.6, 329.6, 392.0), (196.0, 246.9, 293.7), (220.0, 261.6, 329.6), (174.6, 220.0, 261.6)]
secs = getattr(G, "MUSIC", {}).get(PART, [(TL[0]["scene"], "tense")])
bounds = [(S(sc) - 0.3 if i else 0.0, kind) for i, (sc, kind) in enumerate(secs)] + [(END, None)]
drone = (np.sin(2 * np.pi * 55 * t) + 0.7 * np.sin(2 * np.pi * 58.3 * t) + 0.3 * np.sin(2 * np.pi * 110.6 * t)) + lp(rng.normal(0, 1, N), 250) * 0.5
trem = (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 443 * t)) * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * t)) * 0.25
for (a, kind), (b, _) in zip(bounds, bounds[1:]):
    ia, ib = int(a * SR), int(b * SR); fade = np.ones(ib - ia); fl = min(int(0.6 * SR), len(fade) // 3)
    fade[:fl] = np.linspace(0, 1, fl); fade[-fl:] = np.linspace(1, 0, fl)
    if kind and kind.startswith("amb:"):   # capas de ambiente grabado, en bucle
        for j, nm in enumerate(kind[4:].split("+")):
            x = real(nm); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * (0.11 if getattr(G, 'STYLE', '') == '3d' else 0.09) * (1 if j == 0 else 0.6)
            reps = int(np.ceil((ib - ia) / len(x))) + 1; seg = np.tile(x, reps)[:ib - ia]
            mus[ia:ib] += seg * fade
        continue
    if kind in ("beat", "beat2"):   # pulso de curiosidad (formatos de preguntas y datos): bombo, caja, hi-hat y bajo en menor
        bpm = 112 if kind == "beat" else 96; bt = a; i = 0; sp = 60 / bpm / 2; seg = np.zeros(N)
        BASS = [55.0, 55.0, 65.4, 49.0] if kind == "beat" else [46.25, 46.25, 55.0, 41.2]
        while bt < b - 0.2:
            if i % 2 == 0:
                tt = T(0.28); put(seg, np.sin(2 * np.pi * (48 + 90 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9) * 0.9, bt)
                f0 = BASS[(i // 8) % 4]; tt = T(sp * 1.9); put(seg, np.tanh(2 * np.sin(2 * np.pi * f0 * tt)) * np.exp(-tt * 2.5) * 0.35, bt)
            if i % 4 == 2: put(seg, bp(rng.normal(0, 1, int(0.16 * SR)), 900, 5000) * np.exp(-T(0.16) * 22) * 0.45, bt)
            put(seg, bp(rng.normal(0, 1, int(0.05 * SR)), 6000, 11000) * np.exp(-T(0.05) * 60) * (0.22 if i % 2 else 0.12), bt)
            bt += sp; i += 1
        seg[ia:ib] *= fade; seg[:ia] = 0; seg[ib:] = 0; mus += seg * 0.16
        continue
    if kind == "cajita":   # caja de música navideña que se va desafinando (melodía original en menor, notas de celesta)
        MEL = [659.3, 587.3, 523.3, 493.9, 523.3, 440.0, 0, 440.0, 523.3, 659.3, 587.3, 523.3, 493.9, 0, 0, 0]
        bt = a; i = 0; seg = np.zeros(N); sp = 0.36
        while bt < b - 0.4:
            f = MEL[i % len(MEL)]
            if f:
                det = 1 - 0.012 * ((bt - a) / max(1.0, b - a)) * (1 + np.sin(i))        # se desafina poco a poco
                tt = T(1.2); x = (np.sin(2 * np.pi * f * det * tt) + 0.3 * np.sin(2 * np.pi * f * 4.07 * tt) * np.exp(-tt * 8)) * env(len(tt), 0.001, 0.35)
                put(seg, x, bt)
            bt += sp * (1 + 0.04 * np.sin(i * 1.7)); i += 1
        seg[ia:ib] *= fade; seg[:ia] = 0; seg[ib:] = 0; mus += seg * 0.13
        continue
    if kind in ("dark", "tense"):
        mus[ia:ib] += drone[ia:ib] * (0.09 if kind == "dark" else 0.07) * fade
    if kind == "tense":
        mus[ia:ib] += trem[ia:ib] * 0.05 * fade
        k = a + 0.5
        while k < b - 0.8:
            put(mus, heart() * 0.35, k); k += 0.85
    if kind in ("piano", "warm"):
        prog = SAD if kind == "piano" else WARM; beat = 60 / (70 if kind == "piano" else 80); bt = a; i = 0
        seg = np.zeros(N)
        while bt < b - 0.3:
            ch = prog[(i // 4) % 4]; put(seg, piano(ch[[0, 1, 2, 1][i % 4]] * 2, 1.4), bt, 0.16)
            if i % 4 == 0: put(seg, piano(ch[0] / 2, 3.0), bt, 0.14)
            bt += beat; i += 1
        seg[ia:ib] *= fade; seg[:ia] = 0; seg[ib:] = 0; mus += seg
        if kind == "piano": mus[ia:ib] += drone[ia:ib] * 0.025 * fade
mix_rev = rev + mus * 0.5
dip = np.ones(N)
for h in hits:
    a, b = int((h - 0.5) * SR), int(h * SR)
    if a > 0: dip[a:b] = np.minimum(dip[a:b], np.linspace(1, 0.1, b - a))
for sc, tok, sec in getattr(G, "SILENCE", {}).get(PART, []):   # silencio total del ambiente antes del susto
    if sc in IDX:
        tw = W(sc, tok); a, b = int((tw - sec) * SR), int((tw - 0.04) * SR); f = int(0.25 * SR)
        dip[a:b] = np.minimum(dip[a:b], 0.04); dip[a - f:a] = np.minimum(dip[a - f:a], np.linspace(1, 0.04, f))
ir_t = np.arange(int(2.4 * SR)) / SR; ir = rng.normal(0, 1, len(ir_t)) * np.exp(-ir_t * 2.8); ir = lp(ir, 5000); ir /= np.abs(ir).sum() / 40
bed = (out + mus) * dip + fftconvolve(mix_rev * dip, ir)[:N] * 0.3
sr, v = wavfile.read(f"{B}/voz.wav"); v = v.astype(float) / 32768; v = np.pad(v, (0, max(0, N - len(v))))[:N]
ve = np.convolve(np.abs(v), np.ones(4410) / 4410, mode="same"); ve /= ve.max()
if getattr(G, "STYLE", "") == "3d":   # 3D: efectos y ambiente más presentes (Diego: «no da casi miedo»); los golpes se comprimen para que no tapen todo
    bed *= 1 - 0.6 * np.clip(ve * 3, 0, 1)
    pk = np.percentile(np.abs(bed), 99.7); bed = np.tanh(bed / (pk + 1e-9) * 0.9) * 0.8
    final = v * 0.92 + bed * 0.85
else:
    bed *= 1 - 0.5 * np.clip(ve * 3, 0, 1)
    bed /= np.abs(bed).max() / 0.55
    final = v + bed * 0.8
final /= np.abs(final).max() / 0.95
wavfile.write(f"{B}/mix.wav", SR, (final * 32767).astype(np.int16)); print(PART, "mix ok")
