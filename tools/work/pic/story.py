# 유아·초등 저학년 그림: 원본 그림(배경, 동물 친구, 물건)을 잘라 장면으로 꾸민다 → scene61/y번호.webp
import sys,re
import numpy as np
from scipy import ndimage
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
P='/tmp/par/';R='/home/claude/mongletalk/';W,H=960,480
def cell(n,c,r,k):
    im=Image.open(P+n+'.png');w,h=im.width//c,im.height//r;return im.crop(((k%c)*w,(k//c)*h,(k%c+1)*w,(k//c+1)*h))
S6='apple ball cat dog egg fish goat hat ink jam kite lion moon nose orange pig queen rabbit sun tree umbrella van drop box splat zebra abc headphone book eraser candy wave picture onigiri shoes star'.split()
T6='melon bug octopus map bird rainbow flower fire ship window peach mountain snow lemon candle croc openbook school mittens rice clock jeans elephant daruma train door bus bottle grapes bento bread piano pudding pen cucumber milk'.split()
D3='lamp bench flowers ribbon sunhat crown balloons appletree sign'.split();Q3='fish1 fish2 fish3 cake smoothie tea juice croissant lock'.split()
F3='ra be ca do pa fo ko ti dr'.split();B3='r0 r1 r2 r3 r4 r5'.split()
BG={'C':('rooms13',0),'K':('rooms13',1),'G':('rooms13',2),'B':('rooms13',3),'F':('fields13',0),'L':('fields13',1),'X':('fields13',2),'T':('fields13',3),'I':('more13',0),'W':('more13',1),'R':('more13',2),'N':('more13',3)}
memo={}
def trim(im):
    b=im.split()[3].point(lambda v:255 if v>30 else 0).getbbox();return im.crop(b) if b else im
def sp(n):
    if n in memo:return memo[n]
    if n.startswith('e:'):im=Image.open(R+'img46/'+n[2:]+'.webp').convert('RGBA');im=im.resize((im.width*2,im.height*2),Image.LANCZOS)
    elif n in F3:im=cell('friends13',3,3,F3.index(n))
    elif n in B3:im=cell('bunny12-0',3,2,B3.index(n))
    elif n in S6:im=cell('sprites15',6,6,S6.index(n))
    elif n in T6:im=cell('toys15',6,6,T6.index(n))
    elif n in D3:im=cell('decor16',3,3,D3.index(n))
    elif n in Q3:im=cell('pieces16',3,3,Q3.index(n))
    else:raise SystemExit('없는 조각 '+n)
    im=im.convert('RGBA')
    if not n.startswith('e:'):                    # 옆 칸에서 넘어온 조각 지우기
        a=np.array(im);lab,c=ndimage.label(a[...,3]>30)
        if c>1:
            z=ndimage.sum(np.ones(lab.shape),lab,range(1,c+1));big=z.max();ob=ndimage.find_objects(lab)
            for i,o in enumerate(ob):
                edge=o[0].start<6 or o[1].start<6 or o[0].stop>lab.shape[0]-6 or o[1].stop>lab.shape[1]-6
                if z[i]<big and (edge and z[i]<big*.2 or z[i]<big*.004):a[lab==i+1,3]=0
        im=Image.fromarray(a)
    memo[n]=trim(im);return memo[n]
def bg(k,dy=.72):
    if k in BG:n,i=BG[k];im=cell(n,2,2,i)
    else:im=Image.open(P+{'V':'valley12-0','O':'woods16','E':'cafe16','S':'lake16'}[k]+'.png')
    im=im.convert('RGB');s=W/im.width;im=im.resize((W,round(im.height*s)),Image.LANCZOS);y=round((im.height-H)*dy);return im.crop((0,y,W,y+H))
def put(cv,im,x,base,h,flip=False,shadow=True):
    w=round(im.width*h/im.height);im=im.resize((w,round(h)),Image.LANCZOS)
    if flip:im=im.transpose(Image.FLIP_LEFT_RIGHT)
    if shadow:
        sh=Image.new('RGBA',cv.size,(0,0,0,0));ImageDraw.Draw(sh).ellipse((x-w*.42,base-h*.045,x+w*.42,base+h*.055),fill=(60,40,20,95));cv.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6)))
    cv.alpha_composite(im,(round(x-w/2),round(base-h)))
def bubble(cv,x,y,items,side):
    n=len(items);w,h=62+84*n,118;m=Image.new('RGBA',(cv.width*2,cv.height*2),(0,0,0,0));d=ImageDraw.Draw(m)
    def shape(g,c):
        d.rounded_rectangle(((x-w/2-g)*2,(y-h/2-g)*2,(x+w/2+g)*2,(y+h/2+g)*2),radius=(44+g)*2,fill=c)
        t=x+(-w*.22 if side=='l' else w*.22);q=-1 if side=='l' else 1
        d.polygon([((t-15-g)*2,(y+h/2-6)*2),((t+15+g)*2,(y+h/2-6)*2),((t+q*24)*2,(y+h/2+26+g*1.6)*2)],fill=c)
    shape(4,(150,104,60,255));shape(0,(255,251,238,255));cv.alpha_composite(m.resize(cv.size,Image.LANCZOS))
    for i,t in enumerate(items):
        im=sp(t);q=min(76/im.width,84/im.height);im=im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS);cx=x+(i-(n-1)/2)*84;cv.alpha_composite(im,(round(cx-im.width/2),round(y-im.height/2)))
def scene(k,chars,objs=(),bub=(),dy=.72):
    cv=bg(k,dy).convert('RGBA')
    L=[('c',*c) for c in chars]+[('o',*o) for o in objs]
    for t in sorted(L,key=lambda t:(t[3] if len(t)>3 and t[0]=='o' else 452)):
        if t[0]=='c':
            n,x=t[1],t[2];h=t[3] if len(t)>3 else 292;fl=t[4] if len(t)>4 else x>W/2;base=t[5] if len(t)>5 else 456
            put(cv,sp(n),x,base,h if n!='r4' else h*.62,fl)
        else:
            n,x,y,h=t[1:5];put(cv,sp(n),x,y,h,shadow=not(len(t)>5 and t[5]))
    for x,y,it,sd in bub:bubble(cv,x,y,it,sd)
    return cv.convert('RGB')
if __name__=='__main__':
    from spec import Y
    keys=[int(x) if x.isdigit() else x for x in sys.argv[1:]] or list(Y);I=[]
    for k in keys:
        im=scene(*Y[k][:1],*Y[k][1:]);im.save(f'/tmp/par/y{k}.png');I.append((k,im))
    c=5;w,h=480,240;S=Image.new('RGB',(c*w,-(-len(I)//c)*(h+16)),'white');d=ImageDraw.Draw(S)
    for i,(k,im) in enumerate(I):S.paste(im.resize((w-6,h-3)),((i%c)*w,(i//c)*(h+16)));d.text(((i%c)*w+3,(i//c)*(h+16)+h-1),str(k),fill='black')
    S.save('/tmp/r1.png');print(S.size)
