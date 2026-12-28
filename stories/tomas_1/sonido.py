"""Sonido de «Todos tienen mi nombre», parte 1. Do menor. Las letras caen con madera y celesta; el rojo es un tritono grave con latido; TOMÁS cae como un golpe de timbal cada vez.
El tema de Tomás es una línea de chelo que se repite cada vez que tacha un nombre. En el espejo se va la música. La puerta suena sola.
Uso: python3 stories/tomas_1/sonido.py → remo/public/tomas_1_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
from sonido_tomas import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
# ═ 1 · Gancho ═
a1 = w(0, "el") - .08; mt = w(0, "matar") - .02; a2 = w(0, "esta") - .08; a3 = w(0, "y") - .10; a4 = w(0, "estaba") - .10; a5 = S(1) - .16
cama(dia_, 0, S(3) - .14, .30, lp=3200, f=.1); fx(IM + "m:deep-dark-horror-drum-557", 0, .34, 1.2, lp=1400, sal=.6); letras(.22, 4, .10, .52); acorde(TR, [48, 51, 55], .1, a1, .20, at=.7)
fx(WH + "m:slow-sweeping-swoosh-163", a1 - .05, .20, .8, lp=2600); nota(CE, 48, a1, mt - a1, .36, at=.3); rojo(mt, .62); pasos(a2, a3, .30, .20, 1, 1500); tic(a2, a3, .20, .24); acorde(STR, [48, 55, 60], a2, a3 - a2, .14, at=1.0)
[cae(a3 + .16 + k * .085, .52 if k == 0 else .20 + .02 * k) for k in range(0, 10, 1) if k % 2 == 0 or k < 2]; acorde(TR, [48, 51, 54, 57], a3 + .1, a4 - a3, .38, at=1.0); fx(WH + "m:cinematic-suspense-swell-786", a3 + .1, .30, a4 - a3, lp=3000)
golpe(a4, .22, 2600); latido(a4 + .02, .7); latido(a4 + .42, .55); nota(CB, 36, a4, 1.2, .46)
# ═ 2 · Me llamo Tomás ═
b1 = w(1, "y") - .1; b2 = S(2) - .14; tema(a5 + .05, .42, .36, n=8); tic(a5, b2, .21, .20); nota(TI, 36, b1, .8, .28)
c1 = w(2, "pero") - .1; c2 = w(2, "solo") - .1; c3 = w(2, "y") - .1; c4 = S(3) - .14; na = w(2, "aparece") + .05; ro = w(2, "rojas") - .06; ho = w(2, "hoy") - .02
tic(b2, c1 - .1, .24, .20, (60, 63, 67, 63, 56, 60, 63, 60)); cama(multitud_, b2, c1, .20, lp=2400); letras(na - .02, 4, .10, .42); acorde(STR, [48, 55, 63], c1, c3 - c1, .13, at=.8); fx(WH + "m:slow-sweeping-swoosh-163", c2 + .3, .12, 1.2, lp=2400)
acorde(TR, [48, 51, 54], c3, c4 - c3, .24, at=1.6); rojo(ro, .60, False); latido(ho, .75); latido(ho + .28, .55); fx(IM + "cc0_dry-thud", ho, .4, .2, tono=.6, lp=500)
# ═ 3 · Mamá y Bruno ═
d1 = w(3, "decia") - .1; d2 = w(3, "bruno", 1) - .1; d3 = w(3, "vivia") - .1; d4 = S(4) - .1
fx("tape_film/mi_film_projector_run.mp3", c4, .10, .7, lp=3000); cuarto(c4, d4, .4); nana = [(0, 72, .5), (.45, 75, .5), (.9, 79, .5), (1.35, 77, .5), (1.8, 75, .8)]; mel(MB, c4 + .15, nana, .26); letras(w(3, "vi") - .07, 5, .07, .28); fx(PF + "m:a-couple-of-glasses-clink-154", c4 + .5, .05, .4)
nota(CE, 48, d1, 1.3, .30, at=.1); pasos(d2 - .05, d2 + .6, .22, .42, .62, 900, .25); nota(CB, 36, d2, 1.8, .44, at=.05); nota(TR, 54, d2 + .3, 1.2, .22, at=.4); mel(CB, d3, [(0, 36, .5), (.5, 39, .5), (1.0, 37, .8)], .44); fx(PF + "m:cloth-slide-out-1898", d3 + .05, .20, .4, tono=.7)
# ═ 4 · Nadie me creyó ═
e1 = w(4, "nadie") - .1; e2 = w(4, "el") - .1; e3 = w(4, "espere") - .12; e4 = S(5) - .16; rr = w(4, "pusieron") + .05
tic(d4, e2 - .15, .19, .22, (60, 63, 67, 63)); cama(AMB + "m:loud-children-crowd-outdoors-448", d4, e1, .12, lp=1500); cama(calle, e1, e2, .30, lp=2600); fx(IM + "m:short-slap-or-clap-2167", e1 + .25, .12, .12, lp=1500); fx(IM + "m:short-slap-or-clap-2167", e1 + .75, .12, .12, lp=1500)
cama(noche, e2, S(7) - .14, .26, lp=5000, f=.2); cuarto(e2, S(7) - .14, .6); rojo(rr, .55); nota(TR, 55, e2, e3 - e2, .20, at=1); mel(MB, e3 + .1, [(0, 72, .6), (.6, 75, .6), (1.2, 73, 1.0)], .22); fx("ticks_typing/cc0_clock-tick", e3 + .3, .20, .2); fx("ticks_typing/cc0_clock-tick", e3 + 1.0, .20, .2)
# ═ 5 · Bruno se cayó ═
g1 = w(5, "cayo") - .08; g2 = w(5, "y") - .06; g3 = S(6) - .14; bo = w(5, "borro") - .18
pasos(e4 + .05, g1 - .1, .34, .52, .55, 700, .35); fx(PF + "haz_Door_Squeak_Reverb", e4, .14, .5, tono=.8, lp=1800); nota(CB, 34, e4, g1 - e4, .40, at=.4); fx(WH + "m:deep-air-woosh-2604", g1 - .12, .40, .5)
for k, z in enumerate((0, .10, .19, .29, .40)): fx(IM + "cc0_dry-thud", g1 + z, .75 - .07 * k, .25, tono=.55 + .05 * k, lp=800, r=.35); fx(IM + "cc0_impact-wood-light", g1 + z + .02, .26, .15, tono=1.5 + .1 * k, lp=4000, r=.3)
puertazo(g1 + .44, .40); borra(bo, .55); acorde(STR, [48, 55, 60, 63], bo + .1, 1.0, .20, at=.4)
# ═ 6 · La regla ═
h1 = w(6, "si") - .12; h2 = S(7) - .14; mu = w(6, "muere") + .02; sa = w(6, "salva") - .14
tema(g3 + .05, .42, .40, n=4); nota(CB, 36, g3, 1.6, .34, at=.2); nota(TR, 54, h1, mu - h1, .24, at=.6); golpe(mu, .20, 2200); fx(WH + "m:ghostly-whoosh-passing-2623", mu - .05, .40, 1.2, lp=2600, tono=.7); sub(mu, .8); nota(PI_, 36, mu, 1.6, .42); borra(sa, .50); mel(CL_, sa + .3, [(0, 72, .3), (.25, 75, .5)], .12)
# ═ 7 · Cuarenta y una ═
i1 = w(7, "cuarenta") - .08; i2 = w(7, "a") - .12; i3 = w(7, "no") - .12; i4 = S(8) - .14; dc = (i2 - i1) / 4
tema(h2, .24, .42, n=8); tic(h2, i2, .12, .22); nota(TI, 36, h2, .6, .3); tacha(h2 + .05, .60); [tacha(i1 + q * dc + .02, .70 + .05 * q, 1 + .06 * q) for q in range(4)]; [nota(TI, 36 + (q % 2) * 3, i1 + q * dc, .3, .30) for q in range(4)]
cama(noche, i2, i4, .34, lp=5000); pasos(i2 + .05, i3, .33, .30, .8, 1400, .2); nota(CH, 48, i2 + .2, i4 - i2 - .4, .16, at=1.4); nota(CH, 54, i2 + .9, i4 - i2 - 1.1, .14, at=1.4); mel(CEL, i2 + .6, [(0, 79, .5), (.6, 80, .5), (1.2, 78, 1.0)], .12); fx(PF + "m:cloth-slide-out-1898", i3 + .3, .20, .3); rojo(i4 - .55, .28, False)
# ═ 8 · La pared ═
j1 = w(8, "duermo") - .12; j2 = S(9) - .14; cuarto(i4, j2, .5); cama(dia_, i4, j2, .10, lp=900); tema(i4 + .05, .36, .40, n=8); nota(CB, 36, i4, 2.6, .34, at=.4); mel(MB, j1 + .05, [(0, 72, .4), (.35, 75, .4), (.7, 79, .9)], .24); acorde(STR, [48, 55, 63], j1, j2 - j1, .16, at=.3)
# ═ 9 · Hasta hoy ═
hy = w(9, "hoy") - .15; k1 = w(9, "el") - .1; k3 = w(9, "un") - .1; k4 = w(9, "tomas") - .1; k5 = w(9, "tomas", 1) - .1; k6 = w(9, "tomas", 2) - .1; k7 = w(9, "todos") - .1; k8 = S(10) - .1
cama(dia_, j2, S(11) - .3, .34, lp=3400, f=.08); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", hy, .24, .5, lp=3000); golpe(hy + .22, .16, 2600); tic(k1, k4, .165, .24)
fx(PF + "cc0_paper-handle-1", k1 + .05, .24, .4); cae(w(9, "cartero") + .05, .55); fx("animals/haz_Dog_Bark_Loud_3.mp3", w(9, "perro") + .42, .16, .5, lp=3600); cae(w(9, "senora") + .02, .58, 1); motor(k3 - .1, k4 + .1, .55, k3 + .75); [cae(w(9, "autobus") + .10 + q * .09, .30, 2) for q in (0, 2, 4)]
for q, z in enumerate((k4, k5, k6)): cae(z + .10, .70 + .06 * q, 3 + q); vuelo(z - .06, .18, .3, 4000)
acorde(TR, [48, 51, 54, 57], k4, k8 - k4, .32, at=2.5); fx(WH + "m:cinematic-suspense-swell-786", k7 - .1, .34, k8 - k7 + .1, lp=3200); nota(CH, 60, k7, 1.4, .26, at=.8); nota(CB, 36, k7, 1.5, .46, at=.1)
# ═ 10 · Corrí ═
l1 = S(11) - .3; l2 = w(11, "por") - .12; l3 = S(12) - .06; l4 = S(13) - .18
pasos(k8 + .02, l1, .165, .50, 1.1, 2200, .1); tic(k8, l1, .11, .30, (48, 48, 51, 48, 54, 48, 55, 54)); nota(TI, 36, k8, .4, .4); fx(IM + "m:terrifying-creature-breath-2234", k8 + .1, .05, .9, hp=600)
cuarto(l1, l4, .5); cama(casaD, l1, l4, .16, f=.3); mel(MB, l1 + .1, [(0, 72, .5), (.5, 75, .5), (1.0, 79, .8)], .20); nota(STR, 60, l1 + .2, 1.6, .10, at=.6); nota(TR, 55, l2, l3 - l2, .22, at=1.0); latido(l2 + .4, .5); latido(l2 + .8, .5); latido(l2 + 1.2, .6)
cae(S(12) + .02, 1.0, -1); golpe(S(12) + .02, .34, 2800); sub(S(12) + .02, 1.0); nota(PI_, 36, S(12) + .02, 1.6, .5); nota(PI_, 42, S(12) + .02, 1.4, .34)
# ═ 11 · Encerrado ═
m1 = w(13, "y") - .1; m2 = w(13, "si") - .1; m3 = w(13, "pero") - .1; m5 = S(14) - .16; la = w(13, "llave") - .22; pu = l4 + .42
puertazo(pu, .85); cerrojo(pu + .35, .5); cuarto(pu, S(17) + .1, .55); pasos(l4, pu - .05, .15, .4, 1, 1800); fx(WH + "m:quick-air-woosh-2605" if False else WH + "m:deep-air-woosh-2604", la - .08, .30, .4, hp=300); llaves(la + .02, .10, .3); llaves(la + 1.0, .10, .6); cama(dia_, m1, m2, .16, lp=1600)
tema(m2 + .05, .52, .32, n=5); nota(CB, 36, m2, 2.4, .30, at=.6); cama(dia_, m3, m5, .30, lp=2600, f=.1); cama(multitud_, m3, m5, .20, lp=2000); rojo(m3 + .05, .42, False); acorde(CH, [48, 54, 60], m3 + .3, m5 - m3 - .3, .20, at=1.4)
# ═ 12 · El espejo ═
n1 = w(14, "sobre") - .12; el = w(14, "elena") - .12; er = w(14, "rojo") - .12; n4 = S(15) - .14
pasos(m5 + .1, m5 + 1.2, .36, .30, .9, 1300, .2); nota(CE, 48, m5, 2.0, .22, at=.8); fx("ticks_typing/cc0_clock-tick", n1 + .3, .16, .2); fx("ticks_typing/cc0_clock-tick", n1 + 1.3, .16, .2); fx("ticks_typing/cc0_clock-tick", n1 + 2.3, .16, .2); nota(TR, 60, n1 + 1.4, el - n1 - 1.5, .14, at=1.0)
letras(el, 5, .13, .62, (72, 75, 78, 80, 84)); rojo(er, .85); golpe(er, .24, 2600); acorde(TR, [48, 54, 59], er, n4 - er + 1.8, .26, at=.3)
# ═ 13 · La puerta ═
kn = w(16, "tocaron") + .04; o2 = S(17) - .55; o4 = F(17) + .12; lk = w(17, "llave") - .55; nota(CB, 36, S(15), 1.8, .30, at=.6); [toque(kn + q * .26, .95 - .05 * q, 2400, .70, .35) for q in range(3)]; latido(kn + .75, .6); latido(kn + 1.15, .5)
cama(casa, o2, o4, .30, f=.1); fx(PF + "m:cloth-slide-out-1898", o2 - .05, .12, .3, tono=.8); mel(CEL, o2 + .15, [(0, 84, .5), (.45, 87, .5), (.9, 86, 1.2)], .16); nota(STR, 72, o2 + .2, 2.4, .08, at=1.0); nota(CB, 37, S(17) + 1.0, 2.0, .28, at=1.0); llaves(lk, .16, .5); llaves(lk + .5, .12, .4)
rojo(o4 + .02, .75); acorde(TR, [48, 54, 59, 60], o4, END - o4 - .1, .40, at=.9); cerrojo(o4 + .85, .75); nota(TI, 36, END - .32, .4, .6); sub(END - .32, .7)
mezclar("tomas_1_p1.m4a", silencios=((n1 + .1, n1 + 1.3, .3), (kn - .3, kn + .7, .1)), corte=END - .02, musica=-5.5)
