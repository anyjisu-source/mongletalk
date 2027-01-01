# 바꾸기 전(8792)과 지금(8790)을 나란히 띄워 스타일 차례, 저장 기록, 화면 내용이 같은지 대조한다. 켜는 법은 gz.py
import sys,json,re
from playwright.sync_api import sync_playwright
INIT="let _s=7;Math.random=()=>{_s=(_s*16807)%2147483647;return _s/2147483647};window.__seed=()=>{_s=7};"
CL="a=>{window.__seed();const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}"
T="()=>{const c=e=>e.innerHTML.replace(/\\?v=[\\w.]+/g,'').replace(/id=\"clock\">[\\d:]*/g,'').replace(/blob:[^\"')]+/g,'').replace(/<button data-a=\"[^\"]*\" style=\"display: none;\"><\\/button>/g,'');return [c(document.querySelector('#app')),[...document.querySelectorAll('dialog[open]')].map(c).join('§'),document.querySelector('#toast')?.innerText||'']}"
acts=['home','school20','lang59','road','talk','lobby','book','chart','month58','open62:en','open62:ja','open65:g','open65:r','kanji70','glyphs','exam59','wrong59','parent21','find63','all63','settings','voices','people','level59','grade24','plan52','games10','menu72','cards17','exam54','prep21','mock59','voca62','store69','lab41','exam21','review21']
def state(grade):
    return None
def run(port,saved):
    g=b.new_context(viewport={'width':820,'height':1180},service_workers='block',reduced_motion='reduce');g.add_init_script(INIT);
    if saved:g.add_init_script("if(!localStorage['mongle.daily.v1'])localStorage['mongle.daily.v1']="+json.dumps(saved))
    p=g.new_page();E=[];p.on('pageerror',lambda e:E.append(str(e)[:160]));p.clock.install(time=1798790000000);p.goto(f'http://localhost:{port}/');p.clock.run_for(3000);p.wait_for_function('window.ready81',timeout=60000);p.clock.run_for(3000)
    D={'머리':p.evaluate("[...document.head.querySelectorAll('style,link[rel=stylesheet]')].map(x=>x.tagName+(x.textContent||x.href.replace(/.*\\//,'').replace(/\\?.*/,'')))"),'기록':p.evaluate("localStorage['mongle.daily.v1']")}
    def snap(k):
        p.clock.run_for(700);D[k]=p.evaluate(T)
    for age in ('a0','a1','a1u','a2','a3','a4','a5','g0','g2','g4','g7','g10'):
        p.evaluate(CL,'me52:'+age);D[age]=p.evaluate(T)
        for a in acts:
            p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");p.evaluate(CL,a);snap(age+' '+a)
        p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
        if age[0]=='g':
            for s in range(6):
                p.evaluate(CL,'school20');p.evaluate(CL,'subject20:%d'%s);snap(age+' 과목%d'%s)
                A=p.evaluate("[...new Set([...document.querySelectorAll('#app [data-a]')].map(x=>x.dataset.a))].filter(a=>!/^(home|school20|lang59|settings|voices|find63|grade24|people|go52|subject20|term27)/.test(a)).slice(0,14)")
                for a in A:
                    p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");p.evaluate(CL,'school20');p.evaluate(CL,'subject20:%d'%s);p.evaluate(CL,a);snap(age+' %d %s'%(s,a))
                p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())")
    D['끝 기록']=p.evaluate("localStorage['mongle.daily.v1']");g.close();return D,E
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);saved=None
    for r in range(2):
        (A,ea),(B,eb)=run(8792,saved),run(8790,saved)
        d=[k for k in A if A[k]!=B.get(k)];print('돌림',r+1,'비교',len(A),'다름',len(d),d[:12],'| 오류 전',len(ea),'지금',len(eb),eb[:3])
        for k in d[:5]:
            x,y=json.dumps(A[k],ensure_ascii=False),json.dumps(B.get(k),ensure_ascii=False);i=next((i for i,(u,v) in enumerate(zip(x,y)) if u!=v),min(len(x),len(y)));print('  ',k,len(x),len(y),'\n     전',x[max(0,i-70):i+110],'\n     후',y[max(0,i-70):i+110])
        saved=A['끝 기록']
