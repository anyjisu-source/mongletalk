import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    v=sys.argv[1];w,h={'phone':(390,844),'pc':(1440,900)}[v]
    pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.add_init_script("localStorage['mongle-dark-41']='dark'")
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(900)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
    S=lambda n:(pg.wait_for_timeout(500),pg.screenshot(path=f'/tmp/d_{v}_{n}.png'))
    S('home');J('school20');S('school')
    J('me52:g3');J('subject20:3');S('sci')
    J('open57:3') if 0 else None
    pg.evaluate("[...document.querySelectorAll('[data-a]')].find(b=>/^(start57|open46|go46|unit46|lesson46)/.test(b.dataset.a))?.click()");S('lesson')
    J('close46');J('dismiss')
    J('me52:a1');J('lang59');S('lang');J('talk');S('talk');J('topic:15');S('turn');J('home')
    J('go54:3-0-0-0');S('math');J('close54');J('learn47:0');S('l47');J('dismiss');J('settings');S('set');J('dismiss');J('parent21');S('rep')
    print(set(er))
