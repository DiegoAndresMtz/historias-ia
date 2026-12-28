"""Sonidos de la serie «Necesito que me creas»: el brillo de la mentira que se cumple, el piano de la mamá, el vals de la mansión y los golpes en la puerta."""
from sonido_2d import *
STR, PZ, CB, CE, PI_, TR, CH, TI, CEL, MB, HN, CL_ = "string_ensemble_1", "pizzicato_strings", "contrabass", "cello", "piano", "tremolo_strings", "choir_aahs", "timpani", "celesta", "music_box", "french_horn", "clarinet"
def mel(inst, t, L, v, **k):
    for d, m, u in L: nota(inst, m, t + d, u, v, **k)
def brillo(t, g=.3, tono=1.0, d=1.6): fx(SP + "mi_shimmer_magic.mp3", t, g, d, tono=tono, r=.45, sal=.6, hp=500)
def verdad(t, g=.42, frio=False):                                        # la mentira se cumple
    fx(WH + "m:slow-sweeping-swoosh-163", max(0, t - .35), g * .35, .7, lp=3600); brillo(t - .05, g, .72 if frio else 1.0, 1.8); L = [(0, 77, .4), (.09, 81, .4), (.18, 84, .4), (.27, 89, 1.0)] if not frio else [(0, 77, .4), (.09, 80, .4), (.18, 84, .4), (.27, 87, 1.2)]; mel(CEL, t, L, g * .75)
    if not frio: acorde(STR, [53, 60, 65, 69], t, 1.0, g * .7, at=.06)
def cuarto(a, b, g=.30): cama(AMB + "m:cinematic-room-tone-loop-3199", a, b, g, lp=1600, f=.25)
def vals(a, b, v=.30, q=.24, tr=0):
    pr = [(41, 60, 65, 69), (45, 60, 65, 69), (46, 58, 62, 65), (48, 58, 64, 67)]; t = a; i = 0
    while t < b - .05:
        c = pr[(i // 3) % 4]
        if i % 3 == 0: nota(PZ, c[0] + tr, t, .4, v * 1.2); nota(CB, c[0] + tr, t, .35, v * .8)
        else: [nota(STR, m + tr, t, .16, v * .55, at=.01) for m in c[1:]]
        t += q; i += 1
def mama(t, q, v, menor=False, inst=PI_, **k): a = 68 if menor else 69; mel(inst, t, [(0, 77, q * 1.3), (q, a + 12, q * 1.3), (2 * q, 84, q * 2.2), (4 * q, 82, q * 1.2), (5 * q, a + 12, q * 3)], v, **k); mel(inst, t, [(0, 53, q * 2), (q * 2, 60, q * 2), (q * 4, 58 if not menor else 56, q * 3)], v * .7, **k)
def toctoc(t, g=.6, n=3, d=.19): [toque(t + i * d, g * (1 - .08 * i), 2200, .72, .3) for i in range(n)]
calle, noche, casa = AMB + "m:urban-ambience-during-the-day-2505", AMB + "m:summer-night-crickets-1787", AMB + "haz_House_Night_Ambience.mp3"

