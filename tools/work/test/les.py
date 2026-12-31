import sys
from playwright.sync_api import sync_playwright
from PIL import Image
V={'phone':(390,844),'tabP':(820,1180),'tabL':(1180,820),'pc':(1440,900)}
v=sys.argv[1];jobs=sys.argv[2:]   # "g4:school20,subject20:0,open46:8.0-1@0,2,4"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);w,h=V[v];fs=[]
    for n,j in enumerate(jobs):
        pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]))
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(700)
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
        j,_,pages=j.partition('@');who,_,acts=j.partition(':');J('me52:'+who.strip('!'))
        for a in acts.split(','):J(a)
        pg.wait_for_timeout(500)
        i=0;(J('begin46') if '!' not in who else None)
        for k in [int(x) for x in (pages or '0').split(',')]:
            while i<k:J('next46:');i+=1;pg.wait_for_timeout(120)
            pg.evaluate("document.querySelectorAll('.wait46').forEach(x=>x.classList.remove('wait46'));document.querySelectorAll('.sleep46').forEach(x=>x.classList.remove('sleep46'))");pg.wait_for_timeout(300)
            f=f'/tmp/v_{n}_{k}.png';pg.screenshot(path=f);fs.append(f)
        pg.context.close()
H={'phone':760,'tabP':640,'tabL':460,'pc':460}[v];I=[Image.open(f).convert('RGB') for f in fs];I=[i.resize((int(i.width*H/i.height),H)) for i in I]
n={'phone':6,'tabP':4,'tabL':3,'pc':3}[v];cw=I[0].width+6;W=Image.new('RGB',(cw*min(n,len(I)),(H+6)*-(-len(I)//n)),'gray')
for k,i in enumerate(I):W.paste(i,((k%n)*cw,(k//n)*(H+6)))
W.save('/tmp/r1.png');print(W.size)
