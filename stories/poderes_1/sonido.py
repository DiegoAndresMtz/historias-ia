"""Sonido de «Todos tienen poderes menos yo», parte 1: «La cuenta». Uso: python3 stories/poderes_1/sonido.py → remo/public/poderes_1_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_poderes import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q) - .09; e = lambda i, q=.13: S(i) - q
# ═ GANCHO ═
a1 = w(0, "menos"); a2 = e(1, .10); a3 = w(1, "nadie"); a4 = e(2, .12); a5 = w(2, "te"); b0 = e(3, .14)
fuente(0, a2, .16); cama(PAJ, 0, a2, .10); pueblo(0, a1, .20, .34); rayo_(.85, .42); vuelo(.15, .20, 1.2, 3600); nota(CL_, 55, a1 + .02, .8, .24); nota(PZ, 43, a1, .4, .40); chapuzon(a1 + .06, .26, 2); frota(.05, a1, .10)
lluvia(a2, a4, .30, True, lp=4200); nina(a2 + .05, .26, .22, MB, 4); tension(a2, a3, .20); nota(CB, 28, a2, 2.2, .36, at=.3); madera(a2 + .3, .16); latido(a3, .7); latido(a3 + .24, .5); [nota(MB, m, a3 + .30 + .42 * i, .5, .16 - .04 * i) for i, m in enumerate((74, 71, 64))]; dos(a3 + .1, .16, 1.0, -12)
cama(NOC, a4, a5, .14); nota(CE, 40, a4, 1.4, .26, at=.3); dos(a4 + .1, .14, 1.2); golpe(a4, .16, 1800)
fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", a5 - .16, .14, .3, lp=3000); fuente(a5, e(9), .13); cama(PAJ, a5, e(9), .09); nota(PZ, 55, a5 + .1, .3, .3); nota(PZ, 59, a5 + .32, .3, .3); nota(PZ, 62, a5 + .54, .3, .34)
# ═ ELÍAS ═
b1 = w(3, "mas"); b2 = w(3, "cruza"); b3 = w(3, "en"); bp = w(3, "parpadeas"); c0 = e(4, .16)
nota(TI, 43, b0 + .1, .5, .20); [nota(PZ, m, b0 + .10 + .12 * i, .12, .26) for i, m in enumerate((55, 57, 59, 60, 62, 64))]; rayo_(b1 + .16, .75); fx(IM + "cc0_dry-thud", b1 + .10, .5, .2, tono=.7); mel(TPT, b1 + .12, [(0, 67, .15), (.15, 71, .15), (.30, 74, .5)], .18); acorde(STR, [55, 59, 62], b1 + .1, b2 - b1, .16, at=.1); fx(WH + "m:cinematic-wind-swoosh-1471", b1 + .4, .22, 1.2, lp=3000)
rayo_(b2 + .10, .45); mel("xylophone", b2 + .05, [(.05 * i, m, .12) for i, m in enumerate((67, 69, 71, 72, 74, 76, 78, 79, 81, 83, 84, 86))], .20); nota(HARP, 67, b3, .4, .16); nota(CB, 43, bp + .12, .4, .30); fx(PF + "cc0_pop-1", bp + .20, .30, .2); rayo_(bp + .22, .36); nota(GLK, 91, bp + .26, .8, .24)
# ═ RAMIRO ═
lv = w(4, "levanta"); c2 = w(4, "a"); c3 = w(4, "para"); d0 = e(5, .12)
nota(TB, 43, c0, .5, .28); nota(TB, 38, c0 + .5, .4, .26); fuerza(lv - .02, .62); golpe(lv + .62, .16, 1600); pueblo(lv + .9, c2, .24, .30); [fx("ticks_typing/cc0_clock-tick", c2 + .1 + .5 * k, .22, .15, tono=.9) for k in range(int((c3 - c2) / .5))]; campana(w(4, "ocho"), .20, 67, 1.6); acorde(STR, [55, 62], c2, c3 - c2, .10, at=.3)
cama(APL, c3 + .15, d0, .42, lp=6000, f=.12); cama(RIS, c3 + .3, d0, .14, lp=5200, f=.2); fanfarria(c3 + .1, .24, .22, 5, tr=5)
# ═ CLEMENCIA ═
d1 = w(5, "va"); d2 = w(5, "para"); f0 = e(6, .14)
vuelo(d0, .30, 1.4, 4200); viento(d0, d1, .22); mel(HARP, d0 + .05, [(.09 * i, m, .5) for i, m in enumerate((67, 71, 74, 79, 83, 86, 91))], .24); acorde(STR, [55, 62, 67, 71], d0, d1 - d0 + .3, .18, at=.3); cama(MER, d1, d2, .14, lp=4200); pueblo(d1, d2, .25, .24); tela(d1 + .5, .16); fx(PF + "cc0_drag-item", w(5, "mercado") + .2, .12, .2, tono=1.3)
[nota(PZ, m, d2 + .20 * i, .15, .24) for i, m in enumerate((74, 71, 74, 71, 74, 79))]; nota("recorder", 79, d2 + 1.1, .5, .16)
# ═ MARTA ═
g1 = w(6, "si"); mo = w(6, "moneda") + .03; g2 = w(6, "ella"); g3 = w(6, "si", 1); cr = w(6, "cruz"); h0 = e(7, .12)
cuarto(f0, g1, .20); [fx("ticks_typing/cc0_clock-tick", f0 + .15 + .4 * k, .20, .12, tono=1.2) for k in range(4)]; nota(VIB, 71, f0 + .5, .9, .22); nota(VIB, 76, f0 + .9, .9, .20); [nota(PZ, 64, g1 + .22 * k, .1, .14 + .02 * k) for k in range(int((mo - g1) / .22))]; moneda(mo, .50); cuarto(g2, g3, .18); nota(CEL, 83, g2 + .1, .5, .20); nota(CEL, 88, g2 + .35, .8, .20)
[tin(g3 + .10 * k, .07, 4300, .10) for k in range(max(1, int((cr + .05 - g3) / .10)))]; tin(cr + .10, .32, 3900, 1.0); nota(GLK, 88, cr + .12, .8, .22)
# ═ GASPAR ═
k1 = w(7, "la"); k2 = w(7, "y"); k3 = w(7, "porque"); tp = w(7, "tapa"); k4 = w(7, "cada"); i0 = e(8, .12); co = w(7, "con")
mel(PZ, h0, [(0, 64, .3), (.3, 59, .3), (.6, 55, .3)], .24); hielo(co - .02, .55, .8); cama(CAS, k1, tp, .16, lp=3200); cama(AMB + "lumoir_wind_03", k1, i0, .16, lp=1800); nota(CB, 28, k1, 2.6, .44, at=.6); acorde(HN, [40, 47, 52], k1, k2 - k1, .20, at=.7); fx(SD + "m:thin-metal-plate-drop-3158", k1 + 1.0, .08, .5, lp=1800); pasos(k2 + .05, k3, .40, .22, .9, 2400); nota(CL_, 52, k2, .4, .18); nota(CL_, 51, k2 + .5, .7, .18)
tension(k3, tp, .14); hielo(tp + .02, .75, 1.3); acorde(CH, [64, 67, 71], tp + .1, 1.4, .14, at=.3); nota(PZ, 67, k4 + .1, .3, .28); nota(PZ, 71, k4 + .34, .3, .28); nota(PZ, 76, k4 + .58, .5, .30); fx(WH + "just-swoosh__Just_Swoosh", k4 + .6, .08, .3, tono=1.6)
# ═ INÉS ═
l1 = w(8, "menos"); m0 = e(9, .12); m1 = w(9, "un"); n0 = e(10, .14)
cuarto(i0, n0, .22); mel(HARP, i0 + .1, [(.16 * i, m, .9) for i, m in enumerate((64, 71, 76, 79, 83, 88))], .20); fx(SP + "haz_shinesfx", i0 + .8, .14, 1.0, hp=900); acorde(STR, [52, 59, 64], i0, l1 - i0, .10, at=.6); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", l1 - .1, .10, .4, lp=2200); nota(CL_, 58, l1 + .05, .6, .22); nota(CB, 34, l1, 1.4, .26, at=.1)
nota(CE, 52, m0, m1 - m0, .16, at=.6); nota(TR, 64, m0 + .6, m1 - m0 - .5, .10, at=.5); golpe(m1 + .05, .24, 1500); visionS(m1 + .1, n0 - m1, .30)
# ═ SE RIERON; LA FUENTE ═
o0 = e(11, .14); cama(RIS, n0, o0, .26, lp=5200, f=.08); cama(NIN_, n0, o0, .10, lp=4200, f=.08); mel("bassoon", n0 + .05, [(.26 * i, m, .22) for i, m in enumerate((55, 50, 52, 47, 50, 47, 43))], .30); fuente(n0, e(14), .13)
o1 = w(11, "a"); o2 = w(11, "y"); ds = w(11, "despiertas"); o3 = w(11, "yo"); o4 = w(11, "nada"); p0 = e(12, .12)
cama(ARR, o0, o1, .20, lp=7000); mel(HARP, o0 + .05, [(.11 * i, m, .8) for i, m in enumerate((55, 62, 67, 71, 74, 79, 83, 86, 91))], .24); acorde(STR, [55, 62, 67, 71], o0, o1 - o0 + .3, .18, at=.6); brillo(o0 + .2, .16, 1.0, 1.8)
pueblo(o1, o2, .28, .22); vidrio(o1 + .9, .14, 1.3); cama(APL, o1 + .8, o2, .14, lp=5000); fx(SP + "mi_shine_glint.mp3", ds - .05, .22, .9); mel(GLK, ds, [(.08 * i, m, .4) for i, m in enumerate((79, 83, 86, 91))], .24); vuelo(ds, .20, .9, 4200); fx(PF + "cc0_pop-1", ds, .24, .2)
sorbo(o3 + .15, .30); sorbo(o3 + .75, .24); nota(PZ, 55, o3, .3, .3); nota(PZ, 59, o3 + .35, .3, .3); nota(PZ, 62, o3 + .70, .3, .3); vidrio(o3 + .5, .10, .9); mel("bassoon", o4 + .05, [(0, 50, .25), (.28, 49, .25), (.56, 48, .7)], .30); [fx("ticks_typing/cc0_tick-soft", o4 + .3 + .4 * k, .20, .1) for k in range(2)]
# ═ LA FILA ═
p1 = w(12, "por"); p2 = w(12, "el", 1); p3 = w(12, "para"); q0 = e(13, .12)
fx("reverses_rewinds/m:fast-tape-rewind-cinematic-transition-1092", p0, .12, 1.4, lp=4200); vuelo(p0 + .2, .20, 1.3, 2600); [nota(CEL, m, p0 + .12 * i, .2, .18) for i, m in enumerate((91, 88, 86, 83, 79, 76, 79, 83, 86, 88, 91))]
pueblo(p1, p3, .25, .30); cama(FIE, p1, q0, .20, lp=3600); pasos(p1, p3, .27, .16, .8, 1500); acorde(STR, [55, 59, 62, 67], p2, p3 - p2, .14, at=.6); [sorbo(p3 + .35 + .07 * k, .20) for k in range(3)]; [vidrio(p3 + .15 + .05 * k, .07, 1.0 + .1 * k) for k in range(4)]; nota(GLK, 79, p3 + .7, .5, .2); nota(GLK, 83, p3 + .9, .7, .2)
# ═ EL TRAPO ═
q1 = w(13, "me"); tg = w(13, "trabajo") + .16; q2 = w(13, "limpiar"); r0 = e(14, .14)
cama(FIE, q0, q1, .16, lp=3200); cama(RIS, q0 + .2, q1, .10, lp=4200); mel(CL_, q0 + .1, [(0, 64, .3), (.3, 59, .3), (.6, 55, .5), (1.2, 52, .5)], .22); [nota(PZ, 43 + i * 2, q1 + .22 * i, .2, .22) for i in range(int((tg - q1) / .22))]; vuelo(tg, .16, .3); fx(PF + "m:squishing-a-soggy-cloth-shirt-3167", tg + .27, .60, .35, tono=1.1); fx(IM + "m:short-slap-or-clap-2167", tg + .28, .30, .2, tono=.8); nota(TB, 41, tg + .34, .7, .26)
frota(q2, r0, .16, .30); mel(CE, q2, [(0, 52, .5), (.5, 55, .5), (1.0, 54, .8)], .24); chapuzon(q2 + .9, .10, 2)
# ═ LOS FAROLES ═
r1 = w(14, "ellos"); r2 = w(14, "yo"); r3 = w(14, "con"); s0 = e(15, .14)
cama(NOC, r0, e(16), .16); fuente(r0, r2, .08); pasos(r0 + .1, r1, .42, .16, .8, 1300); nota(CE, 40, r0, 2.0, .20, at=.6); rayo_(r1 + .42, .50); vuelo(r1 + .2, .18, 1.4, 3000); mel(CEL, r1 + .1, [(0, 83, .3), (.2, 86, .3), (.4, 91, .5)], .14)
viento(r2, s0, .16); pasos(r2 + .1, s0, .60, .26, .85, 1400, .3); adr(r2 + .1, .62, .28, CE, 6); acorde(STR, [40, 47, 52], r2, r3 - r2, .10, at=1.0); dos(r3 + .25, .30, 2.2); [farol(r3 + .2 + .6 * k, .3) for k in range(3)]
# ═ NINA ═
s1 = w(15, "nina"); s2 = w(15, "a"); s3 = w(15, "nada"); s4 = w(15, "muchas"); t0 = e(16, .14)
nina(s0 + .1, .55, .30, MB, 5); acorde(STR, [55, 59, 62], s0, s1 - s0, .12, at=.6); brillo(s1, .18, 1.0, 1.6); dos(s1 + .1, .26, 1.6); mel(CEL, s2 + .1, [(.22 * i, m, .6) for i, m in enumerate((79, 83, 86, 91, 86, 83))], .18); acorde(STR, [48, 55, 60, 64], s2, s4 - s2, .14, at=.8); nota(MB, 79, s3 + .1, .5, .26); nota(MB, 74, s3 + .4, .8, .24)
nina(s4 + .05, .46, .32, MB, 7); nina(s4 + .05, .46, .14, "ocarina", 7, -12); acorde(STR, [43, 50, 59, 62], s4, t0 - s4, .15, at=.8); pasos(s4 + .1, t0, .58, .24, .85, 1500, .25); pasos(s4 + .38, t0, .58, .16, 1.15, 1900, .25)
# ═ LA TORMENTA ═
ry = w(16, "tormenta") - .10; t1 = w(16, "se"); te = w(16, "techo"); t2 = w(16, "con"); g = w(16, "adentro") + .42; u0 = e(17, .18)
lluvia(t0, g - .02, .34, True, lp=6000, f=.2); viento(t0, g - .02, .26); trueno(ry + .05, .85); nota(CB, 28, t0, t1 - t0, .40, at=.5); tension(t0 + .3, t1, .18, (52, 58, 64)); madera(t1 + .05, .34, .5); madera(te + .2, .40, .42); [fx(IM + "cc0_impact-wood-light", te + .15 + .17 * k, .24 + .05 * k, .2, tono=.6 + .07 * (k % 3), lp=1800, r=.3) for k in range(5)]; nina(t1 + .1, .34, .20, MB, 3); tension(t1, g, .24, (53, 59, 64)); fx(RI + "haz_Dark_Cinematic_Riser_1", g - 1.6, .22, 1.6, ini=0, lp=4200)
derrumbe(g - .10, .95); nota(PI_, 28, g, 2.4, .5)
# ═ AL AMANECER ═
u1 = w(17, "las"); v0 = e(18, .14)
cama(PAJ, u0, v0, .12, lp=5000, f=.4); viento(u0, v0, .14); pasos(u0 + .1, u0 + 1.4, .19, .40, 1.0, 1900); fx(IM + "m:falling-on-undergrowth-390", u0 + 1.55, .26, .6, lp=2400); nota(STR, 64, u0, u1 - u0, .10, at=.8); nota(CE, 40, u0 + .2, 2.6, .20, at=.8); tela(u1 + .2, .20, .8); [nota(MB, m, u1 + .55 + .62 * i, .9, .26 - .05 * i, lp=3000) for i, m in enumerate((71, 74, 79))]; nota(CE, 47, u1 + .3, 2.6, .26, at=.6); dos(u1 + .5, .10, 1.4, -12)
# ═ EL ENTIERRO ═
w0 = e(19, .14); x0 = e(20, .14); x1 = w(20, "esa"); x2 = w(20, "el"); x3 = w(20, "me", 2); fz = w(20, "estaba"); y0 = e(21, .14)
viento(v0, x1, .24); campana(v0 + .15, .24, 52, 3.4); acorde(STR, [40, 47, 55, 59], v0, w0 - v0 + .2, .16, at=.9); nota(CE, 52, w0, 1.0, .20, at=.4); nota(CE, 51, w0 + 1.0, 1.2, .20, at=.4); tela(w0 + .1, .16); [fx("ticks_typing/cc0_tick-soft", x0 + .3 + .3 * k, .22, .1) for k in range(2)]; golpe(x0 + .30, .20, 1500); nota(CB, 28, x0 + .3, 1.4, .36, at=.05)
lluvia(x1, y0, .22, False, lp=3600); [fx(PF + "cc0_page-turn", x1 + .3 + .85 * k, .20, .3, tono=1.5) for k in range(5)]; pueblo(x1 + .05, x2 - .1, .29, .20); fx("reverses_rewinds/m:sci-fi-rewind-woosh-1094", x2 - .10, .12, .4, lp=4200); rayo_(x2 + .52, .50); tela(x2 + .56, .26); mel("bassoon", x2 + .9, [(0, 50, .3), (.3, 47, .5)], .24)
pueblo(x3, fz, .30, .18, mel_=False); mel(CL_, x3 + .1, [(0, 74, .5), (.6, 71, .5), (1.2, 67, .6)], .18); nota(CB, 34, x3 + .7, 1.4, .24, at=.4); cama(RIS, fz, y0, .10, lp=3600); [nota(GLK, m, fz + .05 + .16 * i, .5, .20) for i, m in enumerate((79, 83, 86, 91))]; nota(TR, 63, fz + .5, y0 - fz, .12, at=.8)
# ═ LA CUENTA ═
y1 = w(21, "un"); y2 = w(21, "otro"); y3 = w(21, "y", 1); z0 = e(22, .14); z1 = w(22, "cuando"); z2 = w(22, "bajo"); aa = e(23, .16)
viento(y0, aa, .20); [fx("ticks_typing/cc0_clock-tick", y0 + .2 + .62 * k, .20 + .012 * k, .15, tono=.7) for k in range(int((z0 - y0) / .62))]; tic(y0 + .2, y1, .31, .18, (40, 47, 40, 52)); tic(y1, z0, .31, .24, (40, 47, 52, 47, 43, 47, 51, 47)); acorde(STR, [40, 47], y0, y1 - y0, .12, at=1.4)
for t_, m in ((y1, 64), (y2, 67), (y3, 71)): nota(TI, 40, t_, .7, .42); nota(PI_, m - 24, t_, 1.8, .34); nota(HN, m - 12, t_, 1.4, .18, at=.1); golpe(t_, .10, 1400)
rayo_(y1 + .9, .14); fx(IM + "m:factory-metal-hard-hit-2980", y2 + 1.0, .10, .5, tono=.6, lp=1400); moneda(w(21, "moneda") - .05, .30); tension(y3, z1, .22, (52, 58, 64)); nota(TR, 71, z0, z1 - z0, .14, at=1.0); latido(z1 + .05, .8); latido(z1 + .29, .6); golpe(z2 + .1, .24, 1700); nota(CB, 28, z2 + .1, 1.6, .44, at=.03); nota(CE, 51, z2 + .1, 1.4, .24, at=.1)
# ═ EL SUSURRO ═
ab = w(23, "cerre", 1); jc = w(23, "ventanas") + .10; ac = w(23, "me"); ad = w(23, "y"); ae = e(24, .12); af = e(25, .30); ag = e(26, .12); ah = e(27, .16)
cama(NOC, aa, ae, .12, lp=3600); cama(AMB + "m:campfire-burning-crackles-1329", aa, ac, .10, lp=3600); fx(PF + "haz_Door_Squeak_Reverb", aa + .2, .22, .7, tono=.9, lp=3200); puertazo(aa + 1.0, .42); cerrojo(aa + 1.25, .30); cortina_ = [fx(PF + "m:cloth-slide-out-1898", ab + .1 + .5 * k, .34, .5, tono=.8) for k in range(2)]; fx(IM + "cc0_dry-thud", jc, .30, .2, tono=.8); tela(ac + .1, .36, .7); madera(ac + .4, .08, .9); nota(CE, 40, aa + .1, 3.0, .22, at=.8); nota(CE, 43, ab, 2.0, .20, at=.6); nota(CB, 28, ac, ad - ac + .4, .26, at=.6); cuarto(ad, ah, .10); nota(TR, 52, ad, ae - ad, .10, at=1.4); latido(ad + .8, .4); latido(ad + 1.04, .3)
[fx("ticks_typing/cc0_clock-tick", af + .35 + .85 * k, .12, .15, tono=.6) for k in range(4)]; cama(NOC, ag, ah, .06, lp=2600)
# ═ UNA LUZ ═
ai = w(27, "se") + .02; pr = w(27, "encendio") + .15; aj = e(28, .14); ak = S(28) + 1.15; al = e(29, .10); am = e(30, .14); an = w(30, "todos")
nota(CB, 28, ah, ai - ah, .24, at=1.0); tela(ah + .8, .14); fx("clicks/m:on-or-off-light-switch-tap-2585", pr, .50, .2, r=.5); nota(VIB, 76, pr + .02, 2.0, .30, r=.7); nota(CEL, 88, pr + .02, 1.6, .20, r=.7); nota(CB, 28, pr + .05, aj - pr, .40, at=.3); tension(pr + .2, aj, .16, (52, 59))
timbre(aj + .10); timbre(aj + .75); timbre(aj + 1.20) if ak - aj > 1.7 else None; latido(ak + .5, .7); latido(ak + .74, .5); fx("clicks/lumoir_tap_03", ak - .05, .30, .1); cama(AMB + "m:male-crowd-whispering-voices-455", ak + .2, am, .05, lp=1800, f=.4); nota(CE, 40, ak, al - ak, .20, at=.3)
nota(CE, 47, al, am - al, .22, at=.6); nota(PI_, 40, am - .5, 1.0, .20)
fx(RI + "haz_Dark_Cinematic_Riser_2", an - 1.0, .20, 1.3, ini=0, lp=4200) if an > 1 else None
r_ = np.random.default_rng(4); [fx("clicks/m:on-or-off-light-switch-tap-2585", an - .15 + 2.1 * (k / 30) ** .8, .30 + .1 * r_.random(), .12, tono=.85 + .4 * r_.random(), r=.5) for k in range(30)]
for i, m in enumerate((52, 59, 64, 67, 71, 76, 79, 83)): nota(STR, m, an + .22 * i, END - .5 - an - .22 * i, .15, at=.5)
acorde(HN, [40, 47, 52], an + .3, END - .8 - an, .30, at=1.4); acorde(CH, [52, 59, 64, 71], an + .8, END - 1.0 - an, .22, at=1.0); nota(CB, 28, an, END - .6 - an, .60, at=.6); nota(TI, 40, an, .8, .5); nota(TI, 40, an + .9, .8, .55); dos(END - 1.45, .34, 1.2); golpe(END - 1.45, .30, 2200); nota(TI, 40, END - .36, .4, .7); sub(END - .36, .9)
mezclar("poderes_1_p1.m4a", silencios=((g + .35, u0, .25), (af + .1, ah - .1, .12), (am - .1, an - .05, .3)), corte=END - .03, musica=-6.8, gfx=.64)
