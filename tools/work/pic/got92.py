# 영어 보충 24단원(eng57-h.js, eng57-i.js)의 장면. python3 got92.py 보기 | 저장
import os,sys,re
_m=sys.argv[1:];sys.argv=['got87.py','보기']
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got87,got84
from got87 import toon,story,Image,ImageDraw,R
T='''
e106.4 kitchen b2 mo : bread cheese-wedge tomato
e107.4 camp b7 g4 : luggage teddy-bear
e108.4 rest g3 cl : hot-pepper glass-of-milk
e109.4 mart b2 tw : wrapped-gift bed
e110.4 class g1 b4 : dog-face fish
e111.4 zoo b1 g6 : bird fish red-question-mark
e112.4 field f2 gp : honeybee honey-pot
e113.4 post m3 tw : love-letter snowflake
e114.4 zoo f1 m2 : elephant mirror
e115.4 alley m1 f3 : purse red-question-mark
e116.4 lab f4 tm : hourglass-not-done droplet
e117.4 museum m2 f1 : telephone-receiver ear
e118.4 gallery f2 m4 : snowflake camera
e119.4 rail f1 gp : train hot-beverage
e120.4 kitchen m3 mo : key thinking-face
e121.4 living f4 m1 : fish hourglass-not-done
e122.4 lib m2 f3 : sleeping-face open-book
e123.4 field f1 m3 : compass leg
'''
Y={'e100.4':('B',[('ko',250),('do',710)],[('e:baseball',410,452,80),('e:automobile',560,452,120)],[(330,86,['e:teddy-bear','e:kite'],'l')]),
'e101.4':('V',[('ra',240),('fo',430)],[('e:duck',620,452,100),('e:duck',720,452,70),('e:duck',800,452,70)],[(330,86,['e:deciduous-tree','e:blossom'],'l')]),
'e102.4':('C',[('ca',230),('be',720)],[('e:drum',390,452,120),('e:guitar',560,452,150)],[(330,86,['e:musical-note','e:musical-keyboard'],'l')]),
'e103.4':('B',[('ra',260),('ko',700)],[],[(340,86,['e:toothbrush','e:open-book','e:crescent-moon'],'l')]),
'e104.4':('C',[('ow' if 0 else 'ti',250),('fo',710)],[('e:open-book',480,452,110)],[(330,86,['e:shushing-face','e:person-running'],'l')]),
'e105.4':('C',[('pa',250),('ca',710)],[('e:framed-picture',480,452,130)],[(330,86,['e:droplet','e:growing-heart'],'l')])}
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
W=Image.new('RGB',(5*404,5*216),'white');d=ImageDraw.Draw(W)
for i,(n,im) in enumerate(I):W.paste(im.resize((400,200)),(i%5*404,i//5*216));d.text((i%5*404+3,i//5*216+202),n,fill='black')
W.save('/tmp/w/new92.png');print(len(I),len(C))
