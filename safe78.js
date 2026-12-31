/* 공부 끝 자동 저장과 보호자 휴대폰 알림. 단추 동작은 이름이 78로 끝난다
   자동 저장: 수업이나 평가를 마칠 때마다 그날 기록을 이 기기의 따로 된 보관함(IndexedDB mongle-safe)에 한 벌 남긴다. 학습자마다 14일치
   알림: 보호자가 켰을 때만 ntfy.sh 로 요약(시간, 수업 이름, 점수)을 보낸다. 이름은 보호자가 켜야 들어간다 */
window.safe78=d=>{
const {btn,icon,esc,openSheet,day}=d,KEY='mongle.alert.v1',LAST='mongle.safe.last'
const get=(k,e)=>{try{return JSON.parse(localStorage.getItem(k))||e}catch{return e}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const clock=t=>{const x=new Date(t);return (x.getMonth()+1)+'월 '+x.getDate()+'일 '+String(x.getHours()).padStart(2,'0')+':'+String(x.getMinutes()).padStart(2,'0')}
/* ---------- 오늘 한 일 셈하기 ---------- */
const nm=c=>c==='en'?'영어 회화':c==='ja'?'일본어 회화':d.subjects()[c]||''
function sum(date=day()){
 const S=d.S(),got=d.all()[date]||{},less=Object.entries(got).map(([c,l])=>[nm(c),l.length?l:['수업']]),tests=(S.guard77?.res||[]).filter(r=>r.d===date)
 return {min:Math.round((S.log?.[date]?.ms||0)/6e4),n:less.reduce((n,x)=>n+x[1].length,0),less,tests:tests.map(r=>[r.t,r.h,r.n]),say:S.log?.[date]?.rounds||0}
}
const sign=s=>[day(),s.n,s.tests.length,s.say].join('-')
/* ---------- 보관함 ---------- */
let dbp
const open=()=>dbp??=new Promise((ok,no)=>{const q=indexedDB.open('mongle-safe',1);q.onupgradeneeded=()=>q.result.createObjectStore('days',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}).catch(e=>{dbp=null;throw e})
const run=async(mode,f)=>{const db=await open();return new Promise((ok,no)=>{const t=db.transaction('days',mode),q=f(t.objectStore('days'));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error)})}
const list=async()=>(await run('readonly',s=>s.getAll())||[]).filter(x=>x.who===d.S().learner).sort((a,b)=>b.date>a.date?1:-1)
let sig=null,busy=false,bad=''
async function store(force){
 const s=sum(),k=sign(s);if(busy||moved||!force&&(k===sig||!s.n&&!s.tests.length&&!s.say))return false
 busy=true
 try{
  const who=d.S().learner,date=day();await run('readwrite',b=>b.put({id:who+'|'+date,who,date,at:Date.now(),min:s.min,n:s.n,tests:s.tests,raw:d.raw()}))
  const old=(await list()).slice(14);if(old.length)await run('readwrite',b=>{old.forEach(x=>b.delete(x.id))})
  sig=k;bad='';put(LAST,{at:Date.now(),who});return true
 }catch{bad='이 브라우저에서는 자동 저장을 할 수 없어요. 시크릿 창이면 보통 창으로 열어 주세요.';return false}finally{busy=false}
}
const forget=who=>run('readwrite',b=>{const q=b.openCursor();q.onsuccess=()=>{const c=q.result;if(c){if(c.value.who===who)c.delete();c.continue()}}}).catch(()=>{})
/* ---------- 휴대폰 알림 ---------- */
const conf=()=>get(KEY,{})
const topic=()=>'mongle-'+[...crypto.getRandomValues(new Uint8Array(16))].map(x=>'abcdefghjkmnpqrstuvwxyz23456789'[x%31]).join('')
function text(s){
 const c=conf(),S=d.S(),l=['공부 시간 '+s.min+'분'+(S.goal?' (목표 '+S.goal+'분)':''),...s.less.map(([n,x])=>n+' · '+x.slice(0,4).join(', ')+(x.length>4?' 외 '+(x.length-4)+'개':'')),...s.tests.map(([t,h,n])=>'평가 · '+t+' '+h+'/'+n)]
 return {topic:c.t,title:(c.name?S.learner+' · ':'')+'오늘 공부를 마쳤어요',message:l.join('\n').slice(0,1100),tags:['books'],click:location.origin+location.pathname}
}
/* 글자로 보내야 다른 확인 절차 없이 바로 간다 */
const send=(o,keep)=>fetch('https://ntfy.sh/',{method:'POST',body:JSON.stringify(o),keepalive:!!keep,credentials:'omit',referrerPolicy:'no-referrer',...(keep?{}:{signal:AbortSignal.timeout(12000)})})
/* 학습자를 바꾸기 직전에 지금 학습자의 알림을 보내고, 화면이 다시 열릴 때까지 더 보내지 않는다 */
let moved=false
const leave=quiet=>{if(!quiet)tell(true);moved=true}
async function tell(keep){
 const c=conf();if(moved||!c.on||!c.t||!navigator.onLine)return
 const s=sum(),who=d.S().learner,k=sign(s),was=c.sent?.[who];if(!s.n&&!s.tests.length&&!s.say||was===k)return
 put(KEY,{...c,sent:{...c.sent,[who]:k},at:Date.now()})
 try{const r=await send(text(s),keep);if(!r.ok)throw Error(r.status)}catch{const n=conf();if(n.sent?.[who]===k)put(KEY,{...n,sent:{...n.sent,[who]:was},err:Date.now()})}
}
/* 30초마다 새로 마친 수업이 있는지 본다. 화면을 닫거나 5분 동안 쉬면 공부가 끝난 것으로 보고 알린다 */
let last=Date.now();for(const t of ['pointerdown','keydown'])addEventListener(t,()=>{last=Date.now()},{passive:true})
const quiet=()=>!d.busy()&&Date.now()-last>3e5
setTimeout(store,3000)
setInterval(()=>{store();if(quiet())tell()},30000)
document.addEventListener('visibilitychange',()=>{if(document.hidden){store();tell(true)}})
addEventListener('pagehide',()=>tell(true))
setTimeout(()=>navigator.storage?.persist?.().catch?.(()=>{}),4000)
/* ---------- 보호자 화면 ---------- */
const state=()=>{const l=get(LAST,null),c=conf();return {safe:bad||(l?'마지막 저장 '+clock(l.at):'첫 수업을 마치면 저장돼요'),alert:c.on?(c.err>(c.at||0)?'켜짐 · 마지막 알림을 보내지 못했어요':'켜짐'+(c.at?' · 마지막 알림 '+clock(c.at):'')):'꺼짐 · 공부를 마치면 휴대폰으로 알려 줘요',on:!!c.on}}
async function shelf(){
 await store(true);let l=[];try{l=await list()}catch{}
 openSheet('<div class="admin77 safe78"><h2>자동 저장 기록</h2><p>수업이나 평가를 마칠 때마다 저절로 저장돼요. 최근 14일치가 남고, 기록이 잘못됐을 때 그날로 되돌릴 수 있어요.</p>'
 +(l.length?'<ul class="day78">'+l.map(x=>'<li><div><b>'+(+x.date.slice(5,7))+'월 '+(+x.date.slice(8))+'일</b><small>'+x.min+'분 · 수업 '+x.n+'개'+(x.tests.length?' · 평가 '+x.tests.map(t=>t[1]+'/'+t[2]).join(', '):'')+'</small></div>'+btn('파일로 받기','file78:'+x.date,'soft')+btn('되돌리기','back78:'+x.date,'soft')+'</li>').join('')+'</ul>':'<p><b>'+(bad||'아직 저장된 기록이 없어요. 첫 수업을 마치면 여기에 생겨요.')+'</b></p>')
 +'<p class="note78">이 기기 안에 저장돼요. 인터넷 사용 기록을 모두 지우면 함께 지워지니, 가끔 파일로 받아 두거나 기기 연결을 켜 두면 더 안전해요.</p></div>')
}
function phone(msg=''){
 const c=conf()
 openSheet('<div class="admin77 phone78"><h2>공부 끝 알림</h2><p>학습자가 공부를 마치면 보호자 휴대폰으로 공부 시간, 들은 수업, 평가 점수를 보내요.</p>'
 +(c.on?'<ol><li><b>보호자 휴대폰에 ntfy 앱을 설치해요.</b> 무료이고 가입이 없어요.<span><a href="https://play.google.com/store/apps/details?id=io.heckel.ntfy" target="_blank" rel="noopener noreferrer">안드로이드</a><a href="https://apps.apple.com/us/app/ntfy/id1625396347" target="_blank" rel="noopener noreferrer">아이폰</a></span></li><li><b>앱에서 + 를 누르고 아래 이름을 그대로 넣어요.</b><code>'+esc(c.t)+'</code><span>'+btn('이름 복사','copy78','soft')+(navigator.share?btn('내 휴대폰으로 보내기','share78','soft'):'')+'</span></li><li><b>시험 알림을 보내 봐요.</b><span>'+btn('시험 알림 보내기','test78','primary')+'</span></li></ol><p class="msg78" role="status">'+msg+'</p>'
 +btn('<span><b>알림에 학습자 이름 넣기</b><small>'+(c.name?'켜짐':'꺼짐 · 이름 없이 보내요')+'</small></span>','name78','row77'+(c.name?' on77':''))+btn('알림 끄기','off78','soft wide')
 :btn('알림 켜기','on78','primary wide'))
 +'<p class="note78">알림은 ntfy라는 해외 무료 서비스를 거쳐요. 보낸 요약은 그 서버에 반나절쯤 남았다가 지워지고, 위의 이름을 아는 사람은 볼 수 있어요. 다른 사람에게 알려 주지 마세요. 문제와 답, 학습자가 쓴 글은 보내지 않아요.</p></div>')
}
const say=t=>{const e=document.querySelector('.msg78');if(e)e.textContent=t}
async function act(a,v){
 if(!d.may())return
 if(a==='shelf78')return shelf()
 if(a==='phone78')return phone()
 if(a==='on78'){put(KEY,{...conf(),on:1,t:conf().t||topic(),err:0});return phone()}
 if(a==='off78'){put(KEY,{...conf(),on:0});return phone()}
 if(a==='name78'){put(KEY,{...conf(),name:conf().name?0:1});return phone()}
 if(a==='copy78'){try{await navigator.clipboard.writeText(conf().t);say('복사했어요.')}catch{say('길게 눌러서 복사해 주세요.')}return}
 if(a==='share78'){try{await navigator.share({title:'몽글엠스쿨 알림',text:'ntfy 앱에서 + 를 누르고 이 이름을 넣으세요: '+conf().t})}catch{}return}
 if(a==='test78'){say('보내는 중…');try{const r=await send({topic:conf().t,title:'몽글엠스쿨 시험 알림',message:'이 알림이 보이면 연결된 거예요.',tags:['white_check_mark']});if(!r.ok)throw Error(r.status);put(KEY,{...conf(),err:0});say('보냈어요. 몇 초 안에 휴대폰에 뜨지 않으면 앱에 넣은 이름을 확인해 주세요.')}catch{say('보내지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.')}return}
 const x=(await list().catch(()=>[])).find(y=>y.date===v);if(!x)return
 if(a==='file78')return d.file(x)
 if(a==='back78')return d.restore(x.raw)
}
return {act,sum,state,forget,store,text,leave}
}
