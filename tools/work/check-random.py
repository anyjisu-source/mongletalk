# 화면에 보이는 단추를 아무 순서로 눌러 숨은 오류를 찾는다. monkey.py 단계 횟수 씨앗 [넓이x높이]
from playwright.sync_api import sync_playwright
import sys,random,re
L=sys.argv[1].split(',');N=int(sys.argv[2]);random.seed(int(sys.argv[3]));w,h=map(int,(sys.argv[4] if len(sys.argv)>4 else '1200x850').split('x'))
SK=re.compile(r'export|import|share|print|google|calendar|mic|rec|call|signin|login|erase|reset|wipe|delete|remove|alarmOn|pause',re.I)
E={}
F={}
GAP="""()=>{const R=[];for(const x of document.querySelectorAll('#app main section,#app main article,#app main div,#app main button,#sheet section,#sheet article')){const s=getComputedStyle(x),b=x.getBoundingClientRect();if(b.height<190||b.width<150||(parseFloat(s.borderTopWidth)<1&&s.borderImageSource==='none'))continue;
let bot=b.top,top=b.bottom;for(const y of x.querySelectorAll('*')){const c=y.getBoundingClientRect();if(!c.height||!c.width)continue;const leaf=!y.children.length||y.tagName==='IMG'||y.tagName==='svg'||y.tagName==='BUTTON'||getComputedStyle(y).backgroundImage!=='none';if(leaf){bot=Math.max(bot,Math.min(b.bottom,c.bottom));top=Math.min(top,Math.max(b.top,c.top))}}
const g=Math.max(b.bottom-bot,top-b.top)/b.height;if(g>.33)R.push('빈칸 '+x.className.slice(0,30)+' '+Math.round(g*100)+'% '+x.textContent.trim().slice(0,24))}
for(const i of document.querySelectorAll('#app img,#sheet img'))if(i.complete&&!i.naturalWidth&&i.getBoundingClientRect().height&&!/wikimedia/.test(i.src))R.push('깨짐 '+i.getAttribute('src'));
for(const x of document.querySelectorAll('#app [src*=undefined],#app [data-a*=undefined]'))R.push('undefined '+x.outerHTML.slice(0,120));if(/undefined|NaN|\\[object/.test(document.querySelector('#app').innerText))R.push('글자에 undefined');for(const x of document.querySelectorAll('#app main button,#sheet button')){const c=x.getBoundingClientRect();if(!c.width||!x.checkVisibility({visibilityProperty:true})||x.closest('dialog:not([open])'))continue;if(x.scrollWidth>x.clientWidth+3&&getComputedStyle(x).overflow!=='auto'&&x.innerText.trim())R.push('단추 글자 넘침 '+(x.dataset.a||'')+' '+x.innerText.trim().slice(0,20));if((c.left<-4||c.right>innerWidth+4)&&!x.closest('nav,[class*=scroll],[class*=tabs]')){let p=x.parentElement,o=0;for(;p;p=p.parentElement)if(/auto|scroll|hidden/.test(getComputedStyle(p).overflowX)){o=1;break}if(!o)R.push('화면 밖 단추 '+(x.dataset.a||''))}}return [...new Set(R)]}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for lv in L:
        pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();hist=[]
        pg.on('pageerror',lambda e:E.setdefault(str(e)[:150]+' @'+((e.stack or '').split('\n')[1].strip()[:110] if e.stack and '\n' in e.stack else ''),(lv,list(hist[-4:]))))
        pg.on('console',lambda m:E.setdefault('콘솔 '+m.text[:150],(lv,list(hist[-3:]))) if m.type=='error' and 'net::' not in m.text and 'Failed to load' not in m.text else None)
        pg.on('dialog',lambda d:d.dismiss());pg.on('popup',lambda x:x.close())
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(800);pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",(('age:'+lv[1]) if lv[0]=='a' else 'me52:'+lv))
        dead=0;seen={}
        for i in range(N):
            pg.wait_for_timeout(60)
            v=pg.evaluate("()=>{const d=[...document.querySelectorAll('dialog[open]')].pop(),r=d||document;return [...r.querySelectorAll('[data-a]')].filter(e=>{const q=e.getBoundingClientRect();return q.width>8&&q.height>8&&!e.disabled&&e.checkVisibility({visibilityProperty:true})}).map(e=>e.dataset.a)}")
            v=[x for x in v if not SK.search(x)]
            if not v:
                dead+=1;print(lv,'단추 없는 화면',hist[-2:]);pg.goto('http://localhost:8765/');pg.wait_for_timeout(600);continue
            k=lambda x:re.sub(r'\d+','#',x);m=min(seen.get(k(x),0) for x in v);c=random.choice([x for x in v if seen.get(k(x),0)<=m+1]);seen[k(c)]=seen.get(k(c),0)+1;hist.append(c)
            pg.evaluate("a=>{const d=[...document.querySelectorAll('dialog[open]')].pop()||document;[...d.querySelectorAll('[data-a]')].find(e=>e.dataset.a===a)?.click()}",c)
            pg.wait_for_timeout(90)
            for z in pg.evaluate(GAP):F.setdefault(re.sub(r'\d+%','%',z),[lv,list(hist[-3:]),0]);F[re.sub(r'\d+%','%',z)][2]+=1
            if i%60==59:pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",(('age:'+lv[1]) if lv[0]=='a' else 'me52:'+lv))
        r=pg.evaluate("()=>{try{const s=localStorage.getItem('mongle.daily.v1');return s?s.length:0}catch{return -1}}");print(lv,'누른 종류',len(seen),'저장',r,flush=True)
for k,(l,h) in E.items():print('!',k,'|',l,h)

for k,v in sorted(F.items(),key=lambda x:-x[1][2]):print('?',v[2],k,'|',v[0],v[1])
