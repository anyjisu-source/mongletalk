# 한자: 240자 모두 열어 획 그림, 넘침, 확인 문제를 세 기기에서 확인. 글자꼴과 획 그림을 나란히 찍는다(/tmp/w/kj_sheet.png)
from playwright.sync_api import sync_playwright
CL="a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}"
BAD="""()=>{const o=[];const r=document.querySelector('dialog[open]')||document.querySelector('#app main');if(document.documentElement.scrollWidth>innerWidth+2)o.push('옆 넘침');for(const e of r.querySelectorAll('b,strong,span,small,button,dd,h2,li')){const b=e.getBoundingClientRect();if(b.width&&(b.right>innerWidth+2||b.left<-2))o.push('밖 '+e.textContent.slice(0,20));if(e.scrollWidth>e.clientWidth+2&&e.clientWidth&&getComputedStyle(e).display!=='inline')o.push('잘림 '+e.textContent.slice(0,20))}if(/undefined|NaN/.test(r.innerText))o.push('기호');return [...new Set(o)]}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);n=0;bad=[];E=[]
    for w,h in ((390,844),(820,1180),(1440,900)):
        g=b.new_context(viewport={'width':w,'height':h},service_workers='block',reduced_motion='reduce').new_page();g.on('pageerror',lambda e:E.append(str(e)[:150]));g.goto('http://localhost:8765/');g.wait_for_function('window.ready81');g.evaluate("S.lang='ja'")
        def see(k):
            global n
            n+=1;r=g.evaluate(BAD);r and bad.append((w,k,r[:3]))
        g.evaluate(CL,'kanji70');see('목록');g.evaluate(CL,'part70:1');g.wait_for_timeout(300);see('목록2');g.screenshot(path=f'/tmp/w/k_list_{w}.png')
        for i in range(240):
            g.evaluate(CL,f'open70:{i}');see(i)
            k=g.evaluate("[document.querySelectorAll('.pad70 path').length,document.querySelector('.tell70').textContent]")
            if k[0]<2:bad.append((i,'획 없음',k))
            if i==166:g.wait_for_timeout(2500);g.screenshot(path=f'/tmp/w/k_one_{w}.png')
        for q in range(24):
            g.evaluate(CL,f'quiz70:{q}')
            for j in range(10):
                see((q,j));m=g.evaluate("()=>{const o=[...document.querySelectorAll('dialog [data-a^=\"pick70\"]')].map(x=>x.innerText);return o.length&&new Set(o).size!==o.length?o.join('|'):''}");m and bad.append(('보기 겹침',q,m));g.evaluate(CL,'pick70:0');see((q,j,'답'));g.evaluate(CL,'step70')
            see((q,'끝'));g.evaluate(CL,'close70')
    print('본 화면',n,'문제',len(bad),bad[:10],'오류',E[:3])
    g.set_viewport_size({'width':1500,'height':1000});g.set_content("<body style='margin:8px;display:grid;grid-template-columns:repeat(20,1fr);gap:4px;font:46px \"Noto Sans CJK JP\"'></body>")
    K=open('/home/claude/mongletalk/kanji70-data.js',encoding='utf8').read();K2=open('/home/claude/mongletalk/kanji70-data2.js',encoding='utf8').read();g.evaluate("([a,b])=>{new Function('window',a)(window);new Function('window',b)(window);document.body.innerHTML=KANJI70.list.split('\\n').slice(120).map(x=>'<div style=\"border:1px solid #ccc;text-align:center;line-height:1.1\" lang=ja>'+x[0]+'<svg viewBox=\"0 0 109 109\" width=62 fill=none stroke=\"#176b63\" stroke-width=5>'+KANJI70.ink[x[0]].split('|').map(d=>'<path d=\"'+d+'\"/>').join('')+'</svg></div>').join('')}",[K,K2]);g.screenshot(path='/tmp/w/kj_sheet.png',full_page=True)
