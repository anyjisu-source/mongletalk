# 새 단원 12개를 처음부터 끝까지 넘기며 겹침, 잘림, 오류를 보고 몇 장은 찍는다
import sys
from playwright.sync_api import sync_playwright
from PIL import Image
L=open("/home/claude/mongletalk/tools/work/test/lap.js").read()
CL="a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}"
J="""()=>{const o=[],s=document.querySelector('#sheet');if(!s?.open)return ['닫힘'];const r=s.getBoundingClientRect();if(s.scrollWidth-s.clientWidth>2)o.push('가로 '+(s.scrollWidth-s.clientWidth));
for(const e of s.querySelectorAll('p,li,h1,h2,h3,td,th,b,button')){const c=getComputedStyle(e);if(c.overflow==='hidden'&&e.scrollWidth-e.clientWidth>3&&e.textContent.trim())o.push('잘림 '+e.textContent.trim().slice(0,20))}
if(/undefined|NaN|\\[object/.test(s.innerText))o.push('이상한 글 '+s.innerText.match(/.{0,20}(undefined|NaN|\\[object).{0,20}/)[0]);return o}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);n=bad=0;S=[]
    for W in ((390,844),(820,1180),(1440,900)):
        pg=b.new_context(viewport={'width':W[0],'height':W[1]},service_workers='block',reduced_motion='reduce').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:120]));pg.goto('http://localhost:8765/');pg.wait_for_function('window.ready81')
        for ix in range(12,24):
            pg.evaluate(CL,'me52:g%d'%(ix//2));pg.evaluate(CL,'subject20:0');pg.evaluate(CL,'term27:%d'%(ix%2));pg.wait_for_timeout(60);pg.evaluate(CL,'unit71:5');k=[a for a in pg.evaluate("[...document.querySelectorAll('[data-a^=\"open46:\"]')].map(x=>x.dataset.a)")]
            for l in range(3):
                pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");
                pg.evaluate(CL,'open46:%d.5-%d'%(ix,l));pg.evaluate("document.querySelector('[data-a=\"begin46\"]')?.click()")
                for i in range(30):
                    pg.wait_for_timeout(45)
                    if not pg.evaluate("!!document.querySelector('#sheet .s46')"):break
                    n+=1;o=pg.evaluate(J)+(pg.evaluate(L) if W[0]!=820 else [])
                    if o:bad+=1;print(W[0],ix,l,i,o[:3])
                    if W[0]!=820 and ix in (13,20,22) and l in (0,2) and i==1:pg.wait_for_timeout(700);f='/tmp/w/nn%d.png'%len(S);pg.screenshot(path=f);S.append(f)
                    pg.evaluate("document.querySelector('[data-a=\"pick46:0\"]')?.click();document.querySelector('[data-a=\"next46\"]')?.click()")
    print('본 화면',n,'문제',bad)
    A=[Image.open(f) for f in S];P=[x for x in A if x.width<500];Q=[x.resize((960,600)) for x in A if x.width>500]
    C=Image.new('RGB',(400*len(P),860+610*((len(Q)+1)//2)),'gray')
    for i,x in enumerate(P):C.paste(x,(400*i,0))
    for i,x in enumerate(Q):C.paste(x,(970*(i%2),855+610*(i//2)))
    C.save('/tmp/w/new.png')
