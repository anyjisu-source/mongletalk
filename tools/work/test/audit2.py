# 언어공부: 메뉴에서 실제로 보이는 단추만 따라가며 화면을 모은다
from playwright.sync_api import sync_playwright
from PIL import Image
import json,re,sys
sys.path.insert(0,'/tmp/w');PROBE=open('/tmp/w/audit.py').read().split('PROBE="""')[1].split('"""')[0].replace('\\\\','\\')
SK=re.compile(r'^(dismiss|lang|me52|age|export|import|reset|delete|logout|print|undo|speak|say|sound|hear|listen|mic|rec|pause|theme|bright|home$|school20|profile|sync|paper|open46|study22|review60|next|prev)')
R={};S=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);cx=b.new_context(viewport={'width':1100,'height':860},service_workers='block');pg=cx.new_page();err=set();cur=['']
    pg.on('pageerror',lambda e:err.add(cur[0]+' '+str(e)[:110]));pg.on('dialog',lambda d:d.dismiss())
    CL="()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close())"
    def J(x):cur[0]=x;pg.evaluate(CL);pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
    def vis():return pg.evaluate("[...new Set([...document.querySelectorAll('#app [data-a],dialog[open] [data-a]')].filter(e=>e.getBoundingClientRect().width>5&&!e.disabled).map(e=>e.dataset.a))]")
    def look(n):
        pg.wait_for_timeout(230);v=pg.evaluate("()=>{const d=[...document.querySelectorAll('dialog[open]')];for(const x of d)if(/Speech/.test(x.textContent)&&!/학습 설정/.test(x.textContent))x.close()}");o=pg.evaluate(PROBE)
        if o['art'] or o['cls'] or o.get('emo'):R[n]=o
        pg.screenshot(path='/tmp/x.png');S.append((n,Image.open('/tmp/x.png').convert('RGB').resize((330,258))))
    for a in sys.argv[1:]:
        pg.goto('http://localhost:8765/');pg.evaluate("localStorage.clear()");pg.goto('http://localhost:8765/');pg.wait_for_timeout(700);J('me52:'+a);seen=set()
        J('lang59');q=[(['lang59'],x) for x in vis()];look(a+' lang59');n=0
        while q and n<70:
            path,x=q.pop(0);k=re.sub(r'[\d,.@-]+$','#',x)
            if k in seen or SK.match(x):continue
            seen.add(k);n+=1
            try:
                if len(path)==1:J('dismiss');J('lang59')
                J(x);look(f'{a} {x}')
                if len(path)<2:q+=[(path+[x],y) for y in vis()]
            except Exception as e:print('!',x,str(e)[:80]);pg.goto('http://localhost:8765/');pg.wait_for_timeout(600)
        print(a,n,flush=True)
    print('오류',*err,sep='\n ')
for n,o in R.items():print(n,'|',' '.join(o['cls']),'|',' '.join(o['art']),'|',o.get('emo',''))
json.dump([n for n,_ in S],open(f'/tmp/w/audit2.json','w'))
W=Image.new('RGB',(334*8,262*-(-len(S)//8)),'gray')
for k,(n,i) in enumerate(S):W.paste(i,((k%8)*334,(k//8)*262))
W.save('/tmp/r2.png');print(len(S),W.size)
