# 단추 이름과 열린 화면 이름, 닫았을 때와 뒤로 갔을 때 돌아오는 곳을 잰다. nav.py 단계 시작화면
from playwright.sync_api import sync_playwright
import sys,json
T="""()=>{const v=e=>e&&e.getBoundingClientRect().width>5;const d=[...document.querySelectorAll('dialog[open]')].pop();if(d){const h=d.querySelector('h1,h2,.top47 b,.top46 small b,.top46 b');return {k:'창',t:(h?.textContent||'').trim().slice(0,26)}}
const m=document.querySelector('#app main');const h=[...m.querySelectorAll('.top72 b,.bar b,.bar h1,.scene16 h1,.top14 h1,h1:not(.sr63),h2')].find(v);return {k:'화면',t:(h?.textContent||'').trim().slice(0,26)}}"""
WH="()=>{const d=document.querySelector('dialog[open]');const m=document.querySelector('#app main');return (d?'창:':'')+[...m.querySelectorAll('h1,h2,.top72 b,.bar b')].map(x=>x.textContent.trim()).slice(0,2).join('/').slice(0,40)+'|'+(document.querySelector('.sub71 [aria-current],.big71[aria-current]')?.textContent||'')}"
def run(pg,lv,start):
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
    def home():
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(500);J('me52:'+lv);pg.wait_for_timeout(60);J(start) if start!='lang59' else None;pg.wait_for_timeout(250)
    home();base=pg.evaluate(WH)
    B=pg.evaluate("()=>{const s=new Set();return [...document.querySelectorAll('#app main [data-a]')].filter(e=>e.getBoundingClientRect().width>5&&!e.disabled).map(e=>[e.dataset.a,(e.querySelector('b,strong')||e).textContent.trim().replace(/\\s+/g,' ').slice(0,26)]).filter(x=>!s.has(x[0])&&s.add(x[0]))}")
    print('==',lv,start,base,len(B))
    seen={}
    for a,l in B:
        k=a.split(':')[0]
        if seen.get(k,0)>=(2 if k in('learn47','unitGo','scene','theme52') else 9) or k in('theme52','pet12','pet10','settings'):continue
        seen[k]=seen.get(k,0)+1
        home();pg.evaluate("a=>[...document.querySelectorAll('#app main [data-a]')].find(e=>e.dataset.a===a)?.click()",a);pg.wait_for_timeout(420);t=pg.evaluate(T);w=pg.evaluate(WH)
        # 닫기 단추
        c=pg.evaluate("()=>{const r=[...document.querySelectorAll('dialog[open]')].pop()||document.querySelector('#app main');const b=[...r.querySelectorAll('button')].find(e=>e.getBoundingClientRect().width>5&&/닫기|그만|나가기|돌아가기|뒤로/.test((e.getAttribute('aria-label')||'')+e.title));if(!b)return null;const a=b.dataset.a||b.dataset.az||'?';b.click();return a}");pg.wait_for_timeout(420);w2=pg.evaluate(WH)
        home();pg.evaluate("a=>[...document.querySelectorAll('#app main [data-a]')].find(e=>e.dataset.a===a)?.click()",a);pg.wait_for_timeout(350);pg.go_back();pg.wait_for_timeout(420);w3=pg.evaluate(WH) if pg.url.startswith('http://localhost') else '사이트 밖'
        f=[]
        if w==base and t['k']!='창':f.append('그대로')
        if w2!=base:f.append('닫기→'+w2)
        if w3!=base:f.append('뒤로→'+w3)
        n=lambda s:''.join(ch for ch in s if ch.isalnum())
        same=n(l) in n(t['t']) or n(t['t']) in n(l)
        print(('  ' if same else '≠ ')+a,'|',l,'→',t['k'],t['t'],'| 닫기',c,'|',' ; '.join(f))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':1300,'height':900},service_workers='block',reduced_motion='reduce').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:120]))
    for x in sys.argv[1:]:run(pg,*x.split('@'))
