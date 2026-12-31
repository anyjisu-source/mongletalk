from playwright.sync_api import sync_playwright
from PIL import Image
I=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for v in ((1000,900),(390,844)):
        for k in ('g0','g4','g10'):
            pg=b.new_context(viewport={'width':v[0],'height':v[1]},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]))
            pg.goto('http://localhost:8765/');pg.wait_for_timeout(900);J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
            J('me52:'+k);J('school20');J('subject20:4');pg.wait_for_timeout(200)
            a=pg.evaluate("[...document.querySelectorAll('[data-a^=\"study22\"],[data-a^=\"open46\"]')].map(x=>x.dataset.a)[0]");J(a);pg.wait_for_timeout(500)
            if a.startswith('open46'):J('begin46');pg.wait_for_timeout(300)
            pg.wait_for_timeout(700);print(k,a,'옛 부엉이',pg.evaluate("document.querySelectorAll('.owl33').length"),'새 선생님',pg.evaluate("[...document.querySelectorAll('.tc74')].filter(x=>x.complete&&x.naturalWidth).length"))
            pg.screenshot(path='/tmp/x.png');I.append(Image.open('/tmp/x.png').convert('RGB').copy())
W=Image.new('RGB',(3*620+3*265,565),'gray');x=0
for i in I:
    i=i.resize((int(i.width*560/i.height),560));W.paste(i,(x,0));x+=i.width+4
W.save('/tmp/r1.png')
