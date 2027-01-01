# 8차 그림(로봇, 인형, 바이올린, 텐트, 손전등, 승강기)이 생겨 다시 그린 영어 장면 4장. 파일 이름 끝에 e 를 붙이고 pic61-data.js 의 alt 에 적는다. python3 got95.py 보기 | 저장
import os,sys,re
_m=sys.argv[1:];sys.argv=['got87.py','보기']
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from got87 import toon,story,Image,R
I=[('ye100.4',story.scene('B',[('ko',230),('do',740)],[('e:wd-robot',400,452,150),('e:wd-doll',560,452,140)],[(330,86,['e:soccer-ball','e:automobile'],'l')])),
('ye102.4',story.scene('C',[('ca',220),('be',740)],[('e:drum',380,452,110),('e:wd-violin',560,452,150)],[(330,86,['e:musical-note','e:musical-keyboard'],'l')])),
('de107.4',toon.draw('camp',['b7','g4'],['wd-tent','wd-flashlight','wd-blanket'])),
('de109.4',toon.draw('mart',['b2','tw'],['wd-elevator','wd-toy']))]
if _m==['저장']:
    p=R+'pic61-data.js';s=open(p).read();m=re.search(r'alt:\{([^}]*)\}',s);alt=dict(re.findall(r'"([^"]+)":"([^"]+)"',m[1]))
    for k,im in I:
        im.save(R+'scene61/'+k+'e.webp','WEBP',quality=84,method=6);alt[k]=k+'e'
        if os.path.exists(R+'scene61/'+k+'.webp'):os.remove(R+'scene61/'+k+'.webp')
    open(p,'w').write(s.replace(m[0],'alt:{'+','.join('"%s":"%s"'%x for x in alt.items())+'}'))
W=Image.new('RGB',(1610,404),'white')
for i,(k,im) in enumerate(I):W.paste(im.resize((800,400)).crop((0,0,800,400)).resize((400,200)),(i*403,0))
W.crop((0,0,1610,202)).save('/tmp/w/new95.png')
