import sys
from playwright.sync_api import sync_playwright
V={'phone':(390,844),'small':(360,640),'tabP':(820,1180),'tabL':(1180,820),'pc':(1440,900)}
name=sys.argv[1];s=int(sys.argv[2]);gs=[int(x) for x in sys.argv[3].split(',')];shots=set(sys.argv[4].split(',')) if len(sys.argv)>4 else set()
w,h=V[name];er=[];n=0
CK="""()=>{const s=document.querySelector('#sheet'),o=[];for(const e of s.querySelectorAll('.s46 *')){const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;if(r.right>innerWidth+1&&!e.closest('.board54'))o.push('넘침 '+e.className+' '+e.textContent.slice(0,30))}
const w=document.createTreeWalker(s.querySelector('.s46')||s,4);let t;while(t=w.nextNode()){const x=t.textContent;if(!/[가-힣]/.test(x)||x.trim().length<6)continue;const p=t.parentElement;if(!p.getBoundingClientRect().height||p.closest('details:not([open])'))continue;const r=document.createRange(),L=[];r.selectNodeContents(t);const rc=[...r.getClientRects()].filter(q=>q.width>1);if(rc.length>1){const a=rc.at(-1);const fs=parseFloat(getComputedStyle(p).fontSize);if(a.width<fs*(p.closest('th,td,.chart46')?1.4:1.9)&&a.top>rc[0].top+fs)o.push('외톨이 '+x.slice(-16))}}return [...new Set(o)].slice(0,4)}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page()
    pg.on('pageerror',lambda e:er.append('JS '+str(e)[:200]))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(700);pg.evaluate("()=>{if(window.speechSynthesis)speechSynthesis.speak=()=>{};HTMLMediaElement.prototype.play=()=>Promise.resolve()}")
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
    def ck(tag):
        global n;n+=1
        for x in pg.evaluate(CK):er.append(tag+' '+x)
    def shot(t):
        if t in shots:pg.wait_for_timeout(250);pg.evaluate("()=>document.querySelectorAll('.wait46,.sleep46').forEach(x=>x.classList.remove('wait46','sleep46'))");pg.screenshot(path=f'/tmp/s57_{name}_{t}.png')
    for g in gs:
        J(f'me52:g{g}');J('school20');J(f'go52:{s}');pg.wait_for_timeout(150)
        for t in (0,1):
            J(f'term27:{t}');pg.wait_for_timeout(100)
            if t==0:shot(f'{g}-page')
            ix=s*100+g*2+t;k=pg.evaluate("i=>(window.SUBJ57[i]||[]).length",ix)
            c=pg.evaluate("()=>document.querySelectorAll('.c46 .unit46').length")
            if c!=k:er.append(f'{ix} 단원 {c}/{k}')
            for u in range(k):
                for l in range(4 if s==1 else 3):
                    key=f'{ix}.{u}-{l}';J('open46:'+key)
                    if not pg.query_selector('.intro46'):er.append(key+' 열리지 않음');continue
                    J('auto46');J('begin46');i=0
                    while pg.query_selector('#sheet .s46') and not pg.query_selector('#sheet .end46') and i<30:
                        pg.evaluate("()=>document.querySelectorAll('.wait46,.sleep46').forEach(x=>x.classList.remove('wait46','sleep46'))")
                        ck(f'{key} {i}');shot(f'{key}-{i}')
                        if pg.query_selector('#sheet .opt46'):J('pick46:0')
                        J('next46');i+=1
                    if not pg.query_selector('#sheet .end46'):er.append(key+' 끝나지 않음')
                    J('quiz46:'+key);i=0
                    while pg.query_selector('#sheet .quiz46') and i<40:
                        ck(f'{key} q{i}');shot(f'{key}-q{i}')
                        J('pick46:'+('1' if i==1 else '0'));J('next46');i+=1
                    m=pg.evaluate("()=>document.querySelector('#sheet .big46')?.textContent")
                    if not m or int(m.split('/')[1])<6:er.append(f'{key} 문제 수 {m}')
                J(f'test46:{u}');
                if not pg.query_selector('#sheet .quiz46'):er.append(f'{ix}.{u} 단원 평가 안 열림')
                J('close46')
    print(name,s,gs,'화면',n,'문제',len(er));print('\n'.join(er[:30]))
