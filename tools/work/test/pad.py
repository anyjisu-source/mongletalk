import sys,json
from playwright.sync_api import sync_playwright
V={'phone':(390,844),'small':(360,640),'tabP':(820,1180),'pc':(1440,900)}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for v in sys.argv[1].split(','):
        w,h=V[v];cx=b.new_context(viewport={'width':w,'height':h},service_workers='block');pg=cx.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(700)
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
        def draw(sel,n=2):
            pg.locator(sel).scroll_into_view_if_needed();bx=pg.locator(sel).bounding_box()
            for k in range(n):
                x=bx['x']+40+k*50;y=bx['y']+bx['height']*.3
                pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(x+20,y+30,steps=6);pg.mouse.move(x+5,y+50,steps=5);pg.mouse.up()
        J('grade20:3') if 0 else None
        pg.evaluate("()=>{}")
        # 문제 은행
        J('go54:3-0-0-0');pg.wait_for_timeout(200);pg.locator('.pad67 summary').click();draw('.sv67 svg',3);pg.wait_for_timeout(50)
        n1=pg.locator('.sv67 path').count();pg.locator('[data-p67=undo]').click();n2=pg.locator('.sv67 path').count()
        pg.screenshot(path=f'/tmp/p_{v}_1.png')
        q=pg.evaluate("document.querySelector('.play54 h3').textContent")
        for k in range(20):
            if pg.locator('.play54').count()==0:break
            if pg.locator('.opt54 button').count():J('pick54:0')
            else:
                for z in ('9','9','9','확인'):J('key54:'+z)
            if k==0:pg.wait_for_timeout(60);print('푼 뒤 남음',pg.locator('.sv67 path').count());pg.screenshot(path=f'/tmp/p_{v}_2.png')
            J('next54')
        pg.evaluate("document.querySelectorAll('.bad54 details').forEach(d=>d.open=true)");pg.wait_for_timeout(100);print('결과 화면 풀이',pg.locator('.bad54 figure').count());pg.screenshot(path=f'/tmp/p_{v}_3.png')
        ov=pg.evaluate("()=>[...document.querySelectorAll('#sheet *')].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+1).length");print('넘침',ov)
        J('close54');J('miss54:3');pg.wait_for_timeout(100);print('오답 다시 풀 때',pg.evaluate("document.querySelectorAll('.pad67[open]').length"))
        J('close54');J('open67');pg.wait_for_timeout(100);pg.screenshot(path=f'/tmp/p_{v}_4.png');print('모음',pg.locator('.all67 figure').count(),n1,n2)
        pg.reload();pg.wait_for_timeout(600);J('open67');print('새로 연 뒤',pg.locator('.all67 figure').count(),set(er))
