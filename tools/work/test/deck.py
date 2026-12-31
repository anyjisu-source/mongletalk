from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':390,'height':844},service_workers='block',accept_downloads=True).new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(700)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
    J('me52:a5');J('topic:29')
    for i in range(4):J('skip');J('bookmark') if pg.locator('[data-a=bookmark]').count() else 0;J('advance')
    J('me52:a5');J('topic:27');J('skip')
    pg.wait_for_timeout(600);s=pg.evaluate("localStorage['mongle.daily.v1']");d=json.loads(s);k=[x for x in ('en','ja')];print({q:list(d[q]['deck']) for q in k},d['en'].get('next'),d['en'].get('done66'),(d['en'].get('round')or{}).get('queue'))
    J('book');pg.wait_for_timeout(200);print(pg.inner_text('#app')[:300].replace('\n',' '))
    open('/tmp/bk.json','w').write(s);print(er)
