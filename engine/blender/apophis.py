# Tomas 3D a pantalla completa (Blender, Cycles CPU) de «Viernes 13: la roca del dios del caos» (asteroide Apophis). Uso:
#   python3 engine/blender/apophis.py [frame_ini frame_fin] [--test] [--paso2]
#   Con --paso2 se renderiza un cuadro sí y uno no y luego: python3 engine/blender/intercalar.py apophis (rellena con interpolación de movimiento).
# Salida: remo/public/apophis3d/f0001.jpg … (30 fps, un cuadro por cuadro del video). Se sincroniza con remo/src/data/apophis_p1.json.
# Texturas de la Tierra: /home/claude/assets/tex (three.js examples/textures/planets; las baja setup.sh).
import bpy, json, math, sys, os, random
from mathutils import Vector
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TEX = "/home/claude/assets/tex"
TL = json.load(open(f"{ROOT}/remo/src/data/apophis_p1.json"))
L = {l['scene']: l for l in TL['lines']}
ORDER = ['a01', 'a02', 'a03', 'a04', 'a05', 'a06']
def word(sc, pre):
    for w in L[sc]['words']:
        if w[0].lower().startswith(pre.lower()): return w[1]
    raise KeyError(pre)
def clamp(x, a=0., b=1.): return max(a, min(b, x))
def ease(x): x = clamp(x); return x * x * (3 - 2 * x)
def ramp(t, t0, d): return ease((t - t0) / d)
def lerp(a, b, k): return tuple(a[i] + (b[i] - a[i]) * k for i in range(3))
FPS = 30; END = TL['END']; NF = int(round(END * FPS))
CUT = {s: (0. if s == 'a01' else L[s]['start'] - 0.4) for s in ORDER}
def scene_at(t):
    cur = 'a01'
    for s in ORDER:
        if t >= CUT[s]: cur = s
    return cur

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 6; sc.cycles.use_adaptive_sampling = True
sc.cycles.use_denoising = True; sc.cycles.max_bounces = 2; sc.cycles.diffuse_bounces = 1; sc.cycles.glossy_bounces = 1; sc.cycles.transparent_max_bounces = 6
sc.render.use_persistent_data = True
sc.render.resolution_x, sc.render.resolution_y = 540, 960
sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 92
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'

def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    return m, nt, nt.nodes.new('ShaderNodeOutputMaterial')
def N(nt, kind, **kw):
    n = nt.nodes.new(kind)
    for k, v in kw.items():
        if k in n.inputs: n.inputs[k].default_value = v
        else: setattr(n, k, v)
    return n
def link(nt, a, b): nt.links.new(a, b)
def img(path):
    return bpy.data.images.load(path, check_existing=True)
ANIM = []   # (objeto, propiedad) para pasar todo a interpolación constante

# ---------- luz del Sol ----------
SUND = Vector((-0.78, 0.55, -0.22)).normalized()          # hacia donde viaja la luz
sl = bpy.data.lights.new('sol', 'SUN'); sl.energy = 4.5; sl.angle = 0.02
so = bpy.data.objects.new('sol', sl); sc.collection.objects.link(so); so.rotation_euler = (-SUND).to_track_quat('Z', 'Y').to_euler()

# ---------- mundo (negro en el espacio, azul noche en la toma del suelo) ----------
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; wn = w.node_tree; wn.nodes.clear()
wo = wn.nodes.new('ShaderNodeOutputWorld'); bg = wn.nodes.new('ShaderNodeBackground'); bg.inputs['Color'].default_value = (0.012, 0.025, 0.08, 1)
bg.inputs['Strength'].default_value = 0.0; wn.links.new(bg.outputs[0], wo.inputs[0]); WBG = bg

# ---------- estrellas en todo el cielo ----------
random.seed(3)
stm, stn, sto = mat('star'); se = N(stn, 'ShaderNodeEmission'); se.inputs['Color'].default_value = (0.85, 0.9, 1, 1); se.inputs['Strength'].default_value = 10; link(stn, se.outputs[0], sto.inputs['Surface'])
bpy.ops.mesh.primitive_ico_sphere_add(radius=0.35, subdivisions=1); st0 = bpy.context.object; st0.data.materials.append(stm); st0.visible_shadow = False
STARS = [st0]
for i in range(700):
    o = st0 if i == 0 else st0.copy()
    if i: sc.collection.objects.link(o)
    v = Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized() * random.uniform(350, 450); r = 0.4 + random.random() ** 3 * 1.6
    o.location = v; o.scale = (r, r, r)

# ---------- la Tierra (textura real) ----------
R = 6.371
bpy.ops.mesh.primitive_uv_sphere_add(radius=R, segments=128, ring_count=64); earth = bpy.context.object; bpy.ops.object.shade_smooth()
m, nt, out = mat('earth'); day = N(nt, 'ShaderNodeTexImage'); day.image = img(f"{TEX}/earth_atmos_2048.jpg")
nig = N(nt, 'ShaderNodeTexImage'); nig.image = img(f"{TEX}/earth_lights_2048.png")
nrm = N(nt, 'ShaderNodeTexImage'); nrm.image = img(f"{TEX}/earth_normal_2048.jpg"); nrm.image.colorspace_settings.name = 'Non-Color'
nm = N(nt, 'ShaderNodeNormalMap', Strength=0.6); bs = N(nt, 'ShaderNodeBsdfPrincipled', Roughness=0.7)
geo = N(nt, 'ShaderNodeNewGeometry'); dot = N(nt, 'ShaderNodeVectorMath', operation='DOT_PRODUCT'); dot.inputs[1].default_value = tuple(SUND)
night = N(nt, 'ShaderNodeMapRange'); night.inputs['From Min'].default_value = -0.05; night.inputs['From Max'].default_value = 0.25; night.inputs['To Min'].default_value = 0; night.inputs['To Max'].default_value = 3.5
link(nt, day.outputs['Color'], bs.inputs['Base Color']); link(nt, nrm.outputs['Color'], nm.inputs['Color']); link(nt, nm.outputs[0], bs.inputs['Normal'])
link(nt, geo.outputs['Normal'], dot.inputs[0]); link(nt, dot.outputs['Value'], night.inputs['Value'])
bs.inputs['Emission Color'].default_value = (1, 0.75, 0.4, 1); mule = N(nt, 'ShaderNodeMath', operation='MULTIPLY')
link(nt, nig.outputs['Color'], mule.inputs[0]); link(nt, night.outputs['Result'], mule.inputs[1]); link(nt, mule.outputs[0], bs.inputs['Emission Strength'])
link(nt, bs.outputs[0], out.inputs['Surface']); earth.data.materials.append(m)
earth.rotation_euler = (math.radians(23), 0, math.radians(200))
bpy.ops.mesh.primitive_uv_sphere_add(radius=R * 1.008, segments=96, ring_count=48); clouds = bpy.context.object; bpy.ops.object.shade_smooth()
m, nt, out = mat('clouds'); ct = N(nt, 'ShaderNodeTexImage'); ct.image = img(f"{TEX}/earth_clouds_1024.png"); cb = N(nt, 'ShaderNodeBsdfPrincipled', Roughness=0.9)
cb.inputs['Base Color'].default_value = (1, 1, 1, 1); tr = N(nt, 'ShaderNodeBsdfTransparent'); ms = N(nt, 'ShaderNodeMixShader')
link(nt, ct.outputs['Color'], ms.inputs['Fac']); link(nt, tr.outputs[0], ms.inputs[1]); link(nt, cb.outputs[0], ms.inputs[2]); link(nt, ms.outputs[0], out.inputs['Surface'])
clouds.data.materials.append(m); clouds.rotation_euler = earth.rotation_euler; clouds.visible_shadow = False
bpy.ops.mesh.primitive_uv_sphere_add(radius=R * 1.035, segments=96, ring_count=48); atm = bpy.context.object; bpy.ops.object.shade_smooth()
m, nt, out = mat('atm'); lw = N(nt, 'ShaderNodeLayerWeight', Blend=0.6); pw = N(nt, 'ShaderNodeMath', operation='POWER'); pw.inputs[1].default_value = 3.0
e = N(nt, 'ShaderNodeEmission'); e.inputs['Color'].default_value = (0.25, 0.55, 1, 1); e.inputs['Strength'].default_value = 2.0; ATM_E = e
tr = N(nt, 'ShaderNodeBsdfTransparent'); ms = N(nt, 'ShaderNodeMixShader')
link(nt, lw.outputs['Facing'], pw.inputs[0]); link(nt, pw.outputs[0], ms.inputs['Fac']); link(nt, tr.outputs[0], ms.inputs[1]); link(nt, e.outputs[0], ms.inputs[2]); link(nt, ms.outputs[0], out.inputs['Surface'])
atm.data.materials.append(m); atm.visible_shadow = False
EARTH_SET = [earth, clouds, atm]

# ---------- Apophis: roca con cráteres (forma alargada, tipo maní) ----------
def roca(name, sub, seed, sx=1.0, sy=0.68, sz=0.58, crat=0.18):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=1.0, subdivisions=sub); o = bpy.context.object; o.name = name
    t1 = bpy.data.textures.new(name + 'v', 'VORONOI'); t1.noise_scale = 0.45; t1.distance_metric = 'DISTANCE'
    d1 = o.modifiers.new('crat', 'DISPLACE'); d1.texture = t1; d1.strength = crat * 1.6; d1.mid_level = 0.6; d1.texture_coords = 'LOCAL'
    t3 = bpy.data.textures.new(name + 'v2', 'VORONOI'); t3.noise_scale = 0.16; t3.distance_metric = 'DISTANCE'
    d3 = o.modifiers.new('crat2', 'DISPLACE'); d3.texture = t3; d3.strength = crat * 0.6; d3.mid_level = 0.6; d3.texture_coords = 'LOCAL'
    t2 = bpy.data.textures.new(name + 'n', 'CLOUDS'); t2.noise_scale = 0.35; t2.noise_depth = 4
    d2 = o.modifiers.new('rug', 'DISPLACE'); d2.texture = t2; d2.strength = 0.22; d2.texture_coords = 'LOCAL'
    o.scale = (sx, sy, sz); bpy.ops.object.shade_smooth(); return o
ast = roca('apophis', 6, 1)
m, nt, out = mat('rock'); tc = N(nt, 'ShaderNodeTexCoord'); n1 = N(nt, 'ShaderNodeTexNoise', Scale=4.0, Detail=10.0, Roughness=0.65)
cr = N(nt, 'ShaderNodeValToRGB'); cr.color_ramp.elements[0].color = (0.09, 0.075, 0.065, 1); cr.color_ramp.elements[1].color = (0.42, 0.37, 0.32, 1)
bmp = N(nt, 'ShaderNodeBump', Strength=0.8); n2 = N(nt, 'ShaderNodeTexNoise', Scale=22.0, Detail=12.0)
rb = N(nt, 'ShaderNodeBsdfPrincipled', Roughness=0.95)
link(nt, tc.outputs['Object'], n1.inputs['Vector']); link(nt, n1.outputs['Fac'], cr.inputs['Fac']); link(nt, cr.outputs['Color'], rb.inputs['Base Color'])
link(nt, tc.outputs['Object'], n2.inputs['Vector']); link(nt, n2.outputs['Fac'], bmp.inputs['Height']); link(nt, bmp.outputs[0], rb.inputs['Normal']); link(nt, rb.outputs[0], out.inputs['Surface'])
ROCK = m; ast.data.materials.append(m)
DEB = []
for i in range(36):
    o = roca(f'deb{i}', 2, i + 5, *(random.uniform(0.6, 1.0) for _ in range(3)), crat=0.1); o.data.materials.append(ROCK)
    s = random.uniform(0.03, 0.11); o.scale = tuple(v * s for v in o.scale)
    DEB.append((o, Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized(), random.uniform(0.25, 0.9), random.uniform(0, 6)))
# luz roja de alarma
al = bpy.data.lights.new('alarma', 'POINT'); al.color = (1, 0.05, 0.02); al.energy = 0; al.shadow_soft_size = 0.5
alo = bpy.data.objects.new('alarma', al); sc.collection.objects.link(alo)

# ---------- trayectoria (tubo brillante) ----------
def tubo(name, pts, col, strength=6.0, bev=0.12):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = bev; cu.bevel_resolution = 3
    sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
    for i, p in enumerate(pts): sp.points[i].co = (*p, 1)
    o = bpy.data.objects.new(name, cu); sc.collection.objects.link(o)
    m, nt, out = mat(name); e = N(nt, 'ShaderNodeEmission'); e.inputs['Color'].default_value = col; e.inputs['Strength'].default_value = strength
    link(nt, e.outputs[0], out.inputs['Surface']); cu.materials.append(m); o.visible_shadow = False; return o, cu
P2A, P2B = Vector((95, 24, 12)), Vector((0, 0, 0))
roja, roja_cu = tubo('roja', [tuple(P2A + (P2B - P2A) * (i / 30)) for i in range(31)], (1, 0.08, 0.04, 1), 10, 0.6)
Y4 = -(R + 31.8)
verde, verde_cu = tubo('verde', [(x, Y4, 0) for x in range(-160, 161, 8)], (0.2, 1, 0.35, 1), 8, 0.6)

# ---------- anillo de satélites geoestacionarios (~42 200 km del centro) ----------
RG = 42.2
anillo, _ = tubo('anillo', [(RG * math.cos(a * math.pi / 60), RG * math.sin(a * math.pi / 60), 0) for a in range(121)], (0.5, 0.7, 1, 1), 1.4, 0.12)
SATS = []
sm, snt, sout = mat('sat'); sb = N(snt, 'ShaderNodeBsdfPrincipled', Metallic=0.8, Roughness=0.35); sb.inputs['Base Color'].default_value = (0.8, 0.75, 0.55, 1); link(snt, sb.outputs[0], sout.inputs['Surface'])
pm, pnt, pout = mat('panel'); pb = N(pnt, 'ShaderNodeBsdfPrincipled', Metallic=0.3, Roughness=0.25); pb.inputs['Base Color'].default_value = (0.05, 0.12, 0.45, 1)
pb.inputs['Emission Color'].default_value = (0.2, 0.4, 1, 1); pb.inputs['Emission Strength'].default_value = 0.6; link(pnt, pb.outputs[0], pout.inputs['Surface'])
for i in range(20):
    a = i / 20 * math.pi * 2
    bpy.ops.mesh.primitive_cube_add(size=1.0); b = bpy.context.object; b.scale = (0.9, 0.9, 0.9); b.data.materials.append(sm)
    bpy.ops.mesh.primitive_cube_add(size=1.0); p = bpy.context.object; p.scale = (4.2, 1.0, 0.06); p.data.materials.append(pm); p.parent = b
    b.location = (RG * math.cos(a), RG * math.sin(a), 0); b.rotation_euler = (0, 0, a + math.pi / 2); SATS += [b, p]

# ---------- toma del suelo: colinas de noche, gente mirando, el punto brillante ----------
bpy.ops.mesh.primitive_plane_add(size=900, location=(0, 0, 0)); ground = bpy.context.object
gm, gnt, gout = mat('suelo'); gb = N(gnt, 'ShaderNodeEmission'); gb.inputs['Color'].default_value = (0, 0, 0, 1); link(gnt, gb.outputs[0], gout.inputs['Surface'])
ground.data.materials.append(gm)
HILLS = []
for i, (x, y, r) in enumerate([(-90, 160, 60), (-10, 220, 75), (80, 170, 55), (150, 240, 80), (-170, 230, 70)]):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(x, y, -r * 0.93)); h = bpy.context.object; h.data.materials.append(gm); HILLS.append(h)
GENTE = []
km = gm
for i, (x, h, apunta) in enumerate([(-1.9, 1.7, False), (-0.5, 1.85, True), (0.9, 1.25, False), (2.0, 1.75, False)]):
    y = 6.0 + (i % 2) * 0.6
    bpy.ops.mesh.primitive_cylinder_add(radius=0.24, depth=h * 0.8, location=(x, y, h * 0.4)); c = bpy.context.object; c.data.materials.append(km)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.17, location=(x, y, h * 0.9)); hd = bpy.context.object; hd.data.materials.append(km)
    GENTE += [c, hd]
    if apunta:
        bpy.ops.mesh.primitive_cylinder_add(radius=0.06, depth=0.85, location=(x + 0.22, y, h * 0.98), rotation=(0, math.radians(-38), 0)); ar = bpy.context.object; ar.data.materials.append(km); GENTE.append(ar)
bm, bnt, bout = mat('punto'); be = N(bnt, 'ShaderNodeEmission'); be.inputs['Color'].default_value = (1, 0.95, 0.85, 1); be.inputs['Strength'].default_value = 40; link(bnt, be.outputs[0], bout.inputs['Surface'])
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.9); punto = bpy.context.object; punto.data.materials.append(bm); punto.visible_shadow = False
bpy.ops.mesh.primitive_uv_sphere_add(radius=4.0); halo = bpy.context.object; halo.visible_shadow = False
hm, hnt, hout = mat('halo'); hl = N(hnt, 'ShaderNodeLayerWeight', Blend=0.5); hinv = N(hnt, 'ShaderNodeMath', operation='SUBTRACT'); hinv.inputs[0].default_value = 1.0
hpw = N(hnt, 'ShaderNodeMath', operation='POWER'); hpw.inputs[1].default_value = 4.0; hmul = N(hnt, 'ShaderNodeMath', operation='MULTIPLY'); hmul.inputs[1].default_value = 0.6
he = N(hnt, 'ShaderNodeEmission'); he.inputs['Color'].default_value = (1, 0.9, 0.7, 1); he.inputs['Strength'].default_value = 6; htr = N(hnt, 'ShaderNodeBsdfTransparent'); hms = N(hnt, 'ShaderNodeMixShader')
link(hnt, hl.outputs['Facing'], hinv.inputs[1]); link(hnt, hinv.outputs[0], hpw.inputs[0]); link(hnt, hpw.outputs[0], hmul.inputs[0]); link(hnt, hmul.outputs[0], hms.inputs['Fac'])
link(hnt, htr.outputs[0], hms.inputs[1]); link(hnt, he.outputs[0], hms.inputs[2]); link(hnt, hms.outputs[0], hout.inputs['Surface']); halo.data.materials.append(hm); halo.parent = punto
SUELO = [ground, punto, halo] + HILLS   # la gente se dibuja en 2D encima (Remotion)
for o in GENTE: o.hide_render = True

# ---------- cámara ----------
cam_d = bpy.data.cameras.new('cam'); cam_d.lens = 30; cam_d.clip_end = 2000; cam = bpy.data.objects.new('cam', cam_d); sc.collection.objects.link(cam); sc.camera = cam
tgt = bpy.data.objects.new('tgt', None); sc.collection.objects.link(tgt)
con = cam.constraints.new('TRACK_TO'); con.target = tgt; con.track_axis = 'TRACK_NEGATIVE_Z'; con.up_axis = 'UP_Y'

def key(o, prop, f): o.keyframe_insert(prop, frame=f); ANIM.append(o)
def show(objs, on, f):
    for o in objs:
        o.hide_render = not on; key(o, 'hide_render', f)

def apply(f):
    t = (f - 1) / FPS; s = scene_at(t); u = t - CUT[s]; D = (L[s]['end'] + 0.4) - CUT[s]
    k = clamp(u / D)
    space = s != 'a06'
    show(EARTH_SET, space, f); show(STARS, True, f); show(SUELO, not space, f)
    show([ast], s != 'a06', f); show([d[0] for d in DEB], s == 'a05', f)
    show([roja], s == 'a02', f); show([verde], s == 'a04', f); show([anillo] + SATS, s == 'a04', f)
    WBG.inputs['Strength'].default_value = 0.0 if space else 1.3; WBG.inputs['Strength'].keyframe_insert('default_value', frame=f)
    sl.energy = 4.5 if space else 0.0; key(sl, 'energy', f)
    ast.rotation_euler = (t * 0.35, t * 0.22, t * 0.5); key(ast, 'rotation_euler', f)
    sz = 1.0; A = Vector((30, 0, 4)); al.energy = 0
    if s == 'a01':
        A = Vector((24 - u * 0.5, u * 0.12, 1.5)); sz = 1.1
        cam.location = A + Vector((6.0 - 1.0 * k, -1.2 + 2.0 * k, -1.6)); tgt.location = A + Vector((-6.0, 1.2, 1.4))
        cam_d.lens = 30
    elif s == 'a02':
        A = P2A + (P2B - P2A) * (0.15 + 0.5 * ease(k)); sz = 3.2
        cam.location = Vector((60 - 6 * k, -62 + 6 * k, 22)); tgt.location = Vector((19, 4, 3)); cam_d.lens = 30
        roja_cu.bevel_factor_end = 1.0
    elif s == 'a03':
        A = P2A + (P2B - P2A) * 0.66; sz = 1.3
        ang = -2.2 + 0.6 * k; cam.location = A + Vector((3.6 * math.cos(ang), 3.6 * math.sin(ang), -0.9)); tgt.location = A + Vector((0, 0, 0.3)); cam_d.lens = 28
        al.energy = 900 * (0.55 + 0.45 * math.sin(t * 9)); alo.location = A + Vector((2.5 * math.cos(ang + 0.6), 2.5 * math.sin(ang + 0.6), 1.2))
    elif s == 'a04':
        A = Vector((60 - 80 * ease(k), Y4, 0)); sz = 2.8
        cam.location = Vector((8, -118 + 8 * k, 70 - 6 * k)); tgt.location = Vector((0, -10, 0)); cam_d.lens = 30
    elif s == 'a05':
        A = Vector((-4 + 2 * k, -16, 0)); sz = 1.0
        cam.location = A + Vector((0.6 - 1.2 * k, -4.6 + 0.6 * k, 0.9)); tgt.location = A + Vector((0, 6, 0.7)); cam_d.lens = 26
        for o, dv, sp, ph in DEB:
            r = 1.1 + sp * u * 0.9; o.location = A + dv * r; o.rotation_euler = (t * sp * 2 + ph, t * sp + ph, ph); key(o, 'location', f); key(o, 'rotation_euler', f)
    else:
        cam.location = Vector((0.3, -1.5 - 0.8 * k, 0.55)); tgt.location = Vector((0.2, 60, 24 + 3 * k)); cam_d.lens = 22
        q = clamp((t - CUT['a06']) / (END - CUT['a06']))
        punto.location = Vector((-70 + 120 * q, 150, 70 + 10 * math.sin(q * 3))); key(punto, 'location', f)
    cam_d.keyframe_insert('lens', frame=f)
    st = 1.0 if s != 'a05' else 1.0 + 0.07 * math.sin(t * 2.4)
    ast.location = A; ast.scale = (sz * 1.0 * st, sz * 0.68 / math.sqrt(st), sz * 0.58 / math.sqrt(st)); key(ast, 'location', f); key(ast, 'scale', f)
    key(al, 'energy', f); key(alo, 'location', f); key(cam, 'location', f); key(tgt, 'location', f)
    earth.rotation_euler = (math.radians(23), 0, math.radians(200) + t * 0.02); key(earth, 'rotation_euler', f)
    clouds.rotation_euler = (math.radians(23), 0, math.radians(200) + t * 0.03); key(clouds, 'rotation_euler', f)

a = [x for x in sys.argv[1:] if not x.startswith('--')]
f0, f1 = (int(a[0]), int(a[1])) if len(a) >= 2 else (1, NF)
for f in range(f0, f1 + 1): apply(f)
for o in set(ANIM) | {cam_d, al}:
    ad = getattr(o, 'animation_data', None)
    if ad and ad.action:
        for fc in getattr(ad.action, 'fcurves', []):
            for kp in fc.keyframe_points: kp.interpolation = 'CONSTANT'
sc.frame_start, sc.frame_end = f0, f1
if '--paso2' in sys.argv: sc.frame_step = 2   # solo cuadros impares; engine/blender/intercalar.py rellena los pares (CPU sin GPU)
os.makedirs(f"{ROOT}/remo/public/apophis3d", exist_ok=True)
if '--test' in sys.argv:
    for f in range(f0, f1 + 1):
        sc.frame_set(f); sc.render.filepath = f"/tmp/apo_test_{f:04d}.jpg"; bpy.ops.render.render(write_still=True)
else:
    sc.render.filepath = f"{ROOT}/remo/public/apophis3d/f"; bpy.ops.render.render(animation=True)
print("LISTO", f0, f1)
