"""Escenarios de «Mi papá cree que todavía tiene poderes»: avenida con puente de tren, torre (azotea, fachada y ciudad) e incendio.
Uso: python3 engine/blender/sets_heroe.py <avenida|torre|incendio|todos> [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: x derecha, y fondo, z arriba. En three: (x, z, -y)."""
import sys, os, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_redondos import Set, PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL
CALIDA, VIDRIO = '#f3cf8e', '#6f93b5'

def cub(s, c, size, color, mat=PLAIN, emit=0, d=9., caras='xXyYZ'):
    """caja sin redondear (pocas caras) para lo que se ve de lejos o es muy pequeño"""
    x, y, z = c; a, b, h = [v / 2 for v in size]; P = dict(x=((x - a, y + b, z - h), (0, -2 * b, 0), (0, 0, 2 * h)), X=((x + a, y - b, z - h), (0, 2 * b, 0), (0, 0, 2 * h)), y=((x - a, y - b, z - h), (2 * a, 0, 0), (0, 0, 2 * h)), Y=((x + a, y + b, z - h), (-2 * a, 0, 0), (0, 0, 2 * h)), Z=((x - a, y - b, z + h), (2 * a, 0, 0), (0, 2 * b, 0)), z=((x - a, y + b, z - h), (2 * a, 0, 0), (0, -2 * b, 0)))
    for k in caras: s.panel(*P[k], color, mat, emit, d)

def edificio(s, c, w, d, h, color, cara, r, piso=1.15, vent=.95, d_=.7, base=True, prob=.5, tienda=None, marco='#f4ead8', lejos=False):
    """edificio de bloques con ventanas en la cara que mira a `cara` ('+x','-x','+y','-y')"""
    x, y, z0 = c; eje = cara[1]; sg = 1 if cara[0] == '+' else -1; fr = {'+x': 'X', '-x': 'x', '+y': 'Y', '-y': 'y'}[cara]; otras = ('xX' if eje == 'y' else 'yY')
    cub(s, (x, y, z0 + h / 2), (w, d, h), color, WALL, d=d_ * 1.6, caras=otras + ('' if lejos else 'Z')); cub(s, (x, y, z0 + h / 2), (w, d, h), color, WALL, d=d_, caras=fr); s.parts[-1]['sep'] = .22; cub(s, (x, y, z0 + h + .06), (w + .16, d + .16, .20), marco, d=1.6, caras='xXyYZz' if not lejos else fr + otras)
    L = d if eje == 'x' else w; n = max(1, int((L - .3) / vent)); z = z0 + (1.9 if base else .7); k = piso / 1.15
    while z < z0 + h - .75 * k:
        for i in range(n):
            a = -L / 2 + (i + .5) * L / n; on = r.random() < prob; col = CALIDA if on else VIDRIO; m = EMIT if on else GLOSS; e = r.uniform(.6, 1.15) if on else 0; vw, vh = .44 * k, .64 * k; o = .05
            f = (x + sg * (w / 2 + o), y + a, z) if eje == 'x' else (x + a, y + sg * (d / 2 + o), z)
            if not lejos:
                cub(s, (f[0] - sg * .025, f[1], z) if eje == 'x' else (f[0], f[1] - sg * .025, z), (.05, vw + .12, vh + .12) if eje == 'x' else (vw + .12, .05, vh + .12), marco, caras=fr + ('yYZ' if eje == 'x' else 'xXZ')); cub(s, (f[0], f[1], z - vh / 2 - .08), (.16, vw + .2, .06) if eje == 'x' else (vw + .2, .16, .06), marco, caras=fr + 'Z')
            cub(s, (f[0] + (sg * .004 if eje == 'x' else 0), f[1] + (sg * .004 if eje == 'y' else 0), z), (.002, vw, vh) if eje == 'x' else (vw, .002, vh), col, m, e, caras=fr)
        z += piso
    if base and eje == 'x':                                              # local en la planta baja con toldo
        t = tienda or r.choice(['#d9493a', '#2f8f7a', '#e0a02c', '#6a4fa0', '#2f6fae']); xf = x + sg * (w / 2 + .02); cub(s, (xf, y, z0 + .72), (.06, L * .82, 1.15), '#26303e', GLOSS, caras=fr); cub(s, (xf + sg * .03, y + L * .10, z0 + .75), (.05, L * .5, .95), CALIDA, EMIT, .8, caras=fr); u = np.array((0, L * .88 / 9, 0)); v = np.array((-sg * .62, 0, .23)); o = np.array((xf + sg * .62, y - L * .44, z0 + 1.36))
        for q in range(9): s.panel(o + u * q, u if sg > 0 else v, v if sg > 0 else u, '#fff4e2' if q % 2 else t, CLOTH, 0, .3); s.panel(o + u * q - np.array((0, 0, .14)), u if sg > 0 else np.array((0, 0, .14)), np.array((0, 0, .14)) if sg > 0 else u, '#fff4e2' if q % 2 else t, CLOTH, 0, .4)

def carro(s, c, color, giro=0, techo='#2b3444'):
    x, y = c; a = math.radians(giro); R = lambda u, v: (x + u * math.cos(a) - v * math.sin(a), y + u * math.sin(a) + v * math.cos(a)); q = lambda u, v, z: (*R(u, v), z)
    s.caja(q(0, 0, .40), (1.02, 2.1, .42), color, .12, GLOSS, (0, 0, giro), d=.3); s.caja(q(0, .12, .76), (.86, 1.10, .42), techo, .12, GLOSS, (0, 0, giro), d=.3); s.caja(q(0, .12, .97), (.80, .98, .06), color, .03, GLOSS, (0, 0, giro), d=.5)
    for u in (-.46, .46):
        for v in (-.66, .66): s.cil(q(u - .09, v, .21), .21, .18, '#171a21', PLAIN, 18, (0, 90, giro)); s.cil(q(u + (.075 if u > 0 else -.105), v, .21), .10, .03, '#c9ced8', METAL, 12, (0, 90, giro))
    for u in (-.34, .34): s.caja(q(u, -1.05, .44), (.20, .05, .12), '#fff3cf', .03, EMIT, (0, 0, giro), emit=.7); s.caja(q(u, 1.05, .44), (.20, .05, .11), '#ff4a3a', .03, EMIT, (0, 0, giro), emit=.5)

def farol(s, x, y, sg):
    s.cil((x, y, 0), .10, .16, '#2f3a4a', METAL, 14); s.cil((x, y, .1), .045, 3.0, '#3a4658', METAL, 12); s.tubo([(x, y, 3.05), (x - sg * .25, y, 3.28), (x - sg * .70, y, 3.30)], .035, '#3a4658', METAL, 8); s.caja((x - sg * .78, y, 3.26), (.42, .20, .10), '#2f3a4a', .03, METAL); s.caja((x - sg * .78, y, 3.20), (.34, .14, .04), '#ffe2a8', .015, EMIT, emit=3.2)

def arbol(s, x, y, h=2.3, col='#4f9a58', sem=1):
    r = random.Random(sem); s.cil((x, y, 0), .10, h * .55, '#7a5238', WOOD, 12); s.caja((x, y, .05), (.8, .8, .12), '#8f959e', .03)
    for i in range(6): s.caja((x + r.uniform(-.28, .28), y + r.uniform(-.28, .28), h * .62 + i * .17), (r.uniform(.55, .85),) * 2 + (r.uniform(.42, .60),), col, .12, LEAF, (0, 0, r.uniform(0, 90)), d=.25)

def avenida():
    s = Set('avenida'); s.D = .5; r = random.Random(4)
    s.g = 'calle'; s.panel((-4.2, -16, 0), (8.4, 0, 0), (0, 56, 0), '#5b6472', PLAIN, d=.40)
    for sg in (-1, 1):
        s.caja((sg * 5.2, 12, .06), (2.05, 56, .16), '#b9b4ac', .04, PLAIN, d=.40); s.caja((sg * 4.24, 12, .055), (.14, 56, .17), '#d8d3c8', .03, PLAIN, d=.6)
        for i in range(37): cub(s, (sg * 5.2, -15 + i * 1.5, .137), (2.0, .025, .012), '#97928a', caras='Z')
    for i in range(17): cub(s, (0, -14 + i * 3.1, .008), (.14, 1.5, .014), '#f1e6c4', d=.5, caras='Z')
    for i in range(8): cub(s, (-3.5 + i * 1.0, -1.2, .008), (.52, 2.0, .014), '#f3efe6', d=.35, caras='Z')
    s.g = 'casas'; PAL = ['#c9604a', '#d99a4e', '#5f8f8a', '#b7a2c4', '#8f5f56', '#7f93b8', '#d8b98a', '#6f7f6a']; y = -15.5; i = 0
    while y < 36:
        for sg in (-1, 1): L = r.uniform(3.4, 5.2); h = r.uniform(5.5, 10.5) + max(0, y) * .10; edificio(s, (sg * (6.25 + 1.6), y + L / 2, 0), 3.2, L - .12, h, PAL[(i * 3 + (sg > 0) * 2) % 8], '-x' if sg > 0 else '+x', r); i += 1
        y += 4.3
    s.g = 'fondo'
    for k in range(9): edificio(s, (-9 + k * 2.4, 42 + r.uniform(0, 6), 0), 2.3, 3, r.uniform(9, 21), PAL[(k * 5) % 8], '-y', r, base=False, vent=.8, d_=2, lejos=True)
    s.g = 'puente'                                                       # puente del tren que cruza la calle; roto en el medio
    for sg in (-1, 1):
        s.caja((sg * 5.0, 5.4, 3.95), (7.4, 2.3, .55), '#8c6f63', .08, PLAIN, d=.35); s.caja((sg * 5.0, 4.28, 4.32), (7.4, .16, .30), '#a98878', .04, d=.5); s.caja((sg * 5.0, 6.52, 4.32), (7.4, .16, .30), '#a98878', .04, d=.5); s.caja((sg * 4.3, 5.4, 1.85), (.75, 1.9, 3.7), '#9a7c6e', .08, PLAIN, d=.35); s.caja((sg * 4.3, 5.4, 3.55), (1.15, 2.2, .30), '#a98878', .05, d=.5)
        for v in (-.45, .45): s.caja((sg * 5.2, 5.4 + v, 4.27), (7.2, .08, .08), '#c9ced8', .02, METAL, d=1)
        for k in range(5): s.caja((sg * (1.30 + r.uniform(-.12, .15)), 4.5 + k * .45, 3.95 + r.uniform(-.12, .12)), (.42, .42, .42), '#7c6156', .05, PLAIN, (r.uniform(-20, 20), r.uniform(-20, 20), 0), d=.3)
    for (x, y, z, q) in ((-1.9, 4.2, .16, .42), (2.1, 4.7, .13, .34), (1.4, 3.7, .09, .24), (-2.6, 5.2, .12, .30), (-1.2, 6.6, .10, .26)): s.caja((x, y, z), (q, q, q * .8), '#8c6f63', .04, PLAIN, (r.uniform(-15, 15), r.uniform(-15, 15), r.uniform(0, 90)), d=.2)
    s.g = 'cosas'
    for y in (-9, -3.5, 2.2, 9.5, 15, 21): [farol(s, sg * 4.45, y, sg) for sg in (-1, 1)]
    for i, (x, y) in enumerate(((-5.4, -6), (5.4, -.3), (-5.4, 11.5), (5.4, 13), (-5.4, 18), (5.4, 19))): arbol(s, x, y, sem=i)
    for c, col, g in (((-3.45, -7.5), '#e0a02c', 0), ((3.45, -9.5), '#c9483a', 180), ((-3.45, 9.6), '#3f7fae', 0), ((3.45, 10.8), '#e8e2d4', 180), ((3.45, 14.6), '#5f9a6a', 180), ((-3.45, 15.4), '#8a5fa0', 0)): carro(s, c, col, g)
    s.caja((-5.35, -1.9, .72), (.78, .70, 1.15), '#2f8f7a', .06, METAL, d=.2); s.caja((-5.35, -1.9, 1.33), (.92, .84, .12), '#256f60', .04, METAL, d=.3); s.caja((-4.94, -1.9, .82), (.04, .54, .55), '#e9eef4', .02, GLOSS)   # quiosco de periódicos
    s.caja((5.0, -4.6, .62), (.46, .46, .90), '#c9483a', .10, GLOSS, d=.2); s.caja((5.0, -4.6, 1.10), (.50, .50, .16), '#a83a2e', .07, GLOSS)                                                                                                           # buzón
    for x, y in ((-4.7, 1.4), (4.75, 7.0)): s.cil((x, y, .13), .13, .46, '#e0a02c', PLAIN, 16); s.esf((x, y, .60), (.14, .14, .11), '#e0a02c', PLAIN, 14)
    for sg, y in ((1, 3.6), (-1, 6.9)): s.caja((sg * 5.7, y, .58), (.42, 1.5, .07), '#a8744a', .02, WOOD); s.caja((sg * 5.93, y, .86), (.06, 1.5, .34), '#a8744a', .02, WOOD); [s.caja((sg * 5.7, y + v, .34), (.36, .07, .44), '#2f3a4a', .02, METAL) for v in (-.6, .6)]
    s.g = 'base'; s.caja((0, 90, -60), (.1, .1, .1), '#000000', .01)
    s.sol('dia', (-5, -7, 9), 3.1, '#ffe9c9', 5); s.cielo('dia', .95, '#a9ccf5')
    for y in (-9, -3.5, 2.2, 9.5, 15, 21): [s.area('noche', (sg * 3.67, y, 3.16), (sg * 3.4, y, 0), .5, .4, 60, '#ffcf8a') for sg in (-1, 1)]
    s.sol('noche', (4, -5, 9), .16, '#8fb0ff', 8); s.cielo('noche', .055, '#3f5fae'); s.emi = {'dia': .05, 'noche': 1.0}; return s

def torre():
    s = Set('torre'); s.D = .30; r = random.Random(9); G, G2 = '#77808f', '#5d6675'
    s.g = 'techo'; s.panel((-4, 0, 0), (8, 0, 0), (0, 8, 0), '#8d8f94', PLAIN, d=.22)
    for i in range(6): s.caja((-3.4 + i * 1.36, 4, .006), (.03, 8, .012), '#75787e', .003, d=1)
    s.caja((0, .16, .17), (8.2, .42, .34), '#b9bdc4', .05, PLAIN, d=.16); s.caja((0, .16, .37), (8.3, .52, .07), '#d4d7dc', .025, PLAIN, d=.2)
    for sg in (-1, 1): s.caja((sg * 4.0, 4, .17), (.30, 8, .34), '#b9bdc4', .05, d=.3)
    s.caja((0, 8, .17), (8.2, .3, .34), '#b9bdc4', .05, d=.3)
    s.caja((2.35, 5.6, 1.15), (2.1, 1.9, 2.3), '#a8604c', .07, PLAIN, d=.22); s.caja((2.35, 5.6, 2.36), (2.35, 2.15, .14), '#d4d7dc', .04, d=.4); s.caja((2.0, 4.62, .92), (.95, .07, 1.80), '#2f5f6f', .03, METAL, d=.3); s.caja((2.33, 4.56, .92), (.07, .06, .12), '#e8b85a', .02, METAL); s.caja((2.0, 4.60, 2.02), (.5, .10, .10), '#ffe2a8', .03, EMIT, emit=2.2)
    for x, y in ((-2.7, 3.4), (-2.7, 5.2)): s.caja((x, y, .48), (1.35, 1.15, .82), '#c3c8cf', .06, METAL, d=.2); s.cil((x, y, .88), .40, .06, '#4a5260', METAL, 26); [s.caja((x - .69, y - .40 + k * .16, .48), (.02, .09, .60), '#7c848f', .006, d=.5) for k in range(6)]
    s.cil((-.6, 6.6, .5), .85, 1.35, '#a8744a', WOOD, 26); s.torno((-.6, 6.6, 1.85), [(.92, 0), (.90, .05), (.50, .42), (0, .62)], '#6f4a34', WOOD, 26, sub=1); [s.cil((-.6 + .6 * math.cos(a), 6.6 + .6 * math.sin(a), 0), .05, .55, '#3a4658', METAL, 8) for a in (0.8, 2.4, 3.9, 5.5)]
    s.cil((.95, 7.2, 0), .07, 5.4, '#c9483a', METAL, 12); [s.caja((.95, 7.2, z), (.9 - .1 * k, .05, .05), '#e6e8ec', .015, METAL) for k, z in enumerate((3.2, 3.9, 4.6))]; s.esf((.95, 7.2, 5.5), .10, '#ff3a2a', EMIT, 14, emit=4.0); s.tubo([(-2.7, 2.8, .12), (-2.7, 1.2, .12), (-1.2, .9, .12), (1.8, .9, .12), (1.8, 4.6, .12)], .055, '#8f959e', METAL, 8)
    s.g = 'fachada'; H = 44                                              # la torre por fuera (hacia la cámara): vidrio y columnas
    cub(s, (0, .55, -H / 2 - .02), (8.2, 1.0, H), G, d=1.2, caras='xXy')
    for i in range(7): cub(s, (-3.9 + i * 1.3, .02, -H / 2 - .1), (.20, .22, H - .2), '#a4abb6', d=.7, caras='xXy')
    for k in range(int(H / 1.35)):
        z = -.95 - k * 1.35; cub(s, (0, .02, z - .55), (8.0, .14, .16), '#a4abb6', d=1.3, caras='yZ')
        for i in range(6): on = r.random() < .45; cub(s, (-3.25 + i * 1.3, .035, z), (1.02, .07, .92), CALIDA if on else '#48607c', EMIT if on else GLOSS, r.uniform(.5, 1.1) if on else 0, caras='y')
    s.g = 'ciudad'; PAL = ['#5f6f8c', '#7a6a86', '#4f7480', '#86705f', '#6a7a6f', '#8a5f62']
    s.panel((-70, -80, -H), (140, 0, 0), (0, 150, 0), '#39424f', PLAIN, d=5)
    for sg, y0, y1 in ((-1, -9, -62), (1, 14, 60)):                      # hacia la cámara (abajo) y detrás de la azotea
        y = y0; n = 0
        while abs(y) < abs(y1):
            x = -44 + r.uniform(0, 3)
            while x < 44:
                w = r.uniform(3.6, 6.4); h = r.uniform(12, 33) if sg < 0 else r.uniform(26, 46)
                if sg < 0 and abs(x) < 5 and y > -30: h = r.uniform(5, 11)
                lej = abs(y) > 34; edificio(s, (x + w / 2, y, -H), w - .6, 4.6, h, PAL[(n * 3) % 6], '+y' if sg < 0 else '-y', r, base=False, piso=3.0 if lej else 1.9, vent=2.6 if lej else 1.6, d_=6, prob=.62, lejos=True); x += w + r.uniform(.2, 1.8); n += 1
            y += sg * r.uniform(8, 10)
    for sg in (-1, 1):
        for k in range(6): h = r.uniform(24, 44); edificio(s, (sg * r.uniform(9.5, 13), -2 + k * 6.4 - 6, -H), 5, 5, h, PAL[k], '-x' if sg > 0 else '+x', r, base=False, piso=1.7, vent=1.4, d_=5, prob=.6, lejos=True)
    for i in range(26): cub(s, (-60 + i * 4.8, -7, -H + .15), (.5, 1.1, .3), ('#ffdf9a', '#ff5a4a')[i % 2], EMIT, 1.4)
    s.g = 'base'; s.caja((0, 90, -90), (.1, .1, .1), '#000000', .01)
    s.sol('noche', (5, -4, 9), .34, '#9fb8ff', 5); s.cielo('noche', .13, '#3a55a8'); s.area('noche', (0, -7, -16), (0, 0, -2), 16, 8, 900, '#ffb870'); s.area('noche', (2.0, 4.2, 2.0), (1.6, 2.4, 0), .5, .2, 16, '#ffd89a')
    s.sol('alba', (-7, -10, 4.2), 3.0, '#ffc48a', 4); s.cielo('alba', .85, '#c7bff0'); s.emi = {'noche': 1.0, 'alba': .05}; return s

def incendio():
    s = Set('incendio'); s.D = .13; r = random.Random(3); P = '#8a6a58'
    s.panel((-2.9, -2.8, 0), (5.8, 0, 0), (0, 6.0, 0), '#6b4a36', WOOD); s.pared((-2.9, 3.2, 0), (5.8, 0, 0), 3.2, P, [(1.0, 2.2, .95, 2.35), (3.9, 4.9, 0, 2.2)]); s.pared((-2.9, -2.8, 0), (0, 6.0, 0), 3.2, P); s.pared((2.9, 3.2, 0), (0, -6.0, 0), 3.2, P)
    for i in range(14): s.caja((-2.86, -2.5 + i * .44, 1.6), (.02, .05, 3.2), '#7a5a4a', .006, d=.6); s.caja((2.86, -2.5 + i * .44, 1.6), (.02, .05, 3.2), '#7a5a4a', .006, d=.6)
    for sg in (-1, 1): s.caja((sg * 2.86, .2, .10), (.06, 6, .20), '#4a3226', .015, WOOD)
    s.caja((-1.3, 3.18, .92), (1.4, .16, .08), '#4a3226', .02, WOOD); [s.caja((x, 3.17, 1.65), (.09, .12, 1.5), '#4a3226', .02, WOOD) for x in (-1.92, -1.3, -.68)]; s.caja((-1.3, 3.45, 1.65), (1.3, .05, 1.5), '#ff8a2a', .01, EMIT, emit=2.2); s.caja((1.5, 3.6, 1.1), (1.1, .05, 2.3), '#ff6a1a', .01, EMIT, emit=1.6)
    for i, y in enumerate((-2.0, -.9, .2, 1.3, 2.4)): s.caja((-1.4 if i == 1 else (1.35 if i == 3 else 0), y, 3.05), (2.9 if i in (1, 3) else 5.8, .22, .26), '#3f2a20', .03, WOOD, (0, 4 if i in (1, 3) else 0, 0))
    for (x, y, z, l, e) in ((1.75, 1.65, .62, 2.6, (0, 24, 32)), (2.0, 1.0, .34, 1.9, (0, 10, -40)), (-2.1, 1.9, .55, 2.3, (0, -32, 20))): s.caja((x, y, z), (l, .22, .24), '#33221a', .03, WOOD, e)
    for i in range(26): a = r.uniform(.05, .20); s.caja((r.choice((-1, 1)) * r.uniform(1.0, 2.7), r.uniform(-1.6, 3.0), a * .4), (a * 1.6, a * 1.3, a), r.choice(('#4a3a34', '#2b211d', '#7a5a4a')), .02, PLAIN, (r.uniform(-20, 20), r.uniform(-20, 20), r.uniform(0, 90)))
    s.caja((-2.2, -.2, .32), (1.1, 1.9, .30), '#5a3d2e', .04, WOOD); s.cojin((-2.2, -.2, .54), (1.02, 1.8, .24), '#a85a4a', p=5); s.cojin((-2.2, .50, .72), (.62, .36, .16), '#d8c4a8', p=3); s.caja((-2.2, .78, .62), (1.15, .09, .95), '#5a3d2e', .04, WOOD)
    s.caja((2.45, -.9, .55), (.62, 1.0, 1.1), '#5a3d2e', .03, WOOD); [s.caja((2.12, -.9, .28 + k * .34), (.04, .9, .28), '#6f4c38', .02, WOOD) for k in range(3)]
    s.g = 'base'; s.caja((0, 90, -60), (.1, .1, .1), '#000000', .01)
    for x, y, z, e in ((-1.3, 3.0, 1.0, 70), (1.5, 2.9, .5, 70), (-2.4, 1.6, .7, 45), (2.4, .4, .5, 45), (0, 2.6, 2.8, 40), (-2.2, -2.2, .6, 30), (2.0, -2.4, .7, 25)): s.punto('fuego', (x, y, z), .22, e, '#ff7a2a')
    s.cielo('fuego', .02, '#ff6a3a'); s.punto('poder', (0, -.1, .95), .30, 170, '#ffd27a'); s.cielo('poder', .05, '#ffd9a0'); s.emi = {'fuego': .6, 'poder': 0}; return s

SETS = dict(avenida=avenida, torre=torre, incendio=incendio)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')): SETS[n]().hornear(spp)
