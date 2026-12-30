"""Sonidos de la serie «Tengo un solo seguidor» (re menor / fa mayor). El uno es una sola nota de glockenspiel (la). El hilo de fuerza es un brillo que sube.
El mundo de los números es un pizzicato travieso con marimba; mamá, una caja de música; Bruno, la fanfarria; la Agencia, un vibráfono frío; la torre, metal, timbales y polvo."""
from sonido_cometa import *
from sonido_somos import loza, SUS, PAJ
from sonido_trece import golpeS, susto
VIB = 'vibraphone'
from sonido_poderes import derrumbe, grito, tela, chirrido, apaga, trueno, vidrio as vidrio_, frota, fuerza, tension
UNO = 81
def uno(t, g=.36): nota(GLK, UNO, t, 1.2, g); fx("clicks/lumoir_tap_03", t, g * .5, .2)
def cifra(t, g=.30, k=0): fx("pops/pop__Pop", t, g, .25, tono=1.05 + .08 * k); nota(GLK, 77 + 2 * (k % 4), t + .01, .5, g * .8)
def cero(t, g=.28): fx("pops/synth__bloop_down", t, g, .4); nota("vibraphone", 57, t, .9, g)
def hilo(t, d=.7, g=.34): mirada(t, d, g); fx(WH + "m:slow-sweeping-swoosh-163", t, g * .4, d, hp=700, tono=1.25)
def suena(a, b, q=.24, v=.26, tr=0, denso=True):                          # el mundo de los números: pizzicato y marimba, travieso
    B = [(41, 48), (41, 48), (46, 53), (43, 48)]; ML = [65, 69, 72, 69, 74, 72, 69, 67, 70, 74, 77, 74, 72, 70, 67, 64]; t = a; i = 0
    while t < b - .05:
        c = B[(i // 4) % 4]; nota(PZ, c[i % 2] + tr, t, q * .9, v * (1.15 if i % 4 == 0 else .8))
        if denso and i % 2 == 0: nota("marimba", ML[i % 16] + tr, t, q * 1.2, v * .8)
        if denso and i % 2 and i % 8 != 7: nota("marimba", ML[i % 16] + tr, t, q * .8, v * .5)
        if i % 2: fx("clicks/synth__glass_tick_3500hz", t, v * .16, .05)
        if i % 4 == 2: fx("clicks/cc0_tap", t, v * .5, .08)
        t += q; i += 1
def cajita(t, v=.26, q=.42, n=8, tr=0): mel(MB, t, [(a * q, m + tr, d * q * 1.15) for a, m, d in [(0, 74, 1), (1, 77, 1), (2, 81, 1.5), (3.5, 79, .5), (4, 77, 1), (5, 76, 1), (6, 74, 1), (7, 69, 2)][:n]], v)
def metalG(t, g=.6, tono=.6): fx(IM + "m:submarine-metal-impact-783", t, g, 2.4, tono=tono, lp=2600, r=.4); fx(IM + "m:factory-metal-hard-hit-2980", t, g * .5, 1.2, tono=tono, lp=2200)
def gime(a, b, g=.4): [fx(PF + "haz_Door_Squeak_Reverb", a + k * 1.1, g, 1.5, tono=.34 + .05 * (k % 3), lp=1200, r=.4) for k in range(int((b - a) / 1.1) + 1)]; cama(SD + "m:bass-rumble-hum-2297", a, b, g * .7, lp=140, f=.1)
def latigazo(t, g=.8): fx(IM + "m:metal-hammer-hit-833", t, g, .8, tono=1.2, r=.35); fx(IM + "m:spring-metal-hit-2302", t + .01, g * .8, 1.4, tono=.8, r=.4); fx(WH + "just-swoosh__Just_Swoosh", t + .02, g * .7, .5, tono=1.5); sub(t, g * .7)
def polvo_(t, g=.3, d=2.0): fx(PF + "m:paper-debris-pour-in-office-2388", t, g, d, tono=.7, lp=3600)
def ruido_(a, b, g): cama(SD + "m:trailer-screaming-people-annihilation-351", a, b, g, lp=4600, f=.08)
def oido(a, b, g=.07):                                                     # el pitido que queda después de un estruendo
    n = int((b - a) * SR); u = np.arange(n) / SR; x = np.sin(2 * np.pi * 3150 * u) * np.exp(-u * .9) * np.minimum(1, u / .05); fx(x, a, g, b - a, ini=0, r=.05)
