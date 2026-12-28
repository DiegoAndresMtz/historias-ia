"""Escenarios de «Todos tienen mi nombre»: la guarida (pared de los 41 nombres), la estación de autobuses, el cuarto de vidrio del hospital y la panadería de Víctor.
Uso: python3 engine/blender/sets_tomas.py <guarida|estacion|vidrio|panaderia|todos> [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: x derecha, y fondo, z arriba. En three: (x, z, -y)."""
import sys, os, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_redondos import Set, PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL
from sets_heroe import cub, edificio
from sets_creeme import puerta

def silla(s, x, y, c, giro=0, m='#3a2a22'):
    a = math.radians(giro); R = lambda u, v, z: (x + u * math.cos(a) - v * math.sin(a), y + u * math.sin(a) + v * math.cos(a), z); e = (0, 0, giro)
    s.caja(R(0, 0, .47), (.48, .48, .06), c, .02, CLOTH, e); s.caja(R(0, .22, .88), (.46, .05, .34), c, .02, CLOTH, e); [s.caja(R(sg * .20, .22, .62), (.045, .045, .84), m, .01, WOOD, e) for sg in (-1, 1)]; [s.caja(R(a_ * .20, b * .20, .22), (.045, .045, .44), m, .01, WOOD, e) for a_ in (-1, 1) for b in (-1, 1)]

def guarida():
    s = Set('guarida'); s.D = .085; W, W2, M = '#4f6468', '#43565b', '#2b353a'; r = random.Random(11)
    s.panel((-3.4, -3.2, 0), (6.8, 0, 0), (0, 6.2, 0), '#6b4d38', WOOD); s.panel((-3.4, 3.0, 2.95), (6.8, 0, 0), (0, -6.2, 0), '#7d8580', PLAIN, d=.2)
    s.pared((-3.4, 3.0, 0), (6.8, 0, 0), 2.95, W, [(5.0, 6.12, 0, 2.30)]); s.pared((3.4, 3.0, 0), (0, -6.2, 0), 2.95, W2); s.pared((-3.4, -3.2, 0), (0, 6.2, 0), 2.95, W2, [(1.8, 4.4, .80, 2.50)])
    for a, b in ((-3.4, 1.53), (2.79, 3.4)): s.caja(((a + b) / 2, 2.985, .07), (b - a, .03, .14), M, .008, WOOD)
    for sg in (-1, 1): s.caja((sg * 3.385, -.1, .07), (.03, 6.2, .14), M, .008, WOOD)
    # yeso claro y gastado donde van los nombres (los nombres los pone three)
    s.caja((-.86, 2.985, 1.56), (4.0, .025, 2.12), '#c9c2b0', .006, PLAIN, d=.06)
    for x, z, w, h in ((-2.86, .52, .5, .16), (1.14, 2.60, .42, .13), (.2, .50, .7, .12)): s.caja((x, 2.985, z), (w, .02, h), '#8f8a7c', .004, PLAIN)
    for x, c, w in ((-2.2, '#8a5a34', .8), (-1.45, '#8a5a34', .55)): s.caja((x, 2.72, .18), (w, .46, .34), c, .012, PLAIN); s.caja((x, 2.49, .20), (w * .5, .01, .10), '#e9dfcc', .002)
    for i in range(9): s.caja((-.72 + r.uniform(-.02, .02), 2.72, .02 + i * .032), (.42, .32, .028), ['#d8d2c2', '#c8c0ae', '#e4dfd0'][i % 3], .004, PLAIN, (0, 0, r.uniform(-7, 7)))
    s.cil((.05, 2.70, 0), .13, .20, '#c9483a', METAL, 20); s.cil((.05, 2.70, .20), .115, .006, '#e9e4d6', GLOSS, 20); s.tubo([(.12, 2.66, .19), (.24, 2.58, .33), (.30, 2.54, .40)], .012, '#8a5a34', WOOD, 8)   # lata de pintura y brocha
    # puerta y pasillo de afuera
    puerta(s, 2.16, 3.0, 1.12, 2.28, '#7a2f28', '#8a3a30', '#2f2723'); s.g = 'base'
    s.panel((.9, 5.0, 0), (2.6, 0, 0), (0, 0, 2.9), '#b9a888'); s.panel((.9, 3.08, 0), (0, 1.92, 0), (0, 0, 2.9), '#b9a888'); s.panel((3.5, 5.0, 0), (0, -1.92, 0), (0, 0, 2.9), '#b9a888'); s.panel((.9, 3.05, 0), (2.6, 0, 0), (0, 1.95, 0), '#7a5a48', TILE); s.panel((.9, 5.0, 2.9), (2.6, 0, 0), (0, -1.95, 0), '#d8ccb8', PLAIN, d=.2)
    s.caja((2.2, 4.98, .55), (2.6, .02, 1.10), '#7f6a52', .006, WALL); s.caja((2.2, 4.96, 1.12), (2.6, .05, .06), '#5a4636', .012, WOOD); s.torno((2.75, 4.86, 1.78), [(.05, 0), (.11, .03), (.12, .15), (.07, .20)], '#ffdca0', EMIT, emit=2.2); s.marco((1.55, 4.97, 1.80), .46, .58, '#5a4636', 'y', '#8fa8a0')
    # ventana grande a la izquierda (x = -3.4), con persiana recogida y radiador
    for y in (-1.4, -.1, 1.2): s.caja((-3.4, y, 1.65), (.14, .07, 1.74), M, .012, METAL)
    for z in (.80, 1.95, 2.50): s.caja((-3.4, -.1, z), (.16, 2.68, .06), M, .012, METAL)
    s.caja((-3.30, -.1, .785), (.28, 2.8, .05), '#cfc6b4', .012, GLOSS); s.caja((-3.33, -.1, 2.56), (.12, 2.8, .14), '#e2dccb', .03, CLOTH)
    for i in range(12): s.caja((-3.25, -1.0 + i * .165, .40), (.12, .12, .58), '#cfd2cc', .035, GLOSS)
    # mesa redonda con dos sillas y bombillo
    s.g = 'mesa'; s.cil((-1.05, -.55, .72), .62, .05, '#8a5a3c', WOOD, 44, b=.015); s.cil((-1.05, -.55, .04), .05, .70, '#2b2320', METAL, 16); s.cil((-1.05, -.55, 0), .30, .05, '#2b2320', METAL, 30)
    s.g = 'sillas'; silla(s, -2.02, -.50, '#7d3a3e', 90); silla(s, -.08, -.50, '#7d3a3e', -90)
    s.g = 'lampara'; s.tubo([(-1.05, -.55, 2.95), (-1.05, -.55, 2.6), (-1.05, -.55, 2.36)], .009, '#15181c'); s.cil((-1.05, -.55, 2.28), .035, .09, '#2b2320', METAL, 14); s.esf((-1.05, -.55, 2.21), (.062, .062, .078), '#ffdca0', EMIT, emit=3.6); s.g = 'base'
    # cama a la derecha, espejo en la pared derecha y perchero junto a la puerta
    s.g = 'cama'; s.caja((2.36, -1.55, .20), (1.35, 2.1, .16), '#3a2f2a', .02, WOOD); s.cojin((2.36, -1.55, .42), (1.30, 2.06, .32), '#d9d4c6', p=6); s.cojin((2.36, -1.85, .55), (1.36, 1.44, .18), '#6f7f4a', p=5); s.cojin((2.36, -.76, .66), (.86, .42, .20), '#f0ece0'); s.g = 'base'
    s.g = 'espejo'; s.caja((3.36, .95, 1.42), (.05, .98, 1.72), '#8a5a3c', .02, WOOD); s.caja((3.33, .95, 1.42), (.02, .84, 1.58), '#5c7478', .006, GLOSS); s.g = 'base'
    s.cil((1.28, 2.62, 0), .17, .04, M, METAL, 20); s.cil((1.28, 2.62, .03), .022, 1.78, M, METAL, 10); [s.tubo([(1.28, 2.62, 1.72), (1.28 + .14 * math.cos(a), 2.62 + .14 * math.sin(a), 1.80)], .014, M, METAL, 8) for a in (0, 1.57, 3.14, 4.71)]
    s.cil((-1.62, 2.66, .0), .0101, .02, M); s.planta((-3.02, 2.55, 0), .55, '#7f8a4a', '#8a5a34', 9, 4)
    # frente: cocina pequeña (contraplanos)
    s.g = 'frente'; s.pared((3.4, -3.2, 0), (-6.8, 0, 0), 2.95, W); s.caja((-1.5, -2.86, .45), (3.2, .60, .90), '#33464c', .02, WOOD); s.caja((-1.5, -2.85, .93), (3.28, .66, .06), '#cfc6b4', .018, GLOSS)
    for i in range(5): s.caja((-2.78 + i * .64, -2.55, .48), (.58, .02, .72), '#40565d', .012, WOOD); s.esf((-2.78 + i * .64, -2.53, .74), .020, '#c9a45a', METAL, 10)
    s.caja((-1.5, -3.05, 1.80), (2.6, .28, .05), '#8a5a3c', .012, WOOD)
    for i in range(7): s.torno((-2.6 + i * .36, -3.05, 1.83), [(0, 0), (.055, 0), (.065, .02), (.06, .13), (.05, .14)], ['#c98a3a', '#cfd5dc', '#7d3a3e', '#2f5560'][i % 4], GLOSS, 16, sub=2)
    s.caja((-.5, -2.92, 1.06), (.22, .16, .22), '#5a3a28', .02, WOOD, (14, 0, 0)); [s.caja((-.56 + i * .06, -2.90, 1.21), (.026, .034, .11), '#17191d', .008, GLOSS, (14, 0, 0)) for i in range(3)]; s.torno((-2.4, -2.85, .96), [(0, 0), (.09, 0), (.11, .08), (.10, .16), (.04, .20)], '#c9483a', GLOSS); s.g = 'base'
    # la ciudad del otro lado de la calle
    s.g = 'ciudad'; PAL = ['#8f6a5c', '#7f8f98', '#a98a62', '#6f7f8a', '#96756a']
    for k in range(15): edificio(s, (-17 - r.uniform(0, 5) - 9 * (k % 2), -20 + k * 2.7 + r.uniform(-.4, .4), -14), 3, 2.4, r.uniform(11, 24), PAL[k % 5], '+x', r, base=False, vent=.78, d_=2.5, lejos=True, prob=.30)
    s.g = 'base'
    s.sol('dia', (-7.5, -2.4, 5.0), 5.2, '#ffe6bc', 2); s.area('dia', (-3.9, -.1, 1.7), (0, .1, .7), 2.6, 1.7, 330, '#e6eef6'); s.area('dia', (0, -.4, 2.9), (0, -.4, 0), 4, 3.6, 130, '#eef2f2'); s.punto('dia', (2.75, 4.66, 1.9), .10, 16, '#ffc98c'); s.cielo('dia', .22, '#cfdcea')
    s.sol('tarde', (-8.5, -2.2, 2.7), 6.5, '#ff8f45', 2); s.area('tarde', (-3.9, -.1, 1.7), (0, .1, .7), 2.6, 1.7, 90, '#ffb07a'); s.punto('tarde', (-1.05, -.55, 2.08), .08, 62, '#ffc98c'); s.punto('tarde', (2.75, 4.66, 1.9), .10, 30, '#ffc98c'); s.area('tarde', (2.2, 4.0, 2.86), (2.2, 4.0, 0), 1.4, 1.2, 20, '#ffe2b4'); s.cielo('tarde', .055, '#b890a8')
    s.emi = {'dia': .45, 'tarde': 1.0}; return s

def estacion():
    s = Set('estacion'); s.D = .14; r = random.Random(21); C, N, A = '#c9c4b6', '#2f3b46', '#d98a3a'
    s.panel((-8, -5, 0), (16, 0, 0), (0, 13, 0), '#a9adab', TILE, d=.14)
    for i in range(8): cub(s, (-7 + i * 2.0, 1.5, .006), (.05, 13, .010), '#8f9492', caras='Z', d=.4)
    s.panel((-8, 8, 0), (0, -13, 0), (0, 0, 5.2), C) if False else None; s.panel((-8, -5, 0), (0, 13, 0), (0, 0, 5.2), C, WALL); s.panel((8, 8, 0), (0, -13, 0), (0, 0, 5.2), C, WALL)
    for sg in (-1, 1): s.caja((sg * 7.98, 1.5, .55), (.05, 13, 1.10), '#4f7f86', .01, WALL, d=.2); s.caja((sg * 7.95, 1.5, 1.13), (.08, 13, .07), A, .015, WOOD, d=.3)
    # techo de cerchas con claraboyas
    s.panel((-8, 8, 5.2), (16, 0, 0), (0, -13, 0), '#6f7a80', PLAIN, d=.4)
    for y in (-3.4, -.4, 2.6, 5.6): s.caja((0, y, 4.98), (16, .22, .34), N, .03, METAL, d=.4); s.caja((0, y + 1.5, 5.17), (11, 1.3, .04), '#ffe2b8', .01, EMIT, d=.5, emit=.75)
    for sg in (-1, 1):
        for y in (-2.4, 2.4): s.cil((sg * 4.9, y, 0), .24, 5.0, '#d8d2c2', PLAIN, 24); s.cil((sg * 4.9, y, 0), .30, .34, N, METAL, 24); s.cil((sg * 4.9, y, 1.5), .252, .14, A, PLAIN, 24)
    # vidriera del fondo con el paso a los andenes
    for x in (-8, -5.6, -3.4, -1.7, 1.7, 3.4, 5.6, 8): s.caja((x, 6.4, 2.1), (.12, .16, 4.2), N, .02, METAL)
    for z in (.10, 2.75, 4.2): [s.caja((sg * 4.85, 6.4, z), (6.3, .16, .12), N, .02, METAL) for sg in (-1, 1)]
    s.caja((0, 6.4, 2.92), (3.4, .20, .30), N, .02, METAL); s.caja((0, 6.4, 4.2), (3.4, .16, .12), N, .02, METAL); s.panel((-8, 6.48, 4.25), (16, 0, 0), (0, 0, .95), C, WALL)
    # bancas, quiosco, máquina, canecas
    for sg in (-1, 1):
        for y in (.2, 3.6): s.g = 'bancas'; [s.caja((sg * 6.2 + (i - 1.5) * .62, y, .46), (.56, .52, .07), '#3f7f86', .03, GLOSS) for i in range(4)]; [s.caja((sg * 6.2 + (i - 1.5) * .62, y + .27, .82), (.56, .06, .52), '#3f7f86', .03, GLOSS, (-8, 0, 0)) for i in range(4)]; s.caja((sg * 6.2, y, .38), (2.6, .08, .06), N, .015, METAL); [s.caja((sg * 6.2 + q * 1.05, y, .19), (.07, .46, .38), N, .015, METAL) for q in (-1, 1)]; s.g = 'base'
    s.caja((-6.9, -2.6, .60), (1.7, 1.9, 1.2), '#b8452f', .03, WOOD); s.caja((-6.9, -2.6, 1.24), (1.86, 2.06, .08), '#e9dfcc', .02, GLOSS); s.caja((-6.9, -2.6, 2.75), (2.0, 2.2, .24), '#b8452f', .04, WOOD); [s.caja((-6.9 + a * .85, -2.6 + b * .95, 1.95), (.08, .08, 1.5), N, .015, METAL) for a in (-1, 1) for b in (-1, 1)]
    for i in range(10): s.caja((-6.35 + .02 * (i % 2), -3.35 + i * .165, 1.36), (.30, .12, .16), ['#e0a83a', '#4f8fc0', '#c9483a', '#5f9a6a'][i % 4], .012, GLOSS)
    s.caja((7.45, -2.2, 1.0), (.9, 1.1, 2.0), '#c9483a', .05, GLOSS); s.caja((6.985, -2.1, 1.25), (.02, .74, 1.1), '#ffe9c4', .01, EMIT, emit=.9); [s.caja((6.96, -2.36 + (i % 3) * .24, .88 + (i // 3) * .32), (.03, .12, .22), ['#e0a83a', '#4f8fc0', '#5f9a6a'][(i * 2 + i // 3) % 3], .012, GLOSS) for i in range(9)]
    for x, y in ((-3.9, -3.6), (3.9, 4.9)): s.cil((x, y, 0), .24, .78, '#4f7f86', METAL, 22); s.cil((x, y, .76), .25, .06, N, METAL, 22)
    # letreros colgantes (textos y reloj los pone three) y banderines
    for x in (-3.6, 3.6): s.caja((x, 1.0, 3.55), (2.5, .12, .62), N, .03, METAL); [s.cil((x + q * 1.0, 1.0, 3.85), .015, 1.1, N, METAL, 8) for q in (-1, 1)]
    PALB = ['#e2574c', '#e0a83a', '#4f8fc0', '#5f9a6a', '#d97a9a']
    for k, y in enumerate((-1.6, 3.4)):
        for i in range(30):
            x = -7.4 + i * .51; z = 4.35 - .55 * (1 - ((x) / 7.4) ** 2); s.panel((x, y, z), (.30, 0, 0), (0, 0, -.30), PALB[(i + k) % 5], CLOTH, d=.2); s.panel((x + .30, y + .004, z), (-.30, 0, 0), (0, 0, -.30), PALB[(i + k) % 5], CLOTH, d=.2)
        s.tubo([(-7.6, y, 4.36), (-3.8, y, 3.95), (0, y, 3.81), (3.8, y, 3.95), (7.6, y, 4.36)], .012, '#e9dfcc', CLOTH, 6)
    # andenes afuera: plataforma, techo voladizo y ciudad
    s.g = 'anden'; s.panel((-12, 8, -.16), (24, 0, 0), (0, 14, 0), '#5b6472', PLAIN, d=.5); s.caja((0, 7.2, .0), (24, 1.7, .10), '#b9b4ac', .02, PLAIN, d=.3); [cub(s, (-8 + i * 4.0, 13, -.15), (.14, 8, .012), '#f1e6c4', caras='Z', d=.5) for i in range(5)]
    s.caja((0, 9.6, 4.6), (22, 4.6, .16), '#6f7a80', .03, METAL, d=.5); [s.cil((x, 8.0, 0), .11, 4.5, N, METAL, 16) for x in (-6, -2, 2, 6)]; [s.caja((x, 8.6, 4.49), (1.8, .22, .05), '#fff0d0', .01, EMIT, d=.4, emit=2.0) for x in (-6, -2, 2, 6)]
    s.g = 'ciudad'; PAL = ['#8f6a5c', '#7f8f98', '#a98a62', '#6f7f8a', '#96756a']
    for k in range(15): edificio(s, (-20 + k * 2.9, 30 + r.uniform(0, 6), 0), 2.6, 3, r.uniform(7, 18), PAL[k % 5], '-y', r, base=False, vent=.8, d_=2.5, lejos=True, prob=.55)
    # frente (contraplanos): entrada grande a la calle
    s.g = 'frente'; s.panel((8, -5, 0), (-5.4, 0, 0), (0, 0, 5.2), C, WALL); s.panel((-2.6, -5, 0), (-5.4, 0, 0), (0, 0, 5.2), C, WALL); s.panel((2.6, -5, 3.2), (-5.2, 0, 0), (0, 0, 2.0), C, WALL); [s.caja((x, -5, 1.6), (.12, .16, 3.2), N, .02, METAL) for x in (-2.6, -1.3, 0, 1.3, 2.6)]; s.caja((0, -5, 3.2), (5.4, .20, .16), N, .02, METAL); s.panel((9, -5.1, -.05), (-18, 0, 0), (0, -6, 0), '#8d929a', PLAIN, d=.5); s.g = 'base'
    s.sol('tarde', (-6, 14, 6.0), 7.0, '#ffa863', 3); s.sol('tarde', (5, -14, 7.0), 2.4, '#ffcf9a', 5); s.area('tarde', (0, 7.0, 2.6), (0, 0, .6), 12, 3.6, 260, '#ffc08a'); s.area('tarde', (0, .8, 5.0), (0, .8, 0), 10, 8, 330, '#ffe6c4'); s.area('tarde', (0, -5.4, 2.0), (0, 0, .8), 5, 3, 130, '#ffd0a4'); s.cielo('tarde', .50, '#e0b4ac')
    s.area('noche', (0, .8, 5.0), (0, .8, 0), 10, 8, 60, '#9fc0e8'); s.area('noche', (0, 7.0, 2.6), (0, 0, .6), 12, 3.6, 120, '#5f7fe0'); s.punto('noche', (-5.6, 9.5, 2.4), .3, 420, '#ff3a2a'); s.punto('noche', (5.6, 9.5, 2.4), .3, 420, '#3a6aff'); s.cielo('noche', .06, '#3f5fae')
    s.emi = {'tarde': .7, 'noche': .55}; return s

def vidrio():
    s = Set('vidrio'); s.D = .085; r = random.Random(31); A, B, N = '#c4d6d4', '#5f9496', '#2f3b46'
    # cuarto (y 0..4) y pasillo (y -2.8..0), separados por un vidrio en y = 0
    s.panel((-3.4, -2.8, 0), (6.8, 0, 0), (0, 6.8, 0), '#b9c6c6', TILE); s.panel((-3.4, 4.0, 2.95), (6.8, 0, 0), (0, -6.8, 0), '#dfe8e6', PLAIN, d=.2)
    s.pared((-3.4, 4.0, 0), (6.8, 0, 0), 2.95, A, [(.55, 6.25, .75, 2.60)]); s.pared((3.4, 4.0, 0), (0, -6.8, 0), 2.95, A); s.pared((-3.4, -2.8, 0), (0, 6.8, 0), 2.95, A)
    for sg in (-1, 1): s.caja((sg * 3.385, .6, .50), (.03, 6.8, 1.0), B, .006, WALL); s.caja((sg * 3.37, .6, 1.02), (.05, 6.8, .06), '#e9e2d0', .012, WOOD)
    s.caja((0, 3.985, .36), (6.8, .03, .72), B, .006, WALL)
    for x in (-2.85, -.95, .95, 2.85): s.caja((x, 4.0, 1.68), (.07, .14, 1.86), N, .012, METAL)
    for z in (.75, 2.60): s.caja((0, 4.0, z), (5.78, .16, .07), N, .012, METAL)
    s.caja((0, 3.88, .74), (5.9, .30, .05), '#e9e2d0', .012, GLOSS)
    # el muro de vidrio: zócalo, marcos y puerta
    s.g = 'muro'; s.caja((-.85, 0, .42), (5.1, .12, .84), B, .012, WALL); s.caja((-.85, 0, .86), (5.1, .18, .06), '#e9e2d0', .015, WOOD); s.caja((-.85, 0, 2.52), (5.1, .12, .08), N, .015, METAL); s.caja((0, 0, 2.76), (6.8, .12, .40), A, .012, WALL)
    for x in (-3.36, -.85, 1.70): s.caja((x, 0, 1.70), (.08, .13, 1.72), N, .012, METAL)
    for x in (1.74, 2.98): s.caja((x, 0, 1.25), (.09, .15, 2.5), N, .012, METAL)
    s.caja((3.2, 0, 1.28), (.40, .12, 2.56), A, .012, WALL); s.g = 'puerta'; s.caja((2.36, 0, .55), (1.12, .07, 1.0), B, .015, GLOSS); s.caja((2.36, 0, 2.36), (1.12, .07, .16), B, .015, GLOSS); [s.caja((2.36 + q * .52, 0, 1.65), (.09, .07, 1.3), B, .015, GLOSS) for q in (-1, 1)]; s.cil((1.98, -.05, 1.0), .018, .34, '#d9dee2', METAL, 10); s.g = 'muro'
    s.caja((3.18, -.08, 1.35), (.20, .04, .30), '#20262c', .012, GLOSS); s.caja((3.18, -.105, 1.42), (.10, .01, .06), '#ff4a3a', .004, EMIT, emit=2.2); s.g = 'base'
    # cama a la izquierda (cabecera contra la pared), monitor, mesita y juguetes
    s.g = 'cama'; cx, cy = -2.05, 2.55; s.caja((cx, cy, .46), (2.2, 1.02, .10), '#b9c3c8', .02, METAL); s.cojin((cx, cy, .62), (2.14, 1.0, .26), '#f2f6f8', p=6); s.caja((cx - 1.14, cy, .85), (.07, 1.06, .78), '#8fb0b4', .03, GLOSS); s.caja((cx + 1.14, cy, .66), (.07, 1.06, .44), '#8fb0b4', .03, GLOSS); s.cojin((cx - .80, cy, .80), (.46, .80, .20), '#ffffff', (0, 12, 0)); s.cojin((cx + .34, cy, .72), (1.36, 1.04, .16), '#e0a83a', p=5)
    [s.caja((cx + a * .95, cy + b * .40, .22), (.06, .06, .42), '#8b969c', .01, METAL) for a in (-1, 1) for b in (-1, 1)]; s.g = 'base'
    s.caja((2.75, 3.45, .40), (.60, .48, .80), '#e9e2d0', .02, WOOD); s.torno((2.75, 3.45, .81), [(.08, 0), (.03, .03), (.02, .14)], '#e0a83a', METAL); s.torno((2.75, 3.45, .96), [(.17, 0), (.14, .12), (.09, .22)], '#ffd59a', EMIT, emit=1.7)
    s.g = 'silla'; s.caja((1.35, 2.35, .46), (.56, .56, .08), B, .03, CLOTH); s.caja((1.35, 2.62, .86), (.56, .08, .70), B, .03, CLOTH); [s.caja((1.35 + a * .22, 2.35 + b * .22, .21), (.04, .04, .42), '#8b969c', .01, METAL) for a in (-1, 1) for b in (-1, 1)]; s.g = 'base'
    for x in (-1.6, 1.6): s.caja((x, 1.9, 2.93), (1.5, .40, .04), '#ffffff', .012, EMIT, emit=1.0)
    s.caja((0, -1.5, 2.93), (4.4, .30, .04), '#ffffff', .012, EMIT, emit=1.6)
    # frente del pasillo: bancas y puerta doble
    s.g = 'frente'; s.pared((3.4, -2.8, 0), (-6.8, 0, 0), 2.95, A); s.caja((0, -2.785, .50), (6.8, .03, 1.0), B, .006, WALL); s.caja((0, -2.77, 1.02), (6.8, .05, .06), '#e9e2d0', .012, WOOD); s.caja((-1.6, -2.45, .46), (2.0, .50, .07), N, .02, CLOTH); [s.caja((-1.6 + q * .85, -2.45, .22), (.06, .44, .42), '#8b969c', .012, METAL) for q in (-1, 1)]; s.marco((1.4, -2.77, 1.85), 1.1, .74, '#e9e2d0', 'y', '#7fb0b8'); s.g = 'base'
    # la ciudad de noche, vista desde arriba
    s.g = 'ciudad'; PAL = ['#33425a', '#40395a', '#34505c', '#4c424c', '#2b3b52']
    for k in range(18): edificio(s, (-25 + k * 2.9 + r.uniform(-.4, .4), 17 + r.uniform(0, 4) + 7 * (k % 3), -16), 2.4, 3, r.uniform(8.5, 17.5) + 1.4 * (k % 3), PAL[k % 5], '-y', r, base=False, vent=.80, d_=2.5, lejos=True, prob=.34)
    s.panel((-70, 12, -16), (140, 0, 0), (0, 90, 0), '#141c30', PLAIN, d=7)
    for k in range(420): x, y = r.uniform(-55, 55), r.uniform(34, 95); h = r.uniform(2.5, 8.0) + 9 * r.random() ** 4; cub(s, (x, y, -16 + h / 2), (r.uniform(1.2, 2.4), 1.8, h), '#222c46', caras='yZ', d=9); cub(s, (x + r.uniform(-.4, .4), y - .92, -16 + h * r.uniform(.3, .9)), (.34, .01, .30), '#ffc873' if r.random() < .8 else '#cfe0ff', EMIT, 2.4, caras='y')
    s.g = 'base'
    s.area('noche', (0, 4.4, 1.7), (0, 0, .7), 5.6, 1.8, 60, '#6f94ff'); s.punto('noche', (2.75, 3.40, 1.12), .10, 34, '#ffbf80'); s.area('noche', (0, 1.9, 2.88), (0, 1.9, 0), 4.6, 1.6, 26, '#ffe8cc'); s.area('noche', (0, -1.5, 2.88), (0, -1.5, 0), 5.0, 1.2, 74, '#d8fff2'); s.cielo('noche', .03, '#4a66aa')
    s.emi = {'noche': 1.0}; return s

def panaderia():
    s = Set('panaderia'); s.D = .08; r = random.Random(41); W, M = '#e6c48f', '#8a5636'
    s.panel((-3.0, -2.6, 0), (6.0, 0, 0), (0, 5.0, 0), '#c98f62', TILE); s.panel((-3.0, 2.4, 2.9), (6.0, 0, 0), (0, -5.0, 0), '#f0e2c4', PLAIN, d=.2); s.pared((-3.0, 2.4, 0), (6.0, 0, 0), 2.9, W); s.pared((3.0, 2.4, 0), (0, -5.0, 0), 2.9, W, [(1.2, 3.4, .9, 2.4)]); s.pared((-3.0, -2.6, 0), (0, 5.0, 0), 2.9, W)
    for i in range(25): [s.caja((-2.88 + i * .24, 2.39, .12 + j * .24), (.23, .02, .23), '#f4ead8' if (i + j) % 2 else '#7fb0a8', .008, GLOSS, d=.12) for j in range(5)]
    # estantes con panes
    pan = ['#d99a4e', '#c9823a', '#e0ae66', '#b8702f']
    for z in (1.42, 1.92, 2.42):
        s.caja((-.7, 2.18, z), (3.6, .42, .05), M, .012, WOOD); [s.caja((-.7 + q * 1.6, 2.30, z - .13), (.05, .18, .22), M, .01, WOOD) for q in (-1, 0, 1)]; x = -2.38
        while x < .98:
            k = r.randrange(3); w = (.20, .34, .16)[k]
            if k == 1: s.cojin((x + w / 2, 2.16, z + .10), (w, .24, .16), r.choice(pan), (0, 0, r.uniform(-8, 8)), 2.6, PLAIN, 10); [s.caja((x + w / 2 + (q - 1) * .08, 2.13, z + .178), (.02, .13, .012), '#f0d09a', .004, PLAIN, (0, 0, 28), d=.2) for q in range(3)]
            elif k == 0: s.esf((x + w / 2, 2.15, z + .09), (.10, .11, .075), r.choice(pan), PLAIN, 14)
            else: s.cojin((x + w / 2, 2.16, z + .22), (.09, .09, .44), r.choice(pan), (12, r.uniform(-8, 8), 0), 2.4, PLAIN, 9)
            x += w + .05
    # horno encendido
    s.caja((2.05, 2.02, 1.15), (1.5, .76, 2.3), '#a8543a', .04, PLAIN); s.caja((2.05, 1.63, 1.25), (1.0, .04, .62), '#1b1210', .03, PLAIN); s.caja((2.05, 1.615, 1.14), (.86, .03, .34), '#ff9a3a', .02, EMIT, emit=2.6); s.caja((2.05, 1.60, .52), (1.0, .05, .44), '#5a2f24', .02, METAL); s.caja((2.05, 1.55, .66), (.70, .05, .04), '#c9a45a', .012, METAL)
    # mostrador
    s.g = 'mostrador'; s.caja((-.55, -.10, .46), (3.4, .62, .92), '#a86a42', .025, WOOD); s.caja((-.55, -.10, .94), (3.56, .74, .06), '#f4ead8', .018, GLOSS); [s.caja((-1.95 + i * .70, -.425, .46), (.62, .02, .72), '#bd7c50', .012, WOOD) for i in range(5)]
    for x, n in ((-1.75, 6), (.62, 7)): s.torno((x, -.05, .97), [(.20, 0), (.25, .06), (.27, .13), (.25, .13), (.19, .03)], '#b98a4e', WOOD, 26); [s.esf((x + .13 * math.cos(q * 1.05), -.05 + .13 * math.sin(q * 1.05), 1.12 + .03 * (q % 2)), (.085, .085, .065), pan[q % 4], PLAIN, 14) for q in range(n)]
    s.g = 'base'
    for y in (-.95, .1, 1.15): s.caja((3.0, y, 1.65), (.12, .06, 1.5), '#fbf6ea', .012, WOOD)
    for z in (.9, 1.65, 2.4): s.caja((3.0, .1, z), (.14, 2.2, .06), '#fbf6ea', .012, WOOD)
    s.g = 'frente'; s.pared((3.0, -2.6, 0), (-6.0, 0, 0), 2.9, W); s.g = 'base'
    s.sol('dia', (6.0, -1.6, 4.2), 5.0, '#ffe0a8', 2); s.area('dia', (3.5, .1, 1.7), (0, .2, .8), 2.2, 1.6, 130, '#fff0d4'); s.punto('dia', (2.05, 1.35, 1.15), .12, 22, '#ff9a4a'); s.area('dia', (0, -.4, 2.8), (0, -.2, 0), 3.4, 2.6, 56, '#fff4e4'); s.cielo('dia', .12, '#ffe6c4'); s.emi = {'dia': 1.0}
    return s

SETS = dict(guarida=guarida, estacion=estacion, vidrio=vidrio, panaderia=panaderia)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')): SETS[n]().hornear(spp)
