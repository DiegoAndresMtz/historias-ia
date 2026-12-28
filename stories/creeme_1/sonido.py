"""Sonido de «Necesito que me creas», parte 1. Fa mayor / re menor. Tres ideas: la mentira que se vuelve verdad (barrido de brillo + celesta, siempre igual), el piano de la mamá (fa-la-do-si♭-la, la primera mentira) y el vals de la mansión.
Cuando Samuel «muere» el mismo brillo suena frío y el piano pasa a menor. Los pasos del segundo piso van solos, sin música. Portazo y se apaga la casa.
Uso: python3 stories/creeme_1/sonido.py → remo/public/creeme_1_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
from sonido_creeme import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
# ═ 1 · Gancho ═
v1 = w(0, "vuelve") + .30; ay = w(0, "Ayer") - .12; mu = w(0, "muerto") - .02; a5 = S(1) - .12
fx(IM + "m:deep-dark-horror-drum-557", 0, .42, 1.6, lp=1400, sal=.8); nota(CB, 38, 0, 1.8, .42, at=.05); acorde(TR, [50, 53, 57], 0, v1, .26, at=.5)
verdad(v1, .56); acorde(HN, [53, 60, 65], v1, .8, .30, at=.05); vals(v1 + .1, mu - .05, .30, .22); cuarto(ay, mu, .4)
fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", mu - .10, .26, .5, lp=3000); golpe(mu + .03, .34, 2800); sub(mu + .02, .9); nota(PI_, 38, mu + .02, 1.8, .46); nota(PI_, 45, mu + .02, 1.6, .30); cuarto(mu + .1, a5, .6)

# ═ 2 · El piano ═
b1 = w(1, "le") - .1; b2 = w(1, "cuando") - .12; pa = w(1, "había", 1); b4 = S(2) - .06; ns = [53, 60, 57, 60, 55, 60, 58, 60]
cama(AMB + "m:loud-children-crowd-outdoors-448", a5, b2, .13, lp=1500, f=.15); t = a5 + .05; i = 0
while t < b2 - .1: nota(PZ, ns[i % 8], t, .25, .30 if i % 4 == 0 else .22); t += .20; i += 1
mel(CL_, w(1, "siete") - .1, [(0, 72, .2), (.2, 74, .2), (.4, 77, .5)], .18); mel(MB, w(1, "piano") - .1, [(0, 77, .3), (.15, 81, .5)], .22)
cuarto(b2, b4, .5); pasos(b2 + .05, b2 + 1.0, .17, .34, 1.25, 2400, .2); nota(CE, 53, b2, 1.2, .20, at=.4); verdad(pa, .50); mama(w(1, "piano", 1) + .32, .27, .46); mama(w(1, "piano", 1) + .32 + .27 * 7.2, .27, .30)

# ═ 3 · La regla ═
c1 = w(2, "alguien") - .1; cr = w(2, "creerlo") + .02; c2 = S(3) - .05; c3 = S(4) - .1
cama(calle, b4, c2, .30, lp=2600, f=.08); t = b4 + .05; i = 0
while t < c2 - .05: nota(PZ, [50, 57, 53, 57, 46, 53, 50, 53][i % 8], t, .22, .28 if i % 4 == 0 else .20); t += .21; i += 1
nota(TI, 38, c1, .8, .28); verdad(cr + .1, .34); cuarto(c2, c3, .4); mel(CB, c2, [(0, 38, .3), (.32, 41, .3), (.64, 40, .3), (.96, 38, .3), (1.28, 37, .8)], .46); mel(PZ, c2, [(0, 50, .3), (.32, 53, .3), (.64, 52, .3), (.96, 50, .3), (1.28, 49, .6)], .34); nota(CL_, 69, w(3, "muy"), .9, .16, at=.1)

# ═ 4 · Rico ═
ri = w(4, "rico") - .02; d1 = w(4, "dije", 1) - .1; mi = w(4, "mía") - .02; d3 = w(4, "y") - .12; d4 = S(5) - .06
cama(calle, c3, d1, .30, lp=2600, f=.06); nota(TI, 41, c3, .8, .30); verdad(ri, .50); fx(SD + "m:money-bag-drop-1989", ri + .15, .22, .8); [fx(PF + "m:paper-quick-movement-2380", ri + .1 + .13 * k, .10, .3, tono=1 + .1 * k) for k in range(4)]
cama(AMB + "m:sub-urban-ambience-and-birds-371", d1, d3, .30, f=.08); acorde(STR, [50, 57, 62, 65], d1, mi - d1, .20, at=.5); verdad(mi, .60); fx(IM + "m:deep-dark-horror-drum-557", mi, .40, 1.2, lp=1200, sal=.6); acorde(HN, [53, 57, 60, 65], mi, 1.1, .36, at=.04)
vals(d3, S(8) - .3, .30, .24); mel(CEL, d3 + .1, [(0, 77, .4), (.48, 81, .4), (.96, 84, .7)], .20); fx(PF + "m:a-couple-of-glasses-clink-154", w(4, "mía", 1), .12, .6)

# ═ 5 · Samuel ═
e1 = w(5, "samuel") - .1; e2 = S(6) - .12; e4 = S(8) - .1; e5 = w(8, "pero") - .1; e6 = w(8, "no") - .14; e7 = S(9) - .2
cuarto(d4, e7, .4); mel(CE, e1, [(0, 57, .5), (.48, 60, .5), (.96, 65, 1.4)], .28, at=.08); fx(PF + "m:cloth-slide-out-1898", w(5, "amigo") - .1, .30, .3); fx(IM + "m:short-slap-or-clap-2167", w(5, "amigo") + .12, .16, .15, lp=2400)
acorde(STR, [53, 60, 65], e2, e4 - e2, .13, at=.6); mel(CEL, e2 + .1, [(0, 84, .5), (.5, 81, .8)], .14)
nota(CB, 38, e4, 1.1, .46, at=.05); nota(PI_, 50, w(8, "mentira") - .02, 1.4, .34); nota(PI_, 49, w(8, "mentira") + .25, 1.2, .28); mel(CEL, e5 + .1, [(0, 77, .3), (.18, 81, .3), (.36, 84, .3), (.54, 89, .7)], .24); fx(IM + "cc0_dry-thud", e5 + .55, .26, .15, tono=.9); fx(IM + "cc0_dry-thud", e5 + 1.0, .24, .15, tono=.9); acorde(TR, [50, 53, 58], e6, e7 - e6, .22, at=.5)

# ═ 6 · La inspectora ═
to = w(9, "tocó") - .05; g1 = w(9, "inspectora") - .15; g2 = w(9, "el") - .1; g3 = S(10) - .16; g4 = S(11) - .16; g6 = S(12) - .25; g7 = S(13) - .1; g8 = S(14) - .1; h0 = S(15) - .14
cama(casa, e7, g6, .42, f=.2); toctoc(to, .85); nota(CB, 38, to + .1, 2.2, .34, at=.2); pasos(e7 + .1, to, .30, .24, .8, 1300)
fx(PF + "haz_Door_Squeak_Reverb", g1 - .05, .24, .9, tono=.8, lp=2600); cama(noche, g1 + .1, h0, .22, lp=5000, f=.3); acorde(TR, [50, 53, 56], g1, g2 - g1 + .3, .30, at=.6); fx(PF + "m:cloth-slide-out-1898", w(9, "faltaba") - .2, .24, .3); fx(CL + "m:metal-click-1122", w(9, "faltaba"), .10, .2); mel(CE, g2, [(0, 38, .9), (.95, 41, .9), (1.9, 40, 1.3)], .34, at=.05)
t = g3
while t < g6 - .1: latido(t, .34); t += .92
nota(CB, 37, g3, 2.6, .30, at=.4); mel(CEL, g4 + .1, [(0, 77, .4), (.42, 81, .6)], .12); fx(PF + "m:a-couple-of-glasses-clink-154", g4 + .95, .07, .4); acorde(TR, [49, 52, 56], w(11, "detrás") - .1, g6 - w(11, "detrás") + .1, .30, at=1.6); nota(TI, 38, w(11, "puerta") - .02, 1.0, .34)
nota(PI_, 38, w(12, "murió") - .02, 2.2, .44); nota(PI_, 41, w(12, "murió") - .02, 2.0, .22); sub(w(12, "murió"), .5)
verdad(F(13) - .02, .46, True); latido(g8 - .3, .5); latido(g8 + .05, .4); nota(CB, 36, w(14, "creyó") - .05, 1.4, .46); nota(TR, 57, w(14, "creyó") - .05, h0 - w(14, "creyó"), .28, at=.5)

# ═ 7 · El sofá vacío ═
h1 = w(15, "el") - .06; h2 = w(15, "en") - .1; ne = w(15, "negra") - .05; h3 = S(16) - .06
fx(PF + "haz_Door_Squeak_Reverb", h0, .16, .4, tono=1.0, lp=2400); fx(IM + "m:wood-hard-hit-2182", h0 + .22, .42, .5, lp=1200); cuarto(h0 + .3, h3, .8); brillo(h1 + .2, .16, .7, 1.4); fx(WH + "m:ghostly-whoosh-passing-2623", h1 - .1, .26, 1.4, lp=2400, tono=.8)
mama(h2 - .1, .36, .34, True); acorde(STR, [50, 53, 57], h2, 2.4, .14, at=1.0); nota(PI_, 38, ne, 1.6, .42); sub(ne, .6); nota(TI, 38, ne, 1.0, .30)

# ═ 8 · Nadie le cree ═
i1 = S(17) - .1; i2 = w(17, "a", 1) - .08; i3 = w(17, "a", 2) - .08; i4 = w(17, "pero") - .12; i5 = S(18) - .14; t = h3 + .05; k = 0; q = .225
while t < i4 - .05:
    nota(PZ, [50, 57, 53, 57, 46, 53, 50, 57][k % 8] + (0 if t < i1 else 2 if t < i2 else 3 if t < i3 else 5), t, .2, .30 if k % 4 == 0 else .22); t += q; q = max(.125, q * .985); k += 1
cuarto(h3, i1, .4); cama(AMB + "m:sub-urban-ambience-and-birds-371", i1, i2, .24, f=.05); cama(calle, i2, i4, .40, lp=2800, f=.05); cama(AMB + "m:big-crowd-talking-loop-364", i3, i4 + .3, .30, f=.08); [vuelo(z - .12, .16, .4, 3500) for z in (i1, i2, i3)]; nota(TI, 43, i3, .6, .28)
fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", i4 - .1, .12, .4, lp=2200); cama(noche, i4, i5, .20, f=.2); cama(AMB + "m:big-crowd-talking-loop-364", i4 + .2, i5, .16, lp=900, f=.3); mel(CE, i4 + .1, [(0, 57, .8), (.8, 56, .8), (1.6, 53, .8), (2.4, 50, 1.4)], .34, at=.08)

# ═ 9 · La mamá de Samuel ═
j1 = w(18, "su") - .3; pt = w(18, "mamá") - .12; j2 = S(19) - .16; j3 = S(20) - .18; j4 = S(21) - .16; j5 = S(22) - .22; cre = w(20, "creyó") + .02
cama(noche, i5, j4, .34, f=.3); pasos(i5 + .1, j1, .40, .36, .85, 1500, .2); acorde(STR, [50, 57, 62], i5, 3.0, .15, at=1.2); toctoc(j1 + .02, .6, 2, .16); fx(PF + "haz_Door_Squeak_Reverb", pt - .05, .24, .9, tono=.75, lp=2600)
mama(j2 + .2, .44, .20, True); [latido(z, .30) for z in (j3 + .1, j3 + .9)]; acorde(TR, [50, 53, 57], j3, cre - j3, .22, at=1.0); verdad(cre, .52); acorde(STR, [53, 57, 60, 65], cre, 1.1, .22, at=.3)

# ═ 10 · En el segundo piso ═
cuarto(j4, j6 := w(22, "no") - .16, .8); ps = [w(21, "segundo") + .1, w(21, "piso") + .05, w(21, "sonaron"), w(21, "sonaron") + .32, w(21, "pasos") + .02, w(21, "pasos") + .34, w(21, "pasos") + .66]
for n, z in enumerate(ps): g = .55 + .08 * n; fx(IM + "cc0_dry-thud", z, g, .3, tono=.62, lp=700, r=.5); fx(IM + "m:falling-on-undergrowth-390", z + .02, g * .10, .3, lp=900, tono=.7, r=.4); fx(PF + "haz_Door_Squeak_Reverb", z + .05, .05, .3, tono=.6 + .05 * (n % 3), lp=1500) if n % 2 else None
nota(CB, 38, j4 + .1, 2.8, .26, at=1.2); acorde(CH, [50, 53, 57], j5, 1.8, .26, at=.8); nota(CB, 32, j5, 2.6, .44, at=.3); fx(IM + "m:terror-sweep-of-darkness-2630", j5 - .1, .22, 1.6, lp=1800)
cie = w(22, "entrar") + .62; acorde(TR, [49, 50, 56], j6, cie - j6, .34, at=1.2); fx(PF + "haz_Door_Squeak_Reverb", cie - .42, .20, .4, tono=1.1, lp=2600)
fx(IM + "m:scary-slam-3130", cie - .02, .9, 1.2, lp=2600, r=.3); fx(IM + "m:wood-hard-hit-2182", cie, .7, .6, lp=1100); fx(IM + "cc0_dry-thud", cie, .9, .3, tono=.5, lp=420); sub(cie, .9)
apa = cie + 1.25; cama(noche, cie + .1, END - .05, .40, f=.1); fx(PF + "m:light-switch-sound-2579", apa - .02, .5, .3); nota(PI_, 38, apa + .02, 1.4, .42); nota(PI_, 41, apa + .02, 1.2, .22); nota(CB, 26 + 12, apa, 1.2, .3)
mezclar("creeme_1_p1.m4a", silencios=((mu + .5, a5 - .05, .5), (cie - .06, cie - .01, .1)), corte=END - .02, musica=-5.5)
