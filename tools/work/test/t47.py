import sys
from playwright.sync_api import sync_playwright
from PIL import Image
v=sys.argv[1];a=sys.argv[2];n=sys.argv[3];V={'phone':(390,844),'tabP':(820,1180),'tabL':(1180,820),'pc':(1440,900)}[v]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':V[0],'height':V[1]},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(800)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
    J('me52:'+a);J('lang59');J('lang52:'+(sys.argv[4] if len(sys.argv)>4 else 'en'));J('learn47:'+n);I=[]
    for k in range(7):
        pg.evaluate("k=>{const b=document.querySelectorAll('#sheet .nav47 button')[k];b?.click()}",k);pg.wait_for_timeout(350);pg.screenshot(path='/tmp/x.png');I.append(Image.open('/tmp/x.png').convert('RGB').copy())
H=430 if V[0]>V[1] else 700;I=[i.resize((int(i.width*H/i.height),H)) for i in I];c=3 if V[0]>V[1] else 7;w=I[0].width+5
W=Image.new('RGB',(w*c,(H+5)*-(-7//c)),'gray')
for k,i in enumerate(I):W.paste(i,((k%c)*w,(k//c)*(H+5)))
W.save('/tmp/r1.png')
