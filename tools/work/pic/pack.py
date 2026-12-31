# 만든 그림을 scene61 에 넣고 pic61-data.js 의 목록을 고친다
import os,re,sys,glob
sys.path.insert(0,'/tmp/up')
from PIL import Image
from story import scene
from spec import Y,SAME
S='/home/claude/mongletalk/scene61/';D='/home/claude/mongletalk/pic61-data.js'
def save(im,n):
    f=S+n+'.webp';im.save(f+'.tmp','WEBP',quality=80,method=6);os.replace(f+'.tmp',f)
if 'story' in sys.argv:
    for k,v in Y.items():save(scene(*v),'y'+str(k))
if 'art' in sys.argv:
    for f in glob.glob('/tmp/par/out/*.webp'):save(Image.open(f).convert('RGB'),os.path.basename(f)[:-5])
if 'toon' in sys.argv:
    from toon import C,draw
    for k,v in C.items():save(draw(*v),'c'+str(k))
s=open(D).read();ls=lambda p:sorted(os.path.basename(f)[:-5] for f in glob.glob(S+p+'*.webp'))
have=[x for x in re.search(r'have:"([^"]*)"',s)[1].split() if x[0] not in 'af'];have=[x for x in have if os.path.exists(S+x+'.webp')]+ls('a')+ls('f')
s=re.sub(r'have:"[^"]*"','have:"'+' '.join(have)+'"',s,count=1)
s=re.sub(r'story:"[^"]*"','story:"'+' '.join(ls('y'))+'"',s,count=1)
if 'toon:"' not in s:s=s.replace('story:"','toon:"",story:"',1)
s=re.sub(r'toon:"[^"]*"','toon:"'+' '.join(ls('c'))+'"',s,count=1)
open(D,'w').write(s);print(len(have),len(ls('y')),len(ls('c')))
