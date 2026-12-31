import sys
from playwright.sync_api import sync_playwright
from PIL import Image
# shot.py 결과 넓이x높이 "me52:g0,school20" "..." : 묶음마다 한 장
out,size,*R=sys.argv[1:];w,h=map(int,size.split('x'));I=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]));pg.on('response',lambda r:r.status==404 and print('404',r.url))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(900)
    for r in R:
        pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
        for x in r.split(','):
            if x[0]=='#':pg.wait_for_timeout(int(x[1:]));continue
            pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x);pg.wait_for_timeout(350)
        pg.wait_for_timeout(1000);pg.screenshot(path='/tmp/x.png');I.append(Image.open('/tmp/x.png').convert('RGB'))
c=2 if w>900 else 5;tw=1000 if w>900 else 400;H=int(tw*h/w);W=Image.new('RGB',(c*(tw+4),(H+4)*-(-len(I)//c)),'gray')
for k,i in enumerate(I):W.paste(i.resize((tw,H)),(k%c*(tw+4),k//c*(H+4)))
W.save(out)
