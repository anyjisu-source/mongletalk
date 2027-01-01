# 문법과 읽기: 모든 항목의 설명, 문제 셋, 마침 화면을 세 기기에서 확인
from playwright.sync_api import sync_playwright
CL="a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}"
BAD="""()=>{const o=[];const r=document.querySelector('dialog[open]')||document.querySelector('#app main');if(document.documentElement.scrollWidth>innerWidth+2)o.push('옆 넘침');for(const e of r.querySelectorAll('b,strong,span,small,button,p,h1,h2,li')){const b=e.getBoundingClientRect();if(b.width&&(b.right>innerWidth+2||b.left<-2))o.push('밖 '+e.textContent.slice(0,30));if(e.scrollWidth>e.clientWidth+2&&e.clientWidth&&getComputedStyle(e).display!=='inline'&&getComputedStyle(e).textOverflow!=='ellipsis')o.push('잘림 '+e.textContent.slice(0,30))}for(const c of r.querySelectorAll('section,li,.miss65,.opt65 button')){const k=c.getBoundingClientRect();if(!k.width)continue;const t=document.createRange();t.selectNodeContents(c);for(const q of t.getClientRects())if(q.width&&(q.right>k.right+3||q.left<k.left-3)){o.push('칸 밖 '+c.textContent.slice(0,24));break}}if(/[{}]|undefined|NaN/.test(r.innerText))o.push('기호 '+(r.innerText.match(/.{12}([{}]|undefined|NaN).{9}/)||[''])[0]);for(const i of r.querySelectorAll('img'))if(i.complete&&!i.naturalWidth)o.push('그림 '+i.src);return [...new Set(o)]}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);n=0;bad=[];E=[]
    for w,h in ((390,844),(820,1180),(1440,900)):
        g=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();g.on('pageerror',lambda e:E.append(str(e)[:150]));g.goto('http://localhost:8765/');g.wait_for_function('window.ready81')
        def see(k):
            global n
            n+=1;r=g.evaluate(BAD);r and bad.append((w,k,r[:3]))
        g.evaluate(CL,'me52:a4')
        for l in ('en','ja'):
            g.evaluate("l=>{S.lang=l}",l);cnt=g.evaluate("l=>[GRAM65[l].length,READ65[l].length]",l)
            for k,m,t in (('g',cnt[0],'gram65:'),('r',cnt[1],'read65:')):
                g.evaluate(CL,'open65:'+k);g.wait_for_timeout(300);see((l,k,'목록'));g.screenshot(path=f'/tmp/w/g_{l}{k}_{w}.png')
                if k=='r':
                    no=g.evaluate("[...document.querySelectorAll('.card65')].filter(x=>!x.querySelector('img')).map(x=>x.innerText)");no and bad.append((l,'그림 없음',no))
                for i in range(m):
                    g.evaluate(CL,t+str(i));see((l,k,i))
                    if i==m-3:g.wait_for_timeout(200);g.screenshot(path=f'/tmp/w/g1_{l}{k}_{w}.png')
                    if k=='r':
                        g.evaluate(CL,'mean65');see((l,k,i,'뜻'))
                        if i==m-3:g.screenshot(path=f'/tmp/w/g3_{l}{k}_{w}.png')
                    g.evaluate(CL,'quiz65')
                    for j in range(3):
                        see((l,k,i,j));g.evaluate(CL,'pick65:2');see((l,k,i,j,'답'))
                        if i==m-3 and j==0:g.screenshot(path=f'/tmp/w/g2_{l}{k}_{w}.png')
                        g.evaluate(CL,'next65')
                    see((l,k,i,'끝'))
                g.evaluate(CL,'close65')
            print(w,l,g.evaluate("JSON.stringify(S.more65).length"))
        g.close()
    print('본 화면',n,'문제',len(bad),bad[:12],'오류',E[:4])
