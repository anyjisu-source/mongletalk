# 한자 위 읽는 법이 옆 글자 위로 조금 나오는 것은 원래 모양이라 뺀다
# 회화 과를 세 기기에서 영어·일본어로 처음부터 끝까지 넘기며 겹침, 잘림, 오류를 본다. python3 talk.py 연령(a4) 첫번호 끝번호
import sys
from playwright.sync_api import sync_playwright
from PIL import Image
L=open("/home/claude/mongletalk/tools/work/test/lap.js").read()
CL="a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}"
J="""()=>{const o=[],s=document.querySelector('#sheet');if(!s?.open)return ['닫힘'];if(s.scrollWidth-s.clientWidth>2)o.push('가로 '+(s.scrollWidth-s.clientWidth));
for(const e of s.querySelectorAll('p,li,h1,h2,h3,strong,b,button')){const c=getComputedStyle(e);if(c.overflow==='hidden'&&e.scrollWidth-e.clientWidth>3&&e.textContent.trim())o.push('잘림 '+e.textContent.trim().slice(0,20))}
if(/undefined|NaN|\\[object|[{}]/.test(s.innerText))o.push('이상한 글 '+s.innerText.match(/.{0,20}(undefined|NaN|\\[object|[{}]).{0,20}/)[0]);for(const g of s.querySelectorAll('img'))if(g.complete&&!g.naturalWidth)o.push('그림 없음 '+g.src);return o}"""
age,a,z=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);SH=[a+4,a+13,a+22]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);n=bad=0;S=[]
    for W in ((390,844),(820,1180),(1440,900)):
        pg=b.new_context(viewport={'width':W[0],'height':W[1]},service_workers='block',reduced_motion='reduce').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:120]));pg.goto('http://localhost:8765/');pg.wait_for_function('window.ready81');pg.evaluate(CL,'me52:'+age);pg.evaluate(CL,'lang59')
        for lang in ('en','ja'):
            pg.evaluate(CL,'lang52:'+lang)
            for i in range(a,z+1):
                pg.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close())");pg.evaluate(CL,'learn47:%d'%i)
                for k in range(7):
                    pg.evaluate("k=>document.querySelectorAll('#sheet .nav47 button')[k]?.click()",k);pg.wait_for_timeout(60);n+=1
                    o=pg.evaluate(J)+[x for x in pg.evaluate(L) if '/RUBY]' not in x and '[RUBY/' not in x and '[RT/tail47]' not in x]
                    if o:bad+=1;print(W[0],lang,i,k,o[:3])
                    if W[0]!=820 and i in SH and k in (0,1,4) and (lang=='ja')==(i==SH[1]):pg.wait_for_timeout(600);f='/tmp/w/tt%d.png'%len(S);pg.screenshot(path=f);S.append(f)
    print('본 화면',n,'문제',bad)
A=[Image.open(f) for f in S];P=[x for x in A if x.width<500];Q=[x.resize((960,600)) for x in A if x.width>500]
C=Image.new('RGB',(max(400*len(P),2910),860+610*((len(Q)+2)//3)),'gray')
for i,x in enumerate(P):C.paste(x,(400*i,0))
for i,x in enumerate(Q):C.paste(x,(970*(i%3),855+610*(i//3)))
C.save('/tmp/w/talk.png')
