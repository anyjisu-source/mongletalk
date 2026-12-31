# 중2 과학(sci57-j.js)과 중3·고1 사회(soc57-h.js) 보충 6단원의 장면과 설명 카드 그림. python3 got91.py 보기 | 저장
import os,sys,re
_m=sys.argv[1:];sys.argv=['got87.py','보기']
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got87,got84
from got87 import toon,story,Image,ImageDraw,R
T='''
s314.4 field m1 f3 : rock magnifying-glass-tilted-left
s315.4 living f1 m4 : light-bulb battery
h516.4 market o5 o8 : scroll performing-arts
h517.4 class tm f2 : scroll raised-hand
h518.4 rest m2 f4 : curry-rice globe-showing-asia-australia
h519.4 campus f3 m1 : handshake globe-showing-europe-africa
'''
Y={}
K='''
s314.4 lab:magnet,rock,test-tube park:tree,rock,rain
s315.4 class:battery,bulb,lightning lab:magnet,coil,automobile
h516.4 lib:books,world-map,pencil hanok:play,mic,palette
h517.4 hanok:books,flag,arm hallR:vote,placard,two
h518.4 living:bed,tea,house hallR:scale,heart,ask
h519.4 class:handshake,say,heart lib:books,letter,asia
'''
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
W=Image.new('RGB',(4*404,2*216),'white');d=ImageDraw.Draw(W)
for i,(n,im) in enumerate(I):W.paste(im.resize((400,200)),(i%4*404,i//4*216));d.text((i%4*404+3,i//4*216+202),n,fill='black')
W.save('/tmp/w/new91.png');print(len(I),len(C))
