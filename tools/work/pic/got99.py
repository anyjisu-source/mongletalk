# 초등 회화 280~297(만화 d, 저학년용 동화 y), 고등 회화 298~315 의 장면 → scene61/d번호.webp · 쓰는 법: python3 got99.py 보기 | 저장
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageDraw
import toon
_o=Image.open;Image.open=lambda f,*a,**k:_o(str(f).replace('/img46/','/pic74/'),*a,**k)
_b=toon.bg;toon.bg=lambda k:_b(k) if k in toon.BG else Image.open(toon.R+'scene61/bg-'+k+'.webp').convert('RGB').resize((960,480),Image.LANCZOS)
T='''
280 yard g2 b1 : person-running clapping-hands
281 field b4 g3 : butterfly snail
282 class g1 b2 : scissors frog
283 living g2 gm : wrapped-gift growing-heart
284 park b1 g2 : bento-box sun
285 field g3 b7 : kite wind-face
286 beach b1 g2 : beach-with-umbrella turtle
287 living g1 b7 : top-hat rabbit-face
288 park g3 b4 : world-map star
289 clinic g2 dr : wd-stomachache bed
290 class g1 b6 : performing-arts crown
291 gym g2 fa : flexed-biceps person-bowing
292 room b3 g1 : wd-robot battery
293 living g3 b4 : thinking-face light-bulb
294 yard g1 b2 : teddy-bear money-bag
295 lib g2 b1 : movie-camera school
296 night g3 b1 : star night-with-stars
297 class b2 g1 : globe-showing-asia-australia seedling
298 night f2 m3 : hot-beverage zzz
299 rail f7 tw : train sleeping-face
300 park f1 m3 : steaming-bowl pizza
301 lib f1 cl : books light-bulb
302 gallery f2 cl : camera mirror
303 room f5 : ticket musical-note laptop
304 yard m7 f1 : basketball adhesive-bandage
305 living f3 b4 : angry-face handshake
306 hall f1 m1 : globe-showing-europe-africa school
307 room f3 : telephone-receiver spiral-calendar
308 campus f2 y1 : classical-building backpack
309 class m2 f3 : speaking-head balance-scale
310 lib m4 f1 : page-facing-up pencil
311 class f2 m1 : chair clipboard
312 kitchen f3 fa : pot-of-food compass
313 lib m3 f1 : laptop thinking-face
314 park f2 m1 : circus-tent party-popper
315 night m3 f2 : alarm-clock growing-heart
'''
import story
Y={'280':('F',[('ra',260),('be',700)],(),[(480,84,['e:person-running','e:clapping-hands'],'l')]),
'281':('F',[('ca',260),('fo',700)],(),[(480,84,['e:butterfly','e:snail'],'l')]),
'282':('C',[('ko',260),('ra',700)],(),[(480,116,['e:scissors','e:frog'],'l')]),
'283':('B',[('ra',230),('be',700)],(),[(480,82,['e:wrapped-gift','e:growing-heart'],'l')]),
'284':('F',[('do',260),('pa',700)],[('bento',480,458,120)],[(480,84,['sun','e:bento-box'],'l')]),
'285':('F',[('fo',260),('do',700)],[('kite',480,300,190,1)],[(640,70,['e:wind-face','e:cloud'],'r')]),
'286':('T',[('ca',260),('ra',700)],(),[(480,84,['e:turtle','e:wastebasket'],'l')]),
'287':('B',[('fo',260),('ko',700)],(),[(480,82,['e:top-hat','rabbit'],'l')]),
'288':('O',[('do',260),('ti',700)],[('box',480,458,120)],[(480,84,['map','star'],'l')]),
'289':('B',[('ca',260),('be',700)],(),[(480,82,['e:bed','e:thermometer'],'l')]),
'290':('C',[('ti',260),('pa',700)],(),[(480,116,['crown','e:performing-arts'],'l')]),
'291':('F',[('ti',260),('be',700)],(),[(480,84,['e:flexed-biceps','e:person-bowing'],'l')]),
'292':('C',[('ko',230),('do',720)],[('e:wd-robot',480,456,200)],[(480,116,['e:battery','e:wrench'],'l')]),
'293':('B',[('ra',260),('fo',700)],(),[(480,82,['e:thinking-face','e:light-bulb'],'l')]),
'294':('F',[('be',260),('ca',700)],[('e:teddy-bear',480,456,140)],[(480,84,['e:teddy-bear','e:money-bag'],'l')]),
'295':('C',[('pa',260),('ra',700)],(),[(480,116,['e:movie-camera','school'],'l')]),
'296':('N',[('ca',260),('do',700)],(),[(480,84,['star','e:night-with-stars'],'l')]),
'297':('F',[('ko',260),('ti',700)],[('tree',480,452,210)],[(700,84,['e:globe-showing-asia-australia','e:seedling'],'r')])}
C={}
for l in T.strip().splitlines():
    a,_,o=l.partition(' : ');k,b,*p=a.split();C[k]=(b,p,[x for x in o.split() if os.path.exists(toon.R+'pic74/'+x+'.webp') or x in toon.TH or print('물건 없음',x)])
if __name__=='__main__':
    I=[('d'+k,toon.draw(*v)) for k,v in C.items()]+[('y'+k,story.scene(*v)) for k,v in Y.items()]
    if sys.argv[1]=='저장':
        for k,im in I:im.save(toon.R+'scene61/'+k+'.webp',quality=82,method=6)
        p=toon.R+'pic61-data.js';s=open(p).read();have=re.search(r'toon:"([^"]*)"',s)[1].split();new=[k for k,_ in I if k[0]=='d' and k not in have];s=s.replace('toon:"','toon:"'+' '.join(new)+(' ' if new else ''),1);have=re.search(r'story:"([^"]*)"',s)[1].split();new=[k for k,_ in I if k[0]=='y' and k not in have];s=s.replace('story:"','story:"'+' '.join(new)+(' ' if new else ''),1);open(p,'w').write(s)
    w,h=480,240;S=Image.new('RGB',(4*w,14*(h+14)),'white');d=ImageDraw.Draw(S)
    for i,(k,im) in enumerate(I):S.paste(im.resize((w-4,h-2)),(i%4*w,i//4*(h+14)));d.text((i%4*w+3,i//4*(h+14)+h-1),k,fill='black')
    S.save('/tmp/w/new99.png');print(len(I))
