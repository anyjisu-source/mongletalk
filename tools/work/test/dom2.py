import sys
from playwright.sync_api import sync_playwright
g,sub=sys.argv[1:3]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':1440,'height':900},service_workers='block').new_page()
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(800)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
    for x in ['me52:'+g]+sub.split(','):J(x)
    pg.wait_for_timeout(400)
    print(pg.evaluate("""()=>{const o=[];const w=(e,d)=>{if(d>7||['svg','IMG'].includes(e.tagName))return;const r=e.getBoundingClientRect();const own=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent.trim()).join('').slice(0,30);o.push('  '.repeat(d)+e.tagName.toLowerCase()+(e.className&&e.className.baseVal===undefined?'.'+e.className.trim().replace(/\\s+/g,'.'):'')+(e.dataset.a?' ['+e.dataset.a+']':'')+' '+Math.round(r.x)+','+Math.round(r.y)+' '+Math.round(r.width)+'x'+Math.round(r.height)+(own?' "'+own+'"':''));[...e.children].forEach(c=>w(c,d+1))};w(document.querySelector('#app main'),0);return o.join('\\n')}"""))
