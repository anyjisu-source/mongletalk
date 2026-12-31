import sys
from playwright.sync_api import sync_playwright
a,z=int(sys.argv[1]),int(sys.argv[2])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':1980,'height':1200},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]));pg.on('console',lambda m:print(m.text[:200]) if m.type=='error' and 'net::' not in m.text else None)
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1200)
    pg.evaluate("""([a,z])=>{let h='<section class="s46"><div class="page46" style="display:grid;grid-template-columns:repeat(9,1fr);gap:10px;border-image:none;background:#0b4a2c;font-size:14px">';let n=0;for(let ix=a;ix<=z;ix++)(window.SUBJ57[ix]||[]).forEach((u,i)=>u.k.forEach((k,j)=>{h+='<div class="board46" style="min-height:0;padding:2px;zoom:.62;border:1px solid #fff3"><b style="font-size:19px;color:#ffe27a">'+ix+'.'+i+' '+k[0].replace(/[{}^_]/g,'')+'</b>'+(window.math73.fig(k[3],g=>{const [t,...r]=g.split('|');return '<p style="font-size:20px">['+t+'] '+r.join(' / ')+'</p>'})||'<b>그림 없음!</b>')+'</div>'}));document.body.innerHTML=h+'</div></section>'}""",[a,z])
    pg.wait_for_timeout(900);pg.screenshot(path='/tmp/r1.png',full_page=True)
