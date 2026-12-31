import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':1440,'height':900},service_workers='block').new_page();pg.on('pageerror',lambda e:print(str(e)[:200]))
    pg.add_init_script("window.print=()=>{}")
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(800)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
    J('me52:g'+sys.argv[1]);J('school20')
    for i,a in enumerate(sys.argv[2:]):
        for y in a.split(','):J(y)
        pg.wait_for_timeout(300);J('print63');pg.wait_for_timeout(500);pg.pdf(path=f'/tmp/p{i}.pdf',prefer_css_page_size=True);pg.evaluate("window.dispatchEvent(new Event('afterprint'))")
