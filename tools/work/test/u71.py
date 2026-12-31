from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for v,(w,h) in {'phone':(390,844),'tabP':(820,1180),'pc':(1440,900)}.items():
        pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]))
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(900)
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
        J('me52:g4');J('school20');J('subject20:0');pg.wait_for_timeout(200)
        print(v,pg.evaluate("()=>{const r=e=>{const b=document.querySelector(e)?.getBoundingClientRect();return b&&[b.top|0,b.bottom|0]};return {hero:r('.hero71'),week:r('.week71'),met:r('.week71 .metrics27'),row:r('.row71'),units:r('.units71')}}"))
        t=pg.locator('.uh71').nth(3);t.click();pg.wait_for_timeout(200);print(' 열린 단원',pg.evaluate("()=>[...document.querySelectorAll('.u71.on71')].map(x=>x.querySelector('b').textContent)"),t.bounding_box()['y'],pg.evaluate('scrollY'))
        pg.screenshot(path=f'/tmp/u_{v}.png')
        J('all63:k');J('dismiss')
        bad=pg.evaluate("""()=>{const o=[];for(const e of document.querySelectorAll('#app *')){const r=e.getBoundingClientRect();if(r.width&&r.right>innerWidth+1&&!e.closest('svg'))o.push(e.className||e.tagName)}return [document.documentElement.scrollWidth-innerWidth,o.slice(0,5)]}""");print(' 넘침',bad)
