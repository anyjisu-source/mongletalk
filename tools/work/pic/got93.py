# 논술 보충 24단원(essay77.js)의 장면. python3 got93.py 보기 | 저장
import os,sys,re
_m=sys.argv[1:];sys.argv=['got87.py','보기']
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got87,got84
from got87 import toon,story,Image,ImageDraw,R
T='''
w404.4 room g1 : love-letter snowflake
w405.4 lib b2 g4 : rabbit-face turtle chequered-flag
w406.4 class tw b7 : scroll mountain
w407.4 class g3 b4 : pencil eraser-no
w408.4 rest b1 cl : microphone curry-rice
w409.4 gallery g4 b2 : ship water-wave
w410.4 hall b7 g1 : bone scroll
w411.4 living g3 b1 : laptop speech-balloon
w412.4 lib f1 m2 : books four-o-clock
w413.4 bus m3 gm : bus backpack
w414.4 gym f3 tm : envelope calendar
w415.4 lab m1 f2 : brain desk-no books
w416.4 class f4 tw : money-bag bar-chart
w417.4 hallR m2 f3 : performing-arts guitar
w418.4 campus f2 m4 : bird red-question-mark
w419.4 field m3 gp : droplet globe-showing-asia-australia
w420.4 lab f1 m2 : package magnifying-glass-tilted-left
w421.4 beach m4 f3 : ship wrench
w422.4 class tm f4 : clipboard writing-hand
w423.4 lib f2 m1 : memo eyes
'''.replace(' eraser-no','  memo').replace(' desk-no',' laptop')
Y={'w400.4':('C',[('ra',250),('ti',710)],[('e:love-letter',480,452,110)],[(330,86,['e:clapping-hands','e:star'],'l')]),
'w401.4':('V',[('ko',250),('do',700)],[('e:bird',480,300,110)],[(330,86,['e:bird','e:cloud'],'l')]),
'w402.4':('B',[('fo',250),('ca',710)],[('e:door',480,452,190)],[(330,86,['e:raised-hand','e:growing-heart'],'l')]),
'w403.4':('F',[('pa',250),('be',710)],[('e:cat-face',480,452,120)],[(330,86,['e:artist-palette','e:feet'],'l')])}
K=''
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
W=Image.new('RGB',(6*404,4*216),'white');d=ImageDraw.Draw(W)
for i,(n,im) in enumerate(I):W.paste(im.resize((400,200)),(i%6*404,i//6*216));d.text((i%6*404+3,i//6*216+202),n,fill='black')
W.save('/tmp/w/new93.png');print(len(I),len(C))
