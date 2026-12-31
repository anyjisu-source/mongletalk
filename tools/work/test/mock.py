from playwright.sync_api import sync_playwright
import sys
V={'phone':(390,844),'small':(360,640),'pc':(1440,900)}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for v in sys.argv[1].split(','):
        w,h=V[v];pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(700)
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
        J('me52:g11');J('school20');J('mock21');pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/m_{v}_0.png')
        for k in (0,1,2,3,10,11,12,13,15):
            J(f'mock21:{k}');pg.wait_for_timeout(60)
            n=pg.locator('.map21 button').count();labs=[]
            for i in range(n):
                labs.append(pg.inner_text('.card20 small').split('·')[1].split()[0])
                J('choice21:'+('0' if i%5 else '1'))
                if pg.evaluate("[...document.querySelectorAll('#app *')].some(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+1&&!e.closest('svg'))"):er.append(f'넘침 {k}-{i}')
                if k==1 and i==12:pg.screenshot(path=f'/tmp/m_{v}_1.png')
                if i<n-1:J(f'move21:{i+1}')
            t=pg.inner_text('.mast20 b')
            J('submit21');pg.wait_for_timeout(50)
            c=pg.evaluate("[...document.querySelectorAll('dialog[open] [data-a]')].map(b=>b.dataset.a)")
            for x in c:
                if 'finish' in x or 'submit' in x:J(x)
            pg.wait_for_timeout(50);print(k,n,t,sorted(set(labs)),pg.inner_text('.card20 h1') if pg.locator('.card20 h1').count() else pg.inner_text('#app')[:80])
            if k==1:pg.screenshot(path=f'/tmp/m_{v}_2.png')
            J('redo21');pg.wait_for_timeout(40);J('quit21');
            for x in pg.evaluate("[...document.querySelectorAll('dialog[open] [data-a]')].map(b=>b.dataset.a)"):
                if x!='dismiss':J(x)
            J('school20')
        print(set(er))
