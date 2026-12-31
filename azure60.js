/* 사이트의 모든 소리 · Azure 음성만 쓴다. 기기 음성이나 녹음 파일은 쓰지 않는다
   키는 코드나 저장소에 넣지 않는다. 사용자가 입력하면 이 브라우저에만 보관하고 백업과 동기화에는 넣지 않는다 */
window.azure60=(()=>{
const STORE='mongle.azure.v1',COUNT='mongle.azure.count.v1',SHELF='mongle-azure',PER_MINUTE=18,KEEP=1500
/* [Azure 이름, 화면 이름, 0 남자 1 여자 2 아이, 설명] */
const VOICES={
 ko:[['ko-KR-SunHi','선희',1],['ko-KR-InJoon','인준',0],['ko-KR-JiMin','지민',1],['ko-KR-Hyunsu','현수',0],['ko-KR-SeoHyeon','서현',1],['ko-KR-YuJin','유진',1],['ko-KR-BongJin','봉진',0],['ko-KR-GookMin','국민',0],['ko-KR-SoonBok','순복',1]],
 en:[['en-US-Jenny','제니',1,'미국'],['en-US-Guy','가이',0,'미국'],['en-US-Aria','아리아',1,'미국'],['en-US-Andrew','앤드루',0,'미국'],['en-US-Ava','에이바',1,'미국'],['en-US-Ana','애나',2,'미국'],['en-GB-Sonia','소니아',1,'영국'],['en-GB-Ryan','라이언',0,'영국']],
 ja:[['ja-JP-Nanami','나나미',1],['ja-JP-Keita','게이타',0],['ja-JP-Aoi','아오이',1],['ja-JP-Daichi','다이치',0],['ja-JP-Mayu','마유',1],['ja-JP-Naoki','나오키',0]]
}
const LANG={ko:'한국어',en:'영어',ja:'일본어'},LOCALE={ko:'ko-KR',en:'en-US',ja:'ja-JP'}
const SAMPLE={ko:'안녕하세요. 오늘 수업을 시작해 볼까요? 천천히 따라 읽어 봐요.',en:"Hi! It's great to see you. How was your day?",ja:'こんにちは。今日はどうでしたか。'}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
const put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const goodKey=k=>/^[A-Za-z0-9]{20,200}$/.test(k),goodRegion=r=>/^[a-z0-9]{3,24}$/.test(r)
let conn=(()=>{const x=get(STORE);return x&&goodKey(x.key||'')&&goodRegion(x.region||'')?{region:x.region,key:x.key,keep:true}:null})()
let state=()=>({}),changed=()=>{},toast=()=>{},problem=''
const ready=()=>!!conn
const month=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
const used=()=>{const x=get(COUNT);return x?.m===month()?+x.n||0:0}
/* 한자는 두 글자로 계산된다 */
const cost=t=>t.length+(t.match(/[一-龯々]/g)||[]).length
/* ---------- 목소리 고르기 ---------- */
const picks=()=>{const S=state();return S.az60&&typeof S.az60==='object'?S.az60:{}}
const voice=lang=>VOICES[lang].find(v=>v[0]===picks()[lang])||VOICES[lang][0]
/* 대화에서 상대 역할은 고른 목소리와 성별이 다른 목소리로 읽는다 */
const cast=(lang,role)=>{const v=voice(lang);if(!role||(role==='m')===(v[2]===0))return v;return VOICES[lang].find(x=>(role==='m')===(x[2]===0))||v}
/* ---------- 소리 받기 ---------- */
const mem=new Map(),sent=[]
const hash=s=>{let a=2166136261,b=5381;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619)>>>0;b=(Math.imul(b,33)^c)>>>0}return a.toString(36)+b.toString(36)}
const nap=ms=>new Promise(r=>setTimeout(r,ms))
const fault=(code,msg)=>Object.assign(Error(msg||String(code)),{code})
const shelf=async()=>{try{return await caches.open(SHELF)}catch{return null}}
let since=0
async function keep(name,blob){
 const c=await shelf();if(!c)return
 try{
  await c.put(name,new Response(blob,{headers:{'Content-Type':'audio/mpeg'}}))
  if(++since%40===1){const all=await c.keys();if(all.length>KEEP)await Promise.all(all.slice(0,all.length-KEEP+200).map(k=>c.delete(k)))}
 }catch{}
}
async function ask(body,wanted){
 for(let turn=0;;turn++){
  /* 무료 요금제는 1분에 20번까지라서 그 안에서 차례를 기다린다 */
  for(;;){
   if(!wanted())throw fault('stale')
   if(!conn)throw fault('off')
   const now=Date.now();while(sent.length&&now-sent[0]>60000)sent.shift()
   if(sent.length<PER_MINUTE)break
   await nap(Math.min(1500,60050-(now-sent[0])))
  }
  sent.push(Date.now())
  const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),15000);let res
  try{
   res=await fetch('https://'+conn.region+'.tts.speech.microsoft.com/cognitiveservices/v1',{method:'POST',signal:ac.signal,redirect:'error',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Ocp-Apim-Subscription-Key':conn.key,'Content-Type':'application/ssml+xml','X-Microsoft-OutputFormat':'audio-24khz-48kbitrate-mono-mp3'},body})
   if(res.ok){const b=await res.blob();if(!b.size)throw fault('empty');return b}
  }catch(e){if(e.code)throw e;if(turn<1){await nap(700);continue}throw fault('net')}
  finally{clearTimeout(timer)}
  if((res.status===429||res.status>=500)&&turn<3){const s=+res.headers.get('Retry-After');await nap(s>0&&s<30?s*1000:[3000,8000,15000][turn]);continue}
  throw fault(res.status)
 }
}
function clip(lang,v,rate,text,wanted=()=>true){
 const pct=Math.round((rate-1)*100),inside=esc(text)
 const body='<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="'+(v[0].slice(0,5)||LOCALE[lang])+'"><voice name="'+v[0]+'Neural">'+(Math.abs(pct)>2?'<prosody rate="'+(pct>0?'+':'')+pct+'%">'+inside+'</prosody>':inside)+'</voice></speak>'
 const id=hash(body);if(mem.has(id)){const old=mem.get(id);mem.delete(id);mem.set(id,old);return old}
 const job=(async()=>{
  const name=new URL('./azure-voice/'+id+'.mp3',location.href).href,c=await shelf()
  try{const old=await c?.match(name);if(old){const b=await old.blob();if(b.size)return b}}catch{}
  const b=await ask(body,wanted),n=used();put(COUNT,{m:month(),n:n+cost(text)+(Math.abs(pct)>2?33:0)});keep(name,b);problem='';return b
 })()
 mem.set(id,job);job.catch(()=>mem.delete(id));if(mem.size>40)mem.delete(mem.keys().next().value)
 return job
}
/* ---------- 재생 ---------- */
let el=null,run=0,url='',busy=false
const speaker=()=>el??=Object.assign(new Audio(),{preservesPitch:true})
/* 아이폰은 화면을 누른 뒤에만 소리가 나므로 처음 누를 때 소리 길을 열어 둔다 */
const QUIET='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='
if(typeof Audio==='function')addEventListener('pointerdown',()=>{if(el&&!el.paused)return;const a=speaker();a.src=QUIET;a.play()?.catch?.(()=>{})},{once:true,capture:true})
function stop(){run++;busy=false;if(el){el.onended=el.onerror=el.ontimeupdate=el.onplaying=null;try{el.pause()}catch{}}}
const WHY={off:'Azure 목소리를 연결하면 소리가 나요.',net:'Azure에 연결하지 못했어요. 인터넷과 지역 코드를 확인해 주세요.',empty:'빈 소리가 왔어요. 다시 눌러 주세요.',play:'이 기기에서 소리를 재생하지 못했어요. 다시 눌러 주세요.',400:'이 목소리는 지금 지역에서 쓸 수 없어요. 다른 목소리를 골라 주세요.',401:'키나 지역 코드가 맞지 않아요. Azure의 ‘키 및 엔드포인트’에서 키 1과 지역을 다시 복사해 주세요.',403:'Azure가 요청을 막았어요. 이번 달 무료 글자를 다 썼거나 키가 꺼져 있을 수 있어요.',404:'지역 코드를 확인해 주세요. 한국 중부는 koreacentral 이에요.',429:'Azure 요청이 한꺼번에 몰렸어요. 1분 뒤에 다시 눌러 주세요.'}
let told=0
function tell(code){
 problem=WHY[code]||'Azure 음성에서 오류가 났어요. ('+code+')';paint()
 const box=panel()
 if(!box?.open&&(code!=='off'||Date.now()-told>30000)){told=Date.now();toast(problem)}
}
/* 여러 문장을 한 번에 받아 요청 수를 줄인다. 문장이 바뀌는 때는 글자 수로 셈해 알려 준다 */
function pack(parts){
 const out=[];let now=null
 parts.forEach((t,i)=>{if(!t)return;if(!now||now.n+t.length>(out.length>1?260:150)){now={n:0,list:[]};out.push(now)}now.list.push([i,t]);now.n+=t.length})
 return out.map(x=>({list:x.list,text:x.list.map(([,t])=>/[.!?。？！,、，]$/.test(t)?t:t+(/[ぁ-んァ-ヶ]/.test(t)?'。':'.')).join(' ')}))
}
/* done(true) 끝까지 읽음, done(false) 소리를 내지 못함. 중간에 멈추면 부르지 않는다 */
function read(lang,parts,{rate=1,role,onpart,onstart,done}={}){
 stop();const id=run,here=()=>id===run
 const jobs=pack((Array.isArray(parts)?parts:[parts]).map(t=>String(t??'').trim()).map(t=>/[\p{L}\p{N}]/u.test(t)?t:''))
 if(!jobs.length){queueMicrotask(()=>here()&&done?.(true));return true}
 if(!conn){tell('off');queueMicrotask(()=>here()&&done?.(false));return false}
 const v=cast(lang,role),fetchJob=k=>clip(lang,v,rate,jobs[k].text,here).catch(e=>{if(e.code==='stale'&&here())return clip(lang,v,rate,jobs[k].text,here);throw e})
 busy=true
 ;(async()=>{
  for(let k=0;k<jobs.length;k++){
   const b=await fetchJob(k);if(!here())return
   if(k+1<jobs.length)fetchJob(k+1).catch(()=>{})
   const all=jobs[k].list.reduce((n,[,t])=>n+t.length+2,0);let sum=0
   const marks=jobs[k].list.map(([i,t])=>{const at=sum/all;sum+=t.length+2;return [i,at]});let m=0
   await new Promise((ok,no)=>{
    const a=speaker();if(url)URL.revokeObjectURL(url);a.src=url=URL.createObjectURL(b);a.playbackRate=1
    const turn=()=>{while(m<marks.length&&(marks[m][1]===0||a.duration>0&&a.currentTime/a.duration>=marks[m][1])){const i=marks[m++][0];onpart?.(i)}}
    a.onplaying=()=>{if(!here())return;if(!k)onstart?.();turn()}
    a.ontimeupdate=()=>here()&&turn()
    a.onended=()=>here()&&ok();a.onerror=()=>here()&&no(fault('play'))
    a.play()?.catch?.(e=>{
     if(!here()||e?.name==='AbortError')return
     if(e?.name!=='NotAllowedError')return no(fault('play'))
     toast('화면을 한 번 누르면 소리가 나요.');addEventListener('pointerup',()=>{if(here())a.play().catch(()=>{})},{once:true})
    })
   })
   if(!here())return
  }
  busy=false;done?.(true)
 })().catch(e=>{if(!here()||e.code==='stale')return;busy=false;tell(e.code||'play');done?.(false)})
 return true
}
/* ---------- 목소리 화면 ---------- */
let tab='ko',form=false
const panel=()=>document.getElementById('voice60')
const status=()=>problem?'<p class="bad60" role="alert">'+esc(problem)+'</p>':''
const link=()=>conn&&!form?'<div class="on60"><b>Azure 연결됨</b><span>'+esc(conn.region)+' · 이번 달 이 기기에서 '+used().toLocaleString('ko-KR')+'자 사용'+(conn.keep?'':' · 새로고침하면 연결이 풀려요')+'</span><div><button type="button" data-az="form">키 바꾸기</button><button type="button" data-az="off">연결 끊기</button></div></div>'
 :'<form class="link60" autocomplete="off"><h3>Azure 연결</h3><p>키를 한 번만 넣으면 한국어, 영어, 일본어를 모두 읽어 줘요.</p><label>지역 코드<input id="region60" value="'+esc(conn?.region||'koreacentral')+'" autocapitalize="off" autocorrect="off" spellcheck="false"></label><label>Speech 키<input id="key60" class="hide60" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" data-lpignore="true" data-1p-ignore placeholder="Azure 키 1을 붙여 넣으세요"></label><label class="keep60"><input type="checkbox" id="keep60" checked><span>이 기기에 기억하기<small>새로고침해도 연결이 유지돼요. 키는 이 브라우저에만 저장되고 백업에는 들어가지 않아요. 여럿이 쓰는 PC에서는 끄세요.</small></span></label><button type="submit" class="go60">연결하고 들어보기</button><details><summary>키는 어디에 있나요?</summary><ol><li><a href="https://portal.azure.com/" target="_blank" rel="noopener noreferrer">Azure 포털</a>에서 만들어 둔 Speech 서비스를 여세요.</li><li>‘키 및 엔드포인트’에서 키 1과 위치/지역을 복사하세요.</li><li>요금제가 무료 F0인지 확인하세요. S0는 쓴 만큼 요금이 나와요.</li></ol></details></form>'
const chips=lang=>'<div class="cast60" data-lang60="'+lang+'">'+VOICES[lang].map(v=>'<button type="button" data-az="pick:'+lang+':'+v[0]+'" aria-pressed="'+(voice(lang)===v)+'"><b>'+v[1]+'</b><small>'+(v[3]?v[3]+' ':'')+['남자','여자','아이'][v[2]]+'</small></button>').join('')+'</div>'
const speeds=lang=>{const S=state(),now=lang==='ko'?S.koSpeed25||1:S.speed||.9,L=lang==='ko'?[[.86,'차근차근'],[1,'보통'],[1.1,'빠르게']]:[[.72,'느리게'],[.9,'보통'],[1.1,'빠르게']];return '<div class="speed60">'+L.map(([n,t])=>'<button type="button" data-az="rate:'+lang+':'+n+'" aria-pressed="'+(now===n)+'">'+t+'</button>').join('')+'</div>'}
function paint(){
 const box=panel();if(!box?.open)return
 const y=box.scrollTop,kept=['region60','key60'].map(i=>document.getElementById(i)?.value)
 box.innerHTML='<div class="in60"><header><h2>목소리</h2><button type="button" data-az="close" aria-label="닫기">✕</button></header>'+status()+link()+(conn&&!form?'<div class="tabs60" role="tablist">'+Object.entries(LANG).map(([k,n])=>'<button type="button" role="tab" data-az="tab:'+k+'" aria-selected="'+(k===tab)+'">'+n+'</button>').join('')+'</div><h3>'+(tab==='ko'?'학원 수업 선생님':LANG[tab]+' 회화 목소리')+'</h3>'+chips(tab)+'<h3>읽는 속도</h3>'+speeds(tab)+'<button type="button" class="go60" data-az="hear">'+voice(tab)[1]+' 목소리 들어보기</button>':'')+'</div>'
 ;['region60','key60'].forEach((i,k)=>{const x=document.getElementById(i);if(x&&kept[k]!=null)x.value=kept[k]})
 box.scrollTop=y
}
function open(lang){
 if(LANG[lang])tab=lang;form=false;problem=''
 let box=panel();if(!box){box=document.createElement('dialog');box.id='voice60';box.setAttribute('aria-label','목소리');document.body.append(box);box.addEventListener('click',e=>{if(e.target===box)box.close()});box.addEventListener('close',()=>{problem='';stop();changed()});box.addEventListener('submit',e=>{e.preventDefault();join()})}
 if(!box.open)box.showModal();paint()
}
const hear=()=>read(tab,[SAMPLE[tab]],{rate:tab==='ko'?state().koSpeed25||1:state().speed||.9})
function join(){
 const region=document.getElementById('region60').value.trim().toLowerCase().replace(/\s/g,''),key=document.getElementById('key60').value.trim(),keepIt=document.getElementById('keep60').checked
 if(!key)problem='Speech 키를 붙여 넣어 주세요.'
 else if(!goodKey(key))problem='키 모양이 달라요. 앞뒤 빈칸 없이 키 1 전체를 복사해 주세요.'
 else if(!goodRegion(region))problem='지역 코드는 koreacentral 처럼 영어 소문자로 적어 주세요.'
 else{
  const old=conn;problem='';conn={region,key,keep:keepIt};mem.clear()
  const b=document.querySelector('#voice60 .go60');b.textContent='연결하는 중…';b.disabled=true
  /* 저장해 둔 소리로 통과하지 않도록 매번 다른 문장으로 키를 확인한다 */
  const id=(stop(),run);ask('<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="ko-KR"><voice name="'+voice('ko')[0]+'Neural">연결됐어요.</voice></speak>',()=>id===run).then(()=>{put(COUNT,{m:month(),n:used()+6});put(STORE,keepIt?{region,key}:null);form=false;problem='';paint();changed();hear()}).catch(e=>{if(e.code==='stale'){conn=old;return}conn=old;form=!!old;tell(e.code||'net')})
  return
 }
 paint()
}
document.addEventListener('click',e=>{
 const b=e.target.closest?.('[data-az]');if(!b)return
 e.stopPropagation()
 const [a,x,y]=b.dataset.az.split(':'),S=state()
 if(a==='close')return panel()?.close()
 if(a==='open')return open(x)
 if(a==='tab'){tab=x;problem='';stop();return paint()}
 if(a==='form'){form=true;problem='';return paint()}
 if(a==='off'){stop();conn=null;form=false;problem='';put(STORE,null);mem.clear();changed();return paint()}
 if(a==='rate'){if(x==='ko')S.koSpeed25=+y;else S.speed=+y;changed();paint();return hear()}
 if(a==='hear')return hear()
 if(a==='pick'){
  const v=VOICES[x]?.find(v=>v[0]===y);if(!v)return
  S.az60={...picks(),[x]:y};if(x!=='ko')S.voice=v[2];tab=x;problem='';changed()
  document.querySelectorAll('[data-lang60="'+x+'"] button').forEach(q=>q.setAttribute('aria-pressed',String(q.dataset.az===b.dataset.az)));paint()
  if(!conn)return open(x)
  return hear()
 }
},true)
document.head.insertAdjacentHTML('beforeend',`<style>
#voice60{border:0;padding:0;border-radius:24px;width:min(600px,94vw);max-width:none;max-height:min(92dvh,860px);background:#fff;color:#1f2d3a;box-shadow:0 20px 70px #10243a55;overflow:auto;word-break:keep-all;overflow-wrap:break-word}
#voice60::backdrop{background:#10243a80}
.in60{padding:20px 22px 24px;display:grid;gap:14px}.in60 header{display:flex;align-items:center;justify-content:space-between}.in60 h2{margin:0;font-size:22px}.in60 h3{margin:4px 0 0;font-size:17px}.in60 p{margin:0;color:#3f4f5a;font-size:16px;line-height:1.55}
.in60 button{font:inherit;border:0;border-radius:14px;min-height:46px;padding:8px 14px;background:#eaf0f4;color:#23404f;box-shadow:none;cursor:pointer}.in60 header button{width:46px;padding:0;font-size:18px}
.in60 .go60{background:var(--a24,#226e54);color:#fff;font-size:18px;font-weight:600;min-height:56px;width:100%}.in60 .go60:disabled{opacity:.7}
.in60 .bad60{background:#fdeceb;color:#8f2018;border-radius:14px;padding:12px 14px;font-weight:600}
.on60{background:#e9f6ef;border-radius:16px;padding:13px 15px;display:grid;gap:4px}.on60 b{color:#17604a;font-size:17px}.on60 span{font-size:15px;color:#33484f}.on60 div{display:flex;gap:8px;margin-top:6px}.on60 button{background:#fff;font-size:15px}
.link60{display:grid;gap:12px}.link60>label:not(.keep60){display:grid;gap:6px;font-size:16px;font-weight:600}.link60 input:not([type=checkbox]){font:inherit;font-weight:400;min-height:52px;border:1px solid #b9c7d1;border-radius:14px;padding:8px 14px;width:100%;box-sizing:border-box;background:#fbfdfe;color:#1f2d3a}.link60 .hide60:not(:placeholder-shown){-webkit-text-security:disc}
.keep60{display:flex;gap:12px;align-items:flex-start;font-size:16px;font-weight:600}.keep60 input{width:24px;height:24px;flex:none;margin:1px 0 0;accent-color:var(--a24,#226e54)}.keep60 small{display:block;font-weight:400;font-size:15px;line-height:1.5;color:#46565f}
.link60 details{font-size:16px}.link60 summary{min-height:40px;display:flex;align-items:center;cursor:pointer;color:var(--a24,#226e54);font-weight:600}.link60 ol{margin:4px 0 0;padding-left:22px;line-height:1.6}
.tabs60,.speed60{display:flex;gap:6px;background:#eef3f6;border-radius:16px;padding:5px}.in60 .tabs60 button,.in60 .speed60 button{flex:1;background:none;font-size:16px;font-weight:600}.in60 .tabs60 button[aria-selected=true],.in60 .speed60 button[aria-pressed=true]{background:var(--a24,#226e54);color:#fff}
.cast60{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:9px}
.cast60 button,#app .cast60 button{font:inherit;display:grid;gap:2px;justify-items:center;align-content:center;min-height:66px;border:2px solid #dbe4ea;border-radius:16px;background:#fff;color:#23333f;box-shadow:none;padding:8px 6px;cursor:pointer}.cast60 b{font-size:17px}.cast60 small{font-size:14px;color:#4b5b66;font-weight:400}
.cast60 button[aria-pressed=true],#app .cast60 button[aria-pressed=true]{border-color:var(--a24,#226e54);background:var(--t24,#e2f3ea)}
#app .mute60{background:#fff0c9;color:#6d4200;border:1px solid #eccf8a;border-radius:99px;font-weight:600;padding:6px 14px;white-space:nowrap;box-shadow:none;font-size:15px;display:inline-flex;align-items:center;gap:6px;min-height:40px}@media(max-width:699px){#app .mute60{padding:0;width:40px;justify-content:center}#app .mute60 span{display:none}}
@media(max-width:420px){.in60{padding:16px 15px 20px}.cast60{grid-template-columns:repeat(3,1fr)}}
</style>`)
/* 발음 평가: 마이크 소리를 Azure 로 보내 낱말별 점수를 받는다. 도구(마이크로소프트 Speech SDK)는 처음 쓸 때만 내려받는다 */
let kit=null,ear=null
const load=()=>kit??=window.SpeechSDK?Promise.resolve(window.SpeechSDK):new Promise((ok,no)=>{const s=document.createElement('script');s.src='./lib/speech-sdk-1.53.js';s.onload=()=>window.SpeechSDK?ok(window.SpeechSDK):no(Error('kit'));s.onerror=()=>{kit=null;s.remove();no(Error('kit'))};document.head.append(s)})
const hush=()=>{const r=ear;ear=null;try{r?.close()}catch{}}
async function assess(lang,text,on=()=>{}){
 if(!conn)throw Error('off')
 stop();hush();on('load')
 const sdk=await load(),cfg=sdk.SpeechConfig.fromSubscription(conn.key,conn.region);cfg.speechRecognitionLanguage={ko:'ko-KR',en:'en-US',ja:'ja-JP'}[lang]
 cfg.setProperty(sdk.PropertyId.SpeechServiceConnection_InitialSilenceTimeoutMs,'6000')
 const r=ear=new sdk.SpeechRecognizer(cfg,sdk.AudioConfig.fromDefaultMicrophoneInput()),pa=new sdk.PronunciationAssessmentConfig(text,sdk.PronunciationAssessmentGradingSystem.HundredMark,sdk.PronunciationAssessmentGranularity.Phoneme,true)
 pa.applyTo(r);r.sessionStarted=()=>on('listen');r.speechEndDetected=()=>on('score')
 try{
  const x=await new Promise((ok,no)=>r.recognizeOnceAsync(ok,e=>no(Error(String(e)))))
  if(x.reason===sdk.ResultReason.NoMatch)throw Error('silent')
  if(x.reason===sdk.ResultReason.Canceled){const c=sdk.CancellationDetails.fromResult(x),m=String(c.errorDetails||'');throw Error(/401|403|auth/i.test(m)?'key':/1006|connect/i.test(m)?'link':/permission|NotAllowed|microphone/i.test(m)?'mic':/429|quota/i.test(m)?'busy':'net')}
  const n=JSON.parse(x.properties.getProperty(sdk.PropertyId.SpeechServiceResponse_JsonResult)).NBest?.[0];if(!n)throw Error('silent')
  const p=n.PronunciationAssessment||{}
  return {heard:x.text||n.Display||'',total:Math.round(p.PronScore||0),exact:Math.round(p.AccuracyScore||0),smooth:Math.round(p.FluencyScore||0),full:Math.round(p.CompletenessScore||0),words:(n.Words||[]).map(w=>({w:w.Word,s:Math.round(w.PronunciationAssessment?.AccuracyScore||0),e:w.PronunciationAssessment?.ErrorType||'None'}))}
 }catch(e){const m=String(e.message||e);throw /^(silent|key|link|mic|busy|net|off|kit)$/.test(m)?e:Error(/permission|NotAllowed|microphone|NotFound|device/i.test(m)?'mic':'net')}
 finally{if(ear===r)hush()}
}
return {assess,hush,ready,read,stop,open,chips,voice,playing:()=>busy||!!el&&!el.paused&&!el.ended&&el.src!==QUIET,setup(x){state=x.state;changed=x.changed;toast=x.toast},warm:(lang,parts,rate=1)=>{if(!conn)return;const j=pack(parts)[0];if(j&&sent.length<PER_MINUTE-6)clip(lang,voice(lang),rate,j.text).catch(()=>{})}}
})()
