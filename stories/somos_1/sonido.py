"""Sonido de «Siempre somos 413», parte 1: «Dos corazones». Uso: python3 stories/somos_1/sonido.py → remo/public/somos_1_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_somos import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
# ═ 0-1 · El letrero, el que nace, el que se va ═
a1 = w(0, "cuando"); a2 = w(0, "esa"); a3 = S(1) - .14; a4 = S(2) - .12
viento(0, a1, .30, f=.05); cama(noche, 0, a1, .22, lp=4500, f=.05); fx(IM + "m:deep-dark-horror-drum-557", 0, .55, 1.6, lp=1100, sal=.8); motivo(.12, .42, .26, CEL, 12, 1.4); motivo(.12, .30, .26, "tubular_bells", 0, 1.6); nota(CB, 26, 0, 2.8, .46, at=.02); zancada(.9, a1 - .2, .72, .40)
fx(WH + "m:slow-sweeping-swoosh-163", a1 - .12, .16, .7, lp=3000); cama(PAJ, a1, a2, .20); mel(MB, a1 + .05, [(0, 74, .3), (.3, 78, .3), (.6, 81, .6)], .34); acorde(STR, [50, 57, 62, 66], a1, a2 - a1, .12, at=.4)
desaparece(a2 + .02, .42); viento(a2, a4, .30); acorde(TR, [50, 53, 57], a2 + .1, a3 - a2, .20, at=1.0); contador(a3 + .02, a4 - a3 + .5, .46); zancada(a3 + .25, a4 - .1, .55, .50)
# ═ 2 · Le decimos el Contador ═
b1 = w(2, "mide"); b2 = w(2, "lleva"); b3 = w(2, "y"); b4 = S(3) - .12
viento(a4, b4, .24); cama(noche, a4, b4, .14, lp=4000); nota(CB, 38, a4, 1.6, .34, at=.2); fx(WH + "m:deep-air-woosh-2604", b1 - .05, .34, 1.2, lp=1800); mel(CE, b1, [(0, 50, .5), (.45, 53, .5), (.9, 57, .5), (1.35, 62, 1.0)], .24); fx(PF + "m:cloth-slide-out-1898", b2 + .1, .14, .4, tono=.7); libro(b2 + .75, .20)
fx(WH + "m:ghostly-whoosh-passing-2623", b3 - .1, .30, 1.6, lp=2200, tono=.75); acorde(CH, [50, 56, 62], b3 + .1, b4 - b3, .24, at=.8); latido(w(2, "cara") + .05, .7); latido(w(2, "cara") + .40, .5)
# ═ 3-4 · Tres golpes ═
c1 = w(3, "toca"); c2 = w(3, "y"); c3 = S(4) - .10; c4 = S(5) - .12; kn = [w(3, "tres") + .06, w(3, "tres") + .34, w(3, "tres") + .62]
viento(b4, c1, .26); zancada(b4 + .05, c1 - .15, .50, .60); nota(CB, 38, b4, c1 - b4, .30, at=.2); tres(kn, 1.0); cama(casa, c1, c4, .18, lp=2200)
acorde(TR, [50, 53, 57, 60], c2, c3 - c2, .22, at=1.2); fx(PF + "haz_Door_Squeak_Reverb", c2 + .25, .16, 1.2, tono=.72, lp=2200); contador(c3 + .05, c4 - c3, .50, False); fx(IM + "m:terrifying-creature-breath-2234", c3 - .05, .05, 1.0, tono=.7, lp=1200)
# ═ 5 · La regla ═
d1 = w(5, "porque"); d2 = w(5, "dice"); d3 = w(5, "y"); d4 = S(6) - .13; la = w(5, "lleva")
cama(casa, c4, d4, .22, lp=2400); tic(c4 + .05, d1, .24, .18, (50, 57, 53, 57)); tic(d1, d2, .24, .20, (46, 53, 50, 53)); [nota(CEL, m, d2 + .10 + .30 * k, .5, .20) for k, m in enumerate((74, 77, 81, 77, 74))]; nota(CE, 50, d2, d3 - d2, .18, at=.4)
nota(CB, 37, d3, la - d3, .40, at=.4); acorde(TR, [49, 52, 55, 58], d3, la - d3, .26, at=1.6); desaparece(la - .05, .85)
# ═ 6 · Nadie se acuerda ═
e1 = w(6, "ni"); e2 = S(7) - .13; e3 = w(7, "en"); e4 = w(7, "mi", 1); e7 = w(7, "pero"); e8 = S(8) - .12; e9 = S(9) - .12
cama(PAJ, d4 + .1, e2, .24, f=.3); loza(d4 + .7, .10); loza(d4 + 1.5, .07, 1.15); mel(PI_, d4 + .2, [(0, 74, .7), (.6, 77, .7), (1.2, 76, 1.2)], .22); mel(PI_, e1, [(0, 69, .6), (.5, 74, .6), (1.0, 73, 1.5)], .24); nota(STR, 62, e1, e2 - e1, .10, at=.6)
cuarto(e2, e9, .4); cama(casaD, e2, e9, .10, lp=2200); nota(CE, 45, e2, e3 - e2 + .4, .20, at=.4); mel(MB, e3, [(0, 74, .4), (.4, 77, .4), (.8, 81, .4), (1.2, 77, .4), (1.6, 74, .5)], .22); [nota(PZ, m, w(7, x, q) + .02, .4, .30) for m, x, q in ((50, "mama", 0), (53, "hermana", 0), (57, "yo", 0))]
[nota(CEL, m, e7 + .10 + .32 * k, .6, .22) for k, m in enumerate((62, 65, 69, 73))]; nota(CB, 37, w(7, "cuatro"), 2.0, .34, at=.2); acorde(STR, [50, 57, 61], e8, e9 - e8, .13, at=.8); fx(WH + "m:slow-sweeping-swoosh-163", e8, .10, 1.6, lp=1800, tono=.7); motivo(e8 + .55, .20, .42, MB, 0, 1.4)
# ═ 9 · Los nombraron a todos ═
g1 = w(9, "nadie"); g2 = w(9, "esa"); g3 = S(10) - .13; g4 = w(10, "nunca"); g5 = S(11) - .12; es = w(9, "escogio")
cama(AMB + "m:big-crowd-talking-loop-364", e9, g1, .20, lp=2600); acorde(HN, [50, 57, 62], e9 + .05, 2.2, .16, at=.4); acorde(STR, [50, 57, 62, 65], e9 + 1.2, g1 - e9 - 1.0, .16, at=.9); tic(e9 + .1, g1, .30, .16, (38, 50, 45, 50)); nota(TI, 38, g1 - .02, .6, .30); acorde(STR, [46, 53, 62, 65], g1, g2 - g1, .18, at=.3)
cama(noche, g2, g3, .20, lp=4200); viento(g2, g3, .22); contador(g2 + .05, es - g2, .44); libro(es - .30, .32); fx(WH + "m:deep-air-woosh-2604", es - .10, .55, .9, lp=2000); golpe(es + .04, .22, 2200); nota(TI, 38, es + .04, 1.0, .5); sub(es + .04, .6)
cuarto(g3, g5, .5); fx("ticks_typing/cc0_clock-tick", g3 + .5, .14, .2, tono=.8); [fx("ticks_typing/cc0_clock-tick", g3 + .5 + k, .13, .2, tono=.8 if k % 2 else .9) for k in range(1, 5)]; mel(PI_, g3 + .15, [(0, 62, 1.0), (.9, 65, 1.0), (1.8, 64, 1.0), (2.7, 57, 1.4)], .20); nota(CE, 38, g3, 3.8, .16, at=.8); motivo(g4 + .2, .18, .40, CEL, 0, 1.4); nota(CB, 34, g4, 1.6, .28, at=.4)
# ═ 11 · El auto ═
h1 = w(11, "su") - .02; va = w(11, "vacio") - .02; h2 = S(12) - .12; h3 = S(13) - .14
cama(noche, g5, h1, .20, lp=4200); motor(g5, h1 + .02, .75); tic(g5, h1, .15, .22, (38, 38, 50, 38, 53, 38, 50, 45)); fx(WH + "m:cinematic-wind-swoosh-1471", h1 - .75, .34, .8, lp=4000)
viento(h1, h2, .34); cama(PAJ, h1, va, .06, lp=3000); acorde(STR, [50, 56, 62], h1, va - h1, .14, at=1.2); fx(PF + "haz_Door_Squeak_Reverb", h1 + 1.2, .10, 1.2, tono=.9, lp=3000); [fx("clicks/m:on-or-off-light-switch-tap-2585", h1 + .4 + .55 * k, .05, .1) for k in range(8)]; latido(va + .02, .8); latido(va + .38, .6); nota(CB, 32, va, 1.4, .42)
cama(calle, h2, h3, .10, lp=2000); vals2(h2 + .1, h3 - .1, .30, .22, caja=False)
# ═ 13 · El funeral ═
j2 = w(13, "y"); j3 = w(13, "los", 1); j5 = S(14) - .13; pu = w(13, "puerta") + .15
cama(fiesta_, h3, j2, .20, lp=3600); cama(APL, h3, h3 + 1.8, .10, lp=4200); vals2(h3 + .04, j2 - .05, .27, .46, menor=False); fx(AMB + "m:happy-party-horn-sound-530", w(13, "fiesta") + .35, .07, .7); fx("sub_drops/m:clear-firework-explosions-2994", h3 + .2, .10, 1.4, lp=2600)
fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", j2 - .22, .16, .4, lp=2600); cama(calle, j2, j5, .12, lp=2600); pasos(j2 + .1, j3, .34, .26, .9, 1300); tic(j3, pu, .22, .22, (50, 49, 50, 49)); fx(PF + "haz_Door_Squeak_Reverb", pu - .45, .10, .4, tono=1.1, lp=3000); puertazo(pu, .62); cerrojo(w(13, "llave") - .05, .50); nota(CB, 38, pu, 1.0, .36)
# ═ 14-15 · El invitado del alcalde ═
l2 = w(14, "le"); l3 = w(14, "y"); l4 = w(14, "y", 1); l5 = S(15) - .12; l6 = w(15, "debajo"); l7 = S(16) - .14
cama(casa, j5, l5, .14, lp=2400); mel(CL_, j5 + .1, [(0, 62, .3), (.3, 65, .3), (.6, 69, .5), (1.2, 67, .3), (1.5, 65, .3), (1.8, 62, .7), (2.7, 57, .3), (3.0, 62, .8)], .20); tic(j5, l2, .30, .20, (38, 53, 57)); fx(PF + "m:cloth-slide-out-1898", l2 + .1, .10, .4); mel(MB, l2 + .1, [(0, 69, .4), (.4, 74, .4), (.8, 77, .4), (1.2, 74, .4)], .22); tic(l2, l4, .30, .16, (43, 55, 58)); loza(l3 + .2, .14); loza(l3 + .75, .10, 1.2); fx(PF + "m:mouth-sipping-a-hot-small-drink-153", l3 + .8, .05, .5)
nota(CL_, 61, l4, 2.0, .16, at=.3); nota(CE, 49, l4, l5 - l4, .22, at=.6); fx(PF + "m:a-couple-of-glasses-clink-154", l5 - .7, .06, .4, tono=.8)
cuarto(l5, l7, .6); pasos(l5 + .1, l5 + 1.1, .42, .22, .8, 1000, .3); nota(CB, 37, l5, 2.2, .32, at=.5); fx(PF + "m:cloth-slide-out-1898", l6 - .05, .16, .5, tono=.7); [nota(PZ, 50 + (k % 3) * 3, l6 + .55 + k * .11, .2, .20 + .012 * k) for k in range(11)]; [fx(IM + "cc0_dry-thud", l6 + .55 + k * .11, .10, .1, tono=1.6, lp=1800) for k in range(11)]; onc = w(15, "once"); acorde(TR, [49, 52, 58], onc, l7 - onc, .24, at=1.2); nota(TI, 37, onc, .7, .30)
# ═ 16 · El letrero ═
m1 = w(16, "cuatrocientos"); m2 = w(16, "y"); m3 = S(17) - .14
cama(PAJ, l7, m3, .20); viento(l7, m2, .10, lp=2600); pincel(l7 + .2, m2 - .1, .26, .40); vals2(l7 + .05, m2, .30, .30, menor=False); motivo(m1 + .1, .26, .42, "tubular_bells", 0, 1.4)
cama(APL, m2 + .1, m3, .42, lp=6000, f=.1); acorde(HN, [50, 57, 62, 66], m2 + .1, m3 - m2, .20, at=.2); nota(TI, 38, m2 + .1, .6, .34)
# ═ 17-19 · Mamá dice los nombres ═
n1 = w(17, "todas"); n2 = S(18) - .12; n3 = w(18, "mateo"); n4 = S(19) - .22; n5 = w(19, "como"); n6 = S(20) - .16; off = n6 - .55
cama(noche, m3, off + .5, .14, lp=3200, f=.4); cuarto(m3, n6, .3); nana = [(0, 69, .6), (.55, 74, .6), (1.1, 77, .9), (1.9, 76, .5), (2.4, 74, .5), (2.9, 69, 1.2), (4.1, 70, .5), (4.6, 74, .5), (5.1, 73, 1.4)]; mel(MB, m3 + .2, nana, .28); mel(PI_, m3 + .2, [(0, 50, 1.6), (1.65, 45, 1.6), (3.3, 46, 1.6), (4.95, 45, 1.6)], .18)
nota(MB, 77, S(18) + .02, .8, .26); nota(MB, 74, n3 + .02, .9, .26); cl = n4 + .9; nota(STR, 69, n4 + .3, n6 - n4 - .4, .07, at=1.4); nota(CB, 38, n5 - .1, n6 - n5, .26, at=.8); motivo(n5 + .3, .13, .5, CEL, 0, .8); fx("clicks/m:on-or-off-light-switch-tap-2585", off, .34, .2)
# ═ 20-21 · Clara ═
o1 = S(21) - .14; o2 = w(21, "estoy") + .02; o3 = S(22) - .12
cama(noche, n6, o3, .22, lp=3600, f=.3); [fx(PF + "m:cloth-slide-out-1898", n6 + .9 + .28 * k, .10, .2, tono=1.2) for k in range(4)]; nota(CE, 50, n6 + .1, o1 - n6, .18, at=.7); mel(PI_, n6 + .3, [(0, 62, .8), (.8, 65, .8), (1.6, 69, 1.2)], .20); eb = w(21, "embarazada"); nota(CB, 34, eb + .3, 1.4, .46, at=.02); nota(TI, 34, eb + .32, 1.0, .40); acorde(STR, [46, 53, 58, 61], eb + .3, o3 - eb + .3, .20, at=.3); latido(eb + .55, .6); latido(eb + .95, .5)
# ═ 22-24 · Esperar que alguien se muera ═
o4 = w(22, "suena"); o5 = S(23) - .12; p1 = w(23, "les"); p2 = w(23, "y"); p3 = S(24) - .13; p4 = S(25) - .16
cama(calle, o3, o5, .14, lp=2400); tic(o3 + .1, o4, .30, .22, (50, 57, 53, 57, 49, 57, 52, 57)); [toque(o3 + .30 + .52 * k, .16, 2400, 1.3, .2) for k in range(6)]; fx(IM + "m:terrifying-creature-breath-2234", o3 + 1.3, .03, .4, tono=1.5, hp=500); nota(CE, 45, o4, o5 - o4, .24, at=.4)
cuarto(o5, p3, .4); cama(FUE, o5, p3, .06, lp=3000); mel(CE, o5 + .1, [(0, 50, 1.2), (1.2, 53, 1.0), (2.2, 52, 1.0)], .22); tic(o5 + .1, p2, .30, .14, (62, 65, 69, 65)); loza(p1 + .5, .12, .9); loza(p1 + 1.1, .08, 1.1); nota(TR, 61, p2 + .1, p3 - p2, .16, at=1.0); latido(p2 + .5, .4); latido(p2 + .9, .4)
cama(PAJ, p3, p4, .16); vals2(p3 + .02, p4 - .4, .24, .34, menor=False); nota(CL_, 58, p4 - .6, .5, .20); pasos(p3 + .1, p4 - .1, .35, .20, 1.2, 2400)
# ═ 25-29 · Dos corazones ═
q1 = w(25, "le"); q2 = w(25, "y"); q3 = F(26) - .45; q4 = S(27) - .13; q5 = w(27, "y"); q6 = F(28) + .12; q7 = w(29, "ya"); q8 = w(29, "tienen"); q9 = S(30) - .13
cama(casa, p4, q9, .14, lp=1800); pasos(p4 + .1, q1 - .2, .36, .28, .8, 1100, .25); nota(CE, 50, p4, q1 - p4, .16, at=.4); fx(PF + "m:cloth-slide-out-1898", q1 + .3, .10, .4)
lat = 0.0; t = q1 + .55
while t < w(27, "dejo") - .2: latido(t, .75); latido(t + .20, .42); t += .82
mel(MB, q2 + .1, [(0, 74, .4), (.4, 78, .8)], .22); acorde(STR, [50, 57, 62, 66], S(26) - .1, q4 - S(26) + .4, .14, at=.6)
t2 = w(27, "dejo") + .05; k = 0
while t2 < q6 + .6: latido(t2, .80); latido(t2 + .20, .45); latido(t2 + .41, .62); latido(t2 + .58, .38); t2 += .86
nota(STR, 61, q5, S(28) - q5, .12, at=.8); y2 = S(28) + .02; golpe(y2, .20, 2000); nota(CB, 34, y2, 1.6, .5, at=.02); sub(y2, .7)
acorde(TR, [46, 53, 58, 61], q6, q7 - q6, .22, at=.4); nota(TI, 38, w(29, "dos"), .5, .34); tic(q7, q8, .20, .24, (50, 49, 50, 52)); dd = w(29, "dos", 1); golpe(dd + .02, .28, 2600); acorde(TR, [49, 52, 55, 58], q8, q9 - q8, .30, at=.5); nota(TI, 37, dd, .9, .55); sub(dd, .7)
# ═ 30-32 · Todo el pueblo afuera ═
r1 = w(30, "pero"); r2 = S(31) - .13; r4 = w(31, "nadie"); r5 = S(32) - .15; r6 = w(32, "y"); cz = w(30, "cortinas") + .1
cama(casa, q9, r1, .12, lp=2000); pasos(q9 + .05, cz - .3, .17, .46, 1.0, 1800, .15); tic(q9, r1, .13, .28, (38, 50, 38, 49)); cortina(cz - .15, .40); acorde(TR, [50, 56, 59], r1, r2 - r1, .22, at=1.0); nota(CB, 38, r1, r2 - r1, .34, at=.3)
viento(r1 + .1, END - .3, .34, f=.4); cama(noche, r2, END - .3, .12, lp=3000); fx(WH + "m:cinematic-suspense-swell-786", r2 - .2, .26, 2.6, lp=2600); acorde(CH, [50, 57, 61], r2, r4 - r2, .20, at=1.4); nota(CB, 26, r2, 3.0, .46, at=.4); nota(CB, 37, r4, r5 - r4, .24, at=.4)
cama(SUS, r5, r6, .10, lp=3200, f=.4); acorde(TR, [50, 53, 58, 61], r5, r6 - r5, .24, at=1.6); contador(r6 - .05, END - r6, .62); acorde(TR, [49, 52, 56, 61], r6 + .1, END - r6 - .2, .40, at=1.0); zancada(r6 + .05, END - .5, .60, .55); motivo(END - 1.35, .44, .26, "tubular_bells", 0, .6); nota(TI, 38, END - .34, .4, .7); sub(END - .34, .8)
mezclar("somos_1_p1.m4a", silencios=((la + .75, d4 + .2, .25), (n4, n4 + .8, .25), (y2 - .35, y2 - .02, .1)), corte=END - .02, musica=-5.5)
