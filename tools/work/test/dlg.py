# 창(dialog)마다 모양을 찍는다
from playwright.sync_api import sync_playwright
from PIL import Image
V="people settings voices level59 language grade24 plan52 find63 diagnose alarm levelSheet exam54:2 unit54:0-0-0 all63 paper63:k|0-0 closet8 shop10 album9 cards17 islands17 pet12 open70 saved17 retest topicBox".split()
import sys
w,h,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];I=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();pg.goto('http://localhost:8765/');pg.wait_for_timeout(900)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
    J('me52:g0');J('me52:a1')
    for v in V:
        pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");J(v);pg.wait_for_timeout(450);pg.screenshot(path='/tmp/x.png');I.append(Image.open('/tmp/x.png').convert('RGB'))
c=6 if w>700 else 9;tw=330 if w>700 else 220;H=int(tw*h/w);W=Image.new('RGB',(c*(tw+4),(H+4)*-(-len(I)//c)),'white')
for k,i in enumerate(I):W.paste(i.resize((tw,H)),(k%c*(tw+4),k//c*(H+4)))
W.save(out)
