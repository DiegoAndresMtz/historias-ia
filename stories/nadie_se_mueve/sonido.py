"""Sonido de «Nadie se mueve». Idea: el primer día hay música juguetona… y, escondido debajo, el chasquido de la criatura cada vez que sale en el fondo. Al revelarla, ese mismo chasquido suena delante.
Uso: python3 stories/nadie_se_mueve/sonido.py → remo/public/nadie_se_mueve_p1.m4a (mismos tiempos que remo/src/titeres/nadie.ts)"""
import sys, os, re, unicodedata; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_base import *
from sonido_base import E as G
END = iniciar(__file__); L = G.L; S = lambda i: L[i]["start"]; F = lambda i: L[i]["end"]; rg = np.random.default_rng(4)
nm = lambda z: re.sub(r"[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFD", z.lower()) if not unicodedata.combining(c)))
def P(n, x, q=0):
    W = L[n]["words"]
    for f in (lambda w: nm(w[0]) == x, lambda w: nm(w[0]).startswith(x), lambda w: x in nm(w[0])):
        r = [w for w in W if f(w)]
        if len(r) > q: return r[q][1]
    raise KeyError((n, x))
IM, PF, SP, SD, AMB, GL, WH, RI, CL = "impacts/", "paper_foley/", "sparkle_playful/", "sub_drops/", "ambience/", "glitch/", "whooshes_swells/", "risers/", "clicks/"
# ── tiempos de las tomas (los mismos de nadie.ts) ──
g1 = S(1) - .12; g2 = S(2) - .10; tCo = P(0, "congelado") + .22; tTu = P(0, "tu") - .05; tA = P(2, "alguien") - .05; tFi = P(2, "fingiendo") - .05
b0 = S(3) - .22; tS = P(3, "sales") - .1; v0 = S(4) - .10; vC = P(4, "no") - .10; cc = S(5) - .14; c1 = P(5, "gritas") - .24; c2 = P(5, "quitas") - .24; c3 = S(6) - .06; d0 = S(7) - .14; e0 = S(8) - .10; e1 = P(8, "pero") - .06; f0 = S(9) - .16; f1 = S(10) - .10
g3 = P(10, "manejas") - .10; h0 = P(10, "entras") - .10; tSa = P(10, "sales") - .15; i0 = S(11) - .10; i1 = P(11, "y") - .10; tR = P(11, "solo") - .12; j0 = S(12) - .12; k0 = S(13) - .20; l0 = S(14) - .12; m0 = S(15) - .12; n0 = S(16) - .14; n1 = P(16, "esta") - .12; tG = P(16, "baja") - .05; o0 = S(17) - .14; p0 = S(18) - .14; tH = P(18, "hoy") - .10; q0 = S(19) - .16
r0 = S(20) - .14; tY = P(20, "y") - .10; tAi = F(20) + .16; s0 = S(21) - .22; s1 = P(21, "riegas") - .14; u0 = S(22) - .16; tHu = P(22, "hay") - .10; w0 = S(23) - .16; x0 = S(24) - .16; y0 = S(25) - .22; tOn = P(25, "encender") + .15; z0 = S(26) - .12; z2 = P(26, "mientras") - .12; aa = S(27) - .12; ab = S(28) - .16; ac = S(29) - .16; ad = S(30) - .16
tCor = P(30, "corre") - .35; tCom = P(30, "come") - .10; tAb = P(30, "abraza") - .25; tV = P(30, "cuando", 1) - .10; tQ = P(30, "quedan") - .05; ae = S(31) - .16; af = S(32) - .16; ag = S(33) - .16; ah = S(34) - .20; ai = S(35) - .22; aj = P(35, "cada") - .12; ak = P(35, "cada", 1) - .10; al = P(35, "ella") - .12; tAs = P(35, "asustara") - .10; am = S(36) - .14; an = S(37) - .24
ap = P(37, "tu") - .14; aq = S(38) - .16; ar = S(39) - .16; a5 = S(40) - .30; tM = P(40, "mueven") - .05; at = S(41) - .30; tMu = P(41, "mujer") - .15; au = P(41, "despues", 1) - .14; tCa = P(41, "toda") - .02; av = S(42) - .30; aw = S(43) - .30; T0 = F(43) + .30; COR = T0 + 1.74

# ── voces de la criatura y ruidos propios ──
_ck = [filt(np.interp(np.arange(0, 5200, 1.7 + .25 * i), np.arange(5200), real(IM + "cc0_impact-wood-light")[:5200] if len(real(IM + "cc0_impact-wood-light")) >= 5200 else np.pad(real(IM + "cc0_impact-wood-light"), (0, 5200))[:5200]), "band", [500, 5200]) for i in range(4)]; _ck = [x / np.abs(x).max() * np.exp(-np.arange(len(x)) / SR * 60) for x in _ck]
def cri(t, g, n=7, lp=None, r=.6):                                       # chasquido que acelera y frena, como una lengua o un hueso
    q = t
    for i in range(n): fx(_ck[(i * 7 + n) % 4], q, g * (.45 + .55 * math.sin((i + .8) / n * math.pi)), lp=lp, r=r, ini=0, sal=.01); q += .13 - .085 * math.sin((i + .5) / n * math.pi) + .012 * rg.random()
def soplo(d, a, b, sem=1, ata=.25): n = int(d * SR); x = filt(np.random.default_rng(sem).normal(0, 1, n), "band", [a, b]); q = np.arange(n) / n; x *= np.minimum(1, q / ata) * np.minimum(1, (1 - q) / (1 - ata)) ** 1.6; return x / np.abs(x).max()
def pasos(a, b, dt, g, tono=1.0, lp=1800, r=.12):
    t = a; i = 0
    while t < b: fx(IM + "cc0_dry-thud", t, g * (1 if i % 2 else .8), .16, tono=tono * (1.25 + .1 * (i % 2)), lp=lp, r=r); t += dt; i += 1
def latido(t, g): fx(SD + "m:human-single-heart-beat-490", t, g, .7, lp=260, r=.05)
def sub(t, g): fx(SD + "m:bass-rumble-hum-2297", t, g, .6, lp=120, sal=.4)
def ojo(t, g=.5, tono=1.0): fx(PF + "haz_Door_Squeak_Reverb", t, g * .55, .16, tono=2.6 * tono, hp=900, r=.35); fx(_ck[1], t, g * .8, r=.4, ini=0)
def golpe(t, g): fx(IM + "m:cinematic-glass-hit-suspense-677", t, g, 2.4, lp=5200, sal=1.2, r=.2)

# ═ gancho ═
cama(AMB + "haz_Urban_City_Ambience_2.mp3", 0, tCo + .02, .95, f=.02); cama(AMB + "m:street-ambience-with-walking-people-375", 0, tCo + .02, 1.1, f=.02); pasos(.0, tCo, .23, .30, 1.2); pasos(.09, tCo, .27, .22, 1.4)
golpe(tCo, .85); fx(RI + "mi_reverse_sweep.mp3", tCo - .75, .30, .75, lp=6000); cama(AMB + "lumoir_wind_03", tCo, g1, .30, lp=900, f=.3); fx(PF + "m:cloth-slide-out-1898", tTu - .55, .35, .4, tono=1.2)
for k in range(5): fx(PF + "m:cloth-slide-out-1898", P(0, "moverte") + k * .21, .20, .16, tono=1.7)
for k, m in enumerate([72, 76, 79, 84, 79, 76, 79, 84, 88]): nota("pizzicato_strings", m, g1 + .06 + k * .235, .3, .55); nota("pizzicato_strings", m - 24, g1 + .06 + k * .235, .3, .45) if k % 2 == 0 else None
fx(SP + "cc0_coins-handful-1", g1 + .1, .42, 1.2); fx(SP + "cc0_coins-handful-2", g1 + 1.1, .36, 1.0); fx(SD + "m:money-bag-drop-1989", g1 + .05, .5, .6); pasos(g1, g2, .24, .42, 1.1)
sub(g2, .75); cama(AMB + "m:horror-ambience-2482", g2, b0, .75, lp=1600, f=.4); [latido(g2 + .35 + k * .95, .85) for k in range(4)]; fx(WH + "m:cinematic-wind-swoosh-1471", tA - .10, .35, .8, lp=3000); ojo(tFi, .75); acorde("tremolo_strings", [57, 58, 64], tA + .2, b0 - tA - .35, .34, at=.4)

# ═ es lunes ═
cama(AMB + "lumoir_wind_03", b0, i1, .16, lp=700, f=.5); cama(AMB + "haz_Nature_Birds_Ambience.mp3", b0, tS + .5, .30, f=.3)
fx(PF + "haz_Door_Squeak_Reverb", tS + .02, .38, .5, tono=1.15); pasos(tS + .35, tS + 1.25, .30, .40)
for k, (m, d) in enumerate([(48, 0), (55, 1), (52, 2), (55, 3), (48, 4), (55, 5), (53, 6), (55, 7), (48, 8), (55, 9), (52, 10), (50, 11), (48, 12), (43, 13)]): nota("pizzicato_strings", m, b0 + .1 + d * .56, .35, .50) if b0 + d * .56 < vC - .2 else None
for t, m in ((b0 + .66, 76), (b0 + 1.78, 79), (tS + .6, 84), (v0 + .5, 76), (v0 + 1.62, 79), (v0 + 2.74, 81), (v0 + 3.3, 79)): nota("marimba", m, t, .4, .32)
def mosca(a, d, g): n = int(d * SR); t = np.arange(n) / SR; f = 205 + 26 * np.sin(2 * np.pi * 1.3 * t) + 9 * np.sin(2 * np.pi * 7 * t); ph = np.cumsum(f) / SR; x = filt((ph % 1 - .5) + .3 * np.sin(4 * np.pi * ph), "band", [180, 3800]); x *= .55 + .45 * np.sin(2 * np.pi * .8 * t + 1); return fx(x / np.abs(x).max(), a, g, ini=0, sal=.04, ent=.05, r=.03)
mosca(vC, .50, .22); mosca(vC + .75, .36, .20); nota("contrabass", 36, vC + .04, 1.0, .35)
def bla(t, ms, g, lp=2600, r=.15):
    for k, m in enumerate(ms): nota("muted_trumpet", m, t + k * .15, .11, g, lp=lp, r=r)
bla(cc + .16, [62, 65, 63, 66, 62], .40)
def grito(t, g, lp=None):
    for k, e in enumerate((1, .42, .2, .1)): acorde("trumpet", [67, 71, 74], t + k * .34, .5 if not k else .4, g * e, lp=(lp or 5000) / (1 + k * .7), r=.6)
grito(c1 + .10, .34); fx(PF + "m:cloth-slide-out-1898", c2 + .08, .30, .3); fx(CL + "synth__glass_tick_2800hz", c2 + .34, .20, tono=.8); fx(PF + "m:mouth-sipping-a-hot-small-drink-153", c2 + 1.02, .55, .7)
nota("bassoon", 43, c3 + .10, .30, .42); nota("bassoon", 38, c3 + .46, .55, .42); cri(c3 + .60, .16, 6, lp=1500)
# ═ avenida, teléfono ═
acorde("string_ensemble_1", [45, 52, 57, 60], d0, e0 - d0 + .1, .24, at=.8, lp=1500); [nota("celesta", m, d0 + .35 + k * .62, .8, .26) for k, m in enumerate([81, 76, 84, 83, 76, 79])]; pasos(d0 + .1, e0, .42, .30, r=.5); cri(P(7, "ninguna") - .1, .20, 8, lp=1700)
for k in range(4): fx(PF + "m:cloth-slide-out-1898", e0 + .06 + k * .17, .22, .14, tono=1.6)
fx(CL + "lumoir_notification_02", e1 + .12, .20, .5, tono=.75); nota("celesta", 72, P(8, "bateria"), .3, .34); nota("celesta", 66, P(8, "bateria") + .22, .7, .34)
# ═ el mejor día: música juguetona ═
B = (j0 - f0) / 38; m0_ = f0
BAJO = [48, 55, 45, 52, 50, 57, 43, 50, 48, 55, 45, 52, 50, 43, 48, 43, 48, 55, 45, 52, 50, 57, 43, 50, 53, 53, 48, 45, 50, 43, 48, 55, 53, 54, 55, 43, 48, 48]
AC = [[60, 64, 67], [57, 61, 67], [57, 62, 65], [59, 62, 65], [60, 64, 67], [57, 61, 67], [57, 62, 65], [60, 64, 67], [60, 64, 67], [57, 61, 67], [57, 62, 65], [59, 62, 65], [57, 60, 65], [60, 64, 67], [57, 62, 65], [60, 64, 67], [57, 60, 65], [59, 62, 65], [60, 64, 67]]
MEL = [(4, 76, .6), (4.67, 79, .3), (5, 81, .6), (6, 79, .9), (7, 73, .6), (8, 74, .6), (8.67, 77, .3), (9, 81, .6), (10, 79, .5), (10.67, 77, .3), (11, 74, .6), (12, 76, .9), (13, 72, .5), (13.67, 73, .3), (14, 74, 1.2), (15.33, 71, .5), (16, 76, .5), (16.67, 79, .3), (17, 84, .6), (18, 81, .9), (19, 79, .5), (20, 77, .5), (20.67, 81, .3), (21, 84, .6), (22, 83, .5), (22.67, 81, .3), (23, 79, .6), (24, 81, .5), (24.67, 77, .3), (25, 84, .6), (26, 79, .5), (26.67, 76, .3), (27, 73, .6), (28, 74, .5), (28.67, 77, .3), (29, 81, .5), (30, 79, 1.0), (31, 76, .5), (32, 81, .5), (33, 80, .5), (34, 79, .5), (34.67, 77, .3), (35, 74, .5), (36, 72, 1.0)]
for k, m in enumerate(BAJO): nota("tuba", m - 12, m0_ + k * B, B * .7, .50) if k >= 3 else None; nota("pizzicato_strings", m, m0_ + k * B, .3, .38)
for k in range(3, 37): acorde("marimba", AC[k // 2], m0_ + (k + .5) * B, .2, .15); fx(IM + "cc0_impact-wood-light", m0_ + (k + .5) * B, .10, .05, tono=2.2, hp=1500, r=.05)
for t, m, d in MEL: nota("clarinet", m, m0_ + t * B, d * B * .85, .36); nota("glockenspiel", m + 12, m0_ + t * B, .3, .07)
fx(PF + "m:cloth-slide-out-1898", P(9, "haria") - .3, .20, .3, tono=1.5)
fx(AMB + "m:taking-cutlery-from-a-plate-133", f1 + .02, .40, .6); [fx(PF + "haz_crunchy_paper.mp3", f1 + .35 + k * .31, .20, .16, tono=1.2 + .1 * (k % 3), lp=3800) for k in range(6)]; fx(PF + "" if False else CL + "synth__glass_tick_3500hz", f1 + 1.5, .12); cri(f1 + 1.0, .22, 9, lp=1700)
fx(PF + "m:short-car-ignition-1541", g3 - .22, .42, .9)
def motor(a, d, g): n = int(d * SR); t = np.arange(n) / SR; f = np.interp(t, [0, .5, .55, 1.2, 1.25, d], [62, 128, 88, 150, 108, 165]); ph = np.cumsum(f) / SR; x = filt((ph % 1 - .5) + .5 * ((ph * .5) % 1 - .5) + .12 * rg.normal(0, 1, n), "low", 900); fx(x / np.abs(x).max(), a, g, ini=0, ent=.12, sal=.2, r=.05)
motor(g3 + .1, h0 - g3 + .1, .34); fx(WH + "m:fast-small-sweep-transition-166" if False else WH + "m:cinematic-wind-swoosh-1471", g3 + .3, .28, 1.2); cri(g3 + .22, .22, 6, lp=2000)
pasos(h0 + .1, tSa - .3, .26, .42, r=.4); pasos(tSa + .05, i0, .32, .50, r=.2); fx(SD + "m:money-bag-drop-1989", tSa + .1, .5, .6); fx(SP + "cc0_coins-handful-2", tSa + .6, .36, 1.0); fx(SP + "cc0_coins-handful-1", tSa + 1.4, .28, 1.0); cri(tSa - .7, .20, 7, lp=1700)
fx(WH + "just-swoosh__Just_Swoosh", tR - .36, .45, .4); fx(PF + "mi_glass_window_smash.mp3", tR, .95, 1.6); fx(PF + "mi_glass_shatter_tinkle.mp3", tR + .25, .45, 1.6); cri(i0 + .25, .22, 8, lp=1700)
grito(P(11, "gritas"), .36); cri(P(11, "calle") + .15, .26, 8, lp=2000)
acorde("string_ensemble_1", [48, 55, 60, 64], j0 + .05, k0 - j0 - .25, .26, at=.5, lp=2600); [nota("celesta", m, j0 + .3 + k * .34, .9, .24) for k, m in enumerate([79, 76, 72, 74, 76])]; cama(AMB + "m:crickets-and-insects-in-the-wild-ambience-39", j0, k0, .16, f=.4); cri(k0 - .62, .30, 7, lp=2400)

# ═ el segundo día ═
sub(k0 + .02, .6); cama(AMB + "haz_Atmos_Scary_Ambient", k0, s0, .55, lp=1500, f=.8); cama(AMB + "lumoir_wind_05", k0, s0, .22, lp=900, f=.8); acorde("tremolo_strings", [45, 52], k0 + .2, l0 - k0, .22, at=.8, lp=1800); [nota("acoustic_grand_piano", m, k0 + .3 + k * 1.1, 1.4, .30, lp=2200) for k, m in enumerate([57, 60, 56])]
t = math.ceil(k0 + .5)
while t < q0: fx(RI + "m:tick-tock-clock-close-up-1059" if False else "ticks_typing/cc0_clock-tick", t, .62 if l0 - .1 < t < m0 else .24, .12, tono=1.0 if int(t) % 2 else .86, r=.35); t += 1
fx(CL + "synth__glass_tick_2800hz", m0 + .95, .20, tono=.8); nota("bassoon", 45, m0 + 1.2, .8, .28); pasos(n0 + .1, n1, .46, .34, r=.4); cri(n0 + 1.1, .22, 7, lp=1700)
nota("contrabass", 33, n1, o0 - n1, .40, at=.4); acorde("tremolo_strings", [57, 60], tG, o0 - tG, .22, at=.9); fx(AMB + "haz_Water_Drips_1.mp3", tG + .55, .30, .5, r=.5); fx(PF + "haz_Door_Squeak_Reverb", tG + .05, .10, .5, tono=3.2, hp=1500)
acorde("cello", [41, 48], o0, p0 - o0, .34, at=.4); nota("violin", 80, P(17, "tapando"), p0 - P(17, "tapando") + .1, .20, at=.5)
for k in range(20): nota("marimba", 60 + [0, 2, 4, 7, 9][k % 5] + 12 * (k // 10), P(18, "veinte") - .5 + k * .045, .2, .30)
fx(IM + "m:cinematic-glass-hit-suspense-677", tH, .50, 1.8, lp=3500, sal=1.0); sub(tH, .7); [nota("marimba", 67 - k * 2, tH + .10 + k * .06, .2, .34) for k in range(8)]; cri(tH + .75, .26, 8, lp=2000)
nota("contrabass", 34, q0, tAi - q0 - .2, .36, at=.6); [latido(q0 + .2 + k * 1.05, .55) for k in range(6)]; acorde("tremolo_strings", [58, 61], P(19, "no"), r0 - P(19, "no"), .22, at=.4); pasos(r0 + .55, tY + .05, .40, .42, r=.35); nota("violin", 82, tY, tAi - tY, .16, at=.9)
fx(soplo(1.05, 700, 3400, 3, .18), tAi, .62, ini=0, r=.35); sub(tAi + .42, .9); acorde("tremolo_strings", [59, 60, 66], tAi + .42, s0 - tAi - .55, .46, at=.03)

# ═ la harina ═
cama(AMB + "m:crickets-and-insects-in-the-wild-ambience-39", s0 + .1, u0, .20, f=.5); cama(AMB + "m:horror-ambience-2482", s0 + .1, y0, .60, lp=1300, f=.8); fx(PF + "haz_Door_Lock_1", P(21, "llave") - .15, .75, .8); [fx(PF + "haz_Door_Lock_2", P(21, "cierras") + .02 + k * .2, .16, .15, tono=1.2) for k in range(2)]
t = s1 + .08
while t < u0 - .1: fx(soplo(.20, 2200, 9000, int(t * 100), .15), t, .20, ini=0, r=.05); t += .349
[nota("celesta", m, s0 + .4 + k * .72, 1.4, .24) for k, m in enumerate([69, 72, 68, 71, 65, 69])]
fx(PF + "m:cloth-slide-out-1898", u0 + .15, .35, .5, tono=.8); acorde("tremolo_strings", [50, 56, 57], tHu + .30, w0 - tHu - .3, .40, at=.04); sub(tHu + .30, .85)
t = w0 + .15; k = 0
while t < F(23): fx(IM + "cc0_dry-thud", t, .22 + .16 * (k % 2), .12, tono=.8 + .15 * (k % 3), lp=900, r=.25); t += np.interp(t, [w0, P(23, "dan"), P(23, "dan") + .3, F(23)], [.24, .22, .105, .12]); k += 1
cri(P(23, "tres"), .30, 12, lp=2600); cri(P(23, "van"), .34, 8, lp=2600); acorde("cello", [38, 44], w0, x0 - w0, .34, at=.6)
nota("acoustic_grand_piano", 33, x0 + .02, 2.6, .55); nota("acoustic_grand_piano", 39, x0 + .02, 2.6, .40); nota("violin", 87, x0 + .3, y0 - x0 - .4, .14, at=1.0)
# ═ la alerta ═
cama(AMB + "haz_Atmos_Scary_Ambient", y0, aa, .50, lp=1100, f=.8); nota("contrabass", 31, y0 + .1, tOn - y0, .34, at=.8)
for q in (.9, 1.7, 2.35): fx(CL + "cc0_key-press", y0 + q, .50, .12)
[nota("celesta", m, tOn + k * .13, .7, .36) for k, m in enumerate([72, 79, 84])]
def vibra(t, g, d=.42): n = int(d * SR); q = np.arange(n) / SR; x = np.sign(np.sin(2 * np.pi * 158 * q)) * .5 + np.sin(2 * np.pi * 79 * q); x = filt(x, "band", [70, 1500]); fx(x / np.abs(x).max(), t, g, ini=0, ent=.02, sal=.05, r=.05)
for k in range(3): vibra(z0 + .50 + k * 1.15, .42 if not k else .20); [nota("glockenspiel", m, z0 + .50 + k * 1.15 + j * .11, .16, (.42 if not k else .16)) for j, m in enumerate([88, 82, 88, 82])]
fx(IM + "m:deep-dark-horror-drum-557", z0 + .50, .45, 1.2, lp=2000, sal=.6); fx(SD + "m:trailer-screaming-people-annihilation-351", z2, .30, aa - z2 + .15, lp=850, ent=.15, sal=.25, r=.4); pasos(z2, aa, .10, .16, 1.0, 500)
cama(AMB + "m:horror-ambience-2482", aa, ac, .75, lp=1000, f=.3); nota("contrabass", 29, aa, ab - aa, .46, at=.3); nota("contrabass", 30, aa + .1, ab - aa, .40, at=.3)
for q, g in ((P(27, "si") - .05, .55), (P(27, "no") - .05, .85), (P(27, "se", 1) - .05, .60), (P(27, "que") + .10, .95)): fx(IM + "m:hard-horror-hit-drum-565", q, g * .62, .9, lp=1500, sal=.5)
[latido(ab + .1 + k * .55, .75) for k in range(4)]; nota("violin", 85, ab, ac - ab, .18, at=.6)
for k, m in enumerate((ac, ac + (ad - ac) / 3, ac + (ad - ac) * 2 / 3)): acorde("tremolo_strings", [[52, 58], [53, 59], [55, 61]][k], m, (ad - ac) / 3 + .1, .40, at=.03); fx(IM + "m:deep-dark-horror-drum-557", m, .42, .6, lp=1400, sal=.3)
cama(AMB + "lumoir_wind_05", ad, tCor, .30, lp=1000, f=.3); t = tCor
while t < tV + .9: k = int((t - tCor) / .15); nota("string_ensemble_1", [57, 60, 64, 60, 58, 61, 65, 61][k % 8], t, .13, .32); nota("contrabass", [33, 33, 34, 34][(k // 4) % 4], t, .15, .36) if k % 2 == 0 else None; t += .15
pasos(tCor, tCom, .085, .34, 1.1, 2400); pasos(tCor + .03, tCom, .11, .26, 1.4, 2400); [fx(PF + "haz_crunchy_paper.mp3", tCom + .05 + k * .15, .26, .13, tono=1.2, lp=3800) for k in range(4)]; fx(PF + "m:cloth-slide-out-1898", tAb + .1, .35, .4)
sub(tV + .1, .9); cri(tV + .35, .55, 10); fx(IM + "m:terror-sweep-of-darkness-2630", tV, .38, tQ - tV + .5, lp=2200, sal=.5); golpe(tQ, .42)
# ═ nunca estuvo lejos ═
cama(AMB + "m:horror-ambience-2482", ae, am, .85, lp=1500, f=.4); fx(RI + "haz_Dark_Cinematic_Riser_1", af - 2.4, .42, 2.4, lp=4500, ent=.8, sal=.05); [latido(ae + .1 + k * .62, .7) for k in range(4)]; w = (ag - af) / 6
for k in range(6): fx("shutters_flash/camera_shutter__m:vintage-camera-shutter-1438" if False else IM + "m:deep-dark-horror-drum-557", af + k * w, .40, .5, lp=1600, sal=.3); fx("reverses_rewinds/m:fast-tape-rewind-cinematic-transition-1092", af + k * w - .12, .16, .3, lp=5000); cri(af + k * w + .28, .14 + .05 * k, 5, lp=1800 + 400 * k)
nota("violin", 78, af, ag - af, .16, at=3.0); acorde("tremolo_strings", [50, 53], af, ag - af, .24, at=1.5); w = (ah - ag) / 4
for k in range(4): fx(IM + "m:hard-horror-hit-drum-565", ag + k * w, .75, 1.0, lp=2600, sal=.4); acorde("tremolo_strings", [[56, 57, 62], [57, 58, 63], [58, 59, 64], [59, 60, 65]][k], ag + k * w, w, .46, at=.02); cri(ag + k * w + .12, .75, 7, r=.5)
pasos(ah + .15, ai, .42, .40, r=.3); [fx(IM + "cc0_dry-thud", ah + .36 + k * .42, .60, .3, tono=.55, lp=420, r=.4) for k in range(4)]; cri(P(34, "siguiendo"), .60, 9)
fx(IM + "m:terrifying-creature-breath-2234", ai + .05, .50, 2.0, lp=2600, sal=.5, r=.3); nota("contrabass", 28, ai, aj - ai, .46, at=.3); acorde("tremolo_strings", [47, 53, 54], ai, aj - ai, .30, at=.6); grito(P(35, "gritabas") - .1, .22, 1800); cri(P(35, "gritabas") + .5, .45, 6)
ojo(ak + .22, .45); pasos(ak + .1, ak + .2, .3, .3); cri(P(35, "tocabas") + .25, .50, 8); fx(RI + "haz_Dark_Cinematic_Riser_2", tAs - 1.25, .45, 1.25, lp=5000, ent=.5, sal=.03); ojo(tAs - .75, .5)
acorde("tremolo_strings", [66, 67, 72], tAs, .40, .55, at=.01); fx(IM + "m:terrifying-creature-breath-2234", tAs + .05, .55, .42, tono=1.4, sal=.03); fx(IM + "m:scary-slam-3130", tAs + .40, .90, 1.1, lp=3200, sal=.8, r=.35)
cama(AMB + "lumoir_wind_05", am + .1, av, .34, lp=1100, f=.6); [nota("acoustic_grand_piano", m, am + .25 + k * .95, 1.8, .34, lp=2400) for k, m in enumerate([57, 56, 52])]
# ═ detrás de ti ═
fx(PF + "haz_Door_Squeak_Reverb", an + .35, .36, 1.1, tono=.72, r=.4); pasos(an + 1.0, ap, .62, .34, r=.4); pasos(ap + .2, aq, .66, .34, r=.4); nota("violin", 76, ap, ar - ap, .13, at=2.2); acorde("cello", [40, 46], ap + .3, ar - ap - .2, .26, at=1.6)
sub(ar, .95); fx(WH + "m:cinematic-wind-swoosh-1471", ar - .08, .45, .7); acorde("tremolo_strings", [52, 58, 59], ar, a5 - ar - .1, .42, at=.02); [latido(a5 + .1 + k * .92, .85) for k in range(int((av - a5) / .92))]
nota("violin", 88, a5 + .2, av - a5 - .3, .11, at=3.5); ojo(tM, .85); ojo(tM + .47, .95); ojo(tMu, .95, .9)
for k in range(9): ojo(tCa + rg.random() * .10, .30, .8 + .5 * rg.random())
sub(tCa, .8); acorde("tremolo_strings", [54, 60, 61, 66], tCa, av - tCa - .1, .42, at=.02)
[latido(av + .15 + k * .80, .95) for k in range(4)]; cri(F(42) + .15, .30, 7, lp=1500)
cama(filt(np.random.default_rng(8).normal(0, .10, int(6 * SR)), "low", 95), aw + .3, COR, 1.6, f=.5, sube=[(aw, .2), (T0, .8), (COR, 1.6)]); cri(P(43, "detras") - .02, .50, 9, r=.7); fx(IM + "m:terrifying-creature-breath-2234", T0 - .45, .55, 1.9, lp=3000, sal=.3, r=.3)
for k, q in enumerate([.03, .15, .80, .86, .93, .99, 1.05, 1.12, 1.19, 1.26, 1.33, 1.40]): fx(_ck[k % 4], T0 + q, .85, r=.5, ini=0); fx(PF + "m:squishing-a-soggy-cloth-shirt-3167", T0 + q, .32, .09, tono=1.8)
fx(GL + "m:monster-glitch-growl-1024", T0 + 1.33, .85, .5, lp=5000, sal=.01); fx("animals/haz_Tiger_Roar_Growl.mp3", T0 + 1.36, .85, .45, tono=.72, sal=.01); acorde("tremolo_strings", [60, 61, 66, 67, 73], T0 + .80, 1.0, .55, at=.7)
mezclar("nadie_se_mueve_p1.m4a", silencios=[(tCo + .02, g1 - .02, .25), (vC, cc, .5), (c3 + 1.1, d0, .3)], corte=COR)
