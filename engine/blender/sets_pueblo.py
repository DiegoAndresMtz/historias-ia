"""Escenarios de «Siempre somos 413»: la plaza con la alcaldía, la calle de la casa nueve, su sala, el cuarto de las cuatro camas, la casa de los seis platos, el cuarto del invitado, el cuarto de don Anselmo, el letrero y el vestíbulo del alcalde.
Uso: python3 engine/blender/sets_pueblo.py <pueblo|calle9|casa9|camas|seis|huesped|anselmo|letrero|vestibulo|todos> [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: x derecha, y fondo, z arriba. En three: (x, z, -y). Medidas para los muñecos de bloques (1,75 de alto)."""
import sys, os, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_1518 import Set, mover, barril
from sets_redondos import PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL, lin, rot
from sets_avion import malla, terreno, mezcla, ruido2, pino
from sets_heroe import cub, arbol
from sets_creeme import puerta, cortina

VIGA, VIGA2, PIEDRA = '#4e3428', '#5e4030', '#8c8a86'
MUROS = ['#e6d6b4', '#c9a58a', '#b9c0b4', '#d9b98a', '#a9b4bc', '#d8c8b8']
TEJAS = ['#7d4436', '#8a4e3c', '#6f3c32', '#94573f']

def ventana(s, x, z, w, h, luz=True, post='#46605c', y=0., rej=2, flores=False, em=.9, cort=True):
    s.caja((x, y - .003, z), (w, .05, h), '#ffcf86' if luz else '#2c3850', .008, EMIT if luz else GLOSS, emit=em if luz else 0, d=.3)
    if luz and cort: [s.caja((x + sg * w * .38, y - .030, z), (w * .22, .02, h), '#e8a860', .006, EMIT, emit=em * .55, d=.4) for sg in (-1, 1)]
    for i in range(rej + 1): s.caja((x - w / 2 + i * w / rej, y - .02, z), (.05, .09, h + .06), VIGA, .01, WOOD, d=.4)
    for dz in (-h / 2, h * .08, h / 2): s.caja((x, y - .02, z + dz), (w + .06, .09, .05), VIGA, .01, WOOD, d=.4)
    for sg in (-1, 1):
        s.caja((x + sg * (w / 2 + .22), y - .04, z), (.34, .045, h + .02), post, .012, WOOD, d=.4); [s.caja((x + sg * (w / 2 + .22), y - .07, z + q * h), (.30, .02, .05), VIGA2, .006, WOOD, d=.4) for q in (-.32, .32)]
    s.caja((x, y - .10, z - h / 2 - .07), (w + .22, .22, .07), PIEDRA, .015, PLAIN, d=.4)
    if flores: r = random.Random(int(x * 91 + z * 7)); [s.esf((x - w / 2 + .06 + i * .13, y - .16 + r.uniform(-.03, .03), z - h / 2 + .06 + r.uniform(-.02, .03)), .07, r.choice(('#b8433a', '#d9d0c0', '#5a7a48', '#5a7a48')), LEAF, 10, ruido=.1, semilla=i) for i in range(int(w / .13))]

def casa(s, w, color, sem, d=(0, 0, 0), ang=0, pisos=2, pu=None, gp=None, cp='#4a5a48', vent=None, prob=.6, post='#46605c', teja=None, prof=4.2, hastial=False, fino=.16, vest='#b98a5a'):
    """Casa de pueblo: zócalo de piedra, yeso, vigas, contraventanas y tejado. La fachada queda en y = 0 mirando a -y. pu = x de la puerta; gp = grupo de la hoja."""
    r = random.Random(sem); n0 = len(s.parts); g0 = s.g; H1, H2 = 2.85, 2.45; H = H1 + (pisos - 1) * H2; teja = teja or r.choice(TEJAS)
    hu = [(w / 2 + pu - .56, w / 2 + pu + .56, 0, 2.24)] if pu is not None else []
    s.pared((-w / 2, 0, 0), (w, 0, 0), H, color, hu, WALL)
    for sg in (-1, 1): a = (sg * w / 2, 0 if sg > 0 else prof, 0); s.panel(a, (0, prof * sg, 0), (0, 0, H), color, WALL, d=.45)
    tr = [(-w / 2 - .04, w / 2 + .04)] if pu is None else [(-w / 2 - .04, pu - .68), (pu + .68, w / 2 + .04)]
    for a, b in tr:
        if b - a < .1: continue
        s.caja(((a + b) / 2, -.03, .30), (b - a, .14, .60), '#7f7c78', .03, PLAIN, d=.2); x = a
        while x < b - .05: k = min(r.uniform(.28, .52), b - x); [s.caja((x + k / 2, -.095, z), (k - .03, .05, .26), r.choice(('#8f8b85', '#9a958e', '#827e79')), .03, PLAIN, d=.4) for z in (.16, .45)]; x += k
    for sg in (-1, 1): s.caja((sg * (w / 2 - .06), -.035, H / 2 + .3), (.18, .12, H - .6), VIGA, .02, WOOD, d=.4)
    for z in ([H - .08] if pisos == 1 else [H1 - .02, H - .08]): s.caja((0, -.045, z), (w + .08, .14, .18), VIGA, .02, WOOD, d=.4)
    # ventanas: [(x, piso, ancho, prendida)]
    if vent is None:
        n = max(2, int(w / 1.75)); xs = [-w / 2 + (i + .5) * w / n for i in range(n)]; vent = [(x, k, .95, r.random() < prob) for k in range(pisos) for x in xs if k or pu is None or abs(x - pu) > 1.25]
    for x, k, an, on in vent: ventana(s, x, 1.62 if k == 0 else H1 + H2 * .52 + (k - 1) * H2, an, 1.15 if k == 0 else 1.05, on, post, flores=k > 0 and r.random() < .5)
    for i in range(int(w / .8)): x = -w / 2 + .4 + i * (w - .8) / max(1, int(w / .8) - 1); pisos > 1 and s.caja((x, -.14, H1 - .15), (.10, .26, .11), VIGA2, .015, WOOD, d=.5)
    # tejado
    if hastial:
        at = w * .46; q = 10
        for i in range(q): z = H + at * i / q; a, b = w / 2 * (1 - i / q), w / 2 * (1 - (i + 1) / q); V = np.array([[(-a, 0, z), (-b, 0, z + at / q)], [(0, 0, z), (0, 0, z + at / q)], [(a, 0, z), (b, 0, z + at / q)]]); s.add(V.reshape(-1, 3), np.tile([0, -1., 0], (6, 1)), V.reshape(-1, 3)[:, [0, 2]], np.array([[0, 2, 3, 1], [2, 4, 5, 3]]), color, WALL)
        an = math.degrees(math.atan2(at, w / 2)); Lt = math.hypot(at, w / 2) + .40; nf = int(Lt / .34)
        for sg in (-1, 1):
            s.caja((sg * (w / 4 + .04), -.30, H + at / 2 - .05), (Lt, .10, .18), VIGA, .02, WOOD, (0, sg * an, 0), d=.4)
            for i in range(nf): t = (i + .5) / nf; s.caja((sg * (w / 2 + .20) * (1 - t), prof / 2 - .1, H - .14 + (at + .18) * t + .06), (Lt / nf * 1.32, prof + .5, .07), teja if i % 2 else r.choice(TEJAS), .015, PLAIN, (0, sg * (an - 6), 0), d=.4)
        ventana(s, 0, H + at * .34, .55, .62, r.random() < prob, post, rej=2)
    else:
        at = prof * .40; an = math.degrees(math.atan2(at, prof / 2 + .45)); Lt = math.hypot(at, prof / 2 + .45); nf = int(Lt / .34)
        for i in range(nf): t = (i + .5) / nf; s.caja((0, -.45 + (prof / 2 + .45) * t, H - .12 + at * t + .06), (w + .5, Lt / nf * 1.32, .07), teja if i % 2 else r.choice(TEJAS), .015, PLAIN, (an - 6, 0, 0), d=.45)
        s.panel((w / 2 + .25, prof + .3, H - .1), (-(w + .5), 0, 0), (0, -prof / 2 - .3, at), teja, PLAIN, d=.8); s.caja((0, prof / 2, H + at + .02), (w + .54, .22, .14), '#5c342b', .04, PLAIN, d=.5)
        for sg in (-1, 1): V = np.array([(sg * w / 2, 0, H), (sg * w / 2, prof, H), (sg * w / 2, prof / 2, H + at)], float); s.add(V, np.tile([sg * 1., 0, 0], (3, 1)), V[:, [1, 2]], np.array([[0, 1, 2, 2]] if sg > 0 else [[1, 0, 2, 2]]), color, WALL)
    cx = w * r.choice((-.28, .26)); s.caja((cx, prof * .62, H + at * .9), (.62, .55, 1.5), '#7b5f52', .03, PLAIN, d=.4); s.caja((cx, prof * .62, H + at * .9 + .78), (.76, .68, .12), '#5f4a42', .03, PLAIN, d=.4)
    if pu is not None:
        for dx in (-.62, .62): s.caja((pu + dx, -.03, 1.15), (.14, .20, 2.30), VIGA2, .025, WOOD, d=.3)
        s.caja((pu, -.03, 2.33), (1.42, .22, .20), VIGA2, .025, WOOD, d=.3); s.caja((pu, -.30, .06), (1.35, .60, .12), '#8f8b85', .025, PLAIN, d=.3)
        for a_, b_, c_ in (((pu - .56, 1.5, .02), (1.12, 0, 0), (0, 0, 2.3)), ((pu - .56, .02, .02), (0, 1.5, 0), (0, 0, 2.3)), ((pu + .56, 1.5, .02), (0, -1.5, 0), (0, 0, 2.3))): s.panel(a_, b_, c_, vest, WALL, d=.3)
        s.panel((pu - .56, 0, .02), (1.12, 0, 0), (0, 1.5, 0), '#6a4630', WOOD, d=.3); s.panel((pu + .56, 0, 2.3), (-1.12, 0, 0), (0, 1.5, 0), vest, PLAIN, d=.4); s.g = gp or g0
        for i in range(5): s.caja((pu - .43 + i * .215, .02, 1.14), (.208, .06, 2.20), cp if i % 2 else mezcla(cp, '#1c1a18', np.array(.16)).tolist() and cp, .012, WOOD, d=.3)
        for z in (.45, 1.80): s.caja((pu, -.018, z), (1.0, .02, .09), '#2e3036', .008, METAL, d=.4)
        s.esf((pu - .40, -.045, 1.05), .045, '#c9a050', METAL, 12); s.g = g0
    mover(s, n0, ang, d)

def farola(s, x, y, h=3.1):
    s.cil((x, y, 0), .16, .30, '#2b2f38', METAL, 16); s.cil((x, y, .28), .055, h - .35, '#2b2f38', METAL, 12); s.torno((x, y, h - .10), [(.06, 0), (.17, .10), (.19, .42), (.13, .52)], '#ffd79a', EMIT, 14, emit=2.6); s.torno((x, y, h + .42), [(.24, 0), (.15, .12), (.03, .26), (0, .30)], '#2b2f38', METAL, 14, sub=1)

def suelo(s, x0, x1, y0, y1, c1='#8f8982', c2='#77716b', d=.17, aros=()):
    xs = np.linspace(x0, x1, int((x1 - x0) / d)); ys = np.linspace(y0, y1, int((y1 - y0) / d)); X, Y = np.meshgrid(xs, ys, indexing='ij'); fila = np.floor(Y / .34); u = X / .46 + .5 * (fila % 2); j = np.minimum(np.abs(u - np.round(u)) * .46, np.abs(Y / .34 - np.round(Y / .34)) * .34); g = np.sin(np.floor(u) * 12.9 + fila * 78.2) * 43758.5; g = g - np.floor(g)
    C = mezcla(c1, c2, np.clip(ruido2(X, Y, 1.2) * 1.1 - .1, 0, 1)) * (.84 + .26 * g[..., None])
    for R in aros: C[np.abs(np.hypot(X, Y) - R) < .20] = lin('#5f5550')
    malla(s, np.stack([X, Y, .008 * np.sin(X * 2.3) * np.cos(Y * 1.9)], -1), C, PLAIN)

def montes(s, r0=34, h=11, c='#46603f', c2='#5f7a4c', nieve=False):
    th = np.linspace(0, 2 * math.pi, 120); k = np.linspace(0, 1, 12); T, K_ = np.meshgrid(th, k, indexing='ij'); al = h * (.62 + .22 * np.sin(T * 3 + 1) + .16 * np.sin(T * 7 + 2)); R = r0 + 26 * K_; X, Y = R * np.cos(T), R * np.sin(T); Z = al * np.sin(np.clip(K_ * 1.25, 0, 1) * math.pi / 2) ** 1.6 - .1; malla(s, np.stack([X, Y, Z], -1), mezcla(c, c2, np.clip(ruido2(X * .2, Y * .2, 1.4) * 1.2 - .1, 0, 1)), LEAF, inv=True)

def pueblo(fiesta=True):
    s = Set('pueblo'); s.D = .20; s.lig = True; r = random.Random(4); suelo(s, -13, 13, -14, 13, d=.19, aros=(2.6, 5.6)); s.panel((-40, -40, -.05), (80, 0, 0), (0, 80, 0), '#5a6a48', PLAIN, d=3)
    # alcaldía: dos pisos de piedra, escalinata, puerta doble, balcón y torre con reloj
    Y = 9.0; W = 8.4; A = '#b8ad98'; s.pared((-W / 2, Y, 0), (W, 0, 0), 6.4, A, [(W / 2 - .95, W / 2 + .95, .45, 3.1)]); [s.panel((sg * W / 2, Y if sg > 0 else Y + 5, 0), (0, 5 * sg, 0), (0, 0, 6.4), A, WALL, d=.6) for sg in (-1, 1)]
    for z, h, e in ((.35, .70, .16), (3.45, .22, .14), (6.35, .34, .30)): [s.caja(((a + b) / 2, Y - e / 2, z), (b - a, e, h), '#8f8776', .03, PLAIN, d=.3) for a, b in (((-W / 2 - .06, -1.15), (1.15, W / 2 + .06)) if z < 1 else ((-W / 2 - .1, W / 2 + .1),))]
    for x in (-4.05, -1.35, 1.35, 4.05): s.caja((x, Y - .10, 3.3), (.42, .22, 6.2), '#a39a86', .03, PLAIN, d=.4)
    for x in (-2.7, 2.7): ventana(s, x, 1.95, 1.25, 1.6, True, '#5a2f34', Y - .02, 2); ventana(s, x, 4.85, 1.25, 1.55, True, '#5a2f34', Y - .02, 2)
    s.panel((-1.4, Y + .30, .2), (2.8, 0, 0), (0, 0, 3.2), '#1a1214', PLAIN, d=.6); s.g = 'pA'; [s.caja((sg * .47, Y + .04, 1.76), (.92, .08, 2.6), '#5a2f34', .02, WOOD, d=.2) for sg in (-1, 1)]; [s.caja((sg * .47, Y - .01, z), (.62, .03, h), '#6e3a40', .015, WOOD, d=.3) for sg in (-1, 1) for z, h in ((1.0, .8), (2.2, 1.1))]; [s.esf((sg * .14, Y - .05, 1.6), .05, '#d9ae52', METAL, 10) for sg in (-1, 1)]; s.g = 'base'
    s.caja((0, Y - .06, 3.22), (2.3, .26, .24), '#8f8776', .03, PLAIN); [s.caja((0, Y - .55 - i * .34, .38 - i * .13), (3.4 + i * .5, .42, .14), '#9a9384', .02, PLAIN, d=.25) for i in range(3)]; s.caja((0, Y - .20, .22), (3.0, .6, .46), '#9a9384', .02, PLAIN)
    s.caja((0, Y - .50, 3.72), (3.0, 1.05, .14), '#8f8776', .03, PLAIN, d=.25); [s.cil((-1.35 + i * .30, Y - .95, 3.80), .035, .62, '#6d6656', PLAIN, 8) for i in range(10)]; s.caja((0, Y - .95, 4.46), (3.0, .13, .10), '#8f8776', .03, PLAIN, d=.25); s.caja((0, Y + .04, 4.75), (1.15, .06, 1.9), '#ffcf86', .01, EMIT, emit=.9, d=.4); [s.caja((x, Y - .02, 4.75), (.06, .10, 1.95), VIGA, .01, WOOD, d=.4) for x in (-.58, 0, .58)]
    s.caja((0, Y + 1.3, 7.7), (2.5, 2.4, 2.6), '#aca08a', .04, PLAIN, d=.35); s.caja((0, Y + 1.3, 9.05), (2.9, 2.8, .22), '#8f8776', .04, PLAIN, d=.4); s.torno((0, Y + 1.3, 9.15), [(1.75, 0), (1.05, .9), (.45, 2.0), (0, 2.9)], '#5f3a34', PLAIN, 4, (0, 0, 45), sub=2); s.torno((0, Y + .06, 7.85), [(.95, 0), (.95, .08), (.84, .10)], '#5f584a', PLAIN, 36, (90, 0, 0), sub=1); s.cil((0, Y + .06, 7.85), .84, .06, '#f6ecd0', EMIT, 36, (90, 0, 0), emit=.45)
    for a in range(12): s.caja((.68 * math.sin(a * math.pi / 6), Y - .02, 7.85 + .68 * math.cos(a * math.pi / 6)), (.07, .02, .16), '#2b2622', .005, PLAIN, (0, a * 30, 0), d=.5)
    s.caja((.10, Y - .03, 8.05), (.07, .02, .46), '#2b2622', .005, PLAIN, (0, 28, 0), d=.5); s.caja((-.22, Y - .03, 7.95), (.05, .02, .62), '#2b2622', .005, PLAIN, (0, -66, 0), d=.5)
    for sg in (-1, 1): s.panel((sg * 2.0 - .35, Y - 1.12, 2.1) if False else (sg * 1.75 - .30, Y - .24, 3.35), (.60, 0, 0), (0, 0, -1.0), '#5a2f34', CLOTH, d=.3)
    s.panel((-W / 2 - .2, Y - .3, 6.5), (W + .4, 0, 0), (0, 2.8, 1.5), '#6f3c32', PLAIN, d=.6)
    # casas alrededor
    casa(s, 5.6, MUROS[0], 21, (-8.6, 9.3, 0), 22, 2, .8, None, '#4a5a48', fino=.4); casa(s, 5.4, MUROS[4], 22, (8.5, 9.2, 0), -22, 2, -.9, None, '#6a3f34', fino=.4)
    casa(s, 5.2, MUROS[3], 23, (-10.4, 3.6, 0), 90, 2, .6, None, '#5a2f34', hastial=True, fino=.4); casa(s, 5.6, MUROS[1], 24, (-10.6, -2.2, 0), 90, 1, -.9, None, '#3f5a66', fino=.4); casa(s, 5.2, MUROS[2], 25, (-10.4, -7.9, 0), 90, 2, .8, None, '#4a5a48', hastial=True, fino=.4)
    casa(s, 5.4, MUROS[5], 26, (10.5, 3.4, 0), -90, 1, .7, None, '#3f5a66', fino=.4); casa(s, 5.2, MUROS[0], 27, (10.4, -2.3, 0), -90, 2, -.8, None, '#5a2f34', hastial=True, fino=.4); casa(s, 5.4, MUROS[3], 28, (10.5, -8.0, 0), -90, 2, .7, None, '#4a5a48', fino=.4)
    s.g = 'frente'; casa(s, 6.0, MUROS[2], 31, (-3.4, -12.6, 0), 180, 2, .8, None, '#6a3f34', fino=.4); casa(s, 6.0, MUROS[1], 32, (3.4, -12.6, 0), 180, 1, -.8, None, '#4a5a48', fino=.4); s.g = 'base'
    # fuente (se apaga por grupo cuando tapa)
    s.g = 'fuente'; s.lig = False; s.torno((0, 0, 0), [(0, 0), (1.55, 0), (1.60, .10), (1.48, .16), (1.46, .56), (1.58, .62), (1.58, .72), (1.30, .74), (1.27, .30), (0, .30)], '#a29a8c', PLAIN, 40); s.cil((0, 0, .50), 1.28, .02, '#6f9fb4', GLOSS, 40); s.torno((0, 0, .3), [(.34, 0), (.24, .3), (.20, 1.0), (.30, 1.15), (.62, 1.28), (.66, 1.38), (.30, 1.34), (.16, 1.5), (.20, 1.9), (.10, 2.1), (0, 2.25)], '#a29a8c', PLAIN, 28)
    for a in range(4): q = a * math.pi / 2 + .785; s.tubo([(.18 * math.cos(q), .18 * math.sin(q), 1.25), (.44 * math.cos(q), .44 * math.sin(q), 1.30), (.55 * math.cos(q), .55 * math.sin(q), 1.20)], .035, '#8a7a4a', METAL, 8); s.tubo([(.56 * math.cos(q), .56 * math.sin(q), 1.18), (.74 * math.cos(q), .74 * math.sin(q), .95), (.82 * math.cos(q), .82 * math.sin(q), .52)], .022, '#cfe6f0', GLOSS, 8)
    s.lig = True; s.g = 'faroles'
    for x, y in ((-5.0, 5.0), (5.0, 5.0), (-5.0, -4.2), (5.0, -4.2)): farola(s, x, y)
    s.g = 'base'
    for x, y, h, c, m in ((-7.3, 5.8, 3.4, '#5a7a48', 3), (7.3, 5.8, 3.6, '#64824c', 5), (-7.2, -5.2, 3.3, '#64824c', 6), (7.2, -5.4, 3.5, '#5a7a48', 8)): arbol(s, x, y, h, c, m)
    for x, y, a in ((-6.6, .6, 90), (6.6, .6, -90)): n0 = len(s.parts); s.caja((0, 0, .46), (1.7, .46, .07), '#6a4630', .02, WOOD); s.caja((0, .22, .82), (1.7, .06, .34), '#6a4630', .02, WOOD); [s.caja((sg * .7, 0, .22), (.09, .42, .44), '#2b2f38', .015, METAL) for sg in (-1, 1)]; mover(s, n0, a, (x, y, 0))
    s.g = 'fiesta'; PB = ['#c9483a', '#e0a83a', '#4f8fc0', '#5f9a6a', '#d97a9a']
    for k, (a, b) in enumerate((((-5, 5), (5, -4.2)), ((5, 5), (-5, -4.2)), ((-5, 5), (5, 5)), ((-5, -4.2), (5, -4.2)))):
        n = 26; P = [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, 3.35 - .9 * math.sin(math.pi * i / n)) for i in range(n + 1)]; s.tubo(P, .012, '#e9dfcc', CLOTH, 5); u = np.array([b[0] - a[0], b[1] - a[1], 0], float); u /= np.linalg.norm(u)
        for i in range(1, n): p = np.array(P[i]); [s.panel(p - u * .13 * q, u * .26 * q, (0, 0, -.30), PB[(i + k) % 5], CLOTH, d=.3) for q in (1, -1)]
    s.g = 'base'; montes(s, 30, 12)
    s.sol('dia', (-6, -9, 9.5), 3.0, '#ffe8c8', 4); s.cielo('dia', .80, '#c4d4e6'); s.sol('noche', (7, -8, 9), .34, '#93acf0', 6); s.cielo('noche', .11, '#40589c')
    for x, y in ((-5.0, 5.0), (5.0, 5.0), (-5.0, -4.2), (5.0, -4.2)): s.punto('noche', (x, y - .3, 3.0), .16, 130, '#ffbe78')
    s.punto('noche', (0, 7.6, 3.2), .15, 60, '#ffc98a'); s.emi = {'dia': .05, 'noche': .7}; return s

def calle9():
    s = Set('calle9'); s.D = .16; s.lig = True; suelo(s, -14, 14, -7.4, .2, d=.13); s.caja((0, -.85, .05), (28, .26, .12), '#8a857e', .03, PLAIN, d=.3); s.panel((-14, -.75, .10), (28, 0, 0), (0, .85, 0), '#837d76', PLAIN, d=.2)
    casa(s, 6.2, '#c9bfa6', 41, (0, 0, 0), 0, 2, 1.55, 'puerta', '#7a3a32', [(-1.35, 0, 1.75, True), (-1.75, 1, 1.0, True), (.1, 1, 1.0, False), (1.9, 1, 1.0, True)], post='#4a5f6a', teja='#7d4436', fino=.13)
    s.g = 'pI'; s.g = 'base'; casa(s, 5.6, '#b98f78', 42, (-6.1, .15, 0), 0, 1, 1.3, 'puertaI', '#4a5a48', [(-1.1, 0, 1.2, True)], fino=.16, hastial=True); casa(s, 5.6, '#a9b2b0', 43, (6.15, .1, 0), 0, 2, -1.2, 'puertaD', '#5a4a6a', [(1.0, 0, 1.2, True), (-1.2, 1, 1.0, False), (1.2, 1, 1.0, True)], fino=.16)
    casa(s, 5.0, '#d9b98a', 44, (-12.2, .2, 0), 0, 2, 1.0, None, '#6a3f34', fino=.3); casa(s, 5.0, '#c8b8a8', 45, (12.0, .2, 0), 0, 1, -1.0, None, '#3f5a66', fino=.3)
    s.caja((-14.6, -3, 3), (.3, 9, 6), '#8f8f88', .02, PLAIN, d=.8); s.caja((14.6, -3, 3), (.3, 9, 6), '#8f8f88', .02, PLAIN, d=.8)
    s.g = 'frente'; casa(s, 6.0, '#b9c0b4', 46, (-3.2, -7.4, 0), 180, 2, .9, 'puertaF', '#5a2f34', fino=.2); casa(s, 6.0, '#c9a58a', 47, (3.2, -7.4, 0), 180, 1, -1.0, None, '#4a5a48', fino=.2, hastial=True); casa(s, 5.4, '#d8c8b8', 48, (9.4, -7.4, 0), 180, 2, .9, None, '#3f5a66', fino=.3); casa(s, 5.4, '#a9b4bc', 49, (-9.4, -7.4, 0), 180, 2, -.9, None, '#6a3f34', fino=.3)
    s.g = 'base'
    for x in (-3.5, 3.55): farola(s, x, -1.25)
    s.lig = False; s.g = 'macetas'; s.planta((.55, -.35, .12), .55, '#5a7a48', '#8a5a44', 12, 5); s.planta((-2.75, -.40, .12), .6, '#4f7044', '#7a5a4c', 12, 7); s.g = 'base'; s.caja((2.42, -.09, 1.75), (.30, .05, .30), '#e9e2cf', .02, GLOSS)
    s.sol('dia', (-7, -9, 9), 3.0, '#ffe8c8', 4); s.cielo('dia', .78, '#c4d4e6'); s.sol('noche', (6, -9, 9), .34, '#93acf0', 6); s.cielo('noche', .10, '#40589c')
    for x in (-3.5, 3.55): s.punto('noche', (x, -1.55, 3.0), .14, 105, '#ffbe78')
    for x, y in ((1.55, .8), (-4.8, 1.0), (4.95, .9)): s.punto('noche', (x, y, 1.9), .08, 9, '#ffc890'); s.punto('dia', (x, y, 1.9), .08, 4, '#ffd0a0')
    s.punto('noche', (0, -6.2, 3.4), .2, 40, '#ffbe78'); s.emi = {'dia': .06, 'noche': .7}; return s

def cuarto(s, x0, x1, y0, y1, H, P, Z, M, back=(), izq=(), der=(), piso='#7a5138', techo='#d9cdb8', vigas=True, zoc=.95, frente=True):
    """Cuarto con piso de tablas, zócalo de madera, vigas en el techo y huecos por pared (a0, a1, z0, z1)."""
    w, d = x1 - x0, y1 - y0; s.panel((x0, y0, 0), (w, 0, 0), (0, d, 0), piso, WOOD); s.panel((x0, y1, H), (w, 0, 0), (0, -d, 0), techo, PLAIN, d=.2)
    def muro(o, u, hs, n):
        s.pared(o, u, H, P, hs); o, u = np.array(o, float), np.array(u, float); L = np.linalg.norm(u); t = u / L; n = np.array(n, float); xs = [0.] + sorted(v for h in hs if h[2] < zoc for v in (h[0] - .09, h[1] + .09)) + [L]
        for a, b in zip(xs[::2], xs[1::2]):
            if b - a < .05: continue
            c = o + t * (a + b) / 2 + n * .012; sz = lambda e, h: (b - a, e, h) if abs(t[0]) > .5 else (e, b - a, h); s.caja(c + [0, 0, zoc / 2], sz(.025, zoc), Z, .006, WOOD); s.caja(c + n * .015 + [0, 0, zoc], sz(.055, .06), M, .014, WOOD); s.caja(c + n * .008 + [0, 0, .07], sz(.04, .14), M, .010, WOOD)
            for i in range(int((b - a) / .42)): q = o + t * (a + .21 + i * .42) + n * .026; s.caja(q + [0, 0, zoc / 2 + .04], (.025, .02, zoc - .2) if abs(t[0]) > .5 else (.02, .025, zoc - .2), M, .005, WOOD, d=.3)
    muro((x0, y1, 0), (w, 0, 0), list(back), (0, -1, 0)); muro((x1, y1, 0), (0, -d, 0), list(der), (-1, 0, 0)); muro((x0, y0, 0), (0, d, 0), list(izq), (1, 0, 0))
    if vigas: [s.caja((x0 + w / 2, y0 + (i + .5) * d / 4, H - .09), (w, .16, .18), VIGA2, .02, WOOD, d=.25) for i in range(4)]
    if frente: g = s.g; s.g = 'frente'; muro((x1, y0, 0), (-w, 0, 0), [], (0, 1, 0)); s.g = g

def silla(s, x, y, giro=0, c='#8a5a38', m='#6a4228'):
    n0 = len(s.parts); s.caja((0, 0, .47), (.46, .46, .05), c, .015, WOOD); [s.caja((a * .19, b * .19, .22), (.05, .05, .45), m, .01, WOOD) for a in (-1, 1) for b in (-1, 1)]; [s.caja((a * .19, .20, .76), (.05, .05, .62), m, .01, WOOD) for a in (-1, 1)]; [s.caja((0, .20, z), (.40, .03, .09), c, .01, WOOD) for z in (.72, .90, 1.03)]; mover(s, n0, giro, (x, y, 0))

def plato(s, x, y, z=.79, comida=True, sem=1, c='#efe8da'):
    s.torno((x, y, z), [(0, 0), (.08, 0), (.12, .012), (.15, .024), (.145, .028), (.11, .018), (0, .012)], c, GLOSS, 26, sub=2); r = random.Random(sem)
    if comida: s.esf((x - .03, y + .02, z + .03), (.05, .045, .03), '#b8743a', PLAIN, 12); s.esf((x + .045, y - .01, z + .028), (.035, .035, .024), '#7a9a48', LEAF, 10); s.esf((x + .01, y - .05, z + .028), (.03, .03, .022), '#d9a24a', PLAIN, 10)

def lampara_techo(s, x, y, H, z, c='#c9803a', em=2.2):
    s.tubo([(x, y, H), (x, y, (H + z) / 2), (x, y, z + .2)], .010, '#1c1a1a'); s.torno((x, y, z), [(.27, 0), (.24, .05), (.12, .17), (.05, .21)], c, METAL, 26, sub=2); s.esf((x, y, z + .02), (.07, .07, .06), '#ffdca0', EMIT, 14, emit=em)

def casa9():
    s = Set('casa9'); s.D = .085; P, Z, M = '#a8b0a0', '#5f7068', '#d9ccb0'
    cuarto(s, -3.3, 3.3, -2.7, 2.7, 2.85, P, Z, M, back=[(1.02, 2.82, .95, 2.25), (4.55, 5.75, 0, 2.30)], der=[(1.9, 3.0, 0, 2.25)], piso='#74503a')
    # ventana con cortinas (three las cierra: grupos cortI y cortD) y puerta de la calle, bisagra a la derecha
    for x in (-2.28, -1.68, -1.08, -.48): s.caja((x, 2.70, 1.60), (.06, .16, 1.32), M, .012, WOOD)
    for z in (.95, 1.72, 2.25): s.caja((-1.38, 2.70, z), (1.86, .17, .06), M, .012, WOOD)
    s.caja((-1.38, 2.58, .92), (2.0, .22, .05), M, .012, WOOD); s.tubo([(-2.55, 2.55, 2.42), (-1.38, 2.55, 2.43), (-.22, 2.55, 2.42)], .018, '#8a6a3a', METAL)
    s.g = 'cortI'; cortina(s, -2.42, 7, 2.55, .82, 1.60, '#a8483a'); s.g = 'cortD'; cortina(s, -.34, 7, 2.55, .82, 1.60, '#a8483a', -1); s.g = 'base'
    puerta(s, 1.85, 2.7, 1.18, 2.26, '#7a3a32', '#8a463c', M); s.g = 'base'
    # aparador con vajilla a la izquierda, chimenea de hierro y cuadros
    s.caja((-3.02, .75, .45), (.50, 1.5, .88), '#6a4632', .02, WOOD); s.caja((-3.02, .75, .91), (.56, 1.58, .05), '#7d553c', .015, WOOD); [s.caja((-2.76, .75 + a * .36, .46), (.02, .66, .66), '#7d553c', .012, WOOD) for a in (-1, 1)]; [s.esf((-2.74, .75 + a * .08, .5), .022, '#c9a45a', METAL, 8) for a in (-1, 1)]
    for z in (1.40, 1.80): s.caja((-3.16, .75, z), (.24, 1.5, .04), '#7d553c', .01, WOOD); [s.torno((-3.17, .20 + i * .27, z + .16), [(0, -.01), (.10, 0), (.125, .015)], '#efe8da' if i % 2 else '#8fb0b4', GLOSS, 22, (0, 80, 0), sub=2) for i in range(5)]
    s.torno((-3.02, 1.22, .94), [(0, 0), (.08, 0), (.10, .08), (.035, .20), (.02, .24)], '#5f7068', GLOSS); s.torno((-3.02, 1.22, 1.19), [(.17, 0), (.14, .12), (.09, .22)], '#ffcf8a', EMIT, emit=1.7); s.torno((-3.0, .45, .94), [(0, 0), (.07, 0), (.11, .06), (.10, .14), (.07, .16)], '#a8483a', GLOSS)
    for y, z, w, h in ((-.62, 1.72, .42, .52), (-1.18, 1.62, .34, .42)): s.marco((-3.275, y, z), w, h, '#8a6a3a', 'x', '#d9ccb0')
    s.marco((.45, 2.665, 1.72), .52, .42, '#8a6a3a', 'y', '#d9ccb0'); s.caja((.42, 2.60, 1.18), (.62, .07, .10), '#7d553c', .015, WOOD); [s.cil((.22 + i * .2, 2.54, 1.14), .014, .08, '#c9a45a', METAL, 8, (70, 0, 0)) for i in range(3)]
    s.g = 'abrigos'; [s.cojin((.22 + i * .2, 2.50, .92), (.18, .16, .52), c, (0, 0, 8 * (i - 1)), p=3) for i, c in enumerate(('#4a5a6a', '#8a6a4a', '#7a4a5a'))]; s.g = 'base'
    # paso a los cuartos (pared derecha)
    for y in (.80, -.30): s.caja((3.30, y, 1.14), (.16, .09, 2.28), M, .015, WOOD)
    s.caja((3.30, .25, 2.30), (.16, 1.28, .10), M, .015, WOOD); s.panel((3.32, .80, 0), (2.2, 0, 0), (0, -1.10, 0), '#74503a', WOOD) if False else s.panel((3.32, -.30, 0), (2.2, 0, 0), (0, 1.10, 0), '#74503a', WOOD); s.panel((5.5, .80, 0), (0, -1.10, 0), (0, 0, 2.5), P, WALL, d=.2); s.panel((3.32, .80, 0), (2.2, 0, 0), (0, 0, 2.5), P, WALL, d=.2); s.panel((5.5, -.30, 0), (-2.2, 0, 0), (0, 0, 2.5), P, WALL, d=.2); s.panel((3.32, .80, 2.5), (2.2, 0, 0), (0, -1.1, 0), P, PLAIN, d=.3)
    s.caja((5.44, .25, 1.05), (.06, .86, 2.1), '#6a4632', .015, WOOD); s.caja((5.40, .25, .02), (.02, .8, .03), '#ffcf8a', .005, EMIT, emit=4)
    # alfombra, mesa y sillas (la vajilla la pone three)
    s.caja((-.75, -.30, .008), (3.3, 2.5, .014), '#7a4038', .004, CLOTH); s.caja((-.75, -.30, .016), (3.0, 2.2, .006), '#a8745a', .002, CLOTH); s.caja((-.75, -.30, .021), (2.7, 1.9, .004), '#7a4038', .001, CLOTH)
    s.g = 'mesa'; s.caja((-.75, -.30, .755), (1.70, 1.0, .06), '#8a5a38', .02, WOOD); s.caja((-.75, -.30, .67), (1.50, .82, .10), '#6a4228', .01, WOOD); [s.caja((-.75 + a * .74, -.30 + b * .40, .33), (.09, .09, .66), '#6a4228', .015, WOOD) for a in (-1, 1) for b in (-1, 1)]
    s.g = 'sillas'; silla(s, -1.18, .48, 0); silla(s, -.32, .48, 0); s.g = 'sillasF'; silla(s, -1.18, -1.08, 180); silla(s, -.32, -1.08, 180); s.g = 'lampara'; lampara_techo(s, -.75, -.30, 2.85, 1.98, '#5f7068'); s.g = 'base'
    # la calle del otro lado
    s.g = 'afuera'; s.panel((-9, 2.9, -.05), (18, 0, 0), (0, 9, 0), '#6f6a65', PLAIN, d=.6); s.lig = True; casa(s, 5.6, '#b9c0b4', 46, (-3.4, 9.6, 0), 0, 2, 1.0, None, '#5a2f34', fino=.5); casa(s, 5.6, '#c9a58a', 47, (2.6, 9.6, 0), 0, 1, -1.0, None, '#4a5a48', fino=.5, hastial=True); farola(s, -.6, 7.4); s.lig = False; s.g = 'base'
    s.area('dia', (-1.38, 3.2, 1.7), (-.8, 0, .5), 1.7, 1.3, 170, '#e8eef4'); s.sol('dia', (-3.5, 9, 6), 2.6, '#ffe6c4', 3); s.area('dia', (0, -.3, 2.6), (0, -.3, 0), 3.6, 3, 70, '#f4ead8'); s.cielo('dia', .30, '#c4d4e6')
    s.punto('noche', (-.75, -.30, 1.88), .09, 92, '#ffc080'); s.punto('noche', (-2.96, 1.18, 1.32), .10, 30, '#ffb870'); s.area('noche', (0, -.3, 2.6), (0, -.3, 0), 3.6, 3, 24, '#ffdcb0'); s.area('noche', (-1.38, 3.1, 1.7), (-1, 0, .5), 1.7, 1.3, 24, '#6f8fe8'); s.punto('noche', (4.6, .25, 2.1), .10, 16, '#ffb870'); s.punto('noche', (-.6, 7.1, 3.0), .14, 190, '#ffbe78'); s.cielo('noche', .06, '#40589c')
    s.emi = {'dia': .35, 'noche': 1.0}; return s

def cama(s, x, y, c, c2='#efe6d6', w=.98, l=2.0, m='#6a4632', giro=0, alto=.0, arrug=0):   # cabecera hacia +y; colchón a .58
    n0 = len(s.parts); s.caja((0, 0, .30 + alto), (w, l, .16), m, .02, WOOD); [s.caja((a * (w / 2 - .05), b * (l / 2 - .05), .14 + alto / 2), (.08, .08, .30 + alto), m, .012, WOOD) for a in (-1, 1) for b in (-1, 1)]; s.cojin((0, 0, .46 + alto), (w - .02, l - .04, .24), '#d8cfbe', p=6); s.cojin((0, -.24, .55 + alto), (w + .06, l - .46, .17), c, p=5); s.cojin((0, l / 2 - .56, .635 + alto), (w + .05, .22, .06), c2, p=4); s.cojin((0, l / 2 - .28, .655 + alto), (w * .74, .40, .17), '#f0eadd', (6, 0, arrug * 9)); s.caja((0, l / 2 + .02, .72 + alto), (w + .04, .07, .92), m, .03, WOOD); s.caja((0, -l / 2 - .02, .48 + alto), (w + .04, .06, .46), m, .03, WOOD); mover(s, n0, giro, (x, y, 0))

def camas():
    s = Set('camas'); s.D = .08; P, Z, M = '#b0a48c', '#6a7a80', '#dccfb4'
    cuarto(s, -3.0, 3.0, -2.6, 2.3, 2.75, P, Z, M, back=[(2.30, 3.70, 1.25, 2.35)], izq=[(.5, 1.6, 0, 2.25)], piso='#74503a')
    for x in (-.68, 0, .68): s.caja((x, 2.30, 1.80), (.06, .15, 1.12), M, .012, WOOD)
    for z in (1.25, 1.80, 2.35): s.caja((0, 2.30, z), (1.44, .16, .06), M, .012, WOOD)
    s.caja((0, 2.20, 1.22), (1.6, .20, .05), M, .012, WOOD); cortina(s, -.92, 4, 2.18, 1.05, 1.42, '#6f8a94'); cortina(s, .72, 4, 2.18, 1.05, 1.42, '#6f8a94'); s.tubo([(-1.05, 2.18, 2.50), (0, 2.18, 2.51), (1.05, 2.18, 2.50)], .016, '#8a6a3a', METAL)
    s.g = 'cama1'; cama(s, -2.25, 1.12, '#8a4a52'); s.g = 'cama2'; cama(s, -.78, 1.12, '#8a6a9a'); s.g = 'cama3'; cama(s, .72, 1.12, '#4f6f8a'); s.g = 'cama4'; cama(s, 2.20, 1.12, '#6f9a8a', arrug=0)
    s.g = 'peluche'; x, y, z = 2.34, 1.42, .74; B = '#a8744a'; s.esf((x, y, z + .10), (.095, .08, .11), B, CLOTH, 16); s.esf((x, y - .02, z + .27), (.085, .08, .08), B, CLOTH, 16); [s.esf((x + a * .07, y - .01, z + .345), .033, B, CLOTH, 10) for a in (-1, 1)]; [s.esf((x + a * .10, y - .05, z + .13), (.035, .06, .035), B, CLOTH, 10) for a in (-1, 1)]; [s.esf((x + a * .065, y - .10, z + .03), (.045, .07, .045), B, CLOTH, 10) for a in (-1, 1)]; s.esf((x, y - .09, z + .25), (.035, .025, .028), '#d9b78a', CLOTH, 10); [s.esf((x + a * .032, y - .085, z + .295), .011, '#15131a', GLOSS, 8) for a in (-1, 1)]; s.g = 'base'
    for x in (-1.52, 1.46): s.caja((x, 1.88, .30), (.40, .40, .58), '#6a4632', .02, WOOD); s.caja((x, 1.67, .34), (.30, .02, .20), '#7d553c', .01, WOOD); s.esf((x, 1.65, .34), .018, '#c9a45a', METAL, 8)
    s.torno((-1.52, 1.90, .60), [(0, 0), (.07, 0), (.09, .07), (.03, .18), (.02, .22)], '#5f7068', GLOSS); s.torno((-1.52, 1.90, .83), [(.15, 0), (.12, .10), (.08, .20)], '#ffcf8a', EMIT, emit=1.8); s.torno((1.46, 1.88, .60), [(.035, 0), (.04, .12)], '#cfe0e6', GLOSS, 14, sub=1)
    for x in (-2.0, -1.0, 1.1, 2.05): s.caja((x, 2.27, 1.62), (.30, .02, .38), '#8a6a3a', .008, WOOD); s.caja((x, 2.255, 1.62), (.23, .01, .31), '#d9ccb0', .003)
    # ropero a la derecha, alfombra y puerta de la izquierda
    s.caja((2.70, -1.30, 1.05), (.58, 1.4, 2.1), '#6a4632', .025, WOOD); [s.caja((2.40, -1.30 + a * .34, 1.08), (.02, .62, 1.84), '#7d553c', .014, WOOD) for a in (-1, 1)]; [s.esf((2.37, -1.30 + a * .06, 1.05), .025, '#c9a45a', METAL, 8) for a in (-1, 1)]
    s.cil((0, -.95, 0), 1.25, .014, '#6f8a94', CLOTH, 48, b=.005); s.cil((0, -.95, .012), 1.02, .008, '#cfc0a0', CLOTH, 48, b=.003); s.cil((0, -.95, .018), .85, .006, '#6f8a94', CLOTH, 48, b=.002)
    for y in (-2.1, -1.0): s.caja((-3.0, y, 1.14), (.16, .09, 2.28), M, .015, WOOD)
    s.caja((-3.0, -1.55, 2.30), (.16, 1.28, .10), M, .015, WOOD); s.g = 'puerta'; s.caja((-3.0, -1.55, 1.12), (.06, 1.06, 2.22), '#6f7f74', .015, WOOD); [s.caja((-2.965, -1.55, z), (.02, .72, h), '#7d8d82', .012, WOOD) for z, h in ((.62, .75), (1.62, .85))]; s.esf((-2.93, -1.96, 1.05), .04, '#c9a45a', METAL, 10); s.g = 'base'; s.panel((-4.2, -2.1, 0), (1.2, 0, 0), (0, 1.1, 0), '#74503a', WOOD); s.panel((-4.2, -2.1, 0), (0, 1.1, 0), (0, 0, 2.5), P, WALL, d=.2)
    s.area('dia', (0, 2.9, 1.9), (0, 0, .5), 1.3, 1.0, 190, '#e8eef4'); s.sol('dia', (1.5, 9, 7), 2.6, '#ffe6c4', 3); s.area('dia', (0, -.4, 2.5), (0, -.4, 0), 3.6, 3, 74, '#f4ead8'); s.cielo('dia', .30, '#c4d4e6')
    s.punto('noche', (-1.52, 1.82, .96), .09, 58, '#ffb870'); s.area('noche', (0, 2.8, 1.9), (0, 0, .5), 1.3, 1.0, 80, '#7f9cf0'); s.area('noche', (0, -.4, 2.5), (0, -.4, 0), 3.0, 2.4, 24, '#c8c4e0'); s.punto('noche', (-3.7, -1.5, 2.0), .10, 14, '#ffc080'); s.cielo('noche', .035, '#40589c')
    s.emi = {'dia': .3, 'noche': 1.0}; return s

def seis():
    s = Set('seis'); s.D = .08; P, Z, M = '#8f8a78', '#5a5348', '#a89c84'; r = random.Random(6)
    cuarto(s, -3.0, 3.0, -2.6, 2.6, 2.75, P, Z, M, back=[(.95, 2.35, .95, 2.25)], piso='#6a5444', techo='#a89f8c')
    for x in (-2.05, -1.35, -.65): s.caja((x, 2.60, 1.60), (.06, .16, 1.32), M, .012, WOOD)
    for z in (.95, 1.60, 2.25): s.caja((-1.35, 2.60, z), (1.46, .17, .06), M, .012, WOOD)
    cortina(s, -2.28, 4, 2.48, .75, 1.66, '#8a8478'); cortina(s, -.62, 4, 2.48, .75, 1.66, '#8a8478'); s.tubo([(-2.4, 2.48, 2.42), (-1.35, 2.48, 2.43), (-.35, 2.48, 2.42)], .016, '#6a5a3a', METAL)
    s.caja((0, -.25, .755), (2.7, 1.08, .06), '#7a5a42', .02, WOOD); s.caja((0, -.25, .795), (2.5, .62, .008), '#cfc6b0', .003, CLOTH); [s.caja((a * 1.22, -.25 + b * .42, .36), (.10, .10, .72), '#5f4634', .015, WOOD) for a in (-1, 1) for b in (-1, 1)]
    for i, x in enumerate((-.85, 0, .85)):
        silla(s, x, .55, r.uniform(-6, 6), '#7a5a42', '#5f4634'); s.g = 'sillasF'; silla(s, x, -1.05 - (.25 if i == 2 else 0), 180 + (34 if i == 2 else r.uniform(-6, 6)), '#7a5a42', '#5f4634'); s.g = 'base'
        for sg in (-1, 1): y = -.25 + sg * .33; plato(s, x, y, .80, True, i + sg, '#d8d0be'); s.torno((x + .24, y + .08 * sg, .80), [(.032, 0), (.038, .11)], '#b8c4c4', GLOSS, 14, sub=1); [s.caja((x + dx, y, .803), (.014, .17, .006), '#9a9a94', .002, METAL) for dx in (-.20, .19)]
    s.torno((-.42, -.25, .80), [(0, 0), (.14, 0), (.17, .05), (.17, .14), (.15, .15), (.14, .05), (0, .04)], '#5f6a72', METAL, 26); s.torno((.44, -.25, .80), [(.06, 0), (.02, .02), (.02, .10), (.035, .12)], '#a8843a', METAL, 14); s.cil((.44, -.25, .92), .022, .10, '#e9e0cc', PLAIN, 10)
    # seis abrigos y seis pares de botas, de mayor a menor
    s.caja((1.55, 2.54, 1.62), (2.1, .07, .12), '#5f4634', .015, WOOD)
    for i, (h, c) in enumerate(((.92, '#4a4a52'), (.84, '#7a5a5a'), (.66, '#5a6a72'), (.58, '#8a6a4a'), (.46, '#5a7060'), (.36, '#8a5a62'))): x = .68 + i * .35; s.cil((x, 2.48, 1.58), .014, .09, '#a8843a', METAL, 8, (70, 0, 0)); s.cojin((x, 2.42, 1.56 - h / 2), (.27 - i * .015, .17, h), c, (0, 0, r.uniform(-6, 6)), p=3); k = 1 - i * .11; [(s.caja((x + a * .065, 2.36, .10 * k), (.10 * k, .13 * k, .20 * k), '#3a2f2a', .02, PLAIN), s.caja((x + a * .065, 2.30, .045 * k), (.10 * k, .25 * k, .09 * k), '#3a2f2a', .02, PLAIN)) for a in (-1, 1)]
    s.caja((-2.72, .2, .45), (.50, 1.3, .88), '#5f4634', .02, WOOD); [s.caja((-2.46, .2 + a * .31, .46), (.02, .56, .66), '#6f543f', .012, WOOD) for a in (-1, 1)]; s.torno((-2.72, -.10, .90), [(0, 0), (.07, 0), (.10, .10), (.06, .20), (.07, .23)], '#7f8a84', GLOSS); [s.hoja((-2.72, -.10, 1.12), (math.cos(a), math.sin(a), .9), .26, .02, '#6a5a3a', .9) for a in (0, 1.3, 2.5, 3.8, 5.0)]
    for y, z, w, h in ((.55, 1.80, .50, .62), (-.35, 1.72, .38, .48)): s.marco((-2.975, y, z), w, h, '#6a5a3a', 'x', '#a89c84')
    s.torno((2.6, -.9, 1.7), [(0, 0)], '#000') if False else None; lampara_techo(s, 0, -.25, 2.75, 1.95, '#5a5348', 0)
    # telarañas en las esquinas
    for cx, cy, sx, sy in ((-2.98, 2.58, 1, -1), (2.98, 2.58, -1, -1)):
        for k in range(5): t = .16 + k * .11; s.tubo([(cx + sx * t, cy, 2.74), (cx + sx * t * .45, cy + sy * t * .45, 2.74 - t * .55), (cx, cy, 2.74 - t)], .0035, '#d9d6cc', PLAIN, 4)
        [s.tubo([(cx, cy, 2.74), (cx + sx * a * .35, cy + sy * .05, 2.74 - b * .35), (cx + sx * a * .70, cy + sy * .02, 2.74 - b * .70)], .0035, '#d9d6cc', PLAIN, 4) for a, b in ((1, 0), (.8, .35), (.5, .62), (.2, .9))]
    s.sol('dia', (-3.6, 8.5, 5.2), 7.5, '#ffe2b0', 1.5); s.area('dia', (-1.35, 3.2, 1.7), (0, 0, .6), 1.4, 1.3, 230, '#e6ecf0'); s.area('dia', (0, -.6, 2.6), (0, -.6, 0), 3.4, 3, 120, '#d8dce4'); s.cielo('dia', .30, '#b8c4d4')
    s.area('noche', (-1.35, 3.1, 1.7), (0, 0, .6), 1.4, 1.3, 60, '#7f9cf0'); s.cielo('noche', .03, '#40589c'); s.emi = {'dia': 0, 'noche': 0}; return s

def huesped():
    s = Set('huesped'); s.D = .08; P, Z, M = '#7a2f3a', '#5a2430', '#c9a45a'
    cuarto(s, -3.0, 3.0, -2.8, 2.5, 2.95, P, Z, M, back=[(4.15, 5.55, .85, 2.45)], piso='#5f3a28', techo='#e0d2b4', vigas=False)
    for x in (1.15, 1.85, 2.55): s.caja((x, 2.50, 1.65), (.06, .16, 1.62), M, .012, METAL)
    for z in (.85, 1.80, 2.45): s.caja((1.85, 2.50, z), (1.46, .17, .06), M, .012, METAL)
    cortina(s, .92, 5, 2.36, .06, 2.62, '#2f4a4a'); cortina(s, 2.52, 5, 2.36, .06, 2.62, '#2f4a4a'); s.tubo([(.8, 2.36, 2.70), (1.85, 2.36, 2.72), (2.9, 2.36, 2.70)], .022, M, METAL)
    # cama alta y grande; debajo se ve el piso
    x, y = -.85, 1.12; W = 2.0; D = '#4a2c20'; [s.cil((x + a * .92, y + b * 1.0, 0), .055, .52, D, WOOD, 14) for a in (-1, 1) for b in (-1, 1)]; s.caja((x, y, .58), (W, 2.16, .14), D, .025, WOOD); s.cojin((x, y, .78), (W - .04, 2.10, .30), '#efe6d6', p=6); s.cojin((x, y - .26, .90), (W + .10, 1.60, .20), '#c9a45a', p=5); s.cojin((x, y - .80, .93), (W + .12, .52, .20), '#7a2f3a', p=5); [s.cojin((x + a * .47, y + .74, 1.03), (.84, .44, .22), '#f6f0e2', (10, 0, 0)) for a in (-1, 1)]; s.caja((x, y + 1.13, 1.10), (W + .12, .10, 1.30), D, .05, WOOD); s.caja((x, y + 1.07, 1.24), (W - .34, .06, .82), '#5f3a28', .04, WOOD); [s.esf((x + a * 1.04, y + 1.13, 1.80), .075, M, METAL, 14) for a in (-1, 1)]
    for a in (-1.32, 1.32): s.caja((x + a, 2.16, .34), (.48, .46, .62), D, .02, WOOD); s.caja((x + a, 1.92, .42), (.36, .02, .22), '#5f3a28', .01, WOOD); s.torno((x + a, 2.18, .66), [(0, 0), (.08, 0), (.10, .08), (.03, .20), (.02, .26)], M, METAL); s.torno((x + a, 2.18, .93), [(.18, 0), (.15, .12), (.10, .24)], '#ffd59a', EMIT, emit=1.8)
    s.caja((-.6, -.55, .008), (3.6, 2.6, .016), '#2f4a4a', .005, CLOTH); s.caja((-.6, -.55, .018), (3.3, 2.3, .006), '#c9a45a', .002, CLOTH); s.caja((-.6, -.55, .023), (3.05, 2.05, .004), '#2f4a4a', .001, CLOTH)
    # mesa con comida caliente y sillón
    mx, my = 1.75, .35; s.cil((mx, my, .70), .52, .05, '#5f3a28', WOOD, 40, b=.015); s.cil((mx, my, .04), .05, .68, D, WOOD, 14); s.cil((mx, my, 0), .26, .05, D, WOOD, 26); s.torno((mx - .12, my, .755), [(0, 0), (.16, 0), (.23, .02), (.22, .028), (0, .014)], '#f6f0e2', GLOSS, 28); s.esf((mx - .13, my + .01, .81), (.12, .09, .06), '#b8702f', GLOSS, 18, ruido=.05); [s.esf((mx - .02 + .05 * math.cos(q), my - .09 + .03 * math.sin(q), .785), .028, '#e0b04a', PLAIN, 10) for q in range(5)]; s.torno((mx + .24, my + .12, .755), [(.045, 0), (.01, .02), (.012, .10), (.05, .15), (.045, .22)], '#d8c8d0', GLOSS, 18); s.cojin((mx + .18, my - .20, .79), (.18, .11, .09), '#d9a24a', p=2.6, mat=PLAIN)
    s.cojin((2.35, -.75, .28), (.92, .92, .44), '#2f4a4a'); s.cojin((2.70, -.75, .72), (.28, .92, .86), '#2f4a4a'); [s.cojin((2.35, -.75 + b * .44, .50), (.90, .20, .56), '#2f4a4a') for b in (-1, 1)]
    s.marco((-2.975, .5, 1.95), 1.15, .85, M, 'x', '#c9b88a', .05); s.marco((-2.975, -1.1, 1.9), .72, .92, M, 'x', '#c9b88a', .05)
    for i in range(14): [s.caja((-2.9 + i * .43, 2.485, 1.35 + j * .42), (.07, .008, .07), '#8f3f4a', .002, PLAIN, (0, 45, 0), d=.5) for j in range(4) if -2.9 + i * .43 < .85]
    s.area('dia', (1.85, 3.0, 1.8), (.4, 0, .5), 1.4, 1.6, 160, '#eef0f2'); s.area('dia', (0, -.4, 2.8), (0, -.4, 0), 3.6, 3, 80, '#ffeacc'); s.cielo('dia', .26, '#d4d8e4'); [s.punto('dia', (x + a, 2.05, 1.10), .10, 14, '#ffc080') for a in (-1.32, 1.32)]
    [s.punto('noche', (x + a, 2.05, 1.10), .10, 52, '#ffb870') for a in (-1.32, 1.32)]; s.area('noche', (1.85, 2.95, 1.8), (.4, 0, .5), 1.4, 1.6, 34, '#7f9cf0'); s.area('noche', (0, -.4, 2.8), (0, -.4, 0), 3.0, 2.4, 52, '#ffdcb0'); s.cielo('noche', .03, '#40589c'); s.emi = {'dia': .5, 'noche': 1.0}; return s

def anselmo():
    s = Set('anselmo'); s.D = .08; P, Z, M = '#8c9490', '#5f6a68', '#b8ab90'; r = random.Random(9)
    cuarto(s, -2.8, 2.8, -2.6, 2.3, 2.70, P, Z, M, back=[(3.55, 4.75, 1.0, 2.25)], der=[(3.2, 4.25, 0, 2.2)], piso='#66503f', techo='#b8ae98')
    for x in (.78, 1.35, 1.92): s.caja((x, 2.30, 1.62), (.06, .15, 1.28), M, .012, WOOD)
    for z in (1.0, 1.65, 2.25): s.caja((1.35, 2.30, z), (1.24, .16, .06), M, .012, WOOD)
    cortina(s, .58, 3, 2.18, .85, 1.52, '#7a7468'); cortina(s, 1.94, 3, 2.18, .85, 1.52, '#7a7468')
    # cama contra la pared izquierda (cabecera al fondo)
    x, y = -1.35, 1.0; s.caja((x, y, .34), (1.25, 2.1, .18), '#5a4030', .02, WOOD); [s.caja((x + a * .57, y + b * .98, .16), (.10, .10, .32), '#5a4030', .015, WOOD) for a in (-1, 1) for b in (-1, 1)]; s.cojin((x, y, .52), (1.22, 2.05, .26), '#cfc6b4', p=6); s.caja((x, y + 1.08, .84), (1.32, .08, 1.15), '#5a4030', .03, WOOD); s.cojin((x, y + .72, .74), (.92, .44, .24), '#e6dfce', (12, 0, 0)); s.g = 'cobija'; s.cojin((x, y - .30, .66), (1.32, 1.52, .22), '#6f5a72', p=5); [s.caja((x - .5 + i * .25, y - .30, .772), (.07, 1.4, .006), '#8a7488', .002, CLOTH) for i in range(5)]; s.g = 'base'
    # mesita con lámpara de aceite, frascos y vaso
    s.caja((-.42, 1.86, .32), (.44, .44, .62), '#5a4030', .02, WOOD); s.caja((-.42, 1.63, .40), (.32, .02, .20), '#6f543f', .01, WOOD); s.torno((-.48, 1.90, .64), [(.08, 0), (.10, .03), (.07, .10), (.03, .13)], '#a8843a', METAL, 20); s.torno((-.48, 1.90, .77), [(.035, 0), (.065, .08), (.045, .20), (.03, .26)], '#ffdca0', EMIT, 16, emit=2.2); [s.torno((-.32 + i * .07, 1.76 + .05 * (i % 2), .64), [(.026, 0), (.028, .07), (.015, .09), (.017, .11)], c, GLOSS, 12, sub=1) for i, c in enumerate(('#8a5a3a', '#5f7a5a', '#8a5a3a'))]
    # reloj de pared con péndulo (las agujas y el péndulo son de three)
    s.caja((.22, 2.24, 1.78), (.36, .14, .86), '#5a4030', .03, WOOD); s.caja((.22, 2.17, 2.24), (.42, .18, .07), '#6f543f', .02, WOOD); s.cil((.22, 2.165, 1.98), .135, .012, '#efe6d0', GLOSS, 30, (90, 0, 0)); s.caja((.22, 2.165, 1.60), (.24, .012, .34), '#2a211c', .01, GLOSS)
    # escritorio del secretario: papeles, libros, sillas y cajas
    s.caja((2.20, .35, .74), (.86, 1.5, .06), '#6f543f', .02, WOOD); [s.caja((2.20 + a * .36, .35 + b * .66, .36), (.08, .08, .72), '#5a4030', .012, WOOD) for a in (-1, 1) for b in (-1, 1)]
    for i in range(16): s.caja((2.25 + r.uniform(-.12, .12), .05 + r.uniform(-.1, .1) + (.62 if i > 9 else 0), .78 + (i if i <= 9 else i - 10) * .014), (.24, .32, .012), r.choice(('#e6dcc2', '#d8cdb0', '#efe6d0')), .003, PLAIN, (0, 0, r.uniform(-16, 16)))
    for k in range(4):
        for i in range(9): h = r.uniform(.24, .32); s.caja((2.62, -1.0 - .0 + i * .085 - .0, .30 + k * .42 + h / 2), (.20, .07, h), r.choice(('#6a4038', '#3f5a5a', '#7a6a4a', '#4a4a5a', '#8a6a4a')), .008, PLAIN, d=.3)
        s.caja((2.62, -.66, .28 + k * .42), (.28, .92, .03), '#5a4030', .01, WOOD)
    [s.caja((2.62, -.66 + a * .47, .95), (.28, .04, 1.9), '#5a4030', .012, WOOD) for a in (-1, 1)]
    for x_, y_, w, h, z in ((-2.35, -1.35, .62, .40, 0), (-2.35, -1.38, .54, .34, .40), (-1.70, -1.6, .50, .36, 0)): s.caja((x_, y_, z + h / 2), (w, .46, h), '#9a7a54', .015, PLAIN); s.caja((x_, y_, z + h - .03), (w + .03, .49, .06), '#8a6c48', .012, PLAIN); s.caja((x_, y_ + .24, z + h * .5), (w * .4, .008, .10), '#e6dcc2', .002)
    s.g = 'silla'; silla(s, -.15, .35, 70, '#6f543f', '#5a4030'); s.g = 'base'; s.caja((0, -.6, .008), (2.2, 1.5, .014), '#5f6a68', .004, CLOTH); s.caja((0, -.6, .016), (1.95, 1.25, .006), '#8c9490', .002, CLOTH)
    for y_ in (-.90, -1.95): s.caja((2.80, y_, 1.12), (.16, .09, 2.24), M, .015, WOOD)
    s.caja((2.80, -1.42, 2.26), (.16, 1.2, .10), M, .015, WOOD); s.g = 'puerta'; s.caja((2.80, -1.42, 1.10), (.06, 1.02, 2.18), '#5f5248', .015, WOOD); s.g = 'base'; s.panel((2.82, -1.95, 0), (2.0, 0, 0), (0, 1.05, 0), '#66503f', WOOD); s.panel((4.8, -.9, 0), (0, -1.05, 0), (0, 0, 2.5), P, WALL, d=.2); s.panel((2.82, -.9, 0), (2.0, 0, 0), (0, 0, 2.5), P, WALL, d=.2)
    s.area('luna', (1.35, 2.9, 1.9), (-.2, 0, .5), 1.2, 1.2, 74, '#7f9cf0'); s.sol('luna', (3.0, 7.0, 5.0), 1.0, '#8fa8ff', 2); s.area('luna', (0, -.4, 2.5), (0, -.4, 0), 3.0, 2.4, 22, '#8fa4e0'); s.punto('luna', (4.2, -1.4, 2.0), .10, 10, '#ffb870'); s.cielo('luna', .03, '#40589c')
    s.punto('vela', (-.48, 1.80, .95), .08, 58, '#ffa850'); s.area('vela', (1.35, 2.9, 1.9), (-.2, 0, .5), 1.2, 1.2, 40, '#7f9cf0'); s.area('vela', (0, -.4, 2.5), (0, -.4, 0), 3.0, 2.4, 22, '#ffcf9a'); s.cielo('vela', .03, '#40589c'); s.emi = {'luna': 0, 'vela': 1.0}; return s

def letrero():
    s = Set('letrero'); s.D = .14; r = random.Random(12); cam = lambda Y: 1.2 * np.sin(Y * .10) * np.clip((Y - 3) / 10, 0, 1)
    def fz(X, Y): d = np.abs(X - cam(Y)); return .035 * np.sin(X * 1.3) * np.cos(Y * 1.1) - .05 * np.clip(1 - np.abs(d - .85) / .35, 0, 1) + .16 * np.clip((d - 2.4) / 3, 0, 1) + .9 * np.clip((d - 7) / 12, 0, 1) - .012
    def col(X, Y, Z): d = np.abs(X - cam(Y)); k = np.clip((d - 1.75) / .45, 0, 1); G = mezcla('#5f7044', '#7f8450', np.clip(ruido2(X, Y, 1.1) * 1.2 - .1, 0, 1)); T = mezcla('#8a7358', '#a08a6c', np.clip(ruido2(X * 1.6, Y * .7, 1.5), 0, 1)); return T * (1 - k[..., None]) + G * k[..., None]
    terreno(s, fz, -9, 9, -11, 8, .17, col, LEAF); terreno(s, fz, -30, 30, 8, 44, .75, col, LEAF); terreno(s, lambda X, Y: fz(X, Y) - .03, -30, -8.6, -34, 8.3, .9, col, LEAF); terreno(s, lambda X, Y: fz(X, Y) - .03, 8.6, 30, -34, 8.3, .9, col, LEAF); terreno(s, lambda X, Y: fz(X, Y) - .03, -9, 9, -34, -10.6, .7, col, LEAF)
    for i in range(420):
        x, y = r.uniform(-8, 8), r.uniform(-10, 8)
        if abs(x - float(cam(np.array(y)))) < 1.9: continue
        z = float(fz(np.array(x), np.array(y))); [s.hoja((x, y, z), (math.cos(q), math.sin(q), 1.7), r.uniform(.16, .34), .012, r.choice(('#6f7f48', '#7f8a52', '#5f7044')), .35) for q in (r.uniform(0, 6), r.uniform(0, 6))]
    # postes, tabla en blanco (el texto lo pone three por las dos caras), lamparita y piedras
    x0 = 2.75; [s.caja((x0 + a * 1.22, 0, 1.12), (.16, .16, 2.35), '#5a4030', .025, WOOD) for a in (-1, 1)]; s.caja((x0, 0, 1.78), (2.62, .09, 1.05), '#d9ccae', .02, WOOD, d=.06); [s.caja((x0, 0, z), (2.72, .13, .09), '#5a4030', .02, WOOD) for z in (1.24, 2.32)]; [s.caja((x0 + a * 1.33, 0, 1.78), (.09, .13, 1.12), '#5a4030', .02, WOOD) for a in (-1, 1)]
    for sg in (-1, 1): s.panel((x0 - 1.55, sg * .34, 2.42), (3.1, 0, 0) , (0, -sg * .34, .20), '#7d4436', PLAIN, d=.2) if sg < 0 else s.panel((x0 + 1.55, .34, 2.42), (-3.1, 0, 0), (0, -.34, .20), '#7d4436', PLAIN, d=.2)
    for sg in (-1, 1): s.tubo([(x0, 0, 2.60), (x0, sg * .28, 2.72), (x0, sg * .52, 2.62)], .018, '#2b2f38', METAL, 8); s.torno((x0, sg * .52, 2.48), [(.13, 0), (.10, .08), (.03, .14)], '#2b2f38', METAL, 18, sub=1); s.esf((x0, sg * .52, 2.48), .055, '#ffdca0', EMIT, 12, emit=3.0)
    for i in range(14): a = r.uniform(0, 6.28); d = r.uniform(.2, 1.5); s.esf((x0 + d * math.cos(a) * 1.1, .15 + .35 * math.sin(a), .10), (r.uniform(.09, .20), r.uniform(.09, .18), r.uniform(.07, .13)), r.choice(('#8f8b85', '#7f7b76', '#9a958e')), PLAIN, 12, ruido=.12, semilla=i)
    for i in range(7): y = 3.0 + i * 2.1; x = float(cam(np.array(y))) - 2.35; s.caja((x, y, .55), (.12, .12, 1.15), '#6a5040', .02, WOOD, (0, r.uniform(-4, 4), 0), d=.4); i < 6 and [s.tubo([(x, y, z), (float(cam(np.array(y + 2.1))) - 2.35, y + 2.1, z)], .03, '#7a5e4a', WOOD, 6) for z in (.55, .95)]
    # el pueblo a lo lejos, con luces
    s.g = 'pueblo'
    for i in range(34):
        a = -1 + 2 * i / 33; x = a * 17 + r.uniform(-1.2, 1.2); y = 26 + r.uniform(0, 13) + 2 * abs(a); z = 1.0 * max(0, (abs(x) - 7) / 12); w, h, d_ = r.uniform(3.8, 5.4), r.choice((2.9, 5.0, 5.2)), 3.6; c = MUROS[i % 6]; g = r.uniform(-14, 14); n0 = len(s.parts); te = r.choice(TEJAS)
        cub(s, (0, d_ / 2, h / 2), (w, d_, h), c, WALL, d=1.2, caras='xXy'); s.panel((-w / 2 - .3, -.4, h - .1), (w + .6, 0, 0), (0, d_ / 2 + .4, 1.7), te, PLAIN, d=1.2); [s.add(np.array([(q * w / 2, 0, h), (q * w / 2, d_, h), (q * w / 2, d_ / 2, h + 1.6)], float), np.tile([q * 1., 0, 0], (3, 1)), np.zeros((3, 2)), np.array([[0, 1, 2, 2]] if q > 0 else [[1, 0, 2, 2]]), c, WALL) for q in (-1, 1)]; cub(s, (w * .25, d_ * .5, h + 1.5), (.6, .6, 1.4), '#7b5f52', caras='xXyZ')
        for k in range(1 if h < 3 else 2):
            for q in (-.28, .28): on = r.random() < .82; cub(s, (q * w, -.03, 1.6 + k * 2.3), (.95, .04, 1.1), '#ffcf86' if on else '#2c3850', EMIT if on else GLOSS, 1.5 if on else 0, caras='y')
        mover(s, n0, g, (x, y, z))
    s.caja((-.6, 38, 5), (3.0, 3, 10), '#aca08a', .05, PLAIN, d=.7); s.torno((-.6, 38, 10), [(2.2, 0), (1.2, 1.2), (.5, 2.6), (0, 3.8)], '#5f3a34', PLAIN, 4, (0, 0, 45), sub=2); s.cil((-.6, 36.45, 8.4), 1.0, .08, '#ffe2a8', EMIT, 30, (90, 0, 0), emit=1.6)
    s.g = 'bosque'
    for i in range(46): a = r.uniform(0, 1); x = r.uniform(-24, 24); y = -14 - r.uniform(0, 16); (abs(x) > 2.6) and pino(s, x, y, r.uniform(4.5, 8.5), r.choice(('#2f4a38', '#38543c', '#2a4436')), i)
    for i in range(14): sg = (-1, 1)[i % 2]; pino(s, sg * r.uniform(8.5, 20), r.uniform(-8, 22), r.uniform(4, 7.5), r.choice(('#3a5a42', '#44643f')), 80 + i)
    s.g = 'base'; montes(s, 46, 14, '#3f5a48', '#567050')
    s.sol('dia', (-7, -9, 8), 3.4, '#ffeccc', 3); s.cielo('dia', .85, '#c4d8ec'); s.sol('noche', (9, -6, 8), .50, '#8fa8f0', 4); s.cielo('noche', .11, '#3f58a0')
    for sg in (-1, 1): s.punto('noche', (x0, sg * .56, 2.38), .06, 46, '#ffc27a')
    s.punto('noche', (0, 24, 6), 1.5, 900, '#ffbe78'); s.emi = {'dia': .05, 'noche': 1.0}; return s

def vestibulo():
    s = Set('vestibulo'); s.D = .085; P, Z, M = '#6f3a40', '#4a2a2c', '#c9a45a'
    H = 3.3; s.panel((-3.6, -3.2, 0), (7.2, 0, 0), (0, 6.2, 0), '#cfc4b0', TILE); s.panel((-3.6, 3.0, H), (7.2, 0, 0), (0, -6.2, 0), '#e0d2b4', PLAIN, d=.2)
    s.pared((-3.6, 3.0, 0), (7.2, 0, 0), H, P, [(.75, 2.55, 0, H), (4.45, 6.15, 0, 2.95)]); s.pared((3.6, 3.0, 0), (0, -6.2, 0), H, P); s.pared((-3.6, -3.2, 0), (0, 6.2, 0), H, P)
    for a, b in ((-3.6, -2.85), (-1.05, .72), (2.68, 3.6)): s.caja(((a + b) / 2, 2.98, .50), (b - a, .03, 1.0), Z, .006, WOOD); s.caja(((a + b) / 2, 2.96, 1.02), (b - a, .06, .06), M, .015, METAL)
    for sg in (-1, 1): s.caja((sg * 3.58, -.1, .50), (.03, 6.2, 1.0), Z, .006, WOOD); s.caja((sg * 3.56, -.1, 1.02), (.06, 6.2, .06), M, .015, METAL)
    # puerta doble de la calle: la hoja derecha abre (grupo «puerta»), con vidrio arriba
    for x in (.85, 2.55): s.caja((x, 3.0, 1.48), (.12, .20, 2.96), '#3a2420', .02, WOOD)
    s.caja((1.70, 3.0, 2.98), (1.82, .20, .12), '#3a2420', .02, WOOD); s.caja((1.70, 3.0, 2.42), (1.60, .14, .08), '#3a2420', .015, WOOD); s.caja((1.70, 3.02, 2.69), (1.56, .03, .46), '#5f78b0', .005, GLOSS)
    s.g = 'hojaF'; x = 1.30; s.caja((x, 3.0, 1.19), (.78, .08, 2.36), '#5a2f34', .015, WOOD); [s.caja((x, 2.955, z), (.52, .02, h), '#6e3a40', .012, WOOD) for z, h in ((.62, .78), (1.66, .98))]; s.g = 'puerta'; x = 2.10; s.caja((x, 3.0, 1.19), (.78, .08, 2.36), '#5a2f34', .015, WOOD); [s.caja((x, 3.0 + q * .045, z), (.52, .02, h), '#6e3a40', .012, WOOD) for z, h in ((.62, .78), (1.66, .98)) for q in (-1, 1)]; [s.esf((1.79, 3.0 + q * .08, 1.12), .042, '#e9c46a', METAL) for q in (-1, 1)]; s.g = 'base'
    # escalera ancha con alfombra roja, sube hacia el fondo
    N = 15
    for i in range(N): s.caja((-1.95, 1.85 + i * .27, .19 * i + .035), (1.86, .33, .19), '#5a3a2a', .012, WOOD); s.caja((-1.95, 1.84 + i * .27, .19 * i + .136), (1.05, .30, .014), '#9a2f34', .004, CLOTH); s.caja((-1.95, 1.688 + i * .27, .19 * i + .04), (1.05, .012, .18), '#8a282e', .004, CLOTH)
    s.panel((-2.95, 3.0, 0), (0, 4.6, 0), (0, 0, 6.0), '#5a3438'); s.panel((-.95, 7.6, 0), (0, -4.6, 0), (0, 0, 6.0), '#5a3438'); s.panel((-2.95, 7.6, 0), (2.0, 0, 0), (0, 0, 6.0), '#5a3438'); s.panel((-2.95, 5.75, 2.85), (2.0, 0, 0), (0, 1.85, 0), '#5a3a2a', WOOD); s.panel((-2.95, 7.6, 6.0), (2.0, 0, 0), (0, -4.6, 0), '#5a3438', PLAIN, d=.25); s.panel((-.95, 3.0, H), (-2.0, 0, 0), (0, 0, 2.7), '#5a3438')
    s.caja((-1.95, 7.54, 4.0), (1.0, .07, 2.2), '#3a2420', .015, WOOD); s.caja((-1.95, 7.49, 2.92), (.96, .02, .035), '#ffd59a', .006, EMIT, emit=4)
    for sg in (-1, 1): x = -1.95 + sg * 1.0; s.caja((x, 1.72, .62), (.14, .14, 1.24), '#3a2420', .02, WOOD); s.esf((x, 1.72, 1.32), .085, M, METAL); s.tubo([(x, 1.75, 1.10), (x, 3.0, 1.98)], .042, '#3a2420', WOOD); [s.cil((x, 1.98 + i * .27, .12 + i * .19), .020, .92, M, METAL, 8) for i in range(4)]
    # mesa redonda con jarrón, retrato del alcalde (marco vacío), reloj de pie y alfombra
    s.cil((1.35, -.35, 0), 1.45, .012, '#7a2f34', CLOTH, 56, b=.005); s.cil((1.35, -.35, .010), 1.22, .008, '#c9a45a', CLOTH, 56, b=.004); s.cil((1.35, -.35, .015), 1.05, .006, '#7a2f34', CLOTH, 56, b=.003)
    s.marco((-.18, 2.965, 1.95), 1.0, 1.25, M, 'y', '#c9b88a', .07); s.caja((3.28, 1.6, 1.05), (.46, .56, 2.10), '#3a2420', .03, WOOD); s.cil((3.04, 1.6, 1.72), .19, .015, '#efe6d0', GLOSS, 30, (0, -90, 0)); s.caja((3.04, 1.6, .95), (.012, .30, .90), '#1a1412', .01, GLOSS); s.cil((3.03, 1.6, .72), .085, .012, M, METAL, 22, (0, -90, 0))
    s.caja((3.30, -.6, .42), (.42, 1.3, .80), '#3a2420', .02, WOOD); s.caja((3.30, -.6, .84), (.48, 1.38, .05), '#efe6d2', .015, GLOSS); s.torno((3.30, -.95, .87), [(0, 0), (.09, 0), (.11, .10), (.04, .22), (.02, .28)], M, METAL); s.torno((3.30, -.95, 1.16), [(.19, 0), (.16, .13), (.11, .26)], '#ffd59a', EMIT, emit=1.7); s.torno((3.30, -.30, .87), [(0, 0), (.07, 0), (.12, .13), (.07, .26), (.05, .32), (.07, .35)], '#7f98a8', GLOSS)
    lampara_techo(s, 1.35, -.2, H, 2.35, '#c9a45a', 1.6)
    s.g = 'frente'; s.pared((3.6, -3.2, 0), (-7.2, 0, 0), H, P); s.caja((0, -3.18, .50), (7.2, .03, 1.0), Z, .006, WOOD); s.caja((0, -3.16, 1.02), (7.2, .06, .06), M, .015, METAL); s.marco((0, -3.16, 1.95), 1.6, 1.0, M, 'y', '#8a7a5a', .06); s.g = 'base'
    # afuera: escalinata, plaza y casas de enfrente
    s.caja((1.7, 4.0, -.06), (3.6, 1.9, .12), '#8f8776', .02, PLAIN); s.g = 'afuera'; s.panel((-9, 4.9, -.45), (18, 0, 0), (0, 12, 0), '#6f6a65', PLAIN, d=.8); s.lig = True; casa(s, 5.4, '#c9a58a', 71, (.2, 15.5, -.45), 0, 1, .9, None, fino=.6); casa(s, 5.4, '#a9b4bc', 72, (5.8, 15.5, -.45), 0, 2, -.9, None, fino=.6); farola(s, 3.6, 9.5); s.lig = False; s.g = 'base'
    s.punto('noche', (3.24, -.95, 1.32), .10, 30, '#ffb870'); s.area('noche', (1.7, 4.3, 2.1), (1.4, 0, .5), 1.5, 2.2, 46, '#7f9cf0'); s.area('noche', (-1.95, 7.3, 3.2), (-1.95, 3, .8), .9, .14, 30, '#ffcf8a'); s.area('noche', (0, -.4, 3.1), (0, -.4, 0), 3.4, 2.6, 34, '#9fb4f0'); s.punto('noche', (3.6, 9.2, 2.6), .14, 120, '#ffbe78'); s.cielo('noche', .035, '#40589c')
    s.punto('luz', (1.35, -.2, 2.22), .10, 74, '#ffc484'); s.punto('luz', (3.24, -.95, 1.32), .10, 26, '#ffb870'); s.area('luz', (1.7, 4.3, 2.1), (1.4, 0, .5), 1.5, 2.2, 50, '#c8d4f0'); s.area('luz', (0, -.4, 3.1), (0, -.4, 0), 3.4, 2.6, 40, '#ffe4c4'); s.cielo('luz', .06, '#a0b0d8'); s.emi = {'noche': .8, 'luz': 1.2}; return s

SETS = dict(pueblo=pueblo, calle9=calle9, casa9=casa9, camas=camas, seis=seis, huesped=huesped, anselmo=anselmo, letrero=letrero, vestibulo=vestibulo)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')):
        s = SETS[n]()
        if spp == 0: print(n, 'vértices', sum(len(p['V']) for p in s.parts), 'grupos', sorted({p['g'] for p in s.parts}))
        else: s.hornear(spp)
