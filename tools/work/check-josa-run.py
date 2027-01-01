# 실행되는 문제와 수업에서 조사를 검사
import json,subprocess
from playwright.sync_api import sync_playwright
J=open('/home/claude/mongletalk/tools/work/josa.cjs').read().split("module.exports")[0].replace("const fs=require('fs');process.chdir('/home/claude/mongletalk')","")
def r(route):
    s=open('/home/claude/mongletalk/app8.js').read().replace("const gd77=window.gd77=","window.__x={get k(){return kor46},get b(){return bank54},u:(g,s)=>plan22(g,s),v:variant20,l:lesson36,get us(){return units20}};const gd77=window.gd77=",1);route.fulfill(body=s,content_type='text/javascript')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_context(service_workers='block').new_page();pg.on('pageerror',lambda e:print('!',str(e)[:200]));pg.route('**/app8.js*',r);pg.goto('http://localhost:8765/');pg.wait_for_timeout(1500)
    print(pg.evaluate("()=>{"+J+r"""
    const out={},add=(w,s)=>{const o=[];scan(String(s).replace(/<span class="fr54"><i>([\s\S]*?)<\/i><i>([\s\S]*?)<\/i><\/span>/g,'{$1/$2}').replace(/(c?m)<sup>([23])<\/sup>/g,'$1^{$2}').replace(/<sup>([^<]*)<\/sup>/g,'^{$1}').replace(/<[^>]+>/g,''),o,w);for(const l of o)out[l.replace(/\d/g,'N')]??=l}
    const {k,b,u,v,l,us}=__x;let n=0
    for(let id=0;id<us.length;id++)for(let t=0;t<6;t++){let x;try{x=v(id,t)}catch{break}for(const s of x)if(typeof s==='string'){n++;add('요약'+id,s)}}
    for(let id=0;id<340;id++)for(let t=0;t<4;t++){let x;try{x=l(id,t)}catch{break}if(!x)break;n++;add('집중'+id,x.why+' '+x.problem+' '+JSON.stringify(x.steps))}
    for(let s=0;s<6;s++)for(let g=0;g<12;g++)for(let t=0;t<2;t++)for(let i=0;i<14;i++){let x;try{x=k.paper((s*100+g*2+t)+'.'+i)}catch{break}if(!x)break;for(const q of x.items){n++;add('문제'+(s*100+g*2+t)+'.'+i,q.q+' '+q.why)}}
    return n+'\n'+Object.values(out).length+'\n'+Object.values(out).slice(0,90).join('\n')}"""))
