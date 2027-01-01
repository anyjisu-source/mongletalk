# 두 번째 방문(저장된 상태)의 첫 화면과, 버튼이 눌리기까지의 시간. 느린 4G
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':390,'height':844});g=c.new_page()
    g.add_init_script("""const T=()=>{if(!window.__t&&document.querySelector('#app header [data-a]'))window.__t=performance.now();if(!window.__r&&window.ready81)window.__r=performance.now();if(!window.__r)setTimeout(T,20)};T()""")
    def go(n):
        g.goto('http://localhost:8790/',wait_until='commit');g.wait_for_function('window.__r',timeout=120000);print(n,g.evaluate("({첫화면:Math.round(__t),버튼:Math.round(__r),받은KB:Math.round(performance.getEntriesByType('resource').reduce((a,x)=>a+x.transferSize,0)/1024)})"))
    cd=c.new_cdp_session(g);cd.send('Network.enable');cd.send('Network.emulateNetworkConditions',{'offline':False,'latency':150,'downloadThroughput':200000,'uploadThroughput':90000});cd.send('Emulation.setCPUThrottlingRate',{'rate':4})
    go('첫 방문');g.evaluate("navigator.serviceWorker.register('./sw8.js').then(()=>navigator.serviceWorker.ready)");g.wait_for_timeout(25000);go('두 번째');go('세 번째')
