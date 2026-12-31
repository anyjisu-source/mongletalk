/* 기기 사이 자동 저장. 기록은 가족 암호로 잠근 뒤 올리므로 서버에는 읽을 수 없는 글자만 남는다 */
window.sync53=d=>{
const KEY='mongle-sync-53',{btn,openSheet}=d
let conf=null,busy=false,again=false,timer=0,state='',last='',keyObj=null
try{conf=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
const enc=new TextEncoder(),b64=u=>{let s='';u=new Uint8Array(u);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
async function derive(pass){
 const base=await crypto.subtle.importKey('raw',enc.encode(pass.normalize('NFC').trim()),'PBKDF2',false,['deriveBits'])
 const bits=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('mongle-m-school-53'),iterations:310000},base,512))
 return {key:b64(bits.slice(0,32)),id:[...bits.slice(32,56)].map(x=>x.toString(16).padStart(2,'0')).join('')}
}
const cipher=async()=>keyObj??=await crypto.subtle.importKey('raw',un(conf.key),'AES-GCM',false,['encrypt','decrypt'])
const pipe=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer())
async function lock(o){const iv=crypto.getRandomValues(new Uint8Array(12)),raw=await pipe(enc.encode(JSON.stringify(o)),new CompressionStream('gzip')),c=await crypto.subtle.encrypt({name:'AES-GCM',iv},await cipher(),raw);return b64(iv)+'.'+b64(c)}
async function unlock(s){const [iv,c]=s.split('.');return JSON.parse(new TextDecoder().decode(await pipe(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(iv)},await cipher(),un(c)),new DecompressionStream('gzip'))))}
const call=(method,body)=>fetch(conf.url+'/v1/'+conf.id,{method,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',headers:body?{'Content-Type':'application/json'}:{},body:body&&JSON.stringify(body),signal:AbortSignal.timeout(15000)})
/* 같은 이름끼리 합치고, 한쪽에만 있는 학습자는 그대로 더한다 */
function join(mine,theirs,fresh=false){
 const live=x=>window.gd77?.alive(x)??true/* 이 기기에서 지운 학습자는 되살리지 않는다 */,out=mine.map(a=>{const b=theirs.find(x=>x.learner===a.learner&&live(x));return b?{...window.save51.mix(a,b,fresh||(b.t51||0)>(a.t51||0)?'b':'a'),t51:Math.max(a.t51||0,b.t51||0)}:a})
 for(const b of theirs)if(live(b)&&!mine.some(a=>a.learner===b.learner))out.push(b)
 return out
}
const strip=l=>l.map(({memory8,draft,...p})=>p)
async function run(why){
 if(!conf||!navigator.onLine)return
 if(busy){again=true;return}
 busy=true
 try{
  for(let n=0;n<3;n++){
   const g=await call('GET');let ver=0,all=d.family()
   if(g.status===200){
    const r=await g.json();ver=r.v
    if(r.v!==conf.v||why==='first'){
     let far;try{far=(await unlock(r.data)).list}catch{state='암호가 다른 기록이 있어요. 가족 암호를 확인해 주세요.';return}
     const before=JSON.stringify(strip(all));/* 처음 연결한 기기는 이름과 학년 같은 설정을 서버 쪽에 맞춘다 */all=join(all,far.map(p=>d.check(p)),conf.v===0)
     if(JSON.stringify(strip(all))!==before&&!d.apply(all)){state='수업을 마치면 다른 기기의 기록을 합쳐요.';return}
     all=d.family()
    }
   }else if(g.status!==404)throw Error('서버 '+g.status)
   const now=JSON.stringify(strip(all))
   if(ver&&now===last&&ver===conf.v){state='방금 확인 · 새 기록 없음';conf.at=Date.now();keep();return}
   const p=await call('PUT',{base:ver,data:await lock({list:strip(all),at:Date.now()})})
   if(p.status===409)continue
   if(!p.ok)throw Error('서버 '+p.status)
   conf.v=(await p.json()).v;conf.at=Date.now();last=now;state='';keep();return
  }
 }catch(e){state=e?.name==='TimeoutError'?'서버 응답이 늦어요. 잠시 뒤 다시 저장해요.':'저장하지 못했어요. 인터넷이나 서버 주소를 확인해 주세요.'}
 finally{busy=false;if(again){again=false;soon(3000)}show()}
}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(conf))}catch{}}
const soon=(ms=20000)=>{if(!conf)return;clearTimeout(timer);timer=setTimeout(()=>run(),ms)}
const when=()=>conf?.at?new Date(conf.at).toLocaleString('ko-KR',{month:'long',day:'numeric',hour:'numeric',minute:'2-digit'}):'아직 저장하지 않음'
function show(){const el=document.querySelector('#state53');if(el)el.textContent=state||'마지막 저장 · '+when()}
function sheetView(){
 openSheet('<div class="sync53"><h2>자동 저장과 기기 연결</h2>'+(conf
 ?'<p><b>연결됨.</b> 공부한 내용이 자동으로 저장되고, 같은 암호를 넣은 휴대폰, 태블릿, PC에서 이어서 할 수 있어요.</p><p id="state53" role="status"></p>'+btn('지금 저장하고 가져오기','now53','main52')+btn('이 기기만 연결 끊기','off53','soft52')+'<small>연결을 끊어도 이 기기의 기록은 지워지지 않아요.</small>'
 :'<p>휴대폰, 태블릿, PC의 기록을 하나로 이어 줘요. 먼저 저장 서버를 한 번 만들어야 해요(무료).</p><ol><li><a target="_blank" rel="noopener noreferrer" href="https://deploy.workers.cloudflare.com/?url=https://github.com/anyjisu-source/mongletalk/tree/main/worker">Cloudflare에 저장 서버 만들기 ↗</a>를 눌러 배포해요.</li><li>배포가 끝나면 나오는 주소(…workers.dev)를 아래에 붙여 넣어요.</li><li>가족만 아는 암호를 정해요. 다른 기기에서도 같은 주소와 암호를 넣으면 돼요.</li></ol><label>저장 서버 주소<input id="url53" type="url" inputmode="url" autocomplete="off" placeholder="https://mongle-sync.내이름.workers.dev"></label><label>가족 암호 (10자 이상)<input id="pass53" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="예) 우리집 강아지 이름과 숫자"></label><p id="state53" role="status"></p>'+btn('연결하기','on53','main52')+'<small>기록은 이 기기에서 암호로 잠근 뒤 보내요. 서버에는 읽을 수 없는 글자만 남고, 암호를 잊으면 서버 기록은 되살릴 수 없어요. 이 기기의 기록은 그대로 남아요.</small>')+'</div>');show();if(!conf)document.querySelector('#state53').textContent=''
}
async function act(a){
 if(a==='sync53')return sheetView()
 if(a==='off53'){conf=null;keyObj=null;last='';try{localStorage.removeItem(KEY)}catch{};return sheetView()}
 if(a==='now53'){state='저장하는 중…';show();return run('first')}
 if(a==='on53'){
  const say=t=>{const e=document.querySelector('#state53');if(e)e.textContent=t},url=document.querySelector('#url53').value.trim().replace(/\/+$/,''),pass=document.querySelector('#pass53').value
  let u;try{u=new URL(url)}catch{return say('주소를 확인해 주세요. https:// 로 시작해요.')}
  if(u.protocol!=='https:')return say('주소는 https:// 로 시작해야 해요.')
  if(pass.trim().length<10)return say('가족 암호를 10자 이상으로 정해 주세요.')
  if(!globalThis.CompressionStream)return say('이 브라우저에서는 쓸 수 없어요. 최신 Chrome이나 Safari로 열어 주세요.')
  say('서버를 확인하는 중…')
  try{const r=await fetch(u.origin+'/v1/ping',{credentials:'omit',signal:AbortSignal.timeout(12000)});if(!r.ok||(await r.json()).app!=='mongle-sync')throw Error()}catch{return say('저장 서버를 찾지 못했어요. 배포한 주소가 맞는지 확인해 주세요.')}
  conf={url:u.origin,...await derive(pass),v:0,at:0};keyObj=null;keep();state='처음 저장하는 중…';sheetView();return run('first')
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(conf&&JSON.stringify(strip(d.family()))!==last)run()}else run()})
window.addEventListener('online',()=>soon(2000))
if(conf)setTimeout(()=>run('start'),1500)
document.head.insertAdjacentHTML('beforeend',`<style>#sheet .sync53 label{display:block;margin:12px 0;font-weight:600}#sheet .sync53 input{width:100%;box-sizing:border-box;min-height:50px;border:1px solid #c9d4dc;border-radius:12px;padding:10px 13px;font-size:16px;margin-top:6px}#sheet .sync53 ol{padding-left:22px;line-height:1.7}#sheet .sync53 small{display:block;margin-top:12px;color:#4d5c6b;line-height:1.6}#sheet .sync53 a{color:var(--a24);font-weight:600}#sheet .sync53 #state53{min-height:1.5em;color:#8a3b16}#sheet .sync53 .soft52{width:100%;margin-top:8px}</style>`)
return {act,changed:()=>soon(),on:()=>!!conf,join}
}
