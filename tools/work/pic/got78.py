# 새 단원(영어 48, 국어 24)의 장면을 toon.py(초4~), story.py(초1~3)의 재료로 꾸민다 → scene61/d·y번호.webp
# 쓰는 법: python3 got78.py 저장|보기
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageDraw
import toon,story
_o=Image.open;Image.open=lambda f,*a,**k:_o(str(f).replace('/img46/','/pic74/'),*a,**k)
T='''
e106.2 living b5 : crayon framed-picture telephone-receiver
e106.3 class g2 b2 : gloves red-question-mark
e107.2 kitchen b7 gm : pot-of-food hot-pepper
e107.3 bus g2 b7 : man bus
e108.2 class tw b1 : globe-showing-europe-africa soccer-ball
e108.3 class g3 b2 : test-tube artist-palette abacus
e109.2 rail b3 : coat glasses
e109.3 room b9 mo : face-with-thermometer pill
e110.2 hall g1 b1 : spiral-calendar microphone
e110.3 living g8x : telephone-receiver calendar
e111.2 park b2 g4 : wastebasket light-bulb droplet
e111.3 lab b1 : hammer-and-wrench star
e112.2 park f2 gp : seat dog
e112.3 lib m3 tm : person-swimming raised-hand
e113.2 night m7 : ear beach-with-umbrella
e113.3 field f3 m2 : elephant mosquito
e114.2 yard f1 m2 : running-shoe money-bag
e114.3 kitchen m3 gm : bread hourglass-not-done
e115.2 living m2 gm : ear musical-note
e115.3 hallR f3 tm : mountain person-raising-hand
e116.2 alley m4 : world-map key
e116.3 mart f3 cl : honey-pot red-question-mark
e117.2 night f6 : star magnifying-glass-tilted-left
e117.3 hall f1 m1 : drum balloon
e118.2 room m8 : bell cookie
e118.3 campus f2 tw : building-construction classical-building
e119.2 cafe z2 : books incoming-envelope
e119.3 park f2 m4 : ticket light-bulb blossom
e120.2 class m2 f3 : speech-balloon ear
e120.3 beach m3 f6 : red-question-mark water-wave
e121.2 field tm f3 : amphora sun
e121.3 rail z1 : hourglass-not-done house
e122.2 lab y2 tw : memo light-bulb
e122.3 beach m4 : compass snowflake
e123.2 field f3 tw : fire evergreen-tree
e123.3 market o3 m3 : teacup-without-handle
k12.3 yard m9 f2 : ear growing-heart
k12.4 park m1 gp : bicycle umbrella
k13.3 lib f4 : speaker-high-volume thinking-face
k13.4 class m2 tw : pencil cloud
k14.3 class f7 tm : bar-chart blossom
k14.4 field m2 f4 : rabbit-face turtle
k15.3 class f2 tw : mouth ear microphone
k15.4 rest m2 cl : microphone spiral-notepad
k16.3 field f3 m4 : blossom mountain
k16.4 hall m2 f1 : loudspeaker bar-chart
k17.3 lib m5 : star open-book memo
k17.4 alley m2 f1 : speech-balloon handshake
k18.3 living f3 gm : telephone-receiver speech-balloon
k18.4 hanok o5 m3 : horse-face
k19.3 class tm f3 : ear input-latin-letters
k19.4 bus m6 : chair envelope
k20.3 alley m3 cl : bicycle receipt balance-scale
k20.4 class f2 m3 : raised-hand puzzle-piece
k21.3 market o6 o7 : window hammer-and-wrench
k21.4 lab f2 tm : mobile-phone world-map
k22.3 hallR m3 f3 : framed-picture red-question-mark
k22.4 room f8 : camera newspaper
k23.3 hanok o5 o8 : scroll money-bag
k23.4 class m7 f2 : cooked-rice memo
'''
Y={'e100.2':('B',[('be',250),('be',430,210),('ra',690)],(),[(560,78,['e:framed-picture','e:growing-heart'],'l')]),
'e100.3':('G',[('mo' if 0 else 'ko',270),('ra',690)],(),[(480,80,['apple','e:banana','e:grapes'],'l')]),
'e101.2':('C',[('ca',250),('do',710)],(),[(480,120,['e:window','star','e:clipboard'],'l')]),
'e101.3':('F',[('be',300,330),('ra',650,190)],(),[(490,86,['elephant','e:honeybee'],'l')]),
'e102.2':('B',[('fo',280),('ca',680)],[],[(480,80,['e:t-shirt','e:jeans','hat'],'l')]),
'e102.3':('V',[('do',250),('pa',710)],[('bus',480,452,170)],[(480,84,['train','e:bicycle','van'],'l')]),
'e103.2':('N',[('ra',270),('fo',690)],(),[(480,86,['door','e:bed','e:house'],'l')]),
'e103.3':('K',[('be',260),('do',700)],(),[(480,104,['e:pizza','milk','bread'],'l')]),
'e104.2':('F',[('ko',270),('ra',690)],[('cake',480,452,120)],[(480,84,['e:birthday-cake','e:wrapped-gift'],'l')]),
'e104.3':('C',[('ti',260),('pa',700)],(),[(480,116,['e:pencil','eraser','e:straight-ruler'],'l')]),
'e105.2':('R',[('do',260),('ca',700)],(),[(480,86,['sun','e:cloud-with-rain','e:snowman-without-snow'],'l')]),
'e105.3':('B',[('ra',260),('fo',540,200),('ko',740)],(),[(420,82,['e:framed-picture','e:red-question-mark'],'l')])}
C={}
for l in T.strip().splitlines():
    a,_,o=l.partition(' : ');k,b,*p=a.split();p=['b3' if x=='g8x' else x for x in p];C[k]=(b,p,[x for x in o.split() if os.path.exists(toon.R+'pic74/'+x+'.webp') or print('물건 없음',x)])
if __name__=='__main__':
    I=[('d'+k,toon.draw(*v)) for k,v in C.items()]+[('y'+k,story.scene(*v)) for k,v in Y.items()]
    if sys.argv[1]=='저장':
        for k,im in I:im.save(toon.R+'scene61/'+k+'.webp',quality=82,method=6)
    w,h=300,150;S=Image.new('RGB',(8*w,-(-len(I)//8)*(h+13)),'white');d=ImageDraw.Draw(S)
    for i,(k,im) in enumerate(I):S.paste(im.resize((w-4,h-2)),(i%8*w,i//8*(h+13)));d.text((i%8*w+3,i//8*(h+13)+h-1),k,fill='black')
    S.save('/tmp/w/new78.png');print(len(I))
