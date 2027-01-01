# 낱말장: 단계, 모든 주제 화면, 문제 끝까지, 빈칸 문제를 세 기기에서 확인
import sys
from playwright.sync_api import sync_playwright
CL="a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}"
BAD="""()=>{const o=[];const r=document.querySelector('dialog[open]')||document.querySelector('#app main');if(document.documentElement.scrollWidth>innerWidth+2)o.push('옆 넘침');for(const e of r.querySelectorAll('b,strong,span,small,button,p,h1,h2')){if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline'&&e.clientWidth)o.push('잘림 '+e.textContent.slice(0,30));const b=e.getBoundingClientRect();if(b.width&&(b.right>innerWidth+2||b.left<-2))o.push('밖 '+e.textContent.slice(0,30))}for(const i of r.querySelectorAll('img'))if(i.complete&&!i.naturalWidth)o.push('그림 '+i.src);return [...new Set(o)]}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);n=0;bad=[];E=[]
    for w,h in ((390,844),(820,1180),(1440,900)):
        g=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();g.on('pageerror',lambda e:E.append(str(e)[:150]));g.goto('http://localhost:8765/');g.wait_for_function('window.ready81')
        def see(k):
            global n
            n+=1;r=g.evaluate(BAD);r and bad.append((w,k,r[:3]))
        for l,ts in (('en0',range(0,40)),('en1',range(40,70)),('en2',range(70,100)),('ja0',range(0,20)),('ja1',range(20,40))):
            g.evaluate(CL,'open62:'+l);g.wait_for_timeout(250);see(l)
            if l in('en1','ja1'):g.screenshot(path=f'/tmp/w/v_{l}_{w}.png')
            no=g.evaluate("[...document.querySelectorAll('.card62')].filter(x=>!x.querySelector('img')).map(x=>x.innerText)");no and bad.append((l,'그림 없음',no))
            for t in ts:
                g.evaluate(CL,'theme62:%d'%t);g.wait_for_timeout(25);see((l,t))
                if t in(40,95):g.screenshot(path=f'/tmp/w/v_t{t}_{w}.png')
                g.evaluate(CL,'quiz62:%d'%t)
                for i in range(20 if t%5==0 else 4):
                    k=g.evaluate("()=>{const a=document.querySelector('.gap62');return a?'gap':document.querySelector('.opts62')?'pick':'end'}")
                    if k=='gap' and t==95 and i<8:g.screenshot(path=f'/tmp/w/v_gap_{w}.png')
                    m=g.evaluate("()=>{const o=[...document.querySelectorAll('.opts62 button')].map(x=>x.innerText);return new Set(o).size!==4&&o.length?o.join('|'):''}");m and bad.append(('보기',t,m))
                    see((l,t,i));g.evaluate(CL,'pick62:0');see((l,t,i,'답'))
                    if k=='gap' and t==95:g.screenshot(path=f'/tmp/w/v_ans_{w}.png')
                    g.evaluate(CL,'next62')
                see((l,t,'끝'));g.evaluate(CL,'close62')
        g.close()
    print('본 화면',n,'문제',len(bad),bad[:12],'오류',E[:4])
