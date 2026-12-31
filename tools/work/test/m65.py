import sys
from playwright.sync_api import sync_playwright
V={'phone':(390,844),'small':(360,640),'tabP':(820,1180),'pc':(1440,900)}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for v in sys.argv[1].split(','):
      for lang in ('en','ja'):
        w,h=V[v];pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(700)
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
        ov=lambda t:(lambda n:n and er.append(f'{t} 넘침 {n}'))(pg.evaluate("()=>{const r=[...document.querySelectorAll('.v65 *,.s65 *')].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+1);return r.length?r[0].className+' '+r[0].textContent.slice(0,20):''}"))
        J('me52:a5');J('lang59')
        if lang=='ja':J('language');pg.evaluate("[...document.querySelectorAll('#sheet button')].find(b=>/일본어/.test(b.textContent))?.click()");J('lang59')
        pg.screenshot(path=f'/tmp/mm_{v}_{lang}_home.png')
        for k,L in (('g','GRAM65'),('r','READ65')):
            J('open65:'+k);ov('목록');pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/mm_{v}_{lang}_{k}0.png')
            for i in range(pg.evaluate(f"window.{L}.{lang}.length")):
                J(('gram65:' if k=='g' else 'read65:')+str(i));ov(f'{k}{i}')
                if i==2:pg.screenshot(path=f'/tmp/mm_{v}_{lang}_{k}1.png')
                if k=='g' and not pg.locator('.rel65 button').count():print('관련 과 없음',lang,i)
                if k=='r':J('mean65');ov(f'뜻{i}')
                J('quiz65')
                for n in range(3):
                    if n==0 and i==2:pg.screenshot(path=f'/tmp/mm_{v}_{lang}_{k}2.png')
                    J('pick65:1');ov(f'문제{i}');
                    if '맞았' not in pg.inner_text('.res65'):er.append('채점')
                    J('next65')
                if '3문제를' not in pg.inner_text('.end65'):er.append('결과')
                J('close65')
        print(v,lang,pg.evaluate("document.querySelector('.tabs65').textContent"),set(er))
