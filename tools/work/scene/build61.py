# 렌더링한 PNG → scene61/*.webp, 이름표 자리 → pic61-data.js
import os,json,glob
from PIL import Image
R='/home/claude/mongletalk/';O=R+'scene61/';os.makedirs(O,exist_ok=True);n=0
LF='/tmp/w/low61.txt';LOW=os.environ.get('LOW')
if os.path.exists(LF):
    for k in open(LF).read().split():
        if os.path.exists(O+k+'.webp'):os.remove(O+k+'.webp')
    os.remove(LF)
for d,pre in (('full','t'),('qfull','')):
    for f in glob.glob(f'/tmp/sc/{d}/*.png'):
        k=pre+f.split('/')[-1][:-4];o=O+k+'.webp'
        if os.path.exists(o) and os.path.getmtime(o)>os.path.getmtime(f):continue
        try:im=Image.open(f).convert('RGB');im.load()
        except Exception:continue
        im.save(o,'WEBP',quality=90,method=6);n+=1
if LOW:
    L=[]
    for d,pre in (('low','t'),('qlow','')):
        for f in glob.glob(f'/tmp/sc/{d}/*.png'):
            k=pre+f.split('/')[-1][:-4]
            if not os.path.exists(O+k+'.webp'):Image.open(f).convert('RGB').resize((960,480)).save(O+k+'.webp','WEBP',quality=60);L.append(k)
    open(LF,'w').write(' '.join(L))
have=sorted(x[:-5] for x in os.listdir(O) if x.endswith('.webp'))
tag={}
for k in have:
    j=f'/tmp/sc/qtag/{k}.json'
    if k[0]!='t' and os.path.exists(j):
        t=json.load(open(j))
        if t:tag[k]=[[a,round(x*100,1),round(y*100,1)] for a,x,y in t]
open(R+'pic61-data.js','w').write('/* 수업 장면 그림 목록과 그림 위 이름표 자리. 그림을 새로 만들면 함께 고친다 */\nwindow.PIC61={have:'+json.dumps(' '.join(have))+',\ntag:'+json.dumps(tag,ensure_ascii=False,separators=(',',':'))+'}\n')
print('새 그림',n,'전체',len(have),'용량',round(sum(os.path.getsize(O+k+'.webp') for k in have)/1e6,1),'MB','이름표',len(tag))
