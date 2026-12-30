"""Sonidos de la serie «Todos tienen poderes menos yo» (sol mayor el pueblo, mi menor Adrián). La señal son dos notas juntas, si y mi: las dos luces.
El pueblo es una marcha de feria (pizzicato, acordeón y campanitas); Nina, una canción de cuna en caja de música; Adrián, un chelo solo. El agua va subiendo de volumen de la primera parte a la última."""
from sonido_cometa import *
VIB, MAR, ACO = "vibraphone", "marimba", "accordion"
ARR, CAS, OLA, LLU, LLF, TRU, NOC, PAJ, RIS, MER, NIN_, MOT_, APL, FIE = AMB + "haz_Stream_Water.mp3", AMB + "haz_Waterfall_Ambience_1.mp3", AMB + "haz_Ocean_Waves_Ambience_2.mp3", AMB + "m:light-rain-loop-1253", AMB + "m:heavy-storm-rain-loop-2400", AMB + "m:thunder-rumble-and-light-rain-2401", AMB + "m:summer-night-crickets-1787", AMB + "m:birds-in-the-spring-forest-1234", AMB + "m:happy-crowd-cheer-975", AMB + "haz_Atmos_Market_Crowded_Busy", AMB + "m:loud-children-crowd-outdoors-448", AMB + "m:rioting-crowd-376", AMB + "m:crowd-clapping-442", AMB + "m:big-crowd-talking-loop-364"
def dos(t, g=.3, d=2.2, tr=0):                                            # las dos luces
    for m in (71, 76): nota(VIB, m + tr, t, d, g, at=.03, r=.6); nota(CEL, m + 12 + tr, t + .02, d * .8, g * .5, r=.6)
def pueblo(a, b, q=.26, v=.26, tr=0, mel_=True):                          # marcha del pueblo
    pr = [(43, 59, 62, 67), (50, 57, 60, 66), (40, 59, 64, 67), (48, 60, 64, 67)]; L = [(79, 1), (83, 1), (86, 2), (84, 1), (81, 1), (78, 2), (76, 1), (79, 1), (83, 2), (81, 1), (79, 1), (76, 1), (74, 1)]; t = a; i = 0
    while t < b - .05:
        c = pr[(i // 4) % 4]
        if i % 2 == 0: nota(PZ, c[0] + (7 if i % 4 == 2 else 0) + tr, t, .35, v * 1.25); nota(CB, c[0] + tr, t, .25, v * .5)
        else: [nota(ACO, m + tr, t, q * .55, v * .26) for m in c[1:]]; nota(PZ, c[2] + tr, t, .18, v * .5)
        t += q; i += 1
    if mel_:
        t = a; i = 0
        while t < b - .1: m, k = L[i % len(L)]; nota(GLK, m + tr, t, k * q * .95, v * .62); nota(CL_, m - 12 + tr, t, k * q * .85, v * .45); t += k * q; i += 1
NANA = [(0, 71, 1), (1, 74, 1), (2, 79, 1.6), (3.7, 78, .8), (4.5, 74, .8), (5.3, 71, 1.8), (7.2, 72, 1), (8.2, 76, 1), (9.2, 74, 2)]
def nina(t, q=.5, v=.28, inst=MB, n=6, tr=0, **k): mel(inst, t, [(a * q, m + tr, d * q * 1.1) for a, m, d in NANA[:n]], v, **k)
CHE = [(0, 52, 1), (1, 55, 1), (2, 54, 1), (3, 47, 1.6), (4.6, 48, 1), (5.6, 52, 1), (6.6, 51, 2.2)]
def adr(t, q=.6, v=.26, inst=CE, n=4, tr=0, **k): mel(inst, t, [(a * q, m + tr, d * q * 1.05) for a, m, d in CHE[:n]], v, **k)
def tin(t, g=.3, f=3900, d=.9):                                           # moneda contra la piedra
    k = np.arange(int(d * SR)) / SR; x = sum(a * np.sin(2 * np.pi * f * r * k) * np.exp(-k * c) for r, a, c in ((1, 1, 5), (1.52, .6, 7), (2.31, .45, 10), (3.17, .25, 16))); fx(x / np.abs(x).max(), t, g, d, ini=0, r=.35); fx("ticks_typing/cc0_tick-soft", t, g * .8, .06, tono=1.4)
def moneda(t, g=.4): [tin(t + a, g * b, 3900 + 160 * i, c) for i, (a, b, c) in enumerate(((0, 1, .5), (.34, .75, .4), (.60, .6, .35), (.80, .5, .3), (.93, .42, 1.0)))]; [tin(t + .98 + .045 * i, g * .16 * (1 - i / 9), 4300, .12) for i in range(8)]
def hielo(t, g=.4, d=1.2):                                                # el agua se congela: crujidos cada vez más juntos y vidrio
    r = np.random.default_rng(int(t * 100)); u = 0.
    while u < d: k = int(.05 * SR); x = filt(r.normal(0, 1, k), "high", 2600) * np.exp(-np.arange(k) / SR * 90); fx(x / np.abs(x).max(), t + u, g * r.uniform(.2, .6), .05, ini=0, r=.3); u += r.uniform(.02, .10)
    fx(PF + "m:dropping-ice-into-a-glass-2834", t + .05, g * .6, .8, r=.3); fx(SP + "mi_shimmer_magic.mp3", t, g * .4, d + .4, tono=1.4, hp=1800, r=.5, sal=.5); mel(CEL, t + .05, [(.12 * i, m, .5) for i, m in enumerate((88, 91, 95, 98, 100))], g * .32)
def lluvia(a, b, g=.2, fuerte=False, **k): cama(LLF if fuerte else LLU, a, b, g, **k)
def trueno(t, g=.5, lejos=False): fx(SD + ("m:distant-thunder-explosion-1278" if lejos else "m:strong-close-thunder-explosion-1300"), t, g, 2.6, lp=2600 if lejos else 5200, sal=1.4, r=.3); sub(t, g * .7)
def rio(a, b, g=.2, lp=5200, **k): cama(CAS, a, b, g, lp=lp, **k)
def fuente(a, b, g=.12, **k): cama(ARR, a, b, g, lp=7000, hp=250, **k)
def rayo_(t, g=.45): fx(WH + "just-swoosh__Just_Swoosh", max(0, t - .12), g, .5, tono=1.35, r=.2); fx(WH + "m:landing-jet-flying-whoosh-1576", max(0, t - .10), g * .4, .7, tono=1.6, hp=400, r=.2)
def fuerza(t, g=.5): fx(PF + "haz_Door_Squeak_Reverb", t, g * .3, .7, tono=.55, lp=1500); fx(IM + "m:factory-metal-hard-hit-2980", t + .62, g * .35, .6, tono=.6, lp=1600); fx(IM + "m:spring-metal-hit-2302", t + .10, g * .16, .5, tono=.6, lp=1800); mel(HN, t, [(0, 55, .28), (.28, 59, .28), (.56, 62, .7)], g * .5); mel(TB, t, [(.56, 43, .7)], g * .5)
def chirrido(t, g=.3, d=.5, tono=1.5): fx(PF + "haz_Door_Squeak_Reverb", t, g, d, tono=tono, lp=5000, hp=300, r=.3); fx(IM + "m:gearbox-working-2046", t, g * .3, d, tono=.8, lp=2000)
def derrumbe(t, g=.8):                                                    # se viene abajo el techo
    fx(IM + "m:scary-slam-3130", t, g * .8, 1.2, lp=2200, r=.3); fx(IM + "m:dramatic-metal-explosion-impact-1687", t, g * .35, 1.4, lp=1200); sub(t, g); [fx(IM + "m:wood-hard-hit-2182", t + .05 + .09 * i, g * (.6 - .05 * i), .5, tono=.7 + .11 * (i % 4), lp=2600, r=.3) for i in range(9)]; fx(PF + "m:paper-debris-pour-in-office-2388", t + .1, g * .3, 1.4, tono=.7, lp=3000)
def madera(t, g=.3, tono=.6): fx(PF + "haz_Door_Squeak_Reverb", t, g, 1.1, tono=tono, lp=1800, r=.3)
def farol(t, g=.2): fx(IM + "cc0_impact-wood-light", t, g * .3, .1, tono=2.0, hp=900); fx(IM + "m:spring-metal-hit-2302", t, g * .12, .25, tono=1.8, hp=900)
def apaga(t, g=.4): x = soplo(.32, 400, 3800, 8, .2); fx(x, t - .10, g * .6, .32, ini=0, r=.25); fx("clicks/m:on-or-off-light-switch-tap-2585", t, g * .3, .1, tono=.7); nota(PI_, 40, t, 2.4, g * .7, r=.5); nota(CB, 28, t, 2.0, g * .7, at=.02); sub(t, g * .5)
def chapuzon(t, g=.4, k=1): fx(AMB + ("haz_Splash_1.mp3" if k == 1 else "haz_Splash_2.mp3"), t, g, 1.2, r=.2)
def sorbo(t, g=.2): fx(PF + "m:mouth-sipping-a-hot-small-drink-153", t, g, .5, tono=1.1)
def vidrio(t, g=.12, tono=1.0): fx(PF + "m:a-couple-of-glasses-clink-154", t, g, .35, tono=tono, r=.2)
def tela(t, g=.25, tono=1.0): fx(PF + "m:cloth-slide-out-1898", t, g, .5, tono=tono)
def frota(a, b, g=.10, q=.34):                                            # el trapo contra la piedra
    t = a; i = 0
    while t < b: x = soplo(q * .7, 900, 3800, 20 + i % 5, .4); fx(x, t, g * (1 if i % 2 else .7), q * .7, ini=0, r=.05); t += q; i += 1
def lapiz_(a, b, g=.35):
    t = a
    while t < b: fx("ticks_typing/writing-pencil__write_pencil", t, g, min(.45, b - t + .05), tono=1.1, lp=5200); t += .42
def timbre(t, g=.22): k = np.arange(int(.42 * SR)) / SR; x = np.sign(np.sin(2 * np.pi * 148 * k)) * .5 + np.sin(2 * np.pi * 296 * k); x *= np.minimum(1, np.minimum(k / .01, (.42 - k) / .03)); fx(x / np.abs(x).max(), t, g, .42, ini=0, lp=900, r=.05); fx(IM + "cc0_impact-wood-light", t, g * .4, .3, tono=.7, lp=900)
def grito(t, g=.3, d=1.4): fx(SD + "m:trailer-screaming-people-annihilation-351", t, g, d, lp=5200, sal=.5, r=.25)
def tension(a, b, v=.18, ms=(52, 59, 64), at=1.0): acorde(TR, list(ms), a, b - a, v, at=min(at, (b - a) * .6))
def visionS(t, d, g=.3): fx(WH + "m:ghostly-whoosh-passing-2623", max(0, t - .15), g, 1.6, tono=.7, lp=2600, r=.4); acorde(CH, [52, 59, 65], t, d, g * .55, at=min(.6, d * .4)); nota(CB, 28, t, d, g * 1.1, at=.2)
