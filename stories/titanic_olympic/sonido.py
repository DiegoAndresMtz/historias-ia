"""Sonido de «¿Y si no era el Titanic?»: mar de noche → ragtime de 1911 en el astillero → choque → conspiración de puntillas → banquero → submarino → el número → ragtime → final con la luz que se va.
Uso: python3 stories/titanic_olympic/sonido.py  → remo/public/titanic_olympic_p1.m4a (mismos tiempos que remo/src/redondos/titanic.ts)"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_base import *
from sonido_base import E as G
END = iniciar(__file__)
s = lambda sc, n=0: ln(sc, n)["start"]; fi = lambda sc, n=0: ln(sc, n)["end"]; P = pal
def num(n, x): return [w[1] for w in ln("s08", n)["words"] if x in w[0]][0]
tNo = P("s01", "no"); a2 = tNo - .10; b0 = s("s02") - .20; tCa = P("s02", "casi"); tTi = P("s02", "titanic"); tOl = P("s02", "olympic"); c0 = s("s03") - .20; tCh = P("s03", "choca"); c1 = tCh + .10; H0 = c1 + .42; d0 = s("s03", 1) - .18; tSl = P("s03", "seguro") + .16; e0 = s("s04") - .18; e1 = s("s04", 1) - .10
e2 = P("s04", "les") - .08; e3 = P("s04", "hundieron") - .26; tCo = P("s04", "cobrar"); e4 = tCo - .34; f0 = s("s05") - .20; f1 = s("s05", 1) - .14; g0 = s("s05", 2) - .12; g1 = P("s05", "última") - .02; T1 = g0 + .06; h0 = s("s06") - .20; cl = P("s06", "encaja") + .06; h1 = s("s06", 1) - .16; i0 = s("s07") - .22; i1 = P("s07", "una") - .14
tNu = P("s07", "número"); i2 = tNu + .10; t401 = s("s07", 1); j0 = s("s08") - .22; j1 = s("s08", 1) - .16; t4 = num(0, "400"); t5 = num(1, "401"); k0 = s("s09") - .18; tSi = s("s09"); tEr = P("s09", "titanic"); l0 = s("s10") - .22; l1 = P("s10", "prueba") - .20; tNe = END - .34
IM, PF, SP, SD, AMB = "impacts/", "paper_foley/", "sparkle_playful/", "sub_drops/", "ambience/"

def bocina(t, d, g, f=(98, 123.5, 147)):                                  # bocina de vapor
    n = int(d * SR); q = np.arange(n) / SR; e = np.minimum(1, q / .16) * np.minimum(1, (d - q) / .35); x = sum(np.sign(np.sin(2 * np.pi * a * q + .3 * np.sin(2 * np.pi * 4.1 * q))) * .5 + np.sin(2 * np.pi * a * q) for a in f) / len(f); r = np.random.default_rng(3).normal(0, 1, n); x = filt(x + .10 * filt(r, "band", [300, 1600]), "low", 760) * e; fx(x, t, g, r=.55, ini=0, sal=.02)
def sonar(t, g=.16, f=1180):
    n = int(1.5 * SR); q = np.arange(n) / SR; x = np.sin(2 * np.pi * f * q) * np.exp(-q * 4.2) * np.minimum(1, q / .004); fx(x + .25 * np.sin(2 * np.pi * f * 2 * q) * np.exp(-q * 9), t, g, r=.8, ini=0)
def crujido(t, g=.3, tono=.6): fx(PF + "haz_Door_Squeak_Reverb", t, g, 1.4, tono=tono, lp=1700, r=.5, sal=.5)

# ── efectos ──
bocina(.02, 1.9, .15); crujido(.35, .20, .45); crujido(1.35, .16, .62); fx(SD + "m:bass-rumble-hum-2297", 0, .38, 2.2, lp=160, sal=.8)
for d, q in ((.92, .30), (2.02, .34)): fx("clicks/lumoir_button_press", d, q * .7, tono=.7); fx("glitch/m:machine-activation-short-3180" if False else "clicks/m:metal-click-1122", d + .02, q * .5)
for i, q in enumerate((0, .08, .15, .21, .28)): t = tNo + .60 + q; fx(IM + "m:metal-hammer-hit-833", t - .02, .12 + .03 * i, .5, tono=1.25 - .08 * i, r=.3); fx(SD + "m:thin-metal-plate-drop-3158", t + .12, .07, .5, tono=1.1 - .06 * i, lp=5000); fx(AMB + "haz_Splash_2.mp3", t + .78, .16 + .02 * i, .8, tono=1.05 - .04 * i, sal=.3)
fx(IM + "m:submarine-metal-impact-783", tNo + .92, .40, 1.6, lp=2600, sal=.8)
# astillero
for k in range(4): fx(IM + "m:metal-hammer-hit-833", b0 + .24 + k * .952, .055, .4, tono=1.5, lp=3500, r=.6)
for t in (b0 + .16, b0 + .30): fx("whooshes_swells/cc0_whoosh-1" if False else PF + "m:paper-quick-movement-2380", t, .10, lp=2500)
fx("pops/pop__Pop", tCa + .02, .16); fx("pops/pop__Pop", tCa + .12, .14, tono=1.2); fx("pops/synth__bloop_up_2", tTi + .04, .11); fx("pops/synth__bloop_up_2", tOl + .04, .11, tono=1.12)
# choque
bocina(c0 + .25, 1.0, .11, (147, 185, 220)); bocina(c0 + 1.2, .9, .17, (82, 98, 123)); fx(AMB + "haz_Wake_Splash_Boat.mp3", c0, .26, c1 - c0 + .4, sal=.3)
fx(IM + "m:dramatic-metal-explosion-impact-1687", H0 - .03, .85, 2.0, sal=.9); fx(IM + "m:factory-metal-hard-hit-2980", H0, .70, 1.2); fx(IM + "m:cinematic-water-metal-hit-1306", H0 + .03, .50, 1.8, sal=.8); fx(AMB + "haz_Ocean_Waves_Crashing_1.mp3", H0 + .08, .42, 1.7, sal=.9); crujido(H0 + .30, .34, .42); fx(SD + "m:bass-rumble-hum-2297", H0, .8, 1.6, lp=150, sal=.8)
# seguro
fx(IM + "cc0_stamp-thud", tSl - .02, 1.0); fx(IM + "cc0_dry-thud", tSl, .6, lp=500); fx(PF + "m:paper-quick-movement-2380", tSl + .18, .40); fx("pops/synth__bloop_down", tSl + .46, .16)
# teoría
fx(PF + "m:paper-crinkle-2385", e0 + .06, .12, .4); fx("impacts/cc0_dry-thud", e0 + .72, .30, lp=1500, tono=1.3); fx(SP + "mi_shine_glint.mp3", e0 + 1.12, .18)
fx(AMB + "m:male-crowd-whispering-456", e1, .22, e2 - e1 + .1, hp=300, sal=.2, ent=.1)
for i in range(5): t = e2 + .16 + i * .155; fx("tape_film/mi_ratchet_clicks_bursts_a.mp3", t - .02, .16, .18, tono=1 + .05 * i); fx(IM + "m:metal-hammer-hit-833", t + .15, .22, .28, tono=1.35 + .07 * i, r=.2)
bocina(e3 + .05, 1.2, .16); fx(AMB + "haz_Wake_Splash_Boat.mp3", e3, .22, e4 - e3, sal=.2); fx("whooshes_swells/m:cinematic-wind-swoosh-1471", e3 + .2, .24, 1.2, sal=.4)
fx(PF + "m:glasses-clinking-2836", tCo + .04, .50, 1.0); fx(SP + "cc0_coins-clink-sequence", e4 + .10, .22, 1.0); fx(SP + "cc0_coins-handful-1", tCo + .25, .20, .8)
# banquero
fx("whooshes_swells/m:slow-sweeping-swoosh-163", f0 - .1, .20, 1.0, sal=.3); fx(SP + "mi_shine_glint.mp3", f0 + 1.18, .20)
B2 = np.pi / 9.2 / ((.10 + 2.15) / (g0 + .15 - f1))
for k in range(int((g0 - f1) / B2) + 1): fx(IM + "cc0_impact-wood-light", f1 + .05 + k * B2, .20, .2, tono=.95 + .08 * (k % 2), lp=3500)
fx(IM + "m:gearbox-working-2046", f1, .07, g0 - f1, lp=1800, sal=.2, ent=.2)
fx(IM + "cc0_impact-wood-light", T1 + .15, .40, .3, tono=.8); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", T1 + .10, .16, .5); fx("pops/pop__Pop", T1 + .32, .18); fx("pops/pop__Pop", T1 + .49, .18, tono=1.25)
fx(PF + "m:paper-quick-movement-2380", g1 + .10, .22, tono=.9); fx(PF + "m:paper-crinkle-2385", g1 + .60, .20, .4)
for k in range(5): fx(IM + "cc0_impact-wood-light", g1 + .06 + k * .33, .15 * (1 - .15 * k), .2, tono=1.0 + .08 * (k % 2), lp=2600)
# todo encaja / bajó a mirar
fx(PF + "m:paper-quick-movement-2380", h0 + .05, .22); fx("impacts/cc0_dry-thud", cl, .55, lp=1500); fx(SP + "haz_shinesfx", cl + .10, .20, 1.0); fx(AMB + "m:happy-party-horn-sound-530", cl + .28, .10, .6)
fx(AMB + "haz_Underwater_Splash_1.mp3", h1 - .05, .75, 1.8, sal=.8); fx(AMB + "haz_Splash_1.mp3", h1 - .12, .35, .7, lp=3500); fx(AMB + "haz_Water_Boil_Bubbles.mp3", h1 + .1, .30, i0 - h1, lp=2600, sal=.4, ent=.2); fx("pops/synth__bloop_up_2", h1 + .82, .14)
sonar(i0 + .12, .20); sonar(i0 + 1.75, .13); fx("animals/haz_Sea_Creature_Whale_Call_1.mp3", i0 + .35, .13, 2.0, lp=1600, sal=.9, ent=.3, r=.6); crujido(i0 + 1.2, .12, .4); fx(IM + "m:submarine-metal-impact-783", i0 + .9, .18, 1.6, lp=1200, sal=.8)
fx("glitch/m:futuristic-robotic-mechanism-2530", i1, .13, i2 - i1 + .5, lp=4000, sal=.3)
t = i1 + .05
while t < t401 + .02: fx(PF + "m:paper-crumple-2382" if False else "impacts/m:falling-hit-on-gravel-756", t, .11, .13, tono=1.7, hp=900, r=.05); t += .125
fx(SP + "mi_shine_glint.mp3", t401 + .20, .24); fx(IM + "m:submarine-metal-impact-783", t401 + .16, .55, 2.0, lp=2200, sal=1.2); fx(SD + "m:bass-rumble-hum-2297", t401 + .16, .55, 1.8, lp=150, sal=1.0); sonar(t401 + .95, .12)
# 400 / 401
for a, tn in ((j0, t4), (j1, t5)):
    t = a + .18
    while t < tn + .30: fx("whooshes_swells/m:mechanical-brush-transition-3146", t, .20, .16, tono=1.4, hp=700, r=.05); t += .21
    fx("pops/synth__bloop_up_2", tn + .46, .20, tono=1.0 if a == j0 else 1.12)
# sí era
fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", tSi + .24, .20, .5)
for i in range(11): fx("pops/pop__Pop", tSi + .28 + .075 * i, .13, tono=1.5 - .06 * i)
for t in (.55, .62, .75, .85, .95): fx(PF + "m:paper-quick-movement-2380", tSi + t + .15, .13, tono=1 + .3 * (t % .1) * 10 * .3)
fx("impacts/cc0_dry-thud", tEr + .55, .30, lp=500); fx("pops/synth__bloop_down", tEr + .60, .16)
# final
fx("glitch/m:machine-activation-short-3180", l0 + .10, .12, .9, lp=1500); fx(AMB + "haz_Water_Boil_Bubbles.mp3", l0, .26, l1 - l0 + .8, lp=2200, sal=.8, ent=.2); sonar(l1 + .15, .13); sonar(l1 + 2.0, .08); sonar(l1 + 3.6, .05); fx("pops/synth__bloop_up_2", l1 + 1.35, .06, lp=1500); fx("animals/haz_Sea_Creature_Whale_Call_2.mp3", l1 + 1.0, .12, 3.0, lp=1300, sal=1.2, ent=.5, r=.7); fx(IM + "m:submarine-metal-impact-783", tNe - .06, .30, .4, lp=900, sal=.1)

# ── ambientes ──
SEA = AMB + "haz_Ocean_Waves_Ambience_2.mp3"; UW = AMB + "haz_Underwater_Ambience_1.mp3"
cama(SEA, 0, b0, .8, lp=3800); cama("ambience/lumoir_wind_05", 0, b0, .55); cama(AMB + "haz_Waterfall_Ambience_1.mp3", 0, a2, .35, lp=2500)
cama(AMB + "m:sub-urban-ambience-and-birds-371", b0, c0, .40); cama(SEA, c0, d0, 1.0); cama(AMB + "m:cinematic-room-tone-loop-3199", d0, e2, .45); cama(SEA, e2, e3, .45, lp=1800); cama(SEA, e3, e4, .8, lp=3000); cama(AMB + "m:cinematic-room-tone-loop-3199", e4, f0, .45)
cama(AMB + "haz_Lake_Shore_Boats_Ambience.mp3", f0, h0, .55); cama(AMB + "m:people-indoors-ambience-2981", f0, h0, .16, lp=2000); cama(AMB + "m:cinematic-room-tone-loop-3199", h0, h1, .45); cama(UW, h1 - .02, i0, 1.0); cama(UW, i0, j0, .75, lp=900); cama(AMB + "m:distant-sea-humming-ambiance-1191", i0, j0, .30, lp=500)
cama(AMB + "m:sub-urban-ambience-and-birds-371", j0, k0, .40); cama(AMB + "m:cinematic-room-tone-loop-3199", k0, l0, .45); cama(UW, l0, tNe, .85, lp=1000, sube=[(l0, 1), (l1 + 1, 1), (tNe, .35)]); cama(AMB + "m:distant-sea-humming-ambiance-1191", l0, tNe, .35, lp=500)

# ── música ──
# tema de la duda: re–fa–la–sol#–la … (menor, sube y no se atreve a cerrar)
TE = [(0, 62), (1, 65), (2, 69), (3, 68), (4, 69), (6, 65), (7, 62)]
# 1) hundimiento
for m in (38, 45, 50): nota("tremolo_strings", m, .0, a2 + .2, .28, at=.10, lp=2600)
nota("timpani", 38, .02, 1.4, .8); acorde("cello", (38, 45), 0, b0 - .2, .24, at=.2, lp=1300)
for q, m in TE[:5]: nota("french_horn", m - 12 + 12 * (q > 2), .18 + q * .33, .42, .26, at=.03, r=.5)
for i, m in enumerate((81, 80, 77, 74, 69)): nota("orchestral_harp", m, tNo + .58 + [0, .08, .15, .21, .28][i], .9, .30, r=.4)
nota("timpani", 38, tNo + .92, 1.2, .9); acorde("tremolo_strings", (50, 56, 62, 68), tNo + .92, b0 - tNo - 1.05, .20, lp=3200); acorde("brass_section", (38, 50, 56), tNo + .92, .8, .22)
# 2) ragtime del astillero
def rag(a, n, bpm, tr=0, mel=None, fz=1.0, ac=None):                       # tuba en el tiempo, piano en el contratiempo, melodía sincopada
    b = 60 / bpm; ac = ac or [(48, (64, 67, 72)), (43, (65, 67, 71)), (48, (64, 67, 72)), (43, (65, 67, 71)), (45, (64, 67, 73)), (50, (66, 69, 72)), (43, (65, 71, 74)), (48, (64, 67, 72))]
    for i in range(n):
        t = a + i * b; ba, cc = ac[i % len(ac)]; nota("tuba", ba - 12 + tr, t, b * .55, .62 * fz); acorde("honkytonk_piano", [m + tr for m in cc], t + b * .5, b * .32, .15 * fz); fx("ticks_typing/cc0_tick-soft", t + b * .5, .10 * fz, .06, hp=2500, r=.02); (i % 2) and nota("woodblock", 76, t, .1, .12 * fz)
    for q, d, m in mel: t = a + q * b; (t < a + n * b - .05) and (nota("honkytonk_piano", m + tr, t, d * b, .34 * fz), nota("clarinet", m + tr, t, d * b * .9, .13 * fz, at=.02))
MR = [(0, .5, 76), (.5, .25, 77), (.75, .75, 79), (1.5, .5, 76), (2, .25, 72), (2.25, .5, 74), (2.75, .25, 76), (3, .75, 72), (4, .25, 73), (4.25, .5, 76), (4.75, .75, 79), (5.5, .5, 78), (6, .25, 77), (6.25, .5, 74), (6.75, .25, 71), (7, .9, 72)]
rag(b0 + .02, 8, 60 / ((c0 - b0) / 8), 0, MR, .82)
# 3) choque
n = int((H0 - c0) / .15)
for i in range(n): nota("cello", (38, 38, 45, 38, 44, 38, 45, 41)[i % 8], c0 + .04 + i * .15, .13, .22 + .25 * i / n, lp=2600); (i % 4 == 0) and nota("timpani", 38, c0 + .04 + i * .15, .3, .3 + .4 * i / n)
acorde("tremolo_strings", (50, 57), c0, H0 - c0, .13, at=1.0, lp=2800); [nota("tremolo_strings", 62 + i, c0 + .3 + i * .28, .3, .10 + .02 * i, lp=3400) for i in range(8) if c0 + .3 + i * .28 < H0 - .05]
nota("timpani", 38, H0, 1.6, 1.0); acorde("brass_section", (38, 50, 53, 56, 62), H0, 1.0, .30); acorde("tremolo_strings", (44, 50, 56), H0 + .1, d0 - H0 - .15, .15, at=.2, lp=1800)
# 4) el seguro no paga
for i, (q, m) in enumerate(((0, 50), (.26, 53), (.52, 50))): (d0 + .08 + q < tSl - .1) and nota("pizzicato_strings", m, d0 + .08 + q, .2, .32)
nota("timpani", 38, tSl, .7, .6)
for dt, m, d in ((.30, 62, .24), (.56, 61, .24), (.82, 60, .24), (1.08, 59, .55)): (tSl + dt < e0 - .1) and nota("trombone", m, tSl + dt, d, .26, at=.02)
# 5) la teoría: de puntillas
b = 60 / 112
def sigilo(a, z, fz=1.0, tr=0, mel=True):
    BA = [38, 45, 41, 44, 38, 45, 43, 42]
    for i in range(int((z - a) / b) + 1):
        t = a + i * b
        if t > z - .08: break
        nota("pizzicato_strings", BA[i % 8] + 12 + tr, t, .2, .36 * fz); nota("acoustic_bass", BA[i % 8] + tr, t, b * .8, .52 * fz); (i % 2) and fx("impacts/m:short-slap-or-clap-2167", t, .07 * fz, .14, hp=1500, r=.3)
        (t + b / 2 < z) and nota("pizzicato_strings", 57 + tr, t + b / 2, .15, .16 * fz)
    if mel: [nota("clarinet", m + tr, a + q * b, b * .85, .20 * fz, at=.02) for k in range(3) for q, m in [(x + 8 * k, y) for x, y in TE] if a + q * b < z - .1]
sigilo(e0 + .06, e2 - .02)
for i, m in enumerate((62, 65, 69, 72, 74)): t = e2 + .16 + i * .155; nota("vibraphone", m + 12, t + .15, .5, .26); nota("pizzicato_strings", m, t, .2, .34)
nota("cello", 38, e2, e3 - e2, .16, at=.2, lp=1200)
acorde("tremolo_strings", (38, 50, 56, 62), e3, e4 - e3, .20, at=.4, lp=2400); nota("timpani", 38, e3 + .05, 1.2, .6); [nota("french_horn", m, e3 + .12 + i * .36, .34, .24, at=.03, r=.4) for i, m in enumerate((50, 56, 57))]
rag(e4 + .04, 3, 128, 2, [(0, .25, 76), (.25, .25, 77), (.5, .25, 78), (.75, .75, 79), (1.5, .25, 84), (2, .5, 84)], 1.0, [(48, (64, 67, 72)), (43, (65, 71, 74)), (48, (64, 72, 76))])
# 6) banquero
b = 60 / 104
for i, m in enumerate((38, 41, 45, 44)): nota("bassoon", m, f0 + .06 + i * .30, .26, .36)
nota("cello", 38, f0, 1.6, .14, at=.8, lp=1000); acorde("vibraphone", (62, 65, 68), f0 + 1.18, .5, .18)
bb = (g0 - f1) / 6
for i in range(6): t = f1 + .04 + i * bb; nota("tuba", (38, 45, 38, 44, 41, 45)[i], t, bb * .5, .60); acorde("pizzicato_strings", ((62, 65, 69), (61, 64, 69), (62, 65, 69), (62, 65, 68), (60, 65, 69), (61, 64, 67))[i], t + bb / 2, .2, .15)
for q, d, m in ((0, .9, 50), (1, .45, 53), (1.5, .45, 57), (2, .9, 56), (3, .45, 57), (3.5, .45, 53), (4, .9, 52), (5, .9, 49)): nota("bassoon", m, f1 + .04 + q * bb, d * bb, .32, at=.02)
nota("timpani", 38, T1 + .15, .5, .5); nota("pizzicato_strings", 50, T1 + .34, .2, .34); nota("pizzicato_strings", 56, T1 + .50, .2, .34)
for i, m in enumerate((81, 77, 74, 69, 65, 62, 57)): nota("orchestral_harp", m, g1 + .10 + i * .085, .8, .22, r=.4)
acorde("tremolo_strings", (50, 56), g1 + .5, h0 - g1 - .55, .12, at=.3, lp=2000); nota("bassoon", 38, g1 + .72, .5, .28)
# 7) todo encaja → agua
[nota("pizzicato_strings", m, h0 + .05 + i * .11, .18, .30) for i, m in enumerate((57, 62, 65, 69)) if h0 + .05 + i * .11 < cl]
nota("timpani", 45, cl, .8, .6); acorde("brass_section", (57, 61, 64, 69), cl, .55, .26); acorde("honkytonk_piano", (57, 61, 64, 69, 73), cl, .6, .16); [nota("glockenspiel", m, cl + .10 + i * .07, .6, .18) for i, m in enumerate((81, 85, 88, 93))]
for i, m in enumerate((50, 57, 62, 64, 69, 74, 76, 81, 76, 74, 69, 64)): t = h1 + .10 + i * .20; (t < i0) and nota("orchestral_harp", m, t, 1.4, .24, r=.6)
acorde("string_ensemble_1", (50, 57, 64), h1 + .1, i0 - h1, .13, at=.7, lp=1800); acorde("choir_aahs", (62, 69), h1 + .3, i0 - h1 - .2, .09, at=.6, lp=2000, r=.6)
# 8) abismo
acorde("cello", (38, 45), i0, j0 - i0 - .6, .20, at=.6, lp=900); acorde("tremolo_strings", (62, 63), i0 + .3, t401 - i0 - .3, .07, at=1.4, lp=2400)
for q, m in ((.25, 62), (.95, 65), (1.65, 69), (2.5, 68)): nota("piano", m, i0 + q, 2.0, .20, lp=3000, r=.7)
n = int((t401 - i1) / .21)
for i in range(n): nota("pizzicato_strings", (50, 51, 50, 53, 50, 56)[i % 6], i1 + .04 + i * .21, .15, .16 + .16 * i / n)
nota("timpani", 38, t401 + .16, 2.0, .9); acorde("string_ensemble_1", (38, 50, 57, 62, 66, 69), t401 + .16, j0 - t401 - .35, .20, at=.08, lp=3600, r=.5); [nota("glockenspiel", m, t401 + .20 + i * .09, 1.2, .18, r=.5) for i, m in enumerate((78, 81, 86, 90))]; acorde("french_horn", (50, 57, 66), t401 + .16, 1.2, .20, r=.5)
# 9) 400 / 401: el mismo compás, un tono más arriba
M4 = [(0, .5, 76), (.5, .25, 77), (.75, .75, 79), (1.5, .5, 76), (2, .25, 72), (2.25, .5, 74), (2.75, .25, 76), (3, .75, 72), (4, .5, 79), (4.5, .4, 84)]
rag(j0 + .03, 5, 60 / ((j1 - j0) / 5), 0, M4, .95); rag(j1 + .03, 5, 60 / ((k0 - j1) / 5), 2, M4, 1.0)
# 10) sí era
for i, m in enumerate((81, 80, 78, 77, 75, 74, 72, 69, 68, 65, 62)): nota("pizzicato_strings", m, tSi + .28 + .075 * i, .2, .28); nota("xylophone", m, tSi + .28 + .075 * i, .2, .12)
for dt, m, d in ((.45, 50, .22), (.70, 49, .22), (.95, 48, .5)): (tEr + dt < l0 - .05) and nota("bassoon", m, tEr + dt, d, .32)
# 11) el mar guardó la prueba: el tema, por fin, cierra
for q, m in ((0, 62), (.55, 65), (1.10, 69), (1.75, 68), (2.40, 69), (3.35, 65), (4.0, 64), (4.75, 62)): (l0 + .15 + q < tNe - .4) and nota("piano", m, l0 + .15 + q, 2.4, .26, lp=3400, r=.7)
acorde("string_ensemble_1", (38, 50, 57, 62), l0 + .1, 2.4, .13, at=.8, lp=1800, r=.5); acorde("string_ensemble_1", (43, 50, 58, 62), l0 + 2.4, 1.1, .13, at=.5, lp=1800, r=.5); acorde("string_ensemble_1", (45, 52, 57, 61), l0 + 3.45, .75, .13, at=.4, lp=1800, r=.5); acorde("string_ensemble_1", (38, 50, 57, 62), l0 + 4.15, tNe - l0 - 4.2, .15, at=.4, lp=1500, r=.5); nota("choir_aahs", 62, l0 + 2.4, tNe - l0 - 2.5, .08, at=1.0, lp=1800, r=.6)
mezclar("titanic_olympic_p1.m4a", musica=-8, silencios=[(tNo, fi("s01") + .02, .5), (tTi - .05, fi("s02") + .02, .5), (b0 - .10, b0 + .01, .12), (H0 - .10, H0 - .01, .15), (T1 + .22, g1 + .05, .55), (h1 - .10, h1 + .05, .25), (t401 - .12, t401 + .14, .15)], corte=tNe)
