# 사용자가 만들어 준 5차 그림 4장(낱말 카드 20, 마을 소품과 머리 장식 8, 글자 쓰기 칠판, 마을 배경)을 잘라 pic75/ 로 만든다
import os,sys
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got76
from got76 import grid,O
got76.S=sys.argv[1]+'/';S=got76.S
for f,n in {'글자_01_쓰기칠판':'bg-write','꾸미기_08_마을배경':'bg-town'}.items():Image.open(S+f+'.png').convert('RGB').save(O+n+'.webp','WEBP',quality=84,method=6)
grid('낱말_01_그림카드',5,4,' '.join('wd'+str(i) for i in range(20)),.8,dil=8)
grid('꾸미기_07_마을소품2',4,2,' '.join('td%d'%i for i in (0,1,2,6,7,3,4,5)),.6,dil=5)
# 벤치 등받이 아래와 풍선 바구니 줄 사이에 남은 흰 바탕을 비운다
import numpy as np
from scipy import ndimage
for n in ('td1','td6','tp1b'):
    im=Image.open(O+n+'.webp').convert('RGBA');a=np.array(im);w=(a[...,:3].min(2)>=248)&(a[...,3]>200);lab,c=ndimage.label(w);z=ndimage.sum(w,lab,range(1,c+1))
    for i,s in enumerate(z):
        if s>40:m=ndimage.binary_dilation(lab==i+1,iterations=1)&(a[...,:3].min(2)>200);a[m,3]=0;print(n,int(s))
    Image.fromarray(a).save(O+n+'.webp','WEBP',quality=90,method=6)
