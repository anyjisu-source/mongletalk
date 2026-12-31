# 한 과목의 모든(넓이x높이 학년들 과목번호) 수업을 끝까지 넘기며 오류, 빈 그림, 넘침 확인
import sys
from playwright.sync_api import sync_playwright
w,h=(int(x) for x in sys.argv[1].split('x'));G=[int(x) for x in sys.argv[2].split(',')];SB=int(sys.argv[3])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:160]));pg.on('console',lambda m:E.append(m.text[:160]) if m.type=='error' and 'net::' not in m.text else None)
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1500)
    J="const J=a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()};"
    n=0;bad=[]
    for g in G:
        r=pg.evaluate("g=>{"+J+"J('me52:g'+g);J('subject20:"+str(SB)+"');return [0,1].map(t=>window.SUBJ57["+str(SB*100)+"+g*2+t].length)}",g)
        for t in (0,1):
            pg.evaluate("t=>{"+J+"J('term27:'+t)}",t)
            for u in range(r[t]):
                for l in range(pg.evaluate("document.querySelectorAll('#app .units71 .les71')?.length?0:0") or 3):
                    k=f'{SB*100+g*2+t}.{u}-{l}'
                    o=pg.evaluate("""k=>{"""+J+"""J('open46:'+k);J('begin46');const out=[];let i=0;for(;i<30;i++){const s=document.querySelector('.s46');if(!s||s.matches('.end46'))break;const sh=document.querySelector('#sheet');
 if(sh.scrollWidth>sh.clientWidth+1)out.push(i+' 넘침 '+(sh.scrollWidth-sh.clientWidth));
 for(const e of s.querySelectorAll('.board46 *'))if(e.scrollWidth>e.clientWidth+2&&e.clientWidth>60&&!e.closest('svg')&&getComputedStyle(e).display!=='inline')out.push(i+' 칸 넘침 '+e.className+' '+e.textContent.slice(0,20));
 if(/undefined|NaN|\\{|\\}/.test(s.innerText))out.push(i+' 글자 '+s.innerText.match(/.{0,14}(undefined|NaN|\\{|\\}).{0,14}/)?.[0]);
 if([...s.querySelectorAll('.board46')].some(b=>!b.innerText.trim()&&!b.querySelector('svg,img')))out.push(i+' 빈 칠판');
 const op=s.querySelectorAll('.opt46 button');if(op.length&&op.length<3)out.push(i+' 보기 '+op.length);
 if(op.length)J('pick46:0');J('next46')}
 if(!document.querySelector('.end46'))out.push('끝나지 않음 '+i);J('close46');return out}""",k)
                    n+=1
                    for x in o:bad.append(k+' '+x)
    print('수업',n,'문제',len(bad));print('\n'.join(bad[:40]));print('오류',set(E))
