# 사용자가 만들어 준 4차 그림 24장(놀이 배경 13, 동물, 토끼 동작과 도깨비, 풍선과 물고기, 놀이 소품, 모으고 꾸미기 6)을 잘라 pic75/ 로 만든다
import os,sys
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got76
from got76 import grid,O
got76.S=sys.argv[1]+'/';S=got76.S
for f,n in {'01_두더지숲':'mole','02_토끼무대':'simon','03_짝꿍교실':'flip','04_빙고바닷가':'bingo','05_심부름가게':'shop','06_낱말기차역':'train','07_풍선하늘':'sky','08_낚시호수':'lake','09_구름카페':'cafe','10_별빛편의점':'store','11_도깨비산':'cave','12_얼음성':'ice','13_이야기숲':'path'}.items():
    Image.open(S+'놀이_'+f+'.png').convert('RGB').save(O+'gm-'+n+'.webp','WEBP',quality=80,method=6)
for f,n in {'02_진열장배경':'shelf','03_정원배경':'yard'}.items():Image.open(S+'꾸미기_'+f+'.png').convert('RGB').save(O+'bg-'+n+'.webp','WEBP',quality=80,method=6)
R=lambda p,n:' '.join(p+str(i) for i in range(n))
grid('놀이_14_동물손님',4,2,R('an',8),.95);grid('놀이_15_동물표정',4,2,R('aj',8),.95,dil=9)
grid('놀이_16_토끼동작과도깨비',4,3,R('rb',8)+' '+R('gb',4),1,dil=6)
grid('놀이_17_풍선과물고기',4,4,R('bl',4)+' '+R('bp',4)+' '+R('fi',4)+' '+R('fu',4),1,dil=4)
grid('놀이_18_놀이소품',6,4,'pr-hole pr-mound pr-sign pr-hammer pr-back pr-face pr-train pr-car pr-tail pr-bag pr-bagfull pr-bob pr-stamp pr-chest pr-chest1 pr-lock pr-open pr-key pr-splash pr-spark pr-heart pr-heart0 pr-say1 pr-say2',.9,dil=6)
im=Image.open(S+'꾸미기_01_표지.png').convert('RGB')
for i in range(6):
    x,y=[(24,22),(530,22),(1036,22)][i%3][0],22 if i<3 else 526
    im.crop((x+6,y+30,x+470,y+30+430)).resize((464,430)).save(O+'kp%d.webp'%i,'WEBP',quality=84,method=6)
grid('꾸미기_04_화분자람1',6,3,' '.join('po%d%d'%(r,c) for r in range(3) for c in range(6)),1,dil=2);grid('꾸미기_05_화분자람2',6,3,' '.join('po%d%d'%(r+3,c) for r in range(3) for c in range(6)),1,dil=2)
grid('꾸미기_06_마을소품',4,3,R('tp',12),.8,dil=4)
