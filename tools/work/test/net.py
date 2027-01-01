import sys
from playwright.sync_api import sync_playwright
port=sys.argv[1] if len(sys.argv)>1 else '8790'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for name,mb,lat in (('느린 4G',1.6,150),('보통 4G',9,60)):
        c=b.new_context(viewport={'width':390,'height':844},service_workers='block');pg=c.new_page()
        cd=c.new_cdp_session(pg);cd.send('Network.enable');cd.send('Network.emulateNetworkConditions',{'offline':False,'latency':lat,'downloadThroughput':mb*125000,'uploadThroughput':750000/8});cd.send('Emulation.setCPUThrottlingRate',{'rate':4})
        pg.add_init_script("""const T=()=>{const a=document.querySelector('#app,main,#root')||document.body;if(!window.__t&&document.querySelector('[data-a]')){window.__t=performance.now()}else if(!window.__t)requestAnimationFrame(T)};T()""")
        pg.goto(f'http://localhost:{port}/',wait_until='commit')
        pg.wait_for_function('window.__t',timeout=90000);pg.wait_for_load_state('load',timeout=120000)
        print(name,pg.evaluate("""()=>{const r=performance.getEntriesByType('resource');const k=x=>Math.round(r.filter(y=>x.test(y.name)).reduce((t,y)=>t+y.encodedBodySize,0)/1024);return {첫화면ms:Math.round(window.__t),칠ms:performance.getEntriesByType('paint').map(x=>Math.round(x.startTime)),다받음ms:Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd),js:k(/\\.js/),css:k(/\\.css/),그림:k(/webp|png|svg/),글꼴:k(/woff/)}}"""))
