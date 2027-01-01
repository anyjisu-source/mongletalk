from playwright.sync_api import sync_playwright
src=open('/home/claude/mongletalk/app8.js').read().replace('function backupData(','setTimeout(()=>{window.__x={plan:(g,s)=>plan22(g,s).map(c=>[c.t,c.name,c.L?.map(x=>x[0]).join("/")]),k:kor46}});function backupData(',1)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(service_workers='block').new_page()
    pg.route('**/app8.js*',lambda r:r.fulfill(content_type='text/javascript',body=src));pg.goto('http://localhost:8765/');pg.wait_for_function('window.ready81');pg.wait_for_timeout(300)
    for g in (8,11):
        for s in (0,1,2,3,5):
            print(g,s,pg.evaluate("([g,s])=>__x.plan(g,s).map(x=>(x[0]+1)+'학기 '+x[1]).join(' | ')",[g,s]))
