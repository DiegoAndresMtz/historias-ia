"""Escenarios de «Necesito que me creas»: salón de clase, mansión de la colina, casa de las mamás (con escalera o con piano), barrio (dos fachadas y la colina) y la cima vacía.
Uso: python3 engine/blender/sets_creeme.py <aula|mansion|hogar|casita|barrio|colina|todos> [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: x derecha, y fondo, z arriba. En three: (x, z, -y). Medidas para los muñecos de bloques (1,75 de alto)."""
import sys, os, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_redondos import Set, PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL
from sets_heroe import cub, arbol
from sets_avion import terreno, mezcla, ruido2

def sofa(s, x, y, w, c, c2, coj=('#c98a3a', '#7d3a3e')):                 # mira hacia el frente (-y); asiento a .50
    s.cojin((x, y, .27), (w, .94, .42), c); s.cojin((x, y + .38, .66), (w, .30, .80), c)
    for sg in (-1, 1): s.cojin((x + sg * (w / 2 - .02), y - .02, .46), (.30, .98, .62), c); s.cojin((x + sg * w * .22, y - .08, .50), (w * .43, .76, .22), c2)
    s.cojin((x - w * .33, y + .16, .76), (.42, .18, .42), coj[0], (14, 8, 6)); s.cojin((x + w * .34, y + .16, .76), (.42, .18, .42), coj[1], (14, -10, -5))
def cortina(s, x0, n, y, z0, h, c, sg=1):
    for i in range(n): s.torno((x0 + sg * i * .064, y + .022 * (i % 2), z0), [(.042, 0), (.036, h * .25), (.036, h * .75), (.027, h)], c, CLOTH, 10, sub=3)
def puerta(s, x, y, w, h, c, c2, marco, prof=.16):                         # marco fijo y hoja en el grupo «puerta»; bisagra en x + w/2
    g = s.g
    for sg in (-1, 1): s.caja((x + sg * (w / 2 + .05), y, h / 2), (.10, prof + .02, h), marco, .015, WOOD)
    s.caja((x, y, h + .05), (w + .20, prof + .02, .10), marco, .015, WOOD); s.g = 'puerta' if g == 'base' else 'puerta' + g; s.caja((x, y, h / 2 - .005), (w - .02, .07, h - .02), c, .015, WOOD)
    for z, k in ((h * .27, .36), (h * .70, .36)):
        for sg in (-1, 1): s.caja((x, y + sg * .036, z), (w * .68, .02, h * k), c2, .012, WOOD)
    for sg in (-1, 1): s.esf((x - w / 2 + .10, y + sg * .075, h * .47), .042, '#e9c46a', METAL)
    s.g = g

def aula():
    s = Set('aula'); s.D = .09
    s.panel((-3.4, -3.0, 0), (6.8, 0, 0), (0, 5.6, 0), '#b98a5c', WOOD); s.panel((-3.4, 2.6, 3.1), (6.8, 0, 0), (0, -5.6, 0), '#efe8d8', PLAIN, d=.2)
    s.pared((-3.4, 2.6, 0), (6.8, 0, 0), 3.1, '#d9c79a'); s.pared((3.4, 2.6, 0), (0, -5.6, 0), 3.1, '#d9c79a'); s.pared((-3.4, -3.0, 0), (0, 5.6, 0), 3.1, '#d9c79a', [(2.0, 4.8, .95, 2.6)])
    s.caja((0, 2.585, .06), (6.8, .03, .12), '#8a6a44', .01, WOOD)
    s.caja((-.1, 2.55, 1.72), (3.5, .07, 1.62), '#8a5a34', .02, WOOD); s.caja((-.1, 2.51, 1.72), (3.3, .03, 1.44), '#2f5f4e', .01, PLAIN, d=.06); s.caja((-.1, 2.46, .92), (3.2, .10, .05), '#8a5a34', .01, WOOD)
    for x, c in ((-.9, '#ffffff'), (-.7, '#ffe08a'), (.9, '#ffffff')): s.caja((x, 2.44, .96), (.10, .02, .02), c, .006)
    for y in (-.95, -.05, .85, 1.75): s.caja((-3.4, y, 1.78), (.12, .06, 1.66), '#fbf6ea', .012)
    for z in (.95, 1.78, 2.6): s.caja((-3.4, .4, z), (.14, 2.8, .06), '#fbf6ea', .012)
    s.caja((1.55, 1.65, .74), (1.5, .70, .06), '#a8743f', .015, WOOD); s.caja((1.55, 1.36, .40), (1.4, .03, .66), '#94632f', .012, WOOD); [s.caja((1.55 + a * .66, 1.65 + b * .28, .36), (.07, .07, .72), '#7a4f28', .012, WOOD) for a in (-1, 1) for b in (-1, 1)]
    for i, c in enumerate(('#c9483a', '#2f6fae', '#e0a02c')): s.caja((1.95, 1.70, .79 + i * .05), (.34, .24, .045), c, .008, WOOD, (0, 0, i * 9 - 8))
    s.esf((1.15, 1.62, .84), .065, '#d9382e', GLOSS); s.torno((.98, 1.75, .77), [(.06, 0), (.02, .02), (.02, .08), (0, .09)], '#c99a4b', METAL); s.esf((.98, 1.75, .98), .13, '#4f8fc0', GLOSS, 24)
    s.g = 'pupitres'
    for x, y in ((-1.5, -.7), (.1, -.9), (1.7, -.6), (-2.3, .5)):
        s.caja((x, y, .56), (.72, .50, .05), '#c98f55', .015, WOOD); [s.caja((x + a * .31, y + b * .19, .28), (.04, .04, .54), '#6b7683', .01, METAL) for a in (-1, 1) for b in (-1, 1)]
    s.g = 'base'
    for x, z, c in ((2.35, 2.35, '#e2574c'), (2.75, 1.95, '#4f9a98'), (2.35, 1.55, '#e0a02c'), (-2.55, 2.2, '#7a4fa0'), (-2.6, 1.65, '#5f9a6a')): s.caja((x, 2.58, z), (.34, .012, .30), '#fbf6ea', .003); s.caja((x, 2.57, z), (.24, .012, .18), c, .003)
    s.planta((-2.8, 2.1, 0), .8, '#3f8f52', '#d9764a', 14, 3)
    s.sol('dia', (-6.0, 1.0, 4.4), 6.0, '#ffd9a0', 2); s.area('dia', (-3.9, .4, 1.9), (0, .2, .8), 2.6, 1.6, 170, '#ffe9c4'); s.area('dia', (0, -.5, 3.0), (0, 0, 0), 4, 3, 90, '#fff4e0'); s.cielo('dia', .12, '#ffe9cf'); s.emi = {'dia': 1}
    return s

def mansion():
    s = Set('mansion'); s.D = .09; V, V2, O = '#27473f', '#1f3a34', '#d9a83e'
    s.panel((-4.5, -3.8, 0), (9, 0, 0), (0, 7.2, 0), '#d8cdb8', TILE); s.panel((-4.5, 3.4, 3.7), (9, 0, 0), (0, -7.2, 0), '#cfc3a8', PLAIN, d=.2)
    s.pared((-4.5, 3.4, 0), (9, 0, 0), 3.7, V, [(.55, 3.05, .45, 3.05), (5.95, 7.15, 0, 2.45)]); s.pared((4.5, 3.4, 0), (0, -7.2, 0), 3.7, V); s.pared((-4.5, -3.8, 0), (0, 7.2, 0), 3.7, V)
    for a, b in ((-4.5, 1.40), (2.70, 4.5)): s.caja(((a + b) / 2, 3.375, .55), (b - a, .04, 1.10), V2, .008, WOOD); s.caja(((a + b) / 2, 3.35, 1.12), (b - a, .07, .06), O, .015, METAL); s.caja(((a + b) / 2, 3.36, .08), (b - a, .06, .16), O, .015, METAL)
    s.caja((0, 3.35, 3.60), (9, .14, .16), O, .03, METAL); [s.caja((sg * 4.42, -.2, 3.60), (.14, 7.2, .16), O, .03, METAL) for sg in (-1, 1)]; [s.caja((sg * 4.47, -.2, .55), (.04, 7.2, 1.10), V2, .008, WOOD) for sg in (-1, 1)]
    # ventanal con la ciudad abajo
    for x in (-3.95, -3.12, -2.28, -1.45): s.caja((x, 3.4, 1.75), (.07, .16, 2.66), O, .015, METAL)
    for z in (.45, 2.35, 3.05): s.caja((-2.7, 3.4, z), (2.56, .18, .07), O, .015, METAL)
    cortina(s, -4.36, 7, 3.22, .05, 3.35, '#7d1f2c'); cortina(s, -1.38, 7, 3.22, .05, 3.35, '#7d1f2c'); s.tubo([(-4.45, 3.22, 3.42), (-2.7, 3.22, 3.43), (-.92, 3.22, 3.42)], .022, O, METAL)
    puerta(s, 2.05, 3.4, 1.18, 2.42, '#4a2418', '#5e3122', O); s.g = 'base'
    # aparador con lámpara y jarrón, y tres marcos encima
    s.caja((.15, 3.10, .46), (1.75, .50, .84), '#3b1f17', .02, WOOD); [s.caja((-.42 + i * .57, 2.84, .46), (.50, .02, .66), '#55301f', .012, WOOD) for i in range(3)]; [s.esf((-.42 + i * .57, 2.82, .58), .022, O, METAL, 10) for i in range(3)]; s.caja((.15, 3.10, .90), (1.85, .56, .05), '#efe6d2', .015, GLOSS)
    s.torno((.78, 3.12, .92), [(0, 0), (.09, 0), (.11, .10), (.045, .24), (.02, .28)], O, METAL); s.torno((.78, 3.12, 1.22), [(.19, 0), (.16, .13), (.11, .26)], '#ffd59a', EMIT, emit=1.9); s.torno((-.50, 3.12, .92), [(0, 0), (.08, 0), (.13, .14), (.08, .28), (.05, .34), (.07, .37)], '#b8c9d6', GLOSS)
    [s.esf((-.50 + dx, 3.12 + dy, 1.36 + dz), .07, c, LEAF, 12) for dx, dy, dz, c in ((-.08, 0, 0, '#e8e2d6'), (.07, .03, .03, '#e8b0b0'), (0, -.05, .09, '#f6f2ea'), (-.02, .05, .02, '#d98a92'))]
    # chimenea a la derecha, estatua y planta
    s.caja((4.22, .9, .62), (.52, 1.9, 1.24), '#efe6d2', .03, GLOSS); s.caja((3.955, .9, .50), (.02, 1.10, .86), '#17110f', .01); s.caja((4.16, .9, 1.28), (.66, 2.10, .09), '#f6efe0', .02, GLOSS)
    for i in range(4): s.cil((4.02, .62 + i * .16, .10), .05, .5, '#5a3420', WOOD, 10, (0, 78, 12 * i))
    for i in range(5): s.esf((3.98, .60 + i * .15, .22 + .06 * (i % 2)), (.05, .08, .13), '#ff8a2c', EMIT, 10, emit=3.0)
    s.marco((4.455, .9, 2.25), 1.25, 1.35, O, 'x', '#6f8f86', .06); s.marco((-4.455, -.3, 2.2), 1.9, 1.35, O, 'x', '#8a6f5a', .06)
    s.cil((3.75, -1.55, 0), .24, .85, '#efe6d2', GLOSS, 26); s.torno((3.75, -1.55, .86), [(0, 0), (.11, 0), (.09, .05), (.15, .22), (.06, .32), (.10, .40), (.11, .52), (.0, .60)], O, METAL); s.planta((-4.0, 2.55, 0), 1.25, '#2f6f52', O, 18, 9)
    # araña de luces
    s.tubo([(0, .1, 3.7), (0, .1, 3.3), (0, .1, 2.95)], .018, O, METAL); s.torno((0, .1, 2.78), [(0, 0), (.08, .02), (.05, .10), (.02, .20)], O, METAL)
    for i in range(10): a = i * math.pi / 5; x, y = .62 * math.cos(a), .1 + .62 * math.sin(a); s.tubo([(0, .1, 2.86), (x * .5, .1 + (y - .1) * .5, 2.74), (x, y, 2.86)], .013, O, METAL, 6); s.cil((x, y, 2.86), .026, .10, '#fff4dc', PLAIN, 10); s.esf((x, y, 3.0), (.028, .028, .05), '#ffe2a8', EMIT, 10, emit=4)
    # sofá, mesa y alfombra
    s.panel((-3.05, -2.0, .012), (3.7, 0, 0), (0, 2.9, 0), '#6a2430', CLOTH); s.panel((-2.90, -1.86, .016), (3.4, 0, 0), (0, 2.62, 0), '#7d3038', CLOTH); s.g = 'sofa'; sofa(s, -1.2, -.05, 2.35, '#b88a3a', '#c99a48', ('#27473f', '#7d1f2c'))
    s.g = 'mesita'; s.caja((-1.2, -1.30, .40), (1.30, .64, .05), '#efe6d2', .015, GLOSS); [s.caja((-1.2 + a * .58, -1.30 + b * .26, .19), (.05, .05, .38), O, .01, METAL) for a in (-1, 1) for b in (-1, 1)]; s.g = 'base'
    # frente (contraplanos)
    s.g = 'frente'; s.pared((4.5, -3.8, 0), (-9, 0, 0), 3.7, V); s.caja((0, -3.775, .55), (9, .04, 1.10), V2, .008, WOOD); s.caja((0, -3.75, 1.12), (9, .07, .06), O, .015, METAL); [s.marco((x, -3.76, 2.2), .9, 1.1, O, 'y', '#8a7a5a', .05) for x in (-2.6, 0, 2.6)]; s.g = 'base'
    # porche de afuera
    s.caja((2.05, 4.55, -.05), (3.6, 2.2, .10), '#b9ae98', .02, TILE); [s.cil((2.05 + sg * 1.35, 5.2, 0), .16, 3.4, '#efe6d2', PLAIN, 22) for sg in (-1, 1)]; [s.esf((2.05 + sg * 2.0, 5.6, .45), (.6, .6, .55), '#2f5a42', LEAF, 20, ruido=.07, semilla=4) for sg in (-1, 1)]
    s.g = 'ciudad'; r = random.Random(5)
    for k in range(260): x, y = r.uniform(-34, 26), r.uniform(26, 70); h = r.uniform(.6, 3.4); cub(s, (x, y, -9 + h / 2), (r.uniform(1, 2), 1.6, h), '#26304a', caras='yZ'); cub(s, (x + r.uniform(-.4, .4), y - .82, -9 + h * r.uniform(.3, .8)), (.34, .01, .30), '#ffc873' if r.random() < .8 else '#cfe0ff', EMIT, 2.4, caras='y')
    s.panel((-60, 22, -9), (110, 0, 0), (0, 60, 0), '#141c30', PLAIN, d=6); s.g = 'base'
    s.punto('noche', (0, .1, 2.62), .35, 150, '#ffcf92'); s.punto('noche', (.78, 3.02, 1.38), .10, 22, '#ffbf80'); s.punto('noche', (3.75, .9, .42), .14, 34, '#ff8a3a'); s.area('noche', (-2.7, 3.8, 1.9), (-1.6, 0, .6), 2.4, 2.4, 60, '#6f94ff'); s.punto('noche', (2.05, 4.7, 2.7), .10, 26, '#ffd9a0'); s.cielo('noche', .035, '#4f68a8'); s.emi = {'noche': 1}
    return s

def hogar(piano=False):                                                    # dos casas: la de Samuel (escalera) y la de Iván (piano)
    s = Set('casita' if piano else 'hogar'); s.D = .085; P, Z, M = '#c7a98a', '#7f9a94', '#e9dfcc'
    s.panel((-3.5, -3.4, 0), (7, 0, 0), (0, 6.4, 0), '#9a6a42', WOOD); s.panel((-3.5, 3.0, 2.95), (7, 0, 0), (0, -6.4, 0), '#e9e0d0', PLAIN, d=.2)
    s.pared((-3.5, 3.0, 0), (7, 0, 0), 2.95, P, [(.95, 2.45, 0, 2.95), (3.05, 4.25, .95, 2.25), (4.85, 6.0, 0, 2.32)]); s.pared((3.5, 3.0, 0), (0, -6.4, 0), 2.95, P); s.pared((-3.5, -3.4, 0), (0, 6.4, 0), 2.95, P)
    for a, b in ((-3.5, -2.55), (-1.05, 1.27), (2.58, 3.5)): s.caja(((a + b) / 2, 2.98, .45), (b - a, .03, .90), Z, .006, WOOD); s.caja(((a + b) / 2, 2.96, .92), (b - a, .06, .06), M, .015, WOOD)
    for sg in (-1, 1): s.caja((sg * 3.48, -.2, .45), (.03, 6.4, .90), Z, .006, WOOD); s.caja((sg * 3.46, -.2, .92), (.06, 6.4, .06), M, .015, WOOD)
    for x in (-.45, .15, .75): s.caja((x, 3.0, 1.60), (.06, .14, 1.30), M, .012, WOOD)
    for z in (.95, 1.62, 2.25): s.caja((.15, 3.0, z), (1.26, .16, .06), M, .012, WOOD)
    cortina(s, -.62, 4, 2.88, .80, 1.62, '#d98a5a'); cortina(s, .72, 4, 2.88, .80, 1.62, '#d98a5a'); s.tubo([(-.75, 2.88, 2.44), (.15, 2.88, 2.45), (1.02, 2.88, 2.44)], .014, '#c99a4b', METAL)
    puerta(s, 1.925, 3.0, 1.12, 2.28, '#7a4a30', '#8a5a3c', M)
    s.cil((-.2, -.9, 0), 1.75, .012, '#a8584a', CLOTH, 56, b=.005); s.cil((-.2, -.9, .010), 1.50, .008, '#d9b78a', CLOTH, 56, b=.004); s.cil((-.2, -.9, .015), 1.30, .006, '#a8584a', CLOTH, 56, b=.003)
    s.g = 'sofa'; sofa(s, -1.15, -.25, 2.1, '#5f7f8f', '#6f91a2', ('#d98a5a', '#e9dfcc')); s.g = 'mesita'; s.caja((-1.15, -1.45, .38), (1.1, .56, .05), '#8a5a3c', .015, WOOD); [s.caja((-1.15 + a * .48, -1.45 + b * .22, .18), (.05, .05, .36), '#6a4028', .01, WOOD) for a in (-1, 1) for b in (-1, 1)]; s.g = 'base'
    # aparador con lámpara y retratos, a la derecha
    s.caja((3.18, .7, .44), (.52, 1.5, .84), '#8a5a3c', .02, WOOD); [s.caja((2.91, .7 + a * .37, .44), (.02, .68, .66), '#9a6a48', .012, WOOD) for a in (-1, 1)]; s.torno((3.18, 1.15, .86), [(0, 0), (.09, 0), (.11, .10), (.04, .22), (.02, .26)], '#7f9a94', GLOSS); s.torno((3.18, 1.15, 1.13), [(.19, 0), (.16, .13), (.11, .25)], '#ffd59a', EMIT, emit=1.7); s.torno((3.18, .35, .86), [(0, 0), (.06, 0), (.10, .12), (.06, .22), (.07, .25)], '#d9764a', GLOSS)
    for y, z, w, h in ((.95, 1.85, .46, .56), (.35, 1.95, .38, .46), (1.55, 1.72, .34, .42)): s.marco((3.475, y, z), w, h, '#c99a4b', 'x', '#e9dfcc')
    s.planta((3.0, 2.45, 0), .95, '#3f8f52', '#d9764a', 14, 8)
    # la escalera del fondo, en su propio hueco oscuro
    s.g = 'escalera'
    for i in range(14): s.caja((-1.80, 2.02 + i * .25, .095 + i * .19 - .06), (1.42, .30, .12 + .02), '#8a5a3c', .012, WOOD); s.caja((-1.80, 1.90 + i * .25, i * .19 + .05), (1.40, .03, .20), M, .006, WOOD); s.caja((-1.80, 2.00 + i * .25, .185 + i * .19), (.72, .27, .012), '#7d3a3e', .004, CLOTH)
    s.panel((-2.55, 3.0, 0), (0, 4.2, 0), (0, 0, 5.4), '#8a7a6c'); s.panel((-1.05, 7.2, 0), (0, -4.2, 0), (0, 0, 5.4), '#8a7a6c'); s.panel((-2.55, 7.2, 0), (1.5, 0, 0), (0, 0, 5.4), '#8a7a6c'); s.panel((-2.55, 5.45, 2.66), (1.5, 0, 0), (0, 1.75, 0), '#8a5a3c', WOOD); s.panel((-2.55, 7.2, 5.4), (1.5, 0, 0), (0, -4.2, 0), '#8a7a6c', PLAIN, d=.2); s.panel((-1.05, 3.0, 2.95), (-1.5, 0, 0), (0, 0, 2.45), '#8a7a6c')
    s.caja((-1.80, 7.16, 3.75), (.95, .07, 2.14), '#5a3a28', .015, WOOD); s.caja((-1.80, 7.11, 2.70), (.90, .02, .035), '#ffd59a', .006, EMIT, emit=5); [s.caja((-1.80 + sg * .53, 7.15, 3.76), (.10, .12, 2.22), M, .012, WOOD) for sg in (-1, 1)]
    s.caja((-1.02, 1.92, .60), (.12, .12, 1.20), M, .02, WOOD); s.esf((-1.02, 1.92, 1.26), .075, M, WOOD); s.tubo([(-1.02, 1.95, 1.08), (-1.02, 3.0, 1.88)], .035, '#6a4028', WOOD); [s.cil((-1.02, 2.15 + i * .25, .19 + i * .19), .020, .82, M, WOOD, 8) for i in range(4)]
    # pared entera y piano (la casa de Iván)
    s.g = 'tapa'; s.panel((-2.56, 2.995, 0), (1.52, 0, 0), (0, 0, 2.95), P); s.caja((-1.80, 2.98, .45), (1.52, .03, .90), Z, .006, WOOD); s.caja((-1.80, 2.96, .92), (1.52, .06, .06), M, .015, WOOD); [s.marco((-1.80 + dx, 2.965, z), w, h, '#c99a4b', 'y', '#e9dfcc') for dx, z, w, h in ((-.36, 1.80, .46, .58), (.30, 1.90, .40, .48))]
    s.g = 'piano'; N = '#2a1712'; s.caja((-3.14, .55, .62), (.42, 1.62, 1.24), N, .03, GLOSS); s.caja((-3.10, .55, 1.27), (.56, 1.72, .06), N, .02, GLOSS); s.caja((-2.78, .55, .70), (.40, 1.62, .10), N, .02, GLOSS); s.caja((-2.75, .55, .765), (.26, 1.46, .035), '#fbf6ea', .006, GLOSS)
    for i in range(28): s.caja((-2.75, -.17 + i * .0535, .785), (.262, .0028, .004), '#8f8676', .001, d=.2)
    for i in range(27):
        if i % 7 not in (2, 6): s.caja((-2.81, -.143 + i * .0535, .795), (.15, .026, .03), '#111014', .006, GLOSS)
    for sg in (-1, 1): s.caja((-2.66, .55 + sg * .72, .34), (.08, .08, .66), N, .015, GLOSS); s.caja((-2.80, .55 + sg * .78, .78), (.42, .06, .12), N, .02, GLOSS)
    s.caja((-2.90, .55, 1.03), (.03, .60, .30), '#fbf6ea', .006, PLAIN, (0, -14, 0)); s.torno((-3.12, 1.10, 1.30), [(0, 0), (.06, 0), (.08, .08), (.045, .18), (.06, .21)], '#7d3a3e', GLOSS); [s.esf((-3.12 + dx, 1.10 + dy, 1.58 + dz), .055, c, LEAF, 10) for dx, dy, dz, c in ((-.05, 0, 0, '#e0a83a'), (.05, .03, .02, '#e2574c'), (0, -.05, .06, '#f2f2f2'))]
    s.g = 'banco'; s.caja((-2.08, .55, .47), (.42, .86, .10), '#7d2f36', .03, CLOTH); [s.caja((-2.08 + a * .16, .55 + b * .36, .21), (.05, .05, .42), N, .012, GLOSS) for a in (-1, 1) for b in (-1, 1)]
    s.g = 'frente'; s.pared((3.5, -3.4, 0), (-7, 0, 0), 2.95, P); s.caja((0, -3.38, .45), (7, .03, .90), Z, .006, WOOD); s.caja((0, -3.36, .92), (7, .06, .06), M, .015, WOOD); s.caja((-.6, -3.18, 1.05), (2.2, .34, 2.1), '#8a5a3c', .02, WOOD)
    r = random.Random(3)
    for f in range(4):
        x = -1.62
        while x < .40: w = r.uniform(.04, .08); h = r.uniform(.26, .38); s.caja((x + w / 2, -2.98, .20 + f * .49 + h / 2), (w * .94, .18, h), r.choice(['#a8584a', '#5f7f8f', '#d9b78a', '#3f6f5a', '#7d3a3e', '#e0a83a']), .006, d=.2); x += w
    s.g = 'base'; s.caja((1.925, 3.9, -.05), (2.6, 1.7, .10), '#9a8f80', .02, TILE); [s.esf((1.925 + sg * 1.5, 4.7, .35), (.55, .5, .45), '#3f7a4a', LEAF, 18, ruido=.08, semilla=6) for sg in (-1, 1)]
    s.area('tarde', (.15, 3.5, 1.8), (0, 0, .4), 1.3, 1.3, 120, '#ffb87a'); s.area('tarde', (1.925, 3.9, 2.0), (1.6, 0, .4), 1.1, 2.0, 60, '#ffc890'); s.punto('tarde', (3.12, 1.10, 1.28), .10, 14, '#ffc98c'); s.area('tarde', (0, -.6, 2.85), (0, -.6, 0), 3.6, 3, 60, '#ffe4c4'); s.cielo('tarde', .10, '#d9a890')
    s.punto('noche', (3.10, 1.10, 1.28), .10, 30, '#ffb870'); s.area('noche', (.15, 3.5, 1.8), (0, 0, .4), 1.3, 1.3, 34, '#6f94ff'); s.area('noche', (0, -.6, 2.85), (0, -.6, 0), 3.0, 2.4, 9, '#ffdcb0'); s.area('noche', (-1.80, 6.95, 2.74), (-1.8, 4.5, 1.6), .9, .10, 12, '#ffcf8a'); s.area('noche', (1.925, 4.2, 2.3), (1.9, 2.0, .4), 1.0, 1.0, 14, '#7f9cff'); s.cielo('noche', .025, '#4a66a8')
    s.emi = {'tarde': .8, 'noche': 1.0}; q = ('escalera',) if piano else ('tapa', 'piano', 'banco'); s.parts = [p for p in s.parts if p['g'] not in q]; return s

def fachada(s, x0, y0, c, c2, tr, pu, k):                                 # casa de dos pisos con porche; el grupo k lleva su puerta y su recibidor
    H = 5.6; W = 7.0; s.pared((x0 - W / 2, y0, 0), (W, 0, 0), H, c, [(2.92, 4.08, .30, 2.62), (.75, 2.05, 1.0, 2.35), (4.95, 6.25, 1.0, 2.35), (.95, 1.95, 3.7, 4.95), (3.0, 4.0, 3.7, 4.95), (5.05, 6.05, 3.7, 4.95)]); cub(s, (x0, y0 + 3.5, H / 2), (W, 7.0, H), c, WALL, d=.6, caras='xXY')
    for i in range(18):                                                      # tablas: se cortan en el hueco de la puerta
        z = .32 + i * .30; tramos = [(-W / 2, W / 2)] if z > 2.72 else [(-W / 2, -.66), (.66, W / 2)]
        for a, b in tramos: s.caja((x0 + (a + b) / 2, y0 - .012, z), (b - a, .02, .02), c2, .004, WALL, d=.4)
    s.caja((x0, y0 + 3.3, H + .10), (W + .7, 8.0, .20), tr, .04, WOOD, d=.5)
    for sg in (-1, 1): s.panel((x0 - sg * (W / 2 + .45), y0 - .75, H + .15) if sg > 0 else (x0 + (W / 2 + .45), y0 + 7.6, H + .15), (0, 8.35, 0) if sg < 0 and False else ((0, 8.35, 0) if sg > 0 else (0, -8.35, 0)), (sg * (W / 2 + .45), 0, 2.1), '#5a4a4a', WOOD, d=.4)
    s.panel((x0 - W / 2 - .2, y0 + .02, H + .15), (W + .4, 0, 0), (0, 0, .4), c, WALL)
    for ax, w, z, h in ((-2.10, 1.30, 1.675, 1.35), (2.10, 1.30, 1.675, 1.35), (-2.05, 1.0, 4.325, 1.25), (0, 1.0, 4.325, 1.25), (2.05, 1.0, 4.325, 1.25)):
        x = x0 + ax; s.caja((x, y0 + .10, z), (w, .02, h), '#ffce86' if z < 3 or ax > 1 else '#2b3a5a', .004, EMIT if z < 3 or ax > 1 else GLOSS, emit=.9 if z < 3 or ax > 1 else 0, d=.2)
        for dz in (-h / 2, 0, h / 2): s.caja((x, y0 - .01, z + dz), (w + .14, .12, .07), tr, .012, WOOD)
        for dx in (-w / 2, 0, w / 2): s.caja((x + dx, y0 - .01, z), (.07, .12, h), tr, .012, WOOD)
        s.caja((x, y0 - .12, z - h / 2 - .09), (w + .30, .24, .07), tr, .012, WOOD)
    # porche
    s.caja((x0, y0 - .95, .15), (4.0, 1.9, .30), '#a8a094', .02, WOOD); s.caja((x0, y0 - 2.06, .08), (1.7, .36, .16), '#b9b1a4', .02); s.caja((x0, y0 - .95, 2.98), (4.3, 2.1, .16), tr, .03, WOOD); s.caja((x0, y0 - .95, 3.10), (4.5, 2.3, .10), '#5a4a4a', .03, WOOD)
    for sg in (-1, 1):
        s.caja((x0 + sg * 1.85, y0 - 1.75, 1.60), (.16, .16, 2.62), tr, .02, WOOD)
        for i in range(7): s.caja((x0 + sg * (1.02 + i * .13), y0 - 1.75, .62), (.045, .045, .62), tr, .01, WOOD)
        s.caja((x0 + sg * 1.38, y0 - 1.75, .95), (.98, .09, .06), tr, .012, WOOD)
    s.caja((x0 + .95, y0 - .10, 2.15), (.14, .14, .24), '#2a2a30', .02, METAL); s.caja((x0 + .95, y0 - .17, 2.14), (.10, .10, .17), '#ffe0a4', .02, EMIT, emit=5); s.planta((x0 - 1.35, y0 - .35, .30), .75, '#3f8f52', '#d9764a', 12, 5)
    g = s.g; s.g = k
    for sg in (-1, 1): s.caja((x0 + sg * .62, y0, 1.46), (.10, .18, 2.32), tr, .015, WOOD)
    s.caja((x0, y0, 2.67), (1.34, .18, .10), tr, .015, WOOD); s.g = 'p' + k; s.caja((x0, y0, 1.455), (1.14, .07, 2.30), pu, .015, WOOD); [s.caja((x0, y0 - .036, z), (.78, .02, h), pu, .012, WOOD) for z, h in ((.92, .82), (1.98, .90))]; s.esf((x0 - .46, y0 - .075, 1.40), .042, '#e9c46a', METAL)
    s.g = k; s.panel((x0 - 1.3, y0 + .08, .30), (2.6, 0, 0), (0, 6.2, 0), '#8a5a3c', WOOD); s.panel((x0 - 1.3, y0 + .08, .30), (0, 6.2, 0), (0, 0, 5.0), '#b99a7c'); s.panel((x0 + 1.3, y0 + 6.28, .30), (0, -6.2, 0), (0, 0, 5.0), '#b99a7c'); s.panel((x0 - 1.3, y0 + 6.28, .30), (2.6, 0, 0), (0, 0, 5.0), '#b99a7c'); s.panel((x0 + 1.3, y0 + .08, .30), (-2.6, 0, 0), (0, 0, 5.0), '#b99a7c') if False else None
    if k == 'A':
        for i in range(14): s.caja((x0 - .35, y0 + 1.75 + i * .25, .30 + .095 + i * .19 - .06), (1.30, .30, .14), '#7a4a30', .012, WOOD); s.caja((x0 - .35, y0 + 1.63 + i * .25, .30 + i * .19 + .05), (1.28, .03, .20), tr, .006, WOOD)
        s.panel((x0 + .30, y0 + 1.6, .30), (0, 0, 2.8), (0, 3.5, 0), '#a88a6e') if False else None; s.tubo([(x0 + .34, y0 + 1.68, 1.35), (x0 + .34, y0 + 5.0, 3.95)], .035, '#5a3420', WOOD)
        for i in range(12): s.cil((x0 + .34, y0 + 1.75 + i * .27, .36 + i * .205), .018, .98, tr, WOOD, 8)
    else:
        s.caja((x0 - .55, y0 + 4.6, .72), (1.2, .46, .84), '#8a5a3c', .02, WOOD); s.torno((x0 - .55, y0 + 4.6, 1.14), [(0, 0), (.09, 0), (.10, .10), (.03, .24)], '#7f9a94', GLOSS); s.torno((x0 - .55, y0 + 4.6, 1.40), [(.18, 0), (.15, .12), (.10, .24)], '#ffd59a', EMIT, emit=2); s.marco((x0 - .55, y0 + 6.24, 2.1), .9, .7, '#c99a4b')
    s.g = g

def barrio():
    s = Set('barrio'); s.D = .13; r = random.Random(8)
    fz = lambda X, Y: 11.5 * np.exp(-(((X + 27) / 14) ** 2 + ((Y - 46) / 15) ** 2)) + .02 * np.sin(X * 1.3) * np.cos(Y * 1.1) + 2.2 * np.clip((Y - 26) / 40, 0, 1) - .03
    terreno(s, fz, -62, 44, 8, 80, 1.1, lambda X, Y, Z: mezcla('#5f8f4a', '#7a9a52', np.clip(ruido2(X * .3, Y * .3, 1.0) * 1.3 - .2, 0, 1)), LEAF); terreno(s, lambda X, Y: .02 * np.sin(X * 1.3) * np.cos(Y * 1.1) - .02, -22, 24, -3.4, 8, .30, lambda X, Y, Z: mezcla('#5f8f4a', '#7a9a52', np.clip(ruido2(X * .8, Y * .8, 1.0) * 1.3 - .2, 0, 1)), LEAF)
    s.panel((-22, -4.6, .05), (46, 0, 0), (0, 1.3, 0), '#b9b4aa', PLAIN, d=.3); s.caja((1, -4.68, .02), (46, .16, .14), '#cfcabf', .02, d=.5); s.panel((-22, -12, -.02), (46, 0, 0), (0, 7.35, 0), '#545a66', PLAIN, d=.35)
    for i in range(12): cub(s, (-20 + i * 4, -8.3, -.008), (1.9, .13, .012), '#f1e6c4', caras='Z')
    for x0 in (0, 11.5): s.panel((x0 - .75, -3.35, .012), (1.5, 0, 0), (0, 1.2, 0), '#c9c2b4', PLAIN, d=.2)
    fachada(s, 0, 0, '#6f8794', '#5f7683', '#ece6da', '#7d2f36', 'A'); fachada(s, 11.5, 0, '#d9a85c', '#c4944a', '#f4ecdc', '#3f6f5a', 'B')
    s.g = 'vecinos'
    for x, y, c, h in ((-19, 9, '#a8685a', 5), (23, 6, '#8f7fa0', 5.4), (3.5, 17, '#b98a6a', 5.4), (14.5, 18, '#7f93a8', 5.0), (26, 19, '#c9a26a', 5.6), (-7.5, 20, '#9a8a6a', 4.6)):
        cub(s, (x, y, h / 2), (6.6, 6, h), c, WALL, d=.8, caras='xXy'); [s.panel((x - sg * 3.7, y - 3.5 if sg > 0 else y + 3.5, h), (0, 7 * sg, 0), (sg * 3.7, 0, 2.0), '#4f4448', WOOD, d=.8) for sg in (-1, 1)]; s.panel((x - 3.3, y - 3.0, h), (6.6, 0, 0), (0, 0, .5), c, WALL, d=.8)
        for i in range(3):
            for z in (1.6, 3.9): cub(s, (x - 2 + i * 2, y - 3.03, z), (.9, .03, 1.1), '#ffce86' if r.random() < .5 else '#33425f', EMIT if r.random() < .6 else GLOSS, .8, caras='y')
    s.g = 'base'
    for x, y, h, c, m in ((-5.6, -1.2, 3.4, '#4f8f4a', 1), (5.6, -.9, 3.2, '#5a9a4a', 2), (17.4, -1.4, 3.6, '#4f8f4a', 3), (-10.5, 5.5, 4.4, '#47824a', 4), (-14.5, 2.0, 3.8, '#5a9a4a', 5), (20.5, 3.5, 4.2, '#47824a', 6)): arbol(s, x, y, h, c, m)
    for x0 in (0, 11.5):
        for sg in (-1, 1): [s.esf((x0 + sg * (2.35 + i * .75), -.45, .36), (.46, .40, .40), '#3f7a45', LEAF, 16, ruido=.08, semilla=i + int(x0)) for i in range(2)]
    for x in (-3.9, 7.6): s.cil((x, -4.0, 0), .05, 1.05, '#8a8f98', METAL, 10); s.caja((x, -4.0, 1.18), (.24, .46, .26), '#c9483a' if x < 0 else '#2f6fae', .06, GLOSS)
    # la casa de la colina
    s.g = 'mansion'; x, y = -27, 45; z = 11.4; m = '#e8dcc0'; cub(s, (x, y, z + 2.6), (13, 7, 5.6), m, WALL, d=.7, caras='xXyZ')
    for sg in (-1, 1): cub(s, (x + sg * 7.6, y + .5, z + 2.0), (5, 6, 4.4), m, WALL, d=.7, caras='xXyZ'); s.panel((x + sg * 7.6 - 2.8, y - 2.8, z + 4.2), (5.6, 0, 0), (0, 3.3, 2.0), '#4a3a44', WOOD, d=.8)
    s.panel((x - 7, y - 3.8, z + 5.4), (14, 0, 0), (0, 4.0, 2.6), '#4a3a44', WOOD, d=.8); s.panel((x - 2.2, y - 3.86, z + 5.3), (4.4, 0, 0), (0, 0, .5), m, WALL)
    for i in range(6): s.cil((x - 2.5 + i, y - 4.4, z), .20, 5.0, '#fbf4e4', PLAIN, 14)
    cub(s, (x, y - 4.3, z + 5.2), (6.4, 1.6, .5), '#fbf4e4', WALL, d=.6, caras='xXyz'); cub(s, (x, y - 4.6, z + .1), (7, 2.4, .5), '#d8ccb0', WALL, d=.6, caras='xXyZ')
    for i in range(5):
        for h in (1.4, 3.7): cub(s, (x - 5 + i * 2.5, y - 3.56, z + h), (1.05, .06, 1.45), '#ffd08a', EMIT, 2.6, caras='y')
    for sg in (-1, 1):
        for i in range(2): cub(s, (x + sg * 7.6 - 1.1 + i * 2.2, y - 2.56, z + 2.1), (1.0, .06, 1.6), '#ffd08a', EMIT, 2.6, caras='y')
    for i in range(9): s.esf((x - 12 + i * 3, y - 6.5 - .8 * math.sin(i), 11.0), (1.0, 1.0, 1.3), '#3a6a3f', LEAF, 12)
    s.g = 'base'
    s.sol('tarde', (-9.0, -5.0, 4.6), 4.6, '#ffb070', 3); s.cielo('tarde', .62, '#c9b8d8')
    s.sol('noche', (6.0, -6.0, 9), .30, '#8fb0ff', 4); s.cielo('noche', .12, '#4a68b0')
    for x0 in (0, 11.5): s.punto('noche', (x0 + .95, -.34, 2.12), .08, 34, '#ffc98a'); s.area('noche', (x0, 1.6, 4.6), (x0, 1.6, 0), 1.6, 1.6, 34 if x0 else 13, '#ffd2a0'); s.area('tarde', (x0, 1.6, 4.6), (x0, 1.6, 0), 1.6, 1.6, 60 if x0 else 26, '#ffdcb4')
    s.punto('noche', (-6.5, -5.0, 4.6), .15, 150, '#ffcf92'); s.punto('noche', (6.2, -5.0, 4.6), .15, 120, '#ffcf92'); s.punto('noche', (-27, 38, 14), 1.0, 2600, '#ffcf8a')
    s.emi = {'tarde': .55, 'noche': 1.0}; return s

def colina():
    s = Set('colina'); s.D = .3; r = random.Random(12); fz = lambda X, Y: -.030 * (X ** 2 * .35 + np.clip(Y - 1.5, 0, 99) ** 2 * 1.0) + .05 * np.sin(X * 1.1 + .4) * np.cos(Y * .9) + .025 * np.sin(X * 2.7 + Y * 1.9)
    terreno(s, fz, -14, 14, -5, 16, .24, lambda X, Y, Z: mezcla('#3f6f42', '#6f8f4c', np.clip(ruido2(X * .9, Y * .9, 1.0) * 1.3 - .25, 0, 1)), LEAF)
    for i in range(1500):
        x, y = r.uniform(-7, 7), r.uniform(-3.2, 6.5); k = .5 if abs(x) < 1.0 and abs(y) < .8 else 1; s.hoja((x, y, float(fz(np.float64(x), np.float64(y))) - .01), (r.uniform(-.5, .5), r.uniform(-.5, .5), 1.4), r.uniform(.12, .30) * k, .016, r.choice(['#4f8f4a', '#6f9f52', '#3f7a45', '#8aa85a']), .35)
    for x, y, q in ((-2.4, 1.6, .20), (2.9, .5, .26), (1.7, 3.2, .16), (-4.2, .3, .3)): s.esf((x, y, float(fz(np.float64(x), np.float64(y))) + q * .3), (q * 1.3, q, q * .8), '#7d8791', PLAIN, 16, ruido=.06, semilla=int(q * 100))
    s.g = 'ciudad'; s.panel((-90, 24, -15), (180, 0, 0), (0, 120, 0), '#141c30', PLAIN, d=9)
    for k in range(520): x, y = r.uniform(-60, 60), r.uniform(30, 110); h = r.uniform(.6, 3.0) + (5 * r.random() ** 3 if abs(x) < 26 and y > 55 else 0) * 1.8; w = r.uniform(1.2, 2.4); cub(s, (x, y, -15 + h / 2), (w, 1.8, h), '#232c46', caras='yZ'); [cub(s, (x + r.uniform(-.4, .4) * w, y - .92, -15 + h * r.uniform(.2, .9)), (.30, .01, .26), '#ffc873' if r.random() < .8 else '#cfe0ff', EMIT, 2.6, caras='y') for _ in range(1 + int(h > 3) * 4)]
    s.g = 'base'; s.sol('noche', (5.0, 6.0, 8), .85, '#8fb0ff', 4); s.cielo('noche', .16, '#4a68b0'); s.sol('tarde', (-7.0, 9.0, 3.2), 4.4, '#ff9a5a', 3); s.cielo('tarde', .50, '#c9a0c0'); s.emi = {'noche': 1, 'tarde': .3}
    return s

SETS = dict(aula=aula, mansion=mansion, hogar=hogar, casita=lambda: hogar(True), barrio=barrio, colina=colina)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')): SETS[n]().hornear(spp)
