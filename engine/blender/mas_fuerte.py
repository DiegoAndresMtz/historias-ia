# «¿Y si cada día fueras 10 % más fuerte?» — historia en 3D (Blender, Cycles CPU), personajes propios de bloques.
# Uso: python3 engine/blender/mas_fuerte.py [f0 f1] [--test] [--paso2]   → remo/public/mas_fuerte3d/fNNNN.jpg (30 fps)
# Con --paso2 se renderizan solo los impares y luego: python3 engine/blender/intercalar.py mas_fuerte
import bpy, json, math, sys, os, random
from mathutils import Vector, Euler
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TL = json.load(open(f"{ROOT}/remo/src/data/mas_fuerte_p1.json")); LN = {l['scene']: l for l in TL['lines']}
ORDER = ['m01', 'm02', 'm03', 'm04', 'm05', 'm06']
def W(sc, pre):
    for w in LN[sc]['words']:
        if w[0].lower().startswith(pre.lower()): return w[1]
    raise KeyError(pre)
def clamp(x, a=0., b=1.): return max(a, min(b, x))
def ease(x): x = clamp(x); return x * x * (3 - 2 * x)
def ramp(t, t0, d): return ease((t - t0) / d) if d > 0 else (1. if t >= t0 else 0.)
def mix(a, b, k): return a + (b - a) * k
FPS = 30; END = TL['END']; NF = int(round(END * FPS))
CUT = {s: (0. if s == 'm01' else LN[s]['start'] - 0.4) for s in ORDER}
def scene_at(t):
    cur = 'm01'
    for s in ORDER:
        if t >= CUT[s]: cur = s
    return cur
R = math.radians
random.seed(11)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 6; sc.cycles.use_adaptive_sampling = True; sc.cycles.use_denoising = True
sc.cycles.max_bounces = 3; sc.cycles.diffuse_bounces = 2; sc.cycles.glossy_bounces = 1; sc.cycles.transparent_max_bounces = 4
sc.render.use_persistent_data = True; sc.render.resolution_x, sc.render.resolution_y = 540, 960
sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 92
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs['Color'].default_value = (0.35, 0.4, 0.5, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.35

MATS = {}
def M(col, rough=0.6, emit=0.0, metal=0.0):
    key = (tuple(col), rough, emit, metal)
    if key in MATS: return MATS[key]
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = (*col, 1); b.inputs['Emission Strength'].default_value = emit
    MATS[key] = m; return m
def box(name, size, loc, mat, parent=None, bevel=0.03):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = name; o.scale = size
    if bevel:
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        md = o.modifiers.new('bv', 'BEVEL'); md.width = bevel; md.segments = 3
    o.data.materials.append(mat)
    if parent: o.parent = parent; o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o
def ball(name, r, loc, mat, parent=None, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=24, ring_count=12); o = bpy.context.object; o.name = name; o.scale = scale
    bpy.ops.object.shade_smooth(); o.data.materials.append(mat)
    if parent: o.parent = parent; o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o
def cyl(name, r, h, loc, mat, rot=(0, 0, 0), parent=None, v=24):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc, rotation=rot, vertices=v); o = bpy.context.object; o.name = name
    bpy.ops.object.shade_smooth(); o.data.materials.append(mat)
    if parent: o.parent = parent; o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o
def empty(name, loc, parent=None):
    o = bpy.data.objects.new(name, None); sc.collection.objects.link(o); o.location = loc
    if parent: o.parent = parent; o.matrix_parent_inverse = parent.matrix_world.inverted()
    return o
ANIM = set()
def K(o, prop, f): o.keyframe_insert(prop, frame=f); ANIM.add(o)

BLACK = M((0.01, 0.01, 0.01), 0.4); WHITE = M((0.95, 0.95, 0.95), 0.3)
# ---------- personajes de bloques ----------
class P:
    def __init__(s, name, skin, top, bottom, shoes=(0.08, 0.08, 0.1), size=1.0, gloves=None, cap=None, hair=None, bald=False, stache=None, beard=None, stripes=False, belly=0.0):
        s.name = name; s.size = size
        s.root = empty(name, (0, 0, 0))
        sk = M(skin, 0.55); tp = M(top, 0.7); bt = M(bottom, 0.6); sh = M(shoes, 0.5)
        if stripes:
            m = bpy.data.materials.new('ref'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
            wv = nt.nodes.new('ShaderNodeTexWave'); wv.wave_type = 'BANDS'; wv.bands_direction = 'X'; wv.inputs['Scale'].default_value = 4; wv.inputs['Distortion'].default_value = 0
            cr = nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.interpolation = 'CONSTANT'; cr.color_ramp.elements[1].position = 0.5
            tc = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'], wv.inputs['Vector']); nt.links.new(wv.outputs['Fac'], cr.inputs['Fac']); nt.links.new(cr.outputs['Color'], b.inputs['Base Color'])
            tp = m
        # piernas (hijas de la raíz)
        s.hipL = empty(name + 'hL', (-0.17, 0, 0.9), s.root); s.hipR = empty(name + 'hR', (0.17, 0, 0.9), s.root)
        for hp, x in ((s.hipL, -0.17), (s.hipR, 0.17)):
            box(name + 'leg', (0.27, 0.3, 0.62), (x, 0, 0.58), bt, hp); box(name + 'shin', (0.24, 0.27, 0.34), (x, 0, 0.17), sk if top == skin else bt, hp)
            box(name + 'shoe', (0.28, 0.4, 0.12), (x, -0.05, 0.06), sh, hp)
        s.body = empty(name + 'b', (0, 0, 0.9), s.root)
        box(name + 'torso', (0.66 + belly, 0.36 + belly, 0.74), (0, 0, 1.27), tp, s.body)
        if top == skin:   # boxeador sin camiseta: pectorales y abdomen
            box(name + 'pec', (0.5, 0.02, 0.02), (0, -0.19 - belly / 2, 1.42), M(tuple(c * 0.75 for c in skin)), s.body, 0)
            box(name + 'abs', (0.02, 0.02, 0.3), (0, -0.19 - belly / 2, 1.2), M(tuple(c * 0.75 for c in skin)), s.body, 0)
        box(name + 'belt', (0.7 + belly, 0.4 + belly, 0.14), (0, 0, 0.93), bt, s.body)
        s.head = empty(name + 'hd', (0, 0, 1.64), s.body)
        box(name + 'neck', (0.2, 0.2, 0.1), (0, 0, 1.68), sk, s.head)
        box(name + 'head', (0.52, 0.5, 0.5), (0, 0, 1.97), sk, s.head, 0.06)
        fy = -0.255
        s.eyes = []; s.pup = []
        for x in (-0.11, 0.11):
            e = ball(name + 'eye', 0.07, (x, fy, 2.0), WHITE, s.head, (1, 0.35, 1.2)); s.eyes.append(e)
            s.pup.append(ball(name + 'pup', 0.035, (x, fy - 0.02, 1.995), BLACK, s.head, (1, 0.4, 1.2)))
        s.browL = empty(name + 'bl', (-0.11, fy - 0.01, 2.1), s.head); s.browR = empty(name + 'br', (0.11, fy - 0.01, 2.1), s.head)
        box(name + 'browL', (0.13, 0.03, 0.035), (-0.11, fy - 0.01, 2.1), BLACK, s.browL, 0); box(name + 'browR', (0.13, 0.03, 0.035), (0.11, fy - 0.01, 2.1), BLACK, s.browR, 0)
        s.mouths = {
            'neutral': [box(name + 'mn', (0.14, 0.03, 0.03), (0, fy - 0.01, 1.85), BLACK, s.head, 0)],
            'open': [ball(name + 'mo', 0.07, (0, fy, 1.82), M((0.12, 0.02, 0.02), 0.5), s.head, (1.6, 0.3, 0.9))],
            'smile': [box(name + 'ms1', (0.16, 0.03, 0.03), (0, fy - 0.01, 1.83), BLACK, s.head, 0), box(name + 'ms2', (0.04, 0.03, 0.06), (-0.09, fy - 0.01, 1.85), BLACK, s.head, 0),
                      box(name + 'ms3', (0.04, 0.03, 0.06), (0.09, fy - 0.01, 1.85), BLACK, s.head, 0)],
            'ouch': [box(name + 'mx', (0.18, 0.03, 0.06), (0, fy - 0.01, 1.84), WHITE, s.head, 0)],
        }
        if cap: box(name + 'cap', (0.56, 0.54, 0.16), (0, 0.0, 2.25), M(cap, 0.6), s.head, 0.04); box(name + 'brim', (0.4, 0.26, 0.04), (0, 0.33, 2.2), M(cap, 0.6), s.head, 0.02)
        if hair: box(name + 'hair', (0.55, 0.53, 0.12), (0, 0.02, 2.24), M(hair, 0.8), s.head, 0.04); box(name + 'hairb', (0.55, 0.1, 0.35), (0, 0.24, 2.05), M(hair, 0.8), s.head, 0.03)
        if stache: box(name + 'stache', (0.24, 0.04, 0.06), (0, fy - 0.02, 1.9), M(stache, 0.8), s.head, 0.02)
        if beard: box(name + 'beard', (0.54, 0.12, 0.26), (0, -0.2, 1.8), M(beard, 0.85), s.head, 0.04); box(name + 'beardb', (0.56, 0.4, 0.1), (0, 0, 1.73), M(beard, 0.85), s.head, 0.03)
        s.shL = empty(name + 'sL', (-0.45, 0, 1.55), s.body); s.shR = empty(name + 'sR', (0.45, 0, 1.55), s.body)
        for shp, x in ((s.shL, -0.45), (s.shR, 0.45)):
            box(name + 'arm', (0.22, 0.24, 0.66), (x, 0, 1.25), sk if top == skin else tp, shp)
            if gloves: ball(name + 'glove', 0.17, (x, -0.02, 0.88), M(gloves, 0.35), shp)
            else: box(name + 'hand', (0.18, 0.2, 0.18), (x, 0, 0.88), sk, shp)
        s.root.scale = (size, size, size)
        s.st = dict(bx=0, bz=0, hx=0, hz=0, lx=0, ly=0, rx=0, ry=0, kl=0, kr=0, brow=0, wide=1.0, mouth='neutral')
    def pose(s, t, kind, k=1.0, **kw):
        p = dict(bx=0, bz=0, hx=0, hz=0, lx=0, ly=R(-6), rx=0, ry=R(6), kl=0, kr=0)
        br = math.sin(t * 2.2) * 0.03
        if kind == 'idle': p.update(lx=br, rx=-br, hx=br * 0.5)
        elif kind == 'guard': p.update(lx=R(-70) + br, rx=R(-80) - br, ly=R(25), ry=R(-25), bz=R(8) * math.sin(t * 3), hx=R(6), kl=R(-8), kr=R(10))
        elif kind == 'punchR': p.update(lx=R(-70), ly=R(25), rx=R(-92), ry=R(-4), bz=R(-22), bx=R(8), kl=R(-14), kr=R(12))
        elif kind == 'cheer': p.update(lx=R(-170) + br * 4, rx=R(-170) - br * 4, ly=R(-10), ry=R(10), hx=R(-10))
        elif kind == 'laugh': j = math.sin(t * 14); p.update(bx=R(-12) + j * 0.06, hx=R(-15) + j * 0.08, lx=R(-25), rx=R(-25), ly=R(15), ry=R(-15))
        elif kind == 'shock': p.update(bx=R(-10), lx=R(-30), rx=R(-30), ly=R(-40), ry=R(40), hx=R(-8))
        elif kind == 'armsdown': p.update(lx=R(4), rx=R(4), ly=R(-4), ry=R(4), hx=R(-4))
        elif kind == 'windup': p.update(lx=R(-70), ly=R(25), rx=R(30), ry=R(-30), bz=R(30), bx=R(-6), kl=R(10), kr=R(-12))
        elif kind == 'ouch': j = math.sin(t * 20); p.update(bx=R(25), bz=R(-15), rx=R(-60), ry=R(30), lx=R(-50), ly=R(-20), hx=R(20) + j * 0.05, hz=j * 0.1, kl=R(-20), kr=R(15))
        elif kind == 'fly': p.update(lx=R(-150), rx=R(-150), ly=R(-30), ry=R(30), kl=R(30), kr=R(-30), hx=R(-20))
        elif kind == 'eat': p.update(rx=R(-55) + math.sin(t * 5) * 0.1, ry=R(-15), lx=R(-40), ly=R(20), hx=R(10))
        elif kind == 'raiseR': p.update(rx=R(-175), ry=R(5), lx=br, hx=R(-8))
        elif kind == 'sit': p.update(kl=R(-90), kr=R(-90), lx=R(-45), rx=R(-45), ly=R(15), ry=R(-15))
        elif kind == 'kneel': p.update(kl=R(-90), kr=R(0), bx=R(20), rx=R(-60), ry=R(30), lx=R(-50), ly=R(-20), hx=R(25))
        p.update(kw)
        for kk, v in p.items(): s.st[kk] = mix(s.st.get(kk, 0), v, k) if k < 1 else v
    def face(s, mouth='neutral', brow=0.0, wide=1.0): s.st.update(mouth=mouth, brow=brow, wide=wide)
    def apply(s, f, loc, rotz=0.0, rotx=0.0):
        st = s.st
        s.root.location = loc; s.root.rotation_euler = (rotx, 0, rotz); K(s.root, 'location', f); K(s.root, 'rotation_euler', f)
        s.body.rotation_euler = (st['bx'], 0, st['bz']); K(s.body, 'rotation_euler', f)
        s.head.rotation_euler = (st['hx'], 0, st['hz']); K(s.head, 'rotation_euler', f)
        s.shL.rotation_euler = (st['lx'], st['ly'], 0); s.shR.rotation_euler = (st['rx'], st['ry'], 0); K(s.shL, 'rotation_euler', f); K(s.shR, 'rotation_euler', f)
        s.hipL.rotation_euler = (st['kl'], 0, 0); s.hipR.rotation_euler = (st['kr'], 0, 0); K(s.hipL, 'rotation_euler', f); K(s.hipR, 'rotation_euler', f)
        s.browL.rotation_euler = (0, -st['brow'], 0); s.browR.rotation_euler = (0, st['brow'], 0); s.browL.location.z = 2.1 + 0.04 * (st['wide'] - 1); s.browR.location.z = s.browL.location.z
        K(s.browL, 'rotation_euler', f); K(s.browR, 'rotation_euler', f); K(s.browL, 'location', f); K(s.browR, 'location', f)
        blink = 0.12 if (f / FPS + hash(s.name) % 7) % 3.4 < 0.1 else 1.0
        for e in s.eyes + s.pup: e.scale.z = 1.2 * st['wide'] * blink; K(e, 'scale', f)
        for mname, objs in s.mouths.items():
            for o in objs: o.hide_render = (mname != st['mouth']); K(o, 'hide_render', f)
FAR = (-500, 0, -50)

TU = P('tu', (0.95, 0.68, 0.5), (0.95, 0.68, 0.5), (0.1, 0.3, 0.85), gloves=(0.85, 0.07, 0.05), cap=(0.85, 0.07, 0.05))
TUC = P('tuc', (0.95, 0.68, 0.5), (0.15, 0.65, 0.6), (0.18, 0.22, 0.4), cap=(0.85, 0.07, 0.05))
COACH = P('coach', (0.85, 0.6, 0.45), (0.15, 0.2, 0.5), (0.15, 0.2, 0.5), hair=(0.75, 0.75, 0.75), stache=(0.7, 0.7, 0.7), belly=0.12)
RIVAL = P('rival', (0.6, 0.4, 0.28), (0.6, 0.4, 0.28), (0.1, 0.6, 0.2), gloves=(0.1, 0.5, 0.15), hair=(0.05, 0.04, 0.03))
CHAMP = P('champ', (0.55, 0.36, 0.25), (0.55, 0.36, 0.25), (0.85, 0.65, 0.1), gloves=(0.05, 0.05, 0.05), bald=True, beard=(0.05, 0.03, 0.02), size=1.28, belly=0.08)
REF = P('ref', (0.9, 0.7, 0.55), (1, 1, 1), (0.05, 0.05, 0.05), hair=(0.3, 0.2, 0.1), stripes=True)
CHARS = [TU, TUC, COACH, RIVAL, CHAMP, REF]

# ---------- escenarios (cada uno en su sitio) ----------
def luz(kind, loc, energy, col=(1, 1, 1), size=2.0, rot=(0, 0, 0), spot=None):
    l = bpy.data.lights.new('l', kind); l.energy = energy; l.color = col
    if kind == 'AREA': l.size = size
    if kind == 'SPOT': l.spot_size = spot or R(50); l.spot_blend = 0.4; l.shadow_soft_size = 0.4
    o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = rot; return o
# cocina / cuarto (x = 0)
box('piso', (12, 12, 0.1), (0, 0, -0.05), M((0.75, 0.55, 0.38), 0.7), bevel=0); box('pared', (12, 0.2, 6), (0, 3, 3), M((0.98, 0.9, 0.75)), bevel=0)
box('pared2', (0.2, 12, 6), (-4, 0, 3), M((0.95, 0.85, 0.7)), bevel=0)
box('ventana', (1.8, 0.05, 1.5), (1.6, 2.88, 2.4), M((0.85, 0.95, 1.0), 0.2, 3.0), bevel=0)
box('mesa', (2.2, 1.2, 0.08), (0, -0.2, 0.95), M((0.55, 0.32, 0.18), 0.6)); [box('pata', (0.08, 0.08, 0.95), (x, y, 0.47), M((0.45, 0.26, 0.15))) for x in (-1, 1) for y in (-0.7, 0.3)]
cyl('bowl', 0.2, 0.12, (0.05, -0.45, 1.05), M((0.9, 0.95, 1.0), 0.3)); cyl('leche', 0.18, 0.02, (0.05, -0.45, 1.1), M((0.98, 0.98, 0.95), 0.4))
METAL = M((0.8, 0.8, 0.85), 0.2, 0, 1.0)
SP = empty('cuchara', (0.45, -0.05, 0.88)); box('mango', (0.035, 0.36, 0.02), (0.45, -0.23, 0.88), METAL, SP, 0)
SPB = empty('cucharab', (0.45, -0.41, 0.88), SP); ball('copa', 0.05, (0.45, -0.47, 0.88), METAL, SPB, (0.9, 1.4, 0.35))
SP.parent = TUC.shR; SP.matrix_parent_inverse = TUC.shR.matrix_world.inverted()
luz('SUN', (0, 0, 10), 3.0, (1, 0.92, 0.8), rot=(R(50), R(10), R(30))); luz('AREA', (1.6, 1.5, 2.5), 300, (1, 0.95, 0.85), 2.0, rot=(R(-80), 0, 0))
CAMA = [box('cama', (2.2, 1.4, 0.5), (0, 1.6, 0.25), M((0.45, 0.28, 0.16))), box('colchon', (2.1, 1.3, 0.2), (0, 1.6, 0.6), M((0.95, 0.95, 0.95))),
        box('almohada', (0.5, 0.9, 0.18), (-0.75, 1.6, 0.8), M((1, 1, 1))), box('cobija', (1.5, 1.36, 0.3), (0.45, 1.6, 0.98), M((0.2, 0.35, 0.8), 0.8))]
# gimnasio (x = 50)
GX = 50
box('gpiso', (14, 14, 0.1), (GX, 0, -0.05), M((0.25, 0.25, 0.28), 0.8), bevel=0); box('gpared', (14, 0.2, 7), (GX, 3.5, 3.5), M((0.55, 0.25, 0.18), 0.9), bevel=0)
box('poster', (1.4, 0.05, 2.0), (GX - 2.6, 3.38, 2.6), M((0.95, 0.85, 0.15), 0.5)); box('poster2', (1.4, 0.05, 2.0), (GX + 2.8, 3.38, 2.6), M((0.85, 0.15, 0.1), 0.5))
box('colch', (8, 6, 0.06), (GX, 0, 0.03), M((0.1, 0.25, 0.55), 0.8), bevel=0)
BAG = empty('saco', (GX + 0.9, -0.2, 3.6)); cyl('cadena', 0.02, 1.2, (GX + 0.9, -0.2, 3.0), METAL, parent=BAG); SACO = cyl('sacob', 0.33, 1.4, (GX + 0.9, -0.2, 1.75), M((0.55, 0.08, 0.06), 0.5), parent=BAG)
luz('AREA', (GX, -2, 5.5), 900, (1, 0.95, 0.85), 4.0); luz('POINT', (GX - 3, 1, 3), 200, (1, 0.7, 0.4))
ARENA = []
for i in range(70):
    o = ball(f'arena{i}', random.uniform(0.03, 0.07), FAR, M((0.85, 0.72, 0.45), 0.9)); ARENA.append((o, Vector((random.gauss(0, 1), random.gauss(-0.6, 0.6), random.uniform(0.2, 1.4))).normalized() * random.uniform(2, 6)))
# ring y estadio (x = 100)
RX = 100
box('rpiso', (40, 40, 0.1), (RX, 0, -0.05), M((0.04, 0.04, 0.06), 0.9), bevel=0)
box('ring', (6.4, 6.4, 1.0), (RX, 0, 0.5), M((0.1, 0.25, 0.7), 0.7)); box('lona', (6.2, 6.2, 0.04), (RX, 0, 1.02), M((0.9, 0.9, 0.92), 0.8), bevel=0)
POSTS = [(RX + x, y) for x in (-3, 3) for y in (-3, 3)]
for (x, y) in POSTS: cyl('poste', 0.09, 1.6, (x, y, 1.8), M((0.8, 0.8, 0.85), 0.3, 0, 0.8))
ROPES = []
for h, col in ((1.45, (0.85, 0.07, 0.05)), (1.85, (1, 1, 1)), (2.25, (0.1, 0.25, 0.8))):
    for (a, b) in [((-3, -3), (3, -3)), ((3, -3), (3, 3)), ((3, 3), (-3, 3)), ((-3, 3), (-3, -3))]:
        mid = ((a[0] + b[0]) / 2 + RX, (a[1] + b[1]) / 2, h); L_ = 6.0; rot = (0, R(90), 0) if a[1] == b[1] else (R(90), 0, 0)
        ROPES.append(cyl('cuerda', 0.035, L_, mid, M(col, 0.5), rot=rot, v=12))
CROWD = []
cols = [(0.8, 0.2, 0.2), (0.2, 0.4, 0.8), (0.9, 0.8, 0.2), (0.2, 0.7, 0.4), (0.9, 0.5, 0.2), (0.6, 0.3, 0.7), (0.9, 0.9, 0.9), (0.15, 0.15, 0.2)]
skins = [(0.95, 0.7, 0.55), (0.8, 0.55, 0.4), (0.55, 0.36, 0.25), (0.98, 0.8, 0.65)]
for row in range(3):
    for side in range(4):
        for i in range(9):
            u = (i - 4) * 1.15; d = 5.6 + row * 1.3; z = 0.2 + row * 0.7
            x, y = [(u, -d), (d, u), (u, d), (-d, u)][side]
            e = empty('fan', (RX + x, y, z)); e.rotation_euler = (0, 0, [0, R(90), R(180), R(-90)][side])
            box('ft', (0.6, 0.35, 0.7), (RX + x, y, z + 0.35), M(random.choice(cols), 0.8), e); box('fh', (0.42, 0.4, 0.42), (RX + x, y, z + 0.95), M(random.choice(skins), 0.6), e, 0.04)
            CROWD.append((e, random.uniform(0, 6), z))
for i in range(3): box('grada', (14, 1.3, 0.4 + i * 0.7), (RX, -5.6 - i * 1.3, 0.2 + i * 0.35), M((0.12, 0.12, 0.16), 0.9), bevel=0)
luz('SPOT', (RX, -1, 9), 3500, (1, 0.97, 0.9), spot=R(55), rot=(R(8), 0, 0)); luz('AREA', (RX, 0, 7), 600, (0.9, 0.9, 1.0), 6)
luz('POINT', (RX - 6, -6, 4), 400, (0.4, 0.5, 1.0)); luz('POINT', (RX + 6, -6, 4), 400, (1.0, 0.4, 0.5))
CONF = []
for i in range(80):
    o = box(f'conf{i}', (0.08, 0.12, 0.01), FAR, M(random.choice(cols), 0.4, 0.6), bevel=0); CONF.append((o, random.uniform(-4, 4), random.uniform(-4, 4), random.uniform(0, 1), random.uniform(0, 6)))

# ---------- cámara ----------
cd = bpy.data.cameras.new('cam'); cd.lens = 35; cd.clip_end = 300; cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
tg = empty('tgt', (0, 0, 0)); c = cam.constraints.new('TRACK_TO'); c.target = tg; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
ZOFF = [0.0]
def CAM(f, loc, at, lens=35, shake=0.0, t=0.0):
    loc = (loc[0], loc[1], loc[2] + ZOFF[0]); at = (at[0], at[1], at[2] + ZOFF[0])
    j = Vector((math.sin(t * 61) * shake, math.cos(t * 47) * shake, math.sin(t * 53) * shake))
    cam.location = Vector(loc) + j; tg.location = Vector(at) + j * 0.5; cd.lens = lens
    K(cam, 'location', f); K(tg, 'location', f); cd.keyframe_insert('lens', frame=f)

def apply(f):
    t = (f - 1) / FPS; s = scene_at(t); u = t - CUT[s]
    ZOFF[0] = 1.0 if s in ('m03', 'm04', 'm05', 'm06') and not (s == 'm06' and t >= W('m06', 'mañana') - 0.15) else 0.0
    for ch in CHARS: ch.face(); ch.pose(t, 'idle')
    locs = {ch.name: (FAR, 0.0) for ch in CHARS}
    for o, d in ARENA: o.location = FAR
    for o, *_ in CONF: o.location = FAR
    BAG.location = (GX + 0.9, -0.2, 3.6); BAG.rotation_euler = (0, 0, 0); SACO.hide_render = False
    SPB.rotation_euler = (0, 0, 0)
    for o in CAMA: o.hide_render = True
    shake = 0.0
    if s == 'm01':
        TUC.pose(t, 'eat'); bend = ramp(t, W('m01', 'doblas'), 0.35)
        if t > W('m01', 'doblas') - 0.1: TUC.pose(t, 'eat', rx=R(-60), ry=R(-10))
        TUC.face('open' if t > W('m01', 'doblas') + 0.2 else ('smile' if t < 2 else 'neutral'), brow=R(-10) if t > W('m01', 'doblas') + 0.2 else 0, wide=1.35 if t > W('m01', 'doblas') + 0.2 else 1.0)
        locs['tuc'] = ((0.05, 0.55, 0.0), 0.0); TUC.pose(t, 'eat', kl=R(-85), kr=R(-85), **({} if bend <= 0 else dict(rx=R(-62), ry=R(-8))))
        SPB.rotation_euler = (R(-85) * bend, 0, 0)
        if t < 3.4: CAM(f, (0.5 - u * 0.1, -2.7 + u * 0.2, 1.85), (0.05, 0.5, 1.45), 38, t=t)
        else: CAM(f, (1.0, -1.45, 1.55), (0.25, 0.0, 1.35), 42, t=t)
        for o in ARENA: pass
        TUC.root.location.z = -0.45
    elif s == 'm02':
        hit = W('m02', 'revientas') + 0.12; locs['tu'] = ((GX - 0.15, -0.2, 0), R(90)); locs['coach'] = ((GX - 1.6, 0.9, 0), R(-20))
        if t < hit - 0.35: TU.pose(t, 'guard')
        elif t < hit + 0.4: TU.pose(t, 'punchR')
        else: TU.pose(t, 'guard'); TU.face('smile')
        if t < hit: COACH.pose(t, 'laugh' if t > W('m02', 'ríe') - 0.3 else 'idle'); COACH.face('open' if t > W('m02', 'ríe') - 0.3 else 'smile', brow=R(10))
        else: COACH.pose(t, 'shock'); COACH.face('open', brow=R(-15), wide=1.5); locs['coach'] = ((GX - 1.6 - 0.6 * ramp(t, hit, 0.3), 0.9, 0), R(-20))
        if t >= hit:
            SACO.hide_render = True; k = t - hit
            for o, d in ARENA: o.location = Vector((GX + 0.9, -0.2, 1.75)) + d * k + Vector((0, 0, -4.9 * k * k))
            BAG.rotation_euler = (math.sin(k * 6) * 0.5 * math.exp(-k), 0, 0)
            shake = 0.06 * math.exp(-k * 4)
        if u < 2.4: CAM(f, (GX - 0.6, -5.0, 2.0), (GX - 0.4, 0.2, 1.7), 30, shake, t)
        else: CAM(f, (GX + 0.2, -3.6, 1.8), (GX + 0.2, -0.1, 1.7), 30, shake, t)
    elif s == 'm03':
        hit = W('m03', 'ganas') + 0.05; locs['tu'] = ((RX - 0.75, 0, 1.04), R(90)); locs['coach'] = ((RX - 3.6, -3.4, 0), R(-40))
        TU.pose(t, 'punchR' if hit - 0.15 < t < hit + 0.45 else 'guard'); TU.face('neutral', brow=R(15))
        if t < hit: RIVAL.pose(t, 'guard'); RIVAL.face('smile', brow=R(10)); locs['rival'] = ((RX + 0.55, 0, 1.04), R(-90))
        else:
            k = t - hit; RIVAL.pose(t, 'fly'); RIVAL.face('open', wide=1.4)
            locs['rival'] = ((RX + 0.55 + k * 6.5, 0, 1.04 + 4 * k - 4.9 * k * k * 1.2), R(-90)); shake = 0.05 * math.exp(-k * 4)
        COACH.pose(t, 'cheer' if t > hit + 0.4 else 'idle'); COACH.face('open' if t > hit + 0.4 else 'neutral')
        fx = min(0.5, max(0, t - hit) * 1.0); CAM(f, (RX + 0.2 + fx * 0.3, -6.6, 2.0), (RX + 0.3 + fx, 0, 1.4), 28, shake, t)
    elif s in ('m04', 'm05', 'm06'):
        locs['tu'] = ((RX - 0.85, 0, 1.04), R(90)); locs['champ'] = ((RX + 0.95, 0, 1.04), R(-90)); locs['coach'] = ((RX - 3.6, -3.4, 0), R(-40))
        locs['ref'] = ((RX, 1.6, 1.04), 0)
        if s == 'm04':
            TU.pose(t, 'guard'); CHAMP.pose(t, 'guard'); CHAMP.face('smile', brow=R(12)); REF.pose(t, 'idle', rx=R(-80) if u < 1.2 else 0)
            rea = W('m04', 'entiendes') - 0.1
            TU.face('neutral' if t < rea else 'open', brow=R(15) if t < rea else R(-12), wide=1.0 if t < rea else 1.4)
            if t < W('m04', 'campana') - 0.2: CAM(f, (RX, -6.5, 2.6), (RX, 0, 2.1), 30, t=t)
            else: k = ease((t - W('m04', 'campana') + 0.2) / 2.6); CAM(f, (RX + 0.7 - 0.15 * k, -0.75 + 0.1 * k, 2.25), (RX - 0.85, 0, 2.0), 32 + 23 * k, t=t)
        elif s == 'm05':
            dn = W('m05', 'bajas'); la = W('m05', 'lanza'); hit = W('m05', 'golpe') + 0.25; br = W('m05', 'rompe') - 0.05
            TU.pose(t, 'armsdown' if t > dn else 'guard', k=ramp(t, dn, 0.5) if t > dn else 1); TU.face('neutral', brow=R(5))
            if t < la: CHAMP.pose(t, 'guard'); CHAMP.face('smile', brow=R(15))
            elif t < hit - 0.15: CHAMP.pose(t, 'windup'); CHAMP.face('open', brow=R(20))
            elif t < br: CHAMP.pose(t, 'punchR', rx=R(-92), ry=R(4), bz=R(22)); CHAMP.face('open', brow=R(20))
            else: CHAMP.pose(t, 'ouch'); CHAMP.face('ouch', brow=R(-20), wide=1.4); locs['champ'] = ((RX + 1.3 + 0.25 * math.sin(t * 9), 0, 1.04 + abs(math.sin(t * 9)) * 0.15), R(-90))
            if hit - 0.05 < t < hit + 0.3: shake = 0.05
            REF.pose(t, 'idle'); REF.face('open' if t > br else 'neutral', wide=1.3 if t > br else 1)
            if t < la - 0.3: CAM(f, (RX + 0.6, -1.0, 2.2), (RX - 0.85, 0, 1.7), 34, t=t)
            elif t < br + 0.3: CAM(f, (RX + 0.1, -4.4, 2.1), (RX + 0.1, 0, 2.0), 26, shake, t)
            else: CAM(f, (RX + 0.35, -4.4, 2.2), (RX + 0.35, 0, 2.0), 26, shake, t)
        else:
            mn = W('m06', 'mañana') - 0.15
            if t < mn:
                TU.pose(t, 'raiseR'); TU.face('smile'); REF.pose(t, 'idle', lx=R(-170)); locs['ref'] = ((RX + 0.15, 0.1, 1.04), 0); locs['tu'] = ((RX - 0.35, -0.1, 1.04), 0)
                CHAMP.pose(t, 'kneel'); CHAMP.face('ouch', brow=R(-20)); locs['champ'] = ((RX + 1.7, 1.0, 1.04), R(-30))
                for o, x, y, ph, sp in CONF: z = 7 - ((t * 1.2 + ph * 7) % 7); o.location = (RX + x + math.sin(t * 2 + sp) * 0.3, y, z); o.rotation_euler = (t * sp, t * 2, sp)
                CAM(f, (RX - 0.2, -3.6 + u * 0.25, 2.3), (RX + 0.1, 0, 2.3), 30, t=t)
            else:
                for o in CAMA: o.hide_render = False
                TUC.pose(t, 'idle'); TUC.face('neutral' if t < W('m06', 'diez') else 'smile', brow=R(18), wide=1.0)
                locs['tuc'] = ((1.25, 1.6, 0.62), R(90)); locs['tu'] = (FAR, 0); locs['champ'] = (FAR, 0); locs['ref'] = (FAR, 0); locs['coach'] = (FAR, 0)
                k = ease((t - mn) / 3.5); CAM(f, (-0.45 - 0.1 * k, 0.9 + 0.2 * k, 2.4 - 0.3 * k), (-0.72, 1.6, 0.95), 38 + 22 * k, t=t)
        if s != 'm06' or t < W('m06', 'mañana') - 0.15: COACH.pose(t, 'cheer' if s == 'm06' else 'idle'); COACH.face('open' if s == 'm06' else 'neutral')
    for ch in CHARS:
        loc, rz = locs[ch.name]; rx = 0.0
        if ch is TUC and s == 'm06' and t >= W('m06', 'mañana') - 0.15: rx = R(-90)
        if ch is RIVAL and s == 'm03' and t > W('m03', 'ganas'): rx = (t - W('m03', 'ganas')) * 9
        ch.apply(f, loc, rz, rx)
    if s == 'm01': TUC.root.location.z = -0.3; K(TUC.root, 'location', f)
    SPB.keyframe_insert('rotation_euler', frame=f); ANIM.add(SPB); K(BAG, 'location', f); K(BAG, 'rotation_euler', f); SACO.keyframe_insert('hide_render', frame=f)
    for o in CAMA: K(o, 'hide_render', f)
    for o, d in ARENA: K(o, 'location', f)
    for o, *_ in CONF: K(o, 'location', f); K(o, 'rotation_euler', f)
    for e, ph, z in CROWD:
        amp = 0.25 if s in ('m03', 'm06') else 0.08
        e.location.z = z + abs(math.sin(t * 6 + ph)) * amp; K(e, 'location', f)

a = [x for x in sys.argv[1:] if not x.startswith('--')]
f0, f1 = (int(a[0]), int(a[1])) if len(a) >= 2 else (1, NF)
for f in range(f0, f1 + 1): apply(f)
for o in list(ANIM) + [cd]:
    ad = getattr(o, 'animation_data', None)
    if ad and ad.action:
        for fc in getattr(ad.action, 'fcurves', []):
            for kp in fc.keyframe_points: kp.interpolation = 'CONSTANT'
sc.frame_start, sc.frame_end = f0, f1
if '--paso2' in sys.argv: sc.frame_step = 2
os.makedirs(f"{ROOT}/remo/public/mas_fuerte3d", exist_ok=True)
if '--test' in sys.argv:
    for f in range(f0, f1 + 1):
        sc.frame_set(f); sc.render.filepath = f"/tmp/mf_test_{f:04d}.jpg"; bpy.ops.render.render(write_still=True)
else:
    sc.render.filepath = f"{ROOT}/remo/public/mas_fuerte3d/f"; bpy.ops.render.render(animation=True)
print("LISTO", f0, f1)
