"""Sonido de «Yo lo hago volar», parte 3 (final). Empieza en re menor. En el cuarto de la niña la melodía suena en caja de música; nadie mira a Cometa y el público se calla con el golpe,
y cuando Leo se mira en el vidrio la misma melodía entra por fin en mayor con toda la orquesta.
Uso: python3 stories/cometa_3/sonido.py → remo/public/cometa_3_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
from sonido_cometa import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
def lejos(a, b, g=.24): cama(ovacion_, a, b, g, lp=1100, f=.12)
# ═ No se cayó ═
a1 = w(0, "metros") + .10; a2 = w(0, "y") - .10; a3 = S(1) - .10
viento(0, a3, .42, 2100); lejos(0, a3, .22); golpe(.04, .28, 2600); nota(TI, 38, .04, 1.0, .7); acorde(TR, [50, 56, 62], .05, a2, .30, at=.5); mel(TB, .05, [(0, 38, .8), (.8, 41, .8), (1.6, 44, 1.0)], .34); zum(a1, .26, 1.0); toque(a2 + .30, .30, 3000, 1.4, .4); toque(a2 + .72, .26, 3000, 1.5, .4); nota(CB, 37, a2, a3 - a2, .40, at=.2)
# ═ Alguien más ═
b1 = w(1, "con") - .10; b2 = w(1, "ahora") - .12; b3 = S(2) - .08
recuerdo(a3, .30); cama(ovacion_, a3, b1, .32, lp=3200); fanfarria(a3 + .08, .32, .22, 5, False); recuerdo(b1, .20); cama(ovacion_, b1, b2, .20, lp=1400); solo(b1 + .02, .22, .26, MB, 5, 12); flota(b1, b2, .16); viento(b2, b3, .28); nota(TR, 57, b2, b3 - b2, .20, at=1.0); nota(TR, 58, b2 + 1.0, b3 - b2 - 1.0, .20, at=.8); latido(b2 + .4, .5); latido(b2 + .85, .5); latido(b2 + 1.3, .55); latido(b2 + 1.75, .6)
# ═ La ventana ═
c1 = w(2, "la", 2) - .12; c2 = w(2, "aquel") - .12; c3 = w(2, "estaba", 1) - .10; c4 = S(3) - .06; d1 = S(4) - .12
viento(b3, c2, .22); mirada(b3 + .25, 1.6, .56); golpe(b3 + .04, .16, 5200); solo(b3 + .3, .42, .32, MB, 5, 12); acorde(STR, [46, 53, 58, 62], b3 + .1, c1 - b3, .16, at=.6); acorde(STR, [48, 55, 60, 63], c1, c2 - c1, .16, at=.5); flota(c1, c2, .16); recuerdo(c2, .28); mel(CEL, c2 + .2, [(0, 81, .5), (.45, 86, .9)], .22); mirada(c2 + .75, .9, .30)
recuerdo(c3, .20); mirada(c3 + .05, 1.0, .52); [plas(c3 + z, .16, k % 3) for k, z in enumerate((.1, .45, .8))]; mel(CEL, c3 + .05, [(0, 74, .15), (.13, 77, .15), (.26, 81, .15), (.39, 86, .15), (.52, 89, .5)], .30); nota(CE, 50, c4, d1 - c4, .34, at=.4); nota(CE, 53, c4 + .1, d1 - c4 - .1, .26, at=.6); latido(w(3, "sangraba"), .55); latido(w(3, "sangraba") + .4, .45); flota(c4, d1, .14)
# ═ Perder ═
e1 = w(4, "la") - .10; e2 = w(4, "asi") - .12; e3 = w(4, "perdi") - .12; e4 = S(5) - .10
viento(d1, e4, .24, 1700); lejos(d1, e4, .12); mel(PI_, d1 + .3, [(0, 62, .5), (.5, 65, .5), (1.0, 69, .9)], .22); acorde(STR, [50, 57, 62, 65], d1 + .1, e1 - d1, .14, at=.5); flota(e1, e2, .16); mel(CEL, e1 + .4, [(0, 81, .3), (.35, 80, .3), (.7, 77, .3), (1.05, 74, .5)], .20); nota(TR, 57, e1 + .4, e2 - e1 - .4, .20, at=.7); acorde(STR, [46, 53, 58, 62], e2, e3 - e2, .20, at=.8); fx(IM + "cc0_impact-wood-light", e2 + 1.28, .45, .25, tono=.6, lp=2600); capa(e3 + .05, .30); nota(CH, 62, e3, e4 - e3, .30, at=.2)
# ═ La caída ═
g1 = w(5, "cai") - .12; g2 = w(5, "mientras") - .10; g3 = S(6) - .10; em = w(5, "empujo") - .04
viento(e4, g1, .30); fx(IM + "m:body-punch-quick-hit-2153", em, .6, .4, lp=2600); sub(em, .8); golpe(em, .22, 2600); vuelo(em + .1, .50, .7); viento(g1, g2, .70, 3600); acorde(TR, [50, 56, 62, 65], g1, g2 - g1, .40, at=.3); mel(TR, g1 + .2, [(0, 74, .25), (.25, 72, .25), (.5, 69, .25), (.75, 68, .25), (1.0, 65, .4)], .26); nota(TI, 38, g1 + .02, 1.0, .7); publico(g2, g3, .56); fanfarria(g2 + .05, .24, .40)
# ═ El vidrio ═
h1 = w(6, "porque") - .12; h2 = w(6, "pero") - .12; h3 = w(6, "y") - .12; h4 = S(7) - .14; k1 = w(7, "y") - .12; k2 = S(8) - .12; fr = w(7, "detuve") + .02; mi = w(7, "mire") - .10
viento(g3, h4, .56, 2600); nota(CB, 38, g3, h2 - g3, .30, at=.6); mel(CE, g3 + .1, [(0, 62, .8), (.8, 60, .8), (1.6, 58, .8), (2.4, 57, 1.2)], .30); acorde(STR, [50, 57, 62, 65], g3, h2 - g3, .13, at=1.0); solo(h2 + .1, .48, .30, MB, 5, 12); acorde(STR, [46, 53, 58, 62], h2, h3 - h2, .16, at=.5); acorde(STR, [48, 55, 60, 64], h3, h4 - h3, .20, at=.5); fx(WH + "m:cinematic-suspense-swell-786", h3, .24, h4 - h3 + .2, lp=3400)
viento(h4, k1, .16, 800); mirada(mi, .85, .66); latido(h4 + .02, .6); vuelo(k1 - .05, .40, .4); golpe(fr, .30, 5200); sub(fr, 1.0); nota(TI, 38, fr, 1.2, .7); acorde(CH, [50, 57, 62, 66], fr, k2 - fr, .34, at=.04); acorde(STR, [50, 57, 62, 66], fr, k2 - fr, .26, at=.05); flota(fr, k2, .20); capa(fr + .05, .34); mel(HARP, fr + .1, [(k * .06, m, .5) for k, m in enumerate((62, 66, 69, 74, 78, 81, 86))], .26)
# ═ Ruina está muerto ═
l1 = w(8, "esa") - .12; l2 = S(9) - .22
cama(ovacion_, k2, l1, .24, lp=2200); fanfarria(k2 + .1, .30, .20, 5, False); flash_(k2 + .7, .24); flash_(k2 + 1.5, .22); nota(CB, 38, k2 + .1, 2.2, .24, at=.4); cama(noche, l1, l2, .24, lp=4200); pasos(l1 - .02, l1 + .5, .24, .24, .9, 1400, .3); fx(PF + "haz_Door_Squeak_Reverb", l1 + .10, .14, .8, lp=3000); cerrojo(l1 + .04, .20); nota(PI_, 62, l1 + .5, 1.0, .2)
# ═ La niña ═
m1 = S(10) - .26; m2 = S(11) - .26; m3 = S(12) - .26; m4 = S(13) - .30
cuarto(l2, m4, .45); [fx("ambience/m:fireworks-launch-with-people-976", l2 + z, .10, 2.4, lp=900) for z in (.3, 3.6, 6.8)]; flota(l2, m4, .11); solo(l2 + .2, .55, .20, MB, 5, 12); acorde(STR, [50, 57, 62, 65], l2 + .2, m1 - l2, .10, at=.7); mel(PI_, m1 + .2, [(0, 58, .6), (.6, 62, .6), (1.2, 65, 1.0)], .18); acorde(STR, [46, 53, 58, 62], m1, m2 - m1, .11, at=.6); mel(CEL, m2 + .2, [(0, 81, .5), (.5, 80, .5), (1.0, 77, .5), (1.5, 74, .8)], .16); nota(CE, 50, m2 + .1, m3 - m2, .22, at=.6)
acorde(STR, [43, 50, 55, 58], m3, 1.5, .15, at=.5); acorde(STR, [45, 52, 57, 61], m3 + 1.5, m4 - m3 - 1.4, .17, at=.5); mel(PI_, m3 + .2, [(0, 62, .5), (.5, 65, .5), (1.0, 69, .5), (1.5, 74, 1.2)], .24); fx(PF + "m:cloth-slide-out-1898", m3 + .7, .12, .4, tono=.8)
# ═ El discurso ═
n1 = w(13, "en") - .12; n2 = w(13, "lloro") - .12; n3 = w(13, "y") - .14; n4 = w(13, "salto") - .10; n5 = S(14) - .08; q1 = w(13, "decia") + .1
viento(m4, n4, .22); lejos(m4, n1, .16); fx("clicks/m:metal-button-push-1830", m4 + .15, .16, .3); mel(HN, m4 + .2, [(0, 62, .7), (.7, 60, .7), (1.4, 57, 1.0)], .22); acorde(STR, [50, 57, 62, 65], m4 + .1, n1 - m4, .15, at=.5); cama(susurro_, n1, n2, .22, lp=2400); acorde(STR, [46, 53, 58, 62], n1, n2 - n1, .16, at=.4); mel("violin", n2 + .1, [(0, 77, .7), (.7, 76, .4), (1.1, 74, .5)], .24); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", q1 - .06, .10, .3, lp=2600); mel(CL_, q1 + .05, [(0, 66, .12), (.14, 65, .25)], .22); mel("violin", q1 + .5, [(0, 74, .4), (.4, 72, .5)], .20)
publico(n3, n5, .40, 4600); fanfarria(n3 + .08, .22, .38, 5); zum(n4 + .10, .55, 1.2); capa(n4 + .12, .30)
# ═ Nosotros dos, no ═
o1 = w(14, "nosotros") - .14; o2 = S(15) - .10
publico(n5, o1, .54); tic(n5, o1, .22, .30, (50, 57, 62, 57), TI); fanfarria(n5 + .1, .32, .30, 5, False, 2); cama(ovacion_, o1, o2, .28, lp=700); cama(casaD, o1, o2, .16); mel(PZ, o1 + .08, [(0, 62, .15), (.2, 69, .15), (.4, 66, .15), (.6, 74, .15), (.95, 69, .15), (1.15, 62, .2)], .34); mel(GLK, o1 + .08, [(0, 86, .2), (.6, 90, .2), (1.15, 86, .3)], .14)
# ═ Nadie lo miró ═ (cambio del 1-ene-2027: nadie lo mira y se estrella)
p1 = o2 + 1.40; p2 = o2 + 3.10; p3 = o2 + 4.05; ti = p3 + .46; p4 = p3 + 1.30; p5 = S(16) - .18
viento(o2, p1, .74, 4200); mel(CL_, o2 + .45, [(k * .07, 81 - 2 * k, .08) for k in range(12)], .24); acorde(TR, [62, 68, 74], o2 + .42, p1 - o2 - .4, .32, at=.1); nota(TI, 38, o2 + .42, 1.0, .5)
cama(ovacion_, p1, p2, .26, lp=800); viento(p1, p2, .20, 900); nota(CB, 37, p1, p2 - p1, .44, at=.3); acorde(STR, [49, 50, 56], p1 + .1, p2 - p1, .24, at=.8); [latido(p1 + .15 + .55 * k, .75) for k in range(3)]; fx(PF + "m:cloth-slide-out-1898", p1 + .42, .22, .4, tono=.8); solo(p1 + .1, .48, .22, MB, 4, 12)
publico(p2, ti - .10, .46); viento(p2, ti - .08, 1.0, 5200); fx("risers/mi_reverse_sweep.mp3", ti - .98, .62, .88, sal=.02); acorde(TR, [56, 62, 63, 68], p2, ti - p2 - .1, .44, at=.6); [nota(TI, 38, p2 + .18 * k, .3, .34 + .05 * k) for k in range(7)]
fx(IM + "m:body-impact-falling-into-the-sand-2498", ti, 1.0, 1.0, lp=3000); fx(IM + "cc0_dry-thud", ti, 1.0, .3, tono=.5, lp=700); golpe(ti, .55, 3000); sub(ti, 1.6); nota(TI, 36, ti, 1.6, 1.0); fx(IM + "m:falling-hit-on-gravel-756", ti + .06, .55, 1.0, lp=3600); acorde(BR, [37, 38, 49], ti, 1.1, .34, at=.02)
fx(PF + "haz_crunchy_paper.mp3", ti + .01, .85, .30, tono=.55, lp=2600); fx(PF + "m:squishing-a-soggy-cloth-shirt-3167", ti + .03, .80, .9, tono=.75, lp=3400); [plas(p4 + .15 + .42 * k, .10, k % 3) for k in range(4)]
viento(ti + .5, p5, .18, 800); cama(susurro_, ti + .55, p5, .10, lp=1600); nota(CB, 26, ti + .3, p5 - ti - .3, .34, at=.8); fx(PF + "m:cloth-slide-out-1898", p4 + .35, .10, .5, tono=1.5); mel(PI_, p4 + .55, [(0, 69, .5), (.55, 65, .5), (1.1, 62, .9)], .22)
# ═ Nadie aplaudió ═
q1_ = S(17) - .24; q2 = S(18) - .22; q3 = S(19) - .30; cz = w(18, "levantarlo") + .25
viento(p5, q1_, .16, 900); fx("ambience/haz_Dog_Bark_Loud_3.mp3" if False else "animals/haz_Dog_Bark_Loud_3.mp3", p5 + .75, .025, .4, lp=1400); fx(AMB + "m:small-audience-weak-applause-521" if False else IM + "m:short-slap-or-clap-2167", p5 + .30, .0001, .1)
cama(casaD, q1_, q3, .20); mel(CEL, q1_ + .2, [(0, 81, .3), (.3, 86, .7)], .18); mel(PI_, q2 + .1, [(0, 62, .4), (.5, 66, .4), (1.0, 69, .9)], .24); acorde(STR, [50, 57, 62, 66], q2 + .1, q3 - q2, .14, at=.5); nota(CB, 38, cz - .1, q3 - cz + .1, .34, at=.3)
# ═ Volé yo ═
r1 = w(19, "me") - .14; r2 = w(19, "y") - .10; r3 = w(19, "vole") - .16; top = r3 + 1.75
cama(casaD, q3, r3, .14); pasos(q3 + .1, r1 - .2, .42, .30, 1.0, 1800, .2); solo(q3 + .2, .44, .28, PI_, 4); acorde(STR, [50, 57, 62, 66], q3 + .1, r1 - q3, .13, at=.6); mirada(w(19, "mire") - .08, 1.0, .56); acorde(STR, [46, 53, 58, 62], r1, r2 - r1, .20, at=.4); acorde(STR, [45, 52, 57, 61, 64], r2, r3 - r2 + .05, .30, at=.5); acorde(CH, [57, 61, 64], r2, r3 - r2, .26, at=.6); flota(r2, r3, .16); fx(WH + "m:cinematic-suspense-swell-786", r3 - 1.0, .30, 1.1, lp=4200); mel(HARP, r3 - .42, [(k * .06, m, .4) for k, m in enumerate((57, 61, 64, 69, 73, 76, 81))], .30)
zum(r3 - .05, .70, 1.9); viento(r3, END, .36, 3200); golpe(r3 + .05, .20, 6000); fanfarria(r3 + .06, .34, .56, 5); mel(STR, r3 + .06, [(a * .34, m + 12, d * .34) for a, m, d in FAN], .44); acorde(CH, [62, 66, 69, 74], r3 + .06, 1.7, .36, at=.05); [nota(TI, 38 if k % 2 == 0 else 45, r3 + .06 + k * .34, .5, .5) for k in range(5)]
acorde(BR, [50, 57, 62, 66, 69], top, 1.2, .34, at=.03); acorde(STR, [50, 57, 62, 66, 74, 78], top, END - top, .36, at=.05); acorde(CH, [62, 66, 69, 74], top, END - top, .30, at=.1); nota(TI, 38, top, 1.4, .8); nota(CB, 38, top, END - top, .50, at=.05); mel(HARP, top + .05, [(k * .07, m, .6) for k, m in enumerate((62, 66, 69, 74, 78, 81, 86, 90))], .34); solo(top + 1.0, .22, .34, GLK, 5, 12); [nota(MB, m, top + 1.0 + a * .22, d * .25, .34) for a, m, d in [(0, 74, .5), (.5, 81, .5), (1, 86, 1.5), (2.5, 88, .5), (3, 90, 2.0)]]
mezclar("cometa_3_p1.m4a", silencios=((h4, mi, .5), (ti - .11, ti - .01, .15), (p5 + .05, q1_, .5)), corte=END - .02, musica=-5.2)
