"""Fit the authored Ruin Runner study to the established locomotion skeleton.

The neutral source remains editable. Semantic weights preserve garment anchors;
only the derived game mesh is reduced and joined. No automatic nearest-bone
binding of eyes, fingers, straps or clothing panels.
"""
import bpy
import json
from math import sin, cos, pi
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'art/source/ruin-runner-study.blend'))
scene = bpy.context.scene
parts = [o for o in scene.objects if o.type == 'MESH' and 'stage' in o]
assert len(parts) > 200, 'Expected the authored neutral study'
for obj in list(scene.objects):
    if obj not in parts:
        bpy.data.objects.remove(obj, do_unlink=True)
with bpy.data.libraries.load(str(ROOT/'art/source/explorer.blend'), link=False) as (source, dest):
    dest.objects = ['ExplorerRig']
    dest.actions = list(source.actions)
rig = dest.objects[0]
scene.collection.objects.link(rig)
rig.animation_data.action = None
# The neutral modelling file runs at 24 fps, the locomotion keys at 30.
scene.render.fps = 30
scene.render.fps_base = 1
for action in dest.actions:
    duration = action.frame_range[1]-1
    for curve in action.layers[0].strips[0].channelbag(action.slots[0]).fcurves:
        if not curve.data_path.endswith('rotation_euler'):
            continue
        joint = curve.data_path.split('"')[1]
        side = 1 if joint.endswith('_L') else -1
        for key in curve.keyframe_points:
            t = (key.co.x-1)/duration
            phase = 2*pi*t
            pose = {}
            if action.name == 'Idle':
                pose = {'UpperArm':(.035+.028*side*sin(phase),0,-.085*side),
                        'Forearm':(-.21+.035*cos(phase),0,0),
                        'Spine':(.028+.012*sin(phase),.029*sin(phase),.026)}
            elif action.name in ('Walk','Run'):
                run = action.name == 'Run'
                # Left heel strike leads the cycle. Swing the opposite arm forward.
                stride = side*cos(phase + (.48 if run else 0))
                pose = {'UpperArm':((.59 if run else .32)*stride+.07,0,-.062*side),
                        'Forearm':(-(.98 if run else .32)+.13*stride,0,0),
                        'Spine':(.16 if run else .05,-.092*cos(phase),.035*sin(phase)),
                        'Head':(-.09 if run else -.025,.056*cos(phase),0)}
            elif action.name in ('Jump','Fall'):
                k = sin(t*pi/2) if action.name == 'Jump' else 1
                pose = {'Thigh':((-.91 if side>0 else .13)*k,0,0),
                        'Shin':((1.23 if side>0 else .84)*k,0,0),
                        'UpperArm':(.53*side*k,0,.28*side*k),
                        'Forearm':(-.78*k,0,0),'Spine':(.18*k,0,0)}
            angles = pose.get(joint.split('_')[0])
            if angles:
                key.co.y = angles[curve.array_index]
        curve.update()
for track in rig.animation_data.nla_tracks:
    track.mute = True
for p in rig.pose.bones:
    p.rotation_euler = (0,0,0)
    p.location = (0,0,0)
bpy.context.view_layer.objects.active = rig
rig.select_set(True)
bpy.ops.object.mode_set(mode='EDIT')
fit = {
    'Cape': ((0,.135,1.40),(0,.175,1.22)),
    'CapeTip': ((0,.175,1.22),(0,.18,1.065)),
    'Scarf': ((.02,-.13,1.43),(.025,-.16,1.28)),
    'Rope': ((-.035,-.135,.985),(-.04,-.15,.76)),
    'Satchel': ((.196,0,.995),(.196,0,.80)),
}
for name,(head,tail) in fit.items():
    b = rig.data.edit_bones[name]
    b.head = head
    b.tail = tail
bpy.ops.object.mode_set(mode='OBJECT')

def ramp(value, low, high):
    t = max(0,min(1,(value-low)/(high-low)))
    return t*t*(3-2*t)

def blend(a,b,t):
    return {a:1-t,b:t}

def weights(name, v):
    x,y,z = v
    side = 'L' if x < 0 else 'R'
    if any(s in name for s in ('satchel','Satchel','bag stud')):
        return {'Satchel':1}
    if name.startswith(('Diagonal chest','Diagonal back')):
        return blend('Hips','Spine',ramp(z,1.0,1.20))
    if name.startswith(('Hanging rope','Rope tassel')):
        return blend('Hips','Rope',1-ramp(z,.84,.98))
    if name.startswith(('Rope waist','Waist tie','Wooden waist','Token spiral')):
        return {'Hips':1}
    if name.startswith('Trail mantle'):
        if z > 1.25:
            return blend('Cape','Spine',ramp(z,1.25,1.40))
        return blend('CapeTip','Cape',ramp(z,1.07,1.25))
    if name.startswith(('Folded asymmetric','Soft scarf')):
        return blend('Scarf','Neck',ramp(z,1.29,1.43))
    if name.startswith(('Cut linen','Turned hem')):
        # Pin the waist. Rear fabric stays hip-driven above the moving legs.
        if y > .015:
            return {'Hips':1}
        return blend('Hem_'+side,'Hips',ramp(z,.81,1.0))
    if name.startswith('Linen shirt'):
        return blend('Hips','Spine',ramp(z,1.00,1.17))
    if name.startswith(('Open short sleeve','Turned open sleeve')):
        return blend('Spine','UpperArm_'+side,ramp(abs(x),.13,.23))
    if name.startswith('Arm anatomy'):
        return blend('Forearm_'+side,'UpperArm_'+side,ramp(z,1.045,1.13))
    if name.startswith('Woven forearm'):
        return {'Forearm_'+side:1}
    if name.startswith(('Palm','Finger','Thumb')):
        return {'Hand_'+side:1}
    if name.startswith('Gathered trousers'):
        if z > .79:
            return blend('Thigh_'+side,'Hips',ramp(z,.79,.97))
        return blend('Shin_'+side,'Thigh_'+side,ramp(z,.43,.54))
    if name.startswith(('Wrapped calf','Broad calf','Crossed calf')):
        return {'Shin_'+side:1}
    if name.startswith(('Boot','Crossed boot')):
        return {'Foot_'+side:1}
    if name.startswith('Neck'):
        return blend('Neck','Head',ramp(z,1.42,1.48))
    if name.startswith(('Attached split hair','Layered side and nape')):
        return blend('Hair','Head',ramp(z,1.55,1.69))
    if z > 1.43:
        return {'Head':1}
    raise ValueError('Unclassified character part: '+name)

# The back of the explorer occupies most of the play view. Keep the study's
# scarf and replace its flat rear flap with a draped mantle and rolled hood.
for obj in parts.copy():
    if obj.name.startswith(('Separate triangular','Mantle sewn')):
        parts.remove(obj)
        bpy.data.objects.remove(obj, do_unlink=True)

def wool(label, colour):
    mat = bpy.data.materials.new(label)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*colour, 1)
    shader.inputs['Roughness'].default_value = .92
    return mat

cloth = [wool('Fern wool', (.152,.217,.073)), wool('Flax border', (.65,.415,.153)),
         wool('Hem shadow', (.075,.104,.04)), wool('Hood lining', (.055,.073,.028))]

def drape(label, rows, material):
    width = len(rows[0])
    mesh = bpy.data.meshes.new(label)
    faces, slots = [], []
    for j in range(len(rows)-1):
        for i in range(width-1):
            k = j*width+i
            faces.append((k,k+1,k+width+1,k+width))
            slots.append(material(i,j))
    mesh.from_pydata([p for row in rows for p in row], [], faces)
    for mat in cloth:
        mesh.materials.append(mat)
    for poly, slot in zip(mesh.polygons, slots):
        poly.material_index = slot
        poly.use_smooth = True
    mesh.update()
    obj = bpy.data.objects.new('Trail mantle '+label, mesh)
    scene.collection.objects.link(obj)
    parts.append(obj)

def mantle(u,t):
    a = u * 1.65
    x = (.169+.073*t+.037*sin(pi*t))*sin(a)
    fold = .014*sin(13*u+2*t)+.007*cos(23*u-t)
    y = (.125+.046*t)*cos(a) + .084*t + fold*(.25+.75*t)
    tip = 1.016+.145*abs(u-.37)+.011*sin(u*14)
    z = (1-t)*(1.413-.025*u*u)+t*tip
    return x,y,z

levels = [j/14 for j in range(13)] + [.885,.902,.946,.98,1]
drape('bias cut', [[mantle(i/24-1,t) for i in range(49)] for t in levels],
      lambda i,j: 1 if j in (13,15) else 2 if j==16 or i in (0,47) else 0)

# Cross section of the folded hood from the recessed lining over the turned
# lip and back under the outer fold. Pin both sides into the shoulder seam.
def hood(u,depth,height):
    k = cos(u*pi/2)
    return (.181*sin(u*pi/2), .012+depth*k+.009*sin(8*u)*k,
            1.405 + .014*u + height*k**1.45 + .012*sin(5*u)*k)

roll = [(.055,.04),(.11,.061),(.143,.039),(.144,-.044),(.174,-.081),(.215,-.038),
        (.242,-.024),(.251,-.027),(.258,-.04),(.25,-.072),
        (.232,-.102),(.253,-.091),(.263,-.103),(.233,-.149),
        (.226,-.183),(.193,-.20)]
drape('folded hood', [[hood(i/20-1,d,h) for i in range(41)] for d,h in roll],
      lambda i,j: 3 if 2<=j<5 else 1 if j==6 else 2 if j==10 else 0)

bpy.ops.object.select_all(action='DESELECT')
for obj in parts:
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    # Preserve tiny facial features and the continuous face's silhouette.
    ratio = .65 if 'face skull' in obj.name else .28
    if any(s in obj.name.lower() for s in ('eye','iris','pupil','lip','brow','nostril')):
        ratio = 1
    if len(obj.data.polygons) > 180 and ratio < 1 and not obj.name.startswith('Trail mantle'):
        mod = obj.modifiers.new('Runtime silhouette reduction','DECIMATE')
        mod.ratio = ratio
        bpy.ops.object.modifier_apply(modifier=mod.name)
    obj.vertex_groups.clear()
    for vertex in obj.data.vertices:
        for bone,weight in weights(obj.name,vertex.co).items():
            if weight < 1e-5:
                continue
            group = obj.vertex_groups.get(bone) or obj.vertex_groups.new(name=bone)
            group.add([vertex.index],weight,'REPLACE')
    obj.select_set(False)

for obj in parts:
    obj.select_set(True)
bpy.context.view_layer.objects.active = parts[0]
bpy.ops.object.join()
mesh = bpy.context.object
mesh.name = 'RuinRunner'
mesh['stage'] = 'PD11 fitted runtime character; visual acceptance pending'
mesh.parent = rig
mod = mesh.modifiers.new('Ruin Runner skin','ARMATURE')
mod.object = rig
# Per-asset limits accompany the rig, rather than forcing old garment dimensions.
rig['secondaryProfile'] = 'ruin-runner'
for name in ('Cape','CapeTip','Scarf','Hem_L','Hem_R','Hair','Rope','Satchel'):
    rig.data.bones[name]['secondaryLength'] = rig.data.bones[name].length
scene.frame_set(1)
rig.select_set(True)
bpy.context.view_layer.objects.active = rig
asset = ROOT/'public/models/ruin-runner.glb'
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'art/source/ruin-runner-runtime.blend'),compress=True)
bpy.ops.export_scene.gltf(filepath=str(asset),export_format='GLB',use_selection=True,
    export_animations=True,export_animation_mode='ACTIONS',export_force_sampling=True,
    export_anim_single_armature=True,export_extras=True)
report = {'stage':'runtime replacement; visual review pending','heightMetres':1.742,
    'triangles':sum(len(p.vertices)-2 for p in mesh.data.polygons),
    'materials':len(mesh.data.materials),'bones':len(rig.data.bones),
    'clips':['Idle','Walk','Run','Jump','Fall','Land'],'bytes':asset.stat().st_size,
    'source':'art/source/ruin-runner-study.blend',
    'secondaryMotion':'Constrained spring bones; not a cloth simulation',
    'provenance':'Original authored meshes, textures, semantic skin weights and repository locomotion clips'}
(ROOT/'src/config/ruin-runner.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report),flush=True)
