"""Sonido de «Necesito que me creas», parte 2. Samuel no tiene música: tiene un zumbido grave, sus pasos y silencio alrededor. El brillo de la mentira ahora es de él y suena frío (menor y más lento).
El piano de la mamá suena de verdad detrás de la puerta y se corta a mitad de la frase; al final vuelve, incompleto, cuando él desaparece. Uso: python3 stories/creeme_2/sonido.py → remo/public/creeme_2_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_creeme import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
def escalon(t, g=.7): fx(IM + "cc0_dry-thud", t, g, .3, tono=.60, lp=700, r=.45); fx(IM + "m:falling-on-undergrowth-390", t + .02, g * .10, .3, lp=900, tono=.7, r=.4)
def zumbido(a, b, g=.34): d = b - a; q = np.arange(int(d * SR)) / SR; x = (np.sin(2 * np.pi * 55 * q) + .5 * np.sin(2 * np.pi * 82.6 * q) + .25 * np.sin(2 * np.pi * 116.5 * q + 2 * np.sin(q * .9))) * (1 + .15 * np.sin(q * 2.1)); cama(x / 2, a, b, g, lp=500, f=.4)
def piano(a, b, v=.42, q=.27, lp=None, r=.3):                            # la pieza que toca la mamá
    M = [(77, 1), (81, 1), (84, 2), (82, 1), (81, 1), (79, 2), (76, 1), (79, 1), (82, 2), (81, 1), (79, 1), (77, 2)]; B = [(53, 60), (57, 60), (48, 58), (48, 55), (53, 57)]; t = a; i = 0; c = 0
    while t < b - .03:
        m, u = M[i % 12]; nota(PI_, m, t, min(u * q * 1.5, b - t), v, lp=lp, r=r)
        for k in range(u):
            if t + k * q < b - .03: nota(PI_, B[(c // 4) % 5][c % 2], t + k * q, min(q * 1.6, b - t - k * q), v * .55, lp=lp, r=r)
            c += 1
        t += u * q; i += 1

# ═ 1 · Volvió ═
a1 = w(0, "y") - .10; a2 = S(1) - .16; zumbido(0, a2, .42); fx(IM + "m:deep-dark-horror-drum-557", 0, .5, 1.6, lp=1300, sal=.8); [escalon(.15 + .44 * k + .32, .75) for k in range(int((a1 - .3) / .44))]; acorde(CH, [50, 53, 57], 0, a1, .24, at=1.0)
[latido(a1 + .1 + .62 * k, .5) for k in range(3)]; nota(PI_, 50, w(0, "dije") - .02, 1.4, .40); nota(PI_, 49, w(0, "dije") + .22, 1.3, .32); acorde(TR, [49, 50, 56], a1, a2 - a1, .26, at=1.0)
# ═ 2 · La regla ═
b1 = w(1, "con") - .1; b2 = w(1, "maté") - .05; b3 = w(1, "con", 1) - .1; tr = w(1, "traje") - .05; cr = w(1, "cree") + .05; c0 = S(2) - .16
cama(calle, a2, b1, .30, lp=2600, f=.05); t = a2 + .05; i = 0
while t < b1 - .05: nota(PZ, [50, 57, 53, 57, 46, 53, 50, 53][i % 8], t, .22, .32 if i % 4 == 0 else .22); t += .20; i += 1
verdad(cr, .42); vals(b1, b2 - .04, .32, .20); cuarto(b1, b3, .5); verdad(b2, .44, True); fx(WH + "m:ghostly-whoosh-passing-2623", b2 - .15, .34, 1.2, lp=2400, tono=.8); nota(PI_, 38, b2, 1.4, .44); sub(b2, .7)
zumbido(b3, c0 + .1, .34); verdad(tr, .46, True); fx(IM + "m:deep-dark-horror-drum-557", tr, .50, 1.4, lp=1200, sal=.8); acorde(CH, [50, 53, 57, 62], tr, c0 - tr, .32, at=.2)
# ═ 3 · Bajó las escaleras ═
c1 = w(2, "era") - .12; c2 = w(2, "pero") - .12; pa = w(2, "parpadeaba"); d0 = S(3) - .2; d1 = S(4) - .16; d2 = S(5) - .22; d3 = S(6) - .16
cama(casa, c0, d3, .34, f=.2); [escalon(c0 + .02 + .40 * k + .28, .85) for k in range(int((c1 - c0 - .1) / .40) + 1)]; zumbido(c1, d3, .40); nota(CE, 38, c1, 2.4, .34, at=.3); nota(CEL, 74, c2 + .3, .9, .10); [fx(CL + "synth__glass_tick_2800hz", pa + .25 + .9 * k, .04, .1, r=.5) for k in range(2)]
acorde(TR, [50, 51], d0, d1 - d0, .22, at=1.6); latido(d1 + .2, .45); latido(d1 + 1.0, .45); nota(PI_, 50, w(5, "dijiste") - .02, 1.4, .26); nota(PI_, 38, w(5, "año") - .02, 2.0, .46); nota(PI_, 44, w(5, "año") - .02, 1.8, .24); sub(w(5, "año"), .7)
# ═ 4 · Le ofrecí todo ═
e1 = w(6, "le", 1) - .1; e2 = w(6, "una") - .1; e3 = w(6, "lo") - .1; e4 = w(6, "solo") - .12; g0 = S(7) - .18; g1 = w(7, "tú") - .14; h0 = S(8) - .16; po = w(7, "podía") + .05
mel(CE, d3, [(0, 57, .7), (.6, 56, .9)], .30, at=.06); t = e1; i = 0; q = .20
while t < g0 - .1: nota(PZ, [53, 60, 57, 60, 55, 60, 58, 60, 50, 57, 53, 57][i % 12], t, .2, .32 if i % 4 == 0 else .22); t += q; q = max(.13, q * .988); i += 1
brillo(e1 + .1, .34); fx(SD + "m:money-bag-drop-1989", e1 + .2, .26, .7); [fx(PF + "m:paper-quick-movement-2380", e1 + .15 + .14 * k, .12, .3, tono=1 + .1 * k) for k in range(6)]; brillo(e2 + .2, .22, 1.1); acorde(HN, [53, 57, 60], e2 + .1, .8, .24, at=.06); mel(CL_, e3, [(0, 72, .3), (.3, 74, .3), (.6, 77, .6)], .20); cama(noche, d3, g0, .26, f=.2)
cuarto(g0, h0, .6); zumbido(g0, h0, .42); nota(CB, 38, g1, 3.0, .32, at=1.0); fx(WH + "m:slow-sweeping-swoosh-163", po - .3, .26, .9, lp=2400, tono=.7); mel(CEL, po, [(0, 74, .5), (.16, 77, .5), (.32, 80, .5), (.48, 86, 1.2)], .30); brillo(po, .36, .66, 1.8); fx(IM + "m:deep-dark-horror-drum-557", po + .1, .5, 1.4, lp=1200, sal=.8)
# ═ 5 · Le mentí ═
h1 = w(8, "aquel") - .12; h2 = w(8, "y") - .1; cy = w(8, "creyó") + .02; i0 = S(9) - .16
latido(h0 + .15, .6); latido(h0 + .75, .6); acorde(TR, [49, 50, 56], h0, h1 - h0, .28, at=.6); fx("reverses_rewinds/m:fast-tape-rewind-cinematic-transition-1092", h1 - .12, .12, .5, lp=2600); cuarto(h1, i0, .5); mel(MB, h1 + .1, [(0, 77, .4), (.4, 81, .4), (.8, 84, .8)], .26); acorde(STR, [53, 60, 65], h1, h2 - h1, .18, at=.5); verdad(cy, .48); nota(PI_, 38, cy + .35, 1.4, .36)
# ═ 6 · La colina ═
i1 = w(9, "le") - .12; j0 = S(10) - .16; j1 = w(10, "ahí") - .12; k0 = S(11) - .18; na = w(10, "nada") + .4; va = w(11, "colina") + .10; k1 = w(11, "solo") - .12; l0 = S(12) - .16
cama(noche, i0, l0, .34, lp=5200, f=.2); zumbido(i0, k0, .34); pasos(i0 + .1, i1 + .1, .48, .42, .85, 1500, .25); pasos(i1, i1 + 1.0, .36, .30, 1.2, 2200, .2); mel(CE, i0, [(0, 45, 1.2), (1.2, 48, 1.4)], .32, at=.15); acorde(TR, [50, 53, 56], j0, k0 - j0, .22, at=2.0); verdad(na, .36, True)
nota(PI_, 62, k0 + .1, 1.0, .24); verdad(va, .52, True); fx(WH + "m:ghostly-whoosh-passing-2623", va - .2, .46, 1.6, lp=2200, tono=.7); fx(IM + "m:deep-dark-horror-drum-557", va, .55, 1.4, lp=1100, sal=.8); sub(va, .8); cama(AMB + "lumoir_wind_03", k1, l0 + .2, .44, lp=1200, f=.2); mel(PI_, k1 + .1, [(0, 57, .8), (.6, 56, 1.4)], .28)
# ═ 7 · Me lo fue quitando ═ (el mismo compás, sin apuro)
l1 = w(12, "todo") - .04; l2 = w(12, "sin") - .12; l3 = w(12, "sin", 1) - .12; l4 = w(12, "y") - .12; l5 = w(12, "quién") - .14; m0 = S(13) - .18; cama(calle, l0, m0, .24, lp=2200, f=.15); t = l0; i = 0
while t < m0 - .05: nota(CE, [38, 45, 41, 45, 36, 43, 40, 43][i % 8], t, .40, .38 if i % 4 == 0 else .28); nota(PI_, [62, 65, 69, 65, 60, 64, 67, 64][i % 8], t, .5, .20); t += .38; i += 1
verdad(l1, .48, True); [fx(IM + "cc0_dry-thud", l2 + .25 + .58 * k, .42, .2, tono=.85, lp=1100, r=.25) for k in range(4)]; acorde(CH, [50, 57, 62], l4, m0 - l4, .24, at=1.2); acorde(STR, [50, 57, 62, 65], l4, m0 - l4, .26, at=1.0); cama(AMB + "m:big-crowd-talking-loop-364", l4, m0, .20, lp=2200, f=.3); fx(IM + "m:deep-dark-horror-drum-557", w(12, "muerte"), .5, 1.4, lp=1200, sal=.8)
# ═ 8 · La casa de mi mamá ═
m1 = w(13, "la") - .12; m2 = w(13, "adentro") - .12; n0 = S(14) - .16; to = w(14, "toqué") - .05; n1 = w(14, "el") - .1; de = w(14, "detuvo") - .05; o0 = S(15) - .2; o1 = S(16) - .16
pasos(m0, m1, .17, .50, 1.05, 1900, .25); pasos(m1, m2, .20, .40, 1.1, 1900, .25); fx(soplo(.3, 700, 3000, 5, .4), m0 + .3, .12, ini=0); fx(soplo(.3, 700, 3000, 6, .4), m0 + .95, .12, ini=0); t = m0; i = 0
while t < m1: nota(STR, [50, 50, 53, 50, 56, 50, 53, 50][i % 8], t, .12, .40); t += .13; i += 1
cama(noche, m1, o1 + 6, .28, f=.2); piano(m1 + .2, m2, .20, .27, 900, .5); piano(m2, n0, .46); piano(n0, n1, .22, .27, 900, .5); toctoc(to, .95, 3, .27); piano(n1, de, .46); nota(PI_, 73, de, 1.2, .12); cuarto(de, o0, .9)
fx(PF + "haz_Door_Squeak_Reverb", o0 - .02, .22, .8, tono=.85, lp=2600); acorde(STR, [53, 57, 60, 65], o0 + .2, 2.4, .20, at=1.0); mel(MB, o0 + .4, [(0, 77, .5), (.45, 81, .5), (.9, 84, 1.0)], .18)
# ═ 9 · ¿A quién busca? ═
o2 = S(17) - .2; o3 = F(17) + .10; q0 = S(18) - .16; q1 = w(18, "samuel") - .14; r0 = S(19) - .22; r1 = S(20) - .30; ne = F(20) - .10; r2 = S(21) - .22; r3 = w(21, "a") - .1; r4 = F(21) + .12; ce = r4 + .75
acorde(STR, [53, 57, 60], o1, 1.8, .18, at=.6); mel(PI_, o1 + .1, [(0, 77, .5), (.45, 81, .5), (.9, 84, 1.0)], .24); nota(CEL, 80, o2 + 1.6, .8, .10); nota(CB, 37, w(17, "quién") - .1, 2.2, .40, at=.3); latido(o3, .7); nota(TR, 57, o3 - .4, q0 - o3 + .4, .26, at=.5)
cuarto(q0, r2, .6); zumbido(q0 + .4, r2, .44); fx(IM + "m:deep-dark-horror-drum-557", q1 + .05, .60, 1.5, lp=1200, sal=.8); acorde(TR, [49, 50, 56], q0, r0 - q0, .28, at=1.4); fx(PF + "m:a-couple-of-glasses-clink-154", w(18, "tomando"), .10, .4); fx(PF + "m:cloth-slide-out-1898", w(18, "café") - .3, .12, .3)
nota(CB, 36, r0, 3.0, .34, at=.8); acorde(CH, [48, 51, 56], w(19, "nunca") - .1, 1.6, .22, at=.8); cama(filt(np.random.default_rng(3).normal(0, 1, int((ne - r1) * SR)), "low", 300) * .1, r1, ne, .10, f=.2)
verdad(ne, .60, True); nota(PI_, 38, ne + .1, 2.0, .50); sub(ne + .05, .9); fx(WH + "m:ghostly-whoosh-passing-2623", ne, .42, 1.6, lp=2200, tono=.7)
# ═ 10 · Me miré las manos ═
acorde(TR, [50, 53, 56], r2, r4 - r2, .24, at=1.5); [latido(r2 + .2 + .95 * k, .55 - .10 * k) for k in range(4)]; brillo(r3, .30, .6, 2.0); fx(soplo(2.6, 900, 5200, 13, .6), r3, .10, ini=0, r=.6)
mama(r4 - .1, .34, .34, True); fx(PF + "haz_Door_Squeak_Reverb", ce - .55, .16, .5, tono=.8, lp=2200); fx(IM + "m:wood-hard-hit-2182", ce, .55, .5, lp=1000, r=.3); fx(IM + "cc0_dry-thud", ce, .6, .3, tono=.55, lp=500); cama(noche, r4, END - .05, .30, f=.2); fx(soplo(1.4, 600, 3600, 17, .75), END - 1.4, .22, ini=0, r=.5)
mezclar("creeme_2_p1.m4a", silencios=((w(5, "año") + .5, d3 - .05, .5), (r1 + .5, S(20) - .02, .35)), corte=END - .02, musica=-5.5)
