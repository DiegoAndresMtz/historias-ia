"""Escenarios de «Nunca me des la mano»: apartamento de Gael (ventanal con la ciudad), cuarto de hospital y pasillo de urgencias.
Uso: python3 engine/blender/sets_mano.py <apto|hospital|urgencias|todos> [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: x derecha, y fondo, z arriba. En three: (x, z, -y). Medidas para los muñecos de bloques (1,75 de alto)."""
import sys, os, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_redondos import Set, PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL
from sets_heroe import cub, edificio

def apto():
    s = Set('apto'); s.D = .085; W = '#54646e'; W2 = '#465560'; r = random.Random(7)
    s.panel((-3.6, -3.6, 0), (7.2, 0, 0), (0, 6.6, 0), '#6a4a38', WOOD); s.panel((-3.6, 3.0, 3.2), (7.2, 0, 0), (0, -6.6, 0), '#59646c', PLAIN, d=.2)
    s.pared((-3.6, 3.0, 0), (7.2, 0, 0), 3.2, W, [(.7, 4.6, .45, 2.75)]); s.pared((3.6, 3.0, 0), (0, -6.6, 0), 3.2, W2, [(2.15, 3.35, 0, 2.38)])
    s.pared((-3.6, -3.6, 0), (0, 6.6, 0), 3.2, W2)
    # ventanal
    for x in (-2.9, -1.6, -.3, 1.0): s.caja((x, 3.0, 1.6), (.07, .14, 2.34), '#20262c', .015, METAL)
    for z in (.45, 2.75): s.caja((-.95, 3.0, z), (4.0, .16, .08), '#20262c', .015, METAL)
    s.caja((-.95, 2.88, .43), (4.1, .30, .05), '#cfc6b6', .015)
    s.tubo([(-3.3, 2.84, 2.95), (-1, 2.84, 2.96), (1.45, 2.84, 2.95)], .018, '#c99a4b', METAL)
    for x0 in (-3.32, .98):
        for i in range(8): s.torno((x0 + i * .062, 2.80 + .022 * (i % 2), .06), [(.040, 0), (.034, .7), (.034, 2.1), (.026, 2.88)], '#7d2f36', CLOTH, 10, sub=3)
    for y in (2.985,): s.caja((0, y - .01, .07), (7.2, .03, .14), '#2f3a42', .01)
    s.caja((-3.585, -.3, .07), (.03, 6.6, .14), '#2f3a42', .01); s.caja((3.585, 1.95, .07), (.03, 2.1, .14), '#2f3a42', .01); s.caja((3.585, -1.98, .07), (.03, 3.2, .14), '#2f3a42', .01)
    # puerta y corredor de afuera
    for y in (-.40, .90): s.caja((3.6, y, 1.2), (.16, .10, 2.42), '#241d1a', .015, WOOD)
    s.caja((3.6, .25, 2.42), (.16, 1.40, .10), '#241d1a', .015, WOOD); s.g = 'puerta'; s.caja((3.62, .25, 1.18), (.07, 1.19, 2.34), '#5b2a2e', .015, WOOD)
    for z in (.62, 1.70): s.caja((3.585, .25, z), (.02, .80, .78), '#6b3338', .012, WOOD)
    s.esf((3.55, -.18, 1.12), .045, '#e9c46a', METAL); s.g = 'base'
    s.panel((5.4, 1.6, 0), (0, -3.4, 0), (0, 0, 3), '#a89880'); s.panel((3.62, 1.6, 0), (1.8, 0, 0), (0, 0, 3), '#a89880'); s.panel((5.4, -1.8, 0), (-1.8, 0, 0), (0, 0, 3), '#a89880'); s.panel((3.6, -1.8, 0), (1.8, 0, 0), (0, 3.4, 0), '#7a5a48', TILE); s.panel((3.6, 1.6, 3), (1.8, 0, 0), (0, -3.4, 0), '#d8ccb8', PLAIN, d=.2)
    # mesa, sillas y lámpara colgante
    s.g = 'mesa'; s.caja((0, 0, .80), (2.0, 1.05, .07), '#8a5a3c', .02, WOOD)
    for x in (-.88, .88):
        for y in (-.42, .42): s.caja((x, y, .38), (.09, .09, .77), '#4a2f22', .015, WOOD)
    s.caja((0, 0, .72), (1.8, .86, .08), '#5a3a2a', .012, WOOD)
    s.g = 'sillas'
    for sg in (-1, 1):
        x = sg * 1.38; s.caja((x, 0, .47), (.50, .52, .07), '#33424c', .03, CLOTH); s.caja((x + sg * .23, 0, .86), (.06, .50, .72), '#33424c', .03, CLOTH)
        for dx in (-.2, .2):
            for dy in (-.2, .2): s.caja((x + dx, dy, .22), (.045, .045, .44), '#2a1d17', .01, WOOD)
    s.g = 'lampara'; s.tubo([(0, 0, 3.2), (0, 0, 2.9), (0, 0, 2.62)], .010, '#15181c'); s.torno((0, 0, 2.30), [(.34, 0), (.33, .02), (.20, .20), (.07, .30), (.03, .34)], '#26323a', METAL, 32); s.esf((0, 0, 2.33), .085, '#ffdca0', EMIT, emit=3.2); s.g = 'base'
    s.cil((0, 0, 0), 1.95, .015, '#5f2a30', CLOTH, 60, b=.006); s.cil((0, 0, .012), 1.72, .008, '#7d3a3e', CLOTH, 60, b=.004); s.cil((0, 0, .017), 1.58, .006, '#5f2a30', CLOTH, 60, b=.003)
    # sofá oscuro bajo el ventanal
    sx, sy = -1.85, 2.15; s.cojin((sx, sy, .28), (2.3, .92, .42), '#2f5560'); s.cojin((sx, sy + .36, .66), (2.3, .30, .78), '#2f5560')
    for x in (-1.12, 1.12): s.cojin((sx + x, sy - .02, .46), (.30, .96, .60), '#2f5560')
    for x in (-.52, .52): s.cojin((sx + x, sy - .06, .52), (1.0, .76, .24), '#3a6672')
    s.cojin((sx - .72, sy + .02, .78), (.44, .18, .44), '#c98a3a', (14, 8, 6)); s.cojin((sx + .74, sy + .02, .78), (.44, .18, .44), '#7d3a3e', (14, -10, -5))
    # aparador con premios y lámpara
    s.caja((2.35, 2.68, .48), (2.1, .52, .86), '#4a2f22', .02, WOOD)
    for i in range(3): s.caja((1.68 + i * .67, 2.41, .48), (.62, .02, .72), '#5c3c2c', .012, WOOD); s.esf((1.68 + i * .67, 2.39, .62), .022, '#e9c46a', METAL, 10)
    def copa(x, h, c='#e0a83a'): s.caja((x, 2.66, .95), (.16, .16, .08), '#22262c', .012); s.torno((x, 2.66, .99), [(.05, 0), (.018, .05), (.018, h * .45), (.05, h * .52), (.09, h * .75), (.10, h), (.085, h * .99), (.03, h * .60)], c, METAL, 22, sub=3)
    copa(1.55, .42); copa(1.86, .30, '#cfd5dc'); copa(2.14, .36); s.torno((2.95, 2.68, .91), [(.0, 0), (.10, 0), (.12, .10), (.05, .24), (.02, .28)], '#2f5560', GLOSS); s.torno((2.95, 2.68, 1.20), [(.20, 0), (.17, .14), (.12, .28)], '#ffd59a', EMIT, emit=1.7)
    for x, z, w, h in ((1.70, 1.95, .52, .66), (2.32, 2.02, .44, .56), (2.90, 1.98, .46, .60)): s.marco((x, 2.985, z), w, h, '#c99a4b', fondo='#efe6d2')
    s.planta((-3.15, .95, 0), 1.0, '#2f6f52', '#cfc6b6', 16, 9); s.planta((3.1, -2.4, 0), 1.0, '#2f6f52', '#7d2f36', 16, 5)
    # frente: cocina abierta (se ve en los contraplanos)
    s.g = 'frente'; s.pared((3.6, -3.6, 0), (-7.2, 0, 0), 3.2, W); s.caja((-1.2, -3.25, .46), (3.6, .62, .92), '#2f3f49', .02, WOOD); s.caja((-1.2, -3.24, .95), (3.68, .68, .06), '#d8d0c2', .02, GLOSS)
    for i in range(6): s.caja((-2.7 + i * .60, -2.93, .50), (.55, .02, .74), '#3b4f5b', .012, WOOD)
    for z in (1.75, 2.25): s.caja((-1.2, -3.44, z), (3.2, .28, .05), '#8a5a3c', .012, WOOD)
    for i in range(9): s.torno((-2.55 + i * .33, -3.44, 1.78 + (.5 if i % 2 else 0)), [(0, 0), (.055, 0), (.065, .02), (.06, .13), (.05, .14)], ['#c98a3a', '#cfd5dc', '#7d3a3e', '#2f5560'][i % 4], GLOSS, 16, sub=2)
    s.torno((-.3, -3.2, .98), [(0, 0), (.09, 0), (.11, .08), (.10, .16), (.04, .20)], '#7d2f36', GLOSS); s.punto('noche', (-1.2, -3.1, 1.60), .15, 10, '#ffcf9e'); s.g = 'base'
    # ciudad de afuera (piso alto)
    s.g = 'ciudad'; PAL = ['#39465a', '#4a4258', '#3b5560', '#574a52', '#2f3f55']
    for k in range(17): edificio(s, (-19 + k * 2.4 + r.uniform(-.4, .4), 15 + r.uniform(0, 5) + 8 * (k % 2), -16), 2.2, 3, r.uniform(12, 25), PAL[k % 5], '-y', r, base=False, vent=.78, d_=2.5, lejos=True, prob=.42)
    s.g = 'base'
    s.punto('noche', (0, 0, 2.10), .12, 95, '#ffc98c'); s.area('noche', (-.95, 3.5, 1.9), (-.8, 0, .7), 3.8, 2.2, 60, '#6f94ff'); s.punto('noche', (2.95, 2.68, 1.34), .10, 20, '#ffbf80'); s.area('noche', (4.6, .2, 2.7), (4.6, .2, 0), 1, 1.6, 30, '#ffe2b4'); s.cielo('noche', .03, '#5570aa')
    s.sol('tarde', (-5.0, 9.0, 3.6), 7.5, '#ff9a4a', 2); s.area('tarde', (-.95, 3.5, 1.9), (-.4, -1, .5), 3.8, 2.2, 150, '#ffb27a'); s.punto('tarde', (0, 0, 2.10), .12, 26, '#ffd2a0'); s.area('tarde', (4.6, .2, 2.7), (4.6, .2, 0), 1, 1.6, 34, '#ffe2b4'); s.cielo('tarde', .10, '#c9a0b8')
    s.emi = {'noche': 1.0, 'tarde': .5}
    return s

def hospital():
    s = Set('hospital'); s.D = .085; A = '#cfe0dc'; B = '#7fa9a8'
    def muro(o, u, hu=()):
        s.pared(o, u, 3.0, A, hu); L = np.linalg.norm(u); t = np.array(u, float) / L; n = np.cross(t, [0, 0, 1.0]); xs = [0]
        for h in sorted(hu): xs += [h[0], h[1]] if h[2] < .5 else []
        xs.append(L)
        for a, b in zip(xs[::2], xs[1::2]):
            c = np.array(o, float) + t * (a + b) / 2; X = abs(t[0]) > .5; s.caja(c + n * .010 + [0, 0, .50], (b - a, .022, 1.0) if X else (.022, b - a, 1.0), B, .006, WALL); s.caja(c + n * .03 + [0, 0, 1.03], (b - a, .06, .07) if X else (.06, b - a, .07), '#e9e2d0', .016, WOOD)
    s.panel((-3.2, -3.0, 0), (6.4, 0, 0), (0, 5.4, 0), '#c9d3d3', TILE); s.panel((-3.2, 2.4, 3.0), (6.4, 0, 0), (0, -5.4, 0), '#eef2f0', PLAIN, d=.2)
    muro((-3.2, 2.4, 0), (6.4, 0, 0), [(4.0, 5.7, 1.05, 2.45)]); muro((-3.2, -3.0, 0), (0, 5.4, 0)); muro((3.2, 2.4, 0), (0, -5.4, 0), [(2.4, 3.8, 0, 2.38)])
    for x in (.8, 1.65, 2.5): s.caja((x, 2.4, 1.75), (.05, .12, 1.42), '#ffffff', .012)
    for z in (1.05, 2.45): s.caja((1.65, 2.4, z), (1.76, .14, .06), '#ffffff', .012)
    for i in range(14): s.caja((1.65, 2.34, 1.14 + i * .095), (1.62, .055, .010), '#f3f6f6', .004, e=(28, 0, 0))
    for y in (-.05, -1.45): s.caja((3.2, y, 1.19), (.14, .08, 2.40), '#e9e2d0', .015, WOOD)
    s.caja((3.2, -.75, 2.42), (.14, 1.5, .08), '#e9e2d0', .015, WOOD); s.panel((5.0, .6, 0), (0, -2.8, 0), (0, 0, 3), '#bcd0cc'); s.panel((3.2, -2.2, 0), (1.8, 0, 0), (0, 2.8, 0), '#c9d3d3', TILE); s.panel((3.22, .6, 0), (1.8, 0, 0), (0, 0, 3), '#bcd0cc')
    # cama de lado, cabecera a la izquierda
    s.g = 'cama'; cy = .70; s.caja((0, cy, .52), (2.35, 1.06, .10), '#b9c3c8', .02, METAL); s.cojin((0, cy, .68), (2.28, 1.04, .26), '#f2f6f8', p=6); s.caja((-1.22, cy, .95), (.07, 1.10, .80), '#8fb0b4', .03, GLOSS); s.caja((1.22, cy, .76), (.07, 1.10, .50), '#8fb0b4', .03, GLOSS); s.cojin((-.88, cy, .84), (.52, .84, .20), '#ffffff', (0, 12, 0))
    for x in (-1.0, 1.0):
        for y in (-.40, .40): s.caja((x, cy + y, .28), (.06, .06, .44), '#8b969c', .01, METAL); s.cil((x - .03, cy + y - .02, .0), .07, .06, '#2b3138', PLAIN, 14, b=.012)
    s.g = 'base'
    # monitor, suero, mesita y cortina
    s.cil((-1.95, 1.75, 0), .22, .05, '#8b969c', METAL, 22); s.cil((-1.95, 1.75, .04), .028, 1.35, '#b9c3c8', METAL, 12); s.caja((-1.95, 1.70, 1.62), (.72, .20, .52), '#dfe6e8', .035, GLOSS); s.caja((-1.95, 1.594, 1.64), (.62, .012, .40), '#0d1f1c', .008, GLOSS)
    s.cil((-1.45, -.05, 0), .20, .04, '#8b969c', METAL, 20); s.cil((-1.45, -.05, .03), .018, 2.15, '#c9d1d6', METAL, 10); s.tubo([(-1.63, -.05, 2.16), (-1.45, -.05, 2.20), (-1.27, -.05, 2.16)], .012, '#c9d1d6', METAL, 8); s.cojin((-1.27, -.05, 1.94), (.17, .07, .30), '#dff0f6', p=4, mat=GLOSS); s.tubo([(-1.27, -.05, 1.80), (-1.25, .0, 1.35), (-1.0, .30, 1.05), (-.72, .42, .90)], .007, '#e8f2f6', GLOSS, 6)
    s.caja((-2.55, .55, .42), (.52, .46, .80), '#e9e2d0', .02, WOOD); s.torno((-2.55, .55, .82), [(0, 0), (.06, 0), (.045, .10), (.055, .22), (.04, .23)], '#7d3a3e', GLOSS); [s.esf((-2.55 + dx, .55 + dy, 1.16 + dz), .06, c, LEAF, 12) for dx, dy, dz, c in ((-.07, 0, 0, '#e0a83a'), (.06, .03, .03, '#e2574c'), (0, -.05, .07, '#f2f2f2'))]
    s.tubo([(-3.1, 1.95, 2.55), (-1.6, 1.98, 2.55), (0, 1.95, 2.55)], .014, '#c9d1d6', METAL)
    for i in range(12): s.torno((-3.05 + i * .072, 1.95 + .024 * (i % 2), .25), [(.044, 0), (.036, .7), (.036, 1.7), (.028, 2.26)], '#4f9a98', CLOTH, 10, sub=3)
    s.caja((2.3, 1.7, .46), (.56, .56, .08), '#4f9a98', .03, CLOTH); s.caja((2.3, 1.98, .84), (.56, .08, .68), '#4f9a98', .03, CLOTH)
    for dx in (-.22, .22):
        for dy in (-.22, .22): s.caja((2.3 + dx, 1.7 + dy, .21), (.04, .04, .42), '#8b969c', .01, METAL)
    for x in (-1.3, 1.3): s.caja((x, .4, 2.98), (1.5, .42, .04), '#ffffff', .012, EMIT, emit=1.8)
    s.area('dia', (0, .2, 2.9), (0, .2, 0), 4.6, 3.2, 170, '#f2fbff'); s.area('dia', (1.65, 2.8, 1.8), (.6, 0, .6), 1.6, 1.3, 90, '#dcecff'); s.cielo('dia', .10, '#dcecff'); s.area('dia', (4.1, -.8, 2.8), (4.1, -.8, 0), 1.2, 1.6, 34, '#ffffff')
    s.area('noche', (1.65, 2.8, 1.8), (0, 0, .6), 1.6, 1.3, 46, '#5f8cff'); s.punto('noche', (-1.1, 2.0, 2.1), .10, 24, '#ffd0a0'); s.area('noche', (4.1, -.8, 2.8), (4.1, -.8, 0), 1.2, 1.6, 60, '#d8fff2'); s.punto('noche', (-1.95, 1.4, 1.65), .10, 4, '#6fffc0'); s.cielo('noche', .03, '#4a66aa')
    s.emi = {'dia': .8, 'noche': .06}
    return s

def urgencias():
    s = Set('urgencias'); s.D = .10; A = '#c3d6d4'; B = '#6f9c9e'; L = 19.0; y0 = -4.0
    s.panel((-1.75, y0, 0), (3.5, 0, 0), (0, L, 0), '#b7c4c6', TILE); s.panel((-1.75, y0 + L, 3.0), (3.5, 0, 0), (0, -L, 0), '#e6ecec', PLAIN, d=.25)
    for sg in (-1, 1):
        o = (-1.75, y0, 0) if sg < 0 else (1.75, y0 + L, 0); s.pared(o, (0, -sg * L, 0), 3.0, A); s.caja((sg * 1.735, y0 + L / 2, .52), (.03, L, 1.04), B, .008, WALL); s.caja((sg * 1.70, y0 + L / 2, 1.08), (.07, L, .09), '#e9e2d0', .02, WOOD)
        for k in range(5):
            y = -1.8 + k * 3.2 + (1.4 if sg > 0 else 0); s.caja((sg * 1.70, y, 1.17), (.10, 1.12, 2.34), '#e9e2d0', .015, WOOD); s.caja((sg * 1.655, y, 1.15), (.06, .96, 2.24), '#4f8f94', .015, WOOD); s.caja((sg * 1.622, y, 1.62), (.02, .34, .52), '#cfeaf2', .008, EMIT, emit=.55); s.esf((sg * 1.60, y - .36, 1.08), .035, '#d7dde0', METAL, 12)
    for k in range(9): s.caja((0, y0 + 1.2 + k * 2.1, 2.985), (.62, 1.25, .04), '#ffffff', .012, EMIT, emit=2.0)
    ye = y0 + L; s.pared((-1.75, ye, 0), (3.5, 0, 0), 3.0, A, [(.45, 3.05, 0, 2.4)]); s.g = 'doble'
    for sg in (-1, 1): s.caja((sg * .65, ye - .02, 1.19), (1.27, .06, 2.36), '#dfe6e6', .015, GLOSS); s.caja((sg * .52, ye - .06, 1.60), (.36, .02, .62), '#ffe9c4', .01, EMIT, emit=1.3); s.caja((sg * .16, ye - .07, 1.05), (.05, .04, .40), '#8b969c', .012, METAL); s.caja((sg * .65, ye - .06, .32), (1.1, .02, .34), '#8b969c', .01, METAL)
    s.g = 'base'; s.caja((0, ye - .12, 2.66), (1.5, .16, .34), '#b52a2a', .03, EMIT, emit=1.6)
    for y in (1.0, 6.2): s.caja((-1.28, y, .46), (.52, 1.5, .08), '#4f8f94', .03, CLOTH); s.caja((-1.55, y, .80), (.07, 1.5, .62), '#4f8f94', .03, CLOTH); [s.caja((-1.28 + dx, y + dy, .22), (.05, .05, .44), '#8b969c', .01, METAL) for dx in (-.2, .2) for dy in (-.66, .66)]
    s.planta((1.35, 3.4, 0), .9, '#2f6f52', '#e9e2d0', 13, 8)
    for k in range(9): s.area('noche', (0, y0 + 1.2 + k * 2.1, 2.90), (0, y0 + 1.2 + k * 2.1, 0), .7, 1.2, 17 if k % 3 != 1 else 5, '#dff6ff')
    s.area('noche', (0, ye - .35, 2.6), (0, ye - 3, .6), 1.4, .3, 22, '#ff3a30'); s.cielo('noche', .03, '#8fb4d0'); s.emi = {'noche': .7}
    return s

SETS = dict(apto=apto, hospital=hospital, urgencias=urgencias)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')): SETS[n]().hornear(spp)
