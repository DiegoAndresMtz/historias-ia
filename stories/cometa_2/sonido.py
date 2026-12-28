"""Sonido de «Yo lo hago volar», parte 2. Re menor. Arriba, viento y público lejano; la fanfarria suena torcida hasta que la música se va del todo cuando Leo cierra los ojos.
Uso: python3 stories/cometa_2/sonido.py → remo/public/cometa_2_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
from sonido_cometa import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
def lejos(a, b, g=.24): cama(ovacion_, a, b, g, lp=1100, f=.12)
# ═ Gancho ═
a1 = w(0, "matar") + .12; a2 = w(0, "lo") - .12; a3 = S(1) - .10
viento(0, a3, .40, 2000); lejos(0, a3, .30); acero(.30, .50); golpe(.04, .28, 2600); nota(TI, 38, .04, 1.0, .7); acorde(TR, [50, 56, 62], .05, a1, .32, at=.4); [nota(TB, m, t, .5, .36, at=.02) for t, m in ((.05, 38), (.62, 41), (1.2, 44))]; fx(IM + "m:hard-and-quick-punch-2143" if False else SD + "m:bass-rumble-hum-2297", a1, .5, .8, lp=140)
flash_(a1 + .02, .24); fx(CL + "synth__glass_tick_2800hz", a1 + .3, .2, .1); fx(CL + "synth__glass_tick_2800hz", a1 + .8, .2, .1); latido(a1 + .2, .6); latido(a1 + .62, .5); nota(CB, 38, a2, a3 - a2, .40, at=.6); acorde(STR, [62, 63, 68], a2, a3 - a2, .13, at=1.4); viento(a2, a3, .28, 900)
# ═ Sin Leo ═
b1 = w(1, "yo") - .10; b2 = w(1, "si") - .12; b3 = w(1, "el") - .10; b4 = S(2) - .12
viento(a3, b2, .22); fanfarria(a3 + .06, .16, .30, 5, False); mirada(b1 + .10, 1.1, .46); flota(b1 + .4, b2, .16); mel(CEL, b1 + .4, [(0, 74, .25), (.25, 77, .25), (.5, 81, .25), (.75, 86, .6)], .20); fx("reverses_rewinds/m:sci-fi-rewind-woosh-1094", b2 - .05, .18, .5, lp=2600); porrazo(b2 + .62, .5); nota(PI_, 38, b2 + .62, 1.0, .34); vuelo(b3 + .16, .45, .8); mel(CL_, b3 + .2, [(0, 74, .10), (.10, 71, .10), (.2, 67, .10), (.3, 62, .10), (.4, 56, .3)], .20)
# ═ Podía huir ═
c1 = w(2, "pero") - .12; c2 = w(2, "y") - .10; c3 = w(2, "yo") - .12; c4 = S(3) - .10; di = w(2, "discurso") - .06; tr = w(2, "tres") - .05; ex = w(2, "exacto"); ll = w(2, "llorar")
cama(noche, b4, c1, .30, lp=4500, f=.1); cama(casa, c1, c4, .28, f=.1); nota(CE, 50, b4 + .1, 1.2, .24, at=.3); fx(PF + "haz_Door_Squeak_Reverb", b4 + .4, .08, .6, lp=2600); [(hoja(z, .30, k), nota(PZ, m, z + .04, .4, .40), nota(CB, m - 12, z + .04, .5, .34)) for z, k, m in ((c1 + .02, 1, 50), (di, 4, 53), (tr, 2, 56))]
nota(TR, 57, c2, ll - c2, .16, at=1.4); fx(PF + "m:writing-scribble-on-paper-2369", ex - .1, .20, .7, lp=5000); nota(PZ, 38, ll, .5, .5); nota(TI, 38, ll, .7, .4); mel(CL_, ll + .1, [(0, 63, .2), (.2, 62, .4)], .16); nota(TR, 62, c3, c4 - c3, .22, at=.6); fx(IM + "cc0_impact-wood-light", c3 + .93, .55, .25, tono=.6, lp=2600); mirada(c3 + 1.0, .6, .40); nota(TI, 38, c3 + .93, .8, .5)
# ═ La torre ═
d1 = w(3, "cien") - .12; d2 = w(3, "cuarenta") - .12; d3 = S(4) - .12; e1 = w(4, "mas") - .12; e2 = S(5) - .32
viento(c4, d1, .40, 2600); lejos(c4, d1, .30); zum(c4 + .02, .40, 1.9); mel(TB, c4 + .1, [(0, 38, 1.0), (1.0, 45, 1.0)], .40); mel(HN, c4 + .1, [(0, 50, .5), (.5, 57, .5), (1.0, 62, 1.0)], .36); nota(TI, 38, c4 + .1, 1.0, .6); publico(d1, d2, .52, 4200); acorde(BR, [46, 53, 58, 62], d1 + .05, 1.5, .26, at=.05); nota(TI, 34, d1 + .05, 1.0, .6)
viento(d2, d3, .26); [fx(IM + "m:gun-metal-click-1121" if False else "clicks/m:metal-click-1122", d2 + .12 + k * .05, .13, .12, tono=.8 + .05 * k) for k in range(6)]; [flash_(d2 + z, .10) for z in (.55, .85, 1.05)]; tic(d2, d3, .14, .22, (50, 50, 53, 50, 56, 50, 53, 50))
lejos(d3, e2, .30); viento(d3, e2, .30); mirada(d3 + .12, 1.2, .36); flota(d3 + .3, e1, .16); solo(d3 + .15, .30, .24, MB, 5, 12); zum(e1, .55, 1.4); fanfarria(e1 + .04, .22, .34, 5, True); fx(WH + "m:cinematic-suspense-swell-786", e1, .16, 1.4, lp=3000)
# ═ Para las cámaras ═
f1 = F(5) + .20; f2 = w(6, "lo") - .14; f3 = S(7) - .30; g1 = w(7, "un") - .14; g2 = S(8) - .42; ru = w(5, "ruina"); te = w(7, "testigos")
viento(e2, f2, .24); acero(ru - .20, .40, .8); [nota(TI, 38, ru + z, .4, .55) for z in (0, .64)]; acorde(BR, [50, 57, 62, 65], ru - .05, .5, .30, at=.02); publico(f1 - .15, f2, .40, 3600); fanfarria(f1 + .05, .17, .26, 5, False); flash_(f1 + .3, .14); flash_(f1 + .9, .12)
viento(f2, g2, .20, 1100); lejos(f2, f3, .16); nota(CB, 38, f2, f3 - f2, .36, at=.8); acorde(STR, [62, 63], f2 + .3, f3 - f2, .09, at=1.0); nota(TR, 57, f3, g1 - f3, .18, at=.5); nota(TR, 58, g1, te - g1, .24, at=.8); nota(CB, 37, g1, g2 - g1, .42, at=.3); latido(te + .1, .7); latido(te + .5, .6); nota(CH, 56, te + .05, g2 - te, .24, at=.3)
# ═ Esta no ═
h1 = w(8, "esta") - .14; h2 = S(9) - .10; ct = w(8, "sido") - .05
viento(g2, h2, .26); mel(PZ, g2 + .15, [(0, 62, .15), (.18, 65, .15), (.36, 69, .15), (.8, 62, .15), (.98, 65, .15)], .24); acero(ct - .12, .42, .5); espadazo(ct + .10, .8); plas(ct + .16, .34, 2); fx(IM + "m:plastic-hit-3204", ct + .78, .24, .4, tono=1.1); acero(h1 + .02, .50); nota(GLK, 98, h1 + .35, .7, .20); nota(TB, 38, h1, .9, .46, at=.02); nota(TB, 44, h1, .9, .36, at=.02); nota(TI, 38, h1, .9, .7)
# ═ De rodillas ═
i1 = w(9, "cai") - .14; i2 = w(9, "cien") - .14; i3 = S(10) - .12; go = w(9, "hombro") - .06; su = w(9, "rodillas") - .12; im = w(9, "gritaban") + .55
vuelo(go - .22, .40, .4); espadazo(go, .95); golpe(go, .30, 2600); nota(PI_, 38, go, 1.4, .5); nota(PI_, 44, go, 1.2, .34); viento(h2, i2, .24); nota(CB, 37, i1, i2 - i1, .40, at=.2); porrazo(su, .85); nota(TI, 38, su, .9, .5); cama(canto_, i2, i3, .60, lp=4600, ini=1); publico(i2, i3, .34, 3800); tic(i2, i3, .33, .5, (38, 38, 38, 45), TI); fanfarria(i2 + .06, .33, .30, 5, False)
# ═ Lo único que lo sostenía ═
j1 = w(10, "a", 1) - .12; j2 = w(10, "con") - .10; j3 = w(10, "lo") - .12; j4 = S(11) - .12
viento(i3, j4, .36, 1700); lejos(i3, j2, .16); nota(CE, 50, i3 + .1, j1 - i3, .28, at=.5); solo(j1 + .1, .42, .20, HARP, 5, 0); nota(CB, 36, j1, j2 - j1, .36, at=.8); acero(j2 + .15, .34); nota(TR, 62, j2, j3 - j2, .22, at=.6); mirada(j3 + .1, 2.0, .46); flota(j3 + .3, j4, .26); latido(j3 + .5, .6); latido(j3 + 1.0, .6); latido(j3 + 1.5, .65); latido(j3 + 2.0, .7)
# ═ Ocho años ═
k1 = w(11, "solo") - .12; k2 = S(12) - .30; km = (j4 + k1) / 2; ci = w(12, "cerre") + .30; l1 = S(13) - .30; l2 = S(14) - .30; l3 = S(15) - .18
recuerdo(j4, .28); recuerdo(km, .24); solo(j4 + .1, .33, .28, MB, 5, 12); acorde(STR, [50, 57, 62, 65], j4, k1 - j4, .16, at=.3); cama(ovacion_, km, k1, .20, lp=2600); viento(k1, l1, .28, 1500); fx(PF + "m:cloth-slide-out-1898", k1 + .45, .20, .4); acorde(STR, [46, 53, 58, 62], k1, k2 - k1, .17, at=.6); mel(PI_, k1 + .3, [(0, 65, .5), (.5, 62, .5), (1.0, 58, 1.0)], .24)
flota(k2, ci + .30, .22); nota(CH, 62, k2, ci + .35 - k2, .22, at=.4); mirada(ci + .05, .55, .34, False); latido(ci + .60, .75); viento(l1, l2, .16, 700); latido(l1 + .65, .55); latido(l1 + 1.35, .45)
viento(l2, l3, .10, 600); fx("ticks_typing/cc0_clock-tick", l2 + .1, .0001, .1); nota(CB, 36, l2 + .35, l3 - l2 + .4, .30, at=.8)
# ═ Seguía en el aire ═
m1 = w(15, "en") - .12; m2 = w(15, "el") - .12; n0 = S(16) - .26; n1 = F(16) + .12; q0 = w(15, "quieta")
viento(l3, n1, .34, 1900); nota(TR, 57, l3 + .3, m1 - l3 - .2, .18, at=.8); zum(m1, .30, 1.6); acorde(TR, [57, 58, 63], m1, m2 - m1, .24, at=1.6); nota(CB, 37, m1, m2 - m1, .40, at=.5); golpe(q0, .26, 2600); latido(q0 + .5, .65); mel(BR, m2 + .3, [(0, 50, .5), (.5, 57, .5), (1.0, 62, 1.0)], .22); mel(CB, m2 + .3, [(0, 38, .5), (.5, 38, .5), (1.0, 37, 1.2)], .44); fx(WH + "m:cinematic-suspense-swell-786", m2 + .1, .30, n0 - m2, lp=2800)
nota(CB, 38, n0, n1 - n0, .32, at=.5); acorde(STR, [62, 68], n0 + .2, n1 - n0, .09, at=1.0); mirada(n1 + .25, 1.1, .58); solo(n1 + .15, .24, .26, MB, 5, 12); acorde(TR, [50, 56, 62, 63], n1 + .1, END - n1 - .15, .42, at=.9); nota(TI, 38, END - .34, .4, .7); sub(END - .34, .8)
mezclar("cometa_2_p1.m4a", silencios=((l1 - .02, l1 + .5, .3), (l2 - .1, l2 + .3, .2)), corte=END - .02, musica=-5.5)
