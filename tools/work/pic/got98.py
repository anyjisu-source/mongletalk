# 중등 회화 244~261, 일반 회화 262~279 의 장면 → scene61/d번호.webp · 쓰는 법: python3 got98.py 보기 | 저장
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageDraw
import toon
_o=Image.open;Image.open=lambda f,*a,**k:_o(str(f).replace('/img46/','/pic74/'),*a,**k)
_b=toon.bg;toon.bg=lambda k:_b(k) if k in toon.BG else Image.open(toon.R+'scene61/bg-'+k+'.webp').convert('RGB').resize((960,480),Image.LANCZOS)
T='''
244 class f1 m2 : chair waving-hand
245 hall f3 m1 : t-shirt person-running
246 class f2 m7 : cookie four-o-clock
247 hall f4 m2 : guitar laptop
248 rest f1 ch : hot-pepper steaming-bowl
249 bus f2 m3 : credit-card bus
250 room f5 : telephone-receiver spiral-notepad
251 class m1 f3 : wastebasket bubbles
252 pharm f3 dr : glasses eye
253 hallR m7 f1 : musical-note performing-arts
254 living f3 fa : dog-face house
255 mart f1 : egg telephone-receiver shopping-bags
256 yard m2 f1 : mobile-phone camera
257 park f3 m9 : speech-balloon handshake
258 class m8 f2 : shushing-face speaking-head
259 park m1 f7 : b-fire person-raising-hand
260 yard m4 f3 : school balance-scale
261 lib f6 m2 : envelope sunrise-over-mountains
262 cafe z1 cl : bread shopping-bags
263 alley z2 gp : wastebasket newspaper
264 mart y1 cl : bento-box convenience-store
265 bus z1 gm : seat shopping-bags
266 wear z1 cl : coat droplet
267 hallR y1 tw : ticket musical-note
268 clinic z1 y1 : b-hospital blossom
269 kitchen z3 : wrench droplet
270 alley y1 cl : tulip wrapped-gift
271 air z2 tm : luggage red-question-mark
272 class mo tm : school books
273 kitchen z1 y1 : chopsticks cooked-rice
274 clinic z2 dr : cat-face stethoscope
275 lib z1 gp : open-book speech-balloon
276 living z1 y1 : birthday-cake wrapped-gift
277 cafe mo fa : handshake hourglass-not-done
278 clinic fa dr : stethoscope clipboard
279 cafe y1 z1 : love-letter ring
'''
C={}
for l in T.strip().splitlines():
    a,_,o=l.partition(' : ');k,b,*p=a.split();C[k]=(b,p,[x for x in o.split() if os.path.exists(toon.R+'pic74/'+x+'.webp') or x in toon.TH or print('물건 없음',x)])
if __name__=='__main__':
    I=[('d'+k,toon.draw(*v)) for k,v in C.items()]
    if sys.argv[1]=='저장':
        for k,im in I:im.save(toon.R+'scene61/'+k+'.webp',quality=82,method=6)
        p=toon.R+'pic61-data.js';s=open(p).read();have=re.search(r'toon:"([^"]*)"',s)[1].split();new=[k for k,_ in I if k not in have];s=s.replace('toon:"','toon:"'+' '.join(new)+(' ' if new else ''),1);open(p,'w').write(s)
    w,h=480,240;S=Image.new('RGB',(4*w,9*(h+14)),'white');d=ImageDraw.Draw(S)
    for i,(k,im) in enumerate(I):S.paste(im.resize((w-4,h-2)),(i%4*w,i//4*(h+14)));d.text((i%4*w+3,i//4*(h+14)+h-1),k,fill='black')
    S.save('/tmp/w/new98.png');print(len(I))
