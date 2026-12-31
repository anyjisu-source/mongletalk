# 테마가 보라색이 아닌데 보라색 단추가 남은 화면 찾기
from playwright.sync_api import sync_playwright
P="""()=>{const out=[];for(const e of document.querySelectorAll('#app button,#app .primary,dialog[open] button,dialog[open] section,#app section')){const r=e.getBoundingClientRect();if(r.width<20||r.height<16)continue;const c=getComputedStyle(e).backgroundColor.match(/[\\d.]+/g).map(Number);if((c[3]??1)<.5)continue;const [R,G,B]=c,mx=Math.max(R,G,B),mn=Math.min(R,G,B);if(mx-mn<45)continue;let h=mx===R?((G-B)/(mx-mn))%6:mx===G?(B-R)/(mx-mn)+2:(R-G)/(mx-mn)+4;h=h*60;if(h>240&&h<300)out.push(e.className+'|'+(e.dataset.a||'')+'|'+e.textContent.trim().slice(0,12))}return [...new Set(out)].slice(0,4)}"""
A="diagnose people alarm levelSheet guide19 coach19 cards17 games10 album9 townPage10 closet8 shop10 talk lobby road book chart open62 open65:g open65:r exam59 exam54:0 exam54:2 exam54:4 unit54:0-0-0 all63 parent21 plan52 month58 wrong59 grade24 level59 language settings voices find63 saved17 dictStart:12 retest open70 islands17 fun10:3 fun10:4 play9:1 sort17 travel25 retention review21 sync21 devices53 paper63:k|0-0 pen69 more18 test19 start19".split()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for k in ('g1','a1'):
        pg=b.new_context(viewport={'width':1300,'height':900},service_workers='block').new_page();pg.goto('http://localhost:8765/');pg.wait_for_timeout(800)
        J=lambda x:pg.evaluate("a=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
        J('me52:'+k)
        for a in A:
            try:
                J(a);pg.wait_for_timeout(220);r=pg.evaluate(P)
                if r:print(k,a,r)
            except Exception as e:print('!',a,str(e)[:60])
