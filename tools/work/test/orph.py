# 한 줄에 한두 글자만 남는 곳 찾기: 회화 수업 설명·뜻·대화 (python3 orph.py 첫 끝 폭)
import sys
from playwright.sync_api import sync_playwright
CL="a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}"
J="""()=>{const o=[];for(const e of document.querySelectorAll('#sheet .note47>div>span,#sheet .note47>span,#sheet .note47 span,#sheet .t47 p,#sheet .t47 em,#sheet .t47 strong,#sheet .t47 h2')){if(e.querySelector('button,p,span')||!e.checkVisibility())continue;
const w=document.createTreeWalker(e,4),L=new Map;let n;while(n=w.nextNode()){if(n.parentElement.closest('rt'))continue;for(let i=0;i<n.data.length;i++){if(/\\s|\\u2060/.test(n.data[i]))continue;const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+1);const b=r.getBoundingClientRect();if(!b.width)continue;const y=Math.round((b.top+b.height/2)/14);let k=[...L.keys()].find(q=>Math.abs(q-y)<=1)??y;L.set(k,(L.get(k)||'')+n.data[i])}}
const ls=[...L.values()];if(ls.length>1)for(const t of ls)if(t.replace(/[^가-힣A-Za-zぁ-んァ-ヶ一-龯0-9]/g,'').length<3)o.push(t+' ← '+e.textContent.slice(0,40))}return [...new Set(o)]}"""
a,z,W=map(int,sys.argv[1:4])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport={'width':W,'height':844 if W<500 else 1100},service_workers='block',reduced_motion='reduce').new_page();g.goto('http://localhost:8765/');g.wait_for_function('window.ready81');n=0
    for lang in('en','ja'):
        g.evaluate(CL,'me52:a3');g.evaluate(CL,'lang59');g.evaluate(CL,'lang52:'+lang)
        for i in range(a,z+1):
            g.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");g.evaluate(CL,'learn47:%d'%i)
            for k in (0,1,2,3,4,6):
                g.evaluate("k=>document.querySelectorAll('#sheet .nav47 button')[k]?.click()",k);g.wait_for_timeout(20)
                for t in g.evaluate(J):n+=1;print(lang,i,k,t)
    print('모두',W,n)
