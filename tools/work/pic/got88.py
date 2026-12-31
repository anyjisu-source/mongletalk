# 초등 사회 보충 16단원(soc57-g.js)과 중학 과학 보충 4단원(sci57-h.js)의 장면과 설명 카드 그림. python3 got88.py 보기 | 저장
import os,sys,re
_m=sys.argv[1:];sys.argv=['got87.py','보기']
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got87,got84
from got87 import toon,story,Image,ImageDraw,R
T='''
h506.3 market g6 gm : office-building bus
h506.4 park b7 g4 : world-map ticket
h507.3 night g2 b8 : performing-arts castle
h507.4 bank g3 tm : money-bag envelope
h508.3 rail b4 tm : train automobile
h508.4 yard g6 b2 : school houses
h509.3 beach o2 b3 : ship amphora
h509.4 palace o4 g1 : cloud-with-rain four-o-clock
h510.3 hanok o6 o5 : placard newspaper
h510.4 field g4 gp : house growing-heart
h511.3 rest g1 b1 : chopsticks bento-box
h511.4 camp dr g2 : stethoscope globe-showing-europe-africa
s313.3 gym m2 f1 : balance-scale rock
s313.4 campus f3 m1 : globe-showing-asia-australia sun
s316.3 lab f2 tm : balloon water-molecule
s316.4 amuse m3 f4 : flag stopwatch
'''.replace(': flag ',': chequered-flag ')
Y={'h504.3':('V',[('fo',250),('do',700)],[('e:ice',400,452,100),('e:placard',540,452,120)],[(330,86,['e:world-map','e:red-question-mark'],'l')]),
'h504.4':('F',[('ra',240),('ko',420),('be',720)],[('kite',570,220,130,True)],[(330,86,['e:scroll','e:books'],'l')]),
'h505.3':('W',[('ti',250),('ca',430)],[('e:house',680,440,200)],[(330,86,['e:snowflake','e:fire'],'l')]),
'h505.4':('V',[('pa',250),('ra',710)],[('e:postbox',400,452,130),('e:package',560,452,90)],[(330,86,['e:incoming-envelope','e:growing-heart'],'l')])}
K='''
h504.3 F:water-wave,world-map B:old,say
h504.4 C:scroll,books V:pinwheel,kite
h505.3 I:house,wind-face W:tree,house
h505.4 V:truck,bin C:letter,heart
h506.3 alley:hall,bus,bags rail:train,wait
h506.4 field:sun,rain,world-map park:mag,world-map
h507.3 yard:placard,palette market:bags,truck,bin
h507.4 room:memo,pencil,receipt bank:money-bag,up
h508.3 wear:truck,ship,tools rail:train,office
h508.4 alley:office,two,automobile yard:school,houses
h509.3 beach:ship,flag palace:fire,house,scroll
h509.4 hanok:four-o-clock,rain field:rice,book,herb
h510.3 palace:crown,train,telephone-receiver hanok:arm,placard,ring
h510.4 alley:house,cry,luggage class:handshake,say,heart
h511.3 rest:chopsticks,rice,tea beach:ship,cloud,handshake
h511.4 hallR:earth,handshake,scale class:stethoscope,heart,loudspeaker
s313.3 class:books,scale,hand yard:run,shoe,arm
s313.4 night:stars,earth park:sun,earth,moon
s316.3 lab:balloon,scale,balloon class:abacus,water-molecule,page
s316.4 yard:swing,up,down amuse:flag,scale,fire
'''.replace('swing','playground-slide').replace('flag','chequered-flag')
A=dict(got84.A);A.update(book='open-book')
I=[]
for l in T.strip().splitlines():
    a,_,o=l.partition(' : ');k,b,*p=a.split();I.append(('d'+k,toon.draw(b,p,o.split())))
I+=[('y'+k,story.scene(*v)) for k,v in Y.items()]
C={}
for l in K.strip().splitlines():
    k,*c=l.split();o=[]
    for x in c:
        b,s=x.split(':');n=[A.get(y,y) for y in s.split(',')]
        for y in n:
            if not os.path.exists(R+'pic74/'+y+'.webp'):print('그림 없음',k,y)
        if not os.path.exists(R+'scene61/'+('bk-' if len(b)==1 else 'bg-')+b.lower()+'.webp'):print('배경 없음',k,b)
        o.append(b+':'+','.join(n))
    C[k]='- '+' '.join(o)
if _m==['저장']:
    p=R+'pic61-data.js';s=open(p).read()
    for k,i in I:
        i.save(R+'scene61/'+k+'.webp',quality=82,method=6);g='toon:"' if k[0]=='d' else 'story:"'
        if not re.search(r'[" ]'+re.escape(k)+'[" ]',s):s=s.replace(g,g+k+' ',1)
    m=re.search(r'"?card"?:\{([^}]*)\}',s);keep=[x for x in re.findall(r'"[a-z][0-9.]+":"[^"]*"',m[1]) if x.split('"')[1] not in C]
    s=s[:m.start(1)]+','.join(keep+['"%s":"%s"'%x for x in C.items()])+s[m.end(1):];open(p,'w').write(s)
W=Image.new('RGB',(5*404,4*216),'white');d=ImageDraw.Draw(W)
for i,(n,im) in enumerate(I):W.paste(im.resize((400,200)),(i%5*404,i//5*216));d.text((i%5*404+3,i//5*216+202),n,fill='black')
W.save('/tmp/w/new88.png');print(len(I),len(C))
