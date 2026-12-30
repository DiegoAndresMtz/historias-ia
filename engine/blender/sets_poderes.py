"""Escenarios de «Todos tienen poderes menos yo»: la plaza de la fuente, la escalera de piedra con el pueblo abajo, la presa rota, el molino, el cementerio, la cabaña de Adrián, las salas de doña Inés, Elías y Marta, y la planta del agua.
Uso: python3 engine/blender/sets_poderes.py <plazap|escalera|presa|molino|tumba|cabana|salaI|salaE|salaM|planta|todos> [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: x derecha, y fondo, z arriba. En three: (x, z, -y). El pueblo es de montaña: zócalo blanco, segundo piso de madera oscura y techos a dos aguas. No tiene faroles: ellos no los necesitan."""
import sys, os, math, random, json
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_1518 import Set, mover, barril
from sets_redondos import PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL, lin, rot
from sets_avion import malla, terreno, mezcla, ruido2, pino
from sets_heroe import cub
from sets_creeme import cortina
from sets_pueblo import ventana, cuarto, silla, suelo
YESO = ['#efe9dc', '#e6e2da', '#f0e3cc', '#dfe4e2', '#ead9c8']; MAD = ['#5a3a28', '#6a4630', '#4c3324', '#70492f']; LAJA = ['#4a5560', '#566270', '#414b56', '#5f6b76']; POST = ['#3f7a5a', '#a8433a', '#3f6f9a', '#d9a03a', '#7a4f8a']
RD = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'remo', 'src', 'data')

def chalet(s, w, c, sem, d=(0, 0, 0), ang=0, pu=None, prof=5.2, balcon=True, prob=.0, post=None):
    """Casa de montaña con el hastial al frente: la fachada queda en y = 0 mirando a -y."""
    r = random.Random(sem); n0 = len(s.parts); H1, H2 = 2.7, 2.2; H = H1 + H2; at = w * .40; m = r.choice(MAD); post = post or r.choice(POST); hu = [(w / 2 + pu - .55, w / 2 + pu + .55, 0, 2.2)] if pu is not None else []
    s.pared((-w / 2, 0, 0), (w, 0, 0), H1, c, hu, WALL)
    for sg in (-1, 1): s.panel((sg * w / 2, 0 if sg > 0 else prof, 0), (0, prof * sg, 0), (0, 0, H1), c, WALL, d=.6); s.panel((sg * (w / 2 + .10), -.1 if sg > 0 else prof, H1), (0, (prof + .1) * sg, 0), (0, 0, H2), m, WOOD, d=.6)
    for a, b in ([(-w / 2 - .04, w / 2 + .04)] if pu is None else [(-w / 2 - .04, pu - .68), (pu + .68, w / 2 + .04)]):
        x = a
        while x < b - .05: k = min(r.uniform(.30, .55), b - x); [s.caja((x + k / 2, -.05, z), (k - .03, .14, .25), r.choice(('#9a9c9e', '#a8a8a6', '#8b8e92')), .03, PLAIN, d=.4) for z in (.13, .40)]; x += k
    nt = 9
    for i in range(nt): z = H1 + (i + .5) * H2 / nt; s.caja((0, -.06, z), (w + .22, .14, H2 / nt - .015), m if i % 2 else mz(m, .10), .02, WOOD, d=.5)
    q = 9
    for i in range(q): z = H + at * i / q; a = (w / 2 + .1) * (1 - (i + .5) / q); s.caja((0, -.06, z + at / q / 2), (2 * a, .14, at / q - .012), m if i % 2 else mz(m, .10), .02, WOOD, d=.5)
    s.caja((0, -.08, H1 - .02), (w + .3, .22, .18), mz(m, -.25), .02, WOOD, d=.4)
    an = math.degrees(math.atan2(at, w / 2)); Lt = math.hypot(at, w / 2) + .75; nf = 9; L = r.sample(LAJA, 2)
    for sg in (-1, 1):
        for i in range(nf): t = (i + .5) / nf; s.caja((sg * (w / 2 + .62) * (1 - t), prof / 2 - .45, H - .40 + (at + .48) * t + .09), (Lt / nf * 1.28, prof + 1.5, .08), L[i % 2], .015, PLAIN, (0, sg * (an - 5), 0), d=.5)
        s.caja((sg * (w / 4 + .30), -1.12, H + at / 2 - .20), (Lt, .07, .22), mz(m, .18), .02, WOOD, (0, sg * an, 0), d=.4)
    s.caja((0, prof / 2 - .45, H + at + .16), (.30, prof + 1.5, .12), L[0], .03, PLAIN, d=.6)
    xs = [x for x in ((-w / 2 + 1.0, w / 2 - 1.0) if w < 5 else (-w / 2 + 1.0, 0, w / 2 - 1.0)) if pu is None or abs(x - pu) > 1.1]
    for x in xs: ventana(s, x, 1.55, .90, 1.05, r.random() < prob, post, 0)
    if balcon:
        s.caja((0, -.62, H1 + .02), (w * .86, 1.0, .10), mz(m, .06), .02, WOOD, d=.4); s.caja((0, -1.08, H1 + .92), (w * .86, .08, .08), mz(m, .06), .02, WOOD, d=.4); k = int(w * .86 / .22)
        for i in range(k): s.caja((-w * .43 + (i + .5) * w * .86 / k, -1.08, H1 + .48), (.11, .035, .82), mz(m, .06), .01, WOOD, d=.8)
        for i in range(int(w * .8 / .16)): s.esf((-w * .39 + i * .16, -1.20 + r.uniform(-.03, .03), H1 + .96 + r.uniform(-.03, .04)), .09, r.choice(('#d9483a', '#e0607a', '#4f7a42', '#4f7a42', '#f0ead8')), LEAF, 8, ruido=.1, semilla=i)
    for x in ((-w * .24, w * .24) if w > 4.4 else (0,)): ventana(s, x, H1 + 1.18, .85, 1.05, r.random() < prob, post, -.12)
    ventana(s, 0, H + at * .36, .50, .55, r.random() < prob, post, -.12, rej=2)
    s.caja((w * .22, prof * .6, H + at * .95), (.60, .60, 1.5), '#c9c4ba', .03, PLAIN, d=.5); s.caja((w * .22, prof * .6, H + at * .95 + .78), (.78, .78, .10), L[1], .03, PLAIN, d=.5)
    if pu is not None:
        for dx in (-.62, .62): s.caja((pu + dx, -.03, 1.13), (.14, .20, 2.26), mz(m, .1), .025, WOOD, d=.4)
        s.caja((pu, -.03, 2.29), (1.42, .22, .18), mz(m, .1), .025, WOOD, d=.4); s.caja((pu, -.32, .06), (1.4, .64, .12), '#a8a8a6', .025, PLAIN, d=.4)
        for i in range(5): s.caja((pu - .43 + i * .215, .02, 1.12), (.208, .06, 2.18), post, .012, WOOD, d=.4)
        s.esf((pu - .40, -.045, 1.05), .045, '#c9a050', METAL, 10)
    mover(s, n0, ang, d)
def mz(c, k):                                                           # aclara (k > 0) u oscurece un color hex
    v = [int(c[i:i + 2], 16) for i in (1, 3, 5)]; return '#' + ''.join('%02x' % int(np.clip(x + (255 - x) * k if k > 0 else x * (1 + k), 0, 255)) for x in v)

def mini(s, x, y, z, w, ang, sem, W):                                   # chalet de lejos; apunta sus ventanas en W para prenderlas en three
    r = random.Random(sem); n0 = len(s.parts); c, m, L = r.choice(YESO), r.choice(MAD), r.choice(LAJA); p = w * 1.05; at = w * .42; H1, H = 1.9, 3.5
    cub(s, (0, p / 2, H1 / 2), (w, p, H1), c, WALL, d=1.2, caras='xXyY'); cub(s, (0, p / 2 - .06, (H1 + H) / 2), (w + .16, p + .16, H - H1), m, WOOD, d=1.2, caras='xXyYz')
    V = np.array([(-w / 2 - .08, -.14, H), (w / 2 + .08, -.14, H), (0, -.14, H + at)], float); s.add(V, np.tile([0, -1., 0], (3, 1)), V[:, [0, 2]], np.array([[0, 1, 2, 2]]), mz(m, .06), WOOD)
    for sg in (-1, 1): Lt = math.hypot(at, w / 2) + .55; s.caja((sg * (w / 4 + .16), p / 2 - .2, H + at / 2 - .06), (Lt, p + 1.0, .14), L if sg > 0 else mz(L, .08), .03, PLAIN, (0, sg * math.degrees(math.atan2(at, w / 2)), 0), d=1.0)
    s.caja((0, -.42, H1 + .05), (w * .8, .62, .10), mz(m, .1), .02, WOOD, d=1); s.caja((0, -.70, H1 + .42), (w * .8, .06, .34), mz(m, .15), .02, WOOD, d=1); cub(s, (w * .22, p * .6, H + at * .9), (.42, .42, .9), '#c9c4ba', d=1)
    a = math.radians(ang); F = []
    for (vx, vz) in ((-w * .26, .95), (w * .26, .95), (-w * .24, H1 + .98), (w * .24, H1 + .98), (0, H + at * .34)):
        g = .50 if vz < H else .36; yy = -.02 if vz < H1 else -.16; cub(s, (vx, yy, vz), (g + .10, .04, g + .22), '#efe6d4', d=1, caras='y'); cub(s, (vx, yy - .025, vz), (g, .01, g + .12), '#1c2434', GLOSS, d=1, caras='y'); F.append((vx, yy - .035, vz, g))
    cub(s, (w * .02, -.03, .62), (.52, .05, 1.2), r.choice(POST), WOOD, d=1, caras='y'); mover(s, n0, ang, (x, y, z)); W.append([[round(x + vx * math.cos(a) - vy * math.sin(a), 3), round(z + vz, 3), round(-(y + vx * math.sin(a) + vy * math.cos(a)), 3), round(a, 3), g] for vx, vy, vz, g in F])

def plazap():
    s = Set('plazap'); s.D = .20; s.lig = True; r = random.Random(3); suelo(s, -13, 13, -13, 13, '#a3a6a8', '#878d93', d=.19, aros=(3.6, 6.4)); s.panel((-44, -44, -.05), (88, 0, 0), (0, 60, 0), '#5f7f52', PLAIN, d=3)
    # montaña del fondo con la presa rota y el sendero
    def fz(X, Y):                                                       # ladera suave hasta la presa y dos picos a los lados
        c = np.exp(-(X / 11.) ** 4); k = np.clip((Y - 14.5) / 22, 0, 1.0); a = 9.2 * k ** 1.15 + .35 * np.sin(X * .7 + Y * .5) * np.clip(k * 5, 0, 1); p = np.clip((Y - 25) / 24, 0, 1.25) ** 1.15; r = np.abs(np.sin(X * .23 + 1.9 + Y * .03)) * 9 + np.abs(np.sin(X * .61 + Y * .17)) * 3.2 + np.abs(np.sin(X * 1.37 - Y * .41)) * 1.1
        return a + (1 - c) * p * (13 + r) + c * np.clip((Y - 50) / 12, 0, 1) * (13 + r) - .06
    def col(X, Y, Z): g = np.clip(ruido2(X * .8, Y * .8, .6) * 1.3 - .2, 0, 1); C = mezcla('#4f7a4a', '#7a9a58', g); k = np.clip((Z - 11.5) / 5 + ruido2(X, Y, .9) - .6, 0, 1); C = C * (1 - k[..., None]) + mezcla('#737a83', '#9aa1a8', np.clip(ruido2(X * 1.7, Y * .6 + Z * .5, 1.6) * 1.4 - .2, 0, 1)) * k[..., None]; n = np.clip((Z - 22) / 3 + 1.6 * ruido2(X, Y, 1.4) - .8, 0, 1)[..., None]; return C * (1 - n) + lin('#f2f6fa') * n
    terreno(s, fz, -50, 50, 13, 66, .80, col, LEAF)
    for i in range(17): a = -.44 + i * .055; x = .3 + 23 * math.sin(a); y = 13.4 + 23 * math.cos(a); s.caja((x, y, 13.0), (1.34, .9, 11.0), '#b4b7b8' if i % 2 else '#a9adaf', .03, PLAIN, (0, 0, -math.degrees(a)), d=.9)
    for i in range(9): s.caja((-2.6 + .3 * math.sin(i * 2.3) + i * .13, 35.72, 17.6 - i * .75), (.22 + .10 * (i % 2), .3, .95), '#2f3a44', .02, PLAIN, (0, 24 * math.sin(i * 1.7), 0), d=.8)
    for i in range(30): u = i / 29; s.esf((-2.35 + 1.0 * u + .55 * math.sin(i * 2.7), 35.62 - .08 * (i % 3), 17.4 - 6.2 * u), (.42 + .20 * (i % 3), .30, .50 + .16 * (i % 2)), ('#d3f0ff', '#bfe6fa', '#e4f7ff')[i % 3], GLOSS, 7, ruido=.10, semilla=i)
    for i in range(9): s.torno((-2.6 + .28 * i, 35.45, 12.2 - (i % 3) * .5), [(0, -1.1 - .3 * (i % 2)), (.10, 0), (0, .05)], '#d3f0ff', GLOSS, 7)
    P = [(9.5, 15.5), (4.5, 20), (11, 24), (5.5, 28), (11.5, 32)]
    for (ax, ay), (bx, by) in zip(P, P[1:]):
        for i in range(22): t = i / 22; x, y = ax + (bx - ax) * t, ay + (by - ay) * t; s.caja((x, y, float(fz(np.float64(x), np.float64(y))) + .10), (1.1, .5, .30), '#c9c4b8', .03, PLAIN, d=.8)
    x, y = 12.4, 33.2; z = float(fz(np.float64(x), np.float64(y))); mini(s, x, y, z - .2, 2.6, -8, 3, [])
    for i in range(70):
        x, y = r.uniform(-34, 34), r.uniform(16, 38)
        if abs(x) < 9 and y > 27 or 3 < x < 13.5: continue
        pino(s, x, y, r.uniform(2.6, 4.6), r.choice(('#2f5f48', '#3a6f50', '#28543f')), i, .5, 3); [p.__setitem__('V', p['V'] + np.array([0, 0, float(fz(np.float64(x), np.float64(y)))])) for p in s.parts[-7:]]
    # casas alrededor
    for w, c, k, d, a, pu in ((5.4, 0, 21, (-9.2, 9.0), 26, .9), (4.8, 2, 22, (-3.2, 11.4), 6, -.8), (5.4, 1, 23, (3.6, 11.4), -6, .9), (5.0, 4, 24, (9.4, 8.8), -28, -.8), (5.2, 3, 25, (-11.4, 2.4), 90, .8), (5.0, 2, 26, (-11.4, -4.6), 90, -.8), (5.2, 0, 27, (11.4, 2.2), -90, -.8), (5.0, 1, 28, (11.4, -4.8), -90, .8)): chalet(s, w, YESO[c], k, (*d, 0), a, pu)
    s.g = 'frente'; chalet(s, 5.4, YESO[3], 31, (-3.8, -12.2, 0), 180, .8); chalet(s, 5.4, YESO[0], 32, (3.6, -12.2, 0), 180, -.8); s.g = 'base'
    # la fuente: gradas, pilón ancho, columna y dos tazas (el agua es de three)
    s.lig = False; s.torno((0, 0, 0), [(0, 0), (3.0, 0), (3.0, .16), (2.62, .17), (2.62, .32), (2.30, .33), (2.24, .40), (2.20, .84), (2.34, .90), (2.34, 1.02), (1.98, 1.04), (1.94, .46), (0, .46)], '#c4c0b6', PLAIN, 56)
    for i in range(16): a = i * math.pi / 8; s.caja((2.27 * math.sin(a), -2.27 * math.cos(a), .62), (.16, .10, .44), '#aeaaa0', .02, PLAIN, (0, 0, math.degrees(a)), d=.3)
    s.torno((0, 0, .44), [(.52, 0), (.46, .20), (.24, .34), (.20, 1.00), (.30, 1.12), (.95, 1.30), (1.02, 1.42), (.96, 1.44), (.30, 1.34), (.16, 1.40), (.13, 1.95), (.20, 2.05), (.52, 2.18), (.56, 2.27), (.50, 2.28), (.14, 2.20), (.10, 2.30), (.12, 2.55), (0, 2.66)], '#c4c0b6', PLAIN, 40)
    # pozo de la llave: tapa de hierro y tubo que entra a la fuente
    s.caja((3.55, -1.35, .03), (1.0, 1.0, .06), '#6a7078', .02, METAL, (0, 0, 20)); s.cil((3.55, -1.35, .05), .11, .72, '#4a525c', METAL, 18); s.cil((3.55, -1.35, .70), .16, .07, '#7a828c', METAL, 18); s.tubo([(3.45, -1.30, .16), (2.9, -1.05, .16), (2.45, -.90, .22)], .10, '#4a525c', METAL, 12); s.lig = True
    # puestos del mercado
    for x, y, a, c, k in ((-6.9, 4.6, 40, '#d9643a', 1), (-7.6, .3, 90, '#3f8f7a', 2), (7.0, 4.4, -40, '#d9a03a', 3)):
        n0 = len(s.parts); s.caja((0, 0, .80), (2.3, .95, .08), '#8a5f3e', .02, WOOD); s.caja((0, -.44, .42), (2.3, .05, .72), '#7a5236', .01, WOOD); [s.caja((p * 1.08, q, 1.15), (.08, .08, 2.3), '#6a4630', .012, WOOD) for p in (-1, 1) for q in (-.42, .42)]
        for i in range(7): s.panel((-1.2 + i * .343, -.80, 1.98), (.343, 0, 0), (0, 1.35, .46), c if i % 2 else '#f4ecdc', CLOTH, d=.4); s.panel((-1.2 + i * .343, -.80, 1.74), (.343, 0, 0), (0, 0, .24), c if i % 2 else '#f4ecdc', CLOTH, d=.4)
        for i in range(4):
            q = -.82 + i * .55; s.caja((q, -.04, .93), (.48, .68, .18), '#a87a4a', .015, WOOD); fr = ('#c9402f', '#e8a02e', '#7fa03f', '#d9d2a8', '#8a4a7a')[(i + k) % 5]
            for j in range(12): s.esf((q - .15 + (j % 3) * .15, -.28 + (j // 3) * .16, 1.04 + .02 * (j % 2)), .078, fr, PLAIN, 8)
        mover(s, n0, a, (x, y, 0))
    for x, y, a in ((-5.6, -4.4, 30), (6.2, -4.2, -30)): n0 = len(s.parts); s.caja((0, 0, .46), (1.7, .46, .08), '#7a5236', .02, WOOD); [s.caja((g * .66, 0, .22), (.16, .42, .42), '#a8a8a6', .02, PLAIN) for g in (-1, 1)]; mover(s, n0, a, (x, y, 0))
    s.sol('dia', (-7, -9, 9), 3.3, '#ffeacb', 4); s.cielo('dia', .85, '#b9d2ee'); s.sol('noche', (8, -6, 9), .42, '#8fb0f6', 6); s.cielo('noche', .13, '#3f5c9e'); s.emi = {'dia': 0, 'noche': 0}; return s

ESC = lambda y: -.18 * math.floor((min(y, 29.08) - 1) / .36 + 1e-6) if y > 1 else 0.
def escalera():
    s = Set('escalera'); s.D = .25; s.lig = True; r = random.Random(5); W = []
    def fz(X, Y):
        A = np.abs(X); b = -.5 * np.clip(Y - 1, 0, 28); lad = np.clip((A - 2.0) / 9, 0, 1) ** 1.3 * 3.4 * np.clip((30 - Y) / 14, 0, 1) * np.clip((Y + 3) / 7, 0, 1); atr = 1.05 * np.clip(-9 - Y, 0, 30) ** 1.02 * (1 + .1 * np.sin(X * .5)); val = np.clip((A - 27) / 16, 0, 2) ** 1.2 * 13 * np.clip((Y - 18) / 12, 0, 1); fon = np.clip((Y - 68) / 24, 0, 1.6) ** 1.1 * (15 + 9 * np.abs(np.sin(X * .11 + .8)) + 4 * np.abs(np.sin(X * .31 + Y * .1)) + 1.5 * np.abs(np.sin(X * .9 - Y * .4)))
        n = (.16 * np.sin(X * 1.3 + Y * .7) + .09 * np.sin(X * 2.9 - Y * 1.7)) * np.clip((A - 1.8) / 2, 0, 1); return b + lad + atr + val + fon + n - .10 - .12 * (A < 1.7)
    def col(X, Y, Z): g = np.clip(ruido2(X, Y, .8) * 1.3 - .2, 0, 1); C = mezcla('#4a7048', '#76935a', g); k = np.clip(ruido2(X * 1.3, Y * 1.3, 1.1, 2) * 2.4 - 1.35 + np.clip((np.abs(X) - 8) / 14, 0, .3) * (Y < 28), 0, 1); k = np.maximum(np.maximum(k, np.clip((-10 - Y) / 3, 0, 1)), np.clip((Y - 76) / 6, 0, 1)); n = np.clip((Z - 5) / 3 + 1.4 * ruido2(X, Y, 1.1) - .7, 0, 1) * (Y > 60); C = C * (1 - k[..., None]) + mezcla('#747a82', '#979da3', g) * k[..., None]; return C * (1 - n[..., None]) + lin('#eef3f8') * n[..., None]
    terreno(s, fz, -13, 13, -16, 31, .30, col, LEAF); terreno(s, lambda X, Y: fz(X, Y) - .02, -46, -12.8, -16, 31, 1.1, col, LEAF); terreno(s, lambda X, Y: fz(X, Y) - .02, 12.8, 46, -16, 31, 1.1, col, LEAF); terreno(s, lambda X, Y: fz(X, Y) - .02, -56, 56, 30.6, 104, 1.1, col, LEAF)
    # escalera de piedra
    for i in range(78): z = -.18 * i; [s.caja((x, 1 + .36 * (i + .5) + .02, z - .11), (w - .02, .42, .22), r.choice(('#a9a8a4', '#b6b4ae', '#9c9d9c', '#8f9294')), .03, PLAIN, (0, 0, r.uniform(-1, 1)), d=.5) for x, w in (((-.67, 1.28), (.64, 1.38)) if i % 2 else ((-.40, 1.82), (.93, .88)))]
    for i in range(44):
        y = 1.2 + i * .63; z = -.5 * (y - 1)
        for sg in (-1, 1): s.caja((sg * (1.52 + r.uniform(-.03, .05)), y, z + .12), (.42, .60, .52 + r.uniform(-.06, .10)), r.choice(('#8f9294', '#a09f9b', '#7f858a')), .06, PLAIN, (0, 0, r.uniform(-6, 6)), d=.4)
    # rellano con losas y la cabaña
    for i in range(7):
        for j in range(8): s.caja((-2.0 + i * .66 + (j % 2) * .2, .70 - j * .62, -.05), (.62, .58, .12), r.choice(('#a9a8a4', '#b6b4ae', '#9c9d9c')), .03, PLAIN, (0, 0, r.uniform(-3, 3)), d=.5)
    n0 = len(s.parts); w, h, p = 4.2, 2.35, 3.6; m = '#6a4630'
    for i in range(10): z = .12 + i * .235; [s.cil((x0, -.0, z), .125, L, mz(m, .04 * (i % 3)), WOOD, 12, (0, 90, 0)) for x0, L in (((-w / 2 - .15, .95), (-.10, w / 2 + .25)) if i < 9 else ((-w / 2 - .15, w + .3),))]; s.panel((-w / 2, p, z - .12), (0, -p, 0), (0, 0, .235), m, WOOD, d=.5); s.panel((w / 2, 0, z - .12), (0, p, 0), (0, 0, .235), m, WOOD, d=.5)
    s.caja((-.62, .06, 1.05), (.98, .08, 2.1), '#3f5f6f', .015, WOOD, d=.3); [s.caja((-.62 + q * .54, -.02, 1.08), (.11, .24, 2.16), '#4c3324', .015, WOOD, d=.4) for q in (-1, 1)]; cub(s, (1.0, -.14, 1.35), (.86, .06, .80), '#efe6d4', d=1, caras='y'); cub(s, (1.0, -.18, 1.35), (.72, .02, .66), '#ffcf86', EMIT, .9, d=1, caras='y'); s.caja((1.0, -.20, 1.35), (.05, .03, .68), '#4c3324', .005, WOOD); s.caja((1.0, -.20, 1.35), (.74, .03, .05), '#4c3324', .005, WOOD)
    for i in range(7): z = h + .10 + i * .20; a = (w / 2 + .1) * (1 - (i + .3) / 7.2); s.caja((0, 0, z), (2 * a, .16, .19), mz(m, .05 * (i % 2)), .03, WOOD, d=.5)
    for sg in (-1, 1): s.caja((sg * (w / 4 + .16), p / 2 - .3, h + .78), (math.hypot(w / 2, 1.45) + .7, p + 1.3, .14), '#4a5560', .03, PLAIN, (0, sg * math.degrees(math.atan2(1.45, w / 2)), 0), d=.4)
    s.caja((1.3, 2.2, h + 1.5), (.5, .5, 1.3), '#8f9294', .04, PLAIN, d=.4); mover(s, n0, 180, (4.3, -4.6, 0)); 
    for x, y, a in ((2.0, -3.4, 0),): [s.cil((x + (i % 4) * .22, y - .5, .12 + (i // 4) * .21), .10, .8, '#8a5f3e', WOOD, 10, (90, 0, 0)) for i in range(8)]
    # pueblo abajo: calles de laja, la fuente y las casas
    s.panel((-26, 29.3, -13.98), (52, 0, 0), (0, 40, 0), '#7f8890', PLAIN, d=1.2); s.torno((0, 43, -14), [(0, 0), (2.2, 0), (2.2, .8), (1.9, .8), (1.9, .5), (0, .5)], '#c4c0b6', PLAIN, 28); s.torno((0, 43, -13.6), [(.4, 0), (.2, .5), (.2, 1.1), (.9, 1.4), (.2, 1.5), (.14, 2.1), (.5, 2.3), (0, 2.6)], '#c4c0b6', PLAIN, 20); s.cil((0, 43, -13.5), 1.88, .02, '#7fe0f0', GLOSS, 28)
    k = 0; H = []
    for f, y in enumerate((33.5, 38.5, 44.5, 50.5, 56.5, 62.5)):
        for i in range(-5, 6):
            x = i * 4.7 + (2.2 if f % 2 else 0) + r.uniform(-.5, .5); yy = y + r.uniform(-.7, .7) + .02 * x * x * .4; k += 1
            if abs(x) < 3.4 and f < 2 or math.hypot(x, yy - 43) < 5.6 or abs(x) > 25: continue
            mini(s, x, yy, -14, r.uniform(3.0, 3.7), r.uniform(-14, 14) - x * .7, k, W); H.append((x, yy))
    for i in range(150):
        x, y = r.uniform(-34, 34), r.uniform(-8, 92)
        if abs(x) < 4.6 and y < 31 or (-1 < x < 9 and y < 0) or (abs(x) < 27 and 28 < y < 68) or y > 80: continue
        pino(s, x, y, r.uniform(3.0, 5.6), r.choice(('#2f5f48', '#3a6f50', '#28543f')), i, .5, 3); [p.__setitem__('V', p['V'] + np.array([0, 0, float(fz(np.float64(x), np.float64(y)))])) for p in s.parts[-7:]]
    for i in range(46): x, y = r.choice((-1, 1)) * r.uniform(2.3, 9), r.uniform(-2, 28); q = r.uniform(.15, .55); s.esf((x, y, float(fz(np.float64(x), np.float64(y))) + q * .2), (q * 1.3, q, q * .8), r.choice(('#7f858a', '#8f9498')), PLAIN, 12, ruido=.08, semilla=i)
    json.dump(W, open(os.path.join(RD, 'ventanas_valle.json'), 'w'))
    s.sol('dia', (-9, -7, 9), 3.3, '#ffeacb', 4); s.cielo('dia', .85, '#b9d2ee'); s.sol('noche', (10, 4, 9), .50, '#8fb0f6', 6); s.cielo('noche', .15, '#3f5c9e'); s.emi = {'dia': 0, 'noche': .8}; return s

def presa():
    s = Set('presa'); s.D = .22; r = random.Random(8); R = 24.
    def Yw(x): return R - math.sqrt(R * R - x * x)                       # muro curvo: abre hacia la cámara
    for f in range(9):
        for i in range(-9, 9):
            x = (i + .5 + .5 * (f % 2)) * 1.5; y = -Yw(x) * .8; z = -6 + f * 1.25 + .62; s.g = 'tapon' if abs(x) < 2.6 and 2 <= f <= 7 else 'base'; s.caja((x, y + .5, z), (1.47, 1.0, 1.22), r.choice(('#a5a9ab', '#b0b3b4', '#999ea1', '#a9a8a2')), .05, PLAIN, (0, 0, math.degrees(math.asin(np.clip(-x / R * .8, -1, 1)))), d=.24)
    s.g = 'base'
    for i in range(-9, 10): x = i * 1.5; s.caja((x, -Yw(x) * .8 + .35, 5.42), (1.52, 1.5, .30), '#8f9498', .04, PLAIN, (0, 0, math.degrees(math.asin(-x / R * .8))), d=.3)
    for i in range(-8, 9): x = i * 1.5; y = -Yw(x) * .8; s.cil((x, y - .30, 5.5), .03, .9, '#5a626c', METAL, 8)
    for z in (5.95, 6.38): s.tubo([(i * 1.5, -Yw(i * 1.5) * .8 - .30, z) for i in range(-8, 9)], .028, '#5a626c', METAL, 6)
    # pasarela de madera frente a la grieta y escalones
    for i in range(-14, 15): s.caja((i * .30, -1.15, -.06), (.28, 1.7, .08), r.choice(('#7a5236', '#8a5f3e', '#6f4a30')), .012, WOOD, d=.4)
    for x in (-4.0, -1.4, 1.4, 4.0): s.caja((x, -1.15, -.20), (.16, 1.7, .22), '#4c3324', .02, WOOD); [s.caja((x, y, -2.2), (.18, .18, 4.1), '#4c3324', .02, WOOD) for y in (-.45, -1.85)]
    s.panel((-30, 1.4, 4.7), (60, 0, 0), (0, 40, 0), '#3f7a94', GLOSS, d=2.5)
    def fz(X, Y): A = np.abs(X); return -6.3 + np.clip((A - 9.5) / 7, 0, 3) ** 1.1 * 12 + .5 * np.sin(X * .8 + Y * .6) * np.clip((A - 9) / 3, 0, 1) + .12 * np.sin(X * 2.1) * np.cos(Y * 1.6)
    def col(X, Y, Z): g = np.clip(ruido2(X, Y, .9) * 1.3 - .2, 0, 1); k = np.clip(ruido2(X, Y, .7, 3) * 1.8 - .55, 0, 1); return mezcla('#52764a', '#7b9660', g) * (1 - k[..., None]) + mezcla('#6f767e', '#949aa0', g) * k[..., None]
    terreno(s, fz, -34, 34, -20, 44, .8, col, LEAF); th = np.linspace(-34, 34, 60); terreno(s, lambda X, Y: 3 + np.clip((Y - 38) / 14, 0, 1.4) * 15 * (.75 + .25 * np.sin(X * .16 + .6) + .12 * np.sin(X * .41)), -60, 60, 36, 60, 1.4, lambda X, Y, Z: (lambda n: mezcla('#5f7f78', '#8a969e', ruido2(X, Y, .5)) * (1 - n) + lin('#f2f6fa') * n)(np.clip((Z - 13) / 4, 0, 1)[..., None]), PLAIN)
    for i in range(26): x = r.choice((-1, 1)) * r.uniform(11.5, 20); y = r.uniform(-14, 10); pino(s, x, y, r.uniform(3, 5.5), r.choice(('#2f5f48', '#3a6f50')), i, .5, 4); [p.__setitem__('V', p['V'] + np.array([0, 0, float(fz(np.float64(x), np.float64(y)))])) for p in s.parts[-9:]]
    for i in range(30): x, y = r.uniform(-9, 9), r.uniform(-9, -.8); q = r.uniform(.25, .8); s.esf((x, y, -6.2 + q * .2), (q * 1.3, q, q * .8), '#858b91', PLAIN, 12, ruido=.08, semilla=i)
    s.sol('dia', (-7, -10, 10), 3.0, '#ffeacb', 4); s.cielo('dia', .85, '#b9d2ee'); s.sol('noche', (8, -8, 9), .42, '#8fb0f6', 6); s.cielo('noche', .15, '#3f5c9e'); s.emi = {'dia': 0, 'noche': 0}; return s

def viga(s, a, b, g=.24, c=None, r=random):                             # viga entre dos puntos
    a, b = np.array(a, float), np.array(b, float); m, u = (a + b) / 2, b - a; L = np.linalg.norm(u); s.caja(tuple(m), (L, g, g * .9), c or r.choice(MAD), .025, WOOD, (0, -math.degrees(math.asin(u[2] / L)), math.degrees(math.atan2(u[1], u[0]))), d=.2)

def molino():
    s = Set('molino'); s.D = .12; r = random.Random(6); X0, X1, Y0, Y1, H = -3.6, 3.6, -3.4, 3.4, 3.3
    def muro(o, u, n, hu):                                              # piedra irregular
        o, u, n = np.array(o, float), np.array(u, float), np.array(n, float); L = np.linalg.norm(u); t = u / L; s.pared(tuple(o - n * .06), tuple(u), H, '#6a6660', hu, PLAIN); z = 0; f = 0
        while z < H - .05:
            h = min(r.uniform(.26, .38), H - z); x = -r.uniform(0, .3)
            while x < L:
                w = r.uniform(.34, .70); a, b = max(x, 0), min(x + w, L)
                if b - a > .08 and not any(a < q[1] and b > q[0] and z < q[3] and z + h > q[2] for q in hu): c = o + t * (a + b) / 2 - n * r.uniform(0, .05) + [0, 0, z + h / 2]; s.caja(tuple(c), (b - a - .03, .14, h - .03) if abs(t[0]) > .5 else (.14, b - a - .03, h - .03), r.choice(('#8a857c', '#99948a', '#7a766f', '#a09a8c')), .035, PLAIN, d=.25)
                x += w
            z += h; f += 1
    muro((X0, Y1, 0), (X1 - X0, 0, 0), (0, -1, 0), [(4.6, 5.9, 0, 2.3), (1.2, 2.1, 1.3, 2.3)]); muro((X0, Y0, 0), (0, Y1 - Y0, 0), (1, 0, 0), []); muro((X1, Y1, 0), (0, Y0 - Y1, 0), (-1, 0, 0), [(3.0, 3.9, 1.3, 2.3)])
    terreno(s, lambda X, Y: .015 * np.sin(X * 3) * np.cos(Y * 2.6), X0, X1, Y0 - 3, Y1 + .4, .14, lambda X, Y, Z: mezcla('#7a6248', '#94795a', np.clip(ruido2(X * 1.5, Y * 1.5, 1.4), 0, 1)), PLAIN)
    for i in range(420): x, y = r.uniform(-3.4, 3.4), r.uniform(-3.4, 3.3); a = r.uniform(0, 6.3); s.caja((x, y, .025), (r.uniform(.12, .30), .014, .010), r.choice(('#c9a85a', '#b8954a', '#d9bc72')), .003, PLAIN, (0, 0, math.degrees(a)), d=1)
    # piedras de moler, sacos y engranaje
    s.cil((-2.1, 2.1, 0), .95, .34, '#8a857c', PLAIN, 36, b=.04); s.cil((-2.1, 2.1, .38), .85, .28, '#9a958a', PLAIN, 36, b=.05); s.cil((-2.1, 2.1, .66), .12, 2.2, '#5a3a28', WOOD, 14); [viga(s, (-2.1, 2.1, 2.5), (-2.1 + 1.05 * math.cos(a), 2.1 + 1.05 * math.sin(a), 2.5), .10, '#6a4630') for a in np.linspace(0, 5.5, 8)]
    for x, y, a in ((2.7, 1.2, 10), (3.0, .5, 40), (2.75, .85, 80)): s.cojin((x, y, .30 if a < 70 else .72), (.55, .48, .62), '#c9b88f', (0, 0, a), p=3)
    s.g = 'techo'                                                       # techo entero, por dentro
    for x in (-2.7, -.9, .9, 2.7): viga(s, (x, Y0, 3.15), (x, Y1, 3.15), .26, '#5a3a28'); viga(s, (x, 0, 3.2), (x, 0, 4.9), .20, '#5a3a28'); [viga(s, (x, sg * 3.5, 3.2), (x, 0, 5.0), .20, '#6a4630') for sg in (-1, 1)]
    for sg in (-1, 1):
        for i in range(13): t = (i + .5) / 13; s.caja((0, sg * 3.6 * (1 - t), 3.36 + 1.8 * t), (7.4, .31, .06), MAD[i % 4], .01, WOOD, (-sg * 26.5, 0, 0), d=.3)
    s.g = 'ruina'                                                       # el mismo techo, en el suelo: deja un hueco abajo, en el centro
    G = [((-2.9, .7, .25), (1.6, 1.7, 1.95)), ((2.8, .5, .2), (-1.5, 1.8, 2.05)), ((-1.9, .30, 1.30), (1.9, .45, 2.0)), ((-1.5, -.2, .1), (-1.0, .9, 1.7)), ((-1.9, 1.7, .3), (2.2, .3, 1.35)), ((-2.6, .5, .9), (.7, 1.7, 1.9)), ((2.5, .9, .3), (-.9, 1.6, 1.6)), ((-3.2, -1.6, .15), (-.7, 1.3, 1.5)), ((3.3, -1.5, .15), (.9, 1.5, 1.45)), ((-1.0, 2.3, .2), (1.2, 1.9, 2.0)), ((-.4, 1.9, 1.2), (3.0, .1, .5)), ((-3.0, .2, .4), (-.2, 1.9, 2.2))]
    [viga(s, a, b, .25, r=r) for a, b in G]
    for i in range(64):
        a = r.uniform(0, 6.28); q = r.uniform(1.35, 2.9); x, y = q * math.cos(a), .7 + q * .72 * math.sin(a)
        if y < .0 and abs(x) < 1.6: continue
        s.caja((x, y, .12 + max(0, 1.5 - abs(q - 1.6)) * r.uniform(.2, 1.0)), (r.uniform(.7, 1.7), .24, .05), r.choice(MAD), .008, WOOD, (r.uniform(-30, 30), r.uniform(-35, 35), r.uniform(0, 180)), d=.3)
    for i in range(46): x, y = r.uniform(-3.1, 3.1), r.uniform(-.8, 2.8); q = r.uniform(.08, .24); (abs(x) > 1.2 or y > 1.6) and s.esf((x, y, q * .5), (q * 1.3, q, q * .8), r.choice(('#8a857c', '#99948a')), PLAIN, 10, ruido=.08, semilla=i)
    [s.caja((r.uniform(-3, 3), r.uniform(-.6, 2.8), r.uniform(.05, .5)), (.40, .30, .04), r.choice(LAJA), .008, PLAIN, (r.uniform(-30, 30), r.uniform(-30, 30), r.uniform(0, 90))) for _ in range(40)]
    s.g = 'base'; s.g = 'afuera'; s.panel((-14, 3.5, -.08), (28, 0, 0), (0, 16, 0), '#5f7a52', PLAIN, d=1); [pino(s, x, y, 4.2, '#2f5f48', i, .5, 4) for i, (x, y) in enumerate(((.2, 9), (3.4, 10.5), (1.8, 13), (-2.2, 10), (5.2, 9)))]; s.g = 'base'
    s.area('noche', (1.65, 4.6, 1.9), (1.0, 1, .6), 1.4, 2.4, 60, '#7f9cf0'); s.punto('noche', (0, -.3, .75), .10, 15, '#ffd48a'); s.area('noche', (0, -2.8, 3.0), (0, .6, .8), 3.0, 1.6, 26, '#8fa4e0'); s.cielo('noche', .03, '#40589c')
    s.sol('alba', (2.4, 6.0, 5.6), 2.4, '#ffd9b0', 5); s.area('alba', (0, -2.9, 3.6), (0, .8, .6), 4.4, 2.2, 110, '#c4d2ee'); s.cielo('alba', .55, '#aebfdc'); s.emi = {'noche': 0, 'alba': 0}; s.despl = {'techo': (60, 0, 0)}; return s

def tumba():
    s = Set('tumba'); s.D = .22; r = random.Random(9); fz = lambda X, Y: .05 * np.sin(X * .9) * np.cos(Y * .8) + .02 * np.sin(X * 2.4 + Y * 2) + np.clip((Y - 7) / 9, 0, 3) ** 1.2 * 3.2 - .02
    terreno(s, fz, -18, 18, -8, 26, .24, lambda X, Y, Z: mezcla('#557a4c', '#86995e', np.clip(ruido2(X, Y, 1.0) * 1.3 - .25, 0, 1)), LEAF); terreno(s, lambda X, Y: 6 + np.clip((Y - 24) / 12, 0, 1.6) * 15 * (.72 + .28 * np.sin(X * .17 + 2) + .12 * np.sin(X * .43)), -60, 60, 22, 46, 1.3, lambda X, Y, Z: (lambda n: mezcla('#64807a', '#8a969e', ruido2(X, Y, .5)) * (1 - n) + lin('#eef3f8') * n)(np.clip((Z - 14) / 4, 0, 1)[..., None]), PLAIN)
    for i in range(1300): x, y = r.uniform(-6, 6), r.uniform(-4, 7); s.hoja((x, y, float(fz(np.float64(x), np.float64(y))) - .01), (r.uniform(-.5, .5), r.uniform(-.5, .5), 1.4), r.uniform(.08, .20), .014, r.choice(['#5f8f4f', '#7f9f5a', '#4f7f48', '#9aa865']), .35)
    # la tumba nueva (tierra fresca; la lápida es de three) y las demás
    s.cojin((0, .15, .04), (1.05, 1.9, .30), '#7a5a40', p=3.2, mat=PLAIN)
    for x, y in ((-2.4, 1.6), (2.5, 1.5), (-4.6, 1.8), (4.7, 1.9), (-1.2, 4.2), (1.3, 4.3), (-3.6, 4.4), (3.8, 4.5), (-6.4, 4.0), (6.5, 4.1), (0, 6.6), (-2.6, 6.7), (2.7, 6.8)): z = float(fz(np.float64(x), np.float64(y))); h = r.uniform(.6, .95); c = r.choice(('#a9adaf', '#989da1', '#b4b3ac')); a = r.uniform(-5, 5); s.caja((x, y, z + h / 2), (.62, .16, h), c, .05, PLAIN, (r.uniform(-4, 4), a, 0)); s.cil((x, y + .08, z + h - .02), .31, .16, c, PLAIN, 24, (90, 0, 0), b=.03); s.caja((x, y, z + .03), (.86, .40, .10), '#8f9498', .03, PLAIN)
    for i in range(40): x = -9.5 + i * .49; z = float(fz(np.float64(x), np.float64(8.4))); s.caja((x, 8.4, z + .25), (.52, .42, .66 + r.uniform(-.05, .08)), r.choice(('#8f9294', '#a09f9b', '#7f858a')), .06, PLAIN, (0, 0, r.uniform(-5, 5)), d=.3)
    for i, (x, y, h) in enumerate(((-6.8, 8.9, 5.2), (6.9, 9.0, 5.6), (-9.6, 7, 4.8), (9.8, 7.4, 5), (-3.4, 11.5, 5), (3.6, 12, 5.4), (0, 13.5, 6), (-12, 12, 6), (12, 12.5, 6), (-7.6, 1.5, 4.4), (7.9, 1.2, 4.6))): pino(s, x, y, h, r.choice(('#2f5f48', '#3a6f50', '#28543f')), i, .6, 5); [p.__setitem__('V', p['V'] + np.array([0, 0, float(fz(np.float64(x), np.float64(y)))])) for p in s.parts[-11:]]
    s.sol('gris', (-5, -6, 9), .9, '#e4ecf6', 24); s.cielo('gris', .92, '#b4c2d2'); s.sol('noche', (6, -5, 9), .45, '#8fb0f6', 6); s.cielo('noche', .14, '#3f5c9e'); s.emi = {'gris': 0, 'noche': 0}; return s

def farolito(s, c, capa, e): s.torno(c, [(.07, 0), (.075, .02), (.05, .04), (.055, .16), (.03, .19), (0, .20)], '#ffdca0', EMIT, 16, emit=2.0); s.punto(capa, (c[0], c[1] - .16, c[2] + .22), .08, e, '#ffb060')
def cabana():
    s = Set('cabana'); s.D = .08; r = random.Random(10); X0, X1, Y0, Y1, H = -2.5, 2.5, -2.5, 2.0, 2.55; M = '#7a5236'
    s.panel((X0, Y0, 0), (5, 0, 0), (0, 4.5, 0), '#6a4a34', WOOD); s.panel((X0, Y1, H), (5, 0, 0), (0, -4.5, 0), '#5f4230', WOOD, d=.2); [s.caja((X0 + i * .25 + .12, (Y0 + Y1) / 2, .006), (.236, 4.5, .02), r.choice(('#7a563a', '#6f4d34', '#84603f')), .004, WOOD, d=.3) for i in range(20)]
    for i in range(11):                                                 # troncos: ventana en el fondo (x .15..1.45), puerta a la derecha
        z = .12 + i * .232; c = mz(M, .05 * (i % 3)); v = 1.0 < z < 2.05
        for a, b in (((X0, .10), (1.50, X1)) if v else ((X0, X1),)): s.cil((a, Y1 + .02, z), .122, b - a, c, WOOD, 14, (0, 90, 0))
        s.cil((X0 - .02, Y0, z), .122, 4.5, mz(M, .05 * ((i + 1) % 3)), WOOD, 14, (-90, 0, 0))
        for a, b in (((Y0, -1.55), (-.50, Y1)) if z < 2.15 else ((Y0, Y1),)): s.cil((X1 + .02, a, z), .122, b - a, mz(M, .05 * ((i + 2) % 3)), WOOD, 14, (-90, 0, 0))
    for x in (.10, .80, 1.50): s.caja((x, 1.96, 1.52), (.09 if x != .8 else .05, .24, 1.10), '#c9a878', .012, WOOD)
    for z in (.98, 1.55, 2.06): s.caja((.80, 1.96, z), (1.50, .26 if z != 1.55 else .16, .08 if z != 1.55 else .05), '#c9a878', .012, WOOD)
    s.g = 'cortA'; cortina(s, -.10, 3, 1.80, .92, 1.25, '#8a9aa0'); s.g = 'cortC'; cortina(s, .06, 8, 1.80, .92, 1.25, '#8a9aa0'); s.g = 'base'; s.tubo([(-.25, 1.80, 2.18), (1.85, 1.80, 2.18)], .014, '#3a3a3e', METAL, 8)
    # cama a la izquierda (cabecera al fondo)
    x, y = -1.55, .72; s.caja((x, y, .32), (1.10, 2.05, .16), '#4c3324', .02, WOOD); [s.caja((x + a * .50, y + b * .96, .16), (.10, .10, .32), '#4c3324', .015, WOOD) for a in (-1, 1) for b in (-1, 1)]; s.cojin((x, y, .48), (1.06, 1.98, .24), '#dcd6c8', p=6); s.caja((x, y + 1.05, .72), (1.16, .08, .95), '#4c3324', .03, WOOD); s.cojin((x, y + .74, .62), (.62, .40, .16), '#efe9dc')
    s.cojin((x, y - .30, .60), (1.12, 1.35, .13), '#4f6f86', p=5)
    # mesa bajo la ventana, silla, estufa y repisa
    s.caja((.80, 1.45, .74), (1.35, .72, .06), '#8a5f3e', .02, WOOD); [s.caja((.80 + a * .60, 1.45 + b * .28, .36), (.07, .07, .72), '#6a4630', .012, WOOD) for a in (-1, 1) for b in (-1, 1)]; s.g = 'silla'; silla(s, .75, .72, 180, '#8a5f3e', '#6a4630'); s.g = 'base'
    s.caja((2.08, 1.45, .42), (.62, .60, .70), '#2f343a', .05, METAL); s.caja((2.08, 1.13, .40), (.34, .03, .26), '#ff9a4a', .02, EMIT, emit=1.3); s.cil((2.08, 1.55, .76), .075, 1.8, '#2f343a', METAL, 14); s.torno((1.95, 1.40, .78), [(.10, 0), (.12, .05), (.10, .14), (.05, .17), (.02, .20)], '#a8433a', GLOSS, 20)
    s.caja((-2.32, -.95, 1.55), (.26, 1.1, .05), '#8a5f3e', .012, WOOD); [s.caja((-2.32, -1.38 + i * .10, 1.69), (.18, .07, .23), r.choice(('#a8433a', '#3f6f9a', '#d9a03a', '#5f7a52', '#6a4f7a')), .008, PLAIN) for i in range(6)]; s.marco((-2.36, -.60, 1.72), .22, .26, '#c9a878', 'x', '#d8d2c4')
    for y_ in (-1.62, -.43): s.caja((2.46, y_, 1.08), (.16, .12, 2.16), '#c9a878', .015, WOOD)
    s.caja((2.46, -1.02, 2.20), (.16, 1.32, .12), '#c9a878', .015, WOOD); s.g = 'puerta'; [s.caja((2.50, -1.46 + i * .22, 1.06), (.06, .21, 2.12), '#3f5f6f', .012, WOOD) for i in range(5)]; s.caja((2.46, -1.02, 1.05), (.03, 1.05, .12), '#4c3324', .01, WOOD); s.esf((2.44, -1.42, 1.02), .04, '#c9a050', METAL, 12); s.g = 'base'
    [s.caja((2.36, y_, 1.72), (.10, .04, .04), '#2f343a', .008, METAL) for y_ in (.05, .40)]; s.caja((.1, -.55, .012), (1.9, 1.3, .016), '#8a3f3a', .004, CLOTH); s.caja((.1, -.55, .022), (1.55, .95, .008), '#c9a878', .002, CLOTH)
    s.g = 'frente'; s.panel((X1, Y0, 0), (-5, 0, 0), (0, 0, H), M, WOOD); s.g = 'base'
    s.area('luna', (.80, 2.7, 1.9), (0, 0, .5), 1.3, 1.1, 62, '#7f9cf0'); s.area('luna', (0, -.6, 2.4), (0, -.6, 0), 3.0, 2.2, 22, '#8fa4e0'); s.punto('luna', (2.0, .95, .45), .10, 5, '#ff9a4a'); s.cielo('luna', .03, '#40589c')
    farolito(s, (1.32, 1.52, .77), 'farol', 34); s.area('farol', (.80, 2.7, 1.9), (0, 0, .5), 1.3, 1.1, 34, '#7f9cf0'); s.area('farol', (0, -.6, 2.4), (0, -.6, 0), 3.0, 2.2, 24, '#ffcf9a'); s.punto('farol', (2.0, .95, .45), .10, 9, '#ff9a4a'); s.cielo('farol', .03, '#40589c'); s.emi = {'luna': .1, 'farol': 1.0}; return s

def sala(n, P, Z, M, c1, c2, cor, piso, que):
    s = Set(n); s.D = .08; r = random.Random(len(n) + ord(n[-1])); X0, X1, Y0, Y1, H = -2.7, 2.7, -2.7, 2.3, 2.65
    cuarto(s, X0, X1, Y0, Y1, H, P, Z, M, back=[(.75, 2.05, 1.0, 2.15)], der=[(3.0, 4.1, 0, 2.2)], piso=piso, techo=mz(P, .3))
    s.caja((-1.30, 2.32, 1.58), (.05, .15, 1.18), M, .012, WOOD); [s.caja((-1.30, 2.30, z), (1.36, .16, .06), M, .012, WOOD) for z in (1.0, 1.65, 2.15)]; s.g = 'cieloD'; s.panel((-2.6, 3.4, .2), (2.8, 0, 0), (0, 0, 2.6), '#9fc0d8', EMIT, emit=.9, d=.4); s.g = 'base'
    cortina(s, -2.12, 3, 2.18, .85, 1.42, cor); cortina(s, -.80, 3, 2.18, .85, 1.42, cor)
    # mesa redonda y dos sillas
    s.g = 'mesa'; s.cil((.15, .55, .70), .72, .05, c1, WOOD, 40, b=.015); s.cil((.15, .55, .05), .07, .66, c1, WOOD, 16); s.cil((.15, .55, 0), .34, .06, c1, WOOD, 28, b=.02); s.g = 'silla1'; silla(s, -.95, .55, 90, c1, mz(c1, -.2)); s.g = 'silla2'; silla(s, 1.25, .55, -90, c1, mz(c1, -.2)); s.g = 'base'
    s.caja((.15, .3, .010), (3.0, 2.4, .016), c2, .004, CLOTH); s.caja((.15, .3, .020), (2.6, 2.0, .008), mz(c2, .35), .002, CLOTH); s.caja((.15, .3, .026), (2.2, 1.6, .006), c2, .002, CLOTH)
    # puerta a la derecha, abierta por grupo
    for y_ in (-.62, -1.88): s.caja((2.70, y_, 1.12), (.16, .10, 2.24), M, .015, WOOD)
    s.caja((2.70, -1.25, 2.26), (.16, 1.36, .10), M, .015, WOOD); s.g = 'puerta'; s.caja((2.72, -1.25, 1.10), (.06, 1.12, 2.18), Z, .015, WOOD); s.caja((2.68, -1.25, 1.55), (.03, .7, .8), mz(Z, .12), .02, WOOD); s.caja((2.68, -1.25, .55), (.03, .7, .7), mz(Z, .12), .02, WOOD); s.esf((2.65, -1.70, 1.02), .042, '#c9a050', METAL, 12); s.g = 'base'; s.panel((2.75, -2.7, -.02), (4, 0, 0), (0, 4, 0), '#878d93', PLAIN, d=.4)
    if que == 'ines':                                                   # vajilla, tejidos, relojes parados y retratos
        s.caja((1.65, 2.08, .46), (1.5, .40, .92), c1, .02, WOOD); s.caja((1.65, 2.14, 1.55), (1.5, .26, 1.1), mz(c1, -.1), .02, WOOD); [s.caja((1.65, 2.02, z), (1.42, .24, .03), mz(c1, .1), .008, WOOD) for z in (1.05, 1.40, 1.75)]
        for k, z in enumerate((1.07, 1.42, 1.77)): [s.torno((1.08 + i * .19, 1.99, z), [(0, 0), (.035, 0), (.062, .09), (.055, .09), (0, .03)], r.choice(('#e6dcc8', '#8fb4b0', '#d99aa0')), GLOSS, 16) if (i + k) % 2 else s.cil((1.08 + i * .19, 2.10, z + .11), .10, .015, '#efe6d8', GLOSS, 22, (75, 0, 0)) for i in range(7)]
        s.torno((1.25, 1.98, .92), [(.09, 0), (.13, .06), (.12, .16), (.05, .20), (.02, .24)], '#d9e4e0', GLOSS, 24); [s.cil((.22 + i * .30, 2.24, 1.55 + (i % 2) * .34), .12, .04, M, WOOD, 26, (90, 0, 0)) or s.cil((.22 + i * .30, 2.215, 1.55 + (i % 2) * .34), .10, .012, '#f4ecd8', PLAIN, 26, (90, 0, 0)) for i in range(2)]
        for y_, z, w, h in ((.9, 1.7, .34, .42), (.35, 1.85, .28, .34), (-.2, 1.65, .36, .44), (-.75, 1.85, .28, .34)): s.marco((-2.66, y_, z), w, h, '#a8803a', 'x', '#c9b8a0')
        s.cojin((-2.05, -.6, .40), (.95, 1.0, .40), c2, p=4); s.cojin((-2.42, -.6, .80), (.30, 1.0, .90), c2, p=4); [s.cojin((-2.05, -.6 + a * .52, .56), (.90, .20, .32), c2, p=4) for a in (-1, 1)]; [s.esf((-1.42 + i * .12, -1.35 + (i % 2) * .12, .09), .09, x, CLOTH, 16) for i, x in enumerate(('#d97a8a', '#8fb4b0', '#e8d9b4'))]; s.torno((.15, .55, .745), [(.62, 0), (.625, .004), (0, .006)], '#f4ecdc', CLOTH, 40)
    if que == 'elias':                                                  # copas, zapatillas y mapas
        for k, z in enumerate((1.25, 1.75)): s.caja((1.55, 2.15, z), (1.7, .26, .05), c1, .012, WOOD); [s.torno((.90 + i * .32, 2.13, z + .03), [(.07, 0), (.075, .03), (.02, .05), (.02, .12), (.085, .20), (.10, .32), (.09, .32), (0, .18)], '#e0b04a', METAL, 20) for i in range(5) if (i + k) % 4 != 3]
        for i in range(4):
            for q in (0, 1): s.caja((.88 + i * .40 + q * .13, 2.02, .10), (.10, .28, .09), POST[i], .035, CLOTH); s.caja((.88 + i * .40 + q * .13, 2.02, .045), (.11, .30, .035), '#f4f0e6', .015, PLAIN)
        s.marco((-2.66, .55, 1.75), .95, .70, M, 'x', '#b8d0c0'); [s.caja((-2.62, .55 + r.uniform(-.4, .4), 1.75 + r.uniform(-.28, .28)), (.01, .05, .05), '#d9483a', .01, PLAIN) for _ in range(9)]; s.marco((-2.66, -.55, 1.72), .55, .75, M, 'x', '#e8a24a'); s.cojin((-2.1, -.7, .34), (.85, 1.3, .34), c2, p=4); s.cojin((-2.48, -.7, .66), (.26, 1.3, .70), c2, p=4)
    if que == 'marta':                                                  # todo acolchado para no oír: cortinas gruesas, alfombras y tapones
        for i in range(6):
            for k in range(4): s.cojin((-2.62, -2.3 + i * .84, .40 + k * .60), (.12, .80, .56), mz(c2, .1 if (i + k) % 2 else 0), p=5)
        s.cojin((1.70, 1.75, .36), (1.5, .85, .40), c2, p=4); s.cojin((1.70, 2.12, .74), (1.5, .26, .80), c2, p=4); [s.cojin((1.70 + a * .82, 1.75, .52), (.22, .85, .40), c2, p=4) for a in (-1, 1)]; s.cojin((1.3, 1.80, .66), (.42, .36, .22), '#d9a03a'); s.marco((1.7, 2.25, 1.75), .9, .55, M, 'y', '#8fa8b0')
    s.g = 'frente'; s.g = 'base'
    s.area('dia', (-1.30, 2.9, 1.9), (-.4, 0, .4), 1.3, 1.2, 105, '#e4eeff'); s.area('dia', (0, -.5, 2.5), (0, -.5, 0), 3.2, 2.4, 44, '#ffe9d0'); s.area('dia', (3.6, -1.25, 1.6), (0, -.4, .6), 1.0, 1.9, 26, '#fff0dc'); s.cielo('dia', .07, '#a0b4d8')
    s.punto('noche', (.15, .45, 1.95), .12, 66, '#ffbe78'); s.area('noche', (-1.30, 2.9, 1.9), (-.4, 0, .4), 1.3, 1.2, 34, '#7f9cf0'); s.area('noche', (0, -.5, 2.5), (0, -.5, 0), 3.2, 2.4, 26, '#ffcf9a'); s.cielo('noche', .03, '#40589c'); s.tubo([(.15, .55, 2.65), (.15, .55, 2.22)], .010, '#2f343a', METAL, 6); s.torno((.15, .55, 2.02), [(.24, 0), (.20, .10), (.06, .20), (.02, .22)], c2, PLAIN, 28); s.esf((.15, .55, 2.04), .06, '#ffe0a8', EMIT, 14, emit=2.4); s.emi = {'dia': .5, 'noche': .9}; return s

def planta():
    s = Set('planta'); s.D = .13; r = random.Random(14); X0, X1, Y0, Y1, H = -6, 6, -4, 6, 5.2; GR = '#8f999f'
    s.panel((X0, Y0 - 3, 0), (12, 0, 0), (0, 13, 0), '#7a848a', TILE, d=.14); s.pared((X0, Y1, 0), (12, 0, 0), H, '#a9b6b8', [(1.2, 10.8, 2.6, 4.4)]); s.panel((X0, Y0 - 3, 0), (0, 13, 0), (0, 0, H), '#9fb0b2', WALL, d=.2); s.panel((X1, Y1, 0), (0, -13, 0), (0, 0, H), '#9fb0b2', WALL, d=.2); s.panel((X0, Y1, H), (12, 0, 0), (0, -13, 0), '#6a757b', PLAIN, d=.4)
    for i in range(9): s.caja((X0 + 1.2 + i * 1.2, Y1 - .02, 3.5), (.07, .16, 1.85), '#4a555c', .01, METAL)
    for z in (2.6, 3.5, 4.4): s.caja((0, Y1 - .02, z), (9.7, .16, .08), '#4a555c', .01, METAL)
    for sg in (-1, 1): s.panel((sg * 5.98, Y0 - 3 if sg < 0 else Y1, 1.05), (0, 13 * -sg if sg > 0 else 13, 0), (0, 0, .22), '#2f7fa8', PLAIN, d=.4)
    # tanques, tubos azules y verdes, y la llave grande (la rueda es de three)
    for x in (-4.2, -1.9): s.cil((x, 4.3, 0), .98, 3.3, '#c4ced2', METAL, 40, b=.12); [s.torno((x, 4.3, z), [(1.0, 0), (1.03, .03), (1.0, .06)], '#8f999f', METAL, 40) for z in (.5, 1.6, 2.7)]; s.caja((x, 3.28, 1.9), (.5, .05, .34), '#e0b04a', .02, PLAIN)
    for x, z, c, R in ((0, .55, '#2f7fa8', .34), (0, 1.55, '#2f7fa8', .26), (0, 2.45, '#3f9a7a', .18)): s.tubo([(-.6, 5.3 - z * .2, z), (5.9, 5.3 - z * .2, z)], R, c, METAL, 24); [s.torno((q, 5.3 - z * .2, z), [(R + .10, -.05), (R + .10, .05)], mz(c, -.25), METAL, 24, (0, 90, 0)) for q in (.4, 2.3, 4.4)]
    s.tubo([(1.5, 5.0, .55), (1.5, 3.0, .55), (1.5, 2.55, .56), (1.5, 2.4, .66), (1.5, 2.4, .78)], .24, '#2f7fa8', METAL, 22); s.torno((1.5, 2.4, .72), [(.33, 0), (.33, .10), (.20, .12), (.14, .30), (0, .32)], '#24607f', METAL, 26); s.tubo([(1.5, 3.0, .55), (1.5, 2.2, .4), (1.5, 1.9, .05)], .20, '#2f7fa8', METAL, 20)
    for i in range(3): x = 3.0 + i * .62; s.cil((x, 2.9, 1.52), .20, .07, '#2f3a42', METAL, 28, (90, 0, 0)); s.cil((x, 2.825, 1.52), .17, .01, '#f4f6f4', PLAIN, 28, (90, 0, 0)); s.caja((x + .03, 2.81, 1.55), (.014, .006, .15), '#d9483a', .002, PLAIN, (0, 25 - i * 30, 0)); s.cil((x, 2.95, 0), .035, 1.35, '#4a555c', METAL, 10)
    s.caja((3.62, 3.02, 1.05), (1.9, .10, .72), '#4f6470', .03, METAL); [s.esf((2.95 + i * .22, 2.95, .92), .035, x, EMIT, 10, emit=1.6) for i, x in enumerate(('#5fe08a', '#5fe08a', '#ffb03a', '#5fe08a', '#5fe08a', '#ff5a4a'))]
    for y in np.arange(-2.6, 6, .30): s.caja((-5.2, y, 2.52 if False else .02), (1.3, .26, .03), '#5a656c', .006, METAL)
    s.g = 'ciudad'; s.panel((-26, 24, -6), (52, 0, 0), (0, 0, 26), '#141c30', PLAIN, d=6)
    for k in range(60): x = r.uniform(-15, 15); y = r.uniform(12, 22); h = r.uniform(3, 9); w = r.uniform(1.2, 2.2); cub(s, (x, y, h / 2 - 2), (w, 1.5, h), '#26304c', d=3, caras='y'); [cub(s, (x + (i - 1) * w * .28, y - .77, z), (.20, .01, .24), '#ffc873' if r.random() < .8 else '#cfe0ff', EMIT, 2.2, caras='y') for i in range(3) for z in np.arange(0, h - 2.4, .55) if r.random() < .55]
    s.g = 'base'; [s.caja((x, 1.0, H - .10), (1.3, .20, .06), '#eaf4f4', .01, EMIT, emit=2.2) for x in (-3, 0, 3)]
    for x in (-3, 0, 3): s.area('noche', (x, 1.0, H - .2), (x, 1.0, 0), 1.5, .5, 95, '#dff0f0')
    s.area('noche', (0, 6.6, 3.5), (0, 0, .5), 9, 1.7, 70, '#6f8cf0'); s.punto('noche', (1.4, -.6, 2.6), .2, 24, '#ffcf9a'); s.cielo('noche', .05, '#506ab0'); s.emi = {'noche': .8}; return s

SETS = dict(plazap=plazap, escalera=escalera, presa=presa, molino=molino, tumba=tumba, cabana=cabana, planta=planta,
    salaI=lambda: sala('salaI', '#c9b0a8', '#7f9a94', '#e6dac4', '#8a5f3e', '#a85a68', '#e6cfc4', '#7a563a', 'ines'), salaE=lambda: sala('salaE', '#9fb4c4', '#3f5f7f', '#e8e2d4', '#a8764a', '#d9843a', '#e0a83a', '#6f5038', 'elias'), salaM=lambda: sala('salaM', '#a8a4bc', '#5a5478', '#d6d0dc', '#6a4a5a', '#5f5a8a', '#4a4470', '#5a4438', 'marta'))
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')):
        s = SETS[n]()
        if spp == 0: print(n, 'vértices', sum(len(p['V']) for p in s.parts), 'grupos', sorted({p['g'] for p in s.parts}))
        else: s.hornear(spp)
