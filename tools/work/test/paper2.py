from playwright.sync_api import sync_playwright
from PIL import Image
K=['k|0.0','k|0.1','k|1.0','k|100.0','k|300.0','k|301.1','k|301.2','k|302.2','k|12.0','m|0-0-0','m|0-1-2','m|1-0-4','m|9-0-3','k|503.0','k|512.0']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);I=[]
    pg=b.new_context(viewport={'width':794,'height':1123},service_workers='block').new_page();pg.on('pageerror',lambda e:print('오류',str(e)[:200]))
    pg.goto('http://localhost:8765/');pg.wait_for_timeout(1000)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
    pg.evaluate("window.print=()=>{}")
    for k in K:
        ix=k.split('|')[1];g=int(ix.split('-')[0]) if k[0]=='m' else int(float(ix))%100//2
        J(f'me52:g{g}');J('paper63:'+k);pg.wait_for_timeout(250)
        if not pg.query_selector('#sheet .prev63'):print('없음',k);continue
        J('print63');pg.emulate_media(media='print');pg.wait_for_timeout(500);pg.screenshot(path='/tmp/x.png');I.append(Image.open('/tmp/x.png').convert('RGB'));pg.emulate_media(media='screen');pg.evaluate("dispatchEvent(new Event('afterprint'))")
n=5;w,h=520,735
for q in range(0,len(I),6):
    W=Image.new('RGB',(3*w+8,2*h+4),'gray')
    for j,i in enumerate(I[q:q+6]):W.paste(i.resize((w,h)),(j%3*(w+4),j//3*(h+4)))
    W.save(f'/tmp/p{q//6}.png')
