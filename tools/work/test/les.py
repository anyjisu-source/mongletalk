import sys
from playwright.sync_api import sync_playwright
from PIL import Image
out,size,*R=sys.argv[1:];w,h=map(int,size.split('x'));I=[]
# 학년:open46키:단계  → 그 단계까지 넘긴 화면 / 끝에 x 를 붙이면 틀린 답을 고른 모습
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]));pg.on('response',lambda r:r.status==404 and print('404',r.url))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(900)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
    for r in R:
        g,s,k,n=r.split(',');J('dismiss');J('me52:g'+g);J('go52:'+s);pg.wait_for_timeout(200);J('open46:'+pg.evaluate("n=>[...document.querySelectorAll('#app .units71 [data-a^=\"open46:\"]')][n].dataset.a.slice(7)",int(k)));J('begin46');pg.wait_for_timeout(300)
        wrong=n.endswith('x');n=int(n.rstrip('x'))
        for i in range(n):
            q=pg.query_selector('#sheet .opt46')
            pg.evaluate("()=>{const o=document.querySelector('#sheet .opt46 [data-a=\"pick46:0\"]');if(o&&!o.disabled)o.click()}");pg.wait_for_timeout(60)
            pg.evaluate("()=>{const f=document.querySelector('#sheet footer .primary');f&&f.click()}") if 1 else pg.evaluate("()=>{const f=[...document.querySelectorAll('#sheet footer button,#sheet .cover46~* button,#sheet .intro46 .primary')].filter(b=>/^(next46|start46|go46|enter46)/.test(b.dataset.a||''))[0]||document.querySelector('#sheet footer .primary,#sheet .intro46 .primary');f&&f.click()}");pg.wait_for_timeout(90)
        if wrong:
            for _ in range(12):
                if pg.query_selector('#sheet .opt46'):break
                pg.evaluate("document.querySelector('#sheet footer .primary')?.click()");pg.wait_for_timeout(90)
            pg.evaluate("document.querySelector('#sheet .opt46 [data-a=\"pick46:1\"]')?.click()")
        pg.wait_for_timeout(1100);pg.screenshot(path='/tmp/x.png');I.append(Image.open('/tmp/x.png').convert('RGB'))
c=2 if w>900 else 5;tw=1000 if w>900 else 400;H=int(tw*h/w);W=Image.new('RGB',(c*(tw+4),(H+4)*-(-len(I)//c)),'gray')
for k,i in enumerate(I):W.paste(i.resize((tw,H)),(k%c*(tw+4),k//c*(H+4)))
W.save(out)
