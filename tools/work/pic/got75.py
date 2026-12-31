# 사용자가 만들어 준 2차 그림 15장(버튼, 종이틀, 제목띠, 칠판도구, 메뉴, 상, 교실, 장면)을 잘라 pic75/ 와 scene61/n*.webp 로 만든다
import os,sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from got74 import cut,square,R
S=sys.argv[1]+'/';O=R+'pic75/';os.makedirs(O,exist_ok=True)
def parts(f,cols,rows,dil=5,row=None):
    """떨어진 조각을 칸별로 묶어 (칸 번호 → 조각만 남긴 그림)"""
    im=Image.open(S+f+'.png').convert('RGB');a=np.array(im);m=a.min(2)<238;lab,n=nd.label(nd.binary_dilation(m,iterations=dil));cell={}
    H,W=m.shape
    for k,(sy,sx) in enumerate(nd.find_objects(lab),1):
        if (m[sy,sx]&(lab[sy,sx]==k)).sum()<60:continue
        cy,cx=(sy.start+sy.stop)/2,(sx.start+sx.stop)/2;r=min(rows-1,int(cy/(H/rows)));c=cols if isinstance(cols,int) else cols[r];cell.setdefault((r,min(c-1,int(cx/(W/c)))),[]).append(k)
    out=[]
    for key in sorted(cell):
        q=np.isin(lab,cell[key]);ys,xs=np.where(q);y0,y1,x0,x1=max(0,ys.min()-3),ys.max()+4,max(0,xs.min()-3),xs.max()+4
        b=a[y0:y1,x0:x1].copy();b[~q[y0:y1,x0:x1]]=255;b=np.pad(b,((3,3),(3,3),(0,0)),constant_values=255);out.append(Image.fromarray(b))
    return out
def save(g,n,**k):g.save(O+n+'.webp','WEBP',quality=k.get('q',88),alpha_quality=92,method=6);return g.size
B='red green yellow navy teal white cloud ribbon pencil'.split()+['r-'+x for x in 'red green blue yellow purple white'.split()]
for n,i in zip(B,parts('구성_01_버튼',[3,3,3,6],4)):
    g=cut(i,0,0);g=g.resize((round(g.width*.5),round(g.height*.5)),Image.LANCZOS) if n[:2]!='r-' else square(g,120);print('b-'+n,save(g,('b-' if n[:2]!='r-' else '')+n))
for n,i in zip('pin tape note scroll say sign'.split(),parts('구성_02_종이틀',3,2,dil=3)):print('p-'+n,save(cut(i,0,0),'p-'+n))
t=parts('구성_03_제목띠',1,6,dil=3)
for n,i in zip('wood ribbon pencil book board teal'.split(),t):print('h-'+n,save(cut(i,0,0),'h-'+n))
from PIL import ImageOps
i=Image.open(O+'h-board.webp').convert('RGBA');w,h=i.size;r=i.crop((w-400,0,w,h));n=Image.new('RGBA',(800,h));n.paste(ImageOps.mirror(r),(0,0));n.paste(r,(400,0));save(n,'h-board2') # 분필 없는 띠
N={'구성_04_칠판도구':'chalk1 chalk2 chalk3 eraser mag1 mag2 tack tape clip star heart smile arrow ring line bang what star2 desk chair plant clock globe books',
'구성_05_메뉴':'home school talk kor eng math sci essay soc exam wrong month print report cards puzzle game level sound mic gear find ear mark',
'구성_06_상':'gold silver bronze cup crown laurel s1 s2 s3 coin coins pig box1 box2 pop balloon flower cert seed1 seed2 seed3 seed4 seed5 seed6'}
for f,x in N.items():
    q=parts(f,6,4,dil=9);x=x.split();print(f,len(q));pre={'4':'t-','5':'m-','6':'a-'}[f[4]]
    for n,i in zip(x,q):
        g=cut(i,0 if pre!='t-' or n not in('arrow','ring','line','bang','what','star2') else 0,2);save(square(g,176),pre+n)
for k,f in enumerate(('배경_01_저학년교실','배경_02_고학년교실','배경_03_학원교실')):Image.open(S+f+'.png').convert('RGB').save(O+'room'+'abc'[k]+'.webp','WEBP',quality=80,method=6)
c=0
for f in ('장면_01_중학과학','장면_02_중학사회','장면_03_중학사회2','장면_04_고등지리와세계사','장면_05_고등세계사와문화','장면_06_고등윤리'):
    im=Image.open(S+f+'.png').convert('RGB');a=np.array(im);w=(a.min(2)>247)
    # 칸 사이의 흰 줄: 가운데 세로줄, 가로줄 두 개를 찾는다
    def gap(p,lo,hi):
        z=np.where(p[lo:hi]>.8)[0]+lo;return (z.min(),z.max()) if len(z) else ((lo+hi)//2-4,(lo+hi)//2+4)
    cx=gap(w.mean(0),720,816);r1=gap(w.mean(1),300,380);r2=gap(w.mean(1),640,730);print(f,cx,r1,r2)
    X=[(0,cx[0]),(cx[1]+1,1536)];Y=[(0,r1[0]),(r1[1]+1,r2[0]),(r2[1]+1,1024)]
    for y0,y1 in Y:
        for x0,x1 in X:
            z=w[y0:y1,x0:x1];rr=np.where(z.mean(1)<.8)[0];cc=np.where(z.mean(0)<.8)[0];b=(x0+cc.min()+6,y0+rr.min()+6,x0+cc.max()-5,y0+rr.max()-5);g=im.crop(b);W,H=g.size
            if W>2*H:d=(W-2*H)//2;g=g.crop((d,0,d+2*H,H))
            else:d=(H-W//2)//2;g=g.crop((0,d,W,d+W//2))
            g.resize((960,480),Image.LANCZOS).save(R+'scene61/n%d.webp'%c,'WEBP',quality=84,method=6);c+=1
print('장면',c)
