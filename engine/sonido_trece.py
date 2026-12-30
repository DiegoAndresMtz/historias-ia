"""Sonidos de la versión nueva de «Siempre somos 413»: huesos, aliento, rasguños y sustos del Contador."""
from sonido_somos import *
def hueso(t, g=.4, tono=.8): fx(IM + "cc0_impact-wood-light", t, g, .07, tono=tono * 1.7, hp=500, r=.25); fx("clicks/m:on-or-off-light-switch-tap-2585", t + .012, g * .7, .06, tono=tono, r=.3)
def truena(a, b, q=.09, g=.3):
    t = a; i = 0
    while t < b: hueso(t, g * (.5 + .7 * ((i * 37) % 10) / 10), .55 + .5 * ((i * 53) % 10) / 10); t += q * (.6 + ((i * 29) % 10) / 9); i += 1
def aliento(t, g=.4, d=1.8, tono=.7): fx(IM + "m:terrifying-creature-breath-2234", t, g, d, tono=tono, lp=1700, r=.4)
def rasca(a, b, g=.2): s = soplo(b - a, 1600, 7000, 5, .4); fx(s, a, g, b - a, ini=0, r=.25); [fx(IM + "cc0_dry-thud", a + k * .07, g * .35, .05, tono=1.7, hp=900) for k in range(int((b - a) / .07))]
def susto(t, g=1.0): fx(IM + "m:hard-horror-hit-drum-565", t, .85 * g, 1.8, lp=2600); sub(t, g); campana(t, .30 * g, 38, 2.6); acorde(TR, [49, 50, 55, 61], t, 1.3, .32 * g, at=.02)
def golpeS(t, g=.8): fx(IM + "m:deep-dark-horror-drum-557", t, .5 * g, 1.2, lp=1000); sub(t, .6 * g); nota(CB, 26, t, .9, .4 * g, at=.02)
