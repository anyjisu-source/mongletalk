# 중·고등 국어 여섯째 단원 12개의 장면 → scene61/dk번호.webp · 쓰는 법: python3 got96.py 보기 | 저장
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageDraw
import toon
_o=Image.open;Image.open=lambda f,*a,**k:_o(str(f).replace('/img46/','/pic74/'),*a,**k)
T='''
k12.5 bus m3 : mobile-phone speech-balloon
k13.5 yard f1 m2 : soccer-ball umbrella
k14.5 alley f2 y1 : steaming-bowl red-question-mark
k15.5 class f3 : movie-camera chair
k16.5 night o5 : door memo
k17.5 hall m1 f4 : balance-scale red-question-mark
k18.5 campus m4 : newspaper camera
k19.5 hanok f2 : scroll musical-note
k20.5 lib f4 : cloud-with-rain steaming-bowl
k21.5 lib f6 : red-apple deciduous-tree
k22.5 night m6 : crescent-moon incoming-envelope
k23.5 kitchen m2 gm : key books
'''
C={}
for l in T.strip().splitlines():
    a,_,o=l.partition(' : ');k,b,*p=a.split();C[k]=(b,p,[x for x in o.split() if os.path.exists(toon.R+'pic74/'+x+'.webp') or x in toon.TH or print('물건 없음',x)])
if __name__=='__main__':
    I=[('d'+k,toon.draw(*v)) for k,v in C.items()]
    if sys.argv[1]=='저장':
        for k,im in I:im.save(toon.R+'scene61/'+k+'.webp',quality=82,method=6)
        p=toon.R+'pic61-data.js';s=open(p).read();have=re.search(r'toon:"([^"]*)"',s)[1].split();new=[k for k,_ in I if k not in have];s=s.replace('toon:"','toon:"'+' '.join(new)+(' ' if new else ''),1);open(p,'w').write(s)
    w,h=480,240;S=Image.new('RGB',(4*w,3*(h+14)),'white');d=ImageDraw.Draw(S)
    for i,(k,im) in enumerate(I):S.paste(im.resize((w-4,h-2)),(i%4*w,i//4*(h+14)));d.text((i%4*w+3,i//4*(h+14)+h-1),k,fill='black')
    S.save('/tmp/w/new96.png');print(len(I))
