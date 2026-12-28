"""Escenarios de «Yo lo hago volar»: la cumbre de la torre de vidrio (azotea, fachada, plaza allá abajo y ciudad), la explanada al pie de la torre y el nido (el cuarto de la niña).
Uso: python3 engine/blender/sets_cometa.py <cumbre|explanada|nido|todos> [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: x derecha, y fondo, z arriba. En three: (x, z, -y)."""
import sys, os, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_redondos import Set, PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL
from sets_heroe import cub, edificio, farol, arbol
from sets_creeme import puerta
AZ, ORO, HUESO, NOCHE = '#2a5bd0', '#e6a62c', '#e4ded2', '#22314a'
PAL = ['#8f6a5c', '#7f8f98', '#c08a52', '#6f7f8a', '#96756a', '#5f8f8a', '#b7a2c4']

def bandera(s, x, y, z, w, h, c, d=ORO, eje='y', sg=-1):                  # tela colgada con franja y cometa
    for i in range(6):
        a = i / 6; dx = w / 6; o = .05 * math.sin(i * 1.7)
        s.panel((x - w / 2 + a * w, y + sg * (.04 + o), z - h), (dx, sg * (.05 * math.sin((i + 1) * 1.7) - o), 0), (0, 0, h), c, CLOTH, d=.35)
    s.caja((x, y, z + .03), (w + .16, .10, .08), '#3a4658', .02, METAL); s.cil((x, y + sg * .13, z - h * .42), w * .24, .02, d, PLAIN, 26, (90, 0, 0))

def cumbre():
    s = Set('cumbre'); s.D = .24; H = 46; r = random.Random(17)
    s.g = 'techo'; s.panel((-6, 0, 0), (12, 0, 0), (0, 9, 0), '#c6c1b6', TILE, d=.17)
    s.cil((-1.0, 3.7, 0), 1.95, .010, ORO, METAL, 64); s.cil((-1.0, 3.7, 0), 1.78, .014, '#274684', PLAIN, 64)
    s.caja((0, .16, .09), (12.3, .40, .18), HUESO, .05, PLAIN, d=.16); s.caja((0, .02, -.16), (12.4, .20, .36), '#cfc8ba', .04, PLAIN, d=.2)
    for sg in (-1, 1): s.caja((sg * 6.0, 4.5, .32), (.30, 9.2, .64), HUESO, .05, PLAIN, d=.26); s.caja((sg * 6.0, 4.5, .66), (.40, 9.3, .07), '#f0ebe0', .02, PLAIN, d=.4)
    s.caja((-2.4, 9.0, .32), (7.2, .30, .64), HUESO, .05, PLAIN, d=.26); s.caja((-2.4, 9.0, .66), (7.3, .40, .07), '#f0ebe0', .02, PLAIN, d=.4)
    for i in range(13): s.cil((-5.7 + i * .95, .16, .18), .045, .05, '#ffe2a8', EMIT, 12, emit=1.6)
    for x, y in ((-4.6, 7.4), (-4.6, 5.9)): s.caja((x, y, .52), (1.35, 1.15, .90), '#b9c0c8', .06, METAL, d=.2); s.cil((x, y, .96), .40, .06, '#4a5260', METAL, 26); [s.caja((x + .69, y - .40 + k * .16, .52), (.02, .09, .66), '#78818d', .006, d=.5) for k in range(6)]
    s.torno((-2.6, 8.0, .9), [(0, 0), (.30, .02), (.62, .16), (.82, .42), (.80, .44), (.58, .20), (0, .08)], '#eef0f2', PLAIN, 30, sub=2); s.cil((-2.6, 8.0, 0), .08, .95, '#4a5260', METAL, 14); s.tubo([(-2.6, 8.0, 1.0), (-2.6, 7.95, 1.62)], .02, '#4a5260', METAL, 8); s.esf((-2.6, 7.95, 1.64), .055, '#c9483a', GLOSS, 12)
    # cuerpo alto de la torre, detrás: dos pisos de vidrio; en el segundo está la ventana de la niña
    s.g = 'alto'; X0, X1, Y0, Y1 = 1.4, 6.0, 5.2, 9.0
    for x in (X0, 2.93, 4.46, X1): s.caja((x, Y0, 3.1), (.16, .20, 6.2), HUESO, .02, PLAIN, d=.25)
    for y in (6.47, 7.73, Y1): s.caja((X0, y, 3.1), (.20, .16, 6.2), HUESO, .02, PLAIN, d=.25)
    for z, h in ((.10, .20), (3.06, .36), (6.24, .30)): s.caja(((X0 + X1) / 2, Y0 - .02, z), (X1 - X0 + .26, .26, h), HUESO, .03, PLAIN, d=.22); s.caja((X0 - .02, (Y0 + Y1) / 2, z), (.26, Y1 - Y0 + .2, h), HUESO, .03, PLAIN, d=.22)
    s.caja(((X0 + X1) / 2, (Y0 + Y1) / 2, 6.36), (X1 - X0 + .3, Y1 - Y0 + .3, .12), '#cfc8ba', .03, PLAIN, d=.4); s.panel((X1, Y1, 0), (0, Y0 - Y1, 0), (0, 0, 6.3), HUESO, d=.6)
    s.cil((5.1, 7.8, 6.4), .08, 4.4, '#d8d2c4', METAL, 12); [s.caja((5.1, 7.8, z), (.9 - .1 * k, .05, .05), '#e6e8ec', .015, METAL) for k, z in enumerate((8.2, 9.0, 9.8))]; s.esf((5.1, 7.8, 10.9), .11, '#ff3a2a', EMIT, 14, emit=4.0)
    s.g = 'vidrioalto'
    for i, x in enumerate((X0, 2.93, 4.46)): s.panel((x + .08, Y0 + .02, .20), (1.37, 0, 0), (0, 0, 2.68), '#4f7898', GLOSS, d=.35)
    s.panel((4.54, Y0 + .02, 3.24), (1.38, 0, 0), (0, 0, 2.85), '#4f7898', GLOSS, d=.35)
    for y0 in (5.3, 6.55, 7.81): [s.panel((X0 + .02, y0 + 1.11, z), (0, -1.11, 0), (0, 0, h), '#41688a', GLOSS, d=.4) for z, h in ((.20, 2.68), (3.24, 2.85))]
    s.g = 'cuarto'; s.panel((1.5, 5.24, 3.25), (2.9, 0, 0), (0, 2.4, 0), '#a8744a', WOOD); s.panel((1.5, 7.64, 3.25), (2.9, 0, 0), (0, 0, 2.8), '#e8cfa8', WALL); s.panel((1.5, 5.24, 3.25), (0, 2.4, 0), (0, 0, 2.8), '#e2c49a', WALL); s.panel((4.4, 7.64, 3.25), (0, -2.4, 0), (0, 0, 2.8), '#e2c49a', WALL); s.panel((1.5, 7.64, 6.05), (2.9, 0, 0), (0, -2.4, 0), '#f2e6d2', PLAIN)
    s.caja((3.7, 7.1, 3.55), (1.0, .9, .5), '#7a4fa0', .06, CLOTH); s.torno((2.0, 7.3, 3.25), [(.02, 0), (.12, .01), (.02, .04), (.02, .9)], '#d8a83e', METAL); s.torno((2.0, 7.3, 4.15), [(.20, 0), (.12, .28)], '#ffdca0', EMIT, emit=2.4); s.caja((3.1, 7.62, 4.75), (.62, .02, .80), AZ, .004); s.cil((3.1, 7.60, 4.85), .17, .012, ORO, PLAIN, 24, (90, 0, 0))
    # fachada: columnas, franjas y vidrios; detrás del vidrio, un fondo oscuro con las losas de cada piso
    s.g = 'fachada'; P = 1.9; n = int(H / P)
    for i in range(7): cub(s, (-6 + i * 2.0, .02, -H / 2 - .2), (.16, .24, H - .3), '#d2ccbf', d=.7, caras='xXy')
    for k in range(n): cub(s, (0, .03, -.34 - k * P), (12.1, .22, .22), '#d2ccbf', d=.9, caras='yYZz')
    s.g = 'fondovidrio'; s.panel((-6, 1.1, -H), (12, 0, 0), (0, 0, H), '#141f30', PLAIN, d=2.0)
    for k in range(n): cub(s, (0, .62, -.34 - k * P), (12, .96, .10), '#2c3c52', d=1.5, caras='yZz')
    s.g = 'cristal'
    for k in range(n):
        for i in range(6):
            z = -.45 - (k + 1) * P + .22 + .02; on = r.random() < .16; s.panel((-5.92 + i * 2.0, .10, z), (1.84, 0, 0), (0, 0, P - .24), CALIDO if on else ('#4a7494' if (i + k) % 5 else '#5b86a6'), EMIT if on else GLOSS, r.uniform(.35, .7) if on else 0, d=.7)
    s.g = 'lados'
    for sg in (-1, 1): s.panel((sg * 6.0, 0 if sg > 0 else 9.0, -H), (0, 9.0 * sg, 0), (0, 0, H), '#4a7494', GLOSS, d=2); [cub(s, (sg * 6.02, 4.5, -.34 - k * P), (.14, 9.1, .22), '#d2ccbf', d=2.5, caras='xXZ') for k in range(n)]
    s.panel((6, 9, -H), (-12, 0, 0), (0, 0, H), '#5a6f86', PLAIN, d=4)
    # la plaza, trescientos metros más abajo
    s.g = 'plaza'; s.panel((-34, -30, -H), (68, 0, 0), (0, 31, 0), '#b9b2a4', TILE, d=.9)
    for q, c in ((8.6, '#a79f90'), (7.9, '#c9c2b2'), (5.2, '#a79f90'), (4.6, '#d6cfbf')): s.cil((0, -9.5, -H), q, .02 + .012 * (9 - q), c, PLAIN, 56)
    s.caja((0, -2.2, -H + .3), (7.4, 2.2, .6), AZ, .05, PLAIN, d=.5); s.caja((0, -2.2, -H + .62), (7.6, 2.4, .08), ORO, .02, PLAIN, d=.5); s.caja((-7.6, -4.0, -H + .7), (1.6, 1.6, 1.4), '#8d929a', .05, PLAIN)
    for x in (-15, 15): s.panel((x - 1.4, -30, -H + .03), (2.8, 0, 0), (0, 31, 0), '#7f9a62', LEAF, d=1.2); [arbol_lejos(s, x + r.uniform(-.4, .4), -4 - 4.2 * k, -H, r) for k in range(6)]
    s.g = 'gente'; TE = ['#c9483a', '#e0a02c', '#5f9a6a', '#2f6fae', '#7a4fa0', '#d97a9a', '#4f8f8a', '#d9853a', '#f0e6d0', '#8a2433', '#2b2f3a', '#ffffff']
    for i in range(3600):
        a = r.uniform(0, 6.2832); q = 4.9 + 9.6 * r.random() ** .7; x, y = q * math.cos(a) * 1.05, -9.5 + q * math.sin(a) * 1.15
        if y > -3.6 or (abs(x + 7.6) < 1.3 and abs(y + 4) < 1.3): continue
        cub(s, (x, y, -H + .30), (.34, .28, .42), r.choice(TE), caras='yZ'); s.parts[-1]['sep'] = .10; cub(s, (x, y, -H + .58), (.24, .23, .19), r.choice(('#e0a884', '#c98a5e', '#8a5638', '#5a352a', '#f1c7a8', '#e8b53a')), caras='yZ'); s.parts[-1]['sep'] = .10
    s.g = 'ciudad'; s.panel((-95, -110, -H - .05), (190, 0, 0), (0, 210, 0), '#59626e', PLAIN, d=7)
    for sg, y0, y1 in ((-1, -34, -92), (1, 14, 78)):
        y = y0; k = 0
        while abs(y) < abs(y1):
            x = -58 + r.uniform(0, 3)
            while x < 58:
                w = r.uniform(4.0, 7.2); h = min(H - 12, r.uniform(11, 27) + .12 * abs(y - y0)); lej = abs(y) > 50
                if not (sg < 0 and abs(x + w / 2) < 6 and y > -44): edificio(s, (x + w / 2, y, -H), w - .8, 5.0, h, PAL[(k * 3) % 7], '+y' if sg < 0 else '-y', r, base=False, piso=3.0 if lej else 2.0, vent=2.6 if lej else 1.7, d_=6, prob=.30, lejos=True)
                x += w + r.uniform(.4, 2.0); k += 1
            y += sg * r.uniform(9, 11)
    for sg in (-1, 1):
        for k in range(5): h = r.uniform(17, 31); edificio(s, (sg * r.uniform(20, 23), -26 + k * 7.6, -H), 5, 6, h, PAL[(k + 3) % 7], '-x' if sg > 0 else '+x', r, base=False, piso=1.8, vent=1.5, d_=5, prob=.30, lejos=True)
    s.g = 'base'; s.caja((0, 140, -120), (.1, .1, .1), '#000000', .01)
    s.sol('dia', (-5, -6, 10), 3.4, '#ffe2b8', 4); s.cielo('dia', 1.0, '#b4d0f2')
    s.sol('noche', (5, -6, 9), .34, '#9fb8ff', 5); s.cielo('noche', .13, '#3a55a8'); s.area('noche', (0, -14, -H + 14), (0, -9, -H), 20, 12, 5200, '#ffcf8a'); s.area('noche', (3.0, 6.4, 5.9), (3.0, 6.0, 3.2), 1.6, 1.2, 60, '#ffd09a'); s.area('noche', (-1, 3.4, 5.5), (-1, 3.4, 0), 4, 4, 30, '#8fb0ff'); s.area('dia', (3.0, 6.4, 5.9), (3.0, 6.0, 3.2), 1.6, 1.2, 70, '#ffd09a')
    s.emi = {'dia': .12, 'noche': 1.0}; return s
CALIDO = '#f3cf8e'
def arbol_lejos(s, x, y, z, r):
    s.cil((x, y, z), .10, 1.0, '#7a5238', WOOD, 8)
    for i in range(3): s.caja((x + r.uniform(-.3, .3), y + r.uniform(-.3, .3), z + 1.2 + i * .35), (r.uniform(.9, 1.4),) * 2 + (.7,), '#4f9a58', .14, LEAF, (0, 0, r.uniform(0, 90)), d=.5)

def explanada():
    s = Set('explanada'); s.D = .26; r = random.Random(23); Y = 6.0; HT = 30
    s.g = 'piso'; s.panel((-15, -14, 0), (30, 0, 0), (0, 22, 0), '#bdb6a8', TILE, d=.20)
    for q, z, c in ((4.6, .006, '#a39b8c'), (4.2, .012, '#cbc4b4'), (2.3, .018, ORO), (2.1, .024, '#274684')): s.cil((0, 0, 0), q, z, c, PLAIN, 72)
    for x in (-9.0, 9.0): s.caja((x, -3, .12), (2.4, 12, .24), HUESO, .05, d=.35); s.caja((x, -3, .22), (2.1, 11.7, .10), '#6f9a5a', .03, LEAF, d=.35); [arbol(s, x, -7.5 + k * 3.2, 2.5, sem=k + int(x)) for k in range(4)]
    for x in (-6.6, 6.6): [farol(s, x, y, 1 if x > 0 else -1) for y in (-9, -3.4, 2.2)]
    # la torre: columnas gruesas, vidrio de piso a techo y fachada que sube
    s.g = 'torre'
    for i in range(7): s.caja((-7.5 + i * 2.5, Y - .02, 3.1), (.30, .46, 6.2), HUESO, .04, PLAIN, d=.25); cub(s, (-7.5 + i * 2.5, Y + .02, 6.2 + (HT - 6) / 2), (.20, .26, HT - 6), '#d2ccbf', d=1.0, caras='xXy')
    s.caja((0, Y - .06, 6.2), (15.6, .60, .50), HUESO, .05, PLAIN, d=.25); s.caja((0, Y - .02, .12), (15.4, .46, .24), HUESO, .03, PLAIN, d=.25); s.caja((0, Y, 3.10), (15.2, .20, .10), '#d2ccbf', .02, PLAIN, d=.3)
    for k in range(int((HT - 6.4) / 1.9)): cub(s, (0, Y + .03, 6.5 + (k + 1) * 1.9), (15.2, .22, .20), '#d2ccbf', d=1.2, caras='yYZz')
    s.panel((-7.6, Y + .5, 0), (0, 6, 0), (0, 0, HT), '#5a6f86', d=3); s.panel((7.6, Y + 6.5, 0), (0, -6, 0), (0, 0, HT), '#5a6f86', d=3); cub(s, (0, Y + 3.2, HT), (15.4, 6.6, .3), HUESO, d=3, caras='xXyYZz')
    s.g = 'fondovidrio'; s.panel((-7.5, Y + 1.7, 0), (15, 0, 0), (0, 0, 6.0), '#182437', PLAIN, d=.6); s.panel((-7.5, Y + .2, .02), (15, 0, 0), (0, 1.5, 0), '#5b6674', TILE, d=.4); s.panel((-7.5, Y + .6, 6.4), (15, 0, 0), (0, 0, HT - 6.4), '#141f30', PLAIN, d=3)
    s.g = 'cristal'
    for i in range(6): [s.panel((-7.35 + i * 2.5, Y + .06, z), (2.20, 0, 0), (0, 0, h), '#4a7494', GLOSS, d=.35) for z, h in ((.26, 2.78), (3.16, 2.78))]
    s.g = 'cristalalto'
    for k in range(int((HT - 6.4) / 1.9)):
        for i in range(6): on = r.random() < .14; s.panel((-7.38 + i * 2.5, Y + .10, 6.62 + k * 1.9), (2.26, 0, 0), (0, 0, 1.68), CALIDO if on else '#4a7494', EMIT if on else GLOSS, r.uniform(.35, .7) if on else 0, d=.9)
    s.g = 'banderas'
    for x in (-5.0, 5.0): bandera(s, x, Y - .32, 5.7, 1.5, 3.6, AZ)
    # pedestal de la estatua (la estatua la pone three), tarima y vallas
    s.g = 'pedestal'; s.caja((-4.7, 2.7, .20), (2.2, 2.2, .40), '#8d929a', .05, d=.2); s.caja((-4.7, 2.7, .95), (1.6, 1.6, 1.15), '#a9aeb5', .05, d=.2); s.caja((-4.7, 2.7, 1.56), (1.8, 1.8, .12), '#8d929a', .04, d=.25); s.caja((-4.7, 1.88, 1.0), (.95, .04, .46), ORO, .02, METAL)
    s.g = 'vallas'
    for i in range(18):
        a = math.pi * (1.04 + .92 * i / 17); x, y = 5.4 * math.cos(a), 5.4 * math.sin(a) + 1.0; e = (0, 0, math.degrees(a) + 90); s.caja((x, y, .92), (.92, .05, .05), '#c9ced6', .015, METAL, e); s.caja((x, y, .22), (.92, .05, .05), '#c9ced6', .015, METAL, e); [s.cil((x + q * .20 * math.cos(math.radians(e[2])), y + q * .20 * math.sin(math.radians(e[2])), .2), .014, .72, '#c9ced6', METAL, 6) for q in (-2, -1, 0, 1, 2)]
    s.g = 'edificios'
    for sg in (-1, 1):
        y = -13; k = 0
        while y < 22: L = r.uniform(4.4, 6.0); edificio(s, (sg * 14.4, y + L / 2, 0), 4.0, L - .15, r.uniform(9, 17), PAL[(k * 2 + (sg > 0) * 3) % 7], '-x' if sg > 0 else '+x', r, prob=.3); y += L; k += 1
    s.caja((-12.2, .6, 6.4), (.40, 7.4, 4.4), '#1a2028', .05, METAL, d=.5); s.caja((-12.2, .6, 3.9), (.24, .3, 1.0), '#3a4658', .02, METAL)      # marco de la pantalla gigante; la imagen la pone three
    for k in range(7): edificio(s, (-26 + k * 8.6, 32 + r.uniform(0, 6), 0), 6.4, 4, r.uniform(16, 30), PAL[k % 7], '-y', r, base=False, vent=1.3, piso=1.7, d_=3, lejos=True, prob=.3)
    s.g = 'frente'; s.panel((-15, -30, -.02), (30, 0, 0), (0, 16, 0), '#5b6472', PLAIN, d=.6)
    for k in range(6): edificio(s, (-15 + k * 6.0, -24 - r.uniform(0, 2), 0), 5.5, 4, r.uniform(10, 21), PAL[(k * 2) % 7], '+y', r, vent=1.1, piso=1.35, base=False, d_=1.6, lejos=True, prob=.3)
    s.g = 'base'; s.caja((0, 90, -60), (.1, .1, .1), '#000000', .01)
    s.sol('dia', (-5, -8, 8.2), 3.3, '#ffe2b8', 4); s.cielo('dia', .90, '#a9ccf5')
    s.sol('noche', (4, -5, 9), .26, '#8fb0ff', 6); s.cielo('noche', .08, '#3f5fae'); [s.area('noche', (x * .88, y, 3.16), (x * .7, y, 0), .6, .5, 110, '#ffcf8a') for x in (-6.6, 6.6) for y in (-9, -3.4, 2.2)]; s.area('noche', (0, 4.6, 8), (0, 1.0, 0), 5, 2, 420, '#ffdca8')
    s.emi = {'dia': .10, 'noche': 1.0}; return s

def nido():
    s = Set('nido'); s.D = .085; W, W2, M = '#5a4a86', '#4c3f74', '#2f2a48'; r = random.Random(41)
    s.panel((-2.9, -2.6, 0), (5.8, 0, 0), (0, 5.4, 0), '#8a6246', WOOD); s.panel((-2.9, 2.8, 2.95), (5.8, 0, 0), (0, -5.4, 0), '#6f64a0', PLAIN, d=.2)
    s.pared((-2.9, 2.8, 0), (5.8, 0, 0), 2.95, W, [(.25, 3.75, .16, 2.72), (4.32, 5.36, 0, 2.20)]); s.pared((2.9, 2.8, 0), (0, -5.4, 0), 2.95, W2); s.pared((-2.9, -2.6, 0), (0, 5.4, 0), 2.95, W2)
    for sg in (-1, 1): s.caja((sg * 2.885, .1, .07), (.03, 5.4, .14), M, .008, WOOD)
    for x in (-2.65, -.90, .85): s.caja((x, 2.8, 1.44), (.08, .16, 2.60), '#e9e2f2', .014, METAL)
    for z in (.14, 2.74): s.caja((-.90, 2.8, z), (3.58, .20, .08), '#e9e2f2', .014, METAL)
    s.caja((-.9, 2.66, .10), (3.6, .30, .06), '#e9e2f2', .015, GLOSS)
    s.g = 'puerta0'; s.g = 'base'; puerta(s, 1.94, 2.8, 1.0, 2.18, '#3f6f8a', '#4f86a3', '#e9e2f2'); s.g = 'base'
    s.panel((1.0, 4.4, 0), (1.9, 0, 0), (0, 0, 2.8), '#c9b89a'); s.panel((1.0, 2.86, 0), (0, 1.54, 0), (0, 0, 2.8), '#c9b89a'); s.panel((2.9, 4.4, 0), (0, -1.54, 0), (0, 0, 2.8), '#c9b89a'); s.panel((1.0, 2.84, 0), (1.9, 0, 0), (0, 1.56, 0), '#6f5f52', TILE); s.panel((1.0, 4.4, 2.8), (1.9, 0, 0), (0, -1.54, 0), '#d8ccb8', PLAIN)
    # estrellas pintadas, cama, repisa, juguetes, alfombra y el banquito frente a la ventana
    for i in range(16): x = r.uniform(-2.3, 2.3); s.cil((2.87, r.uniform(-2.2, 2.4), r.uniform(1.3, 2.8)), .035, .012, '#ffe6a0', EMIT, 10, (0, 90, 0), emit=.5)
    s.g = 'cama'; s.caja((-2.18, -1.1, .22), (1.15, 1.95, .20), '#e9e2f2', .03, WOOD); s.cojin((-2.18, -1.1, .42), (1.08, 1.88, .28), '#f0eadc', p=6); s.cojin((-2.18, -1.38, .54), (1.14, 1.30, .18), '#e0a83a', p=5); s.cojin((-2.18, -.36, .62), (.72, .38, .18), '#fff6e4'); s.caja((-2.18, -.06, .60), (1.18, .08, .90), '#e9e2f2', .04, WOOD); s.g = 'base'
    s.cil((.1, .55, 0), 1.25, .020, '#7fb0d8', CLOTH, 48); s.cil((.1, .55, 0), .95, .026, '#f0eadc', CLOTH, 48); s.cil((.1, .55, 0), .62, .032, '#e0a83a', CLOTH, 48)
    s.caja((2.62, .4, 1.55), (.50, 1.7, .05), '#e9e2f2', .015, WOOD); s.caja((2.55, .4, .38), (.62, 1.8, .74), '#e9e2f2', .03, WOOD); [s.caja((2.235, -.18 + k * .58, .38), (.02, .52, .60), '#c9bfe0', .012, WOOD) for k in range(3)]
    for y, c in ((-.2, '#c9483a'), (-.08, '#4f8fc0'), (.02, '#5f9a6a'), (.13, '#e0a83a'), (.25, '#d97a9a')): s.caja((2.62, y, 1.76), (.26, .08, .36), c, .008)
    s.esf((2.60, .95, 1.72), .14, '#4f8fc0', GLOSS, 24); s.cojin((2.45, .75, .93), (.30, .30, .34), '#c98a5e'); s.esf((2.42, .75, 1.18), .13, '#c98a5e', CLOTH, 20); [s.esf((2.42, .75 + q * .10, 1.29), .045, '#b87a4e', CLOTH, 12) for q in (-1, 1)]; [s.esf((2.30, .75 + q * .045, 1.20), .016, '#17191d', GLOSS, 10) for q in (-1, 1)]
    s.torno((2.55, -.35, .76), [(.02, 0), (.09, .01), (.02, .03), (.02, .24)], '#e6a62c', METAL); s.torno((2.55, -.35, 1.0), [(.16, 0), (.09, .20)], '#ffdca0', EMIT, emit=2.2)
    for i, (x, y, c) in enumerate(((-.95, -.4, '#c9483a'), (-.75, -.55, '#4f8fc0'), (-.88, -.62, '#e0a83a'), (1.35, 1.6, '#5f9a6a'))): s.caja((x, y, .09), (.17, .17, .17), c, .02, WOOD, (0, 0, 20 + i * 33))
    s.g = 'banco'; s.cil((-.90, 1.72, .30), .24, .06, '#e0a83a', WOOD, 26); [s.cil((-.90 + .15 * math.cos(a), 1.72 + .15 * math.sin(a), 0), .026, .31, '#c98a5e', WOOD, 8) for a in (.8, 2.4, 3.9, 5.5)]; s.g = 'base'
    # marcas de tiza por cada viernes, en la pared izquierda
    s.g = 'marcas'
    for f in range(5):
        for k in range(8): y = 2.35 - k * .30; z = 2.15 - f * .26; [s.caja((-2.888, y - q * .045, z), (.008, .012, .16), '#f4ecff', .002, PLAIN, (0, 0, 0)) for q in range(4)]; s.caja((-2.886, y - .068, z), (.008, .19, .012), '#f4ecff', .002, PLAIN, (38, 0, 0))
    s.g = 'ciudad'; s.panel((-90, 20, -46), (180, 0, 0), (0, 110, 0), '#2a3344', PLAIN, d=8)
    for f in range(5):
        x = -52 + r.uniform(0, 3); y = 24 + f * 11
        while x < 52: w = r.uniform(4.0, 7.0); edificio(s, (x + w / 2, y, -46), w - .7, 5, r.uniform(16, 36) + f * 2.2, PAL[r.randrange(7)], '-y', r, base=False, piso=2.2 if f < 2 else 3.0, vent=1.9 if f < 2 else 2.6, d_=6, prob=.55, lejos=True); x += w + r.uniform(.3, 1.6)
    s.g = 'base'
    s.sol('noche', (5, 9, 7), .55, '#9fb8ff', 4); s.punto('noche', (2.45, -.35, 1.12), .10, 22, '#ffc98c'); s.area('noche', (-.9, 3.1, 1.5), (-.6, .4, .6), 3.2, 2.4, 34, '#7f9dff'); s.area('noche', (1.94, 4.0, 2.7), (1.94, 3.2, 0), 1.2, .8, 24, '#ffd9a4'); s.cielo('noche', .10, '#4a5fb0')
    s.sol('dia', (-4, 9, 7), 4.0, '#ffe2b8', 3); s.area('dia', (-.9, 3.1, 1.5), (-.6, .4, .6), 3.2, 2.4, 240, '#dfeaff'); s.area('dia', (0, -.4, 2.9), (0, -.4, 0), 3.6, 3.2, 70, '#e8e2f6'); s.cielo('dia', .30, '#a9ccf5')
    s.emi = {'noche': 1.0, 'dia': .3}; return s

SETS = dict(cumbre=cumbre, explanada=explanada, nido=nido)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 60
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')): SETS[n]().hornear(spp)
