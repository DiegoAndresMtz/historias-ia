"""Sonido de «Siempre somos 413» (versión nueva), parte 2: «Abrió la puerta». Uso: python3 stories/trece_2/sonido.py → remo/public/trece_2_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_trece import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q) - .09
FE = lambda i: [l for l in E.L if l["scene"] == f"l{i:02d}"][0]["end"]; E_ = lambda i, q=.13: S(i) - q
anda = lambda a, b, g=.55, q=.62: zancada(a, b, q, g)
# ═ 0 · El papel. Afuera, todos ═
a1 = w(0, "abri"); a2 = w(0, "afuera"); a3 = w(0, "pudo"); a4 = E_(1)
susto(0, .55); cuarto(0, a1, .5); fx(PF + "cc0_page-turn", .10, .40, .5, tono=.9); nota(CB, 25, 0, a1, .44, at=.2); acorde(TR, [49, 50, 56], .4, a1 - .4, .28, at=1.6); [latido(.55 + .62 * k, .7) for k in range(5)]; cama(casa, 0, a1, .12, lp=1800)
fx(PF + "haz_Door_Lock_2", a1 + .05, .34, .4, lp=4200); fx(PF + "haz_Door_Squeak_Reverb", a1 + .16, .46, 1.0, tono=.7, lp=2800); viento(a1 + .3, a4, .30, f=.2); cama(noche, a1 + .3, a4, .12, lp=3600); cama(SUS, a2 - .2, a4, .20, lp=3000, f=.3); golpeS(a2 - .10, .8); acorde(CH, [50, 57, 61], a2, a4 - a2, .22, at=.9); nota(CB, 38, a3, a4 - a3, .34, at=.3); tic(a3, a4, .28, .18, (50, 49, 50, 52))
# ═ 1 · Alguien de mi casa ═
b1 = w(1, "alguien"); b2 = w(1, "y"); b3 = w(1, "quien"); b4 = E_(2)
cama(PAJ, a4, b1 - .1, .22, f=.08); mel(MB, a4 + .06, [(0, 74, .3), (.3, 78, .3), (.6, 81, .3), (.9, 78, .3), (1.2, 74, .5)], .34)
puertazo(b1 - .04, .5); susto(b1, .8); rasca(b1 + .05, b2 - .1, .32); truena(b1 + .1, b2 - .1, .12, .34); nota(CB, 26, b1, b2 - b1, .52, at=.05); acorde(TR, [50, 51, 57, 62], b1, b2 - b1 - .05, .34, at=.8); aliento(b1 + .2, .5, 1.6, .7)
cuarto(b2, b4, .5); nota(CE, 38, b2, b3 - b2, .28, at=.4); truena(b2 + .1, b4 - .2, .20, .34); [fx("ticks_typing/cc0_clock-tick", b2 + .1 + .5 * i, .20, .2, tono=.8 if i % 2 else .9) for i in range(6)]; aliento(b3 - .1, .5, 1.2, .62); acorde(TR, [49, 50, 56], b2 + .4, b4 - b2 - .45, .28, at=1.4)
# ═ 2 · Dos bebés ═
c1 = w(2, "en"); c2 = E_(3); na = w(2, "nace") - .05; de = w(2, "desaparece") - .05
cama(casa, b4, c1, .14, lp=2200); mel(PI_, b4 + .1, [(0, 62, .7), (.6, 65, .7), (1.2, 69, 1.2)], .24); [latido(b4 + .4 + .82 * k, .6) or latido(b4 + .4 + .82 * k + .20, .4) or latido(b4 + .4 + .82 * k + .41, .5) for k in range(3)]; nota(CE, 45, b4, c1 - b4, .20, at=.5)
viento(c1, c2, .28); cama(noche, c1, c2, .14, lp=4000); mel(MB, c1 + .2, [(0, 74, .3), (.3, 78, .3), (.6, 81, .7)], .28); truena(na + .1, de, .09, .5); nota(CB, 24, na, de - na + .8, .5, at=.4); fx("risers/mi_reverse_sweep.mp3", de - .80, .5, .85, sal=.02, lp=4000); fx(WH + "m:cinematic-wind-swoosh-1471", de - .06, .8, .8, lp=4200); sub(de + .04, 1.0); fx(IM + "m:scary-slam-3130", de + .10, .5, .8, lp=1800)
# ═ 3-6 · La plaza ═
d0 = w(6, "que"); e7 = E_(7); inv = E_(5, .14)
cama(calle, c2, e7, .16, lp=2800); cama(AMB + "m:big-crowd-talking-loop-364", c2, S(4) - .1, .16, lp=2400); acorde(HN, [50, 57, 62], c2 + .05, 2.0, .16, at=.4); tic(c2 + .1, inv, .30, .20, (38, 53, 57)); golpe(w(4, "uno"), .16, 900); nota(CL_, 57, w(4, "mi"), 1.0, .20)
mo = w(5, "dejo"); tic(inv, mo, .30, .20, (43, 55, 58)); [fx(PF + "cc0_paper-rip", inv + .5 + .42 * k, .05, .12, tono=1.8, hp=1400) for k in range(int((mo - inv - .5) / .42))]; cuarto(mo, e7, .4); nota(STR, 61, mo + .05, d0 - mo, .16, at=1.0); latido(mo + .15, .7); latido(mo + .55, .6); latido(mo + .95, .5)
nota(CB, 37, S(6) - .05, e7 - S(6), .38, at=.4); golpeS(d0 + .02, .7); acorde(TR, [49, 52, 58], d0, e7 - d0, .26, at=.8)
# ═ 7-11 · Las manos ═
d1, d2, d3 = (w(7, "la", k) for k in (1, 2, 3)); d4 = FE(7) + .22; e1 = w(8, "se"); e2 = E_(9); e3 = E_(10); e4 = E_(11); e5 = E_(12)
cama(calle, e7, d4, .14, lp=2600); tic(e7, d4, .30, .24, (50, 49, 50, 52)); [fx(PF + "m:cloth-slide-out-1898", w(7, "mano") - .2 + .11 * k, .10, .3, tono=.8 + .05 * k) for k in range(6)]
for k_, t_ in enumerate((d1, d2, d3)): golpe(t_ + .12, .20 + .04 * k_, 1100); fx(PF + "m:cloth-slide-out-1898", t_ + .10, .30, .4, tono=.9); nota(TI, 38 - k_, t_ + .12, .9, .5); nota(CB, (38, 37, 36)[k_], t_ + .1, 1.4, .36)
cuarto(d4, e5, .55); [latido(d4 + .15 + .70 * k, .55 + .05 * k) for k in range(int((e2 - d4) / .70))]; nota(STR, 61, d4 + .2, e1 - d4, .12, at=1.4); fx(PF + "m:cloth-slide-out-1898", e1 + .05, .34, .6, tono=.7); nota(CB, 25, e1, e2 - e1 + .2, .44, at=.3); acorde(TR, [49, 50, 56], e1 + .1, e2 - e1 - .15, .28, at=1.4)
golpeS(e2 + .30, 1.2); nota(PI_, 37, e2 + .30, 2.0, .5); acorde(STR, [46, 53, 58, 61], e2 + .3, e4 - e2 - .3, .24, at=.4); nota(CB, 24, e4, e5 - e4, .52, at=.3); acorde(TR, [49, 50, 55, 61], e4 + .1, e5 - e4 - .15, .32, at=1.4); viento(e4, e5, .22); latido(FE(11) + .25, .9); latido(FE(11) + .75, .8)
# ═ 12 · La cena ═
h1 = w(12, "sirvio"); h2 = w(12, "puso"); h3 = w(12, "se"); h4 = w(12, "y"); h5 = E_(13); cu = [h2 + .02, h2 + .22, h2 + .42, h2 + .72]
cama(noche, e5, h1, .20, lp=3600); pasos(e5 + .05, h1, .37, .30, .9, 1300); cama(casaD, h1, h5, .14, lp=2200); cuarto(h1, h5, .35); loza(h1 + .7, .26); [(loza(t_, .32, 1.0 + .05 * i), fx(IM + "cc0_impact-wood-light", t_, .26, .1, tono=1.2, lp=2600), nota(PZ, m, t_, .4, .42)) for i, (t_, m) in enumerate(zip(cu, (62, 65, 69, 73)))]
nota(STR, 62, h3, h4 - h3 + .2, .13, at=.5); mel(PI_, h3 + .1, [(0, 69, .6), (.6, 68, 1.4)], .24); [fx("ticks_typing/cc0_clock-tick", h3 + .1 + .5 * k, .22, .2, tono=.8 if k % 2 else .9) for k in range(8)]; mi = w(12, "miro") + .10; golpeS(mi, 1.0); nota(CB, 24, mi, h5 - mi, .46, at=.1); acorde(TR, [49, 50, 56, 61], mi + .1, h5 - mi - .15, .30, at=.6)
# ═ 13 · Que alguien se muriera antes ═
g1 = w(13, "que"); g2 = w(13, "muriera") + .30; g3 = E_(14)
cama(noche, h5, g1, .20, lp=3000); nota(CE, 38, h5, g1 - h5, .26, at=.4); latido(h5 + .4, .6); latido(h5 + 1.1, .6); campana(g1 + .02, .34, 50, 2.4); viento(g1, g2, .22); acorde(CH, [50, 57, 62], g1, g2 - g1, .20, at=.3); golpeS(g2 + .45, .7); fx(PF + "m:cloth-slide-out-1898", g2 + .1, .34, .6, tono=.7); nota(CB, 37, g2, g3 - g2, .40, at=.3)
# ═ 14-15 · La almohada ═
i0 = w(14, "noventa"); i1 = w(14, "entre"); i2 = w(14, "a", 1); i3 = w(14, "con"); j0 = E_(15); j1 = w(15, "manos"); j2 = w(15, "solo"); j3 = w(15, "y"); j4 = S(16) - .55; j5 = w(16, "tu")
cama(noche, g3, j4, .16, lp=2600); cuarto(g3, j4 + .5, .4); T_ = g3 + .2; k = 0
while T_ < j4 - .1: fx("ticks_typing/cc0_clock-tick", T_, .20 if T_ < i2 or i3 < T_ < j2 else .55, .25, tono=.62 if k % 2 else .70, lp=5200, r=.3); T_ += .5; k += 1
[aliento(t_, .14, 1.5, 1.05) for t_ in (g3 + .3, i0 + .2)]; fx(PF + "haz_Door_Squeak_Reverb", i1 + .05, .42, 1.2, tono=.6, lp=2400); pasos(i1 + .6, i2, .42, .22, .8, 900, .3); [fx(IM + "m:wood-hard-hit-2182", i2 + .12 + .55 * k, .20, .8, tono=.45, lp=900) for k in range(3)]; nota(CB, 26, i1, i3 - i1, .38, at=.8); acorde(TR, [50, 51, 57], i3, j0 - i3, .24, at=.8); nota(CB, 25, i3, j2 - i3, .44, at=.4)
[latido(j0 + .10 + .50 * k, .7) for k in range(int((j2 - j0) / .5))]; [aliento(t_, .34, 1.7, 1.0) for t_ in (j3 + .1, j3 + 1.7)]; fx("risers/mi_reverse_sweep.mp3", j4 - .75, .40, .85, sal=.02, lp=3000); acorde(TR, [49, 50, 56], j3, j4 - j3, .30, at=2.0)
# ═ 16-18 · Llegas tarde ═
k0 = E_(17); k1 = E_(18); ta = w(18, "tampoco"); l0 = E_(19)
susto(j4 + .30, .42); cuarto(j4 + .5, l0, .45); golpeS(j5 + .05, .7); latido(j5 + .5, .8); latido(j5 + .9, .7); nota(CB, 37, k0, k1 - k0, .40, at=.2); nota(STR, 61, k0, k1 - k0, .16, at=.6); fx(WH + "m:slow-sweeping-swoosh-163", k1 - .12, .18, .7, lp=2600); mel(PI_, k1 + .1, [(0, 62, .8), (.8, 65, .8), (1.6, 64, 1.2)], .26); acorde(STR, [46, 53, 58], k1, ta - k1, .18, at=.5); nota(CE, 45, ta, l0 - ta, .26, at=.4)
# ═ 19 · El cuaderno ═
l1 = w(19, "en"); l2 = w(19, "a"); l3 = w(19, "el"); su = w(19, "suyo"); m_ = E_(20)
fx(IM + "cc0_dry-thud", l0 + .42, .7, .4, tono=.6, lp=700); fx(PF + "m:cloth-slide-out-1898", l0 + .40, .30, .4, tono=.6); cama(FUE, l1, m_, .06, lp=2600); nota(CE, 38, l1, l2 - l1, .26, at=.4); tic(l1, l3, .24, .20, (50, 53, 49, 53)); nota(STR, 61, l2, l3 - l2, .14, at=.8); fx(PF + "m:paper-slide-1530", l3 + .15, .55, 1.0, tono=.9); golpeS(su + .04, 1.0); mel(CEL, su + .06, [(0, 74, .2), (.12, 73, .2), (.24, 69, .9)], .24); fx(PF + "cc0_page-turn", su + .02, .3, .3)
# ═ 20 · El secretario ═
m0 = w(20, "cada"); m1 = w(20, "yo"); m2 = w(20, "antes"); n_ = E_(21)
cama(casa, m_, m0, .12, lp=2000); mel(CL_, m_ + .2, [(0, 57, .6), (.6, 62, .6), (1.2, 60, 1.2)], .20); nota(CE, 45, m_, m0 - m_, .20, at=.6); viento(m0, n_, .30); [rasca(m0 + .3 + .42 * k, m0 + .55 + .42 * k, .10) for k in range(int((n_ - m0 - .4) / .42))]; anda(m0 + .2, m1, .60); nota(CB, 25, m0, m1 - m0 + .4, .48, at=.4); acorde(TR, [49, 50, 56], m0 + .4, n_ - m0 - .5, .30, at=2.2); truena(m0 + 1.0, m1, .13, .4); aliento(m2, .40, 1.5, .64); [latido(m2 + .1 + .46 * k, .8) for k in range(4)]
# ═ 21-22 · Casa nueve ═
n0 = w(21, "y"); o0 = E_(22); n1 = w(22, "mi"); n2 = w(22, "no"); n3 = w(22, "daniel"); n4 = w(22, "siete"); n5 = w(22, "abrio"); q0 = E_(23)
cama(casa, n_, o0, .12, lp=2000); [fx(PF + "cc0_page-turn", n_ + .1 + .22 * k, .26, .3, tono=1.0 + .06 * k) for k in range(5)]; fx(PF + "m:paper-slide-1530", n0 + .2, .30, .6); nota(CE, 38, n_, o0 - n_, .22, at=.5)
cuarto(o0, q0, .5); nota(CB, 37, o0, n1 - o0, .36, at=.2); nota(PI_, 50, o0 + .1, 1.2, .34); latido(n1 + .1, .7); latido(n1 + .5, .6); nota(PI_, 49, n2 + .05, 1.4, .34); fx(PF + "m:paper-slide-1530", n2, .12, .5); mel(MB, n3 + .02, [(0, 74, .22), (.22, 78, .22), (.44, 81, .5)], .34); cama(PAJ, n3, n4, .20, f=.05); desaparece(n4 + .55, .5); nota(CB, 25, n5, q0 - n5, .46, at=.3); acorde(TR, [49, 50, 56], n5, q0 - n5, .30, at=1.0)
# ═ 23-25 · Fui yo ═
o1 = w(23, "tres"); o2 = w(23, "veces"); o3 = E_(24, .75); ma = w(24, "mateo"); o4 = E_(25, .75); fu = w(25, "fui") - .25; o5 = E_(26)
for k_, t_ in enumerate((q0, o1, o2)): latido(t_ + .04, .8 + .1 * k_); golpe(t_ + .02, .12 + .05 * k_, 1600); nota(STR, 61 + k_, t_, (o3 - t_), .12, at=.1)
fx("risers/mi_reverse_sweep.mp3", o3 - .80, .42, .85, sal=.02, lp=4200); cuarto(o3, o4, .5); nota(CB, 24, S(24), ma - S(24) + .2, .40, at=.4); fx(PF + "cc0_page-turn", ma - .18, .55, .5, tono=.8); fx(PF + "m:paper-slide-1530", ma - .14, .30, .5, tono=1.1); golpeS(ma + .04, .5); susto(FE(24) + .06, 1.05); motivo(ma + .10, .30, .30, "tubular_bells", 0, 1.4)
viento(o4, o5, .36); golpeS(o4 + .02, .8); fx(PF + "haz_Door_Squeak_Reverb", o4, .30, .8, tono=.6, lp=2400); aliento(o4 + .15, .50, 1.4, .60); truena(fu, o5 - .1, .10, .5); nota(CB, 23, o4, o5 - o4 + .1, .56, at=.1); acorde(TR, [49, 50, 55, 61], o4, o5 - o4 - .05, .34, at=.6); [latido(fu + .3 + .45 * k, .9) for k in range(4)]
# ═ 26-27 · Ella ya lo sabía ═
p1 = w(26, "ayer"); r0 = E_(27); r0b = w(27, "quien"); r1_ = E_(28)
cuarto(o5, r0, .4); fx(PF + "cc0_page-turn", o5 + .2, .24, .4, tono=.8); mel(PI_, o5 + .15, [(0, 62, .9), (.9, 61, .9), (1.8, 57, 1.4)], .28); acorde(STR, [46, 53, 58], o5, p1 - o5, .20, at=.6); golpeS(p1 + .05, .8); nota(CB, 36, p1, r0 - p1, .36, at=.3)
fx(WH + "m:ghostly-whoosh-passing-2623", r0 - .25, .40, 1.0, tono=.8, lp=3000); golpe(r0 + .02, .22, 1400); golpe(r0b + .02, .26, 1400); acorde(TR, [49, 50, 56, 61], r0, r1_ - r0, .34, at=.8); nota(CB, 24, r0, r1_ - r0, .48, at=.2)
# ═ 28 · Corre ═
r1 = w(28, "el"); r2 = w(28, "se"); r3 = w(28, "esta"); r4 = E_(29)
cama(noche, r1_, r4, .16, lp=4200); viento(r1_, r4, .26); pasos(r1_ + .02, r1, .17, .55, .9, 1700); fx(PF + "haz_Door_Lock_2", r1 + .3, .30, .4, lp=4600); fx(PF + "haz_Door_Squeak_Reverb", r1 + .4, .36, .8, tono=.8, lp=3000); golpe(r1 + .02, .18, 1400); aliento(r1 + .2, .34, 1.0, .64); pasos(r2 + .02, r4, .17, .55, .9, 1700); tic(r1_, r4, .125, .36, (38, 38, 50, 38, 53, 38, 50, 45)); nota(CB, 26, r1_, r4 - r1_, .44, at=.2); acorde(TR, [50, 53, 57], r3, r4 - r3, .26, at=1.0); [aliento(t_, .16, .5, 1.6) for t_ in (r2 + .2, r2 + .75, r3 + .4, r3 + .95)]
# ═ 29 · Dos llantos y unos pasos ═
x1 = w(29, "y"); x2 = w(29, "y", 1); pa = w(29, "pasos") - .1; s0 = E_(30); L1 = w(29, "llorar") - .1; L2 = w(29, "otro") - .05
def llanto(t, g=.3, tono=1.0):                                            # llanto corto de recién nacido, hecho a mano
    import numpy as np
    d = .55; n = np.arange(int(d * 44100)) / 44100; f0 = tono * (430 + 160 * np.sin(np.pi * n / d) + 14 * np.sin(2 * np.pi * 7 * n)); fa = 2 * np.pi * np.cumsum(f0) / 44100; s = sum(np.sin(fa * k) * a for k, a in ((1, .5), (2, .9), (3, .8), (4, .35), (5, .30), (6, .12))) * np.sin(np.pi * n / d) ** .6 * (1 + .25 * np.sin(2 * np.pi * 31 * n)); fx(s * .22, t, g, d, ini=0, lp=3600, r=.5)
viento(r4, s0, .24); cama(noche, r4, s0, .14, lp=3600); [llanto(L1 + .66 * k, .55 - .06 * k) for k in range(3)]; nota(CB, 37, L1 - .1, x1 - L1, .34, at=.3); [llanto(L2 + .62 * k, .55 - .06 * k, 1.16) for k in range(3)]; golpeS(L2 - .05, .7); nota(CE, 38, x1, x2 - x1, .28, at=.3)
anda(x2 - .1, s0, .95, .60); truena(x2, s0, .16, .40); nota(CB, 24, x2, s0 - x2, .54, at=.4); acorde(TR, [49, 50, 56, 61], x2 + .2, s0 - x2 - .25, .36, at=2.2); aliento(pa + .3, .55, 1.4, .60); [latido(x2 + .2 + .48 * k, .8) for k in range(int((s0 - x2) / .48))]
# ═ 30-31 · Tocaron tres veces ═
t0 = w(30, "cerre"); t2 = w(30, "tocaron"); kn = [w(30, "tres") - .02 + .28 * k for k in range(3)]; v0 = E_(31); u1 = w(31, "pero"); u2 = E_(32, .9)
pasos(s0, t0 - .05, .16, .6, .9, 1700); puertazo(t0 + .10, 1.15); fx(PF + "haz_Door_Lock_2", t0 + .3, .36, .4); cuarto(t0 + .2, u2, .5); [aliento(t0 + .35 + .42 * k, .18, .4, 1.6) for k in range(3)]; tres(kn, 1.35, .45); [sub(t_, .6) for t_ in kn]
nota(CB, 25, v0, u1 - v0, .40, at=.4); nota(STR, 61, v0, u1 - v0, .14, at=.8); golpeS(u1 + .20, .9); fx(PF + "haz_Door_Lock_2", u1 + .1, .20, .3, lp=3600); acorde(TR, [50, 53, 58], u1 + .2, u2 - u1 - .2, .26, at=1.0); latido(u1 + .8, .8); latido(u1 + 1.3, .8)
# ═ 32-33 · ¿Quiénes viven aquí? ═
y0 = E_(33); y1 = w(33, "julia") - .05; y2 = E_(34)
fx(PF + "haz_Door_Squeak_Reverb", u2, .55, 1.0, tono=.55, lp=2600); viento(u2, y0, .36); truena(u2 + .3, S(32), .07, .5); nota(CB, 24, u2, y0 - u2, .56, at=.3); aliento(u2 + .5, .45, 1.2, .66); truena(FE(32) + .05, y0 - .05, .06, .5)
cuarto(y0, y2, .4); [nota(PI_, m, t_ + .02, 1.2, .34) for m, t_ in ((62, S(33)), (65, w(33, "julia")), (69, w(33, "andres")))]; [nota(MB, m, t_ + .05, .9, .26) for m, t_ in ((74, S(33)), (77, w(33, "julia")), (81, w(33, "andres")))]; [rasca(t_ + .55, t_ + .74, .26) for t_ in (S(33), w(33, "julia"), w(33, "andres"))]; nota(CE, 38, y0, y2 - y0, .22, at=.6)
# ═ 34-36 · Se quedó callada ═
z0 = E_(35); z1 = w(35, "abrio"); z2 = E_(36, .55); z3 = E_(37, .75); ca = w(36, "callada")
cama(noche, y2, z0, .10, lp=2400); mel(MB, y2 + .1, [(0, 69, .6), (.55, 74, .6), (1.1, 77, .9), (1.9, 76, .8)], .28); acorde(STR, [50, 57, 62], y2, z0 - y2, .16, at=.6)
cuarto(z0, z3, .5); nota(CB, 25, z0, z1 - z0, .42, at=.4); aliento(z0 + .3, .34, 1.2, .62); [latido(z0 + .1 + .62 * k, .75) for k in range(int((ca - z0) / .62))]; acorde(TR, [49, 50, 56], z1, z2 - z1 + .4, .30, at=1.4); fx("risers/mi_reverse_sweep.mp3", ca - .35, .34, .85, sal=.02, lp=3000)
# ═ 37 · ¿Y yo? ═
gg = FE(37) + .10
aliento(z3 + .1, .40, 1.4, .60); truena(z3 + .1, S(37) - .1, .12, .36); nota(CB, 24, z3, gg - z3, .50, at=.5); acorde(TR, [49, 50, 55], gg - .1, 1.5, .24, at=.8)
[(fx(IM + "cc0_dry-thud", gg + .80 + .05 * k, .7, .3, tono=.7, lp=1200), hueso(gg + .78 + .06 * k, .8, .8)) for k in range(4)]; sub(gg + .85, 1.0); golpeS(gg + .84, .9); truena(gg + 1.35, gg + 2.2, .05, .75); acorde(CH, [48, 49, 54, 55, 60, 61], gg + 1.35, .95, .46, at=.6); cama(SUS, gg + 1.2, gg + 2.35, .55, lp=5200, f=.2)
fx("risers/mi_reverse_sweep.mp3", gg + 1.62, .60, .85, sal=.02, lp=4200); fx(WH + "m:cinematic-wind-swoosh-1471", gg + 2.25, .8, .5, lp=4200); susto(gg + 2.46, 1.1); fx(IM + "m:scary-slam-3130", gg + 2.46, .7, .6, lp=2200)
mezclar("trece_2_p1.m4a", silencios=((FE(9) + .15, S(10) - .02, .4), (j4 - .02, j4 + .27, .06), (ma - .36, ma - .20, .2), (ca + .75, z3 + .1, .12), (gg + .35, gg + .74, .25)), corte=END - .02, musica=-4.5)
