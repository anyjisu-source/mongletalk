# 사용자가 만화풍으로 바꿔 준 그림판(그림판 13장, 과학 9장, 선생님 3장)을 잘라 pic74/ 와 scene61/t*.webp 로 만든다
import json,os,glob,sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'))+'/';S=sys.argv[1]+'/';A=R+'tools/work/pic/ask/'
os.makedirs(R+'pic74',exist_ok=True)
def cut(im,line=0,pad=10):
    """흰 바탕을 바깥에서부터 지우고, 흰 스티커 테두리를 두른다"""
    a=np.array(im.convert('RGB')).astype(float);mn=a.min(2);sat=a.max(2)-mn
    bg=(mn>236)&(sat<14);lab,n=nd.label(bg);e=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]);e.discard(0);out=np.isin(lab,list(e))
    solid=~out;l2,n2=nd.label(nd.binary_dilation(solid,iterations=3));sz=nd.sum(solid,l2,range(1,n2+1))
    for k,v in enumerate(sz,1):
        if v<30:solid&=~(l2==k)
    out=~solid
    ys,xs=np.where(solid)
    if not len(ys):return None
    # 가장자리: 흰색이 섞인 만큼 투명하게
    near=nd.binary_dilation(out,iterations=2)&solid;dark=nd.minimum_filter(mn,5)
    al=solid.astype(float);t=np.clip((255-mn)/np.maximum(255-dark,1),0,1);al[near]=t[near]
    c=a.copy();m=near&(al>.05)
    for k in range(3):c[...,k][m]=np.clip((a[...,k][m]-255*(1-al[m]))/al[m],0,255)
    p=line+pad;y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    c=np.pad(c[y0:y1,x0:x1],((p,p),(p,p),(0,0)),constant_values=255);al=np.pad(al[y0:y1,x0:x1],p)
    if line:
        d=nd.distance_transform_edt(nd.binary_fill_holes(al>.5)==0);w=np.clip(line+.5-d,0,1);o=w+al*(1-w)*0
        al2=np.maximum(al,w);c=c*al[...,None]+255*(1-al[...,None]);al=al2
    return Image.fromarray(np.dstack([c.clip(0,255),al*255]).astype(np.uint8),'RGBA')
def square(i,n):
    s=max(i.size);o=Image.new('RGBA',(s,s),(255,255,255,0));o.paste(i,((s-i.width)//2,(s-i.height)//2));return o.resize((n,n),Image.LANCZOS)
if __name__=='__main__':
    F=json.load(open(A+'order.json'));miss=[]
    keep={'input-latin-letters.webp','input-numbers.webp'}
    for k,f in enumerate(F):
        im=Image.open(S+'그림판_%02d.png'%(k//24+1));x,y=(k%24%6)*256,(k%24//6)*256;g=cut(im.crop((x+2,y+2,x+254,y+254)),6,2)
        if g is None:miss.append(f);continue
        if f in keep:
            o=Image.open(R+'pic73/'+f).convert('RGBA');bgd=Image.new('RGBA',o.size,'white');bgd.alpha_composite(o);g=cut(bgd,6,2)
        square(g,240).save(R+'pic74/'+f,'WEBP',quality=88,alpha_quality=90,method=6)
    print('이모티콘',len(F)-len(miss),'빠짐',miss)
    N=json.load(open(A+'sci.json'));names=[]
    for k,n in enumerate(N):
        im=Image.open(S+'과학그림판_%02d.png'%(k//6+1)).convert('RGB');x,y=(k%6%2)*768,(k%6//2)*341;a=np.array(im.crop((x,y,x+768,min(1024,y+341)))).min(2)
        r=np.where((a<246).mean(1)>.55)[0];c=np.where((a<246).mean(0)>.55)[0]
        b=(x+c.min()+3,y+r.min()+3,x+c.max()-2,y+r.max()-2);g=im.crop(b);w,h=g.size
        if w>2*h:d=(w-2*h)//2;g=g.crop((d,0,d+2*h,h))
        else:d=(h-w//2)//2;g=g.crop((0,d,w,d+w//2))
        g.resize((960,480),Image.LANCZOS).save(R+'scene61/t'+n[1:]+'.webp','WEBP',quality=84,method=6);names.append((n,b))
    print('과학',len(names),{(b[2]-b[0],b[3]-b[1]) for _,b in names})
    for t,f in (('a','선생님_01_부엉이'),('b','선생님_02_여자'),('c','선생님_03_남자')):
        im=Image.open(S+f+'.png').convert('RGB');a=np.array(im).min(2)<240;lab,n=nd.label(nd.binary_dilation(a,iterations=4));bx=nd.find_objects(lab);sz=nd.sum(a,lab,range(1,n+1));big=sorted([k for k in range(n) if sz[k]>4000],key=lambda k:(bx[k][0].start>400,bx[k][1].start));print(f,len(big))
        for j,k in enumerate(big):
            s=bx[k];q=im.crop((s[1].start-2,s[0].start-2,s[1].stop+2,s[0].stop+2));g=cut(q,7,2);h=460;g=g.resize((round(g.width*h/g.height),h),Image.LANCZOS);g.save(R+'pic74/t'+t+str(j)+'.webp','WEBP',quality=88,alpha_quality=92,method=6)
