# 원본 과학 사진(4x4 묶음 3장)과 나이별 그림을 2:1 장면으로 잘라 저장
import sys;sys.path.insert(0,'/tmp/up')
from up import *
import os
A='/home/claude/mongletalk/art51/';O='/tmp/par/out/';os.makedirs(O,exist_ok=True)
off={(0,3):.42,(0,5):.4,(0,4):.55,(0,9):.45,(0,12):.62,(1,0):.45,(1,2):.35,(1,5):.45,(1,7):.7,(1,12):.35,(2,2):.4,(2,7):.5,(2,8):.45,(2,12):.45,(2,13):.55,(2,14):.62,(2,6):.45,(1,3):.45,(1,4):.35,(0,7):.55}
for n in range(3):
    im=Image.open(A+f'lesson33-{n}.webp').convert('RGB');c=im.width/4
    for k in range(16):
        f=O+f'f{n}.{k}.webp'
        if os.path.exists(f):continue
        q=im.crop((round(k%4*c)+3,round(k//4*c)+3,round((k%4+1)*c)-3,round((k//4+1)*c)-3));h=q.width/2;y=(q.height-h)*off.get((n,k),.5)
        q=q.crop((0,round(y),q.width,round(y+h)));big(q,'thick').resize((960,480),Image.LANCZOS).save(f,quality=82,method=6)
    print('사진',n,flush=True)
