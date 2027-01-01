"""Sonido de «Tengo un solo seguidor», parte 2. Uso: python3 stories/seguidor_2/sonido.py"""
import sys, os; A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(A, "../../engine"))
from sonido_seguidor import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q) - .07; F = lambda i: [l for l in E.L if l["scene"] == f"l{i:02d}"][0]["end"]
def ca(a, b, g=.14): cama(dia_, a, b, g, lp=5200)
def noche_(a, b, g=.13): cama(noche, a, b, g, lp=3000)
def casa_(a, b, g=.10): cuarto(a, b, .3); cama(casaD, a, b, g, lp=2400)
def murm(a, b, g): cama(SUS, a, b, g, lp=5200, hp=300, f=.12)
def cuerpo(t, g=.6): fx(IM + "m:body-impact-falling-into-the-sand-2498", t, g, .8, lp=3200); fx(IM + "cc0_dry-thud", t, g, .25, tono=.55, lp=500); cero(t + .05, .22)
def amor(t, q=.5, v=.24, n=8, inst=CEL, tr=0): mel(inst, t, [(a * q, m + tr, d * q * 1.15) for a, m, d in [(0, 69, 1), (1, 74, 1), (2, 77, 1.5), (3.5, 76, .5), (4, 74, 1), (5, 72, 1), (6, 70, 1), (7, 69, 2)][:n]], v)
# ═ 0 · Le quité toda la fuerza ═
a1 = w(0, "y") - .01; a2 = w(0, "mas"); b0 = S(1) - .14; b1 = w(1, "y") - .23; c0 = S(2) - .08
metalG(0, .6, .55); sub(0, .9); gime(.05, b1, .34); uno(w(0, "un") + .05, .46); fuerza(.10, .35); cama(viento_, 0, b1, .16, lp=1500); acorde(TR, [50, 57, 62], 0, a1, .28, at=.3)
fx("pops/synth__bloop_down", a1 + .1, .30, .6, tono=.7); apaga(w(0, "fuerza"), .4); mel(HN, a1 + .1, [(0, 62, .5), (.5, 61, .5), (1.0, 57, .9)], .26); nota(CB, 26, a1, b0 - a1, .36, at=.3); frota(a2 + .3, b0 - .2, .10, .3); fx("clicks/cc0_tap", a2 + 1.0, .2, .1, tono=.6)
# ═ 1 · Suelta la torre ═
nota(CE, 38, b0, b1 - b0, .34, at=.2); [latido(b0 + .1 + .6 * k, .6) for k in range(3)]
gime(b1, c0 - .2, .7); metalG(b1 + .1, .6, .5); fx("risers/mi_reverse_sweep.mp3", c0 - 1.10, .44, .85, sal=.02); fx(WH + "m:landing-jet-flying-whoosh-1576", b1 + .2, .5, 1.0, tono=.6); derrumbe(c0 - .22, .9); metalG(c0 - .22, .9, .42); sub(c0 - .22, 1.3)
# ═ 2 · La huida ═
c1 = w(2, "a") - .03; c2 = w(2, "y") - .05; d0 = S(3) - .16; d1 = S(4) - .22; d2 = w(4, "hermano") - .03; e0 = S(5) - .10
polvo_(c0, .28, 2.2); ruido_(c0, c1, .14); [fx(PF + "m:cough-x" if False else IM + "cc0_dry-thud", c0 + .3 + .5 * k, .0001, .05) for k in range(1)]; pasos(c0, d0, .21, .34, 1.0, 2400); noche_(c1, e0, .13); oido(c0, c1 + .4, .035)
[(nota(TAI, 38, c0 + .28 * k, .3, .30), nota(CB, 38 if k % 4 < 2 else 36, c0 + .28 * k, .24, .34)) for k in range(int((d0 - c0) / .28))]; tic(c1, d0, .14, .24, (50, 57, 50, 58)); nota(CE, 45, c2, d0 - c2, .26, at=.3); [fx(IM + "cc0_dry-thud", c2 + .1 + .46 * k, .34, .2, tono=.6, lp=900) for k in range(4)]
nota(CB, 38, d0, .5, .30); cuarto(d0, e0, .2); golpeS(w(4, "hermano") + .05, .55); cajita(d1 + .2, .24, .36, 5); acorde(STR, [50, 57, 62], d2, e0 - d2 + .2, .24, at=.4); mel(PI_, d2 + .5, [(0, 69, .3), (.3, 74, .5)], .30)
# ═ 5-7 · El hospital ═
e1 = w(5, "bruno") - .03; e2 = w(5, "me") - .03; e3 = w(5, "y") - .01; f0 = S(6) - .10; f1 = F(6) + .42; g0 = S(8) - .08; tg = w(6, "sigo") + .17
casa_(e0, e1, .08); loza(e0 + .5, .10, 1.0); mel(PI_, e0 + .1, [(0, 62, .5), (.55, 65, .9)], .28); recuerdo(e1, .22); cuarto(e1, f1, .3); [fx("clicks/synth__glass_tick_3500hz", e1 + .3 + .9 * k, .10, .05, tono=.5) for k in range(7)]
pasos(e1 + .15, e2, .24, .14, 1.35, 3200); cajita(e1 + .1, .26, .50, 8); acorde(STR, [50, 57, 62, 65], e1, e3 - e1, .16, at=.8); acorde(STR, [46, 58, 62, 65], e3, f0 - e3 + .2, .20, at=.4)
hilo(f0 + .25, .7, .44); uno(tg + .12, .60); acorde(STR, [53, 57, 60, 65], tg, f1 - tg + .5, .30, at=.15); mel(HARP, tg + .1, [(0, 65, .2), (.12, 69, .2), (.24, 72, .2), (.36, 77, .7)], .30); fx(SP + "mi_shimmer_magic.mp3", tg, .26, 1.3, r=.5)
casa_(f1, g0, .08); uno(f1 + .05, .46); mel(PI_, f1 + .2, [(0, 69, .5), (.5, 77, .5), (1.0, 76, .5), (1.5, 74, .9)], .30); nota(CE, 53, f1, g0 - f1, .24, at=.4)
# ═ 8-9 · La fábrica de héroes ═
g1 = w(8, "escogio") - .01; g2 = w(8, "y") - .0; g3 = w(8, "hasta") - .03; g4 = S(9) - .18; h0 = F(9) + .30; tb = w(8, "bruno") + .15
cama(AMB + "m:cinematic-room-tone-loop-3199", g0, g3, .30, lp=2600); mel(VIB, g0 + .05, [(0, 50, .5), (.5, 57, .5), (1.0, 53, .5), (1.5, 56, .5), (2.0, 50, .5), (2.5, 57, .5)], .30); [(fx(IM + "m:body-impact-falling-into-the-sand-2498" if False else IM + "cc0_dry-thud", g0 + .1 + .57 * k, .36, .12, tono=1.5), nota(PZ, 38 + (k % 2) * 7, g0 + .1 + .57 * k, .3, .34)) for k in range(6)]
fx(WH + "just-swoosh__Just_Swoosh", g1 + .1, .30, .4); capa(tb - .05, .5); fanfarria(tb, .16, .30, 3, False, 3); sub(tb, .6); [hilo(g2 + .1 + .12 * k, .6, .22) for k in range(4)]; t_ = w(8, "cuarenta")
[fx("ticks_typing/cc0_tick-soft", t_ + .05 * k, .20, .05, tono=1 + .03 * k) for k in range(22)]; fanfarria(t_ + .25, .24, .40, 5, True, 3); publico(t_ + .2, g3 + .1, .26); sub(t_ + 1.1, .9)
publico(g3, g4 + .2, .14, 2600); mel(CL_, g3 + .1, [(0, 65, .2), (.3, 69, .2), (.6, 72, .2), (.9, 69, .2), (1.2, 65, .4)], .24); flash_(g3 + .5, .20); flash_(g3 + 1.5, .18); flash_(g4 + .1, .18); fx("pops/synth__bloop_down", g4 - .1, .001, .1)
mel(MB, S(9) + .1, [(0, 77, .3), (.3, 81, .3), (.6, 77, .5)], .30); cama(SUS, g4, h0, .05, lp=4000)
# ═ 10-11 · La cadena ═
h1 = w(10, "acuerdate") - .01; h2 = w(10, "todo") - .01; i0 = S(11) - .02; i1 = w(11, "yo") - .03; j0 = S(12) - .24; qu = w(11, "quite") + .02
fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", h0 + .05, .34, .5); nota(CB, 25, h0 + .2, h1 - h0, .40, at=.2); acorde(TR, [49, 50, 56], h0 + .3, h1 - h0 - .2, .28, at=.4); golpeS(h0 + .45, .5)
ca(h1, h2, .13); suena(h1, h2 - .05, .23, .26, 0); hilo(h1 + .1, .6, .30); chirrido(h1 + .3, .16, .8, .8); uno(w(10, "nieto") + .1, .30)
noche_(h2, i0, .12); fx("risers/mi_riser_flashback_short.mp3", h2 - .2, .26, .95, sal=.3); [hilo(h2 + .1 + .1 * k, .7, .20) for k in range(3)]; hilo(w(10, "bruno", 1) - .1, .9, .42); acorde(BR, [50, 57, 62], h2 + .1, 1.0, .24, at=.3); mel(CE, h2, [(0, 50, .6), (.6, 53, .6), (1.2, 57, .6), (1.8, 62, .9)], .36); uno(w(10, "sigue") + .15, .56); golpeS(w(10, "sigue") + .15, .5)
noche_(i0, j0, .12); murm(i0, qu - .05, .46); [hoja(i0 + .3 + .55 * k, .24, 1 + k % 2) for k in range(7)]; tic(i0 + .1, i1, .18, .20, (38, 45, 41, 45, 37, 45, 41, 44)); nota(CB, 26, i0, i1 - i0, .34, at=.8); [fx("ticks_typing/cc0_clock-tick", i0 + .25 * k, .12 + .01 * k, .1, tono=1 + .02 * k) for k in range(15)]; fx("risers/haz_Dark_Cinematic_Riser_1", max(0, qu - 1.7), .34, 1.68, sal=.02)
sub(qu, 1.1); fx(WH + "m:cinematic-wind-swoosh-1471", qu, .6, 1.0); [fx(PF + "m:paper-quick-movement-2380", qu + .05 + .11 * k, .34 - .03 * k, .3, tono=.8 + .06 * k) for k in range(8)]; polvo_(qu + .1, .22, 1.3); uno(w(11, "uno") + .05, .58); cero(qu + .25, .3); nota(TI, 38, qu, 1.0, .5)
# ═ 12-13 · Si tú te mueres ═
j1 = w(12, "el") - .03; j2 = w(12, "y") - .01; k0 = F(12) + .32; k1 = w(13, "y") - .01; l0 = S(14) - .14; rt = w(12, "libre") - .18; le = w(12, "quiere") + .07
casa_(j0, j1, .07); nota(CE, 38, j0, j1 - j0, .36, at=.3); acorde(TR, [50, 51, 57], j0, j1 - j0, .22, at=.9); latido(j0 + .4, .7); latido(j0 + 1.1, .7)
noche_(j1, j2, .12); fx(WH + "m:ghostly-whoosh-passing-2623", j1, .30, 1.6, tono=.7, lp=2600); cero(rt - .1, .3); latigazo(rt, .5); cama(.05 * np.sin(2 * np.pi * 220 * np.arange(int((j2 - rt) * SR)) / SR) * (.6 + .4 * np.sin(2 * np.pi * 3 * np.arange(int((j2 - rt) * SR)) / SR)), rt, j2, .5); nota(CH, 62, rt, j2 - rt, .24, at=.4)
cuarto(j2, k0, .35); mel(VIB, j2, [(0, 50, .6), (.6, 56, .6), (1.2, 57, .8)], .30); nota(CB, 26, j2, k0 - j2, .44, at=.6); hilo(le - .4, .8, .44); fx("risers/mi_reverse_sweep.mp3", le - .8, .3, .8, sal=.02); sub(le + .1, .9); [fx("ticks_typing/cc0_tick-soft", le + .2 + .045 * k, .18, .05, tono=1 + .03 * k) for k in range(18)]; acorde(BR, [50, 56, 62], le + .15, 1.3, .30, at=.1); acorde(CH, [50, 57, 63], le + .2, k0 - le - .1, .28, at=.4)
noche_(k0, k1, .13); pasos(k0, k1, .26, .26, 1.1, 2600); cajita(k0 + .05, .28, .36, 5); nota(CE, 38, k0, k1 - k0, .30, at=.3); uno(k0 + .3, .26)
ca(k1, l0, .17); murm(k1, l0, .30); cama(AMB + "m:big-crowd-talking-loop-364", k1, l0, .16, lp=3000); solo(k1 + .2, .46, .30, PI_, 5, 3); acorde(STR, [50, 57, 62, 65], k1, 1.7, .20, at=.5); acorde(STR, [46, 58, 62], k1 + 1.7, l0 - k1 - 1.5, .22, at=.4)
# ═ 14-16 · Aguanté un día ═
l1 = w(14, "aguante") - .03; m0 = S(15) - .04; m1 = w(15, "se"); m2 = w(15, "lo"); n0 = S(16) - .05; go = w(15, "punetazo") + .49
casa_(l0, l1, .08); cajita(l0 + .1, .24, .40, 7); nota(CE, 46, l0, l1 - l0, .26, at=.5); tela(w(14, "jurar") - .2, .2)
def patio_(a, b, g=.16): cama(AMB + "m:loud-children-crowd-outdoors-448", a, b, g, lp=4600)
patio_(l1, go - .1, .22); mel(CL_, l1 + .05, [(0, 60, .2), (.25, 65, .2), (.5, 69, .35)], .30); nota(TI, 38, l1, .5, .34); pasos(l1 + .2, m0, .28, .2, 1.0, 2200); [fx(PF + "haz_Door_Squeak_Reverb", l1 + .6, .06, .3, tono=2.4, hp=900)]
fx("risers/mi_riser_flashback_short.mp3", go - .95, .34, .95, sal=.02); fx(WH + "just-swoosh__Just_Swoosh", go - .18, .6, .4); fx(IM + "m:body-punch-quick-hit-2153", go, .8, .5); metalG(go, .7, 1.1); sub(go, 1.2); nota(GLK, 93, go + .02, 1.0, .18); nota(TI, 41, go, .8, .6)
[fx(IM + "cc0_impact-wood-light", m1 + .10 + .06 * k, .18, .07, tono=2.0 + .2 * k, hp=700) for k in range(4)]; grito(w(15, "mano") + .15, .16, .9); mel(CL_, m1 + .1, [(0, 65, .15), (.18, 64, .15), (.36, 61, .15), (.54, 60, .4)], .30); ca(m1, m2, .08)
fx(WH + "m:deep-air-woosh-2604", m2 + .05, .5, .8); chirrido(m2 + .3, .16, .6, 1.5); chirrido(m2 + 1.0, .12, .6, 1.8); suena(m2, n0 - .1, .22, .30, 0); fanfarria(w(15, "asta"), .14, .24, 4, False, 3); viento(m2, n0, .22)
n1 = w(16, "uno") - .03; n2 = w(16, "y") - .03; o0 = S(17) - .24; cama(SUS, n0, n2, .22, lp=4200); zum(n0 + .05, .2, .5); mel(VIB, n0 + .1, [(0, 57, .4), (.4, 60, .4), (.8, 62, .6)], .22); uno(w(16, "uno") + .05, .64); mel(PZ, n1 + .5, [(0, 53, .2), (.35, 57, .2), (.7, 53, .2), (1.05, 50, .3)], .30)
acorde(CH, [50, 57, 62], n2, o0 - n2, .30, at=.5); nota(CB, 26, n2, o0 - n2 + .1, .52, at=.6); acorde(BR, [50, 57, 65], w(16, "encanto"), o0 - w(16, "encanto"), .26, at=.3); fx(SP + "mi_shimmer_magic.mp3", w(16, "encanto"), .24, 1.2, tono=.8); latido(n2 + .2, .7); latido(n2 + .9, .8)
# ═ 17-18 · Alguien se apaga ═
o1 = w(17, "despues") - .01; o2 = w(17, "despues", 1) - .01; o3 = w(17, "los") - .01; p0 = S(18) - .05; p1 = w(18, "cada") + .01; q0 = S(19) - .05; cT = w(17, "desplomo") + .17; cP = w(17, "portero") + .19; cC = w(17, "cuatro") + .09
ca(o0, p0, .07); hoja(cT, .34, 1); cuerpo(cT + .52, .8); fx("pops/synth__bloop_down", cT, .2, .4); cuerpo(cP + .47, .75); fx(IM + "cc0_impact-wood-light", cP + .55, .40, .2, tono=.9); [cuerpo(cC + .42 + .245 * k, .62) for k in range(4)]; [nota(TR, 57 - k, t, 1.4, .30, at=.1) for k, t in enumerate((cT + .4, cP + .35, cC + .4))]; nota(CE, 38, o0, o3 - o0, .30, at=2.0)
acorde(TR, [50, 51, 57, 62], o3, p0 - o3, .36, at=.6); [hilo(w(17, "vendido") + .1 * k, .6, .18) for k in range(3)]; nota(CB, 25, o3, p0 - o3, .46, at=.5); fx(WH + "m:slow-sweeping-swoosh-163", o3, .24, 1.2, lp=2400); golpeS(w(17, "bruno") + .1, .6)
cuarto(p0, p1, .3); latido(p0 + .2, .9); latido(p0 + .9, .9); nota(CE, 38, p0, p1 - p0, .34, at=.3); noche_(p1, q0, .12); us = w(18, "uso") + .02; fuerza(p1 + .15, .4); [(apaga(us + .10 + .17 * k, .34), fx(IM + "cc0_dry-thud", us + .48 + .17 * k, .34, .2, tono=.7, lp=900)) for k in range(6)]; mel(CEL, us, [(.17 * k, 86 - 2 * k, .3) for k in range(6)], .26); nota(CB, 26, p1, q0 - p1, .36, at=.5)
# ═ 19-21 · En el piso de la cocina ═
q1 = w(19, "mi", 1) + .01; q2 = w(19, "no") + .01; r0 = S(20) - .20; r1 = w(20, "se") + .01; s0 = S(21) - .14; di = w(20, "di") - .03
pasos(q0, q1, .17, .44, 1.0, 2400); ca(q0, q1, .12); [nota(TAI, 38, q0 + .2 * k, .25, .36) for k in range(5)]; puertazo(q1 + .05, .5); casa_(q1, r1, .07); pasos(q1 + .2, q2 - .3, .16, .30, 1.0, 2400); golpeS(q1 + .5, .7); acorde(TR, [49, 56, 62], q1 + .4, q2 - q1, .30, at=.2)
[fx(WH + "m:ghostly-whoosh-passing-2623", q2 + .1 + .62 * k, .10, .5, tono=1.5, hp=900, lp=5200) for k in range(3)]; [latido(q2 + .1 + .78 * k, .7) for k in range(5)]; cajita(r0 + .1, .30, .52, 6); nota(CE, 38, q2, r1 - q2, .28, at=.5)
recuerdo(r1, .22); cama(AMB + "m:cinematic-room-tone-loop-3199", r1, s0, .28, lp=2400); hilo(di, .9, .44); pasos(r1, s0, .36, .16, 1.0, 2000); acorde(STR, [46, 53, 58, 62], r1, di - r1 + .2, .24, at=.4); acorde(STR, [50, 57, 62, 65], di, s0 - di + .2, .32, at=.3); mel(PI_, di + .2, [(0, 69, .5), (.5, 77, .5), (1.0, 76, .5), (1.5, 74, 1.0)], .32)
s1 = w(21, "y") - .03; s2 = w(21, "en") - .01; t0 = S(22) - .03; cf = w(21, "confiaba") + .1
casa_(s0, s1, .07); nota(CE, 50, s0, s1 - s0, .28, at=.4); apaga(w(21, "mas") - .2, .3); cama(AMB + "m:summer-night-crickets-1787" if False else dia_, s1, t0, .08, lp=4200); mel(CEL, s1 + .1, [(0, 69, .5), (.5, 72, .5), (1.0, 77, .5), (1.5, 74, .7)], .28); acorde(STR, [53, 60, 65], s1, s2 - s1 + .3, .18, at=.5)
nota(CB, 25, cf, t0 - cf + .2, .48, at=.4); acorde(TR, [49, 55, 62], cf + .1, t0 - cf, .28, at=.5); latido(cf + .3, .7)
# ═ 22-24 · Alguien los cortó ═
t1 = S(23) - .20; t2 = w(23, "alguien") - .05; u0 = S(24) - .12; u1 = w(24, "la") - .03; u2 = w(24, "visto") - .03; v0 = S(25) - .08; ga = w(22, "agarro") + .09; fr = w(24, "frenaron") + .15
cuarto(t0, u0, .35); noche_(t0, u0, .10); pasos(t0, ga - .1, .30, .16, 1.0, 1800); golpeS(ga, .8); tela(ga, .35, .9); acorde(TR, [50, 51, 57], ga, t2 - ga, .26, at=.6); nota(CB, 26, t1, t2 - t1, .36, at=.5)
latigazo(t2 + .05, .5); [fx(IM + "m:spring-metal-hit-2302", t2 + .25 + .3 * k, .12, .3, tono=1.8) for k in range(3)]; nota(GLK, 86, t2 + 1.08, 1.0, .30); fx(SP + "mi_shimmer_magic.mp3", t2 + .95, .22, 1.0, tono=1.2); nota(CE, 37, t2, u0 - t2, .44, at=.3); acorde(TR, [49, 50, 56, 61], t2 + .6, u0 - t2 - .5, .34, at=.5)
motor(u0, u1, .8, fr); cama(SD + "m:bass-rumble-hum-2297", u0, v0, .24, lp=160); [nota(TI, 38, u0 + .2 * k, .3, .22 + .03 * k) for k in range(5)]; sub(fr, 1.0); acorde(BR, [37, 44, 49], fr, 1.2, .40, at=.02); [fx(IM + "m:car-door-close-3129" if os.path.exists("/home/claude/assets/son/fx/impacts/mixkit__car-door-close-3129.mp3") else IM + "cc0_dry-thud", u1 - .12 + .13 * k, .42, .4, tono=1 - .05 * k) for k in range(3)]
noche_(u0, v0, .08); pasos(u1, u2, .52, .36, 1.3, 3600); mel(VIB, u1, [(0, 49, .5), (.5, 56, .5), (1.0, 50, .8)], .34); nota(CB, 25, u1, v0 - u1, .44, at=.2); cama(AMB + "m:loud-children-crowd-outdoors-448", u2, v0, .18, lp=3000, hp=700); uno(u2 + .3, .24); acorde(TR, [49, 50, 56], u2, v0 - u2, .24, at=.3)
# ═ 25 · La azotea ═
v1 = w(25, "y") - .01; v2 = w(25, "yo") - .01; v3 = w(25, "pero") - .01; w0 = S(26) - .22
cuarto(v0, v1, .4); nota(CE, 38, v0, v1 - v0, .32, at=.3); tela(v0 + .2, .2); pasos(v1, v2, .19, .34, 1.0, 2600); viento(v1, END - .6, .20); tic(v1, v2, .15, .24, (50, 57, 50, 58)); fuerza(v2 + .1, .55); acorde(BR, [50, 57, 62], v2 + .1, 1.1, .26, at=.3); sub(v2 + .4, .6)
apaga(v3 + 1.0, .4); mel(PI_, v3 + .1, [(0, 69, .5), (.5, 65, .5), (1.0, 64, .5), (1.5, 62, .9)], .30); acorde(STR, [50, 57, 62], v3, w0 - v3, .20, at=.6)
# ═ 26-33 · Te sigo ═
w1 = S(27) - .30; x0 = S(30) - .22; x1 = S(31) - .42; x2 = S(32) - .24; x3 = F(32) + .46; y0 = S(34) - .05; tn = w(31, "sigo") + .02; tl = w(32, "sigo") + .02
tela(w0 + .3, .16); nota(CEL, 81, w(26, "mano") + .05, 1.0, .30); amor(w1, .56, .26); acorde(STR, [53, 57, 60, 65], w1, 2.2, .18, at=.8); acorde(STR, [50, 57, 62, 65], w1 + 2.2, 1.6, .18, at=.5); mel(HARP, S(29) - .1, [(0, 53, .3), (.25, 60, .3), (.5, 65, .3), (.75, 69, .3), (1.0, 72, .8)], .26); acorde(STR, [46, 53, 58, 62], S(29) - .2, x0 - S(29) + .4, .22, at=.5)
amor(x0 + .1, .50, .24, 5); acorde(STR, [48, 55, 60, 64], x0, x1 - x0, .18, at=.6); [latido(x0 + .6 + .9 * k, .5) for k in range(3)]; hilo(tn, .8, .44); acorde(STR, [53, 57, 60, 65], tn, x2 - tn + .2, .26, at=.3); hilo(tl, .8, .40); acorde(STR, [50, 57, 62, 65], tl, x3 - tl, .28, at=.3); nota(CB, 37, tl + .3, x3 - tl - .2, .14, at=.6)
uno(x3 + .30, .50); nota(GLK, 84, x3 + .42, 1.2, .40); acorde(STR, [53, 60, 65, 69], x3, 1.5, .40, at=.2); acorde(STR, [46, 58, 62, 65], x3 + 1.5, y0 - x3 - 1.5, .38, at=.2); amor(x3 + .05, .36, .34, 8); mel(HARP, x3 + .1, [(.16 * k, (53, 57, 60, 65, 69, 72, 77, 81)[k], .5) for k in range(8)], .28); acorde(CH, [65, 69, 72], x3 + .2, y0 - x3 - .2, .28, at=.6); fx(SP + "mi_shimmer_magic.mp3", x3 + .3, .30, 1.8, r=.5)
# ═ 34-36 · Perdóname, Nico ═
y1 = w(34, "lia") - .03; y2 = S(35) - .14; yn = w(35, "nico") + .11; y3 = F(35) + .36; y4 = w(36, "y") - .03; z0 = S(37) - .12; kd = w(36, "doblaron") + .43
nota(CEL, 77, y0 + .3, .9, .20); nota(CE, 38, y1, y2 - y1 + .3, .34, at=.4); acorde(TR, [49, 56, 62], y1 + .2, yn - y1 - .2, .26, at=1.0); fx("risers/mi_reverse_sweep.mp3", yn - .85, .46, .85, sal=.02)
sub(yn, 1.3); fx(IM + "m:deep-dark-horror-drum-557", yn, .7, 1.4, lp=900, r=.6); fx(WH + "m:cinematic-wind-swoosh-1471", yn, .6, 1.3, lp=4600, r=.6); hilo(yn + .05, 1.0, .56); oido(yn + .3, y4 + .5, .05); acorde(CH, [50, 57, 63], yn + .1, y4 - yn, .36, at=.3)
x_ = soplo(1.3, 300, 3200, 9, .1); fx(x_, y3, .34, 1.3, ini=0, r=.5); nota(CH, 62, y3, z0 - y3, .30, at=.5); cuerpo(kd, .8); nota(TI, 37, kd, 1.2, .7); acorde(TR, [49, 50, 56, 61], y4, z0 - y4, .34, at=.3); nota(CB, 25, y3, z0 - y3, .46, at=.5)
# ═ 37 · Ya no había hombres ═
z1 = w(37, "lia") - .01; z2 = w(37, "y") - .03; A0 = S(38) - .28; tu = w(37, "tumbaron") + .12; mo = w(37, "mano") + .02
[fx(IM + "m:wood-hard-hit-2182", z0 + .15 + .26 * k, .5 + .1 * k, .4, lp=1600) for k in range(4)]; puertazo(tu, 1.0); metalG(tu + .32, .6, .8); pasos(tu + .2, mo, .11, .46, .85, 1500); [(nota(TAI, 38, z0 + .22 * k, .3, .42), nota(CB, 38, z0 + .22 * k, .2, .40)) for k in range(int((mo - z0) / .22))]
fx(WH + "just-swoosh__Just_Swoosh", mo - .12, .6, .4); sub(mo, 1.5); fx(WH + "m:landing-jet-flying-whoosh-1576", mo, .9, .8); fx(IM + "m:deep-dark-horror-drum-557", mo, .8, 1.4, lp=1000); grito(mo + .05, .30, .7); nota(TI, 36, mo, 1.4, .9)
oido(z2, A0, .045); [fx(IM + "cc0_dry-thud", z2 + t, .30, .15, tono=k) for t, k in ((.58, 1.6), (.72, 1.8), (.95, 1.0), (1.05, 1.3))]; fx(IM + "cc0_dry-thud", z2 + 1.07, .40, .2, tono=.9); loza(z2 + .72, .16, 1.4); nota(CB, 25, z2 + .2, A0 - z2, .30, at=.8)
# ═ 38-39 · Los cables los corté yo ═
A1 = F(38) + .34; A3 = F(39) + .22; tp = A3 + .30; su = A3 + .75
nota(CB, 26, A0, A1 - A0, .50, at=.3); acorde(TR, [50, 51, 57], A0, A1 - A0, .24, at=1.0); nota(GLK, 86, A0 + .55, .9, .26); golpeS(w(38, "corte") + .25, .9); amor(A1, .62, .22, 4, MB, 0); acorde(TR, [49, 50, 56, 62], A1, A3 - A1, .34, at=2.0); [latido(A1 + .1 + .62 * k, .8) for k in range(6)]; nota(CB, 25, A1, A3 - A1, .50, at=.8); fx("risers/haz_Dark_Cinematic_Riser_2", max(0, tp - 2.1), .60, 2.08, sal=.02)
derrumbe(tp, 1.0); metalG(tp, .9, .5); sub(tp, 1.5); nota(TI, 36, tp, 1.5, .9); fx(WH + "m:deep-air-woosh-2604", su, .7, .6); acorde(BR, [37, 49, 56, 61], su + .1, END - .75 - su, .44, at=.05); acorde(CH, [49, 56, 62], su + .1, END - .75 - su, .40, at=.1); tela(su + .15, .4, .8); sub(END - .62, 1.2); fx(IM + "m:deep-dark-horror-drum-557", END - .62, .9, .6, lp=1200)
mezclar("seguidor_2_p1.m4a", silencios=((h0 - .02, h0 + .04, .3), (z2 + .02, z2 + .45, .25), (yn - .10, yn - .01, .15), (mo - .16, mo - .02, .3), (A3 + .02, tp - .03, .5)), corte=END - .30, musica=-4.0)
