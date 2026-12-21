"""
Glass bar chart for one rankings board, rendered by Blender (Cycles).
Called by scripts/genRankingCharts.ts:  blender -b -P rankGlass.py -- <spec.json>

spec: { out, width, height, rows: [{ rank, name, value, display }] }
Bars stand on a dark glass plinth; bar height is value / max of the rows shown.
Row 1 is a solid brand-red bar, the rest smoked glass. The rank and name sit
on the plinth front, the value above each bar.
"""
import bpy, sys, json, math, mathutils

spec = json.load(open(sys.argv[sys.argv.index('--') + 1]))
rows = spec['rows']; n = len(rows)
FONTS = spec['fonts']
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.samples = spec.get('samples', 96); sc.cycles.use_denoising = True
try:
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
    for d in p.devices: d.use = True
    sc.cycles.device = 'GPU'
except Exception:
    pass
sc.render.resolution_x, sc.render.resolution_y = spec['width'], spec['height']
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Base Contrast'
display = bpy.data.fonts.load(FONTS['display']); bold = bpy.data.fonts.load(FONTS['bold'])

def lin(h):
    h = h.lstrip('#'); f = lambda x: ((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92
    return tuple(f(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)

def material(name, colour, rough=0.3, trans=0.0, emit=None, strength=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(colour); b.inputs['Roughness'].default_value = rough
    b.inputs['Transmission Weight'].default_value = trans; b.inputs['IOR'].default_value = 1.45
    if emit:
        b.inputs['Emission Color'].default_value = lin(emit); b.inputs['Emission Strength'].default_value = strength
    return m

BG = '#0E1014'
GLASS = material('glass', '#DDE3F0', 0.18, trans=1.0)
PLINTH = material('plinth', '#2A2E38', 0.12, trans=0.85)
RED = material('red', '#C8161A', 0.35)
TEXT = material('text', '#FFFFFF', 0.5, emit='#FFFFFF', strength=0.75)
MUTED = material('muted', '#FFFFFF', 0.5, emit='#A9AEBB', strength=0.75)

W, GAP, P, HMAX = 1.0, 0.38, 1.7, 5.6
NAME = spec.get('nameSize', 0.26)
span = n * W + (n - 1) * GAP
x0 = -span / 2 + W / 2

def text(body, font, size, loc, mat, max_w=None, min_size=0.0):
    bpy.ops.object.text_add(location=loc, rotation=(math.pi / 2, 0, 0))
    t = bpy.context.object; t.data.body = body; t.data.font = font; t.data.size = size
    t.data.align_x = 'CENTER'; t.data.align_y = 'CENTER'; t.data.space_line = 0.9; t.data.materials.append(mat)
    if max_w:
        bpy.context.view_layer.update()
        if t.dimensions.x > max_w:
            t.data.size = max(min_size, size * max_w / t.dimensions.x)
    return t

def wrap(name):
    words = name.split(' ')
    if len(name) <= 10 or len(words) == 1: return name
    best = min(range(1, len(words)), key=lambda k: abs(len(' '.join(words[:k])) - len(' '.join(words[k:]))))
    return ' '.join(words[:best]) + '\n' + ' '.join(words[best:])

def block(x, y, z, sx, sy, sz, mat, bevel=0.05):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z)); c = bpy.context.object
    c.scale = (sx, sy, sz); bpy.ops.object.transform_apply(scale=True)
    if bevel:
        b = c.modifiers.new('bevel', 'BEVEL'); b.width = bevel; b.segments = 3
    c.data.materials.append(mat); return c

top = max(r['value'] for r in rows) or 1
block(0, 0, P / 2, span + 0.7, 1.9, P, PLINTH, 0.06)
for i, r in enumerate(rows):
    x = x0 + i * (W + GAP); h = max(0.04, r['value'] / top * HMAX)
    block(x, 0, P + h / 2, W, W, h, RED if i == 0 else GLASS)
    text(r['display'], display, 0.44, (x, 0, P + h + 0.42), TEXT, max_w=W + GAP * 0.8, min_size=0.26)
    text(str(r['rank']), display, 0.66, (x, -0.96, P * 0.68), TEXT)
    text(wrap(r['name']), bold, NAME, (x, -0.96, P * 0.27), MUTED, max_w=W + GAP * 0.8, min_size=NAME * 0.62)

bpy.ops.mesh.primitive_plane_add(size=600, location=(0, 200, 0))
bpy.context.object.data.materials.append(material('floor', BG, 0.25))
bpy.ops.object.camera_add(location=(-6, -26, 7.5)); cam = bpy.context.object
cam.data.type = 'ORTHO'; sc.camera = cam
aim = mathutils.Vector((0, 0, (P + HMAX) / 2 + 0.3))
cam.location = aim + mathutils.Vector((-5.5, -26, 4.6))
cam.rotation_euler = (aim - cam.location).to_track_quat('-Z', 'Y').to_euler()
# frame what was built: project every corner, then scale and shift so it fills the frame with a margin
from bpy_extras.object_utils import world_to_camera_view
cam.data.ortho_scale = 20
bpy.context.view_layer.update()
pts = [world_to_camera_view(sc, cam, o.matrix_world @ mathutils.Vector(c))
       for o in sc.objects if o.type in ('MESH', 'FONT') and o.name != 'Plane' for c in o.bound_box]
xs, ys = [q.x for q in pts], [q.y for q in pts]
k = max(max(xs) - min(xs), max(ys) - min(ys)) / 0.86
cam.data.ortho_scale = 20 * k
cx, cy = (max(xs) + min(xs)) / 2 - 0.5, (max(ys) + min(ys)) / 2 - 0.5
w, h = spec['width'], spec['height']
cam.data.shift_x = cx / k * (1 if w >= h else w / h)
cam.data.shift_y = cy / k * (h / w if w >= h else 1)

world = bpy.data.worlds.new('w'); sc.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = lin(BG)
for loc, energy, size in [((-4, -8, 12), 1800, 8), ((14, -6, 6), 900, 6), ((4, 10, 10), 1500, 10)]:
    bpy.ops.object.light_add(type='AREA', location=loc); L = bpy.context.object
    L.data.energy = energy; L.data.size = size
    L.rotation_euler = (mathutils.Vector((0, 0, 2)) - L.location).to_track_quat('-Z', 'Y').to_euler()
    L.visible_transmission = False

sc.render.filepath = spec['out']; sc.render.image_settings.file_format = 'PNG'
bpy.ops.render.render(write_still=True)
