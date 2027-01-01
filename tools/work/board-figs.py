import re,glob,json,sys
from playwright.sync_api import sync_playwright
kinds=sys.argv[1].split(',');out=sys.argv[2];cols=int(sys.argv[3]) if len(sys.argv)>3 else 5
L=[]
for f in sorted(glob.glob('/home/claude/mongletalk/math73-*.js')):
    s=open(f,encoding='utf8').read().replace('\u2060','')
    for m in re.finditer(r"\[((?:'[^']*',?\s*){2,3})'([a-z0-9]{2,6}\|[^']*)'\]",s):
        k=m[2].split('|')[0]
        if k in kinds:
            p=re.findall(r"'([^']*)'",m[1]);L.append([f[-4],p[0]+' — '+(p[2] if len(p)>2 else p[1]),m[2]])
    for m in re.finditer(r"\],'[^']*','([a-z0-9]{2,6}\|[^']*)'\]",s):
        k=m[1].split('|')[0]
        if k in kinds:
            pre=s[:m.start()];q=pre.rfind("\n['");L.append([f[-4],'예제: '+pre[q+3:q+90],m[1]])
print(len(L))
json.dump(L,open('/tmp/w/board.json','w'),ensure_ascii=False)

per=int(sys.argv[4]) if len(sys.argv)>4 else 20
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':1600,'height':900});pg.goto('http://localhost:8765/');pg.wait_for_timeout(2500)
    for n in range(0,len(L),per):
        pg.evaluate("""([L,c,n])=>{let h='<div class="s46" style="position:static;display:block"><div class="board46" style="display:grid;grid-template-columns:repeat('+c+',1fr);gap:8px;background:#123a2c;padding:8px;position:static">';L.forEach((x,i)=>{let g='';try{g=math73.fig(x[2])}catch(e){g='오류 '+e}h+='<div style="border:1px solid #888;padding:5px;min-height:210px;overflow:hidden"><p style="font:12px/1.35 sans-serif;color:#ffe;margin:0 0 3px">'+(n+i)+x[0]+' '+math73.view(x[1]).slice(0,230)+'</p>'+g+'</div>'});document.body.innerHTML=h+'</div></div>';document.body.style.cssText='overflow:auto;height:auto;display:block;background:#123a2c';document.documentElement.style.cssText='overflow:auto;height:auto';const st=document.createElement('style');st.textContent='*{animation:none!important;transition:none!important;opacity:1!important;stroke-dashoffset:0!important}.fig73{margin:0!important}.fig73 svg{max-height:190px!important;width:100%!important}';document.head.append(st)}""",[L[n:n+per],cols,n])
        pg.wait_for_timeout(500);pg.screenshot(path=out.replace('.png','%d.png'%(n//per)),full_page=True)
