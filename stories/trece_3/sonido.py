"""Sonido de «Siempre somos 413» (versión nueva), parte 3: «Quinientos dieciocho». Uso: python3 stories/trece_3/sonido.py → remo/public/trece_3_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_trece import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q) - .09
FE = lambda i: [l for l in E.L if l["scene"] == f"l{i:02d}"][0]["end"]; E_ = lambda i, q=.13: S(i) - q
anda = lambda a, b, g=.55, q=.62: zancada(a, b, q, g); pint = lambda a, b, g=.34: pincel(a, b, g, .34)
# ═ 0 · Se lo llevan ═
a1 = w(0, "y"); a2 = E_(1); g_ = a2 + .32
susto(0, .45); rasca(.25, a1, .16); viento(0, a1, .20, f=.03); nota(CB, 26, 0, a1, .42, at=.02); acorde(TR, [50, 51, 57, 62], 0, a1 - .05, .24, at=1.4); tic(0, a1, .12, .24, (38, 39, 38, 45)); truena(.4, a1, .16, .20); aliento(.2, .26, 1.6, .7); [fx(IM + "cc0_dry-thud", .2 + .31 * k, .24, .15, tono=.9, lp=1600) for k in range(9)]
cuarto(a1, a2, .5); latido(a1 + .1, .8); latido(a1 + .55, .7); nota(STR, 61, a1, a2 - a1, .14, at=.5); nota(PI_, 37, w(0, "dijo"), 1.6, .42)
# ═ 1 · Helada ═
hm = w(1, "hombro"); es = w(1, "estaba"); b1 = E_(2)
puertazo(g_, 1.1); fx(PF + "haz_Door_Lock_2", g_ + .2, .4, .4); viento(a2, b1, .32); cama(noche, a2, b1, .14, lp=3800); nota(CB, 25, a2, b1 - a2, .48, at=.4); truena(g_ + .6, hm - .1, .12, .4); [(fx(IM + "cc0_dry-thud", hm - .02 + .05 * k, .7, .3, tono=.7, lp=1200), hueso(hm - .04 + .06 * k, .7, .8)) for k in range(4)]; sub(hm, .8); aliento(es, .45, 1.6, .7); acorde(TR, [49, 50, 56], hm, b1 - hm, .28, at=.8); nota(CEL, 85, es + .1, 1.4, .12)
# ═ 2 · La ventana ═
c1 = w(2, "mi", 1); c2 = w(2, "tarareaba"); c3 = w(2, "ya"); c4 = w(2, "era") + .15; c5 = E_(3)
viento(b1, c1, .24); cama(noche, b1, c1, .14, lp=3600); mel(MB, b1 + .2, [(0, 69, .6), (.55, 74, .6), (1.1, 77, .8)], .16); cama(casaD, c1, c3, .18, lp=2600); loza(c1 + .9, .30); mel(MB, c1, [(0, 69, .5), (.5, 74, .5), (1.0, 77, .7), (1.7, 76, .4), (2.1, 74, .4), (2.5, 69, .6)], .32); mel(CL_, c2 + .05, [(0, 69, .30), (.28, 74, .30), (.56, 77, .4)], .22)
viento(c3, c5, .26); nota(STR, 69, c3, c4 - c3, .12, at=.4); cortina(c3 + .62, .85); cortina(c4 - .30, .6); golpeS(c4 - .08, .8); mel(PI_, c4, [(0, 62, .5), (.35, 61, 1.2)], .30); nota(CE, 38, c4 - .1, c5 - c4 + .3, .26, at=.2)
# ═ 3 · Me lo merecía ═
d1 = w(3, "porque"); d2 = E_(4)
anda(c5 + .05, d1, .7, .62); pasos(c5, d1, .34, .22, .9, 1300); viento(c5, d1, .26); mel(CE, c5 + .1, [(0, 50, 1.0), (1.0, 49, 1.0)], .28); golpeS(d1 + .02, .8); aliento(d1 + .2, .40, 1.4, .62); acorde(TR, [49, 50, 56], d1, d2 - d1, .30, at=1.0); nota(CB, 24, d1, d2 - d1, .46, at=.2); [latido(d1 + .5 + .6 * k, .7) for k in range(3)]
# ═ 4-6 · Más de cien ═
e1 = w(4, "del"); e2 = w(4, "habia"); e3 = w(4, "de", 1); e4 = w(4, "mirando"); f1 = E_(5); g1 = w(5, "eran"); f2 = E_(6); f3 = E_(7, .5)
anda(d2, e1, .7, .60); cama(noche, d2, f1, .18, lp=4200); viento(d2, f3, .24); nota(CB, 26, e1, e3 - e1, .44, at=1.0); cama(SUS, e2 - .4, e3, .30, lp=3400, f=.5); acorde(CH, [50, 57, 61, 62], e2 - .2, e3 - e2 + .2, .34, at=1.2); golpeS(w(4, "personas") + .1, .7); golpe(e3 + .02, .20, 1000); mel(MB, e4 + .1, [(0, 69, .6), (.55, 74, .6), (1.1, 77, .9)], .20); acorde(STR, [46, 53, 58, 61], e4, f1 - e4, .18, at=.5)
tic(f1, g1, .26, .22, (38, 41, 38, 45)); [fx(IM + "cc0_dry-thud", f1 + .15 + .16 * k, .14, .1, tono=1.6, lp=1800) for k in range(11)]; nota(CB, 37, f1, f2 - f1, .38, at=.3); acorde(TR, [49, 52, 58], g1, f2 - g1, .24, at=.9)
nota(STR, 62, f2, f3 - f2, .14, at=1.0); mel(CEL, w(6, "nino") - .05, [(0, 74, .4), (.35, 77, .4), (.7, 81, 1.0)], .28); latido(FE(6) + .15, .7); latido(FE(6) + .55, .7)
# ═ 7-11 · Creciste ═
h0 = E_(8); h1 = w(8, "seguia"); h2 = E_(9); h3 = E_(10); h4 = E_(11); h5 = E_(12); cr = w(7, "creciste")
cuarto(f3, h0, .3); mel(PI_, f3 + .1, [(0, 62, .9), (.9, 65, .9)], .28); acorde(STR, [50, 57, 62, 65], cr - .1, h0 - cr + .5, .24, at=.4); mel(MB, cr + .1, [(0, 77, .3), (.3, 81, .9)], .26)
acorde(STR, [46, 53, 58, 62], h0, h2 - h0, .22, at=.5); mel(PI_, h0 + .1, [(0, 69, .7), (.7, 70, .7), (1.4, 69, 1.2)], .28); fx(IM + "cc0_dry-thud", h1 + .75, .5, .3, tono=.7, lp=900); mel(CE, h2, [(0, 50, 1.2), (1.2, 53, 1.2)], .24); acorde(STR, [50, 57, 62], h3, h4 - h3, .18, at=.5); mel(CEL, w(10, "escondiendo") + .1, [(0, 74, .3), (.3, 73, .8)], .22); nota(STR, 61, h4, h5 - h4, .18, at=.4); nota(CE, 49, h4, h5 - h4, .26, at=.2)
# ═ 12 · Aquella noche ═
i1 = w(12, "nadie"); i2 = w(12, "tocaron"); i3 = w(12, "y"); i4 = w(12, "cama") - .15; i5 = w(12, "y", 1); i6 = w(12, "para"); i7 = E_(13); kg = [i2 + .10, i2 + .38, i2 + .66]
fx("risers/mi_reverse_sweep.mp3", h5 - .70, .40, .85, sal=.02, lp=4200); fx(WH + "m:slow-sweeping-swoosh-163", h5 - .1, .34, .8, lp=3600); cama(casaD, h5, i2, .16, lp=2800); mel(MB, h5 + .05, [(0, 74, .25), (.25, 78, .25), (.5, 81, .25), (.75, 78, .25), (1.0, 74, .4)], .34); [fx(PF + "m:cloth-slide-out-1898", h5 + .25 + .52 * k, .18, .2, tono=1.4) for k in range(3)]
nota(CE, 45, i1, i2 - i1, .26, at=.4); nota(STR, 61, i1 + .4, i2 - i1 - .4, .14, at=.8); fx(PF + "m:cloth-slide-out-1898", i1 + .15, .14, .3); [fx("ticks_typing/cc0_clock-tick", i1 + .2 + .5 * k, .20, .2, tono=.8 if k % 2 else .9) for k in range(5)]
tres(kg, 1.4, .5); [sub(t_, .6) for t_ in kg]; nota(CB, 24, i2, i5 - i2, .54, at=.05); pasos(i3 - .1, i4, .13, .55, 1.1, 1900); rasca(i3 + .3, i4 - .1, .26); [fx(PF + "m:cloth-slide-out-1898", i3 + .2 + .25 * k, .30, .3, tono=1.0) for k in range(4)]; tic(i3, i4, .11, .36, (38, 38, 50, 38, 53, 38)); acorde(TR, [50, 53, 57], i3, i5 - i3, .28, at=.8)
cuarto(i4, i7, .5); [aliento(t_, .15, .5, 1.8) for t_ in (i4 + .1, i4 + .65)]; [latido(i4 + .1 + .44 * k, .9) for k in range(int((i7 - i4) / .44))]; viento(i5, i6, .34); aliento(i5 + .2, .5, 1.6, .60); truena(i5 + .1, i6, .12, .45); nota(CB, 23, i5, i6 - i5 + .2, .54, at=.3); acorde(TR, [49, 50, 55, 61], i5 + .3, i6 - i5 - .3, .32, at=1.4)
truena(i6, i7 - .2, .05, .6); rasca(i6 + .3, i7 - .4, .22); aliento(i6 + .4, .45, 1.4, .58); nota(CB, 24, i6, i7 - i6, .5, at=.2); acorde(CH, [48, 49, 54, 55], i6, i7 - i6 - .05, .28, at=1.2)
# ═ 13-14 · Lo estaba salvando ═
j1 = w(13, "lo", 1); j2 = E_(14); j3 = w(14, "castigado") + .5; k0 = E_(15)
fx("risers/mi_reverse_sweep.mp3", i7 - .75, .36, .85, sal=.02, lp=4600); acorde(STR, [50, 57, 62, 65], i7, j1 - i7, .22, at=.3); mel(PI_, i7 + .05, [(0, 74, .6), (.6, 77, .7)], .32); acorde(STR, [46, 53, 58, 62, 65], j1, j2 - j1 + .2, .34, at=.2); acorde(HN, [46, 53, 58], j1 + .1, j2 - j1, .16, at=.4); mel(MB, j1 + .1, [(0, 81, .4), (.4, 77, .4), (.8, 74, .8)], .30); fx(PF + "m:cloth-slide-out-1898", j1 + .4, .34, .5, tono=.8)
golpeS(j2 + .02, .8); nota(CB, 37, j2, j3 - j2, .42, at=.1); nota(PI_, 37, j2 + .02, 1.6, .4); acorde(TR, [49, 50, 56], j2 + .1, j3 - j2 - .1, .26, at=.8); golpeS(j3 + .25, 1.0); nota(CB, 26, j3, k0 - j3, .5, at=.2); tic(j3 + .2, k0, .15, .30, (38, 50, 38, 53))
# ═ 15-17 · Yo solo cuento ═
k1 = E_(16); k2 = w(16, "el"); k3 = E_(17); k4 = E_(18)
viento(k0, k4, .28); nota(CB, 38, k0, k1 - k0, .40, at=.2); tic(k0, k1, .22, .26, (50, 49, 50, 53)); cuarto(k1, k3, .4); nota(CB, 24, k1, k3 - k1, .52, at=.3); truena(k1 + .1, S(16) - .05, .10, .4); truena(w(16, "cuento") + .5, k2 - .1, .09, .4); acorde(TR, [49, 50, 56], k2, k3 - k2, .28, at=1.0); golpeS(FE(16) + .05, .9); truena(k3 + .1, k3 + .8, .07, .5); fx(WH + "m:cinematic-wind-swoosh-1471", k3 + .05, .30, .8, lp=3000); motivo(k3 + .50, .34, .28, "tubular_bells", 0, 1.2)
# ═ 18-20 · Doscientos años ═
l1 = w(18, "y"); dl = (l1 - k4) / 4; l2 = E_(19); l3 = E_(20, .2); l4 = E_(21)
for q_ in range(4): fx("clicks/m:on-or-off-light-switch-tap-2585", k4 + q_ * dl, .5, .15, tono=.8); golpe(k4 + q_ * dl, .16, 1400); nota(PZ, (50, 53, 57, 61)[q_], k4 + q_ * dl, .4, .44); nota(CB, (38, 41, 45, 49)[q_], k4 + q_ * dl, dl, .30)
[fx("ticks_typing/cc0_clock-tick", k4 + .12 * k, .24, .1, tono=1.2) for k in range(int((l1 - k4) / .12))]; nota(STR, 62, l1, l2 - l1, .15, at=.8); nota(CE, 38, l1, l2 - l1, .28, at=.4); tic(l2, l3, .20, .28, (50, 49, 50, 53)); cuarto(l3, l4, .5); nota(CB, 23, l3, l4 - l3, .56, at=.3); truena(l3 + .05, S(20) - .05, .07, .5); golpeS(FE(20) + .04, 1.0); acorde(TR, [49, 50, 56], FE(20) - .3, l4 - FE(20) + .3, .30, at=.3)
# ═ 21 · Alguien sí lo sabía ═
m0 = w(21, "cada"); m1 = w(21, "siempre"); m2 = w(21, "porque"); m3 = E_(22)
mel(CL_, l4 + .1, [(0, 62, .3), (.3, 65, .3), (.6, 69, .4), (1.0, 68, .5)], .26); tic(l4, m0, .30, .22, (38, 53, 57)); cama(PAJ, m0, m2, .20, f=.08); pint(m0 + .1, m1 - .1, .40); vals2(m0 + .04, m1, .27, .32, menor=False); cama(APL, m1 - .05, m2, .50, lp=6000, f=.08); acorde(HN, [50, 57, 62, 66], m1, m2 - m1, .20, at=.2); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", m2 - .10, .16, .3, lp=2200); viento(m2, m3, .28); golpeS(m2 + .04, .8); nota(CB, 25, m2, m3 - m2, .46, at=.2); acorde(TR, [49, 52, 58], m2, m3 - m2, .26, at=1.0)
# ═ 22-24 · Quinientos dieciocho ═
n1 = E_(23); p1 = w(23, "ciento"); p2 = w(23, "mas"); q0 = E_(24); q1 = w(24, "lo"); q2 = w(24, "y"); r0 = E_(25)
cama(noche, m3, r0, .18, lp=4200); mel(CEL, m3 + .15, [(0, 62, .3), (.3, 65, .3), (.6, 69, .8)], .26); fx(IM + "cc0_impact-metal-light", w(22, "letrero") + .1, .0, .2) if False else None; nota(CE, 45, m3, n1 - m3, .22, at=.5); tic(n1, p2, .20, .24, (38, 45, 50, 45)); [nota(PZ, 50 + (k * 5) % 12, n1 + .15 + k * .13, .15, .20 + .008 * k) for k in range(int((p1 - n1) / .13))]
pint(p2, q0 - .1, .46); tic(p2, q0, .15, .30, (38, 50, 45, 50)); nota(CB, 38, p2, q0 - p2, .36, at=.4); acorde(STR, [50, 57, 62], p2, q0 - p2, .18, at=1.4); nota(TI, 38, w(23, "diecinueve"), .8, .4)
nota(STR, 62, q0, q1 - q0, .14, at=.6); cuarto(q1, q2, .5); [latido(q1 + .1 + .6 * k, .8) for k in range(3)]; aliento(q1 + .5, .34, 1.0, .64); pint(q2 + .1, w(24, "quinientos") - .1, .30)
[(golpe(w(24, "quinientos") - .1 + .52 * k, .20 + .03 * k, 1600), rasca(w(24, "quinientos") - .2 + .52 * k, w(24, "quinientos") + .15 + .52 * k, .18)) for k in range(3)]; pint(w(24, "quinientos") - .1, r0 - .2, .44); nota(CB, 26, q2, r0 - q2, .48, at=.4); acorde(TR, [50, 53, 57, 62], w(24, "quinientos"), r0 - w(24, "quinientos"), .32, at=1.2); [nota("tubular_bells", m, w(24, "dieciocho") + .10 + .26 * k, .9, .34) for k, m in enumerate((69, 62, 74))]
# ═ 25-29 · Ciento seis desconocidos ═
s1 = E_(26); t1 = w(26, "no"); t2 = w(26, "daniel"); t3 = E_(27); t4 = E_(28, .2); t5 = E_(29); t6 = E_(30)
[pasos(r0 + .05 + .07 * k, s1, .34 + .02 * k, .22, .8 + .1 * k, 1500) for k in range(4)]; acorde(STR, [50, 57, 62, 66], r0, s1 - r0, .24, at=.8); mel(PI_, r0 + .1, [(0, 62, .7), (.7, 66, .7), (1.4, 69, .7), (2.1, 74, 1.2)], .28); cama(AMB + "haz_Nature_Birds_Ambience.mp3", r0, t3, .14, f=.4); nota(TI, 38, r0 + .05, 1.2, .3)
fx(PF + "haz_Door_Lock_2", s1 + .4, .22, .3, lp=4200); fx(PF + "haz_Door_Squeak_Reverb", s1 + .6, .24, .9, tono=.9, lp=3200); mel(PI_, t1, [(0, 69, .6), (.6, 68, 1.0)], .26); nota(CE, 49, t1, t2 - t1, .22, at=.4); mel(MB, t2 + .1, [(0, 69, .6), (.55, 74, .6), (1.1, 77, .9), (1.9, 76, .5), (2.4, 74, .5), (2.9, 69, .8)], .30); acorde(STR, [50, 57, 62], t2, t3 - t2, .14, at=1.0)
nota(MB, 77, S(27) + .02, .8, .30); cuarto(t4, t5, .4); nota(STR, 69, t4, t5 - t4 + .5, .10, at=.8); latido(t4 + .2, .6); latido(t4 + .7, .6); nota(MB, 74, S(29) + .02, .8, .34); nota(MB, 81, w(29, "daniel") + .1, 1.4, .36); acorde(STR, [50, 57, 62, 65], w(29, "daniel"), t6 - w(29, "daniel") + .2, .20, at=.4)
# ═ 30 · El abrazo ═
u1 = w(30, "pero"); v0 = E_(31); v1 = w(31, "tenia"); v2 = w(31, "mismos") + .05; v3 = E_(32); x1 = w(32, "preguntado") + .35; x2 = E_(33)
nota(CE, 45, t6, u1 - t6, .22, at=.5); acorde(STR, [46, 53, 58, 62, 65], u1, v0 - u1 + .3, .36, at=.3); acorde(HN, [46, 53, 58], u1 + .1, v0 - u1, .18, at=.5); mel(PI_, u1 + .1, [(0, 74, .6), (.6, 77, .6), (1.2, 81, 1.2)], .34); mel(MB, u1 + .4, [(0, 86, .4), (.4, 81, .4), (.8, 77, 1.0)], .24); fx(PF + "m:cloth-slide-out-1898", u1 + .35, .30, .5, tono=.8)
# ═ 31-32 · El hombre que no entraba ═
viento(v0, v3, .18); pasos(w(31, "atrevia"), w(31, "atrevia") + .4, .4, .4, .8, 1100); nota(CE, 50, v0, v1 - v0, .28, at=.6); mel(CL_, v0 + .3, [(0, 57, .8), (.8, 62, .8), (1.6, 60, 1.0)], .20); golpe(v1 + .02, .16, 1800); golpe(v2 + .02, .22, 1800); acorde(STR, [50, 56, 62], v1, v3 - v1, .22, at=.2); latido(v1 + .1, .7); latido(v2 + .1, .8)
nota(STR, 61, v3, x1 - v3, .15, at=.8); mel(MB, v3 + .1, [(0, 74, .5), (.5, 77, .5), (1.0, 73, 1.0)], .24); rasca(v3 + .5, v3 + .9, .06); acorde(STR, [46, 53, 58, 62], x1, x2 - x1 + .2, .28, at=.4); mel(PI_, x1 + .1, [(0, 69, .6), (.6, 74, 1.0)], .28)
# ═ 33 · Justo buscaba uno ═
y1 = w(33, "el", 1); y2 = w(33, "pero"); y3 = w(33, "justo"); y4 = E_(34)
fx(PF + "haz_Door_Squeak_Reverb", x2 + .1, .30, .9, tono=.75, lp=2800); pasos(x2 + .5, y1, .36, .22, 1.0, 1500); cama(casa, x2, y4, .14, lp=2400); mel(CL_, x2 + .3, [(0, 62, .3), (.3, 65, .3), (.6, 69, .5), (1.2, 67, .3), (1.5, 65, .3)], .22); tic(x2 + .2, y2, .30, .22, (38, 53, 57)); vals2(y2 + .02, y3, .26, .38, menor=False); fx(PF + "m:a-couple-of-glasses-clink-154", y2 + .3, .10, .4); golpeS(y3 + .02, .8); nota(CB, 25, y3, y4 - y3, .46, at=.2); acorde(TR, [49, 52, 58], y3, y4 - y3, .26, at=.8)
# ═ 34 · Sobraba uno ═
z1 = w(34, "el"); z2 = w(34, "y", 1); z3 = w(34, "sobraba"); z4 = E_(35)
cama(noche, y4, z2, .18, lp=3800); nota(CE, 38, y4, z2 - y4, .26, at=.5); motivo(w(34, "quinientos") + .02, .30, .32, "tubular_bells", 0, 1.0); cama(PAJ, z2, z3, .20, f=.06); vals2(z2 + .02, z3, .26, .36, menor=False); viento(z3, z4, .34); nota(CB, 24, z3, z4 - z3, .56, at=.2); truena(z3 + .1, z4, .07, .5); susto(z3 + .50, .7); aliento(z3 + .7, .5, 1.0, .62); acorde(TR, [49, 50, 55, 61], z3 + .2, z4 - z3 - .25, .34, at=.6)
# ═ 35-37 · Solo yo ═
A1 = w(35, "el", 1); A2 = w(35, "dormido"); A3 = w(35, "su"); A4 = FE(35) + .10; A5 = A4 + .42; B0 = S(36) - .02; B1 = E_(37); B2 = FE(37) + .08; B3 = E_(38)
anda(z4 + .02, A1, .95, .60); viento(z4, A1, .30); cama(noche, z4, A1, .16, lp=3600); campana(z4 + .05, .30, 38, 2.6); nota(CB, 26, z4, A1 - z4, .46, at=.3); cama(casa, A1, A4, .16, lp=2000); [aliento(t_, .16, 1.2, 1.1) for t_ in (A1 + .2, A2 + .1)]; mel(MB, A1 + .1, [(0, 69, .5), (.5, 74, .5), (1.0, 73, .7)], .18); golpeS(A3 + .04, .8); nota(STR, 61, A3, A5 - A3 + .5, .18, at=.5)
[fx(IM + "cc0_dry-thud", A4 + .02 + .22 * k, .8, .25, tono=.8, lp=1300) for k in range(2)]; fx(PF + "haz_Door_Squeak_Reverb", A5 - .05, .55, 1.0, tono=.55, lp=2600); viento(A5, B1, .36); truena(A5 + .2, B0, .06, .55); nota(CB, 24, A5, B1 - A5, .56, at=.2); cuarto(B0, B2, .4); truena(FE(36) + .05, B1 - .02, .07, .5)
nota(PI_, 38, S(37) + .02, 1.6, .5); nota(CB, 37, B1, B2 - B1, .36, at=.2); truena(B2, B3 - .05, .035, .85); acorde(CH, [48, 49, 54, 55, 60, 61], B2, B3 - B2, .5, at=.3); fx("risers/mi_reverse_sweep.mp3", B3 - .88, .55, .85, sal=.02, lp=4200); golpeS(B3 - .05, 1.1)
# ═ 38 · Y menos mal ═
C1 = w(38, "y"); C2 = E_(39); D1 = w(39, "y"); D2 = w(39, "aqui"); rg = lambda a, b, g=.10: [fx(PF + "m:paper-slide-1530", a + .22 * k, g * (1 if k % 2 else .7), .2, tono=1.9, hp=1200) for k in range(int((b - a) / .22))]
cama(casa, B3, C2 - .2, .14, lp=2200, f=.3); cama(FUE, B3, C2 - .2, .06, lp=2600, f=.3); rg(B3 + .1, C1 - .1, .16); mel(PI_, B3 + .1, [(0, 62, .8), (.8, 65, .8), (1.6, 64, .8), (2.4, 57, 1.0)], .26); nota(CE, 45, B3, C1 - B3, .20, at=.6); nota(STR, 61, C1, C2 - C1, .16, at=.5); fx("clicks/m:on-or-off-light-switch-tap-2585", C2 - .24, .4, .15, tono=.7)
# ═ 39 · No recuerdo que aquí hubiera un alcalde ═
cama(PAJ, C2, D1, .20, f=.1); fx(PF + "cc0_page-turn", C2 + .15, .34, .4); mel(MB, C2 + .1, [(0, 74, .3), (.3, 78, .3), (.6, 81, .5), (1.2, 78, .4), (1.6, 74, .5)], .26); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", D1 - .08, .12, .3, lp=2000); cuarto(D1, END, .55); [latido(D1 + .1 + .62 * k, .75) for k in range(int((END - D1 - 1.2) / .62))]; nota(STR, 61, D1, D2 - D1, .18, at=.8); nota(CB, 25, D2, END - D2 - .5, .48, at=1.0); acorde(TR, [49, 50, 56], D2 + .2, END - D2 - .8, .32, at=2.2)
[nota(PZ, 50 + (k % 3) * 3, D2 + .2 + .15 * k, .2, .20 + .012 * k) for k in range(11)]; el = D2 + 2.0; mel(CEL, el, [(0, 74, .2), (.12, 73, .2), (.24, 69, 1.2)], .30); golpeS(el + .02, 1.1); aliento(el + .3, .40, 1.0, .60); motivo(END - 1.45, .40, .26, "tubular_bells", 0, .6); susto(END - .50, .7)
mezclar("trece_3_p1.m4a", silencios=((w(0, "dijo") + .45, a2 - .02, .15), (FE(12) + .1, S(13) - .02, .3), (FE(20) - .02, FE(20) + .02, .2), (B1 + .1, S(37) - .02, .12), (FE(39) + .1, el - .02, .25)), corte=END - .02, musica=-4.5)
