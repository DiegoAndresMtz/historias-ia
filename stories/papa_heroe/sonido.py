"""Sonido de «Mi papá cree que todavía tiene poderes». Dos temas: el del héroe (trompa: re-la-si-la-re) y el de «¿Me estás mirando, hijo?» (piano: fa#-mi-re-la, sin resolver), que solo se resuelve cuando el papá contesta al final.
El fuego, los focos que se apagan uno a uno, el viento de la torre, un hueco casi mudo en la caída y la luz que estalla con todo el tema.
Uso: python3 stories/papa_heroe/sonido.py → remo/public/papa_heroe_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
STR, HRN, PZ, CB, CE, PI_, TR, CH, TI, CEL, VI = "string_ensemble_1", "french_horn", "pizzicato_strings", "contrabass", "cello", "piano", "tremolo_strings", "choir_aahs", "timpani", "celesta", "violin"
def mel(inst, t, L, v, **k):                                             # [(tiempo, nota, dura)…]
    for d, m, u in L: nota(inst, m, t + d, u, v, **k)
def heroe(inst, t, q, v, tr=0, **k): mel(inst, t, [(0, 62 + tr, q), (q, 69 + tr, q * .95), (2 * q, 71 + tr, q * .5), (2.5 * q, 69 + tr, q * .5), (3 * q, 74 + tr, q * 2)], v, **k)
def mira(t, q, v, fin=69, **k): mel(PI_, t, [(0, 78, q * 1.5), (q, 76, q * 1.5), (2 * q, 74, q * 1.5), (3 * q, fin, q * 4)], v, **k)
def arp(inst, ms, a, b, dt, v, **k):
    t = a; i = 0
    while t < b - .03: nota(inst, ms[i % len(ms)], t, dt * 1.6, v * (1 if i % 4 == 0 else .78), **k); t += dt; i += 1
def brillo(t, g=.3, tono=1.0, d=1.6): fx(SP + "mi_shimmer_magic.mp3", t, g, d, tono=tono, r=.45, sal=.6, hp=500)
def gente(a, b, g, lp=3000, son="m:huge-crowd-cheering-victory-462", ini=1.0, f=.25, sube=None): cama(AMB + son, a, b, g, lp=lp, ini=ini, f=f, sube=sube)
def viento(a, b, g, lp=1400, f=.4, sube=None): cama(AMB + "lumoir_wind_05", a, b, g, lp=lp, f=f, sube=sube)
def apaga(t, g, tono=1.0):                                               # un interruptor grande y la corriente que cae
    fx(PF + "m:light-switch-sound-2579", t, g, .25, tono=.62 * tono, r=.45); fx(IM + "cc0_dry-thud", t, g * .8, .2, tono=.7, lp=500, r=.4)
    n = int(.55 * SR); x = np.arange(n) / SR; y = np.sin(2 * np.pi * np.cumsum(118 * tono * np.exp(-x * 2.6)) / SR); y = np.sign(y) * np.abs(y) ** .5; fx(filt(y * np.exp(-x * 5), "low", 700), t, g * .35, ini=0, r=.4)
def camara(t, g): fx("shutters_flash/m:camera-digital-shutter-1432", t, g, .3, r=.2)
calle = AMB + "m:urban-ambience-during-the-day-2505"; pajaros = AMB + "m:sub-urban-ambience-and-birds-371"

# ═ 1 · El héroe más fuerte del mundo ═
a1, a2, a3, yo = S(1) - .1, w(1, "y") - .08, S(2) - .1, w(2, "yo")
cama(calle, 0, S(7) - .4, .34, lp=2400, f=.05); gente(0, 3.4, .85, f=.05); gente(3.2, yo - .1, .30, lp=1300, ini=5)
fx(IM + "m:submarine-metal-impact-783", 0, .55, 1.6, lp=1800, r=.4, sal=.6); fx(IM + "m:dramatic-metal-explosion-impact-1687", 0, .32, 1.2, lp=1400, sal=.6); camara(.40, .30); camara(1.33, .26); [fx(PF + "haz_Door_Squeak_Reverb", t, .16, .8, tono=.55, lp=1500, r=.4) for t in (1.7, 4.4, 7.1)]
acorde(STR, [50, 57, 62, 66], 0, 2.7, .42, at=.03); heroe(HRN, .06, .44, .60); heroe("trumpet", .06, .44, .20, 12); nota(TI, 38, 0, 1.4, .60); nota(TI, 45, 1.38, 1.2, .50)
arp(PZ, [50, 57, 62, 57, 48, 55, 60, 55], a1 + .1, a2, .20, .34); acorde(STR, [55, 59, 62], a1, a2 - a1, .20, at=.3)
arp(PZ, [47, 54, 59, 54], a2 + .06, a3 - .1, .20, .30); fx(SP + "mi_twinkle_magic_down.mp3", w(1, "perdió"), .13, 1.2, r=.3, hp=600); nota("bassoon", 47, w(1, "no") - .02, .30, .42); nota("bassoon", 42, w(1, "sabe"), .55, .44)
acorde(TR, [55, 59, 62], a3, yo - a3 - .1, .34, at=1.2); fx(RI + "mi_reverse_sweep.mp3", yo - .72, .26, .70, lp=6000); vuelo(w(2, "soy") - .24, .50, .6)
sub(yo - .02, .85); nota(PI_, 38, yo - .02, 2.0, .55); acorde(CH, [62, 65, 69], yo, .9, .34, at=.05); brillo(yo, .34)

# ═ 2 · El truco ═
b0 = S(3) - .16; T = b0 + .42; b1, b2, c0 = w(3, "y") - .08, w(3, "él", 1) - .1, S(4) - .08
pasos(b0, T, .13, .34, 1.1); vuelo(T, .60, .9); fx(PF + "m:cloth-slide-out-1898", T, .30, .5); viento(b0, b1, .5, 2200, .1); brillo(w(3, "sostengo") - .05, .28); fx(CL + "synth__glass_tick_2800hz", w(3, "sostengo"), .05, .1)
arp(PZ, [62, 66, 69, 66, 64, 67, 71, 67], b0, b1, .155, .32); nota(HRN, 69, T, .7, .42, at=.04); nota(HRN, 74, T + .35, 1.0, .38, at=.04); acorde(STR, [55, 59, 62], b1, b2 - b1, .30, at=.25)
cama(WH + "m:engine-slow-spinning-whoosh-2650", b2, c0, 1.0, lp=520, f=.15); fx(IM + "m:submarine-metal-impact-783", b2 + .05, .22, .8, lp=900); [fx(IM + "cc0_dry-thud", b2 + k * .30, .22, .2, tono=.8, lp=700) for k in range(8)]; brillo(w(3, "yo", 1), .22, 1.15)
arp(PZ, [57, 61, 64, 61], b2, c0, .155, .32); nota(CB, 45, b2, c0 - b2, .36); nota("bassoon", 57, w(3, "detrás") - .02, .16, .4); nota("bassoon", 52, w(3, "detrás") + .20, .35, .4)
for t, m in zip(np.arange(S(4), F(4) - .4, .42), [47, 54, 50, 54, 47, 54, 50, 54, 45, 52, 49, 52]): nota(PZ, m, t, .3, .36); nota(PZ, m + 12, t + .21, .2, .18)
brillo(w(4, "brillan") - .05, .30); mel(CEL, w(4, "brillan"), [(0, 86, .5), (.12, 90, .5), (.24, 93, .9)], .24)
acorde(TR, [59, 62, 66], S(5), w(5, "verlo") - S(5), .26, at=.8); fx("ticks_typing/cc0_clock-tick", w(5, "cosa"), .16, .1); nota(CEL, 90, w(5, "verlo"), 1.2, .26); nota(PI_, 66, w(5, "verlo"), 1.4, .30)
fx(PF + "haz_Door_Squeak_Reverb", w(5, "si") + .1, .10, .8, tono=.5, lp=1200); T = w(5, "cae"); vuelo(T - .15, .34, .7, 1800); fx(IM + "m:falling-hit-on-gravel-756", T + .20, .30, .6, lp=1400); nota(CB, 33, T, 1.2, .50); mel(PZ, w(5, "se"), [(0, 64, .15), (.12, 61, .15), (.24, 57, .3)], .34)
arp(PZ, [50, 57, 62, 57, 55, 59, 62, 59], S(6), w(6, "siempre"), .20, .26); vuelo(w(6, "cada"), .24, .6)
viento(S(6) + 1.5, S(9) - .2, .42, 1500, .8); cama(calle, S(7) - .5, S(9) - .3, .16, lp=1200, f=.3); mira(S(7) - .10, .52, .50); acorde(STR, [50, 57, 62], S(7) - .1, 2.4, .13, at=.8)
nota(PI_, 55, S(8), 2.0, .34); nota(PI_, 62, S(8), 2.0, .26); nota(PI_, 54, w(8, "presumir"), 1.7, .34); nota(PI_, 61, w(8, "presumir"), 1.7, .24)

# ═ 3 · El incendio ═
g0 = S(9) - .25; g4 = F(9) + .05; cama(AMB + "m:campfire-burning-crackles-1329", g0, g4 - .1, 1.0, f=.25); cama(cabina(g4 - g0 + 1, .2), g0, g4 - .1, .95, lp=240, f=.2); fx(WH + "m:deep-air-woosh-2604", g0, .40, 1.2, lp=1600)
nota(CB, 35, g0, 4.0, .46, at=.4); acorde(TR, [59, 62, 66], g0 + .3, 3.4, .30, at=1.6); [latido(t, .34) for t in (36.2, 37.05)]; mel("music_box", w(9, "tenía"), [(0, 74, .6), (.32, 71, .6), (.64, 66, .9)], .26)
T = w(9, "vino"); fx(PF + "haz_Door_Squeak_Reverb", w(9, "techo") - .25, .40, .9, tono=.45, lp=2200, r=.5); fx(IM + "m:wood-hard-hit-2182", w(9, "techo") + .25, .34, .5, tono=.8, r=.4); fx(IM + "m:dramatic-metal-explosion-impact-1687", w(9, "encima"), .62, 1.6, lp=2200, sal=.8, r=.4); fx(IM + "m:wood-hard-hit-2182", w(9, "encima"), .60, .6, tono=.6, r=.4); sub(w(9, "encima"), .8); fx(SD + "m:trailer-screaming-people-annihilation-351", T, .10, 1.0, lp=1800, sal=.5); nota(TI, 35, w(9, "encima"), 1.4, .55)
T = w(9, "papá"); acorde(STR, [55, 59, 62], T, 1.9, .36, at=.5); acorde(STR, [57, 61, 64, 69], T + 1.85, 1.8, .46, at=.3); mel(CE, T, [(0, 62, .7), (.6, 66, .8), (1.3, 67, .7), (1.95, 69, 1.4)], .46, at=.12); fx(PF + "m:cloth-slide-out-1898", w(9, "abrazó"), .30, .5)
fx(RI + "mi_riser_flashback_short.mp3", w(9, "pasó") - 1.0, .30, 1.0, lp=6500); T = w(9, "pasó") + .15; fx(WH + "m:cinematic-suspense-swell-786", T - 1.2, .24, 1.3, lp=4500); brillo(T, .50, .9, 1.8); sub(T, .7); mel(CEL, T, [(0, 86, .4), (.10, 90, .4), (.20, 93, .4), (.30, 98, .8)], .30)

# ═ 4 · Al otro día ═
cama(pajaros, S(10) - .15, S(12) + 5.4, .42, f=.25); acorde(STR, [50, 57, 62], S(10), 3.0, .14, at=.8); mel("music_box", S(10) + .05, [(0, 74, .7), (.5, 81, .7), (1.0, 83, .4), (1.25, 81, .4), (1.5, 86, 1.4)], .30); fx(PF + "m:cloth-slide-out-1898", w(10, "capa") - .1, .34, .6); vuelo(w(10, "capa"), .22, .6, 2600)
brillo(w(10, "brillaban") - .05, .34); acorde(TR, [59, 62, 66], w(10, "y") - .1, 2.0, .20, at=.5); nota(PI_, 47, w(10, "y"), 2.0, .30); nota(CEL, 90, w(10, "brillaban"), 1.3, .24)
for k, (ms, t) in enumerate([([47, 54, 59, 62], S(11)), ([43, 50, 55, 59], w(11, "veces") - .1), ([50, 57, 62, 66], w(11, "niña") - .1), ([45, 52, 57, 61], w(11, "autógrafo") - .1)]): arp(PI_, ms, t, [w(11, "veces") - .1, w(11, "niña") - .1, w(11, "autógrafo") - .1, S(12) - .3][k], .235, .30)
fx(PF + "m:paper-scroll-in-an-office-2383", w(11, "autógrafo") + .1, .20, .8, lp=5000); mel(CEL, w(11, "niña"), [(0, 78, .4), (.2, 81, .5)], .20)
heroe(PI_, S(12) + .05, .56, .40); acorde(STR, [50, 57, 62, 66], S(12), 2.3, .22, at=.9); acorde(STR, [55, 59, 62, 66], w(12, "por", 1) - .15, 1.7, .28, at=.6); nota(VI, 78, w(12, "por", 1), 1.5, .16, at=.6)
nota(PI_, 43, S(13), 1.6, .34); nota(PI_, 55, S(13), 1.6, .24); D3 = [w(13, "diez") - .05, w(13, "tres") - .05, w(13, "rescates") - .05]; cama(calle, D3[0], S(14) - .3, .28, lp=2000, f=.1)
for k, t in enumerate(D3): nota(TI, [38, 43, 45][k], t, .9, .55); fx(IM + "m:submarine-metal-impact-783", t, .34, .8, lp=1700, tono=1 + .12 * k, r=.3); brillo(t + .02, .20, 1 + .1 * k, .9); acorde(HRN, [[50, 57, 62], [55, 59, 62], [57, 61, 64]][k], t, [1.15, .75, .9][k], .36, at=.03); arp(PZ, [[62, 66, 69], [67, 71, 74], [69, 73, 76]][k], t, t + [1.15, .75, .8][k], .13, .26)
gente(D3[0], w(13, "ni") - .1, .5, lp=2600, ini=3, f=.15); [fx("ticks_typing/cc0_clock-tick", w(13, x) - .02, .24, .1, tono=.8) for x in ("ni", "un", "solo")]; nota(PZ, 57, w(13, "error"), .3, .40); nota(PZ, 45, w(13, "error") + .16, .5, .40)

# ═ 5 · Apagón ═
k0 = S(14) - .3; viento(k0, S(18) - .2, .34, 700, .6); cama(AMB + "m:horror-ambience-2482", k0, S(16) - .2, .40, lp=900, f=.6)
nota(CB, 34, k0, 3.0, .50, at=.5); nota(CB, 33, k0 + 2.9, 3.0, .50, at=.3); acorde(CH, [57, 58], k0 + .6, 2.6, .26, at=1.0, lp=1500); [apaga(k0 + .55 + k * .42, .34 + .03 * k, 1 - .05 * k) for k in range(4)]; pasos(w(14, "volvió"), w(14, "única"), .46, .30, .85, 1300, .5)
T = w(14, "única") - .05; fx(PF + "m:light-switch-sound-2579", T, .28, .2); cama(seno(120, 3.4, .020) + seno(240, 3.4, .010) + seno(360, 3.4, .006), T, w(14, "sin"), 1.6, f=.03); nota(CEL, 82, T + .05, 1.0, .20); nota(CEL, 81, T + .55, 1.4, .20)
T = w(14, "sin") - .02; fx(PF + "mi_glass_shatter_tinkle.mp3", T, .34, .8, r=.4); apaga(T + .04, .60, .8); sub(T + .04, .8); acorde(TR, [56, 57], T, .9, .24, at=.05)
nota(CB, 35, S(15), 3.6, .42, at=.4); mel(PZ, S(15) + .05, [(0, 59, .2), (.5, 62, .2), (1.0, 58, .2), (1.5, 59, .3)], .32); pasos(S(15), F(15) - 1.6, .42, .20, 1.0, 1200, .4); T = w(15, "me") - .10; vuelo(T - .15, .34, .5, 2600); sub(T + .04, .9); acorde(TR, [59, 62, 65], T, 1.4, .46, at=.03); nota(PI_, 35, T, 2.0, .50)
nota(CB, 33, S(16) - .1, 8.6, .36, at=.6); acorde(CH, [57, 60], S(16), 3.0, .16, at=1.0, lp=1400); h0, h1 = w(16, "tu") - .1, w(16, "te") - .1; cama(AMB + "m:campfire-burning-crackles-1329", h0, h1, .8, lp=1300, f=.10, ini=4); fx(WH + "m:deep-air-woosh-2604", h0 - .1, .30, .9, lp=1100); mel(CE, h0, [(0, 57, 1.1), (1.0, 60, .8), (1.7, 59, 1.0)], .40, at=.15); fx(SD + "m:trailer-screaming-people-annihilation-351", h0 + .4, .05, 1.2, lp=700, sal=.6)
nota(PI_, 33, h1 + .1, 2.4, .44); nota(PI_, 57, h1 + .1, 2.4, .22); nota(PI_, 60, F(16) - .3, 1.8, .24); latido(h1 + .3, .30)
T = w(17, "llevaste") - .05; brillo(S(17), .22, .7); fx(CL + "m:on-or-off-light-switch-tap-2585", S(17) - .15, .20, .15); acorde(TR, [56, 59, 62, 65], S(17), 1.9, .38, at=.7); fx(RI + "haz_Dark_Cinematic_Riser_1", S(18) - 1.0, .24, .9, lp=4500, ent=.4)

# ═ 6 · La torre ═
n0 = S(18) - .15; ap = w(20, "apagó"); viento(n0, S(27) - .25, .62, 1500, .3, sube=[(n0, .7), (S(20), .8), (S(21), 1.0), (S(23), .55), (S(26), .6), (S(26) + 2.4, 1.5), (S(27) - .3, 1.5)]); gente(n0 + .8, ap, .34, lp=1200, son="m:rioting-crowd-376", f=.6); sub(n0 + .1, .7)
arp(STR, [47, 54, 47, 59, 47, 54, 47, 57], n0 + .1, w(18, "y"), .19, .36); arp(STR, [43, 50, 43, 55, 43, 50, 45, 57], w(18, "y"), S(19) - .05, .19, .38); mel(HRN, n0 + .15, [(0, 59, 1.4), (1.5, 62, 1.4), (3.1, 61, .8), (3.9, 57, 1.6)], .40, at=.1); nota(TI, 35, n0 + .1, 1.0, .5); nota(TI, 43, w(18, "y"), 1.0, .45)
[camara(w(18, "cámaras") + d, g) for d, g in ((-.35, .16), (-.12, .22), (.04, .26), (.22, .20), (.40, .16))]; vuelo(n0 + .1, .40, 1.2, 2400)
acorde(TR, [54, 58, 61], S(19), F(19) - S(19) + .1, .40, at=1.4); nota(CB, 42, S(19), 1.6, .42); nota(CB, 30, w(19, "salta"), 1.4, .50); nota(TI, 42, w(19, "salta"), 1.0, .5); [latido(t, .36) for t in (w(19, "salta") + .75, )]; cama(seno(120, 12, .012) + seno(60, 12, .02), n0, ap, .9, f=.3)
[apaga(ap - .02 + d, g, q) for d, g, q in ((0, .85, .8), (.16, .5, .95), (.30, .42, .7), (.46, .34, .6))]; sub(ap, 1.0); fx(IM + "m:deep-dark-horror-drum-557", ap, .55, 1.8, lp=900, sal=.9); fx(SD + "m:trailer-screaming-people-annihilation-351", ap + .5, .12, 1.4, lp=1500, sal=.8)
[latido(t, .44) for t in np.arange(S(21) - .1, w(21, "oí"), .62)]; [latido(t, .50) for t in np.arange(w(21, "borde") + .5, S(22) - .2, .50)]; pasos(w(21, "papá") - .1, w(21, "borde") + .35, .19, .52, .95, 1700, .35); fx(PF + "m:cloth-slide-out-1898", w(21, "correr"), .22, .6); acorde(TR, [59, 60], w(21, "oí"), S(22) - w(21, "oí"), .36, at=2.6); nota(CB, 35, w(21, "oí"), 4.4, .40, at=1.0); nota(VI, 83, w(21, "grité"), 2.4, .16, at=1.8)
sub(S(22), .9); nota(TI, 35, S(22), 1.6, .6); acorde(STR, [47, 54, 59, 62], S(22), 3.4, .44, at=.05); mel(CE, S(22) + .2, [(0, 71, 1.0), (.9, 69, 1.0), (1.8, 66, 1.8)], .42, at=.1)
# casi nada: solo viento… y la frase del padre
mira(S(24) - 1.05, .50, .34, 71); nota(PI_, 47, S(24) - .05, 2.0, .26); acorde(STR, [55, 59, 62], S(25) - .3, 2.6, .18, at=1.4); nota(PI_, 74, w(25, "manos"), 1.2, .28); nota(PI_, 73, w(25, "bolsillos"), 1.6, .28); brillo(F(25) + .05, .16, .85)
x0, x1 = w(26, "soltó"), w(26, "saltó"); fx(IM + "m:short-slap-or-clap-2167", x0, .22, .2, lp=2200); fx(SD + "m:trailer-screaming-people-annihilation-351", x0 + .1, .26, 1.2, lp=2600, tono=1.25, sal=.7); acorde(TR, [59, 62, 65, 68], S(26), x1 - S(26), .48, at=.6); nota(TI, 35, x0, 1.0, .55); sub(x1, .9); vuelo(x1 - .05, .70, 1.2, 3000); fx(PF + "m:cloth-slide-out-1898", x1, .40, .6); cama(WH + "haz_howling", x1, S(27) - .35, .9, lp=2200, f=.3); [latido(t, .60) for t in (x1 + .55, x1 + 1.05)]

# ═ 7 · La luz ═
sq = w(27, "saqué"); by = w(27, "tanto") - .15; dia = F(27); brillo(sq - .15, .42, .9, 1.8); fx(SP + "mi_shine_glint.mp3", sq, .26, 1.0, r=.5); nota(PI_, 50, sq - .1, 2.0, .44); nota(PI_, 69, sq - .1, 2.0, .34); nota(PI_, 74, sq + .4, 2.0, .34)
acorde(CH, [57, 62, 66], S(27), by - S(27), .34, at=2.4); acorde(STR, [50, 57, 62, 66], S(27), 2.1, .32, at=1.4); acorde(STR, [55, 59, 62, 67], S(27) + 2.0, 1.0, .42, at=.4); acorde(STR, [57, 61, 64, 69], S(27) + 2.95, by - S(27) - 2.95, .54, at=.5); [nota(TI, 45, by - 1.1 + k * .11, .2, .16 + .04 * k) for k in range(10)]
gente(w(27, "delante"), by, .30, lp=1600, son="m:big-crowd-talking-loop-364"); fx(RI + "mi_riser_flashback_short.mp3", by - 1.2, .40, 1.2, lp=7000); fx(WH + "m:cinematic-suspense-swell-786", by - 1.4, .30, 1.4, lp=5000)
fx(SD + "m:distant-thunder-explosion-1278", by, .46, 1.5, lp=900, sal=1.2, r=.4); sub(by, 1.0); brillo(by, .60, .8, 2.2); fx(WH + "m:deep-air-woosh-2604", by, .60, 1.8, lp=3000, sal=.9)
acorde(STR, [50, 57, 62, 66, 69], by, S(28) - by, .50, at=.03); acorde(CH, [62, 66, 69, 74], by, S(28) - by, .32, at=.05); heroe(HRN, by, .36, .56); heroe("trumpet", by, .36, .22, 12); nota(TI, 38, by, 1.6, .80); nota("tubular_bells", 62, by, 2.2, .30)
viento(S(28) - .3, S(29) - .1, .95, 2600, .25); arp(STR, [47, 54, 59, 62], S(28) - .1, w(28, "a"), .15, .46); arp(STR, [43, 50, 55, 59], w(28, "a"), w(28, "a", 1), .15, .48); arp(STR, [50, 57, 62, 66], w(28, "a", 1), w(28, "y"), .15, .50); arp(STR, [45, 52, 57, 61], w(28, "y"), S(29) - .3, .15, .54)
for x, m in ((w(28, "a"), 43), (w(28, "a", 1), 50), (w(28, "y"), 45)): nota(TI, m - 5 if m > 45 else m, x - .1, .9, .55); vuelo(x - .15, .42, .7, 3200); mel(HRN, S(28) - .05, [(0, 71, 1.2), (1.85, 74, .9), (2.8, 78, .9), (3.75, 76, 2.0)], .22, at=.05)
fx(SD + "m:trailer-screaming-people-annihilation-351", w(28, "cegada") - .1, .14, 1.2, lp=2400, sal=.6)
T = S(29) - .28; fx(WH + "m:cinematic-suspense-swell-786", T - .9, .30, 1.0, lp=4000); brillo(T + .2, .46, .75, 2.2); sub(T + .25, .8); vuelo(T, .5, .8, 2600); viento(S(29) - .2, S(30) - .5, .30, 1200, .3)
acorde(STR, [55, 59, 62, 67], T + .15, 2.0, .50, at=.12); acorde(CH, [62, 67, 71], T + .15, 2.0, .34, at=.2); acorde(STR, [50, 57, 62, 66], w(29, "vez") - .1, 3.0, .42, at=.4); mel(VI, T + .3, [(0, 74, .9), (.85, 79, .9), (1.75, 78, 1.0), (2.7, 76, .9), (3.5, 74, 1.4)], .24, at=.12); gente(F(29) - .5, S(30) - .2, .34, lp=1500, f=.6, ini=2)

# ═ 8 · Desde la primera noche ═
m0 = S(30) - .6; cama(pajaros, m0, END - .1, .46, f=.8); viento(m0, END - .1, .20, 1100, .8); nota(PI_, 50, S(30), 2.4, .30); nota(PI_, 57, S(30) + .3, 2.2, .24); nota(PI_, 66, S(30) + .6, 2.0, .24)
nota(PI_, 47, S(31), 2.4, .32); nota(PI_, 62, S(31) + .3, 2.0, .24); nota(PI_, 66, w(31, "primera"), 2.0, .28); acorde(STR, [47, 54, 59], S(31), 2.2, .14, at=1.0); nota(PI_, 43, S(32), 2.6, .32); nota(PI_, 59, S(32) + .3, 2.0, .24); nota(PI_, 62, w(32, "seguiste"), 1.8, .26); nota(PI_, 45, F(32) + .15, 1.4, .26); nota(PI_, 61, F(32) + .45, 1.2, .22)
mira(S(33) - .05, .50, .52, 74); acorde(STR, [50, 57, 62, 66], S(33) - .1, 3.4, .30, at=.8); mel(CE, S(33), [(0, 62, 1.1), (1.0, 61, 1.0), (2.0, 62, 1.6)], .30, at=.2); nota(VI, 81, w(33, "mirando"), 1.6, .13, at=.6)
arp(PI_, [50, 57, 62, 66], S(34), w(34, "más"), .22, .30); arp(PI_, [47, 54, 59, 62], w(34, "más"), S(35), .22, .32); acorde(STR, [50, 57, 62], S(34), 1.8, .24, at=.6); acorde(STR, [47, 54, 59, 62], w(34, "más"), 1.5, .30, at=.4)
v0 = w(35, "saltó"); acorde(STR, [43, 50, 55, 59], S(35), v0 - S(35), .38, at=.3); arp(PI_, [43, 50, 55, 59], S(35), v0, .22, .34); heroe(HRN, S(35) + .1, .50, .34); fx(PF + "m:cloth-slide-out-1898", S(35) + .2, .16, .5)
d_ = (w(35, "sabiendo") - .14 - (v0 - .12)) / 3
for k in range(3): vuelo(v0 - .10 + k * d_, .52, .55, 3000); nota(TI, [45, 45, 45][k], v0 - .1 + k * d_, .6, .42 + .06 * k)
acorde(STR, [45, 52, 57, 61, 64], v0 - .1, 2.0, .46, at=.3); T = w(35, "sabiendo") - .14; acorde(STR, [55, 59, 62, 67], T, F(35) - T, .24, at=.3); nota(PI_, 74, w(35, "no"), 1.4, .30); nota(PI_, 76, w(35, "volar") - .02, 1.4, .30)
T = F(35) - .10; pasos(T, T + .2, .1, .2); vuelo(T + .28, .60, 1.1, 3200); fx(PF + "m:cloth-slide-out-1898", T + .3, .30, .6); brillo(T + .45, .42, .85, 2.0); acorde(STR, [50, 57, 62, 66, 69], T + .25, END - T - .4, .60, at=.1); acorde(CH, [62, 66, 69], T + .25, END - T - .4, .36, at=.3); heroe(HRN, T + .30, .40, .62); nota(TI, 38, T + .3, 1.6, .6); nota(PI_, 86, T + 2.0, 1.4, .36); nota(PI_, 50, T + 2.0, 1.4, .40)
mezclar("papa_heroe_p1.m4a", silencios=[(ap + .62, w(21, "oí") - .1, .05), (F(22) + .4, S(24) - 1.1, .02), (F(26) + .85, S(27) - .05, .05)], corte=END - .02, musica=-7)
