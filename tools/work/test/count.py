from playwright.sync_api import sync_playwright
src=open('/home/claude/mongletalk/app8.js').read().replace('function backupData(','setTimeout(()=>{window.__x={t:(g,s)=>kor46?.steps?.(g,s),n:(g,s)=>span(g,s),plan:(g,s)=>plan22(g,s).length,k:(g,s)=>kor46?.tally(g,s)}});function backupData(',1)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(service_workers='block').new_page()
    pg.route('**/app8.js*',lambda r:r.fulfill(content_type='text/javascript',body=src));pg.goto('http://localhost:8765/');pg.wait_for_function('window.ready81');pg.wait_for_timeout(300)
    for s,n in enumerate('국어 영어 수학 과학 논술 사회'.split()):
        print(n,pg.evaluate("s=>Array.from({length:12},(_,g)=>[__x.k(g,s)?.[1]??null,__x.t(g,s)?.[1]??null,s===5?null:__x.plan(g,s)])",s))
    print(pg.evaluate("[Object.keys(window.MATH54).length,Object.values(window.MATH54).reduce((n,x)=>n+x.length,0)]"))
