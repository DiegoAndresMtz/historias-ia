"""Sonido de «Necesito que me creas», parte 3. Casi todo es la voz, viento de colina y un latido que se va apagando. El piano de la mamá vuelve en menor mientras Iván desaparece y en mayor cuando «alguien» le cree;
en la última frase, el mismo acorde se tuerce y suena el vals de la mansión. Uso: python3 stories/creeme_3/sonido.py → remo/public/creeme_3_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_creeme import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q);
def viento(a, b, g=.30, lp=1100): cama(AMB + "lumoir_wind_03", a, b, g, lp=lp, f=.3)
def parpadeo(t, g=.2): fx(CL + "synth__glass_tick_2800hz", t, g * .25, .1, r=.5); brillo(t - .05, g * .6, .62, .8)
def zumbido(a, b, g=.34): d = b - a; q = np.arange(int(d * SR)) / SR; x = (np.sin(2 * np.pi * 55 * q) + .5 * np.sin(2 * np.pi * 82.6 * q) + .25 * np.sin(2 * np.pi * 116.5 * q + 2 * np.sin(q * .9))) * (1 + .15 * np.sin(q * 2.1)); cama(x / 2, a, b, g, lp=500, f=.4)
def escalon(t, g=.7): fx(IM + "cc0_dry-thud", t, g, .3, tono=.60, lp=700, r=.45); fx(IM + "m:falling-on-undergrowth-390", t + .02, g * .10, .3, lp=900, tono=.7, r=.4)

# ═ 1 · Si me estás viendo ═
a2 = S(1) - .20; viento(0, a2, .42); cama(noche, 0, a2, .22, f=.05); parpadeo(1.12, .34); nota(CB, 38, 0, 2.6, .34, at=.05); acorde(STR, [50, 57, 62], 0, a2, .20, at=.6); [latido(z, .46) for z in (.3, 1.25, 2.2, 3.1, 4.0)]; mel(PI_, .1, [(0, 69, .8), (.7, 65, .8), (1.4, 62, 1.4)], .30); fx(PF + "m:cloth-slide-out-1898", w(0, "tengo") - .1, .16, .3)
# ═ 2 · Nunca nací ═
b1 = w(1, "y") - .1; cr = w(1, "creyó") + .02; b2 = w(1, "desde") - .12; c0 = S(2) - .18; cuarto(a2, b2, .5); zumbido(a2, b2, .36); mama(a2 + .1, .33, .24, True); verdad(cr, .44, True); nota(PI_, 38, cr + .1, 1.6, .40)
cama(calle, b2, c0, .22, lp=1600, f=.15); pasos(b2 + .05, c0, .56, .30, 1.0, 1700, .3); mel(CE, b2, [(0, 57, 1.0), (.95, 53, 1.2)], .30, at=.1); parpadeo(w(1, "desapareciendo") - .1, .3); brillo(w(1, "desapareciendo"), .20, .58, 1.6)
# ═ 3 · Las puertas y la plaza ═
d1 = w(2, "grité") - .12; d2 = w(2, "nadie") - .12; e0 = S(3) - .16; ce = d1 - 1.05; cama(calle, c0, e0, .36, lp=3200, f=.06); t = c0; i = 0
while t < d1 - .05: nota(PZ, [50, 57, 53, 57, 49, 56, 53, 56][i % 8], t, .2, .30 if i % 4 == 0 else .20); t += .21; i += 1
fx(PF + "m:cloth-slide-out-1898", c0 + .2, .16, .2); fx(PF + "m:cloth-slide-out-1898", c0 + .7, .16, .2, tono=1.1); fx(seno(988, .10), ce - .05, .10, ini=0, r=.2); fx(seno(1318, .16), ce + .06, .10, ini=0, r=.2); fx(soplo(.5, 400, 2600, 9, .3), ce, .26, ini=0, r=.15)
cama(AMB + "m:big-crowd-talking-loop-364", d1, e0, .38, lp=3000, f=.06); acorde(TR, [50, 53, 56, 59], d1, d2 - d1, .30, at=.5); fx(soplo(.9, 500, 2400, 15, .15), d1 + .05, .16, ini=0, r=.8); acorde(STR, [50, 57], d2, e0 - d2, .18, at=.4); nota(CE, 45, d2, 1.4, .30, at=.2)
# ═ 4 · Él sí me ve ═
f0 = S(4) - .18; f1 = w(4, "solo") - .14; g0 = S(5) - .16; h0 = S(6) - .16; i0 = S(7) - .20; cama(calle, e0, f0, .20, lp=900, f=.2); cama(calle, f0, i0, .12, lp=700, f=.3); zumbido(e0 + .4, i0, .34); nota(TI, 38, w(3, "él") - .02, 1.4, .36); acorde(CH, [50, 53, 57], w(3, "él") - .1, 1.6, .20, at=.6)
mel(CE, f1, [(0, 50, 1.1), (1.1, 53, 1.4)], .28, at=.12); [latido(z, g) for z, g in ((g0 + .1, .5), (g0 + 1.0, .44), (g0 + 1.75, .40))]; nota(PI_, 50, w(6, "noche") - .02, 2.0, .36); nota(PI_, 38, w(6, "noche") - .02, 2.0, .36); nota(PI_, 53, w(6, "noche") + .2, 1.6, .20); cama(noche, h0 + .5, S(12) - .2, .24, f=.6)
# ═ 5 · La verdad ═ (primera vez sin truco: piano solo)
i1 = w(7, "le") - .12; j0 = S(8) - .20; k0 = S(9) - .16; k1 = w(9, "pensé") - .12; l0 = S(10) - .18; m0 = S(11) - .18; m1 = S(12) - .20
mel(PI_, i0, [(0, 62, .9), (.8, 65, .9), (1.6, 69, 1.4)], .28); mel(PI_, i1, [(0, 67, .8), (.6, 65, 1.0)], .28); acorde(STR, [50, 57, 62], i1, 2.0, .14, at=.8); mel(PI_, j0 + .1, [(0, 69, .9), (.9, 65, .9), (1.8, 62, .9), (2.7, 60, 1.2)], .30); mel(PI_, j0 + .1, [(0, 50, 1.6), (1.8, 46, 1.6)], .24); acorde(STR, [46, 53, 62], j0 + 1.8, 2.0, .16, at=.6)
mel(CE, k0, [(0, 57, 1.0), (.9, 60, 1.6)], .34, at=.1); acorde(STR, [53, 57, 60, 65], k1, l0 - k1, .24, at=.8); mel(PI_, k1 + .1, [(0, 72, .7), (.6, 77, 1.2)], .28); fx(PF + "m:cloth-slide-out-1898", k1 + .4, .16, .3)
l1 = w(10, "ahora") - .12; nq = w(10, "nadie") - .1; zumbido(l0 + .4, m0, .36); nota(CB, 37, l1, 2.6, .30, at=.6); acorde(TR, [49, 50, 56], nq, m0 - nq, .28, at=.6); nota(PI_, 38, nq + .1, 1.8, .42); sub(nq + .1, .6); pasos(w(10, "crea") + .1, m0 + .9, .40, .32, .9, 1500, .35)
viento(m0, m1, .34); [latido(m0 + .3 + 1.15 * k, .40 - .07 * k) for k in range(3)]; mel(CE, m0 + .1, [(0, 45, 1.6), (1.6, 41, 1.6)], .32, at=.2); parpadeo(w(11, "nadie") + .1, .28)
# ═ 6 · La cámara ═
n0 = S(13) - .18; en = w(13, "cámara") - .02; n1 = w(13, "y") - .1; n2 = w(13, "el", 1) - .1; n3 = w(13, "la") - .1; n4 = w(13, "los") - .1; o0 = S(14) - .20; viento(m1, n2, .30); acorde(STR, [53, 57, 62], m1, n0 - m1, .20, at=1.2); mel(PI_, w(12, "fuera") - .1, [(0, 65, .6), (.45, 69, .6), (.9, 72, 1.2)], .28)
fx(CL + "m:metal-click-1122", en, .40, .2); fx(seno(1318, .12), en + .12, .12, ini=0, r=.25); acorde(STR, [50, 57, 62, 65], n1, n2 - n1, .20, at=.6)
mama(n2 + .02, .16, .36); brillo(n2, .20, 1.0, .8); vuelo(n2 - .1, .12, .3, 3600); toctoc(n3 + .02, .75, 3, .17); vuelo(n3 - .1, .12, .3, 3600); nota(CB, 37, n3, 1.0, .36); vuelo(n4 - .1, .12, .3, 3600); [escalon(n4 + .27 + .42 * k, .8) for k in range(4)]; zumbido(n4, o0, .36)
# ═ 7 · Solo una persona ═
o1 = w(14, "solo") - .12; p0 = S(15) - .16; q0 = S(16) - .55; ya = w(16, "ya") + .10; r0 = S(17) - .22; r1 = F(17) + .45; u1 = w(18, "te") - .12; v0 = S(19) - .30; v1 = F(19) + .30
viento(o0, q0 + 1, .30); mama(o0 + .1, .42, .26, True); acorde(STR, [50, 53, 57], o1, p0 - o1, .18, at=1.2); [latido(z, g) for z, g in ((p0 + .1, .42), (p0 + 1.15, .32), (p0 + 2.3, .22))]; nota(MB, 77, p0 + 1.0, 1.0, .12)
fx(PF + "m:cloth-slide-out-1898", q0 + .2, .20, .3); verdad(ya, .42); acorde(STR, [53, 60, 65, 69, 72], ya, r1 - ya, .24, at=1.2); mama(ya + .3, .34, .30); mel(CEL, r0, [(0, 81, .5), (.4, 84, .5), (.8, 89, 1.2)], .24); acorde(CH, [53, 60, 65], r0, 1.8, .20, at=.6)
# ═ 8 · Una última cosa ═
bo = v1 + .55; x1 = v1 + 1.35; viento(r1, v1, .26); cr2 = w(18, "crees"); acorde(STR, [53, 57, 60], r1, cr2 - r1, .16, at=.4); nota(CB, 37, cr2, 2.6, .40, at=.4); acorde(TR, [49, 53, 56], cr2, u1 - cr2 + 1.2, .20, at=.8); zumbido(u1, v1, .40); mel(PZ, u1, [(0, 49, .3), (.5, 52, .3), (1.0, 50, .3), (1.5, 49, .4)], .26); [latido(z, .5) for z in (v0 - .55, v0 + .1)]
ex = w(19, "existió"); nota(PI_, 37, ex + .1, 2.4, .50); nota(PI_, 44, ex + .1, 2.0, .28); fx(IM + "m:deep-dark-horror-drum-557", ex + .15, .60, 1.6, lp=1200, sal=.9); sub(ex + .15, .8); verdad(ex + .45, .30, True)
verdad(bo, .40, True); vals(v1 + .1, END - .5, .36, .24); mel(CEL, x1, [(0, 77, .4), (.48, 81, .4), (.96, 84, .6)], .22); fx(PF + "m:a-couple-of-glasses-clink-154", x1 + .75, .20, .7); nota(PI_, 41, END - .5, .45, .44); nota(CB, 41, END - .5, .45, .44)
mezclar("creeme_3_p1.m4a", silencios=((F(15) + .3, q0, .55), (F(18) + .5, S(19) - .03, .5)), corte=END - .02, musica=-5.5)
