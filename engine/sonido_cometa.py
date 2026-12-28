"""Sonidos de la serie «Yo lo hago volar» (re): la fanfarria de Cometa, la misma melodía en menor y a solas para Leo, el brillo de la mirada que levanta, el público, el viento de la azotea y las espadas."""
from sonido_tomas import *
BR, TPT, TB, HARP, GLK, TAI = "brass_section", "trumpet", "trombone", "orchestral_harp", "glockenspiel", "taiko_drum"
viento_, victoria_, estadio_, ovacion_, susurro_, canto_ = AMB + "lumoir_wind_03", AMB + "m:huge-crowd-cheering-victory-462", AMB + "m:stadium-joy-shouting-crowd-3022", AMB + "m:sports-crowd-background-451", AMB + "m:male-crowd-whispering-456", AMB + "m:crowd-chanting-at-stadium-438"
FAN = [(0, 62, .5), (.5, 69, .5), (1, 74, 1.5), (2.5, 76, .5), (3, 78, 2.0)]                              # re la re mi fa#
def fanfarria(t, q=.30, v=.34, n=5, bajo=True, tr=0):                     # el tema del héroe
    L = [(a * q, m + tr, d * q * 1.05) for a, m, d in FAN[:n]]; mel(TPT, t, L, v); mel(HN, t, [(a, m - 12, d) for a, m, d in L], v * .9); mel(BR, t, L, v * .5)
    if bajo:
        for a, ac in ((0, [50, 57, 62, 66]), (1 * q, [50, 57, 62, 66]), (3 * q, [45, 57, 61, 64] if n < 5 else [50, 57, 62, 66])): acorde(STR, [m + tr for m in ac], t + a, 1.4 * q + .3, v * .42, at=.02)
        nota(TI, 38 + tr, t, .6, v * 1.5); nota(TI, 45 + tr, t + q, .5, v * 1.1); nota(TI, 38 + tr, t + 3 * q, 1.0, v * 1.5); fx(GL + "x" if False else IM + "m:cinematic-trailer-riser-790", max(0, t - .02), .0001, .05)
def solo(t, q=.42, v=.22, inst=MB, n=5, tr=0, **k): mel(inst, t, [(a * q, (77 if m == 78 else m) + tr, d * q * 1.15) for a, m, d in FAN[:n]], v, **k)   # la misma melodía, en menor y sin nadie más
def mirada(t, d=.9, g=.30, sube=True):                                    # los ojos se encienden: coro de vidrio que sube y un zumbido
    n = int(d * SR); u = np.arange(n) / SR; q = u / d; f = 293.7 * 2 ** ((q ** .6 if sube else 1 - q) * 1.0); ph = 2 * np.pi * np.cumsum(f) / SR; x = (np.sin(ph) + .5 * np.sin(2.003 * ph) + .28 * np.sin(3.01 * ph)) * (.72 + .28 * np.sin(2 * np.pi * 9 * u)) * np.minimum(1, u / .06) * np.minimum(1, (d - u) / max(.12, d * .45)); fx(x / np.abs(x).max(), t, g * .42, d, ini=0, r=.6, hp=250)
    fx(SP + "mi_shimmer_magic.mp3", t, g * .55, d + .4, tono=1.05, hp=1200, r=.5, sal=.5); nota(CB, 38, t, d, g * .5, at=.05); mel(CEL, t + .02, [(0, 74, .3), (.07, 81, .3), (.14, 86, .6)], g * .55)
def flota(a, b, g=.10):                                                   # algo está en el aire: zumbido suave con latido
    n = int((b - a) * SR); u = np.arange(n) / SR; x = (np.sin(2 * np.pi * 146.8 * u) + .6 * np.sin(2 * np.pi * 220.4 * u) + .35 * np.sin(2 * np.pi * 440.6 * u + 2 * np.sin(2 * np.pi * .6 * u))) * (.75 + .25 * np.sin(2 * np.pi * 5.2 * u)); cama(.05 * x, a, b, g * 1.6, f=.15); nota(CH, 74, a, b - a, g * .8, at=.2)
def publico(a, b, g=.34, lp=5200): cama(victoria_, a, b, g, lp=lp, ini=.4, f=.10); cama(estadio_, a, b, g * .55, lp=lp, ini=2.0, f=.12)
def aplauso(a, b, g=.34, lp=6000): cama(AMB + "m:crowd-clapping-442", a, b, g, lp=lp, ini=.5, f=.10)
def viento(a, b, g=.30, lp=2600): cama(viento_, a, b, g, lp=lp, ini=1.0, f=.10)
def capa(t, g=.22): fx(WH + "m:deep-air-woosh-2604", t, g * .6, .5, hp=200); fx(PF + "m:cloth-slide-out-1898", t + .03, g * .7, .45, tono=1.3)
def zum(t, g=.40, d=.8): fx(WH + "m:cinematic-wind-swoosh-1471", t, g, d, lp=5200); fx(WH + "m:slow-sweeping-swoosh-163", t, g * .5, d, hp=500, tono=1.3)
def plas(t, g=.40, k=0): fx(IM + "m:plastic-hit-3204", t, g, .35, tono=1.25 + .12 * k, r=.15); fx(IM + "cc0_impact-wood-light", t, g * .5, .12, tono=1.8 + .1 * k, lp=5000, r=.1)
def acero(t, g=.42, d=1.3): fx(IM + "m:metallic-sword-scrape-2799", t, g, d, r=.4)
def espadazo(t, g=.6): fx(IM + "m:metallic-sword-strike-2160", t, g * .8, 1.2, r=.4); fx(IM + "m:samurai-sword-impact-2789", t, g * .7, 1.0, r=.3); sub(t, g)
def porrazo(t, g=.7): fx(IM + "m:body-impact-falling-into-the-sand-2498", t, g, .8, lp=3200); fx(IM + "cc0_dry-thud", t, g, .25, tono=.55, lp=500); sub(t, g * .6)
def flash_(t, g=.22): fx("shutters_flash/m:nikon-camera-shutter-1434", t, g, .5); fx("shutters_flash/synth__flash_burst_0.3s", t + .02, g * .5, .3)
def hoja(t, g=.30, k=1): fx(PF + "haz_Paper_%d" % k, t, g, .8)
def recuerdo(t, g=.24): fx("reverses_rewinds/m:sci-fi-rewind-woosh-1094", t - .12, g, .7, lp=4200, sal=.4)
