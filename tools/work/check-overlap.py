import sys
from playwright.sync_api import sync_playwright
mode,vw,vh=sys.argv[1],*map(int,sys.argv[2].split('x'));JS=open('/home/claude/mongletalk/tools/work/check-overlap.js').read();F={};n=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(viewport={'width':vw,'height':vh},service_workers='block',reduced_motion='reduce',device_scale_factor=1).new_page();pg.on('pageerror',lambda e:print('!오류',str(e)[:200],flush=True));pg.goto('http://localhost:8765/');pg.wait_for_timeout(1000)
    J=lambda x:pg.evaluate("a=>{const x=document.createElement('button');x.dataset.a=a;document.body.append(x);x.click();x.remove()}",x)
    def look(k,w=25):
        global n;n+=1;pg.wait_for_timeout(w)
        for r in pg.evaluate(JS):F.setdefault(r,[]).append(k)
    if mode[0]=='s':
        s=int(mode[1])
        for g in range(12):
            J('me52:g%d'%g);J('school20')
            for t in(0,1):
                J('subject20:%d'%s);J('term27:%d'%t);pg.wait_for_timeout(90)
                U=pg.evaluate("[...new Set([...document.querySelectorAll('.units71 [data-a]')].map(x=>x.dataset.a).filter(x=>/^unit71/.test(x)))]")
                for u in range(max(1,len(U))):
                    J('unit71:%d'%u) if U else None;pg.wait_for_timeout(60)
                    ix='%d.%d'%(s*100+g*2+t,u)
                    for l in range(4):
                        J('open46:%s-%d'%(ix,l));pg.wait_for_timeout(30)
                        if not pg.evaluate("!!document.querySelector('#sheet[open] .s46')"):break
                        look(ix+'-%d 표지'%l);J('begin46')
                        for c in range(16):
                            if not pg.evaluate("!!document.querySelector('#sheet[open] .s46')"):break
                            look(ix+'-%d %d'%(l,c+1));J('next46')
                            z=pg.evaluate("document.querySelector('#sheet .s46')?.innerText.slice(0,400)")
                            if c and z==last:
                                k=pg.evaluate("(()=>{const x=[...document.querySelectorAll('#sheet [data-a]')].find(x=>/^(opt46|pick46|ans46|choose46)/.test(x.dataset.a)&&!x.disabled);if(x){x.click();return 1}return 0})()")
                                if not k:break
                                J('next46')
                            last=z
                        J('dismiss')
    else:
        lang=mode[1:3];A,B=map(int,mode[3:].split('-'));J('lang:'+lang);ag=int(sys.argv[3]) if len(sys.argv)>3 else 5;J('age:%d'%ag)
        for i in range(A,B):
            J('learn47:%d'%i)
            for c in range(8):
                look('회화 %s %d-%d'%(lang,i,c+1));J('next47')
            J('dismiss')
print('=',mode,sys.argv[2],'본 화면',n)
for k,v in sorted(F.items(),key=lambda x:-len(x[1]))[:45]:print(len(v),k,'|',', '.join(v[:3]))
