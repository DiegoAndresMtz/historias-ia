"""Sonidos de la serie «Todos tienen mi nombre» (do menor): las letras que caen, el rojo, el nombre que se borra, el tachón, el tema de Tomás y el autobús."""
from sonido_creeme import *
dia_, estacion_, bus_in, casaD, fiesta_, multitud_ = AMB + "haz_Busy_City_Streets_Ambience.mp3", AMB + "m:bus-station-environment-2711", AMB + "m:bus-interior-ambience-with-people-2707", AMB + "m:sub-urban-ambience-and-birds-371", AMB + "haz_Festival_Crowd_Ambience.mp3", AMB + "m:street-ambience-with-walking-people-375"
def letras(t, n=5, d=.09, g=.30, notas=(75, 72, 79, 74, 80, 77)):          # cada letra cae: golpe de madera + nota
    for i in range(n): fx(IM + "cc0_impact-wood-light", t + i * d + .10, g * .8, .16, tono=1.15 + .06 * i, lp=3600, r=.3); fx("ticks_typing/cc0_keyboard-key-1", t + i * d + .10, g * .5, .12, tono=.8, r=.2); nota(CEL, notas[i % len(notas)], t + i * d + .10, .5, g * .55)
def rojo(t, g=.5, lat=True):                                              # las letras se ponen rojas
    fx(WH + "m:deep-air-woosh-2604", max(0, t - .12), g * .30, .6, lp=1600); nota(CB, 36, t, 1.5, g * .95, at=.02); nota(CH, 48, t, 1.3, g * .38, at=.1); nota(CH, 54, t, 1.3, g * .34, at=.1); nota(TI, 36, t, .9, g * .7); sub(t, g * .7)
    if lat: latido(t + .05, g); latido(t + .40, g * .7)
def cae(t, g=.5, tr=0): fx(IM + "cc0_impact-wood-light", t, g * .8, .22, tono=.8, lp=2600, r=.3); fx(IM + "m:deep-dark-horror-drum-557", t, g * .55, .8, lp=900, sal=.4); nota(TI, 36 + tr, t, .7, g * .85); nota(HN, 48 + tr, t, .5, g * .32, at=.01); nota(HN, 54 + tr, t, .5, g * .28, at=.01)   # TOMÁS cae sobre una cabeza
def borra(t, g=.4): fx(WH + "m:slow-sweeping-swoosh-163", t - .05, g * .5, 1.0, hp=900, tono=1.25); fx(SP + "mi_shimmer_magic.mp3", t, g * .45, 1.4, tono=.85, hp=900, r=.5, sal=.6); mel(CEL, t + .02, [(0, 87, .3), (.10, 84, .3), (.20, 80, .3), (.30, 79, 1.0)], g * .6)
def tacha(t, g=.4, tono=1.0): fx("ticks_typing/writing-pencil__write_pencil", t, g * .9, .30, tono=1.5 * tono, lp=6000); fx(PF + "m:paper-quick-movement-2380", t, g * .55, .25, tono=1.2 * tono); fx(IM + "cc0_dry-thud", t + .10, g * .5, .15, tono=.8, lp=900); nota(PZ, 48, t + .02, .3, g * .9); nota(PZ, 36, t + .02, .3, g * .8)
def tema(t, q, v, inst=CE, n=8, tr=0, **k): L = [48, 51, 50, 55, 56, 55, 51, 50]; mel(inst, t, [(i * q, L[i % 8] + tr, q * .95) for i in range(n)], v, **k)
def tic(a, b, q, v, L=(48, 55, 51, 55, 44, 51, 48, 51), inst=PZ, tr=0):
    t = a; i = 0
    while t < b - .04: nota(inst, L[i % len(L)] + tr, t, q * .9, v * (1.3 if i % 4 == 0 else 1)); t += q; i += 1
def puertazo(t, g=.8): fx(IM + "m:scary-slam-3130", t, g * .9, 1.0, lp=2600, r=.3); fx(IM + "m:wood-hard-hit-2182", t, g * .7, .6, lp=1200); fx(IM + "cc0_dry-thud", t, g, .3, tono=.5, lp=420); sub(t, g * .7)
def cerrojo(t, g=.4): fx(PF + "haz_Door_Lock_2", t, g, .6, lp=5200)
def llaves(t, g=.3, d=.6): fx(SD + "m:dropping-keys-in-the-floor-2839", t, g, d, hp=700)
def motor(a, b, g=.5, frena=None):
    n = int((b - a) * SR); r = filt(np.random.default_rng(5).normal(0, 1, n), "low", 170); r /= r.std(); t = np.arange(n) / SR; h = sum(np.sin(2 * np.pi * f * t + k) / (k + 1) for k, f in enumerate((52, 78, 104, 156))); cama(.05 * r + .035 * h, a, b, g, f=.15)
    if frena is not None: fx(WH + "m:slow-sweeping-swoosh-163", frena - .4, g * .5, .6, hp=1800, tono=1.6); s = filt(np.random.default_rng(6).normal(0, 1, int(.55 * SR)), "band", [2200, 7000]); fx(s / np.abs(s).max(), frena, g * .30, .55, ini=0, sal=.45)
