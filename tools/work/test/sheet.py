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
        cnt={}
        for g in range(12):
            J(f'me52:g{g}');J('school20')
            for s in range(6):
                J(f'subject20:{s}');ov(f'과목{g}{s}')
                if g==3 and s in(2,4):pg.wait_for_timeout(200);pg.screenshot(path=f'/tmp/h_{v}_{s}.png',full_page=True)
                J(f'all63:{s}');ov(f'모음{g}{s}')
                ks=pg.evaluate("[...document.querySelectorAll('.set63 button')].map(b=>b.dataset.a)")
                if g==3 and s in(0,4):pg.wait_for_timeout(150);pg.screenshot(path=f'/tmp/h_{v}_all{s}.png')
                sel=pg.evaluate("[...document.querySelectorAll('.lv63 .on63')].map(b=>b.textContent).join()")
                cnt[(g,s)]=(sel,len(ks))
                for k in ks:
                    J(k);ov(k)
                    r=pg.evaluate("()=>[document.querySelectorAll('.qs63>li').length,document.querySelectorAll('.prev63 .pg63').length,/undefined|NaN|null/.test(document.querySelector('.prev63')?.textContent||'x')]")
                    if r[2] or (r[0]<8 and s!=4) or (s==4 and r[1]<3):er.append((k,r))
                    if s==2:
                        for lv in (1,2):
                            J(k+f'|{lv}');n=pg.evaluate("document.querySelectorAll('.qs63>li').length")
                            if n<5:er.append((k,lv,n))
                J('dismiss')
        print(v,len(er),er[:12]);print([cnt[(3,s)] for s in range(6)],cnt[(11,5)])
