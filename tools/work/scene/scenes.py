from more import *
L={}
def S(*n):
    def d(f):
        for i in n:L[i]=f
        return f
    return d
PI=math.pi
# ---------- 유아·초등 ----------
L[0]=lambda:(playground(),p('kb',-.95,-.9,.45,r='wave',face='happy'),p('kg',.85,-.9,-.45,l='wave'))
L[1]=lambda:(dining('#ffe9b8'),chair(-.85,.55,0),chair(.85,.55,0),p('kg',-.85,.4,.1,sit=True,z=.14,l='cheer',r='table',face='talk'),p('w',.95,.45,-.15,l='hold',r='hold'),plate(-.35,-.4,.68,.26),emo('red-apple',-.42,-.42,.24,.7),emo('banana',.1,-.4,.26,.7),glass(.5,-.45,.68),bubble(-1.65,.2,1.55,'red-apple',.62,flip=True))
L[2]=lambda:(bedroom(False),p('kt',-1.25,-.75,.5,l='down',r='chin',face='oh'),p('kb',.95,-1.05,-.6,l='point',r='down'),emo('teddy-bear',-.25,-.35,.5),bubble(-2.0,-.6,1.5,'teddy-bear',.62,flip=True))
def blocks(x,y,k=0):
    C=['#e4572e','#ffd34d','#4a86c8','#5fb87c','#f78fa7'];n=0
    for r,c in enumerate((4,3,2,1)):
        for i in range(c):box(x+(i-(c-1)/2)*.27,y,r*.25,.25,.25,.24,C[(n+k)%5],bev=.025);n+=1
L[3]=lambda:(home(),blocks(0,-.75),p('kb',-1.2,-.8,.7,r='give',l='down',face='happy'),p('kg',1.2,-.8,-.7,l='give',r='down'),box(.75,-1.25,0,.24,.24,.23,'#5fb87c'),box(-.7,-1.3,0,.24,.24,.23,'#ffd34d'))
def rain(n=70,y=1.9,x0=-6,x1=6,z0=.2,z1=4):
    q=random.Random(1)
    for i in range(n):cyl(x0+q.random()*(x1-x0),y-q.random()*.6,z0+q.random()*(z1-z0),.011,.2,'#8cc4e8',ry=.12,bev=0,alpha=.8)
def bigwin(rainy=True):
    box(0,2.05,.75,3.1,.08,1.75,'#ffffff');box(0,2.0,.85,2.9,.03,1.55,'#93aabf' if rainy else '#a9dcf7',emit=.35,bev=0)
    if rainy:rain(60,1.98,-1.4,1.4,.9,2.2)
    box(0,1.97,.85,.06,.03,1.55,'#ffffff');box(0,1.93,.7,3.3,.2,.08,'#ffffff')
L[4]=lambda:(setup(),room('#fbead2','#c99566'),bigwin(),curtain(0,3.2),plant(-3.2,1.3,1.1),rug(0,-.8,1.5),p('kb',-.85,-.5,.35,face='sad',l='down',r='point'),p('w',.95,-.35,-.35,l='down',r='down'),emo('artist-palette',.05,-1.0,.42),bubble(1.75,-.3,1.95,'artist-palette',.6))
L[5]=lambda:(park(False),p('kt',-.75,-.9,.2,l='cheer',r='cheer',face='happy'),p('kb',.75,-.9,-.2,l='down',r='cheer',face='oh'),[ball(-.0+dx,1.5,1.75+dz,r,'#ffffff',(1,.6,.85),emit=.4) for dx,dz,r in((0,0,.42),(.42,-.03,.34),(-.42,-.03,.34),(-.62,.16,.2),(-.68,.42,.09),(-.52,.42,.09))])
L[6]=lambda:(classroom(),p('kg',-.8,-.7,.45,r='wave'),p('kb',.8,-.7,-.45,l='wave',face='happy'))
L[7]=lambda:(classroom(),table(0,-.5,2.0,.8,.55,'#f0c48f','#8a94a3'),p('kt',-.95,.05,.25,l='table',r='point'),p('kb',.95,.05,-.25,l='table',r='table',face='talk'),emo('pencil',-.3,-.6,.32,.56),emo('straight-ruler',.12,-.58,.36,.56),box(.6,-.62,.55,.5,.2,.13,'#4a86c8',bev=.05))
def tray(x,y,z):box(x,y,z,.86,.5,.04,'#b9c9d4',bev=.02);bowl(x-.21,y+.03,z+.03,'#ffffff','#fffaf2','rice',.8);bowl(x+.21,y+.03,z+.03,'#ffffff','#d88a3a','stew',.8)
L[8]=lambda:(setup(),room('#eaf4ee','#dfe6e2',plank=False),window(-2.2),window(2.2),frame(0,1.45,.9,.7,n='curry-rice',inn='#ffe9b8'),table(0,-.45,2.5,.9,.6,'#ffffff','#8a94a3'),p('kb',-.75,.1,.3,l='table',r='table',face='happy'),p('kg',.75,.1,-.3,l='table',r='point',face='talk'),tray(-.65,-.55,.6),tray(.65,-.55,.6))
L[9]=lambda:(schoolyard(),p('kc',-.9,-.8,.45,l='down',r='wave'),p('kg',.55,-.8,-.4,l='wave',r='down',face='happy'),emo('bicycle',1.75,-.5,.95))
def flask(x,y,z,c='#5fb87c',s=1):cyl(x,y,z,.14*s,.2*s,c,r2=.05*s,rough=.1,alpha=.85);cyl(x,y,z+.18*s,.045*s,.13*s,'#dff3fb',rough=.1,alpha=.7)
L[10]=lambda:(classroom(desks=False),table(0,-.45,2.4,.8,.62,'#ffffff','#8a94a3'),p('kd',-.95,.1,.35,l='table',r='point',face='talk'),p('kt',.95,.1,-.35,l='table',r='table',face='oh'),flask(-.4,-.5,.62,'#5fb87c',1.15),flask(0,-.45,.62,'#4aa3df',1.3),emo('microscope',.5,-.5,.48,.62))
L[11]=lambda:(classroom(),p('kg',0,.55,0,l='down',r='cheer',face='talk'),p('kb',-1.35,-.6,.5,l='down',r='cheer'),p('kt',1.35,-.6,-.5,l='cheer',r='down'),p('kd',-2.3,-.4,.6,r='down'),box(0,-.35,0,.5,.4,.48,'#4a86c8'),box(0,-.35,.48,.28,.05,.012,'#22304a',bev=0),emo('ballot-box-with-ballot',0,-.62,.01,-.5))
L[12]=lambda:(classroom(),p('tb',-.75,-.75,.4,r='wave'),p('tg',.8,-.7,-.4,l='wave',face='happy'),chair(1.8,-.2,-.4,'#7fb2e5'))
L[13]=lambda:(classroom(),p('tg',-.5,-.5,.15,l='down',r='down',face='happy'),emo('guitar',-1.35,-.55,1.05),p('td',1.35,-.65,-.6,l='chin',r='down',face='oh'),emo('musical-note',-.95,-.3,.3,1.55),emo('musical-note',.15,-.2,.24,1.7))
L[14]=lambda:(study(n='camera'),frame(-1.35,1.65,.5,.4,n='sunflower',inn='#fff0c9'),p('tb',-1.0,-.65,.5,l='down',r='point',face='talk'),p('tg',.9,-.65,-.5,l='hold',r='hold',hold='camera'))
L[15]=lambda:(library(),table(0,-.45,2.1,.85,.62),chair(-.75,.35,0),chair(.75,.35,0),p('tb',-.75,.2,.3,sit=True,z=.1,l='chin',r='table',face='sad'),p('tc',.75,.2,-.3,sit=True,z=.1,l='table',r='table'),paper(-.55,-.55,.62,rz=.1),paper(.5,-.55,.62,rz=-.1),mug(0,-.5,.62,'#4c9f70',.8))
L[16]=lambda:(schoolyard(),p('tb',-.55,-.85,.75,l='down',r='give'),p('td',.55,-.85,-.75,l='give',r='down',face='happy'),bubble(-1.6,-.6,1.55,'growing-heart',.6,flip=True))
L[17]=lambda:(classroom(),p('tg',-1.15,-.6,.6,l='down',r='hold',hold=('mobile-phone','r'),face='talk'),p('tb',1.15,-.6,-.6,l='point',r='down'),bubble(-2.25,-.4,1.5,'mobile-phone',.6,flip=True),bubble(2.25,-.4,1.5,'books',.6),desk(0,.5))
L[18]=lambda:(classroom(),p('te',.9,.35,-.3,l='point',r='down',face='talk'),p('tb',-.95,-.75,.6,l='down',r='wave'),desk(-2.2,.1),box(2.55,1.98,0,.95,.08,1.95,'#c98f5c'))
L[19]=lambda:(classroom(lines=False),[box(-.85+c*.42,1.985,1.15+r*.21,.36,.02,.16,['#f78fa7','#7fb2e5','#ffd34d','#8fd16f','#b79be0'][(r*2+c)%5],bev=.02) for r in range(5) for c in range(6)],p('tc',-.95,-.6,.35,l='down',r='point',face='talk'),p('td',.95,-.6,-.35,l='down',r='chin'),emo('alarm-clock',.0,-.9,.5))
L[20]=lambda:(schoolyard(),tube([(-4,.9,2.25),(-1.3,.9,1.95),(1.3,.9,1.95),(4,.9,2.25)],.02,'#7b8794'),[cyl(-3.6+i*.6,.88,1.7+.3*abs(-3.6+i*.6)/4*.9,.0,.28,['#e4572e','#ffd34d','#4a86c8','#5fb87c'][i%4],r2=.17,v=4,bev=0) for i in range(13)],p('tg',-.95,-.8,.45,l='hold',r='hold',hold='clipboard',face='talk'),p('tb',.95,-.8,-.45,l='down',r='cheer',hold=('paintbrush','r')))
L[21]=lambda:(study(n='light-bulb'),rtable(0,-.4),chair(-1.05,-.15,1.1),chair(1.05,-.15,-1.1),p('tg',-1.0,-.2,.8,sit=True,l='table',r='table',face='talk'),p('te',1.0,-.2,-.8,sit=True,l='table',r='chin'),mug(.15,-.45,.7),paper(-.2,-.4,.7))
L[22]=lambda:(stage([.4,.75,.55,.95]),podium(-1.55,.35),p('tb',-1.55,.75,.2,l='table',r='table',face='talk'),p('tc',.75,-1.0,2.6,l='cheer',r='down'),p('td',1.75,-.9,2.75,r='down'),mic(-1.55,.35,.95))
L[23]=lambda:(classroom(desks=False),podium(-1.35,-.1),podium(1.35,-.1),p('tg',-1.35,.35,.35,l='table',r='cheer',face='talk'),p('td',1.35,.35,-.35,l='table',r='table'),bubble(-.55,.4,1.45,'seedling',.62),bubble(.5,.4,1.45,'automobile',.62,flip=True))
L[24]=lambda:(campus(),p('w3',-.75,-.95,.6,l='hold',r='hold',hold='world-map',face='oh'),p('m',.75,-.95,-.5,l='down',r='point',face='talk'),sign(2.1,-.2,1.6,'#2e86ab','school',.5))
def lecture(n=None):
    study(n=n);[box(0,.35-j*0,0,.01,.01,.01,'#ffffff') for j in range(1)]
L[25]=lambda:(classroom(desks=False),table(-1.1,-.45,1.5,.6,.66),table(1.1,-.45,1.5,.6,.66),chair(1.35,.15,0,'#7fb2e5'),p('w3',-1.15,.0,.35,l='table',r='point',sit=True,z=.08,face='talk'),chair(-1.15,.15,0),p('m2',.35,.1,-.45,l='down',r='down'),laptop(-1.0,-.5,.66,PI),paper(1.3,-.5,.66))
L[26]=lambda:(study(),counter(0,.05,2.8,.85,'#ffffff','#c98f5c',.6,'#7fb2e5'),p('sf',.6,.6,-.25,l='table',r='table',apron='#3a4a78',top='#cfe0f0'),p('w3',-1.15,-.75,1.2,l='down',r='give',face='talk'),emo('clipboard',-.1,.0,.36,.85),paper(.6,.0,.85))
L[27]=lambda:(study([.4,.7,.5]),table(0,-.4,2.3,.9,.68),chair(-.8,.4,0),chair(.8,.4,0),p('m',-.8,.25,.3,sit=True,z=.08,l='table',r='point',face='talk'),p('w3',.8,.25,-.3,sit=True,z=.08,l='table',r='table'),laptop(-.55,-.45,.68,PI),paper(.35,-.5,.68),mug(0,-.6,.68,'#4c9f70',.8))
L[28]=lambda:(study(n='globe-showing-europe-africa'),table(.7,-.35,1.5,.8,.7),chair(1.0,.35,-.2),p('tm',1.0,.25,-.45,sit=True,z=.08,l='table',r='table'),chair(-1.15,-.1,1.1),p('w3',-1.1,-.15,.85,sit=True,l='belly',r='belly',face='talk'),paper(.55,-.45,.7))
L[29]=lambda:(study([.35,.55,.8,.6]),p('mg',-1.15,-.3,.5,l='down',r='point',face='talk'),table(1.1,-.4,1.3,.7,.66),emo('microscope',.95,-.45,.45,.66),p('w3',1.75,.15,-.4,l='table',r='chin'))
L[30]=lambda:(street(),p('w',-.8,-1.0,.5,l='down',r='wave',face='happy'),p('gp',.85,-1.0,-.5,l='wave',r='down'),ball(3.2,9,3.6,.8,'#ffd98a',emit=2.2))
def cafe(front=True,items=True):
    setup();room('#f7e3cc','#c99566');board(0,1.35,2.5,.95,'#3b4a45',[(-.75,.78,.6,'#ffd98a'),(-.72,.55,.7,'#fff'),(-.72,.36,.6,'#fff'),(.55,.78,.6,'#ffd98a'),(.55,.55,.7,'#fff'),(.55,.36,.62,'#fff')])
    shelf(-2.6,1.55,1.4,['potted-plant','teacup-without-handle','honey-pot']);shelf(2.6,1.55,1.4,['teacup-without-handle','cookie','potted-plant']);lamp(-1.7,2.35);lamp(1.7,2.35);plant(-3.5,1.2,1.1)
    counter(.35,.35,3.4);box(1.55,.4,.95,.62,.4,.5,'#5b6775',bev=.06);box(1.55,.18,1.1,.4,.05,.12,'#2f353d');cup(1.55,.13,.95,'#ffffff',.7)
L[31]=lambda:(cafe(),p('sf',.55,.95,-.2,l='table',r='give',face='happy'),mug(.1,.1,.95,'#ffffff',1.15),emo('shortcake',-.7,.25,.32,.95),p('m',-1.25,-.75,1.15,l='down',r='point',face='talk'))
L[32]=lambda:(tworoom(),p('w',-1.3,-.7,.3,l='down',r='phone',face='talk'),p('m',1.35,-.7,-.3,l='phone',r='down',face='happy'),bubble(-.42,-.6,1.55,'spiral-calendar',.62),bubble(.42,-.6,1.55,'curry-rice',.62,flip=True))
L[33]=lambda:(street(seed=5),p('w3',-.8,-1.0,.6,l='hold',r='hold',hold='world-map',face='oh'),p('gm',.75,-1.0,-.5,l='down',r='point',face='talk'),suitcase(-1.75,-.95,.6),sign(2.2,-.6,1.7,'#e4572e','hotel',.55))
L[36]=lambda:(home(),p('kb',-1.4,-.7,.1,l='cheer',r='cheer',face='happy'),p('kg',0,-.7,0,l='down',r='chin',face='sleep'),p('kt',1.4,-.7,-.1,l='down',r='down'))
def stall():
    clothes();table(0,-.35,1.7,.7,.62,'#ffffff')
def capobj(x,y,z,c,s=1):ball(x,y,z+.01,.15*s,c,(1,1,.8));cyl(x,y-.13*s,z,.11*s,.02*s,c,bev=.008)
L[37]=lambda:(stall(),[capobj(-.55+i*.37,-.42,.62,c) for i,c in enumerate(('#e4572e','#ffd34d','#4a86c8','#5fb87c'))],p('kg',-1.25,-.55,.6,l='down',r='point',face='happy'),p('sf',1.3,.0,-.4,l='table',r='down'))
def egg(x,y,z,s=1,c='#fff1dc'):ball(x,y,z+.075*s,.06*s,c,(1,1,1.28))
L[38]=lambda:(dining(),box(0,-.45,.68,.86,.4,.07,'#b9c6cf',bev=.03),[egg(-.33+i*.13,-.54+j*.17,.72) for i in range(6) for j in range(2)],p('kb',-.95,.1,.35,l='table',r='point',face='talk'),p('w',1.0,.15,-.35,l='table',r='down'),bubble(-2.0,.1,1.45,'egg',.6,flip=True))
L[39]=lambda:(classroom(),desk(0,-.25),chair(0,.3,0,'#7fb2e5'),p('kb',0,.2,0,sit=True,z=.1,l='chin',r='table',face='sad'),p('te',1.0,.1,-.55,l='table',r='down',face='talk'),paper(0,-.32,.6),bubble(-1.15,.1,1.4,'red-question-mark',.6,flip=True))
def rack(x=2.2,y=1.4):
    cyl(x,y,0,.03,1.7,'#a9693a');cyl(x,y,0,.25,.04,'#a9693a')
L[40]=lambda:(setup(),room('#fbead2','#c99566'),window(-1.9,1.0,1.7,1.35),curtain(-1.9,1.7),box(1.9,2.03,0,1.05,.1,2.15,'#c98f5c'),ball(1.55,1.93,1.0,.05,'#ffd34d'),emo('umbrella',.95,1.35,.85),p('kt',-.7,-.6,.3,l='down',r='point',face='talk'),p('w',.85,-.55,-.35,l='hold',r='hold',hold='coat',hs=.5))
L[41]=lambda:(rest0(),bowl(-.42,-.4,.72,'#e8eef2','#d8492b','stew',1.15),bowl(.42,-.4,.72,'#2f5f7a','#f2c46b','noodle',1.15),chop(0,-.62,.72))
def rest0(a='w',b='m',fa='happy',fb='talk',waiter=True,cloth='#ffffff'):
    setup();room('#fbe7d8','#b9835a');window(-2.45);window(2.45);frame(0,1.5,.95,.7,n='steaming-bowl',inn='#ffe9b8');lamp(0,2.45,'#e4572e',y=-.2);chair(-1.15,.1,1.2,'#c9683f');chair(1.15,.1,-1.2,'#c9683f')
    p(a,-1.02,.05,.75,sit=True,l='table',r='table',face=fa);p(b,1.02,.05,-.75,sit=True,l='table',r='table',face=fb);table(0,-.3,1.9,.95,.7,cloth=cloth);plant(-3.4,1.1,1.1)
L[42]=lambda:(station(False),box(.2,.75,0,2.6,.6,.95,'#2e86ab'),box(.2,.75,.95,2.7,.7,.06,'#ffffff'),box(.2,2.6,1.7,2.0,.1,.45,'#2e86ab'),emo('magnifying-glass-tilted-left',.2,2.5,.34,1.75,tilt=False),p('hm',.75,1.15,-.25,l='table',r='table',face='talk'),p('w3',-1.35,-.7,1.0,l='down',r='point',face='sad'),bubble(-2.15,-.5,1.65,'backpack',.66,flip=True),emo('backpack',.15,.6,.42,1.01),emo('umbrella',-.35,.6,.42,1.01))
L[43]=lambda:(park(False),box(0,-.4,0,16,1.6,.02,'#d9c7a0',bev=0),emo('bicycle',-1.25,-.45,.98),emo('bicycle',1.35,-.45,.98,flip=True),p('m',-.35,-.9,.45,r='wave',l='down',face='happy'),p('w',.55,-.9,-.35,l='down',r='down',face='talk'))
L[44]=lambda:(home(),p('w',-.85,-.7,.45,l='hold',r='hold',hold='love-letter',face='talk'),p('m2',.95,-.7,-.45,l='belly',r='belly',face='sad'))
L[45]=lambda:(station(True),p('w3',-.8,-.9,.45,l='down',r='phone',face='oh'),p('m',.85,-.9,-.45,l='point',r='down',face='talk'),suitcase(1.75,-.9,.55,'#4a86c8'),bubble(1.55,-.6,1.72,'bus',.62))
L[46]=lambda:(home('#8e9fd0'),rtable(0,-.75,.55,.5),p('w',-1.1,-.7,.75,l='down',r='give',face='talk'),p('m2',1.1,-.7,-.75,l='chin',r='down'),bubble(-2.1,-.5,1.5,'mountain',.66,flip=True),bubble(2.1,-.5,1.5,'beach-with-umbrella',.66),emo('world-map',0,-.75,.4,.5))
L[47]=lambda:(study([.8,.55,.35]),p('w2',-1.05,-.6,.45,l='down',r='point',face='talk'),p('mg',1.05,-.6,-.45,l='chin',r='down'),bubble(2.05,-.4,1.6,'red-question-mark',.62))
L[48]=lambda:(park(),p('kb',-.8,-.95,.5,l='down',r='wave',face='happy'),p('kt',.8,-.95,-.5,l='wave',r='down'))
L[49]=lambda:(home(),p('m',-1.35,-.35,.1),p('w',-.5,-.4,0,face='happy'),p('kb',.25,-.8,0,face='happy'),p('kt',.95,-.75,-.1),p('gm',1.75,-.4,-.2,l='down',r='down'))
L[50]=lambda:(classroom(),p('te',1.4,-.1,-.35,l='cheer',r='down',face='talk'),p('kb',-1.4,-.7,.3,l='cheer',r='cheer',face='happy'),p('kg',-.3,-.75,.2,l='cheer',r='cheer'))
def sink():
    box(0,1.75,0,2.6,.6,.75,'#8cc7bd');box(0,1.72,.75,2.7,.68,.07,'#ffffff');cyl(0,1.65,.8,.27,.05,'#dff1fb');tube([(0,1.95,.82),(0,1.95,1.12),(0,1.78,1.15),(0,1.75,1.05)],.03,'#b9c6cf',metal=.6,rough=.3);box(0,2.05,1.25,1.5,.05,1.0,'#ffffff');box(0,2.02,1.3,1.38,.03,.9,'#cfeefa',rough=.1,metal=.2)
L[51]=lambda:(bath(),sink(),p('kg',-.35,-.5,.15,l='down',r='chin',face='happy',top='#a9d3f5',bottom='#a9d3f5'),emo('toothbrush',.42,-.55,.5,.0),emo('alarm-clock',1.0,1.6,.4,.82),rug(-.1,-.7,.95,'#ffd98a'))
def basket(x,y,z,s=1):cyl(x,y,z,.3*s,.18*s,'#c98f5c',r2=.4*s);tube([(x-.38*s,y,z+.17*s),(x,y,z+.62*s),(x+.38*s,y,z+.17*s)],.02*s,'#a9693a')
L[52]=lambda:(dining('#dff1e2'),basket(0,-.35,.7,1.05),emo('banana',-.2,-.45,.34,.84),emo('grapes',.2,-.45,.34,.84),emo('red-apple',0,-.5,.26,.84),p('kb',-1.05,.0,.5,l='table',r='point',face='happy'),p('kt',1.05,.0,-.5,l='table',r='down',face='talk'))
L[53]=lambda:(garden(),emo('cat-face',-.35,-.75,.5),emo('dog-face',.45,-.75,.55),p('kg',-1.45,-.8,.7,l='down',r='point',face='happy'),p('kb',1.55,-.8,-.7,l='cheer',r='down',face='oh'))
L[54]=lambda:(bedroom(True),p('kt',-1.35,-.6,.45,l='down',r='chin',face='sleep',top='#b7a3e6',bottom='#b7a3e6'),p('w',-.35,-.75,-.5,l='down',r='down',face='happy'),emo('teddy-bear',.75,-.15,.42,.6))
L[55]=lambda:(home(),p('kb',-.85,-.7,.4,l='down',r='point',face='talk'),p('w',.85,-.65,-.4,l='down',r='down'),emo('four-o-clock',0,-.95,.66),)
L[56]=lambda:(clothes(),p('kc',-.75,-.7,.15,l='down',r='cheer',face='happy'),p('w',1.05,-.55,-.45,l='down',r='down'),emo('running-shoe',.12,-1.0,.36))
L[57]=lambda:(library(),p('kg',-.8,-.75,.35,l='hold',r='hold',hold='open-book',hs=.36,face='happy'),p('kb',.85,-.75,-.4,l='down',r='point'))
L[58]=lambda:(outside(),house(0,3.2,3.0,1.9),box(0,.4,0,1.1,6,.02,'#f0dcb4',bev=0),bush(-2.2,2.2,1.1),bush(2.2,2.2,1.1),tree(-3.7,2.6,1.2),p('kt',-.75,-.7,.45,l='down',r='cheer',face='happy'),p('kb',.95,-.8,-.5,l='wave',r='down'))
L[59]=lambda:(shop('gift'),counter(.35,.15,2.4,.85,'#ffffff','#c98f5c',.6,'#f2b134'),p('sf',.9,.65,-.3,l='table',r='table'),p('w2',-1.15,-.65,1.0,l='down',r='point',face='talk'),emo('teacup-without-handle',-.05,.05,.32,.85),box(.95,.1,.85,.42,.3,.24,'#5b6775',bev=.05))
def shelter(x=-1.6,y=.0):
    for i in(-.9,.9):cyl(x+i,y+.35,0,.035,2.0,'#5b6775')
    box(x,y+.2,1.98,2.2,.95,.07,'#2e86ab');box(x,y+.4,.55,1.8,.03,1.25,'#cfeaf8',alpha=.45,rough=.1);box(x,y+.15,.38,1.5,.35,.06,'#c98f5c')
L[60]=lambda:(street(seed=4),bus(1.35,1.0),shelter(-1.75,-.3),p('w3',-.95,-1.1,.5,l='down',r='point',face='talk'),p('gm',-2.0,-1.0,.4,l='down',r='down'),sign(.0,-.7,1.6,'#2e86ab','bus',.5))
def tworoom():
    setup();room('#fbead2','#c99566');box(3.4,2.08,0,6.8,.1,5,'#d3e8f3',bev=0);box(3.4,-1.5,.0,6.8,7.6,.012,'#b9a08c',bev=0);box(0,.4,0,.1,3.6,3.2,'#ffffff',bev=.02);window(-2.1);curtain(-2.1);plant(-.6,1.6,.8);shelf(2.2,1.5,1.5,['potted-plant','books','framed-picture']);box(1.1,1.75,0,.9,.5,.75,'#c98f5c');cyl(1.1,1.7,.75,.03,.18,'#7b5a3c');cyl(1.1,1.7,.9,.18,.2,'#ffd98a',r2=.1)
L[61]=lambda:(tworoom(),p('w',-1.35,-.65,.25,l='down',r='phone',face='talk'),p('gp',1.35,-.65,-.25,l='phone',r='down',face='happy'),bubble(-.45,-.6,1.45,'telephone-receiver',.6),bubble(.45,-.6,1.45,'smiling-face-with-smiling-eyes',.6,flip=True))
L[62]=lambda:(rest0('w','m','talk','smile'),plate(-.45,-.4,.71),plate(.45,-.4,.71),glass(-.1,-.55,.71),glass(.15,-.5,.71),p('st',2.35,.35,-.5,l='hold',r='hold',hold='clipboard',face='happy'))
L[63]=lambda:(station(False),box(.4,.75,0,2.8,.6,2.2,'#2e86ab',bev=.04),box(.4,.44,.95,1.5,.04,.95,'#e9f6fc',emit=.3),box(.4,.35,.86,1.7,.35,.06,'#ffffff'),person(.4,.62,.12,-.1,**{**CAST['ho'],'l':'table','r':'table','face':'happy'}) if False else None,emo('train',.4,.38,.5,1.62+.05,tilt=False),p('ho',.75,.35,-.25,l='hold',r='give',face='happy'),p('m',-1.25,-.75,1.0,l='down',r='give',face='talk'),emo('ticket',-.1,-.3,.3,.75))
L[64]=lambda:(street(seed=9),p('m',-.85,-1.0,.5,l='down',r='chin',face='oh'),p('w',.8,-1.0,-.35,l='down',r='point',face='talk'),sign(2.15,-.6,1.7,'#4c9f70','compass',.55))
def mount():
    outside(hill=False);[cyl(x,y,-.2,r,h,c,r2=.05,v=7,bev=0) for x,y,r,h,c in((-3.6,8,3.4,4.2,'#8fa9c9'),(.6,9,4.0,5.2,'#7d9bc0'),(4.8,8,3.2,3.9,'#9ab3d1'))];[cyl(x,y,z,r,h,'#ffffff',r2=.03,v=7,bev=0) for x,y,z,r,h in((.6,9,3.7,1.08,1.35),(-3.6,8,3.0,.98,1.05),(4.8,8,2.75,.94,1.0))];tree(-3.2,2.6,1.1,'#58a566','pine');tree(3.3,2.6,1.2,'#58a566','pine');fence(.75,-6,6,'#c98f5c')
L[65]=lambda:(mount(),p('w3',-.65,-.65,.05,l='cheer',r='down',face='happy'),p('m',.25,-.65,-.05,l='down',r='cheer',face='happy'),p('gp',2.0,-1.1,-2.0+PI*.35,l='hold',r='hold',hold='camera'))
L[66]=lambda:(garden(),house(2.2,3.6,2.4,1.7,'#fff0d4','#5aa9a4'),p('w',.55,-.8,-.5,l='down',r='cheer',face='happy'),p('m',-.8,-.85,.5,l='hold',r='hold',hold='shortcake',hs=.34))
L[67]=lambda:(station(False),box(.2,.75,0,2.6,.6,.95,'#4c9f70'),box(.2,.75,.95,2.7,.7,.06,'#ffffff'),p('ho',.75,1.15,-.25,l='table',r='table',face='talk'),p('m2',-1.35,-.7,1.0,l='down',r='point',face='sad'),emo('purse',.1,.55,.38,1.01),bubble(-2.15,-.5,1.65,'purse',.62,flip=True))
L[68]=lambda:(outside(),[house(-3.6+i*2.4,4.0+(i%2)*.5,1.6,1.3+.2*(i%2),['#ffd9a0','#cfe6f5','#f6c8b7','#dfe8c4'][i],['#d9604c','#5b7fa8','#4c9f70','#c98f5c'][i]) for i in range(4)],box(0,.8,0,20,1.2,.02,'#e3dfd6',bev=0),tree(-2.0,2.4,1.0),tree(2.6,2.4,1.0),p('w',-.8,-.9,.4,l='down',r='cheer',face='talk'),p('m2',.85,-.9,-.45))
L[69]=lambda:(airport(),counter(.55,.2,2.4,.9,'#ffffff','#2e86ab',.6,'#7fb2e5'),p('ho',.95,.7,-.3,l='table',r='table',face='happy'),p('w3',-1.0,-.7,1.0,l='down',r='give',face='talk'),suitcase(-1.85,-.75,.66),emo('ticket',.1,.1,.26,.9))
L[70]=lambda:(hotel(),p('hm',.75,1.15,-.25,l='table',r='table',face='happy'),p('w',-1.15,-.55,1.0,l='down',r='give',face='talk'),suitcase(-1.95,-.6,.66,'#4a86c8'),emo('key',.25,.5,.26,.93))
L[71]=lambda:(clothes(),counter(1.25,-.1,1.7,.8,'#ffffff','#c98f5c',.55,'#f78fa7'),p('sf',1.5,.4,-.4,l='table',r='table'),p('w3',-.65,-.6,.65,l='hold',r='hold',hold='t-shirt',hs=.52,face='talk'),emo('receipt',.8,-.15,.28,.8))
def pool():
    setup(sky='#dff3fb');room('#e3f4f8','#d6e9ee',plank=False);box(0,.75,-.02,13,2.2,.04,'#46c0e4',bev=0,rough=.12);[tube([(-7,.1+j*.65,.03),(7,.1+j*.65,.03)],.035,['#e4572e','#ffffff'][j%2]) for j in range(3)];window(-2.3,1.2);window(0,1.2);window(2.3,1.2);box(0,-1.9,-.02,13,3.1,.08,'#f2ead9',bev=.02)
L[72]=lambda:(pool(),emo('person-swimming',1.75,.45,.7,-.03),p('m',-.95,-.85,.45,z=.06,l='down',r='cheer',face='happy'),p('w3',.45,-.85,-.35,z=.06,l='down',r='down',face='talk'))
L[73]=lambda:(rest0('m','w','oh','smile'),bowl(-.4,-.4,.72,'#2f353d','#d02a18','stew',1.25),[tube([(-.4+dx,-.4,1.0),(-.37+dx,-.4,1.1),(-.42+dx,-.4,1.2)],.012,'#ffffff',alpha=.6) for dx in(-.08,.08)],bowl(.45,-.4,.72,'#ffffff','#fffaf2','rice',1.0),chop(.02,-.62,.72),p('st',2.35,.35,-.5,l='hold',r='down',face='talk'),bubble(-2.15,.1,1.45,'hot-pepper',.62,flip=True))
L[74]=lambda:(street(seed=6),[emo('automobile',-3.4+i*1.55,1.0-.02*i,.72) for i in range(3)],bus(2.4,1.05),p('w2',-.3,-1.15,.2,l='down',r='phone',face='oh'),bubble(.85,-.9,1.55,'alarm-clock',.66,flip=True))
L[75]=lambda:(library(),counter(.45,.1,2.4,.85,'#ffffff','#c98f5c',.6,'#4c9f70'),p('te',.95,.65,-.3,l='table',r='table',face='happy'),p('m',-1.05,-.7,1.0,l='down',r='give',face='talk'),box(.05,.05,.85,.42,.3,.07,'#e4572e'),box(.07,.05,.92,.4,.29,.07,'#ffd34d'),box(.04,.05,.99,.41,.29,.07,'#4a86c8'))
L[76]=lambda:(home('#8fb6a0'),p('w',-.7,-.7,.2,l='down',r='phone',face='talk'),bubble(.45,-.55,1.5,'spiral-calendar',.75,flip=True),bubble(1.4,-.55,1.05,'envelope',.6,flip=True))
L[77]=lambda:(home('#7f93b8'),table(-.1,-.75,1.6,.75,.6),laptop(-.1,-.7,.6,.0,s=1.25),p('m',-1.35,-.55,.75,l='chin',r='table',face='sad'),p('mg',1.3,-.55,-.75,l='point',r='down',face='talk'),bubble(-2.35,-.4,1.5,'wrench',.6,flip=True))
def garland(z=2.35,y=1.6):
    tube([(-4,y,z+.3),(-2,y,z),(0,y,z+.16),(2,y,z),(4,y,z+.3)],.015,'#7b8794');[cyl(-3.6+i*.45,y-.02,z-.2+.1*abs(math.sin(i*.8)),0,.24,['#e4572e','#ffd34d','#4a86c8','#5fb87c','#f78fa7'][i%5],r2=.13,v=4,bev=0) for i in range(17)]
def balloons(x,y=.6):
    for i,(dx,dz,c) in enumerate(((0,1.9,'#e4572e'),(.27,2.1,'#ffd34d'),(-.26,2.15,'#4a86c8'))):ball(x+dx,y,dz,.17,c,(1,1,1.18),rough=.25);tube([(x+dx,y,dz-.2),(x+dx*.5,y,dz-.7),(x,y,.6)],.006,'#8a94a3')
L[78]=lambda:(home(),garland(),balloons(2.3,.3),table(0,-.55,1.8,.75,.6,cloth='#ffffff'),p('w',-1.3,-.4,.5,l='hold',r='hold',hold='clipboard',face='talk'),p('m',1.3,-.4,-.55,l='cheer',r='table',face='happy'),plate(-.5,-.6,.61),emo('cookie',-.5,-.62,.2,.63),emo('beverage-box',.45,-.6,.3,.61),emo('party-popper',0,-.6,.32,.61))
L[79]=lambda:(street(seed=8),p('w2',0,-1.0,0,l='chin',r='down',face='talk'),bubble(-1.35,-.7,1.35,'train',.85,flip=True),bubble(1.35,-.7,1.35,'airplane',.85))
L[80]=lambda:(mount(),p('w3',-.15,-.75,.1,l='down',r='cheer',face='happy'),suitcase(.75,-.75,.62,'#ffc533'),emo('world-map',-1.25,-.8,.62))
L[81]=lambda:(outside('#a9c79a',sky='#d3dfe8',hill=False),box(1.7,2.6,0,3.4,1.8,2.2,'#e8dcc8'),box(1.7,2.4,2.2,3.7,2.2,.18,'#7b8fa8'),box(1.7,1.68,0,.9,.06,1.5,'#8a5a3c'),rain(110,1.2,-6,6,.1,4.2),emo('closed-umbrella',2.95,.6,.85) if False else None,p('w',-.95,-.85,.5,l='down',r='hold',face='talk'),emo('umbrella',-.72,-1.05,1.25,.78),p('m',.95,-.85,-.5,l='point',r='down'))
L[82]=lambda:(shop('gift'),p('w',-1.1,-.65,.5,l='hold',r='hold',hold='scarf',hs=.42,face='talk'),p('m2',1.1,-.65,-.5,l='chin',r='down'),table(0,-.2,.95,.6,.62),giftbox(0,-.25,.62,.36))
L[83]=lambda:(home('#c9a0dc'),table(0,-.55,1.9,.8,.6),chair(0,.2,0),p('w3',0,.1,0,sit=True,z=.05,l='chin',r='chin',face='sad'),[box(-.62,-.6,.6+i*.05,.42,.32,.05,c,bev=.012) for i,c in enumerate(('#e4572e','#ffffff','#4a86c8','#ffd34d','#ffffff','#5fb87c'))],paper(.35,-.62,.6,rz=.2),emo('alarm-clock',.72,-.5,.34,.6),p('m',1.55,-.35,-.6,l='give',r='down',face='talk'))
L[84]=lambda:(study(),rtable(0,-.55,.75,.62),p('w2',-1.15,-.3,.65,l='table',r='cheer',face='talk'),p('m2',1.15,-.3,-.65,l='chin',r='table'),paper(0,-.6,.62))
L[85]=lambda:(street(seed=3),emo('bicycle',0,-1.0,.95),p('w3',-1.35,-1.0,.6,l='down',r='point',face='talk'),p('m',1.35,-1.0,-.6,l='down',r='down',face='happy'),sign(2.6,-.6,1.7,'#2e86ab','train',.5))
L[86]=lambda:(home('#5aa9a4',night=True),table(0,-.55,1.5,.7,.6),p('m',-1.0,-.35,.55,l='table',r='point',face='talk'),p('kg',1.05,-.5,-.6,l='down',r='down',face='oh'),cyl(-.3,-.6,.67,.075,.42,'#e4572e',ry=PI/2),cyl(.02,-.6,.63,.12,.16,'#ffd34d',r2=.12,ry=PI/2),[cyl(.4+i*.16,-.62,.6,.045,.2,'#5fb87c') or cyl(.4+i*.16,-.62,.8,.018,.025,'#b9c6cf') for i in range(3)])
L[87]=lambda:(study([.5,.5]),p('w2',-1.05,-.6,.45,l='chin',r='down',face='talk'),p('tm',1.05,-.6,-.45,l='down',r='point'),bubble(-2.05,-.4,1.6,'magnifying-glass-tilted-left',.62,flip=True))
L[88]=lambda:(study(),rtable(0,-.5,.7,.62),p('w3',-1.1,-.25,.65,l='table',r='table',hold=None,face='talk'),p('tm',1.1,-.25,-.65,l='table',r='chin'),paper(-.2,-.55,.62),emo('pencil',.18,-.55,.28,.62),bubble(-2.1,-.1,1.5,'light-bulb',.6,flip=True))
L[89]=lambda:(stage([.35,.6,.9]),podium(-1.55,.35),p('w2',-1.55,.75,.2,l='table',r='cheer',face='happy'),mic(-1.55,.35,.95),p('m',.6,-1.0,2.7,l='down',r='down'),p('w3',1.5,-.95,2.8,l='cheer',r='down'))
L[90]=lambda:(garden(),emo('cat-face',-.35,-.75,.55),emo('dog-face',.5,-.75,.6),p('kt',-1.5,-.8,.7,l='cheer',r='cheer',face='happy'),p('kc',1.6,-.8,-.7,l='cheer',r='cheer',face='oh'))
L[91]=lambda:(classroom(lines=False),p('te',1.15,-.25,-.35,l='down',r='chin',face='happy'),p('kg',-1.25,-.75,.3,l='down',r='chin'),p('kb',-.15,-.8,.1,l='chin',r='down',face='happy'))
L[92]=lambda:(bath(),tub(.25,.35),emo('teddy-bear',.2,.3,.72,.55),emo('duck',.95,.2,.28,.68),p('kt',-1.35,-.55,.7,l='down',r='give',face='happy'),emo('soap',1.7,-.6,.24))
def toytrain(x,y,s=1):
    cyl(x-.15*s,y,.12*s,.16*s,.5*s,'#e4572e',ry=PI/2).location.z=.3*s;box(x+.28*s,y,.12*s,.34*s,.36*s,.5*s,'#2e86ab');box(x+.28*s,y,.62*s,.42*s,.44*s,.05*s,'#ffd34d');cyl(x-.32*s,y,.42*s,.05*s,.18*s,'#ffd34d',r2=.07*s);box(x,y,.08*s,.95*s,.36*s,.07*s,'#3b434d')
    for i in(-.3,0,.3):
        w=cyl(x+i*s,y-.2*s,0,.1*s,.05*s,'#ffd34d',rx=PI/2);w.location.z=.1*s
    for k in(1,2):
        xx=x+.35*s+k*.72*s;box(xx,y,.1*s,.6*s,.38*s,.26*s,['#5fb87c','#ffc533'][k-1])
        for i in(-.18,.18):
            w=cyl(xx+i*s,y-.21*s,0,.09*s,.05*s,'#3b434d',rx=PI/2);w.location.z=.09*s
L[93]=lambda:(home(),toytrain(-.45,-1.0,.95),emo('teddy-bear',.6,-.98,.42,.3),emo('rabbit-face',1.28,-.98,.34,.3),p('kb',-1.7,-.5,.6,l='cheer',r='down',face='happy'),p('kg',2.15,-.55,-.6,l='wave',r='down'))
L[94]=lambda:(garden(),table(0,-.6,1.5,.6,.45),[cyl(-.4+i*.4,-.62,.45,.1,.18,'#d9704c',r2=.14) or ball(-.4+i*.4,-.62,.63,.12,'#6b4a32',(1,1,.3)) for i in range(3)],emo('seedling',0,-.64,.24,.62),emo('tulip',.4,-.64,.36,.62),p('kg',-1.15,-.45,.55,l='down',r='give',face='happy'),p('gm',1.25,-.4,-.5,l='table',r='down'))
L[95]=lambda:(park(False),cyl(0,-.95,.02,1.1,.02,'#f2b6a5',v=48,bev=.004),emo('rabbit-face',-.35,-.75,.8),emo('bird',.6,-.85,.42),basket(.95,-1.1,.02,.6),emo('carrot',.0,-1.25,.28),bush(-1.8,.4,1.1),bubble(-1.15,-.6,1.35,'red-question-mark',.55,flip=True))
L[96]=lambda:(classroom(),table(0,-.5,1.9,.75,.55,'#f0c48f','#8a94a3'),p('kt',-1.0,-.05,.5,l='table',r='give',face='talk'),p('kc',1.0,-.05,-.5,l='give',r='table',face='happy'),[cyl(-.15+i*.075,-.62,.57,.022,.36,c,rx=PI/2,bev=0) for i,c in enumerate(('#e4572e','#ffc533','#5fb87c','#4a86c8','#8e6bbf'))],paper(-.55,-.55,.55,lines=0),emo('artist-palette',.6,-.55,.3,.55))
L[97]=lambda:(classroom(),table(0,-.5,1.9,.75,.55,'#f0c48f','#8a94a3'),emo('backpack',-.5,-.5,.5,.55),emo('books',.02,-.52,.32,.55),emo('scissors',.42,-.55,.24,.55),emo('pencil',.68,-.55,.26,.55),p('kg',-1.15,-.1,.5,l='down',r='point',face='happy'),p('kb',1.2,-.1,-.5,l='down',r='down',face='oh'))
L[98]=lambda:(schoolyard(),emo('soccer-ball',0,-1.1,.36),p('kb',-.95,-.85,.5,l='down',r='point',face='talk'),p('kc',.95,-.85,-.5,l='cheer',r='down',face='happy'))
L[99]=lambda:(library(),box(.75,.55,0,.07,.07,1.3,'#7b8794'),box(.75,.5,.85,.95,.06,.75,'#ffffff'),[box(.72,.46,1.4-i*.13,.62-(i%2)*.15,.012,.03,['#2e86ab','#3b4a5a'][min(i,1)],bev=.004) for i in range(4)],p('kb',-.55,-.6,.65,l='down',r='point',face='talk'),p('kt',2.0,-.6,-.6,l='down',r='chin'))
L[100]=lambda:(bedroom(False,'#8fd0b0'),emo('backpack',-.35,-.95,.6),emo('umbrella',.25,-1.0,.6),emo('billed-cap',.75,-1.05,.3),p('kg',-1.35,-.7,.55,l='down',r='give',face='happy'),bubble(-2.35,-.5,1.35,'sun',.6,flip=True))
L[101]=lambda:(classroom(lines=False),[box(-.35+i*.45,1.97,1.18,.28,.03,b,c,bev=.01) for i,(b,c) in enumerate(((.8,'#ffd34d'),(.55,'#e4705a'),(.38,'#7fb2e5'),(.65,'#8fd16f')))],box(.35,1.97,1.15,1.95,.03,.02,'#ffffff',bev=0),p('kd',-1.35,-.45,.45,l='down',r='point',face='talk'),p('kt',.55,-.75,-.3,l='cheer',r='down'),p('kb',1.5,-.7,-.4,l='down',r='down'))
