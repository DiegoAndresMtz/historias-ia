"""Sonido de «El hombre que saltó del avión»: caída y tormenta → jazz de atraco → amenaza → noche → bosque → río → archivo → final sin resolver.
Uso: python3 stories/hombre_avion/sonido.py  → remo/public/hombre_avion_p1.m4a (mismos tiempos que remo/src/redondos/hombre_avion.ts)"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_base import *
from sonido_base import E as G
END = iniciar(__file__)
s = lambda sc, n=0: ln(sc, n)["start"]; fi = lambda sc, n=0: ln(sc, n)["end"]
a2 = s("s01", 1) - .10; b0 = s("s02") - .20; b1 = s("s02", 1) - .12; tPide = pal("s02", "pide"); c0 = s("s03") - .14; tTo = pal("s03", "nota") + .42; d0 = s("s03", 1) - .12; tGu = pal("s03", "guarda"); e0 = s("s04") - .14; f0 = s("s04", 1) - .22; tBo = pal("s04", "bomba"); g0 = s("s05") - .14; g1 = pal("s05", "dinero") - .04; g2 = pal("s05", "paraca") - .04
h0 = s("s06") - .16; h1 = pal("s06", "recibe") - .10; h2 = pal("s06", "ordena") - .08; i0 = s("s07") - .18; tLl = pal("s07", "llueve"); j0 = s("s07", 1) - .16; tQ = pal("s07", "quita") + .16; tC = pal("s07", "corbata") + .22; k0 = s("s07", 2) - .16; tAb = pal("s07", "puerta"); l0 = s("s07", 3) - .10; tS = pal("s07", "salta"); jz = tS + .74; m0 = s("s08") - .20; tAn = pal("s08", "durante") + .10
n0 = s("s08", 1) - .12; tCu = s("s08", 1) + .28; o0 = s("s08", 2) - .12; tPc = s("s08", 2) + .35; p0 = s("s09") - .20; q0 = s("s09", 1) - .14; tBi = pal("s09", "billetes"); r0 = s("s09", 2) - .14; tSu = pal("s09", "suyos"); s0 = s("s10") - .18; tNi = pal("s10", "uno."); t0 = s("s11") - .20; tFb = pal("s11", "fbi"); s1 = pal("s11", "dej") - .10; tOf = pal("s11", "buscarlo") + .42; u0 = s("s12") - .20; v0 = s("s12", 1) - .16; tNa = pal("s12", "nadie"); tVa = fi("s12", 1) + .30; tNe = END - .42

# ── efectos ──
PAPEL = "paper_foley/m:paper-debris-pour-in-office-2388"; ROCE = "paper_foley/m:cloth-slide-out-1898"
def trueno(t, g, cerca=True): fx("sub_drops/m:strong-close-thunder-explosion-1300" if cerca else "sub_drops/m:distant-thunder-explosion-1278", t, g, 2.6, sal=1.2, r=.2)
trueno(.02, .50); trueno(1.55, .26, False); trueno(2.62, .34)
fx(PAPEL, .0, .34, 3.4, hp=500, sal=.6); fx("whooshes_swells/m:landing-jet-flying-whoosh-1576", 0, .30, 2.6, sal=1.0); fx("sparkle_playful/cc0_coins-handful-1", pal("s01", "200") - .02, .22); fx("clicks/cc0_tap", .55, .18)
fx("whooshes_swells/m:deep-air-woosh-2604", a2 - .05, .42, 1.8, sal=.7); trueno(a2 + 1.12, .40); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", b0 - .06, .12, .3)
def ding(t, g=.11): fx(seno(988, .5) * np.exp(-np.arange(int(.5 * SR)) / SR * 6), t, g, r=.2); fx(seno(784, .8) * np.exp(-np.arange(int(.8 * SR)) / SR * 4), t + .28, g, r=.2)
ding(b0 + .20)
for k in range(7): fx("impacts/cc0_dry-thud", b0 + .10 + k * .383, .10, lp=700, tono=1.3)
fx("paper_foley/m:a-couple-of-glasses-clink-154", b0 + .55, .13, .8); fx("paper_foley/m:turning-the-newspaper-big-page-1097", b0 + 1.35, .15, .9)
fx(ROCE, b1 + .55, .18, .5); fx("clicks/lumoir_tap_03", tPide + .10, .20); fx("paper_foley/m:dropping-ice-into-a-glass-2834", tPide + .72, .36, 1.2)
fx("paper_foley/cc0_paper-handle-1", c0 + .25, .40); fx("paper_foley/m:paper-quick-movement-2380", tTo - .05, .42); fx("pops/synth__bloop_up_2", d0 + .60, .16); fx(ROCE, tGu + .02, .34, .6); fx("sparkle_playful/mi_shine_glint.mp3", tGu + .20, .16)
fx("sub_drops/m:bass-rumble-hum-2297", e0, .30, f0 - e0 + .3, lp=180, sal=.5, ent=.5)
fx("clicks/lumoir_button_press", f0 + .10, .55, tono=1.2); fx("clicks/lumoir_button_press", f0 + .20, .50, tono=1.1); fx("paper_foley/haz_Door_Squeak_Reverb", f0 + .22, .10, .7, tono=1.5, sal=.3); fx("impacts/m:cinematic-glass-hit-suspense-677", tBo + .04, .22, 2.0, lp=3200, sal=1.0); fx("sub_drops/m:bass-rumble-hum-2297", tBo, .55, 1.6, lp=170, sal=.8); fx("sub_drops/m:human-single-heart-beat-490", tBo + .50, .60, lp=300); fx("sub_drops/m:human-single-heart-beat-490", tBo + 1.05, .52, lp=300)
for k in range(7): fx("ticks_typing/cc0_clock-tick", f0 + .25 + k * .30, .22, hp=600)
fx("paper_foley/m:paper-quick-movement-2380", g0 + .08, .20); fx("sub_drops/m:money-bag-drop-1989", g1 + .12, .85, 1.0); fx("impacts/cc0_dry-thud", g1 + .13, .7, lp=600); fx(PAPEL, g1 + .15, .30, .9, hp=500, sal=.5)
for k, d in enumerate((0, .22, .46, .68)): fx("impacts/cc0_dry-thud", g2 + d + .14, .62, lp=900, tono=.95 + .07 * k); fx(ROCE, g2 + d + .10, .24, .35, tono=1.1)
for k in range(9): fx("impacts/cc0_dry-thud", h0 + .08 + k * .21, .12, lp=650, tono=1.2 + .05 * (k % 3))
fx("sparkle_playful/haz_shinesfx", h1 + .42, .20, 1.0); fx(PAPEL, h1 + .05, .34, 1.0, hp=500, sal=.4)
ding(h2 + .10, .08); fx("whooshes_swells/m:landing-jet-flying-whoosh-1576", h2 + .30, .55, 2.0, sal=.8, ent=.4); fx("sub_drops/m:bass-rumble-hum-2297", h2 + .35, .55, 1.6, lp=200, ent=.5, sal=.4)
for k in range(9): fx("impacts/cc0_impact-wood-light", h2 + .60 + k * .095, .07 + .012 * k, .12, tono=1.4)
trueno(tLl + .02, .62); fx("whooshes_swells/m:cinematic-wind-swoosh-1471", i0, .26, 1.7, sal=.5)
fx(ROCE, tQ - .02, .50, .5); fx("whooshes_swells/m:short-transition-sweep-175" if False else "paper_foley/m:paper-quick-movement-2380", tQ + .10, .20, lp=2500); fx(ROCE, tC + .05, .22, .5); trueno(tC + .55, .26, False)
fx("paper_foley/haz_Door_Lock_1", tAb - .22, .60, .6); fx("paper_foley/haz_Basemend_Door_Slam", tAb + .04, .55, 1.0, lp=1800, sal=.4); fx("whooshes_swells/haz_howling", tAb + .08, .42, l0 - tAb + .2, sal=.2, ent=.15); fx(PAPEL, tAb + .15, .40, 1.5, hp=400); trueno(tAb + .50, .30)
for k in range(3): fx("impacts/m:metal-bowl-hit-1842", l0 + .02 + k * .10, .10, .2, lp=2200, tono=.8)
fx("whooshes_swells/m:cinematic-wind-swoosh-1471", tS - .10, .55, 1.4, sal=.5); trueno(tS + .42, .48); fx("whooshes_swells/m:landing-jet-flying-whoosh-1576", jz, .34, m0 - jz + .05, sal=.25); trueno(jz + .06, .22, False); fx(PAPEL, tS + .06, .30, 1.2, hp=500, sal=.4)
for k in range(6): fx("impacts/m:falling-on-undergrowth-390", m0 + .12 + k * .34, .13, .22, tono=1.2 + .1 * (k % 2), lp=3000)
fx("clicks/m:on-or-off-light-switch-tap-2585", m0 + .05, .22)
fx("impacts/m:falling-on-undergrowth-390", tCu - .06, .42, .5, tono=1.25); fx("pops/pop__Pop", tCu + .10, .34); fx("pops/synth__bloop_down", tCu + .42, .16)
def buho(t, g=.30):
    for dt, d, f in ((0, .16, 392), (.26, .52, 370)): x = seno(f, d, 1, .25) + .18 * seno(2 * f, d); fx(filt(x, "low", 1400) * np.hanning(len(x)) ** .5, t + dt, g, r=.5)
buho(tPc + .05); fx("paper_foley/m:paper-quick-movement-2380", o0 + .05, .12, lp=2000)
for k in range(5): fx("impacts/m:falling-hit-on-gravel-756", p0 + .27 + k * .645, .20, .32, tono=1.25, lp=5000)
fx("impacts/m:falling-hit-on-gravel-756", q0 + .28, .28, .7, tono=1.1, lp=4500); fx("paper_foley/m:paper-crumple-2382" if False else "paper_foley/m:paper-crinkle-2385", tBi - .05, .30, .8); fx("sparkle_playful/mi_shine_glint.mp3", tBi + .40, .14)
fx("impacts/lumoir_tension_01", tSu, .22, 1.2, lp=4000, sal=.6)
for k in range(6): fx("impacts/m:falling-hit-on-gravel-756", s0 + .22 + k * .40, .17, .30, tono=1.0 + .1 * (k % 3), lp=4500)
fx(ROCE, tNi - .05, .20, .4); fx("pops/synth__bloop_down", tNi + .02, .18)
fx("impacts/cc0_dry-thud", t0 + .20, .14, lp=600); fx("impacts/cc0_dry-thud", t0 + .52, .14, lp=600); fx("paper_foley/cc0_drag-item", tFb - .12, .55, .7); fx("impacts/cc0_dry-thud", tFb + .32, .45, lp=700)
fx("clicks/lumoir_tap_03", tOf - .10, .16); fx("paper_foley/m:light-switch-sound-2579", tOf - .02, .75, .4, r=.35)
fx("whooshes_swells/m:slow-sweeping-swoosh-163", v0 - 1.1, .22, 1.2, sal=.3); fx("shutters_flash/m:camera-digital-shutter-1432", u0 + .06, .16, .3)
fx("paper_foley/m:dropping-ice-into-a-glass-2834", tNa + .42, .22, .8, ini=.25); trueno(tVa, .66); trueno(tVa + 1.05, .30, False); fx("paper_foley/m:light-switch-sound-2579", tNe, .55, .4, r=.3)

# ── ambientes ──
LL = "ambience/m:heavy-storm-rain-loop-2400"; VI = "ambience/lumoir_wind_05"
cama(LL, 0, b0, .55, lp=6000); cama(VI, 0, b0, 1.0)
cama(cabina(b1 + 30), b0, i0, .85); cama("ambience/m:people-indoors-ambience-2981", b0, e0, .30, lp=2400); cama("ambience/m:people-indoors-ambience-2981", h0, h1, .45, lp=3000)
cama(LL, i0, j0, .80); cama(VI, i0, j0, .9); cama(cabina(8, .4, 5), j0, l0, .9); cama(LL, j0, tAb + .05, .22, lp=900); cama(LL, tAb + .05, m0, .85); cama("ambience/lumoir_wind_03", tAb + .05, m0, 1.3, sube=[(tAb, .4), (l0, 1.1), (tS + .3, 1.4), (m0, .5)])
cama("ambience/m:light-rain-loop-1253", m0, tAn, .55); cama("ambience/m:night-crickets-near-the-swamp-1782", m0, tAn, .30); cama(VI, tAn, n0, .75, hp=300); cama("ambience/m:summer-night-crickets-1787", n0, p0, .55)
cama("ambience/m:sounds-of-the-river-and-birds-2453", p0, t0, .95); cama("ambience/haz_Stream_Water.mp3", p0, t0, .30, lp=4000)
cama("ambience/m:cinematic-room-tone-loop-3199", t0, v0, .55); cama("ambience/m:light-rain-loop-1253", t0, u0, .16, lp=1200); cama(cabina(8, .4, 6), v0, tNe, 1.0, f=.5); cama(LL, v0, tNe, .22, lp=900)

# ── música: motivo de atraco (mi–sol–si–la#–si) que nunca termina de resolver ──
MOT = [(0, 64), (1, 67), (2, 71), (3, 70), (3.5, 71), (5, 67), (6, 64)]
# 1) caída: cuerdas y metales
for m in (40, 47, 52): nota("tremolo_strings", m, 0, a2, .30, at=.15, lp=3200)
nota("timpani", 40, .02, 1.4, .85); acorde("brass_section", (52, 59, 64), .02, .8, .26)
for i, (b, m) in enumerate(MOT): nota("brass_section", m, .42 + b * .30, .32, .24); nota("string_ensemble_1", m - 12, .42 + b * .30, .3, .22)
for i in range(11): nota("pizzicato_strings", (40, 47, 52, 47)[i % 4], .30 + i * .30, .2, .34)
nota("timpani", 40, 2.62, 1.0, .5)
for i, m in enumerate((76, 74, 71, 70, 67, 64, 59, 52)): nota("orchestral_harp", m, a2 + .05 + i * .11, 1.0, .26)
acorde("string_ensemble_1", (40, 52, 58), a2 + .5, 1.3, .20, at=.6, lp=1500)
# 2) jazz de atraco: contrabajo caminando, vibráfono, chasquidos
B = 60 / 116
CAM = [40, 43, 45, 46, 47, 46, 45, 43, 45, 48, 50, 51, 52, 50, 47, 42]; AC = [(62, 67, 71), (62, 67, 71), (60, 64, 67), (61, 66, 70)]
def jazz(a, b, fz=1.0, mel=True, chas=True, sube=0):
    n = int(math.ceil((b - a) / B))
    for i in range(n):
        t = a + i * B
        if t > b - .10: break
        nota("acoustic_bass", CAM[i % 16] + sube, t, B * .9, .74 * fz)
        if i % 8 == 7: nota("acoustic_bass", CAM[i % 16] + 1 + sube, t + B * .66, B * .3, .45 * fz)
        if chas and i % 2 == 1 and t < b - .2: fx("impacts/m:short-slap-or-clap-2167", t, .085 * fz, .16, hp=1200, r=.35)
        fx("ticks_typing/cc0_clock-tick", t, .05 * fz, .05, hp=4000, r=.02)
        if t + B * .66 < b: fx("ticks_typing/cc0_clock-tick", t + B * .66, .035 * fz, .05, hp=4000, r=.02)
        if i % 4 == 1: acorde("vibraphone", [m + sube for m in AC[(i // 4) % 4]], t + B * .66 * (i % 8 == 1), B * 1.6, .135 * fz)
    if mel:
        for k in range(1 + n // 8):
            for q, m in MOT:
                t = a + (k * 8 + q) * B
                if t < b - .15: nota("vibraphone", m + 12 + sube, t, B * .9, .25 * fz)
jazz(b0 + .06, e0 - .02)
# 3) amenaza
for m in (28, 40): nota("cello", m if m > 35 else 40, e0, f0 - e0 + .2, .26, at=.6, lp=900)
nota("tremolo_strings", 52, e0 + .4, f0 - e0, .12, at=.8, lp=1600)
acorde("tremolo_strings", (52, 53, 58), f0, g0 - f0 - .1, .17, at=.5, lp=2600); nota("timpani", 40, tBo + .04, 1.6, .75); nota("piano", 28, tBo + .04, 1.8, .55, lp=1500)
# 4) exige / Seattle
jazz(g0 + .02, h2 - .02, 1.08, True, True, 0); nota("timpani", 40, g1 + .13, .6, .5); acorde("muted_trumpet", (64, 67), g1 + .13, .28, .20); acorde("muted_trumpet", (66, 70), g2 + .14, .28, .20); nota("timpani", 45, g2 + .60, .5, .4)
for i, m in enumerate((76, 79, 83, 88)): nota("vibraphone", m, h1 + .42 + i * .06, .8, .16)
for i in range(9): nota("string_ensemble_1", 52 + i, h2 + .30 + i * .13, .2, .20 + .015 * i); nota("brass_section", 52 + i, h2 + .30 + i * .13, .16, .08 + .012 * i)
# 5) noche: ostinato que crece hasta el salto
b2 = 60 / 132 / 2; n_ = int((tS - .06 - i0) / b2)
for i in range(n_): t = i0 + .04 + i * b2; g_ = .20 + .24 * i / n_; nota("cello", (40, 47, 40, 46, 40, 47, 43, 46)[i % 8], t, b2 * .9, g_, lp=2600); (i % 4 == 0) and nota("timpani", 40, t, .3, g_ * .8)
acorde("tremolo_strings", (52, 59), i0, tS - i0 - .05, .13, at=1.2, lp=2600); nota("tremolo_strings", 64, k0, tS - k0 - .05, .13, at=.8, lp=3200); nota("tremolo_strings", 70, tAb + .1, tS - tAb - .15, .13, at=.4, lp=3600)
nota("timpani", 40, tS + .02, 1.6, .95); acorde("brass_section", (40, 52, 58, 64), tS + .02, .9, .27); acorde("string_ensemble_1", (52, 58, 64, 70), tS + .02, 1.3, .20)
for i, m in enumerate((83, 82, 79, 76, 71, 70, 67, 64, 59, 58, 52)): nota("orchestral_harp", m, tS + .55 + i * .075, .9, .24)
# 6) bosque: pasos de puntillas
p_ = .30; BO = [52, 55, 58, 57, 58, 55, 52, 51]
for i in range(int((o0 + 1.55 - m0) / p_)): nota("pizzicato_strings", BO[i % 8], m0 + .12 + i * p_, .2, .30); (i % 4 == 2) and nota("bassoon", BO[i % 8] - 12, m0 + .12 + i * p_, .25, .20)
nota("bassoon", 46, tCu + .42, .35, .30); nota("bassoon", 45, tCu + .66, .4, .28); nota("bassoon", 43, tPc + .78, .30, .30); nota("bassoon", 40, tPc + 1.0, .5, .30)
# 7) río: cálido
for i, m in enumerate((55, 62, 67, 71, 74, 71, 67, 62, 52, 59, 64, 67, 71, 67, 64, 59)): t = p0 + .10 + i * .33; (t < r0 - .1) and nota("orchestral_harp", m, t, 1.2, .24)
for q, m in ((.0, 79), (.99, 83), (1.65, 81), (1.98, 79), (2.64, 76), (3.3, 74), (4.2, 76)): (p0 + .43 + q < r0 - .2) and nota("clarinet", m, p0 + .43 + q, .7, .17, at=.06)
acorde("string_ensemble_1", (43, 55, 62), p0 + .1, q0 - p0, .12, at=1.0, lp=2000); acorde("string_ensemble_1", (45, 52, 60), q0, r0 - q0, .13, at=.8, lp=2000)
nota("timpani", 40, tSu, 1.0, .55); acorde("muted_trumpet", (64, 70), tSu, .5, .22); acorde("tremolo_strings", (52, 58, 64), tSu, s0 - tSu + .1, .16)
for i in range(7): nota("pizzicato_strings", (52, 55, 58, 57, 55, 52, 47)[i], s0 + .10 + i * .27, .2, .30); nota("bassoon", (40, 43, 46, 45, 43, 40, 35)[i] + 12, s0 + .10 + i * .27, .2, .14)
for dt, m in ((.10, 63), (.36, 62), (.62, 61)): nota("muted_trumpet", m, tNi + dt, .26 if dt < .6 else .6, .24)
# 8) archivo: el motivo, solo, en piano
for q, m in ((0, 64), (.42, 67), (.84, 71), (1.4, 70), (2.0, 67), (2.42, 64)): nota("piano", m, t0 + .25 + q, 1.6, .24, lp=3800, r=.5)
for m in (40, 47): nota("piano", m, t0 + .25, 2.8, .18, lp=1600, r=.4)
nota("cello", 40, t0 + .6, tOf - t0 - .5, .12, at=1.0, lp=1000)
# 9) tablero y final: vuelve el jazz, a media luz, y se queda en el aire
jazz(u0 + .05, v0 - .02, .95)
B = 60 / 100
for i in range(4): t = v0 + .10 + i * B; (t < tVa - .1) and nota("acoustic_bass", (40, 43, 45, 46)[i], t, B * .9, .62)
for q, m in ((.2, 76), (1.0, 79), (1.8, 83), (2.6, 82)): t = v0 + .1 + q * B; (t < tVa - .05) and nota("vibraphone", m, t, 1.2, .26, r=.5)
nota("timpani", 40, tVa + .02, 1.6, .6); acorde("tremolo_strings", (52, 58), tVa, tNe - tVa, .10, at=.3, lp=2200)
for i, m in enumerate((76, 79, 83, 82)): nota("vibraphone", m + (12 if i == 3 else 0), tVa + .55 + i * .27, 1.4, .22, r=.6)
mezclar("hombre_avion_p1.m4a", silencios=[(b0 - .14, b0 + .02, .1), (m0 - .10, m0 + .05, .2), (tOf, tOf + .5, .25)], corte=tNe)
