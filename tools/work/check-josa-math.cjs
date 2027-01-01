const {scan}=require('/home/claude/mongletalk/tools/work/josa.cjs'),fs=require('fs');process.chdir('/home/claude/mongletalk');global.window=global;global.F61=new Proxy({},{get:()=>()=>''})
const fl=fs.readdirSync('.').filter(f=>/^math54.*\.js$/.test(f));console.log(fl.join(' '))
for(const f of ['math54-e.js',...fl.filter(f=>f!=='math54-e.js')])try{(0,eval)(fs.readFileSync(f,'utf8'))}catch(e){console.log(f,e.message.slice(0,80))}
const seen={};let n=0
for(const k in MATH54)MATH54[k].forEach((g,i)=>{for(let t=0;t<400;t++){const x=g();n++;const o=[];for(const s of [x[0],x[2]])scan(String(s??'').replace(/<[^>]+>/g,' '),o,k+'#'+i);for(const l of o){const c=k+'#'+i+l.slice(-14).replace(/\d/g,'N');(seen[c]??=l)}}})
console.log(Object.keys(MATH54).length,n,Object.keys(seen).length);console.log(Object.values(seen).slice(0,150).join('\n'))
