/* 월간 수업 체크 · 날짜마다 들은 수업을 과목별로 보여 준다 · 버튼 동작은 이름이 58로 끝난다
   날짜별 수업 이름은 S.log[날짜].v58 에 '과목|수업 이름' 으로 쌓고, 직접 체크한 과목은 S.check58[날짜] 에 둔다 */
window.month58=d=>{
const ci75=(n,c)=>window.ci75(n,c)
const {btn,icon,esc,day,save,render,go}=d
const CODES=['0','1','2','3','4','5','en','ja'],WEEK='월화수목금토일'
const name=c=>c==='en'?'영어 회화':c==='ja'?'일본어 회화':d.subjects()[c]||'',short=c=>c==='en'?'영어':c==='ja'?'일어':['국','영','수','과','논','사'][c]
const p2=n=>String(n).padStart(2,'0'),good=x=>/^\d{4}-\d\d-\d\d$/.test(x)
let ym='',focus='',seg='all'
const mine=c=>seg==='all'||(seg==='school')===(c.length===1)
/* ---------- 기록 모으기 ---------- */
function past(only){
 const S=d.S(),r=d.reg(),map={},put=(date,c,t)=>{if(!good(date)||only&&date!==only||!CODES.includes(String(c)))return;const l=(map[date]??={})[c]??=[];if(t&&!l.includes(t))l.push(t)}
 for(const [k,v] of Object.entries(r.kor46?.done||{})){if(only&&v!==only)continue;const x=d.kor()?.title(k);if(x)put(v,x.s,x.name)}
 for(const [k,v] of Object.entries(r.read22||{})){if(only&&v!==only)continue;const [g,s,t,j]=k.split('-').map(Number);put(v,s,d.unit(g,s,t,j)||'교과 수업')}
 for(const k of Object.keys(r.dates37||{}))put(k.split('_')[1]||'',2,'집중 수업')
 for(const [k,ids] of Object.entries(r.days||{}))if(Array.isArray(ids)&&(!only||k===only))ids.forEach(id=>{const x=d.old(id);if(x)put(k,x[0],x[1])})
 for(const [k,w] of Object.entries(r.essay69||{}))if(w?.done)put(w.d,4,'글 · '+(window.PEN69?.[+k.split('-')[0]]?.split('\n')[+k.split('-')[1]]?.split('|')[1]||'글감 창고'))
 const tests=(r.bank54?.exam||[]);tests.forEach(x=>put(x.d,x.s,'시험 '+x.hit+' / '+x.n))
 for(const l of Object.values(r.bank54?.act||{}))l.forEach(x=>{if(!tests.some(t=>t.d===x))put(x,2,'수학 문제 은행')})
 return map
}
/* 수업을 다시 들으면 예전 날짜가 지워지므로 그날그날 이름을 따로 남긴다 */
function add(c,title,date=day()){const h=d.log(date),a=h.v58=Array.isArray(h.v58)?h.v58:[],x=c+'|'+String(title).replace(/[<>|]/g,'').slice(0,60);if(!a.includes(x)&&a.length<60)a.push(x)}
function keep(){const now=past(day())[day()];if(now)for(const [c,l] of Object.entries(now))(l.length?l:['수업']).forEach(t=>add(c,t))}
function all(){
 const S=d.S(),map=past(),put=(date,c,t)=>{const l=(map[date]??={})[c]??=[];if(t&&!l.includes(t))l.push(t)}
 for(const [k,h] of Object.entries(S.log||{})){
  if(!good(k))continue
  for(const x of Array.isArray(h.v58)?h.v58:[]){const i=String(x).indexOf('|'),c=String(x).slice(0,i);if(CODES.includes(c))put(k,c,String(x).slice(i+1))}
  for(const c of ['en','ja'])if(h[c]>0&&!map[k]?.[c])put(k,c,'말하기와 듣기 '+h[c]+'번')
 }
 for(const [k,l] of Object.entries(S.check58||{}))if(good(k)&&Array.isArray(l))l.forEach(c=>{if(CODES.includes(c))put(k,c,'직접 체크')})
 return map
}
/* ---------- 달력 ---------- */
const thisMonth=()=>day().slice(0,7)
const move=(x,n)=>{const t=new Date(+x.slice(0,4),+x.slice(5)-1+n,1);return t.getFullYear()+'-'+p2(t.getMonth()+1)}
function cells(x){const y=+x.slice(0,4),m=+x.slice(5),lead=(new Date(y,m-1,1).getDay()+6)%7,n=new Date(y,m,0).getDate();return [...Array(lead).fill(''),...Array.from({length:n},(_,i)=>x+'-'+p2(i+1))]}
const planned=date=>{const S=d.S(),p=d.plan();if(!p||date<(S.since58||day()))return null;return (p[new Date(date+'T00:00').getDay()]||[]).filter(k=>k!=='read').map(k=>k==='talk'?S.lang:k)}
const label=date=>{const t=new Date(date+'T00:00');return (t.getMonth()+1)+'월 '+t.getDate()+'일 '+'일월화수목금토'[t.getDay()]+'요일'}
function grid(x,map,big){
 const now=day()
 return '<div class="grid58 '+(big?'big58':'')+'" role="grid" aria-label="'+x.slice(0,4)+'년 '+(+x.slice(5))+'월">'+[...WEEK].map(w=>'<i>'+w+'</i>').join('')+cells(x).map(date=>{
  if(!date)return '<span></span>'
  const has=CODES.filter(c=>mine(c)&&map[date]?.[c]),need=big&&date<=now?planned(date)?.filter(mine):null,full=need?.length&&need.every(c=>map[date]?.[c])
  return '<button type="button" data-a="'+(big?'pick58:':'see58:')+date+'" class="'+(date===now?'now58 ':'')+(big&&date===focus?'on58 ':'')+(has.length?'did58 ':'')+(date>now?'late58':'')+'" aria-label="'+label(date)+' '+(has.length?has.map(name).join(', ')+' 공부함':'기록 없음')+'"><b>'+(+date.slice(8))+'</b>'+(full?'<em title="시간표를 모두 지킨 날">'+ci75('t-star')+'</em>':'')+'<span>'+(big?has.map(c=>'<u class="c58'+c+'">'+short(c)+'</u>').join(''):has.slice(0,4).map(c=>'<u class="c58'+c+'"></u>').join(''))+'</span></button>'
 }).join('')+'</div>'
}
function sums(x,map){
 const S=d.S(),days=Object.keys(map).filter(k=>k.startsWith(x)&&CODES.some(c=>mine(c)&&map[k][c])),per={};let n=0
 for(const k of days)for(const c of CODES)if(mine(c)&&map[k][c]){const m=Math.max(1,map[k][c].length);per[c]=(per[c]||0)+m;n+=m}
 const min=Math.round(Object.entries(S.log||{}).filter(([k])=>k.startsWith(x)).reduce((t,[,h])=>t+(+h.ms||0),0)/60000)
 const plans=cells(x).filter(k=>k&&k<=day()).map(k=>[k,planned(k)?.filter(mine)]).filter(([,p])=>p?.length),kept=plans.filter(([k,p])=>p.every(c=>map[k]?.[c])).length
 return {days:days.length,n,per,min,plans:plans.length,kept}
}
const time=m=>m<60?m+'분':Math.floor(m/60)+'시간'+(m%60?' '+m%60+'분':'')
/* ---------- 화면 ---------- */
function view(){
 ym||=thisMonth();if(!focus.startsWith(ym))focus=''
 const S=d.S(),map=all(),s=sums(ym,map),now=day()
 if(!focus){const l=Object.keys(map).filter(k=>k.startsWith(ym)&&k<=now).sort();focus=ym===thisMonth()?now:l.at(-1)||ym+'-01'}
 const got=map[focus]||{},hit=CODES.filter(c=>mine(c)&&got[c]),need=focus<=now?planned(focus)?.filter(mine):null,own=S.check58?.[focus]||[],top=Math.max(1,...Object.values(s.per))
 return '<div class="month58"><header>'+btn('‹','mon58:-1','step58','지난달')+'<h1>'+ym.slice(0,4)+'년 '+(+ym.slice(5))+'월 수업 체크</h1>'+btn('›','mon58:1','step58','다음 달')+(ym===thisMonth()?'':btn('이번 달','now58','soft58'))+'</header>'
 +'<div class="bar58"><div class="seg58" role="tablist">'+[['all','전체'],['school','학원'],['lang','언어공부']].map(([k,n])=>'<button type="button" role="tab" data-a="seg58:'+k+'" aria-selected="'+(seg===k)+'">'+n+'</button>').join('')+'</div></div>'
 +'<div class="sum58">'+[['공부한 날',s.days+'일'],['들은 수업',s.n+'개'],['공부 시간',time(s.min)],['시간표 지킨 날',s.plans?s.kept+' / '+s.plans+'일':'–']].map(([t,v])=>'<div><small>'+t+'</small><strong>'+v+'</strong></div>').join('')+'</div>'
 +'<div class="wrap58"><section class="box58">'+grid(ym,map,true)+'</section>'
 +'<div class="side58"><section class="box58" aria-live="polite"><h2>'+label(focus)+'</h2>'
 +(need?.length?'<p class="need58">'+need.map(c=>'<span class="'+(got[c]?'ok58':'')+'">'+(got[c]?icon('check',14):'')+name(c)+(got[c]?'':focus===now?' 아직':' 빠짐')+'</span>').join('')+'</p>':'')
 +(hit.length?'<ul class="list58">'+hit.map(c=>'<li><u class="c58'+c+'">'+name(c)+'</u><div>'+(got[c].length?got[c]:['수업']).map(t=>'<p>'+esc(t)+'</p>').join('')+'</div></li>').join('')+'</ul>':'<p class="none58">'+(focus>now?'아직 오지 않은 날이에요.':'이날 들은 수업이 없어요.')+'</p>')+(window.gd77?.seen(focus)||'')
 +(focus<=now?'<details class="own58" '+(own.length?'open':'')+'><summary>직접 체크하기</summary><p>문제집이나 학교 공부처럼 사이트 밖에서 한 공부도 표시할 수 있어요.</p><div>'+CODES.filter(mine).map(c=>btn((own.includes(c)?icon('check',15):'')+name(c),'check58:'+focus+'_'+c,own.includes(c)?'on58b':'')).join('')+'</div></details>':'')+'</section>'
 +'<section class="box58"><h2>이달의 과목별 수업</h2>'+(s.n?'<div class="per58">'+CODES.filter(c=>s.per[c]).sort((a,b)=>s.per[b]-s.per[a]).map(c=>'<p><b>'+name(c)+'</b><i><u class="c58'+c+'" style="width:'+Math.round(s.per[c]/top*100)+'%"></u></i><span>'+s.per[c]+'개</span></p>').join('')+'</div>':'<p class="none58">수업을 마치면 여기에 모여요.</p>')+'</section>'
 +'<div class="more58">'+btn(icon('cal',18)+' 시간표 '+(d.plan()?'바꾸기':'만들기'),'plan52','soft58')+btn(icon('chart',18)+' 보호자 페이지','parent21','soft58')+btn(icon('chart',18)+' 언어 기록','chart','soft58')+'</div></div></div></div>'
}
/* 첫 페이지에 넣는 작은 달력 */
function mini(){
 const was=seg;seg='all';const x=thisMonth(),map=all(),s=sums(x,map),out='<section class="box58 mini58"><div class="head58"><h2>'+(+x.slice(5))+'월 수업 체크</h2>'+btn('자세히 보기','month58','link58')+'</div>'+grid(x,map,false)+'<p>'+(s.days?'이번 달에 <b>'+s.days+'일</b> 공부하고 수업 <b>'+s.n+'개</b>를 들었어요.':'수업을 들으면 달력에 표시돼요.')+'</p>'+(window.gd77?.home()||'')+'</section>';seg=was;return out
}
function act(a,v){
 const S=d.S()
 if(a==='month58'){ym=thisMonth();focus=day();return go('month58')}
 if(a==='see58'){ym=v.slice(0,7);focus=v;return go('month58')}
 if(a==='mon58'){const x=move(ym||thisMonth(),+v);ym=x;focus='';return render()}
 if(a==='now58'){ym=thisMonth();focus=day();return render()}
 if(a==='seg58'){seg=v;return render()}
 if(a==='pick58'){focus=v;render();if(innerWidth<900)document.querySelector('.side58')?.scrollIntoView({block:'nearest',behavior:'smooth'});return}
 if(a==='check58'){const [k,c]=v.split('_'),m=S.check58??={},l=m[k]??=[],i=l.indexOf(c);i<0?l.push(c):l.splice(i,1);if(!l.length)delete m[k];save();return render()}
}
document.head.insertAdjacentHTML('beforeend',`<style>
.month58{max-width:1120px;margin:0 auto;display:grid;gap:14px;word-break:keep-all}
#app .month58>header{background:none;border:0;padding:0;box-shadow:none;height:auto;position:static;display:flex;align-items:center;gap:8px;flex-wrap:wrap}#app .month58 h1{font-size:clamp(21px,3.2vw,28px);margin:0 4px}
#app .step58{width:46px;min-height:46px;padding:0;border:0;border-radius:14px;background:#fff;color:#28414f;font-size:24px;box-shadow:0 1px 6px #1d3a4412}
#app .soft58{border:0;border-radius:14px;min-height:46px;padding:8px 14px;background:#fff;color:#28414f;font-size:15px;font-weight:600;box-shadow:0 1px 6px #1d3a4412;display:inline-flex;align-items:center;gap:7px}
.seg58{display:flex;gap:5px;background:#ffffffb8;border-radius:15px;padding:5px;max-width:380px}#app .seg58 button{flex:1;border:0;background:none;box-shadow:none;border-radius:11px;min-height:44px;padding:6px;font-size:15px;font-weight:600;color:#40505e}#app .seg58 button[aria-selected=true]{background:var(--a24);color:#fff}
.sum58{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.sum58>div{background:#fff;border-radius:18px;padding:14px 16px;box-shadow:0 1px 8px #1d3a440f}.sum58 small{display:block;font-size:14px;color:#4d5c6b}.sum58 strong{font-size:22px;color:#1f2d3a;font-weight:700}
.wrap58{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(300px,1fr);gap:14px;align-items:start}.side58{display:grid;gap:14px}
.box58{background:#fff;border-radius:24px;padding:18px;box-shadow:0 2px 14px #1d3a4412;min-width:0}#app .box58 h2{font-size:20px;margin:0 0 10px}
.grid58{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}.grid58>i{font-style:normal;text-align:center;font-size:14px;color:#4d5c6b;padding:2px 0 4px}.grid58>i:nth-child(6){color:#2c5ea8}.grid58>i:nth-child(7){color:#b0402f}
#app .grid58 button{position:relative;display:grid;align-content:start;justify-items:center;gap:3px;border:0;background:#f5f7f9;border-radius:12px;min-height:46px;padding:5px 2px;color:#2a3947;box-shadow:none;font-weight:400}
#app .grid58 button b{font-size:15px;font-weight:600}.grid58 button span{display:flex;gap:3px;flex-wrap:wrap;justify-content:center;min-height:7px}.grid58 u{text-decoration:none;width:7px;height:7px;border-radius:50%}
#app .grid58 .did58{background:#e9f4ef}#app .grid58 .late58{background:none;color:#8a95a0}#app .grid58 .now58{outline:2px solid var(--a24);outline-offset:-2px}#app .grid58 .on58{background:var(--t24);outline:3px solid var(--a24);outline-offset:-3px}
.grid58 em{position:absolute;right:5px;top:5px;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;background:#1f7a5a;color:#fff}
#app .big58 button{min-height:92px;padding:8px 4px}#app .big58 button b{font-size:17px}.big58 u{width:auto;height:auto;min-width:26px;border-radius:8px;padding:2px 6px;font-size:14px;line-height:1.35;font-weight:600;text-align:center}
.c580{background:#ffe0d6;color:#96391f}.c581{background:#d5eef1;color:#1c5e69}.c582{background:#e4dcfb;color:#4f3b8c}.c583{background:#dcefd2;color:#2f6238}.c584{background:#fbe7bd;color:#74490a}.c585{background:#d8e5fa;color:#264d8d}.c58en{background:#d3f0e2;color:#175a42}.c58ja{background:#fbdce6;color:#8c2b4e}
.grid58:not(.big58) .c580{background:#e0745a}.grid58:not(.big58) .c581{background:#2f97a6}.grid58:not(.big58) .c582{background:#7d64cc}.grid58:not(.big58) .c583{background:#5b9f58}.grid58:not(.big58) .c584{background:#dc9a22}.grid58:not(.big58) .c585{background:#4a7fd1}.grid58:not(.big58) .c58en{background:#26976c}.grid58:not(.big58) .c58ja{background:#d4557f}
.need58{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px}.need58 span{display:inline-flex;align-items:center;gap:4px;border-radius:99px;padding:5px 12px;font-size:15px;background:#fdeeea;color:#93391f}.need58 .ok58{background:#e2f3ea;color:#1b6146}
.list58{list-style:none;margin:0;padding:0;display:grid;gap:10px}.list58 li{display:flex;gap:11px;align-items:flex-start}.list58 u{flex:none;text-decoration:none;border-radius:9px;padding:4px 10px;font-size:15px;font-weight:600}.list58 p{margin:2px 0 4px;font-size:16px;line-height:1.5;color:#22303d}.none58{font-size:16px;color:#4d5c6b;margin:4px 0}
.own58{margin-top:14px;border-top:1px solid #e6ebf0;padding-top:8px}.own58 summary{min-height:44px;display:flex;align-items:center;font-size:16px;font-weight:600;color:var(--a24);cursor:pointer}.own58 p{font-size:15px;line-height:1.5;margin:0 0 10px;color:#4d5c6b}.own58 div{display:flex;flex-wrap:wrap;gap:8px}#app .own58 button{border:1px solid #d3dce4;background:#fff;border-radius:99px;min-height:44px;padding:6px 14px;font-size:15px;color:#23313d;box-shadow:none;display:inline-flex;align-items:center;gap:5px}#app .own58 .on58b{background:var(--a24);color:#fff;border-color:transparent}
.per58 p{display:grid;grid-template-columns:86px 1fr 46px;gap:10px;align-items:center;margin:9px 0;font-size:15px}.per58 b{font-weight:600}.per58 i{height:12px;border-radius:9px;background:#eef2f5;overflow:hidden}.per58 u{display:block;height:100%;min-width:12px;border-radius:9px}.per58 span{text-align:right}
.per58 .c580{background:#e0745a}.per58 .c581{background:#2f97a6}.per58 .c582{background:#7d64cc}.per58 .c583{background:#5b9f58}.per58 .c584{background:#dc9a22}.per58 .c585{background:#4a7fd1}.per58 .c58en{background:#26976c}.per58 .c58ja{background:#d4557f}
.more58{display:flex;flex-wrap:wrap;gap:8px}
.head58{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px}#app .head58 h2{margin:0}#app .link58{border:0;background:none;box-shadow:none;color:var(--a24);font-size:15px;font-weight:600;min-height:44px;padding:6px 2px}.mini58 p{margin:12px 2px 0;font-size:16px;color:#33434f}
@media(max-width:899px){.wrap58{grid-template-columns:minmax(0,1fr)}#app .big58 button{min-height:70px}}
@media(max-width:599px){.sum58{grid-template-columns:1fr 1fr}.sum58>div{padding:11px 14px}.box58{padding:15px 11px;border-radius:20px}.side58 .box58{padding:16px 15px}#app .big58 button{min-height:62px;padding:6px 1px}.big58 button span{gap:2px}.big58 u{min-width:0;width:9px;height:9px;padding:0;font-size:0;border-radius:50%}
.big58 .c580{background:#e0745a}.big58 .c581{background:#2f97a6}.big58 .c582{background:#7d64cc}.big58 .c583{background:#5b9f58}.big58 .c584{background:#dc9a22}.big58 .c585{background:#4a7fd1}.big58 .c58en{background:#26976c}.big58 .c58ja{background:#d4557f}.grid58 em{right:2px;top:2px;width:15px;height:15px}}
</style>`)
const did=c=>{const x=all()[day()];return !!x?.[c]}
return {view,mini,act,add,keep,all,did}
}
