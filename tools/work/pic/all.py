import sys,os;sys.path.insert(0,'/tmp/up')
from up import *
A='/home/claude/mongletalk/art51/';O='/tmp/par/';os.makedirs(O,exist_ok=True)
for n in ['friends13','bunny12-0','bunny12-1','sprites15','toys15','pieces16','decor16','rooms13','fields13','more13','lesson33-3']:
    im=Image.open(A+n+'.webp');r=big(im,'thick');
    if n in('rooms13','fields13','more13'):r=r.resize((im.width*2,im.height*2),Image.LANCZOS)
    r.save(O+n+'.png');print(n,r.size,flush=True)
for n in ['valley12-0','woods16','cafe16','lake16','island17','board14']:
    im=Image.open(A+n+'.webp').convert('RGB');r=big(im,'med').resize((int(im.width*1.5),int(im.height*1.5)),Image.LANCZOS);r.save(O+n+'.png');print(n,r.size,flush=True)
