# 초등 과학 보충 8단원(sci57-i.js)의 장면과 설명 카드 그림. python3 got89.py 보기 | 저장
import os,sys,re
_m=sys.argv[1:];sys.argv=['got87.py','보기']
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got87,got84
from got87 import toon,story,Image,ImageDraw,R
T='''
s306.4 room b7 g1 : light-bulb mirror
s307.4 beach g4 b2 : cloud water-wave
s308.4 lab b4 tw : magnifying-glass-tilted-left stopwatch
s309.4 park b2 g3 : balance-scale scissors
s310.4 night g6 tm : sun globe-showing-asia-australia
s311.4 yard b1 g8 : baseball brain
'''
Y={'s304.4':('F',[('ra',240),('do',420)],[('e:seedling',590,452,110),('e:potted-plant',740,452,170)],[(330,86,['e:sun','e:droplet'],'l')]),
's305.4':('W',[('ko',240),('be',720)],[('e:earthworm',400,454,90),('e:fallen-leaf',560,454,90)],[(330,86,['e:magnifying-glass-tilted-left','e:red-question-mark'],'l')])}
K='''
s304.4 V:sun,seedling,potted-plant F:blossom,honeybee,green-salad
s305.4 W:fallen-leaf,earthworm,seedling T:rock,droplet,ice
s306.4 night:hand,bulb,ruler salon:mirror,eyes
s307.4 park:droplet,tree,sun beach:water-wave,milk,ask
s308.4 class:scissors,page,ruler lab:stopwatch,bar-chart,bulb
s309.4 yard:b-school,placard,arm alley:ruler,build,package
s310.4 field:mountain,cloud,earth night:sun,wait,stars
s311.4 class:ear,brain,bulb park:leg,run,bicycle
'''.replace('b-school','school')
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
W.save('/tmp/w/new89.png');print(len(I),len(C))
