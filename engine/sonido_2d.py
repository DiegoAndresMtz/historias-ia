"""Herramientas de sonido para las historias 2D narradas (se suman a sonido_base): palabra por número de línea, soplos, pasos, latidos, golpes, campanas y toques."""
import re, unicodedata
from sonido_base import *
from sonido_base import E as G
IM, PF, SP, SD, AMB, GL, WH, RI, CL = "impacts/", "paper_foley/", "sparkle_playful/", "sub_drops/", "ambience/", "glitch/", "whooshes_swells/", "risers/", "clicks/"
nm = lambda z: re.sub(r"[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFD", z.lower()) if not unicodedata.combining(c)))
S = lambda i: G.L[i]["start"]
F = lambda i: G.L[i]["end"]
def P(n, x, q=0):
    W = G.L[n]["words"]
    for f in (lambda w: nm(w[0]) == x, lambda w: nm(w[0]).startswith(x), lambda w: x in nm(w[0])):
        r = [w for w in W if f(w)]
        if len(r) > q: return r[q][1]
    raise KeyError((n, x))
def soplo(d, a, b, sem=1, ata=.25): n = int(d * SR); x = filt(np.random.default_rng(sem).normal(0, 1, n), "band", [a, b]); q = np.arange(n) / n; x *= np.minimum(1, q / ata) * np.minimum(1, (1 - q) / (1 - ata)) ** 1.6; return x / np.abs(x).max()
def pasos(a, b, dt, g, tono=1.0, lp=1800, r=.12, son=IM + "cc0_dry-thud"):
    t = a; i = 0
    while t < b: fx(son, t, g * (1 if i % 2 else .8), .18, tono=tono * (1.25 + .1 * (i % 2)), lp=lp, r=r); t += dt; i += 1
def latido(t, g): fx(SD + "m:human-single-heart-beat-490", t, g, .7, lp=260, r=.05)
def sub(t, g): fx(SD + "m:bass-rumble-hum-2297", t, g, .6, lp=120, sal=.4)
def golpe(t, g, lp=5200): fx(IM + "m:cinematic-glass-hit-suspense-677", t, g, 2.4, lp=lp, sal=1.2, r=.2)
def toque(t, g, lp=2600, tono=.8, r=.25): fx(IM + "cc0_impact-wood-light", t, g, .22, tono=tono, lp=lp, r=r); fx(IM + "cc0_dry-thud", t, g * .8, .18, tono=.9, lp=700, r=r)
def campana(t, g, m=55, d=3.2): nota("tubular_bells", m, t, d, g, r=.6); nota("tubular_bells", m - 12, t, d, g * .5, r=.6)
def vuelo(t, g, d=.7, lp=4500): fx(WH + "m:cinematic-wind-swoosh-1471", t, g, d, lp=lp)
