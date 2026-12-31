# 과학 보충 단원(sci57-g.js)의 장면. 6차 그림으로 바꾼 장면(B)은 저장된 옛 그림이 남지 않게 파일 이름 끝에 b 를 붙인다. python3 got82.py 저장|보기
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got78
from got78 import toon,story,Image,ImageDraw
T='''
318.3 lab f2 m4 : rock dna
318.4 beach m6 f4 : volcano water-wave
319.3 lab m2 f3 : test-tube red-apple
319.4 field f6 m4 : solar-panel wind-turbine
320.3 lab m2 f4 : magnet coil
320.4 class f3 tm : light-bulb rainbow
320.5 lab f2 m3 : salt water-molecule
321.3 clinic dr f2 : brain syringe
321.4 field m4 f6 : dna wolf
321.5 class tw m3 : cyclone thermometer
322.3 class m3 f2 : atom cat-in-box
322.4 lab f2 m4 : fire ice
322.5 lab m2 f3 : battery lemon
323.3 park f2 m4 : plant-cell bread
323.4 lab f4 m2 : dna scissors
323.5 beach f7 fa : water-wave compass
'''
Y={'300.3':('C',[('ra',260),('do',700)],(),[(480,116,['e:tangerine','e:nose'],'l')]),
'300.4':('V',[('be',260),('ca',700)],(),[(480,84,['e:drum','e:bell'],'l')]),
'301.3':('G',[('ti',260),('be',700)],(),[(480,100,['e:door','e:hand-cart'],'l')]),
'301.4':('I',[('pa',260),('ra',700)],(),[(480,84,['e:snowman-without-snow','e:ice'],'l')]),
'302.3':('L',[('do',250),('ko',710)],(),[(480,84,['e:ship','e:rock'],'l')]),
'302.4':('F',[('fo',260),('ra',700)],(),[(480,84,['e:cicada','e:butterfly'],'l')]),
'303.3':('O',[('ko',260),('ti',700)],(),[(480,84,['e:rock','e:earthworm'],'l')]),
'303.4':('F',[('ca',260),('pa',700)],(),[(480,84,['e:pinwheel','e:kite'],'l')])}
B={'s'+x for x in '318.3 318.4 319.4 320.3 320.5 321.3 321.4 321.5 322.3 322.5 323.3 323.4 301.3 302.3 302.4 303.3 303.4'.split()}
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
        import re
        p=toon.R+'pic61-data.js';s=open(p).read()
        for k,im in I:
            q=k[1:];n=k+('b' if q in B else '');im.save(toon.R+'scene61/'+n+'.webp',quality=82,method=6)
            if q in B:
                f=toon.R+'scene61/'+k+'.webp'
                if os.path.exists(f):os.remove(f)
                s=re.sub(r'(?<=[" ])'+re.escape(k)+r' ','',s)
                if '"'+q+'":"'+n+'"' not in s:s=s.replace('"s312.3":"n0"','"'+q+'":"'+n+'","s312.3":"n0"',1)
        open(p,'w').write(s)
    w,h=380,190;S=Image.new('RGB',(6*w,-(-len(I)//6)*(h+13)),'white');d=ImageDraw.Draw(S)
    for i,(k,im) in enumerate(I):S.paste(im.resize((w-4,h-2)),(i%6*w,i//6*(h+13)));d.text((i%6*w+3,i//6*(h+13)+h-1),k,fill='black')
    S.save('/tmp/w/new82.png');print(len(I))
