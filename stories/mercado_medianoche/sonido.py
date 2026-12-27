"""Sonido de «El mercado de medianoche». Un vals de acordeón y cajita para el mercado; el vendedor tiene un tema bajito y torcido. Cuando el protagonista vende su miedo, la música se queda sin bajos ni latidos; el corazón vuelve solo al final, y es el del que mira.
Uso: python3 stories/mercado_medianoche/sonido.py → remo/public/mercado_medianoche_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
from sonido_2d import G
END = iniciar(__file__); rg = np.random.default_rng(11); q = S; w = P; fin = F
a1 = w(0, "abre") - .12; a2 = q(1) - .10; a3 = w(1, "pero") - .10; b0 = q(2) - .16; tDi = w(1, "dinero") - .05; b1 = w(2, "resto") - .16; b2 = w(2, "y") - .10; c0 = q(3) - .12; c1 = w(3, "el") - .12; c2 = w(3, "y") - .12; d0 = q(4) - .16; d1 = w(4, "le") - .12; d2 = q(5) - .08; d3 = w(5, "quien") - .10; d4 = q(6) - .16; d5 = w(6, "ese") - .12; e0 = q(7) - .18; tBo = w(6, "conocio") - .1
e1 = w(7, "le") - .12; e2 = q(8) - .10; e3 = w(8, "pero") - .12; f0 = q(9) - .18; f1 = w(9, "le") - .12; f2 = q(10) - .14; g0 = q(11) - .20; tP = fin(10) + .42; g1 = q(12) - .12; g2 = w(12, "y") - .12; h0 = q(13) - .24; h1 = w(13, "y") - .12; h2 = q(14) - .12; h3 = w(14, "nunca") - .12; h4 = w(14, "asi") - .12; h5 = q(15) - .12; h6 = q(16) - .14; h7 = q(18) - .14; i0 = q(19) - .16; i1 = w(19, "senti") - .12; i2 = w(19, "y") - .12; j0 = q(20) - .34; tCi = w(19, "cerro") - .05; tGo = w(19, "golpeaba")
j1 = q(21) - .10; j2 = q(22) - .10; j3 = w(22, "alturas") - .30; j4 = w(22, "lo") - .24; k0 = q(23) - .18; k1 = w(23, "un") - .14; k2 = w(23, "y") - .12; l0 = q(24) - .24; tFr = w(23, "freno") - .05; l1 = q(25) - .14; l2 = q(26) - .14; m0 = q(27) - .24; m1 = w(27, "el") - .14; m2 = w(27, "el", 1) - .14; n0 = q(28) - .20; n1 = q(29) - .12; n2 = w(29, "donde") - .12; te = w(29, "etiqueta") - .1; o0 = q(30) - .18; o1 = q(31) - .12; o2 = w(31, "alguien") - .14; tMi = w(31, "algo") - .1; p0 = q(32) - .24; p1 = w(32, "escuchame") - .14; p2 = q(33) - .12; p3 = w(33, "es", 1) - .12; r0 = q(34) - .18; T5 = fin(34); NEG = T5 + 2.0
# vals en re menor armónica: (bajo, acorde)
VA = [(38, [62, 65, 69]), (45, [61, 64, 67]), (38, [62, 65, 69]), (43, [62, 67, 70]), (38, [62, 65, 69]), (45, [61, 64, 67]), (46, [62, 65, 70]), (45, [61, 64, 67])]; ME = [[(0, 81, 1), (1, 82, .5), (1.5, 81, .5), (2, 77, 1)], [(0, 76, 2), (2, 73, 1)], [(0, 74, 1), (1, 77, 1), (2, 81, 1)], [(0, 86, 2), (2, 82, 1)], [(0, 81, 1), (1, 80, .5), (1.5, 81, .5), (2, 77, 1)], [(0, 79, 1), (1, 76, 1), (2, 73, 1)], [(0, 74, 2), (2, 70, 1)], [(0, 73, 1.5), (1.5, 76, .5), (2, 73, 1)]]
def vals(a, b, B=.42, g=1.0, k0_=0, mel=True, bajo=True, inst="accordion", cel=True):
    k = k0_; t = a
    while t < b - .1:
        ba, ac = VA[k % 8]; nota("pizzicato_strings", ba, t, .5, .50 * g) if bajo else None; nota("contrabass", ba, t, B * .9, .26 * g, lp=700) if bajo else None
        for j in (1, 2):
            if t + j * B < b - .05: acorde(inst, ac, t + j * B, B * .55, .13 * g)
        if mel:
            for x, m, d in ME[k % 8]:
                if t + x * B < b - .05: nota(inst, m, t + x * B, d * B * .95, .24 * g); nota("celesta", m, t + x * B, d * B + .4, .16 * g) if cel else None
        t += 3 * B; k += 1
    return k
def vend(t, n=6, g=.40, B=.26): [nota("bassoon", m, t + i * B, B * .8, g) for i, m in enumerate([38, 41, 40, 44, 43, 37, 38, 35][:n])]
def brillo(t, g=.35): fx(SP + "mi_shimmer_magic.mp3", t, g, 1.4)
def polillas(t, d, g):
    for k in range(int(d / .07)): fx(soplo(.05, 1200, 6000, k, .4), t + k * .07 + .02 * rg.random(), g * (1 - k * .07 / d), ini=0, r=.1)

# ═ abre el mercado ═
campana(.0, .40, 50, 2.6); cama(AMB + "lumoir_wind_03", 0, a1, .26, lp=900, f=.1)
for k in range(9): t = max(.05, -.2 + (1 - [.87, .81, .73, .62, .48, .30, .18, .08, .02][k]) * 1.45); fx(soplo(.22, 300, 2600, k, .1), t, .22, ini=0, r=.2); nota("celesta", 69 + [0, 3, 5, 8, 12, 15, 17, 20, 24][k], t, .8, .26); fx(IM + "cc0_impact-wood-light", t + .05, .22, .15, tono=.8 + .05 * k)
cama(AMB + "haz_Atmos_Market_Crowded_Busy", a1, b0, .42, lp=2600, f=.3); kk = vals(a1, a3); brillo(a2 + .1, .30); vend(a3 + .1, 6); fx(PF + "m:cloth-slide-out-1898", a3 + .2, .26, .4); polillas(tDi, 1.0, .30); fx(PF + "cc0_paper-crumple", tDi - .05, .32, .4)
def piedra(a, d, g): n = int(d * SR); t = np.arange(n) / SR; x = filt(rg.normal(0, 1, n), "band", [60, 700]) * (.6 + .4 * np.sin(2 * np.pi * 11 * t + 2 * np.sin(5 * t))); fx(x / np.abs(x).max(), a, g, ini=0, ent=.08, sal=.12, r=.3)
piedra(b0 + .05, .80, .75); sub(b0 + .75, .8); cama(AMB + "haz_Atmos_Market_Crowded_Busy", b0 + .3, b1, .34, lp=1600, f=.3); vals(b0 + .35, b1, k0_=2); cama(AMB + "haz_Urban_City_Ambience_2.mp3", b1, b2, .85, f=.03); pasos(b1, b2, .36, .26, 1.2, 2400); fx(AMB + "haz_Nature_Birds_Ambience.mp3", b1, .10, b2 - b1)
pasos(b2 + .1, c0 - .2, .16, .44, 1.0, 2200); piedra(b2 + .5, c0 - b2 - .75, .70); fx(PF + "haz_Basemend_Door_Slam", c0 - .27, .75, .9, lp=1500, sal=.4); nota("violin", 74, b2, c0 - b2 - .2, .20, at=.5); acorde("tremolo_strings", [57, 61, 64], b2 + .2, c0 - b2 - .4, .32, at=.5)
cama(AMB + "haz_Atmos_Market_Crowded_Busy", c0, d2, .20, lp=1200, f=.4); vals(c0, c2, g=.55, mel=False, inst="accordion"); vend(c0 + .1, 5, .30); crujido_ = lambda t, g, tono=1.0, d=.3: fx(PF + "haz_Door_Squeak_Reverb", t, g, d, tono=tono, r=.35); fx(PF + "cc0_slide-1", c1 + .15, .45, .4); fx(IM + "cc0_impact-wood-light", c1 + .45, .35, .15); fx(PF + "cc0_page-turn", c1 + .75, .32, .4)
for k in range(3): T = c2 + .1 + k * .5; fx(PF + "cc0_paper-handle-1", T, .40, .3); nota("celesta", [81, 77, 73][k], T + .12, .9, .34); fx(IM + "cc0_impact-wood-light", T + .12, .22, .1, tono=1.5)
# ═ el millón ═
vals(d0, d1, k0_=0, g=.8); T = w(4, "millon") - .15; fx(PF + "haz_Door_Lock_1", T, .5, .3); brillo(T + .05, .4); fx(SP + "cc0_coins-handful-1", T + .1, .42, 1.1); [nota("celesta", m, T + .1 + k * .07, .8, .30) for k, m in enumerate([74, 78, 81, 86, 90])]
nota("contrabass", 38, d1, d2 - d1, .36, at=.2); [nota("pizzicato_strings", m, d1 + .1 + k * .28, .3, .40) for k, m in enumerate([50, 53, 52, 56, 55])]; T = w(4, "martes") + .15; fx(PF + "cc0_paper-rip", T - .03, .75, .6); fx(WH + "just-swoosh__Just_Swoosh", T + .1, .28, .4)
vals(d2, d4, k0_=0, g=.9); pasos(d2 + .05, d3, .35, .30, 1.3); nota("bassoon", 45, d3 + .15, .25, .34); nota("bassoon", 38, d3 + .5, .5, .34)
crujido_(d4 + .02, .26, 1.2, .5); [nota("acoustic_guitar_nylon", m, d4 + .1 + k * .30, .7, .36) for k, m in enumerate([50, 57, 62, 65, 62, 57])]; T = w(6, "reconocio") - .1; nota("violin", 80, T, d5 - T, .15, at=.6); acorde("cello", [45, 46], T, d5 - T, .26, at=.3)
cama(AMB + "m:thunder-rumble-and-light-rain-2401", d5, e0, .40, lp=3000, f=.3); [nota("acoustic_grand_piano", m, d5 + .1 + k * .48, 1.6, .42) for k, m in enumerate([74, 77, 81, 79, 76])]; polillas(tBo, 1.1, .30); acorde("tremolo_strings", [50, 56, 59], tBo + .1, e0 - tBo - .1, .36, at=.1); fx(RI + "mi_reverse_sweep.mp3", tBo - .5, .22, .55, lp=4000)
# ═ la cantante ═
cama(AMB + "haz_Atmos_Market_Crowded_Busy", e0, e2, .20, lp=1200, f=.3); vals(e0, e1, k0_=4, g=.8); brillo(w(7, "famosa") - .15, .42); T0_ = e1 + .30; [nota("choir_aahs", m, T0_ + k * .28, .4, .44, at=.05) for k, m in enumerate([81, 79, 77, 74, 73, 74])]; [nota("music_box", m, T0_ + k * .28, .8, .30) for k, m in enumerate([81, 79, 77, 74, 73, 74])]; fx(PF + "cc0_pop-1", w(7, "cancion") + .22, .55, .12, tono=.7); fx(CL + "synth__glass_tick_2800hz", w(7, "cancion") + .24, .25, tono=.7)
cama(AMB + "m:huge-crowd-cheering-victory-462", e2, e3 + .1, .95, f=.06); t = e2 + .02; k = 0
while t < e3 - .05: fx(IM + "m:deep-dark-horror-drum-557", t, .42, .2, lp=600, sal=.08) if k % 2 == 0 else fx(CL + "cc0_key-press", t, .24, .08); acorde("synth_strings_1", [[62, 66, 69], [59, 62, 66], [55, 59, 62], [57, 61, 64]][(k // 2) % 4], t, .24, .28); t += .26; k += 1
[nota("music_box", m, e3 + .15 + x, 1.0, .36 * (1 - k * .11)) for k, (x, m) in enumerate([(0, 81), (.42, 79), (.84, 77), (1.26, 74), (1.68, 73), (2.4, 74), (3.1, 73)])]; acorde("string_ensemble_1", [50, 57], e3, f0 - e3, .20, at=1.0, lp=1200); nota("violin", 85, e3 + 1.8, f0 - e3 - 1.9, .10, at=.9)
# ═ el anciano ═
cama(AMB + "haz_Atmos_Market_Crowded_Busy", f0, f1, .20, lp=1200, f=.3); vals(f0, f1, k0_=0, g=.8); vuelo(w(9, "diez") - .2, .30, .5); fx(soplo(.8, 3000, 9000, 5, .2), w(9, "diez") + .1, .16, ini=0); brillo(w(9, "vida"), .3)
cama(AMB + "haz_Nature_Birds_Ambience.mp3", f1, tP, .34, f=.3); [nota("acoustic_guitar_nylon", m, f1 + .05 + k * .31, .7, .44) for k, m in enumerate([50, 57, 62, 66, 45, 52, 57, 61, 50, 57, 62, 66]) if f1 + k * .31 < tP - .1]; [nota("clarinet", m, f1 + .05 + k * .62, .55, .22) for k, m in enumerate([78, 76, 74, 81, 79]) if f1 + k * .62 < tP - .3]; pasos(f1 + .1, f2, .40, .28, 1.2); crujido_(f2 + .02, .30, 1.3, .3)
[fx("animals/haz_Dog_Bark_Loud_2.mp3", f2 + d, .34, .35, lp=5200) for d in (.18, .62)]; pasos(f2 + .2, tP - .1, .10, .22, 1.8, 3500)
fx(RI + "mi_reverse_sweep.mp3", tP - .30, .22, .32, lp=5000); fx(SP + "cc0_coin-drop", tP + .36, .55, .9, tono=.9, r=.5); nota("acoustic_grand_piano", 38, tP + .45, 2.0, .50); nota("acoustic_grand_piano", 65, tP + .45, 2.0, .34)
# ═ mi hermana ═
cama(AMB + "haz_Atmos_Market_Crowded_Busy", g0, g1, .26, lp=1500, f=.3); vals(g0, g1, k0_=2, g=.62, mel=False); [nota("cello", m, g0 + .05 + k * .5, .5, .34, at=.06) for k, m in enumerate([50, 53, 52, 57, 56, 57])]; pasos(g0 + .1, g1, .40, .30); [nota("celesta", m, w(11, x) - .08, .6, .32) for x, m in (("dinero", 81), ("fama", 77), ("anos", 73))]
def bip(t, g=.13): fx(seno(880, .10), t, g, ini=0, r=.15)
t = g1 + .2
while t < h0 - .1: bip(t); t += .92
cama("ambience/cc0_ambience-office-hvac-45s", g1, h0, .16, lp=900, f=.2); [nota("acoustic_grand_piano", m, g1 + .15 + k * .95, 2.2, .36, lp=2800) for k, m in enumerate([69, 65, 62, 64, 61, 62])]; acorde("string_ensemble_1", [50, 57], g1 + .5, h0 - g1 - .5, .20, at=1.4, lp=1500)
# ═ mi precio ═
cama(AMB + "haz_Atmos_Market_Crowded_Busy", h0, i0, .16, lp=900, f=.4); T = w(13, "balanza") - .05; vend(h0 + .15, 6, .36); fx(SD + "m:thin-metal-plate-drop-3158", T, .42, .9, lp=4000); fx(IM + "cc0_dry-thud", T, .7, .2, lp=900); crujido_(T + .3, .12, 2.2, .3); nota("contrabass", 37, h1, h2 - h1, .42, at=.4); acorde("tremolo_strings", [57, 61, 62], h1 + .1, h2 - h1 - .1, .34, at=.8)
fx(WH + "just-swoosh__Just_Swoosh", h2 + .1, .28, .3); [nota("cello", m, h2 + .1 + k * .45, .45, .36, at=.05) for k, m in enumerate([50, 52, 53, 57])]; d_ = (h4 - h3) / 3
for k in range(3): fx(IM + "m:deep-dark-horror-drum-557", h3 + k * d_, .50, .7, lp=1500, sal=.3); acorde("tremolo_strings", [[53, 57, 62], [52, 57, 61], [50, 56, 59]][k], h3 + k * d_, d_, .34, at=.03)
nota("contrabass", 38, h4, h6 - h4, .32, at=.3); [latido(h4 + .3 + k * .85, .62) for k in range(5)]; nota("violin", 81, h5, h6 - h5, .14, at=.8)
T = w(16, "sonrio") - .1; crujido_(T + .1, .16, .55, .9); nota("bassoon", 37, h6, 1.0, .30); acorde("tremolo_strings", [57, 58, 63, 64], T, q(17) - T - .1, .42, at=1.6); [nota("celesta", m, T + .2 + k * .13, .5, .24) for k, m in enumerate([73, 74, 77, 80, 82, 85, 86, 89])]; [latido(q(17) + .35 + k * .55, .85) for k in range(3)]
fx(PF + "cc0_pop-1", i0 + .28, .60, .15, tono=.65); nota("contrabass", 35, i0, i1 - i0, .34, at=.3); cama(AMB + "lumoir_wind_05", i1, i2 + .4, .60, lp=2600, f=.2, sube=[(i1, .2), (i2 - .1, 1.3), (i2 + .4, 0)]); acorde("choir_aahs", [62, 63, 68], i1, i2 - i1 + .1, .34, at=.6); fx(soplo(1.0, 500, 3000, 7, .5), i1 + .1, .30, ini=0, r=.4); [latido(i1 + .1 + k * .42, .95 - .22 * k) for k in range(4)]
fx(PF + "cc0_pop-1", tCi + .12, .75, .2, tono=.5); fx(IM + "cc0_impact-wood-light", tCi + .12, .5, .2, tono=.7)
def vidrio(t, g): fx(CL + "synth__glass_tick_2800hz", t, g * .55, tono=.55, r=.3); fx(IM + "cc0_impact-wood-light", t, g * .6, .10, tono=1.9, hp=800, r=.3)
[vidrio(t, .75) for t in (tGo, tGo + .32, tGo + .64)]; [vidrio(t, .95) for t in (fin(19) + .35, fin(19) + .62, fin(19) + .88)]
# ═ sin miedo: alegre pero hueco (sin bajo ni latido) ═
[nota("glockenspiel", m, j0 + .3 + k * .17, .5, .28) for k, m in enumerate([74, 78, 81, 86, 90, 93])]; cama(AMB + "haz_Nature_Birds_Ambience.mp3", j0 + .2, j2, .45, f=.4); acorde("string_ensemble_1", [62, 66, 69], j0 + .4, j1 - j0 - .3, .26, at=.6, lp=3500); [bip(j0 + .5 + k * .8, .08) for k in range(2)]
[nota("acoustic_guitar_nylon", m, j1 + k * .20, .4, .42) for k, m in enumerate([62, 69, 74, 69, 64, 69, 73, 69, 62, 69, 74, 69, 67, 71, 74, 71])]; [nota("clarinet", m, j1 + .05 + k * .40, .36, .24) for k, m in enumerate([81, 78, 76, 78, 74, 76, 78])]; cama(AMB + "m:loud-children-crowd-outdoors-448", j1, j2, .20, f=.2)
cama(AMB + "m:horror-ambience-2482", j2, j3, .40, lp=900, f=.05); fx(IM + "m:terrifying-creature-breath-2234", j2 + .4, .20, 1.4, lp=1600, sal=.4); [nota("ocarina", m, j2 + .15 + k * .22, .2, .26) for k, m in enumerate([81, 78, 74, 76, 78, 81, 78])]; pasos(j2 + .1, j3, .42, .26)
cama(AMB + "m:sports-crowd-ambience-background-450", j3, j4, .001, f=.02); fx(SD + "m:trailer-screaming-people-annihilation-351", j3 + .02, .34, j4 - j3, hp=300, sal=.05); fx(WH + "m:engine-slow-spinning-whoosh-2650", j3, .45, j4 - j3, sal=.1); vuelo(j3 + .1, .5, .8, 6000)
[nota("accordion", m, j4 + k * .15, .13, .26) for k, m in enumerate([74, 78, 81, 78, 76, 79, 83, 79, 74, 78, 81, 86]) if j4 + k * .15 < k0 - .05]; [fx(IM + "cc0_impact-wood-light", j4 + k * .30, .22, .06, tono=1.6) for k in range(6)]; cama(AMB + "m:male-crowd-whispering-voices-455", j4, k0, .30, lp=3000, f=.05)
# ═ el auto y el pasillo ═
cama(AMB + "m:crickets-and-insects-in-the-wild-ambience-39", k0, k1, .26, f=.2); pasos(k0 + .15, k1 - .05, .46, .38, r=.3); n_ = int(1.3 * SR); t_ = np.arange(n_) / SR; ph = np.cumsum(np.interp(t_, [0, 1.3], [70, 120])) / SR; mo = filt((ph % 1 - .5) + .1 * rg.normal(0, 1, n_), "low", 700) * np.interp(t_, [0, 1.3], [.05, 1]); fx(mo / np.abs(mo).max(), k1 - 1.1, .42, ini=0, sal=.05)
def chirrido(a, d, g): n = int(d * SR); t = np.arange(n) / SR; f = np.interp(t, [0, d], [1450, 1120]) * (1 + .01 * np.sin(2 * np.pi * 37 * t)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .6 * np.sin(2 * np.pi * np.cumsum(f * 1.51) / SR); x = x * (.5 + .5 * rg.random(n)) + .4 * filt(rg.normal(0, 1, n), "band", [900, 3500]); fx(x / np.abs(x).max(), a, g, ini=0, ent=.03, sal=.10, r=.25)
chirrido(k1 + .10, tFr + .40 - k1, .34); fx(IM + "cc0_dry-thud", tFr + .42, .6, .25, lp=500); cama(filt(rg.normal(0, .05, int(4 * SR)), "low", 170), tFr + .4, l0, 1.2, f=.2); fx(seno(2900, 1.6, .3), k2 + .1, .05, ini=0, ent=.3, sal=.6)
nota("contrabass", 32, l0 + .1, l1 - l0, .34, at=1.2); [fx("ticks_typing/cc0_clock-tick", math.ceil(l0) + k, .30, .12, tono=.9, r=.4) for k in range(5)]; nota("violin", 86, w(24, "parado"), l1 - w(24, "parado"), .13, at=1.0); crujido_(w(24, "fondo"), .12, .6, .6)
T_ = [l1, l1 + (l2 - l1) * .28, l1 + (l2 - l1) * .54, l1 + (l2 - l1) * .78]
for k, t in enumerate(T_): fx(CL + "cc0_key-press", t, .5, .1, tono=.6); fx(IM + "cc0_dry-thud", t + .12, .50 + .14 * k, .3, tono=.55, lp=500, r=.5); nota("contrabass", 32 + k, t + .1, .5, .34 + .05 * k); acorde("tremolo_strings", [56 + k, 57 + k, 62 + k], t + .10, .42, .20 + .06 * k, at=.03)
fx("ticks_typing/cc0_clock-tick", l2 + .3, .30, .12); fx("ticks_typing/cc0_clock-tick", l2 + 1.3, .30, .12); fx(PF + "cc0_page-turn", l2 + .7, .28, .3); fx(IM + "m:terrifying-creature-breath-2234", l2 + .4, .30, 2.0, lp=1500, sal=.5); nota("contrabass", 30, l2, m0 - l2, .34, at=.5)
# ═ para qué sirve ═
acorde("string_ensemble_1", [50, 57, 62], m0 + .2, m1 - m0 - .1, .28, at=.8, lp=2200); T = w(27, "entendi"); nota("acoustic_grand_piano", 62, T, 1.8, .44); nota("acoustic_grand_piano", 69, T + .3, 1.8, .40); acorde("string_ensemble_1", [46, 53, 62, 65], m1, m2 - m1, .34, at=.4, lp=2800); [nota("music_box", m, m1 + .1 + k * .42, 1.0, .30) for k, m in enumerate([77, 81, 82, 81])]
latido(m2 + .05, .8); latido(m2 + .42, 1.0); T = m2 + .55; vuelo(T - .05, .45, .4); fx(WH + "m:engine-slow-spinning-whoosh-2650", T + .05, .75, .7, sal=.2); chirrido(T + .1, .3, .12); acorde("string_ensemble_1", [45, 57, 61, 64], m2 + .6, n0 - m2 - .5, .34, at=.05, lp=3000)
# ═ vendido ═
piedra(n0 + .1, .75, .70); sub(n0 + .75, .7); campana(n0 + .05, .34, 50); vals(n0 + .5, n1, k0_=0, g=.8); pasos(n0 + .6, n1 - .1, .17, .36, 1.1, 2400); cama(AMB + "haz_Atmos_Market_Crowded_Busy", n0 + .4, p0, .22, lp=1500, f=.4); vals(n1, n2, k0_=4, g=.55, mel=False); vend(n1 + .1, 6, .30)
[nota("celesta", m, n2 + .1 + k * .38, .8, .28) for k, m in enumerate([81, 77, 74, 73, 74])]; fx(PF + "cc0_paper-handle-1", te, .45, .3); sub(te + .05, .8); acorde("tremolo_strings", [50, 56, 57, 61], te + .05, o0 - te, .38, at=.03); nota("violin", 80, te + .6, o0 - te - .6, .14, at=.6)
nota("contrabass", 38, o0, o1 - o0, .34, at=.3); [latido(o0 + .3 + k * .95, .5) for k in range(3)]; vend(o1 + .12, 6, .38, .22); fx(PF + "m:cloth-slide-out-1898", o1 + .15, .30, .4, tono=.8); nota("contrabass", 37, o2, p0 - o2, .40, at=.4); acorde("tremolo_strings", [57, 58, 61, 64], tMi, p0 - tMi - .1, .44, at=1.2); [nota("celesta", m, tMi + k * .14, .5, .26) for k, m in enumerate([73, 74, 77, 80, 82, 85, 86, 89, 92])]; crujido_(tMi + .1, .14, .5, .9)
# ═ detrás de ti ═
cama("ambience/cc0_ambience-office-hvac-45s", p0 + .1, NEG, .10, lp=500, f=.4); [fx("ticks_typing/cc0_clock-tick", math.ceil(p0) + k, .22, .12, tono=.9, r=.4) for k in range(5)]; T = w(32, "alguien") - .3; crujido_(T, .26, .7, .9); nota("violin", 87, T + .2, p1 - T - .2, .13, at=1.0); nota("contrabass", 31, T, p1 - T, .36, at=.6)
nota("contrabass", 38, p1, p2 - p1, .28, at=.3); acorde("string_ensemble_1", [50, 57, 61], p1, p2 - p1 + .1, .24, at=.4, lp=1800); fx(PF + "cc0_pop-1", p2 + .12, .30, .1, tono=1.3); [nota("music_box", m, p2 + .15 + k * .42, .9, .28) for k, m in enumerate([81, 77, 73])]; [latido(p2 + .1 + k * .62, .8) for k in range(8)]
nota("contrabass", 30, r0, T5 + .9 - r0, .44, at=.4); acorde("tremolo_strings", [56, 57, 62], r0 + .2, T5 - r0 + .2, .28, at=.8); [fx(IM + "cc0_dry-thud", T5 + .45 + k * .24, .55 + .15 * k, .3, tono=.55, lp=500, r=.5) for k in range(3)]; crujido_(T5 + .55, .20, .55, .6)
[vidrio(T5 + .20 + d, .75) for d in (0, .16)]; fx(IM + "m:terrifying-creature-breath-2234", T5 + .95, .60, 1.0, lp=3000, sal=.05, r=.3); acorde("tremolo_strings", [66, 67, 72, 73], T5 + 1.0, NEG - T5 - 1.0, .55, at=.5); fx(RI + "haz_Dark_Cinematic_Riser_1", NEG - 1.0, .40, 1.0, lp=5000, ent=.3, sal=.01)
mezclar("mercado_medianoche_p1.m4a", silencios=[(tP - .02, tP + .42, .05), (tCi + .3, j0 + .1, .3), (k2, l0, .1), (T5 + .1, T5 + .9, .5)], corte=NEG)
