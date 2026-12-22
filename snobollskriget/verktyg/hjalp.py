"""Hjälpfunktioner för scenbygget. u = österut längs gatan (X), v = norrut/vänster (Y), z = upp. Meter."""
import bpy, bmesh, math, numpy as np, random
from mathutils import Vector, Matrix, noise
from mathutils.bvhtree import BVHTree
R = random.Random(22)
MAT = {}

def rgb(h, k=1.0):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(k * (x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c) + (1,)

class N:
    """Litet skrivsätt för materialnoder"""
    def __init__(s, namn):
        s.m = bpy.data.materials.new(namn); s.m.use_nodes = True; s.t = s.m.node_tree; s.t.nodes.clear(); s.ut = s.t.nodes.new('ShaderNodeOutputMaterial'); MAT[namn] = s.m
    def __call__(s, typ, inn=None, ut=0, **p):
        n = s.t.nodes.new('ShaderNode' + typ)
        for k, v in p.items(): setattr(n, k, v)
        for k, v in (inn or {}).items():
            i = n.inputs[k]
            if isinstance(v, bpy.types.NodeSocket): s.t.links.new(v, i)
            else: i.default_value = v
        return n.outputs[ut] if ut is not None else n
    def pos(s): return s('NewGeometry', ut='Position')
    def brus(s, skala, detalj=5, rough=.55, vec=None, stretch=None):
        v = vec or s.pos()
        if stretch: v = s('Mapping', {'Vector': v, 'Scale': stretch})
        return s('TexNoise', {'Vector': v, 'Scale': skala, 'Detail': detalj, 'Roughness': rough}, ut='Fac' if 'Fac' in [o.name for o in bpy.data.node_groups] else 0)
    def ramp(s, f, a, b, c0=(0, 0, 0, 1), c1=(1, 1, 1, 1)):
        n = s('ValToRGB', {'Fac': f}, ut=None); e = n.color_ramp.elements; e[0].position, e[1].position = a, b; e[0].color, e[1].color = c0, c1; return n.outputs[0]
    def mix(s, f, a, b, typ='MIX'):
        n = s.t.nodes.new('ShaderNodeMix'); n.data_type = 'RGBA'; n.blend_type = typ
        for i, v in ((0, f), (6, a), (7, b)):
            if isinstance(v, bpy.types.NodeSocket): s.t.links.new(v, n.inputs[i])
            else: n.inputs[i].default_value = v
        return n.outputs[2]
    def math(s, op, a, b=0.0): return s('Math', {0: a, 1: b, 2: 0.0}, operation=op)
    def bump(s, h, styrka=.3, dist=.01): return s('Bump', {'Height': h, 'Strength': styrka, 'Distance': dist})
    def klar(s, sh): s.t.links.new(sh, s.ut.inputs[0]); return s.m
    def frost(s, farg, mangd=1.0, tr=.55):
        """Snöpuder på allt som pekar uppåt"""
        nz = s('SeparateXYZ', {0: s('NewGeometry', ut='Normal')}, ut=2); b = s.brus(9, 4); f = s.math('MULTIPLY_ADD', b, .5); f = s.math('ADD', nz, s.math('MULTIPLY', b, .5)); k = s.ramp(f, tr + .18, tr + .34)
        return s.mix(s.math('MULTIPLY', k, mangd), farg, (.8, .84, .9, 1)), k

def material():
    def enkel(namn, farg, rough=.6, metal=0, brus=.12, skala=4, frost=0, bump=0, bskala=60, spec=.5, coat=0):
        n = N(namn); b = n.ramp(n.brus(skala, 6), .3, .75); c = n.mix(b, tuple(x * (1 - brus) for x in farg[:3]) + (1,), tuple(min(1, x * (1 + brus)) for x in farg[:3]) + (1,))
        if frost: c, _ = n.frost(c, frost)
        i = {'Base Color': c, 'Roughness': rough, 'Metallic': metal, 'Specular IOR Level': spec, 'Coat Weight': coat}
        if bump: i['Normal'] = n.bump(n.brus(bskala, 4), bump, .004)
        return n.klar(n('BsdfPrincipled', i))
    # faluröd panel: solblekt, med fiberriktning och vattenränder nedtill
    def panel(namn, a, b, c3):
        n = N(namn); obj = n('ObjectInfo', ut='Random'); fib = n.brus(14, 8, .65, stretch=(1, 1, .06)); stor = n.brus(.7, 4); isl = n('NewGeometry', ut='Random Per Island')
        c = n.mix(n.ramp(fib, .3, .72), a, b); c = n.mix(n.math('MULTIPLY', n.ramp(stor, .45, .75), .6), c, c3); c = n.mix(n.math('MULTIPLY', isl, .35), c, tuple(x * .55 for x in a[:3]) + (1,))
        z = n('SeparateXYZ', {0: n.pos()}, ut=2); fukt = n.math('SUBTRACT', 1.0, n.math('MULTIPLY', z, 1.3)); fukt = n('Clamp', {0: n.math('MULTIPLY', fukt, n.brus(3, 4))}); c = n.mix(fukt, c, (.75, .8, .88, 1))
        return n.klar(n('BsdfPrincipled', {'Base Color': c, 'Roughness': .82, 'Specular IOR Level': .25, 'Normal': n.bump(fib, .5, .006)}))
    panel('faluror', rgb('#6d1f18'), rgb('#8e2c20'), rgb('#7d3a2c')); panel('gra_panel', rgb('#848b88'), rgb('#a3aaa6'), rgb('#7c807c')); panel('gul_panel', rgb('#b8954f'), rgb('#d6b36c'), rgb('#b99a63'))
    enkel('vit', rgb('#d9d8d2'), .5, brus=.07, skala=7, bump=.15); enkel('vit_grov', rgb('#c9c7bf'), .65, brus=.15, bump=.3)
    enkel('puts_rod', rgb('#8d3b32'), .9, brus=.13, skala=1.2, bump=.55, bskala=130); enkel('puts_gul', rgb('#d3b06a'), .9, brus=.1, skala=1, bump=.5, bskala=130); enkel('puts_ljus', rgb('#b9b3a4'), .9, brus=.1, skala=1, bump=.5, bskala=130)
    enkel('svart_sten', rgb('#1d1f22'), .32, brus=.35, skala=9, bump=.1); enkel('mork_ram', rgb('#15171a'), .35, spec=.6); enkel('jarn', rgb('#1a1c1f'), .42, metal=.6, frost=.6); enkel('galv', rgb('#7e8488'), .4, metal=.9); enkel('plat_rod', rgb('#6b2a20'), .45, metal=.2, brus=.2)
    enkel('tegel_tak', rgb('#6e3527'), .85, brus=.25); enkel('tra', rgb('#6d4a2c'), .7, brus=.35, skala=6, bump=.3, frost=.7); enkel('sockel', rgb('#6a6a68'), .95, brus=.2, bump=.6, bskala=50, frost=.5); enkel('gummi', rgb('#101010'), .85); enkel('rod_lack', rgb('#a3211b'), .35, coat=.4, frost=.5)
    enkel('gran', rgb('#1c3320'), .85, brus=.4, skala=20); enkel('bark', rgb('#3a322b'), .95, brus=.35, skala=8, frost=1.0, bump=.6, bskala=40); enkel('korg', rgb('#5c4630'), .8, brus=.3)
    for i, (f, k) in enumerate([('#4a1216', .5), ('#1b2b45', .5), ('#c9ccd0', .3), ('#23402f', .4)]):
        n = N(f'lack{i}'); n.klar(n('BsdfPrincipled', {'Base Color': rgb(f), 'Roughness': .28, 'Metallic': k, 'Coat Weight': 1.0, 'Coat Roughness': .06, 'Normal': n.bump(n.brus(30, 3), .04, .002)}))
    n = N('bilglas'); n.klar(n('BsdfPrincipled', {'Base Color': (.012, .015, .018, 1), 'Roughness': n.ramp(n.brus(6, 5), .3, .8, (.05,)*3 + (1,), (.5,)*3 + (1,)), 'Specular IOR Level': .7}))
    # tegel
    n = N('tegel'); tc = n('NewGeometry', ut='Position'); xyz = n('SeparateXYZ', {0: tc}, ut=None); cv = n('CombineXYZ', {0: n.math('ADD', xyz.outputs[0], xyz.outputs[1]), 1: xyz.outputs[2]}); b = n('TexBrick', {'Vector': cv, 'Scale': 1.0, 'Brick Width': .26, 'Row Height': .075, 'Mortar Size': .008, 'Color1': rgb('#7b3b2a'), 'Color2': rgb('#97503a'), 'Mortar': rgb('#9a9288')}, ut=None); n.klar(n('BsdfPrincipled', {'Base Color': b.outputs[0], 'Roughness': .9, 'Normal': n.bump(b.outputs[1], -.5, .01)}))
    # fönsterglas: tunt, lite vågigt, släpper igenom ljus utan att kosta strålar
    n = N('glas'); fr = n.math('ADD', n.math('MULTIPLY', n.math('POWER', n('LayerWeight', {0: .5}, ut=1), 4.5), .85), .045); gl = n('BsdfGlossy', {'Color': (.95, .97, 1, 1), 'Roughness': .015, 'Normal': n.bump(n.brus(2.2, 2), .06, .02)}); n.klar(n('MixShader', {0: fr, 1: n('BsdfTransparent', {0: (.93, .96, .95, 1)}), 2: gl}))
    n.t.nodes[-1]
    # snö: mjuk, blågrå i skugga, gnistrar
    def sno(namn, smuts=False):
        n = N(namn); p = n.pos(); fin = n.brus(38, 6, .7); mel = n.brus(6, 4); korn = n('TexVoronoi', {'Vector': p, 'Scale': 420.0}, ut=None)
        c = n.mix(n.ramp(mel, .3, .7), (.80, .84, .90, 1), (.88, .90, .93, 1)); rough = .62; h = n.math('ADD', n.math('MULTIPLY', fin, .7), n.math('MULTIPLY', mel, .9))
        if smuts:
            a = n('Attribute', attribute_name='slask', ut='Fac'); a = n.math('ADD', a, n.math('MULTIPLY', n.math('SUBTRACT', n.brus(11, 6, .7), .5), .55)); k = n.ramp(a, .32, .62); c = n.mix(k, c, n.mix(n.ramp(n.brus(24, 5), .35, .65), rgb('#6e737c'), rgb('#aab0ba'))); k2 = n.ramp(a, .72, .92); c = n.mix(k2, c, rgb('#23262b')); rough = n.math('SUBTRACT', .66, n.math('MULTIPLY', k, .38))
        h = n.math('ADD', h, n.math('MULTIPLY', n.brus(150, 3, .7), .28)); n1 = n.bump(h, .8, .02); glitter = n.math('GREATER_THAN', n('SeparateColor', {0: korn.outputs[1]}, ut=0), .985)
        s = n('BsdfPrincipled', {'Base Color': c, 'Roughness': rough, 'Normal': n1, 'Subsurface Weight': 0.0, 'Sheen Weight': .15}); g = n('BsdfGlossy', {'Color': (1, 1, 1, 1), 'Roughness': .25, 'Normal': n('VectorMath', {0: korn.outputs[1], 1: (.5, .5, -.1)}, operation='SUBTRACT')}); return n.klar(n('MixShader', {0: n.math('MULTIPLY', glitter, .5), 1: s, 2: g}))
    sno('sno'); sno('vag', True)
    n = N('is'); n.klar(n('MixShader', {0: .35, 1: n('BsdfPrincipled', {'Base Color': (.75, .86, .95, 1), 'Roughness': .08, 'Specular IOR Level': .8}), 2: n('BsdfTransparent', {0: (.85, .93, 1, 1)})}))
    def glod(namn, farg, k): n = N(namn); return n.klar(n('Emission', {0: farg, 1: k}))
    glod('ljus_varm', (1, .50, .17, 1), 34); glod('ljus_led', (1, .55, .21, 1), 20); glod('lampa', (1, .60, .28, 1), 260); glod('taklampa', (1, .62, .32, 1), 8); glod('butik', (1, .78, .52, 1), 9); glod('rumslampa', (1, .60, .28, 1), 75); glod('stjarna', (1, .38, .11, 1), 3.2); glod('roda', (1, .06, .03, 1), 25); glod('ljusa_sma', (1, .66, .34, 1), 30)
    # rum bakom fönstren
    for i, f in enumerate(['#c9b28c', '#a8b5a4', '#c28f6c', '#d8cdb6', '#8d9bb0']): enkel(f'rum{i}', rgb(f), .9, brus=.08)
    n = N('gardin'); n.klar(n('MixShader', {0: .55, 1: n('BsdfDiffuse', {0: (.82, .78, .7, 1)}), 2: n('BsdfTranslucent', {0: (.85, .78, .66, 1)})}))
    n = N('varor'); hsv = n('CombineColor', {0: n('NewGeometry', ut='Random Per Island'), 1: .55, 2: .55}, mode='HSV'); n.klar(n('BsdfPrincipled', {'Base Color': hsv, 'Roughness': .5}))
    n = N('skylt_vit'); n.klar(n('MixShader', {0: .5, 1: n('BsdfDiffuse', {0: (.85, .84, .8, 1)}), 2: n('Emission', {0: (1, .80, .56, 1), 1: .55})}))
    enkel('text_mork', rgb('#17191d'), .5); enkel('text_ljus', rgb('#e9dfc4'), .5); n = N('text_glod'); n.klar(n('Emission', {0: (1, .7, .38, 1), 1: 9}))
    # avlägsna hus: rutnät av fönster, vissa tända
    enkel('fjarran', rgb('#575a60'), .9, frost=.4)

# ---- former ----
HOG = {}
def _in(mat): return HOG.setdefault(mat, ([], []))
def box(mat, x0, x1, y0, y1, z0, z1, rot=None):
    v, f = _in(mat); i = len(v); p = [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]
    if rot: p = [tuple(rot @ Vector(q)) for q in p]
    v += p; f += [tuple(i + k for k in q) for q in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3))]
def quad(mat, a, b, c, d): v, f = _in(mat); i = len(v); v += [a, b, c, d]; f.append((i, i + 1, i + 2, i + 3))
def ror(mat, a, b, r0, r1=None, n=8):
    r1 = r0 if r1 is None else r1; a, b = Vector(a), Vector(b); d = (b - a); 
    if d.length < 1e-6: return
    q = d.to_track_quat('Z', 'Y').to_matrix(); v, f = _in(mat); i = len(v)
    for p, r in ((a, r0), (b, r1)): v += [tuple(p + q @ Vector((math.cos(k / n * 6.2832) * r, math.sin(k / n * 6.2832) * r, 0))) for k in range(n)]
    f += [(i + k, i + (k + 1) % n, i + n + (k + 1) % n, i + n + k) for k in range(n)]; f += [tuple(i + n - 1 - k for k in range(n)), tuple(i + n + k for k in range(n))]
def klot(mat, c, r, n=8, sq=(1, 1, 1)):
    v, f = _in(mat); i = len(v); m = n // 2 + 1
    for a in range(m + 1):
        for b in range(n): t, p = a / m * math.pi, b / n * 6.2832; v.append((c[0] + r * sq[0] * math.sin(t) * math.cos(p), c[1] + r * sq[1] * math.sin(t) * math.sin(p), c[2] + r * sq[2] * math.cos(t)))
    for a in range(m):
        for b in range(n): f.append((i + a * n + b, i + (a + 1) * n + b, i + (a + 1) * n + (b + 1) % n, i + a * n + (b + 1) % n))
def natverk(namn, v, f, mat, slat=False, attr=None):
    me = bpy.data.meshes.new(namn); me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new(namn, me); bpy.context.collection.objects.link(o); me.materials.append(MAT[mat])
    if slat: me.shade_smooth()
    if attr is not None: a = me.attributes.new('slask', 'FLOAT', 'POINT'); a.data.foreach_set('value', attr)
    return o
FASA = {'vit': .006, 'vit_grov': .006, 'mork_ram': .004, 'faluror': .004, 'gra_panel': .003, 'gul_panel': .003, 'tra': .004}
MJUK = {'ljus_varm', 'lampa', 'jarn', 'bark', 'gummi', 'galv', 'korg'}
def tom(prefix):
    """Gör objekt av allt som samlats"""
    ut = []
    for m, (v, f) in list(HOG.items()):
        o = natverk(prefix + '_' + m, v, f, m); ut.append(o)
        if m in FASA: b = o.modifiers.new('fas', 'BEVEL'); b.width = FASA[m]; b.segments = 1; b.limit_method = 'ANGLE'
        if m in MJUK: o.data.shade_smooth_by_angle(angle=.7) if hasattr(o.data, 'shade_smooth_by_angle') else None
    HOG.clear(); return ut
def text(t, x, y, z, stl, mat, vand='s', djup=.012, font=None):
    c = bpy.data.curves.new(t, 'FONT'); c.body = t; c.size = stl; c.extrude = djup; c.align_x = 'CENTER'; c.align_y = 'CENTER'
    if font: c.font = bpy.data.fonts.load(font, check_existing=True)
    o = bpy.data.objects.new('txt_' + t, c); bpy.context.collection.objects.link(o); c.materials.append(MAT[mat]); o.location = (x, y, z); o.rotation_euler = {'s': (math.pi / 2, 0, 0), 'n': (math.pi / 2, 0, math.pi), 'v': (math.pi / 2, 0, -math.pi / 2)}[vand]; return o

# ---- brus i numpy ----
def _vb(x, y, fro=0):
    xi, yi = np.floor(x).astype(np.int64), np.floor(y).astype(np.int64); xf, yf = x - xi, y - yi; xf, yf = xf * xf * (3 - 2 * xf), yf * yf * (3 - 2 * yf)
    def h(a, b): q = (a * 374761393 + b * 668265263 + fro * 974711) & 0x7fffffff; q = ((q ^ (q >> 13)) * 1274126177) & 0x7fffffff; return ((q ^ (q >> 16)) & 0xffff) / 65535
    return (h(xi, yi) * (1 - xf) + h(xi + 1, yi) * xf) * (1 - yf) + (h(xi, yi + 1) * (1 - xf) + h(xi + 1, yi + 1) * xf) * yf
def fbm(x, y, o=5, g=.5, fro=0):
    s, a, n = 0, 1, 0
    for i in range(o): s = s + a * _vb(x * 2 ** i, y * 2 ** i, fro + i * 17); n += a; a *= g
    return s / n
def rutnat(namn, X, Y, Z, mat, slask=None, mask=None):
    n, m = X.shape; v = np.stack([X, Y, Z], -1).reshape(-1, 3); i = np.arange(n * m).reshape(n, m); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4)
    if mask is not None: f = f[mask.reshape(-1)]
    me = bpy.data.meshes.new(namn); me.vertices.add(len(v)); me.vertices.foreach_set('co', v.ravel().astype(np.float32)); me.loops.add(f.size); me.loops.foreach_set('vertex_index', f.ravel().astype(np.int32)); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(0, f.size, 4, dtype=np.int32)); me.update(calc_edges=True); me.shade_smooth()
    o = bpy.data.objects.new(namn, me); bpy.context.collection.objects.link(o); me.materials.append(MAT[mat])
    if slask is not None: a = me.attributes.new('slask', 'FLOAT', 'POINT'); a.data.foreach_set('value', slask.reshape(-1).astype(np.float32))
    return o

def snolager(namn, objekt, u0, u1, v0, v1, steg=.04, tjock=.16, brant=1.1, zmin=.25, fro=3, ztak=30):
    """Låter snö lägga sig på allt som ses uppifrån, med rundade kanter och lite överhäng"""
    dg = bpy.context.evaluated_depsgraph_get(); vs, fs = [], []
    for o in objekt:
        e = o.evaluated_get(dg); me = e.to_mesh(); k = len(vs); mw = o.matrix_world; vs += [mw @ x.co for x in me.vertices]; fs += [tuple(k + i for i in p.vertices) for p in me.polygons]; e.to_mesh_clear()
    b = BVHTree.FromPolygons(vs, fs); xs, ys = np.arange(u0, u1, steg), np.arange(v0, v1, steg); H = np.full((len(xs), len(ys)), -9.0); ner = Vector((0, 0, -1))
    for i, x in enumerate(xs):
        for j, y in enumerate(ys):
            r = b.ray_cast(Vector((x, y, ztak)), ner)
            if r[0] is not None and r[0].z > zmin: H[i, j] = r[0].z
    ok = H > -1; hopp = steg * brant * 1.6 + .02; P = np.pad(H, 1, constant_values=-9); kant = np.zeros_like(ok)
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)): kant |= (H - P[1 + dx:P.shape[0] - 1 + dx, 1 + dy:P.shape[1] - 1 + dy]) > hopp
    d = np.where(kant | ~ok, 0.0, 99.0); maxs = max(3, int(tjock * 1.3 / steg))
    for k in range(maxs):
        Q = np.pad(d, 1, constant_values=0); m = np.minimum.reduce([Q[2:, 1:-1], Q[:-2, 1:-1], Q[1:-1, 2:], Q[1:-1, :-2]]) + 1; d = np.minimum(d, m)
    X, Y = np.meshgrid(xs, ys, indexing='ij'); q = np.clip(d / maxs, 0, 1); T = tjock * np.sqrt(np.clip(1 - (1 - q) ** 2, 0, 1)) * (.72 + .56 * fbm(X * 1.1, Y * 1.1, 4, .5, fro)); Z = np.where(ok, H + T + .004, 0)
    # kantens yttersta punkter dras utåt och neråt till en läpp
    f = ok[:-1, :-1] & ok[1:, :-1] & ok[1:, 1:] & ok[:-1, 1:]; hi = np.maximum.reduce([H[:-1, :-1], H[1:, :-1], H[1:, 1:], H[:-1, 1:]]); lo = np.minimum.reduce([H[:-1, :-1], H[1:, :-1], H[1:, 1:], H[:-1, 1:]]); f &= (hi - lo) < hopp
    return rutnat(namn, X, Y, Z, 'sno', mask=f)
