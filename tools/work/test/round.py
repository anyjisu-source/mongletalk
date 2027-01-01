# 실제로 눌러 공부한 뒤 백업 → 엄격 검사 → 값 비교
from playwright.sync_api import sync_playwright
import json
src=open('/home/claude/mongletalk/app8-late.js').read().replace('function checkCopy(raw){','window.__x={strict:r=>strict51(r),back:()=>backupData(),S:()=>S,syl:()=>syllabus.length,paths:()=>paths18};function checkCopy(raw){',1)
src=src.replace('function backupData(){','setTimeout(()=>{window.__x={strict:r=>strict51(r),back:()=>backupData(),S:()=>S,syl:()=>syllabus.length,paths:()=>paths18}});function backupData(){',1)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for who in ('a5','a4','a3','a2','a1','a0'):
        for lang in ('en','ja'):
            pg=b.new_context(viewport={'width':390,'height':844},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
            pg.route('**/app8-late.js*',lambda r:r.fulfill(content_type='text/javascript',body=src))
            pg.goto('http://localhost:8765/');pg.wait_for_timeout(500)
            J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
            J('me52:'+who);J('lang59')
            if lang=='ja':J('language');pg.evaluate("[...document.querySelectorAll('#sheet button')].find(b=>/일본어/.test(b.textContent))?.click()")
            ck=lambda n:(lambda r:r and bad.append((n,r)))(pg.evaluate("()=>{try{const r=__x.back();__x.strict(r);const a=JSON.parse(r).profile,c=JSON.parse(JSON.stringify(JSON.parse(r))).profile;return ''}catch(e){return e.message}}"))
            bad=[]
            # 실력 테스트 끝까지, 중간에도 검사
            J('diagnose');J('begin19:0') if pg.locator('[data-a="begin19:0"]').count() else pg.evaluate("[...document.querySelectorAll('#sheet button')].find(b=>/시작/.test(b.textContent))?.click()")
            pg.wait_for_timeout(100)
            for q in range(40):
                ck('테스트 중 %d'%q)
                n=pg.evaluate("""()=>{const v=[...document.querySelectorAll('#app button')].filter(b=>b.offsetWidth);const pick=v.find(b=>/^(select19|word19|order19|type19)/.test(b.dataset.a||''))||v.find(b=>/^(submit19|check19)/.test(b.dataset.a||''));const next=v.find(b=>/^next19/.test(b.dataset.a||''));const un=v.find(b=>/unknown19/.test(b.dataset.a||''));const x=next||un||pick;if(!x)return '';x.click();return x.dataset.a}""")
                if not n:break
                pg.wait_for_timeout(15)
            ck('테스트 뒤')
            # 회화 연습: 마지막 단계 과의 조립을 다섯째 문제까지
            ids=pg.evaluate("a=>__x.paths()[a].flat()",int(who[1]))
            for i in (max(ids),ids[-1],ids[0]):
                J('learn47:%d'%i);pg.evaluate("document.querySelector('#sheet')?.close()")
                J('unitGo:%d-1'%i)
                for k in range(5):
                    ck('조립 %d-%d'%(i,k));J('notYet');J('stepNext')
                ck('조립 뒤 %d'%i);J('home')
            J('drill:0');ck('복습');J('home')
            t=12+int(who[1])*3+2;J('topic:%d'%t);J('skip');ck('상황 중');J('advance')
            for k in range(3):J('skip');J('advance')
            ck('상황 뒤');J('home')
            J('open62');J('today62');J('begin62')
            for k in range(11):J('pick62:-1');J('next62')
            ck('낱말장');J('close62')
            J('settings');J('setgoal:60');J('primarySave');ck('목표 60')
            for s in range(6):J('subject20:%d'%s);ck('과목 %d'%s)
            print(who,lang,'문제',bad[:4],set(er),max(ids),pg.evaluate("__x.S().goal"))
