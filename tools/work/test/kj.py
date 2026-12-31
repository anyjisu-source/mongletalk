from playwright.sync_api import sync_playwright
import sys
V={'phone':(390,844),'small':(360,640),'tabP':(820,1180),'pc':(1440,900)}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for v in sys.argv[1].split(','):
        w,h=V[v];pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(700)
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
        ov=lambda t:(lambda n:n and er.append(f'{t} 넘침 {n}'))(pg.evaluate("()=>{const r=[...document.querySelectorAll('#app *,#sheet *')].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+1&&!e.closest('svg'));return r.length?r[0].className+' '+r[0].textContent.slice(0,20):''}"))
        J('me52:a3');J('lang59');J('language');pg.evaluate("[...document.querySelectorAll('#sheet button')].find(b=>/일본어/.test(b.textContent))?.click()");J('lang59');pg.wait_for_timeout(200)
        if '일본어 한자' not in pg.inner_text('#app'):er.append('칸 없음')
        J('kanji70');pg.wait_for_timeout(200);ov('목록');pg.screenshot(path=f'/tmp/j_{v}_0.png')
        J('open70:60');pg.wait_for_timeout(1500);pg.screenshot(path=f'/tmp/j_{v}_1.png')
        rng=range(120) if v=='phone' else (0,60,70)
        bad=[]
        for i in rng:
            J(f'open70:{i}');ov(f'글자{i}')
            sv=pg.locator('.pad70 svg');bx=sv.bounding_box()
            J('redo70')
            n=pg.evaluate("i=>window.KANJI70.ink[window.KANJI70.list.split('\\n')[i][0]].split('|').length",i)
            # 틀린 획 한 번
            if i%30==0:
                pg.mouse.move(bx['x']+4,bx['y']+4);pg.mouse.down();pg.mouse.move(bx['x']+9,bx['y']+bx['height']-6,steps=4);pg.mouse.up()
                if pg.locator('.done70 path').count():er.append(f'{i} 틀린 획을 받음')
            for k in range(n):
                pts=pg.evaluate("""([i,k])=>{const d=window.KANJI70.ink[window.KANJI70.list.split('\\n')[i][0]].split('|')[k],e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);const t=e.getTotalLength();return [0,.15,.3,.45,.6,.75,.9,1].map(r=>{const p=e.getPointAtLength(r*t);return [p.x+(r*7%3-1)*1.6,p.y+(r*11%3-1)*1.6]})}""",[i,k])
                X=lambda q:(bx['x']+q[0]*bx['width']/109,bx['y']+q[1]*bx['height']/109)
                pg.mouse.move(*X(pts[0]));pg.mouse.down()
                for q in pts[1:]:pg.mouse.move(*X(q))
                pg.mouse.up()
                if pg.locator('.done70 path').count()!=k+1:bad.append((i,k,pg.inner_text('.tell70')));break
            if i==60:pg.screenshot(path=f'/tmp/j_{v}_2.png')
        print(v,'못 받은 획',len(bad),bad[:6])
        for gr in (range(12) if v=='phone' else (0,8)):
            J(f'quiz70:{gr}')
            for q in range(10):
                ov(f'문제{gr}-{q}')
                n=pg.locator('.o70 button').count()
                if n!=4:er.append(f'보기 {n}개 {gr}-{q}')
                t=pg.evaluate("[...document.querySelectorAll('.o70 button')].map(b=>b.textContent)")
                if len(set(t))!=n:er.append(f'같은 보기 {t}')
                J('pick70:0')
                if gr==0 and q in(0,1):pg.wait_for_timeout(100);pg.screenshot(path=f'/tmp/j_{v}_{3+q}.png')
                J('step70')
            if '10문제 중' not in pg.inner_text('.end70'):er.append('결과')
        J('close70');pg.wait_for_timeout(100);print(pg.inner_text('.sum70 b'),set(er))
