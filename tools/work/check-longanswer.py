from playwright.sync_api import sync_playwright
def r(route):
    s=open('/home/claude/mongletalk/app8.js').read().replace("const gd77=window.gd77=","window.__x={get k(){return kor46},get b(){return bank54},u:(g,s)=>plan22(g,s)};const gd77=window.gd77=",1);route.fulfill(body=s,content_type='text/javascript')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(service_workers='block').new_page();pg.on('pageerror',lambda e:print('!',str(e)[:200]));pg.route('**/app8.js*',r);pg.goto('http://localhost:8765/');pg.wait_for_timeout(1500)
    import json
    L=pg.evaluate(r"""()=>{const {k}=__x,pl=s=>{const t=document.createElement('template');t.innerHTML=String(s);return t.content.textContent.replace(/\s+/g,' ').trim()},out={};let n=0;const all=new Set;
    for(let s=0;s<6;s++)for(let g=0;g<12;g++)for(let t=0;t<2;t++)for(let i=0;i<14;i++)for(let r=0;r<10;r++){const key=(s*100+g*2+t)+'.'+i;const x=k.paper(key);if(!x)break;for(const q of x.items){const o=[q.a,...q.w].map(pl),L=o.map(y=>y.length);all.add(key+pl(q.q)+pl(q.art)+o[0]);if(L[0]>12&&L[0]>1.5*Math.max(...L.slice(1))){const id=key+'|'+pl(q.q)+'|'+o[0];(out[id]??={key,q:pl(q.q),art:pl(q.art).slice(0,80),o,n:0}).n++}}}
    return [all.size,Object.values(out)]}""");json.dump(L[1],open('/tmp/w/long.json','w'),ensure_ascii=False);print(L[0],len(L[1]))
    from collections import Counter
    C=Counter((x['key'].split('.')[0][:-2] or '0',x['q'][:26]) for x in L[1]);[print(v,k) for k,v in C.most_common(45)];print(Counter(int(x['key'].split('.')[0])//100 for x in L[1]))
