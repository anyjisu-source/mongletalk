# 정리 전(8766)과 후(8765) 화면이 같은지 견준다
from playwright.sync_api import sync_playwright
from PIL import Image,ImageChops
import io
V="home school20 exam59 wrong59 month58 parent21 lang59 road talk lobby book chart open62 open65:g open65:r kanji70 glyphs safari townPage10 games10 coach19 diagnose album9 closet8 shop10 cards17 settings voices people level59 grade24 plan52 find63 fun10:0 fun10:1 fun10:2 fun10:3 fun10:4 fun10:5 play9:1 sort17 islands17 start72:mole start72:shop start72:train start72:flip learn47:30 exam54:2 all63 dictStart:12 open46:0-0 studio40:192 study22:0-0-0-0-0 saved17 travel12 phonics8 abc zero mini17 lab19 story19 open70 sync chat8:0 more18 topic20 retest alarm levelSheet".split()
S="document.documentElement.insertAdjacentHTML('beforeend','<style>*,*:before,*:after{animation:none!important;transition:none!important;caret-color:transparent!important}</style>');let q=7;Math.random=()=>{q=(q*16807)%2147483647;return q/2147483647};"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);bad=0
    for lv in ('g1','g7','a0','a1','a5'):
        P=[]
        for port in (8766,8765):
            pg=b.new_context(viewport={'width':1100,'height':800},service_workers='block').new_page();pg.on('pageerror',lambda e,port=port:print(port,'오류',str(e)[:140]));pg.goto(f'http://localhost:{port}/');pg.wait_for_timeout(900);P.append(pg)
        for v in ['me52:'+lv]+V:
            im=[]
            for pg in P:
                pg.evaluate("a=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());"+S+"const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",v)
            P[1].wait_for_timeout(200)
            for pg in P:pg.evaluate("document.querySelectorAll('.time,[class*=clock],.toast').forEach(x=>x.style.visibility='hidden')");im.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB'))
            d=ImageChops.difference(*im).convert('L').point(lambda x:255 if x>24 else 0);bb=d.getbbox();n=sum(1 for x in d.getdata() if x) if bb else 0
            if n>400:bad+=1;print(lv,v,n,bb)
    print('다른 화면',bad)
