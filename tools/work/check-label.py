# 수업 그림 위 이름표가 서로 겹치거나 그림 밖으로 나가는지 모든 단원에서 확인. python3 check-label.py [가로x세로]  (사이트를 8765 에 띄워 둔다)
import sys
from playwright.sync_api import sync_playwright
w,h=map(int,(sys.argv[1] if len(sys.argv)>1 else '390x844').split('x'));bad={};n=0
JS="""()=>[...document.querySelectorAll('#sheet .scn61,#sheet .crp61')].flatMap(e=>{const f=e.getBoundingClientRect(),b=[...e.querySelectorAll('b')].map(x=>[x.textContent,x.getBoundingClientRect()]).filter(x=>x[1].width),o=[];if(!b.length)return[];b.forEach(([t,r],i)=>{if(r.left<f.left-1||r.right>f.right+1||r.bottom>f.bottom+1||r.top<f.top-1)o.push(t+' 밖');b.slice(i+1).forEach(([u,q])=>{if(r.left<q.right-1&&q.left<r.right-1&&r.top<q.bottom-1&&q.top<r.bottom-1)o.push(t+'×'+u)})});return o.length?o:['ok']})"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':w,'height':h},service_workers='block',reduced_motion='reduce').new_page()
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1000)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
    U=pg.evaluate("Object.entries(SUBJ57).flatMap(([k,v])=>v.map((_,i)=>[+k,i]))")
    U=[u for u in U if u[0]//100 in(0,3,5)]
    for ix,i in U:
        J('dismiss');J('me52:g%d'%(ix%100//2));J('subject20:%d'%(ix//100));J('term27:%d'%(ix%2));J('open46:%d.%d-0'%(ix,i));J('begin46')
        for _ in range(5):
            pg.wait_for_timeout(60)
            for r in pg.evaluate(JS):
                n+=1
                if r!='ok':bad.setdefault('%d.%d'%(ix,i),set()).add(r)
            J('next46')
print('단원',len(U),'이름표 그림',n);[print(k,v) for k,v in bad.items()]
