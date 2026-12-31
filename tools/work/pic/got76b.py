# 3차 그림: 학습자 얼굴 24, 논술 장면 48(scene61/w0~w47), 앱 얼굴
import os,sys
import numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from got74 import cut,square,R
from scipy import ndimage as nd
S=sys.argv[1]+'/';O=R+'pic75/'
im=Image.open(S+'캐릭터_03_학습자얼굴.png').convert('RGB');a=np.array(im);H,W=a.shape[:2]
m=a.min(2)<232;lab,n=nd.label(nd.binary_dilation(m,iterations=1));bx=[(k,s) for k,s in enumerate(nd.find_objects(lab),1) if (lab[s]==k).sum()>4000]
print('얼굴 조각',len(bx),[(s[1].start,s[0].start,s[1].stop-s[1].start,s[0].stop-s[0].start) for _,s in bx])
bx.sort(key=lambda t:(min(3,(t[1][0].start+t[1][0].stop)//2//256),t[1][1].start))
for i,(k,q) in enumerate(bx):
    b=a[q].copy();b[nd.binary_fill_holes(nd.binary_dilation(lab[q]==k,iterations=2))==0]=255;b=np.pad(b,((3,3),(3,3),(0,0)),constant_values=255);g=cut(Image.fromarray(b),0,2);n=max(g.size);z=Image.new('RGBA',(n,n));z.paste(g,((n-g.width)//2,n-g.height));z.resize((132,132),Image.LANCZOS).save(O+'f%d.webp'%i,'WEBP',quality=88,alpha_quality=92,method=6)
# 앱 얼굴: 왼쪽은 아이콘, 오른쪽은 단체 그림
im=Image.open(S+'앱_01_아이콘과표지.png').convert('RGB');a=np.array(im);m=a.min(2)<232;lab,n=nd.label(m);s=max(nd.find_objects(lab[:,:600]),key=lambda s:(s[0].stop-s[0].start)*(s[1].stop-s[1].start) if s else 0);print('아이콘',s)
y0,x0,y1,x1=s[0].start,s[1].start,s[0].stop,s[1].stop;t=im.crop((x0,y0,x1,y1));sky=t.getpixel((t.width//2,12));from PIL import ImageDraw
q=np.array(t);w=(q.min(2)>225);l2,_=nd.label(w);e={l2[2,2],l2[2,-3],l2[-3,2],l2[-3,-3]}-{0};k=nd.binary_dilation(np.isin(l2,list(e)),iterations=3);q[k]=sky;t=Image.fromarray(q);N=max(t.size);z=Image.new('RGB',(N,N),sky);z.paste(t,((N-t.width)//2,(N-t.height)//2))
for n in (180,192,512):z.resize((n,n),Image.LANCZOS).save(R+'icon-%d.png'%n,optimize=True)
g=cut(im.crop((x1+8,0,1536,1024)),0,2);g.save(O+'team.webp','WEBP',quality=88,alpha_quality=92,method=6);print('단체',g.size)
c=0
for f in range(1,9):
    im=Image.open(S+'논술_0%d.png'%f).convert('RGB');a=np.array(im);w=a.min(2)>247
    def gap(p,lo,hi):
        z=np.where(p[lo:hi]>.8)[0]+lo;return (z.min(),z.max()) if len(z) else ((lo+hi)//2-4,(lo+hi)//2+4)
    cx=gap(w.mean(0),720,816);r1=gap(w.mean(1),300,380);r2=gap(w.mean(1),640,730);print(f,cx,r1,r2)
    X=[(0,cx[0]),(cx[1]+1,1536)];Y=[(0,r1[0]),(r1[1]+1,r2[0]),(r2[1]+1,1024)]
    for y0,y1 in Y:
        for x0,x1 in X:
            z=w[y0:y1,x0:x1];rr=np.where(z.mean(1)<.8)[0];cc=np.where(z.mean(0)<.8)[0];b=(x0+cc.min()+7,y0+rr.min()+7,x0+cc.max()-6,y0+rr.max()-6);g=im.crop(b);P,Q=g.size
            if P>2*Q:d=(P-2*Q)//2;g=g.crop((d,0,d+2*Q,Q))
            else:d=(Q-P//2)//2;g=g.crop((0,d,P,d+P//2))
            g.resize((960,480),Image.LANCZOS).save(R+'scene61/w%d.webp'%c,'WEBP',quality=84,method=6);c+=1
print('장면',c)
