from playwright.sync_api import sync_playwright
src=open('tools/work/check-state.py').read();GAP=src[src.index('GAP="""')+7:src.index('"""\nSEEN')].replace('\\\\','\\')
SEEN={};N=0;KEY=set()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for vw,vh in ((1104,993),(390,844)):
        pg=b.new_context(viewport={'width':vw,'height':vh},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]));pg.goto('http://localhost:8765/');pg.evaluate("localStorage['mongle-display-41']='82'");pg.reload();pg.wait_for_timeout(1200)
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
        def see(t):
            global N
            N+=1;pg.wait_for_timeout(110)
            for r in pg.evaluate(GAP):SEEN.setdefault(r,[]).append((vw,)+t)
        for g in range(12):
            J('me52:g%d'%g);J('school20')
            for s in range(6):
                for t in (0,1):
                    J('subject20:%d'%s);J('term27:%d'%t);see((g,s,t,'처음'))
                    k=pg.evaluate("[...document.querySelectorAll('[data-a^=\"open46\"]')].map(x=>x.dataset.a)[0]");KEY.add(k)
                    if k:J(k);J('begin46');J('next46');J('next46');J('dismiss')
                    J('school20');see((g,s,t,'하다 만'))
            for q in('home','exam59','wrong59','month58','school20'):J(q);see((g,q))
print('화면',N,'서로 다른 수업',len(KEY))
for k,v in SEEN.items():print(len(v),k,v[0])
