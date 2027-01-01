# 대학생 회화 220~243 의 장면 → scene61/d번호.webp · 쓰는 법: python3 got97.py 보기 | 저장
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageDraw
import toon
_o=Image.open;Image.open=lambda f,*a,**k:_o(str(f).replace('/img46/','/pic74/'),*a,**k)
_b=toon.bg;toon.bg=lambda k:_b(k) if k in toon.BG else Image.open(toon.R+'scene61/bg-'+k+'.webp').convert('RGB').resize((960,480),Image.LANCZOS)
T='''
220 hallR z1 y1 : chair waving-hand
221 bank z1 tw : bust-in-silhouette camera
222 rest y1 ch : cooked-rice fork-and-knife-with-plate
223 room y4 : bed handshake
224 hallR z2 tw : spiral-calendar red-question-mark
225 lib z1 tm : books calendar
226 campus z1 y1 : guitar star
227 living z2 y1 : bubbles t-shirt
228 hallR y2 tm : memo hourglass-not-done
229 cafe z1 y1 : spiral-notepad mobile-phone
230 lib y2 tw : thinking-face light-bulb
231 cafe z2 cl : hot-beverage clipboard
232 bank y1 tm : money-bag graduation-cap
233 campus z1 cl y1 : hot-pepper party-popper
234 hall y1 tw : key four-o-clock
235 kitchen z4 y1 : roll-of-paper steaming-bowl
236 air y4 z1 : globe-showing-europe-africa page-facing-up
237 lab z1 y2 : test-tube thermometer
238 lib y1 g2 b2 : open-book lion
239 lib z4 y2 : alarm-clock battery
240 cafe y2 z1 : light-bulb page-facing-up
241 campus y1 z5 : graduation-cap camera
242 park z2 y1 : hot-beverage speech-balloon
243 lib z1 tm : scroll person-bowing
'''
C={}
for l in T.strip().splitlines():
    a,_,o=l.partition(' : ');k,b,*p=a.split();C[k]=(b,p,[x for x in o.split() if os.path.exists(toon.R+'pic74/'+x+'.webp') or x in toon.TH or print('물건 없음',x)])
if __name__=='__main__':
    I=[('d'+k,toon.draw(*v)) for k,v in C.items()]
    if sys.argv[1]=='저장':
        for k,im in I:im.save(toon.R+'scene61/'+k+'.webp',quality=82,method=6)
        p=toon.R+'pic61-data.js';s=open(p).read();have=re.search(r'toon:"([^"]*)"',s)[1].split();new=[k for k,_ in I if k not in have];s=s.replace('toon:"','toon:"'+' '.join(new)+(' ' if new else ''),1);open(p,'w').write(s)
    w,h=480,240;S=Image.new('RGB',(4*w,6*(h+14)),'white');d=ImageDraw.Draw(S)
    for i,(k,im) in enumerate(I):S.paste(im.resize((w-4,h-2)),(i%4*w,i//4*(h+14)));d.text((i%4*w+3,i//4*(h+14)+h-1),k,fill='black')
    S.save('/tmp/w/new97.png');print(len(I))
