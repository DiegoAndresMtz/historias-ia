"""Sonido de «Todos tienen poderes menos yo», parte 3: «Dos luces». Uso: python3 stories/poderes_3/sonido.py → remo/public/poderes_3_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_poderes import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q) - .09; e = lambda i, q=.13: S(i) - q
SUSU, FUE = AMB + "m:male-crowd-whispering-voices-455", AMB + "m:campfire-burning-crackles-1329"
def reloj(a, b, q=.5, g=.2, tono=.8):
    t = a
    while t < b: fx("ticks_typing/cc0_clock-tick", t, g, .15, tono=tono); t += q
# ═ LAS OCHO Y UNO ═
a1 = w(0, "cuando"); a2 = w(0, "se", 1); a3 = e(1, .16); a4 = e(2, .14); a5 = w(2, "corre"); a6 = e(3, .14); g_ = a2 + .34
fuente(0, a3, .08); tension(0, a2 + .3, .28, (52, 58, 64)); nota(CB, 28, 0, a1, .46, at=.02); [latido(.05 + .5 * k, .8) for k in range(int(a2 / .5))]; [fx(IM + "m:spring-metal-hit-2302", .3 + .36 * k, .14 + .02 * k, .4, tono=.6, lp=2000) for k in range(int((a2 - .3) / .36))]; madera(.1, .30, .5); madera(a1, .36, .42); fx(RI + "haz_Dark_Cinematic_Riser_1", max(.02, a2 - 1.7), .22, 2.0, ini=0, lp=4200)
fx(IM + "m:dramatic-metal-explosion-impact-1687", g_, .75, 1.6, lp=3600, r=.4); fx(IM + "m:scary-slam-3130", g_, .60, 1.2, lp=2400); sub(g_, .9); nota(TI, 28, g_, .9, .7); [vidrio(g_ + .15 + .13 * k, .10, .8 + .1 * k) for k in range(4)]; nota(CE, 40, g_ + .6, a3 - g_, .26, at=.3); frota(g_ + .9, a3, .10)
cama(MOT_, a3, w(3, "llego") + .5, .30, lp=5200, f=.12); grito(a3 + .02, .30, 1.6); tic(a3, a6, .15, .26, (40, 40, 52, 40, 46, 40, 53, 40)); nota(TR, 65, a3, a4 - a3, .14, at=.3); golpe(a5, .14, 2400); nota(PZ, 64, a5 + .1, .2, .3)
b1 = w(3, "como"); b2 = w(3, "llego"); b3 = e(4, .18); b4 = w(4, "a"); b5 = w(4, "ya"); b6 = e(5, .18)
[nota(PZ, m, a6 + .06 + .11 * i, .12, .26) for i, m in enumerate((55, 57, 59, 60, 62, 64))]; fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", a6 + .68, .20, .35, lp=3200); mel("bassoon", a6 + .75, [(0, 50, .2), (.2, 47, .3)], .26); pasos(a6 + .74, b2, .27, .46, 1.0, 1900); [nota("bassoon", (43, 47, 46, 43)[k % 4], b1 + .28 * k, .2, .24) for k in range(int((b2 - b1) / .28))]; [fx(soplo(.22, 500, 2600, 12 + k, .3), b1 + .15 + .4 * k, .16, .22, ini=0) for k in range(4)]
nota(CE, 47, b2, b3 - b2, .26, at=.2); nota(CB, 40, b2, 1.2, .30, at=.05); fx(IM + "m:falling-hit-on-gravel-756", b2 + .1, .20, .5, lp=2400)
vuelo(b3, .26, 1.4, 3800); viento(b3, b5, .24); mel(HARP, b3 + .1, [(.12 * i, m, .5) for i, m in enumerate((67, 71, 74, 79, 83, 86))], .20); reloj(b4 + .05, b5, .32, .26, .8); [nota(CEL, m, b4 + .3 + .14 * i, .2, .18) for i, m in enumerate((86, 83, 79, 76, 71))]; fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", b5 - .10, .14, .3, lp=2600)
mel("ocarina", b5, [(.05 * i, 91 - 2 * i, .06) for i in range(9)], .14); g2 = b5 + .50; fx(IM + "m:body-impact-falling-into-the-sand-2498", g2, .85, .8, lp=2800); sub(g2, 1.2); fx(PF + "m:squishing-a-soggy-cloth-shirt-3167", g2 + .02, .50, .7, tono=.75, lp=3200); fx(IM + "m:wood-hard-hit-2182", g2, .40, .5, lp=2400); [fx(IM + "cc0_impact-wood-light", g2 + .12 + .09 * k, .16 - .015 * k, .12, tono=1.1 + .1 * (k % 3), lp=2600) for k in range(8)]; tela(g2, .24)
c1 = w(5, "era"); si = w(5, "silencio"); c2 = e(6, .18)
cama(MOT_, b6, c1, .14, lp=2400, f=.2); mel(CE, b6 + .1, [(0, 59, .8), (.8, 58, .8), (1.6, 52, 1.2)], .28); acorde(STR, [40, 47, 55], b6, c1 - b6, .12, at=.8); cama(MOT_, c1, c1 + 1.4, .07, lp=1100, f=.5); [nota(MB, m, c1 + .4 + .7 * i, 1.0, .24) for i, m in enumerate((71, 76, 79))]; nota(STR, 64, c1 + .4, si - c1 - .4, .10, at=1.0)
# ═ PARTE DE LA FUENTE ═
d1 = w(6, "yo"); d2 = w(6, "para"); d3 = e(7, .18); d4 = w(7, "que", 1); d5 = w(7, "un"); d6 = w(7, "por"); d7 = e(8, .18)
fuente(c2, e(9), .12); cama(MOT_, c2, d2, .12, lp=2200, f=.2); [pasos(c2 + .1 + .1 * k, d1, .26 + .02 * k, .16, 1.0, 1700) for k in range(2)]; adr(c2 + .1, .62, .28, CE, 3); frota(d1, d2, .14); nota(CE, 47, d1, 1.6, .22, at=.4); mel(PZ, d1 + .1, [(.5 * i, m, .3) for i, m in enumerate((40, 47, 43, 47))], .22)
pasos(d2 + .1, d3, .40, .22, .9, 1700); vidrio(d2 + 1.02, .26, .9); fx(IM + "cc0_dry-thud", d2 + 1.02, .2, .1, tono=1.1); mel("bassoon", d2 + 1.1, [(0, 52, .3), (.34, 51, .3), (.68, 50, .3), (1.02, 47, .8)], .24)
nota(CB, 28, d3, d4 - d3, .34, at=.4); nota(TR, 59, d3, d4 - d3, .12, at=.8); cama(MOT_, d4, d5, .26, lp=4600, f=.15); grito(d4 + .1, .14, 1.6); tension(d4, d5, .18, (52, 58, 64)); acorde(HN, [40, 47, 52], d4 + .2, d5 - d4, .18, at=.6); nota(CE, 52, d5, d6 - d5, .22, at=.3); reloj(d5 + .1, d6, .5, .16, .8); chirrido(d6 + .8, .26, .5, 1.2); nota(STR, 59, d6, d7 - d6, .12, at=.6); nota(STR, 64, d6 + .5, d7 - d6 - .4, .10, at=.6); nina(d6 + .3, .36, .18, MB, 4)
# ═ GASPAR Y LA PRESA ═
e1 = e(9, .18); e2 = w(9, "y"); e3 = w(9, "nadie"); e4 = e(10, .2); e5 = w(10, "a", 2); e6 = w(10, "crujio") - .10; e7 = e(11, .2); ro = e6 + .28
fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", d7, .14, .4, lp=2200); rio(d7, e4, .20, 2600, f=.2); nota(PI_, 40, d7 + .05, 1.4, .34); [nota(PZ, 88, d7 + .5 + .26 * k, .08, .18) for k in range(3)]; nota(CB, 28, e1, e2 - e1, .46, at=.6); acorde(HN, [40, 47, 52, 58], e1, e2 - e1, .22, at=1.4); viento(e1, e4, .22)
tension(e2, e4, .24, (52, 58, 64)); hielo(e3 + .1, .30, .4); fx(PF + "mi_glass_shatter_tinkle.mp3", e3 + .5, .22, .8); [madera(e2 + .3 + .8 * k, .16, .35) for k in range(2)]; nota(TI, 40, e3 + .5, .7, .4)
lluvia(e4 + .2, e5, .26, f=.5); nota(PI_, 52, e4 + .1, 1.4, .24); [nota(CEL, 76 + (k * 5) % 12, e4 + .3 + .21 * k, .2, .10) for k in range(6)]; nota(CE, 47, e4, e5 - e4, .20, at=.6)
lluvia(e5, e(12), .30, True, lp=5200); rio(e5, ro, .34, 3000); trueno(e5 + .1, .42, True); tension(e5, ro, .26, (52, 53, 58, 64)); madera(e5 + .5, .40, .32); madera(e6 - .1, .55, .26); [fx(IM + "m:wood-hard-hit-2182", e6 + .06 * k, .30 + .06 * k, .4, tono=.5, lp=1400, r=.4) for k in range(5)]
derrumbe(ro, .95); fx(IM + "m:dramatic-metal-explosion-impact-1687", ro + .05, .5, 1.8, lp=2200); rio(ro, e7 + .3, .95, 9000, f=.10); cama(OLA, ro, e7 + .4, .60, lp=6000, f=.12); fx(AMB + "haz_Water_Splash_Throw_1.mp3", ro + .2, .5, 1.6); nota(TI, 28, ro, 1.4, .8); nota(PI_, 28, ro, 2.0, .6); acorde(HN, [40, 46, 52], ro, e7 - ro, .34, at=.05)
# ═ LA INUNDACIÓN ═
f1 = w(11, "el", 1); f2 = w(11, "y"); f3 = e(12, .2)
rio(e7, f3, .30, 3000, f=.4); cama(OLA, e7, f3, .16, lp=2600); viento(e7, f3, .20); nota(CB, 28, e7, f1 - e7, .36, at=.6); nota(CE, 52, e7 + .1, 1.4, .24, at=.4); cama(AMB + "haz_Wake_Splash_Boat.mp3", f1, f3, .26, lp=5200); [chapuzon(f1 + .1 + .62 * k, .16, 1 + k % 2) for k in range(int((f3 - f1) / .62))]; cama(MOT_, f1, f3, .12, lp=2600, f=.3); tic(f1, f3, .27, .22, (40, 46, 47, 46, 52, 46, 47, 46)); tension(f2, f3, .24, (52, 58, 64), at=.8)
g1 = w(12, "ellos"); g2 = w(12, "volaban"); g3 = w(12, "o"); g4 = w(12, "o", 1); g5 = w(12, "yo"); h0 = e(13, .18)
lluvia(f3, g1, .26, True, lp=4600); rio(f3, g1, .20, 2200); adr(f3 + .1, .60, .32, CE, 6); acorde(STR, [40, 47, 52], f3, g1 - f3, .14, at=1.0)
cama(PAJ, g1, g5, .12, lp=6000); viento(g1, g5, .12); mel("recorder", g1 + .1, [(0, 71, .5), (.5, 67, .7)], .16); vuelo(g2 + .1, .34, 1.0, 4200); mel(HARP, g2, [(.07 * i, m, .3) for i, m in enumerate((67, 71, 74, 79, 83))], .22); rayo_(g3 + .28, .56); nota("xylophone", 79, g3 + .1, .2, .18); fx(PF + "cc0_pop-1", g4 + .02, .26, .2); mel("bassoon", g4, [(0, 43, .15), (.15, 47, .15), (.3, 50, .3)], .26); fx(IM + "cc0_dry-thud", g5 - .06, .4, .2, tono=.6)
cama(NOC, g5, h0, .16); pasos(g5 + .1, h0, .60, .30, .85, 1400, .3); nina(g5 + .05, .42, .20, MB, 5); nota(CE, 40, g5, h0 - g5, .24, at=.6); dos(g5 + .3, .20, 1.8)
# ═ LAS DOS LUCES ═
h1 = w(13, "y"); h2 = e(14, .16); h3 = e(15, .18); i1 = w(15, "los"); i2 = w(15, "agarrados"); i3 = w(15, "venia"); i4 = w(15, "venia", 1); i5 = w(15, "venia", 2); i6 = e(16, .18)
lluvia(h0, h1, .16, True, lp=1600); [farol(h0 + .3 + .16 * k, .7) for k in range(2)]; fx(PF + "haz_Door_Squeak_Reverb", h1 - .35, .20, .5, tono=.8, lp=2800); tic(h0, h2, .22, .26, (40, 47, 52, 47, 43, 47, 55, 47)); lluvia(h1, e(24), .20, True, lp=4200, f=.3); viento(h1, i6, .20); pasos(h1, h1 + .8, .2, .36, 1.0, 1800); dos(h1 + .65, .50, 2.6); acorde(HN, [40, 47, 52, 59], h1 + .6, h2 - h1, .26, at=.3)
acorde(STR, [40, 52, 59, 64], h2, h3 - h2, .22, at=.2); acorde(HN, [47, 52, 59], h2, h3 - h2, .20, at=.2); nota(TI, 40, h2, .8, .46); nota(TI, 40, h2 + .85, .8, .46)
rio(h3, e(24), .16, 1800, f=.6); mel(HN, h3 + .1, [(0, 52, .9), (.9, 55, .9), (1.8, 59, .9), (2.7, 64, 1.4)], .28); acorde(STR, [52, 55, 59, 64], h3, i2 - h3, .16, at=1.0); [pasos(h3 + .1 * k, i6, .50 + .03 * k, .16, .8 + .08 * k, 1300, .25) for k in range(4)]; tela(i2 + .2, .18); tic(i1, i6, .31, .20, (40, 47, 52, 47, 45, 52, 57, 52))
for t_, m in ((i3, 59), (i4, 62), (i5, 64)): nota(CE, m, t_, 1.3, .30, at=.08); acorde(STR, [m - 12, m - 5, m], t_, 1.2, .14, at=.15); nota(TI, 40, t_, .6, .34)
j1 = e(17, .18); j2 = w(17, "y"); j3 = e(18, .2); j4 = w(18, "son"); j5 = e(19, .18)
nina(i6 + .05, .36, .26, MB, 5); acorde(STR, [48, 55, 60, 64, 67], i6, j1 - i6 + .3, .20, at=.6)
nota(TR, 71, j1, j3 - j1, .16, at=1.4); nota(CB, 28, j2, j3 - j2, .44, at=.2); golpe(j2 + .1, .20, 1700); latido(j2 + .3, .7); latido(j2 + .54, .5)
latido(j3 + .3, .8); latido(j3 + .54, .6); tension(j3, j4, .14, (52, 58)); visionS(j4, j5 - j4, .36); dos(j4 + .05, .46, 2.0); nota(TI, 40, j4, .9, .5)
# ═ ERA YO ═
k1 = w(19, "un"); k2 = w(19, "arriba"); k3 = w(19, "y"); k4 = e(20, .18); k5 = w(20, "donde"); k6 = w(20, "por"); k7 = w(20, "y"); k8 = e(21, .2); l1 = w(21, "nunca"); l2 = w(21, "era", 1); l3 = e(22, .2)
nota(CE, 52, j5, k1 - j5, .26, at=.4); nota(VIB, 71, k1 + .1, 1.4, .30); nota(VIB, 76, k1 + .55, 1.4, .30); nota(CB, 28, k1, k2 - k1, .30, at=.4); visionS(k2, k3 - k2, .30); dos(k2 + .05, .42, 2.0); nota(TI, 40, k2, .9, .44); cama(OLA, k3, k4, .24, lp=2600, f=.2); visionS(k3, k4 - k3, .34); nota(TI, 40, k3, .9, .48)
cuarto(k4, k6, .16); nota(TR, 59, k4, k5 - k4, .14, at=.8); visionS(k5, k6 - k5, .28); tension(k6, k8, .22, (52, 58, 64, 65), at=2.2); [latido(k6 + .1 + .62 * k, .5 + .07 * k) for k in range(int((k8 - k6) / .62))]; dos(w(20, "dos") + .02, .30, 1.4)
nota(MB, 71, k8 + .1, .9, .30); nota(MB, 74, k8 + .5, .9, .28); nota(MB, 79, l1 + .1, 1.0, .30); nota(MB, 78, l1 + .55, .9, .26); acorde(STR, [55, 59, 62], k8, l2 - k8, .12, at=.6)
golpe(l2 + .01, .44, 2600); nota(PI_, 28, l2, 2.4, .56); nota(CB, 28, l2, 2.0, .60, at=.01); nota(TI, 40, l2, 1.0, .7); acorde(HN, [40, 46, 52], l2, 1.8, .34, at=.03); sub(l2, .9)
m1 = w(22, "y"); m2 = e(23, .2); m3 = w(23, "solo"); m4 = e(24, .2); m5 = e(25, .2)
cama(SUSU, l3, m1, .14, lp=2400); [nota(MAR, 52 + (i % 3) * 3, l3 + .1 + .16 * i, .2, .18) for i in range(int((m1 - l3) / .16))]; acorde(HN, [40, 47, 52], l3, m1 - l3, .18, at=.8); [chirrido(m1 + .05 + .42 * k, .26, .36, 1.2 - .06 * k) for k in range(4)]; [nota(MAR, 52 + (i % 3) * 3, m1 + .1 + .16 * i, .2, .20) for i in range(int((m2 - m1) / .16))]; acorde(HN, [40, 46, 52], m1, m2 - m1, .22, at=.6); nota(CB, 28, m1, m2 - m1, .36, at=.4)
# ═ LA DECISIÓN ═
n1 = w(25, "pense", 1); n2 = w(25, "y"); n3 = e(26, .2); n4 = e(27, .2); n5 = w(27, "dejar"); n6 = e(28, .2); q1 = F(28) - .42; q2 = F(29) - .36
viento(m2, m3, .24); rio(m3, m4 + .3, .42, 4200, f=.4); cama(OLA, m3, m4 + .3, .22, lp=3000, f=.4); [chapuzon(m3 + .3 + .8 * k, .14, 1 + k % 2) for k in range(3)]; nota(CB, 28, m2, m4 - m2, .26, at=1.0)
lluvia(m4, q2, .12, False, lp=2600, f=.3); rio(m4, q2, .16, 1800, f=.4); nota(CE, 52, m4 + .1, m5 - m4, .20, at=.8); nota(PI_, 59, m4 + .2, 1.6, .20); nota(PI_, 64, m4 + 1.2, 1.6, .20)
reloj(m5 + .2, n1, .5, .18, .7); nota(CE, 47, m5, n1 - m5, .22, at=.6); nina(n1 + .05, .50, .30, MB, 6); acorde(STR, [48, 55, 60, 64], n1, n2 - n1, .12, at=.9); mel(CE, n2 + .1, [(0, 59, .8), (.8, 58, .8), (1.6, 52, 1.2)], .28)
nota(STR, 64, n3, n4 - n3, .10, at=.8); nota(STR, 67, n3 + .3, n4 - n3 - .2, .09, at=.8); nota(PI_, 52, n3 + .1, 2.0, .22); nota(CB, 28, n4, n6 - n4, .40, at=.8); tension(n4, n6, .18, (52, 53, 58), at=1.2); golpe(n5 + .1, .16, 1500); latido(n5 + .2, .8); latido(n5 + .44, .6)
dos(n6 + .05, .30, q1 - n6); apaga(q1, .75); nota(VIB, 76, q1 + .2, 1.6, .30, r=.6); latido(q1 + .55, .8); latido(q1 + .79, .6); apaga(q2, .95); [latido(q2 + .7 + .55 * k, .35 - .08 * k) for k in range(2)]
# ═ NADIE LLEGÓ ═
o2 = e(30, 1.05); p1 = w(30, "y"); p2 = F(30) + .55; p3 = w(31, "aqui"); p4 = w(31, "salen"); p5 = w(31, "les"); p6 = e(32, .2)
rio(q2 + .3, p1, .34, 1500, f=.7); cama(OLA, o2, p1, .20, lp=1800, f=.6); cama(AMB + "haz_Underwater_Ambience_1.mp3", o2, p1, .16, lp=1400, f=.5); cama(MOT_, o2 + .9, p1, .05, lp=900, f=.6); acorde(CH, [40, 47, 52], o2 + .8, p1 - o2 - .6, .20, at=1.0); nota(CB, 28, o2 + .8, p1 - o2 - .6, .40, at=1.0)
cama(PAJ, p1, p2, .12, lp=5000, f=.4); cama(AMB + "haz_Lake_Shore_Boats_Ambience.mp3", p1, p2, .20, lp=3600, f=.4); [nota(MB, m, p1 + .15 + .55 * i, 1.2, .26 - .05 * i) for i, m in enumerate((71, 74, 79))]
# ═ LA CIUDAD ═
q_ = w(32, "nadie"); r2 = w(32, "nadie", 1); s0 = e(33, .75); x1 = S(33) + .55
cama(dia_, p2, s0, .30, lp=6000, f=.3); pueblo(p2 + .15, p6, .235, .24, tr=5); cama(multitud_, p2, p3, .14, lp=4200); vuelo(p3 + .3, .44, 1.6, 4600); fanfarria(p3 + .25, .22, .22, 5, tr=5); cama(RIS, p3 + .6, p4, .14, lp=4600, f=.2); mel(TPT, p4 + .05, [(.11 * i, m, .1) for i, m in enumerate((79, 79, 84, 79, 86))], .20); fx("clicks/lumoir_notification_02", p4, .12, .4); acorde(HN, [55, 60, 64, 67], p5 + .1, p6 - p5, .22, at=.2); nota(TI, 43, p5 + .1, .7, .34); flash_(p5 + .9, .14)
pasos(p6, q_, .49, .30, .9, 1700); adr(p6 + .1, .52, .28, CE, 7); acorde(STR, [40, 47, 52], p6, s0 - p6, .10, at=1.4); pasos(q_, r2, .34, .14, 1.0, 1800); nota(PI_, 52, r2 + .1, 1.6, .20); nota(PI_, 59, r2 + .7, 1.6, .18); cama(NIN_, r2, s0, .07, lp=3600)
# ═ LA PLANTA DEL AGUA ═
cama(AMB + "cc0_ambience-office-hvac-45s", s0, END - .4, .26, lp=1800, f=.2); rio(s0, END - .3, .22, 1200, f=.3); fx(AMB + "haz_Water_Drips_1.mp3", s0 + .1, .24, 1.4, r=.5); pasos(s0 + .05, x1, .50, .36, .8, 1500, .5); nota(CB, 28, s0, END - .5 - s0, .40, at=1.4); nota(TR, 52, x1, END - .6 - x1, .16, at=1.6)
dos(F(33) - .25, .40, 2.6); chirrido(x1 + 1.45, .34, .8, .95); nota(MB, 71, x1 + 1.5, .8, .26); nota(MB, 74, x1 + 1.95, .8, .22); acorde(HN, [40, 46, 52], x1 + 1.6, END - x1 - 1.9, .26, at=.7); acorde(CH, [52, 58, 64], x1 + 1.7, END - x1 - 2.0, .20, at=.7); golpe(END - .55, .30, 2200); nota(TI, 40, END - .52, .5, .7); sub(END - .52, .9)
mezclar("poderes_3_p1.m4a", silencios=((q1 + .06, q1 + .5, .4), (q2 + .12, o2 + .2, .25)), corte=END - .03, musica=-6.8, gfx=.64)
