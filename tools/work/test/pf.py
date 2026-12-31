# 칠판 위 글자가 실제로 어떤 글꼴로 그려지는지 확인
from playwright.sync_api import sync_playwright
import collections,sys
JOBS=[('g0','subject20:0','open46:0-0',12),('g2','subject20:2','open46:204.5-0',8),('g3','subject20:0','open46:6.0-1',7),('g4','subject20:3','open46:308.0-0',6),('g8','subject20:5','open46:516.0-1',6),('g8','subject20:2','open46:216.3-0',8),('g6','subject20:1','open46:112.0-1',7),('a1','learn47:7','',7),('a5','learn47:31','',7),('g3','go54:3-0-4-0','',1),('g8','study22:8-0-0-0-0','',1)]
SEL='.spread46,.page46,.cover46,.cb73,.two47,.chat47,.end47,.play54 .two54>section:first-child,.slate32'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for w,a,o,n in JOBS:
        cx=b.new_context(viewport={'width':1280,'height':900},service_workers='block');pg=cx.new_page();c=cx.new_cdp_session(pg)
        pg.goto('http://localhost:8765/');pg.wait_for_timeout(700)
        J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
        J('me52:'+w);J('school20') if w[0]=='g' else J('lang59');J(a)
        if o:J(o);J('begin46')
        bad=collections.Counter();late=0
        for i in range(n):
            if not o and n>1:pg.evaluate("k=>document.querySelectorAll('#sheet .nav47 button')[k]?.click()",i)
            late+=pg.evaluate("document.fonts.status")=='loading'
            pg.wait_for_timeout(600);c.send('DOM.enable');c.send('CSS.enable');d=c.send('DOM.getDocument',{'depth':0})
            pg.evaluate("s=>{let k=0;for(const r of document.querySelectorAll(s))for(const e of r.querySelectorAll('*'))if(!e.closest('.read46,textarea,.pad67')&&[...e.childNodes].some(t=>t.nodeType===3&&t.data.trim())&&e.getClientRects().length)e.setAttribute('data-pf',k++)}",SEL)
            for nid in c.send('DOM.querySelectorAll',{'nodeId':d['root']['nodeId'],'selector':'[data-pf]'})['nodeIds']:
                fs=c.send('CSS.getPlatformFontsForNode',{'nodeId':nid})['fonts'];na=[f['familyName'] for f in fs if not any(x in f['familyName'] for x in('Poor Story','Nanum Pen'))]
                if na:
                    t=c.send('DOM.getOuterHTML',{'nodeId':nid})['outerHTML'];import re
                    bad[(','.join(na),re.sub(r' data-pf="\d+"','',re.match(r'<[^>]*>',t)[0])[:60],re.sub('<[^>]+>','',t)[:26])]+=1
            pg.evaluate("document.querySelectorAll('[data-pf]').forEach(e=>e.removeAttribute('data-pf'))")
            if o:J('pick46:0');J('next46')
        print('==',w,a,o,'넘길 때 글꼴 내려받는 중:',late,'/',n)
        for k,v in bad.most_common(9):print('  ',v,k)
        cx.close()
