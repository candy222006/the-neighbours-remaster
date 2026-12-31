"""THE NEIGHBOURS — GH-EXT-PROOF-001 procedural Blender scene.
Run: blender -b --python build_rao_house.py
Creates an editable .blend and 2560x1440 PNG beside this script.
Original procedural geometry/materials only; no stock or generated images.
"""
import bpy, math, random, os
from mathutils import Vector
from math import sin, cos, pi, radians
random.seed(260101)
HERE=bpy.path.abspath("//")
# Reset
bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
preview=os.environ.get("NEIGHBOURS_PREVIEW")=="1"
scene.render.engine="CYCLES"; scene.cycles.samples=24 if preview else 96; scene.cycles.use_denoising=True
scene.cycles.preview_samples=16
scene.render.resolution_x=1600 if preview else 2560; scene.render.resolution_y=900 if preview else 1440; scene.render.resolution_percentage=100
scene.render.image_settings.color_depth="8"
scene.render.film_transparent=False
scene.render.image_settings.file_format="PNG"; scene.render.image_settings.color_mode="RGBA"
scene.view_settings.view_transform="AgX"
scene.view_settings.look="AgX - Medium High Contrast"
scene.render.filepath=HERE+"rao_house_exterior_proof.png"
world=bpy.data.worlds.new("Humid coastal Karnataka morning") if not bpy.data.worlds else bpy.data.worlds[0]
scene.world=world; world.use_nodes=True
wn=world.node_tree.nodes; wl=world.node_tree.links
wn.clear()
bg=wn.new("ShaderNodeBackground"); bg.inputs["Strength"].default_value=.34
hdri_path=os.path.join(HERE,"assets","overcast_soil_puresky_2k.hdr")
if os.path.exists(hdri_path):
    env=wn.new("ShaderNodeTexEnvironment")
    env.image=bpy.data.images.load(hdri_path,check_existing=True)
    texcoord=wn.new("ShaderNodeTexCoord")
    wl.new(texcoord.outputs["Generated"],env.inputs["Vector"])
    wl.new(env.outputs["Color"],bg.inputs["Color"])
    world["environment_source"]="Poly Haven — Overcast Soil (Pure Sky), 2K, CC0"
else:
    sky=wn.new("ShaderNodeTexSky"); sky.sky_type="NISHITA"; sky.sun_elevation=radians(24); sky.sun_rotation=radians(132)
    sky.air_density=1.15; sky.dust_density=1.1; sky.ozone_density=1.0
    wl.new(sky.outputs["Color"],bg.inputs["Color"])
out=wn.new("ShaderNodeOutputWorld"); wl.new(bg.outputs["Background"],out.inputs["Surface"])
scene.view_settings.exposure=-.15
# Materials
def material(name, color, rough=.8, scale=30, bump=.1):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    n=m.node_tree.nodes; l=m.node_tree.links; bs=n.get("Principled BSDF")
    bs.inputs["Base Color"].default_value=(*color,1); bs.inputs["Roughness"].default_value=rough
    noise=n.new("ShaderNodeTexNoise"); noise.inputs["Scale"].default_value=scale; noise.inputs["Detail"].default_value=3
    b=n.new("ShaderNodeBump"); b.inputs["Strength"].default_value=bump; b.inputs["Distance"].default_value=.035
    l.new(noise.outputs["Fac"],b.inputs["Height"]); l.new(b.outputs["Normal"],bs.inputs["Normal"])
    return m
plaster=material("Warm mineral lime plaster",(.69,.62,.49),.88,42,.08)
ivory=material("Veranda soffit ivory",(.78,.73,.63),.9,55,.04)
stone=material("Local laterite stone",(.39,.19,.105),.92,18,.24)
concrete=material("Weathered warm concrete",(.38,.36,.31),.9,35,.18)
wood=material("Oiled local hardwood",(.19,.105,.055),.55,32,.12)
timber=material("Sun-warmed timber",(.34,.21,.11),.58,38,.1)
glass=material("Smoky green window glass",(.095,.16,.145),.18,6,.01)
metal=material("Dark weathered gate metal",(.075,.085,.075),.42,70,.06)
tiles=[material("Terracotta tile "+str(i),c,.84,24,.14) for i,c in enumerate([(.43,.13,.065),(.52,.18,.09),(.48,.15,.075),(.58,.22,.12),(.39,.12,.06)])]
soil=material("Red lateritic garden soil",(.24,.105,.055),1,22,.22)
leaves=[material("Tropical leaf "+str(i),c,.72,18,.05) for i,c in enumerate([(.045,.16,.055),(.075,.23,.075),(.12,.28,.09),(.035,.12,.045)])]
bark=material("Palm bark",(.24,.15,.09),.93,24,.22)
# Geometry helpers
def cube(name,loc,dim,mat,bev=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc); o=bpy.context.object; o.name=name; o.dimensions=dim
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if mat:o.data.materials.append(mat)
    if bev:
        m=o.modifiers.new("Soft worn edges","BEVEL"); m.width=bev; m.segments=2
        o.modifiers.new("Weighted normals","WEIGHTED_NORMAL")
    return o
def cyl(name,loc,r,depth,mat,verts=12):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=r,depth=depth,location=loc)
    o=bpy.context.object; o.name=name
    if mat:o.data.materials.append(mat)
    m=o.modifiers.new("Edge softness","BEVEL"); m.width=.025; m.segments=2
    o.modifiers.new("Weighted normals","WEIGHTED_NORMAL"); return o
def beam(name,a,b,r,mat):
    mid=(Vector(a)+Vector(b))*.5; v=Vector(b)-Vector(a); o=cyl(name,mid,r,v.length,mat,10)
    o.rotation_mode="QUATERNION"; o.rotation_quaternion=v.to_track_quat("Z","Y"); return o
def mesh(name,verts,faces,mat):
    me=bpy.data.meshes.new(name); me.from_pydata(verts,[],faces); me.materials.append(mat); me.update()
    o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o); return o
# Ground and distant green ridge
cube("Garden terrain",(0,2,-.34),(64,58,.55),soil,.08)
v=[]; f=[]; nx=50; ny=8
for j in range(ny+1):
    y=17+j*2.2
    for i in range(nx+1):
        x=-34+i*1.36; z=3+2*sin((x+4)*.105)+.85*sin(x*.29+.8)+.5*cos(x*.47)-j*.12
        v.append((x,y,z))
for j in range(ny):
    for i in range(nx):
        a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
mesh("Distant Western Ghats foothill ridge",v,f,leaves[3])
# Rao grandparents' contemporary home: 13.5m x 8.1m
cube("House plinth",(0,0,.22),(14.2,9,.44),concrete,.1)
cube("Main house plaster shell",(0,.25,2.05),(13.5,8.1,3.65),plaster,.07)
cube("Laterite facade base",(0,-3.86,.72),(13.45,.22,.72),stone,.035)
# Two broad windows
for x in (-4.65,4.55):
    cube("Window recess",(x,-3.88,2.32),(2.45,.12,1.78),wood,.02)
    cube("Smoky glazing",(x,-3.96,2.34),(2.18,.045,1.5),glass,.01)
    for dx in (-.74,0,.74): cube("Timber mullion",(x+dx,-4,2.34),(.055,.07,1.52),timber,.01)
    cube("Window lintel",(x,-4.02,3.22),(2.6,.16,.16),timber,.02)
    cube("Stone window sill",(x,-4.03,1.43),(2.58,.2,.14),stone,.02)
# Main timber door
cube("Entrance recess",(0,-3.92,1.93),(1.72,.16,2.65),wood,.02)
cube("Main timber door",(0,-4.025,1.94),(1.36,.1,2.38),timber,.03)
for z in (1.1,1.5,1.9,2.3,2.7): cube("Door inset",(0,-4.09,z),(1.08,.035,.25),wood,.015)
cyl("Door handle",(.48,-4.12,1.82),.045,.055,metal,12)
# Veranda and columns
cube("Shaded veranda floor",(0,-5.15,.34),(14.2,2.65,.26),concrete,.06)
cube("Veranda ceiling",(0,-5,3.96),(14.4,3,.18),ivory,.02)
for x in (-6,-3,0,3,6):
    cyl("Veranda column",(x,-6.23,2.15),.17,3.48,ivory,16)
    cyl("Laterite column foot",(x,-6.23,.48),.24,.22,stone,16)
    cube("Timber column capital",(x,-6.23,3.78),(.55,.52,.18),timber,.03)
beam("Veranda timber beam",(-7,-6.25,3.9),(7,-6.25,3.9),.13,wood)
# Mangalore-tile gable roof, two slopes with individually overlapping tiles
ridge_z=6.35; eave_z=4.25; half_d=5.05; half_w=7.35
for side in (-1,1):
    mesh("Roof underlay",[(-half_w,.1,ridge_z),(half_w,.1,ridge_z),(half_w,side*half_d,eave_z),(-half_w,side*half_d,eave_z)],[(0,1,2,3)],wood)
    angle=math.atan2(ridge_z-eave_z,half_d)
    for row in range(13):
        t=(row+.25)/13; y=side*(.12+t*half_d); z=ridge_z-t*(ridge_z-eave_z)+.055
        for col in range(29):
            x=-half_w+.12+col*((2*half_w-.24)/28)
            bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=1, location=(x,y,z))
            tile=bpy.context.object; tile.name="Convex overlapping Mangalore clay roof tile"
            tile.scale=(.255,math.sqrt(half_d**2+(ridge_z-eave_z)**2)/13*.78,.075)
            tile.rotation_euler[0]=side*angle
            tile.data.materials.append(random.choice(tiles))
            for poly in tile.data.polygons: poly.use_smooth=True
for x in [(-half_w+i*.42) for i in range(int(2*half_w/.42)+1)]:
    cap=cyl("Terracotta ridge cap",(x,.1,ridge_z+.1),.15,.48,tiles[1],12); cap.rotation_euler[1]=pi/2
for y in (-half_d,half_d): beam("Roof eave fascia",(-half_w,y,eave_z),(half_w,y,eave_z),.12,wood)
# Open low boundary and arrival
for x in (-12.5,12.5): cube("Low laterite boundary",(x,-10.8,.58),(.28,17,1.05),stone,.04)
for x in (-5,5): cube("Gate pier",(x,-18.8,.9),(.48,.5,1.8),stone,.05)
for x in [-4.5+i*.28 for i in range(33)]: cyl("Gate picket",(x,-18.85,.95),.025,1.48,metal,8)
for z in (.35,1.55): cube("Gate rail",(0,-18.85,z),(9,.08,.08),metal,.015)
cube("Stone arrival path",(0,-12.2,.02),(4.1,12.4,.16),concrete,.05)
for x in (-2.2,2.2): cube("Path edging",(x,-12.2,.12),(.12,12.4,.24),stone,.02)
for i in range(4): cube("Veranda step",(0,-7-i*.42,.26-i*.055),(3.4,.48,.18),concrete,.03)
# Custom coconut palm geometry
def palm(name,x,y,h,lean=0):
    base=Vector((x,y,.1)); top=Vector((x+lean,y+.15,h)); beam(name+" trunk",base,top,.24,bark)
    for k in range(1,19):
        p=base.lerp(top,k/20); cyl(name+" growth ring",p,.245*(1-.18*k/20),.045,timber,14)
    for i in range(11):
        a=2*pi*i/11; end=top+Vector((cos(a)*random.uniform(2.7,3.8),sin(a)*3.2,random.uniform(-1.2,-.45)))
        beam(name+" frond rib",top,end,.035,timber)
        side=Vector((-sin(a),cos(a),0))
        for q in range(3,19):
            t=q/21; p=top.lerp(end,t); length=.52*(1-t)+.12
            for sign in (-1,1):
                tip=p+side*sign*length+Vector((0,0,-length*.72)); mid=p.lerp(tip,.55)+Vector((0,0,.07)); w=.11*(1-t)+.025
                mesh(name+" leaflet",[p-side*w*.22,mid-side*w,tip,mid+side*w],[(0,1,2,3)],random.choice(leaves))
palm("Coconut palm left",-10.3,-3.5,9.2,-.55)
palm("Coconut palm right",10.8,.2,8.4,.35)
palm("Coconut palm distant",-15,8,10.5,.25)
# Slender areca clumps and banana plants
def areca(x,y,count):
    for i in range(count):
        xx=x+random.uniform(-.65,.65); yy=y+random.uniform(-.55,.55); h=random.uniform(5,7.4)
        beam("Areca trunk",(xx,yy,0),(xx+.12,yy,h),.085,bark); crown=Vector((xx+.12,yy,h))
        for j in range(8):
            a=j*2*pi/8; tip=crown+Vector((cos(a)*1.35,sin(a)*1.35,-.7)); beam("Areca frond",crown,tip,.022,timber)
            side=Vector((-sin(a),cos(a),0))
            for n in range(4,13):
                t=n/14; p=crown.lerp(tip,t); e=p+side*(.24*(1-t))+Vector((0,0,-.17))
                mesh("Areca leaflet",[p,p+side*.09,e,p-side*.09],[(0,1,2,3)],random.choice(leaves))
def banana(x,y,scale=1):
    cyl("Banana pseudostem",(x,y,.95*scale),.22*scale,1.9*scale,leaves[0],12); crown=Vector((x,y,1.85*scale))
    for i in range(7):
        a=i*2*pi/7; end=crown+Vector((cos(a)*2.1*scale,sin(a)*2.1*scale,.5*scale)); mid=crown.lerp(end,.53)+Vector((0,0,.2*scale)); side=Vector((-sin(a),cos(a),0))*.38*scale
        mesh("Broad banana leaf",[crown,mid+side,end,mid-side],[(0,1,2,3)],random.choice(leaves)); beam("Banana leaf midrib",crown,end,.025*scale,timber)
areca(-8.5,5.2,6); areca(8.8,7,5)
banana(-7.8,-9.5); banana(7.7,-8.7,.92); banana(-11,2.5,.9)
# One individually sourced, scanned tropical broadleaf specimen replaces the toy-like canopy.
pachira_path=os.path.join(HERE,"assets","pachira_aquatica_01_1k.blend")
if os.path.exists(pachira_path):
    with bpy.data.libraries.load(pachira_path,link=False) as (data_from,data_to):
        data_to.objects=[name for name in data_from.objects if name]
    root=bpy.data.objects.new("Poly Haven Pachira Aquatica 01 — scanned tree",None)
    scene.collection.objects.link(root)
    root.location=(-13.2,2.5,0); root.scale=(.92,.92,.92)
    for obj in data_to.objects:
        if obj:
            scene.collection.objects.link(obj)
            obj.parent=root
            obj.matrix_parent_inverse=root.matrix_world.inverted()
    scene["vegetation_source"]="Poly Haven Pachira Aquatica 01 — Rico Cilliers / Rob Tuytel — CC0"
else:
    beam("Fallback mango tree trunk",(-13,2,0),(-13.5,2,4.8),.36,bark)
    for dx,dy,dz in [(-2,.1,1.4),(1.8,.2,1.6),(0,1.4,1.8),(-.7,-1.2,1.4)]:
        beam("Fallback mango branch",(-13.5,2,3.2),(-13.5+dx,2+dy,3.2+dz),.13,bark)
    for i in range(28):
        loc=(-13.5+random.uniform(-3,3),2+random.uniform(-2.3,2.3),5+random.uniform(-.4,2.1))
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=random.uniform(.65,1.15),location=loc)
        o=bpy.context.object; o.name="Fallback mango canopy"; o.scale=(1,.8,.72); o.data.materials.append(random.choice(leaves))
for i in range(38):
    x=random.choice([-1,1])*random.uniform(6.8,11.5); y=random.uniform(-9,5.5)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=random.uniform(.35,.72),location=(x,y,.62))
    o=bpy.context.object; o.name="Garden shrub"; o.scale=(1.3,.85,.8); o.data.materials.append(random.choice(leaves))
# Lighting and camera
bpy.ops.object.light_add(type="SUN",location=(-10,-12,18)); sun=bpy.context.object
sun.name="Soft tropical morning sun"; sun.data.energy=.72
sun.rotation_euler=(radians(34),radians(-18),radians(-34)); sun.data.angle=radians(24)
bpy.ops.object.light_add(type="AREA",location=(1,-17,11)); fill=bpy.context.object
fill.name="Large soft veranda bounce"; fill.data.energy=650; fill.data.shape="DISK"; fill.data.size=16
fill.rotation_euler=(Vector((0,-2,2.5))-fill.location).to_track_quat("-Z","Y").to_euler()
bpy.ops.object.camera_add(location=(17.5,-39,9.2)); cam=bpy.context.object
cam.name="Hero exterior camera — architectural 16:9"
cam.rotation_euler=(Vector((0,-1.8,3.15))-cam.location).to_track_quat("-Z","Y").to_euler()
cam.data.lens=42; cam.data.sensor_width=36; cam.data.dof.use_dof=False; scene.camera=cam
scene["project"]="THE NEIGHBOURS"; scene["asset_id"]="GH-EXT-PROOF-001"
scene["asset_status"]="FIRST PROCEDURAL 3D PASS — NOT ART APPROVED"
scene["canon_note"]="Existing property of grandparents Srinivasa Rao and Saraswathi Rao."
scene["production_note"]="Second-pass authored scene with Poly Haven CC0 pure-sky HDRI and scanned Pachira tree when fetched; convex roof tiles and architectural camera. No generated images."
bpy.ops.wm.save_as_mainfile(filepath=HERE+"rao_house_exterior_proof.blend")
bpy.ops.render.render(write_still=True)
print("Created",HERE+"rao_house_exterior_proof.blend",HERE+"rao_house_exterior_proof.png")
