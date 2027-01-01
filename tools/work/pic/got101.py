# 유아 회화 316~327 의 동화 장면 → scene61/y번호.webp · 쓰는 법: python3 got101.py 보기 | 저장
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageDraw,ImageFilter
_o=Image.open;Image.open=lambda f,*a,**k:_o(str(f).replace('/img46/','/pic74/'),*a,**k)
import story
# 밤 방: 배경만 어둡게 하고 가운데는 등불처럼 밝게 둔다
_bg=story.bg
def bg(k,dy=.72):
    if k!='Bn':return _bg(k,dy)
    im=_bg('B',dy);dark=Image.blend(im,Image.new('RGB',im.size,(28,34,92)),.58);m=Image.new('L',im.size,0);ImageDraw.Draw(m).ellipse((250,60,760,520),fill=150);return Image.composite(im,dark,m.filter(ImageFilter.GaussianBlur(90)))
story.bg=bg
# 그네: 나무 기둥, 줄, 앉는 판(사용자 그림에 없어 직접 그린다)
def swing():
    z=4;im=Image.new('RGBA',(300*z,330*z),(0,0,0,0));d=ImageDraw.Draw(im);B=(96,56,30,255);W=(205,146,88,255);Y=(247,203,92,255)
    def bar(p,q,w,c):
        d.line([tuple(v*z for v in p),tuple(v*z for v in q)],fill=B,width=(w+7)*z);d.line([tuple(v*z for v in p),tuple(v*z for v in q)],fill=c,width=w*z)
        for x,y in(p,q):
            r=(w+7)*z/2;d.ellipse((x*z-r,y*z-r,x*z+r,y*z+r),fill=B);r=w*z/2;d.ellipse((x*z-r,y*z-r,x*z+r,y*z+r),fill=c)
    for a,b in(((40,22),(14,312)),((40,22),(70,312)),((260,22),(230,312)),((260,22),(286,312))):bar(a,b,10,W)
    bar((28,24),(272,24),13,W)
    for x in(108,192):bar((x,30),(x,232),4,Y)
    d.rounded_rectangle((88*z,226*z,212*z,250*z),radius=8*z,fill=B);d.rounded_rectangle((92*z,230*z,208*z,246*z),radius=6*z,fill=(232,104,96,255))
    return im.resize((600,660),Image.LANCZOS)
story.memo['swing']=swing()
Y={'316':('B',[('ra',250),('be',710)],(),[(480,82,['e:toothbrush','e:bubbles'],'l')]),
'317':('V',[('do',250),('be',710,330)],[('shoes',480,456,95)],[(480,80,['e:running-shoe','e:socks'],'l')]),
'318':('C',[('pa',330,240),('be',600,330)],(),[(700,104,['e:backpack','e:growing-heart'],'r')]),
'319':('F',[('ca',250),('fo',710)],[('e:bubbles',480,250,150,1),('e:bubbles',600,350,90,1),('e:bubbles',380,380,80,1)],()),
'320':('B',[('ko',370,240),('be',600,330)],(),[(480,62,['e:growing-heart'],'l')]),
'321':('F',[('ra',330,215,False,392),('ti',720)],[('swing',330,451,420)],[(690,74,['e:cloud','star'],'r')]),
'322':('F',[('do',230),('pa',740)],[('e:automobile',485,456,190)],[(480,84,['e:sunflower','sun'],'l')]),
'323':('B',[('ko',260),('be',700,330)],(),[(460,80,['e:coat','e:clapping-hands'],'l')]),
'324':('I',[('ca',230),('ko',730)],[('e:snowman-without-snow',480,455,250)],[(700,80,['e:carrot','e:scarf'],'r')]),
'325':('F',[('ra',230),('fo',740)],[('e:chicken',430,455,120),('e:duck',545,456,105)],[(480,84,['e:cow','e:horse-face'],'l')]),
'326':('Bn',[('do',370,240),('be',610,330)],[('e:teddy-bear',210,452,110)],[(480,64,['e:night-with-stars','e:wind-face'],'l')]),
'327':('Bn',[('fo',250),('ra',710)],(),[(480,82,['e:light-bulb','e:rabbit-face','e:bird'],'l')])}
I=[('y'+k,story.scene(*v)) for k,v in Y.items()]
if sys.argv[1]=='저장':
    for k,im in I:im.save(story.R+'scene61/'+k+'.webp',quality=82,method=6)
    p=story.R+'pic61-data.js';s=open(p).read();have=re.search(r'story:"([^"]*)"',s)[1].split();new=[k for k,_ in I if k not in have];s=s.replace('story:"','story:"'+' '.join(new)+(' ' if new else ''),1);open(p,'w').write(s)
w,h=480,240;S=Image.new('RGB',(4*w,3*(h+14)),'white');d=ImageDraw.Draw(S)
for i,(k,im) in enumerate(I):S.paste(im.resize((w-4,h-2)),(i%4*w,i//4*(h+14)));d.text((i%4*w+3,i//4*(h+14)+h-1),k,fill='black')
S.save('/tmp/w/new101.png');print(len(I))
