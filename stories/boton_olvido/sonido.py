"""Sonido de «El botón del olvido»: ambiente de cada lugar + efectos grabados pegados a cada acción + música propia con instrumentos reales sampleados.
Uso: python3 stories/boton_olvido/sonido.py   → remo/public/boton_olvido_p1.m4a (voz siempre por encima)
Efectos: repo GFXER/sfx-library (Mixkit/CC0). Instrumentos: FluidR3 GM (MIT) y piano Salamander (dominio público). Nada de esto se sube suelto al repo."""
import os, subprocess, json, math, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve
SR = 44100; D = os.path.dirname(os.path.abspath(__file__)); RAIZ = f"{D}/../.."; CA = "/home/claude/assets/son"; os.makedirs(CA, exist_ok=True)
TL = json.load(open(f"{D}/build/p1/timeline.json")); END = TL["END"]; N = int(END * SR); L = TL["lines"]
def ln(sc, n=0): return [l for l in L if l["scene"] == sc][n]
def pal(sc, x):
    for l in L:
        if l["scene"] == sc:
            for w in l["words"]:
                if x in w[0].lower(): return w[1]
# mismos tiempos que remo/src/redondos/boton_olvido.ts
tMill, tOlv = pal("s01", "millón"), pal("s01", "olvida"); a2 = ln("s01", 1)["start"] - .06; b0 = ln("s02")["start"] - .16; c0 = ln("s03")["start"] - .12; tP = pal("s03", "presiona") + .16; d0 = ln("s04")["start"] - .16
lv = ln("s04", 1); d3 = lv["end"] + .02; e0 = ln("s05")["start"] - .12; tBar = ln("s05", 1)["start"]; tO = ln("s05", 2)["start"] + .34; f0 = ln("s06")["start"] - .14; tBl = pal("s06", "bloquea") + .22; g0 = ln("s07")["start"] - .10; tO2 = ln("s07")["start"] + .20
h0 = ln("s08")["start"] - .14; h2 = pal("s08", "hay") - .10; i0 = ln("s09")["start"] - .15; i2 = ln("s09", 1)["start"] - .06; i3 = pal("s09", "millones") - .52; dG = (i3 - i2) / 4; j0 = ln("s10")["start"] - .16; tL = ln("s10")["start"]; lm = ln("s11"); k0 = lm["start"] - .24; l0 = lm["end"] + .26
m0 = ln("s12")["start"] - .18; tK = ln("s12")["end"] + .02; n0 = ln("s13")["start"] - .22; o0 = ln("s14")["start"] - .14; p0 = ln("s15")["start"] - .12; p2 = pal("s15", "foto") - .05; tNov = pal("s15", "novio"); p3 = ln("s15", 1)["end"] - .18; q0 = ln("s16")["start"] - .20; tBo = pal("s16", "botón"); r0 = ln("s17")["start"] - .24; s0 = ln("s17")["end"] + .28; tLuz = END - .52

def baja(url, f):
    if not os.path.exists(f):
        os.makedirs(os.path.dirname(f), exist_ok=True); r = subprocess.run(["curl", "-sfL", "-m", "60", "-o", f, url]); 
        if r.returncode: raise SystemExit("no se pudo bajar " + url)
    return f
_c = {}
def leer(f):
    if f not in _c:
        w = f"{CA}/wav/" + f.replace("/", "_") + ".wav"; os.makedirs(f"{CA}/wav", exist_ok=True)
        if not os.path.exists(w): subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f, "-ar", str(SR), "-ac", "1", w], check=True)
        _c[f] = sf.read(w)[0].astype(float)
    return _c[f]
def real(p):
    p = p.replace("m:", "mixkit__"); p = p if p.endswith(".mp3") else p + ".flac"
    x = leer(baja("https://raw.githubusercontent.com/GFXER/sfx-library/HEAD/skills/sfx-library/sounds/" + p, f"{CA}/fx/{p}")); return x / (np.abs(x).max() + 1e-9)
def filt(x, t, f, o=2): return sosfiltfilt(butter(o, f, t, fs=SR, output="sos"), x)
fxb = np.zeros(N + SR * 8); rev = np.zeros(N + SR * 8)
def fx(p, t, g=.6, dur=None, tono=1.0, lp=None, hp=None, ini=None, r=.12, sal=.12):
    x = real(p) if isinstance(p, str) else p; i = int(np.argmax(np.abs(x) > .06)) if ini is None else int(ini * SR); x = x[max(0, i - 150):]
    if tono != 1: x = np.interp(np.arange(0, len(x) - 1, tono), np.arange(len(x)), x)
    if dur: x = x[:int(dur * SR)].copy()
    x = x.copy(); k = min(len(x) // 2, int(sal * SR)); x[-k:] *= np.linspace(1, 0, k)
    if lp: x = filt(x, "low", lp)
    if hp: x = filt(x, "high", hp)
    a = max(0, int(t * SR)); b = min(len(fxb), a + len(x)); fxb[a:b] += x[:b - a] * g; rev[a:b] += x[:b - a] * g * r
def tono(f, d, g=1): t = np.arange(int(d * SR)) / SR; e = np.minimum(1, np.minimum(t / .008, (d - t) / .02)); return np.sin(2 * np.pi * f * t) * e * g

# ── efectos ──
PAPEL = "paper_foley/m:paper-debris-pour-in-office-2388"
fx("sub_drops/m:bass-rumble-hum-2297", 0, .34, 2.6, lp=220, sal=.6); fx("sparkle_playful/mi_shine_glint.mp3", .02, .22); fx("sparkle_playful/cc0_coins-handful-1", tMill - .02, .34); fx("pops/purchase-pop__Tomasz_Redman_Purchase-Pop_Main_2sec", tMill, .34); fx(PAPEL, tMill - .2, .30, 1.8, hp=500, sal=.5)
fx("sparkle_playful/mi_twinkle_magic_down.mp3", tOlv - .02, .26, 1.9, sal=.6); fx("ambience/m:campfire-burning-crackles-1329", tOlv, .45, 1.4, ini=1.0, sal=.6); fx("whooshes_swells/m:cinematic-suspense-swell-786", tOlv - .5, .16, 1.9, sal=.5)
fx("clicks/cc0_tap", b0 + .18, .25); fx("sparkle_playful/mi_shine_glint.mp3", b0 + .56, .30)
def golpe(t, k=0, g=1.0, corto=False):
    fx("clicks/lumoir_button_press", t - .01, .85 * g, tono=1 + .04 * k); fx("impacts/cc0_impact-wood-light", t, .55 * g, tono=.8 + .03 * k); fx("impacts/cc0_dry-thud", t, .75 * g, lp=900)
    fx("pops/purchase-pop__Tomasz_Redman_Purchase-Pop_Main_2sec", t + .06, .42 * g, .5 if corto else None, tono=1 + .06 * k)
    if not corto: fx(PAPEL, t + .05, .50 * g, 1.7, hp=400, sal=.7); fx("sparkle_playful/cc0_coins-handful-2", t + .12, .26 * g)
fx("whooshes_swells/m:ghostly-whoosh-passing-2623", tP - .34, .0); fx("paper_foley/m:paper-quick-movement-2380", tP - .16, .30); golpe(tP, 0)
for k in range(4): fx("impacts/cc0_dry-thud", d0 + .12 + k * .286, .14, lp=700, tono=1.2)
fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", d3 - .03, .34, .5)
fx("paper_foley/mi_paper_shuffle_slide.mp3", e0 + .1, .26); fx("pops/synth__bloop_down", tBar + .02, .22); fx("paper_foley/m:paper-quick-movement-2380", tO - .16, .30); golpe(tO, 1)
fx("clicks/lumoir_notification_02", f0 + .46, .34); fx("clicks/lumoir_tap_03", tBl, .55); fx("clicks/m:click-error-1110", tBl + .05, .36)
fx("paper_foley/m:paper-quick-movement-2380", tO2 - .16, .30); golpe(tO2, 2)
fx("paper_foley/m:cloth-slide-out-1898", h0 + .22, .22); fx("impacts/m:short-slap-or-clap-2167", h2 + .02, .16, lp=2500)
for k in range(6): fx("impacts/cc0_dry-thud", h2 + .10 + k * .33, .34, lp=520, tono=.85 + .05 * (k % 2))
fx("sparkle_playful/cc0_coins-clink-sequence", i0 + .1, .16)
for k in range(4): golpe(i2 + k * dG + .07, 3 + k * 2, .62, True)
fx(PAPEL, i3, .60, 1.9, hp=350, sal=.8); fx("sparkle_playful/cc0_coins-handful-1", i3 + .05, .40); fx("sub_drops/m:clear-firework-explosions-2994", i3 + .1, .16, 1.4, sal=.6)
for k in range(5): fx(tono([697, 941, 770, 852, 697][k], .07) + tono([1209, 1336, 1477, 1209, 1336][k], .07), tL + .18 + k * .13, .085, r=0)
for k in range(2): fx(filt(tono(425, .62), "band", [300, 2600]), tL + 1.42 + k * .86, .11, r=.02)
fx("clicks/cc0_click-soft", k0 + .02, .5); fx(tono(425, .0001 + .22), l0 + 1.72, .0)
fx("paper_foley/cc0_paper-handle-1", l0 + .9, .10)
for k in range(3): fx("impacts/m:wood-hard-hit-2182", tK + .02 + k * .20, .80, .5, tono=.86, lp=2600, r=.45); fx("impacts/cc0_dry-thud", tK + .02 + k * .20, .75, lp=420, r=.4)
fx("paper_foley/haz_Door_Lock_2", n0 - .20, .22, .4); fx("paper_foley/haz_Door_Squeak_Reverb", n0 + .02, .26, 1.3, sal=.5)
fx("paper_foley/m:paper-slide-1530", p0 + .15, .36); fx("paper_foley/m:page-turn-single-1104", p2 - .02, .20); fx("impacts/m:cinematic-glass-hit-suspense-677", tNov + .30, .18, 2.2, lp=3500, sal=1.0); fx("sub_drops/m:human-single-heart-beat-490", p3 + .02, .55, lp=300)
fx("paper_foley/m:cloth-slide-out-1898", q0 + .45, .30); fx("sub_drops/m:bass-rumble-hum-2297", tBo - .05, .42, 2.0, lp=200, sal=1.2); fx("sparkle_playful/mi_shimmer_magic.mp3", tBo, .16, 1.6, sal=.8); fx("clicks/lumoir_button_press", tBo + .05, .16, tono=1.2)
fx("sub_drops/m:human-single-heart-beat-490", ln("s17")["end"] + .06, .45, lp=260)
fx("paper_foley/m:light-switch-sound-2579", tLuz, .75, .4, r=.3)

# ── ambientes por lugar ──
amb = np.zeros(N)
def cama(p, a, b, g, lp=None, hp=None, ini=0, f=.12):
    x = real(p); x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * .05; n = int((b - a) * SR); x = np.tile(x[int(ini * SR):] if len(x) > ini * SR + n else x, 1 + n // max(1, len(x) - int(ini * SR)) + 1)[:n].copy()
    if lp: x = filt(x, "low", lp)
    if hp: x = filt(x, "high", hp)
    k = int(f * SR); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k); i = int(a * SR); amb[i:i + n] += x[:max(0, N - i)] * g
ROOM = "ambience/m:cinematic-room-tone-loop-3199"; NOCHE = "ambience/haz_House_Night_Ambience.mp3"
cama(NOCHE, 0, a2, .5); cama(ROOM, a2, b0, .5); cama(ROOM, b0, c0, .5, hp=300); cama(NOCHE, c0, d0, .5); cama("ambience/m:people-indoors-ambience-2981", d0, e0, .35, lp=2500); cama("ambience/m:urban-ambience-during-the-day-2505", e0, f0, .35, lp=1600); cama("ambience/m:birds-in-the-spring-forest-1234", f0, g0, .9); cama("ambience/m:urban-ambience-during-the-day-2505", g0, h0, .35, lp=1600)
cama("ambience/cc0_ambience-office-hvac-45s", h0, i0, .7); cama("ambience/m:people-indoors-ambience-2981", h0, i0, .40, lp=3000); cama("ambience/m:urban-ambience-during-the-day-2505", i0, k0, .35, lp=1600); cama("ambience/m:urban-ambience-during-the-day-2505", k0, l0, .30, lp=1200); cama(ROOM, l0, m0, .35); cama(NOCHE, m0, n0, 1.0); cama(NOCHE, n0, s0, .7, lp=2500); cama(ROOM, s0, tLuz, .5)

# ── música: un solo motivo que cambia de sentido (juego → codicia → vacío → amor perdido) ──
mus = np.zeros(N + SR * 8); mrev = np.zeros(N + SR * 8); NOM = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"]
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
    if a < 0 or a >= len(mus): return
    b = min(len(mus), a + len(x)); mus[a:b] += x[:b - a] * v; mrev[a:b] += x[:b - a] * v * r
MOT = [0, 7, 8, 7, 3, 2]                                         # el motivo (en semitonos desde la tónica menor)
A4 = 69
# 1) gancho: intriga
for i, s in enumerate(MOT): nota("celesta", A4 + 12 + s, .10 + i * .33, .9, .30); nota("pizzicato_strings", A4 - 12 + s, .10 + i * .33, .3, .20)
for m in (45, 52): nota("string_ensemble_1", m, 0, 2.7, .26, at=.8, lp=1800)
for i, m in enumerate((84, 88, 91, 96)): nota("glockenspiel", m, tMill + .02 + i * .07, .8, .17)
for m in (41, 48, 56): nota("string_ensemble_1", m, a2, 3.1, .20, at=.6, lp=1700)
for i, s in enumerate((15, 14, 13, 12, 11)): nota("celesta", A4 + s, tOlv + .02 + i * .26, .9, .26 - .03 * i)
# 2) juego: pizzicato y marimba; sube de tono con cada «otra vez»
B = 60 / 126
def vamp(a, b, k, fz=1.0, mel=True, capa=0):
    n = int(math.ceil((b - a) / (B / 2))); prog = [(0, 3, 7), (5, 8, 12), (7, 11, 14), (0, 3, 7)]; me = [0, None, 7, None, 8, 7, 3, None, 2, None, 5, 3, 2, None, -1, None]
    for i in range(n):
        t = a + i * B / 2
        if t > b - .08: break
        ac = prog[(i // 8) % 4]; r_ = 45 + k
        if i % 4 == 0: nota("acoustic_bass", r_ - 12 + ac[0] + (7 if i % 8 == 4 else 0), t, .30, .60 * fz)
        if i % 2 == 1: [nota("pizzicato_strings", r_ + 12 + q, t, .18, .15 * fz) for q in ac]
        if mel and me[i % 16] is not None: nota("marimba", 69 + k + me[i % 16], t, .35, .30 * fz); nota("pizzicato_strings", 69 + k + me[i % 16], t, .2, .14 * fz)
        if capa and i % 2 == 0: nota("woodblock", 76, t, .1, .10 * fz)
        if capa > 1: nota("glockenspiel", 81 + k + (0, 7, 3, 12)[i % 4], t, .25, .055 * fz)
vamp(b0, tP - .30, 0, .8); vamp(tP, d3 - .02, 0, .95); vamp(e0 + .02, tO - .30, 0, .9, capa=1); vamp(tO, tO2 - .28, 2, 1.0, capa=1); vamp(tO2, i0, 4, 1.05, capa=1); vamp(i0, i2, 6, 1.1, capa=2)
for q in range(8): nota("pizzicato_strings", 75 + q, i2 + q * (i3 - i2) / 8, .15, .28); nota("marimba", 63 + q, i2 + q * (i3 - i2) / 8, .15, .25)
for m in (38, 50, 57, 62, 66, 69): nota("string_ensemble_1", m, i3, j0 - i3 - .1, .20, at=.03)
for m in (62, 66, 69, 74): nota("brass_section", m, i3, .75, .16)
for i, m in enumerate((74, 78, 81, 86, 90, 93, 98)): nota("glockenspiel", m, i3 + .04 + i * .07, .8, .14)
nota("timpani", 38, i3, 1.0, .5)
vamp(j0 + .02, tL + 1.32, 2, .62)
# 3) vacío
for m in (33, 45): nota("piano", m, l0 + .62, 2.4, .26, lp=2500)
nota("piano", 52, l0 + 1.25, 2.0, .16, lp=2500)
def arp(t, ns, p, v=.24, d=1.8): [nota("piano", m, t + i * p, d, v * (1 if i % 3 else 1.1), lp=4200, r=.45) for i, m in enumerate(ns)]
arp(m0 + .10, (45, 52, 57, 60, 64), .42, .20)
for m in (45, 52, 57): nota("string_ensemble_1", m, n0 + .2, o0 - n0 - .1, .15, at=1.2, lp=1500)
arp(n0 + .35, (69, 76, 77, 76, 72, 71), .56, .24)
for m in (41, 48, 57, 60): nota("string_ensemble_1", m, o0, p0 - o0, .15, at=.8, lp=1600)
arp(o0 + .30, (41, 48, 53, 57, 60, 57), .50, .17)
# la boda: el mismo motivo en mayor, cálido
for m in (43, 50, 59, 62, 67): nota("string_ensemble_1", m, p0 + .05, tNov - p0 + .35, .19, at=.9, lp=2600)
for i, m in enumerate((55, 62, 67, 71, 74, 79, 83, 86)): nota("orchestral_harp", m, p2 - .35 + i * .13, 1.6, .22)
for i, m in enumerate((79, 86, 88, 86, 83)): nota("music_box", m, p2 + .55 + i * .30, 1.2, .16)
for m in (28, 40): nota("piano", m, p3, 2.6, .40, lp=1800)
# su botón
for m in (40, 47): nota("cello", m, q0 + .1, r0 - q0, .22, at=.8, lp=1500)
nota("tremolo_strings", 52, tBo - .2, r0 - tBo + .5, .12, at=.7, lp=2200)
for i, m in enumerate((69, 76, 77)): nota("celesta", m, tBo + .05 + i * .40, 1.6, .22)
for m in (33, 45, 52): nota("string_ensemble_1", m, r0, s0 - r0 + .4, .13, at=.8, lp=1100)
# final: caja de música, el motivo sin resolver
nota("piano", 33, s0 + .02, 3.0, .24, lp=1800)
for i, m in enumerate((69, 76, 77, 76, 72, 71)): nota("music_box", m + 12, s0 + .10 + i * .385, 1.6, .24 - .008 * i, r=.5); nota("piano", m, s0 + .10 + i * .385, 1.5, .13, lp=3000, r=.5)

# ── mezcla ──
v = sf.read(f"{D}/build/p1/voz.wav")[0].astype(float); v = np.pad(v, (0, max(0, N - len(v))))[:N]
for l in L:                                                       # mamá: suena por teléfono
    if l["voice"] == "V":
        a, b = int((l["start"] - .05) * SR), int((l["end"] + .1) * SR); x = v[a:b].copy(); t_ = filt(x, "band", [340, 3300], 3) * 1.15; v[a:b] = .45 * x + .75 * t_
rng = np.random.default_rng(1); it = np.arange(int(1.9 * SR)) / SR; ir = rng.normal(0, 1, len(it)) * np.exp(-it * 3.4); ir = filt(ir, "low", 5200); ir /= np.sqrt((ir ** 2).sum())
FX = (fxb + fftconvolve(rev, ir)[:len(fxb)])[:N]; MU = (mus + fftconvolve(mrev, ir)[:len(mus)] * .8)[:N]
MU = filt(MU, "high", 45); H = 441; M = N // H
def env(x, at, re):
    e = np.abs(x[:M * H]).reshape(M, H).max(1); o = np.zeros(M); k = 0.0
    for i in range(M): k += (e[i] - k) * (at if e[i] > k else re); o[i] = k
    return o
ev = env(v, .5, .045); ev = np.clip(ev / np.percentile(ev[ev > .02], 80), 0, 1); up = lambda g: np.interp(np.arange(N), np.arange(M) * H + H / 2, g)
vr = np.sqrt(np.mean(v[np.abs(v) > .02] ** 2)); mr = np.sqrt(np.mean(MU[np.abs(MU) > 1e-3] ** 2))
MU = MU / mr * vr * 10 ** (-6 / 20) * up(1 - .52 * ev); FX = np.tanh(FX * 1.25) * .70 * up(1 - .42 * ev); AM = amb * 1.0 * up(1 - .35 * ev)
sil = np.ones(N); a, b = int((l0 + .05) * SR), int((l0 + .60) * SR); sil[a:b] = .25; c_ = int(tLuz * SR); sil[c_:c_ + 400] = np.linspace(1, 0, 400); sil[c_ + 400:] = 0; sil = np.convolve(sil, np.ones(1500) / 1500, "same"); MU *= sil; AM *= sil
# en la banda de la voz, el fondo nunca se acerca a la palabra
def banda(x): return filt(x, "band", [250, 4000])
rm = lambda x: np.sqrt(np.mean(banda(x)[:M * H].reshape(M, H) ** 2, 1)) + 1e-9
fo = MU + FX + AM; rv = rm(v); hab = rv > np.percentile(rv, 95) * .12; g = np.where(hab, np.minimum(1, rv / (rm(fo) * 10 ** (9 / 20))), 1); g = np.minimum.reduce([np.roll(g, k) for k in range(-6, 7)]); g = np.convolve(g, np.ones(9) / 9, "same"); mid = banda(fo); fo = fo - mid + mid * up(np.maximum(g, .22))
fin = v + fo; m_ = rv > np.percentile(rv, 95) * .3; dif = 20 * np.log10(rv[m_] / rm(fo)[m_]); print(f"voz sobre el fondo: mediana {np.median(dif):.1f} dB, peor 5 % {np.percentile(dif, 5):.1f} dB")
fin /= np.abs(fin).max() / .95; sf.write(f"{D}/build/p1/mix.wav", fin, SR)
for n_, x in (("musica", MU), ("efectos", FX)): sf.write(f"{D}/build/p1/{n_}.wav", np.clip(x * 2, -1, 1), SR)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{D}/build/p1/mix.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100,aformat=channel_layouts=stereo", "-c:a", "aac", "-b:a", "192k", f"{RAIZ}/remo/public/boton_olvido_p1.m4a"], check=True); print("audio listo", END)
