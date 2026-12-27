"""Sonido de «El preso soy yo» (prueba del gancho). La sala zumba; los golpes en el vidrio y los gritos llegan apagados desde el otro lado; cada cara nueva suena a arcilla; al final se corta la luz.
Uso: python3 stories/el_preso/sonido.py → remo/public/el_preso_prueba.m4a"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../engine"))
from sonido_2d import *
from sonido_2d import G
END = iniciar(__file__); w = P; t1 = w(1, "una") - .10; t2 = w(2, "y") - .08; t3 = w(2, "el") - .06; t4 = w(3, "el") - .55; ap = w(3, "yo") + 1.02
def vidrio(t, g, lp=1500):                                               # palma contra vidrio grueso: golpe sordo + temblor de la lámina
    n = int(.5 * SR); x = np.arange(n) / SR; b = np.sin(2 * np.pi * (78 * x + 9 * np.exp(-x * 30))) * np.exp(-x * 17) + .30 * np.sin(2 * np.pi * 212 * x) * np.exp(-x * 24) + .16 * np.sin(2 * np.pi * 471 * x) * np.exp(-x * 30); fx(b / np.abs(b).max(), t, g, ini=0, lp=lp, r=.30); fx(IM + "cc0_dry-thud", t, g * .7, .2, lp=lp, r=.25); fx(CL + "synth__glass_tick_2800hz", t + .01, g * .10, .1, lp=5000, r=.5)
def golpes(a, b, g, lp, f=.56, p=0.0):
    for n in range(80):
        for q in (0, f / 2):
            t = n * f - .02 - q
            if a <= t < b: vidrio(t, g * (1 if q == 0 else .82), lp)
v = leer(f"{G.D}/build/prueba/grito.mp3"); v = v / np.abs(v).max(); v = v[int(np.argmax(np.abs(v) > .05)):]
def grito(t, d, g, lp, ini=0.0): x = v[int(ini * SR):int((ini + d) * SR)]; fx(filt(x, "band", [140, lp]), t, g, ini=0, r=.30, sal=.15)   # detrás del vidrio
cama("ambience/cc0_ambience-office-hvac-45s", 0, ap, .42, lp=700, f=.05); cama(cabina(END + 1, .3), 0, ap, .34, lp=320, f=.05)
# 1 · golpes y gritos, y la cámara sale volando
golpes(0, .9, 1.0, 2600); golpes(.9, t1, .55, 1000); golpes(0, .03, .9, 2600); grito(.0, 1.1, .85, 1900); grito(1.1, 2.6, .42, 650, 1.1); vuelo(.55, .55, 1.6, 3500); sub(1.0, .55); nota("contrabass", 33, .3, t1 - .3, .40, at=.6); acorde("tremolo_strings", [57, 60, 64], 1.0, t1 - 1.0, .30, at=.9); fx(IM + "m:submarine-metal-impact-783", 2.95, .30, 1.4, lp=1500, r=.6)
# 2 · la criatura cambia de cara
muta = [w(1, "que") + .02, w(1, "puede") + .02, w(1, "puede") + .27, w(1, "copiar"), w(1, "copiar") + .22, w(1, "copiar") + .42, w(1, "cualquier") - .06, w(1, "cualquier") + .14]
nota("contrabass", 32, t1, t2 - t1, .40, at=.2); acorde("choir_aahs", [56, 57], t1, t2 - t1, .22, at=.8, lp=1600); fx(IM + "m:terrifying-creature-breath-2234", t1 + .02, .32, .9, lp=1800, sal=.3, r=.4)
for k, T in enumerate(muta): fx(soplo(.14, 180, 1100, k, .2), T - .03, .42, ini=0, r=.15); fx(PF + "cc0_pop-1", T, .46, .12, tono=.55 + .07 * k, r=.2); fx(CL + "m:metal-click-1122", T + .02, .16, .08, tono=.7 + .06 * k); nota("pizzicato_strings", [57, 60, 63, 66, 69, 72, 56, 57][k], T, .25, .42)
# 3 · uno golpea, el otro toma café
golpes(t2, t3, .62, 900); grito(t2 + .02, t3 - t2, .50, 700, .2); fx(PF + "cc0_paper-handle-1", t2 + .15, .12, .2, lp=2500); fx(soplo(.42, 2600, 7000, 4, .6), t2 + .62, .20, ini=0, r=.08); nota("contrabass", 33, t2, t3 - t2, .34); [nota("pizzicato_strings", m, t2 + .05 + k * .31, .25, .34) for k, m in enumerate([57, 64, 60, 64])]
# 4 · pegado al vidrio
golpes(t3, w(2, "es"), .85, 1700); grito(t3 + .02, 1.25, .62, 1200, 1.4); grito(w(2, "guardia") + .05, .9, .55, 1200, .1); [vidrio(w(2, "guardia") + .1 + k * .35, .25, 500) for k in range(2)]; acorde("tremolo_strings", [56, 57, 63], t3, t4 - t3, .34, at=1.0); nota("violin", 76, t3 + .4, t4 - t3 - .5, .14, at=1.0); fx(RI + "mi_reverse_sweep.mp3", t4 - .42, .26, .42, lp=5000)
# 5 · el preso soy yo
golpes(t4, ap, .26, 420); grito(t4 + .1, 2.6, .16, 380, .3); fx(CL + "synth__glass_tick_2800hz", w(3, "el") - .02, .10, .1, lp=3000); nota("contrabass", 30, t4, ap - t4, .36, at=.5); T = w(3, "yo"); sub(T, .75); nota("acoustic_grand_piano", 33, T, 2.0, .52); nota("acoustic_grand_piano", 45, T, 2.0, .34); nota("violin", 87, T + .15, ap - T - .15, .15, at=.7)
fx(RI + "haz_Dark_Cinematic_Riser_1", ap - .85, .36, .85, lp=5000, ent=.4, sal=.01)
[fx(CL + "m:metal-click-1122", ap + d, .5, .1, tono=.6, r=.5) for d in (0, .14, .28)]; fx(IM + "m:dramatic-metal-explosion-impact-1687", ap, .60, 1.3, lp=1800, sal=.6, r=.5); sub(ap, 1.0); fx(IM + "m:terrifying-creature-breath-2234", ap + .30, .62, 1.0, lp=3200, sal=.1, r=.35)
fx(GL + "m:monster-glitch-growl-1024", ap + .22, .30, .9, lp=1400, sal=.3, r=.3); acorde("tremolo_strings", [56, 57, 62, 63], ap, END - ap - .1, .50, at=.03)
mezclar("el_preso_prueba.m4a", silencios=[(ap - .10, ap, .1)], corte=END - .05)
