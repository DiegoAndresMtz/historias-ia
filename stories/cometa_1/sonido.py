"""Sonido de «Yo lo hago volar», parte 1. Re. Cometa tiene fanfarria de metales; Leo, la misma melodía en caja de música y en menor. Cada vez que mira suena un vidrio que sube.
Los viernes suenan a juguete (plástico y maderas). En la azotea de noche solo hay viento; el discurso se lee en silencio.
Uso: python3 stories/cometa_1/sonido.py → remo/public/cometa_1_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
from sonido_cometa import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
# ═ Gancho ═
a1 = w(0, "no") - .10; a2 = w(0, "yo") - .10; a3 = w(0, "y") - .10; a4 = S(1) - .12; vi = w(0, "villano") - .06
publico(0, a1, .46); zum(.02, .55, 1.9); fanfarria(.06, .30, .40); capa(1.3, .3); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", a1 + .28, .20, .5, lp=3000); cama(calle, a1, a3, .26, lp=2600); mel(CL_, a1 + .45, [(0, 62, .16), (.18, 61, .16), (.36, 60, .3)], .20)
mirada(a2 + .10, 1.3, .52); latido(a2 + .15, .5); viento(a3, a4, .40, 1600); acorde(TR, [50, 56, 62], a3 + .02, a4 - a3, .30, at=.5); golpe(vi, .30, 2600); sub(vi, .9); nota(TI, 38, vi, 1.0, .6); nota(TB, 38, vi, 1.0, .40, at=.02); nota(TB, 44, vi, 1.0, .32, at=.02)
# ═ El don ═
b1 = w(1, "puedo") - .12; b2 = w(1, "un") - .10; b3 = w(1, "un", 1) - .10; b4 = w(1, "una") - .10; b5 = w(1, "lo", 1) - .12; b6 = w(1, "porque") - .10; b7 = S(2) - .10; jj = w(1, "levantar", 1)
cama(casaD, a4, b3, .18, f=.2); mirada(a4 + .06, 1.0, .40); flota(a4 + .4, b3, .10); solo(a4 + .15, .40, .26, MB, 5, 12); solo(b1 + .2, .40, .24, CEL, 5, 12); acorde(STR, [50, 57, 62, 65], a4 + .1, 1.6, .12, at=.4); acorde(STR, [46, 53, 58, 62], b1, b2 - b1, .13, at=.4)
fx(CL + "synth__glass_tick_3500hz", b2 + .30, .30, .1); fx("ambience/haz_Wine_Glass_Fill.mp3", b2, .10, .9, hp=400); nota(GLK, 86, b2 + .08, .5, .22); cama(calle, b3, b7, .28, lp=2600); motor(b3, b4, .4); zum(b3, .30, .5); nota(GLK, 88, b3 + .08, .5, .22); fx(IM + "m:spring-metal-hit-2302", b3 + .42, .10, .4, lp=3000); zum(b4, .30, .5); nota(GLK, 90, b4 + .08, .5, .22); mel(CL_, b4 + .3, [(0, 74, .10), (.12, 73, .10), (.24, 74, .10), (.36, 73, .10), (.48, 74, .2)], .16)
mel(PZ, b5 + .1, [(0, 50, .3), (.42, 57, .3), (.84, 62, .3), (1.26, 61, .3)], .32); nota(CB, 38, b5 + .3, jj - b5 - .3, .24, at=.8); fx(PF + "m:cloth-slide-out-1898", jj - .1, .22, .3); fx(IM + "cc0_dry-thud", jj + .34, .55, .2, tono=.8, lp=900); mel(CL_, jj + .45, [(0, 57, .2), (.22, 53, .4)], .22); solo(b6 + .15, .36, .24, MB, 3)
# ═ Darío ═
c1 = w(2, "todos") - .10; c2 = w(2, "a") - .10; c3 = S(3) - .10
cama(AMB + "m:loud-children-crowd-outdoors-448", b7, c3, .15, lp=1700); mel(HARP, b7 + .1, [(0, 62, .4), (.22, 66, .4), (.44, 69, .4), (.66, 74, .8)], .26); acorde(STR, [50, 57, 62, 66], b7 + .1, c1 - b7, .13, at=.3); fanfarria(c1 + .05, .17, .24, 5, False); [fx(IM + "m:short-slap-or-clap-2167", c1 + .15 + k * .33, .14, .12, lp=3000) for k in range(3)]
mel(CL_, c2 + .1, [(0, 62, .4), (.5, 65, .4), (1.0, 64, .3), (1.35, 62, .3), (1.7, 57, .8)], .20); mel(PZ, c2 + .1, [(0, 50, .3), (.5, 53, .3), (1.0, 50, .3), (1.7, 45, .4)], .22)
# ═ El techo ═
d1 = w(3, "lo") - .10; d2 = w(3, "y") - .08; d3 = w(3, "a") - .10; d4 = w(3, "abajo") - .12; d5 = w(3, "a", 2) - .10; d6 = S(4) - .12; e1 = S(5) - .16; re = w(3, "resbalo") + .10
cama(casaD, c3, e1, .22, f=.1); pasos(c3 + .05, re - .1, .22, .30, 1.4, 2600); fx(IM + "cc0_impact-wood-light", re, .5, .2, tono=.7, r=.2); fx(WH + "m:deep-air-woosh-2604", re + .05, .45, .7, tono=.9); nota(TR, 62, c3 + .2, d1 - c3, .16, at=.6); acorde(TR, [62, 68, 74], re, d1 - re, .30, at=.05)
mirada(d1 + .06, .62, .62); golpe(d2 + .02, .16, 5200); flota(d2, d4, .16); nota(CEL, 86, d2 + .05, 1.0, .24); solo(d2 + .15, .30, .20, CEL, 3, 12); nota(CB, 37, d3, d4 - d3, .34, at=.3); latido(w(3, "sangro") - .02, .55); latido(w(3, "sangro") + .38, .45); nota(CE, 50, d3 + .3, 1.3, .20, at=.4)
aplauso(d4, d5, .42); cama(AMB + "m:happy-crowd-cheer-975", d4 + .5, d5, .26, lp=5000); fanfarria(d4 + 1.15, .20, .26, 5, False); cama(AMB + "m:crowd-clapping-442", d5, d6, .30, lp=700, ini=3); nota(CE, 50, d5, 1.0, .30, at=.05)
mel(PZ, d6 + .15, [(0, 62, .2), (.22, 65, .2), (.44, 62, .2), (.66, 68, .2), (1.2, 62, .2), (1.42, 65, .2), (1.64, 69, .4)], .30); nota(CB, 38, d6 + .1, 1.6, .20, at=.4)
# ═ Nace Cometa ═
e2 = w(5, "el") - .10; e3 = w(5, "yo") - .10; e4 = w(5, "y") - .10; e5 = S(6) - .02; f1 = S(7) - .20
viento(e1, e3, .24); capa(e1 + .1, .34); fanfarria(e1 + .06, .30, .42); zum(e2 + .10, .60, .9); acorde(BR, [50, 57, 62, 66], e2 + .1, .8, .22, at=.02); cama(ovacion_, e3, e4, .30, lp=2400); mirada(e3 + .05, 1.2, .34); solo(e3 + .10, .28, .24, MB, 5, 12); publico(e4, e5, .50); fanfarria(e4 + .08, .26, .46, 5, True, 2); zum(e4, .35, 1.6)
cama(calle, e5, f1, .30, lp=2400); mel(CL_, e5 + .3, [(0, 62, .22), (.32, 69, .22), (.64, 66, .4), (1.2, 61, .5)], .24); mel(PZ, e5 + .3, [(0, 38, .2), (.64, 45, .2), (1.2, 37, .3)], .34)
# ═ La máscara ═
f2 = S(8) - .22; g1 = w(8, "me", 1) - .12; g2 = w(8, "llevamos") - .12; g3 = w(8, "el") - .10; g4 = w(8, "y") - .08; g5 = w(8, "todos") - .10; g6 = w(8, "con") - .10; g7 = S(9) - .10; h1 = g5 + (g6 - g5) / 3; h2 = g5 + 2 * (g6 - g5) / 3
cama(casa, f1, g1, .20, f=.1); mel(MB, f1 + .1, [(0, 74, .4), (.45, 77, .4), (.9, 80, .9)], .20); nota(STR, 62, f1 + .2, 1.6, .10, at=.6); nota(CB, 38, f2, g1 - f2, .38, at=.5); nota(TR, 56, f2 + .2, 1.2, .20, at=.6); fx(IM + "cc0_impact-wood-light", f2 + 1.02, .55, .25, tono=.6, lp=2600); mirada(f2 + 1.1, .5, .36, True)
fx(IM + "m:warfare-horn-2289", g1 + .02, .16, 1.5, lp=1800); acorde(TB, [38, 45, 50, 56], g1 + .05, 1.3, .42, at=.02); nota(TI, 38, g1 + .05, 1.0, .7); sub(g1 + .05, .8); motor(g1, g2, .35); cama(AMB + "m:rioting-crowd-376", g1, g2, .22, lp=2600); flota(g1 + .1, g2, .14)
viento(g2, g3, .22); [plas(g2 + z, .42, k % 3) for k, z in enumerate((.18, .45, .78, 1.05, 1.36, 1.65, 1.86))]; tic(g2 + .05, g3, .15, .30, (50, 57, 53, 57, 50, 58, 53, 57)); publico(g3, g4, .48); fanfarria(g3 + .02, .13, .42, 5, False); porrazo(g4 + .48, .85); mel(CL_, g4 + .12, [(0, 69, .12), (.13, 66, .12), (.26, 62, .25)], .24)
for z in (g5, h1, h2): vuelo(z - .02, .22, .3); porrazo(z + .32, .62); nota(PZ, 50, z + .32, .2, .4)
plas(g6 + .18, .34); fx(IM + "m:spring-metal-hit-2302", g6 + .28, .14, .6, tono=1.4); mel(PZ, g6 + .2, [(0, 62, .15), (.18, 66, .15), (.36, 69, .15), (.8, 74, .3)], .26); cama(ovacion_, g4, g7, .16, lp=1800)
# ═ La niña ═
i1 = w(9, "desde") - .12; i2 = w(9, "levanto") - .10; i3 = w(9, "nadie") - .12; i4 = S(10) - .10
cama(ovacion_, g7, i1, .16, lp=1100); viento(g7, i4, .30); nota(CB, 38, g7 + .1, 1.6, .24, at=.4); solo(i1 + .1, .46, .28, MB, 5, 12); nota(STR, 74, i1, i2 - i1, .10, at=.8); mel(CEL, i2 + .2, [(0, 81, .5), (.45, 86, .9)], .22); flota(i2 + .6, i4, .10); mirada(i3 + .25, 1.3, .20); nota(TR, 65, i3, i4 - i3, .16, at=.7); fx(IM + "m:plastic-hit-3204", i3 + .30, .10, .3, tono=1.4)
# ═ Quiero dejarlo ═
j1 = S(11) - .20; j2 = w(11, "y") - .10; k0 = S(12) - .16; k1 = w(12, "en") - .10; l0 = S(13) - .14
viento(i4, l0, .24, 1500); cama(noche, i4, l0, .12, lp=4200); solo(i4 + .15, .52, .26, PI_, 5); acorde(STR, [50, 57, 62, 65], i4 + .1, 2.4, .11, at=.8); acorde(STR, [46, 53, 58, 62], j1, j2 - j1, .12, at=.6); mel(PI_, j1 + .3, [(0, 58, .5), (.6, 62, .5), (1.2, 65, .9)], .20); acorde(STR, [48, 55, 60, 64], j2, k0 - j2, .13, at=.4); mel(PI_, j2 + .2, [(0, 67, .4), (.4, 72, .8)], .22)
fx(PF + "m:cloth-slide-out-1898", k0 + .35, .22, .5, tono=.8); acorde(STR, [50, 57, 62, 66], k0 + .3, 1.6, .17, at=.3); mel(PI_, k0 + .4, [(0, 66, .5), (.4, 69, .9)], .24); nota(CB, 37, k1 + .6, 1.6, .46, at=.7); acorde(TR, [49, 56, 62], k1 + .7, l0 - k1 - .75, .22, at=.9)
# ═ El discurso ═
l1 = w(13, "no") - .12; l2 = w(13, "sobre") - .12; l3 = w(13, "escrito") - .12; m0 = S(14) - .20; m1 = w(14, "hoy") - .10; m2 = F(14) + .10; m3 = m2 + .95; ma = w(14, "mate") - .05
cama(casa, l0, END, .30, f=.15); fx(PF + "haz_Door_Squeak_Reverb", l0, .16, .8, lp=3000); pasos(l0 + .5, l1, .38, .34, 1.0, 1700, .3); nota(CE, 50, l0 + .3, 2.0, .18, at=.8); fx("ticks_typing/cc0_clock-tick", l1 + .15, .2, .2); fx("ticks_typing/cc0_clock-tick", l1 + .65, .2, .2); solo(l2 + .1, .50, .20, CE, 5, -12); hoja(l3 + .02, .36, 1); nota(CB, 38, l3, m0 - l3, .26, at=.8)
hoja(m0 + .35, .14, 4); nota(TR, 57, m0, m1 - m0, .14, at=.8); nota(TR, 58, m1, ma - m1, .20, at=.6); fx(WH + "m:cinematic-suspense-swell-786", ma - 1.0, .22, 1.05, lp=2600); golpe(ma + .05, .30, 2400); sub(ma + .05, .8); acorde(TR, [50, 56, 62, 63], ma + .05, m3 - ma, .24, at=.1); latido(m2 + .2, .6); latido(m2 + .62, .5)
acero(m3 + .02, .46); nota(TI, 38, m3 + .02, .8, .5); acorde(TB, [38, 44, 50], m3 + .02, END - m3 - .05, .34, at=.04); nota(GLK, 98, m3 + .4, .6, .14)
mezclar("cometa_1_p1.m4a", silencios=((l1 + .05, l2 - .1, .4), (m0 + .1, m1, .5)), corte=END - .02, musica=-5.5)
