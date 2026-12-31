# 흐린 글자·작은 글자·작은 버튼 검사: aud.py <view> <c|f|h|all>
import sys,json,collections
from playwright.sync_api import sync_playwright
V={'phone':(390,844),'small':(360,640),'tabP':(820,1180),'pc':(1440,900)}
w,h=V[sys.argv[1]];K=sys.argv[2]
LANG=['lang59','road','talk','lobby','book','month58','chart','cards17','saved17','glyphs','open62','settings','voices','exam21','avatar17','map17','diagnose','plan52','parent21']
SCH=['school20','exam59','wrong59','month58','plan52','parent21','subject20:1','subject20:2','subject20:3','subject20:4','subject20:5','subject20:0']
JS="""()=>{const out=[];const P=c=>{const m=c.match(/[\\d.]+/g).map(Number);if(c.startsWith('color(srgb'))return [m[0]*255,m[1]*255,m[2]*255,m[3]??1];return [m[0],m[1],m[2],m[3]??1]};
const L=c=>{const f=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]};
const bg=e=>{let st=[];for(let x=e;x;x=x.parentElement){const s=getComputedStyle(x);if(s.backgroundImage!=='none'&&!/^linear-gradient/.test(s.backgroundImage))return null;if(/^linear/.test(s.backgroundImage)){const m=s.backgroundImage.match(/rgba?\\([^)]*\\)|color\\(srgb[^)]*\\)/g);if(m){const c=P(m[0]);if(c[3]>.9){st.push(c);break}}}const c=P(s.backgroundColor);if(c[3]>0){st.push(c);if(c[3]===1)break}}let r=[255,255,255];for(const c of st.reverse())r=r.map((v,i)=>v*(1-c[3])+c[i]*c[3]);return r};
const root=document.querySelector('#sheet[open]')||document.body;
const vis=e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return false;for(let x=e;x;x=x.parentElement){const s=getComputedStyle(x);if(s.opacity<.35||s.visibility==='hidden')return false}return true};
const sig=e=>{let a=[];for(let x=e,i=0;x&&x!==document.body&&i<4;x=x.parentElement,i++)a.unshift(x.tagName.toLowerCase()+(typeof x.className==='string'&&x.className.trim()?'.'+x.className.trim().split(/\\s+/).join('.'):''));return a.join('>')};
const tw=document.createTreeWalker(root,4);let n;while(n=tw.nextNode()){const t=n.data.trim(),e=n.parentElement;if(!t||!e||/^(STYLE|SCRIPT)$/.test(e.tagName)||!vis(e))continue;const s=getComputedStyle(e),z=parseFloat(s.fontSize),b=bg(e);out.push(['f',Math.round(z*10)/10,sig(e),t.slice(0,24)]);if(!b||/[\\u{1F300}-\\u{1FAFF}]/u.test(t))continue;const c=P(s.color),fc=[0,1,2].map(i=>c[i]*c[3]+b[i]*(1-c[3])),a=L(fc),d=L(b),k=(Math.max(a,d)+.05)/(Math.min(a,d)+.05),big=z>=24||z>=18.66&&s.fontWeight>=700;if(k<(big?3:4.5)&&!e.closest(':disabled'))out.push(['c',Math.round(k*100)/100,sig(e),t.slice(0,24),s.color])}
for(const e of root.querySelectorAll('button,a[href],input:not([type=hidden]),select,summary')){if(!vis(e))continue;const r=e.getBoundingClientRect();if(r.height<43.5)out.push(['h',Math.round(r.height),sig(e),(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,20)])}
return out}"""
cnt=collections.OrderedDict();fs=collections.Counter()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for who,pages in [('a5',LANG),('a2',LANG),('a0',LANG),('g0',SCH),('g4',SCH),('g10',SCH)]:
        pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page()
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(400);J('me52:'+who);pg.wait_for_timeout(150)
        for x in ['home']+pages:
            try:J(x)
            except Exception as e:print('ERR',who,x,str(e)[:80]);continue
            pg.wait_for_timeout(130)
            for r in pg.evaluate(JS):
                if r[0]=='f':fs[r[1]]+=1
                if r[0]=='f' and r[1]>=13:continue
                if K!='all' and r[0]!=K:continue
                k=(r[0],r[2],r[4] if len(r)>4 else '');cnt.setdefault(k,[0,r[1],r[3],who+'/'+x]);cnt[k][0]+=1;cnt[k][1]=min(cnt[k][1],r[1])
            if pg.evaluate("!!document.querySelector('#sheet[open]')"):pg.evaluate("document.querySelector('#sheet').close()")
for k,v in sorted(cnt.items(),key=lambda x:(x[0][0],-x[1][0])):print(k[0],v[0],v[1],k[1][-150:],'|',v[2],'|',k[2],'|',v[3])
print('크기 종류',len(fs),sorted(fs.items()))
