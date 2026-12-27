# MasaBaşı — Blender Otomatik Çalışma Masası Animasyon Scripti
# Kullanım: Blender'ı aç -> Scripting sekmesi -> Open -> Bu dosyayı seç -> Run Script (Alt+P)
# Çıktı: render edilen animasyonu MasaBaşı projesinde assets/anim_room.mp4 olarak koyabilirsin.

import bpy, math

# Sahneyi temizle
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.frame_start = 1
scene.frame_end = 120
scene.render.fps = 24
scene.render.resolution_x = 1280
scene.render.resolution_y = 720
scene.render.image_settings.file_format = 'FFMPEG'
scene.render.ffmpeg.format = 'MPEG4'
scene.render.ffmpeg.codec = 'H264'
scene.render.filepath = '//anim_room.mp4'

# Masa
bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.75))
desk = bpy.context.active_object
desk.scale = (1.6, 0.8, 0.06)

# Masa Lambası (Yumuşak nefes alan sıcak ışık)
bpy.ops.object.light_add(type='POINT', location=(-0.55, 0.15, 1.25))
lamp = bpy.context.active_object
lamp.data.color = (1.0, 0.75, 0.45)
lamp.data.energy = 80
lamp.data.keyframe_insert(data_path='energy', frame=1)
lamp.data.energy = 140
lamp.data.keyframe_insert(data_path='energy', frame=60)
lamp.data.energy = 80
lamp.data.keyframe_insert(data_path='energy', frame=120)

# Kamera (Hafif yavaş süzülme hareketi)
bpy.ops.object.camera_add(location=(0, -3.2, 1.8), rotation=(math.radians(68), 0, 0))
cam = bpy.context.active_object
scene.camera = cam
cam.keyframe_insert(data_path='location', frame=1)
cam.location = (0.12, -3.15, 1.82)
cam.keyframe_insert(data_path='location', frame=60)
cam.location = (0, -3.2, 1.8)
cam.keyframe_insert(data_path='location', frame=120)

print("MasaBaşı sahnesi hazır! Render etmek için Ctrl+F12 tuşlarına basabilirsin.")
