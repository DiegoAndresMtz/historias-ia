"""Sonido de «Tengo un solo seguidor», parte 3 (final). Uso: python3 stories/seguidor_3/sonido.py"""
import sys, os; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "../../engine"))
from sonido_seguidor import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q) - .07; F = lambda i: [l for l in E.L if l["scene"] == f"l{i:02d}"][0]["end"]
def ca(a, b, g=.14): cama(dia_, a, b, g, lp=5200)
def noche_(a, b, g=.13): cama(noche, a, b, g, lp=3000)
def casa_(a, b, g=.10): cuarto(a, b, .3); cama(casaD, a, b, g, lp=2400)
def murm(a, b, g): cama(SUS, a, b, g, lp=5200, hp=300, f=.12)
def cuerpo(t, g=.6): fx(IM + "m:body-impact-falling-into-the-sand-2498", t, g, .8, lp=3200); fx(IM + "cc0_dry-thud", t, g, .25, tono=.55, lp=500)
def amor(t, q=.5, v=.24, n=8, inst=CEL, tr=0): mel(inst, t, [(a * q, m + tr, d * q * 1.15) for a, m, d in [(0, 69, 1), (1, 74, 1), (2, 77, 1.5), (3.5, 76, .5), (4, 74, 1), (5, 72, 1), (6, 70, 1), (7, 69, 2)][:n]], v)
def nombre(t, g=1.0, k=0): sub(t, 1.1 * g); fx(IM + "m:deep-dark-horror-drum-557", t, .6 * g, 1.3, lp=1000, r=.5); fx(WH + "m:cinematic-wind-swoosh-1471", t, .5 * g, 1.1, lp=4800, r=.5); hilo(t + .05, .7, .40 * g); nota(TI, 36 + k, t, 1.2, .8 * g)
# ═ 0 · Cuarenta millones en una mano ═
a1 = w(0, "cuarenta") - .18; a2 = w(0, "y") - .01; b0 = S(1) - .06; b1 = w(1, "yo") - .01; b2 = w(1, "sin") - .03; c0 = S(2) - .04; sl = b0 + .38
sub(0, 1.0); viento(0, c0, .22); acorde(BR, [37, 49, 56], 0, 1.3, .34, at=.05); nota(CB, 25, 0, a2, .48, at=.2); acorde(CH, [50, 57, 63], 0, a2, .26, at=.6); hilo(a1, 1.1, .44); flota(a1, a2, .07); [latido(a2 + .1 + .62 * k, .8) for k in range(3)]; acorde(TR, [49, 50, 56], a2, b0 - a2, .32, at=.5); uno(.10, .30)
fx("risers/mi_reverse_sweep.mp3", max(0, sl - .85), .34, .85, sal=.02); fx(WH + "m:landing-jet-flying-whoosh-1576", sl, .8, 1.3); derrumbe(sl, .55); sub(sl, 1.1); acorde(BR, [38, 50, 57, 62], sl, 1.1, .36, at=.03); metalG(sl + 1.10, .35, .5)
nota(CE, 38, b1, c0 - b1, .36, at=.3); mel(HN, b1 + .2, [(0, 62, .5), (.5, 61, .5), (1.0, 57, 1.1)], .26); cuerpo(w(1, "pie") + .22, .7); nota(CB, 26, b2, c0 - b2, .32, at=.4)
# ═ 2-3 · Las pantallas · La mamá de Lía ═
c1 = w(2, "pantallas") - .13; d0 = S(3) - .30; d1 = w(3, "y") - .03; d2 = w(3, "el") - .03; d3 = w(3, "cuarenta") - .03; d4 = w(3, "mi", 1) - .05; e0 = S(4) - .55; cn = w(3, "paro") + .19; cm = w(3, "canso") + .17
fx("glitch/x" if False else "reverses_rewinds/m:sci-fi-rewind-woosh-1094", c0 - .05, .30, .6); [fx("clicks/m:on-or-off-light-switch-tap-2585", c0 + .05 + .10 * k, .30, .1, tono=1.2 - .1 * k) for k in range(3)]; noche_(c0, d0, .10); cama(AMB + "m:big-crowd-talking-loop-364", c0, d0, .20, lp=3600); nota(CB, 25, c0, d0 - c0, .40, at=.2); acorde(TR, [49, 56, 62], c0 + .2, d0 - c0, .26, at=.6)
viento(d0, d1, .20); mel(MB, d0 + .15, [(0, 74, .5), (.5, 77, .5), (1.0, 76, .7)], .28); nota(CE, 38, d0, d1 - d0, .30, at=.3)
cama(AMB + "m:cinematic-room-tone-loop-3199", d1, d2, .28, lp=2600); hilo(w(3, "vendio") + .02, .7, .36); [fx(SD + "m:money-bag-drop-1989", w(3, "meses") - .02, .40, .5, tono=1.25)]; mel(VIB, d1 + .05, [(0, 50, .6), (.6, 53, .6), (1.2, 57, .6), (1.8, 52, .8)], .28); cajita(d1 + .1, .20, .42, 6)
cama(IM + "m:gearbox-working-2046", d2, cn, .45, lp=1600, f=.05); fx(IM + "m:warfare-horn-2289", d2 + .02, .34, .7, tono=1.5); metalG(cn, .9, .8); sub(cn, 1.1); fx(IM + "m:metallic-sword-scrape-2799", cn + .05, .5, 1.1, tono=.7, r=.4); fanfarria(cn + .05, .14, .26, 4, False, 3)
ca(d3, d4, .10); ct = w(3, "cansaron") + .02; fx("pops/synth__bloop_down", ct, .30, .7, tono=.7); fx(WH + "m:ghostly-whoosh-passing-2623", ct - .05, .22, 1.4, tono=.8, lp=2600); acorde(TR, [57, 60, 64], d3, ct - d3, .20, at=.2); acorde(TR, [54, 57, 61], ct, d4 - ct, .24, at=.1); [hilo(ct + .1 * k, .5, .12) for k in range(3)]
cuarto(d4, e0, .35); [nota(VIB, 81, d4 + .1 + .62 * k, .12, .16) for k in range(int((cm - d4) / .62) + 1)]; nota(VIB, 69, cm + .1, 1.2, .20); cajita(d4 + .1, .32, .60, 4); acorde(STR, [46, 53, 58, 62], d4, e0 - d4 + .3, .26, at=.8); cero(cm + .2, .24)
# ═ 4 · Como una vela ═
e1 = w(4, "tres") - .03; e2 = w(4, "lia") - .03; f0 = S(5) - .16; f1 = w(5, "todos") - .03; g0 = S(6) - .18; g1 = S(7) - .06; pl = w(4, "palmada") + .15; ap = w(4, "como") + .12
viento(e0, g0, .20); pasos(e0, e1, .51, .40, 1.3, 3600); mel(VIB, e0, [(0, 49, .5), (.5, 56, .5), (1.0, 50, .5), (1.5, 56, .5), (2.0, 49, .6)], .34); nota(CB, 25, e0, e2 - e0, .44, at=.3); acorde(BR, [49, 56, 61], e1, 1.4, .32, at=.1); murm(e0, e2, .34); cifra(e1 + .15, .36, 2)
fx("risers/mi_reverse_sweep.mp3", pl - .85, .42, .85, sal=.02); fx(IM + "m:short-slap-or-clap-2167", pl, .9, .5, r=.5); sub(pl, 1.4); fx(WH + "m:cinematic-wind-swoosh-1471", pl, .7, 1.2); nota(TI, 36, pl, 1.2, .9); metalG(pl, .4, 1.0)
apaga(ap, .7); cero(ap + .05, .40); nota(CH, 62, ap, f0 - ap, .24, at=.3); cuerpo(ap + .87, .7); fx(WH + "m:ghostly-whoosh-passing-2623", ap, .24, 1.3, tono=.9, lp=2600)
# ═ 5-6 · Tenía razón ═
acorde(TR, [50, 57, 62], f0, g0 - f0, .26, at=.8); nota(CE, 38, f0, f1 - f0, .40, at=.3); mel(MB, f1, [(0, 74, .5), (.5, 77, .5), (1.0, 81, .8)], .28); golpeS(f0 + .1, .5); noche_(g0, g1, .12); mel(PI_, g0 + .1, [(0, 69, .6), (.6, 65, .6), (1.2, 62, .9)], .30); nota(CB, 26, g0, g1 - g0, .36, at=.5)
# ═ 7-9 · El sótano y la carrera ═
g2 = w(7, "cada") - .03; g3 = w(7, "se", 1) - .05; h0 = S(8) - .22; h1 = S(9) - .10; h2 = w(9, "con") - .05; i0 = S(10) - .04
cuarto(g1, h1, .4); pasos(g1, g1 + 1.0, .15, .34, 1.0, 2200); [fx(WH + "m:ghostly-whoosh-passing-2623", g1 + .5 + .75 * k, .11, .5, tono=1.5, hp=900, lp=5200) for k in range(3)]; cajita(g1 + .3, .26, .48, 5); nota(CE, 38, g1, g2 - g1, .30, at=.5)
viento(g2, g3, .22); hilo(g2 + .05, 1.2, .46); nota(CB, 25, g2, h0 - g2, .48, at=.3); acorde(BR, [50, 56, 62], w(7, "usaba"), .9, .28, at=.1); hilo(g3, 1.1, .40); [latido(g3 + .1 + .40 * k, .8) for k in range(3)]; acorde(TR, [49, 50, 56, 61], g3, h0 - g3, .32, at=.4)
mel(MB, h0 + .15, [(0, 74, .6), (.6, 73, 1.0)], .28); [latido(h0 + .2 + .9 * k, .7) for k in range(2)]; fx("risers/mi_riser_flashback_short.mp3", h1 - .9, .34, .9, sal=.02)
pasos(h1, i0, .215, .46, 1.0, 2400); noche_(h1, i0, .12); [(nota(TAI, 38, h1 + .215 * k, .3, .46), nota(CB, 38 if k % 4 < 2 else 36, h1 + .215 * k, .2, .42)) for k in range(int((i0 - h1) / .215))]; tic(h1, i0, .1075, .26, (50, 57, 50, 58)); acorde(BR, [50, 57, 62], h1, 1.2, .26, at=.2); acorde(BR, [46, 53, 58], h2, 1.0, .26, at=.2); uno(h2 + .25, .40); nota(GLK, 84, h2 + .37, 1.0, .30)
# ═ 10-13 · ¿Desde cuándo tienes dos? ═
i1 = w(10, "no") - .03; j0 = S(11) - .20; k0 = S(12) - .24; k1 = w(12, "dos") - .05; l0 = S(13) - .02; l1 = w(13, "y") + .01; l2 = w(13, "en") - .01; l3 = w(13, "yo") - .01; m0 = S(14) - .05
noche_(i0, l0, .12); cama(AMB + "m:big-crowd-talking-loop-364", i0, j0, .10, lp=2400); nota(CE, 38, i0, i1 - i0, .30, at=.5); mel(CL_, i0 + .2, [(0, 60, .4), (.5, 58, .4), (1.0, 53, .7)], .24); nota(CB, 26, i1, j0 - i1, .34, at=.6); acorde(TR, [50, 57, 58], i1 + .3, k0 - i1 - .2, .24, at=1.0); [fx("ticks_typing/cc0_clock-tick", i1 + .3 + .5 * k, .14, .2) for k in range(6)]
pasos(k0, k0 + .7, .3, .22, 1.1, 2600); fx(PF + "m:a-couple-of-glasses-clink-154", k0 + .75, .18, .4, tono=1.6); fx("risers/mi_reverse_sweep.mp3", k1 - .75, .36, .8, sal=.02); uno(k1 + .07, .66); nota(GLK, 84, k1 + .07, 1.6, .60); sub(k1 + .07, 1.1); golpeS(k1 + .07, .7); acorde(CH, [50, 57, 62], k1 + .1, l0 - k1, .30, at=.2)
recuerdo(l0, .20); cajita(l0 + .05, .28, .32, 4); hilo(l0 + .05, .8, .30); nota(CE, 45, l1, l2 - l1, .30, at=.2); latido(l1 + .1, .9); recuerdo(l2, .20); amor(l2 + .05, .55, .30, 8); acorde(STR, [53, 57, 60, 65], l2, l3 - l2 + .1, .28, at=.4); acorde(STR, [46, 58, 62, 65], l3, m0 - l3, .30, at=.3); hilo(l3 + .25, 1.0, .40); nota(CB, 38, l3, m0 - l3, .2, at=.5)
# ═ 14-16 · Sesenta pisos ═
m1 = w(14, "lia") - .03; m2 = w(14, "y") - .01; n0 = S(15) - .18; n1 = w(15, "hazlo") - .13; o0 = S(16) - .22; p0 = S(17) - .26
pasos(m0, m1, .11, .34, 1.1, 2600); mel("marimba", m0, [(.105 * k, 50 + [0, 3, 7, 12][k % 4] + 3 * (k // 4), .12) for k in range(16)], .30); mel(PZ, m0, [(.21 * k, 38 + 3 * (k // 2), .2) for k in range(8)], .40); uno(m1 - .25, .36); nota(GLK, 84, m1 - .17, .8, .26)
viento(m1, z0 if False else S(24) - .04, .22); nota(CB, 25, m1, n0 - m1, .46, at=.3); acorde(TR, [49, 50, 56], m1, m2 - m1 + .2, .28, at=.8); mel(HN, m2, [(0, 62, .5), (.5, 60, .5), (1.0, 57, .8)], .28); solo(n0 + .1, .55, .24, MB, 4, 3); nota(CE, 38, n0, n1 - n0, .30, at=.4)
fx("risers/haz_Dark_Cinematic_Riser_1", n1, .44, max(.5, p0 - n1), sal=.03); hilo(n1 + .3, 1.0, .40); [latido(n1 + .2 + .6 * k, .9) for k in range(int((p0 - n1) / .6))]; acorde(TR, [50, 51, 57, 62], n1 + .2, p0 - n1 - .1, .36, at=1.2); pasos(o0, o0 + .8, .2, .30, 1.0, 2400); uno(o0 + .2, .26)
# ═ 17-23 · Nombre contra nombre ═
q0 = S(18) - .10; q1 = w(18, "me") - .01; r0 = S(19) - .28; r1 = S(20) - .25; x0 = S(21) - .10; x1 = S(22) - .20; x2 = S(23) - .28; y0 = S(24) - .04; kd = w(18, "doblaron") + .48
nombre(S(17) + .05, .8); x_ = soplo(1.1, 300, 3200, 9, .1); fx(x_, q0, .30, 1.1, ini=0, r=.5); cuerpo(kd, .7); nota(CH, 62, q0, r0 - q0, .26, at=.5); amor(q1, .55, .24, 4, MB); nota(CE, 46, q1, r0 - q1, .28, at=.4); uno(w(18, "entendio") + .15, .40); nota(GLK, 84, w(18, "entendio") + .27, 1.0, .34)
nombre(S(19) + .05, .8, 1); acorde(TR, [50, 56, 62], r0 + .5, x0 - r0 - .4, .30, at=.5); cuerpo(r1 + .45, .7); x_ = soplo(.9, 300, 3200, 11, .1); fx(x_, r1, .28, .9, ini=0, r=.5)
nombre(S(21) + .05, 1.0, 0); nombre(S(22) + .05, 1.05, 2); nombre(S(23) + .05, 1.15, 3); [(nota(TAI, 38, x0 + .24 * k, .3, .40 + .012 * k), nota(CB, 38 if k % 4 < 2 else 37, x0 + .24 * k, .22, .42)) for k in range(int((y0 - x0) / .24))]
# ═ 24 · Se desplomaban cien personas ═
y1 = w(24, "y") - .01; y2 = w(24, "se") - .03; z0 = S(25) - .12; co = w(24, "desplomaban") + .02
[(nota(TAI, 38, y0 + .22 * k, .3, .46), nota(CB, 38 if k % 4 < 2 else 37, y0 + .22 * k, .2, .46)) for k in range(int((co - y0) / .22))]; tic(y0, co, .11, .28, (50, 57, 50, 58)); [hilo(y0 + .1 + .35 * k, .4, .24) for k in range(5)]; acorde(BR, [50, 53, 57], y0, 1.2, .28, at=.1); acorde(BR, [49, 52, 57], y0 + 1.2, y1 - y0 - 1.0, .30, at=.1); noche_(y1, z0, .10)
[(fx(IM + "m:body-impact-falling-into-the-sand-2498", y1 + .75 + .62 * k, .50, .8, lp=2600), fx(IM + "cc0_dry-thud", y1 + .80 + .62 * k, .5, .2, tono=.6, lp=900), fx(IM + "cc0_dry-thud", y1 + .87 + .62 * k, .4, .2, tono=.7, lp=900)) for k in range(4)]; [cuerpo(co + .42 + .13 * k, .46) for k in range(6)]; grito(y1 + .5, .12, 2.0); cero(co + .5, .34); acorde(TR, [49, 50, 56, 61], y1, z0 - y1, .36, at=1.4)
# ═ 25-27 · Me seguiste de verdad ═
z1 = S(26) - .22; z2 = S(27) - .10; A0 = S(28) - .08; cr = w(27, "partio") + .09
viento(z0, END if False else S(32) - .06, .20); amor(z0 + .1, .58, .32, 7); acorde(STR, [53, 57, 60, 65], z0, z1 - z0 + .1, .30, at=.3); acorde(STR, [50, 57, 62, 65], z1, z2 - z1, .30, at=.3); nota(CB, 38, z0, z2 - z0, .18, at=.6)
gime(z2, cr, .6); metalG(z2 + .3, .5, .8); derrumbe(cr, 1.0); metalG(cr, .9, .42); sub(cr, 1.4); nota(TI, 36, cr, 1.4, .9); grito(cr, .20, .9); acorde(BR, [37, 49, 56], cr, .9, .40, at=.02)
# ═ 28-31 · Uno en cada mano ═
A1 = w(28, "agarre") - .03; A2 = w(28, "y") - .01; B0 = S(29) - .08; C0 = S(30) - .10; C1 = w(30, "mientras") - .03; C2 = w(30, "puede") - .03; D0 = S(31) - .08; E0 = S(32) - .06; cB = w(28, "bruno") + .09; cL = w(28, "otra") + .05
pasos(A0, A1, .15, .44, 1.0, 2400); hilo(A0, .8, .40); fx(WH + "m:deep-air-woosh-2604", A1 - .15, .6, .6); [(fx(IM + "m:short-slap-or-clap-2167", t, .6, .3, tono=.8), fx(IM + "cc0_dry-thud", t, .7, .2, tono=.7), sub(t, .9), tela(t + .03, .35, .9), nota(TI, 38, t, .8, .6)) for t in (cB, cL)]; [nota(TAI, 38, A0 + .22 * k, .3, .42) for k in range(int((B0 - A0) / .22))]
acorde(BR, [50, 57, 62, 65], B0, 1.4, .36, at=.1); acorde(BR, [46, 53, 58, 65], B0 + 1.4, C0 - B0 - 1.3, .36, at=.1); mel(HN, B0, [(0, 62, .7), (.7, 69, .7), (1.4, 74, 1.4)], .44); gime(B0, D0, .22)
amor(C0 + .1, .62, .30, 4, MB); nota(CE, 50, C0, C1 - C0, .24, at=.5); nota(CB, 25, C1, D0 - C1, .54, at=.8); acorde(TR, [49, 50, 56], C1, D0 - C1, .34, at=2.0); [latido(C1 + .2 + .86 * k, .9) for k in range(int((D0 - C1) / .86))]; golpeS(w(30, "palabra") + .1, .6); acorde(CH, [49, 55, 61], C2, D0 - C2, .28, at=1.0)
ab = w(31, "abri") + .17; tela(ab, .26, 1.3); nota(GLK, 81, ab + .12, 1.4, .30); fx(WH + "m:ghostly-whoosh-passing-2623", ab + .1, .30, 1.4, tono=.8)
# ═ 32-35 · Seis segundos ═
E1 = w(32, "tuvo") - .03; E2 = w(32, "para") - .01; F0 = S(33) - .10; F1 = F(33) + .12; F2 = S(34) - .12; G0 = S(35) - .14; H0 = S(36) - .10; un = F0 + .62
cama(WH + "m:landing-jet-flying-whoosh-1576" if False else viento_, E0, F0, .46, lp=3600); [fx("ticks_typing/cc0_clock-tick", E1 + .1 + .52 * k, .36, .3, tono=.9, r=.3) for k in range(6)]; cajita(E0 + .2, .34, .62, 8); acorde(CH, [57, 62, 65], E0, F0 - E0, .28, at=1.0); nota(CE, 38, E0, F0 - E0, .30, at=1.0); acorde(STR, [46, 53, 58, 62], E2, F0 - E2, .28, at=.6)
fx("pops/synth__bloop_down", un + .03, .40, .6, tono=.7); nota(VIB, 57, un + .03, 1.4, .36); uno(un + .10, .30); oido(F0 + .1, G0, .03); nota(CB, 25, un, G0 - un, .44, at=.5); acorde(TR, [50, 51, 57], F1, G0 - F1, .30, at=.4); fx(IM + "m:body-impact-falling-into-the-sand-2498", un, .55, 1.2, tono=.8, lp=900, r=.5); sub(un, 1.0); fx(IM + "m:metallic-sword-scrape-2799", F1 + .02, .0001, .1); [nota(GLK, 88 - 2 * k, F1 + .20 + d, .5, g) for k, (d, g) in enumerate(((0, .34), (.22, .22), (.36, .14)))]; viento(F1, F2, .16, 700); latido(F1 + .55, .7); golpeS(G0 + .1, .6); acorde(CH, [50, 57, 63], G0, H0 - G0, .30, at=.3)
# ═ 36-37 · Mi número cambió ═
H1 = w(36, "las") - .01; I0 = w(36, "y") - .01; J0 = S(37) - .03; J1 = w(37, "cien") - .03; K0 = S(38) - .04; ate = H1 - .72; cien = w(37, "cien") + .09; mil = w(37, "mil") + .09; mill = w(37, "millon") + .02
fx(WH + "m:landing-jet-flying-whoosh-1576", ate - .7, .5, .8, tono=.8); derrumbe(ate, .7); sub(ate, 1.2); metalG(ate, .4, .5); ca(H0, K0, .10); nota(CE, 38, H0, H1 - H0, .30, at=.4); [flash_(H1 + .32 + .33 * k, .34) for k in range(5)]; publico(H1, I0 + .1, .16); mel(CL_, H1, [(0, 62, .4), (.5, 61, .7)], .22)
publico(I0, K0, .36); cama(canto_, I0, K0, .34, lp=5200); [nota(TI, 41, I0 + .1 + .48 * k, .3, .34) for k in range(5)]; nota(CB, 26, J0, J1 - J0, .40, at=.4); acorde(TR, [50, 57, 62], J0, J1 - J0, .24, at=.6); latido(J0 + .3, .9)
for t, k, tr in ((cien, 1, 0), (mil, 2, 3), (mill, 3, 5)): cifra(t, .5, k); sub(t, .9); hilo(t - .1, .7, .34); fanfarria(t, .13, .26 + .06 * k, 3 if k < 3 else 5, k == 3, tr)
# ═ 38 · Una sola regla ═
K1 = w(38, "se") - .03; K2 = w(38, "dicen") - .03; K3 = w(38, "cuando") - .05; K4 = w(38, "y") - .01; K5 = w(38, "nunca") - .03; L0 = S(39) - .06; ag = w(38, "apaga") + .13
publico(K0, K1, .12, 2000); mel(PI_, K0 + .1, [(0, 69, .6), (.6, 65, .6), (1.2, 62, .7)], .32); ca(K1, K2, .12); pasos(K1, K2, .46, .24, 1.0, 2000); cajita(K1 + .05, .28, .42, 4); acorde(STR, [50, 57, 62], K0, K2 - K0, .22, at=.6)
cuarto(K2, L0, .45); nota(CB, 26, K2, K3 - K2, .34, at=.4); tic(K2 + .1, K3, .22, .20, (38, 41, 38, 45)); solo(K3 + .02, .20, .30, "trumpet", 5, 0); publico(K3, ag, .16, 2200); fx("clicks/m:on-or-off-light-switch-tap-2585", ag, .85, .2); apaga(ag, .5); fx("pops/synth__bloop_down", ag + .02, .24, .6, tono=1.5); sub(ag, .5)
mel(MB, K4 + .1, [(0, 74, .6), (.6, 73, 1.0)], .28); nota(CE, 38, K4, K5 - K4 + .1, .34, at=.4); golpeS(K5 + .05, 1.0); acorde(TR, [49, 50, 57], K5, L0 - K5, .28, at=.05)
# ═ 39-40 · Sesenta millones ═
L1 = w(39, "he") - .03; L2 = w(39, "cada") - .03; L3 = w(39, "en") - .03; L4 = w(39, "nadie") - .03; L5 = w(39, "yo") - .03; M0 = S(40) - .05; M1 = w(40, "hasta") - .05; fr = w(39, "trenes") - .05; P0 = S(41) - .06
fanfarria(L0, .20, .46, 5, True, 0); publico(L0, L1, .36); sub(L0, 1.0); [fx("ticks_typing/cc0_tick-soft", L0 + .05 * k, .18, .05, tono=1 + .03 * k) for k in range(12)]; murm(L0 + .4, L1, .30)
cama(IM + "m:gearbox-working-2046", L1, fr, .45, lp=1600, f=.05); metalG(fr, .9, .8); sub(fr, 1.0); fx(IM + "m:metallic-sword-scrape-2799", fr + .05, .5, .5, tono=.7); suena(L2, L3 - .05, .23, .26, 0); aplauso(L2 + .2, L3, .24); publico(L2, L3, .14); fanfarria(L2 + .1, .15, .22, 4, False, 3)
cuarto(L3, L4, .4); oido(L3, L4, .03); fx(IM + "cc0_dry-thud", L3 + .02, .6, .2, tono=.6, lp=900); cero(L3 + .2, .26); cajita(L3 + .15, .30, .44, 4); nota(CE, 38, L3, L4 - L3, .36, at=.3); noche_(L4, M0, .10); murm(L4, L5, .36); nota(CB, 26, L4, M0 - L4, .40, at=.4); golpeS(L5 + .1, .6)
murm(M0, P0, .56); nota(CE, 38, M0, M1 - M0, .38, at=.3); acorde(TR, [50, 57, 62], M0, M1 - M0, .24, at=.6); mel(MB, M1, [(0, 74, .5), (.5, 73, .7)], .24); noche_(M1, P0, .12); latido(M1 + .3, .8)
# ═ 41-43 · El tuyo ═
P1 = w(41, "y") - .01; Q0 = S(42) - .18; R0 = S(43) - .14; R1 = w(43, "entonces") - .05; no = F(43); UN = END - 1.05
noche_(P0, R0, .10); murm(P0, w(41, "termine"), .30); [fx("ticks_typing/cc0_clock-tick", P0 + .1 + .5 * k, .20, .2) for k in range(int((Q0 - P0) / .5))]; hoja(w(41, "lista"), .30, 1); tacha(w(41, "lista") + .2, .4); nota(CB, 25, P1, R0 - P1, .46, at=1.0); acorde(TR, [49, 55, 62], P1 + .3, Q0 - P1 - .3, .28, at=.8)
golpeS(S(42) + .20, 1.1); acorde(CH, [50, 57, 63], S(42) + .2, R0 - S(42) + .2, .32, at=.3); latido(S(42) + .6, 1.0)
[porrazo(R0 + .1 + .57 * k, .26) for k in range(3)]; solo(R0 + .1, .62, .30, CE, 4, 0); solo(R0 + .1, .62, .16, MB, 4, 0); nota(CB, 26, R0, no - R0 + .2, .44, at=1.0); acorde(TR, [50, 51, 57], R1, no - R1, .28, at=1.6); [latido(R1 + .2 + .62 * k, .8 + .05 * k) for k in range(int((no - R1) / .62))]; fx("risers/haz_Dark_Cinematic_Riser_2", max(0, UN - 2.1), .58, 2.08, sal=.02); hilo(no + .1, .9, .44)
uno(UN + .03, .70); nota(GLK, 84, UN + .03, 1.4, .5); cifra(UN + .03, .5, 3); sub(UN + .03, 1.5); susto(UN + .05, .8); sub(END - .46, 1.2); fx(IM + "m:deep-dark-horror-drum-557", END - .46, .9, .45, lp=1200)
mezclar("seguidor_3_p1.m4a", silencios=((pl - .16, pl - .02, .3), (S(17) - .20, S(17) - .02, .3), (cr - .12, cr - .01, .4), (ab - .05, ab + .10, .2), (S(34) - .30, S(34) - .08, .5), (S(42) + .02, S(42) + .17, .3)), corte=END - .16, musica=-4.0)
