import sys;sys.path.insert(0,'/tmp/up')
from up import *
A='/home/claude/mongletalk/art51/';O='/tmp/par/'
for n in ['ages16','atlas17','atlas18','lesson33-4','lesson33-5']:
    im=Image.open(A+n+'.webp').convert('RGB');r=big(im,'med').resize((im.width*2,im.height*2) if n[0]=='a' else (im.width*3,im.height*3),Image.LANCZOS);r.save(O+n+'.png');print(n,r.size,flush=True)
