"""Sonido de «Siempre somos 413», parte 2: «El cuarto plato». Uso: python3 stories/somos_2/sonido.py → remo/public/somos_2_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_somos import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q) - .09; e = lambda i, q=.13: S(i) - q
RELOJ = "ticks_typing/cc0_clock-tick"
def reloj(a, b, g=.2, q=1.0):
    t = a; i = 0
    while t < b: fx(RELOJ, t, g * (1 if i % 2 else .85), .22, tono=.62 if i % 2 else .74, r=.25); t += q; i += 1
def respira(t, g=.05, d=1.3, tono=.8): fx(soplo(d * .45, 300, 1500, int(t * 7) % 90, .5), t, g, d * .45, ini=0, r=.1); fx(soplo(d * .5, 220, 1100, int(t * 7) % 90 + 1, .3), t + d * .48, g * .8, d * .5, ini=0, r=.1)
def llanto(t, g=.12, f0=520, d=1.0):                                       # recién nacido, lejos y con eco
    for k in range(3):
        n = int(.38 * SR); u = np.arange(n) / n; f = f0 * (1 + .22 * np.sin(np.pi * u) + .02 * np.sin(2 * np.pi * 7 * u)); ph = 2 * np.pi * np.cumsum(f) / SR; x = sum(np.sin(h * ph) / h ** .8 for h in range(1, 9)); x = filt(x, "band", [700, 3600]) * np.minimum(1, u / .12) * np.minimum(1, (1 - u) / .3); x += .10 * np.random.default_rng(k).normal(0, 1, n) * np.sin(np.pi * u); fx(x / np.abs(x).max(), t + k * d * .46, g * (1 - .12 * k), .38, ini=0, lp=2600, r=.55)
# ═ 0-1 · Dos bebés; la regla ═
a1 = w(0, "eso"); a2 = w(0, "y"); a3 = e(1); a4 = w(1, "por"); a5 = w(1, "el"); a6 = w(1, "al"); a7 = w(1, "cuando"); a8 = e(2); de = w(0, "desaparecer") - .05
cama(casa, 0, a1, .18, lp=2000, f=.05); latido(.05, .85); latido(.25, .5); latido(.95, .8); latido(1.15, .5); latido(w(0, "bebes") + .1, .8); latido(w(0, "bebes") + .3, .7); nota(CB, 26, 0, 2.4, .44, at=.02); motivo(.10, .36, .30, CEL, 12, 1.2)
viento(a1, a2, .28); acorde(TR, [50, 53, 57], a1, de - a1, .20, at=1.0); desaparece(de + .10, .55); desaparece(de + .42, .45); nota(CB, 34, de, 1.2, .40); cama(casa, a2, a3, .14, lp=2000); mel(PI_, a2, [(0, 62, .4), (.35, 65, .4), (.7, 69, 1.2)], .24)
motivo(a3 + .05, .34, .34, "tubular_bells", 0, 1.6); viento(a3, a4, .16); tic(a3 + .1, a7, .26, .20, (38, 50, 45, 50)); fx(SP + "mi_shimmer_magic.mp3", a4 + .1, .07, 1.0, hp=1200); contador(a5, 2.0, .36, False); zancada(a5 + .1, a6 - .1, .46, .46); acorde(TR, [49, 52, 58], a6, a7 - a6, .20, at=.9)
kk = [w(1, "toca") + .10 + q for q in (0, .28, .56)]; tres(kk, .95)
# ═ 2-6 · La plaza ═
b3 = e(3); b4 = e(4, .14); de2 = w(4, "dejo") + .05; b5 = e(5); c1 = w(5, "que"); b6 = e(6)
cama(AMB + "m:big-crowd-talking-loop-364", a8, b3 + .2, .26, lp=2600); acorde(HN, [50, 57], a8, 1.4, .22, at=.3); tic(a8, b3, .30, .18, (38, 45, 50)); cama(PAJ, b3, b6, .10); viento(b3, b6, .12, lp=2400)
nota(CL_, 57, b3 + .1, 1.2, .16, at=.2); nota(CB, 38, w(3, "mi"), 1.6, .36, at=.05); mel(PZ, b4 + .05, [(0, 62, .3), (.3, 65, .3), (.6, 69, .3), (.9, 65, .3), (1.2, 62, .3), (1.5, 65, .3), (1.8, 69, .3), (2.1, 70, .3)], .24)
[fx(PF + "m:squishing-a-soggy-cloth-shirt-3167", b4 + .3 + .42 * k, .05, .16, tono=1.5, lp=2600) for k in range(int((de2 - b4 - .3) / .42))]; nota(CB, 37, de2 + .05, 1.6, .40, at=.02); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", de2 - .05, .05, .3, lp=1800)
acorde(TR, [49, 52, 58], b5, c1 - b5 + .2, .20, at=.8); golpe(c1 + .05, .24, 2400); nota(TI, 37, c1 + .05, 1.0, .46); acorde(STR, [49, 56, 61], c1, b6 - c1, .18, at=.3)
d1 = w(6, "la", 0); d2 = w(6, "la", 1); d3 = w(6, "la", 2); d4 = w(6, "ninguno"); e0 = e(7)
cama(AMB + "m:big-crowd-talking-loop-364", b6, d1, .10, lp=1200); viento(b6, e0, .18, lp=2200); tic(b6, d4, .32, .22, (38, 38, 50, 38))
for k, t0 in enumerate((d1, d2, d3)): fx(PF + "m:cloth-slide-out-1898", t0 + .08, .20, .4, tono=1.1); nota(TI, 38 - k, t0 + .12, .8, .42 + .04 * k); acorde(HN, [50 - k, 57 - k], t0 + .1, 1.2, .16 + .02 * k, at=.05)
nota(CE, 50, d4, 1.6, .24, at=.4); mel(PI_, d4 + .1, [(0, 69, .6), (.55, 65, .6), (1.1, 61, 1.4)], .24)
# ═ 7-9 · La cena ═
e1 = w(7, "mi"); e2 = w(7, "puso"); e3 = w(7, "se"); e4 = w(7, "y"); e5 = e(8); e9 = e(9); g0 = e(10)
cama(noche, e0, e1, .22, lp=4200); pasos(e0 + .05, e1 - .1, .40, .34, .8, 1300, .2); nota(CE, 45, e0, e1 - e0, .20, at=.4); cama(casa, e1, g0, .16, lp=2200); loza(e1 + .7, .14); cu = [e2 + .02, e2 + .22, e2 + .42, e2 + .72]; [(loza(t + .10, .20, .9 + .06 * k), nota(PZ, (50, 53, 57, 61)[k], t + .12, .4, .32)) for k, t in enumerate(cu)]
reloj(e3 + .2, e4, .10, .8); nota(STR, 61, e3, e4 - e3, .09, at=.8); nota(CB, 37, e3 + .1, 1.8, .26, at=.4); motivo(e3 + .7, .16, .44, MB, 0, 1.0); pasos(e4 + .1, e5 - .1, .34, .24, .9, 1300); loza(e4 + .9, .10, .8)
acorde(STR, [50, 57, 62], e5, e9 - e5 + .3, .13, at=.5); nota(CE, 50, e5, 2.2, .20, at=.4); nota(PI_, 69, e9 + .1, 1.4, .20); nota(PI_, 61, e9 + .55, 1.4, .18)
# ═ 10-13 · Don Anselmo ═
g1 = w(10, "si"); g2 = w(10, "quedaba"); h0 = e(11); h1 = w(11, "vive"); h2 = w(11, "casi"); i0 = e(12); i1 = w(12, "a", 1); i2 = w(12, "con"); j0 = e(13); j1 = w(13, "me", 1); j2 = w(13, "solo"); j3 = w(13, "y"); k0 = S(14) - .10
cama(noche, g0, g1, .18, lp=3000); nota(CB, 34, g0, g1 - g0 + .3, .36, at=.5); viento(g1, g2, .30); campana(g1 + .1, .30, 50, 3.0); acorde(CH, [50, 57, 62], g1 + .1, g2 - g1, .18, at=.9); nota(TI, 38, g2 + .1, .7, .34); acorde(TR, [46, 53, 58], g2, h0 - g2, .20, at=.9)
cuarto(h0, S(17), .55); cama(noche, h0, S(17), .08, lp=2200); reloj(h0 + .2, k0 - .1, .22, 1.0); [respira(h0 + .3 + 1.5 * k, .10, 1.4) for k in range(int((k0 - h0 - .3) / 1.5))]; mel(CE, h0 + .1, [(0, 50, 1.4), (1.5, 48, 1.4), (3.0, 46, 1.6)], .18)
fx(PF + "haz_Door_Squeak_Reverb", i0 + .02, .24, 1.6, tono=.8, lp=2600); pasos(i0 + .6, i1, .36, .22, .9, 900, .25); [campana(i1 + .10 + .42 * q, .24, 57, 1.6) for q in range(3)]; nota(CB, 37, i2, 1.4, .36, at=.2); acorde(TR, [49, 56], i2, j0 - i2, .16, at=.8)
nota(TR, 61, j0, k0 - j0, .12, at=3.0); nota(CB, 26, j0, 3.0, .30, at=1.0); latido(j1, .6); latido(j1 + .22, .4); latido(j1 + .85, .65); latido(j1 + 1.07, .4); latido(j2 + .2, .6); latido(j2 + 1.0, .65); fx(PF + "m:cloth-slide-out-1898", j3 + .4, .16, .7, tono=.6); acorde(TR, [49, 52, 58], j3, k0 - j3, .24, at=1.2)
# ═ 14-17 · Llegas tarde ═
k1 = w(16, "tampoco"); l0 = e(17); l1 = w(17, "el"); l2 = w(17, "me")
golpe(S(14) - .02, .34, 2400); nota(PI_, 37, S(14) - .02, 1.4, .46); sub(S(14), .8); reloj(e(15), l0, .16, 1.0); nota(CB, 32, e(15), 1.8, .40, at=.05); viento(e(16), k1, .20, lp=1200); mel(MB, e(16) + .1, [(0, 69, .6), (.55, 74, .6), (1.1, 73, 1.2)], .16); acorde(CH, [50, 53, 57], e(16), k1 - e(16), .14, at=.8); mel(PI_, k1, [(0, 65, .6), (.5, 64, .6), (1.0, 62, 1.2)], .22)
fx(IM + "cc0_dry-thud", l0 + .42, .50, .3, tono=.55, lp=500); fx(PF + "m:cloth-slide-out-1898", l0 + .38, .24, .4, tono=.7); fx("clicks/m:on-or-off-light-switch-tap-2585", l1 - .05, .10, .2, tono=.8); cama(FUE, l1, e(21) + .3, .035, lp=2600); acorde(STR, [50, 57, 62, 65], l1, e(18) - l1, .12, at=.8); nota(PZ, 62, l2 + .3, .4, .26); nota(PZ, 69, l2 + .5, .4, .26)
# ═ 18-20 · El secretario ═
m0 = e(19); m1 = w(19, "yo"); m2 = w(19, "ahora"); m3 = w(19, "pero"); n_ = w(20, "y")
def rasga(a, b, g=.30):
    t = a
    while t < b: fx("ticks_typing/writing-pencil__write_pencil", t, g, .5, tono=1.2, lp=5000, r=.1); t += .56
reloj(e(18), l0 + 40 if False else m2, .10, 1.0); rasga(e(18) + .1, m0, .26); tic(e(18), m0, .28, .16, (50, 57, 53, 57)); mel(CL_, e(18) + .1, [(0, 62, .8), (.85, 65, .8), (1.7, 69, 1.2), (2.9, 67, .8)], .14)
contador(m0 + .1, m1 - m0, .42); zancada(m0 + .1, m0 + 1.2, .42, .30); viento(m0, m1, .22, lp=1100); rasga(m1, m2, .34); tic(m1, m2, .20, .20, (50, 49, 53, 49)); mel(PI_, m2 + .1, [(0, 69, .8), (.8, 65, .8), (1.6, 62, .8), (2.4, 61, 1.2)], .22); nota(CE, 46, m2, m3 - m2, .16, at=.6); nota(STR, 57, m3, 1.6, .14, at=.3)
[fx(PF + "m:paper-quick-movement-2380", e(20) + .05 + .22 * k, .18, .2, tono=1 + .1 * (k % 3)) for k in range(4)]; fx(PF + "m:paper-slide-1530", n_ + .1, .22, .5)
# ═ 21-24 · Casa nueve ═
o0 = e(21); o1 = w(21, "mi"); o2 = w(21, "no"); o3 = w(21, "daniel"); o4 = w(21, "hermano"); p0 = e(22); p1 = e(23); p2 = w(23, "abrio"); su = w(23, "su"); q0 = e(24); q1 = w(24, "y"); r0 = e(25)
cuarto(o0, p2, .4); [nota(CEL, m, o0 + .1 + .32 * k, .6, .20) for k, m in enumerate((74, 73, 69, 65))]; nota(CB, 34, o1, 1.4, .40, at=.02); latido(o1 + .3, .5); acorde(TR, [46, 53, 58], o2, o3 - o2, .22, at=.9)
fx(SP + "mi_shimmer_magic.mp3", o3 - .05, .14, 1.4, hp=700, tono=.9); cama(PAJ, o3, o4, .14); mel(MB, o3 + .1, [(0, 74, .3), (.3, 77, .3), (.6, 81, .3), (.9, 77, .3), (1.2, 74, .5)], .38); nota(CB, 38, o4, 1.0, .40, at=.02); golpe(o4 + .1, .14, 1800); nota(STR, 61, p0, 1.4, .10, at=.4); motivo(p0 + .05, .28, .34, MB, 0, .8); fx(WH + "m:slow-sweeping-swoosh-163", p0 + .4, .14, .9, tono=.8)
nota(CB, 37, p1, 1.8, .34, at=.6); acorde(TR, [49, 52, 55], p1, su - p1, .26, at=2.4); golpe(su + .06, .34, 2600); nota(PI_, 37, su + .06, 1.8, .50); acorde(HN, [49, 55, 58], su + .06, 1.4, .24, at=.02); sub(su + .06, .8)
viento(q0, q1, .30); contador(q0, q1 - q0, .34, False); desaparece(w(24, "una") + .25, .45); mel(PI_, q0 + .2, [(0, 57, .8), (.8, 61, 1.2)], .20); mel(MB, q1 + .05, [(0, 69, .5), (.5, 74, .5), (1.0, 77, .7), (1.5, 76, .8)], .32); fx(PF + "m:cloth-slide-out-1898", q1 + .2, .12, .5, tono=1.1); fx(PF + "m:cloth-slide-out-1898", q1 + .95, .12, .5, tono=1.2)
# ═ 25-27 · Corre ═
s1 = w(25, "tenia"); s2 = w(25, "porque"); t0 = e(26); t1 = w(26, "y"); t2 = e(27); t3 = e(28)
cama(noche, r0, t3, .18, lp=4000); pasos(r0 + .02, s2, .148, .56, 1.0, 2000, .15); tic(r0, s2, .148, .30, (38, 38, 50, 38, 53, 38, 49, 50)); nota(TI, 38, r0, .5, .46); nota(TI, 38, s1, .5, .40); nota(TR, 62, s1, s2 - s1, .18, at=1.0); acorde(TR, [46, 53, 58, 61], s2, t0 - s2, .24, at=1.2); [respira(r0 + .4 + .52 * k, .09, .5) for k in range(8)]
[respira(t0 + .1 + .62 * k, .10, .6) for k in range(3)]; llanto(w(26, "llorar") + .25, .20, 540); llanto(w(26, "otro") + .15, .24, 640); nota(CB, 34, t0, t1 - t0, .28, at=.4); nota(CB, 32, t1 + .2, 1.6, .44, at=.05); acorde(STR, [49, 56, 61], t1, t2 - t1, .16, at=.6)
viento(t2, t3, .34); zancada(t2 + .15, t3 + .1, .62, .85); contador(t2, t3 - t2, .50); acorde(TR, [49, 52, 56], t2 + .4, t3 - t2 - .4, .24, at=1.8)
# ═ 28-30 · Tres golpes ═
u1 = w(28, "cerre"); u2 = w(28, "tocaron"); kn = [w(28, "tres") - .02, w(28, "tres") + .26, w(28, "tres") + .54]; v0 = e(29); v1 = w(29, "pero"); v2 = e(30); x0 = e(31, .22)
cama(casa, t3, v2, .16, lp=2000); pasos(t3, u1 - .1, .15, .55, 1.0, 1800, .1); puertazo(u1 + .10, .80); [respira(u1 + .3 + .5 * k, .10, .48) for k in range(2)]; tres(kn, 1.0, .4); latido(kn[2] + .35, .7); latido(kn[2] + .60, .5)
nota(TR, 61, v0, v1 - v0, .18, at=1.0); fx(PF + "m:cloth-slide-out-1898", v0 + .3, .10, .5); nota(CB, 34, v1, 2.0, .44, at=.02); mel(PI_, v1 + .1, [(0, 62, .7), (.7, 61, .7), (1.4, 57, 1.0)], .26); fx(PF + "haz_Door_Squeak_Reverb", v2 - .25, .22, 1.2, tono=.72, lp=2400); viento(v2, e(32), .26); contador(v2, x0 - v2 + .2, .50)
# ═ 31-37 · Clara. Julia. Andrés. ═
y1 = w(31, "julia") - .05; y2 = e(32); y3 = e(33); y4 = w(33, "igual"); z0 = e(34); z1 = w(34, "no"); z2 = w(34, "solo"); z3 = e(35); z4 = e(36, .2); z5 = e(37, .30); er = w(37, "era")
[nota("tubular_bells", m, t, 1.6, .26) for m, t in ((62, S(31)), (65, w(31, "julia") + .09), (69, w(31, "andres") + .09))]; nota(STR, 57, x0, y2 - x0, .08, at=.8); cama(casa, y1, y3, .14, lp=2200); mel(MB, y1 + .2, [(0, 74, .4), (.4, 77, .4), (.8, 81, .8), (1.7, 77, .4), (2.1, 74, .4), (2.5, 73, .5), (3.0, 69, 1.0)], .26); llanto(y2 + .7, .05, 600)
acorde(STR, [50, 57, 62], y3, y4 - y3, .14, at=.6); nana = [(0, 69, .6), (.55, 74, .6), (1.1, 77, .9), (1.9, 76, .8)]; mel(MB, y4 + .05, nana, .34); fx("clicks/m:on-or-off-light-switch-tap-2585", z0 - .48, .30, .2)
tic(z0, z1, .22, .22, (38, 50, 49, 50)); llanto(z0 + .3, .05, 580); nota(CE, 45, z1, 1.4, .22, at=.3); contador(z2, z3 - z2, .46, False); fx(PF + "cc0_page-turn", z2 + .3, .20, .5, tono=.8); acorde(TR, [49, 52, 58, 61], z2, z3 - z2 + 1.4, .26, at=3.0); latido(z2 + .6, .5); latido(z2 + 1.5, .55); latido(z2 + 2.3, .6)
nota(CB, 26, z3, 1.6, .40, at=.3); latido(z4 + .5, .7); latido(z4 + .72, .5); latido(z4 + 1.45, .75); latido(z4 + 1.67, .5); reloj(z4 + .3, z5, .16, .8)
viento(z5, END - .3, .24, f=.4); mel(PI_, z5 + .2, [(0, 62, .7), (.7, 65, .7), (1.4, 61, 1.4)], .24); fx(WH + "m:deep-air-woosh-2604", er - .55, .50, .9, lp=1800); fx(PF + "m:cloth-slide-out-1898", er + .10, .30, .4, tono=.6); golpe(er + .14, .34, 2400); contador(er + .10, END - er, .66); acorde(TR, [49, 52, 56, 61], er + .1, END - er - .2, .42, at=.8); motivo(END - 1.30, .46, .26, "tubular_bells", 0, .6); nota(TI, 38, END - .32, .4, .7); sub(END - .32, .8)
mezclar("somos_2_p1.m4a", silencios=((S(14) - .45, S(14) - .06, .08), (kn[0] - .25, kn[0] - .02, .1), (z4 + .1, z5 - .1, .18)), corte=END - .02, musica=-5.5)
