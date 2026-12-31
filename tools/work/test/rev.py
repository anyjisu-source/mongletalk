import sys
from playwright.sync_api import sync_playwright
from PIL import Image
V={'phone':(390,844),'tabP':(820,1180),'tabL':(1180,820),'pc':(1440,900)}
PG={'home':['me52:%G','home'],'kor':['me52:%G','school20','subject20:0'],'math':['me52:%G','school20','subject20:2'],'sci':['me52:%G','school20','subject20:3'],'ess':['me52:%G','school20','subject20:4'],'exam':['me52:%G','school20','exam59'],'wrong':['me52:%G','wrong59'],'month':['me52:%G','month58'],'rep':['me52:%G','parent21'],'lang':['me52:%A','lang59'],'road':['me52:%A','road'],'talk':['me52:%A','talk'],'lobby':['me52:%A','lobby'],'book':['me52:%A','book'],'chart':['me52:%A','chart'],'voca':['me52:%A','open62'],'more':['me52:%A','open65:g'],'games':['me52:%A','games10'],'set':['me52:%A','home','settings']}
v,g,a=sys.argv[1:4];pages=sys.argv[4].split(',') if len(sys.argv)>4 else list(PG);full=len(sys.argv)>5
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);w,h=V[v];pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(800)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
    fs=[]
    for n in pages:
        J('dismiss')
        for x in PG[n]:J(x.replace('%G',g).replace('%A',a))
        pg.evaluate("window.scrollTo(0,0)");pg.wait_for_timeout(450);f=f'/tmp/v_{v}_{g}{a}_{n}.png';pg.screenshot(path=f,full_page=full);fs.append(f)
H=int(sys.argv[6]) if len(sys.argv)>6 else {'phone':620,'tabP':640,'tabL':460,'pc':460}[v]
I=[];
for f in fs:
    i=Image.open(f).convert('RGB');i=i.crop((0,0,i.width,min(i.height,int(i.width*2.6))));I.append(i.resize((int(i.width*H/i.height),H)))
n={'phone':7,'tabP':5,'tabL':3,'pc':3}[v];cw=max(i.width for i in I)+6;W=Image.new('RGB',(cw*min(n,len(I)),(H+6)*-(-len(I)//n)),'gray')
for k,i in enumerate(I):W.paste(i,((k%n)*cw,(k//n)*(H+6)))
W.save('/tmp/r1.png');print(W.size)
