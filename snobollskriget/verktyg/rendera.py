"""python rendera.py UT.exr u v h  yaw0 yaw1  pitch0 pitch1  bredd  samples [persp fov]"""
import sys, time, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gata, bpy, math; from mathutils import Vector
a = [x for x in sys.argv[1:] if x[:2] != '--']; t = time.time(); ut = a[0]; u, v, h, y0, y1, p0, p1, W, spp = map(float, a[1:10]); persp = len(a) > 10
blend = '/tmp/gata.blend'
if os.path.exists(blend) and '--om' not in sys.argv: (bpy.ops.wm.open_mainfile(filepath=blend), gata.MAT.update({m.name: m for m in bpy.data.materials}))
else: gata.bygg(); gata.himmel(); bpy.ops.wm.save_as_mainfile(filepath=blend)
print('byggd', round(time.time() - t), 's', sum(len(o.data.polygons) for o in bpy.data.objects if o.type == 'MESH'), 'ytor', flush=True)
s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = int(spp); c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 6; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transparent_max_bounces = 12; c.sample_clamp_indirect = 4; c.use_light_tree = True; c.caustics_reflective = c.caustics_refractive = False
cam = bpy.data.cameras.new('k'); o = bpy.data.objects.new('k', cam); s.collection.objects.link(o); s.camera = o; o.location = (u, v, h); o.rotation_euler = (math.pi / 2, 0, -math.pi / 2); cam.clip_end = 1000
s.render.resolution_x = int(W); s.render.resolution_percentage = 100
if persp: cam.angle = math.radians(float(a[10])); o.rotation_euler = (math.pi / 2 + math.radians(p0), 0, -math.pi / 2 + math.radians(y0)); s.render.resolution_y = int(W * 9 / 16)
else:
    cam.type = 'PANO'; q = cam if hasattr(cam, 'panorama_type') else cam.cycles; q.panorama_type = 'EQUIRECTANGULAR'; q.longitude_min, q.longitude_max, q.latitude_min, q.latitude_max = map(math.radians, (y0, y1, p0, p1)); s.render.resolution_y = int(round(W * (p1 - p0) / (y1 - y0)))
s.view_layers[0].use_pass_z = True; s.view_layers[0].use_pass_mist = True; ms = s.world.mist_settings; ms.start = 12; ms.depth = 420; ms.falloff = 'LINEAR'
if '--vall' in sys.argv:
    for q in bpy.data.objects: q.visible_camera = False
    for q in gata.fastning(u, v): q.visible_camera = True
    s.render.film_transparent = True
    c.adaptive_threshold = .01
i = 0; i = s.render.image_settings
if hasattr(i, 'media_type'): i.media_type = 'MULTI_LAYER_IMAGE'
i.file_format = 'OPEN_EXR_MULTILAYER'; i.color_depth = '32'; i.exr_codec = 'ZIP'; s.render.filepath = ut; s.render.use_persistent_data = False
bpy.ops.render.render(write_still=True); print('klar', round(time.time() - t), 's', flush=True)
