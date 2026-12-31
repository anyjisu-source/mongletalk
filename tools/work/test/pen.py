from playwright.sync_api import sync_playwright
import sys
V={'phone':(390,844),'small':(360,640),'tabP':(820,1180),'pc':(1440,900)}
src=open('/home/claude/mongletalk/app8.js').read().replace('function backupData(){','setTimeout(()=>{window.__x={strict:r=>strict51(r),back:()=>backupData(),S:()=>S}});function backupData(){',1)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for v in sys.argv[1].split(','):
        w,h=V[v];pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.route('**/app8.js*',lambda r:r.fulfill(content_type='text/javascript',body=src))
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(700)
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
        ov=lambda t:(lambda n:n and er.append(f'{t} 넘침 {n}'))(pg.evaluate("()=>{const r=[...document.querySelectorAll('#app *,#sheet *')].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+1&&!e.closest('svg'));return r.length?r[0].className+' '+r[0].textContent.slice(0,20):''}"))
        ck=lambda t:(lambda r:r and er.append((t,r)))(pg.evaluate("()=>{try{__x.strict(__x.back());return ''}catch(e){return e.message}}"))
        for g in (0,5,8,11):
            J(f'me52:g{g}');J('school20');J('subject20:4');pg.wait_for_timeout(100);ov(f'목록{g}')
            if g in(0,8):pg.locator('.store69').scroll_into_view_if_needed();pg.wait_for_timeout(200);pg.screenshot(path=f'/tmp/w_{v}_{g}_0.png')
            for i in range(6):
                J(f'write69:{g}-{i}');ov(f'짜임{g}-{i}')
                for k in range(3):pg.locator('.w69 textarea').nth(k).fill('버스 정류장 <그늘> '+str(k))
                if i==0 and g==8:pg.screenshot(path=f'/tmp/w_{v}_{g}_1.png')
                J('next69');pg.fill('#text69','버스로는 십 분 걸리는 길을 한 시간 동안 걸었다. 늘 스쳐 가던 가게가 보였다.\n문득 간판이 눈에 들어왔다. 나는 거기 오래 서 있었다. 나는 걸었다');ov('쓰기')
                if i==0 and g==8:pg.screenshot(path=f'/tmp/w_{v}_{g}_2.png')
                J('next69');ov('고치기')
                if i==0 and g==8:pg.screenshot(path=f'/tmp/w_{v}_{g}_3.png')
                pg.fill('#text69','버스로는 십 분 걸리는 길을 한 시간 동안 천천히 걸었다. 늘 스쳐 가던 가게가 하나하나 보였다.\n간판의 글씨가 눈에 들어왔다. 나는 거기 오래 서 있었다.');J('next69');ov('견주기')
                if i==0 and g==8:pg.screenshot(path=f'/tmp/w_{v}_{g}_4.png')
                ck(f'{g}-{i}');J('next69');pg.wait_for_timeout(60)
            pg.wait_for_timeout(80);n=pg.inner_text('.store69 .line b')
            if n!='6 / 6':er.append(n)
        pg.reload();pg.wait_for_timeout(500);J('school20');print(v,pg.inner_text('.store69 .line b'),er[:4])
        J('month58') if 0 else None
