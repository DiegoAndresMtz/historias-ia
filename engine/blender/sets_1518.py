"""Escenarios de «La ciudad que no podía parar de bailar» (Estrasburgo, 1518): calle, plaza con catedral, salón y capilla en la montaña.
Uso: python3 engine/blender/sets_1518.py <calle|plaza|salon|capilla|todos> [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: aquí x derecha, y fondo, z arriba. En three: (x, z, -y). Las fachadas miran a la cámara (-y)."""
import sys, os, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_redondos import Set, PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL, lin, rot
from sets_avion import malla, suaviza, terreno, mezcla, ruido2
class Set(Set):                                                          # `lig`: cajas livianas (un solo bisel) para casas con miles de vigas
    lig = False; simple = False
    def caja(s, c, size, color, r=.02, mat=PLAIN, e=(0, 0, 0), emit=0, d=None):
        if not s.lig: return super().caja(c, size, color, r, mat, e, emit, d)
        h = np.array(size, float) / 2; r = min(max(r, .012), h.min() * .9); d = (d or s.D) * (2.6 if s.simple else 1.5); R = rot(e); c = np.array(c, float); q3 = 1 / math.sqrt(3)
        def ax(H): n = max(1, int(math.ceil(2 * (H - r) / d))); return np.array([-H] + list(np.linspace(-H + r, H - r, n + 1)) + [H])
        for i in range(3):
            j, k = (i + 1) % 3, (i + 2) % 3; U, W = ax(h[j]), ax(h[k]); uu, ww = np.meshgrid(U, W, indexing='ij'); ed = (np.abs(uu) > h[j] - r * .5).astype(float) + 0; ew = (np.abs(ww) > h[k] - r * .5).astype(float)
            for sg in (-1, 1):
                P = np.zeros(uu.shape + (3,)); P[..., i] = sg * (h[i] - r * .30 * np.maximum(ed, ew)); P[..., j] = uu * (1 - ed * r * .30 / h[j]); P[..., k] = ww * (1 - ew * r * .30 / h[k]); n = np.zeros_like(P); n[..., i] = sg; n[..., j] = np.sign(uu) * ed; n[..., k] = np.sign(ww) * ew; n /= np.linalg.norm(n, axis=-1, keepdims=True); nu, nw = uu.shape; idx = np.arange(nu * nw).reshape(nu, nw); f = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1).reshape(-1, 4); f = f[:, ::-1] if sg < 0 else f; uv = np.stack([uu, ww], -1).reshape(-1, 2); uv = uv[:, ::-1] if h[k] > h[j] else uv
                s.add(P.reshape(-1, 3) @ R.T + c, n.reshape(-1, 3) @ R.T, uv + np.array([c[0] * 1.7 + c[2], c[1] + c[2] * 2.3]) * (mat == WOOD), f, color, mat, emit)

VIGA, VIGA2, CREMA = '#6b4226', '#7d5030', '#f6ead0'
MUROS = ['#f7e6c2', '#f2b98a', '#e9d3a0', '#bcd3cf', '#f0c9a8', '#e6a07c', '#d8dcc0']
TEJAS = ['#b5563a', '#a34a34', '#c2694a', '#8f4436']

def mover(s, n0, ang, d):                                                # gira (sobre z, en grados) y traslada las piezas agregadas desde n0
    R = rot((0, 0, ang)); d = np.array(d, float)
    for p in s.parts[n0:]: p['V'] = p['V'] @ R.T + d; p['N'] = p['N'] @ R.T

def ventana(s, x, z, w, h, y, r, flores=True, post='#3f7a6a', luz=True):
    s.caja((x, y + .02, z), (w, .06, h), '#ffd89a', .01, EMIT, emit=1.0, d=.2) if luz else s.caja((x, y + .02, z), (w, .06, h), '#3a4a5a', .01, GLOSS, d=.2)
    if s.simple: s.caja((x, y - .02, z), (.03, .05, h), VIGA, .008, WOOD, d=.5); [s.caja((x + sg * (w / 2 + .09), y - .03, z), (.15, .03, h), post, .010, WOOD, d=.5) for sg in (-1, 1)]; flores and [s.esf((x + dx, y - .10, z - h / 2 - .03), .075, r.choice(('#e2453a', '#f06a8a', '#4f9a4a')), LEAF, 8, ruido=.1) for dx in (-w / 3, 0, w / 3)]; return
    for dx in (-w / 2, 0, w / 2): s.caja((x + dx, y - .02, z), (.035, .06, h + .05), VIGA, .008, WOOD, d=.2)
    for dz in (-h / 2, 0, h / 2): s.caja((x, y - .02, z + dz), (w + .05, .06, .035), VIGA, .008, WOOD, d=.2)
    for sg in (-1, 1): s.caja((x + sg * (w / 2 + .13), y - .035, z), (.20, .03, h), post, .010, WOOD, (0, 0, sg * -14), d=.16); [s.caja((x + sg * (w / 2 + .13), y - .055, z + q * h), (.17, .012, .03), '#2f5a50' if post == '#3f7a6a' else '#6a2f2a', .004, d=.2) for q in (-.3, .3)]
    if flores:
        s.caja((x, y - .12, z - h / 2 - .06), (w + .06, .14, .10), VIGA2, .012, WOOD, d=.16)
        for i in range(int(w / .07)): s.esf((x - w / 2 + .04 + i * .07, y - .13 + r.uniform(-.03, .03), z - h / 2 + .025 + r.uniform(-.01, .03)), .040, r.choice(('#e2453a', '#f06a8a', '#ffffff', '#e2453a', '#4f9a4a', '#4f9a4a')), LEAF, 10, ruido=.1, semilla=i)

def casa(s, w, pisos, color, sem, puerta=None, techo=None, hp=1.75, prof=2.2, ang=0, d=(0, 0, 0), alto_t=1.5, tienda=None, post='#3f7a6a', fino=.13, grupo_puerta=None, trasera=False):
    """Casa con entramado de madera; la fachada queda en y = 0 mirando a -y, centrada en x."""
    lig0 = s.lig; s.lig = True; r = random.Random(sem); n0 = len(s.parts); g0 = s.g; H = pisos * hp; techo = techo or r.choice(TEJAS)
    for k in range(pisos):
        z0 = k * hp; vu = -.10 * k; W = w + .04 * k                       # cada piso sale un poco más
        hue = [(W / 2 + puerta - .40, W / 2 + puerta + .40, 0, 1.52)] if puerta is not None and k == 0 else []
        if hue: s.pared((-W / 2, vu, z0), (W, 0, 0), hp, color, hue, PLAIN)
        else: s.panel((-W / 2, vu, z0), (W, 0, 0), (0, 0, hp), color, PLAIN, d=fino)
        for sg in (-1, 1): a = (sg * W / 2, vu if sg > 0 else prof, z0); s.panel(a, (0, (prof - vu) * (1 if sg > 0 else -1), 0), (0, 0, hp), color, PLAIN, d=.22)
        for z in (z0 + .05, z0 + hp - .05): (s.caja((0, vu - .025, z), (W + .06, .09, .13), VIGA, .015, WOOD, d=.16) if not (hue and z < .1) else [s.caja(((-W / 2 + puerta - .42) / 2, vu - .025, z), (W / 2 + puerta - .42, .09, .13), VIGA, .015, WOOD, d=.16), s.caja(((W / 2 + puerta + .42) / 2, vu - .025, z), (W / 2 - puerta - .42, .09, .13), VIGA, .015, WOOD, d=.16)])
        n = max(2, int(round(W / .95))); xs = np.linspace(-W / 2 + .05, W / 2 - .05, n + 1)
        for x in xs:
            if not hue or abs(x - puerta) > .50: s.caja((x, vu - .02, z0 + hp / 2), (.11, .08, hp - .14), VIGA, .012, WOOD, d=.16)
        for i in range(n):
            xc = (xs[i] + xs[i + 1]) / 2; an = xs[i + 1] - xs[i]
            if hue and abs(xc - puerta) < .62: continue
            if k > 0 or not hue or abs(xc - puerta) > .9:
                if (i + k + sem) % 2 == 0 or k == 1: ventana(s, xc, z0 + hp * .56, min(.42, an * .46), .56, vu, r, flores=k > 0, post=post, luz=True); s.caja((xc, vu - .02, z0 + .40), (an - .1, .07, .08), VIGA, .012, WOOD, d=.16)
                else:                                                    # cruz de san Andrés
                    L = math.hypot(an - .12, hp - .2); a = math.degrees(math.atan2(hp - .2, an - .12)); [s.caja((xc, vu - .015, z0 + hp / 2), (L, .06, .09), VIGA, .012, WOOD, (0, sg * a, 0), d=.16) for sg in (-1, 1)]
        if k: [s.caja((x, vu + .02, z0 - .06), (.09, .26, .11), VIGA2, .015, WOOD, d=.16) for x in np.linspace(-W / 2 + .1, W / 2 - .1, n * 2)]
    vu = -.10 * (pisos - 1); W = w + .04 * (pisos - 1)                    # hastial triangular y techo de tejas
    m = 14
    for i in range(m):
        z = H + alto_t * i / m; a = W / 2 * (1 - i / m); b = W / 2 * (1 - (i + 1) / m); q = np.array([[-a, vu, z], [a, vu, z], [b, vu, z + alto_t / m], [-b, vu, z + alto_t / m]]); u = np.linspace(0, 1, max(3, int(a / .1))); A, Bq = np.meshgrid(u, [0, 1], indexing='ij'); V = (q[0] * (1 - A[..., None]) + q[1] * A[..., None]) * (1 - Bq[..., None]) + (q[3] * (1 - A[..., None]) + q[2] * A[..., None]) * Bq[..., None]; malla(s, V, color, PLAIN, inv=float(np.cross(np.gradient(V, axis=0), np.gradient(V, axis=1))[..., 1].sum()) > 0)
    s.caja((0, vu - .02, H + alto_t * .45), (.10, .07, alto_t * .9), VIGA, .012, WOOD, d=.16); s.caja((0, vu - .02, H + alto_t * .33), (W * .66, .07, .10), VIGA, .012, WOOD, d=.16)
    ventana(s, W * .15, H + alto_t * .17, .26, .30, vu, r, False, post, True)
    an = math.degrees(math.atan2(alto_t, W / 2)); Lt = math.hypot(alto_t, W / 2) + .22; nf = max(5, int(Lt / (.30 if s.simple else .17)))
    for sg in (-1, 1):
        s.caja((sg * (W / 4 + .02), vu - .14, H + alto_t / 2 - .02), (Lt, .10, .12), VIGA, .015, WOOD, (0, sg * an, 0), d=.16)
        for i in range(nf): t = (i + .5) / nf; x = sg * (W / 2 + .12) * (1 - t) ; z = H - .10 + (alto_t + .12) * t; s.caja((x, (prof + vu) / 2 - .05, z + .05), (Lt / nf * 1.35, prof - vu + .26, .055), techo if i % 2 else r.choice(TEJAS), .012, PLAIN, (0, sg * (an - 7), 0), d=.20)
    s.caja((-W * .24, prof * .55, H + alto_t * .75), (.34, .34, 1.0), '#a8664c', .02, PLAIN, d=.2); s.caja((-W * .24, prof * .55, H + alto_t * .75 + .52), (.42, .42, .08), '#8a5240', .02, PLAIN, d=.2)
    if puerta is not None:
        for dx in (-.44, .44): s.caja((puerta + dx, -.03, .76), (.10, .12, 1.56), VIGA2, .02, WOOD)
        s.caja((puerta, -.03, 1.57), (1.02, .13, .13), VIGA2, .02, WOOD); s.caja((puerta, -.14, .04), (.96, .34, .08), '#9a958c', .02); s.panel((puerta - .40, .50, 0), (.8, 0, 0), (0, 0, 1.52), '#4a2f22', PLAIN); [s.panel((puerta + sg * .40, 0 if sg < 0 else .5, 0), (0, .5 if sg < 0 else -.5, 0), (0, 0, 1.52), '#8a6a4a', PLAIN) for sg in (-1, 1)]; s.panel((puerta - .4, 0, .005), (.8, 0, 0), (0, .5, 0), '#7a5232', WOOD)
        s.g = grupo_puerta or s.g
        for i in range(4): s.caja((puerta - .285 + i * .19, .02, .77), (.182, .05, 1.46), ('#2f6b5c', '#34756a')[i % 2], .012, WOOD)
        for z in (.35, 1.18): s.caja((puerta, -.012, z), (.72, .02, .06), '#3a3f48', .006, METAL)
        s.esf((puerta + .27, -.03, .74), .035, '#e0b45a', METAL, 12); s.g = g0
    if tienda: tienda()
    mover(s, n0, ang, d); s.lig = lig0

def empedrado(s, x0, x1, y0, y1, d=.13, borde=None):
    def fz(X, Y): return .012 * np.sin(X * 1.1) * np.cos(Y * .9)
    def col(X, Y, Z): return mezcla('#a89a88', '#8d8377', np.clip(ruido2(X, Y, 2.6) * 1.3 - .15, 0, 1))
    terreno(s, fz, x0, x1, y0, y1, d, col, PLAIN); r = random.Random(1); y = y0; k = 0
    while y < y1:                                                        # adoquines redondeados
        x = x0 + (k % 2) * .13
        while x < x1:
            if borde is None or borde(x, y): c = r.choice(('#b3a593', '#a19484', '#bfb09c', '#96897b', '#aa9c8c')); s.cojin((x + r.uniform(-.01, .01), y + r.uniform(-.01, .01), fz(np.array(x), np.array(y)) + .004), (.25 + r.uniform(-.015, .015), .20 + r.uniform(-.015, .01), .055), c, (0, 0, r.uniform(-5, 5)), p=3.6, mat=PLAIN, n=5)
            x += .265
        y += .212; k += 1

def barril(s, x, y, h=.52, c='#8a5f3a'): s.torno((x, y, 0), [(0, 0), (.20, 0), (.235, h * .3), (.235, h * .68), (.20, h), (.18, h), (.17, h - .03), (0, h - .03)], c, WOOD, 24); [s.torno((x, y, z), [(.222 + e, 0), (.232 + e, .02), (.222 + e, .04)], '#4a4f58', METAL, 24, sub=1) for z, e in ((h * .15, .0), (h * .72, .006))]

def catedral(s, d, k=1.0, det=1):                                        # piedra rosada y una sola aguja
    n0 = len(s.parts); P, P2, V = '#d89a86', '#c58673', '#5a7fa8'; r = random.Random(2)
    s.caja((0, 3.4, 2.6), (3.6, 6.4, 5.2), P, .05, d=.35); s.caja((0, .2, 3.2), (4.6, 1.6, 6.4), P, .05, d=.28)
    for i in range(8): z = 5.2 + i * .19; s.caja((0, 3.6, z), (3.8 * (1 - i / 8.6), 6.3, .22), '#6f8f8a' if i % 2 else '#64837e', .02, d=.4)
    for x in (-1.55, 0, 1.55): [s.caja((x, -.64, 1.0), (.95 - q * .16, .10 + q * .10, 2.0 - q * .18), P2 if q % 2 else P, .04, d=.25) for q in range(3)]; s.caja((x, -.60, .82), (.44, .46, 1.5), '#5a3322', .02, WOOD, d=.25)
    s.torno((0, -.62, 3.75), [(.78, 0), (.86, .05), (.80, .12), (.70, .06)], P2, PLAIN, 36, (90, 0, 0)); s.cil((0, -.58, 3.75), .70, .05, '#6fa8d8', EMIT, 36, (90, 0, 0), emit=.7); [s.caja((0, -.66, 3.75), (1.4, .05, .06), P2, .01, PLAIN, (0, a, 0), d=.2) for a in range(0, 180, 30)]
    for x in (-1.75, 1.75): s.caja((x, .2, 7.2), (1.15, 1.3, 1.9), P, .04, d=.28); [s.caja((x + dx, -.48, 7.2), (.24, .06, 1.3), '#5a4a52', .03, d=.25) for dx in (-.26, .26)]
    for i in range(6): w = 1.25 - i * .15; s.caja((-1.75, .2, 8.35 + i * .42), (w, w, .40), P if i % 2 else P2, .04, d=.25); [s.torno((-1.75 + a * w / 2, .2 + b * w / 2, 8.5 + i * .42), [(.06, 0), (.05, .15), (0, .42)], P2, PLAIN, 7, sub=1) for a in (-1, 1) for b in (-1, 1)]
    s.torno((-1.75, .2, 10.8), [(.32, 0), (.20, .7), (.08, 1.5), (0, 2.0)], P2, PLAIN, 10, sub=2)
    for x in (-2.3, -1.2, 1.2, 2.3): s.torno((x, -.55, 6.4 if abs(x) > 2 else 6.4), [(.12, 0), (.10, .3), (0, .9)], P2, PLAIN, 8, sub=1)
    for sg in (-1, 1): [s.caja((sg * 2.05, 1.6 + i * 1.1, 2.0), (.50, .30, 4.0), P2, .04, d=.35) for i in range(5)]; [s.caja((sg * 1.81, 2.15 + i * 1.1, 3.2), (.05, .44, 2.2), '#7fb0d8', .02, EMIT, emit=.5, d=.3) for i in range(4)]
    for p in s.parts[n0:]: p['V'] = p['V'] * k + np.array(d, float)

def calle():
    s = Set('calle'); s.D = .11; empedrado(s, -3.6, 3.6, -4.2, 2.45)
    casa(s, 2.9, 3, '#f7e6c2', 3, puerta=0, d=(0, 2.0, 0), grupo_puerta='puerta'); casa(s, 2.5, 3, '#f2b98a', 4, d=(-2.85, 1.75, 0), ang=16, post='#8a3f38', alto_t=1.7); casa(s, 2.4, 2, '#bcd3cf', 7, d=(3.35, 1.55, 0), ang=-24, post='#8a3f38')
    casa(s, 2.6, 3, '#e6a07c', 8, d=(-3.7, -.9, 0), ang=78, fino=.2); casa(s, 2.6, 3, '#e9d3a0', 10, d=(3.9, -1.2, 0), ang=-80, fino=.2); casa(s, 2.4, 2, '#d8dcc0', 11, d=(-3.8, -3.6, 0), ang=88, fino=.25); casa(s, 2.4, 3, '#f0c9a8', 12, d=(4.0, -3.9, 0), ang=-88, fino=.25)
    s.panel((-12, 2.0, -.02), (24, 0, 0), (0, 16, 0), '#9a8f80', PLAIN, d=.8); casa(s, 2.8, 3, '#e9d3a0', 13, d=(1.95, 6.0, 0), fino=.3); casa(s, 2.8, 4, '#f7e6c2', 14, d=(-1.4, 6.6, 0), fino=.3); catedral(s, (2.6, 15.0, 0), 1.15)
    # letrero de panadería, bancas, barriles, flores y farol
    s.tubo([(1.52, 1.72, 2.05), (1.52, 1.10, 2.10)], .022, '#3a3f48', METAL, 8); [s.tubo([(1.52, 1.2 + dy, 2.08), (1.52, 1.2 + dy, 1.86)], .008, '#3a3f48', METAL, 6) for dy in (-.0, .26)]
    pr = [(0, 1.33, 1.62), (0, 1.16, 1.54), (0, 1.05, 1.68), (0, 1.16, 1.84), (0, 1.33, 1.78), (0, 1.50, 1.84), (0, 1.61, 1.68), (0, 1.50, 1.54), (0, 1.33, 1.62)]; s.tubo(suaviza([(1.52, y, z) for _, y, z in pr], 40), .042, '#c98a3a', GLOSS, 12); s.tubo([(1.52, 1.14, 1.78), (1.52, 1.33, 1.60), (1.52, 1.52, 1.78)], .036, '#c98a3a', GLOSS, 12)
    barril(s, -1.25, 1.55); barril(s, -1.62, 1.30, .46); s.caja((1.05, 1.62, .34), (.86, .30, .06), '#8a5f3a', .015, WOOD); [s.caja((1.05 + dx, 1.62, .16), (.07, .26, .32), '#7a5232', .012, WOOD) for dx in (-.34, .34)]
    for x, y, h, c in ((-1.10, 1.92, .46, '#d9764a'), (.72, 1.90, .40, '#c9684a')): s.planta((x, y - .15, .0), h, '#4f9a4a', c, 12, int(h * 100))
    s.tubo([(-.80, 1.93, 1.95), (-.80, 1.55, 2.02)], .018, '#3a3f48', METAL, 8); s.torno((-.80, 1.55, 1.62), [(0, 0), (.07, .02), (.095, .20), (.06, .28), (0, .34)], '#ffd08a', EMIT, 14, emit=1.6); s.torno((-.80, 1.55, 1.88), [(.115, 0), (.05, .08), (0, .14)], '#3a3f48', METAL, 14, sub=1)
    s.g = 'carreta'                                                      # carreta con heno donde se duerme
    cx, cy = -1.62, -.35; s.caja((cx, cy, .52), (1.0, 1.75, .07), '#8a5f3a', .015, WOOD); [s.caja((cx + sg * .50, cy, .66), (.05, 1.75, .26), '#a8733f', .015, WOOD) for sg in (-1, 1)]; s.caja((cx, cy + .87, .70), (1.0, .05, .34), '#a8733f', .015, WOOD)
    for sg in (-1, 1): s.torno((cx + sg * .60, cy + .1, .42), [(.40, -.03), (.43, 0), (.40, .03), (.33, .02), (.33, -.02)], '#6b4226', WOOD, 32, (0, 90, 0)); [s.caja((cx + sg * .60, cy + .1, .42), (.04, .70, .05), '#7d5030', .01, WOOD, (a, 0, 0)) for a in (0, 45, 90, 135)]; s.cil((cx + sg * .56, cy + .1, .42), .07, .08, '#5a3a22', WOOD, 14, (0, 90, 0))
    X, Y = np.meshgrid(np.linspace(-.47, .47, 34), np.linspace(-.84, .84, 56), indexing='ij'); g = np.random.default_rng(3); Z = .60 + .16 * np.clip(1 - (X / .5) ** 4, 0, 1) * np.clip(1 - (Y / .9) ** 6, 0, 1) + .022 * np.sin(X * 23 + Y * 9) + .02 * np.sin(Y * 31 - X * 13) + g.normal(0, .008, X.shape); malla(s, np.stack([X + cx, Y + cy, Z], -1), mezcla('#e8c05a', '#c99a3a', np.clip(ruido2(X * 9, Y * 9, 1), 0, 1)), LEAF); rr = random.Random(6)
    for i in range(150): a = rr.uniform(0, 6.28); x, y = cx + rr.uniform(-.48, .48), cy + rr.uniform(-.86, .86); s.hoja((x, y, .72), (math.cos(a), math.sin(a), rr.uniform(-.1, .5)), rr.uniform(.12, .26), .007, rr.choice(('#f0cf72', '#d9ae4a', '#e8c05a')), .6)
    s.g = 'base'
    s.sol('dia', (-4.5, -5.5, 7.5), 3.4, '#ffe2b4', 4); s.cielo('dia', .85, '#bcd8f5'); s.sol('noche', (5, -4, 7), .55, '#a9c0ff', 6); s.cielo('noche', .16, '#4a62a8'); s.punto('noche', (-.80, 1.48, 1.74), .08, 26, '#ffb866'); s.emi = {'dia': .06, 'noche': .5}; return s

def plaza():
    s = Set('plaza'); s.D = .20; s.simple = True; s.lig = True; xs = np.linspace(-13, 13, 150); ys = np.linspace(-13, 15, 160); X, Y = np.meshgrid(xs, ys, indexing='ij'); k = .5 + .5 * np.sin(X * 5.2) * np.sin(Y * 5.2); C = mezcla('#b3a593', '#9b8e7f', np.clip(ruido2(X, Y, 1.4) * 1.1 - .1, 0, 1)) * (.93 + .10 * k[..., None]); R = np.hypot(X, Y * .9); C[np.abs(R - 5.4) < .16] = lin('#8a5f4a'); C[np.abs(R - 2.5) < .14] = lin('#8a5f4a'); malla(s, np.stack([X, Y, 0 * X], -1), C, PLAIN)
    r = random.Random(9); catedral(s, (0.6, 9.6, 0), 1.0)
    def fila(pts):
        for i, (x, y, a, w, p) in enumerate(pts): casa(s, w, p, MUROS[(i * 3 + int(abs(x) * 7)) % 7], int(abs(x * 13 + y * 7)) + i, d=(x, y, 0), ang=a, fino=.45, prof=2.0, post=r.choice(('#3f7a6a', '#8a3f38', '#3a5a86')), alto_t=r.uniform(1.4, 1.9))
    fila([(-7.6, 7.4 - i * 2.75, 90, 2.6, (3, 2, 3, 3, 2, 3)[i]) for i in range(6)]); fila([(7.6, 7.4 - i * 2.75, -90, 2.6, (2, 3, 3, 2, 3, 3)[i]) for i in range(6)]); fila([(-5.6, 9.2, 28, 2.6, 3), (5.9, 9.4, -24, 2.6, 3)])
    s.torno((0, 0, 0), [(0, 0), (1.05, 0), (1.05, .34), (.92, .40), (.88, .34), (.86, .16), (0, .16)], '#c9b9a4', PLAIN, 40); s.cil((0, 0, .3), .84, .02, '#6fb4d0', GLOSS, 40); s.torno((0, 0, .1), [(.18, 0), (.14, .8), (.34, .95), (.32, 1.02), (.10, .98), (.08, 1.5), (.13, 1.62), (0, 1.75)], '#c9b9a4', PLAIN, 24)
    s.sol('dia', (-6, -7, 8.5), 3.5, '#ffe2b4', 4); s.cielo('dia', .85, '#bcd8f5'); s.emi = {'dia': .06}; return s

def salon():
    s = Set('salon'); s.D = .10; H = 3.3; Y1 = 2.6; W = 2.9
    for i in range(24): s.caja((-W + .12 + i * .243, -1.0, -.03), (.235, 7.4, .06), ('#a8733f', '#b98a4a', '#9c6a3a')[i % 3], .006, WOOD, d=.2)
    M = '#f0ddb4'; hu = [(W - 2.05, W - 1.05, 1.25, 2.75), (W + 1.05, W + 2.05, 1.25, 2.75)]; s.pared((-W, Y1, 0), (2 * W, 0, 0), H, M, hu, PLAIN); s.pared((-W, -4.6, 0), (0, Y1 + 4.6, 0), H, M, [(3.4, 4.4, 1.2, 2.6)], PLAIN); s.pared((W, Y1, 0), (0, -Y1 - 4.6, 0), H, M, [(2.8, 3.8, 1.2, 2.6)], PLAIN); s.pared((W, -4.6, 0), (-2 * W, 0, 0), H, M, (), PLAIN)
    for x in (-1.55, 1.55): [s.caja((x + dx, Y1, 2.0), (.08, .12, 1.6), VIGA, .015, WOOD) for dx in (-.52, 0, .52)]; [s.caja((x, Y1, z), (1.14, .12, .08), VIGA, .015, WOOD) for z in (1.22, 2.0, 2.78)]; s.caja((x, Y1 + .04, 2.0), (1.0, .015, 1.5), '#cfe6f5', .002, EMIT, emit=1.1)
    for x in (-W + .06, -.80, .80, W - .06): s.caja((x, Y1 - .04, H / 2), (.18, .14, H), VIGA, .02, WOOD)
    for z in (.10, 1.05, H - .10): s.caja((0, Y1 - .05, z), (2 * W, .13, .15), VIGA, .02, WOOD)
    for sg in (-1, 1): [s.caja((sg * (W - .05), y, H / 2), (.14, .18, H), VIGA, .02, WOOD) for y in (-3.4, -1.4, .6)]; [s.caja((sg * (W - .05), -1.0, z), (.13, 7.2, .15), VIGA, .02, WOOD, d=.2) for z in (.10, 1.05, H - .1)]
    for y in (-2.8, -.9, 1.0): s.caja((0, y, H + .05), (2 * W, .22, .24), VIGA, .03, WOOD); s.caja((0, y, H + 1.1), (.16, .18, 2.0), VIGA, .02, WOOD); [s.tubo([(sg * W, y, H + .1), (0, y, H + 2.2)], .10, VIGA2, WOOD, 8) for sg in (-1, 1)]; [s.tubo([(sg * 1.5, y, H + .1), (0, y, H + .95)], .06, VIGA2, WOOD, 8) for sg in (-1, 1)]
    for sg in (-1, 1): s.panel((sg * W, Y1 if sg > 0 else -4.6, H), (0, (-1 if sg > 0 else 1) * (Y1 + 4.6), 0), (-sg * W, 0, 2.3), '#a8794a', WOOD, d=.25)
    # rueda de velas
    s.torno((0, -.6, 2.62), [(.60, 0), (.64, .03), (.60, .06), (.55, .03)], VIGA, WOOD, 40); [s.caja((0, -.6, 2.65), (1.2, .05, .04), VIGA, .01, WOOD, (0, 0, a)) for a in (0, 60, 120)]; [s.tubo([(.6 * math.cos(a), -.6 + .6 * math.sin(a), 2.68), (0, -.6, 3.3)], .010, '#3a3f48', METAL, 6) for a in (0, 2.09, 4.19)]
    for i in range(8): a = i * math.pi / 4; x, y = .60 * math.cos(a), -.6 + .60 * math.sin(a); s.cil((x, y, 2.68), .028, .11, '#fff3d8', PLAIN, 12); s.torno((x, y, 2.79), [(0, 0), (.016, .015), (.010, .045), (0, .075)], '#ffc060', EMIT, 10, emit=6.0)
    r = random.Random(3)                                                 # guirnaldas de hojas y flores
    def guirnalda(P, n):
        Q = suaviza(P, n)
        for i, q in enumerate(Q): s.esf(q + np.array([r.uniform(-.02, .02), 0, r.uniform(-.02, .02)]), (.075, .06, .06), r.choice(('#4f9a4a', '#5fa84f', '#3f8a42')), LEAF, 10, ruido=.12, semilla=i); (i % 5 == 2) and s.esf(q + np.array([0, -.05, .0]), .046, r.choice(('#e2453a', '#ffd35c', '#ffffff', '#f06a8a')), LEAF, 10, ruido=.1, semilla=i + 50)
    for x0 in (-W, -W / 3, W / 3): guirnalda([(x0 + .05, Y1 - .16, 3.06), (x0 + W / 3, Y1 - .20, 2.72), (x0 + 2 * W / 3 - .05, Y1 - .16, 3.06)], 24)
    for sg in (-1, 1): [guirnalda([(sg * (W - .15), y0, 3.0), (sg * (W - .2), y0 + .95, 2.68), (sg * (W - .15), y0 + 1.9, 3.0)], 20) for y0 in (-1.3, .6)]
    s.g = 'tarima'; s.caja((0, 1.72, .17), (3.4, 1.55, .34), '#9c6a3a', .02, WOOD); [s.caja((-1.53 + i * .34, .94, .17), (.33, .03, .33), ('#8a5f3a', '#7a5232')[i % 2], .01, WOOD) for i in range(10)]; s.caja((0, .55, .08), (1.0, .34, .16), '#8a5f3a', .015, WOOD); guirnalda([(-1.68, .90, .30), (-.84, .86, .16), (0, .90, .30), (.84, .86, .16), (1.68, .90, .30)], 56)
    s.g = 'mesa'; s.caja((0, .55, .70), (2.1, .74, .07), '#8a5030', .02, WOOD); [s.caja((sg * .82, .55, .34), (.12, .60, .68), '#7a4a2c', .02, WOOD) for sg in (-1, 1)]; s.caja((0, .55, .20), (1.6, .08, .10), '#7a4a2c', .02, WOOD)
    for x, y, h, c in ((-.80, .62, .24, '#5fa84f'), (-.62, .74, .18, '#4f8fd0'), (.86, .70, .22, '#b06ad0')): s.torno((x, y, .735), [(0, 0), (.07, .005), (.085, .06), (.05, .12), (.022, .15), (.022, h), (.032, h + .01)], c, GLOSS, 20)
    s.caja((.40, .60, .775), (.42, .30, .07), '#7c2f2a', .012); s.caja((.40, .60, .82), (.39, .27, .025), '#f6ecd6', .006); s.cil((.72, .42, .735), .035, .16, '#fff3d8', PLAIN, 14); s.torno((.72, .42, .90), [(0, 0), (.02, .018), (.012, .055), (0, .09)], '#ffc060', EMIT, 10, emit=6.0); s.torno((.72, .42, .735), [(.075, 0), (.08, .012), (.03, .02)], '#c99a4b', METAL, 18, sub=1)
    s.g = 'base'; barril(s, -2.45, 2.15, .72); barril(s, -2.0, 2.25, .62); barril(s, 2.45, 2.15, .70)
    for x in (-1.55, 1.55): s.area('dia', (x, 3.1, 2.3), (x * .3, -.6, .4), 1.1, 1.6, 210, '#fff0d0'); 
    s.area('dia', (0, -3.4, 3.1), (0, .4, .7), 3.0, 1.0, 70, '#ffe3bd'); s.area('dia', (3.4, -.7, 2.0), (0, -.2, .8), 1.0, 1.2, 90, '#ffe9c8'); s.cielo('dia', .14, '#ffe9d0')
    s.punto('noche', (0, -.6, 2.55), .35, 75, '#ffb866'); s.area('noche', (0, -3.2, 2.9), (0, .8, .8), 2.4, .8, 34, '#ffc48a'); s.area('noche', (-1.55, 3.1, 2.3), (0, -.6, .4), 1.1, 1.6, 26, '#6f8fff'); s.area('noche', (1.55, 3.1, 2.3), (0, -.6, .4), 1.1, 1.6, 26, '#6f8fff'); s.cielo('noche', .03, '#5f78c0'); s.emi = {'dia': .5, 'noche': .25}; return s

def capilla():
    s = Set('capilla'); s.D = .11; r = random.Random(5)
    cam = lambda Y: .55 * np.sin((Y - .4) * .55)                          # eje del sendero
    def fz(X, Y): c = cam(Y); d = np.abs(X - c); sube = 1.55 * np.clip((Y + 3.2) / 8.0, 0, 1.25) ** 1.15; return sube + (.10 * np.sin(X * .9 + 1) * np.cos(Y * .8) + .05 * np.sin(X * 2.3 - Y * 1.6) + .35 * np.clip((d - 1.2) / 3, 0, 1.6)) * np.clip((d - .55) / .8, 0, 1)
    f0 = lambda x, y: float(fz(np.array(x, float), np.array(y, float)))
    def col(X, Y, Z): d = np.abs(X - cam(Y)); k = np.clip((d - .50) / .28, 0, 1); G = mezcla('#7a9a4a', '#a8a04a', np.clip(ruido2(X, Y, 1.3) * 1.2 - .1, 0, 1)); P = mezcla('#c9a878', '#b08f62', np.clip(ruido2(X, Y, 3) * 1.1, 0, 1)); return P * (1 - k[..., None]) + G * k[..., None]
    terreno(s, fz, -7, 7, -5.0, 8.6, .12, col, LEAF)
    for k, (h, c) in enumerate(((3.4, '#7f8fa8'), (2.6, '#6f8a78'))): X, Y = np.meshgrid(np.linspace(-26, 26, 80), np.linspace(20 - k * 5, 30 - k * 5, 12), indexing='ij'); Z = -.6 + h * (1.2 + .6 * np.sin(X * .22 + k * 2) + .35 * np.sin(X * .53 + k)) * np.clip((Y - (20 - k * 5)) / 6, 0, 1); malla(s, np.stack([X, Y, Z], -1), c, PLAIN)
    cx, cy = 0.05, 5.6; z0 = f0(cx, cy - 1.0) - .02; n0 = len(s.parts)    # capilla blanca con campanario
    W = '#f4ead6'; s.caja((0, 1.2, 1.1), (2.0, 2.6, 2.4), W, .03, d=.16); s.caja((0, 1.2, -.3), (2.15, 2.75, .9), '#a89c8a', .04, d=.2)
    for i in range(9): t = (i + .5) / 9; [s.caja((sg * 1.14 * (1 - t), 1.2, 2.26 + 1.30 * t), (.24, 2.9, .06), ('#a34a34', '#b5563a')[i % 2], .012, PLAIN, (0, sg * 44, 0), d=.2) for sg in (-1, 1)]
    for i in range(10): a = 1.0 * (1 - i / 10); s.caja((0, -.08, 2.3 + i * .125), (2 * a, .06, .13), W, .004, d=.16)
    for q in range(2): s.caja((0, -.12 - q * .03, .62), (.78 - q * .10, .10, 1.36 - q * .06), '#b9ab94' if q == 0 else '#7a4a2c', .03, PLAIN if q == 0 else WOOD); s.torno((0, -.09 - q * .03, 1.28 - q * .03), [(0, 0), (.39 - q * .05, 0), (.39 - q * .05, .08), (0, .08)], '#b9ab94' if q == 0 else '#7a4a2c', PLAIN if q == 0 else WOOD, 30, (90, 0, 0), sub=1)
    s.torno((0, -.10, 2.35), [(.30, 0), (.34, .04), (.28, .08)], '#b9ab94', PLAIN, 28, (90, 0, 0)); s.cil((0, -.07, 2.35), .28, .03, '#ffcf7a', EMIT, 28, (90, 0, 0), emit=1.6)
    s.caja((0, .35, 3.9), (.72, .72, .9), W, .02, d=.16); [s.caja((dx, .35 + dy, 3.95), (.34 if dy else .02, .02 if dy else .34, .56), '#4a3a34', .01) for dx, dy in ((0, -.37), (.37, 0), (-.37, 0))]; s.torno((0, .35, 4.34), [(.60, 0), (.34, .30), (.12, .85), (0, 1.25)], '#8f4436', PLAIN, 4, (0, 0, 45), sub=2); s.caja((0, .35, 5.75), (.035, .035, .44), '#c99a4b', .008, METAL); s.caja((0, .35, 5.82), (.24, .035, .035), '#c99a4b', .008, METAL)
    for p in s.parts[n0:]: p['V'] = p['V'] + np.array([cx, cy, z0])
    s.g = 'pila'; s.torno((.95, 4.55, f0(.95, 4.55) - .05), [(0, 0), (.24, 0), (.20, .08), (.10, .16), (.09, .50), (.26, .62), (.30, .76), (.26, .78), (.22, .68), (0, .66)], '#c9bca6', PLAIN, 28); s.cil((.95, 4.55, f0(.95, 4.55) + .66), .235, .012, '#8fd0ea', GLOSS, 28); s.g = 'base'
    def arbol(x, y, h, c, sem):
        z = f0(x, y); g = random.Random(sem); s.tubo([(x, y, z - .1), (x + .04, y, z + h * .35), (x - .02, y, z + h * .6)], [.10 * h / 2.4, .075 * h / 2.4, .05], '#6a4630', WOOD, 10)
        for i in range(9): a = i * 2.4; q = .34 * h * (.35 + .65 * g.random()); s.esf((x + q * math.cos(a) * .75, y + q * math.sin(a) * .75, z + h * (.62 + .30 * g.random())), h * (.17 + .06 * g.random()), g.choice(c), LEAF, 16, ruido=.12, semilla=sem * 10 + i)
    O = (('#e08a2c', '#d8702a', '#f0a83a'), ('#c84a2c', '#d8602c', '#e07a34'), ('#e8b03a', '#d99a2c', '#f0c04a'), ('#8a9a3a', '#a8a03a', '#c0a83a'))
    for i, (x, y, h) in enumerate(((-2.0, 2.2, 2.7), (2.35, 1.6, 2.9), (-2.9, 4.6, 3.1), (3.0, 5.0, 3.3), (-1.95, -.6, 2.3), (2.6, -1.4, 2.5), (-3.9, 1.2, 3.0), (4.2, 2.6, 3.2), (-1.9, 7.4, 3.2), (2.3, 7.6, 3.4), (-4.8, 5.8, 3.4), (5.2, 6.4, 3.6), (-3.2, -2.6, 2.6), (4.2, -3.0, 2.8))): arbol(x, y, h, O[i % 4], i + 1)
    for i in range(70): x, y = r.uniform(-4, 4), r.uniform(-4, 6); (abs(x - float(cam(np.array(y)))) > .75) and [s.hoja((x, y, f0(x, y)), (r.uniform(-.8, .8), r.uniform(-.8, .8), 1.4), r.uniform(.12, .24), .020, r.choice(('#8a9a3a', '#a8a03a', '#c0a83a')), .5) for _ in range(3)]
    for i in range(24): y = r.uniform(-3.5, 5); sg = r.choice((-1, 1)); x = float(cam(np.array(y))) + sg * r.uniform(.68, .95); q = r.uniform(.06, .15); s.esf((x, y, f0(x, y) + q * .25), (q * 1.3, q, q * .75), '#a39a8c', PLAIN, 12, ruido=.07, semilla=i)
    s.sol('tarde', (-7, -2.5, 3.6), 4.2, '#ffb46a', 4); s.cielo('tarde', .80, '#b0b8ea'); s.emi = {'tarde': .4}; return s

SETS = dict(calle=calle, plaza=plaza, salon=salon, capilla=capilla)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')): SETS[n]().hornear(spp)
