"""Sonido de «Todos tienen mi nombre», parte 2. Do menor. Dos personas en un cuarto: reloj, madera, respiración. El tema de Tomás en chelo; el de Elena es la misma línea en clarinete, una tercera arriba.
Víctor suena a caja de música y organillo (mayor) hasta que Tomás aparece en la panadería. La risa se corta de golpe. Cierre de llave sola.
Uso: python3 stories/tomas_2/sonido.py → remo/public/tomas_2_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
from sonido_tomas import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
tac = lambda a, b, g=.16, d=1.0: [fx("ticks_typing/cc0_clock-tick", a + i * d, g, .2, tono=1 if i % 2 else .86, lp=4200, r=.3) for i in range(int((b - a) / d))]
# ═ 1 · Gancho ═
a1 = w(0, "esta") - .1; a2 = w(0, "y") - .1; a3 = S(1) - .12
cama(casa, 0, a3, .30, f=.1); fx(IM + "m:deep-dark-horror-drum-557", 0, .40, 1.4, lp=1400, sal=.7); nota(CB, 36, 0, 2.0, .44, at=.05); acorde(TR, [48, 51, 54], .1, a3 - .2, .26, at=1.2); llaves(.3, .12, .5); llaves(1.1, .10, .4); mel(CEL, .2, [(0, 84, .5), (.5, 87, .5), (1.0, 86, .9)], .18)
latido(a1 + .05, .6); latido(a1 + .55, .5); latido(a2 + .05, .6); llaves(a2 + .35, .22, .6); nota(TI, 36, a2, .8, .4)
# ═ 2 · Lo sé porque ═
b1 = w(1, "sobre", 1) - .1; b2 = w(1, "sobre", 2) - .1; b3 = w(1, "y") - .1; b4 = w(1, "ese") - .1; b5 = S(2) - .08
cama(dia_, a3, b1, .28, lp=2800, f=.08); tic(a3, b1, .21, .22); letras(a3 + .1, 4, .08, .22); rojo(w(1, "asesino") - .1, .42, False); cuarto(b1, b3, .5); cae(b1 + .3, .42); cae(b2 + .12, .52, 1); cama(dia_, b3, b4, .34, lp=2800, f=.1); cama(multitud_, b3, b4, .22, lp=2200, f=.1); [cae(b3 + .1 + q * .16, .18 + .03 * q, 2) for q in range(5)]; acorde(CH, [48, 54, 60], b3, b4 - b3, .26, at=1.4); fx(WH + "m:cinematic-suspense-swell-786", b3 + .2, .26, b4 - b3 - .2, lp=3000); nota(CB, 36, b4, 1.0, .46, at=.02); latido(b4 + .3, .6)
# ═ 3 · Voy primero ═
c1 = w(2, "voy") - .14; c2 = S(3) - .1; c3 = w(3, "abri") - .55; c4 = S(4) - .08
cuarto(b5, S(8), .5); tema(b5 + .05, .29, .44, n=8); tic(b5, c1 - .05, .145, .20); fx(IM + "m:metallic-sword-scrape-2799", c1 - .35, .14, .7, tono=1.5, hp=1200); nota(TI, 36, c1, .8, .42); fx(SP + "mi_shine_glint.mp3", c1 + .42, .14, .8)
nota(TR, 54, c2, c3 - c2, .22, at=1); pasos(c2 + .1, c3 - .1, .40, .26, .9, 1200, .2); cerrojo(c3 - .18, .42); fx(PF + "haz_Door_Squeak_Reverb", c3, .22, .8, tono=.85, lp=2600); nota(CB, 37, c3 + .1, 1.6, .38, at=.2)
# ═ 4 · Ella entró ═
d1 = w(4, "vio") - .12; d2 = w(4, "no") - .12; d3 = w(4, "los", 1) - .12; d4 = S(5) - .16; pasos(c4 + .05, d1 - .1, .36, .34, 1.15, 2200, .3); mel(CL_, d1, [(0, 60, .6), (.55, 63, .6), (1.1, 62, .6), (1.65, 67, 1.2)], .20, at=.04); nota(CB, 36, d1, 3.0, .26, at=.8); tac(d1 + .2, d4, .14, .72); nota(TR, 60, d2, d3 - d2, .12, at=.6)
for i in range(6): nota(PZ, 60 + [0, 3, 2, 7, 8, 7][i], d3 + .12 + i * .18, .25, .30); fx(IM + "cc0_impact-wood-light", d3 + .12 + i * .18, .10, .1, tono=1.8, lp=5000)
# ═ 5 · Asesinos ═
e1 = S(6) - .16; e2 = S(7) - .16; nota(CB, 37, d4, 1.6, .28, at=.5); nota(CB, 36, e1 + .1, 1.4, .46, at=.02); nota(TI, 36, w(6, "asesinos"), .8, .36)
# ═ 6 · Le conté todo ═
g1 = w(7, "nunca") - .1; g2 = w(7, "esperaba") - .1; g3 = w(7, "se", 1) - .12; g4 = S(8) - .16; tema(e2 + .05, .44, .32, n=8); mel(PI_, g1, [(0, 60, .8), (.8, 63, .8), (1.6, 62, 1.0)], .26); tac(e2, g4, .12, .85); nota(TR, 59, g2, g3 - g2, .18, at=1.2); fx(PF + "haz_Door_Squeak_Reverb", g2 + .6, .10, .6, tono=.9, lp=1800); fx(IM + "m:wood-hard-hit-2182", g3 + .35, .12, .3, tono=1.3, lp=1600); fx(PF + "m:cloth-slide-out-1898", g3 + .3, .22, .4); fx(PF + "haz_Door_Squeak_Reverb", g3 + .1, .08, .3, tono=1.5, lp=2600)
# ═ 7 · Dos millones ═
h1 = w(8, "dos") - .12; h2 = S(9) - .16; h3 = S(10) - .16; h4 = S(11) - .3; h5 = S(12) - .16; i1 = w(12, "cuantos") - .14; i2 = S(13) - .18
cuarto(g4, h1, .5); cuarto(h2, S(22), .5); mel(CL_, g4, [(0, 60, .7), (.7, 63, .7), (1.2, 62, .8)], .16, at=.05); cama(dia_, h1, h2, .34, lp=2600, f=.08); cama(multitud_, h1, h2, .24, lp=2200, f=.08); rojo(h1 + .05, .46, False); acorde(CH, [48, 54, 60], h1 + .2, h2 - h1 - .2, .24, at=1.2)
nota(CE, 48, h2, 2.6, .24, at=.8); tac(h3, i2, .14, .72); nota(CB, 36, h3, 1.4, .24, at=.4); nota(PI_, 48, h4 + .3, 1.0, .30); mel(CL_, h5, [(0, 60, .6), (.6, 63, .6), (1.2, 65, .9)], .20, at=.05); acorde(STR, [48, 55, 60], i1, i2 - i1, .14, at=1.4)
# ═ 8 · No era yo ═
i3 = w(13, "solo") - .12; i4 = S(14) - .1; j1 = w(14, "no") - .12; j2 = w(14, "solte") - .12; j3 = w(14, "y") - .08; j4 = S(15) - .16
mel(MB, i2 + .1, [(0, 72, .5), (.5, 75, .5)], .22); letras(i3, 5, .07, .26, (72, 75, 79, 80, 84)); fx(WH + "m:slow-sweeping-swoosh-163", w(13, "sin") - .3, .18, .9, lp=2600); fx(PF + "m:paper-scroll-in-an-office-2383", i4, .30, .9); acorde(STR, [51, 55, 58, 63], j1, j3 - j1, .24, at=.4); mel(CEL, j1 + .1, [(0, 75, .3), (.2, 79, .3), (.4, 82, .8)], .24)
kn = j2 + .22 + .42; fx(CL + "m:metal-click-1122", kn, .34, .3, tono=.8); fx(SD + "m:dropping-keys-in-the-floor-2839", kn, .16, .4, tono=1.3, hp=1200); fx(IM + "cc0_dry-thud", kn, .3, .15, tono=1.2, lp=1600); fx(CL + "m:metal-click-1122", kn + .22, .14, .2, tono=1.1)
t = j3; k = 0
while t < j4 - .1: nota(PZ, [51, 58, 55, 58, 56, 63, 58, 63][k % 8], t, .2, .30 if k % 4 == 0 else .22); t += .17; k += 1
mel(CL_, j3 + .1, [(0, 75, .2), (.34, 79, .2), (.68, 82, .2), (1.02, 84, .4), (1.6, 82, .2), (1.94, 87, .5)], .22); acorde(STR, [51, 55, 58, 63], j3, j4 - j3, .16, at=.3)
# ═ 9 · Ella no ═
k1 = w(15, "ella", 1) - .12; k2 = S(16) - .16; k3 = w(16, "todas") - .14; k4 = S(17) - .2; fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", j4 - .06, .16, .4, lp=2400); tac(j4 + .1, k3, .16, .72); nota(CB, 36, j4 + .1, 2.6, .30, at=.6); mel(CL_, k1, [(0, 60, .8), (.8, 63, .8), (1.5, 62, 1.0)], .16, at=.06)
latido(k2 + .4, .4); latido(k2 + 1.1, .5); latido(k2 + 1.7, .6); nota(TR, 54, k2, k3 - k2 + .1, .24, at=1.8); fx(WH + "m:ghostly-whoosh-passing-2623", k3 - .15, .36, 1.2, lp=2600, tono=.8); cama(noche, k3, k4, .40, lp=5000, f=.08); nota(CH, 48, k3, k4 - k3, .24, at=.8); nota(CH, 54, k3, k4 - k3, .22, at=.8); mel(CEL, k3 + .3, [(0, 79, .5), (.6, 80, .5), (1.2, 78, .8)], .16); golpe(k4 + .02, .14, 2200); nota(CB, 36, k4, 1.8, .44, at=.03)
# ═ 10 · La foto ═
l1 = S(18) - .18; l2 = w(18, "un") - .1; l3 = S(19) - .18; m1 = w(19, "hacia") - .12; m2 = w(19, "tu") - .12; m3 = S(20) - .14
pan = lambda t, q, v, inst: mel(inst, t, [(0, 75, q), (q, 79, q), (2 * q, 82, q), (3 * q, 80, q), (4 * q, 79, q), (5 * q, 75, q * 2)], v)
fx(PF + "m:paper-crinkle-2385", l1 + .3, .20, .5); nota(TR, 60, l1, l2 - l1, .12, at=.6); pan(l2 + .1, .42, .26, MB); acorde(STR, [51, 58, 63], l2 + .2, l3 - l2, .14, at=1.0); nota(CE, 51, l3, m1 - l3, .26, at=.4); nota(CE, 48, l3 + .9, m1 - l3 - .9, .22, at=.4)
cama(AMB + "haz_Restaurant_Crowd.mp3", m1, m2, .14, lp=2200, f=.05); pan(m1, .15, .34, MB); acorde(STR, [51, 55, 58, 63], m1, m2 - m1, .24, at=.1); fx(SP + "cc0_coin-clink", m1 + .5, .06, .3); fx(WH + "m:deep-air-woosh-2604", m2 - .1, .30, .5, lp=1800); nota(CB, 36, m2, 2.0, .46, at=.05); nota(TR, 54, m2, m3 - m2, .30, at=.8); mel(MB, m2 + .3, [(0, 75, .4), (.5, 78, .4), (1.0, 74, .9)], .16)
# ═ 11 · El diecisiete ═
n1 = w(20, "victor") - .16; n2 = S(21) - .18; di = w(20, "diecisiete") - .15; nota(PI_, 48, m3, 1.0, .24); fx(WH + "m:slow-sweeping-swoosh-163", n1, .22, 1.0, lp=2400); nota(TR, 59, n1, di - n1, .26, at=.8); rojo(di, .85); golpe(di, .22, 2600); nota(PI_, 36, di, 2.0, .5); nota(PI_, 42, di, 1.8, .30)
# ═ 12 · Seis años ═
o1 = S(22) - .14; pu = w(22, "puerta") + .18; lk = w(22, "llave") + .12; mel(CL_, n2, [(0, 60, .7), (.6, 63, .7), (1.2, 62, .7), (1.8, 55, 1.0)], .24, at=.05); nota(CB, 36, n2, 2.4, .32, at=.5); latido(n2 + 1.4, .5); latido(n2 + 1.9, .5)
fx(PF + "haz_Door_Squeak_Reverb", o1 + .15, .22, .7, tono=.8, lp=2400); fx(IM + "m:wood-hard-hit-2182", pu, .55, .6, lp=1200, r=.35); fx(IM + "cc0_dry-thud", pu, .6, .3, tono=.55, lp=500); nota(TR, 54, pu, lk - pu, .20, at=.6)
llaves(lk - .35, .12, .3); cerrojo(lk, .95); fx(CL + "m:gear-metallic-lock-sound-2858", lk + .02, .40, .5, lp=4000); sub(lk + .05, .6); acorde(TR, [48, 51, 54, 59], lk + .45, END - lk - .6, .40, at=1.1); nota(CB, 36, lk + .45, 1.6, .46, at=.1); llaves(lk + .95, .16, .5); latido(lk + .8, .6); latido(lk + 1.3, .6); nota(TI, 36, END - .32, .4, .6); sub(END - .32, .7)
mezclar("tomas_2_p1.m4a", silencios=((j4 + .02, j4 + .5, .15), (lk - .5, lk + .4, .15)), corte=END - .02, musica=-5.5)
