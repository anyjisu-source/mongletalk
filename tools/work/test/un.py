# 실제 이름 규칙으로 쓰이는 장면 그림을 모아 폴더와 견준다
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(service_workers='block').new_page();pg.goto('http://localhost:8765/');pg.wait_for_timeout(1500)
    F=[f[:-5] for f in os.listdir('scene61') if f.endswith('webp')]
    used=set()
    for kid in (True,False):
        used|=set(pg.evaluate("""([F,kid])=>{const P=window.pic61;P.kid(kid);const out=new Set(),ks=new Set(F);for(const f of F){ks.add(f.replace(/^[tyd]/,''));ks.add('t'+f.replace(/^[tyd]/,''));ks.add('s'+f.slice(1))}
        for(const s of 'kesh')for(let a=0;a<600;a++)for(let u=0;u<10;u++)ks.add(s+a+'.'+u);for(let i=0;i<220;i++)ks.add('t'+i);for(let a=0;a<6;a++)for(let j=0;j<8;j++)ks.add('a'+a+'.'+j);ks.add('home');
        for(const k of ks){const h=P.pic(k,'x');const m=h&&h.match(/scene61\\/([^"]+)\\.webp/);if(m)out.add(k+'>'+m[1])}return [...out]}""",[F,kid]))
    t=set(x.split('>')[1] for x in used)
    print('폴더',len(F),'규칙으로 닿는 그림',len(t));print('안 닿음',len(set(F)-t),sorted(set(F)-t)[:80])
    print('없는 파일',sorted(t-set(F))[:20])
