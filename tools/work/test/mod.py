from playwright.sync_api import sync_playwright
from PIL import Image,ImageChops
import io,json
R="let q=7;Math.random=()=>{q=(q*16807)%2147483647;return q/2147483647};"
CL="a=>{"+R+"const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}"
SUM="""()=>{const r=document.querySelector('dialog[open]')||document.querySelector('#app');return [...r.querySelectorAll('*')].slice(0,600).map(e=>{const c=getComputedStyle(e),b=e.getBoundingClientRect();return e.tagName+c.fontSize+c.color+c.backgroundColor+c.padding+c.borderRadius+c.display+Math.round(b.width)+'x'+Math.round(b.height)}).join('|')}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);n=bad=0
    for W in ((390,844),(1440,900)):
      for g in ('g0','g1','g3','g5','g6','g8','g11'):
        P=[]
        for port in (8766,8765):
            pg=b.new_context(viewport={'width':W[0],'height':W[1]},service_workers='block').new_page();pg.on('pageerror',lambda e,port=port:print(g,port,'오류',str(e)[:140]));pg.goto(f'http://localhost:{port}/');pg.wait_for_timeout(700);pg.evaluate(CL,'me52:'+g);P.append(pg)
        seen=set()
        for s in range(6):
            for pg in P:pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");pg.evaluate(CL,'subject20:%d'%s)
            A=[set(pg.evaluate("[...document.querySelectorAll('[data-a]')].map(x=>x.dataset.a)")) for pg in P]
            if A[0]!=A[1]:print(W,g,s,'버튼 다름',list(A[0]^A[1])[:5]);bad+=1
            acts=[a for a in sorted(A[0]) if a.split(':')[0][-2:] in ('42','38','40','41','36','37','33','34') and a.split(':')[0] not in seen][:8]
            for a in acts:
                seen.add(a.split(':')[0]);o=[]
                for pg in P:pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");pg.evaluate(CL,a)
                P[0].wait_for_timeout(350)
                for pg in P:o.append(pg.evaluate(SUM))
                n+=1
                if o[0]!=o[1]:
                    bad+=1;x,y=[z.split('|') for z in o];k=next((i for i,(u,v) in enumerate(zip(x,y)) if u!=v),-1);print(W[0],g,a,'모양 다름',len(x),len(y),x[k][:130],'→',y[k][:130])
    print('견준 창',n,'다름',bad)
