# 논술 새 단원 48개의 장면. 만드는 법은 got78.py 와 같다. python3 got81.py 저장|보기
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got78
from got78 import toon,story,Image,ImageDraw
T='''
404.2 alley g2 b1 : world-map national-park
404.3 hanok b4 tw : cooked-rice memo
405.2 rest g1 b2 : green-salad cut-of-meat
405.3 lib g4 b3 : open-book bird
406.2 yard b2 g1 : basketball newspaper
406.3 class g2 tw : microphone zzz
407.2 class b2 g4 : bar-chart red-question-mark
407.3 hall b8 g2 : placard person-walking
408.2 lib g4 b2 : books speech-balloon
408.3 room b5 : mobile-phone memo
409.2 bus g3 fa : automobile bus-stop
409.3 mart g2 gm : umbrella growing-heart
410.2 park b4 g1 : camera bus
410.3 lib g4 b3 : newspaper magnifying-glass-tilted-left
411.2 hallR g1 b1 : loudspeaker handshake
411.3 room g5 : birthday-cake musical-note
412.2 class f2 tm : magnifying-glass-tilted-right dashing-away
412.3 hallR m3 f2 : movie-camera star
413.2 class f3 m2 : red-question-mark light-bulb
413.3 lib m4 f3 : newspaper bus
414.2 lab f2 m4 : seedling musical-note
414.3 rest m3 gp : mobile-phone pencil
415.2 palace f4 o4 : balance-scale scroll
415.3 lib m5 : books red-question-mark
416.2 lab m2 f3 : hot-beverage bar-chart
416.3 yard m3 f9 : balance-scale handshake
417.2 rest f8 m2 : cooked-rice speech-balloon
417.3 market f4 o6 : scroll eyes
418.2 class m2 tm : bar-chart house
418.3 living f8 : mobile-phone magnet
419.2 class f2 m3 : ballot-box-with-ballot balance-scale
419.3 campus m3 f2 : laptop hammer-and-wrench
420.2 cafe m3 f2 : money-bag books
420.3 class f3 m4 : page-facing-up balance-scale
421.2 park f2 m3 : deciduous-tree money-bag
421.3 lib f4 m2 : blossom open-book
422.2 lab f6 m5 : droplet test-tube
422.3 campus m2 tw : speech-balloon stopwatch
423.2 class m5 : stopwatch memo
423.3 room f5 : pencil door
'''
Y={'400.2':('K',[('ra',250),('be',700)],(),[(480,100,['onigiri','e:mouth'],'l')]),
'400.3':('F',[('ca',260),('do',700)],(),[(480,84,['e:honeybee','e:red-question-mark'],'l')]),
'401.2':('R',[('ra',260),('ko',700)],(),[(480,84,['umbrella','e:frog'],'l')]),
'401.3':('B',[('be',250),('ra',500,210),('ca',740)],(),[(420,82,['e:puzzle-piece','e:package'],'l')]),
'402.2':('V',[('fo',260),('ra',700)],(),[(480,84,['e:envelope','e:birthday-cake'],'l')]),
'402.3':('T',[('pa',280),('do',690)],(),[(480,84,['sun','e:spiral-shell'],'l')]),
'403.2':('O',[('be',270),('ko',700)],(),[(480,84,['bus','bento','e:deciduous-tree'],'l')]),
'403.3':('C',[('ti',260),('ca',700)],(),[(480,116,['e:package','e:red-question-mark'],'l')])}
C={}
for l in T.strip().splitlines():
    a,_,o=l.partition(' : ');k,b,*p=a.split();C['w'+k]=(b,p,[x for x in o.split() if os.path.exists(toon.R+'pic74/'+x+'.webp') or print('물건 없음',x)])
Y={'w'+k:v for k,v in Y.items()}
if __name__=='__main__':
    I=[('d'+k,toon.draw(*v)) for k,v in C.items()]+[('y'+k,story.scene(*v)) for k,v in Y.items()]
    if sys.argv[1]=='저장':
        for k,im in I:im.save(toon.R+'scene61/'+k+'.webp',quality=82,method=6)
        p=toon.R+'pic61-data.js';s=open(p).read()
        if 'dw404.2' not in s:s=s.replace('toon:"','toon:"'+' '.join('d'+k for k in C)+' ',1).replace('story:"','story:"'+' '.join('y'+k for k in Y)+' ',1);open(p,'w').write(s)
    w,h=300,150;S=Image.new('RGB',(8*w,-(-len(I)//8)*(h+13)),'white');d=ImageDraw.Draw(S)
    for i,(k,im) in enumerate(I):S.paste(im.resize((w-4,h-2)),(i%8*w,i//8*(h+13)));d.text((i%8*w+3,i//8*(h+13)+h-1),k,fill='black')
    S.save('/tmp/w/new81.png');print(len(I))
