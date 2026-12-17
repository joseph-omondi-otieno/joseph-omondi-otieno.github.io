"""Run with Blender --background --factory-startup --python tools/house_blender.py."""
import bpy as b, math as m
from pathlib import Path
root=Path(__file__).resolve().parents[1]
scene=b.context.scene
b.context.preferences.filepaths.save_version=0
scene.frame_start=1
scene.frame_end=49
scene.render.fps=30
b.ops.object.select_all(action='SELECT')
b.ops.object.delete()
def material(name,color,metal=0,rough=.33):
    mat=b.data.materials.new(name)
    mat.use_nodes=True
    shader=mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value=(*color,1)
    shader.inputs["Metallic"].default_value=metal
    shader.inputs["Roughness"].default_value=rough
    mat.diffuse_color=(*color,1)
    mat.metallic=metal
    mat.roughness=rough
    return mat
gold=material('Champagne',(.95,.49,.085),.85,.22)
hide=material('Emerald leather',(.006,.065,.034),.12,.43)
ink=material('Obsidian',(.011,.009,.017),.6,.16)
ivory=material('Vellum',(.96,.76,.47))
glass=[material('Beryl '+str(i),(.002,.09+i*.054,.042+i*.019),.32,.12) for i in range(5)]
def group(name,loc=(0,0,0)):
    obj=b.data.objects.new(name,None)
    scene.collection.objects.link(obj)
    obj.location=loc
    return obj
def finish(obj,name,parent,mat,loc,bevel=0):
    obj.name=name
    obj.parent=parent
    obj.location=loc
    obj.data.materials.append(mat)
    if bevel:
        mod=obj.modifiers.new('Machined edge','BEVEL')
        mod.width=bevel
        mod.segments=3
    return obj
def box(name,parent,mat,pos,size,bevel=.012):
    b.ops.mesh.primitive_cube_add(size=1)
    obj=b.context.object
    obj.dimensions=size
    b.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(obj,name,parent,mat,pos,bevel)
def rod(name,parent,mat,pos,r,h):
    b.ops.mesh.primitive_cylinder_add(vertices=48,radius=r,depth=h)
    return finish(b.context.object,name,parent,mat,pos,.007)
def key(obj,prop,frame,val):
    setattr(obj,prop,val)
    obj.keyframe_insert(data_path=prop,frame=frame)
book=group('Codex')
box('Back',book,hide,(1,0,0),(2.12,2.64,.1),.04)
box('Spine',book,hide,(0,0,.18),(.14,2.63,.41),.06)
for i in range(2):
    hinge=group('FrontHinge' if i else 'BlockHinge',(0,0,.205+i*.17))
    hinge.parent=book
    box('Front' if i else 'Upper pages',hinge,hide if i else ivory,(1,0,0),(2.09 if i else 2,2.64 if i else 2.54,.09 if i else .112),.025)
    for frame,angle in [(1,0),(12 if i else 22,0),(38 if i else 47,-m.pi)]:
        key(hinge,'rotation_euler',frame,(0,angle,0))
    if i:
        for d in [.07,.12,.18]:
            for sign in [-1,1]:
                box('Inlay',hinge,gold,(1+sign*(1-d),0,.047),(.012,2.6-2*d,.008),0)
                box('Inlay',hinge,gold,(1,sign*(1.30-d),.047),(2-2*d,.012,.008),0)
        b.ops.object.text_add()
        o=b.context.object
        o.data.body='JO'
        o.data.align_x='CENTER'
        o.data.extrude=.01
        o.data.size=.51
        b.ops.object.convert(target='MESH')
        finish(b.context.object,'Monogram',hinge,gold,(1,.04,.05))
box('Lower pages',book,ivory,(1,0,.104),(2,2.54,.108))
for i in range(7):
    box('Gilt edge',book,gold,(1,-1.27,.063+i*.015),(2,.012,.006),0)
    leaf=group('Leaf hinge '+str(i),(0,0,.26+.008*i))
    leaf.parent=book
    verts=[(j/12,y,.063*m.sin(j*m.pi/24)) for j in range(25) for y in [-1.25,1.25]]
    mesh=b.data.meshes.new('Curved sheet')
    mesh.from_pydata(verts,[],[(j,j+2,j+3,j+1) for j in range(0,48,2)])
    page=b.data.objects.new('Leaf',mesh)
    scene.collection.objects.link(page)
    finish(page,'Leaf',leaf,ivory,(0,0,0))
    for f,a in [(1,0),(26-i,0),(49-i,-m.pi)]:key(leaf,'rotation_euler',f,(0,a,0))
pen=group('Fountain pen')
pen.parent=book
pen.rotation_euler=(0,m.pi/2,.44)
for x,r,h,mat in [(0,.058,1.47,hide),(.52,.068,.51,hide),(.27,.071,.047,gold),(.76,.071,.06,gold),(-.69,.061,.05,gold)]:
    rod('Barrel',pen,mat,(0,0,x),r,h)
b.ops.mesh.primitive_cone_add(vertices=24,radius1=.003,radius2=.052,depth=.22)
finish(b.context.object,'Nib',pen,gold,(0,0,-.83))
for frame,pos in [(1,(1,-.57,.49)),(7,(1,-.57,.81)),(15,(2.75,-.56,.075))]:key(pen,'location',frame,pos)
vault=group('Vault')
for z,r,h,mat in [(0,1.86,.28,ink),(.13,1.88,.045,gold),(-.13,1.88,.045,gold),(.16,1.37,.04,hide)]:
    rod('Dais',vault,mat,(0,0,z),r,h)
for side in [-1,1]:
    slide=group('Carriage'+str(side))
    slide.parent=vault
    for f,x in [(1,0),(8,0),(15,.09),(44,1.74)]:key(slide,'location',f,(x*side,0,0))
    rings=[(.19,.78),(.58,1.03),(2.12,.92),(2.75,.66),(3.28,.035)]
    verts=[(side*r*m.sin(j*m.pi/8),r*.58*m.cos(j*m.pi/8),z) for z,r in rings for j in range(9)]
    faces=[]
    for j in range(4):
        for k in range(8):
            a=j*9+k
            faces.extend([(a,a+1,a+9),(a+1,a+10,a+9)])
    faces+=[tuple(range(9)),tuple(range(36,45)),(0,9,18,27,36,44,35,26,17,8)]
    mesh=b.data.meshes.new('Cleaved prism')
    mesh.from_pydata(verts,[],faces)
    obj=b.data.objects.new('Prism',mesh)
    scene.collection.objects.link(obj)
    finish(obj,'Prism',slide,glass[0],(0,0,0),.008)
    for mat in glass[1:]:mesh.materials.append(mat)
    for i,poly in enumerate(mesh.polygons):poly.material_index=(i*7+i//9)%5
    for j in range(3):
        h=.42+(j+(3 if side>0 else 0))*.29
        box('Bullion',slide,gold,(side*(.14+.25*(j if side>0 else 2-j)),-.56,.39+h/2),(.16,.12,h),.02)
screen=group('Cinema')
for x in [-1,1]:
    box('Frame',screen,gold,(2*x,0,0),(.048,.06,2.28))
    box('Frame',screen,gold,(0,0,1.125*x),(4,.06,.045))
box('Screen',screen,ink,(0,.05,0),(4,.08,2.24))
for f,v in [(1,.45),(40,1.0)]:key(screen,'scale',f,(v,v,v))
for obj,x in [(book,-6),(vault,0),(screen,6)]:obj.location.x=x
scene.frame_set(1)
b.ops.wm.save_as_mainfile(filepath=str(root/'design-references/House-II.blend'))
b.ops.export_scene.gltf(filepath=str(root/'assets/art/house-II.glb'),export_format='GLB',export_animation_mode='SCENE',export_apply=True)

