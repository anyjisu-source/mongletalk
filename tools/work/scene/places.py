from lib import *
R=random.Random(7)
# ---------- 건물 안 ----------
def room(wall='#f6e6cf',floor='#d9a877',base='#ffffff',plank=True):
    box(0,2.2,-.02,13,.2,5,wall,bev=0);box(0,-1.5,-.2,13,7.6,.2,floor,bev=0)
    if plank:
        for i in range(-16,17):box(i*.42,-1.5,.0,.012,7.6,.004,'#b98656',bev=0)
    box(0,2.07,0,13,.06,.16,base,bev=.01)
def window(x,z=1.15,w=1.3,h=1.15,sky='#a9dcf7',y=2.08,night=False,view=None):
    box(x,y,z,w+.16,.07,h+.16,'#ffffff');box(x,y-.03,z+.08,w,.04,h,'#27365f' if night else sky,emit=.55 if not night else .25,bev=0)
    if night:ball(x+w*.22,y-.05,z+h*.72,.13,'#fff2b8',(1,.2,1),emit=1.5);[ball(x-w*.35+i*.22,y-.05,z+h*(.35+.5*R.random()),.016,'#ffffff',(1,.3,1),emit=2) for i in range(5)]
    else:ball(x-w*.2,y-.045,z+h*.65,.14,'#ffffff',(1.7,.15,.75),emit=.6);ball(x-w*.06,y-.05,z+h*.72,.12,'#ffffff',(1.4,.15,.8),emit=.6);ball(x+w*.2,y-.04,z+.1,.34,'#7cc47f',(1.5,.1,.8));ball(x-w*.3,y-.04,z+.06,.26,'#5fb06c',(1.4,.1,.8))
    box(x,y-.05,z+.08,.05,.04,h,'#ffffff',bev=0);box(x,y-.05,z+.08+h/2,w,.04,.05,'#ffffff',bev=0);box(x,y-.08,z-.02,w+.3,.16,.07,'#ffffff')
def curtain(x,w=1.3,z=.95,h=1.65,c='#f3b7a4'):
    for s in(-1,1):
        for i in range(4):cyl(x+s*(w/2+.12)+s*i*.085-s*.12,1.96,z,.055,h,c,bev=0)
def frame(x,z,w,h,c='#fff',inn='#9fd3c7',n=None):
    box(x,2.07,z,w,.05,h,c);box(x,2.04,z+.05,w-.1,.03,h-.1,inn,bev=0)
    if n:emo(n,x,2.0,h*.62,z+h*.18,tilt=False)
def shelf(x,z,w=1.3,items=(),h=.26,c='#c98f5c',y=1.9):
    box(x,y,z,w,.3,.05,c)
    for i,n in enumerate(items):emo(n,x-w/2+w*(i+.5)/len(items),y-.05,h,z+.05)
def books(x,z,w,y=1.88,hh=.28,seed=1):
    q=random.Random(seed);a=x-w/2
    while a<x+w/2-.05:
        t=.045+q.random()*.05;h=hh*(.78+q.random()*.22);box(a+t/2,y,z,t,.2,h,q.choice(['#e4572e','#2e86ab','#f2b134','#4c9f70','#8e6bbf','#f78fa7','#41729f','#ffffff']),bev=.008);a+=t+.004
def bookcase(x,w=1.6,h=2.1,rows=4,c='#b57a4a',y=1.9,seed=3):
    box(x,y+.12,0,w,.06,h,c);box(x-w/2,y,0,.07,.34,h,c);box(x+w/2,y,0,.07,.34,h,c)
    for i in range(rows+1):
        box(x,y,i*(h-.06)/rows,w,.34,.06,c)
        if i<rows:books(x,.06+i*(h-.06)/rows,w-.16,y=y-.02,hh=(h/rows)*.74,seed=seed*10+i)
def table(x,y=-.2,w=1.7,d=.85,h=.72,c='#e9b57f',leg='#b97f4c',cloth=None):
    box(x,y,h-.07,w,d,.07,c,bev=.03)
    if cloth:box(x,y,h-.005,w*1.0,d*1.0,.015,cloth,bev=.005);box(x,y-d/2-.004,h-.2,w,.012,.2,cloth,bev=.003)
    for i in(-1,1):
        for j in(-1,1):cyl(x+i*(w/2-.12),y+j*(d/2-.12),0,.04,h-.06,leg)
def rtable(x,y=-.2,r=.62,h=.7,c='#ffffff',leg='#8a94a3'):
    cyl(x,y,h-.05,r,.05,c);cyl(x,y,0,.05,h-.04,leg);cyl(x,y,0,.3,.04,leg)
def chair(x,y,rot=0,c='#f2a65a',h=.4):
    e=bpy.data.objects.new('c',None);bpy.context.collection.objects.link(e);PARENT[0]=e
    box(0,0,h-.06,.46,.44,.07,c);box(0,.2,h+.12,.44,.06,.42,c,bev=.05)
    for i in(-1,1):
        cyl(i*.18,.17,0,.028,h+.2,'#a9693a')
        cyl(i*.18,-.17,0,.028,h-.04,'#a9693a')
    PARENT[0]=None;e.location=(x,y,0);e.rotation_euler=(0,0,rot)
def plant(x,y=1.5,s=1,pot='#ffffff'):
    cyl(x,y,0,.17*s,.34*s,pot,r2=.22*s)
    for i in range(9):
        a=i*2.4;ball(x+math.cos(a)*.2*s,y+math.sin(a)*.16*s,(.62+.09*(i%4))*s,.17*s,['#4c9f70','#5fb87c','#3d8b61'][i%3],(.55,.5,1.35),(math.sin(a)*.6,math.cos(a)*.7,0))
def lamp(x,z=2.35,c='#ffc85c',y=.6):
    cyl(x,y,z+.2,.012,1.6,'#6b5b4b',bev=0);cyl(x,y,z,.26,.22,c,r2=.09);ball(x,y,z+.02,.09,'#fff3c4',emit=3)
def sofa(x,y=1.1,w=2.4,c='#5aa9a4'):
    box(x,y,.12,w,.85,.34,c,bev=.1);box(x,y+.34,.3,w,.28,.7,c,bev=.12)
    for s in(-1,1):box(x+s*(w/2),y,.12,.26,.9,.56,c,bev=.12)
    for i in(-1,1):box(x+i*w*.24,y-.06,.42,w*.46,.62,.13,'#7cc4bf' if c=='#5aa9a4' else c,bev=.06)
def rug(x,y,r=1.5,c='#ffd98a',c2='#fff3d6'):
    cyl(x,y,0,r,.02,c,bev=.005,v=64);cyl(x,y,.012,r*.78,.012,c2,bev=.003,v=64);cyl(x,y,.02,r*.55,.01,c,bev=.003,v=64)
def board(x=0,z=.95,w=3.4,h=1.35,c='#2f7a5f',lines=(),frame_c='#c98f5c'):
    box(x,2.05,z,w+.16,.07,h+.16,frame_c);box(x,2.01,z+.08,w,.04,h,c,bev=0)
    for (dx,dz,l,cc) in lines:box(x+dx,1.985,z+dz,l,.012,.035,cc,bev=.01)
def counter(x=0,y=.35,w=3.6,h=.95,c='#ffffff',top='#c98f5c',d=.7,panel='#ef8354',strip=True):
    box(x,y,0,w,d,h-.06,c,bev=.03)
    if strip:
        n=int(w/.45)
        for i in range(n):box(x-w/2+(i+.5)*w/n,y-d/2-.01,.1,w/n*.78,.03,h-.32,panel,bev=.015)
    box(x,y,h-.06,w+.12,d+.12,.07,top,bev=.03)
def bed(x=0,y=.9,c='#7fb2e5',w=1.7,l=2.1,wood='#c98f5c',pillow=1):
    box(x,y,.12,w,l,.24,wood);box(x,y,.34,w*.97,l*.97,.2,'#ffffff',bev=.08);box(x,y-.32,.42,w*1.02,l*.7,.2,c,bev=.1);box(x,y+l/2,0,w+.1,.12,.95,wood,bev=.06)
    for i in range(pillow):box(x+(i-(pillow-1)/2)*.75,y+l/2-.36,.52,.68,.4,.16,'#fff8ea',bev=.08)
# ---------- 바깥 ----------
def ground(c='#9ed27c',c2=None):
    box(0,2,-.2,40,24,.2,c,bev=0)
def hills(cs=('#a5dc95','#c0e8ad'),y=9):
    for i,(x,r) in enumerate([(-7,4.2),(-2,3.2),(4,4.6),(9,3.6)]):ball(x,y+i%2,-2.1,r,cs[i%2],(1.3,.5,.75))
def cloud(x,z,s=1,y=8):
    for dx,dz,r in((0,0,.5),(.5,.08,.42),(-.5,.02,.38),(.1,.28,.4)):ball(x+dx*s,y,z+dz*s,r*s,'#ffffff',(1,.5,.8),emit=.45)
def tree(x,y=2.6,s=1,c='#5fb06c',kind='round'):
    cyl(x,y,0,.11*s,.95*s,'#a06b42',r2=.08*s)
    if kind=='round':
        for dx,dz,r in((0,1.35,.62),(-.36,1.15,.42),(.38,1.18,.42),(.05,1.75,.42)):ball(x+dx*s,y,dz*s,r*s,c,(1,.85,.95))
    else:
        for i in range(3):cyl(x,y,(.6+i*.45)*s,(.66-.15*i)*s,.65*s,c,r2=.05*s)
def bush(x,y=1.6,s=1,c='#5aa865'):
    for dx,r in((0,.32),(-.3,.24),(.3,.25)):ball(x+dx*s,y,.18*s,r*s,c,(1,.8,.85))
def bench(x,y=.9,c='#c98f5c',w=1.5):
    for i in range(3):box(x,y-.18+i*.16,.4,w,.13,.05,c,bev=.02)
    for i in range(3):box(x,y+.24,.52+i*.15,w,.05,.12,c,bev=.02)
    for s in(-1,1):box(x+s*(w/2-.15),y,0,.07,.44,.42,'#5b6775');box(x+s*(w/2-.15),y+.25,.4,.07,.05,.55,'#5b6775')
def house(x,y=4,w=1.6,h=1.5,c='#ffd9a0',roof='#d9604c',door='#7a5136',n=2):
    box(x,y,0,w,1.2,h,c,bev=.03);cyl(x,y,h,w*.86,.75,roof,r2=.08,v=4,bev=.02).rotation_euler=(0,0,math.pi/4)
    box(x,y-.61,0,.34,.05,.72,door,bev=.02)
    for i in(-1,1):box(x+i*w*.31,y-.61,h*.5,.32,.05,.36,'#ffffff');box(x+i*w*.31,y-.64,h*.5+.04,.25,.03,.28,'#a9dcf7',bev=0,emit=.3)
def building(x,y=4.6,w=1.5,h=3,c='#cfd9e6',rows=5,cols=3,win='#8fc7ea',sign=None):
    box(x,y,0,w,1.3,h,c,bev=.04)
    for r in range(rows):
        for k in range(cols):box(x-w/2+(k+.5)*w/cols,y-.66,.55+r*(h-.7)/rows,w/cols*.62,.04,(h-.7)/rows*.62,win,bev=.01,emit=.25)
    if sign:box(x,y-.72,.42,w*.86,.1,.26,sign,bev=.04)
def road(y=.2,d=1.7):
    box(0,y,-.02,40,d,.03,'#6d7580',bev=0)
    for i in range(-9,10):box(i*1.3,y,.012,.62,.07,.006,'#ffffff',bev=0)
def walk(y=-1.4,d=1.6,c='#e3dfd6'):
    box(0,y,0,40,d,.06,c,bev=0)
    for i in range(-20,21):box(i*.62,y,.055,.015,d,.01,'#c9c3b6',bev=0)
def street(sky=True,seed=2,shops=True):
    setup(sky='#d6eefc',amb=1.1,power=1.1);ground('#cfd6cc');q=random.Random(seed);x=-8.6
    pal=['#ffd9a0','#f6b7a0','#bcd9e8','#d9cbe8','#c8e0b8','#ffe4b3']
    i=0
    while x<9:
        w=1.5+q.random()*.7;h=2.2+q.random()*1.5;building(x+w/2,4.3,w,h,pal[i%6],rows=3+int(h>3),cols=2+int(w>1.9),sign=['#e4572e','#2e86ab','#4c9f70','#f2b134'][i%4]);x+=w+.06;i+=1
    box(0,2.7,0,40,1.6,.06,'#e3dfd6',bev=0);road(1.0,1.9);walk(-1.7,3.4)
def bus(x=0,y=1.15,c='#3d8fd6',rot=0,s=1):
    e=bpy.data.objects.new('b',None);bpy.context.collection.objects.link(e);PARENT[0]=e
    box(0,0,.2,3.4,1.0,1.35,c,bev=.14);box(0,-.02,1.0,3.42,1.0,.05,'#ffffff',bev=.01)
    for i in range(5):box(-1.25+i*.52,-.505,.82,.44,.03,.44,'#cfeaf8',bev=.03,emit=.25)
    box(1.42,-.505,.3,.4,.03,.98,'#e6f4fb',bev=.03,emit=.2);box(1.71,0,.72,.03,.86,.58,'#cfeaf8',bev=.03,emit=.25)
    for i in(-1.05,1.05):cyl(i,-.44,-.02+.0,.27,.16,'#2f353d',rx=math.pi/2).location.z=.26;cyl(i,-.53,0,.12,.03,'#cfd6dd',rx=math.pi/2).location.z=.26
    ball(1.7,-.36,.42,.07,'#fff3c4',(.4,1,1),emit=2)
    PARENT[0]=None;e.location=(x,y,0);e.rotation_euler=(0,0,rot);e.scale=(s,s,s)
def train(x=0,y=1.5,c='#f4f7fa',stripe='#e4572e'):
    box(x,y,.32,9,1.1,1.75,c,bev=.18);box(x,y-.56,.62,9,.03,.16,stripe,bev=0);box(x,y,.05,8.6,.8,.3,'#4a525c')
    for i in range(6):
        xx=x-3.5+i*1.4
        if i in(1,4):box(xx,y-.56,.42,.72,.04,1.42,'#dfe6ec',bev=.04);box(xx-.17,y-.585,1.0,.26,.03,.6,'#bfe3f5',emit=.25);box(xx+.17,y-.585,1.0,.26,.03,.6,'#bfe3f5',emit=.25)
        else:box(xx,y-.56,1.05,1.0,.04,.6,'#bfe3f5',bev=.06,emit=.25)
def sign(x,y,h=1.7,c='#2e86ab',n=None,w=.5):
    cyl(x,y,0,.035,h,'#7b8794');box(x,y-.03,h-.1,w,.07,w,c,bev=.06)
    if n:emo(n,x,y-.09,w*.7,h-.1+w*.15,tilt=False)
