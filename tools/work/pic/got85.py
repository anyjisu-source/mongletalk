# 고등 사회 보충 6단원(soc57-f.js)의 장면. python3 got85.py 저장
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got78
from got78 import toon,Image,ImageDraw
T='''
521.3 hallR m3 f2 : ballot-box-with-ballot bar-chart
521.4 mart f3 m2 : money-bag red-apple
521.5 beach m6 f4 : mountain water-wave
523.3 class f2 tm : balance-scale handshake
523.4 hanok m4 o5 : scroll growing-heart
523.5 campus f2 m3 : globe-showing-asia-australia handshake
'''
I=[]
for l in T.strip().splitlines():
    a,_,o=l.partition(' : ');k,b,*p=a.split();I.append(('dh'+k,toon.draw(b,p,o.split())))
if sys.argv[1:]==['저장']:
    for k,i in I:i.save(toon.R+'scene61/'+k+'.webp',quality=82,method=6)
    p=toon.R+'pic61-data.js';s=open(p).read()
    if 'dh521.3' not in s:open(p,'w').write(s.replace('toon:"','toon:"'+' '.join(k for k,_ in I)+' ',1))
W=Image.new('RGB',(1500,500))
for n,(k,i) in enumerate(I):W.paste(i.resize((496,248)),(n%3*500,n//3*250))
W.save('/tmp/w/new85.png')
