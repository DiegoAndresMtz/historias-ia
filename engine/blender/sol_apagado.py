# Tomas 3D (Blender, Cycles CPU) del panel de espacio de «El Sol se apagó». Uso:
#   python3 engine/blender/sol_apagado.py [frame_ini frame_fin] [--test]
# Salida: remo/public/sol3d/f0001.jpg … (30 cuadros por segundo, uno por cuadro del video). Sincronizado con remo/src/data/sol_apagado_p1.json.
import bpy, json, math, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TL = json.load(open(f"{ROOT}/remo/src/data/sol_apagado_p1.json"))
L = {l['scene']: l for l in TL['lines']}
def word(sc, pre, end=False):
    for w in L[sc]['words']:
        if w[0].startswith(pre): return w[2] if end else w[1]
    raise KeyError(pre)
def clamp(x, a=0., b=1.): return max(a, min(b, x))
def ease(x): x = clamp(x); return x * x * (3 - 2 * x)
def ramp(t, t0, d): return ease((t - t0) / d)
def interp(t, k):
    if t <= k[0][0]: return k[0][1]
    for i in range(1, len(k)):
        if t < k[i][0]: return k[i-1][1] + (k[i][1] - k[i-1][1]) * (t - k[i-1][0]) / (k[i][0] - k[i-1][0])
    return k[-1][1]
FPS = 30; END = TL["END"]; NF = int(round(END * FPS))   # 30 cuadros por segundo, uno por cuadro del video
SEC = [[0, 0], [L['s02']['start'] - 0.3, 22], [word('s02', 'cinco'), 300], [L['s02']['end'], 430], [word('s03', 'ocho'), 480], [word('s03', 'segundos', True), 500]]
OFF = word('s03', 'apaga.') - 0.15
CUT = {s: (0 if s == 's01' else L[s]['start'] - 0.4) for s in L}
def scene_at(t):
    cur = 's01'
    for s in ['s01', 's02', 's03', 's04', 's05', 's06', 's07']:
        if t >= CUT[s]: cur = s
    return cur
def state(t):
    s = scene_at(t)
    p = clamp(interp(t, SEC) / 500); sun_on = 0.; beam_full = 0.
    if s in ('s04', 's05'): p = 1.
    if s == 's06': p = 0.; sun_on = 1.; beam_full = 1.
    if s == 's07': p = 0.; sun_on = 1. if math.sin(t * 9) > 0 else 0.; beam_full = sun_on
    earth_lit = 1. if (t < OFF + 0.05 or s in ('s06', 's07')) else 0.
    moon_off = ramp(t, word('s04', 'Luna,') + 0.15, 0.5) if s in ('s04', 's05') else (1. if s == 's05' else 0.)
    if s == 's04' or s == 's05': pass
    if s in ('s06', 's07'): moon_off = 0.
    ice = ramp(t, word('s05', 'tercero,') - 0.1, 1.2) * 0.85 + ramp(t, word('s05', 'veinte') - 0.2, 0.8) * 0.15 if s == 's05' else 0.
    return dict(s=s, p=p, sun_on=sun_on, beam_full=beam_full, earth_lit=earth_lit, moon_off=moon_off, ice=ice)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 8; sc.cycles.use_adaptive_sampling = True
sc.cycles.use_denoising = True; sc.cycles.max_bounces = 2; sc.cycles.diffuse_bounces = 1; sc.cycles.glossy_bounces = 1; sc.cycles.transparent_max_bounces = 6
sc.render.use_persistent_data = True
sc.render.resolution_x, sc.render.resolution_y = 612, 312       # panel de 1020×520 a 0,6
sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 92
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'
sc.render.fps = FPS

def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); return m, nt, out
def N(nt, kind, **kw):
    n = nt.nodes.new(kind)
    for k, v in kw.items():
        if k in n.inputs: n.inputs[k].default_value = v
        else: setattr(n, k, v)
    return n
def link(nt, a, b): nt.links.new(a, b)

# ---------- mundo: estrellas ----------
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; wn = w.node_tree; wn.nodes.clear()
wo = wn.nodes.new('ShaderNodeOutputWorld'); bg = wn.nodes.new('ShaderNodeBackground')
tc = wn.nodes.new('ShaderNodeTexCoord'); vo = wn.nodes.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value = 420
vo.feature = 'DISTANCE_TO_EDGE' if False else 'F1'
cr = wn.nodes.new('ShaderNodeMapRange'); cr.inputs['From Min'].default_value = 0.0; cr.inputs['From Max'].default_value = 0.09; cr.inputs['To Min'].default_value = 6.0; cr.inputs['To Max'].default_value = 0.0
vo2 = wn.nodes.new('ShaderNodeTexNoise'); vo2.inputs['Scale'].default_value = 3
mul = wn.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'
wn.links.new(tc.outputs['Generated'], vo.inputs['Vector']); wn.links.new(vo.outputs['Distance'], cr.inputs['Value'])
wn.links.new(cr.outputs['Result'], mul.inputs[0]); wn.links.new(vo2.outputs['Fac'], mul.inputs[1])
bg.inputs['Color'].default_value = (0.75, 0.82, 1, 1); wn.links.new(mul.outputs[0], bg.inputs['Strength']); wn.links.new(bg.outputs[0], wo.inputs[0])

# estrellas: puntitos emisivos lejanos
import random; random.seed(7)
stm, stn, sto = mat('star'); se_ = N(stn, 'ShaderNodeEmission'); se_.inputs['Color'].default_value = (0.85, 0.9, 1, 1); se_.inputs['Strength'].default_value = 8; link(stn, se_.outputs[0], sto.inputs['Surface'])
bpy.ops.mesh.primitive_ico_sphere_add(radius=0.05, subdivisions=1); st0 = bpy.context.object; st0.data.materials.append(stm); st0.location = (0, 40, 0)
for i in range(420):
    o = st0.copy(); sc.collection.objects.link(o); r = 0.5 + random.random() * 1.3
    o.location = (random.uniform(-60, 60), random.uniform(25, 45), random.uniform(-30, 30)); o.scale = (r, r, r)
# ---------- el Sol ----------
SUNP = (-6.2, 0, 0.3)
bpy.ops.mesh.primitive_uv_sphere_add(radius=2.1, location=SUNP, segments=64, ring_count=32); sun = bpy.context.object; bpy.ops.object.shade_smooth()
m, nt, out = mat('sun'); tx = N(nt, 'ShaderNodeTexNoise', Scale=6.0, Detail=8.0); ramp_ = N(nt, 'ShaderNodeValToRGB')
ramp_.color_ramp.elements[0].color = (1, 0.35, 0.02, 1); ramp_.color_ramp.elements[1].color = (1, 0.92, 0.55, 1)
em = N(nt, 'ShaderNodeEmission'); dead = N(nt, 'ShaderNodeEmission'); lw = N(nt, 'ShaderNodeLayerWeight', Blend=0.35)
dcol = N(nt, 'ShaderNodeMixRGB'); dcol.inputs['Color1'].default_value = (0.01, 0.005, 0.005, 1); dcol.inputs['Color2'].default_value = (0.5, 0.06, 0.02, 1)
mixs = N(nt, 'ShaderNodeMixShader'); sun_mix = mixs
link(nt, tx.outputs['Fac'], ramp_.inputs['Fac']); link(nt, ramp_.outputs['Color'], em.inputs['Color']); em.inputs['Strength'].default_value = 9
dpw = N(nt, 'ShaderNodeMath', operation='POWER'); dpw.inputs[1].default_value = 5.0; link(nt, lw.outputs['Facing'], dpw.inputs[0]); link(nt, dpw.outputs[0], dcol.inputs['Fac']); link(nt, dcol.outputs[0], dead.inputs['Color']); dead.inputs['Strength'].default_value = 2.2
link(nt, dead.outputs[0], mixs.inputs[1]); link(nt, em.outputs[0], mixs.inputs[2]); link(nt, mixs.outputs[0], out.inputs['Surface'])
sun.data.materials.append(m)
# halo (corona falsa)
halos = []
for r, a in [(2.6, 0.5), (3.3, 0.22)]:
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=SUNP, segments=48, ring_count=24); h = bpy.context.object; bpy.ops.object.shade_smooth()
    m, nt, out = mat('halo'); lw = N(nt, 'ShaderNodeLayerWeight', Blend=0.7); pw = N(nt, 'ShaderNodeMath', operation='POWER'); pw.inputs[1].default_value = 3.0
    inv = N(nt, 'ShaderNodeMath', operation='SUBTRACT'); inv.inputs[0].default_value = 1.0
    e = N(nt, 'ShaderNodeEmission'); e.inputs['Color'].default_value = (1, 0.6, 0.15, 1); tr = N(nt, 'ShaderNodeBsdfTransparent'); ms = N(nt, 'ShaderNodeMixShader'); amt = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); amt.inputs[1].default_value = a
    link(nt, lw.outputs['Facing'], inv.inputs[1]); link(nt, inv.outputs[0], pw.inputs[0]); link(nt, pw.outputs[0], amt.inputs[0]); link(nt, amt.outputs[0], ms.inputs['Fac'])
    e.inputs['Strength'].default_value = 3; link(nt, tr.outputs[0], ms.inputs[1]); link(nt, e.outputs[0], ms.inputs[2]); link(nt, ms.outputs[0], out.inputs['Surface'])
    h.data.materials.append(m); h.visible_shadow = False; halos.append((h, amt, a))
sunlight = bpy.data.lights.new('sunL', 'POINT'); sunlight.energy = 9000; sunlight.shadow_soft_size = 2.0
slo = bpy.data.objects.new('sunL', sunlight); slo.location = SUNP; sc.collection.objects.link(slo)
moonlight = bpy.data.lights.new('moonL', 'POINT'); moonlight.energy = 9000; moonlight.shadow_soft_size = 2.0
mlo = bpy.data.objects.new('moonL', moonlight); mlo.location = SUNP; sc.collection.objects.link(mlo)

# ---------- la Tierra ----------
EP = (5.6, 0, 0.35)
bpy.ops.mesh.primitive_uv_sphere_add(radius=1.05, location=EP, segments=96, ring_count=48); earth = bpy.context.object; bpy.ops.object.shade_smooth()
m, nt, out = mat('earth'); tc = N(nt, 'ShaderNodeTexCoord'); ns = N(nt, 'ShaderNodeTexNoise', Scale=2.6, Detail=10.0, Roughness=0.6)
land = N(nt, 'ShaderNodeValToRGB'); land.color_ramp.interpolation = 'CONSTANT'
land.color_ramp.elements[0].color = (0.02, 0.12, 0.45, 1); land.color_ramp.elements[1].position = 0.53; land.color_ramp.elements[1].color = (0.12, 0.38, 0.1, 1)
e2 = land.color_ramp.elements.new(0.62); e2.color = (0.45, 0.36, 0.18, 1)
cl = N(nt, 'ShaderNodeTexNoise', Scale=5.0, Detail=6.0); clr = N(nt, 'ShaderNodeValToRGB'); clr.color_ramp.elements[0].position = 0.55; clr.color_ramp.elements[0].color = (0, 0, 0, 1); clr.color_ramp.elements[1].position = 0.72
mixc = N(nt, 'ShaderNodeMixRGB'); mixc.inputs['Color2'].default_value = (1, 1, 1, 1)
icem = N(nt, 'ShaderNodeMixRGB'); icem.inputs['Color2'].default_value = (0.86, 0.93, 1, 1); ice_node = icem
bs = N(nt, 'ShaderNodeBsdfPrincipled'); bs.inputs['Roughness'].default_value = 0.6
# luces de ciudades en el lado de noche
cv = N(nt, 'ShaderNodeTexVoronoi', Scale=60.0); cth = N(nt, 'ShaderNodeMath', operation='LESS_THAN'); cth.inputs[1].default_value = 0.09
lmask = N(nt, 'ShaderNodeMath', operation='GREATER_THAN'); lmask.inputs[1].default_value = 0.53
cm = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); city_amt = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); city_amt.inputs[1].default_value = 0.0
link(nt, tc.outputs['Object'], ns.inputs['Vector']); link(nt, ns.outputs['Fac'], land.inputs['Fac'])
link(nt, tc.outputs['Object'], cl.inputs['Vector']); link(nt, cl.outputs['Fac'], clr.inputs['Fac'])
link(nt, land.outputs['Color'], mixc.inputs['Color1']); link(nt, clr.outputs['Color'], mixc.inputs['Fac'])
link(nt, mixc.outputs[0], icem.inputs['Color1']); link(nt, icem.outputs[0], bs.inputs['Base Color'])
link(nt, tc.outputs['Object'], cv.inputs['Vector']); link(nt, cv.outputs['Distance'], cth.inputs[0]); link(nt, ns.outputs['Fac'], lmask.inputs[0])
link(nt, cth.outputs[0], cm.inputs[0]); link(nt, lmask.outputs[0], cm.inputs[1]); link(nt, cm.outputs[0], city_amt.inputs[0])
bs.inputs['Emission Color'].default_value = (1, 0.7, 0.3, 1); link(nt, city_amt.outputs[0], bs.inputs['Emission Strength'])
link(nt, bs.outputs[0], out.inputs['Surface']); earth.data.materials.append(m)
# atmósfera
bpy.ops.mesh.primitive_uv_sphere_add(radius=1.14, location=EP, segments=64, ring_count=32); atm = bpy.context.object; bpy.ops.object.shade_smooth()
m, nt, out = mat('atm'); lw = N(nt, 'ShaderNodeLayerWeight', Blend=0.6); e = N(nt, 'ShaderNodeEmission'); e.inputs['Color'].default_value = (0.3, 0.6, 1, 1); atm_e = e
tr = N(nt, 'ShaderNodeBsdfTransparent'); ms = N(nt, 'ShaderNodeMixShader'); ainv = N(nt, 'ShaderNodeMath', operation='SUBTRACT'); ainv.inputs[0].default_value = 1.0; apw = N(nt, 'ShaderNodeMath', operation='POWER'); apw.inputs[1].default_value = 4.0
apw.inputs[1].default_value = 3.0; link(nt, lw.outputs['Facing'], apw.inputs[0]); link(nt, apw.outputs[0], ms.inputs['Fac']); link(nt, tr.outputs[0], ms.inputs[1]); link(nt, e.outputs[0], ms.inputs[2]); link(nt, ms.outputs[0], out.inputs['Surface'])
atm.data.materials.append(m); atm.visible_shadow = False
# la Luna
MP = (4.9, -0.6, -1.25)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.28, location=MP, segments=48, ring_count=24); moon = bpy.context.object; bpy.ops.object.shade_smooth()
m, nt, out = mat('moon'); n2 = N(nt, 'ShaderNodeTexNoise', Scale=9.0, Detail=6.0); r2 = N(nt, 'ShaderNodeValToRGB'); r2.color_ramp.elements[0].color = (0.35, 0.34, 0.33, 1); r2.color_ramp.elements[1].color = (0.85, 0.84, 0.8, 1)
b2 = N(nt, 'ShaderNodeBsdfPrincipled'); link(nt, n2.outputs['Fac'], r2.inputs['Fac']); link(nt, r2.outputs['Color'], b2.inputs['Base Color']); link(nt, b2.outputs[0], out.inputs['Surface'])
moon.data.materials.append(m)
fill = bpy.data.lights.new('fill', 'AREA'); fill.energy = 0; fill.size = 6; fill.color = (0.6, 0.75, 1.0)
flo = bpy.data.objects.new('fill', fill); flo.location = (5.6, -8, 3); flo.rotation_euler = (1.2, 0, 0); sc.collection.objects.link(flo)
# enlace de luces: moonL solo ilumina la Luna; sunL todo menos la Luna
cm_ = bpy.data.collections.new('soloLuna'); cm_.objects.link(moon)
mlo.light_linking.receiver_collection = cm_
ce = bpy.data.collections.new('sinLuna'); [ce.objects.link(o) for o in (earth, atm)]
slo.light_linking.receiver_collection = ce; flo.light_linking.receiver_collection = ce

# ---------- la última luz: haz + fotones ----------
bpy.ops.mesh.primitive_cylinder_add(radius=1.0, depth=1.0, vertices=48, rotation=(0, math.pi / 2, 0)); beam = bpy.context.object
m, nt, out = mat('beam'); e = N(nt, 'ShaderNodeEmission'); e.inputs['Color'].default_value = (1, 0.75, 0.25, 1); e.inputs['Strength'].default_value = 3.5
tr = N(nt, 'ShaderNodeBsdfTransparent'); ms = N(nt, 'ShaderNodeMixShader'); lw = N(nt, 'ShaderNodeLayerWeight', Blend=0.5)
inv = N(nt, 'ShaderNodeMath', operation='SUBTRACT'); inv.inputs[0].default_value = 1.0; sc2 = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); sc2.inputs[1].default_value = 0.0; beam_amt = sc2
fpw = N(nt, 'ShaderNodeMath', operation='POWER'); fpw.inputs[1].default_value = 2.5; f2 = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); f2.inputs[1].default_value = 0.22
binv = N(nt, 'ShaderNodeMath', operation='SUBTRACT'); binv.inputs[0].default_value = 1.0; link(nt, lw.outputs['Facing'], binv.inputs[1]); link(nt, binv.outputs[0], fpw.inputs[0]); f2.inputs[1].default_value = 0.2; link(nt, fpw.outputs[0], f2.inputs[0]); link(nt, f2.outputs[0], ms.inputs['Fac'])
link(nt, tr.outputs[0], ms.inputs[1]); link(nt, e.outputs[0], ms.inputs[2]); link(nt, ms.outputs[0], out.inputs['Surface']); beam.data.materials.append(m)
beam.visible_shadow = False
ph = []
pm, pnt, pout = mat('ph'); pe = N(pnt, 'ShaderNodeEmission'); pe.inputs['Color'].default_value = (1, 0.97, 0.8, 1); pe.inputs['Strength'].default_value = 12; link(pnt, pe.outputs[0], pout.inputs['Surface'])
for i in range(14):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.07, segments=12, ring_count=6); o = bpy.context.object; o.data.materials.append(pm); o.visible_shadow = False; ph.append(o)

# ---------- cámara ----------
cam_d = bpy.data.cameras.new('cam'); cam_d.lens = 32; cam = bpy.data.objects.new('cam', cam_d); sc.collection.objects.link(cam); sc.camera = cam
tgt = bpy.data.objects.new('tgt', None); sc.collection.objects.link(tgt)
con = cam.constraints.new('TRACK_TO'); con.target = tgt; con.track_axis = 'TRACK_NEGATIVE_Z'; con.up_axis = 'UP_Y'
def cam_at(t, s):
    t0 = CUT[s]; u = t - t0
    if s == 's01': return (0, -17.5 + u * 0.35, 3.2), (0, 0, 0.3)
    if s == 's02': return (-1 + u * 0.4, -15.5, 2.6), (0.5 + u * 0.3, 0, 0.3)
    if s == 's03': k = ease(u / 3.5); return (2.5 + 1.8 * k, -12 + 3.0 * k, 0.9 - 0.5 * k), (3.5 + 1.9 * k, 0, 0.0 - 0.1 * k)
    if s == 's04': return (4.2 + u * 0.08, -8.6 + u * 0.15, -0.3), (5.2, -0.3, -0.35)
    if s == 's05': k = ease(u / 4.5); return (5.0 + 0.3 * k, -7.0 + 1.6 * k, 1.0), (5.6, 0, 0.3)
    if s == 's06': return (0.5 - u * 0.3, -17 + u * 0.2, 3.0), (0, 0, 0.3)
    k = ease(u / 2.0); return (-3.0 - 1.5 * k, -11 + 2.5 * k, 1.6), (-6.2, 0, 0.3)

def apply(f):
    t = (f - 1) / FPS; st = state(t); s = st['s']
    on = st['sun_on']
    sun_mix.inputs['Fac'].default_value = on; sun_mix.inputs['Fac'].keyframe_insert('default_value', frame=f)
    for h, amt, a in halos:
        amt.inputs[1].default_value = a * on; amt.inputs[1].keyframe_insert('default_value', frame=f)
    sunlight.energy = 9000 * st['earth_lit']; sunlight.keyframe_insert('energy', frame=f)
    moonlight.energy = 9000 * (1 - st['moon_off']) * (1 if (st['earth_lit'] > 0 or s in ('s03', 's04', 's05')) else 0); moonlight.keyframe_insert('energy', frame=f)
    city_amt.inputs[1].default_value = (0.0 if s in ('s06', 's07') else 7.0 * (1 - st['ice'])); city_amt.inputs[1].keyframe_insert('default_value', frame=f)
    fill.energy = 25 + 700 * st['ice'] if st['earth_lit'] == 0 else 0; fill.keyframe_insert('energy', frame=f)
    ice_node.inputs['Fac'].default_value = 0.8 * st['ice']; ice_node.inputs['Fac'].keyframe_insert('default_value', frame=f)
    atm_e.inputs['Strength'].default_value = 1.6 * st['earth_lit'] + 0.25; atm_e.inputs['Strength'].keyframe_insert('default_value', frame=f)
    earth.rotation_euler = (0.35, 0, t * 0.12); earth.keyframe_insert('rotation_euler', frame=f)
    # haz: de la cola (x0) a la Tierra
    xs, xe = SUNP[0] + 2.1, EP[0] - 1.05
    x0 = xs if st['beam_full'] > 0 else xs + (xe - xs) * st['p']
    vis = (st['beam_full'] > 0) or (st['p'] < 0.999 and s in ('s01', 's02', 's03'))
    L_ = max(0.01, xe - x0); beam.location = ((x0 + xe) / 2, 0, 0.32); beam.scale = (0.75 if vis else 0.001, 0.75 if vis else 0.001, L_)
    beam.keyframe_insert('location', frame=f); beam.keyframe_insert('scale', frame=f)
    for i, o in enumerate(ph):
        q = ((t * 0.55 + i / len(ph)) % 1.0); x = x0 + (xe - x0) * q
        o.location = (x, math.sin(i * 2.3) * 0.6, 0.32 + math.cos(i * 1.7) * 0.6) if vis else (0, 0, -50)
        o.keyframe_insert('location', frame=f)
    (cx, cy, cz), (tx_, ty, tz) = cam_at(t, s)
    cam.location = (cx, cy, cz); cam.keyframe_insert('location', frame=f); tgt.location = (tx_, ty, tz); tgt.keyframe_insert('location', frame=f)

a = [x for x in sys.argv[1:] if not x.startswith('--')]
f0, f1 = (int(a[0]), int(a[1])) if len(a) >= 2 else (1, NF)
for f in range(f0, f1 + 1): apply(f)
for o in bpy.data.objects:
    if o.animation_data and o.animation_data.action:
        for fc in getattr(o.animation_data.action, 'fcurves', []):
            for kp in fc.keyframe_points: kp.interpolation = 'CONSTANT'
sc.frame_start, sc.frame_end = f0, f1
os.makedirs(f"{ROOT}/remo/public/sol3d", exist_ok=True)
if '--test' in sys.argv:
    for f in range(f0, f1 + 1):
        sc.frame_set(f); sc.render.filepath = f"/tmp/sol3d_test_{f:04d}.jpg"; bpy.ops.render.render(write_still=True)
else:
    sc.render.filepath = f"{ROOT}/remo/public/sol3d/f"; bpy.ops.render.render(animation=True)
print("LISTO", f0, f1)
