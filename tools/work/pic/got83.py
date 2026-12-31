# 사용자가 만들어 준 6차 그림 2장: 과학 스티커 20개를 pic74/ 에, 과학 사진 6장을 scene61/f3.0~5 에 넣는다. python3 got83.py 원본폴더
import os,sys
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got76
R=os.path.dirname(got76.O.rstrip('/'))+'/' if got76.O.rstrip('/').endswith('pic75') else got76.O+'../'
got76.S=sys.argv[1]+'/';got76.O=R+'pic74/'
got76.grid('과학_01_스티커',5,4,'dna atom salt volcano battery brain syringe wolf cyclone thermometer lightning wind-turbine solar-panel pinwheel earthworm hand-cart coil plant-cell water-molecule cat-in-box',sq=240,dil=int(sys.argv[2]) if len(sys.argv)>2 else 3)
# 5차 낱말 그림 가운데 과학 장면에 함께 쓰는 것
for a,b in {'wd3':'kite','wd10':'cicada','wd11':'ship','wd13':'lemon'}.items():
    i=Image.open(R+'pic75/'+a+'.webp').convert('RGBA');i.thumbnail((232,232),Image.LANCZOS);z=Image.new('RGBA',(240,240));z.paste(i,((240-i.width)//2,(240-i.height)//2));z.save(R+'pic74/'+b+'.webp','WEBP',quality=90,method=6)
im=Image.open(got76.S+'과학_02_사진.png').convert('RGB');w,h=im.width/2,im.height/3
for n,(c,r,x) in enumerate([(0,0,.3),(1,0,.75),(0,1,.5),(1,1,.5),(0,2,.35),(1,2,.6)]):
    H=h-4;W=2*H;l=c*w+2+(w-4-W)*x;im.crop((round(l),round(r*h+2),round(l+W),round(r*h+2+H))).resize((960,480),Image.LANCZOS).save(R+'scene61/f3.%d.webp'%n,'WEBP',quality=84,method=6)
