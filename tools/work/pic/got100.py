# 9차 그림 4장: 장소 배경 12곳(scene61/bg-*.webp), 새 인물 18명(src/col, src/shop) → 그 장소가 나오는 장면을 새로 그린다
# python3 got100.py 자르기 원본폴더  →  python3 got100.py 보기 | 저장   (새 장면은 이름 끝에 n 을 붙이고 pic61-data.js 의 alt 에 적는다)
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy import ndimage
from PIL import Image,ImageDraw,ImageFilter
R='/home/claude/mongletalk/';HERE=os.path.dirname(os.path.abspath(__file__))+'/src/'
if sys.argv[1]=='자르기':
    S=sys.argv[2]+'/'
    for f,l in(('장소_03_배경','bakery florist optic laundry photo dojo'),('장소_04_배경','cvs coin busin metro snack study')):
        im=Image.open(S+f+'.png').convert('RGB')
        for i,k in enumerate(l.split()):
            x=(64,832)[i%2];y=(11,352,693)[i//2];im.crop((x+2,y+1,x+638,y+319)).resize((960,480),Image.LANCZOS).save(R+'scene61/bg-'+k+'.webp','WEBP',quality=88,method=6)
    for f,k in(('인물_01_대학생','col'),('인물_02_가게와도장','shop')):
        im=Image.open(S+f+'.png').convert('RGB');a=np.array(im).astype(int);w=a.min(2)>=238
        lab,n=ndimage.label(w);edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
        out=np.isin(lab,list(edge))
        # 팔과 몸 사이처럼 갇힌 흰 바탕: 아주 하얗고 평평하며 옷이 아닌 것만(작은 구멍) 뺀다
        al=np.where(out,0,255).astype('uint8');al=Image.fromarray(al).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7))
        o=im.convert('RGBA');o.putalpha(al);o.save(HERE+k+'.webp','WEBP',quality=92,method=6);o.save('/tmp/par/src/'+k+'.png')
    sys.exit()
import toon
_o=Image.open;Image.open=lambda f,*a,**k:_o(str(f).replace('/img46/','/pic74/'),*a,**k)
_b=toon.bg;toon.bg=lambda k:_b(k) if k in toon.BG else Image.open(toon.R+'scene61/bg-'+k+'.webp').convert('RGB')
for f in('col','shop'):
    if not os.path.exists(toon.Q+f+'.png'):os.makedirs(toon.Q,exist_ok=True);_o(HERE+f+'.webp').save(toon.Q+f+'.png')
toon.WHO.update({k:('col',i) for i,k in enumerate('x1 x2 x3 w1 w2 w3 x4 w4 xw'.split())})
toon.WHO.update({k:('shop',i) for i,k in enumerate('sb sf so sl sp sd b10 g10 sr'.split())})
T='''
220 hallR w1 x1 : chair waving-hand
223 room x1 y4 : bed handshake
226 campus w1 x3 : guitar star
227 coin w2 x1 : bubbles t-shirt
229 cafe w3 x1 : spiral-notepad mobile-phone
235 kitchen w1 x3 : roll-of-paper steaming-bowl
237 lab w2 x2 : test-tube thermometer
239 study w4 x4 : alarm-clock battery
240 cafe w2 x3 : light-bulb page-facing-up
241 campus xw z5 : graduation-cap camera
248 snack f1 cl : hot-pepper steaming-bowl
249 cvs f2 m3 : credit-card bus
252 optic f3 so : glasses eye
262 bakery w1 sb : bread shopping-bags
264 cvs z1 cl : bento-box hot-beverage
265 busin z1 gm : seat shopping-bags
266 laundry w2 sl : coat droplet
269 kitchen z2 sr : wrench droplet
270 florist w3 sf : tulip wrapped-gift
291 dojo g10 sd : flexed-biceps person-bowing
299 metro f7 tw : train sleeping-face
301 study f1 cl : books light-bulb
302 photo f1 sp : camera mirror
'''
C={}
for l in T.strip().splitlines():
    a,_,o=l.partition(' : ');k,b,*p=a.split();C[k]=(b,p,[x for x in o.split() if os.path.exists(toon.R+'pic74/'+x+'.webp') or x in toon.TH or print('물건 없음',x)])
I=[('d'+k,toon.draw(*v,pos=[300,740] if k=='241' else None)) for k,v in C.items()]
if sys.argv[1]=='저장':
    p=R+'pic61-data.js';s=open(p).read();m=re.search(r'alt:\{([^}]*)\}',s);alt=dict(re.findall(r'"([^"]+)":"([^"]+)"',m[1]))
    for k,im in I:
        n=k+'n';im.save(R+'scene61/'+n+'.webp','WEBP',quality=84,method=6)
        for old in(alt.get(k),k):
            f=R+'scene61/'+str(old)+'.webp'
            if old and old!=n and os.path.exists(f):os.remove(f)
        alt[k]=n
    open(p,'w').write(s.replace(m[0],'alt:{'+','.join('"%s":"%s"'%x for x in alt.items())+'}'))
w,h=480,240;S=Image.new('RGB',(4*w,6*(h+14)),'white');d=ImageDraw.Draw(S)
for i,(k,im) in enumerate(I):S.paste(im.resize((w-4,h-2)),(i%4*w,i//4*(h+14)));d.text((i%4*w+3,i//4*(h+14)+h-1),k,fill='black')
S.save('/tmp/w/new100.png');print(len(I))
