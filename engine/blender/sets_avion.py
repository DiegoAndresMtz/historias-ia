"""Escenarios de «El hombre que saltó del avión»: cabina retro de 1971, bosque de noche, orilla del río, archivo y avión por fuera.
Uso: python3 engine/blender/sets_avion.py <avion|cielo|bosque|rio|archivo|todos> [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: aquí x derecha, y fondo, z arriba. En three: (x, z, -y)."""
import sys, os, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_redondos import Set, PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL, lin

def malla(s, V, color, mat, inv=False, emit=0):                          # malla de rejilla (n, m, 3) con normales suaves
    V = np.asarray(V, float); n, m = V.shape[:2]; du = np.gradient(V, axis=0); dv = np.gradient(V, axis=1); N = np.cross(du, dv); N /= np.linalg.norm(N, axis=-1, keepdims=True) + 1e-12
    idx = np.arange(n * m).reshape(n, m); f = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1).reshape(-1, 4)
    if inv: N = -N; f = f[:, ::-1]
    c = color.reshape(-1, 3) if isinstance(color, np.ndarray) and color.ndim == 3 else color
    s.add(V.reshape(-1, 3), N.reshape(-1, 3), V.reshape(-1, 3)[:, :2], f, c, mat, emit)
def suaviza(P, n):
    P = np.array(P, float); q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); t = np.linspace(0, len(P) - 1, n); i = np.minimum(t.astype(int), len(P) - 2); u = (t - i)[:, None]; a, b, c, d = q[i], q[i + 1], q[i + 2], q[i + 3]
    return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3)
NAR, TEAL, MOS, CREMA, CAFE = '#dd6a2c', '#1f8a86', '#e6a83c', '#f3e4c6', '#7a3f28'

def silla(s, x, y, c):
    s.cojin((x, y, .33), (.55, .56, .22), c, p=4); s.cojin((x, y + .27, .74), (.53, .19, .88), c, (-7, 0, 0), p=4)
    s.cojin((x, y + .165, 1.03), (.40, .05, .24), '#fff6e2', (-7, 0, 0), p=5)
    s.caja((x, y + .02, .16), (.44, .40, .10), '#5b4436', .02); s.cil((x - .16, y + .02, 0), .02, .14, '#c9c4ba', METAL, 8); s.cil((x + .16, y + .02, 0), .02, .14, '#c9c4ba', METAL, 8)
def brazo(s, x, y): s.caja((x, y - .02, .52), (.07, .46, .055), CAFE, .025, WOOD); s.caja((x, y + .02, .36), (.045, .34, .28), '#c9c4ba', .012)

def avion():
    s = Set('avion'); s.D = .075; Y0, Y1 = -3.6, 2.6
    p = suaviza([(1.70, 0), (1.80, .45), (1.84, .95), (1.76, 1.45), (1.52, 1.86), (1.10, 2.16), (.55, 2.31), (0, 2.35)], 26); ys = np.linspace(Y0, Y1, 80)
    for sg in (-1, 1):
        V = np.stack([np.repeat(sg * p[None, :, 0], len(ys), 0), np.repeat(ys[:, None], len(p), 1), np.repeat(p[None, :, 1], len(ys), 0)], -1); C = np.zeros(V.shape); C[:] = lin(CREMA); C[:, p[:, 1] < .62] = lin('#c98a55'); C[:, (p[:, 1] >= .62) & (p[:, 1] < .76)] = lin(NAR); malla(s, V, C, PLAIN, inv=sg > 0)
    s.panel((-1.75, Y0, 0), (3.5, 0, 0), (0, Y1 - Y0, 0), '#8a3b2e', CLOTH); s.caja((0, (Y0 + Y1) / 2, .004), (.60, Y1 - Y0, .012), '#c9803a', .004, CLOTH, d=.08)
    for x in (-.24, .24): s.caja((x, (Y0 + Y1) / 2, .009), (.03, Y1 - Y0, .012), MOS, .003, CLOTH, d=.12)
    # maleteros, tira de luz y ventanas
    for i in range(7):
        y = 1.75 - .9 * i
        for sg in (-1, 1):
            s.cojin((sg * 1.27, y, 1.93), (.80, .86, .36), '#fbf2de', p=6); s.caja((sg * .905, y, 1.86), (.035, .30, .05), '#c9c4ba', .012, METAL); s.caja((sg * 1.20, y, 1.742), (.34, .80, .02), '#ffe9c2', .008, EMIT, emit=1.0)
            s.cojin((sg * 1.815, y + .02, 1.14), (.09, .44, .58), '#fff8ea', p=4.5); s.cojin((sg * 1.785, y + .02, 1.14), (.07, .29, .42), '#a9d8ff', p=4.0, mat=EMIT)
            s.parts[-1]['E'][:] = 1.15; s.cojin((sg * 1.80, y + .02, 1.40), (.075, .29, .10), '#f0b04a', p=4)
    s.caja((0, (Y0 + Y1) / 2, 2.325), (.42, Y1 - Y0 - .3, .03), '#fff0d2', .01, EMIT, emit=1.0, d=.12)
    # filas: f0 = última (la de Cooper)
    cols = [(NAR, TEAL), (TEAL, NAR), (MOS, TEAL), (NAR, MOS), (TEAL, NAR), (MOS, TEAL)]
    for i in range(6):
        y = 1.75 - .9 * i; s.g = f'f{i}'
        for k, x in enumerate((-1.24, -.66, .66, 1.24)): silla(s, x, y, cols[i][0] if k in (0, 3) else cols[i][1] if i else NAR if k == 1 else TEAL)
        for x in (-.95, -.355, .355, .95): brazo(s, x, y)
    s.g = 'base'
    # mamparo trasero con la puerta y círculos de los setenta
    def mamparo(y, n, color, mat):
        for x0, x1, z0, z1 in ((-1.86, -.44, 0, 2.36), (.44, 1.86, 0, 2.36), (-.44, .44, 1.86, 2.36)): s.panel((x0, y, z0) if n < 0 else (x1, y, z0), (x1 - x0, 0, 0) if n < 0 else (x0 - x1, 0, 0), (0, 0, z1 - z0), color, mat, d=.06)
    mamparo(Y1, -1, '#a9683c', WOOD)
    for sx, sg in ((-1.12, 1), (1.12, -1)):
        for r, c in ((.46, NAR), (.36, MOS), (.26, CREMA), (.16, TEAL)): s.cil((sx, Y1 - .004 - (.46 - r) * .10, 1.18), r, .02 , c, PLAIN, 40, (90, 0, 0), b=.004)
    for x in (-.47, .47): s.caja((x, Y1 - .01, .94), (.08, .09, 1.90), '#fbf2de', .02)
    s.caja((0, Y1 - .01, 1.89), (1.02, .09, .08), '#fbf2de', .02); s.caja((0, Y1 - .05, 2.04), (.34, .04, .11), '#5b1f18', .02); s.caja((0, Y1 - .072, 2.04), (.29, .008, .065), '#ff6a4a', .004, EMIT, emit=1.3)
    s.g = 'puertaT'; s.caja((0, Y1 + .03, .93), (.86, .05, 1.84), TEAL, .02); s.cojin((0, Y1 - .004, 1.36), (.30, .04, .38), '#fff8ea', p=4); s.cojin((0, Y1 - .014, 1.36), (.20, .04, .28), '#22304f', p=4); s.caja((.30, Y1 - .03, .92), (.18, .05, .05), '#d9d4c8', .02, METAL); s.g = 'base'
    # pasillito, piel exterior de la cola y escalera trasera
    s.panel((-.44, Y1, 0), (0, .9, 0), (0, 0, 1.86), '#d8cfbd', PLAIN); s.panel((.44, Y1 + .9, 0), (0, -.9, 0), (0, 0, 1.86), '#d8cfbd', PLAIN); s.panel((-.44, Y1 + .9, 1.86), (.88, 0, 0), (0, -.9, 0), '#d8cfbd', PLAIN); s.panel((-.44, Y1, 0), (.88, 0, 0), (0, .9, 0), '#6a6f76', METAL)
    ye = Y1 + .9; a = np.linspace(0, 2 * math.pi, 72); W = []
    for k in np.linspace(0, 1, 12):
        ox = 1.95 * np.cos(a); oz = 1.05 + 1.75 * np.sin(a); ix = np.clip(ox * .9, -.46, .46); iz = np.clip(oz, -.10, 1.90); W.append(np.stack([ix + (ox - ix) * k, np.full(72, ye - .55 * k * k), iz + (oz - iz) * k], -1))
    s.g = 'cola'; W = np.array(W); C = np.zeros(W.shape); C[:] = lin('#e9edf2'); malla(s, W, C, GLOSS, inv=True); s.caja((0, ye + .02, 1.93), (1.06, .10, .09), NAR, .03); s.caja((-.50, ye + .02, .92), (.09, .10, 2.0), NAR, .03); s.caja((.50, ye + .02, .92), (.09, .10, 2.0), NAR, .03)
    s.esf((0, ye + .55, 2.95), (1.45, 1.9, .80), '#dfe5ec', GLOSS, 40, (8, 0, 0))
    for i in range(9): z = -.10 - i * .19; s.caja((0, ye + .16 + i * .215, z), (.86, .25, .045), '#aeb6bf', .012, METAL, d=.05); s.caja((0, ye + .05 + i * .215, z + .004), (.80, .03, .05), MOS, .01)
    for x in (-.47, .47):
        s.tubo([(x, ye + .02, -.10), (x, ye + 1.0, -.98), (x, ye + 1.98, -1.84)], .035, '#8b949c', METAL); s.tubo([(x, ye + .06, .80), (x, ye + 1.0, -.03), (x, ye + 1.9, -.84), (x, ye + 1.98, -1.3)], .020, '#dfe3e6', METAL)
        for q in (.1, .7, 1.3, 1.85): s.cil((x, ye + q, -.10 - q * .885), .014, .86, '#dfe3e6', METAL, 8)
    s.g = 'base'
    # luces
    for sg in (-1, 1): s.area('dia', (sg * 1.62, -.4, 1.2), (0, -.4, .8), 5.0, .5, 60, '#dcecff'); s.area('noche', (sg * 1.62, -.4, 1.2), (0, -.4, .7), 5.0, .5, 9, '#5f86ff')
    s.area('dia', (0, -.5, 2.28), (0, -.5, 0), .5, 5.6, 95, '#ffe3b8'); s.sol('dia', (5, -2, 4), .0001, '#ffffff'); s.cielo('dia', .10, '#ffe9d0')
    s.punto('noche', (.66, 1.45, 1.70), .06, 9, '#ffc98a'); s.area('noche', (0, -1.6, 2.28), (0, -1.6, 0), .5, 3.4, 12, '#ffb978'); s.area('noche', (0, ye - .1, 1.2), (0, ye + 2, -.6), .6, 1.0, 22, '#ffbf85'); s.area('noche', (-3.5, ye + 4.5, 4.5), (0, ye, 0), 2, 2, 420, '#7f9dff'); s.area('noche', (3, ye + 5, -3), (0, ye, 0), 2, 2, 130, '#4a63c8'); s.cielo('noche', .035, '#4a63b0')
    s.emi = {'noche': .25}
    return s

def cielo():                                                            # el avión por fuera (grupo «avion»: three lo mueve) y nada más
    s = Set('cielo'); s.D = .10; s.g = 'avion'; B = '#f2f4f7'
    prof = suaviza([(0, 0), (.10, .10), (.42, 1.0), (.82, 2.4), (1.0, 3.8), (1.02, 6.0), (1.0, 7.6), (.80, 8.6), (.42, 9.2), (0, 9.42)], 64); th = np.linspace(0, 2 * math.pi, 73); V = np.zeros((64, 73, 3)); C = np.zeros((64, 73, 3))
    for i, (r, y) in enumerate(prof):
        r = max(r, 0); up = .55 * max(0, 1 - y / 3.6) ** 1.6; V[i, :, 0] = r * np.cos(th); V[i, :, 2] = r * 1.04 * np.sin(th) + up; V[i, :, 1] = 4.7 - y; h = np.sin(th); C[i] = np.where((h > -.12)[:, None], lin(B), lin('#c4ccd6')); C[i][(h > -.12) & (h < .06)] = lin(NAR); C[i][(h >= -.24) & (h <= -.12)] = lin(TEAL)
    malla(s, V, C, GLOSS, inv=True)
    for i in range(13):
        for sg in (-1, 1): y = 3.0 - 6.3 + i * .44; s.cojin((sg * 1.0, y, .24), (.09, .19, .26), '#ffd89a', p=4, mat=EMIT); s.parts[-1]['E'][:] = 2.2
    for sg in (-1, 1):                                                  # parabrisas, alas, motores
        s.cojin((sg * .34, -4.02, .50), (.52, .30, .28), '#1c2740', (28, 0, sg * -28), p=4, mat=GLOSS)
        n = 16; W = np.zeros((n, 21, 3)); u = np.linspace(0, 2 * math.pi, 21)
        for i, k in enumerate(np.linspace(0, 1, n)): ch = 1.55 * (1 - .62 * k); W[i, :, 0] = sg * (.7 + 3.9 * k); W[i, :, 1] = -.1 + 1.9 * k + np.cos(u) * ch * .5; W[i, :, 2] = -.42 + .32 * k + np.sin(u) * .11 * (1 - .5 * k) * (1.0 + .5 * np.cos(u + math.pi))
        malla(s, W, B, GLOSS, inv=sg > 0); s.esf((sg * 4.62, 1.82, -.10), (.09, .32, .06), NAR, GLOSS, 16)
        s.torno((sg * 1.20, 3.62, .42), [(0, 0), (.20, .02), (.28, .30), (.30, .85), (.27, 1.30), (.21, 1.36), (.18, 1.1), (0, 1.0)], '#dfe5ec', GLOSS, 26, (90, 0, 0)); s.cojin((sg * .98, 2.95, .40), (.5, .8, .13), B, p=5)
        T = np.zeros((8, 21, 3))
        for i, k in enumerate(np.linspace(0, 1, 8)): ch = .85 * (1 - .5 * k); T[i, :, 0] = sg * (.02 + 1.75 * k); T[i, :, 1] = 4.85 + .55 * k + np.cos(u) * ch * .5; T[i, :, 2] = 2.95 + np.sin(u) * .05
        malla(s, T, B, GLOSS, inv=sg > 0)
    F = np.zeros((14, 21, 3)); u = np.linspace(0, 2 * math.pi, 21)       # deriva (cola en T)
    for i, k in enumerate(np.linspace(0, 1, 14)): ch = 1.75 * (1 - .42 * k); F[i, :, 2] = .85 + 2.1 * k; F[i, :, 1] = 3.45 + 1.35 * k + np.cos(u) * ch * .5; F[i, :, 0] = np.sin(u) * .10
    CF = np.zeros(F.shape); CF[:] = lin(NAR); CF[6:8] = lin(MOS); CF[8:9] = lin(CREMA); malla(s, F, CF, GLOSS, inv=False); s.torno((0, 3.2, 1.12), [(0, 0), (.20, .05), (.26, .4), (.22, 1.1), (0, 1.3)], '#dfe5ec', GLOSS, 24, (-90, 0, 0))
    s.caja((0, 4.12, -.62), (.50, .07, 1.9), '#8b949c', .02, METAL, (38, 0, 0)); s.caja((0, 3.50, .02), (.52, .30, .30), '#ffc98a', .03, EMIT, emit=2.0)
    for i in range(7): s.caja((0, 3.62 + i * .17, -.08 - i * .215), (.46, .12, .03), '#dfe3e6', .008, METAL)
    s.g = 'base'; s.caja((0, 70, -60), (.1, .1, .1), '#000000', .01)
    s.sol('noche', (-5, -2.5, 7), 2.6, '#a9c0ff', 6); s.cielo('noche', .35, '#40549c'); s.area('noche', (4, 6, -6), (0, 0, 0), 6, 6, 500, '#4a5fc0'); s.emi = {'noche': .6}
    return s

def pino(s, x, y, h, c, sem, tr=1.35, capas=5):
    g = random.Random(sem); s.torno((x, y, -.05), [(.19, 0), (.13, .25), (.11, h * .4), (.05, h * .92)], '#6a4630', WOOD, 12, sub=2)
    for k in range(capas):
        t = k / (capas - 1); z = tr + (h - tr) * (t * .86); R = (.30 * (h - tr) + .22) * (1 - t * .80); H = (h - tr) / capas * 1.75; n, m = 7, 25; a = np.linspace(0, 2 * math.pi, m); V = np.zeros((n, m, 3)); ph = g.uniform(0, 6)
        for i, u in enumerate(np.linspace(0, 1, n)): r = R * (1 - u) ** .82 * (1 + .10 * np.sin(a * 7 + ph) * (1 - u) + .05 * np.sin(a * 13 + ph * 2) * (1 - u)); V[i, :, 0] = x + r * np.cos(a); V[i, :, 1] = y + r * np.sin(a); V[i, :, 2] = z + H * u - .10 * (1 - u) * np.sin(a * 7 + ph)
        V[:, -1] = V[:, 0]; malla(s, V, c, LEAF, inv=True)
        U = np.zeros((3, m, 3))
        for i, u in enumerate((0, .5, 1)): U[i] = V[0] * (1 - u) + np.array([x, y, z + H * .20]) * u
        malla(s, U, c, LEAF)
def terreno(s, fz, x0, x1, y0, y1, d, col, mat=PLAIN):
    xs = np.linspace(x0, x1, int((x1 - x0) / d) + 1); ys = np.linspace(y0, y1, int((y1 - y0) / d) + 1); X, Y = np.meshgrid(xs, ys, indexing='ij'); Z = fz(X, Y); malla(s, np.stack([X, Y, Z], -1), col(X, Y, Z), mat)
def mezcla(a, b, k): return lin(a) * (1 - k[..., None]) + lin(b) * k[..., None]
def ruido2(X, Y, f=1.0, s=0): return .5 + .25 * np.sin(X * 1.7 * f + s) * np.cos(Y * 1.3 * f + s * 2) + .25 * np.sin(X * 3.1 * f + Y * 2.3 * f + s * 3)

def bosque():
    s = Set('bosque'); s.D = .09; fz = lambda X, Y: .05 * np.sin(X * .9) * np.cos(Y * .8) + .03 * np.sin(X * 2.3 + Y * 1.7) + .02 * np.clip(Y - 2, 0, 20)
    terreno(s, fz, -7, 7, -2.4, 11, .13, lambda X, Y, Z: mezcla('#3f5d38', '#6b5636', np.clip(ruido2(X, Y, 1.2) * 1.3 - .3, 0, 1)), LEAF)
    for x, y, h, c, m in ((-1.75, .55, 4.6, '#2f6b4a', 1), (1.85, .95, 5.0, '#2a6046', 2), (-3.1, 1.9, 5.2, '#2f6b4a', 3), (.35, 2.7, 5.0, '#357552', 4), (3.3, 2.5, 5.4, '#2f6b4a', 5), (-1.2, 3.7, 5.4, '#2a6046', 6), (1.7, 4.4, 5.6, '#357552', 7), (-4.6, 3.8, 5.6, '#2a6046', 8), (5.0, 4.4, 5.8, '#2a6046', 9), (-2.6, 5.8, 6.0, '#357552', 10), (.4, 6.3, 6.2, '#2a6046', 11), (3.4, 6.6, 6.2, '#2f6b4a', 12), (-5.6, 7, 6.4, '#2f6b4a', 13), (6.0, 7.5, 6.4, '#357552', 14), (-.9, 8.6, 6.6, '#2f6b4a', 15), (2.0, 9.2, 6.6, '#2a6046', 16), (-3.8, 9.3, 6.6, '#2a6046', 17)): pino(s, x, y, h, c, m, 1.75)
    r = random.Random(4)
    for x, y, k in ((.95, -.55, 1.0), (-.9, .1, .75), (2.6, -.1, .9), (-2.6, -.4, .9), (.0, 1.55, .8)):
        for i in range(5): a = i * 1.3; s.esf((x + .17 * k * math.cos(a) * (i > 0), y + .13 * k * math.sin(a) * (i > 0), .16 * k), (.24 * k, .22 * k, .21 * k), '#3f7a4a', LEAF, 18, ruido=.09, semilla=int(abs(x) * 10) + i + (3 if x < 0 else 0))
    for i in range(34): x, y = r.uniform(-5, 5), r.uniform(-1.8, 6); s.hoja((x, y, .0), (r.uniform(-1, 1), r.uniform(-1, 1), 1.2), r.uniform(.22, .42), .035, '#4f8a56', .7); s.hoja((x, y, .0), (r.uniform(-1, 1), r.uniform(-1, 1), 1.2), r.uniform(.22, .42), .035, '#4f8a56', .7)
    for x, y, q in ((-.35, -.85, .10), (1.6, -1.0, .13), (-1.9, -1.2, .16), (3.0, .9, .22), (-3.4, .8, .2)): s.esf((x, y, q * .4), (q * 1.3, q, q * .8), '#7d8791', PLAIN, 16, ruido=.06, semilla=int(q * 100))
    s.tubo([(-3.6, 1.3, .16), (-2.4, 1.05, .17), (-1.3, 1.25, .15)], [.15, .16, .13], '#6a4630', WOOD, 14)
    s.tubo([(-1.72, .48, 1.62), (-1.35, .22, 1.70), (-.92, .02, 1.74)], [.055, .045, .03], '#6a4630', WOOD, 10)       # rama de la lechuza
    s.sol('noche', (-4.5, 5.5, 9), 3.4, '#9dbbff', 5); s.cielo('noche', .42, '#3f5ca6'); s.area('noche', (3.5, -2.5, 5.5), (0, 1.0, .6), 3, 3, 150, '#6f8fe0'); return s

def rio():
    s = Set('rio'); s.D = .09
    def fz(X, Y): b = np.clip((1.5 + .5 * np.sin(X * .45) - Y) / 2.2, -1.2, 1); return .34 * b + .035 * np.sin(X * 2.1 + Y) * np.cos(Y * 1.7) + .02 * np.sin(X * 5 + Y * 4) - .02
    def col(X, Y, Z): k = np.clip((.16 - Z) / .16, 0, 1); return mezcla('#ecc78d', '#a97f55', k) * (.93 + .14 * ruido2(X, Y, 3)[..., None])
    terreno(s, fz, -8, 8, -3.2, 4.6, .11, col)
    hueco = []
    def monte(X, Y): return -.35 + 1.0 * np.clip((Y - 13.2) / 2.2, 0, 1) + .5 * np.clip((Y - 16) / 6, 0, 1) + .08 * np.sin(X * .8)
    terreno(s, monte, -17, 17, 12.6, 24, .5, lambda X, Y, Z: mezcla('#6d9a4c', '#a98f5a', np.clip((.2 - Z) * 2, 0, 1)), LEAF); g = random.Random(8)
    for i in range(34): x = -16 + i * .97 + g.uniform(-.3, .3); y = 14.6 + g.uniform(0, 5); pino(s, x, y, g.uniform(3.4, 5.4), g.choice(('#3b7a4f', '#2f6b4a', '#4d8a4a')), 40 + i, .9, 4)
    for x, y, h, m in ((-3.7, .3, 4.8, 90), (4.1, .6, 5.2, 91), (-5.4, 1.0, 5.2, 92), (5.9, -.2, 5.0, 93)): pino(s, x, y, h, '#3b7a4f', m, 1.5)
    s.tubo([(-2.7, .75, .28), (-1.9, .62, .30), (-1.15, .72, .26), (-.75, .85, .30)], [.12, .13, .11, .05], '#b58d66', WOOD, 14); s.tubo([(-1.6, .64, .36), (-1.45, .55, .58), (-1.25, .52, .70)], [.05, .035, .015], '#b58d66', WOOD, 8)
    for x, y, q in ((1.7, 1.15, .2), (2.05, .95, .13), (-3.0, 1.5, .24), (.75, 1.75, .10), (2.9, 1.5, .28), (-1.2, 1.75, .12)): s.esf((x, y, float(fz(np.array(x), np.array(y))) + q * .25), (q * 1.3, q, q * .75), '#9aa0a3', PLAIN, 18, ruido=.05, semilla=int(q * 90))
    r = random.Random(3)
    for i in range(40):
        x = r.choice((-1, 1)) * r.uniform(1.9, 4.6); y = r.uniform(-1.2, .9)
        for k in range(3): s.hoja((x, y, float(fz(np.array(x), np.array(y)))), (r.uniform(-.6, .6), r.uniform(-.6, .6), 1.6), r.uniform(.25, .5), .022, '#8fae4e', .4)
    s.sol('tarde', (-7, 5.5, 4.2), 4.4, '#ffc47e', 4); s.cielo('tarde', .85, '#b8c8f0'); return s

def archivo():
    s = Set('archivo'); s.D = .07; W = '#8fa39a'
    s.panel((-2.3, -2.4, 0), (4.6, 0, 0), (0, 4.4, 0), '#7a6652', TILE); s.panel((-2.3, 2.0, 2.6), (4.6, 0, 0), (0, -4.4, 0), '#d8d6cc', PLAIN, d=.15); s.pared((-2.3, 2.0, 0), (4.6, 0, 0), 2.6, W); s.pared((-2.3, -2.4, 0), (0, 4.4, 0), 2.6, W); s.pared((2.3, 2.0, 0), (0, -4.4, 0), 2.6, W, [(1.4, 2.6, 1.1, 2.1)]); s.pared((2.3, -2.4, 0), (-4.6, 0, 0), 2.6, W)
    for z in (1.1, 2.1): s.caja((2.3, 0, z), (.1, 1.25, .05), '#e9e5da', .012)
    for i in range(9): s.caja((2.26, 0, 1.17 + i * .105), (.05, 1.2, .012), '#e9e5da', .004, e=(0, 35, 0), d=.1)
    g = random.Random(7)
    def estante(x0, x1, y, sg=1):                                       # estantería metálica con cajas de cartón
        for x in (x0, x1):
            for dy in (-.17, .17): s.caja((x, y + dy, 1.15), (.035, .035, 2.3), '#5f6b70', .008, METAL)
        for z in (.12, .68, 1.24, 1.80, 2.28): s.caja(((x0 + x1) / 2, y, z), (x1 - x0 + .03, .40, .03), '#5f6b70', .008, METAL, d=.1)
        for z in (.12, .68, 1.24, 1.80):
            x = x0 + .22
            while x < x1 - .1:
                if not (abs(z - 1.24) < .01 and abs(x - hx) < .24): h = g.uniform(.28, .36); s.caja((x, y - .02 + g.uniform(-.02, .02), z + .018 + h / 2), (.34, .34, h), g.choice(('#c39a66', '#b98a55', '#cda874')), .012, e=(0, 0, g.uniform(-3, 3)), d=.09); s.caja((x, y - .20, z + .02 + h * .62), (.17, .012, .09), '#f6f0df', .003); s.caja((x, y - .02, z + .02 + h), (.355, .355, .05), '#a87c4a', .01, d=.09)
                x += .40
    hx = .30; estante(-1.06, 2.16, 1.76)
    # escritorio con lámpara verde y archivador
    s.caja((.55, .10, .66), (1.5, .62, .05), '#8a5636', .015, WOOD); s.caja((1.06, .12, .33), (.42, .52, .62), '#7a4a2c', .015, WOOD); s.caja((-.10, .12, .33), (.05, .52, .62), '#7a4a2c', .012, WOOD)
    s.torno((1.02, .20, .685), [(0, 0), (.09, 0), (.09, .015), (.02, .03), (.012, .06), (.012, .30)], '#c99a4b', METAL, 20); s.torno((1.02, .13, .96), [(.17, 0), (.15, .05), (.08, .10), (.02, .115)], '#2f8f6a', GLOSS, 26); s.torno((1.02, .13, .955), [(0, .02), (.12, .02), (.15, .0)], '#fff0c8', EMIT, 22, emit=2.4, sub=1)
    for i, (x, y, w, h, c, a) in enumerate(((.42, .02, .26, .34, '#f6f0df', 12), (.30, .08, .26, .34, '#efe2c4', -9), (.62, .20, .24, .32, '#d9b27a', 4))): s.caja((x, y, .69 + i * .004), (w, h, .006), c, .002, e=(0, 0, a))
    s.torno((.05, .22, .685), [(0, 0), (.035, 0), (.042, .085), (.038, .088), (0, .02)], '#33567a', GLOSS, 18)
    # corcho en la pared izquierda-fondo (los papeles los pone three)
    s.caja((-1.66, 1.965, 1.42), (1.16, .04, 1.34), '#8a5636', .015, WOOD); s.caja((-1.66, 1.945, 1.42), (1.08, .03, 1.26), '#c99a62', .008, CLOTH)
    s.punto('lampara', (1.02, .13, .90), .05, 16, '#ffd08a'); s.area('lampara', (-1.55, .55, 2.45), (-1.66, 1.95, 1.35), .3, .3, 34, '#ffe0b0'); s.area('lampara', (2.7, 0, 1.7), (.4, .4, .3), 1.1, .9, 60, '#7f9fff'); s.cielo('lampara', .04, '#8fa6d8')
    s.area('oscuro', (2.7, 0, 1.7), (.4, .4, .3), 1.1, .9, 75, '#7f9fff'); s.cielo('oscuro', .025, '#6f86c8'); s.emi = {'oscuro': 0}
    return s

SETS = dict(avion=avion, cielo=cielo, bosque=bosque, rio=rio, archivo=archivo)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')): SETS[n]().hornear(spp)
