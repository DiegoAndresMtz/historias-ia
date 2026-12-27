"""Escenario de «El preso soy yo»: sala de custodia con una sola celda de vidrio.
Uso: python3 engine/blender/sets_carcel.py celda [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: x derecha, y fondo, z arriba. En three: (x, z, -y).
La celda está en el centro (x -1.55…1.55, y 0…2.9). El vidrio es el plano y = 0 y lo pone three. El guardia está de este lado (y < 0)."""
import sys, os, math
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_redondos import Set, PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL
MURO, MURO2, ACERO, OSC, NARANJA, FRIO, BLANCO = '#4a5a70', '#35435a', '#7f8ea3', '#1c2433', '#f08a2c', '#bfe6ff', '#dfe8f2'

def celda():
    s = Set('celda'); s.D = .11
    s.g = 'sala'                                                         # sala grande y oscura: piso, muros con costillas, techo alto
    s.panel((-5.5, -7.5, 0), (11, 0, 0), (0, 12, 0), '#3c4759', GLOSS, d=.14)
    for i in range(9): s.caja((-5.0 + i * 1.25, -1.5, .004), (.03, 11.5, .012), '#2a3342', .004)
    for j in range(9): s.caja((0, -7 + j * 1.25, .004), (11, .03, .012), '#2a3342', .004)
    for sg in (-1, 1): s.caja((sg * 1.05, -3.3, .008), (.10, 6.2, .016), NARANJA, .004); s.caja((0, -.30 - .0, .008), (4.2, .12, .016), NARANJA, .004)
    s.panel((-5.5, 4.5, 0), (11, 0, 0), (0, 0, 6), MURO2, WALL); s.panel((-5.5, -7.5, 0), (0, 12, 0), (0, 0, 6), MURO2, WALL); s.panel((5.5, 4.5, 0), (0, -12, 0), (0, 0, 6), MURO2, WALL); s.panel((-5.5, -7.5, 6), (0, 12, 0), (11, 0, 0), '#242d3c', WALL)
    for sg in (-1, 1):
        for i in range(8):
            y = -6.6 + i * 1.5; s.caja((sg * 5.35, y, 3), (.34, .34, 6), MURO, .05); s.caja((sg * 5.14, y + .75, 1.3), (.05, .9, .06), '#ffb765', .01, EMIT, emit=3.2)
        for z in (2.7, 4.3): s.tubo([(sg * 5.05, -7.4, z), (sg * 5.05, 4.4, z)], .07, ACERO, METAL, 10)
        for i in range(4): s.caja((sg * (2.35 + i * .95), 4.35, 3), (.30, .30, 6), MURO, .05)
        s.caja((sg * 3.6, 4.25, 2.0), (1.5, .12, 3.0), OSC, .04, METAL); s.caja((sg * 3.6, 4.17, 3.6), (1.2, .04, .10), '#ff4a3a', .01, EMIT, emit=3.0)
    s.g = 'celda'                                                        # caja de la celda: marco de acero grueso, paredes blancas y fríos tubos de luz
    s.panel((-1.5, .06, .16), (3.0, 0, 0), (0, 2.8, 0), '#c9d6e4', GLOSS); s.panel((-1.5, 2.86, .16), (3.0, 0, 0), (0, 0, 2.6), '#c3d2e2', WALL); s.panel((-1.5, .06, .16), (0, 2.8, 0), (0, 0, 2.6), '#c3d2e2', WALL); s.panel((1.5, 2.86, .16), (0, -2.8, 0), (0, 0, 2.6), '#c3d2e2', WALL); s.panel((-1.5, .06, 2.76), (0, 2.8, 0), (3.0, 0, 0), '#aebfd1', WALL)
    for i in range(3):                                                    # paneles acolchados del fondo
        for j in range(3): s.cojin((-1.0 + i * 1.0, 2.84, .60 + j * .82), (.94, .14, .78), '#d7e2ee', p=6, mat=PLAIN, n=12)
    for sg in (-1, 1):
        for i in range(3):
            for j in range(3): s.cojin((sg * 1.48, .52 + i * .92, .60 + j * .82), (.14, .88, .78), '#d7e2ee', p=6, mat=PLAIN, n=12)
        s.caja((sg * .95, 1.45, 2.735), (.16, 2.3, .05), FRIO, .02, EMIT, emit=6.5)
    s.caja((-.95, 2.35, .42), (.95, .72, .10), '#93a4b8', .03, METAL); s.cojin((-.95, 2.35, .52), (.92, .68, .15), '#e8eef5', p=5); s.cojin((-1.22, 2.42, .63), (.34, .46, .12), '#f5f8fb', p=3)
    s.caja((-.95, 2.35, .27), (.10, .6, .30), '#6f7f93', .02, METAL)
    s.g = 'marco'
    for sg in (-1, 1): s.caja((sg * 1.66, .02, 1.45), (.30, .34, 2.95), ACERO, .05, METAL); s.caja((sg * 1.66, -.16, 1.45), (.10, .03, 2.3), NARANJA, .01); [s.cil((sg * 1.66, -.15, z), .045, .04, '#aab7c8', METAL, 14, (90, 0, 0)) for z in (.35, 2.6)]
    s.caja((0, .02, 2.90), (3.62, .38, .32), ACERO, .05, METAL); s.caja((0, .02, .08), (3.62, .38, .17), ACERO, .05, METAL); s.caja((0, -.18, 2.90), (1.05, .05, .20), OSC, .02); s.caja((0, 1.45, 3.12), (3.5, 3.1, .16), '#5f6d82', .05, METAL)
    for sg in (-1, 1): s.caja((sg * 1.70, 1.5, 1.45), (.22, 2.9, 2.95), '#5f6d82', .05, METAL); s.tubo([(sg * 1.2, 1.2, 3.2), (sg * 1.2, 1.2, 4.6), (sg * 2.0, 1.4, 5.98)], .10, '#5a687c', METAL, 12)
    s.torno((0, 1.4, 3.20), [(.75, 0), (.80, .06), (.72, .26), (.40, .34), (.34, .9), (.34, 2.8)], '#5a687c', METAL, 30)
    s.g = 'consola'                                                      # consola del guardia (derecha, de este lado)
    s.caja((2.75, -.55, .48), (.85, .55, .96), '#46546a', .06, METAL); s.caja((2.75, -.66, 1.03), (.90, .62, .07), '#2b3546', .02, METAL, (14, 0, 0)); [s.caja((2.48 + i * .13, -.80, 1.045 + .0), (.08, .08, .03), c, .01, EMIT, (14, 0, 0), emit=2.4) for i, c in enumerate(('#ff5a4a', '#ffc24a', '#5affa8', '#5ab8ff', '#ffc24a'))]; s.caja((2.75, -.42, 1.42), (.74, .06, .46), '#1b2230', .02, METAL, (-6, 0, 0))
    s.g = 'base'; s.caja((0, 90, -60), (.1, .1, .1), '#000000', .01)
    # capa A 'celda': luz fría de la celda (lo que se derrama a la sala). capa B 'sala': ámbar de los muros y luz de techo. Cada toma mezcla las dos a su gusto
    s.area('celda', (-.95, 1.45, 2.68), (-.95, 1.45, 0), .3, 2.3, 34, '#cfe8ff'); s.area('celda', (.95, 1.45, 2.68), (.95, 1.45, 0), .3, 2.3, 34, '#cfe8ff')
    s.area('sala', (0, -3.6, 5.9), (0, -2.0, 0), 1.6, 1.6, 420, '#ffc98f'); [s.area('sala', (sg * 5.0, -2, 3.2), (0, -1, 1), .5, 5, 150, '#ff9a4a') for sg in (-1, 1)]; [s.area('sala', (sg * 3.6, 2.6, 5.9), (sg * 3.6, 4.0, 1.5), 1.2, .6, 260, '#9fc8ff') for sg in (-1, 1)]; s.cielo('sala', .10, '#5f86c9')
    s.emi = {'celda': .25, 'sala': .8}; return s

SETS = dict(celda=celda)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')): SETS[n]().hornear(spp)
