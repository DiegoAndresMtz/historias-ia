"""Sonido de «Siempre somos 413», parte 3: «El letrero». Uso: python3 stories/somos_3/sonido.py → remo/public/somos_3_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_somos import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q) - .09; e = lambda i, q=.13: S(i) - q
def pies(a, b, q, g=.3):                                                   # pasos descalzos: golpe blando, sin tacón
    t = a; i = 0
    while t < b: fx(IM + "cc0_dry-thud", t, g * (1 if i % 2 else .85), .14, tono=1.05 + .08 * (i % 2), lp=1100, r=.3); fx(PF + "m:squishing-a-soggy-cloth-shirt-3167", t + .01, g * .16, .08, tono=1.8, lp=3000); t += q; i += 1
def tararea(t, L, g=.16):                                                  # la mamá tararea la nana con la boca cerrada
    for d, m, u in L:
        n = int(u * SR); k = np.arange(n) / SR; f = 440 * 2 ** ((m - 69) / 12) * (1 + .008 * np.sin(2 * np.pi * 5.2 * k)); ph = 2 * np.pi * np.cumsum(f) / SR; x = np.sin(ph) + .35 * np.sin(2 * ph) + .12 * np.sin(3 * ph); x *= np.minimum(1, k / .07) * np.minimum(1, (u - k) / .12); fx(x / np.abs(x).max(), t + d, g, u, ini=0, lp=1400, r=.3)
NANA = [(0, 69, .55), (.5, 74, .55), (1.0, 77, .9)]
# ═ 0-2 · Callada; la mano; descalzo ═
a1 = w(0, "y"); b0 = e(1); b1 = w(1, "estaba"); ma = w(1, "mano"); c0 = e(2); c1 = w(2, "descalzo"); d0 = e(3)
cama(casa, 0, c0, .14, lp=1800, f=.05); acorde(TR, [49, 52, 58], 0, a1, .22, at=1.0); nota(CB, 26, 0, 2.2, .46, at=.02); motivo(.10, .34, .30, CEL, 12, 1.2); latido(a1 + .1, .7); latido(a1 + .32, .5); latido(a1 + 1.1, .7); latido(a1 + 1.32, .5)
contador(b0, c0 - b0, .46, False); fx(PF + "m:cloth-slide-out-1898", ma - .15, .30, .4, tono=.6); golpe(ma + .10, .26, 2000); nota(PI_, 38, ma + .10, 1.4, .40); fx(WH + "m:ghostly-whoosh-passing-2623", b1, .26, 1.6, tono=.8, hp=300, lp=3600); [nota(CEL, m, b1 + .1 + .12 * k, 1.0, .10) for k, m in enumerate((86, 85, 81))]
cama(noche, c0, w(3, "mi", 1), .22, lp=4200); viento(c0, d0, .24); pies(c0 + .1, d0, .45, .42); nota(CE, 45, c0, 2.4, .22, at=.5); nota(CB, 37, c1, 1.0, .38, at=.02)
# ═ 3-4 · Dos platos ═
d1 = w(3, "mi", 1); d2 = w(3, "dos"); d3 = w(3, "tarareaba"); e0 = e(4); f0 = e(5)
viento(d0, d1, .16); nota(PI_, 57, d0 + .1, 1.4, .20); nota(PI_, 60, d0 + .8, 1.4, .18); cama(casa, d1, e0, .20, lp=2400); mel(MB, d1 + .1, [(0, 69, .5), (.5, 74, .5), (1.0, 77, .7), (1.7, 76, .4)], .26); loza(d1 + 1.05, .16); loza(d2 + .05, .20); loza(d2 + .38, .18, 1.1); nota(PZ, 50, d2 + .06, .4, .34); nota(PZ, 53, d2 + .39, .4, .34)
tararea(d3 + .12, NANA, .20); nota(STR, 57, d3, e0 - d3, .08, at=.5)
cama(noche, e0, f0, .18, lp=3600); viento(e0, f0, .20); mel(PI_, e0 + .05, [(0, 69, .5), (.45, 65, .5), (.9, 61, 1.2)], .28); nota(CE, 49, e0, 2.0, .22, at=.4)
# ═ 5-7 · Hasta el letrero; más de cien ═
f1 = w(5, "hasta", 1); g0 = e(6); os = w(6, "oscuridad"); h0 = e(7); h1 = w(7, "vi"); h2 = w(7, "vi", 1); h3 = w(7, "y"); i0 = e(8)
cama(noche, f0, e(16), .13, lp=3600); viento(f0, h0, .26); zancada(f0 + .1, f1, .66, .55); pasos(f0 + .2, f1, .42, .26, .9, 1400, .2); mel(CE, f0, [(0, 50, 1.2), (1.2, 53, 1.2), (2.4, 57, 1.4)], .22); motivo(f1 + .15, .34, .40, "tubular_bells", 0, 1.8); nota(CB, 38, f1, 2.0, .30, at=.2)
nota(CB, 26, g0, 3.6, .42, at=1.2); acorde(CH, [50, 57, 62], os - .1, h0 - os + .6, .26, at=1.2); fx(WH + "m:cinematic-suspense-swell-786", os - .5, .22, 2.4, lp=2600); cama(SUS, os, i0, .16, lp=2600, f=.6)
acorde(STR, [50, 57, 62], h0, h1 - h0 + .3, .13, at=.8); [nota(PZ, m, h1 + .45 + .16 * k, .3, .30) for k, m in enumerate((50, 53, 57, 60, 62, 65))]; [nota(PZ, 49 + (k % 3) * 3, h2 + .30 + .10 * k, .2, .26) for k in range(11)]; [fx(IM + "cc0_dry-thud", h2 + .30 + .10 * k, .12, .1, tono=1.2, lp=1400) for k in range(11)]
mel(MB, h3 + .1, [(0, 69, .5), (.5, 74, .5), (1.0, 77, .5), (1.5, 76, 1.0)], .34); nota(STR, 62, h3, i0 - h3, .10, at=.6)
# ═ 8-11 · Daniel ═
j0 = e(9); k0 = e(10); l0 = e(11); m0 = e(12); m1 = w(12, "me"); dn = S(9) + .35
acorde(STR, [50, 57], i0, j0 - i0, .10, at=.8); mel(PI_, i0 + .3, [(0, 74, .9), (1.0, 77, .9), (2.0, 76, 1.4)], .13); mel(MB, j0 + .1, [(0, 69, .4), (.4, 74, .4), (.8, 77, .8), (1.7, 81, .4), (2.1, 77, .8)], .30); acorde(STR, [46, 53, 58, 62], j0, k0 - j0, .16, at=.6); nota(CB, 34, j0, 2.4, .26, at=.3); fx(PF + "m:cloth-slide-out-1898", j0 + .3, .16, .5)
nota(CE, 53, k0, 1.3, .20, at=.4); nota(CE, 50, l0, 1.5, .22, at=.4); acorde(STR, [50, 57, 62, 66], l0 + .3, m0 - l0, .14, at=.6); motivo(l0 + .55, .16, .34, CEL, 0, .8)
# ═ 12-15 · La rabia ═
n0 = m1 + .9; o0 = e(14); o1 = w(14, "el"); p0 = e(15); q0 = e(16)
nota(STR, 62, m0, m1 - m0, .10, at=.5); tic(m1, o0, .20, .30, (38, 38, 50, 38, 49, 38, 53, 38)); nota(TI, 38, m1 + .05, .9, .46); acorde(HN, [50, 57], m1 + .2, n0 - m1, .22, at=.4); nota(TI, 38, n0, .7, .40); acorde(TR, [50, 56, 62], n0, o0 - n0, .24, at=.8)
contador(o0, o1 - o0, .50); viento(o0, q0, .22); nota(CB, 26, o1, 2.4, .50, at=.05); acorde(CH, [49, 56, 61], o1, p0 - o1, .20, at=.9); fx(PF + "m:cloth-slide-out-1898", p0 + .15, .22, .5, tono=.6); motivo(p0 + .35, .34, .26, "tubular_bells", 0, 1.2)
# ═ 16-18 · Doscientos años ═
q1 = w(16, "y"); r0 = e(17); r1 = e(18, .2); s0 = e(19); dl = (q1 - q0) / 4
for k in range(4): fx(WH + "m:slow-sweeping-swoosh-163", q0 + k * dl - .08, .20, .5, lp=4200, tono=1.2); nota(TI, 38 + (k % 2) * 3, q0 + k * dl, .5, .30); nota(CEL, (74, 73, 69, 65)[k], q0 + k * dl + .03, .5, .20); cama(PAJ if k in (0, 1, 3) else noche, q0 + k * dl, q0 + (k + 1) * dl, .14, f=.05)
cama(noche, q1, s0, .13, lp=3400); acorde(TR, [46, 53, 58], q1, r0 - q1, .22, at=1.0); nota(CB, 34, q1, 2.2, .34, at=.3); nota(TI, 38, r0, .5, .34); tic(r0, r1, .20, .22, (38, 50, 49, 50)); nota(CB, 26, r1, 1.4, .46, at=.1); latido(r1 + .30, .5)
# ═ 19-21 · Cada enero ═
t1 = w(19, "cada"); t2 = w(19, "y"); u0 = e(20); u1 = w(20, "un"); v0 = e(21); x0 = e(22)
mel(PZ, s0 + .1, [(0, 62, .3), (.3, 61, .3), (.6, 57, .3), (.9, 53, .5)], .26); nota(CB, 37, s0, 1.8, .28, at=.2); cama(PAJ, t1, u1, .16); vals2(t1 + .02, u0 - .05, .27, .34, menor=False); pincel(t1 + .1, t2, .26, .36); cama(APL, t2, u0, .36, lp=5200, f=.1)
fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", u0 - .18, .14, .4, lp=2600); mel(CL_, u0 + .1, [(0, 50, .5), (.5, 53, .5), (1.0, 49, .5), (1.5, 50, .8)], .26); nota(CB, 38, u0, 1.4, .34, at=.1); viento(u1, v0, .28); acorde(TR, [46, 49, 55], u1, v0 - u1, .26, at=1.2); nota(TI, 34, u1, 1.0, .40); [fx(PF + "m:cloth-slide-out-1898", u1 + .15 + .12 * k, .08, .3) for k in range(4)]
cama(noche, v0, e(25), .15, lp=3600); nota(CEL, 74, v0 + .5, .8, .24); nota(CEL, 77, v0 + .7, .8, .22); nota(CE, 50, v0, 2.6, .22, at=.6); fx("sub_drops/m:thin-metal-plate-drop-3158", w(21, "detras") + .3, .07, .3, lp=3600)
# ═ 22-24 · Quinientos dieciocho ═
x1 = w(22, "ciento"); x2 = w(22, "mas"); y0 = e(23); y1 = w(23, "lo"); y2 = w(23, "y"); z0 = e(24); z1 = w(24, "tacho"); z2 = w(24, "y"); aa = e(25)
cama(SUS, x0, x1, .10, lp=2400); tic(x0, y0, .24, .26, (50, 57, 53, 57, 50, 58, 53, 58)); acorde(STR, [50, 57], x0, x2 - x0, .10, at=1.0); [nota(CEL, 69 + (k % 4) * 2, x0 + .5 + .24 * k, .3, .10) for k in range(8)]; pincel(x2 + .1, y0 - .3, .34, .40); acorde(HN, [50, 57, 62], x2, y0 - x2, .16, at=.8)
nota(TR, 57, y0, y1 - y0, .18, at=.8); reloj = [fx("ticks_typing/cc0_clock-tick", y1 + .3 + .55 * k, .16, .2, tono=.7) for k in range(3)]; nota(CB, 37, y1, y2 - y1, .32, at=.3); a5 = w(23, "quinientos") - .25; pincel(a5, z0 - .3, .42, .34); nota(TI, 38, y2, .6, .40)
for k, m in enumerate((67, 62, 69)): t_ = a5 + (z0 - .35 - a5) / 3 * k; nota("tubular_bells", m, t_, 1.4, .30); nota(CB, m - 24, t_, .6, .36); nota(HN, m - 12, t_, .7, .22, at=.02)
contador(z0, z1 - z0, .44, False); libro(z0 + .15, .44); fx("ticks_typing/writing-pencil__write_pencil", z1 + .03, .60, .4, tono=1.0, lp=5000); nota(TI, 38, z1 + .08, .8, .42); fx("ticks_typing/writing-pencil__write_pencil", z1 + .55, .40, .6, tono=1.2, lp=5000); fx("ticks_typing/writing-pencil__write_pencil", z1 + 1.1, .40, .5, tono=1.3, lp=5000); zancada(z2 + .1, z2 + 1.0, .45, .50); acorde(STR, [50, 57, 62, 66], z2, aa - z2 + .4, .22, at=.5)
# ═ 25-28 · Ciento seis desconocidos ═
bb = e(26); b2 = w(26, "y"); b4 = w(26, "daniel"); cc = e(27); c2 = e(28, .2); dd = e(29); ee = e(30)
cama(PAJ, aa, ee, .14); [pasos(aa + .07 * k, bb, .40 + .012 * k, .20, .8 + .06 * k, 1300, .15) for k in range(5)]; mel(HN, aa + .05, [(0, 50, .9), (.9, 57, .9), (1.8, 62, .9), (2.7, 66, 1.4)], .24); acorde(STR, [50, 57, 62, 66], aa, bb - aa, .18, at=1.0); vals2(aa + .1, bb - .1, .36, .16, caja=False, menor=False)
fx(PF + "haz_Door_Squeak_Reverb", w(26, "abrio") - .05, .18, 1.0, tono=.9, lp=3200); nota(PI_, 62, b2, 1.2, .20); nota(PI_, 61, b2 + .7, 1.2, .18); nota(CE, 45, b2, 1.8, .20, at=.4); mel(MB, b4 + .1, [(0, 69, .5), (.5, 74, .5), (1.0, 77, .5), (1.5, 76, .5), (2.0, 74, .7)], .26)
nota(MB, 77, S(27) + .02, .9, .24); nota(CB, 37, c2 + .1, 1.4, .24, at=.4); fx("ticks_typing/cc0_clock-tick", c2 + .35, .14, .2, tono=.7); fx("ticks_typing/cc0_clock-tick", c2 + .95, .14, .2, tono=.6); nota(MB, 74, w(29, "mateo") + .11, .9, .26); nota(MB, 69, w(29, "daniel") + .11, 1.2, .26); acorde(STR, [50, 57, 62], dd + .5, ee - dd, .10, at=.6)
# ═ 30-31 · El abrazo ═
f1_ = w(30, "pero"); gg = e(31); g1 = w(31, "yo"); g3 = w(31, "porque"); hh = e(32)
nota(CE, 50, ee, f1_ - ee, .20, at=.5); fx(PF + "m:cloth-slide-out-1898", f1_ + .15, .26, .6); mel(PI_, f1_ + .1, [(0, 69, .55), (.5, 74, .55), (1.0, 77, .9), (1.8, 76, .5), (2.2, 74, .9)], .36); acorde(STR, [46, 53, 58, 62], f1_, gg - f1_ + .3, .24, at=.6); nota(CB, 34, f1_, 2.6, .32, at=.3)
cama(PAJ, ee, g3, .12); acorde(STR, [50, 57, 62], gg, g1 - gg, .14, at=.6); nota(CB, 37, g1, 2.2, .32, at=.3); mel(PI_, g1 + .1, [(0, 65, .9), (.9, 61, .9), (1.9, 57, 1.4)], .22); fx(WH + "m:slow-sweeping-swoosh-163", g3 - .1, .24, .6, lp=3600); pasos(g3, hh - .1, .148, .44, 1.0, 1800, .2); tic(g3, hh, .148, .24, (38, 38, 50, 38, 53, 38, 49, 50)); cama(noche, g3, hh, .14, lp=3000)
# ═ 32-33 · Justo buscaba uno; sobraba uno ═
i1 = w(32, "el", 1); i2 = w(32, "pero"); i3 = w(32, "justo"); jj = e(33); j1 = w(33, "el"); j2 = w(33, "y", 1); j3 = w(33, "sobraba"); kk = e(34)
cama(casa, hh, jj, .14, lp=2200); fx(PF + "haz_Door_Squeak_Reverb", hh + .15, .20, 1.0, tono=.85, lp=2800); pies(hh + .4, i1 - .1, .42, .36); nota(CE, 45, hh, 2.0, .20, at=.4); mel(CL_, i1 + .1, [(0, 57, .35), (.4, 58, .35), (.8, 57, .6)], .20); mel(CL_, i2 + .05, [(0, 62, .28), (.28, 65, .28), (.56, 69, .5)], .24); vals2(i2 + .1, i3 - .1, .28, .24, menor=False); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", i3 - .16, .12, .4, lp=2400); nota(CB, 37, i3, 1.6, .40, at=.05); nota(CL_, 49, i3 + .2, 1.2, .22, at=.2)
cama(noche, jj, j2, .16, lp=3600); viento(jj, j2, .20); nota(CEL, 73, jj + .3, .8, .20); nota(CEL, 74, jj + .7, 1.0, .18); [nota("tubular_bells", m, j1 + .5 + .42 * k, 1.4, .24) for k, m in enumerate((67, 62, 69))]; cama(AMB + "m:big-crowd-talking-loop-364", j2, j3, .20, lp=3000); tic(j2, j3, .24, .20, (50, 57, 62, 57)); contador(j3, kk - j3, .48, False); nota(TI, 37, j3 + .05, .9, .44); latido(j3 + .5, .6)
# ═ 34-36 · La noche siguiente ═
l1 = w(34, "como"); l2 = w(34, "estaba"); mm = e(35); nn = e(36); n1 = w(36, "descalzo"); n2 = w(36, "y"); oo = e(37); pp = e(38, .3); qq = e(39)
cama(noche, kk, l1, .20, lp=4200); viento(kk, l1, .32); contador(kk, l1 - kk, .48); zancada(kk + .1, l1 - .05, .60, .75); cama(casa, l1, nn, .12, lp=1600)
[fx(soplo(.9, 90, 420, 40 + k, .5), l1 + .2 + 1.7 * k, .20, .9, ini=0, r=.15) for k in range(3)]; mel(CL_, l1 + .1, [(0, 50, .6), (.7, 53, .6), (1.4, 50, .6), (2.1, 49, .8)], .16); nota(CB, 26, mm, 1.6, .50, at=.05); latido(mm + .35, .65); latido(mm + .57, .45); acorde(TR, [49, 52, 58], mm, nn - mm, .20, at=.8)
pies(nn + .1, n2 - .1, .46, .50); [fx(PF + "haz_Door_Squeak_Reverb", nn + .5 + .9 * k, .05, .3, tono=1.5, lp=1800) for k in range(2)]; nota(TR, 50, nn, oo - nn, .18, at=2.4); nota(CB, 32, nn, 3.2, .34, at=1.0); fx(PF + "haz_Door_Squeak_Reverb", n2 + .15, .28, 1.4, tono=.7, lp=2400); viento(n2 + .3, qq, .34); contador(oo - .1, pp - oo + .2, .54)
# ═ 38-39 · Solo yo; sumo uno ═
r1 = w(39, "salgo"); r2 = w(39, "eso"); ss = e(40)
nota(CB, 26, pp, 1.8, .30, at=.3); so = F(38); golpe(so + .08, .24, 1800); desaparece(so + .45, .55); acorde(CH, [50, 56, 61], pp + .2, qq - pp, .18, at=.8)
cama(PAJ, qq + .05, ss, .24, f=.1); vals2(qq + .1, ss - .2, .30, .40, menor=False); acorde(STR, [50, 57, 62, 66], qq + .1, ss - qq, .14, at=.6); pincel(r1 + .3, r2 - .1, .28, .38); [fx(IM + "m:short-slap-or-clap-2167", r1 + .3 + .34 * k, .05, .10, lp=3000) for k in range(4)]; motivo(r2 + .1, .28, .26, "tubular_bells", 7, 1.4)
# ═ 40-41 · Yo no recuerdo que aquí hubiera un alcalde ═
s1 = w(40, "y"); tt = e(41); t1_ = w(41, "y"); t2_ = w(41, "aqui")
cama(noche, ss, tt - .28, .12, lp=2800); cuarto(ss, tt - .28, .3); [fx("ticks_typing/writing-pencil__write_pencil", ss + .1 + .56 * k, .30, .5, tono=1.2, lp=5000) for k in range(int((s1 - ss) / .56))]; mel(PI_, ss + .1, [(0, 62, .8), (.8, 65, .8), (1.6, 69, .8), (2.4, 67, 1.0)], .20); nota(CE, 45, s1, tt - s1, .20, at=.5); fx("clicks/m:on-or-off-light-switch-tap-2585", tt - .26, .32, .2)
cama(PAJ, tt, END - 1.2, .18, f=.3); fx(PF + "m:page-turn-single-1104", tt + .3, .20, .5); mel(MB, tt + .1, [(0, 69, .5), (.5, 74, .5), (1.0, 77, .6)], .24); nota(CB, 37, t1_, 1.8, .38, at=.6); acorde(TR, [49, 52, 58], t1_, t2_ - t1_, .20, at=1.2); nota(STR, 61, t1_, t2_ - t1_, .10, at=.8)
[nota(PZ, 49 + (k % 3) * 3, t2_ + .15 + .16 * k, .2, .20 + .015 * k) for k in range(11)]; al = t2_ + 1.95; golpe(al, .36, 2400); contador(al, END - al, .60); nota(PI_, 38, al, END - al, .46); acorde(TR, [49, 52, 56, 61], al, END - al - .2, .36, at=.5); viento(t2_ + .5, END - .2, .22, f=.4); motivo(END - 1.45, .44, .28, "tubular_bells", 0, .7); nota(TI, 38, END - .34, .4, .7); sub(END - .34, .8)
mezclar("somos_3_p1.m4a", silencios=((c2 + .1, dd - .05, .3), (so + 1.0, qq, .25), (al - .35, al - .02, .1)), corte=END - .02, musica=-5.5)
