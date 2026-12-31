# 과학 보충 단원(sci57-g.js)의 장면. python3 got82.py 저장|보기
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got78
from got78 import toon,story,Image,ImageDraw
T='''
318.3 lab f2 m4 : rock microscope
318.4 beach m6 f4 : mountain water-wave
319.3 lab m2 f3 : test-tube red-apple
319.4 field f6 m4 : sun light-bulb
320.3 lab m2 f4 : magnet compass
320.4 class f3 tm : light-bulb rainbow
320.5 lab f2 m3 : ice droplet
321.3 clinic dr f2 : raised-hand pot-of-food
321.4 field m4 f6 : deer deciduous-tree
321.5 class tw m3 : wind-face cloud-with-rain
322.3 class m3 f2 : cat-face red-question-mark
322.4 lab f2 m4 : fire ice
322.5 lab m2 f3 : light-bulb test-tube
323.3 park f2 m4 : herb bread
323.4 lab f4 m2 : scissors microscope
323.5 beach f7 fa : water-wave compass
'''
Y={'300.3':('C',[('ra',260),('do',700)],(),[(480,116,['e:tangerine','e:nose'],'l')]),
'300.4':('V',[('be',260),('ca',700)],(),[(480,84,['e:drum','e:bell'],'l')]),
'301.3':('G',[('ti',260),('be',700)],(),[(480,100,['e:door','e:package'],'l')]),
'301.4':('I',[('pa',260),('ra',700)],(),[(480,84,['e:snowman-without-snow','e:ice'],'l')]),
'302.3':('L',[('do',250),('ko',710)],(),[(480,84,['e:duck','e:rock'],'l')]),
'302.4':('F',[('fo',260),('ra',700)],(),[(480,84,['e:honeybee','e:butterfly'],'l')]),
'303.3':('O',[('ko',260),('ti',700)],(),[(480,84,['e:rock','e:seedling'],'l')]),
'303.4':('F',[('ca',260),('pa',700)],(),[(480,84,['e:wind-face','e:leaf-fluttering-in-wind'],'l')])}
C={}
for l in T.strip().splitlines():
    a,_,o=l.partition(' : ');k,b,*p=a.split();C['s'+k]=(b,p,[x for x in o.split() if os.path.exists(toon.R+'pic74/'+x+'.webp') or print('물건 없음',k,x)])
Y={'s'+k:v for k,v in Y.items()}
if __name__=='__main__':
    for v in Y.values():
        for b in v[3]:
            for x in b[2]:
                if x[:2]=='e:' and not os.path.exists(toon.R+'pic74/'+x[2:]+'.webp'):print('그림 없음',x)
    I=[]
    for q,D,f in(('d',C,toon.draw),('y',Y,story.scene)):
        for k,v in D.items():
            try:I.append((q+k,f(*v)))
            except Exception as e:print(k,repr(e)[:120])
    if sys.argv[1]=='저장':
        for k,im in I:im.save(toon.R+'scene61/'+k+'.webp',quality=82,method=6)
        p=toon.R+'pic61-data.js';s=open(p).read()
        if 'ds318.3' not in s:s=s.replace('toon:"','toon:"'+' '.join('d'+k for k in C)+' ',1).replace('story:"','story:"'+' '.join('y'+k for k in Y)+' ',1);open(p,'w').write(s)
    w,h=380,190;S=Image.new('RGB',(6*w,-(-len(I)//6)*(h+13)),'white');d=ImageDraw.Draw(S)
    for i,(k,im) in enumerate(I):S.paste(im.resize((w-4,h-2)),(i%6*w,i//6*(h+13)));d.text((i%6*w+3,i//6*(h+13)+h-1),k,fill='black')
    S.save('/tmp/w/new82.png');print(len(I))
