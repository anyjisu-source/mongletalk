import sys;sys.path.insert(0,'/tmp/up')
from up import *
A='/home/claude/mongletalk/art51/';O='/tmp/par/'
for n in ['fields13','more13','valley12-0','woods16','cafe16','lake16','island17','board14','lesson33-3']:
    im=Image.open(A+n+'.webp').convert('RGB');q=2 if n in('fields13','more13') else 1.5;r=big(im,'med').resize((int(im.width*q),int(im.height*q)),Image.LANCZOS);r.save(O+n+'.png');print(n,r.size,flush=True)
