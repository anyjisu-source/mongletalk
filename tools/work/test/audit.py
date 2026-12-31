# 모든 학년·과목과 메뉴, 놀이를 열어 옛 요소를 센다
from playwright.sync_api import sync_playwright
from PIL import Image
import collections,json,sys
PROBE="""()=>{const o={art:[],cls:[],small:0};const vis=e=>{const r=e.getBoundingClientRect();return r.width>20&&r.height>20&&getComputedStyle(e).visibility!=='hidden'};for(const e of document.querySelectorAll('#app *,#sheet[open] *')){if(!vis(e))continue;for(const p of [null,'::before','::after']){const b=getComputedStyle(e,p).backgroundImage;const m=b.match(/art51\\/([a-z0-9-]+)/);if(m)o.art.push(m[1])}if(e.tagName==='IMG'&&/art51|img46|scene61\\/s\\d/.test(e.src))o.art.push('IMG '+e.src.split('/').pop())}
if(document.querySelector('.owl33'))o.cls.push('옛 부엉이');for(const [n,s] of [['옛 칠판','.stage32:not(:has(.tc74)),.class14,.board14'],['옛 수업틀','.room26,.class20,.work20'],['회색 이모지','']])if(s&&document.querySelector(s))o.cls.push(n);
const t=[...document.querySelectorAll('#app *,#sheet[open] *')].filter(e=>vis(e)&&[...e.childNodes].some(n=>n.nodeType===3&&/\\p{Extended_Pictographic}/u.test(n.data)&&!/[©®™↔↕↩↪▶◀☑✓✔★☆♥]/.test(n.data)));if(t.length)o.emo=[...new Set(t.map(e=>e.textContent.match(/\\p{Extended_Pictographic}/gu).join('')))].slice(0,8).join(' ');
o.art=[...new Set(o.art)];return o}"""
R=collections.OrderedDict();shots=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);cx=b.new_context(viewport={'width':1100,'height':860},service_workers='block');pg=cx.new_page();err=[];pg.on('pageerror',lambda e:err.append(str(e)[:120]))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    J=lambda x:pg.evaluate("a=>{document.querySelector('#sheet')?.open&&document.querySelector('#sheet').close();const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
    def look(n):
        pg.wait_for_timeout(260);o=pg.evaluate(PROBE)
        if o['art'] or o['cls'] or o.get('emo'):R[n]=o;pg.screenshot(path='/tmp/x.png');shots.append((n,Image.open('/tmp/x.png').convert('RGB').resize((330,258))))
    for g in range(12):
        J(f'me52:g{g}');J('home');look(f'홈 g{g}')
        for s in range(6):
            J('school20');J(f'subject20:{s}')
            if pg.evaluate("s=>!document.querySelector('.subj71 [data-a=\"subject20:'+s+'\"].on71')",s):continue
            look(f'학원 g{g} s{s}')
            a=pg.evaluate("[...document.querySelectorAll('.les71 [data-a]')].map(x=>x.dataset.a)[0]");J(a);look(f'수업 g{g} s{s} {a.split(":")[0]}');J('dismiss')
        for v in ('exam59','wrong59','month58','parent21'):J(v);look(f'{v} g{g}')
    for a in ('a0','a1','a1u','a2','a3','a4','a5'):
        J('me52:'+a)
        for v in ('home','lang59','road','talk','lobby','book','month58','open62:en','open65:g','open65:r','page10','chart','safari','quest','trace','glyphs','abc','zero','story19','lab19','coach19','mini17','townPage10','valleyGame','playroom9','phonics8','practice','puzzleView','diagnose','dictStart:12','learn47:6','start72:mole','start72:simon','start72:flip','start72:bingo','start72:shop','start72:train','islands17','play9:1','sort17','fun10:5','fun10:0','fun10:1','fun10:2','fun10:3','fun10:4','open70','voices','settings','gear'):
            try:J(v);look(f'{v} {a}');J('dismiss')
            except Exception as e:print('!',v,a,str(e)[:60]);pg.goto('http://localhost:8765/');pg.wait_for_timeout(600);J('me52:'+a)
    print('오류',set(err))
for n,o in R.items():print(n,'|',' '.join(o['cls']),'|',' '.join(o['art']),'|',o.get('emo',''))
json.dump([n for n,_ in shots],open('/tmp/w/audit.json','w'))
W=Image.new('RGB',(334*8,262*-(-len(shots)//8)),'gray')
for k,(n,i) in enumerate(shots):W.paste(i,((k%8)*334,(k//8)*262))
W.save('/tmp/r1.png');print(len(shots),W.size)
