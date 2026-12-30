"""Sonido de «Todos tienen poderes menos yo», parte 2: «Cuarenta minutos». Uso: python3 stories/poderes_2/sonido.py → remo/public/poderes_2_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_poderes import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q) - .09; e = lambda i, q=.13: S(i) - q
SUSU, FUE, V3_ = AMB + "m:male-crowd-whispering-voices-455", AMB + "m:campfire-burning-crackles-1329", AMB + "lumoir_wind_03"
def reloj(a, b, q=.5, g=.2, tono=.8):
    t = a
    while t < b: fx("ticks_typing/cc0_clock-tick", t, g, .15, tono=tono); t += q
# ═ GANCHO ═
a1 = w(0, "cuarenta"); a2 = e(1, .14); a3 = w(1, "y"); a4 = e(2, .16)
lluvia(0, a4, .28, True, lp=4600); [fx(IM + "m:wood-hard-hit-2182", .15 + .34 * k, .22, .3, tono=.8, lp=1800, r=.3) for k in range(3)]; tension(0, a1, .26, (52, 58, 64)); nota(CB, 28, 0, 1.6, .46, at=.02); trueno(.0, .34, True); nina(.05, .20, .16, MB, 4)
reloj(a1, a2, .115, .24, 1.1); nota(TI, 40, a1, .5, .40); pueblo(a1 + .05, a2, .24, .18); acorde(STR, [52, 59], a1, a2 - a1, .10, at=.6); fx(PF + "cc0_page-turn", a1 + .5, .20, .3, tono=1.4)
golpe(a2 + .05, .18, 1600); nota(CE, 52, a2, 1.0, .24, at=.2); nota(TR, 71, a2, a3 - a2, .16, at=.4); latido(a2 + .3, .7); latido(a2 + .54, .5)
r_ = np.random.default_rng(3); [fx("clicks/m:on-or-off-light-switch-tap-2585", a3 + .35 + 1.55 * r_.random(), .16, .12, tono=.7 + .3 * r_.random(), r=.4) for _ in range(16)]; mel(CE, a3 + .1, [(0, 52, .8), (.8, 50, .8), (1.6, 47, 1.2)], .28); acorde(STR, [40, 47, 55], a3, a4 - a3, .16, at=.8)
# ═ LA LLAMADA ═
b1 = w(2, "llorando"); b2 = e(3, .16); b3 = e(4, .14); b4 = w(4, "primero"); b5 = w(4, "despues"); b6 = w(4, "como"); b7 = e(5, .18)
cuarto(a4, b1, .22); nota(CE, 52, a4, b1 - a4, .18, at=.5); nota(PI_, 59, a4 + .4, 1.2, .20); nota(PI_, 64, a4 + 1.1, 1.2, .18); cama(NOC, b1, b3, .16); viento(b1, b3, .16); nota(PI_, 55, b1 + .1, 1.4, .20); nota(CB, 40, b2, 1.4, .20, at=.4)
cuarto(b3, b4, .22); nota(PI_, 52, b3 + .1, 1.6, .28); nota(PI_, 59, b3 + .5, 1.4, .22); lluvia(b4, b7, .26, True, lp=3800); [fx(IM + "m:wood-hard-hit-2182", b4 + .1 + .32 * k, .20, .3, tono=.8, lp=1800, r=.3) for k in range(3)]; tension(b4, b5, .22, (53, 59, 64)); trueno(b4 + .2, .26, True)
nina(b5 + .1, .52, .34, MB, 6); acorde(STR, [55, 59, 62], b5, b6 - b5, .10, at=.9); nina(b6 + .05, .40, .28, MB, 5); acorde(STR, [48, 55, 60, 64], b6, b7 - b6 + .3, .15, at=.7); dos(b6 + .4, .18, 1.6)
c1 = w(5, "nina"); c2 = w(5, "y"); d0 = e(6, .16)
cama(NOC, b7, c1, .18); viento(b7, c1, .18); adr(b7 + .1, .5, .30, CE, 4); acorde(STR, [40, 47], b7, c1 - b7, .10, at=.8); nina(c1 + .02, .26, .30, MB, 4); acorde(STR, [55, 59, 62, 67], c1, c2 - c1, .16, at=.1); cama(RIS, c1, c2, .06, lp=3000)
lluvia(c2, d0, .22, True, lp=3000); [nota(MB, m, c2 + .2 + .75 * i, 1.0, .28 - .05 * i, lp=2600) for i, m in enumerate((71, 74, 79, 78))]; nota(CE, 47, c2, d0 - c2, .24, at=.8)
# ═ ELÍAS ═
d1 = w(6, "le"); d2 = w(6, "a", 2); ju = w(6, "justo") + .05; d3 = e(7, .16); d4 = e(8, .16)
cama(NOC, d0, d1, .16); pasos(d0, d1, .30, .40, .95, 1700, .25); tic(d0, d1, .20, .26, (40, 47, 52, 47)); [farol(d0 + .1 + .4 * k, .3) for k in range(3)]; nota(CB, 28, d0, 1.4, .34, at=.05)
cuarto(d1, e(13), .20); tic(d1, d2, .28, .20, (40, 40, 47, 40, 43, 40, 46, 40)); tension(d1, ju, .14, (52, 58)); fx(IM + "m:short-slap-or-clap-2167", ju, .34, .2, tono=.7); fx(IM + "cc0_dry-thud", ju, .45, .2, tono=.7); fx(PF + "cc0_page-turn", ju, .20, .3, tono=1.5); vidrio(ju + .03, .10, .8); nota(TI, 40, ju, .6, .40)
for k in (.55, 1.15, 1.75, 2.35, 2.95): rayo_(d3 + k - .06, .42); fx(IM + "cc0_dry-thud", d3 + k, .22, .15, tono=.9)
[nota("xylophone", m, d3 + .10 + .15 * i, .1, .16) for i, m in enumerate((64, 63, 62, 61, 64, 63, 62, 61, 60, 59, 60, 59, 58, 57, 56, 55, 54, 53, 52))]; nota(CL_, 52, d3 + 3.0, .8, .24)
e1 = e(9, .14); e2 = e(10, .14); e3 = w(10, "hicimos"); e4 = e(11, .14); e5 = e(12, .16); e6 = w(12, "no"); f0 = e(13, .18)
nota(CE, 47, d4, e1 - d4, .22, at=.4); nota(CB, 40, d4 + .8, 1.4, .24, at=.3); golpe(e1, .12, 1500); nota(TR, 58, e1, e2 - e1, .16, at=.3); nota(PI_, 40, e2, 1.4, .46); golpe(e2 + .02, .24, 1800); nota(CB, 28, e2, 1.6, .44, at=.02)
[tela(e3 + .12 + .09 * i, .16, 1.0 + .05 * i) for i in range(7)]; [nota(MAR, 52 + (i % 3) * 3, e3 + .12 + .09 * i, .2, .22) for i in range(8)]; acorde(HN, [40, 47, 52, 58], e3 + .3, e4 - e3, .20, at=.5); cama(SUSU, e3, e4, .16, lp=2600)
nota(TR, 59, e4, e5 - e4, .14, at=.4); latido(e4 + .3, .6); latido(e4 + .54, .4); nota(CE, 52, e5, 1.0, .24, at=.2); nota(CE, 51, e5 + .9, 1.0, .24, at=.2); cama(SUSU, e6, f0, .14, lp=2400); mel(PI_, e6 + .1, [(0, 59, .5), (.5, 58, .5), (1.0, 52, 1.0)], .28); tela(e6 + .5, .30); nota(TI, 40, e6 + 1.3, .8, .40); acorde(HN, [40, 47, 52], e6 + 1.2, f0 - e6 - 1.0, .22, at=.2)
# ═ DOÑA INÉS ═
f1 = w(13, "la", 1); f2 = w(13, "se"); f3 = w(13, "a", 1); g0 = e(14, .14); g1 = w(14, "el"); g2 = w(14, "y"); g3 = e(15, .14); g4 = e(16, .14); g5 = w(16, "detras"); h0 = e(17, .16)
cama(NOC, f0, f1, .16); pasos(f0, f1, .36, .34, .9, 1600, .25); tic(f0, f1, .24, .22, (40, 47, 43, 47)); cuarto(f1, g1, .20); mel(HARP, f1 + .05, [(.13 * i, m, .8) for i, m in enumerate((64, 71, 76, 79, 83))], .20); fx(SP + "haz_shinesfx", f1 + .3, .10, .9, hp=900)
toctoc(f2 - .55, .42, 2) if f2 - f1 > 1.2 else None; fx(PF + "haz_Door_Squeak_Reverb", f2 + .06, .28, .6, tono=1.0, lp=3600); golpe(f2 + .50, .26, 2600); mel(STR, f2 + .5, [(0, 71, .3), (.0, 65, .3)], .20); tela(f2 + .5, .22); visionS(f3, f3 + 1.05 - f3, .26); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", f3 + .95, .12, .3, lp=2600); nota(CE, 40, f3 + 1.05, 1.4, .26, at=.05); [farol(f3 + 1.05, .4)]
fx("risers/mi_riser_flashback_short.mp3", g1 - .8, .16, .9, lp=3600); rio(g1, g3, .20, 1600, f=.3); cama(AMB + "haz_Underwater_Ambience_1.mp3", g1, g2, .22, lp=1800); visionS(g1, g2 - g1 + .2, .34); nota(TI, 40, g1, .9, .40); acorde(CH, [52, 58, 64], g2, g3 - g2, .18, at=.6); dos(w(14, "dos") + .02, .44, 2.4); nota(CB, 28, g2, g3 - g2, .36, at=.4)
cuarto(g3, g5, .18); nota(CE, 52, g3, 1.0, .18, at=.3); nota(TR, 59, g4, g5 - g4, .14, at=.8); tela(w(16, "altura") - .1, .14); nota(VIB, 71, w(16, "altura"), 1.4, .20); nota(VIB, 76, w(16, "altura") + .2, 1.4, .20); visionS(g5, h0 - g5, .34); dos(g5 + .15, .30, 2.0); viento(g5, h0, .26)
h1 = e(18, .16); h2 = w(18, "tu"); ma = w(18, "matar"); h3 = e(19, .16); h4 = e(20, .16)
nina(h0 + .1, .34, .34, MB, 9); nina(h0 + .1, .34, .16, "ocarina", 9, -12); acorde(STR, [43, 50, 59, 62], h0, h1 - h0, .16, at=.5); cama(NIN_, h0, h1, .10, lp=3600); brillo(h0, .16, 1.0, 1.8); fuente(h0, h1, .09)
cuarto(h1, h3, .18); nota(PI_, 52, h1 + .1, 1.4, .28); nota(CE, 47, h1, h2 - h1, .20, at=.3); tension(h2, h3, .20, (52, 58, 64)); nota(TI, 40, ma, .8, .46); latido(ma + .2, .8); latido(ma + .44, .6); latido(ma + 1.1, .8); golpe(ma, .18, 1500)
mel(MB, h3 + .05, [(0, 71, .3), (.3, 74, .3), (.6, 79, .6), (1.3, 78, .3), (1.6, 74, .6)], .32); [nota(PZ, 76 + (k % 2) * 2, h3 + .1 + .11 * k, .06, .12) for k in range(14)]; cama(NOC, h3, h4, .14)
# ═ ERA MUY CARO ═
i1 = w(20, "el"); so = w(20, "solo"); i2 = w(20, "solo", 1); i3 = e(21, .16); i4 = w(21, "por"); i5 = e(22, .2); i6 = e(23, .16); i7 = e(24, .16); i8 = w(24, "ahora"); j0 = e(25, .2)
cuarto(h4, j0, .20); reloj(h4 + .2, i1, .6, .16, .7); nota(CE, 47, h4, i1 - h4, .18, at=.4); madera(i1 + .05, .36, .45); derrumbe(so + .30, .62); nota(CB, 28, so + .3, 1.2, .5); nota(PI_, 52, i2 + .15, 2.0, .26); nota(PI_, 58, i2 + .15, 2.0, .18); nota(TR, 64, i2, i3 - i2, .10, at=1.2)
fx(IM + "cc0_dry-thud", i3 + .05, .50, .2, tono=.6); vidrio(i3 + .06, .16, .8); tension(i3, i5, .20, (52, 59, 64)); rio(i4, i5, .22, 3600); nota(CB, 28, i4, i5 - i4, .40, at=.3); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", i5 - .05, .12, .3, lp=2200); mel("bassoon", S(22) + .1, [(0, 47, .3), (.36, 46, .3), (.72, 40, .8)], .26)
fx(AMB + "haz_Wine_Glass_Fill.mp3", i6 + .3, .34, i7 - i6 - .2, tono=.95, lp=5200); mel(PZ, i6 + .1, [(0, 55, .3), (.45, 59, .3), (.9, 62, .3), (1.35, 59, .3)], .20); [fx("clicks/cc0_tap", i7 + .2 + .52 * k, .14, .1, tono=.7) for k in range(3)]; nota(ACO, 55, i7, i8 - i7, .12, at=.3); nota(ACO, 59, i7, i8 - i7, .10, at=.3)
tension(i8, j0, .24, (52, 53, 58)); [vidrio(i8 + .5 + .11 * k, .05 + .008 * k, 1.5) for k in range(9)]; nota(CB, 28, i8, j0 - i8, .44, at=.8); fx(RI + "haz_Dark_Cinematic_Riser_1", j0 - 1.3, .16, 1.3, ini=0, lp=3600)
# ═ LA LIBRETA ═
j1 = e(26, .18); j2 = w(26, "hablan"); j3 = w(26, "yo"); k0 = e(27, .16); ab = w(25, "abri")
cama(NOC, j0, j1, .14); cama(FUE, j0, j1, .10, lp=3600); fx(PF + "cc0_page-turn", ab, .40, .5, tono=.8); fx(PF + "m:page-turn-single-1104", ab + .25, .24, .4); adr(j0 + .1, .55, .30, CE, 4)
fuente(j1, k0, .12); cama(FIE, j1, k0, .16, lp=3200); frota(j1, j2, .12); pueblo(j1, j2, .29, .18, mel_=False); mel("bassoon", j1 + .2, [(.29 * i, m, .25) for i, m in enumerate((55, 50, 47, 50, 55, 50, 47, 43))], .20); [vidrio(j2 + .48 + .6 * k, .22, .9 + .1 * k) for k in range(3)]; [nota(PZ, 67 - 4 * k, j2 + .5 + .6 * k, .3, .28) for k in range(3)]; cama(RIS, j2 + .6, j3, .08, lp=3600); tic(j3, k0, .27, .20, (40, 47, 43, 47)); nota(TR, 64, j3, k0 - j3, .10, at=1.2)
k1 = w(27, "no") + .55; k2 = w(27, "marta"); k3 = w(27, "soporta") + .28; k4 = w(27, "ramiro"); k5 = w(27, "sabe") + .1; l0 = e(28, .14); l1 = e(29, .16); l2 = w(29, "y"); l3 = e(30, .2); l4 = w(30, "olian"); m0 = e(31, .16)
for a_, b_, n_ in ((k0, k1, 52), (k2, k3, 55), (k4, k5, 58)): lapiz_(a_ + .05, b_, .50); cuarto(a_, b_, .16); nota(CE, n_ - 12, a_, b_ - a_, .22, at=.1); tic(a_, b_, .16, .20, (n_, n_ + 7, n_ + 3, n_ + 7), PZ)
chapuzon(k1, .30, 1); fx(IM + "m:falling-on-undergrowth-390", k1 + .1, .14, .8, hp=600); mel("trombone", k1 + .05, [(0, 58, .2), (.2, 55, .2), (.4, 52, .5)], .24); [campana(k3 + .22 * k, .34 - .04 * k, 64 + 7 * (k % 2), 1.4) for k in range(5)]; chapuzon(k5 + .35, .20, 2); mel("bassoon", k5, [(0, 47, .3), (.32, 46, .3), (.64, 45, .6)], .26)
cuarto(l0, m0, .18); cama(FUE, l0, m0, .08, lp=3000); nota(CB, 28, l0, l1 - l0, .44, at=.5); tension(l0, l1, .20, (52, 58, 64)); lapiz_(l1, l2, .40); [fx("ticks_typing/cc0_keyboard-key-1", l1 + .04 * k, .10, .05, tono=1.2) for k in range(int((l2 - l1 - .1) / .04))]; tic(l1, l2, .115, .16, (52, 53, 55, 56, 58, 59, 61, 62)); nota(PI_, 40, l2 + .1, 2.0, .44); nota(CE, 52, l2 + .2, 1.8, .22, at=.4)
nota(TR, 59, l3, l4 - l3, .12, at=.8); tela(l3 + .2, .14); fx(soplo(.7, 300, 2600, 5, .6), l4 + .35, .22, .7, ini=0, r=.1); fuente(l4 + .7, m0, .16, f=.4); mel(HARP, l4 + .9, [(.09 * i, m, .8) for i, m in enumerate((64, 71, 76, 83, 88, 95))], .26); brillo(l4 + .9, .20, 1.2, 1.4); golpe(l4 + 1.0, .14, 1800)
# ═ EL PLAN ═
m1 = w(31, "duran"); m2 = w(31, "y"); m3 = w(31, "para"); n0 = e(32, .16); n1 = w(32, "y"); o0 = e(33, .22)
Q = .21; tic(m0, o0, Q, .26, (40, 47, 52, 47, 43, 47, 50, 47, 40, 47, 52, 55, 51, 47, 46, 47)); fuente(m0, o0, .16); cama(PAJ, m0, o0, .06); acorde(STR, [52, 59, 64], m0, m1 - m0, .14, at=.5); vuelo(m1 + .1, .22, 1.0, 2600); nota(CB, 28, m1, 1.4, .38, at=.1); [nota(CEL, m, m1 + .1 + .12 * i, .2, .14) for i, m in enumerate((88, 83, 79, 76, 71, 67, 64))]
cama(FIE, m2, n0, .16, lp=3000); pasos(m2, m3, .27, .14, .8, 1500); acorde(STR, [48, 55, 60, 64], m2, m3 - m2, .14, at=.6); [sorbo(m3 + .3 + .07 * k, .20) for k in range(3)]; nota(HN, 52, m3, n0 - m3, .20, at=.4); golpe(n0 + .05, .22, 1800); chirrido(n0 + .5, .14, .4, 1.3); acorde(HN, [40, 47, 52], n0, n1 - n0, .22, at=.5); fx(IM + "m:metal-bowl-hit-1842", n1 + .95, .22, .6, tono=.7, lp=2400); nota(TI, 40, n1 + .95, .7, .44); mel(CE, n1 + .1, [(0, 52, .45), (.45, 55, .45), (.9, 54, .45), (1.35, 47, .9)], .34)
# ═ MEDIANOCHE ═
o1 = w(33, "la"); o2 = w(33, "y"); p0 = e(34, .2)
cama(NOC, o0, p0, .16); [campana(o0 + .05 + .62 * k, .30, 52, 2.6) for k in range(max(2, int((o1 - o0) / .62)))]; pasos(o0 + .1, o1, .42, .30, .85, 1500, .3); fuente(o0, o1 + .5, .14, f=.3); nota(CB, 28, o0, o1 - o0, .34, at=.5)
[chirrido(o1 - .12 + .42 * k, .30, .36, 1.25 - .07 * k) for k in range(4)]; fx(AMB + "haz_Water_Drips_1.mp3", o1 + 1.35, .40, 1.2, r=.4); mel(CEL, o1 + .3, [(.2 * i, m, .4) for i, m in enumerate((88, 83, 79, 76, 71, 64))], .20); sub(o1 + 1.4, .6); nota(TI, 40, o1 + 1.4, .9, .50); acorde(HN, [40, 46, 52], o1 + .2, o2 - o1, .22, at=.8)
fx(AMB + "haz_Water_Splash_Throw_1.mp3", o2 + .55, .50, 1.6, r=.3); cama(ARR, o2 + .6, p0, .26, lp=5200, f=.2); adr(o2 + .1, .42, .34, CE, 4); acorde(STR, [40, 47, 52], o2, p0 - o2, .14, at=.6)
# ═ EL MARTES ═
p1 = w(34, "tomaron"); p2 = w(34, "nadie"); q0 = e(35, .2)
cama(PAJ, p0, q0, .10); fuente(p0, q0, .08); cama(FIE, p0, p2, .18, lp=3200); pueblo(p0 + .1, p2, .27, .26); tension(p0 + .6, p2, .10, (52, 58)); [sorbo(p1 + .3 + .08 * k, .24) for k in range(4)]; [vidrio(p1 + .1 + .06 * k, .08, 1.0 + .08 * k) for k in range(4)]; [fx("ticks_typing/cc0_tick-soft", p2 + .2 + .4 * k, .22, .1) for k in range(int((q0 - p2) / .4))]; nota(CL_, 59, p2 + .1, .4, .2); nota(CL_, 58, p2 + .6, 1.0, .2); frota(p2, q0, .10)
lv = w(35, "levanto"); r1 = w(35, "como"); r2 = w(35, "y"); r3 = F(35) + .10; s0 = e(36, .10); s1 = w(36, "se"); mi = w(36, "minuto"); po = w(36, "poder") + .10; t1 = po + 1.0; t2 = po + 2.3
nota(TB, 43, q0, .5, .28); nota(TB, 38, q0 + .5, .5, .26); campana(w(35, "ocho"), .24, 67, 1.8); fuerza(lv - .02, .60); golpe(lv + .62, .16, 1600); pueblo(lv + .85, r2, .24, .28); reloj(r1 + .1, r2, .5, .22, .9)
cama(APL, r2 + .1, r3 + .5, .42, lp=6000, f=.12); cama(RIS, r2 + .2, r3 + .2, .14, lp=5200, f=.2); fanfarria(r2 + .1, .22, .22, 5, tr=5); cama(APL, r3, po - .1, .16, lp=2200); reloj(r3 + .05, mi, .5, .30, .75); tension(r3, mi, .16, (52, 53, 59), at=1.0); latido(r3 + .4, .7); latido(r3 + .64, .5); latido(r3 + 1.2, .8); latido(r3 + 1.44, .6)
fx("ticks_typing/cc0_clock-tick", mi, .60, .3, tono=.5, r=.5); campana(mi + .02, .30, 64, 2.0); nota(TI, 40, mi, .9, .50); fx(SP + "mi_twinkle_magic_down.mp3", po - .15, .30, 1.4); mel(CEL, po - .05, [(.10 * i, m, .4) for i, m in enumerate((91, 88, 83, 79, 76, 71, 64))], .22)
madera(po + .35, .34, .5); [fx(IM + "m:spring-metal-hit-2302", po + .5 + .28 * k, .16 + .03 * k, .4, tono=.6, lp=2000) for k in range(6)]; tension(po, END - .8, .28, (52, 58, 64, 65), at=1.4); fx(RI + "haz_Dark_Cinematic_Riser_2", t2 - 1.7, .28, 2.0, ini=0, lp=4600); cama(MOT_, t1 + .3, t2 + 1.1, .22, lp=4600, f=.2); grito(t2 + .1, .22, 1.0); nota(CB, 28, po, 2.4, .5, at=1.0); [latido(po + .3 + .5 * k, .8) for k in range(5)]; vuelo(t2 + .35, .36, .6, 2600)
g_ = t2 + .80; fx(IM + "m:dramatic-metal-explosion-impact-1687", g_, .9, 1.6, lp=3600, r=.4); fx(IM + "m:scary-slam-3130", g_, .8, 1.2, lp=2400); sub(g_, 1.0); nota(TI, 28, g_, 1.0, .8); nota(PI_, 28, g_, 1.4, .7)
mezclar("poderes_2_p1.m4a", silencios=((so + 1.0, i2, .2), (t2 + .60, t2 + .78, .05)), corte=END - .02, musica=-6.8, gfx=.64)
