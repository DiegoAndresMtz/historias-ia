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
    if tok.startswith("@"): return float(tok[1:])      # tiempo absoluto en segundos (para sincronizar con la animación)
    if tok.startswith("+"): return S(sc) + float(tok[1:])   # segundos desde que empieza la escena (sobrevive a cambios del guion)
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

# 17-dic: hormigas / zombis reales / calendario de adviento
def patitas(d=1.6, n=60):
    """Muchas patas chiquitas caminando: tics secos y agudos al azar, en montón."""
    o = np.zeros(int(d * SR)); m = int(0.012 * SR)
    for k in range(n): put(o, bp(rng.normal(0, 1, m), 2200, 8000) * env(m, 0.0005, 0.003) * rng.uniform(0.25, 0.8), rng.uniform(0, d - 0.03))
    return o * np.minimum(1, np.minimum(np.arange(len(o)) / (0.15 * SR), (len(o) - np.arange(len(o))) / (0.2 * SR)))
def crujido(n=3, gap=0.17):
    """Morder algo tostado: estallidos cortos de ruido con grano."""
    o = np.zeros(int((n * gap + 0.25) * SR))
    for k in range(n):
        for j in range(9):
            m = int(0.02 * SR); put(o, bp(rng.normal(0, 1, m), 900, 7000) * env(m, 0.0005, 0.005) * rng.uniform(0.4, 1), k * gap + rng.uniform(0, 0.07))
    return o
def viscoso(n=3, gap=0.8):
    """Latido húmedo (los ojos del caracol): bulto grave blando + burbuja pegajosa."""
    o = np.zeros(int((n * gap + 0.4) * SR))
    for k in range(n):
        tt = T(0.22); put(o, np.sin(2 * np.pi * (90 + 60 * np.exp(-tt * 18)) * tt) * env(len(tt), 0.01, 0.07) * 0.9, k * gap)
        tt = T(0.16); f = 320 + 900 * (tt / 0.16) ** 2
        put(o, bp(np.sin(2 * np.pi * np.cumsum(f) / SR) + rng.normal(0, 0.5, len(tt)), 250, 2600) * np.sin(np.pi * tt / 0.16) ** 2 * 0.7, k * gap + 0.05)
    return o
def avispa(d=1.5):
    """Avispa que llega volando: zumbido de alas (~190 Hz con armónicos) que se acerca y frena."""
    tt = T(d); f = 190 + 25 * np.sin(2 * np.pi * 3.1 * tt) + 30 * (1 - tt / d); ph = 2 * np.pi * np.cumsum(f) / SR
    v = sum(np.sin(k * ph) / k for k in range(1, 12)); v *= 0.8 + 0.2 * np.sin(2 * np.pi * 27 * tt)
    return bp(v, 160, 5000) * np.minimum(1, tt / (d * 0.6)) * np.minimum(1, (d - tt) / 0.12) * 0.6
def raton(n=3, gap=0.16):
    """Chillidos cortos de ratón."""
    o = np.zeros(int((n * gap + 0.2) * SR))
    for k in range(n):
        tt = T(0.085); f = 3300 + 1300 * np.sin(np.pi * tt / 0.085) + rng.uniform(-200, 200)
        put(o, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / 0.085) * 0.6, k * gap)
    return o
def ronroneo(d=2.4):
    """Ronroneo de gato: pulsos de ruido grave a ~25 por segundo, con aire que entra y sale."""
    tt = T(d); p = np.clip(np.sin(2 * np.pi * (25 + 1.5 * np.sin(2 * np.pi * 0.8 * tt)) * tt), 0, 1) ** 2
    v = bp(rng.normal(0, 1, len(tt)), 70, 900) * p * (0.65 + 0.35 * np.sin(2 * np.pi * 0.85 * tt))
    return v * np.minimum(1, np.minimum(tt / 0.3, (d - tt) / 0.4)) * 1.6
def carton(d=0.7, g=1.0):
    """Puertica de cartón que se despega: rasgado de papel grueso + chasquido al abrir."""
    tt = T(d); o = bp(rng.normal(0, 1, len(tt)), 600, 6500) * (0.3 + 0.7 * (rng.uniform(0, 1, len(tt) // 400 + 1).repeat(400)[:len(tt)] > 0.45)) * np.sin(np.pi * tt / d) ** 0.7 * 0.5
    m = int(0.07 * SR); put(o, bp(rng.normal(0, 1, m), 250, 2500) * env(m, 0.001, 0.02) * 1.1, d * 0.72)
    return o * g
def carton_grande():
    """La pared entera que se abre como cartón: rasgado largo, una octava más grave, con golpe."""
    tt = T(1.5); x = carton(0.75); o = np.interp(np.arange(len(x) * 2) / 2, np.arange(len(x)), x); o = np.concatenate([o, np.zeros(int(0.5 * SR))])
    tt = T(0.6); put(o, np.sin(2 * np.pi * (48 + 40 * np.exp(-tt * 14)) * tt) * env(len(tt), 0.003, 0.2) * 1.2, 1.05)
    return o
def mordida():
    """Mordisco a un chocolate: chasquido seco que quiebra + dos masticadas blandas."""
    o = np.zeros(int(0.9 * SR)); m = int(0.05 * SR)
    put(o, bp(rng.normal(0, 1, m), 700, 5000) * env(m, 0.0005, 0.012) * 1.2, 0.0); tt = T(0.08); put(o, np.sin(2 * np.pi * 230 * tt) * env(len(tt), 0.001, 0.02) * 0.7, 0.0)
    for k in (0.3, 0.55): tt = T(0.14); put(o, bp(rng.normal(0, 1, len(tt)), 300, 2200) * np.sin(np.pi * tt / 0.14) ** 2 * 0.35, k)
    return o
FX.update({"patitas": patitas, "crujido": crujido, "viscoso": viscoso, "avispa": avispa, "raton": raton, "ronroneo": ronroneo, "carton": carton,
           "carton_grande": carton_grande, "mordida": mordida})

# 18-dic: trineo de renos / lugares prohibidos / la voz en el GPS
def llamas(d=2.0):
    """Algo que arde a toda velocidad: rugido de fuego con aleteo + chasquidos."""
    tt = T(d); fl = lp(rng.normal(0, 1, len(tt)), 14); fl = fl / (np.abs(fl).max() + 1e-9)
    o = (bp(rng.normal(0, 1, len(tt)), 110, 1400) * (0.75 + 0.5 * fl) + hp(rng.normal(0, 1, len(tt)), 3000) * 0.08) * np.minimum(1, np.minimum(tt / 0.12, (d - tt) / 0.5))
    for k in range(int(d * 16)):
        m = int(0.015 * SR); put(o, bp(rng.normal(0, 1, m), 900, 7000) * env(m, 0.0004, 0.004) * rng.uniform(0.6, 1.8), rng.uniform(0, d - 0.05))
    return o
def galope(d=1.6, v=9.0):
    """Cascos sobre nieve dura: golpes secos en grupos de tres."""
    o = np.zeros(int((d + 0.2) * SR)); k = 0.0; i = 0
    while k < d:
        m = int(0.07 * SR); put(o, lp(rng.normal(0, 1, m), 700) * env(m, 0.001, 0.016) * 1.6 + np.sin(2 * np.pi * 150 * T(0.07)) * env(m, 0.001, 0.018) * 0.6, k, 1.0 if i % 3 == 0 else 0.6)
        k += (1 / v) * (1.8 if i % 3 == 2 else 0.8); i += 1
    return o
def zumba(d=1.0):
    """Algo que pasa rapidísimo de lado a lado (baja de tono al pasar) con estampido al final."""
    tt = T(d); f = 1500 * np.exp(-tt * 3.2) + 120; n = bp(rng.normal(0, 1, len(tt)), 200, 5000)
    o = (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.25 + n * 0.7) * np.exp(-((tt - d * 0.35) / (d * 0.18)) ** 2)
    m = int(0.5 * SR); put(o, lp(rng.normal(0, 1, m), 500) * env(m, 0.001, 0.1) * 2.2, d * 0.42); return o
def geiger(d=2.0, r0=8, r1=60):
    """Contador Geiger: chasquidos secos al azar que se vuelven más seguidos."""
    o = np.zeros(int((d + 0.05) * SR)); k = 0.0
    while k < d:
        m = int(0.006 * SR); put(o, hp(rng.normal(0, 1, m), 1500) * env(m, 0.0002, 0.0015) * 1.6 + np.sin(2 * np.pi * 2600 * T(0.006)[:m]) * env(m, 0.0002, 0.002) * 0.8, k, rng.uniform(0.7, 1))
        k += rng.exponential(1 / (r0 + (r1 - r0) * k / d)) + 0.003
    return o
def flecha(d=0.55):
    """Flecha: silbido corto que llega y golpe seco en madera con vibración del astil."""
    tt = T(d); o = np.zeros(int((d + 0.6) * SR)); put(o, bp(rng.normal(0, 1, len(tt)), 1800, 6500) * (tt / d) ** 2 * 0.6, 0)
    m = int(0.12 * SR); put(o, lp(rng.normal(0, 1, m), 900) * env(m, 0.0005, 0.02) * 2.4, d)
    t2 = T(0.45); put(o, np.sin(2 * np.pi * 95 * t2) * np.sin(2 * np.pi * 21 * t2) * env(len(t2), 0.002, 0.12) * 0.9, d); return o
def motor_trocha(d=3.0, v=1.0):
    """Adentro de un carro en carretera destapada: rodar ronco + motor que ronronea + piedritas contra el piso."""
    tt = T(d); r = lp(rng.normal(0, 1, len(tt)), 170) * 2.4; b = lp(rng.normal(0, 1, len(tt)), 3); b = b / (np.abs(b).max() + 1e-9)
    ph = 2 * np.pi * np.cumsum(44 + 5 * b) / SR; e = sum(np.sin(k * ph) / k ** 1.2 for k in (1, 2, 3, 4)) * 0.28
    o = r * (0.7 + 0.6 * np.abs(b)) + e
    for k in range(int(d * 7 * v)):
        m = int(0.03 * SR); put(o, bp(rng.normal(0, 1, m), 500, 3500) * env(m, 0.0006, 0.006) * rng.uniform(0.3, 1.0), rng.uniform(0, d - 0.05))
    return o * np.minimum(1, np.minimum(tt / 0.3, (d - tt) / 0.5))
def gps_ding():
    """Aviso del GPS: dos notas limpias que bajan."""
    o = np.zeros(int(0.9 * SR)); put(o, ping(988, 0.4), 0.0, 0.8); put(o, ping(784, 0.5), 0.16, 0.9); return o
def gps_fin():
    """«Ha llegado»: tres notas que suben."""
    o = np.zeros(int(1.2 * SR))
    for i, f in enumerate((659, 784, 1047)): put(o, ping(f, 0.5), i * 0.15, 0.8)
    return o
def freno(d=1.1):
    """Llantas que frenan en piedra suelta + carro que se asienta."""
    tt = T(d); o = bp(rng.normal(0, 1, len(tt)), 350, 4200) * (1 - tt / d) ** 1.3 * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 17 * tt))) * 0.9
    t2 = T(0.3); put(o, np.sin(2 * np.pi * 58 * t2) * env(len(t2), 0.004, 0.08) * 1.2, d * 0.62); return o
def perilla():
    """Palanca de las luces altas: clac seco de plástico."""
    o = np.zeros(int(0.2 * SR))
    for k, g in ((0.0, 1.0), (0.045, 0.6)): m = int(0.02 * SR); put(o, bp(rng.normal(0, 1, m), 900, 6000) * env(m, 0.0003, 0.004) * 2 * g, k)
    return o
def cinturon():
    """Cinturón de seguridad del puesto de al lado: la cinta corre y el broche hace clic."""
    o = np.zeros(int(1.5 * SR)); tt = T(0.75); put(o, bp(rng.normal(0, 1, len(tt)), 1200, 6000) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 46 * tt))) * np.sin(np.pi * tt / 0.75) * 0.45, 0)
    for k, g in ((0.92, 1.0), (0.965, 1.3)): m = int(0.03 * SR); put(o, bp(rng.normal(0, 1, m), 1400, 7500) * env(m, 0.0003, 0.005) * 2.2 * g + np.sin(2 * np.pi * 2100 * T(0.03)) * env(m, 0.0003, 0.006) * 0.7, k)
    return o
FX.update({"llamas": llamas, "llamas_corta": lambda: llamas(1.1), "galope": galope, "zumba": zumba, "geiger": geiger, "geiger_largo": lambda: geiger(4.2, 10, 90), "flecha": flecha,
           "motor_trocha": motor_trocha, "motor_largo": lambda: motor_trocha(5.0), "gps_ding": gps_ding, "gps_fin": gps_fin, "freno": freno, "perilla": perilla, "cinturon": cinturon})

# 19-dic: hueco por la Tierra / tres sonidos raros / álbum de fotos
def caida_larga(d=2.2):
    """Cuerpo que cae por un tubo: aire que ruge y sube de tono, con aleteo de ropa."""
    tt = T(d); n = rng.normal(0, 1, len(tt)); k = np.clip(tt / d, 0, 1)
    o = bp(n, 200, 1100) * (1 - k) + bp(n, 600, 3200) * k
    flap = 0.65 + 0.35 * np.sign(np.sin(2 * np.pi * np.cumsum(13 + 9 * k) / SR)); flap = lp(flap, 60)
    return o * flap * np.minimum(1, np.minimum(tt / 0.25, (d - tt) / 0.35)) * 0.9
def magma(d=2.4):
    """Núcleo: hervor espeso y grave con burbujas gordas."""
    tt = T(d); o = lp(rng.normal(0, 1, len(tt)), 140) * 3.0
    for k in range(int(d * 7)):
        t2 = T(0.18); f = 110 + 190 * (t2 / 0.18) ** 2 * rng.uniform(0.6, 1.4); put(o, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t2 / 0.18) ** 2 * rng.uniform(0.3, 0.9), rng.uniform(0, d - 0.2))
    return o * np.minimum(1, np.minimum(tt / 0.3, (d - tt) / 0.5))
def claxon(f=410, d=0.45):
    """Pito de carro: dos notas con armónicos."""
    tt = T(d); v = sum(np.sign(np.sin(2 * np.pi * ff * tt)) for ff in (f, f * 1.26)) * 0.3
    return bp(v, 300, 3500) * np.minimum(1, np.minimum(tt / 0.02, (d - tt) / 0.06))
def trancon(d=2.2):
    """Trancón de hora pico: pitos de varios carros que se montan."""
    o = np.zeros(int((d + 0.6) * SR))
    for t0, f, dd, g in ((0.0, 410, 0.3, 1), (0.38, 410, 0.5, 1), (0.6, 330, 0.7, 0.7), (1.15, 520, 0.22, 0.8), (1.42, 520, 0.22, 0.8), (1.6, 370, 0.6, 0.9)):
        if t0 < d: put(o, claxon(f, dd), t0, g)
    return o
def bloop_mar():
    """El Bloop (recreado): gemido submarino enorme que sube de tono, con eco de mar."""
    d = 1.5; tt = T(d); k = tt / d; f = 70 + 330 * k ** 2.2
    v = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * np.sin(4 * np.pi * np.cumsum(f) / SR) + 0.22 * np.sin(6 * np.pi * np.cumsum(f) / SR)
    v = v * np.sin(np.pi * np.clip(k, 0, 1)) ** 0.7 + lp(rng.normal(0, 1, len(tt)), 260) * np.sin(np.pi * k) * 0.8
    o = np.zeros(int(2.6 * SR))
    for t0, g in ((0, 1.0), (0.28, 0.4), (0.55, 0.22), (0.85, 0.1)): put(o, lp(v, 1600 / (1 + t0)), t0, g)
    return o
def hielo():
    """Plataforma de hielo que se parte: crujidos secos que se juntan y un desplome grave."""
    o = np.zeros(int(2.4 * SR))
    for t0, g in ((0, 1.0), (0.10, 0.5), (0.22, 0.8), (0.29, 0.4), (0.42, 1.2)):
        m = int(0.14 * SR); put(o, bp(rng.normal(0, 1, m), 500, 6500) * env(m, 0.0004, 0.02) * 1.7, t0, g)
        t2 = T(0.25); put(o, np.sin(2 * np.pi * (900 * np.exp(-t2 * 22) + 130) * t2) * env(len(t2), 0.001, 0.05), t0, g)
    tt = T(1.7); put(o, lp(rng.normal(0, 1, len(tt)), 210) * np.minimum(1, tt / 0.15) * np.exp(-tt / 0.6) * 5, 0.45); return o
def zumbido(d=6.0):
    """El zumbido (recreado): motor lejano que no se apaga. Fundamental de 62 Hz + armónicos que sí salen por el parlante del celular, con batido lento."""
    tt = T(d); v = sum(a * np.sin(2 * np.pi * f * tt) for f, a in ((62, 1.0), (62.9, 0.9), (124, 0.7), (125.6, 0.6), (186, 0.5), (188, 0.4), (248, 0.35), (310, 0.2)))
    return v * 0.32 * (0.8 + 0.2 * np.sin(2 * np.pi * 0.7 * tt)) * np.minimum(1, np.minimum(tt / 0.5, (d - tt) / 0.03))
def silbato(d=2.2):
    """Silbato de la muerte (recreación de las réplicas): viento turbulento por una cámara en forma de calavera; parece un grito humano ronco."""
    tt = T(d); k = tt / d; f = 780 + 620 * np.sin(np.pi * np.clip(k * 1.15, 0, 1)) ** 0.6 + 45 * np.sin(2 * np.pi * 6.3 * tt)
    j = lp(rng.normal(0, 1, len(tt)), 70); j = j / (np.abs(j).max() + 1e-9); f = f * (1 + 0.09 * j); ph = 2 * np.pi * np.cumsum(f) / SR
    tono = np.tanh(2.2 * (np.sin(ph) + 0.55 * np.sin(2 * ph + 0.4) + 0.4 * np.sin(3.02 * ph)))
    aire = bp(rng.normal(0, 1, len(tt)), 700, 5200)
    rug = 0.62 + 0.38 * np.sin(2 * np.pi * np.cumsum(72 + 22 * j) / SR)
    e = np.minimum(1, tt / 0.07) * np.minimum(1, (d - tt) / 0.55) ** 1.2
    v = (tono * 0.6 + aire * 0.85) * rug * e
    return bp(v, 450, 6500) * 1.1
def hoja_album():
    """Hoja gruesa de álbum que pasa, con el plástico que cruje."""
    tt = T(0.6); o = bp(rng.normal(0, 1, len(tt)), 500, 5200) * np.sin(np.pi * tt / 0.6) ** 2 * 0.45
    for k in range(14): m = int(0.01 * SR); put(o, hp(rng.normal(0, 1, m), 2500) * env(m, 0.0003, 0.003) * rng.uniform(0.3, 1), rng.uniform(0.08, 0.5))
    m = int(0.08 * SR); put(o, lp(rng.normal(0, 1, m), 800) * env(m, 0.001, 0.02) * 1.3, 0.5); return o
def flash_carga(d=1.5):
    """Flash de cámara vieja cargando: pitido finito que sube hasta que está listo."""
    tt = T(d); f = 1900 + 4300 * (1 - np.exp(-tt * 1.9)); v = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.5 + 0.2 * np.sin(np.pi * np.cumsum(f) / SR)
    return v * np.minimum(1, np.minimum(tt / 0.15, (d - tt) / 0.04))
def flash_pum():
    """Disparo del flash: estallido seco de luz + obturador que se cierra."""
    o = np.zeros(int(0.5 * SR)); m = int(0.2 * SR); put(o, bp(rng.normal(0, 1, m), 300, 8000) * env(m, 0.0004, 0.03) * 1.8, 0)
    tt = T(0.3); put(o, np.sin(2 * np.pi * (70 + 90 * np.exp(-tt * 30)) * tt) * env(len(tt), 0.001, 0.08), 0); m = int(0.03 * SR); put(o, bp(rng.normal(0, 1, m), 1500, 7000) * env(m, 0.0003, 0.006) * 1.4, 0.11); return o
def marcador(d=0.7):
    """Marcador rojo que encierra algo en un papel."""
    tt = T(d); return bp(rng.normal(0, 1, len(tt)), 1300, 5200) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 3.2 * tt))) * np.minimum(1, np.minimum(tt / 0.04, (d - tt) / 0.06)) * 0.5
FX.update({"caida_larga": caida_larga, "caida_corta": lambda: caida_larga(1.2), "magma": magma, "claxon": claxon, "trancon": trancon, "bloop_mar": bloop_mar, "hielo": hielo, "zumbido": zumbido,
           "zumbido_fin": lambda: zumbido(1.95), "silbato": silbato, "silbato_corto": lambda: silbato(0.9), "hoja_album": hoja_album, "flash_carga": lambda: flash_carga(1.35), "flash_pum": flash_pum, "marcador": marcador})

# 20-dic: gente que salta / pruebas para los ojos / carta en crayola
def salto_masa(g=1.0):
    """Mucha gente que cae al tiempo: golpe grave del piso + montón de pisadas que no caen exactamente juntas."""
    o = np.zeros(int(0.7 * SR)); tt = T(0.45); put(o, np.sin(2 * np.pi * (46 + 40 * np.exp(-tt * 22)) * tt) * env(len(tt), 0.003, 0.11) * 1.5, 0.03)
    for k in range(46): m = int(0.05 * SR); put(o, bp(rng.normal(0, 1, m), 110, 1500) * env(m, 0.0008, 0.014) * rng.uniform(0.15, 0.55), abs(rng.normal(0.045, 0.035)))
    return o * g
def bombo():
    """Bombo de barra: parche grande con golpe de maza."""
    o = np.zeros(int(0.8 * SR)); tt = T(0.7); put(o, np.sin(2 * np.pi * (62 * tt + 1.6 * (1 - np.exp(-tt * 26)))) * env(len(tt), 0.002, 0.16) * 1.6, 0)
    m = int(0.05 * SR); put(o, bp(rng.normal(0, 1, m), 300, 2600) * env(m, 0.0005, 0.008) * 1.1, 0); return o
def temblor(d=2.0):
    """Edificio que vibra: retumbo grave + vidrios y puertas que traquetean."""
    tt = T(d); e = np.minimum(1, np.minimum(tt / 0.25, (d - tt) / 0.5)); o = lp(rng.normal(0, 1, len(tt)), 70) * 4.0 * e
    for k in range(int(d * 26)): m = int(0.035 * SR); f = rng.uniform(1700, 4200); put(o, (np.sin(2 * np.pi * f * T(0.035)) + 0.5 * rng.normal(0, 1, m)) * env(m, 0.0004, 0.006) * rng.uniform(0.1, 0.38), rng.uniform(0.1, d - 0.35))
    return o
def taza():
    """Pocillo que tiembla en el plato: repique cortico de loza."""
    o = np.zeros(int(0.5 * SR))
    for k in range(7): m = int(0.07 * SR); f = rng.choice([2650, 3120, 3480]); put(o, (np.sin(2 * np.pi * f * T(0.07)) + 0.5 * np.sin(2 * np.pi * f * 2.31 * T(0.07))) * env(m, 0.0003, 0.013) * (0.8 - k * 0.09), k * 0.047)
    return o
def aguja(d=2.4):
    """Aguja de sismógrafo rayando el papel, con el motorcito del rollo."""
    tt = T(d); r = np.abs(np.sin(2 * np.pi * 5.5 * tt)) ** 0.7 * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 0.7 * tt)))
    return (bp(rng.normal(0, 1, len(tt)), 1800, 5600) * r * 0.4 + np.sin(2 * np.pi * 118 * tt) * 0.1) * np.minimum(1, np.minimum(tt / 0.08, (d - tt) / 0.2))
def crayon(d=0.9):
    """Crayola que raya la hoja: trazos de ida y vuelta, cerosos."""
    tt = T(d); v = np.abs(np.sin(2 * np.pi * 3.6 * tt + 0.6 * np.sin(2 * np.pi * 1.1 * tt)))
    return bp(rng.normal(0, 1, len(tt)), 700, 3300) * v ** 0.8 * np.minimum(1, np.minimum(tt / 0.04, (d - tt) / 0.08)) * 0.62
def crayon_cae():
    """Crayola que cae sobre el papel, rebota dos veces y rueda."""
    o = np.zeros(int(0.9 * SR))
    for k, g in ((0.0, 1.0), (0.13, 0.5), (0.21, 0.28)): m = int(0.05 * SR); put(o, (np.sin(2 * np.pi * 1250 * T(0.05)) + 0.6 * np.sin(2 * np.pi * 2140 * T(0.05)) + 0.5 * rng.normal(0, 1, m)) * env(m, 0.0003, 0.009) * g * 1.4, k)
    for k in range(9): m = int(0.012 * SR); put(o, bp(rng.normal(0, 1, m), 900, 3200) * env(m, 0.0003, 0.003) * 0.35 * (1 - k / 10), 0.28 + k * 0.045)
    return o
def viga(d=1.3):
    """Madera del techo que cruje con un peso encima."""
    tt = T(d); f = 92 + 46 * np.sin(np.pi * tt / d) + 9 * np.sin(2 * np.pi * 2.3 * tt); pul = np.maximum(0, np.sin(2 * np.pi * np.cumsum(f * 0.32) / SR)) ** 12
    return bp(pul * rng.normal(1, 0.35, len(tt)), 180, 2400) * np.sin(np.pi * tt / d) ** 0.7 * 2.6
def aliento(d=1.1):
    """Respiración pasito, muy cerca del oído."""
    tt = T(d); n = rng.normal(0, 1, len(tt)); return (bp(n, 600, 2600) + 0.5 * bp(n, 3000, 7000)) * np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 1.6 * 0.7
FX.update({"salto_masa": salto_masa, "salto_lejos": lambda: lp(salto_masa(), 420), "bombo": bombo, "temblor": temblor, "taza": taza, "aguja": aguja, "crayon": crayon, "crayon_corto": lambda: crayon(0.45),
           "crayon_cae": crayon_cae, "viga": viga, "viga_corta": lambda: viga(0.7), "aliento": aliento})

# 21-dic: mosquitos / concurso «uno es mentira» / pasatiempo de las diferencias
def mosco(d=1.6, cerca=False):
    """Zumbido de mosquito que pasa por la oreja: aleteo de ~560 Hz con armónicos, tono que tiembla y volumen que se acerca y se aleja."""
    tt = T(d); j = lp(rng.normal(0, 1, len(tt)), 5); j = j / (np.abs(j).max() + 1e-9); f = 560 * (1 + 0.07 * j + 0.03 * np.sin(2 * np.pi * 1.3 * tt)) * np.interp(tt, [0, d * 0.5, d], [1.05, 1.0, 0.9])
    ph = 2 * np.pi * np.cumsum(f) / SR; v = np.sin(ph) + 0.55 * np.sin(2 * ph) + 0.35 * np.sin(3 * ph) + 0.18 * np.sin(4 * ph)
    e = np.minimum(1, np.minimum(tt / 0.25, (d - tt) / 0.3)) if cerca else np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 1.4
    return v * e * (0.85 + 0.15 * j) * 0.34
def enjambre(d=3.0):
    """Nube de mosquitos: muchos aleteos desafinados que se montan."""
    tt = T(d); o = np.zeros(len(tt))
    for k in range(16):
        j = lp(rng.normal(0, 1, len(tt)), 3); j = j / (np.abs(j).max() + 1e-9); f = rng.uniform(380, 760) * (1 + 0.06 * j); ph = 2 * np.pi * np.cumsum(f) / SR
        o += (np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph)) * (0.5 + 0.5 * np.sin(2 * np.pi * rng.uniform(0.2, 0.9) * tt + rng.uniform(0, 6)))
    return o * 0.075 * np.minimum(1, np.minimum(tt / 0.4, (d - tt) / 0.5))
def chupa(d=1.6):
    """Sorbo por un pitillo: gorgoteo que sube."""
    tt = T(d); k = tt / d; g = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * np.cumsum(16 + 10 * k + 3 * np.sin(2 * np.pi * 3 * tt)) / SR)); g = lp(g, 70)
    n = rng.normal(0, 1, len(tt)); return (bp(n, 500, 1500) * (1 - k) + bp(n, 1100, 3400) * k) * g * np.minimum(1, np.minimum(tt / 0.1, (d - tt) / 0.12)) * 0.9
def goteo():
    """Una gota que cae: «plip» redondo."""
    tt = T(0.16); f = 620 + 900 * (tt / 0.16) ** 1.6; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.002, 0.035) * 1.1
def contador(d=1.0):
    """Número que sube a toda: tictac de contador mecánico que se acelera."""
    o = np.zeros(int((d + 0.06) * SR)); k = 0.0
    while k < d:
        m = int(0.012 * SR); put(o, bp(rng.normal(0, 1, m), 1500, 5200) * env(m, 0.0003, 0.0025) * 1.5 + np.sin(2 * np.pi * 1300 * T(0.012)[:m]) * env(m, 0.0003, 0.003) * 0.6, k, 0.7); k += 0.07 - 0.035 * k / d
    return o
def correteo(d=2.0, v=4.77):
    """Patas (o medias) que corren: golpecitos parejos en piso duro."""
    o = np.zeros(int((d + 0.1) * SR)); k = 0.0; i = 0
    while k < d:
        m = int(0.05 * SR); put(o, bp(rng.normal(0, 1, m), 180, 1900) * env(m, 0.0008, 0.011) * 1.5 + np.sin(2 * np.pi * 170 * T(0.05)) * env(m, 0.001, 0.014) * 0.6, k, 1.0 if i % 2 else 0.78); k += 1 / v; i += 1
    return o
def losa(d=0.8):
    """Lápida que se corre: piedra contra piedra y golpe al caer."""
    tt = T(d); o = np.zeros(int((d + 0.5) * SR)); r = 0.5 + 0.5 * (rng.uniform(0, 1, len(tt) // 300 + 1).repeat(300)[:len(tt)] > 0.4)
    put(o, (bp(rng.normal(0, 1, len(tt)), 120, 900) * 1.5 + bp(rng.normal(0, 1, len(tt)), 1200, 3500) * 0.3) * lp(r, 90) * np.sin(np.pi * tt / d) ** 0.6, 0)
    t2 = T(0.4); put(o, np.sin(2 * np.pi * (70 + 50 * np.exp(-t2 * 25)) * t2) * env(len(t2), 0.002, 0.09) * 1.5 + lp(rng.normal(0, 1, len(t2)), 900) * env(len(t2), 0.001, 0.03) * 1.6, d * 0.9); return o
def cortina(d=0.95):
    """Cortina que alguien corre despacio: argollas en el tubo + tela."""
    tt = T(d); o = bp(rng.normal(0, 1, len(tt)), 500, 3800) * np.sin(np.pi * tt / d) ** 0.8 * 0.35; o = np.concatenate([o, np.zeros(int(0.2 * SR))])
    for k in range(9):
        m = int(0.09 * SR); f = rng.uniform(2300, 3900); put(o, (np.sin(2 * np.pi * f * T(0.09)) + 0.5 * np.sin(2 * np.pi * f * 1.52 * T(0.09))) * env(m, 0.0004, 0.014) * rng.uniform(0.3, 0.8), 0.04 + k * d / 10 + rng.uniform(0, 0.03))
    return o
FX.update({"mosco": mosco, "mosco_cerca": lambda: mosco(3.6, True), "mosco_corto": lambda: mosco(0.9), "enjambre": enjambre, "enjambre_largo": lambda: enjambre(6.4), "chupa": chupa, "goteo": goteo, "contador": contador,
           "correteo": correteo, "correteo_largo": lambda: correteo(3.1), "correteo_corto": lambda: correteo(1.2), "losa": losa, "cortina": cortina})

# 22-dic: globos de helio / tu corazón / nota de voz
def globo_roce(n=2):
    """Caucho de globo que se frota: chillido corto que sube y baja."""
    o = np.zeros(int((0.3 * n + 0.1) * SR))
    for k in range(n):
        d = rng.uniform(0.14, 0.24); tt = T(d); f = rng.uniform(620, 900) * (1 + 0.35 * np.sin(np.pi * tt / d) + 0.04 * np.sign(np.sin(2 * np.pi * 47 * tt))); ph = 2 * np.pi * np.cumsum(f) / SR
        put(o, bp(np.sign(np.sin(ph)) * 0.5 + np.sin(2 * ph) * 0.3, 500, 4200) * np.sin(np.pi * tt / d) ** 0.7 * (0.7 + 0.3 * np.sin(2 * np.pi * 60 * tt)), k * 0.3)
    return o * 0.6
def helio(d=0.8):
    """Globo que se infla con el tanque: siseo que se va tapando."""
    tt = T(d); k = tt / d; n = rng.normal(0, 1, len(tt)); return (bp(n, 1800, 7000) * (1 - 0.6 * k) + bp(n, 700, 2000) * k * 0.8) * np.minimum(1, np.minimum(tt / 0.04, (d - tt) / 0.08)) * 0.55
def moneda(n=2):
    """Monedas que caen y tintinean."""
    o = np.zeros(int((0.28 * n + 0.5) * SR))
    for k in range(n):
        for j, dt in enumerate((0, 0.09, 0.15)):
            tt = T(0.35); put(o, sum(a * np.sin(2 * np.pi * f * tt) for f, a in ((3150 + 180 * k, 1), (5230 + 120 * k, 0.6), (7410, 0.35))) * env(len(tt), 0.0005, 0.06) * (0.6 ** j), k * 0.28 + dt)
    return o * 0.5
def arroz(d=0.7):
    """Bolsa de granos que cae: golpe blando y granos que se acomodan."""
    o = np.zeros(int((d + 0.1) * SR)); m = int(0.12 * SR); put(o, lp(rng.normal(0, 1, m), 350) * env(m, 0.002, 0.035) * 3, 0)
    for k in range(130):
        q = int(0.006 * SR); put(o, hp(rng.normal(0, 1, q), 2500) * env(q, 0.0002, 0.0015) * rng.uniform(0.2, 0.7), min(d, rng.exponential(0.16)))
    return o
def chispa(n=3):
    """Chispa eléctrica chiquita."""
    o = np.zeros(int(0.55 * SR)); k = 0.0
    for i in range(n):
        d = rng.uniform(0.05, 0.12); tt = T(d); put(o, (hp(rng.normal(0, 1, len(tt)), 2200) * (rng.uniform(0, 1, len(tt) // 60 + 1).repeat(60)[:len(tt)] > 0.45) + 0.5 * np.sign(np.sin(2 * np.pi * 120 * tt))) * env(len(tt), 0.0005, d / 2), k); k += d + rng.uniform(0.02, 0.06)
    return o * 0.7
def papel_capa():
    """Capa de cartulina que se desliza y se asienta."""
    tt = T(0.32); o = np.zeros(int(0.45 * SR)); put(o, bp(rng.normal(0, 1, len(tt)), 900, 5200) * np.sin(np.pi * tt / 0.32) ** 1.3 * 0.45, 0)
    m = int(0.06 * SR); put(o, bp(rng.normal(0, 1, m), 250, 1600) * env(m, 0.001, 0.012) * 1.6, 0.29); return o
def pasos_grava(d=2.0, v=1.9):
    """Pasos en carretera destapada: cada pisada cruje en dos tiempos."""
    o = np.zeros(int((d + 0.2) * SR)); k = 0.0; i = 0
    while k < d:
        for dt, g in ((0, 1), (0.07, 0.6)):
            m = int(0.09 * SR); put(o, (bp(rng.normal(0, 1, m), 700, 5200) * (rng.uniform(0, 1, m // 90 + 1).repeat(90)[:m] > 0.3) * 0.8 + lp(rng.normal(0, 1, m), 260) * 1.4) * env(m, 0.002, 0.026), k + dt, g * (1 if i % 2 else 0.8))
        k += 1 / v; i += 1
    return o
def grabando():
    """El celular empieza a grabar una nota: dos toques suaves que bajan."""
    o = np.zeros(int(0.4 * SR))
    for i, f in enumerate((880, 660)): tt = T(0.14); put(o, np.sin(2 * np.pi * f * tt) * env(len(tt), 0.004, 0.05), i * 0.12)
    return o * 0.8
def globo_pum():
    """Globo que revienta: chasquido seco con un cuerpecito de aire."""
    m = int(0.14 * SR); n = rng.normal(0, 1, m); return hp(n, 900) * env(m, 0.0003, 0.008) * 2.2 + bp(n, 200, 1200) * env(m, 0.0004, 0.022) * 1.6
FX.update({"globo_pum": globo_pum, "moneda1": lambda: moneda(1), "pasos_huye": lambda: pasos_grava(1.2, 4.6), "globo_roce": globo_roce, "globo_roce1": lambda: globo_roce(1), "helio": helio, "moneda": moneda, "arroz": arroz, "chispa": chispa, "papel_capa": papel_capa, "pasos_grava": pasos_grava, "pasos_corre": lambda: pasos_grava(2.6, 3.4),
           "pasos_lentos": lambda: pasos_grava(3.4, 1.25), "grabando": grabando})

# ==== 21-dic sin_dormir ====
def copa(n=2):
    """Copitas de vidrio que chocan: tin agudo con armónicos que se apagan."""
    o = np.zeros(int(1.3 * SR))
    for k in range(n):
        tt = T(1.2); f0 = rng.uniform(2300, 2700); x = sum(a * np.sin(2 * np.pi * f0 * m * tt + rng.uniform(0, 6)) * np.exp(-tt * (5 + m * 3)) for m, a in ((1, 1.0), (2.76, 0.5), (5.4, 0.25)))
        m2 = int(0.006 * SR); x[:m2] += hp(rng.normal(0, 1, m2), 3000) * 0.8; put(o, x * 0.6, k * 0.07)
    return o
def hojas(d=0.8, n=10):
    """Hojas de calendario que pasan rápido (papel delgado)."""
    o = np.zeros(int((d + 0.2) * SR))
    for k in range(n):
        m = int(0.07 * SR); x = bp(rng.normal(0, 1, m), 900, 6000) * np.sin(np.pi * np.arange(m) / m) ** 2 * 0.6
        put(o, x, k * d / n)
    return o
def chillido(n=2, gap=0.22):
    """Rata de laboratorio: chilliditos agudos, suaves."""
    o = np.zeros(int((n * gap + 0.3) * SR))
    for k in range(n):
        tt = T(0.12); f = 4200 + 900 * np.sin(np.pi * tt / 0.12) + rng.uniform(-200, 200)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / 0.12) ** 2; put(o, x * 0.5, k * gap)
    return o
FX.update({"copa": copa, "copa1": lambda: copa(1), "hojas": hojas, "hojas_corta": lambda: hojas(0.3, 4), "chillido": chillido})
# ==== fin sin_dormir ====
# ==== 21-dic monstruos_navidad ====
def mandibula():
    """Mandíbula de calavera de caballo que se cierra de golpe: clac de hueso/madera seco + dientes que chocan."""
    o = np.zeros(int(0.5 * SR)); k = real("cc0_impact-wood-light"); put(o, hp(k, 700) * 1.1, 0.1)
    m = int(0.025 * SR); put(o, bp(rng.normal(0, 1, m), 2500, 7000) * env(m, 0.0003, 0.004) * 1.2, 0.105); put(o, bp(rng.normal(0, 1, m), 1800, 5000) * env(m, 0.0003, 0.005) * 0.8, 0.125)
    return o
def toc_toc():
    """Dos golpes en la puerta de madera (el hocico de la calavera)."""
    o = np.zeros(int(0.9 * SR)); k = real("cc0_impact-wood-light"); sub = real("knocking-sub-bass-2300")[:int(0.35 * SR)] * 0.45
    for i, s_ in enumerate((0.1, 0.4)): put(o, lp(k, 2500) * (1 - 0.1 * i), s_); put(o, sub, s_)
    return o
def escoba(d=0.42):
    """Escoba de paja que barre: siseo áspero que sube y baja."""
    tt = T(d); n = bp(rng.normal(0, 1, len(tt)), 1500, 7000) * (0.6 + 0.4 * (rng.random(len(tt)) > 0.5))
    return np.concatenate([np.zeros(int(0.1 * SR)), n * np.sin(np.pi * tt / d) ** 1.5 * 0.8])
def paja(d=0.7):
    """Paja que sale a borbotones: crujiditos secos muy seguidos."""
    o = np.zeros(int((d + 0.2) * SR)); k = 0.1
    while k < d:
        m = int(0.008 * SR); put(o, bp(rng.normal(0, 1, m), 2000, 8000) * env(m, 0.0002, 0.002) * (0.5 + rng.random()), k); k += 0.004 + rng.random() * 0.02
    return o
def piedritas(n=9, d=0.5):
    """Piedritas que caen al piso de madera, una tras otra, con rebote."""
    o = np.zeros(int((d + 0.5) * SR)); k = real("cc0_impact-wood-light")
    for i in range(n):
        s_ = 0.1 + i * d / n + rng.random() * 0.02; g = 0.35 + 0.4 * rng.random(); put(o, hp(k, 1200 + 300 * i) * g, s_); put(o, hp(k, 1500) * g * 0.3, s_ + 0.08 + rng.random() * 0.05)
    return o
def ronroneo_grande(d=2.6):
    """Ronroneo de un gato GIGANTE: pulsos más lentos y mucho más graves."""
    tt = T(d); p_ = np.clip(np.sin(2 * np.pi * (14 + 1.0 * np.sin(2 * np.pi * 0.5 * tt)) * tt), 0, 1) ** 2
    v = lp(bp(rng.normal(0, 1, len(tt)), 30, 500) * p_, 320) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.45 * tt))
    v = v + 0.35 * np.sin(2 * np.pi * 42 * tt) * p_
    return np.concatenate([np.zeros(int(0.1 * SR)), v * np.minimum(1, np.minimum(tt / 0.4, (d - tt) / 0.6)) * 2.2])
def zarpazo():
    """Zarpazo: aire que corta + uñas que rayan madera."""
    tt = T(0.35); w_ = bp(rng.normal(0, 1, len(tt)), 300, 3000) * np.sin(np.pi * tt / 0.35) ** 2 * 0.9
    o = np.zeros(int(0.7 * SR)); put(o, w_, 0.0)
    m = int(0.22 * SR); sc = bp(rng.normal(0, 1, m), 2500, 9000) * env(m, 0.005, 0.08) * (1 + 0.6 * np.sin(2 * np.pi * 60 * T(0.22)[:m]))
    put(o, sc * 0.7, 0.12); return o
def costura(d=0.38):
    """La costura de tela que se abre: rasgón corto."""
    tt = T(d); n = bp(rng.normal(0, 1, len(tt)), 600, 5000) * (0.5 + 0.5 * (rng.random(len(tt)) > 0.7)) * np.minimum(1, (d - tt) / 0.12)
    return np.concatenate([np.zeros(int(0.1 * SR)), n * 0.9])
def tijera():
    """Dos tijeretazos metálicos."""
    o = np.zeros(int(0.6 * SR))
    for s_ in (0.1, 0.3):
        m = int(0.05 * SR); put(o, (bp(rng.normal(0, 1, m), 3000, 9000) * env(m, 0.0005, 0.012) + np.sin(2 * np.pi * 3400 * T(0.05)[:m]) * env(m, 0.0005, 0.02) * 0.4), s_)
    return o
FX.update({"mandibula": mandibula, "toc_toc": toc_toc, "escoba": escoba, "paja": paja, "piedritas": piedritas, "ronroneo_grande": ronroneo_grande, "zarpazo": zarpazo, "costura": costura, "tijera": tijera})
# ==== fin monstruos_navidad ====
# ==== 21-dic trend_ojos ====
def tic_ojo():
    """Tic suave de pantalla (cambia el mensaje del trend / pausa / play): clic corto y apagado."""
    m = int(0.05 * SR); return (bp(rng.normal(0, 1, m), 1800, 6000) * env(m, 0.0004, 0.004) + np.sin(2 * np.pi * 1450 * T(0.05)[:m]) * env(m, 0.0005, 0.006) * 0.5) * 0.9
def sube_video():
    """Video publicado: un soplito que sube y dos notas limpias."""
    o = np.zeros(int(0.8 * SR)); t = T(0.35); put(o, bp(rng.normal(0, 1, len(t)), 900, 5000) * np.sin(np.pi * t / 0.35) ** 2 * 0.35, 0.0)
    for i, f in enumerate((988, 1480)):
        tt = T(0.25); put(o, (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt)) * env(len(tt), 0.003, 0.08) * 0.7, 0.3 + i * 0.1)
    return o
def vibra(d=0.9):
    """Celular que vibra sobre el mesón: dos zumbidos cortos."""
    o = np.zeros(int((d + 0.1) * SR))
    for k in (0.0, d * 0.55):
        t = T(d * 0.38); v = np.sign(np.sin(2 * np.pi * 165 * t)) * np.sin(np.pi * t / (d * 0.38)) ** 0.5; put(o, lp(v, 700) * 0.45, k)
    return o
def tecleo(n=10, gap=0.075):
    """Letras que aparecen solas en el video: tecleo suave de pantalla."""
    o = np.zeros(int((n * gap + 0.1) * SR))
    for k in range(n): m = int(0.03 * SR); put(o, bp(rng.normal(0, 1, m), 2500, 7000) * env(m, 0.0003, 0.003) * (0.6 + 0.4 * rng.random()), k * gap * (0.8 + 0.4 * rng.random()))
    return o
FX.update({"tic_ojo": tic_ojo, "sube_video": sube_video, "vibra": vibra, "tecleo": tecleo})
# ==== fin trend_ojos ====
# ==== 22-dic bengala ====
def bengala(d=2.0):
    """Luz de bengala (chispita) encendida: siseo continuo + chisporroteo de chispitas muy seguido."""
    tt = T(d); o = np.zeros(int((d + 0.1) * SR))
    fl = lp(rng.normal(0, 1, len(tt)), 9); fl = fl / (np.abs(fl).max() + 1e-9)
    put(o, bp(rng.normal(0, 1, len(tt)), 2500, 9000) * (0.35 + 0.15 * fl) * np.minimum(1, np.minimum(tt / 0.05, (d - tt) / 0.3)), 0.0)
    k = 0.0
    while k < d - 0.05:
        m = int(0.006 * SR); put(o, hp(rng.normal(0, 1, m), 3000) * env(m, 0.0002, 0.0015) * rng.uniform(0.5, 1.6), k); k += rng.uniform(0.006, 0.03)
    return o * 0.8
def prende(d=0.6):
    """La chispita se prende: fósforo que raspa + fogonazo que sisea."""
    o = np.zeros(int((d + 0.9) * SR)); m = int(0.12 * SR); put(o, bp(rng.normal(0, 1, m), 1500, 6000) * env(m, 0.005, 0.05) * 0.9, 0.0)
    tt = T(0.35); put(o, bp(rng.normal(0, 1, len(tt)), 400, 5000) * np.sin(np.pi * tt / 0.35) * 0.8, 0.1); put(o, bengala(0.9), 0.2)
    return o
def hervor(d=1.4):
    """Olla hirviendo: burbujas gruesas que revientan en agua."""
    o = np.zeros(int((d + 0.2) * SR)); k = 0.0
    while k < d:
        f = rng.uniform(180, 520); dd = rng.uniform(0.02, 0.06); tt = T(dd)
        put(o, np.sin(2 * np.pi * (f + f * 2.5 * tt / dd) * tt) * env(len(tt), 0.002, dd / 3) * rng.uniform(0.3, 0.9), k); k += rng.uniform(0.02, 0.08)
    tt = T(d); put(o, lp(rng.normal(0, 1, len(tt)), 900) * 0.15 * np.minimum(1, (d - tt) / 0.3), 0.0)
    return o
def horno(d=1.0):
    """Puerta de horno que se abre (bisagra metálica) + bocanada de aire caliente."""
    o = np.zeros(int((d + 0.4) * SR)); k = real("cc0_impact-wood-light")
    tt = T(0.25); put(o, (np.sin(2 * np.pi * (900 + 400 * tt / 0.25) * tt) * 0.25 + bp(rng.normal(0, 1, len(tt)), 2000, 6000) * 0.2) * np.sin(np.pi * tt / 0.25), 0.0)
    put(o, hp(k, 1500) * 0.6, 0.25); tt = T(d * 0.7); put(o, bp(rng.normal(0, 1, len(tt)), 150, 1500) * np.sin(np.pi * tt / (d * 0.7)) ** 2 * 0.7, 0.28)
    return o
def lata(d=1.6):
    """Lata de aluminio que se arruga y se derrite: crujidos metálicos + chirrido que hierve."""
    o = np.zeros(int((d + 0.2) * SR))
    for i in range(7):
        m = int(0.04 * SR); tt = T(0.04)[:m]; put(o, (bp(rng.normal(0, 1, m), 2500, 8000) + np.sin(2 * np.pi * rng.uniform(2500, 4200) * tt) * 0.5) * env(m, 0.0005, 0.01) * rng.uniform(0.4, 1.0), i * d / 9 + rng.uniform(0, 0.05))
    tt = T(d); put(o, bp(rng.normal(0, 1, len(tt)), 3000, 9000) * 0.25 * (0.5 + 0.5 * (rng.random(len(tt)) > 0.9)) * np.minimum(1, np.minimum(tt / 0.4, (d - tt) / 0.4)), 0.0)
    return o
def termo_sube(d=1.0, f0=300, f1=900):
    """El termómetro sube: tono de vidrio que sube con tictac de grados."""
    tt = T(d); ph = 2 * np.pi * np.cumsum(f0 + (f1 - f0) * (tt / d) ** 1.4) / SR
    o = np.sin(ph) * 0.18 * np.minimum(1, np.minimum(tt / 0.05, (d - tt) / 0.1)); return np.concatenate([o, np.zeros(int(0.1 * SR))]) + np.pad(contador(d) * 0.5, (0, len(o) + int(0.1 * SR) - len(contador(d))))[:len(o) + int(0.1 * SR)]
def vidrio(d=0.9):
    """Vidrio del termómetro que revienta: crac + pedacitos que tintinean."""
    o = np.zeros(int((d + 0.3) * SR)); m = int(0.05 * SR); put(o, hp(rng.normal(0, 1, m), 1800) * env(m, 0.0003, 0.012) * 1.2, 0.0)
    for i in range(14):
        tt = T(0.08); f = rng.uniform(3000, 7500); put(o, np.sin(2 * np.pi * f * tt) * env(len(tt), 0.0005, 0.02) * rng.uniform(0.15, 0.5), 0.05 + rng.uniform(0, d))
    return o
FX.update({"bengala": lambda: bengala(3.2), "prende": prende, "hervor": hervor, "horno": horno, "lata": lata, "termo_sube": termo_sube, "vidrio": vidrio})
# ==== fin bengala ====
# ==== 22-dic no_toques ====
def _pad(x, a=0.1): return np.concatenate([np.zeros(int(a * SR)), x])
def patitas_arana(d=1.6, v=7.0):
    """Ocho patas finas sobre madera/pared: tics de punta, de a pares (cada paso apoya dos patas casi juntas), más graves que las hormigas."""
    o = np.zeros(int((d + 0.1) * SR)); k = real("cc0_impact-wood-light"); m = int(0.01 * SR); tt = 0.0
    while tt < d - 0.05:
        for j in range(2):
            g = rng.uniform(0.35, 0.7); put(o, hp(k, 2500)[:int(0.04 * SR)] * g * 0.5, tt + j * 0.018)
            put(o, bp(rng.normal(0, 1, m), 3000, 9000) * env(m, 0.0003, 0.002) * g * 0.6, tt + j * 0.018)
        tt += 1 / v * rng.uniform(0.6, 1.1)
    e = np.minimum(1, np.minimum(np.arange(len(o)) / (0.06 * SR), (len(o) - np.arange(len(o))) / (0.15 * SR)))
    return _pad(o * e)
def croar(n=2, gap=0.16):
    """Croar corto de rana: pulsos ásperos ~32 por segundo con una nota de garganta que sube un poco."""
    o = np.zeros(int((n * gap + 0.35) * SR))
    for i in range(n):
        d = 0.13; tt = T(d); f = 420 + 120 * tt / d
        car = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.5 + np.sin(2 * np.pi * np.cumsum(f * 2) / SR) * 0.3
        pul = (np.sin(2 * np.pi * 34 * tt) > 0).astype(float) * np.sin(np.pi * tt / d)
        put(o, lp(bp(car * pul, 200, 3000), 2200) * 0.9, i * gap)
    return _pad(o)
def gotitas(n=3, gap=0.22):
    """Gotitas de veneno que caen de los pelos: plips chiquitos y agudos."""
    o = np.zeros(int((n * gap + 0.3) * SR))
    for i in range(n):
        tt = T(0.09); f = 1400 + 1600 * (tt / 0.09) ** 1.5; put(o, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.001, 0.02) * rng.uniform(0.5, 0.9), i * gap + rng.uniform(0, 0.04))
    return _pad(o)
def roce_cuadro(d=0.55):
    """El marco de madera que roza la pared: raspón seco con tirones (stick-slip) y un toc al volver."""
    tt = T(d); n = bp(rng.normal(0, 1, len(tt)), 400, 3500) * (0.45 + 0.55 * (np.sin(2 * np.pi * 23 * tt) > 0.2)) * np.sin(np.pi * tt / d) ** 0.8
    o = np.zeros(int((d + 0.4) * SR)); put(o, n * 0.7, 0.0); put(o, lp(real("cc0_impact-wood-light"), 1800) * 0.6, d + 0.05)
    return _pad(o)
def pelitos(d=0.7):
    """Las cerdas que se erizan: crepitar fino y seco, como cepillo que se abre."""
    o = np.zeros(int((d + 0.1) * SR)); tt = 0.0
    while tt < d:
        m = int(0.004 * SR); put(o, bp(rng.normal(0, 1, m), 5000, 11000) * env(m, 0.0002, 0.001) * rng.uniform(0.2, 0.7), tt); tt += rng.uniform(0.002, 0.012)
    return _pad(o * np.sin(np.pi * np.arange(len(o)) / len(o)))
def sello():
    """Sello de tinta que golpea el cuaderno: toc de madera seco + papel."""
    o = np.zeros(int(0.45 * SR)); put(o, lp(real("cc0_impact-wood-light"), 1500) * 1.0, 0.0); m = int(0.06 * SR); put(o, bp(rng.normal(0, 1, m), 1500, 6000) * env(m, 0.001, 0.015) * 0.35, 0.0)
    return _pad(o)
def pluma(d=0.6):
    """Pluma que escribe en el cuaderno: rasgueo suave a trazos."""
    tt = T(d); n = bp(rng.normal(0, 1, len(tt)), 2500, 8000) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 7 * tt))) * np.sin(np.pi * tt / d) ** 0.6
    return _pad(n * 0.35)
FX.update({"patitas_arana": patitas_arana, "patitas_corta": lambda: patitas_arana(0.6), "patitas_larga": lambda: patitas_arana(3.4, 6.0), "croar": croar, "gotitas": gotitas, "roce_cuadro": roce_cuadro, "pelitos": pelitos, "sello": sello, "pluma": pluma})
# ==== fin no_toques ====
# ==== 22-dic amigo_secreto ====
def llaves(d=0.9):
    """Llavero que cae y tintinea: varios golpecitos metálicos agudos que se apagan."""
    o = np.zeros(int((d + 0.3) * SR))
    for i in range(9):
        s_ = 0.05 + (i * 0.07 if i < 4 else 0.28 + (i - 4) * 0.11) + rng.random() * 0.02; m = int(0.18 * SR); tt = T(0.18)[:m]
        f = 2600 + rng.random() * 2400; tone = (np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * f * 1.47 * tt)) * env(m, 0.0004, 0.05)
        put(o, (tone + bp(rng.normal(0, 1, m), 3000, 9000) * env(m, 0.0003, 0.004)) * (0.7 if i < 4 else 0.45) * (1 - i * 0.05), s_)
    return o
def envia():
    """Mensaje enviado: soplito corto hacia arriba y un clic."""
    o = np.zeros(int(0.4 * SR)); tt = T(0.18); put(o, bp(rng.normal(0, 1, len(tt)), 1200, 6000) * np.sin(np.pi * tt / 0.18) ** 2 * 0.35, 0.0)
    m = int(0.03 * SR); put(o, bp(rng.normal(0, 1, m), 2000, 7000) * env(m, 0.0003, 0.004), 0.17); return o
FX.update({"llaves": llaves, "envia": envia})
# ==== fin amigo_secreto ====
# ==== 23-dic cabeza_celular ====
def bascula(d=0.7):
    """Báscula de baño: el resorte que se hunde (boing corto y grave) y la aguja que gira con tic-tic."""
    o = np.zeros(int((d + 0.3) * SR)); tt = T(0.35); f = 150 - 60 * tt / 0.35
    put(o, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9) * 0.6 + lp(rng.normal(0, 1, len(tt)), 600) * np.exp(-tt * 30) * 0.3, 0.0)
    k = 0.05
    while k < d:
        m = int(0.01 * SR); put(o, bp(rng.normal(0, 1, m), 2500, 7000) * env(m, 0.0003, 0.002) * 0.5, k); k += 0.045 + 0.05 * k / d
    return _pad(o)
def pesa(g=1.0):
    """Pesa de hierro que cae sobre la báscula: golpe grave metálico y corto (sin eco de terror)."""
    o = np.zeros(int(0.6 * SR)); tt = T(0.45)
    tone = (np.sin(2 * np.pi * 95 * tt) * 0.8 + np.sin(2 * np.pi * 310 * tt) * 0.25 + np.sin(2 * np.pi * 870 * tt) * 0.12) * np.exp(-tt * 11)
    put(o, (tone + lp(rng.normal(0, 1, len(tt)), 1800) * np.exp(-tt * 40) * 0.5) * g, 0.0)
    return _pad(o)
def crujido_cuello(n=2, gap=0.09):
    """Cuello que truena al doblarse: dos chasquidos secos y cortitos."""
    o = np.zeros(int((n * gap + 0.2) * SR))
    for i in range(n):
        m = int(0.025 * SR); put(o, bp(rng.normal(0, 1, m), 700, 4500) * env(m, 0.0004, 0.006) * (0.9 - i * 0.2), i * gap + rng.uniform(0, 0.02))
    return _pad(o)
FX.update({"bascula": bascula, "pesa": pesa, "pesa_fuerte": lambda: pesa(1.4), "crujido_cuello": crujido_cuello})
# ==== fin cabeza_celular ====
# ==== 23-dic trabajos_pausa ====
def barajar(d=2.6, rate=4.0):
    """Cartas que barajan rápido: un 'flip' de cartulina (clic seco + aire) cada 1/rate s."""
    o = np.zeros(int((d + 0.3) * SR)); k = 0.0
    while k < d:
        m = int(0.05 * SR); put(o, bp(rng.normal(0, 1, m), 1500, 7000) * env(m, 0.0004, 0.012) * rng.uniform(0.5, 0.8), k)
        m2 = int(0.09 * SR); tt = T(0.09)[:m2]; put(o, bp(rng.normal(0, 1, m2), 600, 3000) * np.sin(np.pi * tt / 0.09) ** 2 * 0.25, k + 0.01); k += 1 / rate
    return _pad(o)
def carta_cae():
    """Carta de cartulina que cae y golpea el escritorio: palmadita seca + roce corto."""
    o = np.zeros(int(0.4 * SR)); m = int(0.07 * SR); put(o, lp(bp(rng.normal(0, 1, m), 300, 5000), 3500) * env(m, 0.0005, 0.018) * 0.9, 0.0)
    m2 = int(0.12 * SR); put(o, bp(rng.normal(0, 1, m2), 2000, 8000) * env(m2, 0.002, 0.04) * 0.2, 0.03); return _pad(o)
def tenedor(n=2, gap=0.32):
    """Tenedor contra plato de porcelana: tin agudo con armónicos que se apagan."""
    o = np.zeros(int((n * gap + 0.6) * SR))
    for i in range(n):
        tt = T(0.5); f = 2900 + rng.uniform(-150, 150)
        tone = (np.sin(2 * np.pi * f * tt) + 0.6 * np.sin(2 * np.pi * f * 2.76 * tt) + 0.3 * np.sin(2 * np.pi * f * 5.4 * tt)) * np.exp(-tt * 9)
        put(o, tone * 0.35 + bp(rng.normal(0, 1, len(tt)), 3000, 9000) * np.exp(-tt * 200) * 0.3, i * gap)
    return _pad(o)
def trago():
    """Tragar saliva / un bocado: 'glup' grave y húmedo."""
    tt = T(0.22); f = 260 - 120 * tt / 0.22; x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / 0.22) ** 1.5
    o = np.zeros(int(0.4 * SR)); put(o, lp(x + bp(rng.normal(0, 1, len(tt)), 200, 1200) * 0.2 * np.sin(np.pi * tt / 0.22), 1400) * 0.7, 0.0); return _pad(o)
def casco():
    """Casco de buzo: golpe metálico apagado + válvula de aire que silba."""
    o = np.zeros(int(1.1 * SR)); tt = T(0.6)
    ring = (np.sin(2 * np.pi * 420 * tt) + 0.5 * np.sin(2 * np.pi * 1130 * tt)) * np.exp(-tt * 12)
    put(o, lp(ring + rng.normal(0, 1, len(tt)) * np.exp(-tt * 60) * 0.5, 2500) * 0.6, 0.0)
    tv = T(0.6); put(o, bp(rng.normal(0, 1, len(tv)), 3000, 9000) * np.sin(np.pi * tv / 0.6) ** 0.7 * 0.22, 0.35); return _pad(o)
def moscas(d=2.4, n=3):
    """Moscas zumbando alrededor: varias moscas con tono ~180–230 Hz que se acercan y alejan."""
    tt = T(d); o = np.zeros(len(tt))
    for i in range(n):
        f = 190 + 25 * i + 18 * np.sin(2 * np.pi * (0.7 + 0.3 * i) * tt + i); ph = 2 * np.pi * np.cumsum(f) / SR
        saw = 2 * ((ph / (2 * np.pi)) % 1) - 1; am = 0.35 + 0.65 * (0.5 + 0.5 * np.sin(2 * np.pi * (0.45 + 0.21 * i) * tt + 2 * i)) ** 2
        o += bp(saw, 150, 3000) * am * (0.35 if i else 0.45)
    f_ = min(int(0.3 * SR), len(o) // 4); o[:f_] *= np.linspace(0, 1, f_); o[-f_:] *= np.linspace(1, 0, f_); return _pad(o)
FX.update({"barajar": barajar, "barajar_largo": lambda: barajar(3.8), "barajar_medio": lambda: barajar(3.3), "barajar_corto": lambda: barajar(2.2), "carta_cae": carta_cae, "tenedor": tenedor, "trago": trago, "casco": casco,
           "moscas": moscas, "moscas_larga": lambda: moscas(4.5, 4)})
# ==== fin trabajos_pausa ====
# ==== 23-dic emisora_abuela ====
def dial(d=0.9):
    """Perilla del radio de pilas buscando la emisora: estática que pasa por silbidos y se asienta en una portadora."""
    tt = T(d); f = 900 + 2600 * np.abs(np.sin(2 * np.pi * 1.3 * tt)); n = rng.normal(0, 1, len(tt))
    o = np.zeros(len(tt)); seg = int(0.02 * SR)
    for i in range(0, len(tt) - seg, seg): o[i:i + seg] = bp(n[i:i + seg * 2][:seg], max(200, f[i] * 0.5), min(9000, f[i] * 1.6))
    wh = np.sin(2 * np.pi * np.cumsum(1800 + 1400 * np.sin(2 * np.pi * 2.1 * tt)) / SR) * 0.25 * (np.sin(np.pi * tt / d) ** 2)
    clk = np.zeros(len(tt)); m = int(0.012 * SR); clk[:m] = hp(rng.normal(0, 1, m), 2500) * env(m, 0.0003, 0.003)
    return _pad((o * 0.35 + wh) * np.sin(np.pi * tt / d) ** 0.5 + clk * 0.6)
def radio_cola(d=2.5):
    """Siseo de radio AM que queda debajo de las voces que salen por el radio (fino, sin tapar)."""
    tt = T(d); n = bp(rng.normal(0, 1, len(tt)), 1500, 7000) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.7 * tt)); f = int(0.15 * SR)
    a = np.ones(len(tt)); a[:f] = np.linspace(0, 1, f); a[-f:] = np.linspace(1, 0, f); return n * a * 0.25
def taza_cae():
    """La taza de peltre-loza que se resbala y se revienta contra la baldosa: soplo corto, golpe de loza y astillas que tintinean."""
    o = np.zeros(int(1.3 * SR)); tt = T(0.22); put(o, bp(rng.normal(0, 1, len(tt)), 400, 3000) * np.sin(np.pi * tt / 0.22) ** 2 * 0.25, 0.0)
    m = int(0.35 * SR); t2 = T(0.35)[:m]
    crack = sum(np.sin(2 * np.pi * f * t2) * env(m, 0.0005, dd) * a for f, dd, a in ((1730, 0.05, 0.6), (2890, 0.04, 0.5), (4120, 0.03, 0.4), (980, 0.08, 0.5)))
    put(o, crack + bp(rng.normal(0, 1, m), 1500, 9000) * env(m, 0.0004, 0.02) * 1.2 + lp(rng.normal(0, 1, m), 300) * env(m, 0.001, 0.03) * 0.8, 0.24)
    for i in range(10):
        s_ = 0.3 + rng.random() * 0.7; q = int(0.07 * SR); tq = T(0.07)[:q]; f = 3000 + rng.random() * 4000
        put(o, np.sin(2 * np.pi * f * tq) * env(q, 0.0003, 0.012) * rng.uniform(0.15, 0.4), s_)
    return o
def pantuflas(n=3, gap=0.62):
    """Pantuflas de toalla arrastrándose en la baldosa: roces suaves y lentos."""
    o = np.zeros(int((n * gap + 0.6) * SR))
    for i in range(n):
        d = 0.38; tt = T(d); x = lp(bp(rng.normal(0, 1, len(tt)), 300, 2600), 1800) * np.sin(np.pi * tt / d) ** 1.5
        put(o, x * (0.55 + 0.1 * i), i * gap + rng.uniform(0, 0.04))
    return o
def timbre_fijo(n=2):
    """Timbre del teléfono fijo de la cocina (de campanas): dos campanitas golpeadas 20 veces por segundo, 1,2 s sonando y 0,8 s quieto."""
    o = np.zeros(int((n * 2.0 + 0.4) * SR))
    for r in range(n):
        tt = T(1.2); strike = (np.sin(2 * np.pi * 20 * tt) > 0).astype(float)
        bell = (np.sin(2 * np.pi * 1180 * tt) + 0.7 * np.sin(2 * np.pi * 1420 * tt) + 0.3 * np.sin(2 * np.pi * 2950 * tt))
        ring = bell * (0.55 + 0.45 * lp(strike, 60)) * np.minimum(1, tt / 0.01) * np.minimum(1, (1.2 - tt) / 0.06)
        put(o, ring * 0.5, r * 2.0)
    return o
FX.update({"dial": dial, "radio_cola": radio_cola, "radio_cola_larga": lambda: radio_cola(3.4), "taza_cae": taza_cae, "pantuflas": pantuflas, "timbre_fijo": timbre_fijo, "timbre_uno": lambda: timbre_fijo(1), "timbre_tres": lambda: timbre_fijo(3)})
# ==== fin emisora_abuela ====
# ==== 24-dic recalentado ====
def plip(f0=None):
    """Una bacteria que se parte en dos: gotita blanda que sube de tono («plip»)."""
    d = 0.09; tt = T(d); f = (f0 or rng.uniform(900, 1500)) * (1 + 1.2 * tt / d); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env(len(tt), 0.002, 0.025) * 0.8
def plip_muchos(d=1.6, n=14):
    """Muchas bacterias partiéndose: plips que se aceleran."""
    o = np.zeros(int((d + 0.2) * SR))
    for i in range(n):
        tq = d * (i / n) ** 0.7; put(o, plip(rng.uniform(800, 1900)) * rng.uniform(0.4, 0.8), tq)
    return o
def reloj_avanza(d=1.4, n=10):
    """Manecillas del reloj de pared corriendo rápido: tics secos que se aceleran."""
    o = np.zeros(int((d + 0.2) * SR)); m = int(0.02 * SR)
    for i in range(n):
        tq = d * (i / n) ** 0.8; x = hp(rng.normal(0, 1, m), 2000) * env(m, 0.0003, 0.004) + np.sin(2 * np.pi * 3200 * T(0.02)[:m]) * env(m, 0.0003, 0.006) * 0.4
        put(o, x * 0.7, tq)
    return o
def micro_hum(d=2.2):
    """Microondas calentando: zumbido de 120 Hz con su ventilador y el plato que gira."""
    tt = T(d); h = np.sin(2 * np.pi * 120 * tt) * 0.25 + np.sin(2 * np.pi * 240 * tt) * 0.12
    fan = bp(rng.normal(0, 1, len(tt)), 300, 2500) * 0.18
    f = min(int(0.08 * SR), len(tt) // 4); a = np.ones(len(tt)); a[:f] = np.linspace(0, 1, f); a[-f:] = np.linspace(1, 0, f)
    return (h + fan) * a
def micro_ding():
    """El «ding» del microondas."""
    tt = T(1.2); return (np.sin(2 * np.pi * 2093 * tt) + 0.35 * np.sin(2 * np.pi * 4186 * tt) + 0.2 * np.sin(2 * np.pi * 3136 * tt)) * env(len(tt), 0.001, 0.35) * 0.5
def nevera():
    """Se abre la nevera: chupón del empaque y el motor que arranca."""
    o = np.zeros(int(1.6 * SR)); tt = T(0.18); put(o, lp(rng.normal(0, 1, len(tt)), 700) * env(len(tt), 0.002, 0.05) * 0.9, 0.0)
    t2 = T(1.3); put(o, (np.sin(2 * np.pi * 60 * t2) * 0.2 + bp(rng.normal(0, 1, len(t2)), 200, 900) * 0.08) * np.minimum(1, t2 / 0.3) * np.minimum(1, (1.3 - t2) / 0.3), 0.15)
    return o
def ventilador(d=2.0):
    """Ventilador de tierra caliente: soplo con aspas."""
    tt = T(d); n = lp(bp(rng.normal(0, 1, len(tt)), 150, 3000), 2200) * (0.7 + 0.3 * np.sin(2 * np.pi * 14 * tt))
    f = min(int(0.3 * SR), len(tt) // 4); a = np.ones(len(tt)); a[:f] = np.linspace(0, 1, f); a[-f:] = np.linspace(1, 0, f); return n * a * 0.35
FX.update({"plip": plip, "plip_muchos": plip_muchos, "plip_largo": lambda: plip_muchos(2.6, 26), "reloj_avanza": reloj_avanza, "reloj_largo": lambda: reloj_avanza(2.4, 16),
           "micro_hum": micro_hum, "micro_largo": lambda: micro_hum(4.0), "micro_ding": micro_ding, "nevera": nevera, "ventilador": ventilador})
# ==== fin recalentado ====
# ==== 24-dic regalos_peligro ====
def _buf(d): return np.zeros(int(d * SR))
def _at(o, sig, t0, g=1.0):
    i = int(t0 * SR); j = min(len(o), i + len(sig)); o[i:j] += sig[:j - i] * g
def papel_rasga(d=0.55):
    """Papel de regalo que se rasga de un tirón: crepitar seco de fibras (ráfagas cortas de ruido agudo) que acelera y se corta."""
    o = _buf(d + 0.15); tt = 0.0
    while tt < d:
        m = int(rng.uniform(0.004, 0.014) * SR); x = bp(rng.normal(0, 1, m), 1800, 9000) * env(m, 0.0005, 0.004) * rng.uniform(0.4, 1.0)
        _at(o, x, tt); tt += rng.uniform(0.004, 0.02) * (1 - 0.5 * tt / d)
    n = T(d); _at(o, bp(rng.normal(0, 1, len(n)), 2500, 7000) * np.sin(np.pi * n / d) ** 0.6 * 0.18, 0.0)
    return _pad(o * 0.8)
def gluglu(d=1.0):
    """Agua que cae en un vaso de vidrio: chorro de ruido + burbujitas que suben de tono mientras se llena."""
    tt = T(d); o = lp(bp(rng.normal(0, 1, len(tt)), 300, 3500), 2600) * np.sin(np.pi * tt / d) ** 0.4 * 0.35
    for k in range(int(d * 18)):
        t0 = k / 18 + rng.uniform(0, 0.03); m = int(0.04 * SR); tb = T(0.04)[:m]; f = 500 + 900 * t0 / d + rng.uniform(-60, 60)
        _at(o, np.sin(2 * np.pi * (f + 2500 * tb) * tb) * env(m, 0.001, 0.012) * 0.35, t0)
    return _pad(o)
def squish(d=0.9):
    """Bolitas de hidrogel que se hinchan: chapoteo gelatinoso grave que sube (barrido de filtro sobre ruido + glup)."""
    tt = T(d); o = np.zeros(len(tt)); n = rng.normal(0, 1, len(tt)); seg = int(0.02 * SR)
    for i in range(0, len(tt) - seg, seg):
        f = 180 + 900 * (i / len(tt)) ** 1.5; o[i:i + seg] = bp(n[i:i + seg], f, f * 2.2)
    m = int(0.12 * SR); tb = T(0.12)[:m]
    _at(o, np.sin(2 * np.pi * (140 + 400 * tb / 0.12) * tb) * env(m, 0.003, 0.05) * 0.9, d * 0.55)
    return _pad(o * np.sin(np.pi * tt / d) ** 0.5 * 0.7)
def clac():
    """Dos imanes que se encuentran: zumbido que se acerca y ¡CLAC! metálico seco con un tintineo corto."""
    o = _buf(0.9); tt = T(0.35); a = np.linspace(0, 1, len(tt)) ** 3
    _at(o, bp(rng.normal(0, 1, len(tt)), 2000, 6000) * a * 0.15, 0.0)
    m = int(0.25 * SR); t2 = T(0.25)[:m]
    hit = sum(np.sin(2 * np.pi * f * t2) * env(m, 0.0003, dd) * g for f, dd, g in ((2350, 0.03, 0.7), (3870, 0.02, 0.5), (5600, 0.015, 0.4), (820, 0.04, 0.6)))
    _at(o, hit + hp(rng.normal(0, 1, m), 3000) * env(m, 0.0002, 0.004) * 1.4 + lp(rng.normal(0, 1, m), 250) * env(m, 0.001, 0.02) * 0.7, 0.35)
    return _pad(o)
def siseo_pila(d=1.6):
    """La pila quemando: siseo de vapor con chisporroteo fino (como algo caliente sobre algo mojado)."""
    tt = T(d); o = hp(rng.normal(0, 1, len(tt)), 3500) * (0.5 + 0.5 * np.sin(np.pi * tt / d)) * 0.22
    for k in range(int(d * 40)):
        t0 = rng.uniform(0, d - 0.02); m = int(0.003 * SR); _at(o, hp(rng.normal(0, 1, m), 4000) * rng.uniform(0.2, 0.7), t0)
    f = int(0.15 * SR); o[:f] *= np.linspace(0, 1, f); o[-f:] *= np.linspace(1, 0, f); return _pad(o)
def bip_juguete(n=4, gap=0.16):
    """Juguete con luces: bips cuadrados de juguete barato subiendo de tono."""
    o = _buf(n * gap + 0.3)
    for i in range(n):
        tb = T(0.1); f = 880 * (1.26 ** (i % 4)); sq = np.sign(np.sin(2 * np.pi * f * tb)); _at(o, lp(sq, 4000) * env(len(tb), 0.002, 0.05) * 0.4, i * gap)
    return _pad(o)
FX.update({"papel_rasga": papel_rasga, "papel_rasga_largo": lambda: papel_rasga(0.9), "gluglu": gluglu, "squish": squish, "squish_largo": lambda: squish(1.6),
           "clac": clac, "siseo_pila": siseo_pila, "siseo_largo": lambda: siseo_pila(2.6), "bip_juguete": bip_juguete})
# ==== fin regalos_peligro ====
# ==== 24-dic ano_viejo ====
def periodico(d=0.9):
    """Periódico que se abre: papel delgado que cruje y aletea, con un golpe suave al quedar extendido."""
    tt = T(d); o = bp(rng.normal(0, 1, len(tt)), 700, 6500) * (0.35 + 0.65 * np.abs(np.sin(2 * np.pi * 6.5 * tt)) ** 2) * np.sin(np.pi * tt / d) ** 1.2 * 0.5
    for k in range(22): m = int(0.008 * SR); put(o, hp(rng.normal(0, 1, m), 3000) * env(m, 0.0002, 0.002) * rng.uniform(0.2, 0.8), rng.uniform(0.05, d - 0.1))
    m = int(0.06 * SR); put(o, lp(rng.normal(0, 1, m), 900) * env(m, 0.001, 0.015) * 0.9, d * 0.82); return o
def esfero(d=0.8):
    """Esfero de tinta azul que encierra un aviso: un trazo redondo, fino y rápido sobre papel periódico."""
    tt = T(d); v = 0.45 + 0.55 * np.abs(np.sin(2 * np.pi * (1.0 / d) * tt * np.pi / 2)) ** 0.6
    return bp(rng.normal(0, 1, len(tt)), 2200, 7500) * v * np.minimum(1, np.minimum(tt / 0.03, (d - tt) / 0.05)) * 0.42
def silla_cruje(d=0.7):
    """Silla plástica que cruje con un peso encima: chirrido corto del plástico que se dobla."""
    tt = T(d); f = 260 + 120 * np.sin(np.pi * tt / d); pul = np.maximum(0, np.sin(2 * np.pi * np.cumsum(f * 0.5) / SR)) ** 10
    return bp(pul * rng.normal(1, 0.3, len(tt)), 400, 3800) * np.sin(np.pi * tt / d) ** 0.8 * 1.8
def aserrin(d=1.2):
    """Aserrín que se sale y cae al piso: granitos finos que siseen."""
    tt = T(d); o = bp(rng.normal(0, 1, len(tt)), 2500, 9000) * np.sin(np.pi * tt / d) ** 1.5 * 0.12
    for k in range(int(d * 90)): m = int(0.004 * SR); put(o, hp(rng.normal(0, 1, m), 3500) * env(m, 0.0002, 0.0012) * rng.uniform(0.05, 0.35), rng.uniform(0, d))
    return o
def respira_relleno(n=2, gap=2.1):
    """El muñeco respira: aire lento y apagado a través del relleno (soplo grave + crujido de paja y aserrín al subir el pecho)."""
    o = np.zeros(int((n * gap + 0.4) * SR))
    for i in range(n):
        d = 1.6; tt = T(d); x = lp(bp(rng.normal(0, 1, len(tt)), 180, 1400), 900) * np.sin(np.pi * tt / d) ** 1.8
        put(o, x * 0.9, i * gap)
        for k in range(16): m = int(0.01 * SR); put(o, bp(rng.normal(0, 1, m), 1500, 6000) * env(m, 0.0003, 0.004) * rng.uniform(0.1, 0.4), i * gap + rng.uniform(0.1, 0.9))
    return o
FX.update({"periodico": periodico, "esfero": esfero, "esfero_corto": lambda: esfero(0.45), "silla_cruje": silla_cruje, "aserrin": aserrin, "aserrin_corto": lambda: aserrin(0.6),
           "respira_relleno": respira_relleno, "respira_uno": lambda: respira_relleno(1)})
# ==== fin ano_viejo ====
# --- abejas ---
def abeja(d=1.2, f0=None):
    """Una abeja que pasa cerca: aleteo de ~230 Hz (más grave y «gordo» que el mosquito), tono que tiembla y se acerca/aleja."""
    tt = T(d); j = lp(rng.normal(0, 1, len(tt)), 4); j = j / (np.abs(j).max() + 1e-9)
    f = (f0 or rng.uniform(215, 250)) * (1 + 0.05 * j) * np.interp(tt, [0, d * 0.5, d], [1.06, 1.0, 0.9]); ph = 2 * np.pi * np.cumsum(f) / SR
    v = sum(np.sin(k * ph) * (0.9 ** k) / k ** 0.6 for k in range(1, 14)); v *= 0.85 + 0.15 * np.sin(2 * np.pi * 31 * tt)
    return bp(v, 180, 4200) * np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 1.2 * 0.22
def abejas_nube(d=3.0, n=22):
    """Enjambre de abejas: muchos aleteos desafinados entre 190 y 290 Hz que se montan; entra y sale suave."""
    tt = T(d); o = np.zeros(len(tt))
    for k in range(n):
        j = lp(rng.normal(0, 1, len(tt)), 2.5); j = j / (np.abs(j).max() + 1e-9); f = rng.uniform(190, 290) * (1 + 0.05 * j); ph = 2 * np.pi * np.cumsum(f) / SR
        v = sum(np.sin(m * ph) * (0.85 ** m) for m in range(1, 9))
        o += v * (0.55 + 0.45 * np.sin(2 * np.pi * rng.uniform(0.2, 0.8) * tt + rng.uniform(0, 6)))
    return bp(o, 170, 4500) * 0.03 * np.minimum(1, np.minimum(tt / 0.5, (d - tt) / 0.6))
def picadura():
    """Una picadura: zumbido que se corta + «tsk» seco del aguijón."""
    o = np.zeros(int(0.5 * SR)); put(o, abeja(0.28, 260) * 1.4, 0)
    m = int(0.05 * SR); put(o, hp(rng.normal(0, 1, m), 2500) * env(m, 0.0005, 0.008) * 0.9 + np.sin(2 * np.pi * 2200 * T(0.05)) * env(m, 0.0005, 0.01) * 0.3, 0.27)
    return o
def picaduras(d=1.4, n=12):
    """Muchas picaduras que se aceleran."""
    o = np.zeros(int((d + 0.5) * SR))
    for i in range(n):
        tq = d * (i / n) ** 0.75; m = int(0.05 * SR)
        put(o, hp(rng.normal(0, 1, m), 2500) * env(m, 0.0005, 0.008) * rng.uniform(0.5, 0.9), tq)
    put(o, abejas_nube(d + 0.4, 10) * 1.3, 0); return o
def glub(d=1.0):
    """Algo que se hunde en el río: burbujas graves que bajan de tono."""
    o = np.zeros(int((d + 0.2) * SR))
    for i in range(7):
        tq = d * i / 7; dd = 0.14; tt = T(dd); f = rng.uniform(140, 260) * (1 - 0.4 * tt / dd); ph = 2 * np.pi * np.cumsum(f) / SR
        put(o, np.sin(ph) * env(len(tt), 0.004, 0.05) * (1 - i / 9) * 0.8, tq)
    return lp(o, 1200)
FX.update({"abeja": abeja, "abeja_corta": lambda: abeja(0.7), "abejas_nube": abejas_nube, "abejas_larga": lambda: abejas_nube(5.0, 26), "abejas_corta": lambda: abejas_nube(1.6, 14),
           "picadura": picadura, "picaduras": picaduras, "picaduras_largo": lambda: picaduras(2.4, 26), "glub": glub})
# --- fin abejas ---
# --- verdad_mito ---
def tiza(d=0.9, v=5.0):
    """Tiza que raya el tablero: ruido rasposo agudo con granitos, a golpes de trazo (v trazos por segundo)."""
    tt = T(d); tr = 0.35 + 0.65 * np.abs(np.sin(np.pi * v * tt)) ** 0.7
    o = bp(rng.normal(0, 1, len(tt)), 1800, 8500) * tr * np.minimum(1, np.minimum(tt / 0.02, (d - tt) / 0.05)) * 0.45
    for k in range(int(d * 60)): m = int(0.003 * SR); put(o, hp(rng.normal(0, 1, m), 3000) * env(m, 0.0002, 0.001) * rng.uniform(0.1, 0.5), rng.uniform(0, d - 0.01))
    return o
def tiza_golpe(g=1.0):
    """La punta de la tiza golpea el tablero: toc seco de madera hueca con un chasquido arriba."""
    m = int(0.25 * SR); tt = T(0.25)
    x = lp(rng.normal(0, 1, m), 1400) * env(m, 0.0005, 0.02) * 1.2 + np.sin(2 * np.pi * 190 * tt) * env(m, 0.001, 0.05) * 0.6
    c = int(0.01 * SR); x[:c] += hp(rng.normal(0, 1, c), 3500) * env(c, 0.0002, 0.002) * 0.6; return x * g
def tiza_sello():
    """Sello de tiza (VERDAD / MITO): golpe fuerte de la tiza contra el tablero y el círculo rayado de una pasada."""
    o = np.zeros(int(0.75 * SR)); put(o, tiza_golpe(1.4), 0.0); put(o, tiza(0.42, 4), 0.05); return o
def borrador(d=0.8):
    """Borrador de fieltro que limpia la pizarra: soplo ancho y grave que va y viene, con polvillo."""
    tt = T(d); sw = np.abs(np.sin(np.pi * 2.5 * tt / d * 2)) ** 0.8
    return bp(rng.normal(0, 1, len(tt)), 300, 4200) * sw * np.sin(np.pi * tt / d) ** 0.7 * 0.5
def tic_cuenta(n=3, gap=0.31):
    """Cuenta 3-2-1: tic de madera (bloque) cada gap s, el último más alto."""
    o = np.zeros(int((n * gap + 0.3) * SR))
    for i in range(n):
        m = int(0.08 * SR); tt = T(0.08); f = 1250 if i < n - 1 else 1650
        put(o, (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * 2.7 * f * tt)) * env(m, 0.0004, 0.018) * 0.7, i * gap)
    return o
def tiza_puntos(n=14, gap=0.06):
    """Muchos toquecitos de tiza seguidos (aparecen las siluetas una por una)."""
    o = np.zeros(int((n * gap + 0.3) * SR))
    for i in range(n): put(o, tiza_golpe(rng.uniform(0.45, 0.7)), i * gap)
    return o
FX.update({"latido_uno": heart, "tiza": tiza, "tiza_corta": lambda: tiza(0.45), "tiza_larga": lambda: tiza(1.6), "tiza_golpe": tiza_golpe, "tiza_sello": tiza_sello,
           "borrador": borrador, "tic_cuenta": tic_cuenta, "tiza_puntos": tiza_puntos})
# --- fin verdad_mito ---
# --- resenas_finca ---
def agua_piscina(d=36.0):
    """Piscina de noche: agua que lame el borde (oleaje chiquito, lento) + el filtro/bomba que zumba bajito y gorgotea en el desagüe."""
    tt = T(d); n = len(tt)
    lap = lp(rng.normal(0, 1, n), 700) * (0.35 + 0.65 * np.clip(np.sin(2 * np.pi * 0.37 * tt) * np.sin(2 * np.pi * 0.23 * tt + 1) + 0.3, 0, 1)) * 0.5
    for k in range(int(d * 1.6)):
        m = int(rng.uniform(0.12, 0.3) * SR); put(lap, bp(rng.normal(0, 1, m), 300, 1800) * np.sin(np.pi * np.arange(m) / m) ** 2 * rng.uniform(0.15, 0.45), rng.uniform(0, d - 0.4))
    hum = (np.sin(2 * np.pi * 100 * tt) + 0.5 * np.sin(2 * np.pi * 200 * tt) + 0.2 * np.sin(2 * np.pi * 300 * tt)) * 0.035
    gur = bp(rng.normal(0, 1, n), 500, 2500) * (np.sin(2 * np.pi * 2.3 * tt) > 0.6) * 0.05
    o = lap + hum + gur; f = int(0.6 * SR); o[:f] *= np.linspace(0, 1, f); o[-f:] *= np.linspace(1, 0, f); return o
def scroll_app(d=0.35):
    """Dedo que hace scroll en la app: roce suave del vidrio + clic chiquito al frenar."""
    tt = T(d); o = bp(rng.normal(0, 1, len(tt)), 1500, 7000) * np.sin(np.pi * tt / d) ** 2 * 0.25
    m = int(0.012 * SR); put(o, hp(rng.normal(0, 1, m), 3000) * env(m, 0.0003, 0.003) * 0.6, d * 0.85); return o
def gota_vidrio(f=2300):
    """Gota de agua que cae sobre la pantalla del celular: toque seco en el vidrio + una resonancia cortica."""
    tt = T(0.25); o = np.sin(2 * np.pi * f * tt * (1 - 0.15 * tt / 0.25)) * env(len(tt), 0.0005, 0.03) * 0.5
    m = int(0.006 * SR); put(o, bp(rng.normal(0, 1, m), 2500, 8000) * env(m, 0.0002, 0.0015) * 1.0, 0.0)
    m = int(0.08 * SR); put(o, lp(rng.normal(0, 1, m), 900) * env(m, 0.001, 0.02) * 0.4, 0.0); return o
def gotas_vidrio(n=9, gaps=(0, 0.55, 1.1, 1.45, 1.8, 2.05, 2.3, 2.6, 2.9)):
    o = np.zeros(int(3.4 * SR))
    for i in range(n): put(o, gota_vidrio(2000 + 160 * (i % 4)) * (0.8 + 0.2 * (i % 2)), gaps[i])
    return o
FX.update({"agua_piscina": agua_piscina, "scroll_app": scroll_app, "gota_vidrio": gota_vidrio, "gotas_vidrio": gotas_vidrio})
# --- fin resenas_finca ---

# ---------- perfil de sonido según el contenido (engine/sonidos.py) ----------
# Diego (13-dic): «hay un sonido de fondo todo raro… que cada sonido de video sea acorde al contenido».
# Ya no hay música sintetizada (beat, cajita, tense, piano… se ignoran): la cama es el ambiente REAL del lugar del video
# y los efectos sintetizados que tienen equivalente grabado se cambian por el grabado.
_os_ = __import__("os"); sys.path.insert(0, _os_.path.dirname(_os_.path.abspath(__file__)))
import sonidos
PERFIL = getattr(G, "PERFIL", None) or ("casa_noche" if getattr(G, "STYLE", "") == "3d" else "datos")
PF = sonidos.PERFILES[PERFIL]
SUAVE = PERFIL in ("selva_pelea", "rio_pelea", "espacio", "oceano", "datos", "estadio", "playa", "ciudad", "fiesta", "selva", "parque_hormigas", "trineo_navidad", "caida_tierra", "multitud_salta", "noche_mosquitos", "concurso_mentira", "cielo_globos", "desvelo_noche", "polvora_noche", "cocina_recalentado", "regalos_abiertos", "enjambre_abejas", "salon_tiza", "sol_apagado", "boton_rojo")   # no es de terror
REALFX = {"creak": "puerta_chirrido", "lock": "cerradura", "heart": "latido", "ladrido": "perro", "aullido": "lobo",
          "burbujas": "burbujas", "relincho": "caballo", "whoosh": "swoosh", "pop": "pop", "ping": "bloop",
          "boom": "suspenso_golpe", "boom_s": ("aterriza" if SUAVE else "soft-horror-hit-drum-564"), "grito": "monsters-scream-1958",
          "growl": "terrifying-creature-breath-2234", "campana": "reloj_campanada", "alerta": "alarma", "buzz": "tono_telefono"}
SYNTH_MUSIC = {"beat", "beat2", "cajita", "tense", "dark", "piano", "warm"}
hits = []
for sc, lst in getattr(G, "CUES", {}).items():
    if sc not in IDX: continue
    for tok, kind, g in lst:
        tw = W(sc, tok)
        if kind in REALFX: kind = "r:" + REALFX[kind]
        if kind.startswith("r:"):
            nm, _, dur = kind[2:].partition("#")        # "r:clave#1.5" = solo los primeros 1,5 s (con salida suave), para grabaciones largas
            x = real(nm)
            if dur:
                i0 = int(np.argmax(np.abs(x) > 0.08)); x = x[max(0, i0 - 200):i0 + int(float(dur) * SR)].copy(); f = min(int(0.25 * SR), len(x) // 3); x[-f:] *= np.linspace(1, 0, f)
            add(x, tw - 0.05, g * 0.8, 0.12)
            if g >= 0.95: hits.append(tw)
            continue
        if kind == "riser_end": add(FX[kind](), tw - 1.2, g, 0.4)
        else: add(FX[kind](), tw - 0.1, g, 0.2)
# ruleta de leyendas: un clic cada vez que el puntero cruza una porción
if getattr(G, "RULETA", None) and G.RULETA["scene"] in IDX:
    import os as _os; sys.path.insert(0, _os.path.dirname(_os.path.abspath(__file__)))
    import leyendas
    R_ = G.RULETA; t0 = S(R_["scene"]) - 0.35 + R_["start"] if IDX[R_["scene"]] else R_["start"]
    m = int(0.03 * SR); clk = hp(rng.normal(0, 1, m), 2000) * env(m, 0.0005, 0.006) * 1.2 + np.sin(2 * np.pi * 1800 * T(0.03)) * env(m, 0.0005, 0.01) * 0.6
    for tk in leyendas.ticks(R_["dur"], R_["target"]): add(clk, t0 + tk, 0.55, 0.05)
    add(riser(R_["dur"], 120, 700) * 0.5, t0, 0.5, 0.3)
# entrada (gancho) y transiciones del perfil — reales, nada de ruido sintetizado entre escenas
add(real(PF["entrada"]), 0.0, 0.55, 0.1)
if PF["trans"]:
    last = 0.0
    for l in TL[1:]:
        if l["start"] - last > 2.0: add(real(PF["trans"]), l["start"] - 0.25, 0.22, 0.05); last = l["start"]
for x, a, b in TL[-1]["words"]:
    if clean(x) in ("a", "b"): add(real("pop"), a - 0.1, 0.5, 0.05)

# ---------- cama de ambiente: el lugar del video, continuo (sin cortes por escena ni bombeo) ----------
def loop(name, n):
    x = real(name); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9)
    if len(x) > SR * 2:     # empalme suave del bucle para que no se note el corte
        f = int(0.5 * SR); x = x.copy(); x[:f] = x[:f] * np.linspace(0, 1, f) + x[-f:] * np.linspace(1, 0, f); x = x[:-f]
    return np.tile(x, int(np.ceil(n / len(x))) + 1)[:n]
mus = np.zeros(N)
for nm, gg in PF["camas"]: mus += loop(nm, N) * gg
fi = min(int(1.0 * SR), N // 4); mus[:fi] *= np.linspace(0.3, 1, fi); mus[-fi:] *= np.linspace(1, 0, fi)
secs = getattr(G, "MUSIC", {}).get(PART, [])
bounds = [(S(sc) - 0.3 if i else 0.0, kind) for i, (sc, kind) in enumerate(secs)] + [(END, None)]
for (a, kind), (b, _) in zip(bounds, bounds[1:]):          # capas extra por tramo (solo grabadas: "amb:clave+clave")
    if not kind or kind in SYNTH_MUSIC or not kind.startswith("amb:"): continue
    ia, ib = int(max(0, a) * SR), int(b * SR); fade = np.ones(ib - ia); fl = min(int(0.8 * SR), len(fade) // 3)
    fade[:fl] = np.linspace(0, 1, fl); fade[-fl:] = np.linspace(1, 0, fl)
    for j, nm in enumerate(kind[4:].split("+")): mus[ia:ib] += loop(nm, ib - ia) * fade * (0.8 if j == 0 else 0.5)

# ---------- mezcla ----------
dip = np.ones(N)
for h in hits:
    a, b = int((h - 0.5) * SR), int(h * SR)
    if a > 0: dip[a:b] = np.minimum(dip[a:b], np.linspace(1, 0.15, b - a))
for sc, tok, sec in getattr(G, "SILENCE", {}).get(PART, []):   # silencio del ambiente antes del susto
    if sc in IDX:
        tw = W(sc, tok); a, b = int((tw - sec) * SR), int((tw - 0.04) * SR); f = int(0.25 * SR)
        dip[a:b] = np.minimum(dip[a:b], 0.05); dip[a - f:a] = np.minimum(dip[a - f:a], np.linspace(1, 0.05, f))
dip = np.convolve(dip, np.ones(441) / 441, mode="same")
sr, v = wavfile.read(f"{B}/voz.wav"); v = v.astype(float) / 32768; v = np.pad(v, (0, max(0, N - len(v))))[:N]
vr = np.sqrt(np.mean(v[np.abs(v) > 0.01] ** 2)) + 1e-9                       # nivel de la voz cuando habla
# envolvente de la voz suavizada (ataque ~80 ms, suelta ~450 ms) para bajar el ambiente sin que "respire"
e = np.abs(v); hop = 441; m = len(e) // hop; ef = e[:m * hop].reshape(m, hop).max(1)
sm = np.zeros(m); k = 0.0
for i in range(m):
    k = k + (ef[i] - k) * (0.45 if ef[i] > k else 0.035); sm[i] = k
duck = 1 - 0.45 * np.clip(sm / (np.percentile(ef, 90) + 1e-9), 0, 1)
duck = np.repeat(duck, hop); duck = np.pad(duck, (0, N - len(duck)), mode="edge")[:N]
BED_DB = -17 if SUAVE else -14                                                 # ambiente bajo la voz; en terror un poco más presente
bed = mus * vr * 10 ** (BED_DB / 20) * duck * dip
ir_t = np.arange(int(1.8 * SR)) / SR; ir = rng.normal(0, 1, len(ir_t)) * np.exp(-ir_t * 3.5); ir = lp(ir, 5000); ir /= np.abs(ir).sum() / 30
fx = out + fftconvolve(rev, ir)[:N] * 0.25
pk = np.percentile(np.abs(fx[np.abs(fx) > 1e-4]), 99.9) if np.any(np.abs(fx) > 1e-4) else 1.0
fx = fx / (pk + 1e-9) * np.abs(v).max() * 0.85
fx = np.where(np.abs(fx) > 0.6, np.sign(fx) * (0.6 + 0.4 * np.tanh((np.abs(fx) - 0.6) / 0.4)), fx)   # limita solo los picos
fx *= 1 - 0.3 * np.clip((1 - duck) / 0.45, 0, 1)                    # efectos un poco más bajos mientras habla
# ---------- el narrador SIEMPRE se entiende (Diego 13-dic: «a veces no deja escuchar al narrador») ----------
# Se separa el fondo (ambiente + efectos) en 3 bandas. En cada ventana de 50 ms donde hay voz, la banda de la voz (250–4000 Hz)
# del fondo se baja lo necesario para quedar al menos SNR dB debajo de la voz; graves y agudos se bajan menos,
# así los golpes conservan el "pum" sin tapar las palabras. Fuera de la voz el fondo suena completo.
SNR = getattr(G, "SNR_VOZ", 14)          # ambiente: siempre muy por debajo de la voz
SNR_FX = getattr(G, "SNR_FX", 3)         # golpes/efectos: cortos y con fuerza, pero sin pasar por encima de la palabra
vm = bp(v, 250, 4000)
H = 2205; M = N // H
def wr(x): return np.sqrt(np.mean(x[:M * H].reshape(M, H) ** 2, 1)) + 1e-9
rv = wr(vm)
habla = rv > np.percentile(rv, 95) * 0.12
habla = np.convolve(habla.astype(float), np.ones(5), mode="same") > 0      # incluye 100 ms antes y después de cada palabra
piso = np.percentile(rv[habla], 20) if habla.any() else 1e-3
def proteger(x, snr, side_mult, keep_low):
    lo_ = lp(x, 250); hi_ = hp(x, 4000); mid_ = x - lo_ - hi_
    gm = np.where(habla, np.minimum(1.0, rv.clip(piso) / (wr(mid_) * 10 ** (snr / 20))), 1.0)
    gm = np.minimum.reduce([np.roll(gm, k) for k in (-2, -1, 0, 1, 2)])     # se adelanta 100 ms
    sm_ = np.empty(M); k = 1.0
    for i in range(M):                                                       # suelta lenta (~250 ms), sin bombeo
        k = gm[i] if gm[i] < k else k + (gm[i] - k) * 0.2; sm_[i] = k
    g = np.interp(np.arange(N), np.arange(M) * H + H / 2, sm_)
    return mid_ * g + hi_ * np.minimum(1, g * side_mult) + lo_ * (1 if keep_low else np.minimum(1, g * side_mult))
bg = proteger(bed, SNR, 2.5, False) + proteger(fx, SNR_FX, 2.0, True)   # los graves de los golpes quedan enteros
final = v + bg
rb2 = wr(bp(bg, 250, 4000)); m_ = rv > np.percentile(rv, 95) * 0.3        # ventanas con palabra sonando
if m_.any(): print(f"voz sobre el fondo (banda de voz, mientras habla): mediana {np.median(20 * np.log10(rv[m_] / rb2[m_])):.1f} dB, peor 5 % {np.percentile(20 * np.log10(rv[m_] / rb2[m_]), 5):.1f} dB")
final /= np.abs(final).max() / 0.95
wavfile.write(f"{B}/mix.wav", SR, (final * 32767).astype(np.int16)); print(PART, "mix ok", PERFIL)
