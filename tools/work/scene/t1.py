import sys;sys.path.insert(0,'/tmp/sc')
from places import *
import time
def cafe():
    setup();room('#f7e3cc','#c99566');board(0,1.35,2.5,.95,'#3b4a45',[(-.75,.78,.6,'#ffd98a'),(-.72,.55,.7,'#fff'),(-.72,.36,.6,'#fff'),(.55,.78,.6,'#ffd98a'),(.55,.55,.7,'#fff'),(.55,.36,.62,'#fff')])
    shelf(-2.6,1.55,1.5,['potted-plant','teacup-without-handle','honey-pot']);shelf(2.6,1.55,1.5,['teacup-without-handle','cookie','potted-plant'])
    lamp(-1.7);lamp(1.7);person(.55,.95,0,-.1,sex='f',style='bun',top='#ffffff',apron='#2f7a5f',l='table',r='give',face='happy',hair='#5a3522')
    counter(.2,.35,4.4);emo('shortcake',-1.5,.3,.36,.95);emo('bread',-1.0,.32,.3,.95);emo('hot-beverage',.3,.1,.36,.95);emo('credit-card',1.6,.2,.2,.95)
    person(-.75,-.75,0,2.5,top='#e4572e',bottom='#3c4a63',l='down',r='point',style='short');person(1.95,-1.0,0,-2.6,sex='f',style='pony',top='#f2b134',bottom='#4a5a77',l='hold',r='hold',hair='#2b211d')
    plant(-3.7,1.2,1.2);plant(3.9,1.2,1.1)
def rest():
    setup();room('#fbe7d8','#b9835a');window(-2.5);window(2.5);frame(0,1.45,.9,.75,n='steaming-bowl',inn='#ffe9b8');lamp(0,2.3,'#e4572e',y=-.2)
    chair(-1.15,.15,1.2,'#c9683f');chair(1.15,.15,-1.2,'#c9683f')
    person(-1.0,.1,0,.75,sex='f',sit=True,style='long',top='#5aa9a4',l='table',r='table',face='talk',hair='#3a2418');person(1.0,.1,0,-.75,sit=True,top='#f2b134',l='belly',r='table',face='happy')
    table(0,-.25,1.9,.95,.7,cloth='#ffffff');emo('steaming-bowl',-.45,-.4,.42,.72);emo('curry-rice',.42,-.42,.36,.72);emo('chopsticks',-.02,-.55,.3,.72);emo('hot-pepper',.0,-.1,.22,.72)
    person(2.6,.6,0,-.45,top='#ffffff',apron='#2e3a4d',l='hold',r='down',hold=('clipboard','l'),bottom='#2e3a4d');plant(-3.6,1.1,1.2)
for n,f in (('cafe',cafe),('rest',rest)):
    if len(sys.argv)>1 and n not in sys.argv[1:]:continue
    clear();t=time.time();f();shot('/tmp/sc/'+n+'.png');print(n,round(time.time()-t,1),'초',flush=True)
