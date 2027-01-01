from playwright.sync_api import sync_playwright
import re
CL="a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}"
T="addEventListener('late81',()=>{window.__late=performance.now()});const t=()=>{if(document.querySelector('#app header'))window.__first=performance.now();else requestAnimationFrame(t)};t()"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    # 1 먼저 누르기
    c=b.new_context(viewport={'width':390,'height':844},service_workers='block');pg=c.new_page();pg.on('pageerror',lambda e:print('오류',e));cd=c.new_cdp_session(pg);cd.send('Network.enable');cd.send('Network.emulateNetworkConditions',{'offline':False,'latency':150,'downloadThroughput':200000,'uploadThroughput':90000})
    pg.goto('http://localhost:8790/',wait_until='commit');pg.wait_for_selector('#app header',timeout=60000);pg.wait_for_timeout(300)
    pg.screenshot(path='/tmp/w/l1.png')
    pg.locator('[data-a="school20"]').first.click();pg.wait_for_timeout(900);pg.screenshot(path='/tmp/w/l2.png')
    print('누른 뒤 준비됨?',pg.evaluate("!!window.ready81"));pg.wait_for_function('window.ready81',timeout=60000);pg.wait_for_timeout(900);pg.screenshot(path='/tmp/w/l3.png');c.close()
    # 2 한 파일이 처음에만 실패 / 계속 실패
    for k in (1,99):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block');pg=c.new_page();pg.on('pageerror',lambda e:print('오류',e));N=[0]
        def h(r):
            N[0]+=1
            r.abort() if N[0]<=k else r.continue_()
        pg.route(re.compile('kor46-g1'),h);pg.goto('http://localhost:8790/');pg.wait_for_function('window.ready81',timeout=60000);print('실패',k,'요청',N[0],'자료',pg.evaluate("Object.keys(window.KOR46||{}).filter(x=>/^[01]\\./.test(x)).length"));pg.wait_for_timeout(300);pg.screenshot(path='/tmp/w/l4.png');c.close()
    # 3 두 번째 방문(저장된 파일)
    c=b.new_context(viewport={'width':390,'height':844});pg=c.new_page();pg.add_init_script(T);pg.goto('http://localhost:8790/');pg.wait_for_function('window.ready81')
    pg.evaluate(CL,'me52:g2');pg.wait_for_timeout(500);print('SW',pg.evaluate("navigator.serviceWorker.register('./sw8.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>1)"));pg.wait_for_timeout(2500)
    cd=c.new_cdp_session(pg);cd.send('Emulation.setCPUThrottlingRate',{'rate':4})
    for i in range(3):
        pg.reload(wait_until='commit');pg.wait_for_selector('#app header');pg.screenshot(path='/tmp/w/l5.png');pg.wait_for_function('window.__late');pg.wait_for_timeout(400);pg.screenshot(path='/tmp/w/l6.png')
        print('두 번째 방문: 첫 화면',pg.evaluate("[window.__first,window.__late].map(Math.round)"))
    # 4 인터넷 끊김
    c.set_offline(True);pg.reload();pg.wait_for_function('window.ready81',timeout=20000);print('끊긴 상태',pg.evaluate("!!document.querySelector('#app header')+' '+Object.keys(window.SUBJ57).length"))
