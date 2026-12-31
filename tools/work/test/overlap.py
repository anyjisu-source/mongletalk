# 겹침 검사: 선생님 그림이 글·상자·단추를 가리는지, 글끼리 겹치는지 잰다. 사용: overlap.py [넓이x높이 ...]
from playwright.sync_api import sync_playwright
import sys,os
G=[int(x) for x in os.environ.get('G','0,1,2,3,4,5,6,7,8,9,10,11').split(',')]
P=r"""()=>{const root=[...document.querySelectorAll('dialog[open]')].pop()||document.querySelector('#app'),out=[],vis=e=>e.checkVisibility({contentVisibilityAuto:true,opacityProperty:true,visibilityProperty:true})&&!e.closest('.sr63');const clip=(q,e)=>{let l=q.left,t=q.top,r=q.right,b=q.bottom;for(let p=e;p&&p!==document.documentElement;p=p.parentElement){const c=getComputedStyle(p);if(p!==e||!(e instanceof SVGElement))if(/auto|scroll|hidden|clip/.test(c.overflowX+c.overflowY)&&!(p instanceof SVGElement)){const k=p.getBoundingClientRect();l=Math.max(l,k.left);r=Math.min(r,k.right);t=Math.max(t,k.top);b=Math.min(b,k.bottom)}if(c.position==='fixed')break}return {left:l,top:t,right:r,bottom:b,width:r-l,height:b-t}};
const boxes=[];const tw=document.createTreeWalker(root,4);let n;while(n=tw.nextNode()){if(!n.data.trim()||!n.parentElement||!vis(n.parentElement)||n.parentElement.closest('script,style,textarea,select,option'))continue;const r=document.createRange();r.selectNodeContents(n);for(const z of r.getClientRects()){const q=clip(z,n.parentElement);if(q.width>3&&q.height>3)boxes.push({t:n.data.trim().slice(0,14),q,e:n.parentElement,k:'글'})}}
const shp=[...root.querySelectorAll('.part33 rect,.fig73,button,img:not(.tc74),photo-61,video,.scn61')].filter(e=>vis(e)&&e.getBoundingClientRect().width>8).map(e=>({t:e.tagName+'.'+(e.getAttribute('class')||''),q:clip(e.getBoundingClientRect(),e),e,k:'그림'}));
const hit=(a,b,m)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>m&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>m;
for(const t of root.querySelectorAll('.tc74')){const r=clip(t.getBoundingClientRect(),t);if(!r.width||!vis(t))continue;const w=Math.min(r.width,r.height*t.naturalWidth/t.naturalHeight||r.width),x=(r.left+r.right)/2,b={left:x-w/2,right:x+w/2,top:r.top,bottom:r.bottom};for(const o of [...boxes,...shp])if(!o.e.contains(t)&&hit(b,o.q,3)){out.push('선생님×'+o.t);break}}
for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];if(a.e===b.e||a.e.closest('ruby')&&b.e.closest('ruby')||a.e.closest('svg')&&b.e.closest('svg')&&0)continue;const m=Math.min(a.q.height,b.q.height)*.32;if(Math.min(a.q.right,b.q.right)-Math.max(a.q.left,b.q.left)>4&&Math.min(a.q.bottom,b.q.bottom)-Math.max(a.q.top,b.q.top)>m){const f=e=>{for(;e;e=e.parentElement)if(getComputedStyle(e).position==='fixed'||getComputedStyle(e).position==='sticky')return 1;return 0};if(f(a.e)===f(b.e))out.push('글×글 '+a.t+' / '+b.t)}}
return [...new Set(out)].slice(0,5)}"""
def run(size):
    w,h=size;bad=0;cnt=0
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:140]))
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(900)
        def J(x):pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove();document.querySelectorAll('dialog[open]').forEach(d=>{if(/Speech 키/.test(d.textContent))d.close()})}",x)
        def chk(n,t=130):
            nonlocal bad,cnt;pg.wait_for_timeout(t);cnt+=1;r=pg.evaluate(P)
            if r:bad+=1;pg.screenshot(path=f'/tmp/ov_{w}_{bad}.png');print(w,n,'|',' ; '.join(r),flush=True)
        for g in G:
            J(f'me52:g{g}')
            for s in range(6):
                J('dismiss');J('school20');J(f'subject20:{s}')
                if pg.evaluate("s=>!document.querySelector('.subj71 [data-a=\"subject20:'+s+'\"].on71')",s):continue
                chk(f'학원 g{g} s{s}',60)
                A=pg.evaluate("[...document.querySelectorAll('.les71 [data-a]')].map(x=>x.dataset.a).slice(0,3)")
                for a in A[:1 if s!=4 else 2]:
                    if a.startswith('open46'):
                        J(a);chk(f'{a} 표지',200);J('begin46');pg.wait_for_timeout(80);last=None
                        for k in range(9):
                            chk(f'{a} {k}',110)
                            x=pg.evaluate("()=>{const o=[...document.querySelectorAll('dialog[open] [data-a^=\"pick46\"],dialog[open] [data-a^=\"tap46\"]')].filter(e=>!e.disabled);const n=[...document.querySelectorAll('dialog[open] [data-a^=\"next46\"]')].find(e=>!e.disabled);return (n||o[0])?.dataset.a}")
                            if not x:break
                            J(x)
                    else:
                        J(a)
                        for m in range(4):
                            chk(f'{a} 단계{m}',160)
                            if m<2:
                                N=pg.evaluate("document.querySelectorAll('.ticks32 *').length")
                                for f in range(min(N,8)):
                                    J('next32') if pg.evaluate("!!document.querySelector('[data-a=next32]')") else J(f'show32:{f}');chk(f'{a} 단계{m} 장면{f}',70)
                            if m<3:J(f'panel24:{m+1}')
        for a in ('a0','a1','a2','a5'):
            J('me52:'+a)
            for l in ('0','7'):
                J('dismiss');J('learn47:'+l);chk(f'회화 {a} {l}',200)
                for k in range(9):
                    x=pg.evaluate("()=>{const q=[...document.querySelectorAll('dialog[open] [data-a],#app .t47 [data-a]')].filter(e=>!e.disabled&&e.offsetWidth);return (q.find(e=>/^next47/.test(e.dataset.a))||q.find(e=>/^pick47/.test(e.dataset.a)))?.dataset.a}")
                    if not x:break
                    J(x);chk(f'회화 {a} {l} {k}',110)
    print(w,h,'화면',cnt,'겹침',bad)
for a in sys.argv[1:] or ['1440x900','1024x768','390x844']:run(tuple(map(int,a.split('x'))))
