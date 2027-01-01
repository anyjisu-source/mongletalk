# 사용자가 만들어 준 8차 그림 3장(초등 영어 낱말 60개)을 pic74/wd-*.webp 로 자른다. python3 got94.py 원본폴더
# 그림이 칸을 조금씩 넘어가므로 칸으로 자르지 않고, 이어진 조각마다 가장 가까운 칸 가운데로 모은다
import sys
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
O='/home/claude/mongletalk/pic74/wd-'
def save(rgb,al,nm):
    global n
    ring=nd.binary_dilation(al,iterations=7)
    im=Image.merge('RGBA',(*Image.fromarray(rgb).split(),Image.fromarray((ring*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1))))
    im.thumbnail((240,240),Image.LANCZOS);q=Image.new('RGBA',(240,240),(255,255,255,0));q.paste(im,((240-im.width)//2,(240-im.height)//2));q.save(O+nm+'.webp','WEBP',quality=86,method=6)
    t=q.resize((120,120));W.paste(t,(n%10*130+5,n//10*130+5),t);n+=1
T={'낱말_01_물건':'robot flashlight tent doll toy violin blanket eraser glue desk board table living pear elevator stairs flag recycle plastic pond',
'낱말_02_사람':'grandpa sister brother uncle aunt nurse driver clerk classmate meet curly straight tall stomachache rest thirsty worried busy getup full',
'낱말_03_동작과자리':'push open borrow feed catch wear turnoff spill wing corner in on under nextto between long heavier tap bring future'}
W=Image.new('RGB',(10*130,7*130),(20,70,46));n=0
for f,names in T.items():
    a=np.asarray(Image.open(sys.argv[1]+'/'+f+'.png').convert('RGB')).astype(int);H,Wd,_=a.shape
    near=a.min(2)>238                                   # 흰 바탕(가장자리와 이어진 것만 바탕으로 본다)
    lab,c=nd.label(near);edge=set(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]])-{0};bg=np.isin(lab,list(edge));fg=~bg
    lab,c=nd.label(fg,np.ones((3,3)));box=nd.find_objects(lab);size=nd.sum(fg,lab,range(1,c+1));cells={}
    big=[i for i in range(c) if size[i]>2500]
    for i in range(c):
        if size[i]<40:continue
        y=(box[i][0].start+box[i][0].stop)/2;x=(box[i][1].start+box[i][1].stop)/2
        r=min(3,int(y//(H/4)));B=(270,600,880,1170) if f.startswith('낱말_03') and r==3 else [Wd/5*j for j in(1,2,3,4)]   # 셋째 장 맨 아랫줄은 그림 폭이 서로 다르다
        cells.setdefault((r,sum(x>b for b in B)),[]).append(i+1)
    def put(m,nm):
        ys,xs=np.where(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;p=12
        al=np.pad(m[y0:y1,x0:x1],p);rgb=np.pad(a[y0:y1,x0:x1],((p,p),(p,p),(0,0)),constant_values=255).astype(np.uint8);rgb[~al]=255;save(rgb,al,nm)
    for k,nm in enumerate(names.split()):
        c_=cells[(k//5,k%5)]
        if nm=='long':
            c_=sorted((x for x in c_ if size[x-1]>2500),key=lambda x:box[x-1][1].start);y0=box[c_[0]-1][0].start
            for x,t in zip(c_,('long','short')):
                m=lab==x;m[y0:y0+3,int(nd.center_of_mass(m)[1])]=True;put(m,t) # 짧은 연필도 긴 연필과 같은 크기 틀에 놓는다
        else:put(np.isin(lab,c_),nm)
# 모양과 방향은 같은 그림체로 직접 그린다
from PIL import ImageDraw
def shape(nm,pts=None,circle=False,f=(255,200,40)):
    k=4;im=Image.new('L',(300*k,300*k),0);d=ImageDraw.Draw(im);o=Image.new('L',im.size,0);e=ImageDraw.Draw(o)
    if circle:e.ellipse([30*k,30*k,270*k,270*k],fill=255);d.ellipse([42*k,42*k,258*k,258*k],fill=255)
    else:
        q=[(x*k,y*k) for x,y in pts];d.polygon(q,fill=255);e.polygon(q,fill=255);e.line(q+q[:2],fill=255,width=24*k,joint='curve')
        for x,y in q:e.ellipse([x-12*k,y-12*k,x+12*k,y+12*k],fill=255)
    i_=np.asarray(im.resize((300,300),Image.LANCZOS)).astype(float)[...,None]/255;o_=np.asarray(o.resize((300,300),Image.LANCZOS)).astype(float)[...,None]/255
    c=255*(1-o_)+np.array((58,24,16))*o_;c=c*(1-i_)+np.array(f)*i_;save(c.astype(np.uint8),o_[...,0]>.5,nm)
shape('circle',circle=True,f=(255,93,93));shape('square',[(48,48),(252,48),(252,252),(48,252)],f=(64,160,255));shape('triangle',[(150,46),(266,246),(34,246)],f=(84,200,80))
A=[(150,40),(252,150),(190,150),(190,260),(110,260),(110,150),(48,150)]
shape('up',A);shape('down',[(x,300-y) for x,y in A]);shape('left',[(y,x) for x,y in A],f=(84,200,80));shape('right',[(300-y,x) for x,y in A],f=(84,200,80))
q=Image.open(O+'short.webp').convert('RGBA');q.paste((255,255,255,0),(0,0,240,60));q.save(O+'short.webp','WEBP',quality=86,method=6) # 키를 맞추려고 찍어 둔 점을 지운다
W.save('/tmp/w/wd.png');print(n)
