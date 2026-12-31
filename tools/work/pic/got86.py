# 전체 점검에서 내용과 맞지 않던 장면을 고친다. 새 파일 이름은 끝에 c 를 붙이고 pic61-data.js 의 alt(옛 이름:새 이름), photo(열쇠:파일)에 적는다. python3 got86.py 저장
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got78
from got78 import toon,Image,ImageDraw
# 회화: 옛 파일을 새로 그린다
A='''
d8 rest b2 g1 : curry-rice glass-of-milk
d56 wear b3 mo : billed-cap running-shoe
d167 alley g1 b1 : children-crossing school
d45 rail y3 z2 : train bus
dk11.5 bus b3 : hourglass-not-done bus
d33 alley y4 gm : world-map luggage
d61 cafe z3 : telephone-receiver
d121 bus y3 : telephone-receiver
d205 hanok f2 y1 : cooked-rice mans-shoe
d214 yard z1 cl : flexed-biceps clipboard
d216 mart z1 cl : postbox package
'''
P=''
# 사회: 같은 주제를 그린 그림이 따로 있는 단원
Q={'h512.1':'n19','h513.2':'n21','h514.0':'n22','h514.1':'n20','h514.2':'n23','h515.0':'n24'}
I=[];alt={};ph=dict(Q)
for T,m in((A,'a'),(P,'p')):
    for l in [x for x in T.strip().splitlines() if x]:
        a,_,o=l.partition(' : ');k,b,*p=a.split();im=toon.draw(b,p,o.split())
        n=k+'c' if m=='a' else 'd'+k
        I.append((n,im))
        if m=='a':alt[k]=n
        else:ph[k]=n
if sys.argv[1:]==['저장']:
    for n,i in I:i.save(toon.R+'scene61/'+n+'.webp',quality=82,method=6)
    p=toon.R+'pic61-data.js';s=open(p).read()
    s=re.sub(r'alt:\{[^}]*\},','',s);s=s.replace('photo:{','alt:{'+','.join('"%s":"%s"'%x for x in alt.items())+'},photo:{',1) if 'photo:{' in s else s.replace('"photo":{','alt:{'+','.join('"%s":"%s"'%x for x in alt.items())+'},"photo":{',1)
    for k,v in ph.items():
        s=re.sub('"'+re.escape(k)+r'":"[a-z][^"]*",(?=[^{}]*\})',lambda m:m.group(0),s)
        if '"'+k+'":"'+v+'"' not in s:s=s.replace('"s312.3":"n0"','"'+k+'":"'+v+'","s312.3":"n0"',1)
    open(p,'w').write(s)
W=Image.new('RGB',(5*404,2*216),'white');d=ImageDraw.Draw(W)
for i,(n,im) in enumerate(I):W.paste(im.resize((400,200)),(i%5*404,i//5*216));d.text((i%5*404+3,i//5*216+202),n,fill='black')
W.save('/tmp/w/new86.png');print(len(I))
