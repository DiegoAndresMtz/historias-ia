"""Sonido de la prueba del Contador nuevo. Uso: python3 stories/monstruo/sonido.py → remo/public/monstruo_p1.m4a. La voz es la misma toma de la parte 1, más grave, con una octava abajo y un susurro encima."""
import sys, os, json; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "../../engine")); R = os.path.join(A, "../..")
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt
SR0 = 44100; END0 = 13.9; N0 = 8.5; K = .80
v, sr = sf.read(f"{R}/stories/somos_1/build/p1/voz.wav"); v = v.astype(float); TL = json.load(open(f"{R}/remo/src/data/somos_1_p1.json")); l = TL["lines"][4]; a, b = l["start"], l["end"]
x = v[int((a - .06) * sr):int((b + .5) * sr)].copy(); k = int(.25 * sr); x[-k:] *= np.linspace(1, 0, k); lento = lambda x, q: np.interp(np.arange(0, len(x) - 1, q), np.arange(len(x)), x)
g = lento(x, K); h = lento(x, K / 2); M = 1024                                      # octava abajo a la misma velocidad: granos solapados
o = np.zeros(len(g) + 4 * M); w = np.hanning(2 * M)
for i in range(0, len(g) - M, M): s = int(i * 1.0); q = h[2 * 0 + s * 1:s + 2 * M] if False else h[min(len(h) - 2 * M, 2 * i):min(len(h) - 2 * M, 2 * i) + 2 * M]; o[i:i + 2 * M] += q * w
o = o[:len(g)]; env = np.convolve(np.abs(g), np.ones(700) / 700, "same"); r = np.random.default_rng(3).normal(0, 1, len(g)); r = sosfiltfilt(butter(2, [1500, 6500], "band", fs=sr, output="sos"), r) * env * 2.2
m = g + .75 * o + .55 * r; d = int(.021 * sr); m[d:] += .35 * g[:-d]; m = np.tanh(m / np.abs(m).max() * 1.9); m *= .8 / np.abs(m).max(); V = np.zeros(int(END0 * sr) + sr); i0 = int((N0 - .06 / K) * sr); V[i0:i0 + len(m)] += m; sf.write(f"{A}/build/p1/voz.wav", V[:int(END0 * sr)], sr)
f = lambda t: round(N0 + (t - a) / K, 3); L = {**l, "start": N0, "end": f(b), "words": [[p, f(s), f(e)] for p, s, e in l["words"]]}; am = [0.0] * int(END0 * 30 + 3)
for j in range(int(N0 * 30) - 2, int(f(b) * 30) + 3): am[j] = TL["amp"][min(len(TL["amp"]) - 1, int((a + (j / 30 - N0) * K) * 30))]
D = {"END": END0, "lines": [L], "amp": am}; json.dump(D, open(f"{R}/remo/src/data/monstruo_p1.json", "w"), ensure_ascii=False); json.dump(D, open(f"{A}/build/p1/timeline.json", "w"), ensure_ascii=False)
if "--tiempos" in sys.argv: raise SystemExit
from sonido_somos import *
END = iniciar(__file__); kn = [.75, 1.22, 1.69]; T1, T2, T3, T4 = 2.35, 4.45, 7.15, 11.65; S0, F0 = N0, L["end"]; CRE = AMB + "m:campfire-burning-crackles-1329"
def hueso(t, g=.4, tono=.8): fx(IM + "cc0_impact-wood-light", t, g, .07, tono=tono * 1.7, hp=500, r=.25); fx("clicks/m:on-or-off-light-switch-tap-2585", t + .012, g * .7, .06, tono=tono, r=.3)
def truena(a, b, q=.09, g=.3):
    t = a; i = 0
    while t < b: hueso(t, g * (.5 + .7 * ((i * 37) % 10) / 10), .55 + .5 * ((i * 53) % 10) / 10); t += q * (.6 + ((i * 29) % 10) / 9); i += 1
cama(casa, 0, T4 + 1.5, .10, lp=1800); [fx("ticks_typing/cc0_clock-tick", .2 + .5 * i, .16, .2, tono=.8 if i % 2 else .9) for i in range(4)]; nota(CB, 26, 0, 2.4, .30, at=.6)
tres(kn, 1.15, .5); [sub(t, .45) for t in kn]
viento(T1 - .4, T3, .30, lp=1200); fx(PF + "haz_Door_Squeak_Reverb", T1 + .05, .34, 1.7, tono=.55, lp=2600); nota(CB, 25, T1, T2 - T1 + .4, .40, at=.8); acorde(CH, [49, 50, 56], T1 + .5, T2 - T1, .16, at=1.2)
for i in range(4): t = T1 + .60 + i * .26; hueso(t, .75, .8 - .06 * i); fx(IM + "cc0_dry-thud", t, .22, .12, tono=1.1, lp=1500)
truena(T2 - .55, T2 - .1, .05, .45); s = soplo(.5, 1800, 6000, 9, .5); fx(s, T2 - .52, .16, .45, ini=0, r=.3)
nota(CB, 24, T2, T3 - T2 + .8, .55, at=.8); acorde(TR, [48, 49, 54, 55], T2 + .2, 1.6, .26, at=1.4); fx("risers/mi_reverse_sweep.mp3", T2 + .75, .40, .85, sal=.02, lp=3000); truena(T2 + .1, T2 + 1.3, .13, .34); fx(PF + "m:cloth-slide-out-1898", T2 + .1, .24, 1.0, tono=.6)
R1 = T2 + 1.62; fx(IM + "m:hard-horror-hit-drum-565", R1, .85, 1.8, lp=2600); sub(R1, 1.0); campana(R1, .34, 38, 3.0); acorde(TR, [49, 50, 55, 61], R1, 1.5, .34, at=.02); fx(IM + "m:terrifying-creature-breath-2234", R1 + .3, .42, 2.0, tono=.66, lp=1500, r=.4); truena(T2 + 2.05, T3 + .1, .06, .55)
truena(T3 + .3, T3 + 1.0, .07, .50); nota(CB, 24, T3, S0 - T3, .30, at=.2)
[(hueso(S0 - .98 + .115 * i, .42, 1.2 + .1 * (i % 3)), fx(PF + "cc0_paper-rip", S0 - .98 + .115 * i, .12, .09, tono=1.4, hp=900)) for i in range(9)]
nota(CB, 23, S0, F0 - S0 + .4, .42, at=.1)
truena(F0 + .10, F0 + .75, .045, .70); fx(PF + "haz_Door_Squeak_Reverb", F0 + .1, .20, .8, tono=.42, lp=1800); cama(SUS, F0 + .25, T4 + .1, .62, lp=5200, f=.35); fx(AMB + "m:male-crowd-whispering-456", F0 + .3, .30, 1.4, tono=1.35, hp=600); acorde(CH, [48, 49, 54, 55, 60, 61], F0 + .2, T4 - F0 - .2, .42, at=.9); sub(F0 + .3, .9)
fx(IM + "m:deep-dark-horror-drum-557", T4, .75, 1.6, lp=1100); [latido(T4 + .15 + .42 * i, 1.0) for i in range(5)]; fx(IM + "m:terrifying-creature-breath-2234", T4 + .2, .55, 1.9, tono=.8, lp=2400, r=.4); truena(T4 + .5, END - .5, .11, .40); nota(CB, 24, T4, END - T4, .55, at=.1); acorde(TR, [49, 50, 55, 56, 61], T4 + .2, END - T4 - .4, .44, at=1.8)
mezclar("monstruo_p1.m4a", silencios=((kn[2] + .35, T1 + .1, .15), (T3 + 1.05, S0 - 1.0, .1)), corte=END - .10, musica=-3)
