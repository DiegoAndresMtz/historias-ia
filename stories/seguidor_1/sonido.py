"""Sonido de «Tengo un solo seguidor», parte 1. Uso: python3 stories/seguidor_1/sonido.py"""
import sys, os; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "../../engine"))
from sonido_seguidor import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q) - .07; F = lambda i: [l for l in E.L if l["scene"] == f"l{i:02d}"][0]["end"]
calle = dict(p=dia_, lp=5200)
def ca(a, b, g=.14): cama(dia_, a, b, g, lp=5200)
# ═ 1 · Gancho: el muchacho que sostiene la torre ═
a1 = w(0, "puedes") + .21; a2 = w(0, "y") - .03; a3 = S(1) - .08; a4 = w(1, "dice"); a5 = S(2) - .08
metalG(0, .8, .55); sub(0, 1.0); gime(.05, a1, .42); fx("risers/haz_Dark_Cinematic_Riser_1", .05, .30, a1, lp=3000); acorde(TR, [50, 57, 62, 65], 0, a1, .34, at=.2); uno(.12, .5); polvo_(.1, .25, 1.4)
zum(a1 - .10, .40, .6); ca(a1, a5, .15); suena(a1 + .02, a5 - .05, .235, .30); sg = w(0, "persona"); hilo(sg, .7, .42); cifra(w(0, "toda") + .06, .40, 1)
lf = w(0, "das"); fx("pops/synth__bloop_down", a2 + .35, .24, .5, tono=.8); tela(lf, .35, 1.2); fx(WH + "m:deep-air-woosh-2604", lf, .45, .5); fx(IM + "cc0_dry-thud", lf + .30, .5, .2, tono=.9); acorde(BR, [53, 60, 65, 69], lf + .28, .5, .26, at=.02)
[cifra(a3 + .12 + .13 * k, .16, k) for k in range(8)]; pasos(a3, a4, .22, .26, 1.0, 2600); [(fx(WH + "just-swoosh__Just_Swoosh", a4 + .15 + .50 * k, .14, .3, tono=1.5), fx(PF + "cc0_pop-1", a4 + .32 + .50 * k, .22, .15, tono=1.2 + .1 * k)) for k in range(3)]
# ═ 2 · El vecino ═
b1 = w(2, "abre") - .05; b2 = w(2, "no") - .05; b3 = S(3) - .05; tp = w(2, "frasco") + .09
cama(casaD, a5, b3, .10, lp=2600); suena(a5 + .05, tp - .15, .27, .26, -5, True); cifra(w(2, "treinta") + .02, .36, 2); [loza(b1 + .15 + .2 * k, .10, 1.2) for k in range(3)]
fx(PF + "haz_Door_Squeak_Reverb", tp - .42, .12, .4, tono=2.2, hp=900); fx("pops/purchase-pop__Tomasz_Redman_Purchase-Pop_Main_2sec", tp, .55, .5); fx(PF + "cc0_pop-1", tp, .7, .2, tono=.8); [loza(tp + .45 + .13 * k, .22 - .04 * k, 1.5 + .1 * k) for k in range(4)]; mel(GLK, tp + .02, [(0, 77, .2), (.08, 81, .2), (.16, 84, .5)], .30)
mel(CL_, b2 + .05, [(0, 60, .18), (.2, 59, .18), (.4, 58, .18), (.6, 53, .5)], .30); fx("pops/synth__bloop_down", w(2, "contarlo") + .2, .22, .5)
# ═ 3 · Doña Rosa ═
c1 = w(3, "y") - .03; c2 = w(3, "el") - .03; c3 = w(3, "ella", 1) - .03; c4 = S(4) - .12
ca(b3, c4, .15); suena(b3 + .02, c2 - .02, .24, .28, 0); [fx(IM + "cc0_dry-thud", b3 + .10 + .07 * k, .34, .15, tono=1.0 + .05 * k) for k in range(6)]; hilo(b3 + .62, .7, .34); cifra(w(3, "seis") + .02, .40, 3); hilo(c1 + .55, .5, .36); cifra(c1 + 1.08, .40, 1); fx(PF + "cc0_pop-1", c1 + 1.3, .2, .15, tono=1.7)
le = w(3, "levanta") + .05; fx("risers/mi_reverse_sweep.mp3", max(0, le - .80), .30, .8, sal=.02); chirrido(c2 + .15, .30, .8, .8); fuerza(c2 + .10, .5); fx(WH + "m:deep-air-woosh-2604", le, .55, .6); sub(le + .12, .8); fanfarria(le + .10, .16, .34, 5, True, 3); grito(le + .2, .14, 1.2); [fx(IM + "m:spring-metal-hit-2302", le + .5 + .45 * k, .12, .3, tono=1.5) for k in range(3)]
fx("pops/synth__bloop_down", c3, .28, .5, tono=.8); [fx(PF + "m:paper-quick-movement-2380", c3 + .1 + .42 * k, .20, .3, tono=.8) for k in range(3)]; mel(CL_, c3 + .05, [(0, 65, .3), (.42, 64, .3), (.84, 60, .3)], .26); pn = w(3, "pan"); fx(IM + "cc0_dry-thud", pn + .08, .75, .25, tono=.8); nota(TB, 41, pn + .06, .6, .34)
# ═ 4 · Él ═
d1 = w(4, "cuarenta") - .03; d2 = w(4, "una") - .03; d3 = S(5) - .10; cn = w(4, "paro") + .17; fr = w(4, "mano") + .27
fx("risers/mi_riser_flashback_short.mp3", d1 - .95, .34, .95, sal=.02); [porrazo(c4 + .10 + .42 * k, .35) for k in range(3)]; nota(TI, 41, c4, .8, .4); publico(c4, d2, .22); sub(d1, .9); fanfarria(d1, .22, .46, 5, True, 3); [fx("ticks_typing/cc0_tick-soft", d1 + .04 * k, .20, .05, tono=1 + .03 * k) for k in range(15)]; fx(SP + "mi_shimmer_magic.mp3", d1 + .55, .30, 1.0, r=.4); capa(d1 + .3, .24)
cama(IM + "m:gearbox-working-2046", d2, cn, .5, lp=1600, f=.05); fx("glitch/m:warfare-horn-2289" if False else IM + "m:warfare-horn-2289", d2 + .02, .40, .8, tono=1.5); fx(WH + "m:landing-jet-flying-whoosh-1576", d2, .5, .7); metalG(cn, .9, .8); derrumbe(cn, .45); sub(cn, 1.1)
fx(IM + "m:metallic-sword-scrape-2799", cn + .05, .55, 1.2, tono=.7, r=.4); x_ = soplo(1.1, 1800, 7800, 3, .05); fx(x_, cn + .05, .30, 1.1, ini=0, r=.3); nota(CB, 29, cn, d3 - cn, .5, at=.02); acorde(BR, [53, 57, 60, 65], fr - .15, .8, .30, at=.03)
# ═ 5 · Yo tengo uno ═
e1 = w(5, "uno", 1) - .03; e2 = S(6) - .10; ca(d3, e1, .12); uno(w(5, "uno") + .02, .48); fx("pops/pop__Pop", w(5, "uno") + .02, .25, .25); uno(e1 + .05, .40); cuarto(e1, e2, .3); cama(noche, e1, e2, .10, lp=3000); mel(PI_, w(5, "no"), [(0, 69, .4), (.4, 65, .9)], .30)
# ═ 6 · El recién nacido ═
f1 = w(6, "y") - .03; f2 = w(6, "a") - .03; f3 = S(7) - .10
cuarto(e2, f2, .3); fx(SP + "mi_shimmer_magic.mp3", e2 + .2, .24, 1.3, r=.5); cajita(e2 + .10, .34, .34, 6); uno(e2 + .42, .44); acorde(STR, [50, 57, 62, 65], e2, f1 - e2 + .3, .22, at=.4); nota(CE, 38, f1, f2 - f1, .34, at=.3); acorde(TR, [50, 57, 58], f1 + .4, f2 - f1 - .4, .24, at=.4); fx(PF + "haz_Door_Squeak_Reverb", f1 + .30, .18, .6, tono=.8, lp=2400)
ca(f2, f3, .20); tic(f2, f3, .18, .24, (38, 45, 41, 45, 37, 45, 41, 44)); [zum(f2 + .25 + .55 * k, .16, .4) for k in range(3)]; latido(f3 - .55, .5)
# ═ 7 · Decir el nombre en voz alta ═
g1 = w(7, "para") - .05; g2 = w(7, "por") - .03; g3 = w(7, "siempre") - .03; g4 = w(7, "lleva") - .03; g5 = S(8) - .05; gr = w(7, "decir") + .02; su = w(7, "nombre") + .02
ca(f3, g2, .11); mel(CL_, f3 + .1, [(0, 62, .25), (.3, 61, .5)], .28); suena(g1, gr - .05, .25, .28, 0); [fx(PF + "haz_Door_Squeak_Reverb", g1 + .25 + .7 * k, .14, .5, tono=.8, lp=1800) for k in range(3)]; nota(TI, 41, gr - .55, .55, .4, at=.5); fx("risers/mi_reverse_sweep.mp3", gr - .80, .34, .8, sal=.02)
fx(WH + "m:cinematic-wind-swoosh-1471", gr, .5, .8); acorde(BR, [53, 60, 65, 69], gr, .4, .34, at=.02); sub(su + .05, .9); fx(WH + "m:deep-air-woosh-2604", su, .6, .6); fanfarria(su + .06, .16, .36, 5, True, 3); grito(su + .1, .10, .8); metalG(su + .25, .25, 1.2)
def murm(a, b, g): cama(SUS, a, b, g, lp=5200, hp=300, f=.12)
publico(g2, g3, .16); acorde(STR, [53, 57, 60, 65], g2, g3 - g2, .24, at=.3); murm(g2 + .1, g5, .50); nota(CE, 38, g3, g4 - g3, .40, at=.2); acorde(TR, [50, 57, 62], g3, g4 - g3, .24, at=.6); golpeS(g3, .5)
cama(noche, g4, g5, .14, lp=3000); hoja(g4 + .3, .30, 1); mel(PI_, g4 + .05, [(0, 62, .5), (.5, 65, .5), (1.0, 64, .5), (1.4, 57, .9)], .32); nota(CB, 26, g4, g5 - g4, .36, at=.4); [fx("ticks_typing/cc0_clock-tick", g4 + .1 + .5 * k, .16, .2) for k in range(4)]
# ═ 8-10 · Será un error ═
h1 = S(9) - .32; h2 = S(10) - .22; h3 = S(11) - .05; ll1 = w(10, "doble") + .09; ll2 = w(10, "llave") + .17
cuarto(g5, h3, .5); cama(casaD, g5, h1, .08, lp=2000); [loza(g5 + .2 + .43 * k, .14, .9 + .1 * k) for k in range(4)]; frota(g5 + .1, w(8, "mio") - .2, .09, .4); mel(MB, g5 + .1, [(0, 74, .5), (.55, 77, .5), (1.1, 81, .9)], .24); nota(CB, 25, w(8, "mio") + .15, h2 - w(8, "mio"), .44, at=.3); acorde(TR, [49, 56, 62], h1, h2 - h1, .30, at=.5); latido(h1 + .1, .7); latido(h1 + .75, .7)
[(fx(PF + "haz_Door_Lock_2", t, .75, .5, tono=1.0 - .08 * k, r=.3), fx(IM + "cc0_dry-thud", t + .06, .6, .2, tono=.7), nota(TI, 38 - k, t + .05, .8, .42)) for k, t in enumerate((ll1, ll2))]; nota(CB, 26, h2, h3 - h2, .40, at=.2); acorde(TR, [50, 51, 57], ll2 + .1, h3 - ll2, .28, at=.3)
# ═ 11 · Ella vendió su fuerza ═
i1 = w(11, "la") - .03; i2 = w(11, "y") - .02; i3 = w(11, "limpia") - .03; i4 = w(11, "cuando", 1) - .03; i5 = S(12) - .04
fx("reverses_rewinds/m:sci-fi-rewind-woosh-1094", max(0, h3 - .10), .22, .6, lp=4200, sal=.4); cama(AMB + "m:cinematic-room-tone-loop-3199", h3, i3, .30, lp=2600); mel(VIB, h3 + .05, [(0, 62, .5), (.5, 65, .5), (1.0, 69, .5), (1.5, 64, .7)], .28); hilo(w(11, "vendio"), .7, .36); nota(VIB, 45, i1, 1.2, .3); [(fx(SD + "m:money-bag-drop-1989", t, .42, .5, tono=1.25), fx(SP + "cc0_coin-clink", t + .05, .22, .3), nota(VIB, m, t, .8, .30)) for t, m in ((w(11, "dos") + .02, 57), (w(11, "meses") + .20, 53))]
[fx(IM + "cc0_dry-thud", i2 + .1 + .36 * k, .30, .2, tono=.7, lp=900) for k in range(5)]; mel(CE, i2, [(0, 50, .8), (.8, 48, .9)], .40, at=.1); cero(w(11, "siempre") + .1, .30)
cama(noche, i3, i4, .12, lp=2600); frota(i3 + .1, i4 - .1, .20, .72); mel(MB, i3 + .02, [(0, 74, .55), (.55, 77, .55), (1.1, 81, .8)], .28); cuarto(i4, i5, .3); cama(casaD, i4, i5, .06, lp=2000)
acorde(STR, [50, 57, 62, 65], i4, 1.2, .24, at=.4); acorde(STR, [46, 58, 62, 65], i4 + 1.2, i5 - i4 - 1.0, .26, at=.3); mel(PI_, i4 + .05, [(0, 77, .5), (.5, 76, .5), (1.0, 74, .7), (1.7, 69, .9)], .34); loza(w(11, "cuchara") - .15, .16, 1.1); loza(w(11, "yo") + .1, .10, 1.3)
# ═ 12 · Una sola regla ═
j1 = w(12, "cuando") - .03; j2 = w(12, "y") - .02; j3 = w(12, "nunca") - .02; j4 = S(13) - .08; ap = w(12, "apaga") + .13
cuarto(i5, j4, .45); nota(CB, 26, i5, j1 - i5, .36, at=.4); tic(i5 + .1, j1, .22, .22, (38, 41, 38, 45)); solo(j1 + .02, .20, .30, "trumpet", 5, 3); publico(j1, ap, .16, 2200); fx("clicks/m:on-or-off-light-switch-tap-2585", ap, .85, .2); apaga(ap, .5); fx("pops/synth__bloop_down", ap + .02, .24, .6, tono=1.5); sub(ap, .5)
mel(MB, j2 + .15, [(0, 74, .6), (.6, 73, 1.0)], .28); nota(CE, 38, j2, j3 - j2 + .1, .36, at=.4); golpeS(j3 + .02, 1.0); acorde(TR, [49, 50, 57], j3, j4 - j3, .28, at=.05)
# ═ 13-15 · Dante y Lía ═
k1 = w(13, "me") - .05; k2 = S(14) - .12; k3 = S(15) - .16; k4 = w(15, "la") - .03; k5 = w(15, "lia", 1) - .03; k6 = S(16) - .08
def patio_(a, b, g=.16): cama(AMB + "m:loud-children-crowd-outdoors-448", a, b, g, lp=4600)
patio_(j4, k3 + .4, .22); [(nota(TI, 38, t, .3, .34), nota(CB, 38, t, .28, .40), fx("clicks/cc0_tap", t + .245, .20, .08)) for t in [j4 + .03 + .49 * k for k in range(int((k1 - j4) / .49) + 1)]]; pasos(j4, k1, .245, .26, 1.0, 2200); cifra(w(13, "novecientos") + .05, .44, 3); acorde(BR, [50, 57, 62], w(13, "novecientos") + .05, .5, .26, at=.02)
fx(WH + "just-swoosh__Just_Swoosh", k1 + .1, .45, .5); [fx(PF + "haz_Door_Squeak_Reverb", k1 + .3 + .55 * k, .14, .5, tono=1.5, hp=500) for k in range(4)]; cama(viento_, k1, k2, .16, lp=2600); mel(CL_, k1 + .15, [(0, 65, .2), (.24, 64, .2), (.48, 62, .2), (.72, 61, .5)], .28)
cama(AMB + "m:loud-children-crowd-outdoors-448", k2, k4, .30, lp=5200, ini=3); [flash_(k3 + .28 + .13 * k, .24) for k in range(6)]; nota(CE, 38, k3, k4 - k3, .30, at=.2)
ca(k4, k6, .07); fx(WH + "m:slow-sweeping-swoosh-163", k4 - .05, .16, .7, lp=3600); chirrido(k4 + .1, .10, .5, 2.0); chirrido(k4 + .7, .10, .5, 1.8); mel(CEL, k4 + .05, [(0, 69, .4), (.4, 72, .4), (.8, 77, .8)], .34); acorde(STR, [53, 60, 65], k4, k5 - k4 + .2, .18, at=.4)
cero(w(15, "cero") + .05, .32); mel(HARP, k5 + .05, [(0, 53, .4), (.3, 60, .4), (.6, 65, .4), (.9, 69, .6)], .30); un = w(15, "uno") + .02; uno(un, .52); fx(IM + "m:short-slap-or-clap-2167", un - .02, .34, .2); acorde(STR, [53, 57, 60, 65], w(15, "entre"), k6 - w(15, "entre"), .26, at=.3); mel(CEL, un + .02, [(0, 77, .2), (.1, 81, .5)], .30)
# ═ 16-20 · La lista ═
l1 = w(16, "y") - .02; l2 = w(16, "llevamos") - .03; l3 = S(17) - .14; l4 = S(18) - .14; l5 = S(19) - .06; l6 = S(20) - .24; l7 = S(21) - .14; pa = w(16, "algo") + .02
cama(PAJ, k6, l4, .14, f=.2); hoja(k6 + .35, .50, 1); [fx(PF + "m:paper-quick-movement-2380", k6 + .45 + .16 * k, .26 - .03 * k, .3, tono=1 + .05 * k) for k in range(5)]; suena(k6 + .02, pa - .35, .25, .24, 0); murm(l1 + .1, pa - .2, .26)
mel(GLK, pa - .25, [(0, 72, .2), (.12, 77, .2), (.24, 81, .3)], .24); fx("pops/synth__bloop_down", pa + .42, .30, .5); [(fx(PF + "m:book-heavy-hit" if False else IM + "cc0_dry-thud", l2 + .06 + .085 * k, .34, .15, tono=.8 + .03 * k), hoja(l2 + .06 + .17 * k, .14, 1 + k % 2) if k < 8 else None) for k in range(15)]; mel("marimba", l2, [(.12 * k, 60 + [0, 5, 9, 12, 9, 12, 17, 21][k % 8], .14) for k in range(13)], .28)
mel(CEL, l3 + .05, [(0, 77, .3), (.35, 72, .6)], .28); nota(CE, 38, l4, l5 - l4, .30, at=.6); mel(PI_, l4 + .1, [(0, 62, .5), (.6, 65, .9)], .28); solo(w(18, "pero") + .05, .26, .20, MB, 4, 3); cuarto(l4, l7, .3)
nota(CB, 25, l5, l6 - l5 + .1, .50, at=.5); acorde(TR, [49, 55, 62], l5 + .5, l6 - l5 - .4, .34, at=1.0); [latido(l5 + .30 + .72 * k, .8) for k in range(3)]; golpeS(l5 + 1.25, .55); nota(TPT, 62, l5 + 1.3, .9, .0001)
fx(WH + "m:slow-sweeping-swoosh-163", l6 - .05, .20, .6); mel(CEL, l6 + .1, [(0, 77, .25), (.25, 81, .25), (.5, 84, .7)], .28); acorde(STR, [50, 58, 62], w(20, "acompaname") - .1, l7 - w(20, "acompaname") + .2, .24, at=.4); hoja(l6 + .3, .28, 2); fx("risers/mi_riser_flashback_short.mp3", l7 - .95, .32, .95, sal=.02)
# ═ 21 · La plaza ═
m1 = w(21, "detras") - .03; m2 = w(21, "y") - .03; m3 = w(21, "lo") - .05; m4 = S(22) - .18
publico(l7, m2 + .4, .46); cama(canto_, l7, m2 + .4, .34, lp=5200); fanfarria(l7 + .02, .24, .44, 5, True, 3); sub(l7, .7); [nota(TI, 41, l7 + 1.45 + .24 * k, .3, .28 + .03 * k) for k in range(5)]; cama(victoria_, m2, n1 if False else m4, .12, lp=1400)
acorde(BR, [46, 53, 58, 62], m1, 1.0, .30, at=.1); acorde(BR, [48, 55, 60, 64], m1 + 1.0, 1.0, .32, at=.1); acorde(BR, [53, 60, 65, 69], m1 + 2.0, m2 - m1 - 1.8, .34, at=.1); fx(WH + "m:deep-air-woosh-2604", m1 + .2, .5, 1.2); viento(m1 + .5, m4, .24)
frota(m2 + .1, w(21, "mi") - .3, .16, .7); cajita(m2 + .3, .32, .46, 8); acorde(STR, [50, 57, 62], m2, 2.0, .18, at=.6); acorde(STR, [46, 58, 62, 65], w(21, "mi") - .1, m4 - w(21, "mi") + .2, .28, at=.4); mel(PI_, m3 + .05, [(0, 69, .5), (.5, 65, .9)], .32)
# ═ 22 · Los cables ═
n1 = w(22, "y") - .03; n2 = w(22, "y", 1) - .05; n3 = S(23) - .72; c1_ = w(22, "cable") + .12; c2_ = w(22, "otro") + .05; im = w(23, "atrapo") + .05
gime(m4, n1, .55); [fx(IM + "m:spring-metal-hit-2302", m4 + .25 + .27 * k, .20 + .06 * k, .3, tono=1.6) for k in range(4)]; nota(CB, 25, m4, c1_ - m4, .55, at=1.0); acorde(TR, [49, 50, 56], m4, c1_ - m4, .40, at=1.2)
latigazo(c1_, 1.0); latigazo(c2_, 1.1); nota(TI, 37, c1_, 1.0, .6); nota(TI, 36, c2_, 1.0, .7); gime(n2 - .1, n3, .8); metalG(n2 + .1, .7, .45); metalG(n2 + .9, .8, .38); ruido_(n2 + .55, im - .05, .34); acorde(TR, [50, 51, 57, 62, 63], n2, n3 - n2 + .4, .46, at=1.2); [nota(TI, 38, n2 + .1 + .16 * k, .3, .25 + .025 * k) for k in range(15)]
fx("risers/haz_Dark_Cinematic_Riser_2", max(0, im - 1.9), .60, 1.88, sal=.02); fx(WH + "m:landing-jet-flying-whoosh-1576", im - .85, .8, .85, tono=.7); fx(IM + "m:warfare-horn-2289", n3, .28, 1.0, tono=.7)
# ═ 23 · La atrapa ═
o1 = im; o2 = S(24) - .08; ss = w(23, "sesenta") - .03
derrumbe(o1, 1.1); metalG(o1, 1.1, .5); sub(o1, 1.4); fx(SD + "m:strong-close-thunder-explosion-1300", o1, .55, 2.2, lp=2600); nota(TI, 38, o1, 1.6, .9); acorde(BR, [38, 50, 57, 62], o1, 1.0, .50, at=.01); polvo_(o1 + .25, .5, 2.2); gime(o1 + .5, o2, .6)
mel(HN, ss, [(0, 50, .4), (.4, 57, .4), (.8, 62, 1.1)], .50); acorde(STR, [50, 57, 62, 65], ss, o2 - ss, .30, at=.2); fx(WH + "m:deep-air-woosh-2604", ss - .05, .4, .9)
# ═ 24 · Todos corrieron ═
p1 = w(24, "dante") - .05; p2 = w(24, "una") - .03; p3 = w(24, "y") - .03; p4 = S(25) - .08; pv = w(24, "cayo") + .09
ruido_(o2, p2, .42); pasos(o2, p2, .085, .50, .8, 1400); [(nota(TAI, 38, o2 + .24 * k, .3, .5), nota(CB, 38 if k % 4 < 2 else 37, o2 + .24 * k, .2, .46)) for k in range(int((p2 - o2) / .24) + 1)]; tic(o2, pv, .12, .34, (50, 57, 50, 58))
cl = w(24, "paso") + .02; fx(WH + "just-swoosh__Just_Swoosh", cl - .15, .5, .4); porrazo(cl + .10, .75); fx(IM + "m:body-punch-quick-hit-2153", cl + .10, .5, .3)
fx(WH + "m:deep-air-woosh-2604", pv - .35, .6, .4); metalG(pv, 1.0, .8); porrazo(pv, .9); sub(pv, 1.2); nota(TI, 37, pv, 1.4, .8); polvo_(pv + .05, .35, 1.4); acorde(TR, [49, 50, 56, 61], pv, p3 - pv, .38, at=.05)
gime(p3, S(27) - .3, .50); nota(CE, 38, p3, p4 - p3, .44, at=.2); mel(MB, w(24, "quedo") - .1, [(0, 74, .4), (.4, 73, 1.0)], .34); cama(viento_, p3, S(28), .16, lp=1400)
# ═ 25-26 · La vio ═
q1 = w(25, "como") - .05; q2 = S(26) - .06; ve = w(25, "vio") + .05; r1 = w(26, "mi") - .05; r2 = w(26, "y") - .03; r3 = S(27) - .16; r4 = F(27) + .10
golpeS(ve, .8); tb = w(25, "temblar"); [fx(IM + "m:factory-metal-hard-hit-2980", tb + .16 * k, .16 + .03 * k, .25, tono=.8, lp=1800) for k in range(8)]; acorde(TR, [50, 56, 57, 62], ve, q1 - ve, .36, at=.6); mel(MB, q1 + .05, [(0, 74, .5), (.5, 77, .5), (1.0, 76, .8)], .30); nota(CE, 45, q1, q2 - q1, .34, at=.3)
[latido(q2 + .1 + .62 * k, .8) for k in range(int((r3 - q2) / .62))]; nota(CB, 26, q2, r3 - q2, .46, at=.8); acorde(TR, [50, 51, 57], q2, r1 - q2 + .1, .30, at=1.0); golpeS(r1 + .15, .8); fx("risers/haz_Dark_Cinematic_Riser_1", r3 - 2.5, .46, 2.5, sal=.03); acorde(TR, [49, 50, 56, 61, 62], r2, r3 - r2, .40, at=1.8); polvo_(r2 + .4, .26, 2.0)
golpeS(r3 + .10, 1.0); acorde(TR, [50, 51, 57, 63], r3 + .1, r4 - r3 - .15, .40, at=.02)
# ═ 28-29 · Y lo dije ═
gB = S(29) - .05; r6 = F(29) + .55; fx(IM + "m:deep-heartbeat-impact-498", r4 + .10, .8, .9, lp=500); [latido(r4 + .45 + .70 * k, 1.0) for k in range(2)]
sub(gB, 1.2); fx(WH + "m:cinematic-wind-swoosh-1471", gB, .6, 1.4, lp=4600, r=.6); fx(IM + "m:deep-dark-horror-drum-557", gB, .7, 1.4, lp=900, r=.6); hilo(gB + .48, .95, .52); oido(gB + .5, r6 + 1.4, .05)
# ═ 30 · Se le doblaron las rodillas ═
u1 = w(30, "se") - .05; u2 = w(30, "y") - .03; u3 = S(31) - .55; cy = w(30, "cayo") - .03
fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", r6 + .1, .16, .4, lp=1800); x_ = soplo(1.2, 300, 3200, 9, .1); fx(x_, r6 + .05, .34, 1.2, ini=0, r=.5); nota(CH, 62, r6, u1 - r6 + .3, .34, at=.4); nota(CH, 57, r6, u1 - r6 + .3, .30, at=.4); mel(HN, r6 + .4, [(0, 62, .5), (.6, 61, .6), (1.2, 57, 1.0)], .34)
gime(u1, u2, .9); [fx(IM + "m:factory-metal-hard-hit-2980", u1 + .2 + .19 * k, .3 + .05 * k, .4, tono=.6, lp=1600) for k in range(7)]; porrazo(w(30, "rodillas") + .1, .8); nota(TI, 37, w(30, "rodillas") + .1, 1.2, .7); acorde(TR, [49, 50, 56, 61], u1, cy - u1, .42, at=1.0); fx("risers/mi_reverse_sweep.mp3", cy - .85, .5, .85, sal=.02)
fx(WH + "m:landing-jet-flying-whoosh-1576", cy, .8, .6, tono=.6); derrumbe(cy + .52, 1.1); metalG(cy + .52, 1.0, .4); sub(cy + .52, 1.4); fx(SD + "m:strong-close-thunder-explosion-1300", cy + .52, .5, 2.0, lp=1800)
# ═ 31 · Cerré los ojos ═
x1 = w(31, "y") - .03; x2 = F(31) + .42; oido(u3 + .1, x2 - .1, .05); cuarto(u3 + .3, x2, .3); [latido(u3 + .40 + .58 * k, 1.0) for k in range(int((x2 - u3 - .4) / .58))]; nota(CB, 25, u3 + .2, x2 - u3 - .25, .44, at=1.0); fx("risers/haz_Dark_Cinematic_Riser_2", max(0, x2 - 2.2), .62, 2.2, sal=.02); gime(x1, x2, .7)
# negro: silencio y polvo que cae
y0 = S(32) - .10; y1 = w(32, "sesenta") - .03; y2 = w(32, "y") - .33; y3 = w(32, "uno") - .28; y4 = S(33) - .14; sub(x2, .9); polvo_(x2 + .30, .16, 1.6); latido(x2 + .75, .9)
# ═ 32 · Sesenta pisos quietos ═
cama(viento_, y0, END - .5, .16, lp=1600); nota(CH, 62, y0 + .1, y1 - y0, .22, at=.8); hilo(y1 - .05, 1.2, .30); acorde(CH, [50, 57, 62, 65], y1, y2 - y1 + .2, .40, at=.5); mel(CEL, y1 + .1, [(0, 74, .5), (.5, 77, .5), (1.0, 81, .5), (1.5, 86, .9)], .26); gime(y1 + .3, y2, .16)
[acorde(STR, ac, y2 + .85 * k, 1.0, .30 + .05 * k, at=.12) for k, ac in enumerate(([50, 57, 62, 65], [46, 58, 62, 65], [53, 60, 65, 69], [48, 60, 64, 67]))]; mel(HN, y2 + .05, [(0, 62, .85), (.85, 65, .85), (1.7, 69, .85), (2.55, 67, .9)], .46); nota(TI, 38, y2, 1.2, .5); sub(y2, .6); uno(y3 + .32, .60); nota(TI, 38, y3 + .3, 1.2, .4)
# ═ 33-34 · Qué grande estás, Nico ═
z1 = w(33, "nunca") - .05; z2 = S(34) - .42; z3 = F(34) + .55
cajita(y4 + .15, .34, .50, 8); acorde(STR, [50, 57, 62], y4, z1 - y4 + .1, .24, at=.6); acorde(STR, [46, 58, 62], z1, z2 - z1, .24, at=.4); nota(CE, 38, z1, z2 - z1, .30, at=.5)
golpeS(z3 + .02, 1.1); acorde(TR, [50, 51, 57, 62], z3, END - .55 - z3, .42, at=.3); acorde(CH, [50, 57, 63], z3 + .1, END - .6 - z3, .32, at=.5); nota(CB, 26, z3, END - .5 - z3, .52, at=.1); [latido(z3 + .35 + .55 * k, .9) for k in range(3)]; uno(z3 + 1.05, .5); fx("risers/mi_reverse_sweep.mp3", END - 1.45, .55, .85, sal=.01); sub(END - .60, 1.2); fx(IM + "m:deep-dark-horror-drum-557", END - .60, .9, .6, lp=1200)
mezclar("seguidor_1_p1.m4a", silencios=((a1 - .05, a1 + .02, .3), (r4 + .02, gB - .02, .12), (F(29) + .25, r6 - .05, .55), (x2 + .02, y0, .05), (z2, z3 - .03, .15)), corte=END - .30, musica=-4.0)
