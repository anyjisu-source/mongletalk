from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for w in (320,360,390,430,600,700,768,820,900,1000,1024,1180,1440):
        for act in ('a5','a4j','a5j','g3','a0','g10'):
            pg=b.new_context(viewport={'width':w,'height':900},service_workers='block').new_page()
            pg.goto('http://localhost:8765/');pg.wait_for_timeout(500)
            for x in ('me52:'+act[:2 if act[0]=='a' else 9],'lang59' if act[0]=='a' else 'school20'):
                pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
            if act.endswith('j'):
                pg.evaluate("document.querySelector('[data-a=language]').click()");pg.evaluate("[...document.querySelectorAll('#sheet button')].find(b=>/일본어/.test(b.textContent))?.click()")
            pg.wait_for_timeout(150)
            r=pg.evaluate("""()=>{const o=[];const hs=[...document.querySelectorAll('header button,header .logo,nav button,nav a')].filter(e=>e.offsetWidth&&!e.closest('#app main'));for(const e of hs){const tw=document.createTreeWalker(e,4);let n;while(n=tw.nextNode()){if(!n.data.trim())continue;const g=document.createRange();g.selectNodeContents(n);const t=new Set([...g.getClientRects()].map(q=>Math.round(q.top)));if(t.size>1)o.push(n.data)}if(e.getBoundingClientRect().right>document.documentElement.clientWidth+1)o.push('넘침:'+e.textContent)}return o}""")
            if r:print(w,act,r)
            pg.context.close()
