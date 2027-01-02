"""Base de sonido para las historias 3D: efectos grabados, ambientes, instrumentos sampleados y mezcla con la voz siempre por encima.
Cada historia tiene su stories/<slug>/sonido.py:   from sonido_base import *; iniciar(__file__); … ; mezclar("<slug>_p1.m4a", silencios=[(a, b, k)], corte=t)
Efectos: repo GFXER/sfx-library (Mixkit/CC0). Instrumentos: FluidR3 GM (MIT) y piano Salamander (dominio público). Nada de esto se sube suelto al repo."""
import os, subprocess, json, math
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt, fftconvolve
SR = 44100; CA = "/home/claude/assets/son"; RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); os.makedirs(CA, exist_ok=True)
class E: pass
def iniciar(f):
    E.D = os.path.dirname(os.path.abspath(f)); E.TL = json.load(open(f"{E.D}/build/p1/timeline.json")); E.END = E.TL["END"]; E.N = int(E.END * SR); E.L = E.TL["lines"]
    E.fxb = np.zeros(E.N + SR * 8); E.rev = np.zeros(E.N + SR * 8); E.amb = np.zeros(E.N); E.mus = np.zeros(E.N + SR * 8); E.mrev = np.zeros(E.N + SR * 8); return E.END
def ln(sc, n=0): return [l for l in E.L if l["scene"] == sc][n]
def pal(sc, x):
    for l in E.L:
        if l["scene"] == sc:
            for w in l["words"]:
                if x in w[0].lower(): return w[1]
    raise KeyError((sc, x))
def baja(url, f):
    if not os.path.exists(f):
        os.makedirs(os.path.dirname(f), exist_ok=True)
        if subprocess.run(["curl", "-sfL", "-m", "60", "-o", f, url]).returncode: raise SystemExit("no se pudo bajar " + url)
    return f
_c = {}
def leer(f):
    if f not in _c:
        w = f"{CA}/wav/" + f.replace("/", "_") + ".wav"; os.makedirs(f"{CA}/wav", exist_ok=True)
        if not os.path.exists(w): subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f, "-ar", str(SR), "-ac", "1", w], check=True)
        _c[f] = sf.read(w)[0].astype(float)
    return _c[f]
def real(p):
    p = p.replace("m:", "mixkit__"); p = p if p.endswith(".mp3") else p + ".flac"; x = leer(baja("https://raw.githubusercontent.com/GFXER/sfx-library/HEAD/skills/sfx-library/sounds/" + p, f"{CA}/fx/{p}")); return x / (np.abs(x).max() + 1e-9)
def filt(x, t, f, o=2): return sosfiltfilt(butter(o, f, t, fs=SR, output="sos"), x)
def fx(p, t, g=.6, dur=None, tono=1.0, lp=None, hp=None, ini=None, r=.12, sal=.12, ent=0):
    x = real(p) if isinstance(p, str) else p; i = int(np.argmax(np.abs(x) > .06)) if ini is None else int(ini * SR); x = x[max(0, i - 150):]
    if tono != 1: x = np.interp(np.arange(0, len(x) - 1, tono), np.arange(len(x)), x)
    if dur: x = x[:int(dur * SR)].copy()
    x = x.copy(); k = min(len(x) // 2, int(sal * SR)); x[-k:] *= np.linspace(1, 0, k)
    if ent: k = min(len(x) // 2, int(ent * SR)); x[:k] *= np.linspace(0, 1, k)
    if lp: x = filt(x, "low", lp)
    if hp: x = filt(x, "high", hp)
    a = max(0, int(t * SR)); b = min(len(E.fxb), a + len(x)); E.fxb[a:b] += x[:b - a] * g; E.rev[a:b] += x[:b - a] * g * r
def seno(f, d, g=1, vib=0): t = np.arange(int(d * SR)) / SR; e = np.minimum(1, np.minimum(t / .02, (d - t) / .05)); return np.sin(2 * np.pi * f * t + vib * np.sin(2 * np.pi * 5 * t)) * e * g
def cama(p, a, b, g, lp=None, hp=None, ini=0, f=.12, sube=None):
    n = int((b - a) * SR)
    if isinstance(p, str): x = real(p); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * .05; q = int(ini * SR); x = np.tile(x[q:] if len(x) > q + n else x, 2 + n // max(1, len(x) - q))[:n].copy()
    else: x = p[:n].copy()
    if lp: x = filt(x, "low", lp)
    if hp: x = filt(x, "high", hp)
    if sube: x *= np.interp(np.arange(n) / SR, [s[0] - a for s in sube], [s[1] for s in sube])
    k = min(int(f * SR), n // 2); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k); i = max(0, int(a * SR)); m = min(E.N - i, n); E.amb[i:i + m] += x[:m] * g
def cabina(d, agudo=1.0, sem=2):                                         # zumbido de cabina de avión: ruido grave + turbinas
    n = int(d * SR) + SR; r = np.random.default_rng(sem).normal(0, 1, n); a = filt(r, "low", 260); a /= a.std(); b = filt(r, "band", [500, 1900]); b /= b.std(); t = np.arange(n) / SR
    return .036 * a + .010 * agudo * b + .010 * np.sin(2 * np.pi * 118 * t + .4 * np.sin(2 * np.pi * .7 * t)) + .006 * np.sin(2 * np.pi * 121.3 * t)
NOM = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"]
def muestra(inst, m):
    if inst == "piano":
        b = {0: "C", 3: "Ds", 6: "Fs", 9: "A"}; k = min(range(m - 2, m + 3), key=lambda q: (abs(q - m) if q % 12 in b else 99)); f = baja(f"https://raw.githubusercontent.com/Tonejs/audio/master/salamander/{b[k % 12]}{k // 12 - 1}.mp3", f"{CA}/piano/{k}.mp3"); return leer(f), 2 ** ((m - k) / 12)
    f = baja(f"https://raw.githubusercontent.com/gleitz/midi-js-soundfonts/gh-pages/FluidR3_GM/{inst}-mp3/{NOM[m % 12]}{m // 12 - 1}.mp3", f"{CA}/{inst}/{m}.mp3"); return leer(f), 1.0
def nota(inst, m, t, d, v=.5, at=.0, lp=None, r=.25):
    x, k = muestra(inst, m); x = x / (np.abs(x).max() + 1e-9); i = int(np.argmax(np.abs(x) > .02)); x = x[i:]
    if k != 1: x = np.interp(np.arange(0, len(x) - 1, k), np.arange(len(x)), x)
    n = int((d + .25) * SR); x = x[:n].copy(); e = min(len(x), int(.25 * SR)); x[-e:] *= np.linspace(1, 0, e) ** 1.5
    if at: q = min(len(x), int(at * SR)); x[:q] *= np.linspace(0, 1, q)
    if lp: x = filt(x, "low", lp)
    a = int(t * SR)
    if a < 0 or a >= len(E.mus): return
    b = min(len(E.mus), a + len(x)); E.mus[a:b] += x[:b - a] * v; E.mrev[a:b] += x[:b - a] * v * r
def acorde(inst, ms, t, d, v, **k): [nota(inst, m, t, d, v, **k) for m in ms]
def mezclar(salida, silencios=(), corte=None, musica=-6, gfx=.70, gamb=1.0):
    fv = f"{E.D}/build/p1/voz.wav"; mudo = not os.path.exists(fv); v = np.zeros(E.N) if mudo else sf.read(fv)[0].astype(float); N = E.N; v = np.pad(v, (0, max(0, N - len(v))))[:N]   # mudo = sin voz todavía: solo música, efectos y ambiente
    rng = np.random.default_rng(1); it = np.arange(int(1.9 * SR)) / SR; ir = rng.normal(0, 1, len(it)) * np.exp(-it * 3.4); ir = filt(ir, "low", 5200); ir /= np.sqrt((ir ** 2).sum())
    FX = (E.fxb + fftconvolve(E.rev, ir)[:len(E.fxb)])[:N]; MU = filt((E.mus + fftconvolve(E.mrev, ir)[:len(E.mus)] * .8)[:N], "high", 45); H = 441; M = N // H
    e = np.abs(v[:M * H]).reshape(M, H).max(1); ev = np.zeros(M); k = 0.0
    for i in range(M): k += (e[i] - k) * (.5 if e[i] > k else .045); ev[i] = k
    ev = np.zeros(M) if mudo else np.clip(ev / np.percentile(ev[ev > .02], 80), 0, 1); up = lambda g: np.interp(np.arange(N), np.arange(M) * H + H / 2, g)
    vr = .11 if mudo else np.sqrt(np.mean(v[np.abs(v) > .02] ** 2)); mr = np.sqrt(np.mean(MU[np.abs(MU) > 1e-3] ** 2)); MU = MU / mr * vr * 10 ** (musica / 20) * up(1 - .52 * ev); FX = np.tanh(FX * 1.25) * gfx * up(1 - .42 * ev); AM = E.amb * gamb * up(1 - .35 * ev)
    sm = np.ones(N); sa = np.ones(N)
    for a, b, q in silencios: sm[int(a * SR):int(b * SR)] = q
    if corte: c = int(corte * SR); sm[c:] = 0; sa[c:] = 0
    w = np.ones(1500) / 1500; MU *= np.convolve(sm, w, "same"); AM *= np.convolve(sa, w, "same")
    if mudo: fin = np.tanh((MU + FX + AM) * 1.15); fin /= np.abs(fin).max() / .95; sf.write(f"{E.D}/build/p1/mix.wav", fin, SR); subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{E.D}/build/p1/mix.wav", "-af", "acompressor=threshold=-27dB:ratio=2:attack=25:release=450:makeup=4dB,alimiter=limit=.84:level=false,loudnorm=I=-14.5:TP=-1.5:LRA=12,aresample=44100,aformat=channel_layouts=stereo", "-c:a", "aac", "-b:a", "192k", f"{RAIZ}/remo/public/{salida}"], check=True); print("audio listo (sin voz)", E.END); return
    banda = lambda x: filt(x, "band", [250, 4000]); rm = lambda x: np.sqrt(np.mean(banda(x)[:M * H].reshape(M, H) ** 2, 1)) + 1e-9
    fo = MU + FX + AM; rv = rm(v); hab = rv > np.percentile(rv, 95) * .12; g = np.where(hab, np.minimum(1, rv / (rm(fo) * 10 ** (9 / 20))), 1); g = np.minimum.reduce([np.roll(g, k) for k in range(-6, 7)]); g = np.convolve(g, np.ones(9) / 9, "same"); mid = banda(fo); fo = fo - mid + mid * up(np.maximum(g, .22))
    fin = v + fo; m_ = rv > np.percentile(rv, 95) * .3; dif = 20 * np.log10(rv[m_] / rm(fo)[m_]); print(f"voz sobre el fondo: mediana {np.median(dif):.1f} dB, peor 5 % {np.percentile(dif, 5):.1f} dB")
    fin /= np.abs(fin).max() / .95; sf.write(f"{E.D}/build/p1/mix.wav", fin, SR)
    for n_, x in (("musica", MU), ("efectos", FX), ("ambiente", AM)): sf.write(f"{E.D}/build/p1/{n_}.wav", np.clip(x * 2, -1, 1), SR)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{E.D}/build/p1/mix.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100,aformat=channel_layouts=stereo", "-c:a", "aac", "-b:a", "192k", f"{RAIZ}/remo/public/{salida}"], check=True); print("audio listo", E.END)
