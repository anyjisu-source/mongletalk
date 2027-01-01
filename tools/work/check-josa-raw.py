# 모든 수업 글을 만들어 날것 조사와 한글 낱말 뒤 틀린 조사를 찾는다
from playwright.sync_api import sync_playwright
def r(route):
    s=open('/home/claude/mongletalk/app8.js').read().replace("const gd77=window.gd77=","window.__x={get k(){return kor46}};const gd77=window.gd77=",1);route.fulfill(body=s,content_type='text/javascript')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(service_workers='block').new_page();pg.on('pageerror',lambda e:print('!',str(e)[:200]));pg.route('**/app8.js*',r);pg.goto('http://localhost:8765/');pg.wait_for_timeout(1500)
    print(pg.evaluate(r"""()=>{const k=__x.k,out={},keys=Object.keys(k);let n=0
    const chk=(key,s)=>{s=String(s).replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]+>/g,'').replace(/[\u2060\u00a0]/g,m=>m==='\u2060'?'':' ');n++
      for(const m of s.matchAll(/.{0,14}(\(으\)로|을\(를\)|이\(가\)|은\(는\)|과\(와\)|와\(과\)|를\(을\)).{0,8}/g))(out['날것 '+m[1]]??=[]).push(key+' '+m[0])
      for(const m of s.matchAll(/‘([^’]{1,14})’(을|를|은|는|이|가|과|와|으로|로)(?=[ .,])/g)){const c=m[1].at(-1);if(!/[가-힣]/.test(c))continue;const f=(c.charCodeAt(0)-44032)%28,w=m[2],ok=w==='로'?f===0||f===8:w==='으로'?f>0&&f!==8:/[을은이과]/.test(w)?f>0:f===0;if(!ok)(out['틀림 '+w]??=[]).push(key+' '+m[0])}}
    const walk=(key,x,d=0)=>{if(d>6||x==null)return;if(typeof x==='string')chk(key,x);else if(Array.isArray(x))x.forEach(y=>walk(key,y,d+1));else if(typeof x==='object')for(const a in x)walk(key,x[a],d+1)}
    for(let s=0;s<6;s++)for(let g=0;g<12;g++)for(let t=0;t<2;t++)for(let i=0;i<14;i++){const key=(s*100+g*2+t)+'.'+i;for(let z=0;z<2;z++){let x;try{x=k.paper(key)}catch{break}if(!x)break;walk(key,x.items)}}
    return keys.join(' ')+'\n'+n+'\n'+Object.entries(out).map(([a,l])=>a+' '+l.length+'\n  '+[...new Set(l)].slice(0,12).join('\n  ')).join('\n')}"""))
