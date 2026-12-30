"""Sonidos de la serie «Siempre somos 413» (re menor). El motivo son tres notas, sol–re–fa: el 4, el 1 y el 3 de la escala, con el mismo ritmo de los tres golpes en la puerta.
El Contador trae contrabajo, campana grave y viento; el pueblo es un vals de caja de música y pizzicato; quien desaparece se va con un reverso y un silencio."""
from sonido_tomas import *
VI, VI2, SUS, APL, FUE, PAJ = AMB + "lumoir_wind_03", AMB + "lumoir_wind_05", AMB + "m:male-crowd-whispering-voices-455", AMB + "m:crowd-clapping-442", AMB + "m:campfire-burning-crackles-1329", AMB + "haz_Nature_Birds_Ambience.mp3"
M413 = (67, 62, 65)
def motivo(t, g=.3, q=.34, inst=CEL, tr=0, cola=1.2):                      # 4 · 1 · 3
    for i, m in enumerate(M413): nota(inst, m + tr, t + i * q, q * .95 if i < 2 else cola, g * (1 if i < 2 else 1.1))
def tres(kn, g=.95, r=.35):                                               # los tres golpes en la puerta
    for i, t in enumerate(kn): toque(t, g * (1 - .05 * i), 2300, .62, r); fx(IM + "m:wood-hard-hit-2182", t, g * .35, .4, tono=.8, lp=900, r=r); nota(CB, M413[i] - 24, t, .3, g * .5)
def contador(t, d, g=.4, camp=True):                                      # entra el Contador
    nota(CB, 26, t, d, g, at=.25); nota(CB, 38, t, d, g * .7, at=.35); acorde(CH, [50, 57], t, d, g * .22, at=min(.9, d * .4))
    if camp: campana(t + .02, g * .42, 50, 2.6)
def viento(a, b, g=.2, lp=1700, **k): cama(VI, a, b, g, lp=lp, **k)
def zancada(a, b, q, g=.5):                                               # pasos larguísimos en la piedra
    t = a; i = 0
    while t < b: fx(IM + "cc0_dry-thud", t, g * (1 if i % 2 else .85), .3, tono=.62 + .05 * (i % 2), lp=900, r=.4); fx(IM + "cc0_impact-wood-light", t + .012, g * .28, .16, tono=.62, lp=2600, r=.45); t += q; i += 1
def libro(t, g=.4): fx(PF + "m:turning-the-newspaper-big-page-1097", t, g * .8, .6, tono=.85); fx(PF + "cc0_page-turn", t + .05, g * .6, .5, tono=.8); fx(IM + "cc0_dry-thud", t, g * .4, .2, tono=.7, lp=700)
def desaparece(t, g=.5):                                                  # se lo lleva: reverso, y nada
    fx("risers/mi_reverse_sweep.mp3", max(0, t - .75), g * .55, .78, sal=.02, lp=3600); fx(WH + "m:ghostly-whoosh-passing-2623", t - .1, g * .55, 1.0, tono=.72, lp=2600); sub(t, g * .9); nota(TI, 38, t, .8, g * .8)
def vals2(a, b, q=.30, v=.26, tr=0, caja=True, menor=True):               # el vals del pueblo
    pr = [(38, 53, 57, 62), (43, 55, 58, 62), (45, 55, 61, 64), (38, 53, 57, 65)] if menor else [(38, 54, 57, 62), (43, 55, 59, 62), (45, 55, 61, 64), (38, 54, 57, 66)]
    m3 = [(69, 1), (74, 1), (77 if menor else 78, 1), (76, 2), (74, 1), (73, 1), (76, 1), (79, 1), (77 if menor else 78, 2), (74, 1)]; t = a; i = 0
    while t < b - .05:
        c = pr[(i // 3) % 4]
        if i % 3 == 0: nota(PZ, c[0] + tr, t, .4, v * 1.25); nota(CB, c[0] + tr, t, .3, v * .6)
        else: [nota(PZ, m + tr, t, .2, v * .5) for m in c[1:]]
        t += q; i += 1
    if caja:
        t = a; i = 0
        while t < b - .1: m, k = m3[i % 10]; nota(MB, m + tr, t, k * q * .95, v * .8); t += k * q; i += 1
def cortina(t, g=.35): fx(PF + "m:cloth-slide-out-1898", t, g, .5, tono=.8); fx(PF + "m:paper-slide-1530", t, g * .5, .4, tono=1.3, hp=1500)
def pincel(a, b, g=.2, q=.36):
    t = a; i = 0
    while t < b: s = soplo(q * .8, 700, 4200, 3 + i, .4); fx(s, t, g * (1 if i % 2 else .7), q * .8, ini=0, r=.05); t += q; i += 1
def loza(t, g=.12, tono=1.0): fx(PF + "m:a-couple-of-glasses-clink-154", t, g, .35, tono=tono, r=.2)
