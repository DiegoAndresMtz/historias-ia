"""Sonidos de «El mundo está arreglado». La amistad es una melodía de siete notas en re mayor (caja de música, piano); Gael la lleva en menor, abajo, en el chelo.
El Sol suena a fuego, metales y brillo. La antimateria no suena: se traga el sonido y luego revienta."""
from sonido_cometa import *
LEN, TRB, ORG, COR = "string_ensemble_1", "trombone", "church_organ", "choir_aahs"
CAL, CIU, MAR_, MA2, FUE, SIR, TOR, GEN, TRU, NOC_ = AMB + "haz_Urban_City_Ambience_2.mp3", AMB + "haz_Busy_City_Streets_Ambience.mp3", AMB + "haz_Ocean_Waves_Crashing_1.mp3", AMB + "haz_Waterfall_Ambience_1.mp3", AMB + "m:campfire-burning-crackles-1329", AMB + "haz_Atmos_Sirens_Emergency", AMB + "lumoir_wind_05", AMB + "m:street-ambience-with-walking-people-375", SD + "m:strong-close-thunder-explosion-1300", AMB + "m:summer-night-crickets-1787"
AMI = [(0, 74, 1), (1, 78, 1), (2, 81, 1.5), (3.5, 79, .5), (4, 78, 1), (5, 76, 1), (6, 74, 2)]; GAE = [(0, 50, 1), (1, 53, 1), (2, 57, 1.5), (3.5, 56, .5), (4, 53, 1), (5, 52, 1), (6, 50, 2)]
def ami(t, q=.42, v=.24, inst=MB, n=7, tr=0, **k): mel(inst, t, [(a * q, m + tr, d * q * 1.15) for a, m, d in AMI[:n]], v, **k)
def gae(t, q=.5, v=.28, inst=CE, n=7, tr=0, **k): mel(inst, t, [(a * q, m + tr, d * q * 1.08) for a, m, d in GAE[:n]], v, **k)
def _n(x): return x / (np.abs(x).max() + 1e-9)
def _ru(d, sem=1): return np.random.default_rng(sem).normal(0, 1, int(d * SR))
def bum(t, g=1.0, d=3.0, lejos=False):                                    # explosión: golpe, barrido grave y cola de ruido
    n = int(d * SR); u = np.arange(n) / SR; f = 28 + 95 * np.exp(-u * 7); b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u * 2.1); c = filt(_ru(d, int(t * 50) + 1), "low", 1500 if not lejos else 420) * np.exp(-u * 1.7) * (1 - np.exp(-u * 220)); h = filt(_ru(d, int(t * 50) + 2), "high", 1800) * np.exp(-u * 9) * (0 if lejos else 1)
    fx(.95 * _n(b) + .55 * _n(c) + .22 * (_n(h) if not lejos else 0 * h), t, g * .85, d, ini=0, r=.45, sal=d * .4); fx(SD + ("m:distant-thunder-explosion-1278" if lejos else "m:strong-close-thunder-explosion-1300"), t, g * .7, d, lp=1800 if lejos else 6500, sal=1.2, r=.35)
    if not lejos: fx(IM + "m:dramatic-metal-explosion-impact-1687", t, g * .35, 1.6, lp=2200, sal=.6)
def chupa(t, d=.45, g=.5):                                                # el aire se va hacia el punto: termina justo en t
    n = int(d * SR); u = np.arange(n) / n; x = filt(_ru(d, int(t * 30) + 5), "band", [300, 5200]) * u ** 3.2; f = 90 + 900 * u ** 3; y = np.sin(2 * np.pi * np.cumsum(f) / SR) * u ** 2.6; fx(_n(x) * .8 + .35 * y, max(0, t - d), g, d, ini=0, r=.15, sal=.01)
def nova(t, g=1.0, d=3.2, aire=.42, lejos=False): chupa(t, aire, g * .55); bum(t, g, d, lejos)
def punto(t, g=.34, k=0):                                                 # nace un punto negro: gota grave y filo de vidrio
    d = .5; u = np.arange(int(d * SR)) / SR; x = np.sin(2 * np.pi * np.cumsum(46 + 60 * np.exp(-u * 24)) / SR) * np.exp(-u * 8); fx(_n(x), t, g, d, ini=0, r=.4); fx(CL + "synth__glass_tick_2800hz", t, g * .5, .12, tono=.55 + .05 * k, r=.6); nota(CEL, [86, 87, 90, 92, 93, 95, 98, 99, 102, 104][k % 10], t, .6, g * .30, r=.6)
def negro(a, b, g=.18):                                                   # los puntos flotando: zumbido que late, casi no se oye
    n = int((b - a) * SR); u = np.arange(n) / SR; x = np.sin(2 * np.pi * 49 * u) + .7 * np.sin(2 * np.pi * 52.1 * u) + .10 * np.sin(2 * np.pi * 1318 * u) * (.5 + .5 * np.sin(2 * np.pi * 3.1 * u)) + .07 * np.sin(2 * np.pi * 1397 * u); cama(.05 * x, a, b, g * 1.7, f=.15)
def fuego(a, b, g=.3, lp=6500):
    n = int((b - a) * SR) + 10; r = filt(_ru((b - a) + .1, 3)[:n], "band", [60, 900]); u = np.arange(n) / SR; r *= .7 + .3 * np.sin(2 * np.pi * 3.3 * u + 2 * np.sin(2 * np.pi * .7 * u)); cama(.05 * r / (r.std() + 1e-9), a, b, g * .9, f=.10); cama(FUE, a, b, g * .8, lp=lp, f=.08)
def prende(t, g=.5, d=.9):                                                # llamarada que arranca
    x = soplo(d, 120, 2600, int(t * 9) + 1, .12); fx(x, t, g, d, ini=0, r=.3); fx(WH + "m:landing-jet-flying-whoosh-1576", max(0, t - .05), g * .5, d, tono=.8, lp=5200); sub(t, g * .5)
def brilla(t, g=.3, d=1.2): fx(SP + "mi_shimmer_magic.mp3", t, g * .7, d, hp=900, r=.5, sal=.5); mel(CEL, t, [(0, 74, .25), (.07, 78, .25), (.14, 81, .25), (.21, 86, .7)], g * .7); nota(HN, 62, t, d, g * .7, at=.08)
def estela(t, g=.5, d=.8, tono=1.0): fx(WH + "just-swoosh__Just_Swoosh", max(0, t), g * .8, d, tono=1.1 * tono, r=.2); fx(WH + "m:landing-jet-flying-whoosh-1576", max(0, t), g * .7, d, tono=1.25 * tono, r=.2); fx(soplo(d, 200, 3200, int(t * 20), .35), t, g * .4, d, ini=0)
def puno(t, g=.7, k=0, quien="s"):                                        # golpe de pelea: aire, carne y grave
    fx(WH + "just-swoosh__Just_Swoosh", max(0, t - .11), g * .35, .22, tono=1.7 + .15 * (k % 3)); fx(IM + "m:body-punch-quick-hit-2153", t, g, .5, tono=.82 + .09 * (k % 4), lp=6500); fx(IM + "cc0_dry-thud", t, g * .8, .22, tono=.55, lp=700); d = .34; u = np.arange(int(d * SR)) / SR; fx(_n(np.sin(2 * np.pi * np.cumsum(42 + 120 * np.exp(-u * 30)) / SR) * np.exp(-u * 11)), t, g * .75, d, ini=0)
    if quien == "s": fx(SD + "m:clear-firework-explosions-2994", t, g * .22, .5, lp=3800, tono=1.3)
    else: fx(CL + "synth__glass_tick_2800hz", t, g * .35, .1, tono=.5, r=.6); chupa(t, .12, g * .3)
def bloquea(t, g=.5, k=0): fx(WH + "just-swoosh__Just_Swoosh", max(0, t - .10), g * .4, .2, tono=1.8); fx(IM + "cc0_dry-thud", t, g, .2, tono=.8, lp=1400); fx(IM + "m:short-slap-or-clap-2167", t, g * .4, .2, tono=.7, lp=3000)
def esquiva(t, g=.5): fx(WH + "just-swoosh__Just_Swoosh", max(0, t - .08), g, .35, tono=1.35); fx(WH + "m:deep-air-woosh-2604", max(0, t - .1), g * .6, .4, tono=1.4)
def pelea(L, g=.7):
    for k, (t, q, m, r, R) in enumerate(L):
        if r == "esq": esquiva(t, g * .8)
        elif r == "blo": bloquea(t, g * .9, k)
        else: puno(t, g * min(1.25, .85 + .18 * R), k, q)
        if R >= 1.9: bum(t, g * .55, 1.6)
def rayo(a, b, g=.24):                                                    # el haz de luz: acorde de sol que no respira
    n = int((b - a) * SR); u = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * f * u + .5 * np.sin(2 * np.pi * 7 * u)) / (i + 1) for i, f in enumerate((293.7, 440, 587.3, 880, 1174.7))) * (.85 + .15 * np.sin(2 * np.pi * 17 * u)); cama(.05 * x, a, b, g * 1.3, f=.05); fx(soplo(.3, 800, 6000, 4, .05), a, g * 1.1, .3, ini=0)
def batalla(a, b, q=.155, v=.30, tr=0, br=True, k0=0):                    # ostinato de cuerdas, taikos y metales
    pr = [(38, 50, 57, 62, 65), (34, 46, 58, 62, 65), (36, 48, 55, 60, 64), (33, 45, 57, 61, 64)]; t = a; i = k0
    while t < b - .04:
        c = pr[(i // 16) % 4]; p = (0, 0, 1, 0, 2, 0, 1, 0, 0, 0, 1, 0, 3, 0, 2, 1)[i % 16]; m = (c[1], c[2], c[3], c[4])[p] + tr; nota(CE, m, t, q * .8, v * (1.0 if i % 4 == 0 else .68)); nota(PZ, m - (12 if p == 0 else 0), t, q * .9, v * .75)
        if i % 16 in (0, 3, 6, 10, 12): nota(TAI, 38 + tr, t, .5, v * (1.9 if i % 16 == 0 else 1.25)); nota(CB, c[0] + tr, t, q * 1.6, v * 1.0)
        if i % 16 == 8: nota(TI, c[0] + tr, t, .5, v * 1.3)
        if br and i % 16 == 0: acorde(BR, [m_ + tr for m_ in c[1:]], t, q * 3.2, v * .62, at=.01); nota(TRB, c[1] - 12 + tr, t, q * 5, v * .9)
        if br and i % 16 == 10: acorde(HN, [c[2] + tr, c[4] + tr], t, q * 5, v * .7, at=.03)
        t += q; i += 1
def tension(a, b, v=.2, m=38): nota(CB, m, a, b - a, v * 1.6, at=min(1.0, (b - a) * .4)); nota(TR, m + 24, a, b - a, v, at=min(1.2, (b - a) * .5)); nota(TR, m + 25, a, b - a, v * .55, at=min(1.6, (b - a) * .7))
def manto(a, b, ms, v=.16, inst=LEN): acorde(inst, ms, a, b - a, v, at=min(.5, (b - a) * .3))
def sangre(t, g=.5): fx(AMB + "haz_Water_Splash_Throw_1.mp3", t, g, .7, tono=.75, lp=3600); fx(PF + "m:cloth-slide-out-1898", t, g * .4, .3, tono=.6)
def timbre(t, g=.14, d=2.2): u = np.arange(int(d * SR)) / SR; fx(np.sin(2 * np.pi * 3150 * u) * np.exp(-u * 1.3), t, g, d, ini=0, r=0)   # el pitido después de la explosión
def cruje(t, g=.5): fx(IM + "m:wood-hard-hit-2182", t, g, .25, tono=1.6, lp=5200); fx(PF + "m:dropping-ice-into-a-glass-2834", t, g * .5, .25, tono=.7); sub(t, g * .6)
def escombro(t, g=.5, n=8): r = np.random.default_rng(int(t * 10)); [fx(IM + ("m:falling-hit-on-gravel-756" if i % 3 == 0 else "cc0_dry-thud"), t + .08 + 1.1 * r.random(), g * r.uniform(.2, .6), .4, tono=r.uniform(.6, 1.3), lp=2600) for i in range(n)]
