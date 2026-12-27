"""Escenarios 3D del estilo «cabezas redondas» (estilo definitivo de Diego, 26-dic).
Arma cada escenario con piezas redondeadas (numpy) y Blender (Cycles) calcula la luz real (rebotes, sombras suaves) en cada vértice.
Uso: python3 engine/blender/sets_redondos.py <set|todos> [muestras]     → remo/public/sets3d/<set>.bin + .json
El motor (remo/src/redondos/) los dibuja a 1080x1920 con esa luz ya horneada y pone los personajes encima.
Coordenadas aquí: x derecha, y hacia el fondo, z arriba (metros). En three: (x, z, -y).
"""
import sys, os, json, math, random
import numpy as np
OUT = os.path.join(os.path.dirname(__file__), "../../remo/public/sets3d"); os.makedirs(OUT, exist_ok=True)
PLAIN, WOOD, TILE, CLOTH, WALL, EMIT, GLOSS, LEAF, METAL, BRICK = range(10)

def lin(h):
    if isinstance(h, str):
        h = h.lstrip('#'); c = np.array([int(h[i:i+2], 16) / 255 for i in (0, 2, 4)])
    else: c = np.array(h, float)
    return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)

def rot(e):
    a, b, c = [math.radians(v) for v in e]
    X = np.array([[1,0,0],[0,math.cos(a),-math.sin(a)],[0,math.sin(a),math.cos(a)]])
    Y = np.array([[math.cos(b),0,math.sin(b)],[0,1,0],[-math.sin(b),0,math.cos(b)]])
    Z = np.array([[math.cos(c),-math.sin(c),0],[math.sin(c),math.cos(c),0],[0,0,1]])
    return Z @ Y @ X

class Set:
    def __init__(s, name): s.name = name; s.parts = []; s.lights = {}; s.g = 'base'; s.D = .07
    def add(s, V, N, UV, Q, color, mat, emit=0.0):
        col = np.broadcast_to(lin(color), (len(V), 3)) if not (isinstance(color, np.ndarray) and color.ndim == 2) else color
        s.parts.append(dict(g=s.g, V=np.asarray(V, float), N=np.asarray(N, float), UV=np.asarray(UV, float), F=np.asarray(Q, int), C=col.copy(), M=np.full(len(V), mat), E=np.full(len(V), emit)))
    # caja redondeada
    def caja(s, c, size, color, r=.02, mat=PLAIN, e=(0, 0, 0), emit=0, d=None):
        h = np.array(size, float) / 2; r = min(r, h.min() * .999); d = d or s.D; R = rot(e); c = np.array(c, float)
        def ax(H):
            k = [0, .3, .65, 1] if r > .012 else [0, .5, 1]
            a = [-H + r * (1 - math.cos(q * math.pi / 2)) * 1.0 for q in k]; b = [-v for v in a[::-1]]
            n = max(1, int(math.ceil((b[0] - a[-1]) / d))); return np.array(a + list(np.linspace(a[-1], b[0], n + 1)[1:-1]) + b)
        for i in range(3):
            j, k = (i + 1) % 3, (i + 2) % 3; U, W = ax(h[j]), ax(h[k])
            for sg in (-1, 1):
                uu, ww = np.meshgrid(U, W, indexing='ij'); P = np.zeros(uu.shape + (3,)); P[..., i] = sg * h[i]; P[..., j] = uu; P[..., k] = ww
                q = np.clip(P, -(h - r), h - r); n = P - q; n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-12; V = q + r * n
                nu, nw = uu.shape; idx = np.arange(nu * nw).reshape(nu, nw)
                f = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1).reshape(-1, 4)
                if sg < 0: f = f[:, ::-1]
                uv = np.stack([uu, ww], -1).reshape(-1, 2)
                if h[k] > h[j]: uv = uv[:, ::-1]
                s.add(V.reshape(-1, 3) @ R.T + c, n.reshape(-1, 3) @ R.T, uv + np.array([c[0] * 1.7 + c[2], c[1] + c[2] * 2.3]) * (mat == WOOD), f, color, mat, emit)
    # sólido de revolución: perfil [(radio, z)…] de abajo hacia arriba
    def torno(s, c, prof, color, mat=PLAIN, seg=28, e=(0, 0, 0), emit=0, sub=3):
        p = np.array(prof, float); t = np.linspace(0, len(p) - 1, (len(p) - 1) * sub + 1)
        pr = np.stack([np.interp(t, range(len(p)), p[:, 0]), np.interp(t, range(len(p)), p[:, 1])], 1)
        if sub > 1:                                       # suaviza el perfil (Catmull-Rom)
            q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); i = np.minimum(t.astype(int), len(p) - 2); u = (t - i)[:, None]
            a, b, cc, dd = q[i], q[i + 1], q[i + 2], q[i + 3]
            pr = .5 * (2 * b + (cc - a) * u + (2 * a - 5 * b + 4 * cc - dd) * u * u + (3 * b - a - 3 * cc + dd) * u ** 3); pr[:, 0] = np.maximum(pr[:, 0], 0)
        th = np.linspace(0, 2 * math.pi, seg + 1); dr = np.gradient(pr, axis=0); nn = np.stack([dr[:, 1], -dr[:, 0]], 1); nn /= np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9
        V = np.stack([pr[:, 0:1] * np.cos(th), pr[:, 0:1] * np.sin(th), np.repeat(pr[:, 1:2], seg + 1, 1)], -1); N = np.stack([nn[:, 0:1] * np.cos(th), nn[:, 0:1] * np.sin(th), np.repeat(nn[:, 1:2], seg + 1, 1)], -1)
        n, m = V.shape[:2]; idx = np.arange(n * m).reshape(n, m); f = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4)
        uv = np.stack([np.broadcast_to(th / 6.28, (n, m)), V[..., 2]], -1).reshape(-1, 2); R = rot(e)
        s.add(V.reshape(-1, 3) @ R.T + np.array(c, float), N.reshape(-1, 3) @ R.T, uv, f, color, mat, emit)
    def cil(s, c, r, h, color, mat=PLAIN, seg=24, e=(0, 0, 0), b=.01, emit=0):
        n = max(1, int(h / .09)); zs = [(r, z) for z in np.linspace(b, h - b, n + 1)]
        s.torno(c, [(0, 0), (r * .5, 0), (r - b, 0), (r - b * .3, b * .3)] + zs + [(r - b * .3, h - b * .3), (r - b, h), (r * .5, h), (0, h)], color, mat, seg, e, emit, sub=1)
    def esf(s, c, rad, color, mat=PLAIN, seg=24, e=(0, 0, 0), emit=0, ruido=0, semilla=0):
        rad = np.broadcast_to(np.array(rad, float), (3,)); n = seg // 2 + 1; a = np.linspace(0, math.pi, n); th = np.linspace(0, 2 * math.pi, seg + 1)
        D = np.stack([np.sin(a)[:, None] * np.cos(th), np.sin(a)[:, None] * np.sin(th), np.repeat(-np.cos(a)[:, None], seg + 1, 1)], -1); k = 1.0
        if ruido:
            g = np.random.default_rng(semilla); k = 1 + ruido * sum(np.sin(D @ (g.normal(size=3) * 5) + g.uniform(0, 6)) for _ in range(5))[..., None] / 2.5
        V = D * rad * k; N = D / rad; N /= np.linalg.norm(N, axis=-1, keepdims=True); m = seg + 1; idx = np.arange(n * m).reshape(n, m)
        f = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4); R = rot(e)
        s.add(V.reshape(-1, 3) @ R.T + np.array(c, float), N.reshape(-1, 3) @ R.T, np.stack(np.broadcast_arrays(th / 6.28, a[:, None] / 3), -1).reshape(-1, 2), f, color, mat, emit)
    def cojin(s, c, size, color, e=(0, 0, 0), p=3.2, mat=CLOTH, n=14):   # superelipsoide: cojines, sofás, colchones
        a = np.linspace(-math.pi / 2, math.pi / 2, n); th = np.linspace(-math.pi, math.pi, 2 * n + 1); q = 2 / p
        sp = lambda f, x: np.sign(f(x)) * np.abs(f(x)) ** q
        D = np.stack([sp(np.cos, a)[:, None] * sp(np.cos, th), sp(np.cos, a)[:, None] * sp(np.sin, th), np.repeat(sp(np.sin, a)[:, None], 2 * n + 1, 1)], -1); h = np.array(size, float) / 2
        q2 = 2 - q; sn = lambda f, x: np.sign(f(x)) * np.abs(f(x)) ** q2
        N = np.stack([sn(np.cos, a)[:, None] * sn(np.cos, th), sn(np.cos, a)[:, None] * sn(np.sin, th), np.repeat(sn(np.sin, a)[:, None], 2 * n + 1, 1)], -1) / h; N /= np.linalg.norm(N, axis=-1, keepdims=True) + 1e-9
        m = 2 * n + 1; idx = np.arange(n * m).reshape(n, m); f = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4); R = rot(e); V = D * h
        s.add(V.reshape(-1, 3) @ R.T + np.array(c, float), N.reshape(-1, 3) @ R.T, V.reshape(-1, 3)[:, [0, 2]], f, color, mat)
    def tubo(s, pts, r, color, mat=PLAIN, seg=10, emit=0):
        P = np.array(pts, float); r = np.broadcast_to(np.array(r, float), (len(P),)); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); up = np.array([.31, .2, .93]); V = []; N = []; th = np.linspace(0, 2 * math.pi, seg + 1)
        for p, t, rr in zip(P, T, r):
            a = np.cross(up, t); a /= np.linalg.norm(a) + 1e-9; b = np.cross(t, a); n = np.cos(th)[:, None] * a + np.sin(th)[:, None] * b; V.append(p + rr * n); N.append(n)
        V = np.array(V); n, m = V.shape[:2]; idx = np.arange(n * m).reshape(n, m); f = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4)
        s.add(V.reshape(-1, 3), np.array(N).reshape(-1, 3), np.stack(np.broadcast_arrays(th / 6.28, np.arange(n)[:, None] * .1), -1).reshape(-1, 2), f, color, mat, emit)
    def panel(s, o, u, v, color, mat=WALL, emit=0, d=None):              # rectángulo: esquina o, lados u y v (normal = u × v)
        o, u, v = [np.array(x, float) for x in (o, u, v)]; lu, lv = np.linalg.norm(u), np.linalg.norm(v); d = d or s.D
        a = np.linspace(0, 1, max(1, int(math.ceil(lu / d))) + 1); b = np.linspace(0, 1, max(1, int(math.ceil(lv / d))) + 1); A, B = np.meshgrid(a, b, indexing='ij')
        V = o + A[..., None] * u + B[..., None] * v; n = np.cross(u, v); n /= np.linalg.norm(n); na, nb = A.shape; idx = np.arange(na * nb).reshape(na, nb)
        f = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1).reshape(-1, 4)
        base = np.stack([V[..., 0] * abs(n[2]) + (V[..., 0] * abs(n[1]) + V[..., 1] * abs(n[0])), V[..., 2] * (1 - abs(n[2])) + V[..., 1] * abs(n[2])], -1)
        s.add(V.reshape(-1, 3), np.broadcast_to(n, V.shape).reshape(-1, 3), base.reshape(-1, 2), f, color, mat, emit)
    def pared(s, o, u, H, color, huecos=(), mat=WALL):                   # pared con huecos [(a0, a1, z0, z1)] en metros a lo largo de u
        o, u = np.array(o, float), np.array(u, float); L = np.linalg.norm(u); t = u / L; xs = sorted({0, L, *[h[0] for h in huecos], *[h[1] for h in huecos]})
        for a, b in zip(xs[:-1], xs[1:]):
            hs = sorted((h[2], h[3]) for h in huecos if h[0] < (a + b) / 2 < h[1]); z = 0
            for z0, z1 in hs + [(H, H)]:
                if z0 > z + 1e-6: s.panel(o + t * a + [0, 0, z], t * (b - a), (0, 0, z0 - z), color, mat)
                z = z1
    def hoja(s, base, dir, largo, ancho, color, caida=.5):
        b = np.array(base, float); d = np.array(dir, float); d /= np.linalg.norm(d); side = np.cross(d, [0, 0, 1.0]); side /= np.linalg.norm(side) + 1e-9; V = []; n = 7
        for i in range(n):
            t = i / (n - 1); w = ancho * math.sin(math.pi * min(1, t * .92 + .06)) ** .8; c = b + d * largo * t + np.array([0, 0, -caida * largo * t * t])
            for k in (-1, 0, 1): V.append(c + side * w * k + np.array([0, 0, .25 * w * abs(k)]))
        V = np.array(V); f = []
        for i in range(n - 1):
            for k in (0, 1): f.append([i * 3 + k, i * 3 + k + 1, i * 3 + k + 4, i * 3 + k + 3])
        nn = np.cross(d, side); nn = nn if nn[2] > 0 else -nn
        s.add(V, np.broadcast_to(nn, V.shape), V[:, :2], f, color, LEAF)
    def planta(s, c, h=.6, color='#3f8f52', maceta='#d9764a', n=13, sem=1):
        g = random.Random(sem); c = np.array(c, float); s.torno(c, [(0, 0), (.09, 0), (.12, .02), (.15, .16), (.165, .2), (.15, .21), (.14, .19), (0, .19)], maceta, sub=2)
        for i in range(n):
            a = i * 2.4 + g.uniform(-.3, .3); el = g.uniform(.5, 1.5); s.hoja(c + [0, 0, .19], (math.cos(a), math.sin(a), el * 1.4), h * g.uniform(.7, 1.1), .06 + .03 * g.random(), color, .55)
    def marco(s, c, w, h, color, eje='y', fondo='#d8d2c4', g=.03):       # marco vacío (la foto la pone three)
        c = np.array(c, float)
        if eje == 'y':
            for dx, dz, sx, sz in ((0, h / 2, w + g, g), (0, -h / 2, w + g, g), (-w / 2, 0, g, h + g), (w / 2, 0, g, h + g)): s.caja(c + [dx, 0, dz], (sx, .03, sz), color, .008, WOOD)
            s.caja(c + [0, .006, 0], (w, .01, h), fondo, .002)
        else:
            for dy, dz, sy, sz in ((0, h / 2, w + g, g), (0, -h / 2, w + g, g), (-w / 2, 0, g, h + g), (w / 2, 0, g, h + g)): s.caja(c + [0, dy, dz], (.03, sy, sz), color, .008, WOOD)
            s.caja(c, (.01, w, h), fondo, .002)
    # luces por capa
    def area(s, capa, pos, hacia, w, h, energia, color): s.lights.setdefault(capa, []).append(('A', pos, hacia, w, h, energia, color))
    def punto(s, capa, pos, r, energia, color): s.lights.setdefault(capa, []).append(('P', pos, None, r, 0, energia, color))
    def sol(s, capa, desde, energia, color, ang=3): s.lights.setdefault(capa, []).append(('S', desde, (0, 0, 0), ang, 0, energia, color))
    def cielo(s, capa, energia, color): s.lights.setdefault(capa, []).append(('W', None, None, 0, 0, energia, color))

    def hornear(s, spp=96):
        import bpy
        from mathutils import Vector
        P = s.parts; off = 0; F = []
        for p in P: F += [[int(v) + off for v in q] for q in p['F']]; off += len(p['V'])
        V = np.vstack([p['V'] for p in P]); N = np.vstack([p['N'] for p in P]); C = np.vstack([p['C'] for p in P]); M = np.concatenate([p['M'] for p in P]); E = np.concatenate([p['E'] for p in P]); UV = np.vstack([p['UV'] for p in P])
        V0 = V.copy()                                     # s.despl = {grupo: (dx, dy, dz)}: hornea ese grupo apartado (para grupos que comparten el origen) y lo exporta en su sitio
        if getattr(s, 'despl', None): V = V + np.concatenate([np.broadcast_to(np.array(s.despl.get(p['g'], (0, 0, 0)), float), p['V'].shape) for p in P])
        nv = len(V); FA = np.array(F); print(s.name, 'vértices', nv, 'caras', len(F), flush=True)
        # punto de muestra: un poco hacia el centro de sus caras vecinas y separado de la superficie (evita esquinas negras)
        cen = V[FA].mean(1); acc = np.zeros((nv, 3)); cnt = np.zeros(nv)
        for k in range(4): np.add.at(acc, FA[:, k], cen); np.add.at(cnt, FA[:, k], 1)
        cen = np.where(cnt[:, None] > 0, acc / np.maximum(cnt, 1)[:, None], V); dt = cen - V; dt -= N * (dt * N).sum(1, keepdims=True); S = V + dt * .30 + N * np.concatenate([np.full(len(p['V']), p.get('sep', .005)) for p in P])[:, None]
        bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
        me = bpy.data.meshes.new('set'); me.from_pydata(V.tolist(), [], F); at = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', np.hstack([C, np.ones((nv, 1))]).ravel().astype('f'))
        ae = me.attributes.new('Emi', 'FLOAT', 'POINT'); ae.data.foreach_set('value', E.astype('f')); ob = bpy.data.objects.new('set', me); sc.collection.objects.link(ob)
        m = bpy.data.materials.new('m'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); d = nt.nodes.new('ShaderNodeBsdfDiffuse'); a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'
        nt.links.new(a.outputs[0], d.inputs[0]); em = nt.nodes.new('ShaderNodeEmission'); ad = nt.nodes.new('ShaderNodeAddShader'); at2 = nt.nodes.new('ShaderNodeAttribute'); at2.attribute_name = 'Emi'; emi_gain = nt.nodes.new('ShaderNodeMath'); emi_gain.operation = 'MULTIPLY'
        nt.links.new(at2.outputs['Fac'], emi_gain.inputs[0]); nt.links.new(a.outputs[0], em.inputs[0]); nt.links.new(emi_gain.outputs[0], em.inputs[1]); nt.links.new(d.outputs[0], ad.inputs[0]); nt.links.new(em.outputs[0], ad.inputs[1]); nt.links.new(ad.outputs[0], o.inputs[0]); me.materials.append(m)
        # malla de muestras: un triangulito por vértice
        t1 = np.cross(N, [.13, .77, .62]); t1 /= np.linalg.norm(t1, axis=1, keepdims=True) + 1e-9; t2 = np.cross(N, t1); z = .0006
        T = np.stack([S + t1 * z, S - t1 * z * .5 + t2 * z * .87, S - t1 * z * .5 - t2 * z * .87], 1).reshape(-1, 3); mp = bpy.data.meshes.new('pts'); mp.from_pydata(T.tolist(), [], np.arange(nv * 3).reshape(-1, 3).tolist())
        ca = mp.color_attributes.new('Bake', 'FLOAT_COLOR', 'CORNER'); mp.color_attributes.active_color = ca; pt = bpy.data.objects.new('pts', mp); sc.collection.objects.link(pt)
        mw = bpy.data.materials.new('w'); mw.use_nodes = True; w = mw.node_tree; w.nodes.clear(); oo = w.nodes.new('ShaderNodeOutputMaterial'); dd = w.nodes.new('ShaderNodeBsdfDiffuse'); dd.inputs[0].default_value = (1, 1, 1, 1); w.links.new(dd.outputs[0], oo.inputs[0]); mp.materials.append(mw)
        for at_ in ('visible_diffuse', 'visible_glossy', 'visible_transmission', 'visible_shadow'): setattr(pt, at_, False)
        sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = max(8, spp // 3); cy.max_bounces = 5; cy.diffuse_bounces = 5; cy.use_denoising = False; cy.use_adaptive_sampling = False; cy.sample_clamp_indirect = 6
        rb = sc.render.bake; rb.use_pass_direct = rb.use_pass_indirect = True; rb.use_pass_color = False; rb.target = 'VERTEX_COLORS'; rb.use_clear = True; rb.margin = 0
        bpy.context.view_layer.objects.active = pt; pt.select_set(True); ob.select_set(False)
        wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; bg = wd.node_tree.nodes.get('Background') or wd.node_tree.nodes.new('ShaderNodeBackground'); capas = {}
        # vecinos para suavizar el ruido (solo dentro de la misma pieza)
        ed = np.vstack([FA[:, [0, 1]], FA[:, [1, 2]], FA[:, [2, 3]], FA[:, [3, 0]]]); ed = ed[ed[:, 0] != ed[:, 1]]
        for capa, ls in s.lights.items():
            obs = []; bg.inputs[1].default_value = 0; gain = 1.0 if not capa.startswith('sin_') else 0
            emi_gain.inputs[1].default_value = s.emi.get(capa, 1.0) if hasattr(s, 'emi') else 1.0
            for tp, pos, to, a_, b_, en, col in ls:
                if tp == 'W': bg.inputs[0].default_value = (*lin(col), 1); bg.inputs[1].default_value = en; continue
                L = bpy.data.lights.new('l', {'A': 'AREA', 'P': 'POINT', 'S': 'SUN'}[tp]); L.color = lin(col); L.energy = en
                if tp == 'A': L.shape = 'RECTANGLE'; L.size = a_; L.size_y = b_
                elif tp == 'P': L.shadow_soft_size = a_
                else: L.angle = math.radians(a_)
                ol = bpy.data.objects.new('l', L); sc.collection.objects.link(ol); ol.location = pos
                if to is not None: ol.rotation_euler = (Vector(to) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
                obs.append(ol)
            bpy.ops.object.bake(type='DIFFUSE'); buf = np.zeros(nv * 3 * 4, 'f'); ca.data.foreach_get('color', buf); I = buf.reshape(nv, 3, 4)[..., :3].mean(1).astype(float)
            for it in range(6):
                acc = I * 2.0; cnt = np.full(nv, 2.0); w_ = np.exp(-np.abs(I[ed[:, 0]].mean(1) - I[ed[:, 1]].mean(1)) / (.45 * (I[ed].mean((1, 2)) + 1e-3)))
                for q, r_ in ((0, 1), (1, 0)): np.add.at(acc, ed[:, q], I[ed[:, r_]] * w_[:, None]); np.add.at(cnt, ed[:, q], w_)
                I = acc / cnt[:, None]
            capas[capa] = I
            print(s.name, capa, 'media', I.mean(0).round(3), 'p99', np.percentile(I, 99).round(2), flush=True)
            for ol in obs: bpy.data.objects.remove(ol)
        # exportar por grupos
        tri = np.vstack([FA[:, [0, 1, 2]], FA[:, [0, 2, 3]]]); gv = np.concatenate([np.full(len(p['V']), i) for i, p in enumerate(P)]); names = list(dict.fromkeys(p['g'] for p in P)); gid = np.array([names.index(p['g']) for p in P])[gv]
        blob = bytearray(); info = {'grupos': [], 'capas': list(capas)}
        def put(a): o_ = len(blob); blob.extend(a.tobytes()); blob.extend(b'\0' * (-len(blob) % 4)); return [o_, int(a.size)]
        for gi, g in enumerate(names):
            sel = np.where(gid == gi)[0]; mp_ = np.full(nv, -1); mp_[sel] = np.arange(len(sel)); t3 = tri[gid[tri[:, 0]] == gi]; t3 = mp_[t3]; t3 = t3[(t3[:, 0] != t3[:, 1]) & (t3[:, 1] != t3[:, 2]) & (t3[:, 0] != t3[:, 2])]
            v, n = V0[sel], N[sel]; ent = {'n': g, 'pos': put(np.stack([v[:, 0], v[:, 2], -v[:, 1]], 1).astype('<f4')), 'nor': put(np.stack([n[:, 0], n[:, 2], -n[:, 1]], 1).astype('<f4')),
                   'uv': put(np.stack([UV[sel, 0], UV[sel, 1]], 1).astype('<f4')), 'col': put(np.clip(C[sel], 0, 1).astype('<f4')), 'mat': put(np.stack([M[sel], E[sel]], 1).astype('<f4')), 'idx': put(t3.astype('<u4')), 'luz': {}}
            for k, I in capas.items(): ent['luz'][k] = put(I[sel].astype('<f4'))
            info['grupos'].append(ent)
        open(f'{OUT}/{s.name}.bin', 'wb').write(blob); json.dump(info, open(f'{OUT}/{s.name}.json', 'w')); print(s.name, 'listo', round(len(blob) / 1e6, 1), 'MB', flush=True)

# ───────────────────────────── escenarios de «El botón del olvido» ─────────────────────────────
def libros(s, x0, x1, y, z, sem):
    g = random.Random(sem); x = x0; cols = ['#c8553d', '#e8b04b', '#2f6f8f', '#7a9e7e', '#efe3c8', '#8a4f7d', '#d98c5f', '#39506b']
    while x < x1:
        w = g.uniform(.022, .05); h = g.uniform(.17, .25); s.caja((x + w / 2, y, z + h / 2), (w * .94, .15, h), g.choice(cols), .006, e=(0, g.choice([0, 0, 0, 5]), 0), d=.2); x += w
        if g.random() < .08: x += .07

def depto():
    s = Set('depto'); W = '#d3a08b'
    s.pared((-2.4, 2.2, 0), (4.8, 0, 0), 2.7, W, [(2.95, 4.35, .85, 2.2)]); s.pared((-2.4, -2.6, 0), (0, 4.8, 0), 2.7, W, [(2.45, 3.3, 0, 1.95)]); s.pared((2.4, 2.2, 0), (0, -4.8, 0), 2.7, W); s.pared((2.4, -2.6, 0), (-4.8, 0, 0), 2.7, W)
    s.panel((-2.4, -2.6, 0), (4.8, 0, 0), (0, 4.8, 0), '#a8693f', WOOD); s.panel((-2.4, 2.2, 2.7), (4.8, 0, 0), (0, -4.8, 0), '#efe6d6', PLAIN, d=.15)
    for y, x0, x1 in ((2.18, -2.4, 2.4),): s.caja(((x0 + x1) / 2, y, .06), (x1 - x0, .03, .12), '#f1e8d8', .01)
    s.caja((2.385, -.2, .06), (.03, 4.8, .12), '#f1e8d8', .01); s.caja((-2.385, -1.38, .06), (.03, 2.4, .12), '#f1e8d8', .01); s.caja((-2.385, 1.5, .06), (.03, 1.4, .12), '#f1e8d8', .01)
    # ventana
    for x in (.55, 1.25, 1.95): s.caja((x, 2.2, 1.525), (.05, .1, 1.4), '#f3ead9', .012)
    for z in (.85, 1.6, 2.2): s.caja((1.25, 2.2, z), (1.45, .1, .05), '#f3ead9', .012)
    s.caja((1.25, 2.12, .83), (1.6, .2, .04), '#f3ead9', .012); s.tubo([(.25, 2.1, 2.36), (1.25, 2.1, 2.37), (2.25, 2.1, 2.36)], .014, '#c99a4b', METAL)
    for x0, sg in ((.32, 1), (1.86, 1)):                                                                                              # cortinas onduladas
        for i in range(6): s.torno((x0 + i * .058, 2.07 + .018 * (i % 2), .12), [(.036, 0), (.03, .6), (.03, 1.6), (.022, 2.24)], '#2f8f86', CLOTH, 10, sub=4)
    # sofá mostaza
    sx, sy = -.55, 1.55
    s.cojin((sx, sy, .22), (1.75, .75, .34), '#d8902f'); s.cojin((sx, sy + .3, .56), (1.75, .28, .72), '#d8902f')
    for x in (-.85, .85): s.cojin((sx + x, sy - .02, .38), (.26, .78, .52), '#d8902f')
    for x in (-.37, .37): s.cojin((sx + x, sy - .06, .43), (.72, .62, .2), '#e6a141')
    s.cojin((sx - .5, sy - .02, .66), (.36, .16, .36), '#2d5f7c', (14, 8, 6)); s.cojin((sx + .48, sy, .66), (.36, .16, .36), '#ea6a50', (14, -10, -5))
    for x in (-.78, .78):
        for y in (-.28, .28): s.cil((sx + x, sy + y, 0), .025, .08, '#5b3622', WOOD, 10)
    # cuadros encima del sofá y el hueco pálido donde faltaba una foto (pista)
    s.marco((-1.05, 2.18, 1.62), .42, .54, '#f0dfba'); s.marco((.02, 2.18, 1.7), .3, .38, '#f0dfba'); s.caja((-.52, 2.196, 1.62), (.36, .004, .46), '#e4bba9', .001); s.cil((-.52, 2.2, 1.9), .008, .03, '#777777', METAL, 8, (90, 0, 0))
    # biblioteca
    bx, by = -1.86, 1.98; s.caja((bx, by + .16, 1.0), (.9, .03, 2.0), '#6b4029', .008, WOOD)
    for x in (-.44, .44): s.caja((bx + x, by, 1.0), (.04, .34, 2.0), '#8a5636', .012, WOOD)
    for z in (.05, .42, .8, 1.18, 1.56, 1.98): s.caja((bx, by, z), (.9, .34, .035), '#8a5636', .01, WOOD)
    libros(s, bx - .4, bx + .1, by, .44, 1); libros(s, bx - .15, bx + .4, by, .82, 2); libros(s, bx - .4, bx + .35, by, 1.2, 3); libros(s, bx - .1, bx + .25, by, .07, 5)
    s.torno((bx - .28, by, .82), [(0, 0), (.05, 0), (.075, .06), (.06, .14), (.03, .18), (.04, .22)], '#ea6a50', GLOSS); s.planta((bx + .22, by, 1.575), .34, '#4b9a5b', '#efe3c8', 11, 4); s.esf((bx - .25, by, 1.66), .085, '#e8b04b', GLOSS); s.esf((bx + .28, by, .52), .09, '#2d5f7c', GLOSS)
    # lámpara de pie
    s.torno((.62, 1.92, 0), [(0, 0), (.15, 0), (.15, .02), (.03, .035), (.014, .06), (.014, .7), (.014, 1.4), (.014, 1.5)], '#c99a4b', METAL, sub=2); s.torno((.62, 1.92, 1.42), [(.2, 0), (.17, .14), (.13, .28)], '#ffdcae', EMIT, emit=1.6)
    # perchero junto a la puerta: DOS abrigos (pista)
    s.caja((-2.36, 1.22, 1.62), (.04, .55, .08), '#8a5636', .012, WOOD)
    for y, c in ((1.08, '#33567a'), (1.38, '#d9605a')):
        s.cil((-2.36, y, 1.62), .012, .1, '#c99a4b', METAL, 8, (0, 90, 0)); s.torno((-2.27, y, .82), [(.0, 0), (.1, .0), (.125, .05), (.12, .4), (.1, .68), (.045, .8), (.0, .82)], c, CLOTH, 18)
    # puerta de entrada (hoja aparte) y marco
    for y in (-.17, .72): s.caja((-2.4, y, .98), (.12, .07, 1.98), '#f1e8d8', .012)
    s.caja((-2.4, .275, 1.99), (.12, .96, .08), '#f1e8d8', .012); s.g = 'puerta'; s.caja((-2.42, .275, .97), (.05, .84, 1.93), '#2f7f86', .012, WOOD)
    for z in (.5, 1.38): s.caja((-2.392, .275, z), (.02, .56, .62), '#3a929a', .012, WOOD)
    s.esf((-2.36, .6, .95), .035, '#e9c46a', METAL); s.g = 'base'
    # consola a la derecha, tocadiscos y planta grande
    s.caja((2.14, .75, .36), (.42, 1.1, .5), '#8a5636', .02, WOOD); s.caja((1.925, .5, .36), (.02, .5, .42), '#a06a45', .01, WOOD); s.caja((1.925, 1.02, .36), (.02, .5, .42), '#a06a45', .01, WOOD)
    for y in (.3, 1.2): s.cil((2.0, y, 0), .02, .12, '#5b3622', WOOD, 10); s.cil((2.28, y, 0), .02, .12, '#5b3622', WOOD, 10)
    s.caja((2.14, .95, .66), (.34, .4, .09), '#efe3c8', .015); s.cil((2.14, .97, .705), .14, .008, '#22222a', GLOSS, 28); s.cil((2.14, .97, .713), .045, .004, '#ea6a50', PLAIN, 18)
    s.torno((2.12, .46, .61), [(.0, 0), (.07, 0), (.05, .1), (.02, .16)], '#ea6a50', GLOSS); s.torno((2.12, .46, .78), [(.12, 0), (.1, .1), (.07, .19)], '#ffd9a0', EMIT, emit=1.4)
    s.planta((2.02, -.35, 0), .95, '#3f8f52', '#e8dcc4', 17, 9); s.planta((-2.05, -.6, 0), .7, '#5aa05e', '#d9764a', 13, 12)
    # alfombra y mesa
    s.cil((0, .15, .0), 1.35, .016, '#e7d3ad', CLOTH, 56, b=.006); s.cil((0, .15, .012), 1.12, .01, '#2f7f86', CLOTH, 56, b=.004); s.cil((0, .15, .018), .98, .008, '#e7d3ad', CLOTH, 56, b=.004)
    s.g = 'mesa'; s.cil((0, -.15, .56), .56, .055, '#b9784a', WOOD, 56, b=.02); s.cil((0, -.15, .06), .05, .5, '#8a5636', WOOD, 20); s.torno((0, -.15, 0.015), [(0, 0), (.28, 0), (.28, .03), (.08, .06), (.05, .12)], '#8a5636', WOOD, sub=2)
    for x, c in ((.33, '#2d5f7c'), (.43, '#ea6a50')):                                                                                  # DOS tazas (pista)
        y = -.02 if x < .4 else -.17; s.torno((x, y, .615), [(0, 0), (.035, 0), (.04, .01), (.043, .085), (.039, .088), (.036, .02), (0, .015)], c, GLOSS, sub=2); s.tubo([(x + .04, y, .68), (x + .066, y, .675), (x + .068, y, .65), (x + .04, y, .635)], .007, c, GLOSS, 8)
    s.g = 'base'
    s.area('noche', (1.25, 2.6, 1.7), (.4, -.4, .4), 1.4, 1.4, 34, '#6f9dff'); s.punto('noche', (.62, 1.92, 1.52), .1, 30, '#ffcf9e'); s.punto('noche', (2.12, .46, .86), .07, 14, '#ffcb98'); s.area('noche', (0, -.1, 2.6), (0, -.1, 0), .9, .9, 26, '#ffdfbd'); s.cielo('noche', .03, '#5570aa')
    s.sol('dia', (3.6, 7.5, 5.4), 7, '#ffe2b4', 2); s.area('dia', (1.25, 2.7, 1.8), (.2, -.5, .5), 1.5, 1.5, 150, '#cfe4ff'); s.area('dia', (0, -.4, 2.62), (0, -.4, 0), 2.2, 2.2, 42, '#fff0dc'); s.cielo('dia', .12, '#bcd6ff')
    s.emi = {'dia': .15}
    return s

def bano():
    s = Set('bano'); T = '#8fc7b8'; s.D = .055
    s.panel((-1.2, -1.3, 0), (2.4, 0, 0), (0, 2.7, 0), '#e9e2d3', TILE); s.panel((-1.2, 1.4, 2.5), (2.4, 0, 0), (0, -2.7, 0), '#f3ede0', PLAIN, d=.15)
    s.pared((-1.2, 1.4, 0), (2.4, 0, 0), 2.5, T, [(1.25, 2.05, 0, 1.95)], TILE); s.pared((-1.2, -1.3, 0), (0, 2.7, 0), 2.5, T, mat=TILE); s.pared((1.2, 1.4, 0), (0, -2.7, 0), 2.5, T, mat=TILE); s.pared((1.2, -1.3, 0), (-2.4, 0, 0), 2.5, '#e9e2d3', mat=TILE)
    for x in (.02, .88): s.caja((x, 1.4, .98), (.07, .1, 1.98), '#f6efe2', .012)
    s.caja((.45, 1.4, 1.98), (.93, .1, .07), '#f6efe2', .012); s.g = 'puerta'; s.caja((.78, 1.75, .97), (.05, .78, 1.93), '#e8dcc6', .012, WOOD, (0, 0, 14)); s.g = 'base'
    s.panel((-.4, 2.9, 0), (2.2, 0, 0), (0, 0, 2.5), '#c98a55', WALL); s.panel((-.4, 1.45, 0), (2.2, 0, 0), (0, 1.5, 0), '#8a5636', WOOD)                       # pasillito
    # cortina de ducha
    s.tubo([(-1.2, .55, 2.05), (-.6, .55, 2.05), (-.12, .55, 2.05)], .013, '#d9d9d9', METAL)
    for i in range(12): s.torno((-1.15 + i * .088, .55 + .025 * (i % 2), .25), [(.056, 0), (.05, .5), (.048, 1.3), (.034, 1.78)], '#f08a6b' if i % 2 else '#f59f80', CLOTH, 12, sub=4)
    s.caja((-.72, 1.0, .25), (.95, .75, .5), '#f7f2e8', .06, GLOSS)
    # repisa, plantas y DOS toallas (pista)
    s.caja((1.1, .75, 1.55), (.18, .62, .03), '#b9784a', .01, WOOD); s.planta((1.09, .92, 1.565), .28, '#4b9a5b', '#f7f2e8', 11, 3); s.torno((1.09, .62, 1.565), [(0, 0), (.04, 0), (.045, .02), (.045, .1), (.02, .13), (.02, .16)], '#ea6a50', GLOSS)
    s.tubo([(1.12, .4, 1.22), (1.12, .72, 1.22), (1.12, 1.08, 1.22)], .012, '#d9d9d9', METAL)
    for y, c in ((.56, '#33567a'), (.9, '#f2836b')): s.cojin((1.1, y, .98), (.07, .27, .52), c, p=5)
    # lavamanos en primer plano
    s.g = 'lavamanos'; s.D = .035; s.caja((0, -.62, .76), (2.0, .5, .07), '#f4eee2', .025, GLOSS); s.caja((0, -.6, .38), (1.9, .42, .7), '#b9784a', .02, WOOD, d=.08)
    s.torno((-.12, -.62, .775), [(.0, .012), (.12, .012), (.2, .02), (.235, .04), (.25, .045), (.255, .03), (.25, .0)], '#ffffff', GLOSS, 40, sub=3)
    s.tubo([(-.12, -.42, .79), (-.12, -.42, .93), (-.12, -.45, .975), (-.12, -.52, .985), (-.12, -.56, .955)], .016, '#dfe3e6', METAL, 12)
    for x in (-.22, -.02): s.torno((x, -.42, .79), [(.02, 0), (.018, .03), (.03, .04), (.03, .06), (0, .065)], '#dfe3e6', METAL, 16)
    cx, cy = .36, -.66; s.torno((cx, cy, .795), [(0, 0), (.036, 0), (.04, .01), (.046, .1), (.043, .102), (.037, .015), (0, .012)], '#f6d58a', GLOSS, 32, sub=2)
    s.torno((.55, -.55, .795), [(0, 0), (.035, 0), (.04, .02), (.04, .1), (.015, .12), (.012, .15)], '#8fc7b8', GLOSS, 24); s.tubo([(.55, -.55, .94), (.55, -.55, .965), (.55, -.6, .965)], .008, '#dfe3e6', METAL, 8); s.caja((.75, -.55, .81), (.13, .09, .03), '#ffd9d0', .014)
    s.g = 'cepillos'
    for ang, dx, c in ((13, -.008, '#2f7fd0'), (-15, .010, '#ff6f91')):                                                                  # DOS cepillos de dientes
        a = math.radians(ang); b = np.array([cx + dx, cy, .805]); d = np.array([math.sin(a), 0, math.cos(a)]); s.tubo([b, b + d * .06, b + d * .12, b + d * .155], [.0062, .0072, .0062, .0046], c, GLOSS, 12)
        h = b + d * .178; s.caja(h, (.0125, .009, .042), c, .004, GLOSS, (0, ang, 0), d=.02); s.caja(h + np.array([math.cos(a), 0, -math.sin(a)]) * (-.012 if ang < 0 else .012), (.013, .0085, .034), '#ffffff', .003, PLAIN, (0, ang, 0), d=.02)
    s.g = 'base'
    s.area('luz', (0, -.9, 2.3), (0, .4, .9), 1.5, .25, 42, '#fff1da'); s.area('luz', (0, .2, 2.45), (0, .2, 0), .8, .8, 24, '#fff6e6'); s.cielo('luz', .1, '#cfe6ff')
    s.area('noche', (-.9, -1.2, 1.9), (.4, .2, .6), .5, .7, 11, '#6d95ff'); s.area('noche', (.45, 2.3, 1.7), (.45, .6, .5), .6, 1.0, 17, '#ffcd98'); s.cielo('noche', .02, '#5570aa')
    return s

def pasillo():
    s = Set('pasillo'); A = '#e8d6b8'; B = '#a3665a'
    def zocalo(o, u, hu=()):   # pared crema arriba, zócalo terracota
        L = np.linalg.norm(u); s.pared(o, u, 2.6, A, hu); t = np.array(u, float) / L; n = np.cross(t, [0, 0, 1.0]); xs = [0]
        for h in sorted(hu): xs += [h[0], h[1]] if h[2] < .5 else []
        xs.append(L)
        for a, b in zip(xs[::2], xs[1::2]):
            c = np.array(o, float) + t * (a + b) / 2; sz = (b - a, .02, .9) if abs(t[0]) > .5 else (.02, b - a, .9); s.caja(c + n * .008 + [0, 0, .45], sz, B, .005, WALL); sz2 = (b - a, .05, .045) if abs(t[0]) > .5 else (.05, b - a, .045); s.caja(c + n * .02 + [0, 0, .92], sz2, '#f3e6cc', .014)
    s.panel((-3, -1.6, 0), (6, 0, 0), (0, 2.6, 0), '#d9b48a', TILE); s.panel((-3, 1.0, 2.6), (6, 0, 0), (0, -2.6, 0), '#f3e6cc', PLAIN, d=.15); zocalo((-3, 1, 0), (6, 0, 0), [(1.25, 2.15, 0, 1.97), (3.85, 4.75, 0, 1.97)])
    s.pared((-3, -1.6, 0), (0, 2.6, 0), 2.6, A); s.pared((3, 1, 0), (0, -2.6, 0), 2.6, A)
    for x in (-1.3, 1.3):
        for dx in (-.47, .47): s.caja((x + dx, 1.0, .99), (.08, .12, 1.99), '#6b3a2a', .014, WOOD)
        s.caja((x, 1.0, 2.0), (1.02, .12, .08), '#6b3a2a', .014, WOOD); s.caja((x, .6, .012), (.72, .42, .024), '#5b6b4a' if x < 0 else '#8a4f3d', .01, CLOTH)
    for nm, x, c in (('puertaB', -1.3, '#2f7f86'), ('puertaV', 1.3, '#8a3f5a')):
        s.g = nm; s.caja((x, 1.02, .97), (.86, .05, 1.94), c, .012, WOOD)
        for z in (.5, 1.42): s.caja((x, .99, z), (.58, .02, .66), c, .012, WOOD)
        s.esf((x + .34, .955, .95), .035, '#e9c46a', METAL); s.caja((x, .985, 1.88 - .02), (.16, .015, .09), '#e9c46a', .006, METAL); s.cil((x, .985, 1.6), .02, .015, '#e9c46a', METAL, 14, (90, 0, 0))
    s.g = 'interior'                                                                                                                 # lo que se ve de la casa de Bruno
    s.panel((-2.6, 3.0, 0), (2.8, 0, 0), (0, 0, 2.6), '#d3a08b'); s.panel((-2.6, 1.05, 0), (0, 1.95, 0), (0, 0, 2.6), '#d3a08b'); s.panel((.2, 3.0, 0), (0, -1.95, 0), (0, 0, 2.6), '#d3a08b'); s.panel((-2.6, 1.05, 0), (2.8, 0, 0), (0, 1.95, 0), '#a8693f', WOOD); s.panel((-2.6, 3, 2.6), (2.8, 0, 0), (0, -1.95, 0), '#efe6d6', PLAIN, d=.15)
    s.pared((.2, 1.07, 0), (-2.8, 0, 0), 2.6, '#d3a08b', [(1.05, 1.95, 0, 1.97)]); s.cojin((-1.7, 2.6, .25), (1.3, .6, .4), '#d8902f'); s.cojin((-1.7, 2.82, .6), (1.3, .25, .7), '#d8902f'); s.torno((-.75, 2.7, 0), [(0, 0), (.13, 0), (.13, .02), (.014, .04), (.014, 1.35)], '#c99a4b', METAL, sub=1); s.torno((-.75, 2.7, 1.3), [(.2, 0), (.17, .14), (.13, .28)], '#ffdcae', EMIT, emit=1.6); s.marco((-1.75, 2.98, 1.6), .5, .4, '#f0dfba'); s.planta((-.3, 2.6, 0), .7, sem=6)
    s.g = 'base'
    s.planta((0, .72, 0), .75, '#3f8f52', '#33567a', 15, 21); s.marco((0, .98, 1.55), .62, .44, '#6b3a2a', fondo='#7fa8a0')
    for x in (-.52, .52, -2.5, 2.5):                                                                                                 # apliques
        s.caja((x, .97, 1.72), (.07, .05, .13), '#c99a4b', .012, METAL); s.torno((x, .89, 1.74), [(.045, 0), (.07, .06), (.085, .15)], '#ffd59a', EMIT, emit=1.8)
    # pared del frente (se ve en los contraplanos): ventana de noche, baranda y buzones
    s.g = 'frente'; zocalo((3, -1.6, 0), (-6, 0, 0), [(3.55, 5.05, 1.0, 2.1)])
    for x in (-.55, -1.3, -2.05): s.caja((x, -1.6, 1.55), (.05, .09, 1.12), '#6b3a2a', .012, WOOD)
    for z in (1.0, 2.1): s.caja((-1.3, -1.6, z), (1.56, .1, .06), '#6b3a2a', .012, WOOD)
    s.caja((-1.3, -1.52, .97), (1.7, .2, .04), '#f3e6cc', .012); s.planta((-1.85, -1.5, .99), .3, sem=31, n=9)
    for i in range(3):
        for j in range(3): s.caja((.55 + i * .26, -1.56, 1.25 + j * .24), (.24, .08, .22), '#33567a', .012, METAL); s.caja((.55 + i * .26, -1.515, 1.28 + j * .24), (.13, .01, .02), '#22384f', .003)
    s.caja((-2.55, -1.56, 1.72), (.07, .05, .13), '#c99a4b', .012, METAL); s.torno((-2.55, -1.48, 1.74), [(.045, 0), (.07, .06), (.085, .15)], '#ffd59a', EMIT, emit=1.8)
    s.g = 'base'
    s.area('manana', (0, -1.5, 2.4), (0, .6, .8), 5, .6, 150, '#fff0d4'); s.area('manana', (-1.3, 2.0, 2.4), (-1.3, 2.0, 0), 1.5, 1.2, 40, '#ffe7c2'); s.cielo('manana', .25, '#dfeaff')
    for x in (-.52, .52, -2.5, 2.5): s.punto('noche', (x, .84, 1.86), .05, 9, '#ffcf9e')
    s.punto('noche', (-2.55, -1.42, 1.86), .05, 9, '#ffcf9e'); s.punto('noche', (-.75, 2.7, 1.45), .1, 22, '#ffcf9e'); s.area('noche', (-1.3, -2.0, 1.6), (-1.0, .6, .6), 1.4, 1.0, 26, '#6f9dff'); s.cielo('noche', .025, '#5570aa')
    s.emi = {'manana': .25}
    return s

def parque():
    s = Set('parque'); s.D = .16
    g = np.linspace(-9, 9, 90); y = np.linspace(-4, 16, 90); X, Y = np.meshgrid(g, y, indexing='ij'); Z = .10 * np.sin(X * .7) * np.cos(Y * .5) * np.clip((np.abs(Y - .4) - .8) / 2, 0, 1) + .22 * np.clip(Y - 5, 0, 20) ** 1.0 * .5
    V = np.stack([X, Y, Z], -1); N = np.zeros_like(V); gx, gy = np.gradient(Z, g, y); N[..., 0] = -gx; N[..., 1] = -gy; N[..., 2] = 1; N /= np.linalg.norm(N, axis=-1, keepdims=True); idx = np.arange(8100).reshape(90, 90)
    f = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1).reshape(-1, 4); c = lin('#79a63c') * (1 + .18 * np.sin(X * 3.1 + Y * 2) * np.sin(Y * 4))[..., None]; s.add(V.reshape(-1, 3), N.reshape(-1, 3), V.reshape(-1, 3)[:, :2], f, c.reshape(-1, 3), LEAF)
    s.caja((0, -1.35, .015), (18, 1.7, .05), '#e2c08c', .02, d=.12)
    for x in (-1.0, 1.0): s.caja((x, .32, .2), (.07, .5, .4), '#33424f', .02, METAL); s.caja((x, .56, .62), (.07, .06, .55), '#33424f', .02, METAL, (-10, 0, 0))
    for i in range(4): s.caja((0, .14 + i * .125, .42), (2.3, .11, .035), '#c9793f', .012, WOOD, d=.08)
    for i in range(4): s.caja((0, .56 + i * .022, .56 + i * .125), (2.3, .03, .11), '#c9793f', .012, WOOD, (-10, 0, 0), d=.08)
    r = random.Random(5)
    def arbol(x, y, h, c, sem):
        s.torno((x, y, 0), [(.22, 0), (.13, .25), (.1, h * .5), (.07, h * .75)], '#7a4a2c', WOOD, 14); q = random.Random(sem)
        for i in range(7): a = i * 2.4; rr = .42 * h * .55; s.esf((x + math.cos(a) * rr * .75 * (i > 0), y + math.sin(a) * rr * .6 * (i > 0), h * (.72 + .12 * q.random() + .16 * (i == 0))), (rr * q.uniform(.8, 1), rr * q.uniform(.8, 1), rr * q.uniform(.7, .9)), c, LEAF, 22, ruido=.07, semilla=sem * 9 + i)
    for x, y, h, c, m in ((-2.6, 3.0, 3.1, '#5d9a3c', 1), (2.9, 3.6, 3.5, '#e08a35', 2), (-4.9, 6, 4.1, '#d8a93a', 3), (.7, 6.8, 3.8, '#4f8f45', 4), (5.4, 7, 4.4, '#5d9a3c', 5), (-1.6, 9.5, 4.6, '#d96f3a', 6), (3.6, 11, 5, '#4f8f45', 7), (-6.8, 10, 5, '#5d9a3c', 8)): arbol(x, y, h, c, m)
    for i in range(9): s.esf((-4.6 + i * 1.15, 1.75 + .15 * math.sin(i * 2), .28), (.72, .42, .44), '#4a8340', LEAF, 20, ruido=.08, semilla=i)
    for i in range(26): x, y = r.uniform(-4, 4), r.uniform(.9, 1.3) if i % 2 else r.uniform(-.35, -.05); s.esf((x, y, .1), .035, r.choice(['#ffd35c', '#ff8f7a', '#ffffff']), PLAIN, 8); s.tubo([(x, y, 0), (x, y, .05), (x, y, .1)], .006, '#4a8340', PLAIN, 5)
    s.torno((1.75, .75, 0), [(.12, 0), (.09, .08), (.04, .16), (.03, .6), (.03, 2.1)], '#33424f', METAL, 14); s.torno((1.75, .75, 2.08), [(.05, 0), (.12, .06), (.14, .3), (.05, .36)], '#ffe0a3', EMIT, emit=1.2)
    s.sol('tarde', (-6, -4.5, 5.2), 4.6, '#ffd7a0', 4); s.cielo('tarde', .95, '#b9cdf2')
    return s

def oficina():
    s = Set('oficina'); s.D = .085
    s.panel((-3.4, -2.5, 0), (6.8, 0, 0), (0, 6.2, 0), '#5d7488', CLOTH); s.panel((-3.4, 3.7, 2.8), (6.8, 0, 0), (0, -6.2, 0), '#eef1f3', PLAIN, d=.2); s.pared((-3.4, -2.5, 0), (0, 6.2, 0), 2.8, '#dfe5ea'); s.pared((3.4, 3.7, 0), (0, -6.2, 0), 2.8, '#f0a848'); s.pared((3.4, -2.5, 0), (-6.8, 0, 0), 2.8, '#dfe5ea'); s.pared((-3.4, 3.7, 0), (6.8, 0, 0), 2.8, '#dfe5ea', [(.5, 6.3, .7, 2.4)])
    for i in range(6): s.caja((-2.9 + i * 1.16, 3.7, 1.55), (.06, .1, 1.7), '#ffffff', .012)
    for z in (.7, 2.4): s.caja((0, 3.7, z), (5.9, .12, .06), '#ffffff', .012)
    def puesto(x, y, c, sem):
        s.caja((x, y, .6), (1.25, .6, .04), '#f3ead9', .014, WOOD)
        for dx in (-.56, .56): s.caja((x + dx, y, .3), (.04, .52, .58), '#c3ccd3', .012)
        s.caja((x, y - .29, .74), (1.25, .03, .32), c, .012, CLOTH); s.caja((x - .1, y + .08, .93), (.56, .03, .34), '#23282f', .014, GLOSS); s.caja((x - .1, y + .062, .93), (.51, .006, .29), '#9fd2ff', .003, EMIT, emit=.7); s.caja((x - .1, y + .1, .7), (.05, .04, .18), '#8b949c', .01, METAL); s.caja((x - .1, y + .1, .63), (.2, .14, .015), '#8b949c', .006, METAL)
        s.caja((x - .1, y - .1, .63), (.36, .12, .02), '#ffffff', .008); s.torno((x + .38, y + .02, .62), [(0, 0), (.035, 0), (.042, .085), (.038, .087), (0, .02)], '#ea6a50', GLOSS, 18); s.caja((x + .42, y + .2, .66), (.2, .26, .08), '#ffffff', .006)
        s.cojin((x, y + .62, .42), (.46, .46, .11), c, p=4); s.cojin((x, y + .86, .72), (.42, .09, .5), c, p=4); s.cil((x, y + .64, .08), .025, .3, '#8b949c', METAL, 10)
        for k in range(5): a = k * 1.257; s.tubo([(x, y + .64, .08), (x + .12 * math.cos(a), y + .64 + .12 * math.sin(a), .07), (x + .24 * math.cos(a), y + .64 + .24 * math.sin(a), .04)], .018, '#4a525a', METAL, 8)
    for x, y, c, m in ((-1.95, 1.0, '#33567a', 1), (.0, 1.55, '#2f8f86', 2), (1.95, 1.0, '#33567a', 3), (-1.2, 2.7, '#2f8f86', 4), (1.2, 2.7, '#33567a', 5)): puesto(x, y, c, m)
    s.planta((-3.0, 2.9, 0), .9, sem=41); s.planta((3.0, 2.95, 0), .9, '#4b9a5b', '#ffffff', 15, 42); s.planta((-3.05, .2, 0), .75, sem=44, maceta='#33567a')
    s.caja((3.1, .35, .5), (.34, .34, 1.0), '#ffffff', .03, GLOSS); s.torno((3.1, .35, 1.0), [(.05, 0), (.13, .05), (.14, .28), (.1, .34), (0, .35)], '#9fd2ff', GLOSS)
    s.marco((3.37, 1.7, 1.6), 1.0, .7, '#ffffff', 'x', '#33567a')
    for x in (-1.9, 0, 1.9):
        for y in (-1.2, .9, 2.8): s.caja((x, y, 2.79), (1.1, .32, .03), '#ffffff', .01, EMIT, emit=1.6)
    s.area('dia', (0, 4.3, 1.8), (0, 0, .6), 5.6, 1.8, 330, '#d6e8ff'); s.sol('dia', (4, 8, 5), 3.2, '#ffe6c2', 2); s.area('dia', (0, .5, 2.72), (0, .5, 0), 5, 4, 120, '#fff7ea'); s.cielo('dia', .15, '#cfe3ff'); s.emi = {'dia': .6}
    return s

def cocina():
    s = Set('cocina'); W = '#f3dfae'; s.D = .065
    s.panel((-2.2, -2.2, 0), (4.4, 0, 0), (0, 4.0, 0), '#c99478', TILE); s.panel((-2.2, 1.8, 2.5), (4.4, 0, 0), (0, -4, 0), '#fbf3df', PLAIN, d=.15); s.pared((-2.2, 1.8, 0), (4.4, 0, 0), 2.5, W, [(.45, 1.45, 1.1, 2.0)]); s.pared((-2.2, -2.2, 0), (0, 4, 0), 2.5, W); s.pared((2.2, 1.8, 0), (0, -4, 0), 2.5, W); s.pared((2.2, -2.2, 0), (-4.4, 0, 0), 2.5, W)
    s.caja((-1.0, 1.5, .4), (2.4, .56, .8), '#5fa08c', .015, WOOD); s.caja((-1.0, 1.48, .83), (2.44, .62, .05), '#fbf3df', .02, GLOSS); s.panel((-2.2, 1.792, .86), (2.45, 0, 0), (0, 0, .24), '#ffffff', TILE)
    for i in range(5): x = -1.96 + i * .48; s.caja((x, 1.21, .42), (.42, .02, .62), '#6fb09c', .012, WOOD); s.esf((x + .14, 1.19, .6), .018, '#e9c46a', METAL, 10)
    for x in (-1.75, -1.25, -.75): s.caja((x, 1.8, 1.55), (.045, .09, .92), '#ffffff', .01)
    for z in (1.1, 2.0): s.caja((-1.25, 1.8, z), (1.05, .1, .05), '#ffffff', .01)
    for i in range(18): s.torno((-1.78 + i * .062, 1.72 + .014 * (i % 2), 1.72), [(.033, 0), (.028, .15), (.022, .3)], '#e2574c' if i % 2 else '#ffffff', CLOTH, 8, sub=2)
    s.caja((.52, 1.5, .43), (.6, .56, .86), '#fbf3df', .02, GLOSS); s.caja((.52, 1.215, .42), (.46, .015, .42), '#3a3f45', .02, GLOSS); s.caja((.52, 1.5, .875), (.56, .5, .02), '#3a3f45', .008, METAL); s.tubo([(.32, 1.19, .7), (.52, 1.185, .7), (.72, 1.19, .7)], .012, '#dfe3e6', METAL, 8)
    s.torno((.42, 1.46, .885), [(0, 0), (.13, 0), (.14, .02), (.14, .17), (.146, .18), (.12, .2), (.03, .215), (.02, .24), (0, .25)], '#e2574c', GLOSS, 30, sub=2)
    s.torno((-.35, 1.5, .855), [(0, 0), (.08, 0), (.1, .06), (.09, .12), (.03, .16), (0, .165)], '#5b8fc2', GLOSS); s.tubo([(-.26, 1.5, .93), (-.2, 1.5, .97), (-.17, 1.5, 1.02)], .014, '#5b8fc2', GLOSS); s.planta((-1.85, 1.62, .855), .3, '#4b9a5b', '#e2574c', 11, 51)
    for i, c in enumerate(('#e9c46a', '#e2574c', '#5fa08c')): s.torno((.02 + i * .0 - .62 - i * .17, 1.62, .855), [(0, 0), (.055, 0), (.06, .02), (.06, .14 - i * .02), (.05, .15 - i * .02), (.015, .165 - i * .02), (0, .18 - i * .02)], c, GLOSS, 20)
    s.caja((1.6, 1.42, .92), (.76, .7, 1.84), '#e2574c', .06, GLOSS); s.caja((1.6, 1.06, 1.24), (.74, .03, .02), '#a93c33', .005); s.caja((1.33, 1.04, 1.45), (.03, .04, .26), '#dfe3e6', .012, METAL); s.caja((1.33, 1.04, .95), (.03, .04, .36), '#dfe3e6', .012, METAL)
    for x, z, c in ((1.55, 1.5, '#ffd35c'), (1.75, 1.38, '#9fd2ff'), (1.7, .98, '#ffffff')): s.caja((x, 1.062, z), (.11, .008, .13), c, .003)
    # pared de fotos (las pone three): marcos sobre la estufa y a la izquierda
    for x, z, w, h in ((-.36, 1.72, .32, .4), (.08, 1.78, .3, .3), (.5, 1.72, .36, .46), (.93, 1.8, .28, .34), (.08, 1.4, .26, .3), (-.36, 1.33, .28, .24), (.92, 1.42, .26, .26)): s.marco((x, 1.78, z), w, h, '#8a5636')
    s.torno((-.2, .1, 1.9), [(.3, 0), (.24, .1), (.1, .2), (.03, .24)], '#5fa08c', GLOSS); s.tubo([(-.2, .1, 2.12), (-.2, .1, 2.3), (-.2, .1, 2.5)], .008, '#3a3f45')
    s.g = 'mesa'; s.caja((0, -.75, .6), (1.7, .62, .05), '#ffffff', .02, CLOTH, d=.05); s.caja((0, -.75, .56), (1.72, .64, .1), '#e2574c', .02, CLOTH, d=.05); s.torno((.52, -.72, .625), [(0, 0), (.09, 0), (.16, .06), (.17, .08), (.15, .07), (0, .03)], '#5b8fc2', GLOSS)
    for a in range(5): s.esf((.52 + .075 * math.cos(a * 1.3), -.72 + .075 * math.sin(a * 1.3), .7 + .02 * (a % 2)), .055, ('#f08a2f', '#e2574c', '#8fbf4d')[a % 3], GLOSS, 14)
    s.g = 'base'
    s.sol('dia', (-3.8, 6.2, 5.2), 6, '#ffe0a8', 2); s.area('dia', (-1.25, 2.3, 1.7), (0, 0, .5), 1.2, 1.0, 120, '#fff0d0'); s.punto('dia', (-.2, .1, 1.84), .1, 26, '#ffc98a'); s.area('dia', (0, -.6, 2.45), (0, -.6, 0), 2, 2, 36, '#ffeccc'); s.cielo('dia', .12, '#cfe3ff')
    return s

SETS = dict(depto=depto, bano=bano, pasillo=pasillo, parque=parque, oficina=oficina, cocina=cocina)
if __name__ == '__main__':
    spp = int(sys.argv[2]) if len(sys.argv) > 2 else 96
    for n in (SETS if sys.argv[1] == 'todos' else sys.argv[1].split(',')): SETS[n]().hornear(spp)
