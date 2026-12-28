"""Sonido de «Nadie se mueve», parte 2. El chasquido de la criatura vuelve de la parte 1: la tuya suena aguda; la de ella, más grave. La música de la fiesta sale del tocadiscos y sigue sonando cuando todos se quedan quietos.
Después de «No te muevas» solo queda un chasquido, muy cerca: no se sabe de cuál de los dos sale. Uso: python3 stories/nadie_se_mueve_2/sonido.py → remo/public/nadie_se_mueve_2_p1.m4a"""
import sys, os, math; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q); rg = np.random.default_rng(4)
STR, PZ, CB, CE, PI_, TR, CH, TI, CEL, MB, AC, HN = "string_ensemble_1", "pizzicato_strings", "contrabass", "cello", "piano", "tremolo_strings", "choir_aahs", "timpani", "celesta", "music_box", "accordion", "french_horn"
def mel(inst, t, L, v, **k):
    for d, m, u in L: nota(inst, m, t + d, u, v, **k)
_b = real(IM + "cc0_impact-wood-light"); _b = np.pad(_b, (0, max(0, 5200 - len(_b))))[:5200]; _ck = [filt(np.interp(np.arange(0, 5200, 1.7 + .25 * i), np.arange(5200), _b), "band", [500, 5200]) for i in range(4)]; _ck = [x / np.abs(x).max() * np.exp(-np.arange(len(x)) / SR * 60) for x in _ck]
def cri(t, g, n=7, lp=None, r=.6, tono=1.0):                             # chasquido que acelera y frena, como una lengua o un hueso
    q = t
    for i in range(n): x = _ck[(i * 7 + n) % 4]; x = x if tono == 1 else np.interp(np.arange(0, len(x), tono), np.arange(len(x)), x); fx(x, q, g * (.45 + .55 * math.sin((i + .8) / n * math.pi)), lp=lp, r=r, ini=0, sal=.01); q += .13 - .085 * math.sin((i + .5) / n * math.pi) + .012 * rg.random()
ELLA_ = .62                                                              # la de ella, más grave
def ojo(t, g=.5, tono=1.0): fx(PF + "haz_Door_Squeak_Reverb", t, g * .55, .16, tono=2.6 * tono, hp=900, r=.35); fx(_ck[1], t, g * .8, r=.4, ini=0)
def viento(a, b, g=.25, lp=900): cama(AMB + "lumoir_wind_03", a, b, g, lp=lp, f=.25)
def pisada(t, g=.8): fx(IM + "cc0_dry-thud", t, g, .3, tono=.42, lp=360, r=.35); sub(t, g * .7); fx(IM + "m:falling-on-undergrowth-390", t + .02, g * .30, .6, lp=900, tono=.7, r=.4)
def rompe(t, g=.6): fx(IM + "m:wood-hard-hit-2182", t, g, .5, tono=.8, r=.35); [fx(IM + "cc0_impact-wood-light", t + .03 * k + .02 * rg.random(), g * .5, .1, tono=.7 + .9 * rg.random(), r=.3) for k in range(7)]; fx(IM + "m:falling-on-undergrowth-390", t + .55, g, 1.0, lp=1800, tono=.7, r=.35); fx(IM + "cc0_dry-thud", t + .60, g, .3, tono=.45, lp=420)
ini = lambda n: S(n) - .10; calle, ciudad = AMB + "m:street-ambience-with-walking-people-375", AMB + "haz_Urban_City_Ambience_2.mp3"

# ═ 1 · gancho ═
a1, a2 = 1.02, 1.72; a3 = w(0, "mirando") - .12; tD = w(0, "detrás") - .08; b0 = ini(1)
fx(IM + "m:deep-dark-horror-drum-557", 0, .55, 1.6, lp=1400, sal=.8); viento(0, b0, .34); acorde(TR, [50, 51, 57], 0, b0, .30, at=.6); ojo(.34, .75); ojo(a1 + .20, .75, 1.12); ojo(a2 + .28, .9, .9); sub(a2 + .30, .6); nota(CB, 38, a3, 2.2, .46, at=.2); cri(tD - .10, .75, 9); acorde(CH, [50, 56, 57], tD, b0 - tD, .34, at=.3)
# ═ 2 · lo que ya sabes ═
b1 = ini(2); b2 = w(2, "se") - .10; tQ = w(2, "quietos") - .04; b3 = w(2, "esa") - .12; tL = w(2, "lleva") - .02; b4 = ini(3); c0 = ini(4)
t = b0 + .05; i = 0
while t < b1 - .08: nota(PZ, [57, 64, 61, 64, 54, 61, 57, 61][i % 8], t, .2, .34 if i % 4 == 0 else .24); t += .17; i += 1
mel("clarinet", b0 + .1, [(0, 76, .2), (.34, 78, .2), (.68, 81, .3), (1.02, 78, .2), (1.36, 76, .3), (1.7, 73, .4)], .24); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", b1 - .10, .22, .45, lp=3000)
latido(b1 + .1, .45); latido(b1 + .85, .45); nota(CB, 37, b1, 1.4, .34, at=.2); cama(calle, b2, tQ + .03, .9, f=.02); pasos(b2, tQ, .16, .34, 1.3); golpe(tQ, .45, 4200); viento(tQ, c0, .28)
acorde(TR, [49, 52, 56], b3 - .3, tL - b3 + .3, .38, at=.6); pasos(b3, tL - .3, .15, .44, 1.2); cri(tL - .55, .6, 6); fx(WH + "m:deep-air-woosh-2604", tL - .15, .6, .5, lp=1600); fx(IM + "m:hard-horror-hit-drum-565", tL + .10, .60, 1.3, lp=1700, sal=.8); sub(tL + .1, .9)
pasos(b4, c0, .42, .30, .9, 1300); [pisada(b4 + .28 + .84 * k, .32) for k in range(3)]; cri(w(3, "detrás") - .05, .55, 7); nota(CE, 38, b4, 2.0, .36, at=.2)
# ═ 3 · quieto ═
c1 = ini(5); t1 = w(5, "diez") - .1; t2 = w(5, "una") - .1; d0 = ini(6)
acorde(TR, [50, 53, 56], c0, c1 - c0, .26, at=1.0); [latido(c0 + .2 + .95 * k, .42) for k in range(3)]; cama(soplo(3.2, 200, 1400, 4, .5), c0 + .2, c1 + .1, .10, f=.2); cri(w(4, "ellos") - .2, .34, 5, lp=2600)
for k, z in enumerate((c1, t1, t2)): fx(IM + "cc0_impact-wood-light", z, .34, .2, tono=1.9, r=.5); fx(IM + "cc0_impact-wood-light", z + .42, .24, .2, tono=1.6, r=.5); vuelo(z - .12, .16, .35, 3800); nota(PI_, [50, 53, 57][k], z, 1.4, .30)
fx(AMB + "m:sub-urban-ambience-and-birds-371", t2, .5, .9, ini=3, hp=1500) ; viento(c1, d0, .22)
# ═ 4 · los ojos del vecino ═
m1 = w(6, "te") - .10; m2 = w(6, "mira", 1) - .10; m3 = w(6, "te", 1) - .10; m4 = w(6, "mira", 3) - .10; e0 = ini(7); e1 = ini(8); viento(d0, e1, .26); acorde(STR, [50, 57], d0, 3.0, .14, at=1.0)
for z, k in ((w(6, "mueve") - .05, 1.0), (w(6, "ojos") + .0, 1.1), (m1, .95), (m2, 1.15), (m3, .95), (m4, 1.15), (m4 + .5, 1.0), (m4 + .6, 1.15)): ojo(z, .55, k)
for z, m in ((m1, 57), (m2, 62), (m3, 57), (m4, 65)): nota(PI_, m, z, 1.2, .26); nota(CEL, m + 12, z, .8, .10)
nota(CE, 50, e0, 1.8, .34, at=.2); nota(CE, 57, w(7, "vayas") - .1, 1.6, .30, at=.15)
# ═ 5 · le sirves ═
f0 = ini(9); f1 = w(9, "eres") - .12; g0 = ini(10); h0 = ini(11); tTu = w(10, "vayas") - .05; tVa = w(10, "va") - .06
mel(PI_, e1 + .05, [(0, 62, .7), (.5, 65, .7), (1.0, 64, 1.0), (1.8, 57, 1.4)], .30); acorde(STR, [50, 53, 57], e1, 2.8, .16, at=.8); viento(e1, g0, .22)
acorde(TR, [49, 50, 56], f0, f1 - f0, .30, at=.8); cri(f0 + .5, .5, 8); fx(PF + "m:cloth-slide-out-1898", f0 + .75, .24, .4, tono=.7); nota(CB, 37, f0, 2.0, .36, at=.2)
arp = [50, 57, 62, 65, 62, 57]; t = f1; i = 0
while t < g0 - .05: nota(PI_, arp[i % 6], t, .4, .26 if i % 6 == 0 else .19); t += .21; i += 1
acorde(STR, [50, 57, 62, 65], f1, g0 - f1, .22, at=.8); pasos(f1, g0, .42, .30, 1.0, 1800, .3)
fx(IM + "cc0_dry-thud", tTu + .22, .5, .18, tono=1.1, r=.3); pisada(tVa + .30, .75); cri(tVa + .5, .42, 5); nota(CB, 38, g0, 2.0, .34, at=.2)
# ═ 6 · te vas ═
h1 = w(11, "y", 1) - .1; i0 = ini(12); oy = w(12, "oyes") - .1; j0 = ini(13); su = w(13, "suelta") - .1; j1 = ini(14); j2 = w(14, "un") - .1; j3 = w(14, "un", 1) - .1; k0 = ini(15); l0 = ini(16)
fx(IM + "cc0_dry-thud", w(11, "un") + .22, .6, .18, tono=1.0, r=.35); fx(IM + "cc0_dry-thud", w(11, "otro") + .18, .6, .18, tono=1.1, r=.35); viento(h0, i0, .25); pasos(h1, i0, .42, .30, 1.0, 1700, .3); [pisada(h1 + .2 + .84 * k, .40) for k in range(3)]
mel(CE, h0, [(0, 50, 1.0), (.95, 53, .9), (1.8, 57, 1.0), (2.8, 55, 1.4)], .34, at=.08); acorde(STR, [50, 57, 62], h1, i0 - h1, .20, at=.8)
cama(AMB + "m:sounds-of-the-river-and-birds-2453", i0, l0, .20, lp=1400, f=.5); viento(i0, l0, .20); pasos(i0, oy, .42, .30, 1.1, 1900, .3); mel(CE, i0, [(0, 53, 1.3), (1.25, 57, 1.2)], .28, at=.1); nota(PI_, 74, oy, 1.6, .20); nota(PI_, 81, w(12, "primera") - .1, 1.6, .20)
acorde(STR, [53, 60, 65], j0, 2.2, .20, at=1.0); fx(soplo(2.0, 300, 3400, 9, .35), su - .1, .42, ini=0, r=.6); fx(soplo(1.7, 500, 2600, 12, .4), su + .15, .28, ini=0, r=.6); acorde(STR, [53, 60, 65, 69], su, j1 - su + .3, .34, at=.5); mel(PI_, su, [(0, 77, .5), (.3, 81, .5), (.6, 84, 1.4)], .30); cama(ciudad, su + .4, k0, .34, lp=3000, f=.6)
cama(AMB + "m:people-indoors-ambience-2981", j1, j2, .30, f=.05); mel(CEL, j1, [(0, 77, .2), (.18, 79, .2), (.36, 81, .4)], .24)
la = w(14, "ladra")
def ladra(t, g=.6): n_ = int(.17 * SR); q = np.arange(n_) / SR; f = 420 * np.exp(-q * 5) + 120; ph = np.cumsum(f) / SR * 2 * np.pi; x = (np.tanh(3 * np.sin(ph) + 1.6 * np.sin(2.02 * ph)) + .35 * np.random.default_rng(int(t * 90)).normal(0, 1, n_)) * np.exp(-q * 17) * np.minimum(1, q / .008); fx(filt(x, "band", [260, 3200]), t, g * .5, ini=0, r=.25)
[ladra(z) for z in (j2 + .20, la - .14, la + .14)]; mel(PZ, j2, [(0, 53, .2), (.2, 60, .2), (.4, 57, .2), (.6, 60, .2)], .30); cama(AMB + "m:loud-children-crowd-outdoors-448", j3, k0, .30, lp=3400, f=.06); pasos(j3, k0, .16, .30, 1.6, 2600); mel(CEL, j3, [(0, 77, .15), (.15, 81, .15), (.3, 84, .15), (.45, 89, .4)], .24)
mel(PI_, k0 + .05, [(0, 69, .6), (.45, 65, .6), (.9, 62, 1.6)], .32); nota(CE, 38, k0, 1.9, .34, at=.2); acorde(STR, [50, 53, 57], k0, 1.9, .20, at=.4); cri(w(15, "volver") + .1, .24, 5, lp=2400)
# ═ 7 · semanas ═
l1 = w(16, "cada") - .1; w3 = (l1 - l0) / 3; qu = w(16, "queda") - .05; n0 = ini(17); n1 = ini(18); n2 = w(18, "con") - .1; o0 = ini(19); t = l0; i = 0
while t < qu: nota(CE, [50, 57, 53, 57, 48, 55, 53, 57][i % 8], t, .24, .34 if i % 4 == 0 else .24); t += .21; i += 1
mel("clarinet", l0, [(0, 69, .4), (.42, 72, .4), (.84, 74, .8), (1.68, 72, .4), (2.1, 69, .8)], .24); pasos(l0, l1, .21, .28, 1.2, 2200); cama(AMB + "m:sub-urban-ambience-and-birds-371", l0, l0 + w3, .35, f=.04); viento(l0 + w3, l0 + 2 * w3, .5, 2400); viento(l0 + 2 * w3, l1, .25, 700); [vuelo(l0 + w3 * k - .1, .14, .3, 3600) for k in (1, 2)]; cama(calle, l1, qu + .02, .6, f=.03)
golpe(qu, .34, 3800); viento(qu, o0, .24); nota(CB, 38, qu, 2.0, .30, at=.2); mel(PZ, n0, [(0, 50, .3), (.42, 53, .3), (.84, 56, .5)], .30); mel(MB, n0 + .1, [(0, 77, .4), (.4, 76, .4), (.8, 72, .7)], .22)
acorde(STR, [53, 57, 60], n1, n2 - n1, .20, at=1.0); mel(PI_, n1 + .1, [(0, 65, .8), (.7, 69, .8), (1.4, 72, 1.2), (2.4, 70, 1.0)], .26); fx(AMB + "m:campfire-burning-crackles-1329", n1 + .5, .10, 2.4, lp=3000)
fx(PF + "m:paper-quick-movement-2380", n2 + .02, .42, .4); mel(PI_, w(18, "gracias") - .05, [(0, 72, .6), (.14, 77, 1.2)], .30); acorde(STR, [50, 57, 62], w(18, "no") - .1, 1.6, .20, at=.3); nota(PI_, 62, w(18, "detenga") - .02, 1.5, .28); nota(PI_, 38, w(18, "detenga") - .02, 1.5, .34)
# ═ 8 · la mujer ═
o1 = w(19, "ves") - .12; p0 = ini(20); q0 = ini(21); q1 = w(21, "levanta") - .12; q2 = w(21, "y") - .1; r0 = ini(22); dt = w(22, "detrás") - .15; r1 = ini(23); ac = w(23, "acaba") - .1; r2 = w(23, "lo") - .1; r3 = w(23, "detrás") - .1; s0 = ini(24)
bosq = AMB + "m:forest-birds-chirp-ambiance-69"; cama(bosq, o0, r0 + .5, .30, f=.3); pasos(o0, o1, .42, .30, 1.0, 1700); [pisada(o0 + .2 + .84 * k, .40) for k in range(4)]; nota(CB, 38, o0, 2.4, .30, at=.4); nota("clarinet", 74, o1 + .2, 1.3, .20, at=.1)
pasos(p0, q1, .40, .24, 1.3, 2400); mel(PI_, p0, [(0, 62, .6), (.4, 65, .6), (.8, 69, .9)], .24); acorde(STR, [53, 57, 62], q0, 2.2, .18, at=1.0); mel(PI_, q0, [(0, 72, .6), (.6, 74, .8)], .26); vuelo(q1 + .1, .14, .3, 4200); acorde(STR, [53, 60, 65, 69], q2, r0 - q2 + .2, .30, at=.4); mel(CEL, q2, [(0, 77, .4), (.3, 81, .4), (.6, 84, .9)], .28)
acorde(STR, [53, 60, 65], r0, dt - r0, .20, at=.1); nota(CB, 32, r0 + .3, 2.6, .48, at=1.0); acorde(TR, [49, 50, 55, 56], dt - .3, r1 - dt + .3, .40, at=.5); cri(dt, .75, 9, tono=ELLA_); fx(IM + "m:deep-dark-horror-drum-557", dt + .1, .50, 1.4, lp=1200, sal=.7)
nota(CEL, 84, r1 + .1, .5, .14); fx(soplo(.45, 700, 4200, 31, .3), ac, .30, ini=0, r=.2); acorde(TR, [50, 53, 56, 59], ac, s0 - ac, .38, at=.5); latido(ac + .1, .5); cri(r3, .75, 9); fx(IM + "m:hard-horror-hit-drum-565", r3 + .1, .45, 1.2, lp=1500, sal=.7); viento(r0, s0 + 8, .24)
# ═ 9 · nadie grita ═
s1 = w(24, "los") - .1; t0 = ini(25); u1 = w(25, "te") - .1; u2 = w(25, "y") - .1; tq = w(25, "quieta") - .05; v0 = ini(26); w0 = ini(27); tl = w(27, "llevan") + .05; x0 = ini(28); ah_ = w(28, "ahora") - .4; y0 = ini(29)
fx(IM + "m:short-slap-or-clap-2167", s0 + .30, .30, .2, lp=1400, tono=.8); [latido(s0 + .3 + .62 * k, .46) for k in range(12)]; nota(CB, 38, s0, 3.0, .34, at=.4); acorde(TR, [50, 56], s1, t0 - s1, .24, at=.8)
fx(PF + "m:cloth-slide-out-1898", w(25, "señala") - .15, .30, .3); fx(PF + "m:cloth-slide-out-1898", w(25, "señala", 1) - .15, .30, .3, tono=1.2); mel(PZ, t0, [(0, 50, .3), (.62, 53, .3)], .36); mel(PZ, u1, [(0, 56, .3), (.62, 57, .3)], .36); golpe(tq, .30, 3000); nota(PZ, 62, tq, .4, .42)
mel(PZ, v0, [(k * .21, 50 + (k * 3) % 7, .2) for k in range(7)], .28); mel(CEL, w(26, "entenderlo") + .05, [(0, 77, .3), (.1, 82, .3), (.2, 86, .9)], .30)
[fx(PF + "m:cloth-slide-out-1898", w0 + .13 * k, .10, .12, tono=2.2) for k in range(8)]; fx(WH + "m:deep-air-woosh-2604", tl - .14, .62, .45, lp=2000); fx(IM + "m:short-slap-or-clap-2167", tl + .04, .5, .25, lp=1700, tono=.6); sub(tl + .05, .6); cri(tl + .5, .5, 6, tono=ELLA_)
viento(x0, y0 + 9, .28); acorde(TR, [49, 50, 56, 57], x0, y0 - x0, .34, at=2.0); cri(ah_, .55, 7); cri(ah_ + .55, .60, 7, tono=ELLA_); nota(TI, 38, w(28, "ellas") - .02, 1.4, .46)
# ═ 10 · ellas ═
y1 = w(29, "la", 1) - .1; z0 = ini(30); aa = ini(31); ab = w(31, "oyes", 1) - .1; acn = ini(32) - .05; ad = ini(33); ae = w(33, "y") - .1; af = ini(34); ah = ini(35)
pisada(y0 + .52, 1.1); pisada(y1 + .52, 1.1); cri(y0 + .7, .42, 5); cri(y1 + .7, .45, 5, tono=ELLA_)
[latido(z0 + .1 + .58 * k, .5) for k in range(5)]; fx(WH + "m:ghostly-whoosh-passing-2623", z0 + .9, .50, 1.6, lp=2200, tono=.7, r=.4); fx(IM + "cc0_impact-wood-light", w(30, "gota") + .1, .10, .1, tono=2.6, r=.6)
[rompe(aa + q, .5 + .08 * k) for k, q in enumerate((.05, .5, .95, 1.35))]; acorde(TR, [44, 45, 51], aa, ab - aa, .34, at=.5)
_gr = lambda f, d, sem: filt(np.tanh(4 * np.sin(np.cumsum(f * (1 + .25 * np.sin(np.arange(int(d * SR)) / SR * 21) + .2 * np.random.default_rng(sem).normal(0, 1, int(d * SR)))) / SR * 2 * np.pi)) * np.sin(np.pi * np.arange(int(d * SR)) / (d * SR)) ** .5, "band", [90, 2600])
fx(_gr(82, 1.5, 3), ab + .05, .34, ini=0, r=.5); fx(_gr(133, 1.2, 5), ab + .4, .28, ini=0, r=.5); [cri(ab + q, .7, 6, tono=k) for q, k in ((.02, 1.0), (.4, ELLA_), (.8, 1.0), (1.1, ELLA_))]; [fx(IM + "m:hard-horror-hit-drum-565", ab + q, .50, .8, lp=1700, sal=.4) for q in (.12, .62, 1.22)]; fx(IM + "m:scary-slam-3130", acn - .10, .7, .6, lp=1500)
viento(acn + .4, ah, .22, 700); nota(PI_, 50, w(32, "nada") + .05, 2.4, .26); cama(bosq, ad + .3, ah, .26, f=.8)
t = ad; k = 0
while t < ae: fx(IM + "cc0_impact-wood-light", t, .16, .1, tono=1.7, r=.4); t += .19; k += 1
mel(CE, ad, [(0, 45, 1.4), (1.3, 50, 1.6)], .28, at=.2); acorde(TR, [50, 53], ae, af - ae, .28, at=1.6); fx(PF + "m:cloth-slide-out-1898", w(33, "volteas") - .1, .26, .4, tono=.8); acorde(STR, [53, 57, 62], af, ah - af, .24, at=.6); mel(PI_, af + .05, [(0, 65, .8), (.8, 69, .8), (1.6, 72, 1.6)], .28)
# ═ 11 · vuelves ═
ai = ini(36); aj = w(36, "pero") - .1; ak = ini(37); al = ini(38); am = ini(39); mv = w(39, "mueve") - .12; an = ini(40); ap = w(40, "es") - .1; aq = ini(41)
cama(ciudad, ah, ak, .26, lp=2400, f=.4); pasos(ah, aj, .42, .26, 1.1, 1900); pasos(ah + .12, aj, .42, .20, 1.35, 1900); mel(PI_, ah + .05, [(0, 65, .5), (.42, 69, .5), (.84, 72, .5), (1.26, 77, 1.4), (2.6, 76, .5), (3.0, 72, 1.2)], .30); acorde(STR, [53, 60, 65, 69], ah, 2.8, .24, at=.6); acorde(STR, [50, 57, 62, 65], ai, 3.0, .20, at=.5); fx(PF + "m:cloth-slide-out-1898", aj + .4, .22, .3); nota(MB, 77, aj + .5, .8, .18); nota(MB, 76, aj + 1.1, 1.0, .18)
viento(ak, mv, .32); acorde(TR, [50, 51, 57], ak, am - ak, .30, at=1.6); nota(CB, 38, ak, 3.2, .34, at=.6); latido(al + .08, .75); latido(al + .62, .75); acorde(TR, [49, 50, 56], al, mv - al, .22, at=.3)
def bate(a, b, v=.32, q=.235):
    pr = [(41, 65, 69, 72), (46, 65, 70, 74), (48, 64, 67, 72), (41, 65, 69, 72)]; t = a; i = 0
    while t < b - .04:
        c = pr[(i // 4) % 4]; nota(PZ, c[0] + (7 if i % 4 == 2 else 0), t, .3, v) if i % 2 == 0 else [nota(PZ, m, t, .16, v * .55) for m in c[1:]]; t += q; i += 1
acorde(STR, [53, 60, 65, 69], mv, an - mv, .38, at=.06); mel(CEL, mv, [(0, 77, .3), (.1, 81, .3), (.2, 84, .3), (.3, 89, .9)], .32); fx(AMB + "m:sub-urban-ambience-and-birds-371", mv, .5, 1.8); bate(mv + .1, aq - .05); cama(AMB + "m:huge-crowd-cheering-victory-462", an, aq, .50, lp=4200, ini=1.0, f=.10); mel(HN, an, [(0, 65, .4), (.47, 69, .4), (.94, 72, .9), (1.88, 74, .4), (2.35, 72, .4), (2.82, 77, 1.3)], .34); fx(SD + "m:clear-firework-explosions-2994", ap, .22, 2.0, lp=4000)
# ═ 12 · la fiesta (la música sale del tocadiscos y no se detiene) ═
ar = w(41, "suena") - .1; tq1 = w(42, "quieto") - .16; tq2 = w(43, "hijo") - .02; tq3 = w(43, "toda") - .1; aw = ini(44); ax = w(44, "y") - .1; ay = ini(45); be = ini(46); bg = ini(48); bj = ini(50) - .05; bl = S(51) - .1
VA = [(0, 72, 1), (1, 77, 1), (2, 81, 1), (3, 79, 2), (5, 77, 1), (6, 76, 1), (7, 79, 1), (8, 82, 1), (9, 81, 3), (12, 74, 1), (13, 77, 1), (14, 82, 1), (15, 81, 2), (17, 79, 1), (18, 77, 1), (19, 76, 1), (20, 74, 1), (21, 72, 3)]; BA = [(41, 65, 69), (48, 64, 70), (48, 64, 70), (41, 65, 69), (46, 65, 70), (41, 65, 69), (48, 64, 70), (41, 65, 69)]
def disco(a, b, v, lp=None, q=.262, t0=None, r=.2):                      # vals del tocadiscos: siempre en la misma cuenta
    t0 = a if t0 is None else t0; n = 0
    while t0 + n * 24 * q < b:
        z = t0 + n * 24 * q
        for d, m, u in VA:
            if a - .02 <= z + d * q < b - .03: nota(AC, m, z + d * q, min(u * q * .95, b - z - d * q), v, lp=lp, r=r)
        for j in range(24):
            if a - .02 <= z + j * q < b - .03: c = BA[j // 3]; nota(PZ, c[0], z + j * q, .3, v * 1.0, lp=lp, r=r) if j % 3 == 0 else [nota(AC, m - 0, z + j * q, .12, v * .34, lp=lp, r=r) for m in c[1:]]
        n += 1
cama(AMB + "m:big-crowd-talking-loop-364", aq, tq1 + .1, .34, f=.2); cama(AMB + "m:big-crowd-talking-loop-364", tq1, tq3 + .15, .22, lp=2200, f=.1); disco(aq, tq1, .40, t0=aq); disco(tq1, tq3 + .1, .30, 2600, t0=aq); disco(tq3 + .1, be, .26, 1700, t0=aq, r=.45); disco(be, bl - .05, .14, 1100, t0=aq, r=.6)
cama(filt(np.random.default_rng(8).normal(0, 1, int((bl - tq3 + .3) * SR)), "band", [1800, 6000]) * .05, tq3, bl, .20, f=.4)
nota(CB, 37, tq1, 1.6, .44, at=.05); golpe(tq1, .28, 2600); nota(CB, 36, tq2, 1.6, .44, at=.05); [fx(IM + "cc0_dry-thud", tq3 + .10 * k, .22, .15, tono=.9 + .05 * k, lp=900, r=.3) for k in range(6)]; sub(tq3 + .55, .8); viento(aw, bl, .20, 700); nota(CB, 32, ax, 2.8, .46, at=.6); acorde(TR, [49, 50, 56], ax, ay - ax, .24, at=.6)
az = w(45, "te") - .1; ba = w(45, "la") - .1; bc = w(45, "te", 1) - .1
for z, k in ((w(45, "mueve") - .1, 1.0), (w(45, "ojos") - .05, 1.1), (az, .95), (ba, 1.15), (bc, .95)): ojo(z, .62, k)
nota(PI_, 50, az, 1.4, .30); nota(PI_, 56, ba, 1.4, .30); nota(PI_, 50, bc, 1.4, .30); nota(PI_, 49, w(45, "ti", 1) - .1, 1.6, .34); acorde(TR, [49, 50, 55], ay, be - ay, .20, at=2.5)
# ═ 13 · quedó una ═
bf = ini(47); al_ = w(46, "alerta") - .35; bh = w(48, "llovió") - .1; pe = w(49, "persona") - .2; bk = w(50, "y") - .1; apr = w(50, "aprieta") - .05
vib = np.sign(seno(150, .34)) * .6 * np.minimum(1, np.arange(int(.34 * SR))[::-1] / 900); [fx(filt(vib, "low", 900), be + q, .26, ini=0, r=.1) for q in (.10, .70, 1.30)]
sir = np.concatenate([seno(853, .26) + seno(960, .26), np.zeros(int(.05 * SR))]); [fx(sir, al_ + .33 * k, .085, ini=0, r=.25, lp=3000) for k in range(3)]; sub(al_, .6)
for x, q in (("quedó", 0), ("ya", 0), ("parecer", 0), ("persona", 0)): z = w(47, x, q) - .05; fx(IM + "m:hard-horror-hit-drum-565", z, .34, .8, lp=1400, sal=.5); nota(PI_, 38, z, 1.2, .30)
acorde(TR, [49, 50, 56, 57], bf, bg - bf, .30, at=2.2); [latido(bg + .2 + .72 * k, .5) for k in range(10)]
fx(PF + "m:squishing-a-soggy-cloth-shirt-3167", bg + .5, .16, .5, lp=1800); nota(CE, 38, bh, 3.2, .34, at=.8); mel(PI_, bh + .3, [(0, 62, .9), (.9, 61, .9), (1.8, 57, 1.6)], .24); acorde(STR, [49, 56], w(49, "solo") - .1, 1.0, .20, at=.4); fx(IM + "m:deep-dark-horror-drum-557", pe + .30, .55, 1.4, lp=1200, sal=.8); acorde(CH, [49, 50, 56], pe + .25, 1.4, .30, at=.2); cri(pe + .55, .30, 6, lp=2600, tono=.8)
fx(PF + "m:squishing-a-soggy-cloth-shirt-3167", apr, .22, .4, lp=1500); fx(IM + "cc0_dry-thud", apr + .05, .5, .2, tono=.7, lp=600); acorde(TR, [50, 51, 57], bk, bl - bk, .30, at=1.6); nota(CB, 32, bk, 2.2, .44, at=.8)
fin = F(51); cri(fin + .42, .85, 9, tono=.8, r=.35); sub(END - .30, .6)
mezclar("nadie_se_mueve_2_p1.m4a", silencios=((bl - .04, S(51) + .02, .15), (fin + .02, fin + .40, .25)), corte=END - .02, musica=-6)
