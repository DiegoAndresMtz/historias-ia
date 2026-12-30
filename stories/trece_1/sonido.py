"""Sonido de «Siempre somos 413» (versión nueva), parte 1. Uso: python3 stories/trece_1/sonido.py [--inicio]  (--inicio: solo los primeros segundos → trece_1a)"""
import sys, os, json; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "../../engine"))
from sonido_somos import *
INI = "--inicio" in sys.argv; F1 = os.path.join(A, "../trece_1a/x.py") if INI else __file__
if INI:
    import soundfile as sf_; D1 = os.path.join(A, "../trece_1a/build/p1"); os.makedirs(D1, exist_ok=True); T = json.load(open(os.path.join(A, "../../remo/src/data/trece_1a_p1.json"))); json.dump(T, open(D1 + "/timeline.json", "w"), ensure_ascii=False); v_, q_ = sf_.read(os.path.join(A, "build/p1/voz.wav")); sf_.write(D1 + "/voz.wav", v_[:int(T["END"] * q_)], q_)
END = iniciar(F1); w = lambda n, x, q=0: P(n, nm(x), q) - .07
FE = lambda i: [l for l in E.L if l["scene"] == f"l{i:02d}"][0]["end"]
def hueso(t, g=.4, tono=.8): fx(IM + "cc0_impact-wood-light", t, g, .07, tono=tono * 1.7, hp=500, r=.25); fx("clicks/m:on-or-off-light-switch-tap-2585", t + .012, g * .7, .06, tono=tono, r=.3)
def truena(a, b, q=.09, g=.3):
    t = a; i = 0
    while t < b: hueso(t, g * (.5 + .7 * ((i * 37) % 10) / 10), .55 + .5 * ((i * 53) % 10) / 10); t += q * (.6 + ((i * 29) % 10) / 9); i += 1
def aliento(t, g=.4, d=1.8, tono=.7): fx(IM + "m:terrifying-creature-breath-2234", t, g, d, tono=tono, lp=1700, r=.4)
def rasca(a, b, g=.2): s = soplo(b - a, 1600, 7000, 5, .4); fx(s, a, g, b - a, ini=0, r=.25); [fx(IM + "cc0_dry-thud", a + k * .07, g * .35, .05, tono=1.7, hp=900) for k in range(int((b - a) / .07))]
def susto(t, g=1.0): fx(IM + "m:hard-horror-hit-drum-565", t, .85 * g, 1.8, lp=2600); sub(t, g); campana(t, .30 * g, 38, 2.6); acorde(TR, [49, 50, 55, 61], t, 1.3, .32 * g, at=.02)
# ═ 0 · Se lo llevan ═
a1 = w(0, "a"); a2 = w(0, "siete"); a3 = w(0, "y"); a4 = w(0, "se"); a5 = S(1) - .16; sl = a2 + .20
fx(IM + "m:hard-horror-hit-drum-565", 0, .55, 1.6, lp=1500); sub(0, .8); rasca(.05, a2, .34); nota(CB, 26, 0, a2, .62, at=.02); acorde(TR, [50, 51, 57, 62], 0, a2 - .05, .42, at=1.6); aliento(.1, .55, 1.6, .8); truena(.2, a2, .12, .30); tic(0, a2, .12, .36, (38, 39, 38, 45)); viento(0, a3, .34, f=.03)
puertazo(sl, 1.25); sub(sl, 1.0); cuarto(sl + .1, a3, .5)
# hoy: los tres se miran
cama(casa, a3, a5, .14, lp=2000); [fx("ticks_typing/cc0_clock-tick", a3 + .10 + .5 * i, .20, .2, tono=.8 if i % 2 else .9) for i in range(6)]; nota(CE, 38, a3, a4 - a3 + .2, .26, at=.3); nota(CE, 39, a4, a5 - a4, .30, at=.4); acorde(STR, [50, 57, 63], a4, a5 - a4, .12, at=1.0); loza(a3 + .6, .07); latido(w(0, "fue") - .02, .8); latido(w(0, "fue") + .36, .6)
# ═ 1-2 · Esa noche ═
kn = [FE(1) + .28, FE(1) + .66, FE(1) + 1.04]; b1 = kn[2] + .34; b2 = b1 + 1.05; b3 = S(2) - .58; b4 = S(3) - .16; F2 = FE(2)
cama(casa, a5, kn[0], .16, lp=2400); vals2(a5 + .05, kn[0] - .05, .27, .30, menor=False); loza(a5 + .4, .12); loza(a5 + 1.1, .10, 1.15); loza(a5 + 1.7, .10, .95); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", kn[0] - .02, .10, .3, lp=2200)
tres(kn, 1.25, .5); [sub(t, .55) for t in kn]
viento(kn[0], b4, .30, lp=1300); fx(PF + "haz_Door_Squeak_Reverb", b1 - .02, .40, 1.2, tono=.55, lp=2600); nota(CB, 25, b1, b2 - b1 + .2, .44, at=.5); [hueso(b1 + .24 + .14 * i, .9, .85 - .06 * i) for i in range(4)]; [fx(IM + "cc0_dry-thud", b1 + .24 + .14 * i, .26, .12, tono=1.1, lp=1500) for i in range(4)]; rasca(b2 - .28, b2 - .02, .20)
nota(CB, 24, b2, b3 - b2 + .5, .58, at=.6); fx("risers/mi_reverse_sweep.mp3", b2 + .02, .46, .85, sal=.02, lp=3000); truena(b2 + .05, b2 + .85, .10, .40); R1 = b2 + .88; susto(R1, 1.0); aliento(R1 + .2, .45, 1.4, .66); truena(R1 + .15, b3 + .55, .06, .5)
[(hueso(b3 + .05 + .07 * i, .42, 1.2 + .1 * (i % 3)), fx(PF + "cc0_paper-rip", b3 + .05 + .07 * i, .12, .08, tono=1.4, hp=900)) for i in range(7)]; nota(CB, 23, S(2), F2 - S(2) + .3, .40, at=.1)
truena(F2 + .05, F2 + .55, .04, .75); fx(PF + "haz_Door_Squeak_Reverb", F2 + .05, .20, .7, tono=.42, lp=1800); cama(SUS, F2 + .1, b4 + .15, .62, lp=5200, f=.25); acorde(CH, [48, 49, 54, 55, 60, 61], F2 + .08, b4 - F2 - .05, .46, at=.5); sub(F2 + .2, .9)
# ═ 3 · Dos nombres ═
c1 = w(3, "dijo"); n1 = w(3, "dos") + .05; n2 = w(3, "nombres") + .10; c2 = S(4) - .20; c3 = FE(4) + .10; c4 = S(5) - .26
cuarto(b4, c3, .55); [latido(b4 + .10 + .52 * i, .95) for i in range(4)]; fx(PF + "haz_Door_Lock_2", b4 + .55, .26, .4, lp=4200); fx(PF + "haz_Door_Squeak_Reverb", c1 - .5, .22, .6, tono=.7, lp=2600)
rasca(n1, n1 + .20, .55); golpe(n1 + .20, .16, 1800); nota(PI_, 38, n1 + .18, 1.2, .5); rasca(n2, n2 + .24, .55); golpe(n2 + .24, .16, 1800); nota(PI_, 39, n2 + .22, 1.6, .5); nota(CB, 25, n2 + .3, c3 - n2 - .3, .30, at=.5)
Y = w(4, "yo"); acorde(TR, [55, 56, 62], Y + .1, c3 - Y, .22, at=.5); aliento(Y + .10, .40, 1.2, .6)
fx("risers/mi_reverse_sweep.mp3", c3 - .10, .60, .85, sal=.02, lp=4200); truena(c3, c3 + .7, .05, .6); fx(WH + "m:ghostly-whoosh-passing-2623", c3 + .30, .55, .9, tono=.7, lp=3000); susto(c3 + .76, 1.15); fx(IM + "m:scary-slam-3130", c3 + .76, .8, .5, lp=2200)
# ═ 5 · A la mañana siguiente ═
d1 = w(5, "sirvio"); d2 = w(5, "miro"); d3 = w(5, "y"); d4 = S(6) - .16
cama(PAJ, c4, d2 + .3, .30, f=.05); cama(casaD, c4, d4, .12, lp=2600); mel(MB, c4 + .04, [(0, 74, .3), (.27, 77, .3), (.54, 81, .3), (.81, 77, .3), (1.08, 74, .3), (1.35, 76, .3), (1.62, 79, .3), (1.89, 77, .5)], .34); pasos(c4 + .1, d1 - .1, .34, .24, 1.0, 1600)
[(loza(t, .30, 1.0 + .06 * i), fx(IM + "cc0_impact-wood-light", t, .26, .10, tono=1.2, lp=2600), nota(PZ, m, t, .4, .42)) for i, (t, m) in enumerate(zip([d1 + .03, w(5, "cuatro") + .02, w(5, "platos") - .02, w(5, "platos") + .26], (62, 65, 69, 74)))]
nota(STR, 62, d2, d3 - d2 + .3, .12, at=.4); nota(CE, 38, d2 + .3, d4 - d2 - .3, .26, at=.5); mel(PI_, d2 + .35, [(0, 74, .6), (.45, 73, 1.4)], .26); loza(d3 + .15, .22, .85); fx(PF + "m:cloth-slide-out-1898", d3 + .15, .10, .5); mel(PI_, d3 + .3, [(0, 69, .5), (.4, 68, 1.4)], .24)
# ═ 6 · La regla ═
e1 = w(6, "cuatrocientos"); e2 = w(6, "cuando"); e3 = w(6, "esa"); e4 = w(6, "se"); e5 = w(6, "y"); e6 = S(7) - .14; j = w(6, "nadie") - .05
viento(d4, e2, .30); cama(noche, d4, e2, .20, lp=4200); motivo(e1 + .02, .46, .30, "tubular_bells", 0, 1.4); nota(CB, 26, d4, e2 - d4, .44, at=.4); truena(e1 - .5, e1 - .2, .06, .4); rasca(e1 - .25, e1 - .05, .22); acorde(TR, [50, 51, 57], e1, e2 - e1, .28, at=1.0)
bb = e2 + .04; fx(WH + "m:slow-sweeping-swoosh-163", e2 - .12, .18, .7, lp=3000); acorde(STR, [50, 57, 62, 66], e2, e3 - e2, .20, at=.3); mel(MB, bb, [(0, 74, .3), (.25, 78, .3), (.5, 81, .5)], .34)
nota(CB, 24, e3, e4 - e3 + .1, .56, at=.2); viento(e3, e4, .34); q = .68; [(fx(IM + "cc0_dry-thud", e3 + .06 + q * i, .85, .35, tono=.55, lp=800, r=.4), sub(e3 + .06 + q * i, .4)) for i in range(int((e4 - e3) / q) + 1)]; [fx("clicks/m:on-or-off-light-switch-tap-2585", e3 + .55 + .3 * i, .16, .08) for i in range(3)]; acorde(CH, [48, 49, 55], e3 + .3, e4 - e3 - .3, .26, at=1.0)
cuarto(e4, j, .5); truena(e4 + .1, e4 + .55, .06, .5); aliento(e4 + .15, .36, .9, .7); tic(e4, j, .15, .24, (38, 39, 38, 45)); fx(WH + "m:cinematic-wind-swoosh-1471", j - .10, .70, .8, lp=4200); fx(IM + "m:scary-slam-3130", j + .16, .75, .9, lp=2600); sub(j + .06, 1.0); fx(PF + "m:wood-chair", j, 0, .1) if False else None; loza(j + .1, .35, .8)
cama(PAJ, e5, e6, .28, f=.05); vals2(e5 + .04, e6 - .06, .26, .34, menor=False); loza(e5 + .5, .12); loza(e5 + 1.3, .10, 1.15)
# ═ 7 · Hasta el que lo entregó ═
en = w(7, "entrego"); cama(casa, e6, END, .14, lp=1800); [fx("ticks_typing/cc0_clock-tick", e6 + .1 + .5 * i, .20, .2, tono=.8 if i % 2 else .9) for i in range(5)]; nota(CB, 25, e6, END - e6, .46, at=.6); acorde(TR, [49, 50, 56, 61], e6 + .4, END - e6 - .45, .36, at=1.8); aliento(FE(7) + .02, .60, .8, .62); truena(FE(7), FE(7) + .6, .06, .5); viento(e6, END, .22)
if INI: susto(END - .12, .9); mezclar("trece_1a_p1.m4a", silencios=((sl + .25, a3, .15), (kn[2] + .25, b1 - .05, .2), (n2 + .5, Y, .3)), corte=END - .02, musica=-4.5)
