from PIL import Image
import os
P='/tmp/par/';O=P+'out/';os.makedirs(O,exist_ok=True)
def cut(n,c,r,k,dy,name,pad=0,box=None):
    im=Image.open(P+n+'.png').convert('RGB');w,h=im.width/c,im.height/r;q=im.crop((round(k%c*w)+pad,round(k//c*h)+pad,round((k%c+1)*w)-pad,round((k//c+1)*h)-pad))
    if box:q=q.crop([round(v*s) for v,s in zip(box,(q.width,q.height)*2)])
    hh=q.width/2;y=(q.height-hh)*dy;q.crop((0,round(y),q.width,round(y+hh))).resize((960,480),Image.LANCZOS).save(O+name+'.webp',quality=84,method=6)
J=[('valley12-0',1,1,0,.25,'a0.0'),('cafe16',1,1,0,.35,'a0.1'),('lake16',1,1,0,.45,'a0.2'),('woods16',1,1,0,.75,'a0.3'),('rooms13',2,2,0,.3,'a0.4'),
('island17',1,1,0,.42,'a1.0'),('fields13',2,2,1,.5,'a1.1'),('more13',2,2,1,.5,'a1.2'),('fields13',2,2,3,.6,'a1.3'),
('lesson33-4',4,4,1,.4,'a1.4',8),('lesson33-4',4,4,0,.2,'a1.5',8),('lesson33-4',4,4,11,.72,'a1.6',8),('lesson33-4',4,4,15,.78,'a1.7',8),
('ages16',2,2,0,.3,'a2.0',6),('atlas17',2,2,0,.35,'a2.1',6),('ages16',2,2,1,.35,'a3.0',6),('atlas17',2,2,1,.6,'a3.1',6),('ages16',2,2,2,.35,'a4.0',6),('atlas17',2,2,2,.5,'a4.1',6),
('atlas18',3,3,0,.4,'a4.2',6),('atlas18',3,3,1,.4,'a4.3',6),('ages16',2,2,3,.35,'a5.0',6),('atlas17',2,2,3,.6,'a5.1',6)]
import sys
for j in J:
    if os.path.exists(P+j[0]+'.png'):
        try:cut(*j)
        except Exception as e:print(j,e)
    else:print('아직',j[0])
fs=sorted(f for f in os.listdir(O) if f[0]=='a');W=Image.new('RGB',(6*324,-(-len(fs)//6)*164),'white')
for i,f in enumerate(fs):W.paste(Image.open(O+f).resize((320,160)),(i%6*324,i//6*164))
W.save('/tmp/r1.png');print(fs)
