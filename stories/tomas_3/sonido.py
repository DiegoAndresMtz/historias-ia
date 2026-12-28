"""Sonido de «Todos tienen mi nombre», parte 3. Do menor que se abre a mi bemol mayor. El reloj de las cinco marca el pulso de toda la parte; el niño suena a caja de música.
Cuando pregunta «¿tú cómo te llamas?» se calla todo. Los nombres se apagan uno por uno con un clic y una nota de celesta que baja. El tema de Tomás termina en mayor.
Uso: python3 stories/tomas_3/sonido.py → remo/public/tomas_3_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
from sonido_tomas import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
tac = lambda a, b, g=.16, d=1.0: [fx("ticks_typing/cc0_clock-tick", a + i * d, g, .2, tono=1 if i % 2 else .86, lp=4200, r=.3) for i in range(int((b - a) / d))]
nin = lambda t, q, v, n=8, inst=MB: mel(inst, t, [(i * q, m, q * 1.1) for i, m in enumerate((75, 79, 82, 80, 79, 75, 77, 75)[:n])], v)
# ═ 1 · El reloj ═
a1 = w(0, "porque") - .1; a2 = w(0, "pero") - .1; re = w(0, "reloj") + .10; a3 = S(1) - .24; b2 = w(1, "despues") - .12; b3 = S(2) - .14
cuarto(0, b3, .5); fx(IM + "m:deep-dark-horror-drum-557", 0, .42, 1.4, lp=1400, sal=.7); nota(CB, 36, 0, 1.8, .46, at=.03); acorde(TR, [48, 51, 54], .05, a1, .30, at=.8); latido(.5, .6); latido(1.0, .5); nin(a1 + .1, .26, .24, 6); nota(CE, 48, a1, a2 - a1, .26, at=.4)
fx(IM + "m:wood-hard-hit-2182", re, .40, .4, lp=1800); fx(CL + "m:metal-click-1122", re + .02, .20, .2); fx("glitch/m:classic-alarm-995", re + .06, .05, .35, hp=1500); tac(re + .4, S(4), .30, .5); tic(re + .4, b3, .25, .16, (48, 55, 51, 55)); nota(CB, 36, b2, 2.0, .34, at=.2); mel(CL_, b2, [(0, 60, .6), (.6, 63, .6), (1.2, 62, .9)], .18, at=.05)
# ═ 2 · Otro Tomás ═
c1 = w(2, "uno") - .12; c2 = S(3) - .16; cama(dia_, b3, c1, .32, lp=2600, f=.08); cama(multitud_, b3, c1, .22, lp=2200, f=.08); rojo(b3 + .05, .40, False); cuarto(c1, S(4), .5); tema(c1, .30, .34, n=8); nota(CH, 48, c1, c2 - c1, .16, at=.8)
d1 = w(3, "nadie") - .12; d2 = w(3, "pero") - .12; d3 = S(4) - .14; co = w(3, "contagiar") - .55; mel(CL_, c2, [(0, 60, .5), (.5, 63, .6)], .18, at=.04); pasos(d1 + .1, d2 - .4, .50, .16, .9, 1200, .2); nota(CE, 48, d1, 2.8, .22, at=.8); nota(TR, 59, d2, co - d2, .22, at=.8)
[letras(co + .02 + i * .14, 2, .05, .20 + .02 * i, (72 + i, 75 + i)) for i in range(7)]; rojo(co + .05, .55, False); fx(WH + "m:cinematic-suspense-swell-786", co - .1, .34, d3 - co + .2, lp=3200); acorde(CH, [48, 54, 60], co, d3 - co, .26, at=.6)
# ═ 3 · Salimos a la calle ═
e1 = w(4, "y") - .12; e2 = w(4, "el") - .12; e3 = w(4, "cerca") - .12; e4 = S(5) - .12
cama(dia_, d3, e4, .30, lp=3000, f=.08); cama(multitud_, d3, e4, .18, lp=2400, f=.08); pasos(d3 + .02, e1, .165, .46, 1.1, 2200, .1); pasos(d3 + .09, e1, .165, .34, 1.25, 2400, .1); tic(d3, e1, .11, .28, (48, 48, 51, 48, 54, 48, 55, 54)); tic(e1, e3, .21, .22); nota(CE, 48, e1, 2.4, .24, at=.6)
cae(e2 + .2, .34, 3); cae(e2 + 1.3, .44, -4); fx(IM + "m:deep-dark-horror-drum-557", e3, .30, 1.2, lp=700, sal=.6); mel(CB, e3, [(0, 36, .8), (.8, 34, .8), (1.6, 32, .8), (2.4, 31, 1.1)], .46, at=.05); acorde(TR, [48, 51, 54], e3, e4 - e3, .28, at=2.2)
# ═ 4 · El autobús ═
f1 = S(6) - .16; f2 = S(7) - .14; f3 = w(7, "no") - .1; f4 = S(8) - .05; cama(estacion_, e4, S(12) - .16, .34, lp=3400, f=.1); motor(e4 - .1, f1, .50, e4 + .1); s_ = filt(np.random.default_rng(8).normal(0, 1, int(.5 * SR)), "band", [1500, 6000]); fx(s_ / np.abs(s_).max(), e4 + .35, .12, .5, ini=0, sal=.4); pasos(e4 + .6, f1, .30, .24, .9, 1400); nota(CB, 31, e4 + .1, 2.4, .44, at=.3); nota(CH, 54, e4 + .3, 2.0, .20, at=.8)
fx(WH + "m:deep-air-woosh-2604", f2 - .04, .30, .4); golpe(f2 + .12, .14, 2600); latido(f2 + .3, .6); latido(f3 + .1, .5); nota(TR, 59, f2 + .1, f4 - f2, .20, at=.8)
# ═ 5 · El niño ═
g1 = w(8, "estaba") - .12; g2 = w(8, "sobre") - .12; g3 = S(9) - .14; nin(f4 + .1, .40, .34, 8); acorde(STR, [51, 58, 63], f4 + .3, g1 - f4, .14, at=1.0); tic(f4 + .1, g1, .20, .16, (63, 70, 67, 70)); fx(IM + "m:wood-hard-hit-2182", w(8, "maleta"), .16, .3, lp=1200); nin(g1 + .05, .15, .30, 6, CEL); [fx(IM + "cc0_dry-thud", g1 + .1 + q * .45, .24, .15, tono=1.3) for q in range(3)]
nota(CE, 48, g2, 2.6, .26, at=1.0); mel(MB, g2 + .4, [(0, 75, .6), (.6, 74, .6), (1.2, 72, 1.0)], .20); nota(TR, 60, g2 + .6, g3 - g2 - .5, .14, at=1.2)
# ═ 6 · Lo lleva adentro ═
h1 = w(9, "a", 1) - .12; h2 = S(10) - .16; h3 = S(11) - .18; nota(CB, 36, g3, 2.4, .36, at=.3); mel(CL_, g3 + .1, [(0, 60, .7), (.8, 63, .7), (1.5, 62, .9)], .14, at=.06); latido(h1, .45); rojo(h1 + .55, .48, False); fx(WH + "m:ghostly-whoosh-passing-2623", h1 + .3, .20, .9, lp=2200, tono=.8)
i1 = w(11, "va") - .12; i2 = S(12) - .16; nota(CE, 48, h2, 1.4, .18, at=.4); nin(h3, .22, .30, 6); cama(fiesta_, i1, i2, .20, lp=2600, f=.2); acorde(CH, [48, 54, 60], i1, i2 - i1, .22, at=1.2); nota(CB, 36, i1, 2.2, .40, at=.5)
# ═ 7 · Supe qué hacer ═
j1 = w(12, "cuarenta", 1) - .12; j2 = S(13) - .14; j3 = w(13, "solo") - .12; j4 = S(14) - .16; cuarto(i2, j4, .6); tema(i2 + .05, .30, .46, n=8); [tacha(i2 + .2 + q * .55, .30) for q in range(4)]; nota(TI, 36, j1, .9, .5); acorde(TR, [48, 51, 54, 57], j1, j2 - j1, .32, at=2.0); latido(j1 + .3, .6); latido(j1 + 1.1, .65); latido(j1 + 1.8, .7); latido(j1 + 2.4, .75)
nota(TR, 60, j2, j4 - j2, .20, at=.4); tac(j2, j4, .26, .5); nota(CB, 36, j2, 3.2, .30, at=.6); latido(j3, .6); latido(j3 + .9, .6)
# ═ 8 · Igual que tú ═
k1 = S(15) - .16; k2 = S(16) - .2; cama(estacion_, j4, k2, .12, lp=1400, f=.2); mel(MB, k1 + .1, [(0, 75, .4), (.4, 79, .4), (.8, 82, 1.2)], .34); acorde(STR, [51, 55, 58, 63], k1 + .1, k2 - k1 + .4, .22, at=.5); nota(PI_, 51, k1 + .1, 1.6, .30)
l1 = w(16, "cerraron") - .12; l2 = w(16, "al") - .12; l3 = w(16, "y") - .12; l4 = S(17) - .16; m1 = S(18) - .06
cama(estacion_, k2, l1, .22, lp=2600, f=.1); fx("glitch/m:telephone-dial-tone-1352", k2 + .1, .035, .5); tic(k2, l2, .18, .22); cama(AMB + "haz_Atmos_Sirens_Emergency", l1, l2 + .3, .14, lp=2600, f=.2); puertazo(l1 + .5, .35); nota(CB, 36, l1, 1.4, .36, at=.1)
hosp = AMB + "m:cinematic-room-tone-loop-3199"; cama(hosp, l2, END - .05, .36, lp=1800, f=.3); pasos(l2 + .1, l3, .46, .18, 1.3, 2600, .3); nota(STR, 63, l2, l4 - l2, .12, at=1.2); nota(CE, 51, l2 + .2, l3 - l2, .20, at=.6); mel(MB, l3 + .1, [(0, 75, .5), (.5, 74, .5), (1.0, 72, .9)], .26)
acorde(STR, [51, 58, 63, 67], l4, m1 - l4 + .4, .24, at=.4); nin(l4 + .05, .2, .30, 6); pasos(l4 + .05, m1 - .3, .40, .22, 1.2, 2400, .3); pasos(l4 + .15, m1 - .3, .27, .14, 1.6, 3000, .3); fx(WH + "m:slow-sweeping-swoosh-163", m1 - .55, .20, .5, lp=2400); fx(CL + "m:gear-metallic-lock-sound-2858", m1 - .08, .26, .4, lp=3600)
# ═ 9 · Los nombres se apagan ═
m2 = w(18, "los") - .12; m3 = S(19) - .16; nota(CH, 48, m1, m2 - m1 + .3, .20, at=.8); nota(CB, 36, m1, 2.0, .26, at=.6); acorde(STR, [48, 55, 60, 63], m1, 2.2, .16, at=.9)
rn = np.random.default_rng(4); ts = sorted(m2 + .4 + 3.5 * rn.random(26) ** .85); esc = [87, 84, 82, 80, 79, 77, 75, 72, 70, 68, 67, 65, 63]
for i, z in enumerate(ts): fx(PF + "m:light-switch-sound-2579", z, .16 + .06 * rn.random(), .12, tono=1.2 + .5 * rn.random(), r=.4); nota(CEL, esc[int(i / len(ts) * len(esc))], z, .9, .24, r=.6)
mel(CE, m2 + .1, [(0, 51, 1.1), (1.1, 55, 1.1), (2.2, 58, 1.8)], .28, at=.2); acorde(STR, [51, 55, 58], m2, m3 - m2, .18, at=1.4)
# ═ 10 · Del otro lado ═
n1 = w(19, "con") - .12; n2 = w(19, "ya") - .12; n3 = S(20) - .16; nin(n1 - .4, .44, .28, 8); mel(CL_, m3 + .1, [(0, 63, .8), (.8, 67, .8), (1.6, 65, 1.0)], .16, at=.06); nota(CE, 48, m3, n2 - m3, .20, at=1); borra(n2 + .55, .46); acorde(STR, [51, 58, 63, 70], n2 + .7, 1.4, .22, at=.6)
# ═ 11 · Mi reflejo ═
o1 = w(20, "el") - .12; o2 = w(20, "ya") - .12; o3 = S(21) - .18; o4 = w(21, "y") - .14; el = w(20, "elena") - .1; tt = w(21, "tomas") - .28
nota(CB, 36, n3, 2.2, .24, at=.8); nota(TR, 60, o1, o2 - o1, .16, at=1.0); fx("glitch/m:glitchy-sci-fi-bass-suspense-686", w(20, "cambiado") - .1, .05, .6); [toque(el + .30 + i * .10, .30, 4200, 1.3 + .1 * i, .4) for i in range(5)]; borra(el + .1, .34)
letras(tt - .10, 5, .07, .60, (75, 79, 82, 84, 87)); rojo(tt + .1, .46, False); acorde(TR, [48, 51, 55], tt, o4 - tt, .22, at=.4)
fin = o4 + .55; mel(CE, o4 + .1, [(0, 51, .6), (.55, 55, .6), (1.1, 58, .9), (2.0, 63, 2.4)], .38, at=.12); acorde(STR, [51, 55, 58, 63], fin, END - fin - .2, .30, at=1.0); nin(fin + .1, .34, .40, 8); mel(PI_, fin + .1, [(0, 51, 1.4), (1.36, 58, 1.4), (2.6, 63, 1.8)], .30); nota(CB, 39, fin, END - fin - .3, .30, at=.8); mel(MB, END - 1.1, [(0, 87, 1.0)], .22)
mezclar("tomas_3_p1.m4a", silencios=((j4 + .02, k1 - .02, .08),), corte=END - .02, musica=-5.5)
