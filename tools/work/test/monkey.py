# 화면에 보이는 단추를 아무 순서로 눌러 숨은 오류를 찾는다. monkey.py 단계 횟수 씨앗 [넓이x높이]
from playwright.sync_api import sync_playwright
import sys,random,re
L=sys.argv[1].split(',');N=int(sys.argv[2]);random.seed(int(sys.argv[3]));w,h=map(int,(sys.argv[4] if len(sys.argv)>4 else '1200x850').split('x'))
SK=re.compile(r'export|import|share|print|google|calendar|mic|rec|call|signin|login|erase|reset|wipe|delete|remove|alarmOn|pause',re.I)
E={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for lv in L:
        pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();hist=[]
        pg.on('pageerror',lambda e:E.setdefault(str(e)[:150]+' @'+((e.stack or '').split('\n')[1].strip()[:110] if e.stack and '\n' in e.stack else ''),(lv,list(hist[-4:]))))
        pg.on('console',lambda m:E.setdefault('콘솔 '+m.text[:150],(lv,list(hist[-3:]))) if m.type=='error' and 'net::' not in m.text and 'Failed to load' not in m.text else None)
        pg.on('dialog',lambda d:d.dismiss());pg.on('popup',lambda x:x.close())
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(800);pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",'me52:'+lv)
        dead=0;seen={}
        for i in range(N):
            pg.wait_for_timeout(60)
            v=pg.evaluate("()=>{const d=[...document.querySelectorAll('dialog[open]')].pop(),r=d||document;return [...r.querySelectorAll('[data-a]')].filter(e=>{const q=e.getBoundingClientRect();return q.width>8&&q.height>8&&!e.disabled&&e.checkVisibility({visibilityProperty:true})}).map(e=>e.dataset.a)}")
            v=[x for x in v if not SK.search(x)]
            if not v:
                dead+=1;print(lv,'단추 없는 화면',hist[-2:]);pg.goto('http://localhost:8765/');pg.wait_for_timeout(600);continue
            k=lambda x:re.sub(r'\d+','#',x);m=min(seen.get(k(x),0) for x in v);c=random.choice([x for x in v if seen.get(k(x),0)<=m+1]);seen[k(c)]=seen.get(k(c),0)+1;hist.append(c)
            pg.evaluate("a=>{const d=[...document.querySelectorAll('dialog[open]')].pop()||document;[...d.querySelectorAll('[data-a]')].find(e=>e.dataset.a===a)?.click()}",c)
            if i%60==59:pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",'me52:'+lv)
        r=pg.evaluate("()=>{try{const s=localStorage.getItem('mongle.daily.v1');return s?s.length:0}catch{return -1}}");print(lv,'누른 종류',len(seen),'저장',r,flush=True)
for k,(l,h) in E.items():print('!',k,'|',l,h)
