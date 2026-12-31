from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for w,h,v in ((390,844,'phone'),(1440,900,'pc')):
        pg=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(700)
        if v=='phone':
            print(pg.evaluate("""()=>{const M=window.MATH54,o=[];for(const k of Object.keys(M))M[k].forEach((f,i)=>{for(let n=0;n<200;n++){let x;try{x=f()}catch(e){o.push(k+i+e.message);break}if(!x||x[1]===undefined||typeof x[1]==='number'&&!Number.isFinite(x[1])){o.push(k+' '+i+' '+JSON.stringify(x));break}if(x[3]?.w&&x[3].w.some(y=>String(y)===String(x[1]))){o.push('보기 겹침 '+k+i);break}}});return [Object.keys(M).length,o,M['8-1-3'].map(f=>{const x=f();return x[0]+' → '+x[1]+' / '+x[2]})]}"""))
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;x.style.display='none';document.body.append(x);x.click();x.remove()}",x)
        J('me52:g8');J('school20');J('subject20:2');J('term27:1');pg.wait_for_timeout(200)
        print([t for t in pg.inner_text('#app').split('\n') if '산포도' in t or '상자' in t][:4])
        J('tutor36:273');pg.wait_for_timeout(200);print('집중',pg.inner_text('#sheet')[:160].replace('\n',' '));pg.screenshot(path=f'/tmp/x_{v}_4.png');J('dismiss');pg.wait_for_timeout(100);J('study22:8-2-1-3-1');pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/x_{v}_3.png',full_page=True);J('school20');J('study22:8-2-1-3-0');pg.wait_for_timeout(400);pg.screenshot(path=f'/tmp/x_{v}_0.png',full_page=True);print('빠진 자료' if '불러오지 못' in pg.inner_text('#app') else '수업 자료 있음')
        J('learned22');pg.wait_for_timeout(200);pg.locator('.data63').scroll_into_view_if_needed();pg.screenshot(path=f'/tmp/x_{v}_3.png');J('learned22');pg.wait_for_timeout(200);print(pg.inner_text('#app')[:120].replace('\n',' '))
        n=0
        for lv in range(4):
            J(f'go54:8-1-3-{lv}')
            for k in range(15):
                if not pg.locator('.play54').count():break
                if pg.locator('.board54').count() and n<2:pg.wait_for_timeout(150);pg.screenshot(path=f'/tmp/x_{v}_{1+n}.png');n+=1
                ov=pg.evaluate("()=>[...document.querySelectorAll('#sheet *')].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+1&&!e.closest('svg')).length")
                if ov:er.append(f'넘침 {lv}-{k}')
                if pg.locator('.opt54 button').count():J('pick54:0')
                else:J('key54:1');J('key54:확인')
                J('next54')
            J('close54')
        print(v,set(er))
