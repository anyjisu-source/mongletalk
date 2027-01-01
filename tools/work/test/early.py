# 자료가 다 오기 전에 누르면 기다렸다가 열리는지, 일부를 못 받으면 안내하는지 (8790 압축 서버)
from playwright.sync_api import sync_playwright
CL="a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for act,fail in (('learn47:250',''),('learn47:250','talk83-data'),('school20',''),('open62:en',''),('open62:en','voca62'),('kanji70',''),('open65:g',''),('find63',''),('school20','korean46'),('school20','app8-data'),('exam59','bank54'),('school20','app8-late')):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block');g=c.new_page();E=[];g.on('pageerror',lambda e:E.append(str(e)[:120]))
        cd=c.new_cdp_session(g);cd.send('Network.enable');cd.send('Network.emulateNetworkConditions',{'offline':False,'latency':100,'downloadThroughput':500000,'uploadThroughput':90000})
        if fail:g.route('**/'+fail+'*.js*',lambda r:r.abort())
        g.goto('http://localhost:8790/',wait_until='commit');g.wait_for_function("document.querySelector('#app header [data-a]')",timeout=60000);g.wait_for_timeout(200);r=g.evaluate('!!window.ready81')
        g.evaluate(CL,act);g.wait_for_function("window.ready81||[...document.querySelectorAll('[role=status] button')].some(x=>x.textContent==='다시 받기')",timeout=90000);g.wait_for_timeout(500)
        print(act,'| 못 받음:',fail or '없음','| 누를 때 준비',r,'|',g.evaluate("((document.querySelector('dialog[open]')||document.querySelector('#app main')||document.querySelector('#app')).innerText||'').replace(/\\s+/g,' ').slice(0,60)"),'| 안내:',g.evaluate("[...document.querySelectorAll('[role=status]')].map(x=>x.textContent).join('/').slice(0,60)"),'| 오류',E);c.close()
