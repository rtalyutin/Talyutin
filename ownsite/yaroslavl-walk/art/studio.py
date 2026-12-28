"""Portable Cycles working scene. Run from ownsite after building the meshes and keys.
Blender 4.3 --background --factory-startup --python-exit-code 1 --python .../studio.py -- SOURCE_DIRECTORY
"""

import gzip
import json
import math
import os
import struct
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from garden import BASE, EXTENT, NORTH, OUT, ROOT, SCENE, SUN, WEST, WORK

source = Path(sys.argv[-1]).resolve()
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
take = json.loads((WORK / "actors.json").read_text())
sc.render.fps = take["fps"]
sc.frame_start = 1
sc.frame_end = take["duration"]
sc.render.engine = "CYCLES"
sc.cycles.device = "CPU"
sc.cycles.samples = 64
sc.cycles.max_bounces = 6
sc.cycles.transparent_max_bounces = 32
sc.cycles.diffuse_bounces = 3
# Some Linux distributions omit OpenImageDenoise.
sc.cycles.use_denoising = os.getenv("STUDIO_DENOISE") == "1"
sc.cycles.use_adaptive_sampling = True
sc.cycles.adaptive_threshold = 0.035
sc.render.resolution_x = 1920
sc.render.resolution_y = 1080
sc.render.resolution_percentage = 100
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGB"
sc.render.filepath = "//strelka-"
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = "AgX - Medium High Contrast"
sc.unit_settings.system = "METRIC"
sc.world = bpy.data.worlds.new("Летнее небо")
sc.world.use_nodes = True
origin = np.array([768.0, 20.63, 378.0])


def position(value):
    x, y, z = np.array(value) - origin
    return (x, -z, y)


def folder(name):
    col = bpy.data.collections.new(name)
    sc.collection.children.link(col)
    return col


def create(name, data, col):
    obj = bpy.data.objects.new(name, data)
    col.objects.link(obj)
    return obj


cameras = folder("01  •  Съёмка и свет")
architecture = folder("02  •  Демидовский лицей")
garden = folder("03  •  Лицейский сад")
ground = folder("04  •  Площадь и набережная")
people = folder("05  •  Участники прогулки")
district = folder("06  •  Соседние дома и собор")
prototypes = folder("07  •  Образцы для рассеивания")
construct = folder("08  •  Исходные фигуры")
prototypes.hide_render = prototypes.hide_viewport = True
construct.hide_render = construct.hide_viewport = True


def node(tree, kind, x, y, label=""):
    item = tree.nodes.new(kind)
    item.location = (x, y)
    if label:
        item.label = label
    return item


def image(path, linear=False):
    im = bpy.data.images.load(str(path.resolve()), check_existing=True)
    if linear:
        im.colorspace_settings.name = "Non-Color"
    return im


def vec(tree, first, op, value, x, y):
    mathnode = node(tree, "ShaderNodeVectorMath", x, y)
    mathnode.operation = op
    tree.links.new(first, mathnode.inputs[0])
    if op == "SCALE":
        mathnode.inputs["Scale"].default_value = value
    else:
        mathnode.inputs[1].default_value = value
    return mathnode.outputs[0]


def blend(tree, a, b, method, x, y, fac=1.0):
    mixer = node(tree, "ShaderNodeMixRGB", x, y)
    mixer.blend_type = method
    if isinstance(fac, float):
        mixer.inputs[0].default_value = fac
    else:
        tree.links.new(fac, mixer.inputs[0])
    for i, channel in enumerate([a, b], 1):
        if isinstance(channel, (list, tuple)):
            mixer.inputs[i].default_value = (*channel, 1.0)
        else:
            tree.links.new(channel, mixer.inputs[i])
    return mixer.outputs[0]


def texture(tree, path, coord, x, y, data=False, box=False):
    tex = node(tree, "ShaderNodeTexImage", x, y)
    tex.image = image(path, data)
    if box:
        tex.projection = "BOX"
        tex.projection_blend = 0.28
    tree.links.new(coord, tex.inputs["Vector"])
    return tex


def setup_light():
    world = sc.world.node_tree
    uv = node(world, "ShaderNodeTexCoord", -1050, 0)
    angle = node(world, "ShaderNodeMapping", -825, 0)
    angle.inputs["Rotation"].default_value[2] = 1.624 - 0.624
    env = node(world, "ShaderNodeTexEnvironment", -530, 0)
    env.image = image(source / "sky.hdr")
    sky = world.nodes["Background"]
    world.links.new(uv.outputs["Generated"], angle.inputs[0])
    world.links.new(angle.outputs[0], env.inputs[0])
    world.links.new(env.outputs[0], sky.inputs[0])
    sky.inputs[1].default_value = 0.94
    light = bpy.data.lights.new("Солнце над Которослью", type="SUN")
    light.energy = 3.45
    light.color = (1, 0.885, 0.724)
    light.angle = math.radians(0.72)
    sun = create("Солнце", light, cameras)
    sun.location = (-7, -8, 17)
    sun.rotation_euler = Vector((SUN[0], -SUN[2], SUN[1])).to_track_quat("Z", "Y").to_euler()
    data = bpy.data.cameras.new("Глаз наблюдателя")
    data.sensor_fit = "VERTICAL"
    data.sensor_height = 24
    data.lens = 12 / math.tan(math.pi / 6)
    data.clip_start = 0.115
    data.clip_end = 1850
    camera = create("К лицею  •  30 м за 32 с", data, cameras)
    sc.camera = camera
    for sample in take["frames"]:
        c = sample["camera"]
        camera.location = position((c["x"], c["y"], c["z"]))
        camera.rotation_euler = (math.pi / 2 + c["pitch"], 0, -c["yaw"])
        for key in ["location", "rotation_euler"]:
            camera.keyframe_insert(key, frame=sample["frame"])
    for sec, caption in [(0, "Липа"), (5, "Кора"), (13, "Лицей"), (22, "Портик"), (31, "Набережная")]:
        sc.timeline_markers.new(caption, frame=sec * sc.render.fps + 1)


def material(name, color=(0.53, 0.5, 0.46), rough=0.73, metal=0.0, scan=None, mode=None):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1.0)
    mat.use_nodes = True
    tree = mat.node_tree
    tree.nodes.clear()
    bsdf = node(tree, "ShaderNodeBsdfPrincipled", 830, 180)
    out = node(tree, "ShaderNodeOutputMaterial", 1240, 185)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    tree.links.new(bsdf.outputs[0], out.inputs[0])
    paint = node(tree, "ShaderNodeAttribute", -800, 510, "Цвет материала")
    paint.attribute_name = "Tint"
    coords = node(tree, "ShaderNodeTexCoord", -1630, -270)
    uv = coords.outputs["UV"]
    pos = coords.outputs["Object"]
    pigment = paint.outputs["Color"]
    if mode == "constant":
        bsdf.inputs["Base Color"].default_value = (*color, 1.0)
        return mat
    if scan:
        bark = "bark" in scan
        p = vec(
            tree,
            uv if bark else pos,
            "MULTIPLY",
            (2.0, 20.0, 1.0) if bark else (0.88, 0.88, 0.88),
            -1330,
            -100,
        )
        tile = texture(tree, source / (scan + "_Diffuse.jpg"), p, -965, 190, False, not bark)
        spec = texture(tree, source / (scan + "_Rough.jpg"), p, -965, -110, True, not bark)
        relief = texture(tree, source / (scan + "_nor_gl.jpg"), p, -965, -420, True, not bark)
        dye = vec(tree, tile.outputs[0], "SCALE", 1.25 if bark else 1.91, -353, 85)
        pigment = blend(tree, dye, pigment, "MULTIPLY", 62, 192, 0.87)
        tree.links.new(spec.outputs[0], bsdf.inputs["Roughness"])
        if bark:
            normal = node(tree, "ShaderNodeNormalMap", 85, -425)
            normal.inputs["Strength"].default_value = 0.96
            tree.links.new(relief.outputs[0], normal.inputs["Color"])
        else:
            normal = node(tree, "ShaderNodeBump", 85, -425)
            normal.inputs["Strength"].default_value = 0.18
            normal.inputs["Distance"].default_value = 0.012
            tree.links.new(relief.outputs[0], normal.inputs["Height"])
        tree.links.new(normal.outputs[0], bsdf.inputs["Normal"])
    if mode in ["spray", "leaves", "far"]:
        maskfile = {
            "spray": OUT / "ultra-botany.webp",
            "leaves": ROOT / "herbs.webp",
            "far": ROOT / "grove.webp",
        }[mode]
        leaves = texture(tree, maskfile, uv, -775, 30)
        alpha = node(tree, "ShaderNodeMath", -306, -145)
        alpha.operation = "GREATER_THAN"
        alpha.inputs[1].default_value = 0.39
        tree.links.new(leaves.outputs[1], alpha.inputs[0])
        base = blend(
            tree, leaves.outputs[0], pigment, "MULTIPLY", -330, 101, 0.57 if mode == "spray" else 0.34
        )
        pigment = vec(tree, base, "SCALE", 1.12, -67, 191)
        translucent = node(tree, "ShaderNodeBsdfTranslucent", 785, -615)
        tree.links.new(pigment, translucent.inputs[0])
        thin = node(tree, "ShaderNodeMixShader", 1150, 172)
        thin.inputs[0].default_value = 0.245
        tree.links.new(bsdf.outputs[0], thin.inputs[1])
        tree.links.new(translucent.outputs[0], thin.inputs[2])
        clear = node(tree, "ShaderNodeBsdfTransparent", 1120, 440)
        mix = node(tree, "ShaderNodeMixShader", 1430, 200)
        tree.links.new(alpha.outputs[0], mix.inputs[0])
        tree.links.new(clear.outputs[0], mix.inputs[1])
        tree.links.new(thin.outputs[0], mix.inputs[2])
        out.location = (1670, 100)
        tree.links.new(mix.outputs[0], out.inputs[0])
    if mode == "soil":
        mask = texture(tree, OUT / "ultra-light.webp", uv, -1070, 791, True)
        mask.extension = "CLIP"
        split = node(tree, "ShaderNodeSeparateColor", -690, 680)
        tree.links.new(mask.outputs[0], split.inputs[0])
        gravelcoord = vec(tree, pos, "SCALE", 1 / 2.48, -1230, -160)
        grasscoord = vec(tree, pos, "SCALE", 0.5, -1230, -640)
        sand = texture(tree, source / "gravelly_sand_Diffuse.jpg", gravelcoord, -968, 246, False, True)
        sandN = texture(tree, source / "gravelly_sand_nor_gl.jpg", gravelcoord, -968, -24, True, True)
        herb = texture(tree, source / "leafy_grass_Diffuse.jpg", grasscoord, -968, -383, False, True)
        herbN = texture(tree, source / "leafy_grass_nor_gl.jpg", grasscoord, -968, -698, True, True)
        soil = vec(tree, sand.outputs[0], "MULTIPLY", (1.03, 1.43, 1.99), -531, 211)
        meadow = vec(tree, herb.outputs[0], "MULTIPLY", (0.47, 0.59, 0.42), -531, -281)
        field = blend(tree, soil, meadow, "MIX", -127, 70, split.outputs[2])
        base = node(tree, "ShaderNodeUVMap", -1067, 1107)
        base.uv_map = "Atlas"
        town = texture(tree, ROOT / "cover.webp", base.outputs[0], -733, 1105)
        pigment = blend(tree, town.outputs[0], field, "MIX", 264, 417, mask.outputs[1])
        detail = blend(tree, sandN.outputs[0], herbN.outputs[0], "MIX", -170, -350, split.outputs[2])
        normal = node(tree, "ShaderNodeNormalMap", 116, -350)
        tree.links.new(detail, normal.inputs["Color"])
        tree.links.new(normal.outputs[0], bsdf.inputs["Normal"])
    tree.links.new(pigment, bsdf.inputs["Base Color"])
    return mat


def library():
    plaster = material("Известковая штукатурка", (0.71, 0.64, 0.53), scan="white_plaster_02")
    glazed = material("Историческое стекло", (0.051, 0.092, 0.146), 0.13, 0.53, mode="constant")
    iron = material("Воронёный чугун", (0.058, 0.071, 0.089), 0.29, 0.71)
    wood = material("Столярные изделия", (0.234, 0.158, 0.087))
    grass = material("Травинки и клевер", (0.141, 0.239, 0.062))
    canopy = material("Атлас ветвей и листьев", (0.122, 0.243, 0.051), 0.865, mode="spray")
    coat = material("Лён и сукно", (0.138, 0.121, 0.106), 0.88)
    satin = material("Латунь и пуговицы", (0.6, 0.35, 0.08), 0.27, 0.7)
    earth = material("Газон и утоптанная земля", (0.43, 0.36, 0.19), mode="soil")
    building = {
        0: earth,
        1: plaster,
        2: plaster,
        3: wood,
        4: material("Позолота", (0.932, 0.523, 0.107), 0.32, 0.82),
        5: material("Кровельное железо", (0.154, 0.187, 0.21), 0.445, 0.315),
        6: glazed,
        7: wood,
        8: wood,
        9: material("Кирпич", (0.546, 0.231, 0.14)),
        10: iron,
        11: material("Садовые кроны", (0.174, 0.283, 0.06), mode="leaves"),
        13: material("Роща на горизонте", (0.12, 0.22, 0.11), mode="far"),
        14: material("Волга", (0.051, 0.135, 0.149), 0.122, 0.49, mode="constant"),
        16: glazed,
        17: glazed,
    }
    props = {
        0: material("Кора липы", (0.26, 0.163, 0.095), scan="bark_brown_02"),
        1: canopy,
        2: grass,
        3: canopy,
        4: grass,
        5: material("Галька", (0.38, 0.343, 0.315)),
        6: canopy,
        7: plaster,
        8: iron,
        9: glazed,
        10: coat,
        11: material("Тон лица", (0.767, 0.539, 0.354), 0.602),
        12: material("Кожа обуви", (0.093, 0.071, 0.042), 0.38),
        13: satin,
        14: material("Плетёная солома", (0.827, 0.63, 0.304)),
        15: coat,
        16: coat,
        17: coat,
    }
    return building, props


class Packet:
    def __init__(self, body, groups, materials):
        tag, n, count, num = struct.unpack_from("<4sIII", body)
        assert tag == b"YW01"
        self.draws = groups
        self.mat = materials
        self.pos = np.frombuffer(body, "<f4", n * 3, 16).reshape((-1, 3))
        self.encoded = np.frombuffer(body, "i1", n * 4, 16 + 12 * n).reshape((-1, 4))
        self.tint = np.frombuffer(body, "u1", n * 4, 16 + 16 * n).reshape((-1, 4))
        self.uv = np.frombuffer(body, "<u2", n * 2, 16 + 20 * n).reshape((-1, 2))
        self.idx = np.frombuffer(body, "<u4", count, 16 + 24 * n)
        self.instances = np.frombuffer(body, "<f4", num * 8, 16 + 24 * n + 4 * count).reshape((-1, 8))

    def indices(self, d):
        return self.idx[d["start"] : d["start"] + d["length"]]

    def rows(self, d):
        return self.instances[d["offset"] : d["offset"] + d["count"]]

    def geometry(self, name, indices, static=False, terrain=False):
        unique, faces = np.unique(indices, return_inverse=True)
        p = self.pos[unique].astype("f")
        normals = self.encoded[unique, :3].astype("f") / 127.0
        # WebGL uses two-sided surfaces and explicit lighting normals. Cycles also
        # relies on triangle winding for secondary rays and transmission.
        triangles = faces.reshape((-1, 3))
        a, b, c = triangles.T
        geometric = np.cross(p[b] - p[a], p[c] - p[a])
        back = np.sum(geometric * (normals[a] + normals[b] + normals[c]), axis=1) < 0
        triangles[back] = triangles[back, ::-1]
        colours = (self.tint[unique].astype("f") / 255.0) ** 2.12
        colours[:, 3] = 1.0
        uv = self.uv[unique].astype("f") / 65535.0
        uv[:, 1] = 1 - uv[:, 1]
        if terrain:
            uv[:, 0] = (p[:, 0] - WEST) / EXTENT
            uv[:, 1] = 1 - (p[:, 2] - NORTH) / EXTENT
            x0, z0, scale, n, m = SCENE["cover"]
            atlas = np.stack(
                (((p[:, 0] - x0) / scale + 0.5) / n, 1 - ((p[:, 2] - z0) / scale + 0.5) / m), axis=1
            )
        if static:
            p -= origin

        def toXYZ(a):
            return np.stack((a[:, 0], -a[:, 2], a[:, 1]), axis=1).astype("f")

        mesh = bpy.data.meshes.new(name)
        mesh.vertices.add(len(p))
        mesh.vertices.foreach_set("co", toXYZ(p).ravel())
        mesh.loops.add(len(faces))
        mesh.loops.foreach_set("vertex_index", faces.astype("i"))
        mesh.polygons.add(len(faces) // 3)
        mesh.polygons.foreach_set("loop_start", np.arange(0, len(faces), 3, dtype="i"))
        mesh.update()
        mesh.polygons.foreach_set("use_smooth", np.ones(len(faces) // 3, dtype=bool))
        if not terrain:
            mesh.normals_split_custom_set_from_vertices(toXYZ(normals).tolist())
        attribute = mesh.color_attributes.new(name="Tint", type="FLOAT_COLOR", domain="POINT")
        attribute.data.foreach_set("color", colours.ravel())
        first = mesh.uv_layers.new(name="UVMap")
        first.data.foreach_set("uv", uv[faces].astype("f").ravel())
        if terrain:
            second = mesh.uv_layers.new(name="Atlas")
            second.data.foreach_set("uv", atlas[faces].astype("f").ravel())
            mesh.uv_layers.active_index = 0
            mesh.uv_layers[0].active_render = True
        codes, slots = np.unique(self.encoded[indices[::3], 3], return_inverse=True)
        for k in codes:
            mesh.materials.append(self.mat[int(k)])
        mesh.polygons.foreach_set("material_index", slots.astype("i"))
        return mesh, unique


def place(obj, row):
    x, y, z, t, sx, sy, sz, tint = row
    obj.location = position((x, y, z))
    obj.rotation_euler[2] = t
    obj.scale = (sx, sz, sy)


def city(source, skip):
    # Keep urban context and the river intact. The close lyceum and the background town
    # are distinct editable objects rather than one mesh per renderer batch.
    geometry = {}
    library = {}
    for d in source.draws:
        if d["pass"] in ("sky", "meadow") or d["offset"] in skip:
            continue
        x, y, z, a, b, c = d["box"]
        u = (x + a) * 0.5 - 756.16
        v = (z + c) * 0.5 - 316.54
        inside = abs(0.53427 * u - 0.84531 * v) < 48 and abs(0.84531 * u + 0.53427 * v) < 18
        if d["offset"] == 0:
            if d["pass"] == "land":
                group = "Рельеф"
            elif d["pass"] == "water":
                group = "Волга и Которосль"
            elif inside:
                group = "Лицей"
            elif min(x, a) > 800 and max(z, c) > 300:
                group = "Верхняя набережная"
            else:
                group = "Ярославль"
            geometry.setdefault(group, []).append(source.indices(d))
            continue
        if x > 993 or a < 505 or z > 601 or c < 152:
            continue
        key = (d["start"], d["length"])
        name = "Дальние деревья" if d["pass"] == "grove" else "Элементы сада"
        if key not in library:
            library[key] = source.geometry(name, source.indices(d))[0]
        for row in source.rows(d):
            place(create(name, library[key], district), row)
    for name, ranges in geometry.items():
        mesh, _ = source.geometry(name, np.concatenate(ranges), True, name == "Рельеф")
        col = architecture if name == "Лицей" else district if name == "Ярославль" else ground
        create(name, mesh, col)


def scatter(packet, batch):
    allrows = np.concatenate([packet.rows(d) for d in batch])
    # Scatter only the foreground. Distant grass is in the terrain material.
    active = allrows[
        (allrows[:, 0] > 738) & (allrows[:, 0] < 786) & (allrows[:, 2] > 340) & (allrows[:, 2] < 386)
    ]
    if not len(active):
        return
    first = batch[0]
    kind = int(packet.encoded[packet.indices(first)[0], 3])
    name = {2: "Трава", 3: "Разнотравье", 4: "Цветы", 5: "Гравий", 6: "Опавшие листья"}[kind]
    mesh, _ = packet.geometry(name, packet.indices(first))
    model = create(name, mesh, prototypes)
    points = bpy.data.meshes.new(name + " • центры")
    points.vertices.add(len(active))
    a = active[:, :3] - origin
    points.vertices.foreach_set("co", np.stack((a[:, 0], -a[:, 2], a[:, 1]), axis=1).astype("f").ravel())
    points.update()
    props = {
        "Размер": active[:, [4, 6, 5]],
        "Поворот": np.stack((np.zeros(len(active)), np.zeros(len(active)), active[:, 3]), axis=1),
    }
    for label, values in props.items():
        attr = points.attributes.new(name=label, type="FLOAT_VECTOR", domain="POINT")
        attr.data.foreach_set("vector", values.astype("f").ravel())
    holder = create(name + " • россыпь", points, garden)
    modifier = holder.modifiers.new(name, "NODES")
    tree = bpy.data.node_groups.new(name, "GeometryNodeTree")
    modifier.node_group = tree
    for direction in ["INPUT", "OUTPUT"]:
        tree.interface.new_socket(name="Geometry", in_out=direction, socket_type="NodeSocketGeometry")
    group = node(tree, "NodeGroupInput", -650, 360)
    instance = node(tree, "GeometryNodeInstanceOnPoints", 40, 330)
    modelnode = node(tree, "GeometryNodeObjectInfo", -650, 175)
    modelnode.inputs["Object"].default_value = model
    tree.links.new(group.outputs[0], instance.inputs["Points"])
    tree.links.new(modelnode.outputs["Geometry"], instance.inputs["Instance"])
    for j, (label, socket) in enumerate([("Размер", "Scale"), ("Поворот", "Rotation")]):
        attr = node(tree, "GeometryNodeInputNamedAttribute", -436, -178 - j * 210)
        attr.data_type = "FLOAT_VECTOR"
        attr.inputs["Name"].default_value = label
        tree.links.new(attr.outputs["Attribute"], instance.inputs[socket])
    out = node(tree, "NodeGroupOutput", 330, 322)
    tree.links.new(instance.outputs[0], out.inputs[0])


def rig(packet, draw):
    actor = draw["actor"]
    name = ["Дама с сумочкой", "Господин в канотье", "Студент с книгой", "Прохожий у реки"][actor]
    geo, idx = packet.geometry(name, packet.indices(draw))
    if actor == 3:
        t = geo.attributes["Tint"].data
        values = np.empty((len(idx), 4), "f")
        t.foreach_get("color", values.ravel())
        values[packet.encoded[idx, 3] == 10, :3] *= [0.17, 0.23, 0.27]
        t.foreach_set("color", values.ravel())
    obj = create(name, geo, people)
    create(name + " • исходная поза", geo, construct)
    data = bpy.data.armatures.new(name)
    data.display_type = "STICK"
    master = create(name + " • движения", data, people)
    master.show_in_front = False
    master.select_set(True)
    bpy.context.view_layer.objects.active = master
    bpy.ops.object.mode_set(mode="EDIT")
    joints = [("body", (0, 0, 0.92), None), ("head", (0, 0, 1.491), "body")]
    for sign, side in [(-1, "L"), (1, "R")]:
        x = 0.091 * sign
        joints.extend(
            [
                ("thigh." + side, (x, 0, 0.92), "body"),
                ("shin." + side, (x, 0, 0.508), "thigh." + side),
                ("shoe." + side, (x, 0, 0.087), "shin." + side),
                ("arm." + side, (sign * 0.2, 0, 1.375), "body"),
            ]
        )
    for key, p, parent in joints:
        bone = data.edit_bones.new(key)
        bone.head = p
        bone.tail = Vector(p) + Vector((0, 0.15, 0))
        bone.roll = 0
        if parent:
            bone.parent = data.edit_bones[parent]
    bpy.ops.object.mode_set(mode="OBJECT")
    master.select_set(False)
    groups = {key: obj.vertex_groups.new(name=key) for key, _, _ in joints}
    bone = np.rint(packet.uv[idx, 0].astype("f") * 16 / 65535.0).astype(int)
    factor = packet.uv[idx, 1] / 65535.0
    lookup = ["body", "head", "thigh.L", "thigh.R", "shoe.L", "shoe.R", "arm.L", "arm.R", "body"]
    for i, part in enumerate(bone):
        if part in (2, 3):
            side = "L" if part == 2 else "R"
            groups["thigh." + side].add([i], float(factor[i]), "REPLACE")
            groups["shin." + side].add([i], float(1.0 - factor[i]), "REPLACE")
        elif part == 8:
            x, y, z = packet.pos[idx[i]]
            balance = 0.238 * max(0.0, 1 - y / 0.82)
            groups["thigh." + ("L" if x < 0 else "R")].add([i], balance, "REPLACE")
            groups["body"].add([i], 1.0 - balance, "REPLACE")
        else:
            groups[lookup[part]].add([i], 1.0, "REPLACE")
    obj.parent = master
    mod = obj.modifiers.new("Скелет", "ARMATURE")
    mod.object = master
    previous = 0.0
    for sample in take["frames"]:
        frame = sample["frame"]
        state = sample["people"][actor]
        x, y, z, heading = state["origin"]
        dy, sway, look, scale = state["motion"]
        previous += math.atan2(math.sin(heading - previous), math.cos(heading - previous))
        master.location = position((x, y + dy * scale, z))
        master.rotation_euler = (0, 0, previous)
        master.scale = (scale, scale, scale)
        for key in ["location", "rotation_euler"]:
            master.keyframe_insert(key, frame=frame)

        def rotate(key, pitch, yaw=0):
            bone = master.pose.bones[key]
            bone.rotation_mode = "XYZ"
            bone.rotation_euler = (-pitch, 0, yaw)
            bone.keyframe_insert("rotation_euler", frame=frame, group=key)

        rotate("head", -0.33 if actor == 2 else 0.0, look)
        for side, leg in [("L", "left"), ("R", "right")]:
            thigh, shin, foot, arm = state[leg]
            rotate("thigh." + side, thigh)
            rotate("shin." + side, shin - thigh)
            rotate("shoe." + side, foot - shin)
            rotate("arm." + side, arm)


def glide(obj, row):
    direction = 0.0
    for sample in take["frames"][::2]:
        frame = sample["frame"]
        t = (frame - 1) / take["fps"]
        a = row[3] + t * 0.182
        heading = math.atan2(-34.0 * math.sin(a), 41.0 * math.cos(a))
        direction += math.atan2(math.sin(heading - direction), math.cos(heading - direction))
        obj.location = position(
            (row[0] + 34 * math.cos(a), row[1] + 1.34 * math.sin(1.35 * a), row[2] + 41 * math.sin(a))
        )
        obj.rotation_euler = (0.0, -0.15 + 0.09 * math.sin(3.0 * a), direction)
        for key in ["location", "rotation_euler"]:
            obj.keyframe_insert(key, frame=frame)


def park(packet):
    blades = {}
    shared = {}
    for draw in packet.draws:
        if "actor" in draw:
            rig(packet, draw)
            continue
        key = (draw["start"], draw["length"])
        if draw["pass"] == "meadow":
            blades.setdefault(key, []).append(draw)
            continue
        indices = packet.indices(draw)
        kind = int(packet.encoded[indices[0], 3])
        name = {0: "Ствол и ветви", 1: "Крона", 7: "Колонны и капители", 8: "Фонарь", 16: "Чайка"}[kind]
        if key not in shared:
            shared[key] = packet.geometry(name, indices)[0]
        col = architecture if kind in (7, 8) else people if kind == 16 else garden
        for row in packet.rows(draw):
            obj = create(name, shared[key], col)
            place(obj, row)
            if kind == 16:
                glide(obj, row)
    for batch in blades.values():
        scatter(packet, batch)


def prepare():
    setup_light()
    buildings, plants = library()
    body = gzip.decompress((OUT / "ultra-garden.bin.gz").read_bytes())
    end = 4 + struct.unpack_from("<I", body)[0]
    meta = json.loads(body[4:end])
    assert meta["selection"] == SCENE["selection"]
    city(Packet(BASE, SCENE["draws"], buildings), set(meta["skip"]))
    park(Packet(body[end:], meta["draws"], plants))
    sc.frame_set(1)
    bpy.context.view_layer.objects.active = sc.camera
    sc.camera.select_set(True)
    guide = bpy.data.texts.new("Откройте меня.txt")
    guide.write("""ЯРОСЛАВЛЬ · СТРЕЛКА · 1911
Рабочая сцена для Blender 4.3 и Cycles. Метрические размеры.
Главная камера — вид с дорожки, к портику Демидовского лицея.
Для смены вида нажмите NumPad 0. Для рендера нажмите F12.
На шкале времени отмечены виды на липу, фасад и набережную.
Коллекции 02 и 03 — архитектурные детали и посадки.
В траве использованы экземпляры Geometry Nodes, у прохожих редактируемые скелеты.
Коллекции 07 и 08 содержат скрытые образцы. Текстуры упакованы в файл.
Веб-версия работает на WebGL 2 со своей моделью света, ветра, воды и отражений.
В Cycles свет рассчитывается заново. Для дальних кварталов оставлены упрощённые модели.
Сцена иллюстративная. Источники и степень уверенности доступны на карте прогулки.
Основа — исторический атлас Ярославля (talyutin.ru/yaroslavl).
Материалы CC0 от Poly Haven. Rob Tuytel, Dario Barresi, Charlotte Baglioni.
Небо Kloofendal 38d Partly Cloudy (Pure Sky) — Greg Zaal и Jarod Guest.
""")
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type == "VIEW_3D":
                space = area.spaces.active
                space.clip_end = 1850
                space.overlay.show_overlays = False
                space.shading.color_type = "MATERIAL"
                space.region_3d.view_perspective = "CAMERA"
                space.region_3d.view_camera_zoom = 8
    bpy.ops.file.pack_all()
    for im in bpy.data.images:
        if im.source == "FILE" and im.users:
            assert im.packed_file, im.name
            im.filepath = "//textures/" + im.name
    print(
        len(bpy.data.meshes), "meshes,", len(bpy.data.objects), "objects,", len(bpy.data.images), "images"
    )
    bpy.ops.wm.save_as_mainfile(filepath=str((WORK / "Strelka-1911.blend").resolve()), compress=True)


prepare()
