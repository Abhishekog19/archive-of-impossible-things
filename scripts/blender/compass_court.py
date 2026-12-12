"""Build Elsepath's court additions with Blender --background --factory-startup.
Coordinates below use the game's X, height, Z conventions. The smooth resident
floor and pillar proxies own contact, independently of the decorative stones.
"""
from collections import defaultdict
from math import sin, cos, tau, hypot
from pathlib import Path
from random import Random
import bpy

root = Path(__file__).resolve().parents[2]
rng = Random(114)
bpy.ops.wm.read_factory_settings(use_empty=True)
parts = defaultdict(list)


def face(part, xyz, uvs=None, tint=(1, 1, 1)):
    if uvs is None:
        uvs = [((x+y*.4)/2.7, (z+y*.7)/2.7) for x,y,z in xyz]
    parts[part].append((xyz, uvs, tint))


def arc(radius, theta, height):
    return (radius * sin(theta), height, -radius * cos(theta))


# Stone compass inset. The close camera sees a continuous topographic relief.
for i in range(128):
    a, b = i * tau / 128, (i + 1) * tau / 128
    pts = [(0, .083, 0), arc(8.06, a, .083), arc(8.06, b, .083)]
    face('CompassPaving', pts, [(.5 + x / 16.25, .5 - z / 16.25) for x, _, z in pts])


def block(part, corners, base, top, tint):
    # Clip all four corners and bevel the sun-facing lip.
    outline = []
    for i, p in enumerate(corners):
        for neighbor in (corners[i - 1], corners[(i + 1) % 4]):
            t = rng.uniform(.02, .095)
            outline.append(tuple(u + (v-u)*t for u, v in zip(p, neighbor)))
    cx = sum(x for x, z in corners) / 4
    cz = sum(z for x, z in corners) / 4
    lower = [(x, base, z) for x, z in outline]
    upper = [(x, top-.032, z) for x, z in outline]
    cap = [(x*.945 + cx*.055, top, z*.945 + cz*.055) for x, z in outline]
    face(part, cap, tint=tint)
    for i in range(8):
        dx, dz = cap[i][0]-cap[i-1][0], cap[i][2]-cap[i-1][2]
        light = .49 + .29 * (dx+dz) / max(.01, hypot(dx,dz))
        for bottom, end, shade in [(lower, upper, light), (upper, cap, .55+light*.68)]:
            face(part, [bottom[i-1], bottom[i], end[i], end[i-1]],
                 tint=tuple(c*shade for c in tint))


# Stagger the circular courses and break away the edges near the paths.
for row, count in enumerate([40, 46, 52, 57]):
    for i in range(count):
        a = (i + .47*(row % 2))*tau/count
        if row == 3 and rng.random() < .24:
            continue
        r = 8.04 + row*1.08
        pts = [arc(rad,t,0)[::2] for rad,t in [
            (r,a+.001), (r+1.06,a+.001), (r+1.06,a+tau/count-.001), (r,a+tau/count-.001)]]
        k = rng.uniform(.78,1.04)
        block('CourtPaving', pts, .005, rng.uniform(.071,.095), (.92*k,.82*k,.66*k))

# A weathered sill in the vegetation between the existing two exit pillars.
for i in range(10):
    a = -.39 + i*.082
    for j in range(2 if i in (0,1,2,7,9) else 1):
        pts = [arc(rad,t,0)[::2] for rad,t in [
            (12.8,a),(13.48,a),(13.48,a+.081),(12.8,a+.081)]]
        block('CourtWall',pts, j*.39-.16,(j+1)*.39-.17,(.59,.46,.28))


# Follow the existing path to the overlook.
for row in range(17):
    for col in range(-2,3):
        cx = 8 + row*.75 + .91*col
        cz = -5 - row*.83 + .82*col
        if hypot(cx,cz) < 12.65:
            continue
        corners = [(cx+.45*i+.37*j,cz+.405*i-.41*j)
                   for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
        k = rng.uniform(.67,1)
        block('CourtPaving', corners,-.06,rng.uniform(.055,.088),(.93*k,.87*k,.71*k))

# Layered hills with irregular crests and foothills. Leave the full length of
# the forest corridor and the silhouette of the existing tower clear.
def ridge(side, distance, peak, colour):
    last = None
    for i in range(81):
        z = -155+3.4*i
        wave = sin(z*.104+distance)+.42*sin(z*.34+distance)+.16*sin(z*1.4)
        h = peak*(.72+.23*wave) + rng.uniform(-1,1)
        row = []
        for j,scale in enumerate([-.35,.14,.51,.86,1,.71,.13,-.4]):
            x = side*(distance*(.66+j*.085)+5*cos(z*.12)+rng.uniform(-1.5,1.5))
            row.append((x,h*scale+rng.uniform(-.8,.8),z))
        if last:
            for j in range(7):
                shade = (.63+.12*j+.10*wave)*rng.uniform(.88,1.08)
                face('Hills', [last[j], row[j], row[j+1], last[j+1]],
                     tint=tuple(c*shade for c in colour))
        last = row


for side in [-1,1]:
    ridge(side,62,17,(.079,.162,.145))
    ridge(side,92,32,(.119,.218,.27))
    ridge(side,118,45,(.21,.32,.38))


def branch(start,end,base,tip):
    rings = [[(x+r*sin(a*tau/7),y,z+r*cos(a*tau/7)) for a in range(7)]
             for (x,y,z),r in [(start,base),(end,tip)]]
    for i in range(7):
        v = .65+.32*cos(i*tau/7-.6)
        face('Grove',[rings[0][i-1],rings[0][i],rings[1][i],rings[1][i-1]],
             tint=(.078*v,.056*v,.026*v))


def spray(x,y,z,r,green):
    # Small irregular clusters with dark undersides and sunlit upper facets.
    ring = []
    for i in range(8):
        angle = i*tau/8
        size = r*rng.uniform(.67,1.22)
        ring.append((x+size*sin(angle),y+r*rng.uniform(-.22,.22),z+size*cos(angle)))
    for i in range(8):
        sun = .82+.18*cos(i*tau/8-.6)
        for level,tone in [(.53,1.16),(-.36,.54)]:
            tint = tuple(c*tone*sun*rng.uniform(.91,1.08) for c in green)
            face('Grove',[ring[i-1],ring[i],(x,y+r*level,z)],tint=tint)


def tree(x,z,h,green):
    foot = (x,-1,z)
    bend = rng.uniform(-.09,.09)*h
    trunk = (x+bend,h*.27,z+.02*h)
    fork = (x-.32*bend,h*.57,z)
    branch(foot,trunk,h*.047,h*.029)
    branch(trunk,fork,h*.03,h*.022)
    for j in range(6):
        a = 2.4*j+x
        w = h*(.31-.043*j)
        end = (x+w*cos(a),h*(.6+.073*j),z+w*sin(a))
        elbow = (x+.60*w*cos(a),end[1]-.13*h,z+.45*w*sin(a))
        branch(trunk if j<2 else fork,elbow,h*.016,h*.010)
        branch(elbow,end,h*.010,.05)
        spray(*end,h*.195,green)
        for k in range(9):
            t = tau*k/9
            dx = h*rng.uniform(.10,.21)
            spray(end[0]+dx*cos(t),end[1]+h*rng.uniform(-.038,.077),end[2]+dx*sin(t),
                  h*rng.uniform(.07,.125),green)


# Offset the groups in depth so that the paths and the distant tower remain legible.
for x,z,h in [(-3,-27,14),(3,-33,10),(10,-39,8),(-21,-22,16),
              (-29,-12,13),(-16,24,12),(16,24,14),(4,32,11),(29,6,15)]:
    tree(x,z,h,rng.choice([(.147,.234,.064),(.21,.264,.063),(.094,.164,.065)]))

# Shrubs and the sloping stone bank across the drop beyond the east parapet.
for i in range(17):
    x,z = 14+i*1.4, -34+i*1.11
    h = 1.5+1.2*sin(.75*i)
    spray(x,h,z,3.3,(.12,.19,.052))
    spray(x-1,h-.65,z+1,2,(.18,.23,.066))
    if i:
        face('Hills',[(x-1.4,-11,z-1.11),(x,-11,z),(x,h,z),(x-1.4,prior,z-1.11)],
             tint=(.13,.15,.092))
    prior = h

for name, faces in parts.items():
    vertices, indices, colors, uvs = [], [], [], []
    for pts, uv, color in faces:
        indices.append(tuple(range(len(vertices),len(vertices)+len(pts))))
        vertices.extend((x,-z,y) for x,y,z in pts)
        uvs.extend(uv)
        colors.extend([(*color,1)]*len(pts))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], indices)
    mesh.update()
    layer = mesh.uv_layers.new()
    layer.data.foreach_set('uv', [v for pair in uvs for v in pair])
    attr = mesh.color_attributes.new(name='Tint',type='BYTE_COLOR',domain='POINT')
    attr.data.foreach_set('color',[c for color in colors for c in color])
    bpy.context.collection.objects.link(bpy.data.objects.new(name,mesh))

bpy.ops.export_scene.gltf(filepath=str(root/'public/models/placed/compass-court.glb'),
                          export_normals=True,export_vertex_color='ACTIVE',export_materials='NONE')
