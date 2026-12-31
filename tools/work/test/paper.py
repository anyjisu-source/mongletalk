from playwright.sync_api import sync_playwright
import json,re,sys
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':1200,'height':900},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1000)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
    R={};N=0
    for g in range(12):
        J(f'me52:g{g}');pg.wait_for_timeout(150)
        for s in (0,1,2,3,5):
            J('dismiss');J(f'all63:{s}');pg.wait_for_timeout(120)
            K=pg.evaluate("[...document.querySelectorAll('#sheet .p63 [data-a^=\"paper63:\"]')].map(b=>b.dataset.a)")
            for k in K:
                J(k);N+=1
                for c,h in pg.evaluate("[...document.querySelectorAll('#sheet .prev63 .art63')].map(e=>[[...new Set([...e.querySelectorAll('[class]')].map(x=>(x.getAttribute('class')||'').split(' ')[0]))].join(' '),e.outerHTML.length])"):
                    for x in c.split():
                        R.setdefault(x,[0,k,g,s]);R[x][0]+=1
    print(N,'학습지')
    for x,v in sorted(R.items(),key=lambda t:-t[1][0]):print(x,v)
