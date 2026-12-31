from scenes2 import *
import scenes2,scenes
Q={}
KB=dict()
def T(s,x,y,z,size=.5,h='#3b4a5a',ex=.04,rx=PI/2,rz=0,font=None):
    c=bpy.data.curves.new('x','FONT');c.body=s;c.size=size;c.extrude=ex;c.bevel_depth=.008;c.align_x='CENTER';c.materials.append(mat(h))
    if font:c.font=bpy.data.fonts.load(font,check_existing=True)
    o=bpy.data.objects.new('x',c);bpy.context.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=(rx,0,rz)
    if PARENT[0]:o.parent=PARENT[0]
    return o
def pond(x,y,r=1.3,c='#6cc7e8'):
    cyl(x,y,0,r*1.08,.02,'#8fae6b',v=64,bev=.005);o=cyl(x,y,.012,r,.02,c,v=64,bev=.004,rough=.12);return o
def field(x0=-2.6,x1=2.6,y=.2,rows=3,n='carrot',h=.0):
    for r in range(rows):box((x0+x1)/2,y+r*.62,0,x1-x0,.34,.1,'#9a6b45',bev=.045)
def flower(x,y,s=1,c='#ffd34d',mid='#8a5a2c'):
    cyl(x,y,0,.018*s,.42*s,'#4c9f70',bev=0);[ball(x+math.cos(i*PI/3)*.085*s,y-.01,.46*s+math.sin(i*PI/3)*.085*s,.058*s,c,(1,.4,1)) for i in range(6)];ball(x,y-.03*s,.46*s,.052*s,mid,(1,.5,1));ball(x+.07*s,y,.18*s,.07*s,'#5fb87c',(1.4,.35,.6),(0,-.5,0))
def easel(x,y,n=None,c='#ffffff'):
    for s in(-1,1):tube([(x+s*.36,y+.05,0),(x+s*.08,y+.12,1.5)],.022,'#a9693a')
    box(x,y+.02,.55,.86,.04,.72,c,rx=-.08);n and emo(n,x,y-.06,.5,.66,tilt=False)
def benchtable(x=0,y=-.45,w=2.4,h=.62,c='#ffffff'):table(x,y,w,.8,h,c,'#8a94a3')
def lab(n=None,**k):
    setup(**k);room('#e8f3f6','#cfd9dd',plank=False);window(-2.5,1.1,1.15,1.1);shelf(2.3,1.55,1.5,['test-tube','petri','books']);shelf(2.3,1.0,1.5,['microbe','test-tube','light-bulb']);box(.15,2.04,1.0,2.3,.06,1.15,'#c3ccd5');box(.15,2.0,1.05,2.2,.03,1.05,'#ffffff',bev=0);n and emo(n,.15,1.94,.7,1.2,tilt=False)
def face_light(pw=330,h='#ffd9ae'):
    for x in (-1.6,1.6):
        l=bpy.data.lights.new('f','AREA');l.shape='DISK';l.size=2.2;l.energy=pw/2;l.color=col(h)[:3];a=bpy.data.objects.new('f',l);bpy.context.collection.objects.link(a);a.location=(x,-5.6,1.9);a.rotation_euler=(Vector((x*.5,0,.75))-Vector(a.location)).to_track_quat('-Z','Y').to_euler()
def night(stars=60,moon=True,g='#4d7466',sky='#26316a',amb=1.05,power=1.0,mx=3.0,mz=3.0):
    setup(sky='#9aa6e0',amb=amb,power=power,sun='#eef0ff');face_light();box(0,13,-4,60,.2,24,sky,bev=0,emit=.45);ground(g);q=random.Random(8)
    for i in range(stars):ball(-5.8+q.random()*11.6,12,.15+q.random()*1.75,.018+q.random()*.028,'#fff8d8',emit=4)
    if moon:ball(mx,11,1.35,.42,'#fff1b0',emit=1.2)
def space(sky='#141a3a',stars=110):
    setup(sky='#8792c8',amb=.32,power=1.0,sun='#fff6e0');box(0,9,-9,60,.2,26,sky,bev=0,emit=.35);q=random.Random(3)
    for i in range(stars):ball(-7+q.random()*14,8.5,-3+q.random()*9,.012+q.random()*.03,'#ffffff',emit=4)
TILT=[-.5]
def tball(x,y,z,r,img,rz=0,ry=0,emit=.0):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=96,ring_count=48,location=(x,y,z));o=bpy.context.object;bpy.ops.object.shade_smooth();o.rotation_mode='YXZ';o.rotation_euler=(TILT[0] if 'earth' in img else 0,ry,rz)
    m=bpy.data.materials.new('tb');m.use_nodes=True;n=m.node_tree;q=n.nodes['Principled BSDF'];i=n.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(img,check_existing=True)
    h=n.nodes.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=1.15;h.inputs['Value'].default_value=1.0 if 'earth' in img else 1.25;n.links.new(i.outputs[0],h.inputs['Color']);n.links.new(h.outputs[0],q.inputs['Base Color']);q.inputs['Roughness'].default_value=.55
    n.links.new(h.outputs[0],q.inputs['Emission Color']);q.inputs['Emission Strength'].default_value=.18+emit
    o.data.materials.append(m)
    if PARENT[0]:o.parent=PARENT[0]
    return o
def earth(x,y,z,r=.5,rz=2.95):tball(x,y,z,r,'/tmp/sc/tex/earth.jpg',rz)
def moon(x,y,z,r=.2):tball(x,y,z,r,'/tmp/sc/tex/moon_1024.jpg',1.57)
def sunball(x,y,z,r=.7):ball(x,y,z,r,'#ffae1f',emit=1.05)
def arrow(a,b,h='#e4572e',r=.035,bend=0):
    A,B=Vector(a),Vector(b);m=(A+B)/2+Vector((0,0,bend));d=(B-m).normalized() if bend else (B-A).normalized();E=B-d*r*4
    tube([tuple(A),tuple(m),tuple(E)],r,h);bpy.ops.mesh.primitive_cone_add(radius1=r*2.6,radius2=0,depth=r*5.5,location=tuple(E+d*r*1.6));o=bpy.context.object;o.rotation_euler=d.to_track_quat('Z','Y').to_euler();fin(o,h)
def magnet(x,y,z,s=1,rot=0):
    e=bpy.data.objects.new('m',None);bpy.context.collection.objects.link(e);o=PARENT[0];PARENT[0]=e
    tube([(-.3,0,0),(-.3,0,.35),(0,0,.66),(.3,0,.35),(.3,0,0)],.1,'#d93636');cyl(-.3,0,-.16,.102,.18,'#dfe5ea',metal=.5,rough=.3);cyl(.3,0,-.16,.102,.18,'#dfe5ea',metal=.5,rough=.3)
    PARENT[0]=o;e.location=(x,y,z);e.scale=(s,s,s);e.rotation_euler=(0,rot,0)
def barmag(x,y,z,s=1,flip=False):
    a,b=('#d93636','#2f6fd0') if not flip else('#2f6fd0','#d93636');box(x-.32*s,y,z,.64*s,.24*s,.2*s,a,bev=.02);box(x+.32*s,y,z,.64*s,.24*s,.2*s,b,bev=.02);T('N' if not flip else 'S',x-.32*s,y-.125*s,z+.045*s,.16*s,'#ffffff',.004);T('S' if not flip else 'N',x+.32*s,y-.125*s,z+.045*s,.16*s,'#ffffff',.004)
def clipx(x,y,z,s=1,r=0):tube([(x-.05*s,y,z),(x+.05*s,y,z+.0),(x+.06*s,y,z+.05*s),(x-.05*s,y,z+.05*s),(x-.04*s,y,z+.02*s)],.008*s,'#9aa6b2',metal=.6,rough=.3)
def beaker(x,y,z,liq='#8fdcf5',lv=.5,s=1,bub=0):
    cyl(x,y,z,.2*s,.46*s,'#e4f4fb',bev=.01,rough=.06,alpha=.14);cyl(x,y,z+.012*s,.186*s,.44*s*lv,liq,bev=.006,rough=.15,alpha=.97);cyl(x,y,z+.45*s,.212*s,.02*s,'#ffffff',bev=.006,alpha=.7)
    q=random.Random(int(x*50));[ball(x+(q.random()-.5)*.26*s,y-.1*s,z+q.random()*.42*s*lv,.018*s,'#ffffff') for i in range(bub)]
def ttube(x,y,z,c,s=1):cyl(x,y,z,.055*s,.42*s,'#e4f4fb',alpha=.15,rough=.06,bev=.03);cyl(x,y,z+.01,.047*s,.24*s,c,bev=.03,rough=.15)
def flame(x,y,z,s=1):ball(x,y,z+.12*s,.09*s,'#ff8a1f',(1,1,1.8),emit=.9);ball(x,y-.055*s,z+.085*s,.05*s,'#ffd23a',(1,1,1.7),emit=1.1)
def lamp2(x,y,z,s=1):cyl(x,y,z,.16*s,.14*s,'#cfe6f2',r2=.1*s,alpha=.8,rough=.1);cyl(x,y,z+.14*s,.045*s,.05*s,'#c9a24a');flame(x,y,z+.19*s,s)
def candle(x,y,z,s=1,lit=True):cyl(x,y,z,.075*s,.42*s,'#fff3e0');cyl(x,y,z+.42*s,.008*s,.05*s,'#3b3b46',bev=0);lit and flame(x,y,z+.44*s,s*.9)
def bulb(x,y,z,on=True,s=1):
    ball(x,y,z+.26*s,.17*s,'#ffdf6b' if on else '#e8eef2',emit=1.0 if on else 0,rough=.15);cyl(x,y,z,.075*s,.12*s,'#9aa6b2',metal=.5,rough=.35)
def dcell(x,y,z,s=1):
    a=cyl(x,y,z,.085*s,.38*s,'#2f353d',ry=PI/2);a.location=(x-.05*s,y,z+.09*s);b=cyl(x,y,z,.086*s,.14*s,'#d9a13a',ry=PI/2);b.location=(x+.2*s,y,z+.09*s);c=cyl(x,y,z,.03*s,.05*s,'#dfe5ea',ry=PI/2);c.location=(x+.29*s,y,z+.09*s)
def mountain(x,y,r,h,c='#7d9b6a',snowy=True,v=9):
    cyl(x,y,-.05,r,h,c,r2=.06,v=v,bev=0)
    if snowy:cyl(x,y,-.05+h*.7,r*.31,h*.32,'#ffffff',r2=.03,v=v,bev=0)
def volcano(x,y,s=1,lava=True,cut=False):
    cyl(x,y,-.02,1.7*s,1.75*s,'#8a6a58',r2=.42*s,v=40,bev=.01);cyl(x,y,1.68*s,.36*s,.08*s,'#ff6a1f',emit=1.6)
    if lava:
        for a in(-2.1,-1.5,-1.0):tube([(x+math.cos(a)*.36*s,y+math.sin(a)*.36*s,1.76*s),(x+math.cos(a)*.75*s,y+math.sin(a)*.75*s,1.28*s),(x+math.cos(a)*1.3*s,y+math.sin(a)*1.3*s,.5*s)],.075*s,'#ff5a1a',emit=1.3)
        q=random.Random(2);[ball(x+(q.random()-.5)*.9*s,y,(1.95+q.random()*.8)*s,(.03+q.random()*.05)*s,'#ff7a2a',emit=2) for i in range(16)]
        for dx,dz,r in((0,2.3,.34),(.3,2.55,.4),(-.25,2.65,.42),(.1,2.95,.5)):ball(x+dx*s,y+.25,dz*s,r*s,'#8b8f98',rough=1)
def strata(x=0,y=.6,w=4.6,d=1.3,tilt=0,fossil=False,cols=('#b98b5e','#d8b27a','#8f7a68','#e3c79a','#a66a4a','#cdb08a')):
    z=0
    for i,c in enumerate(cols):
        h=[.3,.22,.34,.2,.28,.24][i%6];o=box(x,y,z,w-.02*i,d,h,c,bev=.03);z+=h
    if fossil:emo('spiral-shell',x-1.0,y-d/2-.05,.34,.36,tilt=False);emo('fish',x+.35,y-d/2-.05,.3,.95,tilt=False);emo('fallen-leaf',x+1.35,y-d/2-.05,.3,.32,tilt=False)
    box(x,y,z,w,d,.1,'#8fcf6a',bev=.04);return z+.1
def plantx(x,y,z=0,s=1,roots=True):
    tube([(x,y,z),(x+.02,y,z+.45*s),(x,y,z+.95*s)],.03*s,'#4c9f70')
    for i,(a,h) in enumerate(((1,.4),(-1,.55),(1,.72),(-1,.88))):ball(x+a*.2*s,y-.02,z+h*s,.17*s,'#5fc27f',(1.3,.35,.55),(0,-a*.5,0))
    if roots:
        for a in(-.28,-.1,.1,.28):tube([(x,y,z),(x+a*.6*s,y-.03,z-.2*s),(x+a*1.3*s,y,z-.45*s)],.014*s,'#f2e3c2')
def tablet(x,y,z,n,s=.4):box(x,y,z,.8*s,.04,1.25*s,'#2f353d',bev=.03);box(x,y-.022,z+.05*s,.72*s,.01,1.14*s,'#ffffff',bev=.01,emit=.2);n and emo(n,x,y-.05,.55*s,z+.35*s,tilt=False)
# ---------- 우리나라 건물과 유물 ----------
def giwa(x,y,z,w,d,h=.42,c='#4d5a6b'):
    box(x,y,z,w+.5,d+.45,.07,'#3f4a58',bev=.02);cyl(x,y,z+.06,1,.01,c) if False else None
    for s in(-1,1):o=box(x,y+s*(d+.4)/4,z+.05+h/2-.03,w+.42,math.hypot((d+.45)/2,h)+.05,.07,c,rx=s*-math.atan2(h,(d+.45)/2),bev=.015)
    tube([(x-w/2-.28,y,z+h+.17),(x-w/4,y,z+h+.07),(x+w/4,y,z+h+.07),(x+w/2+.28,y,z+h+.17)],.055,'#5b6878')
    n=int((w+.4)/.16);[tube([(x-w/2-.2+i*(w+.4)/n,y-(d+.45)/2,z+.09),(x-w/2-.2+i*(w+.4)/n,y-.02,z+h+.06)],.018,'#5b6878') for i in range(n+1)]
def hanok(x=0,y=2.0,w=3.2,s=1,palace=False):
    base='#d9d3c6';box(x,y,0,w+.5,1.5,.24 if not palace else .42,base,bev=.03);z=.24 if not palace else .42;k=5 if w>2.6 else 4
    for i in range(k):cyl(x-w/2+.1+i*(w-.2)/(k-1),y-.55,z,.065,.95,'#a8443a' if palace else '#8a5a3c')
    box(x,y+.1,z,w-.1,.9,.95,'#f6ead2',bev=.01)
    for i in range(k-1):
        cx=x-w/2+.1+(i+.5)*(w-.2)/(k-1);box(cx,y-.37,z+.08,(w-.2)/(k-1)*.7,.04,.72,'#fffaf0' if not palace else '#3f8f7d',bev=.01);[box(cx+j*.09,y-.4,z+.08,.014,.02,.72,'#a9793f',bev=0) for j in(-1,0,1)]
    box(x,y-.1,z+.95,w+.15,1.15,.1,'#3f8f7d' if palace else '#8a5a3c',bev=.01);giwa(x,y-.05,z+1.05,w+.1,1.25,.5)
    if palace:box(x,y,z+1.5,w*.6,.7,.42,'#a8443a',bev=.01);giwa(x,y-.02,z+1.92,w*.66,.85,.42)
def fort(x,y,w=6,h=1.0,c='#a9a69c',gate=True):
    q=random.Random(5)
    for r in range(int(h/.2)):
        xx=x-w/2+(r%2)*.12
        while xx<x+w/2:l=.26+q.random()*.16;box(xx+l/2,y,r*.2,l-.015,.5,.19,['#b5b2a8','#a29f95','#c2bfb5'][q.randrange(3)],bev=.02);xx+=l
    [box(x-w/2+.2+i*.4,y-.1,h,.26,.25,.18,'#b5b2a8',bev=.02) for i in range(int(w/.4))]
def pagoda(x,y,s=1,n=3):
    z=0;box(x,y,z,1.0*s,1.0*s,.16*s,'#c9c4b8');z+=.16*s
    for i in range(n):w=(.62-.12*i)*s;box(x,y,z,w,w,.36*s*(1-.12*i),'#d6d1c5');z+=.36*s*(1-.12*i);box(x,y,z,w+.3*s,w+.3*s,.09*s,'#bdb8ab',bev=.02);z+=.09*s
    cyl(x,y,z,.05*s,.3*s,'#bdb8ab',r2=.02*s)
def dolmen(x,y,s=1):box(x-.5*s,y,0,.2*s,.8*s,.75*s,'#a7a49a',bev=.06);box(x+.5*s,y,0,.2*s,.8*s,.75*s,'#a7a49a',bev=.06);box(x,y,.75*s,1.9*s,1.25*s,.26*s,'#b9b6ab',bev=.11)
def pot(x,y,z=0,s=1,c='#c9814f',pat=True):
    ball(x,y,z+.3*s,.3*s,c,(1,1,1.0),rough=.8);cyl(x,y,z+.52*s,.17*s,.12*s,c,r2=.21*s);cyl(x,y,z,.14*s,.06*s,c)
    if pat:[cyl(x,y,z+.3*s+i*.07*s,.302*s*math.cos(abs(i)*.24)+.002,.012*s,'#8a5230',bev=0) for i in(-1,0,1)]
def celadon(x,y,z=0,s=1):
    cyl(x,y,z,.13*s,.3*s,'#8fbfae',r2=.17*s,rough=.2);ball(x,y,z+.5*s,.27*s,'#8fbfae',(1,1,.85),rough=.18);cyl(x,y,z+.68*s,.09*s,.1*s,'#8fbfae',r2=.12*s,rough=.2);[ball(x+math.cos(a)*.2*s,y-abs(math.sin(a))*.2*s,z+.5*s,.03*s,'#eef6f0') for a in(.4,1.2,2.0,2.8)]
def turtleship(x,y,z,s=1):
    e=bpy.data.objects.new('t',None);bpy.context.collection.objects.link(e);o=PARENT[0];PARENT[0]=e
    ball(0,0,.25,.9,'#8a5a3c',(1.25,.52,.42));box(0,0,.28,2.05,.92,.3,'#9a6b45',bev=.08);ball(0,0,.56,.86,'#4f6f5c',(1.16,.52,.5));[cyl(-.75+i*.25,-.18-.14*math.cos((i-3)*.45),.86-.03*abs(i-3)-.05,.022,.13,'#c9d0d6',r2=.003) for i in range(7)]
    for i in range(6):c=cyl(0,0,0,.05,.1,'#2a2220',rx=PI/2);c.location=(-.75+i*.3,-.47,.44);tube([(-.8+i*.32,-.42,.25),(-.88+i*.32,-.85,-.02)],.022,'#c9a06b')
    tube([(1.05,0,.42),(1.28,0,.62),(1.32,0,.92)],.1,'#5f8f6c');ball(1.4,0,1.0,.17,'#5f8f6c',(1.25,.85,.85));ball(1.47,-.13,1.06,.03,'#ffffff');[tube([(1.32,j*.06,1.1),(1.2,j*.1,1.26)],.018,'#e9d9a8') for j in(-1,1)]
    PARENT[0]=o;e.location=(x,y,z);e.scale=(s,s,s)
def sea(c='#4cb4dd',y=3,d=14,z=-.05):
    box(0,y,z-.1,40,d,.1,c,bev=0,rough=.3);q=random.Random(4);[tube([(x-.35,yy,z+.01),(x,yy-.03,z+.03),(x+.35,yy,z+.01)],.02,'#dff4fc') for x,yy in [(-4+q.random()*8,y-d/2+.5+q.random()*(d*.5)) for i in range(16)]]
def hat(x,y,z,s=1):cyl(x,y,z,.34*s,.025*s,'#22262c',bev=.008);cyl(x,y,z+.02*s,.15*s,.24*s,'#22262c',r2=.13*s)
def king(x,y=-.3,rot=0,z=0,**k):
    e=p('m',x,y,rot,z=z,**{**dict(top='#c43a34',bottom='#c43a34',skirt=True,hair='#22262c'),**k});return e
def crownk(x,y,z):cyl(x,y,z,.2,.17,'#22262c');box(x,y+.12,z+.1,.26,.05,.24,'#22262c');[ball(x+s*.27,y+.1,z+.17,.07,'#22262c',(1.5,.3,.8)) for s in(-1,1)]
def seon(n,x,y,rot=0,**k):
    q=dict(top='#f4efe2',bottom='#e8e2d2',hair='#22262c');q.update(k);p(n,x,y,rot,**q)
def flag(x,y,h=2.2,n='flagkr',s=.7):cyl(x,y,0,.03,h,'#cfd6dd');emo(n,x+s*.55,y-.02,s*.72,h-s*.75,tilt=False)
def scrollx(x,y,z,w=.7,h=.5):box(x,y,z,w,h,.012,'#f6e8c6',bev=.003);[cyl(x+s*w/2,y,z,.03,h+.1,'#a9693a',rx=PI/2) for s in(-1,1)];[box(x-w*.3+i*w*.15,y+.02,z+.012,.02,h*.62,.003,'#3b3b46',bev=0) for i in range(5)]
def ballotbox(x,y,z=0,s=1):box(x,y,z,.62*s,.5*s,.62*s,'#ffffff');box(x,y-.252*s,z+.16*s,.36*s,.01,.3*s,'#2e86ab',bev=.004);box(x,y,z+.62*s,.3*s,.05*s,.012,'#22304a',bev=0);box(x+.05,y,z+.62*s,.02,.2*s,.26*s,'#ffffff',rz=.2,bev=.003)
def scale2(x,y,z=0,s=1,tilt=0):
    cyl(x,y,z,.26*s,.05*s,'#c9a24a',metal=.4,rough=.35);cyl(x,y,z,.03*s,1.05*s,'#c9a24a',metal=.4,rough=.35);d=tilt*.2*s;tube([(x-.55*s,y,z+1.03*s-d),(x,y,z+1.05*s),(x+.55*s,y,z+1.03*s+d)],.022*s,'#c9a24a',metal=.4)
    for k in(-1,1):
        zz=z+1.03*s+k*d;[tube([(x+k*.55*s,y,zz),(x+k*.55*s+j*.2*s,y,zz-.42*s)],.007*s,'#8a94a3') for j in(-1,1)];cyl(x+k*.55*s,y,zz-.46*s,.13*s,.05*s,'#c9a24a',r2=.24*s,metal=.4,rough=.35)
    return z+1.03*s-d-.42*s,z+1.03*s+d-.42*s
def globe(x,y,z,s=1):cyl(x,y,z,.24*s,.05*s,'#8a5a3c');tube([(x,y,z+.05*s),(x+.42*s,y,z+.3*s),(x+.4*s,y,z+.85*s),(x+.05*s,y,z+1.12*s)],.03*s,'#c9a24a');earth(x,y,z+.62*s,.42*s)
