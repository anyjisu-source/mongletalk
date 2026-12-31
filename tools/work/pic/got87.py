# 사용자가 만들어 준 7차 그림 3장: 장소 배경 12곳을 scene61/bg-*.webp 에, 건물 스티커 12개를 pic74/ 에 넣고, 그 장소가 나오는 장면을 새로 그린다
# python3 got87.py 자르기 원본폴더  →  python3 got87.py 보기 | 저장   (새 장면은 파일 이름 끝에 d 를 붙이고 pic61-data.js 의 alt 에 적는다)
import os,sys,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageDraw
R='/home/claude/mongletalk/'
PLACE=[('장소_01_배경','salon post gym pharm pool dental'),('장소_02_배경','museum gallery amuse camp bank zoo')]
STICK='b-hotel b-station b-hospital b-post b-bank b-pharmacy b-library b-museum b-cinema b-fire b-police feet'
if sys.argv[1]=='자르기':
    import got76
    got76.S=sys.argv[2]+'/';got76.O=R+'pic74/';got76.grid('스티커_01_건물',4,3,STICK,sq=240,dil=9)
    for f,l in PLACE:
        im=Image.open(got76.S+f+'.png').convert('RGB');g=im.convert('L')
        for i,k in enumerate(l.split()):
            # 칸 사이의 흰 줄을 빼고 2:1 로 자른다. 바닥이 더 보이게 위쪽을 더 많이 뺀다
            x0,x1=(7,759) if i%2==0 else (777,1529);y0,y1=[(6,334),(348,674),(688,1017)][i//2];w,h=x1-x0,y1-y0;H=h;Wd=min(w,H*2);x=x0+(w-Wd)//2
            im.crop((x,y0,x+Wd,y0+Wd//2)).resize((960,480),Image.LANCZOS).save(R+'scene61/bg-'+k+'.webp','WEBP',quality=88,method=6)
    sys.exit()
import got78
from got78 import toon,story
_b,_s=toon.bg,story.bg
new=lambda k:Image.open(R+'scene61/bg-'+k+'.webp').convert('RGB')
toon.bg=lambda k:_b(k) if k in toon.BG else new(k)
story.bg=lambda k,dy=.72:_s(k,dy) if len(k)<2 else new(k)
A='''
d130 zoo b7 g1
d164 camp b1 g2
d165 pool b1 g2
d168 gallery g3 b2
d171 museum b2 tw
d173 amuse b1 g7
d175 dental b9 dr
d208 salon z1 cl : scissors mirror
d213 pharm z1 dr
d214 gym z1 cl : flexed-biceps clipboard
d216 post z1 cl + package
d33 alley y4 gm : world-map b-hotel
d64 alley z1 y1 : b-bank red-question-mark
d182 hall m3 f2 : b-cinema ticket
dh506.2 alley g2 b3 : b-fire b-library
'''
Y={'y130':('zoo',[('ra',330),('be',570)]),'y164':('camp',[('fo',400),('do',620)]),'y165':('pool',[('pa',330),('ra',640)]),'y168':('gallery',[('fo',200),('pa',760)]),
'y171':('museum',[('ti',150),('do',810)]),'y173':('amuse',[('pa',330),('ra',640)]),'y175':('dental',[('be',230),('ko',520)])}
I=[]
for l in A.strip().splitlines():
    l,_,f=l.partition(' + ');a,_,o=l.partition(' : ');k,b,*p=a.split();I.append((k,toon.draw(b,p,o.split(),f.split(),{'d130':[395,560],'d171':[120,820]}.get(k))))
I+=[(k,story.scene(*v)) for k,v in Y.items()]
if sys.argv[1]=='저장':
    p=R+'pic61-data.js';s=open(p).read();m=re.search(r'alt:\{([^}]*)\}',s);alt=dict(re.findall(r'"([^"]+)":"([^"]+)"',m[1]))
    for k,im in I:
        n=k+'d';im.save(R+'scene61/'+n+'.webp','WEBP',quality=84,method=6)
        for old in (alt.get(k),k):
            f=R+'scene61/'+str(old)+'.webp'
            if old and old!=n and os.path.exists(f):os.remove(f)
        alt[k]=n
    open(p,'w').write(s.replace(m[0],'alt:{'+','.join('"%s":"%s"'%x for x in alt.items())+'}'))
W=Image.new('RGB',(5*404,-(-len(I)//5)*216),'white');d=ImageDraw.Draw(W)
for i,(n,im) in enumerate(I):W.paste(im.resize((400,200)),(i%5*404,i//5*216));d.text((i%5*404+3,i//5*216+202),n,fill='black')
W.save('/tmp/w/new87.png');print(len(I))
