# 실제로 눌러 공부한 뒤 백업 → 엄격 검사 → 값 비교
from playwright.sync_api import sync_playwright
import json
src=open('/home/claude/mongletalk/app8-late.js').read().replace('function checkCopy(raw){','window.__x={strict:r=>strict51(r),back:()=>backupData(),S:()=>S,syl:()=>syllabus.length,paths:()=>paths18};function checkCopy(raw){',1)
src=src.replace('function backupData(){','setTimeout(()=>{window.__x={strict:r=>strict51(r),back:()=>backupData(),S:()=>S,syl:()=>syllabus.length,paths:()=>paths18}});function backupData(){',1)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for who in ('a5',):
        for lang in ('en','ja'):
            pg=b.new_context(viewport={'width':390,'height':844},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
            pg.route('**/app8-late.js*',lambda r:r.fulfill(content_type='text/javascript',body=src))
            pg.goto('http://localhost:8765/');pg.wait_for_timeout(500)
            J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
            J('me52:'+who);J('lang59')
            if lang=='ja':J('language');pg.evaluate("[...document.querySelectorAll('#sheet button')].find(b=>/일본어/.test(b.textContent))?.click()")
            ck=lambda n:(lambda r:r and bad.append((n,r)))(pg.evaluate("()=>{try{const r=__x.back();__x.strict(r);const a=JSON.parse(r).profile,c=JSON.parse(JSON.stringify(JSON.parse(r))).profile;return ''}catch(e){return e.message}}"))
            bad=[]
            J('me52:g11');J('school20')
            for k in ('0','1','3','15'):
                J('mock21:'+k);ck('풀기 전 '+k)
                for q in range(20):J('choice21:%d'%(q%5));J('move21:%d'%min(q+1,int(k)<10 and 19 or 15))
                ck('푸는 중 '+k);J('submit21');J('finish21');ck('낸 뒤 '+k);J('school20')
            J('go54:11-0-0-0');J('close54')
            print(who,lang,'문제',bad[:4],set(er),len(pg.evaluate("__x.S().school20.results21||[]")),pg.evaluate("__x.S().goal"))
