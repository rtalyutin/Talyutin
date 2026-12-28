"""Orthographic Cycles light transport for the ground, without any camera colour.
Execute with Blender 4.3: blender -b --factory-startup -t 4 --python .../bake.py.
"""

import math
import os
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

WORK = Path("work/garden").resolve()
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.device = "CPU"
sc.cycles.samples = int(os.getenv("SAMPLES", "16"))
sc.cycles.max_bounces = 2
sc.cycles.diffuse_bounces = 2
sc.cycles.transparent_max_bounces = 42
sc.cycles.use_denoising = False
sc.cycles.use_adaptive_sampling = False
sc.cycles.seed = 1911
sc.render.resolution_x = sc.render.resolution_y = int(os.getenv("SIZE", "2048"))
sc.render.resolution_percentage = 100
sc.render.film_transparent = False
sc.render.image_settings.file_format = "OPEN_EXR"
sc.render.image_settings.color_mode = "RGB"
sc.render.image_settings.color_depth = "16"
sc.render.filepath = str(WORK / "light.exr")
sc.world = bpy.data.worlds.new("Indirect skylight")
sc.world.use_nodes = True
sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0, 1, 0, 1)


def material(name, color):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    tree = mat.node_tree
    tree.nodes.clear()
    matte = tree.nodes.new("ShaderNodeBsdfDiffuse")
    matte.inputs["Color"].default_value = (*color, 1.0)
    out = tree.nodes.new("ShaderNodeOutputMaterial")
    if name == "foliage":
        tex = tree.nodes.new("ShaderNodeTexImage")
        tex.image = bpy.data.images.load(str(Path("yaroslavl-walk/ultra/ultra-botany.webp").resolve()))
        test = tree.nodes.new("ShaderNodeMath")
        test.operation = "GREATER_THAN"
        test.inputs[1].default_value = 0.4
        tree.links.new(tex.outputs["Alpha"], test.inputs[0])
        trans = tree.nodes.new("ShaderNodeBsdfTransparent")
        mix = tree.nodes.new("ShaderNodeMixShader")
        tree.links.new(test.outputs[0], mix.inputs[0])
        tree.links.new(trans.outputs[0], mix.inputs[1])
        tree.links.new(matte.outputs[0], mix.inputs[2])
        matte = mix
    tree.links.new(matte.outputs[0], out.inputs[0])
    return mat


for name, color in [("land", (1, 1, 1)), ("objects", (0.11, 0.41, 0.42)), ("foliage", (0.02, 0.16, 0.13))]:
    src = np.load(WORK / (name + ".npz"))
    v = src["pos"]
    f = src["tri"]
    x, z, w = src["rect"]
    sun = src["light"]
    points = np.column_stack([v[:, 0] - (x + w / 2), z + w / 2 - v[:, 2], v[:, 1]]).astype("f")
    model = bpy.data.meshes.new(name)
    model.vertices.add(len(v))
    model.vertices.foreach_set("co", points.ravel())
    model.loops.add(f.size)
    model.loops.foreach_set("vertex_index", f.ravel())
    model.polygons.add(len(f))
    model.polygons.foreach_set("loop_start", np.arange(0, f.size, 3, dtype="i"))
    model.update()
    if name == "foliage":
        tex = model.uv_layers.new()
        t = src["uv"][f.ravel()]
        t[:, 1] = 1 - t[:, 1]
        tex.data.foreach_set("uv", t.ravel())
    model.materials.append(material(name, color))
    obj = bpy.data.objects.new(name, model)
    sc.collection.objects.link(obj)
    obj.visible_camera = name == "land"

light = bpy.data.lights.new("Direct sunlight", type="SUN")
light.energy = math.pi / sun[1]
light.color = (1, 0, 0)
light.angle = math.radians(0.58)
emitter = bpy.data.objects.new("Sun", light)
emitter.rotation_euler = Vector((sun[0], -sun[2], sun[1])).to_track_quat("Z", "Y").to_euler()
sc.collection.objects.link(emitter)
camera = bpy.data.cameras.new("Light map")
camera.type = "ORTHO"
camera.ortho_scale = float(w)
sc.camera = bpy.data.objects.new("Plan", camera)
sc.camera.location = (0, 0, 100)
sc.collection.objects.link(sc.camera)
if os.getenv("SAVE_BLEND"):
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(WORK / "Strelka-light.blend"))
bpy.ops.render.render(write_still=True)
result = bpy.data.images.load(sc.render.filepath, check_existing=False)
pixels = np.empty(4 * result.size[0] * result.size[1], dtype="f")
result.pixels.foreach_get(pixels)
pixels = pixels.reshape((result.size[1], result.size[0], 4))[::-1, :, :2]
print("Range", np.percentile(pixels, [0, 10, 50, 90, 100], axis=(0, 1)))
np.save(WORK / "light.npy", pixels)
