"""Escenarios de «Tengo un solo seguidor»: la plaza de la Agencia (con tarima), el patio del colegio (con asta y banca) y el apartamento de Nico y su mamá.
Uso: python3 engine/blender/sets_seguidor.py <plazaA|patio|cocinita|agencia|todos> [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: x derecha, y fondo, z arriba. En three: (x, z, -y). La torre de 60 pisos la pone three: se cae."""
import sys, os, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_redondos import Set, PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL
from sets_heroe import cub, edificio, farol, arbol
from sets_creeme import puerta, cortina
AZ, ORO, HUESO, PAL = '#22397f', '#f0b43a', '#efe6d6', ['#d97a5f', '#e6b48c', '#6fa39a', '#c98f5a', '#8f78a8', '#dd9a48']

def figura(s, x, y, z, e, c, sg=-1):                                      # el emblema de la Agencia: una persona dentro de un aro
    s.torno((x, y, z), [(e * .92, -.02), (e, -.02), (e, .02), (e * .92, .02), (e * .92, -.02)], c, METAL, 48, (90, 0, 0)); s.esf((x, y, z + e * .26), (e * .24, .05, e * .24), c, METAL, 24)
    s.caja((x, y, z - e * .34), (e * .86, .07, e * .50), c, e * .22, METAL)

def plazaA():
    s = Set('plazaA'); s.D = .30; r = random.Random(41)
    s.g = 'piso'; s.panel((-17, -16, 0), (34, 0, 0), (0, 40, 0), '#d8c7a8', TILE, d=.24)
    for k in range(9): s.caja((0, -13.5 + k * 3.4, .004), (30, .26, .012), '#b9a37f', .004, PLAIN, d=.4)
    for x in (-10.2, -5.1, 0, 5.1, 10.2): s.caja((x, 0, .006), (.26, 30, .012), '#b9a37f', .004, PLAIN, d=.4)
    s.g = 'base'
    for sg in (-1, 1):                                                    # edificios a los lados
        for k in range(6): h = r.uniform(9, 19); edificio(s, (sg * 19.5, -13 + k * 6.6, 0), 6, 6.2, h, PAL[(k * 2 + (sg > 0)) % 6], '-x' if sg > 0 else '+x', r, piso=1.35, vent=1.15, d_=1.0, prob=.35)
    for x, w, h, c in ((-15.5, 7, 21, 1), (-9.6, 4.6, 15, 4), (9.8, 5.0, 18, 2), (15.8, 7, 24, 0)): edificio(s, (x, 27, 0), w, 6, h, PAL[c], '-y', r, base=False, piso=1.5, vent=1.3, d_=1.6, prob=.35, lejos=True)
    for sg in (-1, 1):
        for k in range(4): farol(s, sg * 8.6, -10 + k * 6.4, sg)
        s.caja((sg * 12.4, 0, .16), (2.0, 22, .32), HUESO, .06, d=.35); s.caja((sg * 12.4, 0, .30), (1.7, 21.7, .10), '#7aa45c', .03, LEAF, d=.4)
        for k in range(6): arbol(s, sg * 12.4, -9.5 + k * 3.8, 3.0 + .4 * (k % 2), ('#5aa060', '#7ab054')[k % 2], sem=k * 3 + sg)
    s.g = 'podio'; s.caja((0, 17, .25), (13, 11, .5), HUESO, .06, d=.5); s.caja((0, 17, .6), (12, 10, .3), '#d2c8b6', .05, d=.5)
    s.g = 'tarima'; s.caja((0, 5.4, .52), (9.4, 4.6, 1.04), AZ, .04, PLAIN, d=.18); s.caja((0, 5.4, 1.06), (9.7, 4.9, .10), '#2f3a55', .02, PLAIN, d=.2); s.caja((0, 2.98, .92), (9.72, .06, .14), ORO, .02, METAL)
    for i in range(3): [s.caja((sg * (5.05 + i * .34), 5.4, .82 - i * .29), (.36, 1.7, .10), '#39445f', .02) for sg in (-1, 1)]
    for i in range(7): s.caja((-3.9 + i * 1.3, 2.965, .46), (.06, .05, .72), ORO, .01, METAL)
    s.g = 'armazon'
    for sg in (-1, 1):
        for dx in (-.16, .16):
            for dy in (-.16, .16): s.cil((sg * 4.5 + dx, 7.4 + dy, 1.1), .032, 5.2, '#c4cad4', METAL, 8)
        for k in range(9): s.caja((sg * 4.5, 7.4, 1.4 + k * .56), (.40, .40, .03), '#c4cad4', .01, METAL, (0, 14 * (-1) ** k, 0))
        s.caja((sg * 4.5, 6.2, 1.85), (.95, .75, 1.45), '#1c2130', .05); [s.cil((sg * 4.5, 5.83, z), .24, .03, '#39415a', PLAIN, 28, (90, 0, 0)) for z in (1.55, 2.12)]
    for dz in (0, .32): s.caja((0, 7.4, 6.2 + dz), (9.3, .06, .06), '#c4cad4', .015, METAL)
    for k in range(16): s.caja((-4.4 + k * .587, 7.4, 6.36), (.03, .03, .44), '#c4cad4', .01, METAL, (0, 32 * (-1) ** k, 0))
    for k in range(6): s.caja((-3.4 + k * 1.36, 7.2, 6.05), (.26, .30, .30), '#1c2130', .04); s.cil((-3.4 + k * 1.36, 7.03, 6.02), .10, .02, '#fff0c4', EMIT, 20, (90, 0, 0), emit=1.6)
    s.g = 'telones'
    for x, c in ((-3.0, AZ), (3.0, AZ)):
        n = 12; V = [(x - .95 + 1.9 * i / n, 7.32 + .035 * math.sin(i * 1.4), 0) for i in range(n + 1)]
        for i in range(n): a, b = np.array(V[i]), np.array(V[i + 1]); s.panel(a + [0, 0, 1.75], b - a, (0, 0, 4.25), c, CLOTH, d=.22)
        s.caja((x, 7.28, 1.78), (1.94, .05, .09), ORO, .02, METAL); figura(s, x, 7.22, 4.25, .62, ORO)
    s.g = 'vallas'
    for i in range(8):
        x = -7.0 + i * 2.0
        for z in (.18, 1.02): s.caja((x, 1.2, z), (1.86, .045, .045), '#c9d0da', .015, METAL)
        for k in range(8): s.caja((x - .86 + k * .246, 1.2, .60), (.026, .026, .84), '#c9d0da', .008, METAL)
        for q in (-.7, .7): s.caja((x + q, 1.2, .03), (.06, .56, .05), '#9aa3b0', .015, METAL)
    s.g = 'base'; s.caja((0, 95, -80), (.1, .1, .1), '#000000', .01)
    s.sol('dia', (-7, -8, 10), 3.7, '#ffe2b4', 3); s.cielo('dia', .92, '#b4ceff')
    s.sol('noche', (6, -5, 9), .30, '#9fb8ff', 5); s.cielo('noche', .16, '#4a62b8'); s.area('noche', (0, 3.0, 6.4), (0, 5.4, 1), 7, 1.6, 620, '#ffd59a')
    for sg in (-1, 1): [s.punto('noche', (sg * 7.8, -10 + k * 6.4, 3.0), .16, 70, '#ffc98a') for k in range(4)]
    s.emi = {'dia': .12, 'noche': 1.0}; return s

def patio():
    s = Set('patio'); s.D = .16; r = random.Random(8); LAD = '#c8674b'; Y = 7.0
    s.panel((-13, -9, 0), (26, 0, 0), (0, 16.2, 0), '#c7b394', PLAIN, d=.20)
    for (x, y, w, h) in ((0, -1.0, 11.6, .09), (0, -6.4, 11.6, .09), (-5.8, -3.7, .09, 5.5), (5.8, -3.7, .09, 5.5), (0, -3.7, .09, 5.5)): s.caja((x, y, .004), (w, h, .010), '#fbf6ea', .003, PLAIN, d=.4)
    s.torno((0, -3.7, 0), [(1.15, .002), (1.15, .010), (1.24, .010), (1.24, .002)], '#fbf6ea', PLAIN, 64)
    # fachada de ladrillo de dos pisos con ventanas y entrada
    H = 6.6; X = [(-10.6, -8.6), (-7.6, -5.6), (-4.6, -2.6), (2.6, 4.6), (5.6, 7.6), (8.6, 10.6)]
    hu = [(a + 12, b + 12, z, z + 1.45) for a, b in X for z in (1.05, 4.15)] + [(12 - 1.5, 12 + 1.5, .36, 2.95), (12 - 1.35, 12 + 1.35, 4.15, 5.6)]
    s.pared((-12, Y, 0), (24, 0, 0), H, LAD, hu)
    for z, h in ((3.42, .26), (H - .06, .34), (.18, .36)): s.caja((0, Y - .06, z), (24.2, .20, h), '#f0dfc4', .02, d=.35)
    for a, b in X + [(-1.35, 1.35)]:
        for z in ((1.05, 4.15) if a != -1.35 else (4.15,)):
            c, w = (a + b) / 2, b - a; s.panel((a, Y + .16, z), (w, 0, 0), (0, 0, 1.45), '#5f88a4', GLOSS, d=.4)
            for q in (a, c, b): s.caja((q, Y + .04, z + .72), (.08, .12, 1.50), '#fbf4e6', .012, d=.4)
            for q in (z, z + .74, z + 1.45): s.caja((c, Y + .04, q), (w + .08, .12, .08), '#fbf4e6', .012, d=.4)
            s.caja((c, Y - .08, z - .08), (w + .30, .22, .09), '#f0dfc4', .015, d=.3)
    s.caja((0, Y - .5, .18), (3.8, 1.3, .36), '#d9c9ac', .03); s.caja((0, Y - 1.1, .09), (4.4, 1.0, .18), '#d9c9ac', .03); s.caja((0, Y - .45, 3.10), (4.0, 1.4, .20), '#f0dfc4', .04)
    for sg in (-1, 1): s.cil((sg * 1.7, Y - .95, .36), .13, 2.66, '#fbf4e6', PLAIN, 24)
    s.panel((-1.5, Y + .30, .36), (3.0, 0, 0), (0, 0, 2.6), '#1d2a36', PLAIN, d=.4)
    for sg in (-1, 1): s.caja((sg * .72, Y + .10, 1.58), (1.36, .08, 2.42), '#2f7f78', .02, WOOD); s.panel((sg * .72 - .42, Y + .05, 1.55), (.84, 0, 0), (0, 0, .95), '#8fb8c8', GLOSS, d=.3); s.esf((sg * .16, Y + .02, 1.42), .05, ORO, METAL)
    # asta, banca, cancha y árboles
    s.g = 'asta'; s.caja((3.1, 1.6, .16), (1.0, 1.0, .32), '#cfc4b0', .04); s.caja((3.1, 1.6, .38), (.66, .66, .14), '#b9ad98', .03); s.cil((3.1, 1.6, .4), .058, 6.8, '#e4e8ee', METAL, 20); s.esf((3.1, 1.6, 7.28), .13, ORO, METAL)
    s.g = 'banca'
    for z, y in ((.46, 0), (.46, -.15), (.46, .15), (.74, .27), (.92, .30)): s.caja((-3.3, 2.0 + y, z), (2.1, .12 if z < .5 else .05, .05 if z < .5 else .13), '#c98a4e', .015, WOOD)
    for x in (-4.15, -2.45): s.caja((x, 2.02, .23), (.07, .44, .46), '#39434f', .015, METAL); s.caja((x, 2.32, .72), (.06, .05, .62), '#39434f', .012, METAL)
    s.g = 'base'
    for x, y, h, k in ((-5.6, 3.0, 3.4, 1), (-9.4, 4.4, 3.8, 2), (6.4, 4.2, 3.2, 3), (9.6, 3.0, 3.7, 4)): arbol(s, x, y, h, ('#5fa562', '#86b552')[k % 2], sem=k)
    s.cil((8.2, -3.7, 0), .09, 3.0, '#7a858f', METAL, 16); s.caja((7.6, -3.7, 3.1), (.07, 1.6, 1.05), '#fbf6ea', .02); s.caja((7.55, -3.7, 2.95), (.03, .56, .42), '#d9493a', .01); s.torno((7.2, -3.7, 2.72), [(.23, -.012), (.25, 0), (.23, .012), (.215, 0), (.23, -.012)], '#e8783a', METAL, 36)
    for sg in (-1, 1): s.caja((sg * 12.4, -1, .5), (.8, 16, 1.0), '#5f9a5a', .10, LEAF, d=.3)
    for x, y, h, c in ((-16, 12, 13, 1), (-9, 16, 17, 3), (9.5, 15, 14, 2), (16.5, 12, 18, 4)): edificio(s, (x, y, 0), 6, 5, h, PAL[c], '-y', r, base=False, piso=1.5, vent=1.3, d_=2, prob=.3, lejos=True)
    s.caja((0, 95, -80), (.1, .1, .1), '#000000', .01)
    s.sol('dia', (-6, -8, 9), 4.4, '#ffe8c2', 3); s.cielo('dia', 1.0, '#c2d8ff')
    s.sol('tarde', (-9, -5, 4.0), 4.2, '#ffb066', 3); s.cielo('tarde', .80, '#c9b4e6'); s.emi = {'dia': .1, 'tarde': .5}; return s

def cocinita():
    s = Set('cocinita'); s.D = .075; P1, P2, MAD = '#93b8a4', '#e3cf9e', '#9a6a42'
    for i in range(13):                                                    # piso de cuadros
        for j in range(12): s.panel((-2.6 + i * .4, -2.4 + j * .4, 0), (.4, 0, 0), (0, .4, 0), ('#f0e2c4', '#c9705a')[(i + j) % 2], TILE, d=.1)
    s.panel((-2.6, 2.4, 2.75), (5.2, 0, 0), (0, -4.8, 0), '#e9dfc8', PLAIN, d=.2)
    s.pared((-2.6, 2.4, 0), (5.2, 0, 0), 2.75, P1, [(.55, 1.95, 1.22, 2.25), (3.45, 4.35, 0, 2.10)]); s.pared((2.6, 2.4, 0), (0, -4.8, 0), 2.75, P1); s.pared((-2.6, -2.4, 0), (0, 4.8, 0), 2.75, P1)
    for a, b in ((-2.6, .85), (1.75, 2.6)): s.caja(((a + b) / 2, 2.375, .48), (b - a, .04, .96), P2, .008, WOOD); s.caja(((a + b) / 2, 2.36, .98), (b - a, .06, .05), MAD, .012, WOOD)
    for sg in (-1, 1): s.caja((sg * 2.575, 0, .48), (.04, 4.8, .96), P2, .008, WOOD); s.caja((sg * 2.56, 0, .98), (.06, 4.8, .05), MAD, .012, WOOD)
    for x, z, w, h in ((1.02, 2.0, .3, .5), (-2.35, 2.2, .35, .4)): s.caja((x, 2.392, z), (w, .012, h), '#b9c9a8', .003, d=.12)      # papel gastado
    for x in (-2.07, -1.35, -.63): s.caja((x, 2.40, 1.735), (.06, .14, 1.06), '#fbf4e4', .012, WOOD)
    for z in (1.22, 1.74, 2.26): s.caja((-1.35, 2.40, z), (1.50, .14, .06), '#fbf4e4', .012, WOOD)
    s.caja((-1.35, 2.30, 1.18), (1.62, .20, .05), '#fbf4e4', .015, WOOD); cortina(s, -2.18, 5, 2.27, 1.16, 1.18, '#e08a5a'); cortina(s, -.80, 5, 2.27, 1.16, 1.18, '#e08a5a'); s.tubo([(-2.28, 2.27, 2.36), (-.42, 2.27, 2.36)], .016, MAD, WOOD)
    puerta(s, 1.30, 2.4, .90, 2.08, '#a8503a', '#bd6248', '#fbf4e4'); s.g = 'base'
    # mesón con estufa y lavaplatos, nevera y alacena
    s.caja((-1.62, 2.06, .43), (1.90, .60, .86), '#f2ead6', .02, WOOD); [s.caja((-2.32 + i * .47, 1.75, .44), (.43, .02, .68), '#e08a5a' if i % 3 else '#f0a070', .012, WOOD) for i in range(4)]; s.caja((-1.62, 2.05, .885), (1.96, .64, .05), '#7f8f94', .012, GLOSS)
    s.caja((-1.95, 2.05, .915), (.50, .42, .02), '#c4ccd2', .01, METAL); s.tubo([(-1.95, 2.28, .92), (-1.95, 2.28, 1.13), (-1.95, 2.17, 1.17), (-1.95, 2.11, 1.10)], .016, '#c4ccd2', METAL)
    for x in (-1.12, -.86): s.torno((x, 2.05, .91), [(.09, 0), (.095, .012), (.08, .016), (.07, .01), (.09, 0)], '#2a2f38', METAL, 24)
    s.torno((-.86, 2.05, .93), [(0, 0), (.115, 0), (.125, .02), (.125, .16), (.13, .165), (.118, .165), (.115, .03), (0, .02)], '#d9493a', GLOSS, 32); s.tubo([(-.73, 2.05, 1.05), (-.66, 2.05, 1.06), (-.60, 2.05, 1.06)], .014, '#2a2f38', PLAIN)
    s.cojin((-.10, 2.02, .86), (.66, .62, 1.72), '#f0c85a', p=9, mat=GLOSS, n=20); s.caja((-.10, 1.70, 1.14), (.62, .012, .018), '#c79a34', .004); [s.caja((.13, 1.68, z), (.03, .035, h), '#dfe3e8', .01, METAL) for z, h in ((1.38, .26), (.88, .34))]
    # mesa con dos sillas y bombillo
    s.g = 'mesa'; s.torno((.55, -.10, .70), [(0, 0), (.56, 0), (.58, .015), (.58, .035), (.56, .05), (0, .05)], '#d9a566', WOOD, 48); s.cil((.55, -.10, .06), .055, .64, MAD, WOOD, 16); s.torno((.55, -.10, 0), [(0, 0), (.28, 0), (.29, .02), (.10, .07), (0, .07)], MAD, WOOD, 32); s.torno((.55, -.10, .751), [(0, 0), (.40, 0), (.40, .004), (0, .004)], '#fbf4e4', CLOTH, 40)
    s.g = 'sillas'
    for x, sg in ((-.32, -1), (1.42, 1)):
        s.caja((x, -.10, .44), (.42, .42, .05), '#e08a5a', .02, WOOD); s.caja((x + sg * .20, -.10, .84), (.04, .40, .26), '#e08a5a', .02, WOOD)
        for a in (-1, 1): s.caja((x + sg * .19, -.10 + a * .17, .48), (.04, .04, .92), MAD, .01, WOOD); s.caja((x - sg * .17, -.10 + a * .17, .21), (.04, .04, .42), MAD, .01, WOOD)
    s.g = 'base'; s.tubo([(.55, -.10, 2.75), (.55, -.10, 2.18)], .010, '#2a2f38'); s.torno((.55, -.10, 1.98), [(.20, 0), (.17, .10), (.05, .20), (0, .21)], '#e08a5a', GLOSS, 36); s.esf((.55, -.10, 1.99), .07, '#ffe6b4', EMIT, 20, emit=2.0)
    # mueble del televisor contra la pared izquierda, calendario y ganchos
    s.caja((-2.28, -.55, .28), (.56, 1.05, .56), MAD, .02, WOOD); [s.caja((-1.995, -.80 + i * .50, .28), (.02, .46, .44), '#b07a4c', .01, WOOD) for i in range(2)]
    s.caja((2.565, .35, 1.65), (.012, .34, .46), '#fbf6ea', .003); s.caja((2.555, .35, 1.79), (.012, .34, .16), '#d9493a', .003)
    s.planta((2.25, 1.95, 0), .75, '#4f9a56', '#d9764a', 13, 5)
    s.punto('noche', (.55, -.10, 1.86), .07, 58, '#ffcb8a'); s.area('noche', (-1.35, 2.9, 1.9), (-.6, 0, .6), 1.4, 1.0, 26, '#7f9dff'); s.cielo('noche', .05, '#5a6aa8')
    s.sol('dia', (-5, 8, 5.5), 4.0, '#ffe2b0', 2); s.area('dia', (-1.35, 2.7, 1.8), (.2, -.4, .6), 1.5, 1.1, 130, '#fff0d4'); s.area('dia', (0, -.4, 2.65), (0, 0, 0), 3.6, 3, 46, '#fff4e0'); s.cielo('dia', .10, '#ffe9cf'); s.emi = {'noche': 1.0, 'dia': .2}; return s

def agencia():
    s = Set('agencia'); s.D = .13; r = random.Random(5); MU = '#2a4590'
    s.panel((-4.6, -5.0, 0), (9.2, 0, 0), (0, 9.4, 0), '#c9d2e6', GLOSS, d=.14)
    for k in range(6): s.caja((0, -4.4 + k * 1.55, .003), (9.0, .05, .008), '#a9b5d2', .002, PLAIN, d=.4)
    s.panel((-4.6, 4.4, 4.2), (9.2, 0, 0), (0, -9.4, 0), '#e9ecf6', PLAIN, d=.3)
    s.pared((-4.6, 4.4, 0), (9.2, 0, 0), 4.2, MU); s.pared((4.6, 4.4, 0), (0, -9.4, 0), 4.2, '#e4e6f0'); s.pared((-4.6, -5.0, 0), (0, 9.4, 0), 4.2, '#e4e6f0', [(1.2, 4.2, .5, 3.4), (5.2, 8.2, .5, 3.4)])
    for a in (-3.8, .2):
        for y in (0, 1.5, 3.0): s.caja((-4.6, a + y, 1.95), (.14, .07, 2.95), HUESO, .015, d=.3)
        for z in (.5, 1.95, 3.4): s.caja((-4.6, a + 1.5, z), (.14, 3.05, .07), HUESO, .015, d=.3)
    figura(s, 0, 4.30, 2.75, .92, ORO); s.caja((0, 4.36, 1.30), (9.2, .05, .07), ORO, .02, METAL); s.caja((0, 4.37, .10), (9.2, .05, .20), '#1c2f66', .02)
    for x in (-3.3, 3.3): s.caja((x, 4.34, 2.3), (.9, .05, 2.9), '#3f61b8', .02); s.caja((x, 4.30, 2.3), (.60, .03, 2.6), '#cfe0ff', .02, EMIT, emit=1.0)
    s.g = 'meson'; s.caja((0, 1.7, .52), (3.4, .80, 1.04), '#f4f1ea', .05, GLOSS); s.caja((0, 1.68, 1.08), (3.6, .96, .08), AZ, .03, GLOSS); s.caja((0, 1.27, .55), (3.0, .03, .10), ORO, .02, METAL); s.caja((0, 1.28, .14), (3.4, .03, .20), AZ, .01)
    s.g = 'cordones'
    for sg in (-1, 1):
        for k in range(3):
            y = .55 - k * 1.35; s.cil((sg * .95, y, 0), .15, .035, ORO, METAL, 28); s.cil((sg * .95, y, 0), .025, .96, ORO, METAL, 14); s.esf((sg * .95, y, .99), .045, ORO, METAL, 16)
            if k < 2: s.tubo([(sg * .95, y - t * 1.35, .88 - .22 * math.sin(math.pi * t)) for t in np.linspace(0, 1, 12)], .024, '#c9382c', CLOTH, 10)
    s.g = 'base'; s.planta((3.9, 3.6, 0), 1.2, '#4f9a56', '#f4f1ea', 15, 4); s.planta((-3.9, 3.6, 0), 1.2, '#4f9a56', '#f4f1ea', 15, 6)
    for x in (-2.4, 0, 2.4):
        for y in (-2.6, 0, 2.6): s.caja((x, y, 4.17), (1.3, .34, .04), '#fff6e4', .01, EMIT, emit=1.3)
    s.area('dia', (0, 0, 4.0), (0, .4, 0), 6, 7, 420, '#fff4e2'); s.area('dia', (-4.4, -.8, 2.1), (0, 0, .8), 5, 2.6, 190, '#dfeaff'); s.cielo('dia', .30, '#dfe8ff')
    s.area('noche', (-4.9, -.8, 3.0), (1.0, 0, 0), 6, 2.4, 300, '#7f9dff'); s.punto('noche', (0, 3.4, 3.4), .2, 60, '#ffc987'); s.cielo('noche', .06, '#4a62b8'); s.emi = {'dia': 1.0, 'noche': .35}; return s

SETS = dict(plazaA=plazaA, patio=patio, cocinita=cocinita, agencia=agencia)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')): SETS[n]().hornear(spp)
