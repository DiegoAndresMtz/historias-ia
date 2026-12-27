"""Sonido de «La ciudad que no podía parar de bailar». El sonido cuenta la historia: solo pies (cada vez más) → la ciudad contrata músicos → prohíben la música y se corta… pero los pies siguen → se apagan → un solo golpe.
Uso: python3 stories/baile_1518/sonido.py  → remo/public/baile_1518_p1.m4a (mismos tiempos y mismo pulso que remo/src/redondos/baile.ts)"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_base import *
from sonido_base import E as G
END = iniciar(__file__); B = 60 / 132
s = lambda sc, n=0: ln(sc, n)["start"]; P = pal
a2 = s("s01", 1) - .14; b0 = s("s02") - .20; b1 = s("s02", 1) - .15; c0 = s("s03") - .20; c1 = s("s03", 1) - .14; d0 = s("s04") - .18; d1 = s("s04", 1) - .14; tEs = P("s04", "esposo"); e0 = s("s05") - .18; tC = P("s05", "cuatrocientos"); f0 = s("s06") - .20; f1 = P("s06", "consultó") - .10
g0 = s("s07") - .18; g1 = s("s07", 1) - .14; tCal = P("s07", "caliente"); tMas = P("s07", "más"); h0 = s("s08") - .18; h1 = P("s08", "músicos") - .08; h2 = P("s08", "hombres") - .04; tSo = P("s08", "sostener"); i0 = s("s09") - .18; tPe = P("s09", "peor"); i1 = s("s09", 1) - .14; j0 = s("s10") - .20; j1 = s("s10", 1) - .14; tMu = P("s10", "música")
k0 = s("s11") - .20; k1 = P("s11", "con") - .10; k2 = P("s11", "agua") - .16; tBe = P("s11", "bendita"); l0 = s("s12") - .20; tAp = P("s12", "apagó") + .16; m0 = s("s13") - .20; tMi = P("s13", "miedo"); n0 = s("s14") - .20; tPr = P("s14", "primer"); tGo = math.floor((P("s14", "paso") + .55) / B + .5) * B
IM, PF, SP, SD, AMB = "impacts/", "paper_foley/", "sparkle_playful/", "sub_drops/", "ambience/"; rg = np.random.default_rng(7)

# ── pies: el mismo golpe para una persona, treinta o cuatrocientas ──
def corta(p, d, tono=1.0, lp=None, hp=None):
    x = real(p); i = int(np.argmax(np.abs(x) > .06)); x = x[max(0, i - 60):]; x = np.interp(np.arange(0, len(x) - 1, tono), np.arange(len(x)), x)[:int(d * SR)].copy(); x *= np.exp(-np.arange(len(x)) / SR * (4.5 / d)); x = filt(x, "low", lp) if lp else x; x = filt(x, "high", hp) if hp else x; return x / (np.abs(x).max() + 1e-9)
def suma(*xs): n = max(len(x) for x, _ in xs); o = np.zeros(n); [o.__setitem__(slice(0, len(x)), o[:len(x)] + x * g) for x, g in xs]; return o / np.abs(o).max()
PIEDRA = [suma((corta(IM + "cc0_dry-thud", .16, 1.25 + .12 * i, lp=1500), 1.0), (corta(IM + "cc0_impact-wood-light", .07, 1.5 + .15 * i, hp=700), .45), (corta(IM + "m:falling-hit-on-gravel-756", .10, 1.5 + .1 * i, hp=500), .30)) for i in range(3)]
MADERA = [suma((corta(IM + "cc0_impact-wood-light", .22, .78 + .08 * i, lp=3200), 1.0), (corta(IM + "cc0_dry-thud", .18, .95, lp=500), .8)) for i in range(3)]
TIERRA = [suma((corta(IM + "cc0_dry-thud", .14, 1.0 + .1 * i, lp=700), 1.0), (corta(IM + "m:falling-on-undergrowth-390", .12, 1.3 + .1 * i, hp=500), .35)) for i in range(3)]
PALMA = corta(IM + "m:short-slap-or-clap-2167", .16, 1.1, hp=500)
def gente(M, n, ab, sem): r = np.random.default_rng(sem); o = np.zeros(int((.35 + ab * 2) * SR)); [o.__setitem__(slice(a, a + len(x)), o[a:a + len(x)] + x * (.5 + .5 * r.random())) for x, a in ((np.interp(np.arange(0, len(M[0]) - 1, 1 + .35 * (r.random() - .5)), np.arange(len(M[0])), M[int(r.integers(3))][:len(M[0])] if len(M[0]) <= min(map(len, M)) else M[0]), int(np.clip(r.normal(ab, ab * .45), 0, ab * 2) * SR)) for _ in range(n))]; return o / np.abs(o).max()
M_ = min(map(len, PIEDRA)); PIEDRA = [x[:M_] for x in PIEDRA]; M_ = min(map(len, MADERA)); MADERA = [x[:M_] for x in MADERA]; M_ = min(map(len, TIERRA)); TIERRA = [x[:M_] for x in TIERRA]
G30 = [gente(PIEDRA, 26, .022, i) for i in range(3)]; G400 = [gente(PIEDRA, 160, .034, 9 + i) for i in range(3)]; GSAL = [gente(MADERA, 9, .016, 20 + i) for i in range(3)]; GSAL2 = [gente(MADERA, 26, .022, 30 + i) for i in range(3)]; GMON = [gente(TIERRA, 14, .026, 40 + i) for i in range(3)]
def pasos(a, b, M, g, media=0, lp=None, palma=0, sube=None, r=.18, fase=0):
    n = math.ceil(a / B - 1e-6)
    while n * B < b - .02:
        t = n * B; q = np.interp(t, [a, b], sube) if sube else 1; fx(M[n % 3], t - (.022 if len(M[0]) > .4 * SR else .004) * 1, g * q * (1.0 if n % 2 == fase else .84), lp=lp, r=r, sal=.03, ini=0)
        if media: fx(M[(n + 1) % 3], t + B / 2, g * q * media, lp=(lp or 2600), r=r, sal=.03, ini=0)
        if palma and n % 2: fx(PALMA, t, palma * q, lp=lp, r=.3, ini=0)
        n += 1
def sub(t, g): fx(SD + "m:bass-rumble-hum-2297", t, g, .34, lp=120, sal=.25)

# ── s01–s03: ella sola ──
fx(PF + "haz_Door_Squeak_Reverb", .0, .42, .34, tono=1.5, r=.2); fx(PF + "haz_Basemend_Door_Slam", .16, .75, 1.0, lp=3800, sal=.5); fx(PF + "m:cloth-slide-out-1898", .30, .22, .5)
pasos(.40, a2, PIEDRA, .62, media=.25); pasos(a2, b0, PIEDRA, .70, media=.30); fx(PF + "m:cloth-slide-out-1898", a2 + .12, .30, .4, tono=1.2)
for k in range(2): fx(PALMA, (3 + k * 2) * B, .16, r=.3, ini=0)
pasos(b0, b1, PIEDRA, .60, r=.45); pasos(b1, c0, PIEDRA, .40, lp=2200, r=.4)
def graznido(t, g, f=300):
    n = int(.30 * SR); q = np.arange(n) / SR; ff = f * (1 + .35 * np.exp(-q * 22)) * (1 - .25 * q / .3); ph = np.cumsum(ff) / SR; x = np.sign(np.sin(2 * np.pi * ph)) * .5 + (ph % 1 - .5); x += .25 * rg.normal(0, 1, n); x = filt(x, "band", [650, 2600]); x *= np.minimum(1, q / .012) * np.minimum(1, (.30 - q) / .06) * (1 + .5 * np.sin(2 * np.pi * 34 * q)); fx(x / np.abs(x).max(), t, g, r=.3, ini=0)
graznido(b0 + .52, .24); graznido(b0 + .86, .17, 270)
for t in (c0 - .52 + .16, c0 - .52 + .38): fx("pops/pop__Pop", t, .14, tono=1.5)
# el tiempo pasa volando: un soplo por cada día
for k in range(3): t = c0 + k * (c1 - c0) / 3; fx("whooshes_swells/m:slow-sweeping-swoosh-163", t - .02, .26, .52, tono=1.35 + .1 * k, sal=.25); fx("ticks_typing/cc0_clock-tick", t + .22, .30, .1)
pasos(c0, c1, PIEDRA, .55, media=.45)
def ronquido(t, g):
    n = int(.85 * SR); q = np.arange(n) / SR; x = filt(rg.normal(0, 1, n), "band", [130, 900]) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 27 * q))) ; e = np.sin(np.pi * np.minimum(1, q / .85)) ** 1.4; fx(x / np.abs(x).max() * e, t, g, lp=1100, r=.2, ini=0)
ronquido(c1 + .22, .36); ronquido(c1 + 1.10, .30); fx(AMB + "m:falling-on-undergrowth-390" if False else IM + "m:falling-on-undergrowth-390", c1 + .02, .14, .4, hp=600)
n = math.ceil(c1 / B)
while n * B < d0 - .05: fx(TIERRA[n % 3], n * B, .20, r=.1, ini=0); n += 1
# ── s04–s05: treinta… cuatrocientos ──
fx("whooshes_swells/m:cinematic-wind-swoosh-1471", d0 - .12, .20, .6, sal=.3); pasos(d0, d1, G30, .80, media=.42, palma=.26); [sub(k * B, .38) for k in range(math.ceil(d0 / B), int(d1 / B) + 1) if k % 2 == 0]
pasos(d1, e0, G30, .30, media=.4, lp=1100); fx("reverses_rewinds/m:cassette-tape-stretch-3097", d1 + .10, .10, .5, tono=1.2, lp=2500)
n = math.ceil((tEs + .08) / B)
while n * B < e0: fx(PIEDRA[n % 3], n * B, .85, r=.25, ini=0); n += 1
fx("pops/synth__bloop_down", tEs + .36, .16)
fx("whooshes_swells/m:cinematic-wind-swoosh-1471", e0 + .30, .34, 2.0, sal=.7, ent=.4); pasos(e0, f0, G400, .95, media=.50, palma=.34, sube=[.55, 1.0], r=.5); [sub(k * B, .30 + .40 * min(1, (k * B - e0) / (tC - e0))) for k in range(math.ceil(e0 / B), int(f0 / B) + 1)]; fx("ambience/m:big-crowd-talking-loop-364", e0, .16, f0 - e0, hp=200, ent=.8, sal=.3)
# ── s06–s07: los médicos (el baile sigue afuera) ──
pasos(f0, h0, G400, .34, media=.4, lp=340, r=.1)
for k in range(9): fx("clicks/synth__glass_tick_2800hz", f0 + .15 + k * .07 + .03 * (k % 3), .035, .05)
fx(PF + "m:cloth-slide-out-1898", f1 - .05, .22, .4); pasos(f1, g0, MADERA, .55, media=.35); [fx(PF + "m:a-couple-of-glasses-clink-154", k * B, .07, .25, tono=1.3) for k in range(math.ceil(f1 / B), int(g0 / B) + 1)]
fx(AMB + "haz_Water_Boil_Bubbles.mp3", g0 - .02, .62, g1 - g0 + .1, sal=.12, ent=.1); fx(IM + "m:cinematic-glass-hit-suspense-677" if False else "sparkle_playful/mi_shine_glint.mp3", g0 + .06, .16); fx("risers/mi_riser_flashback_short.mp3", tCal - .42, .14, .7); fx("pops/synth__bloop_up_2", tCal + .10, .18)
n = math.ceil(g1 / B)
while n * B < h0 - .1: nota("bassoon", 43 if n % 2 else 50, n * B, .20, .20, lp=1600); n += 1
fx("pops/pop__Pop", tMas + .40, .15, tono=1.4)
# ── s08–s10: ahora sí hay música ──
fx("whooshes_swells/m:cinematic-wind-swoosh-1471", h0 - .15, .22, .8, sal=.4); pasos(h0, h1, GSAL, .50, media=.4); pasos(h1, i0, GSAL, .42, media=.35)
fx("whooshes_swells/m:slow-sweeping-swoosh-163", tSo - .10, .30, .7, tono=1.2); fx(IM + "cc0_dry-thud", tSo + .50, .85, lp=900); fx(PF + "m:cloth-slide-out-1898", tSo + .44, .35, .4)
pasos(i0, tPe, GSAL, .26, lp=1500); n = math.ceil((tPe + .05) / B)
while n * B < i1: fx(MADERA[n % 3], n * B, .95, r=.25, ini=0); n += 1
fx("pops/synth__bloop_down", tPe + .10, .15); pasos(i1, j0, GSAL2, .72, media=.45, palma=.30); [sub(k * B, .34) for k in range(math.ceil(i1 / B), int(j0 / B) + 1) if k % 2 == 0]
fx(PF + "m:paper-scroll-in-an-office-2383", j0 + .02, .45, .5); fx(IM + "cc0_stamp-thud", j0 + .34, .55); pasos(j0, j1, MADERA, .42, media=.3); pasos(j1, tMu + .04, MADERA, .30, media=.3)
for k in range(5): fx(MADERA[k % 3], tMu - .72 + k * .12, .26, ini=0, r=.1)
fx(PF + "m:cloth-slide-out-1898", tMu - .10, .3, .3)
CORTE = tMu + .06
for m, d in ((74, 0), (69, .015), (65, .03), (62, .05)): nota("dulcimer", m, CORTE + d, .5, .0001)      # (se calienta el muestrario)
pasos(CORTE + .10, k0, GSAL2, .80, media=.22, r=.5); fx(IM + "m:brass-stick-2288" if False else IM + "cc0_impact-wood-light", CORTE, .55, .3, tono=.7)
# ── s11–s12: la montaña ──
pasos(k0, k1, GMON, .55, media=.35, r=.35); pasos(k1, k2, TIERRA, .85, media=.40, r=.2); pasos(k2, l0, TIERRA, .45, r=.2)
for t in (tBe - .03, tBe + .42): fx(AMB + "haz_Water_Splash_Throw_1.mp3", t, .20, .5, tono=1.4, hp=500); fx(SP + "mi_shine_glint.mp3", t + .06, .10)
fx(AMB + "haz_Water_Drips_1.mp3", tBe + .20, .22, .8, sal=.4)
D = tAp - l0                                                              # los pies se cansan: misma curva que this.calma en baile.ts
for q in range(math.ceil(l0 / B), int((l0 + D / 2) / B) + 1):
    y = q * B - l0
    if 0 <= y <= D / 2: u = 1 - math.sqrt(max(0, 1 - 2 * y / D)); t = l0 + D * u; g = 1 - .45 * u; fx(TIERRA[q % 3], t, 1.0 * g, r=.25, ini=0)
fx(TIERRA[0], tAp + .02, .5, r=.3, ini=0)
def aire(t, d, g, sal=True):
    n = int(d * SR); q = np.arange(n) / SR; x = filt(rg.normal(0, 1, n), "band", [500, 2600] if sal else [900, 4200]); fx(x / np.abs(x).max() * np.sin(np.pi * q / d) ** 1.6, t, g, r=.1, ini=0)
aire(tAp + .42, .42, .07, False); aire(tAp + .90, .75, .11)
# ── s13: el escalofrío pasa de uno a otro ──
for i in range(6): t = tMi - .05 + i * .30; fx(SP + "mi_twinkle_magic_down.mp3" if False else SP + "mi_shimmer_magic.mp3", t - .04, .10, .7, tono=.8 + .07 * i, sal=.4, r=.5); fx(IM + "m:deep-heartbeat-impact-498", t, .42, .5, lp=220)
for i in range(6):
    n = math.ceil((tMi - .05 + i * .30 + .42) / B)
    while n * B < n0: fx(PIEDRA[(n + i) % 3], n * B + .008 * i, .20, r=.35, ini=0); n += 1
fx("whooshes_swells/m:slow-sweeping-swoosh-163", tMi - .5, .20, 1.6, tono=.7, sal=.6, ent=.3)
# ── s14: un solo golpe ──
fx(PF + "m:cloth-slide-out-1898", tGo - .38, .12, .35); fx(PIEDRA[0], tGo, 1.0, r=.7, ini=0); sub(tGo, .8); fx(PIEDRA[1], tGo + B, .9, r=.7, ini=0); fx(PIEDRA[2], tGo + 2 * B, 1.0, r=.6, ini=0); sub(tGo + 2 * B, .6)

# ── ambientes ──
PAJ = AMB + "m:sub-urban-ambience-and-birds-371"; NOCHE = AMB + "m:summer-night-crickets-1787"; VI = "ambience/lumoir_wind_03"
cama(PAJ, 0, c1, .55); cama(VI, 0, c1, .40); cama(NOCHE, c1, d0, .55); cama(PAJ, d0, f0, .40); cama(AMB + "m:cinematic-room-tone-loop-3199", f0, h0, .45); cama(AMB + "m:people-indoors-ambience-2981", h0, j0, .22, lp=2400); cama(AMB + "m:cinematic-room-tone-loop-3199", j0, k0, .50)
cama("ambience/lumoir_wind_05", k0, m0, .75); cama(AMB + "m:forest-birds-chirp-ambiance-69", k0, m0, .28); cama(NOCHE, m0, n0, .40); cama("ambience/lumoir_wind_05", m0, n0, .50, lp=900); cama(PAJ, n0, tGo + .06, .45); cama(VI, n0, tGo + .06, .45)

# ── música: danza en re dórico; empieza con los tambores del salón y muere cuando el guardia agarra el laúd ──
n0m = math.ceil((h0 - .05) / B); nM = math.ceil((h1 - .12) / B); fin = CORTE
def tamb(n, k, g, dob=False):
    t = n * B; nota("taiko_drum", 45 if k % 2 == 0 else 50, t, .4, .62 * g); nota("melodic_tom", 62, t + B / 2, .16, .30 * g); nota("woodblock", 74, t, .1, .10 * g)
    if k % 4 == 3 or dob: nota("melodic_tom", 65, t + B * .75, .12, .28 * g); nota("melodic_tom", 60, t + B * .25, .12, .18 * g)
n = n0m; k = 0
while n * B < fin - .02: tamb(n, k, 1.0 if n * B < h1 or n * B > i1 else .8, dob=i1 <= n * B < j0); n += 1; k += 1
A1 = [74, 69, 71, 72, 71, 69, 67, 65, 64, 65, 67, 69, 65, 64, 62, 69]; A2 = [74, 69, 71, 72, 74, 76, 77, 76, 74, 72, 71, 69, 74, 0, 74, 76]; BB = [77, 77, 76, 74, 76, 76, 74, 72, 74, 74, 72, 71, 69, 71, 72, 69]; A3 = [74, 69, 71, 72, 74, 76, 77, 79, 81, 79, 77, 76, 74, 76, 77, 74]
MEL = A1 + A2 + BB + A3 + A1; AC = [(50, 57, 65, 69), (50, 57, 65, 69), (48, 55, 64, 67), (48, 55, 64, 67), (50, 57, 65, 69), (48, 55, 64, 67), (50, 57, 62, 69), (45, 57, 64, 69)]
for i, m in enumerate(MEL):
    t = nM * B + i * B / 2
    if t >= fin - .02: break
    if m: nota("shanai", m, t, B * .46, .34, lp=5200); nota("fiddle", m - (5 if m in (74, 81) else 3 if m in (65, 77, 72) else 4), t, B * .44, .20); nota("recorder", m + 12, t, B * .40, .10 if t < i1 else .18)
    if i % 2 == 0:
        c = AC[(i // 2) % 8]; [nota("dulcimer", x + (12 if q > 1 else 0), t + .008 * q, .35, .22) for q, x in enumerate(c)]; nota("acoustic_guitar_nylon", c[0], t, .4, .34)
    else: [nota("dulcimer", x + 12, t + .006 * q, .18, .12) for q, x in enumerate(AC[(i // 2) % 8][1:3])]
for t in np.arange(nM * B, fin - .3, B * 4): [nota("bagpipe", m, t, min(B * 4, fin - t), .10, at=.04, lp=2200) for m in (50, 57)]
G.mus[int(CORTE * SR):] = 0; G.mrev[int(CORTE * SR):] = 0                 # silencio de golpe: ni el eco
fx(np.concatenate([sum(np.pad(leer(baja(f"https://raw.githubusercontent.com/gleitz/midi-js-soundfonts/gh-pages/FluidR3_GM/dulcimer-mp3/{x}.mp3", f"{CA}/dulcimer/{y}.mp3"))[:int(.5 * SR)], (int(q * .012 * SR), 0))[:int(.5 * SR)] for q, (x, y) in enumerate((("D5", 74), ("Eb5", 75), ("Ab4", 68), ("E4", 64)))) , np.zeros(100)]), CORTE - .01, .30, r=.6, ini=0, sal=.3)
# la montaña: campana y coro bajito, sin baile
for t in (k0 + .10, k0 + 2.2, l0 + .1): nota("tubular_bells", 62, t, 2.4, .20, r=.7, lp=2600)
for m in (50, 57, 62, 65): nota("choir_aahs", m, k0 + .05, 3.0, .13, at=.5, lp=2400); nota("choir_aahs", m - (2 if m in (50, 62) else 0), k0 + 3.0, l0 - k0 - 2.6, .13, at=.4, lp=2400); nota("choir_aahs", m, l0 + .1, tAp - l0 + .6, .11, at=.4, lp=2200)
for i, (m, d) in enumerate(((74, 1), (69, 1), (71, 1), (72, 1.4), (71, 1.6), (69, 3))): nota("recorder", m, l0 + .15 + sum((1, 1, 1, 1.4, 1.6, 3)[:i]) * .34, d * .36, .15 * (1 - .10 * i), at=.02)
# el miedo
for m in (38, 45, 51): nota("tremolo_strings", m, m0 + .05, n0 - m0, .20, at=.6, lp=1500)
for i in range(6): nota("celesta", 74 + (0, 3, 5, 6, 8, 11)[i], tMi - .05 + i * .30, .5, .16, r=.8); nota("cello", 38, tMi - .05 + i * .30, .22, .20, lp=700)
# el primer paso: el tema duda y se queda a medias
for i, m in enumerate((74, 69, 71)): nota("recorder", m, n0 + .35 + i * .62, .56, .16, at=.02, r=.6)
nota("recorder", 72, n0 + .35 + 3 * .62, .30, .13, at=.02, r=.6); nota("tremolo_strings", 62, tPr - .1, tGo - tPr - .10, .10, at=.4, lp=2000)
mezclar("baile_1518_p1.m4a", silencios=[(CORTE, k0, 0), (tGo - .16, END, 0)])
