import bpy,math,random,os,sys
from mathutils import Vector,Matrix
IMG='/home/claude/mongletalk/img46/';EXTRA='/tmp/sc/emo/'
M={}
def col(h):
    h=h.lstrip('#');h=''.join(q*2 for q in h) if len(h)==3 else h;c=[int(h[i:i+2],16)/255 for i in (0,2,4)];return [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]+[1]
def mat(h,rough=.55,metal=0,emit=0,alpha=1):
    k=(h,rough,metal,emit,alpha)
    if k in M:return M[k]
    m=bpy.data.materials.new(h);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=col(h);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if emit:b.inputs['Emission Color'].default_value=col(h);b.inputs['Emission Strength'].default_value=emit
    if alpha<1:b.inputs['Alpha'].default_value=alpha
    M[k]=m;return m
PARENT=[None]
def fin(o,h,bev=0,smooth=True,**k):
    o.data.materials.append(h if not isinstance(h,str) else mat(h,**k))
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=4;b.limit_method='ANGLE'
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
        if bev or True:
            try:
                bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.shade_auto_smooth(angle=.7);o.select_set(False)
            except Exception:pass
    if PARENT[0]:o.parent=PARENT[0]
    return o
def box(x,y,z,sx,sy,sz,h,bev=.03,rz=0,rx=0,ry=0,**k):
    """바닥 가운데가 (x,y,z)"""
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z+sz/2),rotation=(rx,ry,rz));o=bpy.context.object;o.scale=(sx,sy,sz)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return fin(o,h,min(bev,min(sx,sy,sz)*.48),**k)
def cyl(x,y,z,r,hh,h,r2=None,bev=.02,rx=0,ry=0,v=40,**k):
    if r2 is None:bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=hh,vertices=v,location=(x,y,z+hh/2),rotation=(rx,ry,0))
    else:bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=hh,vertices=v,location=(x,y,z+hh/2),rotation=(rx,ry,0))
    return fin(bpy.context.object,h,min(bev,hh*.45),**k)
def ball(x,y,z,r,h,s=(1,1,1),rot=(0,0,0),**k):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=36,ring_count=20,location=(x,y,z),rotation=rot);o=bpy.context.object;o.scale=s;return fin(o,h,**k)
def tube(pts,r,h,closed=False,**k):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;c.use_fill_caps=True;c.resolution_u=14
    s=c.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for p,q in zip(s.bezier_points,pts):p.co=q;p.handle_left_type=p.handle_right_type='AUTO'
    s.use_cyclic_u=closed
    o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);c.materials.append(mat(h,**k))
    if PARENT[0]:o.parent=PARENT[0]
    return o
CAM=[0,-9,2.6]
def emo(n,x,y,hh,z=0,tilt=True,flip=False,emit=.0):
    """그림 파일을 카메라를 보고 서 있는 물건으로 놓는다"""
    p=IMG+n+'.webp'
    if not os.path.exists(p):p=EXTRA+n+'.png'
    im=bpy.data.images.load(p,check_existing=True)
    k=('e',n)
    if k not in M:
        m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];i=t.nodes.new('ShaderNodeTexImage');i.image=im
        t.links.new(i.outputs['Color'],b.inputs['Base Color']);t.links.new(i.outputs['Color'],b.inputs['Emission Color']);t.links.new(i.outputs['Alpha'],b.inputs['Alpha']);b.inputs['Emission Strength'].default_value=.42;b.inputs['Roughness'].default_value=.8;b.inputs['Specular IOR Level'].default_value=.1
        M[k]=m
    # 그림 아래쪽 빈칸을 셈해 바닥에 붙인다
    if ('b',n) not in M:
        from PIL import Image
        a=Image.open(p).convert('RGBA').getchannel('A');bb=a.point(lambda v:255 if v>40 else 0).getbbox();M[('b',n)]=(1-bb[3]/a.height,(bb[3]-bb[1])/a.height,((bb[0]+bb[2])/2)/a.width-.5)
    low,full,mid=M[('b',n)];s=hh/full
    rx=math.radians(90)-math.atan2(CAM[2]-1,-CAM[1]) if tilt else math.radians(90)
    a=math.atan2(x-CAM[0],-(CAM[1]-y))
    bpy.ops.mesh.primitive_plane_add(size=1,location=(x-(mid*s*(-1 if flip else 1)),y,z+s*(.5-low)*math.cos(math.radians(90)-rx)),rotation=(rx,0,-a*.6))
    o=bpy.context.object;o.scale=(-s if flip else s,s,1);o.data.materials.append(M[k])
    if PARENT[0]:o.parent=PARENT[0]
    return o
SK=['#ffd9b8','#f7c79c','#e0a072','#a86b45']
def person(x,y,z=0,rot=0,kid=False,sex='m',skin=0,hair='#3a2a22',style=None,top='#4a86c8',bottom='#38465e',shoe='#ffffff',l='down',r='down',face='smile',sit=False,skirt=False,scale=1,hold=None,hs=.26,glass=False,apron=None,hat=None):
    e=bpy.data.objects.new('p',None);bpy.context.collection.objects.link(e);old=PARENT[0];PARENT[0]=e
    sk=SK[skin];style=style or ('short' if sex=='m' else 'bob');dz=0
    LG=.46 if not kid else .4
    up=0 if not sit else -(LG-.40)
    # 다리
    for s in (-1,1):
        if sit:
            tube([(s*.1,-.02,.45+up+.0),(s*.11,-.24,.46+up),(s*.11,-.36,.40+up),(s*.11,-.38,.1)],.075,bottom);ball(s*.11,-.43,.05,.085,shoe,(.95,1.45,.7))
        else:
            tube([(s*.1,0,.5),(s*.1,0,.08)],.082,bottom);ball(s*.1,-.045,.055,.088,shoe,(.95,1.45,.72))
    b=.42+up
    # 몸통
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=40,ring_count=24,location=(0,0,b+.27));o=bpy.context.object;o.scale=(.235,.175,.34);fin(o,top)
    cyl(0,0,b-.02,.2 if not skirt else .27,.2 if not skirt else .26,bottom if skirt else top,r2=.215 if not skirt else .17,bev=.03)
    if apron:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=40,ring_count=24,location=(0,-.02,b+.2));o=bpy.context.object;o.scale=(.2,.175,.27);fin(o,apron)
    # 목, 머리
    cyl(0,0,b+.55,.07,.12,sk);hr=.25 if kid else .225;hz=b+.62+hr*.93
    ball(0,0,hz,hr,sk,(1.02,.96,1))
    for s in (-1,1):ball(s*hr*1.0,.01,hz-.02,.045,sk,(.6,1,1.15))
    F=-hr*.955
    def eye(dx):
        zz=hz-.015
        if face in('sleep','happy'):tube([(dx-.032,F+.004,zz+(0 if face=='happy' else .012)),(dx,F-.012,zz+(.022 if face=='happy' else -.006)),(dx+.032,F+.004,zz+(0 if face=='happy' else .012))],.0095,'#2a2220')
        else:ball(dx,F+.012,zz,.026,'#241c1a',(.85,.5,1.2),rough=.2);ball(dx+.009,F-.002,zz+.014,.0075,'#ffffff',emit=.6)
    eye(-.085);eye(.085)
    m=hz-.095
    fy=-math.sqrt(max(0,hr*hr*.92-(hz-m)**2))*.965
    if face=='sad':tube([(-.045,fy+.004,m-.012),(0,fy-.008,m+.012),(.045,fy+.004,m-.012)],.009,'#a4483a')
    elif face=='talk':ball(0,fy+.006,m,.036,'#8f3328',(1.05,.45,.85))
    elif face=='oh':ball(0,fy+.006,m,.026,'#8f3328',(.9,.5,1.2))
    else:tube([(-.05,fy+.007,m+.012),(0,fy-.007,m-.014),(.05,fy+.007,m+.012)],.009,'#a4483a')
    for s in (-1,1):ball(s*.135,F*.82,hz-.07,.036,'#ff9d8c',(1,.32,.7),alpha=.55)
    if glass:
        for s in (-1,1):
            tube([(s*.085+.052*math.cos(a),F-.022,hz-.012+.052*math.sin(a)) for a in [i*math.pi/3 for i in range(6)]],.007,'#3b3b46',closed=True)
    # 머리 모양
    H=dict(rough=.62)
    if style!='bald':
        ball(0,.035,hz+.032,hr*1.075,hair,(1.03,1,1.0),**H)
        if style=='short':ball(-.07,F*.55,hz+hr*.72,hr*.5,hair,(1.25,.75,.5),(0,.35,0),**H);ball(.09,F*.5,hz+hr*.75,hr*.45,hair,(1.2,.75,.5),(0,-.35,0),**H)
        if style in('bob','long','pony','bun','twin'):
            ball(-.09,F*.62,hz+hr*.62,hr*.52,hair,(1.15,.62,.62),(0,.55,0),**H);ball(.1,F*.6,hz+hr*.62,hr*.5,hair,(1.15,.62,.62),(0,-.55,0),**H)
        if style=='bob':
            for s in (-1,1):ball(s*hr*.86,.0,hz-.07,hr*.5,hair,(.55,.95,1.25),**H)
            ball(0,.12,hz-.07,hr*.95,hair,(1,.62,.9),**H)
        if style=='long':
            for s in (-1,1):ball(s*hr*.86,.02,hz-.13,hr*.52,hair,(.52,.9,1.75),**H)
            ball(0,.13,hz-.2,hr*.95,hair,(1,.5,1.35),**H)
        if style in('pony','bun'):
            for s in (-1,1):ball(s*hr*.95,-.03,hz-.06,hr*.3,hair,(.55,.8,1.55),**H)
        if style=='pony':ball(.02,.3,hz+.06,.11,hair,(.9,1,1.0),**H);ball(.02,.36,hz-.1,.085,hair,(.8,.8,1.9),**H);cyl(.02,.255,hz+.04,.05,.05,'#e8574a',rx=1.4)
        if style=='bun':ball(0,.08,hz+hr*1.2,.105,hair,**H)
        if style=='twin':
            for s in (-1,1):ball(s*.29,.05,hz-.05,.085,hair,(.85,.85,1.5),**H);ball(s*.255,.04,hz+.05,.04,'#ffb52e')
        if style=='cap':
            ball(0,.04,hz+.075,hr*1.12,hat or '#e4572e',(1.03,1.02,.95));cyl(0,F-.05,hz+.1,.16,.03,hat or '#e4572e',bev=.012)
    if hat=='chef':cyl(0,.02,hz+hr*.78,.17,.13,'#ffffff');ball(0,.02,hz+hr*.78+.19,.21,'#ffffff',(1,1,.62))
    # 팔
    sh=b+.46
    P={'down':((-.3,.0,sh-.2),(-.29,-.06,sh-.36)),'wave':((-.42,-.05,sh-.02),(-.44,-.12,sh+.28)),'hold':((-.3,-.13,sh-.2),(-.12,-.33,sh-.13)),'point':((-.38,-.12,sh-.06),(-.6,-.2,sh+.04)),'phone':((-.4,-.08,sh-.08),(-hr*1.08,-.08,hz-.07)),'cheer':((-.36,-.03,sh+.1),(-.33,-.08,sh+.44)),'table':((-.32,-.14,sh-.2),(-.2,-.36,sh-.17)),'chin':((-.3,-.2,sh-.2),(-.09,-.27,hz-.2)),'belly':((-.33,-.08,sh-.2),(-.08,-.22,sh-.26)),'give':((-.3,-.2,sh-.12),(-.24,-.5,sh-.02))}
    hands=[]
    for s,p in ((-1,l),(1,r)):
        a,c=P[p];sx=-s
        A=(s*.17,0,sh);B=(sx*a[0],a[1],a[2]);C=(sx*c[0],c[1],c[2])
        mid=tuple((B[i]*.62+C[i]*.38) for i in range(3))
        tube([A,B,C],.062,top);ball(*C,.072,sk);hands.append(C)
    if hold:
        for it in (hold if isinstance(hold,list) else [hold]):
            n,side=(it if isinstance(it,tuple) else (it,'m'))
            h=hands[0] if side=='l' else hands[1] if side=='r' else tuple((hands[0][i]+hands[1][i])/2 for i in range(3))
            PARENT[0]=e;q=emo(n,h[0],h[1]-.1,hs/scale/(.78 if kid else 1),h[2]-.05,tilt=False);q.rotation_euler[2]=-rot
    PARENT[0]=old;k=(.78 if kid else 1)*scale
    e.scale=(k,k,k);e.rotation_euler=(0,0,rot);e.location=(x,y,z);
    if old:e.parent=old
    return e
def bubble(x,y,z,n,w=.72,flip=False,h='#ffffff'):
    """말풍선 안에 말하는 물건을 넣는다"""
    z=min(z,1.5);x=max(-1.95,min(1.95,x))
    o=box(x,y,z,w,.1,w*.82,h,bev=.16,emit=.25);s=-1 if flip else 1
    cyl(x-s*w*.22,y,z-.13,.0,.2,h,r2=.12,bev=0,emit=.25)
    emo(n,x,y-.09,w*.6,z+w*.11,tilt=False)
def clear():
    for d in (bpy.data.objects,bpy.data.meshes,bpy.data.curves,bpy.data.materials,bpy.data.lights,bpy.data.cameras):
        for x in list(d):d.remove(x)
    M.clear();PARENT[0]=None
def setup(sky='#dff1fb',cam=(0,-8.6,2.45),look=(0,0,.93),lens=59,sun='#fff3dc',power=1.0,amb=.95,w=1040,h=520,samples=40):
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=samples;s.cycles.use_denoising=True;s.cycles.max_bounces=5;s.cycles.diffuse_bounces=3;s.cycles.transparent_max_bounces=10
    s.render.resolution_x=w;s.render.resolution_y=h;s.view_settings.view_transform='Standard';s.view_settings.look='None';s.view_settings.exposure=0;s.render.image_settings.file_format='PNG'
    wd=s.world or bpy.data.worlds.new('w');s.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes['Background'];bg.inputs[0].default_value=col(sky);bg.inputs[1].default_value=amb*.62
    CAM[:]=cam;c=bpy.data.cameras.new('c');c.lens=lens;o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=cam;o.rotation_euler=(Vector(look)-Vector(cam)).to_track_quat('-Z','Y').to_euler();s.camera=o
    def area(loc,size,pw,h,tgt=(0,0,.6)):
        l=bpy.data.lights.new('a','AREA');l.shape='DISK';l.size=size;l.energy=pw;l.color=col(h)[:3];a=bpy.data.objects.new('a',l);bpy.context.collection.objects.link(a);a.location=loc;a.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    area((-4.2,-6,6.8),3.0,560*power,sun);area((5,-6,4),5,190*power,'#dbe9ff')
def shot(path):
    bpy.context.scene.render.filepath=path;bpy.ops.render.render(write_still=True)
