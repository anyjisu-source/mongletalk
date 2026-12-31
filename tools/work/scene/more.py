from places import *
import places,lib
# 산과 구름이 창 밖으로 나가지 않게 고친 창문
def window(x,z=1.15,w=1.3,h=1.15,night=False,y=2.08,sky='#a9dcf7'):
    box(x,y,z,w+.16,.07,h+.16,'#ffffff');box(x,y-.03,z+.08,w,.04,h,'#27365f' if night else sky,emit=.5 if not night else .25,bev=0)
    if night:
        q=random.Random(int(x*10));ball(x+w*.22,y-.05,z+h*.72,.13,'#fff2b8',(1,.2,1),emit=1.5)
        for i in range(6):ball(x-w*.4+i*w*.15,y-.05,z+h*(.3+.6*q.random()),.015,'#ffffff',(1,.3,1),emit=2)
    else:
        for dx,dz,r in((-.2,.72,.11),(-.07,.76,.13),(.07,.72,.1)):ball(x+dx*w,y-.045,z+h*dz,r,'#ffffff',(1.1,.15,.8),emit=.5)
        ball(x+w*.16,y-.04,z+.2,.36,'#7cc47f',(1,.08,.42));ball(x-w*.2,y-.045,z+.17,.32,'#5fb06c',(1,.08,.34))
    box(x,y-.05,z+.08,.05,.04,h,'#ffffff',bev=0);box(x,y-.05,z+.06+h/2,w,.04,.05,'#ffffff',bev=0);box(x,y-.08,z-.02,w+.3,.16,.07,'#ffffff')
places.window=window
# ---------- 물건 ----------
def cup(x,y,z,c='#ffffff',s=1,band='#c98f5c'):
    cyl(x,y,z,.075*s,.24*s,c,r2=.1*s,bev=.01);cyl(x,y,z+.08*s,.0865*s,.09*s,band,r2=.0955*s,bev=.004);cyl(x,y,z+.24*s,.106*s,.03*s,'#4a3a30',bev=.01)
def icecup(x,y,z,c='#8a5a35',s=1):
    cyl(x,y,z,.08*s,.24*s,c,r2=.1*s,bev=.01,alpha=.95,rough=.15)
    for i in range(4):box(x+(-.03+.03*(i%3))*s,y-.03*s*(i%2),z+(.19+.02*i)*s,.06*s,.06*s,.06*s,'#e9f7ff',rz=i*.6,rx=.3,rough=.1,bev=.01)
    cyl(x+.03*s,y,z+.1*s,.012*s,.34*s,'#4c9f70',ry=.16)
def mug(x,y,z,c='#e4572e',s=1,inn='#6b3f22'):
    cyl(x,y,z,.1*s,.17*s,c);cyl(x,y,z+.162*s,.082*s,.012*s,inn,bev=.002);tube([(x+.09*s,y,z+.13*s),(x+.165*s,y,z+.09*s),(x+.09*s,y,z+.045*s)],.017*s,c)
def bowl(x,y,z,c='#ffffff',soup='#d8492b',kind='noodle',s=1):
    cyl(x,y,z,.1*s,.04*s,c);cyl(x,y,z+.03*s,.12*s,.15*s,c,r2=.235*s,bev=.012);cyl(x,y,z+.165*s,.215*s,.02*s,soup,bev=.003,rough=.25)
    q=random.Random(3);zz=z+.19*s
    if kind=='noodle':
        for i in range(9):a=i*.7;tube([(x+math.cos(a)*.15*s,y+math.sin(a)*.13*s,zz-.01*s),(x+math.cos(a+.9)*.08*s,y+math.sin(a+.9)*.07*s,zz+.02*s),(x+math.cos(a+2.1)*.15*s,y+math.sin(a+2.1)*.12*s,zz-.005*s)],.014*s,'#f7dc9a')
        ball(x+.07*s,y-.06*s,zz+.02*s,.055*s,'#fffaf0',(1,1,.6));ball(x+.07*s,y-.06*s,zz+.045*s,.03*s,'#f6a623',(1,1,.6))
    if kind=='rice':ball(x,y,z+.17*s,.2*s,'#fffaf2',(1,1,.62))
    if kind=='stew':
        for i in range(8):a=i*.8;box(x+math.cos(a)*.11*s*(1+i%2*.3),y+math.sin(a)*.1*s,zz-.02*s,.06*s,.06*s,.05*s,['#fff6e2','#f29a38','#fff6e2','#7bb661'][i%4],rz=a,bev=.012)
    if kind=='salad':
        for i in range(12):a=i*1.9;ball(x+math.cos(a)*.1*s*(.4+i%3*.4),y+math.sin(a)*.1*s*(.4+i%3*.4),zz+.02*s,.06*s,['#6cbf5a','#8fd16f','#4f9f49','#e8503a'][i%4],(1,1,.55))
    for i in range(5):a=q.random()*6.3;ball(x+math.cos(a)*.13*s,y+math.sin(a)*.12*s,zz+.012*s,.014*s,'#5aa865')
def chop(x,y,z,s=1,c='#8a4b2a'):
    for i in(0,1):tube([(x-.17*s,y+i*.045*s,z+.03),(x+.19*s,y+i*.02*s,z+.02)],.011*s,c)
    cyl(x+.13*s,y+.015*s,z,.025*s,.025*s,'#ffffff')
def plate(x,y,z,r=.22,c='#ffffff'):cyl(x,y,z,r*.72,.03,c,r2=r,bev=.008)
def glass(x,y,z,s=1,c='#cfeefc'):cyl(x,y,z,.06*s,.17*s,c,r2=.075*s,bev=.008,rough=.08,alpha=.75)
def paper(x,y,z,w=.3,h=.4,c='#ffffff',rz=0,lines=5):
    box(x,y,z,w,h,.012,c,bev=.003,rz=rz)
    for i in range(lines):box(x,y+h*.32-i*h*.15,z+.012,w*.7,.014,.003,'#8fa3b5',bev=0,rz=rz)
def laptop(x,y,z,rot=0,c='#cfd6de',s=1):
    e=bpy.data.objects.new('l',None);bpy.context.collection.objects.link(e);old=PARENT[0];PARENT[0]=e
    box(0,0,0,.5,.34,.025,c,bev=.01);box(0,.17,.02,.5,.025,.34,c,bev=.012,rx=-.2);box(0,.148,.045,.45,.01,.28,'#9fd8f2',bev=.004,rx=-.2,emit=.5);box(0,-.02,.025,.42,.18,.006,'#5b6775',bev=.004)
    PARENT[0]=old;e.location=(x,y,z);e.rotation_euler=(0,0,rot);e.scale=(s,s,s);return e
def suitcase(x,y,h=.62,c='#e4572e'):
    box(x,y,.05,h*.68,.26,h,c,bev=.07);[box(x+i*h*.17,y-.135,.12,.03,.02,h*.8,'#ffffff',bev=.008,alpha=.7) for i in(-1,0,1)]
    for s in(-1,1):cyl(x+s*h*.1,y,h+.03,.014,.3,'#7b8794');ball(x+s*h*.26,y,.04,.045,'#3b434d')
    box(x,y,h+.32,h*.28,.05,.04,'#3b434d')
def desk(x,y,rot=0,kid=True,stuff=None):
    table(x,y,.95,.55,.6 if kid else .7,'#f0c48f','#8a94a3')
    if stuff:emo(stuff,x,y-.08,.26,.61 if kid else .71)
def giftbox(x,y,z,s=.3,c='#e4572e',r='#ffd34d'):
    box(x,y,z,s,s,s*.8,c);box(x,y,z,s*.18,s*1.02,s*.82,r,bev=.005);box(x,y,z,s*1.02,s*.18,s*.82,r,bev=.005);ball(x-s*.16,y,z+s*.9,s*.17,r,(1.2,.7,.8));ball(x+s*.16,y,z+s*.9,s*.17,r,(1.2,.7,.8))
def cake(x,y,z,s=1,candles=5):
    plate(x,y,z,.36*s,'#ffffff');cyl(x,y,z+.03*s,.28*s,.22*s,'#fff1dc',bev=.03);cyl(x,y,z+.2*s,.285*s,.06*s,'#f78fa7',bev=.02)
    for i in range(8):a=i*math.pi/4;ball(x+math.cos(a)*.22*s,y+math.sin(a)*.22*s,z+.28*s,.035*s,'#e4334a')
    for i in range(candles):
        dx=(i-(candles-1)/2)*.09*s;cyl(x+dx,y,z+.26*s,.012*s,.14*s,['#4a86c8','#ffd34d','#5fb87c'][i%3]);ball(x+dx,y,z+.43*s,.022*s,'#ffb02e',(.8,.8,1.5),emit=5)
def camp():pass
def screen(x=0,z=1.0,w=2.4,h=1.3,bars=None,c='#ffffff',n=None):
    box(x,2.0,z,w+.1,.06,h+.1,'#3b4a5a');box(x,1.96,z+.05,w,.03,h,c,bev=0,emit=.2)
    if bars:
        for i,b in enumerate(bars):box(x-w*.32+i*w*.64/max(1,len(bars)-1),1.93,z+.18,w*.1,.04,b*h*.72,['#2e86ab','#f2b134','#e4572e','#4c9f70'][i%4],bev=.01)
        box(x,1.93,z+.15,w*.84,.03,.02,'#3b4a5a',bev=0)
    if n:emo(n,x,1.92,h*.6,z+h*.2,tilt=False)
def podium(x,y=0):box(x,y,0,.62,.46,.86,'#c98f5c');box(x,y-.03,.86,.74,.56,.06,'#a9693a',rx=.18)
def mic(x,y,z,s=1):cyl(x,y,z,.012*s,.3*s,'#3b434d',rx=.3);ball(x,y-.09*s,z+.31*s,.045*s,'#5b6775')
def fence(y=1.4,x0=-6,x1=6,c='#ffffff'):
    x=x0
    while x<x1:box(x,y,0,.09,.05,.62,c,bev=.02);x+=.24
    for z in(.18,.42):box((x0+x1)/2,y+.03,z,x1-x0,.04,.07,c,bev=.01)
# ---------- 장소 ----------
def outside(c='#b4e08f',sky='#cdebff',hill=True,**k):
    setup(**{**dict(sky=sky,power=1.3,amb=1.3),**k});ground(c)
    if hill:hills()
    cloud(-3.6,3.6,1.1);cloud(3.3,4.1,.9);cloud(.4,3.3,.6)
def classroom(lines=True,desks=True,**k):
    setup(**k);room('#fdf0d5','#d8ab78');board(.35,.98,3.0,1.2,lines=[(-1.0,.9,.8,'#fff'),(-1.0,.68,1.1,'#ffe08a'),(-1.05,.46,.9,'#fff'),(.75,.9,.7,'#fff'),(.75,.68,.9,'#fff')] if lines else [])
    window(-2.6,1.05,1.25,1.2);frame(2.75,1.55,.62,.5,inn='#ffd98a',n='sun');frame(2.75,.95,.62,.5,inn='#a9dcf7',n='star')
    if desks:
        for x in(-2.35,2.35):desk(x,.9)
def playground():
    outside('#b9e294');cyl(0,-.4,0,3.0,.03,'#f1dcae',v=64,bev=.01)
    # 미끄럼틀
    for i in(-.32,.32):cyl(1.5+i,1.35,0,.04,1.75,'#2e86ab');cyl(1.5+i,1.95,0,.04,1.75,'#2e86ab')
    box(1.5,1.65,1.1,.8,.75,.08,'#ffd34d');cyl(1.5,1.65,1.75,.62,.5,'#e4572e',r2=.04)
    o=box(2.55,1.65,.42,1.75,.55,.07,'#e4572e',ry=.66);[box(2.55,1.65+s*.28,.46,1.75,.05,.2,'#c9442a',ry=.66) for s in(-1,1)]
    for i in range(4):box(1.06,1.65,.2+i*.24,.06,.6,.06,'#ffffff')
    # 그네
    for x in(-3.0,-1.3):
        for s in(-1,1):cyl(x,1.6+s*.0,0,.045,1.9,'#4c9f70',rx=s*.22)
    tube([(-3.05,1.6,1.86),(-1.25,1.6,1.86)],.05,'#4c9f70')
    for x in(-2.6,-1.75):
        for s in(-.17,.17):cyl(x+s,1.6,.5,.01,1.36,'#7b8794',bev=0)
        box(x,1.6,.46,.44,.24,.05,'#f2b134')
    tree(-3.9,2.8,1.15);tree(3.95,3.0,1.2);bush(3.5,1.4)
def home(sofa_c='#5aa9a4',night=False,**k):
    setup(amb=.95 if not night else .8,power=1 if not night else .95,**k);room('#fbead2' if not night else '#e6d8c8','#c99566');window(-2.35,night=night);curtain(-2.35);sofa(.55,1.15,2.3,sofa_c);rug(.2,-.5,1.7);frame(.1,1.75,.62,.55,n='mountain',inn='#cdeaf7');frame(1.0,1.75,.62,.55,n='sunflower',inn='#fff0c9')
    cyl(2.35,1.3,0,.18,.04,'#7b5a3c');cyl(2.35,1.3,0,.02,1.5,'#7b5a3c');cyl(2.35,1.3,1.42,.3,.32,'#ffd98a',r2=.18);ball(2.35,1.3,1.5,.1,'#fff3c4',emit=2.5);plant(-1.35,1.5,.85)
def bedroom(night=True,c='#7fb2e5',sleeper=None,bx=.6):
    setup(sky='#dff1fb' if not night else '#b4bfe8',amb=1 if not night else .85,power=1 if not night else .85,sun='#fff3dc' if not night else '#ffe2b8');room('#dfe9f7' if not night else '#b9c3e6','#c99566');window(-2.2,night=night);curtain(-2.2,c='#f2b134');bed(bx,.75,c);box(bx+1.35,1.45,0,.55,.45,.5,'#c98f5c');cyl(bx+1.35,1.45,.5,.03,.18,'#7b5a3c');cyl(bx+1.35,1.45,.64,.17,.2,'#ffd98a',r2=.1,emit=1.2 if night else 0);rug(-1.4,-.55,1.0,'#f7b7a3','#fff0e4')
def kitchen(pot=True,**k):
    setup(**k);room('#fdf1dc','#d9b48a');window(0,1.35,1.3,.95)
    for x in(-2.3,-1.35,1.35,2.3):box(x,1.95,1.75,.9,.35,.72,'#ffffff',bev=.03);box(x+.3,1.76,1.82,.04,.03,.18,'#c98f5c')
    box(-.35,1.75,0,4.7,.62,.82,'#8cc7bd');box(-.35,1.73,.82,4.8,.7,.07,'#fff6e6')
    for i in range(6):box(-2.35+i*.8,1.43,.12,.7,.03,.6,'#a3d6cd');box(-2.35+i*.8,1.41,.6,.2,.03,.03,'#ffffff')
    box(2.7,1.65,0,.95,.75,2.0,'#eef3f6',bev=.08);box(2.7,1.26,1.25,.9,.02,.02,'#b9c6cf',bev=0);box(2.4,1.24,1.4,.04,.04,.35,'#9aa9b3');box(2.4,1.24,.75,.04,.04,.35,'#9aa9b3')
    if pot:box(-1.4,1.7,.88,.75,.5,.03,'#3b434d');cyl(-1.4,1.7,.91,.2,.2,'#e4572e');cyl(-1.4,1.7,1.11,.205,.03,'#c9442a');ball(-1.4,1.7,1.17,.03,'#2f353d')
def dining(cloth=None,**k):
    kitchen(**k);table(0,-.35,2.0,.95,.68,cloth=cloth)
def shop(kind='toy',cnt=True,**k):
    setup(**k);room('#fff0d9','#e0b98c');I={'toy':['teddy-bear','soccer-ball','balloon','building-construction','puzzle-piece','locomotive','musical-keyboard','kite'],'food':['bread','red-apple','cheese-wedge','honey-pot','banana','tomato','grapes','egg'],'book':None,'gift':['teacup-without-handle','mirror','candy','potted-plant','scarf','ring','radio','framed-picture'],'any':['soap','toothbrush','socks','umbrella','roll-of-paper','light-bulb','candy','bread']}[kind]
    I=[i for i in (I or []) if os.path.exists(IMG+i+'.webp')]
    for sx in(-1.75,1.75):
        for r in range(3):box(sx,1.85,.35+r*.68,2.7,.4,.06,'#c98f5c');[emo(I[(r*4+i+(0 if sx<0 else 2))%len(I)],sx-1.0+i*.67,1.75,.42,.41+r*.68) for i in range(4)]
        for s in(-1.35,1.35):box(sx+s,1.85,0,.07,.4,2.4,'#b57a4a')
def clothes(**k):
    setup(**k);room('#f3e6f2','#d9b48a')
    for x,cs in((-1.95,['#e4572e','#f2b134','#4a86c8','#5fb87c','#8e6bbf','#f78fa7']),(1.95,['#38465e','#2e86ab','#ffffff','#c98f5c','#e4572e','#7cc4bf'])):
        tube([(x-.95,1.5,1.55),(x+.95,1.5,1.55)],.025,'#7b8794')
        for s in(-.95,.95):cyl(x+s,1.5,0,.03,1.55,'#7b8794')
        for i,c in enumerate(cs):
            xx=x-.72+i*.29;box(xx,1.5,.85,.17,.36,.62,c,bev=.05);tube([(xx,1.5,1.55),(xx,1.5,1.46)],.01,'#7b8794')
    box(0,2.02,.35,.95,.06,1.75,'#c98f5c',bev=.05);box(0,1.98,.42,.8,.03,1.6,'#dff1fb',bev=.03,rough=.08,metal=.3);lamp(-1.9,2.5);lamp(1.9,2.5)
def station(tr=True,**k):
    setup(sky='#cfe6f5',**k);ground('#8d959c');box(0,3.2,0,14,.3,3.4,'#dfe7ec');[box(-5+i*2,3.02,1.9,1.5,.05,.8,'#a9dcf7',emit=.3,bev=.02) for i in range(6)]
    if tr:train(0,1.6)
    box(0,-1.9,0,16,4.2,.12,'#d9dde0',bev=.02);box(0,-.05,.12,16,.18,.012,'#ffd34d',bev=0)
def airport(plane=True,**k):
    setup(sky='#dff1fb',**k);room('#eef4f8','#dfe5ea',plank=False);box(0,2.06,.7,5.6,.05,1.75,'#9fd8f7',emit=.5,bev=0);[box(-2.8+i*1.4,2.0,.65,.07,.08,1.85,'#ffffff') for i in range(5)];box(0,2.0,.62,5.8,.1,.08,'#ffffff');box(0,2.0,2.45,5.8,.1,.08,'#ffffff')
    ball(-1.6,2.01,.95,.6,'#8fd08b',(2.6,.03,.35));ball(1.6,2.01,.95,.6,'#7cc47f',(2.6,.03,.3))
    if plane:emo('airplane',1.25,1.95,.95,1.25,tilt=False)
def hotel(**k):
    setup(**k);room('#f4dfc6','#a9745a');rug(0,-1.1,1.9,'#c94f4f','#e9a08c');frame(-2.6,1.4,.85,.95,n='sunrise-over-mountains',inn='#ffe3c2');lamp(-1.6,2.3);lamp(1.6,2.3)
    box(.3,2.0,1.15,2.1,.08,1.0,'#8a5a3c')
    for r in range(3):
        for i in range(6):box(-.5+i*.32,1.94,1.27+r*.3,.24,.04,.22,'#e9b57f',bev=.01);box(-.5+i*.32,1.9,1.33+r*.3,.05,.02,.1,'#ffd34d',bev=.01)
    counter(.3,.65,3.2,.92,'#8a5a3c','#e9b57f',.6,'#b57a4a');plant(-3.1,1.3,1.1);plant(3.0,1.3,1.1);cyl(1.4,.5,.93,.09,.05,'#ffd34d',r2=.02,metal=.6,rough=.3);ball(1.4,.5,1.0,.02,'#ffd34d')
def library(**k):
    setup(**k);room('#f3e4cb','#b9835a')
    for i,x in enumerate((-2.55,-.85,.85,2.55)):bookcase(x,1.6,2.2,4,seed=i+3)
def clinic(**k):
    setup(**k);room('#e6f3f2','#cfdfe0',plank=False);window(-2.4,1.15,1.2,1.05);box(1.0,2.03,1.35,.62,.05,.62,'#ffffff');box(1.0,1.99,1.45,.42,.03,.14,'#e4334a',bev=.02);box(1.0,1.975,1.31,.14,.03,.42,'#e4334a',bev=.02).location.z=1.52;shelf(2.4,1.55,1.2,['pill','adhesive-bandage','soap']);shelf(2.4,1.0,1.2,['stethoscope','test-tube'])
def park(b=True,**k):
    outside(**k);tree(-2.9,2.2,1.25);tree(2.8,2.6,1.3,'#6fbf73');tree(1.2,4.2,1.0,'#58a566','pine');tree(-1.2,4.4,1.1,'#58a566','pine');bush(3.6,1.0);bush(-3.7,.9)
    box(0,-1.2,0,16,1.7,.015,'#f0dcb4',bev=0)
    if b:bench(0,.75)
def beach(**k):
    setup(**{**dict(sky='#c4eaff',power=1.3,amb=1.35),**k});box(0,-1.6,-.2,40,9,.2,'#f6dfa9',bev=0);box(0,9,-.16,60,13,.12,'#4cc3e6',bev=0,rough=.35)
    for i in range(3):tube([(-9,2.75+i*.35,-.04),(-4,2.62+i*.4,-.04),(0,2.85+i*.35,-.04),(4,2.62+i*.4,-.04),(9,2.8+i*.35,-.04)],.055,'#ffffff')
    cloud(-3.4,2.9,1.0,14);cloud(3.2,3.4,1.2,14);ball(5.2,18,4.2,.9,'#fff0a8',emit=2)
def parasol(x,y=.9,c1='#e4572e'):
    cyl(x,y,0,.035,1.9,'#ffffff');cyl(x,y,1.62,.95,.42,c1,r2=.03,v=12,bev=0);cyl(x,y,1.615,.97,.05,'#ffffff',v=12,bev=0)
def stage(bars=None,n=None,**k):
    setup(sky='#cfd6ea',**k);room('#46557a','#c99566');[cyl(s*(3.1+i*.16),1.85,0,.1,3.2,'#c94f4f',bev=0) for s in(-1,1) for i in range(6)];screen(0,.95,2.6,1.35,bars=bars,n=n)
def study(bars=None,n=None,w=None,blank=False,**k):
    setup(**k);room('#e8f1f5','#d9b48a');window(-2.6,1.1,1.1,1.15);box(.5,2.04,.98,2.5,.06,1.2,'#c3ccd5');box(.5,2.0,1.03,2.4,.03,1.1,'#ffffff',bev=0);plant(2.9,1.4,1.05)
    if bars:
        for i,b in enumerate(bars):box(-.2+i*.45,1.97,1.18,.26,.03,b*.8,['#2e86ab','#f2b134','#e4572e','#4c9f70'][i%4],bev=.01)
        box(.5,1.97,1.15,1.9,.03,.02,'#3b4a5a',bev=0)
    elif n:emo(n,.5,1.94,.72,1.2,tilt=False)
    elif not blank:[box(.0+(i%2)*.15,1.97,1.95-i*.2,1.1-(i%3)*.2,.02,.04,['#2e86ab','#3b4a5a','#e4572e'][i%3],bev=.005) for i in range(4)]
def schoolyard(**k):
    outside('#e8cf9f',hill=False,**k);box(0,5.2,0,8.6,1.6,2.9,'#ffd9a0');box(0,5.0,2.9,9.0,1.9,.22,'#d9604c')
    for r in range(2):
        for i in range(8):
            if 3<=i<=4 and r==0:continue
            box(-3.7+i*1.05,4.38,.5+r*1.2,.72,.06,.75,'#a9dcf7',emit=.3,bev=.02)
    box(0,4.35,0,1.3,.1,1.25,'#8a5a3c');cyl(0,4.3,2.95,.02,1.1,'#7b8794');box(.32,4.3,3.7,.6,.03,.36,'#ffffff');ball(.32,4.27,3.88,.09,'#e4334a',(1,.2,1));tree(-3.7,3.0,1.2);tree(3.8,3.0,1.2)
def campus(**k):
    outside('#b9e294',**k);box(0,5.4,0,7.2,1.6,2.6,'#c9644c');box(0,4.6,0,2.2,.4,2.5,'#f4ead8');[cyl(-.85+i*.57,4.3,0,.11,2.3,'#ffffff') for i in range(4)];cyl(0,4.4,2.5,1.5,.75,'#f4ead8',r2=.05,v=4,bev=0).rotation_euler=(0,0,math.pi/4)
    for r in range(2):
        for i in(-3,-2.1,2.1,3):box(i,4.55,.5+r*1.05,.55,.06,.7,'#a9dcf7',emit=.3,bev=.02)
    box(0,.6,0,1.7,9,.015,'#efe2c6',bev=0);tree(-3.2,2.4,1.25);tree(3.3,2.4,1.25)
def bath():
    setup(sky='#e6f6fb');room('#cfeaf0','#e9f1f3',plank=False)
    for i in range(-9,10):box(i*.62,2.09,0,.015,.02,4,'#ffffff',bev=0)
    for i in range(7):box(0,2.09,i*.55,12,.02,.015,'#ffffff',bev=0)
    window(-2.4,1.4,.95,.85)
def tub(x=0,y=.3,w=2.3):
    box(x,y,.12,w,1.05,.6,'#ffffff',bev=.2);box(x,y,.6,w-.22,.83,.08,'#8fdcf5',bev=.03,rough=.15);[ball(x+s*(w*.4),y+t*.35,.09,.09,'#ffd34d') for s in(-1,1) for t in(-1,1)]
    q=random.Random(4)
    for i in range(26):ball(x-w*.42+q.random()*w*.84,y-.36+q.random()*.7,.7+q.random()*.06,.06+q.random()*.1,'#ffffff',rough=.2)
def zoo(**k):
    outside(**k);tree(-3.4,2.8,1.2);tree(3.5,2.8,1.2,'#6fbf73');fence(-.05,-6,6,'#c98f5c');box(0,-1.7,0,16,2.4,.02,'#f0dcb4',bev=0)
def dream():
    setup(sky='#5a62a8',amb=.75,power=.7,sun='#e9dcff');box(0,14,-5,60,.2,24,'#4a4f96',bev=0)
    q=random.Random(5)
    for i in range(46):ball(-9+q.random()*18,12,-.5+q.random()*8,.03+q.random()*.03,'#fff6cf',emit=4)
    ball(3.6,11,5.0,.95,'#fff0a8',emit=1.3)
    for x,y,s in((0,0,1.6),(-3,1.5,1.1),(3,1.2,1.2)):
        for dx,dz,r in((0,-.55,.75),(.8,-.6,.62),(-.8,-.6,.62),(1.4,-.75,.45),(-1.4,-.75,.45)):ball(x+dx*s,y,dz*s*.8,r*s,'#f4f1ff',(1.1,.9,.75))
def garden():
    outside();fence(1.5);house(-3.0,4.2,1.8,1.4);tree(3.2,3.0,1.2);[emo(['tulip','sunflower','cherry-blossom'][i%3],-1.8+i*.62,1.15,.55) for i in range(8)]
# ---------- 사람 ----------
CAST={'kb':dict(kid=True,top='#e4572e',bottom='#3c5a8c',hair='#33251f'),'kg':dict(kid=True,sex='f',top='#ffc533',bottom='#5a8fd0',hair='#5a3522',style='bob'),'kt':dict(kid=True,sex='f',style='twin',top='#f78fa7',bottom='#7a5fb0',hair='#33251f'),'kc':dict(kid=True,style='cap',hat='#2e86ab',top='#5fb87c',bottom='#6b5b4b',hair='#5a3522',skin=1),'kd':dict(kid=True,top='#4a86c8',bottom='#6b7280',hair='#1f1a1a',skin=2),
'tb':dict(scale=.92,top='#33507f',bottom='#8b95a5',hair='#241c1a'),'tg':dict(scale=.9,sex='f',style='pony',top='#33507f',bottom='#8b95a5',skirt=True,hair='#33251f'),'tc':dict(scale=.9,sex='f',style='bob',top='#33507f',bottom='#8b95a5',skirt=True,hair='#5a3522'),'td':dict(scale=.93,top='#33507f',bottom='#8b95a5',hair='#5a3522',glass=True),
'm':dict(top='#4a86c8',bottom='#3c4a63'),'w':dict(sex='f',style='long',top='#f2b134',bottom='#4a5a77',hair='#4a2c1c'),'m2':dict(top='#5fa77a',bottom='#4b4237',hair='#5a3522',skin=1),'w2':dict(sex='f',style='bob',top='#e4705a',bottom='#38465e',hair='#241c1a'),'w3':dict(sex='f',style='pony',top='#7cc4bf',bottom='#4a5a77',hair='#2b211d'),'mg':dict(top='#8a6fb8',bottom='#38465e',glass=True,hair='#241c1a'),'te':dict(sex='f',style='bun',top='#2f7a8c',bottom='#4b4b5e',glass=True,hair='#3a2a22',skirt=True),'tm':dict(top='#4b6a8f',bottom='#38465e',glass=True,hair='#4a4a4f'),
'gm':dict(sex='f',style='bun',top='#b07fb8',bottom='#6b5b6b',hair='#d6d6da',glass=True),'gp':dict(top='#8c9a5b',bottom='#5b5145',hair='#dcdce0'),'dr':dict(top='#ffffff',bottom='#7fa7b8',hair='#33251f',glass=True),'dw':dict(sex='f',style='bun',top='#ffffff',bottom='#7fa7b8',hair='#33251f'),'ch':dict(top='#ffffff',bottom='#38465e',hat='chef',hair='#33251f'),'st':dict(top='#ffffff',bottom='#2e3a4d',apron='#2f7a5f',hair='#33251f'),'sf':dict(sex='f',style='bun',top='#ffffff',bottom='#2e3a4d',apron='#2f7a5f',hair='#5a3522'),'ho':dict(sex='f',style='bun',top='#3a4a78',bottom='#2e3a4d',hair='#241c1a'),'hm':dict(top='#3a4a78',bottom='#2e3a4d',hair='#241c1a')}
def p(n,x,y=-.7,rot=0,**k):return person(x,y,k.pop('z',0),rot,**{**CAST[n],**k})
