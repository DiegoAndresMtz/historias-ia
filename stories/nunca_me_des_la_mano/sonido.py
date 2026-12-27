"""Sonido de «Nunca me des la mano». Re menor. Tres ideas: el apretón (piano re-fa-mi-la, siempre con un latido debajo), la muerte que pasa de una mano a otra (enjambre: soplo + trémolo + graves)
y Nico (cajita de música, casi una canción de cuna). La lista de muertos va con pizzicato y celesta, casi alegre: el narrador no siente culpa. Al final la cajita se rompe y queda el apretón.
Uso: python3 stories/nunca_me_des_la_mano/sonido.py → remo/public/nunca_me_des_la_mano_p1.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
END = iniciar(__file__); w = lambda n, x, q=0: P(n, nm(x), q)
STR, PZ, CB, CE, PI_, TR, CH, TI, CEL, VI, MB = "string_ensemble_1", "pizzicato_strings", "contrabass", "cello", "piano", "tremolo_strings", "choir_aahs", "timpani", "celesta", "violin", "music_box"
def mel(inst, t, L, v, **k):
    for d, m, u in L: nota(inst, m, t + d, u, v, **k)
def arp(inst, ms, a, b, dt, v, **k):
    t = a; i = 0
    while t < b - .03: nota(inst, ms[i % len(ms)], t, dt * 1.6, v * (1 if i % 4 == 0 else .78), **k); t += dt; i += 1
def brillo(t, g=.3, tono=1.0, d=1.6): fx(SP + "mi_shimmer_magic.mp3", t, g, d, tono=tono, r=.45, sal=.6, hp=500)
def apreton(t, g=.5, frio=True):                                         # la mano se cierra: tela, golpe sordo, latido
    fx(PF + "m:cloth-slide-out-1898", t - .10, g * .5, .35); fx(IM + "m:short-slap-or-clap-2167", t, g * .28, .16, lp=1500, tono=.8); fx(IM + "cc0_dry-thud", t, g * .8, .2, tono=.7, lp=600); latido(t + .02, g)
    if frio: fx(CL + "synth__glass_tick_2800hz", t + .03, .05, .1, r=.5)
def enjambre(a, b, g=.4, tono=1.0):                                      # la muerte cambia de cuerpo
    d = b - a; cama(soplo(d + .3, 260, 1500, 5, .7), a, b, g * .16, f=.12); fx(WH + "m:ghostly-whoosh-passing-2623", max(0, b - 1.05), g * .75, 1.3, tono=tono, lp=3200, r=.45, sal=.5); fx(WH + "m:deep-air-woosh-2604", max(0, b - .35), g * .7, .9, lp=900, tono=tono)
    r = np.random.default_rng(int(a * 100)); [fx(IM + "cc0_impact-wood-light", a + d * q, g * .10 * (.5 + q), .08, tono=1.5 + r.random() * 1.2, lp=3600, r=.3) for q in np.sort(r.random(int(10 * d + 5)))]
def cae(t, g=.6): fx(PF + "m:cloth-slide-out-1898", t - .22, g * .5, .3); fx(IM + "m:falling-on-undergrowth-390", t, g * .55, .5, lp=1300, tono=.85); fx(IM + "cc0_dry-thud", t + .02, g, .3, tono=.5, lp=420); fx(IM + "cc0_dry-thud", t + .17, g * .5, .25, tono=.65, lp=500)
def monitor(a, b, dt, g, plano=False):
    t = a
    while t < b: fx(seno(960, .09), t, g, ini=0, r=.25); t += dt
def tema(t, q, v, fin=57, inst=PI_, **k): mel(inst, t, [(0, 62, q * 1.6), (q, 65, q * 1.6), (2 * q, 64, q * 1.6), (3 * q, fin, q * 4)], v, **k)
def cuna(t, q, v, **k): mel(MB, t, [(0, 81, q * 2), (q, 77, q * 2), (2 * q, 74, q * 2), (3 * q, 77, q), (3.5 * q, 76, q), (4 * q, 74, q * 4)], v, **k)
def cuarto(a, b, g=.30): cama(AMB + "m:cinematic-room-tone-loop-3199", a, b, g, lp=1600, f=.25)
hosp = AMB + "m:people-indoors-ambience-2981"; calle = AMB + "m:urban-ambience-during-the-day-2505"; noche = AMB + "haz_House_Night_Ambience.mp3"

# ═ 1 · Trescientas y trescientas ═
tm = w(0, "matado"); a1 = S(1) - .12; a2 = w(1, "para") - .1
cama(AMB + "m:huge-crowd-cheering-victory-462", 0, tm + .04, 1.0, lp=4200, ini=1.0, f=.02); fx(IM + "m:deep-dark-horror-drum-557", 0, .45, 1.6, lp=1500, sal=.8); fx(WH + "m:cinematic-wind-swoosh-1471", 0, .3, .6, lp=5000); brillo(.45, .30); acorde(STR, [50, 57, 62, 66], 0, 2.5, .44, at=.02); mel("french_horn", .05, [(0, 62, .5), (.42, 69, .5), (.84, 74, 1.4)], .44)
fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", tm - .12, .30, .5, lp=3000); golpe(tm + .02, .40, 3000); sub(tm, 1.0); fx(IM + "m:hard-horror-hit-drum-565", tm, .55, 1.4, lp=1800, sal=.8); [cae(tm + d, g) for d, g in ((.10, .42), (.24, .36), (.40, .30), (.62, .24))]; acorde(TR, [50, 51, 57], tm, a1 - tm, .40, at=.03); nota(CB, 26 + 12, tm, 1.8, .5)
cuarto(a1, a2, .5); tema(a1 + .02, .30, .40); nota(CB, 38, a1, 1.6, .34, at=.2)
cama(calle, a2, S(2) - .2, .32, lp=2600, f=.06); cama(AMB + "m:huge-crowd-cheering-victory-462", a2, S(2) - .2, .34, lp=1900, ini=6, f=.1); acorde(STR, [53, 57, 62], a2, 1.3, .24, at=.1); acorde(STR, [50, 57, 62, 66], w(1, "héroe") - .12, 1.0, .34, at=.05); nota("french_horn", 74, w(1, "héroe") - .05, .8, .26); brillo(w(1, "héroe"), .18, 1.2, 1.0)

# ═ 2 · El poder ═
b0 = S(2) - .2; b1 = w(2, "toco") - .1; b2 = w(2, "y") - .08; b3 = S(3) - .1
cama(hosp, b0, w(3, "se") - .1, .20, lp=1100, f=.2); monitor(b0 + .3, b2 - .1, .92, .075); monitor(b2 + .5, b3 + .6, .62, .085); fx(PF + "m:cloth-slide-out-1898", b0 + .1, .16, .5)
arp(PZ, [50, 57, 62, 57, 53, 57, 65, 57], b0 + .05, b1, .21, .30); arp(PZ, [46, 53, 58, 53], b1, b2, .21, .28); nota(CE, 46, b1, 1.8, .30, at=.3); apreton(w(2, "toco") + .22, .40, False)
enjambre(w(2, "muriendo") - .35, w(2, "muriendo") + .55, .34); brillo(b2 + .1, .44, .9, 1.8); acorde(STR, [53, 57, 60, 65], b2, 1.3, .34, at=.12); mel(CEL, b2 + .1, [(0, 77, .4), (.12, 81, .4), (.24, 84, .9)], .28)
acorde(TR, [50, 53, 56], b3, w(3, "se") - b3 - .05, .32, at=.8); nota(CB, 38, b3, 2.0, .44, at=.1); enjambre(b3 + .15, w(3, "se") + .1, .42, .85); c1 = w(3, "se") - .1
arp(PI_, [50, 57, 62, 65, 62, 57], c1, S(4) - .5, .175, .34); arp(STR, [38, 45, 38, 46], c1, S(4) - .5, .35, .34); apreton(w(3, "dio") - .05, .52); enjambre(w(3, "mano"), w(3, "mano") + .7, .34); acorde(STR, [46, 53, 58, 61], w(3, "mano") - .1, 1.0, .36, at=.05); sub(w(3, "mano") + .30, .6)

# ═ 3 · Once años ═
d0 = S(4) - .3; mm = w(4, "mamá") - .12; hn = w(4, "mi") - .12; toq = w(5, "toqué"); ab = w(5, "abrió"); cy = w(5, "cayó"); e0 = S(6) - .1
fx("reverses_rewinds/m:fast-tape-rewind-cinematic-transition-1092", d0 - .1, .14, .6, lp=2600); cuna(d0 + .15, .40, .34); acorde(STR, [50, 57, 62], d0, 2.2, .16, at=.6)
cama(hosp, mm, e0, .26, lp=1400, f=.15); pasos(mm, hn, .19, .40, 1.15, 2600, .35); pasos(mm + .05, hn, .145, .22, 1.55, 3200, .35); arp(STR, [50, 57, 50, 58, 50, 57, 50, 53], mm, hn, .16, .36); nota(CE, 38, mm, 2.8, .36, at=.1); fx(PF + "haz_Door_Squeak_Reverb", w(4, "hospital"), .14, .7, tono=.8, lp=2200); fx(IM + "m:wood-hard-hit-2182", w(4, "hospital") + .1, .20, .4, lp=900)
fx(seno(960, 2.4, .5), hn, .055, ini=0, r=.3); mel(MB, hn + .1, [(0, 81, .5), (.42, 77, .5), (.84, 74, 1.2)], .24); acorde(STR, [46, 53, 58], hn, 2.2, .22, at=.5)
apreton(toq + .05, .42, False); brillo(ab - .1, .46, .9, 1.8); acorde(STR, [53, 57, 60, 65], ab - .1, 1.2, .34, at=.12); monitor(ab + .1, e0 + 2.4, .60, .07); mel(CEL, ab, [(0, 77, .4), (.12, 81, .4), (.24, 84, .8)], .26)
enjambre(w(5, "detrás") - .1, cy + .05, .46, .8); acorde(TR, [50, 51, 56, 57], w(5, "detrás"), cy - w(5, "detrás") + .1, .36, at=.9); cae(cy + .30, .72); sub(cy + .30, .9); nota(PI_, 26 + 12, cy + .30, 2.4, .5); nota(TI, 38, cy + .30, 1.4, .5)
cama(hosp, e0, S(7) - .4, .20, lp=800, f=.3); tema(e0 + .2, .52, .34); acorde(STR, [50, 53, 57], e0, 2.2, .14, at=.8); acorde(TR, [49, 52, 57], w(6, "yo") - .1, 1.7, .26, at=.5); nota(PI_, 50, w(6, "yo", 1) - .02, 2.0, .42); nota(PI_, 38, w(6, "yo", 1) - .02, 2.0, .42)

# ═ 4 · A quién le doy la mano ═ (casi un vals alegre)
g0 = S(7) - .35; cuarto(g0, S(8) - .2, .4); g1 = w(7, "guantes"); fx(PF + "m:squishing-a-soggy-cloth-shirt-3167", g1 - .15, .12, .4, lp=2600); fx(PF + "m:cloth-slide-out-1898", g1 - .1, .30, .4); fx(IM + "m:short-slap-or-clap-2167", g1 + .22, .18, .15, lp=3000)
def vals(a, b, v=.32, q=.30, tr=0):
    pr = [(50, 57, 62), (50, 57, 65), (46, 53, 62), (45, 52, 61)]; t = a; i = 0
    while t < b - .05:
        c = pr[(i // 3) % 4]; nota(PZ, c[0] - (0 if i % 3 else 0) + tr, t, .4, v * 1.1) if i % 3 == 0 else [nota(PZ, m + tr, t, .22, v * .62) for m in c[1:]]; t += q; i += 1
vals(g0 + .1, S(8) - .2, .30); mel(CEL, g0 + .1, [(0, 74, .5), (.6, 77, .5), (.9, 76, .5), (1.8, 69, .9)], .22); mel(CEL, w(7, "elijo"), [(0, 74, .3), (.3, 76, .3), (.6, 77, .3), (.9, 81, .8)], .22)
h0 = S(8) - .2; as_ = w(8, "asesino"); ni = w(8, "esa") - .1; h2 = S(9) - .1; lad = w(9, "ladrón"); tip = w(9, "después", 1) - .1; emp = w(9, "empujó"); h3 = S(10) - .1
cama(noche, h0, ni, .55, f=.08); apreton(as_ - .10, .60); golpe(as_ - .08, .16, 2200); vals(h0 + .05, h3 - .05, .32); nota(CB, 38, h0, 1.6, .38)
cama(hosp, ni, h2, .16, lp=1100, f=.1); enjambre(ni - .4, ni + .35, .30); brillo(w(8, "niña") - .15, .36, 1.05, 1.5); mel(CEL, w(8, "niña") - .1, [(0, 77, .3), (.12, 81, .3), (.24, 86, .8)], .26); monitor(w(8, "niña"), h2 - .1, .55, .06)
cama(noche, h2, tip, .55, f=.08); apreton(lad - .08, .60); golpe(lad - .06, .16, 2200); cae(lad + .45, .34)
cama(calle, tip, h3, .42, lp=2800, f=.06); fx(IM + "m:short-slap-or-clap-2167", emp - .05, .30, .25, lp=1600, tono=.7); vuelo(emp - .15, .34, .5); apreton(w(9, "calle") + .02, .56); golpe(w(9, "calle") + .04, .14, 2200)
# la música del vecino: bombo y bajo detrás de la pared… hasta que le da la mano
v0 = w(10, "ponía") - .25; v1 = w(10, "alta") + .22; t = v0; i = 0
cuarto(h3, S(11) - .1, .35)
while t < v1 - .02:
    k = np.arange(int(.20 * SR)) / SR; fx(np.sin(2 * np.pi * (52 * k + 34 * (1 - np.exp(-k * 26)) / 26 * 3)) * np.exp(-k * 13), t, .62, ini=0, r=.10); nota("synth_bass_1", [38, 38, 41, 36][(i // 2) % 4], t + .22, .16, .55, lp=700)
    if i % 2: fx(IM + "m:short-slap-or-clap-2167", t, .16, .12, lp=3000)
    [nota("lead_2_sawtooth", m, t + d, .10, .20, lp=1500) for d, m in ((0, 74), (.22, 77 if i % 2 else 72))]; t += .44; i += 1
vals(h3, v0 - .1, .28); fx("reverses_rewinds/m:vinyl-stop-fast-scratch-704", v1 - .06, .34, .5, lp=3400); apreton(v1 - .04, .66); sub(v1, .6)
j0 = S(11) - .08; cama(AMB + "m:sub-urban-ambience-and-birds-371", j0, S(12) - .35, .34, f=.12); vals(j0, F(11) + .35, .28, .30, 3); mel(CEL, j0 + .1, [(0, 77, .5), (.6, 81, .5), (.9, 84, .9), (1.8, 82, .5), (2.4, 81, .6)], .22); fx(PF + "m:a-couple-of-glasses-clink-154", w(11, "café") - .05, .18, .4, lp=5000, r=.2); brillo(w(11, "ángel"), .20, 1.3, 1.0); acorde(CH, [65, 69, 72], w(11, "ángel") - .1, 1.0, .20, at=.2)

# ═ 5 · La inspectora ═
k0 = S(12) - .22; pu = w(12, "puso"); cuarto(k0, S(16) - .4, .6); nota(CB, 38, k0, 3.6, .44, at=.2); acorde(TR, [50, 57], k0, 3.2, .20, at=1.0); [fx("ticks_typing/cc0_clock-tick", t, .09, .1, tono=.8, r=.25) for t in np.arange(k0 + .3, S(16) - .8, 1.0)]
fx(IM + "cc0_dry-thud", pu + .02, .60, .3, tono=.8, lp=1100, r=.25); fx(PF + "m:paper-debris-pour-in-office-2388", pu, .46, 1.7, lp=6000, r=.2, sal=.5); fx(PF + "mi_paper_shuffle_slide.mp3", w(12, "fotos") - .1, .26, .8); nota(TI, 38, pu, 1.2, .46); arp(PI_, [50, 57, 62, 53, 57, 65], pu + .1, F(12) + .3, .17, .30)
acorde(STR, [50, 53, 57], S(13), 2.8, .20, at=1.0); fx(PF + "m:paper-quick-movement-2380", S(13) + .3, .20, .4); nota(CB, 34, w(13, "y") - .1, 3.0, .40, at=.2); acorde(STR, [46, 53, 58], w(13, "y") - .1, 2.6, .24, at=.6); fx(PF + "cc0_page-turn", w(13, "y"), .18, .4); tema(w(13, "mano") - .10, .28, .38, 57); fx(IM + "m:deep-heartbeat-impact-498", w(13, "mano"), .30, .8, lp=400)
mel(PZ, w(14, "mucho"), [(0, 62, .2), (.4, 65, .2), (.8, 64, .3)], .36); acorde(STR, [50, 57, 62, 66], w(14, "inspectora"), .9, .16, at=.2)
o = w(15, "ofrecí"); fx(PF + "m:cloth-slide-out-1898", o, .26, .5); nota(CB, 38, S(15) - .1, 2.2, .36, at=.2); acorde(TR, [57, 58, 62], w(15, "sin") - .1, S(16) - w(15, "sin") - .8, .30, at=2.0); [latido(t, .40) for t in (w(15, "sin") + .10, w(15, "ella") + .15, w(15, "miró") + .30, w(15, "y") + .45)]; nota(VI, 81, w(15, "ella"), 2.4, .14, at=1.2); nota(PI_, 62, w(15, "suyos"), 1.8, .40); nota(PI_, 50, w(15, "suyos"), 1.8, .36)

# ═ 6 · Nico ═
l0 = S(16) - .3; tomo = w(16, "tomó"); clic = w(16, "clic"); l1 = S(17) - .35; cama(noche, l0, S(21) - .2, .42, lp=2600, f=.3); cuarto(l0, S(21) - .2, .3); toque(l0 + .10, .30); toque(l0 + .32, .26); fx(PF + "haz_Door_Squeak_Reverb", w(16, "vino") - .2, .14, .8, lp=2600); cuna(w(16, "hermano") - .1, .36, .30); acorde(STR, [50, 57, 62], l0 + .6, 2.8, .16, at=.8); apreton(tomo + .15, .36, False)
for d, g, q in ((-.03, .60, 1.0), (.09, .46, .8)): fx(CL + "m:metal-click-1122", clic + d, g, .2, tono=q, r=.4)
fx(PF + "haz_Door_Lock_1", clic - .02, .34, .5, r=.35); golpe(clic, .22, 5200); sub(clic + .02, .5); nota(CB, 33, clic + .05, 3.0, .36, at=.1)
acorde(TR, [57, 58], S(17) - .05, S(18) - S(17), .24, at=.5); nota(PI_, 46, w(17, "mamá"), 1.8, .36); nota(PI_, 58, w(17, "mamá"), 1.8, .28); [fx(CL + "m:metal-click-1122", t, .10, .12, tono=1.5, r=.3, lp=6000) for t in (w(18, "esposado"), w(18, "mano") + .1, w(18, "mía") - .1, S(19) + 2.2, S(20) + 1.0)]
acorde(STR, [50, 53, 57], S(18), 2.6, .20, at=.6); nota(CB, 38, S(18), 2.8, .34, at=.2)
q0 = S(19) - .1; q1 = w(19, "si") - .15; arp(PI_, [50, 57, 62, 65], q0, q1, .27, .28); arp(PI_, [46, 53, 58, 62], q1, w(19, "me") - .1, .27, .28); arp(PI_, [43, 50, 55, 58], w(19, "me") - .1, w(19, "se") - .1, .27, .30); acorde(STR, [50, 57, 62], q0, q1 - q0, .18, at=1.0); acorde(STR, [46, 53, 58], q1, 1.7, .22, at=.5); acorde(STR, [43, 50, 55, 58], w(19, "me") - .1, 1.2, .26, at=.3); nota(PI_, 45, w(19, "se") - .1, 2.0, .40); nota(PI_, 61, w(19, "se") - .1, 2.0, .28); latido(w(19, "mí"), .40)
r0 = S(20) - .12; r1 = w(20, "nico") - .12; cuna(r1, .46, .36); acorde(STR, [53, 57, 60], r0, r1 - r0, .24, at=.3); acorde(STR, [50, 57, 62, 66], r1, 2.2, .26, at=.6); acorde(STR, [55, 59, 62, 67], w(20, "que") - .1, 1.6, .24, at=.4); fx(PF + "m:cloth-slide-out-1898", w(20, "haría") - .1, .20, .5)

# ═ 7 · El café ═
fr = w(21, "frío"); dob = w(21, "doblaron"); ta = w(21, "taza"); cama(AMB + "m:horror-ambience-2482", S(21) - .25, S(26) - .9, .34, lp=1000, f=.6)
nota(MB, 74, S(21) - .1, 1.0, .26); nota(MB, 73, S(21) + .45, 1.6, .26); fx(IM + "m:terror-sweep-of-darkness-2630", fr - .7, .30, 1.6, lp=2400, sal=.8); fx(IM + "m:cinematic-water-metal-hit-1306", fr, .20, 1.4, lp=4200, r=.5); acorde(TR, [62, 63, 68], fr - .3, 1.4, .30, at=.5); cae(dob + .55, .50); fx(CL + "m:metal-click-1122", dob + .5, .26, .2, tono=1.2, r=.3); sub(dob + .55, .6)
[latido(t, g) for t, g in ((fr + .1, .5), (dob, .5), (w(21, "miré"), .55), (w(21, "mesa"), .6), (ta + .02, .65))]; fx(RI + "haz_Dark_Cinematic_Riser_2", ta - 1.1, .26, 1.1, lp=4000, ent=.5); golpe(w(21, "café") - .02, .34, 4200); fx(PF + "m:a-couple-of-glasses-clink-154", ta, .16, .4, lp=4500, r=.35); nota(CB, 34, w(21, "café"), 1.8, .46); acorde(CH, [57, 58, 62], w(21, "café"), 1.2, .24, at=.1)
viu = w(22, "nunca") - .1; cama(AMB + "m:sub-urban-ambience-and-birds-371", S(22) - .1, S(23) - .4, .20, lp=2200, f=.15); vals(S(22) - .1, F(22) + .35, .26, .30, -1); mel(CEL, S(22), [(0, 76, .5), (.6, 80, .5), (.9, 83, .9), (1.8, 81, .5), (2.4, 80, .5)], .20); fx(PF + "m:dropping-ice-into-a-glass-2834", viu + .3, .10, .4, lp=2600); fx(AMB + "haz_Water_Drips_1.mp3", viu + .5, .16, 1.2, lp=3000); nota(PI_, 37, w(22, "ángel"), 2.0, .40); acorde(TR, [49, 52, 55, 58], w(22, "ángel") - .1, 1.1, .30, at=.2)
z0 = S(23) - .25; te = w(23, "pecho"); nota(CB, 38, z0, 4.2, .40, at=.5); [latido(t, .58) for t in np.arange(z0 + .15, w(23, "y") - .1, .62)]; [latido(t, .66) for t in np.arange(w(23, "y") + .02, S(24) - .25, .56)]; tema(w(23, "y") - .02, .62, .38, 57); acorde(TR, [50, 53, 57], w(23, "y"), S(24) - w(23, "y"), .28, at=1.6); acorde(TR, [57, 58, 61], te - .1, S(24) - te, .30, at=.4); [fx(CL + "m:metal-click-1122", t, .16, .14, tono=1.35, r=.3) for t in (w(23, "tenía"), w(23, "tocarme") + .1, te - .02)]; fx(PF + "m:cloth-slide-out-1898", te - .3, .26, .5)
y0 = S(24) - .1; [latido(t, .60) for t in np.arange(y0 + .1, S(25) - .3, .50)]; acorde(TR, [56, 59, 62], w(24, "soy") - .2, S(25) - w(24, "soy"), .34, at=1.2); nota(CB, 32, y0, 3.2, .42, at=.3); mel(MB, w(24, "soy", 1) - .05, [(0, 81, .6), (.40, 77, .6), (.80, 74, 1.0)], .30); [fx(CL + "m:metal-click-1122", t, .18, .14, tono=1.3, r=.3) for t in (w(24, "haces") + .45, w(24, "soy", 1) - .1)]
x0 = S(25) - .15; mam = w(25, "mamá"); acorde(STR, [46, 53, 58, 62], x0, mam - x0, .30, at=.5); fx(RI + "haz_Dark_Cinematic_Riser_1", mam - 1.15, .34, 1.15, lp=5000, ent=.5); enjambre(mam - .7, mam + .55, .62, .75); fx(IM + "m:terrifying-creature-breath-2234", mam - .15, .16, 1.0, lp=2200, r=.4); [latido(t, .7) for t in (x0 + .1, x0 + .58, x0 + 1.02)]; nota(MB, 81, mam + .32, .5, .28); nota(MB, 77, mam + .62, .9, .24); sub(mam + .28, .8)
# y nada: negro y silencio

# ═ 8 · Al revés ═
n0 = S(26) - .45; kick = w(26, "tumbó") + .02; ll = w(26, "llave"); cuarto(n0, kick, .5); nota(CB, 38, S(26), 2.4, .30, at=.5); fx(PF + "m:cloth-slide-out-1898", S(26) + .15, .30, .6); fx(SP + "cc0_coins-clink-sequence", ll + .05, .16, .35, lp=7000, tono=1.3); fx(PF + "haz_Door_Lock_2", w(26, "bolsillo") + .1, .26, .4, r=.3)
[fx(IM + "m:wood-hard-hit-2182", t, g, .3, lp=1400, r=.4) for t, g in ((w(26, "cuando") - .05, .34), (w(26, "cuando") + .34, .42))]; fx(IM + "m:wood-hard-hit-2182", kick, .80, .7, r=.4); fx(IM + "m:scary-slam-3130", kick, .46, 1.0, lp=3000, r=.35); fx(IM + "m:falling-hit-on-gravel-756", kick + .12, .22, .7, lp=3600); sub(kick, 1.0); nota(TI, 38, kick, 1.4, .7); acorde(TR, [50, 57, 58], kick, .9, .40, at=.02)
u0 = w(26, "yo") - .1; cama(AMB + "haz_Urban_City_Ambience_2.mp3", kick, S(30) - .5, .34, lp=2200, f=.3)
def sirena(a, b, g):
    n = int((b - a) * SR); x = np.arange(n) / SR; f = 620 + 170 * np.sin(2 * np.pi * .42 * x); y = np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR); cama(filt(y, "low", 900), a, b, g, f=.8)
sirena(u0, S(28) - .3, .010); acorde(STR, [50, 53, 57, 62], u0, 2.4, .40, at=.3); mel(CE, u0, [(0, 65, .9), (.8, 64, .7), (1.4, 62, 1.8)], .44, at=.12); mel(VI, u0 + .1, [(0, 77, .9), (.8, 76, .8), (1.5, 74, 1.4)], .20, at=.15); fx(PF + "m:cloth-slide-out-1898", w(26, "abrazando"), .24, .6)
s0 = S(27) - .15; ve = w(27, "veneno"); fx(PF + "m:a-couple-of-glasses-clink-154", s0 + .5, .16, .4, lp=4500); nota(CB, 34, s0, 2.6, .38, at=.2); acorde(STR, [46, 53, 58], s0, 1.9, .28, at=.4); nota(PI_, 58, ve, 1.6, .36); nota(PI_, 46, ve, 1.6, .36); s1 = w(27, "y") - .08; acorde(TR, [52, 55, 61], s1, F(27) - s1 + .2, .28, at=.6); mel(PZ, w(27, "todo"), [(0, 62, .2), (.24, 65, .2), (.48, 64, .3)], .40); nota(CEL, 81, w(27, "revés") + .05, 1.2, .24)
acorde(STR, [50, 57, 62], S(28) - .1, 1.8, .26, at=.6); mel(CE, S(28), [(0, 62, 1.0), (.9, 65, .9), (1.8, 64, 1.6)], .36, at=.15); acorde(STR, [45, 52, 57, 61], w(28, "perdóname") - .1, 1.4, .30, at=.4)

# ═ 9 · Y me dio la mano ═
gu = w(29, "guantes"); ma = w(29, "mano"); nota(CB, 38, S(29) - .3, 2.2, .36, at=.6); fx(PF + "m:squishing-a-soggy-cloth-shirt-3167", gu - .5, .12, .5, lp=2600); fx(PF + "m:cloth-slide-out-1898", gu - .3, .40, .6); [latido(t, g) for t, g in ((S(29) - .1, .45), (gu - .1, .50), (w(29, "y") - .05, .56))]; acorde(TR, [57, 58, 62], S(29), ma - S(29), .30, at=2.0); nota(VI, 81, w(29, "y"), .85, .16, at=.6)
apreton(ma, .85); golpe(ma + .02, .30, 2600); sub(ma, 1.0); nota(TI, 38, ma, 1.4, .6); nota(PI_, 38, ma, 2.4, .5); enjambre(ma + .1, ma + .95, .44, .8)
f0 = S(30) - .35; ult = w(30, "la"); fui = w(30, "fui"); cuarto(f0, END - .1, .7); tema(S(30) - .1, .56, .44, 57); nota(PI_, 38, S(30) - .1, 3.0, .32); fx(PF + "cc0_paper-handle-1", w(30, "trescientas") - .3, .22, .4); fx(IM + "cc0_dry-thud", w(30, "trescientas") + .16, .34, .2, tono=1.1, lp=1200); acorde(STR, [50, 53, 57], w(30, "trescientas"), 2.0, .20, at=1.0)
acorde(TR, [46, 53, 58], ult - .1, fui - ult + .1, .30, at=.8); [latido(t, .56) for t in (ult, ult + .56)]; nota(CB, 34, ult - .1, 1.5, .42, at=.1); acorde(STR, [50, 57, 62], fui - .1, 1.6, .34, at=.05); nota(PI_, 62, w(30, "yo"), 2.0, .44); nota(PI_, 50, w(30, "yo"), 2.0, .44); mel(MB, F(30) + .15, [(0, 81, .5), (.36, 77, .5), (.72, 74, .5), (1.08, 73, 1.4)], .34)
enjambre(F(30) + .2, END - 1.05, .46, .8); fx(RI + "haz_Dark_Cinematic_Riser_2", END - 2.2, .24, 1.2, lp=4200, ent=.4); golpe(END - 1.02, .50, 3600); sub(END - 1.02, 1.0); fx(IM + "m:deep-dark-horror-drum-557", END - 1.02, .50, 1.0, lp=1400, sal=.8); nota(PI_, 26 + 12, END - 1.02, 1.0, .5)
mezclar("nunca_me_des_la_mano_p1.m4a", silencios=[(v1 + .02, S(11) - .1, .04), (mam + 1.12, S(26) - .4, .0)], corte=END - .02, musica=-7)
