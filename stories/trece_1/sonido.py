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
n2_ = n2; Y = w(4, "yo"); acorde(TR, [55, 56, 62], Y + .1, c3 - Y, .22, at=.5); aliento(Y + .10, .40, 1.2, .6)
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
f1 = END if INI else S(8) - .14
en = w(7, "entrego"); cama(casa, e6, f1, .14, lp=1800); [fx("ticks_typing/cc0_clock-tick", e6 + .1 + .5 * i, .20, .2, tono=.8 if i % 2 else .9) for i in range(5)]; nota(CB, 25, e6, f1 - e6, .46, at=.6); acorde(TR, [49, 50, 56, 61], e6 + .4, f1 - e6 - .45, .36, at=1.8); aliento(FE(7) + .02, .60, .8, .62); truena(FE(7), FE(7) + .6, .06, .5); viento(e6, f1, .22)
if INI: susto(END - .12, .9); mezclar("trece_1a_p1.m4a", silencios=((sl + .25, a3, .15), (kn[2] + .25, b1 - .05, .2), (n2 + .5, Y, .3)), corte=END - .02, musica=-4.5)
if INI: sys.exit()
def golpeS(t, g=.8): fx(IM + "m:deep-dark-horror-drum-557", t, .5 * g, 1.2, lp=1000); sub(t, .6 * g); nota(CB, 26, t, .9, .4 * g, at=.02)
susto(f1 - .06, .45); desaparece(f1 - .1, .3)
# ═ 8 · Una cama, un pijama y una rayita ═
g1 = w(8, "un"); g2 = w(8, "y"); g3 = w(8, "daniel"); g4 = S(9) - .14
cama(PAJ, f1, g4 - .3, .16, f=.3); cama(casaD, f1, g4, .10, lp=2400); mel(MB, f1 + .25, [(0, 74, .6), (.6, 77, .6), (1.2, 76, .9), (2.1, 74, .6), (2.7, 69, 1.0), (3.7, 70, .5), (4.2, 74, .6), (4.8, 73, 1.6)], .30); nota(CE, 50, f1 + .1, g2 - f1, .20, at=.6); acorde(STR, [50, 57, 62], g1, g3 - g1, .11, at=1.0)
fx(PF + "m:cloth-slide-out-1898", g1 + .1, .16, .5, tono=.8); fx(WH + "m:slow-sweeping-swoosh-163", g2 - .05, .14, .8, lp=2800); [rasca(w(8, "rayita") + .02 + .2 * k, w(8, "rayita") + .12 + .2 * k, .12) for k in range(2)]
[nota(CEL, m, g3 + .05 + .16 * k, .7, .24) for k, m in enumerate((74, 78, 81))]; fx(WH + "m:ghostly-whoosh-passing-2623", g3 + .02, .16, .9, tono=1.2, lp=4200); nota(CE, 38, g3, g4 - g3, .24, at=.5); desaparece(w(8, "anos") + .42, .42)
# ═ 9 · Fue uno de nosotros tres ═
h1 = w(9, "mi"); h2 = w(9, "mi", 1); h3 = w(9, "o"); h4 = S(10) - .15
cuarto(g4, h4, .6); nota(CB, 26, g4, h4 - g4, .46, at=.3); aliento(g4 + .3, .34, 1.4, .62); truena(g4 + .3, h1 - .25, .16, .34); acorde(TR, [50, 51, 57], g4 + .2, h1 - g4 - .25, .26, at=1.0)
for q_, t_ in enumerate((h1, h2, h3)): golpeS(t_, .85 + .12 * q_); nota(PI_, (38, 39, 37)[q_], t_ + .02, 1.3, .5); fx("clicks/m:on-or-off-light-switch-tap-2585", t_, .34, .15)
[latido(h1 + .25 + .62 * k, .55) for k in range(int((h4 - h1) / .62))]; acorde(TR, [49, 50, 56, 61], h3 + .1, h4 - h3 - .05, .30, at=.6)
# ═ 10-12 · Mamá dice los nombres ═
i1 = w(10, "mi"); i2 = S(11) - .12; i3 = w(11, "mateo"); i4 = S(12) - .20; i5 = w(12, "mirandonos") - .10; i6 = S(13) - 1.05; off = i5 + .25
cama(noche, h4, off + .1, .16, lp=3200, f=.3); cuarto(h4, i6, .3); pasos(h4 + .1, i1 - .1, .40, .26, .8, 1100, .25); mel(MB, h4 + .25, [(0, 69, .6), (.55, 74, .6), (1.1, 77, .9), (1.9, 76, .5), (2.4, 74, .5), (2.9, 69, 1.4)], .28); mel(PI_, h4 + .25, [(0, 50, 1.6), (1.65, 45, 1.6), (3.3, 46, 1.6)], .18); fx(PF + "m:cloth-slide-out-1898", i1 + .1, .14, .4)
nota(MB, 77, S(11) + .02, .8, .28); nota(MB, 74, i3 + .02, .9, .28); nota(STR, 69, i4, i5 - i4, .10, at=.8); nota(CE, 45, i4, i5 - i4, .22, at=.5)
fx("clicks/m:on-or-off-light-switch-tap-2585", off, .60, .2, tono=.8); fx(IM + "cc0_dry-thud", off, .3, .2, tono=.8, lp=900); nota(CB, 25, off, i6 - off + .1, .50, at=.4); acorde(TR, [49, 50, 56], off + .15, i6 - off, .24, at=1.0); nota(TI, 37, off + .02, 1.2, .4); [fx("ticks_typing/cc0_clock-tick", off + .45 + .5 * k, .22, .2, tono=.8 if k % 2 else .9) for k in range(int((i6 - off) / .5))]
# ═ 13-14 · Clara ═
j0 = S(13) - .15; j1 = w(13, "estaba"); j2 = S(14) - .12; j3 = w(14, "embarazada") + .10; j4 = S(15) - .75
viento(i6, j0, .30); toque(i6 + .30, .10, 1800, .8, .4); fx("clicks/m:on-or-off-light-switch-tap-2585", i6 + .55, .22, .1, lp=2400); nota(CE, 38, i6, j0 - i6 + .3, .24, at=.3)
cama(noche, j0, j4, .20, lp=3600, f=.2); [fx(PF + "m:cloth-slide-out-1898", j0 + .5 + .17 * k, .20, .2, tono=1.2) for k in range(5)]; nota(PZ, 50, j1 - .5, .3, .4); fx(PF + "m:cloth-slide-out-1898", j1 - .5, .26, .4, tono=.8); mel(PI_, j1, [(0, 62, .8), (.7, 65, .8), (1.4, 69, 1.0)], .24); nota(CE, 50, j0 + .1, j2 - j0, .18, at=.7)
golpeS(j3 + .30, 1.1); acorde(STR, [46, 53, 58, 61], j3 + .3, j4 - j3 + .3, .26, at=.2); latido(j3 + .62, .8); latido(j3 + 1.0, .6)
# ═ 15-16 · Cuenta regresiva ═
k1 = w(15, "es", 1); k2 = S(16) - .14; l1 = w(16, "porque"); l2 = w(16, "es"); l3 = S(17) - .13; bu = w(15, "buena") + .05
cama(PAJ, j4, bu, .22, f=.05); vals2(j4 + .04, bu - .05, .27, .30, menor=False); pasos(j4 + .1, bu, .30, .22, 1.1, 2400); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", bu - .10, .14, .3, lp=2200); cortina(bu - .05, .35); nota(TI, 38, bu, .8, .4); nota(CB, 37, bu, k1 - bu, .36, at=.1)
viento(k1, k2, .34); nota(CB, 24, k1, k2 - k1, .54, at=.2); aliento(k1 + .1, .40, 1.4, .62); [hueso(k1 + .18 + .24 * k, .80, .9 - .03 * k) for k in range(8)]; tic(k1, k2, .24, .30, (38, 37)); acorde(CH, [48, 49, 55], k1 + .2, k2 - k1 - .2, .26, at=1.0)
cama(PAJ, k2, l1, .20); cama(calle, k2, l1, .10, lp=2600); tic(k2, l1, .22, .24, (50, 57, 53, 57, 49, 57, 52, 57)); [toque(k2 + .25 + .50 * k, .22, 2400, 1.3, .2) for k in range(int((l1 - k2) / .5))]; fx(IM + "m:terrifying-creature-breath-2234", k2 + 1.2, .05, .4, tono=1.5, hp=500)
cama(APL, l1 + .3, l3, .30, lp=5200, f=.2); vals2(l1 + .04, l3 - .1, .27, .46, menor=False); acorde(HN, [50, 57, 62, 66], l2, l3 - l2, .18, at=.2); nota(TI, 38, l1, .5, .34); golpe(l1 + .1, .3, 900)
# ═ 17 · Los enfermos ═
m0 = l3; m1 = w(17, "les"); m2 = w(17, "y"); m3 = S(18) - .13
cuarto(m0, m3, .4); cama(FUE, m0, m3, .07, lp=3000); pasos(m0, m0 + .8, .16, .30, 1.0, 1700, .2); mel(CE, m0 + .1, [(0, 50, 1.2), (1.2, 53, 1.0), (2.2, 52, 1.0)], .24); tic(m0 + .1, m2, .30, .18, (62, 65, 69, 65)); loza(m1 + .5, .16, .9); loza(m1 + 1.0, .11, 1.1); acorde(TR, [50, 61, 62], m2, m3 - m2, .20, at=.9); latido(m2 + .4, .6); latido(m2 + .8, .5)
# ═ 18 · Once pares de zapatos ═
n1 = w(18, "el", 1); n2 = w(18, "alguien"); n3 = w(18, "un", 1); n4 = w(18, "debajo"); n5 = FE(18) + .30; n6 = S(19) - .16
cama(casa, m3, n3, .16, lp=2400); mel(CL_, m3 + .1, [(0, 62, .3), (.3, 65, .3), (.6, 69, .5), (1.2, 67, .3), (1.5, 65, .3), (1.8, 62, .7), (2.7, 57, .3), (3.0, 62, .8), (3.9, 69, .4), (4.3, 65, .8)], .22); tic(m3, n2, .30, .22, (38, 53, 57)); tic(n2, n3, .30, .20, (43, 55, 58)); loza(n2 + .3, .16); loza(n2 + .9, .12, 1.2)
cuarto(n3, n6, .6); pasos(n3 + .05, n3 + 1.0, .40, .26, .8, 1000, .3); nota(CB, 37, n3, n4 - n3 + .2, .36, at=.4); fx(PF + "m:cloth-slide-out-1898", n4 - .35, .18, .5, tono=.7); onc = w(18, "once")
[(nota(PZ, 50 + (k % 3) * 3, n4 + .30 + k * .16, .2, .24 + .014 * k), fx(IM + "cc0_dry-thud", n4 + .30 + k * .16, .13, .1, tono=1.6, lp=1800)) for k in range(11)]; nota(CB, 25, onc, n5 - onc + .2, .44, at=.3); acorde(TR, [49, 50, 56], onc, n5 - onc - .05, .30, at=1.0)
[(fx(IM + "cc0_dry-thud", t_, 1.0, .35, tono=.62, lp=1100, r=.35), sub(t_, .6), hueso(t_ + .02, .2, .6)) for t_ in (n5 + .42, n5 + .72)]; susto(n5 + .42, .55); aliento(n5 + .85, .28, .8, .9)
# ═ 19-20 · Siete meses · el auto ═
o1 = w(19, "no"); o2 = S(20) - .60; p1 = w(20, "meti"); p2 = w(20, "y"); p3 = FE(20) + .85; p4 = S(21) - .14
cama(casa, n6, o1, .14, lp=2400); [nota(PZ, (62, 65, 69, 74, 69, 65)[k % 6], n6 + .1 + .16 * k, .2, .26) for k in range(int((o1 - n6) / .16))]; [fx("ticks_typing/cc0_clock-tick", n6 + .1 + .16 * k, .22, .1, tono=1.1) for k in range(int((o1 - n6) / .16))]; nota(CE, 45, n6, o1 - n6, .22, at=.4)
cama(calle, o1, o2, .14, lp=3000); vals2(o1 + .03, o2 - .1, .20, .34, menor=False); pasos(o1 + .1, o2 - .1, .22, .22, 1.3, 2600); nota(CL_, 58, o2 - .6, .5, .24)
viento(o2, p1, .28); cama(noche, o2, p3, .16, lp=4200); pasos(o2 + .05, p1, .19, .46, .9, 1500); tic(o2, p2, .14, .34, (38, 38, 50, 38, 53, 38, 50, 45)); nota(CB, 26, o2, p2 - o2, .40, at=.3); puertazo(p2 - .12, .85); fx(PF + "haz_Door_Lock_2", p2 - .02, .3, .3)
motor(p2 + .05, p4 + 1.2, 1.0); tic(p2, p4, .12, .40, (38, 38, 50, 38, 53, 38, 50, 45)); fx("risers/mi_reverse_sweep.mp3", p3 - .85, .34, .85, sal=.02, lp=4200); fx(WH + "m:cinematic-wind-swoosh-1471", p3 - .10, .70, .8, lp=4200); golpeS(p3 + .02, .6)
# ═ 21 · Pasamos el letrero ═
p5 = w(21, "un"); p6 = w(21, "nadie"); p7 = w(21, "clara"); p8 = FE(21) + .75; p9 = S(22) - .30
cama(noche, p4, p8, .18, lp=4200); motor(p4 + 1.0, p9 + .2, .55); fx(WH + "m:cinematic-wind-swoosh-1471", p4 + .1, .30, .8, lp=3600); tic(p4, p7, .16, .26, (38, 50, 45, 50)); [nota(PI_, m, w(21, x) + .02, .7, .34) for x, m in (("un", 62), ("dos", 65), ("tres", 69))]; [fx(WH + "m:slow-sweeping-swoosh-163", w(21, x) - .05, .22, .5, lp=3400) for x in ("un", "dos", "tres")]
acorde(TR, [50, 57], p6, p7 - p6, .20, at=.6); latido(p6 + .3, .5); latido(p6 + .68, .4); mel(MB, p7 + .05, [(0, 74, .25), (.25, 78, .25), (.5, 81, .25), (.75, 86, .7)], .36); acorde(STR, [50, 57, 62, 66], p7, p8 - p7, .24, at=.3); acorde(HN, [50, 57, 62], p7 + .3, p8 - p7 - .2, .12, at=.4)
nota(CB, 25, p8, p9 - p8 + .2, .46, at=.5); acorde(TR, [49, 50, 56], p8 + .1, p9 - p8, .30, at=1.0); viento(p8, p9, .26)
# ═ 22-24 · El mismo letrero ═
q1 = w(22, "aparecio"); q2 = S(23) - .14; q3 = S(24) - .13; q4 = w(24, "no"); q5 = w(24, "estabamos", 1); q6 = FE(24) + .30; q7 = S(25) - .15
motor(p9, q2 - .32, .60); viento(p9, q2, .30); tic(p9, q2 - .3, .20, .28, (38, 37)); nota(CB, 24, p9, q2 - p9 - .3, .44, at=.6); fx("risers/mi_reverse_sweep.mp3", q2 - 1.2, .44, .88, sal=.02, lp=3600)
susto(q2 + .03, 1.05); motivo(w(23, "cuatrocientos") + .02, .44, .34, "tubular_bells", 0, 1.6); nota(CB, 25, q2, q3 - q2, .44, at=.2); freno_ = fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", q2 - .34, .10, .3, lp=1600)
motor(q3, q7, .42); viento(q3, q7, .30); acorde(TR, [49, 52, 55, 58], q3, q5 - q3, .30, at=1.0); latido(q4 + .1, .8); latido(q4 + .5, .7); golpeS(q5, 1.0); campana(q5 + .05, .30, 38, 3.0); nota(CB, 24, q5, q6 - q5 + .4, .48, at=.2)
[fx("clicks/m:on-or-off-light-switch-tap-2585", q6 + x, .26, .06, tono=.7) for x in (.05, .16, .31, .40, .58, .66)]; aliento(q6 + .1, .50, 1.1, .62); fx("clicks/m:on-or-off-light-switch-tap-2585", q7 - .5, .7, .2, tono=.6); sub(q7 - .5, .9)
# ═ 25-26 · Todo el pueblo ═
r1 = w(25, "de"); r2 = w(25, "el", 1); r3 = S(26) - .14; r4 = FE(26) + .18; r5 = S(27) - .16
golpeS(q7 + .05, .9); motor(q7, r1 + .2, .30); cama(SUS, q7 + .1, r3, .20, lp=3000, f=.4); viento(q7, r3, .24); acorde(CH, [50, 57, 61], q7 + .1, r1 - q7, .24, at=1.0); nota(CB, 26, q7, r2 - q7, .42, at=.3)
[golpe(t_, .16, 1200) for t_ in (r1, w(25, "en", 1))]; acorde(TR, [50, 53, 58, 61], r1, r2 - r1, .24, at=1.4); pasos(r2 - .1, r2 + .7, .32, .38, .8, 1400, .3); fx(PF + "haz_Door_Squeak_Reverb", r2 + .55, .36, .9, tono=.8, lp=3200); nota(CE, 37, r2, r3 - r2, .28, at=.4)
cuarto(r3, r4, .5); nota(CL_, 50, r3, .9, .22, at=.1); nota(CL_, 49, r3 + .9, r4 - r3 - .8, .24, at=.1); nota(CB, 25, r3, r4 - r3, .40, at=.3)
golpe(r4 + .25, .55, 700); [fx(IM + "cc0_dry-thud", r4 + .25 + .02 * k, .8 - .1 * k, .4, tono=.55 + .06 * k, lp=900, r=.4) for k in range(5)]; sub(r4 + .27, 1.0); nota(TI, 38, r4 + .26, 1.4, .7); acorde(TR, [49, 50, 56, 61], r4 + .3, r5 - r4 - .3, .32, at=1.0)
# ═ 27-31 · Eran dos ═
t1 = w(27, "el"); t2 = S(28) - .30; t3 = S(29) - .14; t4 = S(30) - .16; t5 = FE(30) + .12; t6 = w(31, "ya"); t7 = w(31, "tenian"); t8 = FE(31) + .15; d_ = w(27, "doblo")
viento(r5, t1, .28); golpeS(d_ + .05, .9); acorde(STR, [46, 53, 58, 61], d_, t1 - d_, .26, at=.1); fx(PF + "m:cloth-slide-out-1898", d_, .24, .4, tono=.8)
cama(casa, t1, t6, .14, lp=1800); cuarto(t1, t5, .3); pasos(t1, t1 + .5, .2, .3, .9, 1500); fx(PF + "m:cloth-slide-out-1898", t1 + .6, .12, .4)
t = t1 + .75
while t < w(29, "movio") - .1: latido(t, .85); latido(t + .20, .5); t += .82
mel(MB, S(28) + .1, [(0, 74, .4), (.4, 78, .4), (.8, 81, .9)], .24); acorde(STR, [50, 57, 62, 66], t2, t3 - t2, .16, at=.5); t = w(29, "movio") + .05
while t < t4 - .5: latido(t, .85); latido(t + .20, .5); latido(t + .41, .72); latido(t + .58, .44); t += .86
nota(STR, 61, t3 + .3, t4 - t3 - .7, .16, at=1.0); golpeS(S(30) + .02, 1.1); nota(PI_, 37, S(30) + .02, 1.4, .5); acorde(TR, [46, 53, 58, 61], t5, t6 - t5, .24, at=.4); golpe(w(31, "dos") + .02, .24, 2000)
cuarto(t6, t8, .5); nota(CB, 25, t6, t7 - t6, .44, at=.3); truena(t6 + .1, t7 - .1, .14, .40); aliento(t7 - .2, .44, 1.4, .62); nota(CB, 24, t7, t8 - t7, .52, at=.2); truena(t7, w(31, "dos", 1) - .2, .08, .5); susto(w(31, "dos", 1), .85); acorde(TR, [49, 52, 55, 58], t7, t8 - t7, .32, at=.8)
# ═ 32 · Contándonos ═
u1 = w(32, "pero"); u2 = w(32, "frente"); u3 = w(32, "contandonos"); u4 = FE(32) + .25; u5 = S(33) - .16; cz = w(32, "cortinas") + .1
cama(casa, t8, u1, .12, lp=2000); pasos(t8 + .05, cz - .3, .15, .55, 1.0, 1800, .15); tic(t8, u1, .12, .34, (38, 50, 38, 49)); cortina(cz - .15, .60); golpe(cz + .05, .2, 1200); cortina(u1 - .02, .22); acorde(TR, [50, 56, 59], u1, u2 - u1, .26, at=.8); nota(CB, 38, u1, u2 - u1, .36, at=.3)
viento(u1 + .1, u5, .32, f=.3); cama(SUS, u2, u4, .34, lp=4200, f=.3); acorde(CH, [50, 57, 61], u2, u3 - u2, .26, at=.8); nota(CB, 26, u2, u4 - u2, .48, at=.4); [fx(IM + "cc0_dry-thud", u3 + .05 + .17 * k, .16, .08, tono=1.4, lp=1600) for k in range(int((u4 - u3) / .17))]
nota(CB, 23, u4, u5 - u4 + .1, .56, at=.3); aliento(u4 + .3, .55, 1.3, .60); truena(u4 + .1, u5 - .2, .08, .5); acorde(TR, [49, 50, 55, 61], u4, u5 - u4 - .1, .36, at=1.0); sub(u4 + .6, .9)
# ═ 33-34 · El papel ═
x1 = w(33, "paso") - .1; x2 = S(34) - .55; x3 = FE(34) + .20; x4 = x3 + 1.15
cuarto(u5, x3, .5); cama(casa, u5, x3, .12, lp=1800); [fx("ticks_typing/cc0_clock-tick", u5 + .1 + .5 * k, .22, .2, tono=.8 if k % 2 else .9) for k in range(4)]; nota(CE, 38, u5, x1 - u5, .26, at=.5)
fx(PF + "m:paper-slide-1530", x1 + .12, .60, .9, tono=.9); fx(PF + "m:paper-slide-1530", x1 + .55, .34, .7, tono=1.1); nota(STR, 61, x1 + .3, x2 - x1, .13, at=.8); fx(PF + "cc0_page-turn", x2 + .05, .40, .5, tono=.9); nota(CB, 25, x2, x3 - x2, .40, at=.5); acorde(TR, [50, 56, 61], x2 + .4, x3 - x2 - .45, .24, at=1.6)
golpeS(w(34, "daniel") + .30, 1.0); [latido(x3 + .10 + .50 * k, .85) for k in range(int((END - x3 - .4) / .5))]; nota(CB, 24, x3, END - x3 - .4, .52, at=.4); acorde(TR, [49, 50, 56, 61], x4, END - x4 - .42, .40, at=1.0); mel(MB, x4 + .05, [(0, 74, .3), (.3, 77, .3), (.6, 73, .9)], .26); fx("risers/mi_reverse_sweep.mp3", END - 1.25, .50, .88, sal=.02, lp=3800); susto(END - .36, .8); fx("clicks/m:on-or-off-light-switch-tap-2585", END - .36, .5, .2, tono=.6)
mezclar("trece_1_p1.m4a", silencios=((sl + .25, a3, .15), (kn[2] + .25, b1 - .05, .2), (n2_ + .5, Y, .3), (off + .02, off + .4, .4), (q2 - .30, q2 - .01, .1), (S(30) - .35, S(30) - .02, .1)), corte=END - .02, musica=-4.5)
