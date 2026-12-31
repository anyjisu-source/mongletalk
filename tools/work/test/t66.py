import sys,re
from playwright.sync_api import sync_playwright
V={'phone':(390,844),'small':(360,640),'tabP':(820,1180),'pc':(1440,900)}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for v in sys.argv[1].split(','):
      for lang in ('en','ja'):
        w,h=V[v];pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(700)
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
        ov=lambda t:(lambda n:n and er.append(f'{t} 넘침 {n}'))(pg.evaluate("()=>{const r=[...document.querySelectorAll('#app *')].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+1&&!e.closest('svg'));return r.length?r[0].className+' '+r[0].textContent.slice(0,20):''}"))
        hints=set()
        for a in range(6):
            J(f'me52:a{a}');J('lang59')
            if lang=='ja' and a==0:J('language');pg.evaluate("[...document.querySelectorAll('#sheet button')].find(b=>/일본어/.test(b.textContent))?.click()");J('lang59')
            ov('첫');
            if a in(0,1,3):pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/k_{v}_{lang}_{a}h.png',full_page=True)
            J('nav:talk') if 0 else pg.evaluate("[...document.querySelectorAll('[data-a]')].find(b=>b.dataset.a==='talk'||/모두 보기/.test(b.textContent))?.click()");pg.wait_for_timeout(150);ov('목록')
            if not pg.locator('.topics25 .card66').count():er.append(f'목록 없음 {a}');continue
            if a in(0,5):pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/k_{v}_{lang}_{a}t.png',full_page=True)
            for j in range(3):
                i=12+a*3+j
                if v!='phone' and j:continue
                J(f'topic:{i}');
                for t in range(4):
                    pg.wait_for_timeout(40);ov(f'{i}-{t}')
                    if t==1 and j==0 and a in(1,5):pg.wait_for_timeout(250);pg.screenshot(path=f'/tmp/k_{v}_{lang}_{a}l.png')
                    ex=pg.evaluate("([i,t,n,l])=>window.TALK66[i-12].t.split('\\n')[t].split('|')[l==='en'?4:5].split('^')[n]",[i,t,j%2,lang])
                    J('hint') if pg.locator('[data-a=hint]').count() else None
                    hints|=set(pg.evaluate("[...document.querySelectorAll('.reader')].map(r=>(r.querySelector('b')?.textContent||'')+' ← '+r.querySelector('span[hidden]').textContent)"))
                    pg.fill('#words',ex);J('send');pg.wait_for_timeout(20)
                    if not pg.locator('.feedback.good').count():er.append(f'오답 처리 {i}-{t} {ex}')
                    J('advance')
                if '완료' not in pg.inner_text('#app'):er.append(f'끝 {i}')
                if a==2 and j==0:pg.screenshot(path=f'/tmp/k_{v}_{lang}_end.png')
        print(v,lang,set(er))
        if lang=='ja' and v=='phone':
            bad=[x for x in hints if re.search('[一-龯々]',x.split(' ← ')[0])];print(len(hints),'힌트 중 한자 남음',len(bad));print('\n'.join(sorted(bad)));open('/tmp/hints.txt','w').write('\n'.join(sorted(hints)))
