"""Escenarios de «¿Y si no era el Titanic?»: barcos por fuera, popa gigante, astillero, embarque, despacho de 1911 y fondo del mar.
Uso: python3 engine/blender/sets_titanic.py <barco|popa|astillero|embarque|despacho|fondo|todos> [muestras]   → remo/public/sets3d/
Misma convención que sets_redondos.py: aquí x derecha, y fondo, z arriba. En three: (x, z, -y). Las proas miran a la cámara (-y)."""
import sys, os, math, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets_redondos import Set, PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL, lin
from sets_avion import malla, suaviza, terreno, mezcla, ruido2
NEGRO, ROJO, BLANCO, CREMA, ORO, HIERRO, BRONCE = '#2a2e3a', '#9c3630', '#f6f2e8', '#dfa656', '#e6b85a', '#7c8791', '#c98f45'
sm = lambda a, b, x: (lambda k: k * k * (3 - 2 * k))(np.clip((x - a) / (b - a), 0, 1))

def fuera(s, V, color, mat, cen=(0, 0, 0), emit=0, eje=None):             # malla con las normales siempre hacia afuera de `cen`
    V = np.asarray(V, float); N = np.cross(np.gradient(V, axis=0), np.gradient(V, axis=1)); d = V - np.array(cen, float)
    if eje is not None: d[..., eje] = 0
    malla(s, V, color, mat, inv=float((N * d).sum()) < 0, emit=emit)

# forma del casco: U de proa (0) a popa (1), Q de quilla (0) a cubierta (1). La misma fórmula está en remo/src/redondos/cosas_barco.ts (letras pegadas al casco)
def casco(U, Q, L, B, H, D):
    a = .20 + .16 * (1 - Q); c = .80 - .24 * (1 - sm(.30, .75, Q)); t = np.clip((U - c) / (1 - c), 0, 1); k = sm(.3, .8, Q)
    fb = (1 - (1 - np.clip(U / a, 0, 1)) ** 2.1) ** .9; fs = np.maximum(1 - t ** (1.6 + .8 * k), 0) ** (.95 - .45 * k); fv = np.maximum(1 - (1 - np.clip(Q / .32, 0, 1)) ** 2.6, 0) ** .5
    fin = .885 + .115 * sm(.42, .72, Q); y0 = .020 * (1 - Q); y = -L / 2 + L * (y0 + (fin - y0) * U)
    Ht = H * (1 + .20 * np.clip((.25 - U) / .25, 0, 1) ** 2 + .12 * np.clip((U - .8) / .2, 0, 1) ** 2); return B * fb * fs * fv, y, -D + (D + Ht) * Q
def pinta_casco(z, zt, H, limpio=True, osc=None):
    C = np.zeros(z.shape + (3,)); C[:] = lin(NEGRO); C[z < .02 * H] = lin(ROJO); C[(z >= -.015 * H) & (z < .045 * H)] = lin('#efe8da'); f = z / zt; C[f > .90] = lin(BLANCO); C[(f > .865) & (f <= .90)] = lin(ORO); return C
def hacer_casco(s, L, B, H, D, u0=0., u1=1., nu=150, nq=46, colorea=pinta_casco, mat=GLOSS, cub='#c9a06a', def_=None):
    U = np.linspace(0, 1, nu) ** 1.0; U = u0 + (u1 - u0) * (U if u0 > 0 else U ** 1.35); 
    if u1 >= 1: U = np.where(U > .8, .8 + .2 * (1 - (1 - np.clip((U - .8) / .2, 0, 1)) ** 1.9), U)
    Q = np.linspace(0, 1, nq); UU, QQ = np.meshgrid(U, Q, indexing='ij'); b, y, z = casco(UU, QQ, L, B, H, D); zt = z[:, -1:] * np.ones_like(z)
    for sg in (-1, 1):
        V = np.stack([sg * b, y, z], -1); V = def_(V) if def_ else V; fuera(s, V, colorea(z, zt, H), mat, (0, 0, .3 * H), eje=1)
    k = np.linspace(-1, 1, 15); V = np.stack([b[:, -1:] * k * .985, np.repeat(y[:, -1:], 15, 1), np.repeat(z[:, -1:], 15, 1) - .045 * H], -1); V = def_(V) if def_ else V; C = np.zeros(V.shape); C[:] = lin(cub); malla(s, V, C, WOOD, inv=float(np.cross(np.gradient(V, axis=0), np.gradient(V, axis=1))[..., 2].sum()) < 0)
    return lambda u, q: casco(np.array(u, float), np.array(q, float), L, B, H, D)
def ojos_buey(s, f, us, q, r, col='#ffd89a', emit=2.0, seg=10):
    for u in us:
        b, y, z = f(u, q); b2, y2, _ = f(u + .004, q); t = np.array([b2 - b, y2 - y]); a = math.degrees(math.atan2(t[0], t[1]))
        for sg in (-1, 1): s.esf((sg * float(b), float(y), float(z)), (r * .45, r, r), col, EMIT, seg, (0, 0, -sg * a), emit)
def chimenea(s, y, z, h, rx, ry, rake=.09, c=CREMA, tapa='#1d1f26', seg=30):
    th = np.linspace(0, 2 * math.pi, seg + 1); zs = np.linspace(0, 1, 16); V = np.stack([np.stack([rx * np.cos(th), y + rake * h * k + ry * np.sin(th), np.full(seg + 1, z + h * k)], -1) for k in zs]); C = np.zeros(V.shape); C[:] = lin(c); C[zs > .74] = lin(tapa); fuera(s, V, C, PLAIN, (0, y, z), eje=2)
    I = V.copy(); I[..., 0] *= .9; I[..., 1] = y + rake * h * zs[:, None] + (V[..., 1] - y - rake * h * zs[:, None]) * .9; malla(s, I[-4:], '#0c0d10', PLAIN, inv=True)
    A = np.stack([V[-1], I[-1]]); malla(s, A, tapa, PLAIN, inv=float(np.cross(np.gradient(A, axis=0), np.gradient(A, axis=1))[..., 2].sum()) < 0)
    for q in (.30, .55): r = V[0] * 0; r[:, 0] = 1.02 * rx * np.cos(th); r[:, 1] = y + rake * h * q + 1.02 * ry * np.sin(th); r[:, 2] = z + h * q; s.tubo(r, .012 * h, c, PLAIN, 6)
def helice(s, c, R, color, mat=METAL, e=(0, 0, 0), n=3, giro=0., paso=24, nub=True, sem=0, grueso=.05):   # eje a lo largo de y; las caras miran a ±y
    from sets_redondos import rot
    Re = rot(e); c = np.array(c, float); nr, nt = 26, 29
    for k in range(n):
        a = giro + k * 360 / n; Rk = rot((0, a, 0)); r = np.linspace(.12, 1, nr); w = .40 * R * np.maximum(np.sin(np.pi * np.clip(r * .94 + .02, 0, 1) ** 1.15), .10) ** .62; w[-1] *= .2; w[-2] *= .75; th = np.linspace(0, 2 * math.pi, nt); V = np.zeros((nr, nt, 3)); p = np.radians(paso + 16 * (1 - r))
        for i in range(nr): g = grueso * R * (1.25 - .9 * r[i]); x = np.cos(th) * w[i]; y = np.sin(th) * g; V[i, :, 0] = x * math.cos(p[i]) - y * math.sin(p[i]); V[i, :, 1] = x * math.sin(p[i]) + y * math.cos(p[i]); V[i, :, 2] = r[i] * R
        C = color(V, sem + k) if callable(color) else color; V = V @ Rk.T @ Re.T + c; N = np.cross(np.gradient(V, axis=0), np.gradient(V, axis=1)); mid = V.mean(1, keepdims=True); malla(s, V, C, mat, inv=float((N * (V - mid)).sum()) < 0)
    if nub: s.torno(c + Re @ np.array([0, .16 * R, 0]), [(0, 0), (.17 * R, .01), (.20 * R, .10 * R), (.19 * R, .24 * R), (.13 * R, .36 * R), (0, .42 * R)], color if isinstance(color, str) else '#8a5a38', mat, 26, tuple(np.array(e) + np.array((90, 0, 0))))

def barco():
    s = Set('barco'); s.D = .09; L, B, H, D = 10, .66, 1.05, .62; s.g = 'liner'; f = hacer_casco(s, L, B, H, D)
    for q, n in ((.60, 54), (.71, 58), (.80, 50)): ojos_buey(s, f, np.linspace(.10, .93, n), q, .021)
    zc = H - .05
    for (w, l, y, h, z) in ((1.02, 6.3, -.15, .23, zc), (.90, 5.4, -.30, .22, zc + .23), (.80, 4.7, -.42, .17, zc + .45)):
        s.caja((0, y, z + h / 2), (w, l, h), BLANCO, .02); s.caja((0, y, z + h), (w + .07, l + .07, .025), '#d9c7a3', .01, d=.2)
        for i in range(int(l / .125)):
            for sg in (-1, 1): s.caja((sg * w / 2, y - l / 2 + .10 + i * .125, z + h * .50), (.012, .062, h * .40), '#ffd89a', .003, EMIT, emit=2.0, d=.2)
    s.caja((0, -2.72, zc + .72), (.92, .34, .17), BLANCO, .02); [s.caja((x, -2.895, zc + .73), (.09, .012, .08), '#ffd89a', .003, EMIT, emit=2.0) for x in np.linspace(-.36, .36, 6)]
    s.caja((0, 3.65, zc + .10), (.62, .9, .20), BLANCO, .02); s.caja((0, -3.5, zc + .05), (.34, .5, .10), '#a87c4a', .02, WOOD); s.caja((0, -4.05, zc + .05), (.24, .3, .10), '#a87c4a', .02, WOOD)
    for y in (-2.05, -.90, .25, 1.40): chimenea(s, y, zc + .60, 1.22, .20, .29)
    for y, h in ((-3.75, 2.7), (3.25, 2.5)): s.tubo([(0, y, zc), (0, y + .10 * h, zc + h)], .022, '#a87c4a', WOOD, 8)
    s.tubo([(0, -3.48, zc + 2.65), (0, 0, zc + 2.35), (0, 3.50, zc + 2.45)], .006, '#3a3a40', PLAIN, 5); s.tubo([(0, -3.48, zc + 2.65), (0, -4.85, zc + .25)], .006, '#3a3a40', PLAIN, 5); s.tubo([(0, 3.50, zc + 2.45), (0, 4.8, zc + .15)], .006, '#3a3a40', PLAIN, 5)
    for sg in (-1, 1):
        for i in range(8): y = -2.35 + i * .55 + (.35 if i > 3 else 0); s.esf((sg * .49, y, zc + .73), (.062, .185, .055), '#fffaf0', PLAIN, 14); s.caja((sg * .49, y, zc + .765), (.085, .30, .02), '#c9a87a', .008)
    s.g = 'parche'                                                       # la reparación del Olympic (costado derecho visto desde la cámara)
    for i, (u, q, a) in enumerate(((.70, .52, 6), (.725, .66, -5), (.755, .50, 3), (.745, .74, 8), (.70, .74, -9), (.775, .63, -4))): b, y, z = [float(x) for x in f(u, q)]; [s.caja((sg * (b + .005), y, z), (.03, .30, .20), ('#8d7a63', '#6f7a85', '#9a6a4a')[i % 3], .008, METAL, (a, 0, -sg * 1.5)) for sg in (-1, 1)]
    s.g = 'guerra'; L2 = 6.4; G = '#8d98a4'
    def gris(z, zt, H): C = np.zeros(z.shape + (3,)); C[:] = lin(G); C[z < .03] = lin('#8a3a34'); C[(z >= .0) & (z < .04)] = lin('#e8e8e4'); return C
    f2 = hacer_casco(s, L2, .52, .62, .42, colorea=gris, cub='#b59a72', nu=110, nq=30); s.torno((0, -L2 / 2 + .42, -.16), [(.20, 0), (.17, .25), (.10, .50), (0, .66)], G, METAL, 22, (90, 0, 0))
    s.caja((0, -.6, .78), (.60, 2.2, .30), '#a4aeb8', .03); s.caja((0, -1.35, 1.05), (.52, .5, .30), '#b4bdc6', .03); [s.caja((x, -1.605, 1.09), (.09, .012, .08), '#26303c', .004) for x in (-.17, 0, .17)]
    for y in (-.75, .05): chimenea(s, y, .90, .95, .17, .22, .03, '#a4aeb8', '#3a424c')
    for y, a in ((-2.2, 180), (1.75, 0)): s.cil((0, y, .56), .24, .17, '#7d8894', METAL, 24); s.caja((0, y, .80), (.36, .40, .19), '#97a2ad', .06, METAL); sg = -1 if a else 1; [s.cil((x, y + sg * .15, .80), .032, .68, '#59636d', METAL, 12, (90 if sg < 0 else -90, 0, 0)) for x in (-.08, .08)]
    for sg in (-1, 1):
        for y in (-.9, -.2, .5): s.cil((sg * .50, y, .50), .022, .34, '#59636d', METAL, 10, (0, sg * 80, 0))
    s.tubo([(0, -1.15, .9), (0, -1.10, 2.5)], .02, '#6a747e', METAL, 8); s.tubo([(0, 1.0, .7), (0, 1.05, 2.1)], .02, '#6a747e', METAL, 8); s.caja((0, -1.12, 1.95), (.44, .03, .03), '#6a747e', .01)
    s.g = 'hielo'; r = random.Random(5)
    def bloque(c, R, h, sem, n=9):                                       # hielo facetado
        g = np.random.default_rng(sem); th = np.linspace(0, 2 * math.pi, n + 1); zs = np.array([-.9, -.3, .10, .38, .66, .88, 1.0]) * h; ra = np.array([.86, 1.06, 1.0, .80, .52, .26, .02]) * R; P = np.zeros((7, n + 1, 3)); of = np.cumsum(g.normal(0, .07, (7, 2)), 0) * R
        for i in range(7): k = 1 + g.uniform(-.17, .17, n + 1); k[-1] = k[0]; P[i, :, 0] = c[0] + of[i, 0] + np.cos(th) * ra[i] * k; P[i, :, 1] = c[1] + of[i, 1] + np.sin(th) * ra[i] * k; P[i, :, 2] = c[2] + zs[i] + g.uniform(-.05, .05, n + 1) * h * (i < 6)
        P[:, -1] = P[:, 0]
        for i in range(6):
            for j in range(n):
                q = np.array([P[i, j], P[i, j + 1], P[i + 1, j + 1], P[i + 1, j]]); m = 7; a = np.linspace(0, 1, m); A, Bq = np.meshgrid(a, a, indexing='ij'); V = (q[0] * (1 - A[..., None]) + q[1] * A[..., None]) * (1 - Bq[..., None]) + (q[3] * (1 - A[..., None]) + q[2] * A[..., None]) * Bq[..., None]; N = np.cross(q[1] - q[0], q[2] - q[0]) + np.cross(q[2] - q[0], q[3] - q[0]); N /= np.linalg.norm(N) + 1e-9
                if N @ (q.mean(0) - np.array([c[0], c[1], c[2]])) < 0: N = -N
                nn = V - np.array([c[0] + of[i, 0], c[1] + of[i, 1], V[..., 2].mean()]); nn /= np.linalg.norm(nn, axis=-1, keepdims=True) + 1e-9; NN = N * .8 + nn * .2; NN /= np.linalg.norm(NN, axis=-1, keepdims=True); idx = np.arange(m * m).reshape(m, m); F = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1).reshape(-1, 4)
                if np.cross(V[1, 0] - V[0, 0], V[0, 1] - V[0, 0]) @ N < 0: F = F[:, ::-1]
                C = mezcla('#8fd0ee', '#f4fbff', np.clip(.35 + (V[..., 2] - c[2]) / h * .8, 0, 1)); s.add(V.reshape(-1, 3), NN.reshape(-1, 3), V.reshape(-1, 3)[:, :2], F, C.reshape(-1, 3), GLOSS)
    bloque((0, 0, 0), 1.55, 3.0, 3, 10); bloque((1.35, .35, -.1), 1.0, 1.7, 8); bloque((-1.30, -.15, -.1), .95, 1.35, 12); bloque((.35, -1.05, -.15), .75, .9, 21, 8)
    s.g = 'base'; s.caja((0, 90, -60), (.1, .1, .1), '#000000', .01)
    s.sol('dia', (-5, -5, 7), 3.4, '#fff0d8', 4); s.cielo('dia', 1.0, '#bcd8f5'); s.sol('noche', (5, 3, 6), .75, '#a9c0ff', 6); s.cielo('noche', .32, '#4a62a8'); s.sol('noche', (-6, -7, 4), .85, '#6f8ad8', 20); s.emi = {'dia': .05, 'noche': .9}; s.despl = {'guerra': (40, 0, 0), 'hielo': (80, 0, 0)}
    return s

def cuerpo_popa(s, vieja=False):                                         # la parte de atrás del barco, tres veces más grande (u de .62 a 1)
    L, B, H, D = 30, 1.95, 3.1, 1.9; g = np.random.default_rng(3); ph = g.uniform(0, 6, 8)
    def oxido(z, zt, H):
        X = np.arange(z.shape[0])[:, None] * .17; k = .5 + .28 * np.sin(X * 2.1 + ph[0] + 3 * np.sin(z * 1.3)) + .22 * np.sin(X * 5.3 + ph[1]) * np.cos(z * 6 + ph[2]); r = np.clip(.5 + .5 * np.sin(X * 7.0 + ph[3]) * np.sin(z * .9 + ph[4] + X), 0, 1); C = mezcla('#5b3a2c', '#a8623a', np.clip(k, 0, 1)); C = C * (1 - .45 * r[..., None]) + lin('#3f4a4c') * .45 * r[..., None]; C[z / zt > .90] = lin('#8d7f6c'); return C
    def abolla(V): V = V.copy(); V[..., 0] += .05 * np.sin(V[..., 1] * 1.9 + V[..., 2] * 1.3) * np.sign(V[..., 0]) * (np.abs(V[..., 0]) > .02); V[..., 2] += .05 * np.sin(V[..., 1] * 1.1 + V[..., 0]); return V
    f = hacer_casco(s, L, B, H, D, .60, 1., 120, 60, oxido if vieja else pinta_casco, PLAIN if vieja else GLOSS, '#5a4636' if vieja else '#c9a06a', abolla if vieja else None)
    for q in (.55, .645, .74): ojos_buey(s, f, np.linspace(.62, .962, 26), q, .060, '#1a1512' if vieja else '#ffd89a', 0 if vieja else 2.0, 14)
    # baranda: sigue el borde de la cubierta
    us = 1 - (1 - np.linspace(0, 1, 90)) ** 2 * .38; b, y, z = f(us, 1.0); hb = .42
    for sg in (-1, 1):
        for k in ((1.0, .55) if not vieja else (1.0,)): s.tubo(np.stack([sg * b * .97, y, z + hb * k], -1), .018, '#8a5a3c' if vieja else BLANCO, PLAIN, 6)
        for i in range(0, 90, 4): s.cil((sg * float(b[i]) * .97, float(y[i]), float(z[i]) - .10), .014, hb + .10, '#8a5a3c' if vieja else BLANCO, PLAIN, 6)
    yr = float(y[-1]); yq = -L / 2 + L * .885                              # timón, hélices y sus brazos
    cr, cb = ('#6b4634', '#8a5a38') if vieja else (ROJO, BRONCE); s.caja((0, yq + .62, -.72), (.16, .95, 2.3), cr, .06); s.caja((0, yq + .15, -.6), (.20, .30, 2.6), cr, .08)
    bro = (lambda V, k: mezcla('#7a4a2e', '#b98a4c', ruido2(V[..., 0] * 3 + k, V[..., 2] * 3, 1.3, k))) if vieja else cb
    for sg in (-1, 1): s.tubo([(sg * .55, yq - 3.4, -.85), (sg * 1.05, yq - 1.6, -.95), (sg * 1.10, yq - .55, -.95)], [.30, .24, .20], cr, PLAIN, 16); helice(s, (sg * 1.10, yq - .35, -.95), 1.02, bro, PLAIN if vieja else METAL, giro=20 * sg, sem=sg)
    helice(s, (0, yq - .10, -.90), .74, bro, PLAIN if vieja else METAL, giro=60, n=4, sem=5)
    return f, yq

def popa():
    s = Set('popa'); s.D = .16; s.g = 'popa'; f, yq = cuerpo_popa(s); z = 3.02
    for (w, y, l, h) in ((2.7, 6.0, 4.4, .72), (2.3, 5.4, 3.0, .66)): s.caja((0, y, z + h / 2), (w, l, h), BLANCO, .05); s.caja((0, y, z + h), (w + .18, l + .18, .06), '#d9c7a3', .02); [s.caja((sg * w / 2, y - l / 2 + .3 + i * .42, z + h * .55), (.03, .21, h * .42), '#ffd89a', .008, EMIT, emit=2.0) for sg in (-1, 1) for i in range(int((l - .3) / .42))]; [s.caja((x, y + l / 2, z + h * .55), (.22, .03, h * .42), '#ffd89a', .008, EMIT, emit=2.0) for x in np.linspace(-w * .36, w * .36, 5)]; z += h
    z0 = 3.05; s.caja((0, 10.6, z0 + .75), (3.0, .5, .07), BLANCO, .02); [s.cil((x, 10.6, z0 - .1), .035, .85, BLANCO, PLAIN, 8) for x in (-1.3, -.45, .45, 1.3)]; [s.cil((x, 9.3, z0 - .1), .16, .42, '#3a3f48', METAL, 16) for x in (-.6, .6)]
    s.tubo([(0, 3.2, 3), (0, 3.9, 9.5)], .06, '#a87c4a', WOOD, 10); s.tubo([(0, 14.6, 3.2), (0, 15.6, 5.0)], .03, BLANCO, PLAIN, 8); [s.caja((x, 8.2, z0 + .10), (.9, .22, .06), '#a87c4a', .02, WOOD) for x in (-.9, .9)]
    s.g = 'base'; s.caja((0, 90, -60), (.1, .1, .1), '#000000', .01)
    s.sol('noche', (4, 7, 5), .55, '#b9ccff', 6); s.cielo('noche', .30, '#4a62a8'); s.area('noche', (-7, 24, -2), (0, 12, 1), 6, 5, 1500, '#6f8ad8'); s.area('noche', (7, 20, 9), (0, 12, 2), 4, 4, 900, '#8fa9ee'); s.emi = {'noche': .7}
    return s

def astillero():
    s = Set('astillero'); s.D = .10
    s.panel((-7, -4.5, 0), (14, 0, 0), (0, 18, 0), '#b9a283', PLAIN, d=.16)
    for i in range(17): s.caja((-.0, -4.2 + i * .52, .012), (5.2, .40, .03), ('#b08455', '#a87c4a', '#b98a5a')[i % 3], .008, WOOD, d=.16)
    for k, x in enumerate((-1.24, 1.24)):                                # dos proas iguales sobre sus calzos
        s.g = 'proaT' if k == 0 else 'proaO'; L, B, H, D = 26, 1.12, 4.7, .9; n0 = len(s.parts); f = hacer_casco(s, L, B, H, D, 0., .45, 120, 56, mat=PLAIN); [ojos_buey(s, f, np.linspace(.10, .40, 16), q, .065, '#2b3a52', 0, 14) for q in (.62, .72)]
        for sg in (-1, 1): b, y, z = [float(v) for v in f(.055, .80)]; s.cil((sg * b, y - .05, z), .10, .10, '#3a3f48', METAL, 16, (0, sg * 78, 0)); s.torno((sg * (b + .06), y - .16, z - .62), [(0, 0), (.05, 0), (.05, .5), (0, .55)], '#3f454f', METAL, 12); s.caja((sg * (b + .06), y - .16, z - .62), (.10, .42, .09), '#3f454f', .03, METAL)
        us = np.linspace(0, .40, 40); b, y, z = f(us, 1.0)
        for sg in (-1, 1): [s.tubo(np.stack([sg * b * .97, y, z + h], -1), .016, BLANCO, PLAIN, 6) for h in (.38, .20)]; [s.cil((sg * float(b[i]) * .97, float(y[i]), float(z[i]) - .05), .012, .43, BLANCO, PLAIN, 6) for i in range(1, 40, 3)]
        s.tubo([(0, -L / 2 + 4.8, 4.5), (0, -L / 2 + 5.2, 8.2)], .06, '#a87c4a', WOOD, 10)
        for p in s.parts[n0:]: p['V'] = p['V'] + np.array([x, L / 2 + 1.7, .9])
        s.g = 'base'
        for i in range(8): s.caja((x, 2.2 + i * .9, .24), (.62, .40, .46), ('#8a5f3a', '#7a5232')[i % 2], .03, WOOD)
        for sg in (-1, 1):                                               # puntales
            for i in range(5): y0 = 2.9 + i * 1.3; bx = .16 + .16 * i; s.tubo([(x + sg * (bx + 1.0 - .08 * i), y0 - .1, .0), (x + sg * bx, y0, 1.35 + .1 * i)], .060, '#a8733f', WOOD, 10)
    # andamios y grúa de pórtico
    A = '#8a6a4c'
    for x in (-3.0, 0, 3.0):
        for y in (2.6, 5.2, 7.8): s.caja((x, y, 3.6), (.14, .14, 7.2), A, .02, WOOD, d=.22)
        for z in (1.6, 3.2, 4.8, 6.4): s.caja((x, 5.2, z), (.40, 5.4, .06), '#b98a5a', .01, WOOD, d=.22); s.tubo([(x, 2.6, z), (x, 5.2, z - 1.5)], .03, A, WOOD, 6); s.tubo([(x, 5.2, z), (x, 7.8, z - 1.5)], .03, A, WOOD, 6)
    R = '#a8473a'
    for x in (-3.5, 3.5): s.caja((x, 9.4, 4.4), (.34, .34, 8.8), R, .03, METAL, d=.3); [s.tubo([(x - .5, 9.4, z), (x + .5, 9.4, z + 1.2)], .04, R, METAL, 6) for z in (1, 3, 5, 7)]
    s.caja((0, 9.4, 8.9), (8.2, .5, .5), R, .04, METAL, d=.3); s.tubo([(1.1, 9.3, 8.7), (1.1, 9.3, 7.0)], .02, '#3a3f48', METAL, 6)
    for x, y, w, c in ((-2.35, .2, .62, '#b98a55'), (-2.6, .95, .50, '#c39a66'), (2.45, .35, .66, '#b98a55'), (2.75, 1.1, .5, '#a87c4a')): s.caja((x, y, w / 2), (w, w, w), c, .02, WOOD); [s.caja((x, y - w / 2 - .005, w / 2 + dz), (w + .02, .02, .07), '#8a5f3a', .006, WOOD) for dz in (-w * .4, w * .4)]
    s.torno((-2.75, -.2, 0), [(0, 0), (.20, 0), (.235, .15), (.235, .35), (.20, .50), (.18, .50), (.17, .47), (0, .47)], '#8a5f3a', WOOD, 26); [s.torno((-2.75, -.2, z), [(.222 + d, 0), (.232 + d, .02), (.222 + d, .04)], '#4a4f58', METAL, 26, sub=1) for z, d in ((.08, .002), (.36, .008))]
    s.g = 'helices'                                                      # dos hélices nuevas apoyadas en caballetes (tomas 400 / 401)
    for sg in (-1, 1): helice(s, (sg * 1.18, .38, 1.12), 1.02, BRONCE, METAL, giro=0, paso=8, grueso=.045); s.caja((sg * 1.18, .42, .30), (1.5, .34, .10), '#8a5f3a', .02, WOOD); [s.caja((sg * 1.18 + dx, .42, .15), (.12, .40, .30), '#7a5232', .02, WOOD) for dx in (-.55, .55)]
    s.g = 'base'; s.sol('dia', (-4, -6, 6.5), 3.6, '#ffe9c4', 4); s.cielo('dia', .95, '#bcd8f5'); return s

def embarque():
    s = Set('embarque'); s.D = .085; Y = 1.7
    for i in range(20): s.caja((0, -3.9 + i * .28, -.03), (8.4, .265, .06), ('#a87c4a', '#b08455', '#9c7244')[i % 3], .006, WOOD, d=.13)
    s.panel((-6, Y - .15, -1.2), (12, 0, 0), (0, 4, 0), '#1c4a66', GLOSS, d=.4)
    # costado del barco: casco negro con remaches, franja, y cubiertas blancas
    xs = np.linspace(-5, 5, 121); zs = np.concatenate([np.linspace(-1.2, 3.5, 54)]); X, Z = np.meshgrid(xs, zs, indexing='ij'); yy = Y + .10 * np.clip((1.0 - Z) / 2.2, 0, 1) ** 2 + 0 * X; C = np.zeros(X.shape + (3,)); C[:] = lin(NEGRO); C[Z < -.75] = lin(ROJO); C[Z > 3.22] = lin(BLANCO); C[(Z > 3.12) & (Z <= 3.22)] = lin(ORO); V = np.stack([X, yy, Z], -1); N = np.cross(np.gradient(V, axis=0), np.gradient(V, axis=1)); malla(s, V, C, GLOSS, inv=float(N[..., 1].sum()) > 0)
    for z in (.95, 2.62): [s.esf((x, Y - .004 + .1 * max(0, (1 - z) / 2.2) ** 2, z), (.020, .012, .020), '#3c424e', METAL, 8) for x in np.arange(-3.4, 3.41, .17)]
    for x in np.arange(-3.6, 3.7, 1.2): [s.esf((x, Y - .004, z), (.017, .010, .017), '#3c424e', METAL, 8) for z in np.arange(1.1, 2.6, .15)]
    for x in (-3.0, -2.2, 2.9, 3.7): s.torno((x, Y + .01, 2.92), [(.15, 0), (.155, .03), (.13, .05), (.12, .02)], ORO, METAL, 24, (90, 0, 0)); s.cil((x, Y + .015, 2.92), .125, .015, '#ffd89a', EMIT, 22, (90, 0, 0), emit=1.6)
    for k, z in enumerate((3.5, 4.3)): s.caja((0, Y + .5 + k * .15, z + .40), (10, .7, .80), BLANCO, .02, d=.2); s.caja((0, Y + .2 + k * .15, z + .82), (10, .9, .05), '#d9c7a3', .01, d=.2); [s.caja((x, Y + .15 + k * .15, z + .42), (.26, .02, .38), '#ffd89a', .01, EMIT, emit=1.6) for x in np.arange(-4.4, 4.5, .55)]; s.tubo([(-5, Y - .02, z + .28), (5, Y - .02, z + .28)], .015, BLANCO, PLAIN, 6)
    s.g = 'rampa'                                                        # pasarela con baranda hasta la puerta del casco
    a = math.degrees(math.atan2(1.42, 2.6)); s.caja((1.75, Y - .42, .74), (3.0, .62, .05), '#c9a06a', .012, WOOD, (0, -a, 0)); s.caja((3.35, Y - .30, 1.47), (.95, .60, .05), '#c9a06a', .012, WOOD)
    for i in range(8): t = i / 7; s.caja((.52 + 2.5 * t, Y - .42, .10 + 1.365 * t), (.035, .58, .03), '#8a5f3a', .006, WOOD, (0, -a, 0))
    for dy in (-.72, -.12): s.tubo([(.40, Y + dy, .80), (3.0, Y + dy, 2.20), (3.8, Y + dy, 2.25)], .020, BLANCO, PLAIN, 8); s.tubo([(.40, Y + dy, .42), (3.0, Y + dy, 1.84)], .013, BLANCO, PLAIN, 8); [s.cil((.42 + 2.55 * t, Y + dy, .02 + 1.39 * t), .017, .78, BLANCO, PLAIN, 8) for t in (0, .25, .5, .75, 1)]
    s.caja((3.35, Y + .02, 2.20), (.84, .06, 1.5), '#ffcf8a', .02, EMIT, emit=1.4); [s.caja((3.35 + dx, Y - .01, 2.20), (.07, .08, 1.62), BLANCO, .015) for dx in (-.45, .45)]
    s.g = 'andamio'                                                      # tabla colgante para los pintores (cambio de letras)
    s.caja((0, Y - .52, .58), (3.4, .46, .05), '#c9a06a', .012, WOOD); [s.tubo([(x, Y - .52 + dy, .58), (x, Y - .30, 3.4)], .014, '#d9c7a3', PLAIN, 6) for x in (-1.5, 1.5) for dy in (-.18, .18)]
    s.g = 'muelle'
    for x in (-2.35, 2.45): s.torno((x, .95, 0), [(.17, 0), (.16, .04), (.10, .08), (.09, .26), (.15, .30), (.155, .36), (.10, .40), (0, .41)], '#3a3f48', METAL, 24)
    s.tubo([(-2.35, .95, .24), (-2.6, 1.3, .30), (-3.2, 1.62, 1.3), (-3.5, 1.68, 2.4)], .035, '#d9b27a', CLOTH, 10); s.cil((-1.55, .80, 0), .035, 2.5, '#2f343c', METAL, 14); s.torno((-1.55, .80, 2.48), [(0, 0), (.10, .02), (.125, .24), (.10, .27), (0, .36)], '#ffe2a8', EMIT, 18, emit=1.8); s.torno((-1.55, .80, 2.74), [(.14, 0), (.10, .06), (0, .12)], '#2f343c', METAL, 18)
    s.g = 'farol'; s.cil((1.62, Y - .55, .60), .06, .02, '#2f343c', METAL, 14); s.torno((1.62, Y - .55, .62), [(0, 0), (.05, .01), (.06, .09), (.045, .16), (0, .17)], '#ffd08a', EMIT, 16, emit=3.0)
    s.g = 'base'; s.sol('dia', (-4, -6, 6), 3.4, '#ffe9c4', 4); s.cielo('dia', .85, '#bcd8f5')
    s.punto('noche', (1.55, Y - .80, 1.05), .08, 26, '#ffb866'); s.punto('noche', (-1.55, .55, 2.45), .10, 40, '#ffc27a'); s.area('noche', (-4, -5, 5), (0, 1, 1.5), 3, 3, 260, '#6f8ad8'); s.cielo('noche', .07, '#4a62a8'); s.emi = {'dia': .15, 'noche': .35}; return s

def despacho():                                                          # oficina de 1911: madera, chimenea, cuadro de barco, ventana al puerto
    s = Set('despacho'); s.D = .07; M, MO = '#7a4a2e', '#8f5a38'; V_ = '#2f6b5c'
    s.panel((-2.2, -2.6, 0), (4.4, 0, 0), (0, 4.5, 0), '#8a5636', WOOD); s.panel((-2.2, 1.9, 2.75), (4.4, 0, 0), (0, -4.5, 0), '#e9dfca', PLAIN, d=.15); hu = [(2.75, 3.95, .95, 2.35)]
    def pared(o, u, hu=()): s.pared(o, u, 2.75, V_, hu); L = np.linalg.norm(u); t = np.array(u, float) / L; n = np.cross(t, [0, 0, 1.0]); s.caja(np.array(o) + t * L / 2 + n * .012 + np.array([0, 0, .46]), (L if abs(t[0]) > .5 else .03, L if abs(t[1]) > .5 else .03, .92), MO, .006, WOOD, d=.09); s.caja(np.array(o) + t * L / 2 + n * .025 + np.array([0, 0, .94]), (L if abs(t[0]) > .5 else .06, L if abs(t[1]) > .5 else .06, .05), M, .012, WOOD, d=.12); s.caja(np.array(o) + t * L / 2 + n * .03 + np.array([0, 0, 2.70]), (L if abs(t[0]) > .5 else .07, L if abs(t[1]) > .5 else .07, .08), '#f3e9d2', .02, d=.15)
    pared((-2.2, 1.9, 0), (4.4, 0, 0), hu); pared((-2.2, -2.6, 0), (0, 4.5, 0)); pared((2.2, 1.9, 0), (0, -4.5, 0)); s.pared((2.2, -2.6, 0), (-4.4, 0, 0), 2.75, V_)
    for x in np.arange(-1.98, .5, .44): s.caja((x, 1.875, .46), (.30, .02, .62), M, .02, WOOD)
    wx = 1.15                                                            # ventana
    for dx in (-.62, 0, .62): s.caja((wx + dx, 1.9, 1.65), (.06, .10, 1.46), '#f3e9d2', .012)
    for z in (.95, 1.65, 2.37): s.caja((wx, 1.9, z), (1.30, .10, .06), '#f3e9d2', .012)
    for sg in (-1, 1): s.cojin((wx + sg * .78, 1.80, 1.55), (.30, .12, 1.95), '#9c3630', p=5); s.cojin((wx + sg * .82, 1.78, 1.20), (.26, .16, .10), ORO, p=3)
    s.cil((wx - 1.0, 1.80, 2.56), .022, 2.0, ORO, METAL, 10, (0, 90, 0)); s.cojin((wx, 1.80, 2.46), (1.75, .13, .22), '#9c3630', p=5)
    s.marco((-.62, 1.875, 1.78), 1.15, .74, ORO, fondo='#a8c8d8', g=.07)  # cuadro del barco (three pone el lienzo)
    # escritorio, silla, lámpara
    s.caja((0, .05, .70), (1.75, .74, .06), '#8a5030', .02, WOOD); s.caja((0, .05, .672), (1.68, .68, .03), M, .01, WOOD); s.caja((0, .05, .745), (.96, .46, .012), '#2f6b5c', .004, CLOTH)
    for sg in (-1, 1): s.caja((sg * .62, .05, .34), (.42, .62, .64), M, .02, WOOD); [s.caja((sg * .62, -.265, z), (.35, .02, .17), MO, .012, WOOD) for z in (.16, .36, .56)]; [s.esf((sg * .62, -.285, z), (.022, .018, .018), ORO, METAL, 10) for z in (.16, .36, .56)]
    s.caja((0, .22, .38), (.84, .03, .54), M, .01, WOOD)
    s.cojin((0, .95, .46), (.66, .62, .16), '#7c2f2a', p=4); s.cojin((0, 1.24, .98), (.70, .16, 1.00), '#7c2f2a', (-6, 0, 0), p=4); [s.cojin((sg * .36, .95, .66), (.10, .54, .10), '#7c2f2a', p=4) for sg in (-1, 1)]; s.caja((0, .97, .20), (.50, .46, .36), M, .02, WOOD)
    s.g = 'lampara'; s.torno((-.62, .16, .73), [(0, 0), (.085, 0), (.085, .015), (.02, .03), (.012, .06), (.012, .30)], ORO, METAL, 20); s.torno((-.62, .10, 1.00), [(.155, 0), (.14, .05), (.075, .10), (.02, .115)], '#2f8f6a', GLOSS, 26); s.torno((-.62, .10, .995), [(0, .02), (.11, .02), (.14, 0)], '#fff0c8', EMIT, 22, emit=2.4, sub=1); s.g = 'base'
    s.torno((.70, .22, .73), [(0, 0), (.05, 0), (.055, .05), (.03, .07), (.03, .085), (0, .085)], '#1d2a44', GLOSS, 18); s.tubo([(.70, .22, .80), (.74, .26, 1.0), (.80, .27, 1.10)], [.004, .010, .003], '#f3e9d2', PLAIN, 6); s.caja((.52, .26, .76), (.24, .17, .05), '#7c2f2a', .008); s.caja((.51, .25, .80), (.22, .16, .035), '#2f4a6b', .008)
    # biblioteca (izquierda), globo y caja fuerte
    from sets_redondos import libros
    for z in (.95, 1.33, 1.71, 2.09): s.caja((-2.02, -.55, z), (.32, 1.5, .035), M, .008, WOOD)
    for y in (-1.30, .20): s.caja((-2.02, y, 1.52), (.33, .04, 1.18), M, .01, WOOD)
    r = random.Random(4)
    for z in (.97, 1.35, 1.73):
        y = -1.25
        while y < .12: w = r.uniform(.035, .07); h = r.uniform(.22, .31); s.caja((-2.0, y + w / 2, z + h / 2), (.20, w * .94, h), r.choice(('#7c2f2a', '#2f4a6b', '#2f6b5c', '#a8762f', '#5a3a5a')), .006); y += w
    s.cil((-1.45, 1.35, 0), .16, .04, M, WOOD, 20); s.cil((-1.45, 1.35, .04), .03, .62, M, WOOD, 12); s.esf((-1.45, 1.35, .92), .25, '#4f8fae', GLOSS, 30); s.torno((-1.45, 1.35, .91), [(.275, 0), (.285, .012), (.275, .024)], ORO, METAL, 32, sub=1)
    r = np.random.default_rng(5); [s.esf((-1.45 + .235 * math.cos(a) * math.cos(b), 1.35 - .235 * abs(math.sin(a)) * math.cos(b), .92 + .235 * math.sin(b)), (.06, .06, .05), '#c9a766', PLAIN, 12, ruido=.2, semilla=i) for i, (a, b) in enumerate(((.7, .3), (1.5, -.2), (2.2, .4), (1.2, .8), (2.7, -.4)))]
    s.caja((1.85, .70, .42), (.60, .62, .84), '#3f4a52', .03, METAL); s.cil((1.53, .70, .48), .085, .03, ORO, METAL, 22, (0, -90, 0)); s.caja((1.535, .50, .48), (.03, .04, .20), ORO, .01, METAL)
    s.panel((-1.3, -1.7, .006), (2.6, 0, 0), (0, 3.2, 0), '#9c3630', CLOTH); s.panel((-1.15, -1.55, .009), (2.3, 0, 0), (0, 2.9, 0), '#c98a4a', CLOTH); s.panel((-1.05, -1.45, .012), (2.1, 0, 0), (0, 2.7, 0), '#8a3a34', CLOTH)
    s.area('dia', (wx, 2.4, 1.75), (.2, -.4, .5), 1.2, 1.4, 230, '#fff0d8'); s.area('dia', (0, -1.6, 2.65), (0, .2, .6), 2.4, 1.2, 42, '#ffe3bd'); s.cielo('dia', .10, '#ffe9d0')
    s.punto('noche', (-.62, .08, .93), .05, 15, '#ffc98a'); s.area('noche', (-.62, .10, 1.10), (-.62, .10, 2.7), .10, .10, 4, '#ffd9a0'); s.area('noche', (wx, 2.4, 1.75), (.2, -.4, .5), 1.2, 1.4, 34, '#6f8fff'); s.cielo('noche', .025, '#5f78c0'); s.emi = {'dia': .3, 'noche': 1}; return s

def fondo():                                                             # restos en el fondo del mar. Capa «azul» = penumbra; capa «ao» = oclusión (la multiplican los faros)
    s = Set('fondo'); s.D = .12; g = np.random.default_rng(8)
    fz = lambda X, Y: .10 * np.sin(X * .7 + 1) * np.cos(Y * .5) + .05 * np.sin(X * 1.9 + Y * 1.3) + .018 * np.sin(X * 5.1 - Y * 3.7) + .55 * np.exp(-((X + .2) ** 2 / 9 + (Y - 5.6) ** 2 / 5)) + .30 * np.exp(-((X - 1.0) ** 2 / 2.2 + (Y - 1.55) ** 2 / .5)); f0 = lambda x, y: float(fz(np.array(x, float), np.array(y, float)))
    terreno(s, fz, -9, 9, -4.5, 13, .13, lambda X, Y, Z: mezcla('#a08a6c', '#6f6250', np.clip(ruido2(X, Y, 1.6) * 1.2 - .1, 0, 1)))
    # popa enorme al fondo, enterrada y torcida
    from sets_redondos import rot
    s.g = 'popa'; n0 = len(s.parts); f, yq = cuerpo_popa(s, True); r = random.Random(2)
    for i in range(150):                                                 # carámbanos de óxido
        u, q, sg = r.uniform(.64, .985), r.choice((.90, .74, .645, .55, .985)), r.choice((-1, 1)); b, y, z = [float(v) for v in f(u, q)]; h = r.uniform(.12, .55); s.torno((sg * (b + .02), y, z - h), [(0, 0), (.012, h * .3), (.03, h * .8), (.022, h)], r.choice(('#b0623a', '#8a4a2e', '#c07a48', '#6f4030')), PLAIN, 7, (0, sg * r.uniform(-4, 8), 0), sub=1)
    R = rot((9, -7, 0)); Rz = rot((0, 0, 162)); 
    for p in s.parts[n0:]: p['V'] = (p['V'] - np.array([0, 11.5, 0])) @ R.T @ Rz.T + np.array([-.7, 7.4, 1.05]); p['N'] = p['N'] @ R.T @ Rz.T
    # la hélice del número: una pala nos da la cara
    s.g = 'helice'; col = lambda V, k: mezcla('#5f3a24', '#a87440', np.clip(ruido2(V[..., 0] * 5 + k, V[..., 2] * 4, 1.9, k) * 1.3 - .15, 0, 1)); helice(s, (1.0, 1.55, 1.18), 1.35, col, PLAIN, giro=-14, paso=10, grueso=.05); s.g = 'base'
    s.tubo([(1.0, 1.95, 1.18), (1.05, 2.9, 1.15), (1.15, 4.2, 1.0)], [.26, .30, .34], '#7a4c34', PLAIN, 18)
    for i in range(26): x, y, h = r.uniform(.75, 1.4), r.uniform(2.0, 4.0), r.uniform(.12, .4); s.torno((x, y, .95 - h), [(0, 0), (.012, h * .3), (.028, h * .85), (.02, h)], r.choice(('#b0623a', '#8a4a2e', '#c07a48')), PLAIN, 7, sub=1)
    # planchas rotas, platos, botellas, rocas
    for x, y, w, l, a, b_, c in ((-1.9, 1.4, 1.1, .8, 14, -9, 20), (2.9, .9, .9, 1.3, -12, 16, -35), (-3.4, 3.0, 1.5, 1.0, 18, 12, 50), (3.6, 3.4, 1.2, 1.7, -8, -20, 10), (-.8, 2.9, .8, .6, 25, 8, -20)): s.caja((x, y, f0(x, y) + .10), (w, l, .05), '#6b4634', .015, PLAIN, (a, b_, c)); [s.esf((x + dx * w * .4, y + dy * l * .4, f0(x, y) + .15), .03, '#8a5a3c', PLAIN, 8) for dx in (-1, 0, 1) for dy in (-1, 1)]
    for x, y, q, a in ((-.55, .35, .13, 12), (-.30, .52, .12, 35), (-.75, .60, .12, 8), (.10, .18, .13, 20), (-1.35, .15, .12, 50)): s.torno((x, y, f0(x, y) + .02), [(0, .010), (q * .55, .010), (q * .95, .035), (q, .040), (q * .95, .028), (q * .5, 0), (0, 0)], '#e9e2d2', GLOSS, 26, (a, a * .4, 0))
    for x, y, a, c in ((-1.05, .75, 78, '#3f6b4a'), (2.0, .25, 84, '#5a4a2a'), (.45, .55, 80, '#2f5a5a')): s.torno((x, y, f0(x, y) + .055), [(0, 0), (.05, 0), (.052, .20), (.02, .27), (.018, .34), (0, .34)], c, GLOSS, 16, (a, 0, a * 3))
    for i in range(26): x, y, q = r.uniform(-5, 5), r.uniform(-1.6, 5), r.uniform(.05, .22); s.esf((x, y, f0(x, y) + q * .2), (q * 1.3, q, q * .7), '#5f5a52', PLAIN, 14, ruido=.07, semilla=i)
    for i, (x, y) in enumerate(((-2.3, .2), (2.6, 1.9), (-.1, 1.15))): [s.tubo([(x, y, f0(x, y) + .04), (x + .10 * math.cos(a), y + .10 * math.sin(a), f0(x, y) + .035), (x + .19 * math.cos(a), y + .19 * math.sin(a), f0(x, y) + .02)], [.035, .028, .008], '#d9774a', PLAIN, 8) for a in np.arange(5) * 1.2566 + i]
    # submarino: cuerpo naranja, cúpula al frente (three pone el vidrio y a la piloto), propulsores, focos y patines
    s.g = 'sub'; O, G = '#f08a2c', '#f6f2e8'; oy = 0
    P = [(0, 0), (.30, .02), (.56, .16), (.70, .42), (.72, .80), (.66, 1.18), (.46, 1.52), (.20, 1.70), (0, 1.73)]; s.torno((0, .22, .82), P, O, GLOSS, 40, (-90, 0, 0)); s.torno((0, .18, .82), [(.66, 0), (.76, .02), (.78, .09), (.70, .13)], G, GLOSS, 44, (-90, 0, 0)); s.torno((0, .20, .82), [(0, .02), (.62, .02), (.67, 0)], '#2b3038', PLAIN, 36, (90, 0, 0), sub=1)
    s.torno((0, .85, 1.42), [(.30, 0), (.27, .16), (.24, .26), (.10, .30), (0, .30)], O, GLOSS, 28); s.torno((0, .85, 1.70), [(.25, 0), (.27, .02), (.25, .04)], G, GLOSS, 28, sub=1)
    for sg in (-1, 1):
        s.cil((sg * .62, -.15, .06), .055, 1.75, '#3a4048', METAL, 14, (-90, 0, 0)); [s.cil((sg * .60, y, .08), .035, .32, '#3a4048', METAL, 10, (0, -sg * 14, 0)) for y in (.45, 1.25)]
        s.torno((sg * .88, .95, .95), [(.17, 0), (.20, .03), (.20, .27), (.17, .30), (.15, .27), (.15, .03)], G, GLOSS, 26, (-90, 0, 0)); s.caja((sg * .74, 1.10, .95), (.22, .10, .06), G, .02); s.esf((sg * .88, 1.10, .95), (.05, .10, .05), '#3a4048', METAL, 12); [s.caja((sg * .88, 1.10, .95), (.27, .02, .05), '#3a4048', .008, METAL, (0, a, 0)) for a in (20, 110)]
        s.torno((sg * .56, .12, 1.40), [(0, 0), (.09, .02), (.11, .10), (.115, .17), (.10, .175)], '#3a4048', METAL, 22, (90, 0, 0)); s.cil((sg * .56, -.045, 1.40), .095, .012, '#fff3d0', EMIT, 22, (90, 0, 0), emit=5.0)
    s.caja((0, .06, .30), (.60, .34, .10), '#3a4048', .03, METAL); s.cojin((0, .12, .62), (.60, .16, .50), '#3a4048', p=4); s.caja((0, -.22, .52), (.52, .14, .10), '#555d68', .03, METAL, (20, 0, 0)); [s.esf((x, -.29, .575), .018, c, EMIT, 8, emit=2.2) for x, c in ((-.18, '#ff5a4a'), (-.11, '#ffd35a'), (-.04, '#6affa0'), (.05, '#6ad0ff'), (.12, '#ffd35a'), (.19, '#ff5a4a'))]
    s.g = 'base'; s.area('azul', (-3, -2, 9), (0, 2, 0), 8, 8, 230, '#3f7fb8'); s.area('azul', (4, 10, 7), (0, 5, 1), 5, 5, 260, '#2f6f9a'); s.cielo('azul', .07, '#2a5f8a'); s.cielo('ao', 1.0, '#ffffff'); s.emi = {'azul': .15, 'ao': 0}; s.despl = {'sub': (0, -8, 3)}; return s

SETS = dict(barco=barco, popa=popa, astillero=astillero, embarque=embarque, despacho=despacho, fondo=fondo)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')): SETS[n]().hornear(spp)
