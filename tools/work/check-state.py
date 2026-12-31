# 처음 상태가 아니라 '쓰던 상태'의 화면을 본다: 깨진 그림, 텅 빈 카드, 오류
from playwright.sync_api import sync_playwright
from PIL import Image
import sys
GAP="""()=>{const R=[];for(const x of document.querySelectorAll('#app main section,#app main article,#app main div,#app main button')){const s=getComputedStyle(x),b=x.getBoundingClientRect();if(b.height<190||b.width<150||(parseFloat(s.borderTopWidth)<1&&s.borderImageSource==='none'))continue;
let bot=b.top,top=b.bottom;for(const y of x.querySelectorAll('*')){const c=y.getBoundingClientRect();if(!c.height||!c.width)continue;const leaf=!y.children.length||y.tagName==='IMG'||y.tagName==='svg'||y.tagName==='BUTTON'||getComputedStyle(y).backgroundImage!=='none';if(leaf){bot=Math.max(bot,Math.min(b.bottom,c.bottom));top=Math.min(top,Math.max(b.top,c.top))}}
const g=Math.max(b.bottom-bot,top-b.top)/b.height;if(g>.33)R.push('빈칸 '+x.className.slice(0,30)+' '+Math.round(g*100)+'% '+x.textContent.trim().slice(0,24))}
for(const i of document.querySelectorAll('#app img'))if(i.complete&&!i.naturalWidth&&i.getBoundingClientRect().height&&!/wikimedia/.test(i.src))R.push('깨짐 '+i.getAttribute('src'));
for(const x of document.querySelectorAll('#app [src*=undefined],#app [data-a*=undefined]'))R.push('undefined '+x.outerHTML.slice(0,120));if(/undefined|NaN|\\[object/.test(document.querySelector('#app').innerText))R.push('글자에 undefined');return [...new Set(R)]}"""
SEEN={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for vw,vh in ((1104,993),(390,844),(820,1180)):
        pg=b.new_context(viewport={'width':vw,'height':vh},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]));pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
        n=0
        for lang in ('en','ja'):
            J('lang:'+lang)
            for a in range(6):
                J('age:%d'%a);J('lang59');u=pg.evaluate("document.querySelector('.day75p img')?.getAttribute('src')")
                for st in ('처음','수업 중','연습 중','1단계 끝','다 끝'):
                    if st=='수업 중':J('step52:0');J('next47');J('next47')
                    if st=='연습 중':
                        i=pg.evaluate("([...document.querySelectorAll('.thm52 [data-a^=\"learn47\"]')][0]?.dataset.a||'').split(':')[1]");J('road');pg.wait_for_timeout(500);i=pg.evaluate("[...document.querySelectorAll('[data-a^=\"unitGo\"][data-a$=\"-1\"]')][0]?.dataset.a");J(i);pg.wait_for_timeout(500);R=pg.evaluate("(()=>{const S=JSON.parse(localStorage['mongle.daily.v1']);return JSON.stringify(S.tracks).includes('\"resume\":{')})()");R or print('이어서 상태 못 만듦',lang,a,i)
                    if st=='1단계 끝':J('lang59');J('step52:1')
                    if st=='다 끝':J('lang59');J('step52:2')
                    for scr in ('lang59','road','talk','lobby','book','month58','home','games10','chart'):
                        J(scr);pg.wait_for_timeout(130);n+=1
                        for r in pg.evaluate(GAP):SEEN.setdefault((r),[]).append((vw,lang,a,st,scr))
                        if scr=='lang59':
                            v=pg.evaluate("document.querySelector('.day75p img')?.getAttribute('src')")
                            if not v:print('첫 카드 그림 없음',vw,lang,a,st)
                    if (vw,lang,a,st) in ((1104,'en',5,'다 끝'),(1104,'en',5,'연습 중'),(390,'en',5,'다 끝')):J('lang59');pg.wait_for_timeout(700);pg.screenshot(path='/tmp/w/st%d%s.png'%(vw,'a' if st=='다 끝' else 'b'))
        print(vw,'화면',n,flush=True)
for k,v in SEEN.items():print(len(v),k,v[0])
