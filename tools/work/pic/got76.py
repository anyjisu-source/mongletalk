# 사용자가 만들어 준 3차 그림 52장(창 틀, 카드, 화면 배경, 교실, 버튼, 아이콘, 상태, 캐릭터, 논술 장면, 앱 얼굴)을 잘라 pic75/ 와 scene61/w*.webp 로 만든다
import os,sys
import numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from got74 import cut,square,R
S=sys.argv[1]+'/';O=R+'pic75/'
def parts(f,cols,rows,dil=5):
    from scipy import ndimage as nd
    im=Image.open(S+f+'.png').convert('RGB');a=np.array(im);m=a.min(2)<232;lab,n=nd.label(nd.binary_dilation(m,iterations=dil));cell={};H,W=m.shape
    for k,(sy,sx) in enumerate(nd.find_objects(lab),1):
        if (m[sy,sx]&(lab[sy,sx]==k)).sum()<60:continue
        cy,cx=(sy.start+sy.stop)/2,(sx.start+sx.stop)/2;r=min(rows-1,int(cy/(H/rows)));c=cols if isinstance(cols,int) else cols[r];cell.setdefault((r,min(c-1,int(cx/(W/c)))),[]).append(k)
    out=[]
    for key in sorted(cell):
        q=np.isin(lab,cell[key]);ys,xs=np.where(q);y0,y1,x0,x1=max(0,ys.min()-3),ys.max()+4,max(0,xs.min()-3),xs.max()+4
        b=a[y0:y1,x0:x1].copy();b[~q[y0:y1,x0:x1]]=255;b=np.pad(b,((3,3),(3,3),(0,0)),constant_values=255);out.append(Image.fromarray(b))
    return out
def save(g,n,q=88):g.save(O+n+'.webp','WEBP',quality=q,alpha_quality=92,method=6);return g.size
def half(g,k=.5):return g.resize((round(g.width*k),round(g.height*k)),Image.LANCZOS)
def grid(f,cols,rows,names,k=None,sq=None,dil=5):
    p=parts(f,cols,rows,dil);names=names.split();print(f,len(p),len(names))
    if len(p)!=len(names):raise SystemExit('조각 수가 다름: '+f)
    for n,i in zip(names,p):
        g=cut(i,0,2 if sq else 0);save(square(g,sq) if sq else half(g,k or 1),n)
if __name__=='__main__':
    # 화면 배경: 가로 15, 세로 6, 과목 교실 6
    for n,f in dict(home='화면_01_홈',sa='화면_02_학원저학년',sb='화면_03_학원고학년',sc='화면_04_학원중고등',exam='화면_05_시험',wrong='화면_06_오답',month='화면_07_수업체크',report='화면_08_리포트',la='화면_09_언어유아',lb='화면_10_언어초등',lc='화면_11_언어중고등',ld='화면_12_언어어른',talk='화면_13_회화',words='화면_14_낱말장',play='화면_15_놀이',
        phome='세로_01_홈',psa='세로_02_학원저학년',psb='세로_03_학원고학년과중고등',pla='세로_04_언어유아와초등',plb='세로_05_언어중고등과어른',proom='세로_06_수업교실').items():
        Image.open(S+f+'.png').convert('RGB').save(O+'bg-'+n+'.webp','WEBP',quality=78,method=6)
    for k,f in enumerate('국어 영어 수학 과학 논술 사회'.split()):Image.open(S+'교실_0%d_%s.png'%([1,2,3,4,6,5][k],f)).convert('RGB').save(O+'room%d.webp'%k,'WEBP',quality=80,method=6)
    # 창 틀
    grid('틀_01_창_저학년',2,1,'w-wood w-star');grid('틀_02_창_고학년',2,1,'w-clip w-ring');grid('틀_03_창_중고등과어른',2,1,'w-navy w-gold')
    grid('틀_04_작은창',3,2,'n-memo n-laurel n-red n-green n-say n-gift',.6,dil=1)
    grid('틀_05_카드',3,3,'k-white k-on k-done k-now k-wait k-end k-sky k-pink k-lilac',.6)
    grid('틀_06_입력부품',3,6,'i-box i-boxon i-boxno i-sel i-selon i-seloff i-swon i-swoff i-slide i-bar0 i-bar1 i-barstar i-tabon i-tab i-row i-ck0 i-ck1 i-rd1',.5)
    grid('틀_07_보기와도장',3,4,'q-white q-on q-off q-yes q-no q-tip st-red st-blue st-green c-brown c-teal c-navy',.6)
    grid('틀_08_달력과표',3,3,'d-day d-today d-did d-cell d-cellon d-rest d-head d-row d-cal',.5,dil=9)
    grid('단추_01_큰버튼상태',3,4,'g-a g-a1 g-a0 g-b g-b1 g-b0 g-c g-c1 g-c0 g-white g-yellow g-sky',.6)
    grid('단추_02_조작아이콘',6,4,'o-prev o-next o-again o-play o-stop o-x o-slow o-fast o-zoom o-save o-del o-undo o-hint o-key o-pen o-ink o-hide o-see o-print o-share o-lock o-open o-bell o-help',sq=144,dil=9)
    grid('단추_03_공부아이콘',6,4,'j-test j-bank j-aim j-drill j-dict j-say j-score j-duo j-train j-pick j-text j-hanja j-road j-step j-cont j-all j-grade j-me j-link j-time j-goal j-run j-bag j-closet',sq=144,dil=4)
    grid('상태_01',3,2,'z-clean z-empty z-none z-load z-net z-sound',.62,dil=11)
    grid('상태_02',3,2,'z-start1 z-mark1 z-again1 z-start2 z-mark2 z-again2',.62,dil=11)
    grid('캐릭터_01_부엉이움직임',4,2,'x-w1 x-w2 x-w3 x-w4 x-wing x-fly x-read x-nap',.7)
    grid('캐릭터_02_선생님더',4,2,'y-f1 y-f2 y-f3 y-f4 y-m1 y-m2 y-m3 y-m4',1,dil=9)
