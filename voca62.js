/* 낱말장(영어 초등 800 · 중학 600 · 고등 600, 일본어 기초 400 · 다음 단계 400) · 버튼 동작은 이름이 62로 끝난다.
   자료는 voca62-data.js, voca62-m.js, voca62-h.js, voca62-ja.js, voca62-ja2.js
   기록: S.voca62.lv = {en:고른 단계, ja:…}, S.voca62.d(영어), .j(일본어) = {낱말 번호: [익힌 단계 0~5, 다음 복습 날짜]} · 번호 = 주제*20 + 차례 */
window.voca62=({btn,icon,esc,shuffle,day,S,save,render,go,openSheet,closeSheet,sheet,say:speakIt,stop,ready,log,mark=()=>{}})=>{
const say=(w,rate,done)=>speakIt(w,rate,done,K)
const BOOK={en:window.VOCA62||[],ja:window.VOCA62J||[]},EACH=Object.fromEntries(Object.entries(BOOK).map(([l,b])=>[l,b.flatMap((t,i)=>t.w.map(([w,k,r,ck],j)=>l==='en'?{id:i*20+j,t:i,w,k,c:r,ck}:{id:i*20+j,t:i,w,k,r}))])),GAP=[0,1,3,7,14,30]
let K='en',V=BOOK.en,ALL=EACH.en
/* 단계: [이름, 첫 주제, 끝 주제]. 따로 고르지 않으면 나이에 맞춘다 */
const STEP={en:[['초등',0,40],['중학',40,70],['고등',70,100]],ja:[['기초',0,20],['다음 단계',20,40]]}
const steps=()=>STEP[K].filter(x=>x[1]<V.length),LV=()=>{const a=S().age||0,n=S().voca62?.lv?.[K];return Math.min(steps().length-1,n>=0?n:K==='ja'?0:a<2?0:a<3?1:2)}
const span=()=>{const [,a,b]=steps()[LV()];return [a,Math.min(b,V.length)]},part=()=>{const [a,b]=span();return ALL.slice(a*20,b*20)},stepOf=t=>STEP[K].findIndex(x=>t>=x[1]&&t<x[2])
const setLv=n=>{const v=S().voca62??={d:{}};(v.lv??={})[K]=n;save()}
const use=l=>{K=l;V=BOOK[l];ALL=EACH[l]}
const db=()=>{const v=S().voca62??={d:{}};return K==='ja'?v.j??={}:v.d??={}}
/* 일본어는 한자 위에 읽는 법을 단다 */
const show=x=>x.r?'<ruby>'+esc(x.w)+'<rt>'+x.r+'</rt></ruby>':esc(x.w)
const lv=id=>db()[id]?.[0]??-1,known=id=>lv(id)>=2,doneT=t=>V[t].w.filter((_,j)=>known(t*20+j)).length
const blank=(x,done)=>esc(x.c).replace(new RegExp('(^|[^a-zA-Z])('+x.w+')(?![a-zA-Z])','i'),(_,a,w)=>a+(done?'<u>'+w+'</u>':'<u>　　　</u>'))
let T=null,hide='',Q=null
/* 오늘 공부할 낱말: 복습 날이 된 것을 먼저, 모자라면 새 낱말을 차례로 */
const today=()=>{const D=db(),n=day(),due=ALL.filter(x=>D[x.id]&&D[x.id][0]<5&&D[x.id][1]<=n).sort((a,b)=>D[a.id][1].localeCompare(D[b.id][1])).slice(0,10);return {due,list:[...due,...part().filter(x=>!D[x.id]).slice(0,10-due.length)]}}
const pick=l=>{if(l!==K)use(l)}
const count=(l=part())=>l.filter(x=>known(x.id)).length
const row=(x,h)=>{const L=lv(x.id);return '<article class="w62'+(L>=2?' ok62':'')+'">'+btn(icon('sound',20),'say62:'+x.id,'ear62',x.w+' 듣기')+'<div><b lang="'+K+'">'+(h==='en'?btn((K==='ja'?'일본어':'영어')+' 보기','peek62:'+x.id,'peek62'):show(x))+'</b><span>'+(h==='ko'?btn('뜻 보기','peek62:'+x.id,'peek62'):esc(x.k))+'</span>'+(x.c&&!h?'<button type="button" class="use62" data-a="use62:'+x.id+'"><span lang="en">'+esc(x.c)+'</span><small>'+esc(x.ck)+'</small></button>':'')+'</div><i title="익힌 정도" aria-label="익힌 정도 '+Math.max(0,L)+' / 5">'+[1,2,3,4,5].map(n=>'<u class="'+(L>=n?'on62':'')+'"></u>').join('')+'</i></article>'}
function view(){
 const {due,list}=today(),P=part(),c=count(),[A,B]=span(),nm=steps()[LV()][0]
 if(T==null)return '<div class="v62"><header><div><h1>'+(K==='ja'?'일본어 낱말장':'영어 낱말장')+'</h1><p>하루 10개씩 익히고, 맞힌 낱말은 1일, 3일, 7일, 14일 뒤에 다시 나와요.</p></div><div class="sum62"><b>'+c+'</b><span>/ '+P.length+' 익힘</span><progress max="'+P.length+'" value="'+c+'"></progress></div></header>'
 +(steps().length>1?'<div class="steps62" role="tablist" aria-label="낱말 단계">'+steps().map(([n,a,b],i)=>'<button type="button" role="tab" aria-selected="'+(i===LV())+'" data-a="step62:'+i+'"><b>'+n+'</b><small>'+count(ALL.slice(a*20,b*20))+' / '+(Math.min(b,V.length)-a)*20+'</small></button>').join('')+'</div>':'')
 +'<section class="day62"><div><h2>오늘의 낱말 '+list.length+'개</h2><p>'+(list.length?(due.length?'복습 '+due.length+'개':'')+(due.length&&list.length>due.length?' · ':'')+(list.length>due.length?nm+' 새 낱말 '+(list.length-due.length)+'개':''):nm+' 낱말 '+P.length+'개를 모두 배웠어요. 복습 날이 되면 여기에 나와요.')+'</p></div>'+(list.length?btn('시작하기','today62','go62'):'')+'<div class="chips62">'+list.map(x=>'<span lang="'+K+'">'+show(x)+'</span>').join('')+'</div></section>'
 +'<h2 class="cap62">'+nm+' 낱말 · 주제별로 보기</h2><div class="grid62">'+V.slice(A,B).map((t,n)=>{const i=A+n,d=doneT(i);return btn((window.pic61?.pic(t.p,'t62')||'')+'<span><b>'+t.n+'</b><small>'+d+' / 20</small></span><progress max="20" value="'+d+'"></progress>','theme62:'+i,'card62')}).join('')+'</div></div>'
 const t=V[T],l=ALL.slice(T*20,T*20+20)
 return '<div class="v62"><header class="in62">'+(window.pic61?.pic(t.p,'b62')||'')+'<div>'+btn('‹ 모든 주제','theme62:-1','back62')+'<h1>'+t.n+'</h1><p>낱말 20개 · 익힌 낱말 '+doneT(T)+'개</p><div class="btns62">'+btn('문제 풀기','quiz62:'+T,'go62')+btn(icon('sound',18)+' 모두 듣기','all62','soft62')+'</div></div></header>'
 +'<div class="tools62" role="group" aria-label="가리고 외우기">'+[['','모두 보기'],['ko','뜻 가리기'],['en',(K==='ja'?'일본어':'영어')+' 가리기']].map(([k,n])=>btn(n,'hide62:'+k,hide===k?'on62':'')).join('')+'</div><div class="list62">'+l.map(x=>row(x,hide)).join('')+'</div>'
 +'<div class="next62">'+(T>A?btn('‹ '+V[T-1].n,'theme62:'+(T-1),'soft62'):'<span></span>')+(T<B-1?btn(V[T+1].n+' ›','theme62:'+(T+1),'soft62'):'')+'</div></div>'
}
/* ---------- 문제 ---------- */
/* 오답은 같은 단계에서, 같은 꼴(움직임말·꾸밈말·이름)의 낱말부터 고르고 뜻이 겹치는 것은 뺀다 */
const shape=x=>{const k=x.split(/[·(]/)[0];return /다$/.test(k)?1:/[는은한운된진쓴센]$|[가-힣]{2}(의|인)$/.test(k)?2:/[게히]$|으로$/.test(k)?3:0}
const near=x=>{const [,a,b]=STEP[K][stepOf(x.t)],l=shuffle(ALL.slice(a*20,b*20)),p=shape(x.k);return stepOf(x.t)?[...l.filter(y=>shape(y.k)===p),...l.filter(y=>shape(y.k)!==p)]:l}
const far=(x,n)=>{const o=[],seen=new Set([x.k,x.w]),mean=new Set(x.k.split('·'));for(const y of near(x))if(y.t!==x.t&&!seen.has(y.k)&&!seen.has(y.w)&&!y.k.split('·').some(z=>mean.has(z))){seen.add(y.k);o.push(y);if(o.length===n)break}return o}
const spell=x=>K==='ja'?x.r||x.w:x.w,letters=x=>K==='ja'?/^[ぁ-ん]{3,7}$/.test(spell(x)):/^[a-z]{3,8}$/.test(x.w)
function kinds(x,i){const L=Math.max(0,lv(x.id)),a=['ko','en'];if(ready())a.push('ear');if(x.c)a.push('gap');if(letters(x)&&L>=1)a.push('spell');return a[(i+L)%a.length]}
function start(list,title,learn){
 Q={title,list,i:0,hit:0,miss:[],learn:learn?list.filter(x=>lv(x.id)<0):[],items:shuffle(list.slice()).map((x,i)=>({x,k:kinds(x,i)})),pick:null,put:[]}
 Q.items.forEach(q=>{if(q.k==='spell'){q.box=shuffle([...spell(q.x)].map((c,n)=>({c,n})));if(q.box.map(b=>b.c).join('')===spell(q.x))q.box.reverse()}else q.o=shuffle([q.x,...far(q.x,3)])})
 draw()
}
function draw(){
 let b=''
 const head=(n,m)=>'<div class="top62"><small>'+esc(Q.title)+'</small><b>'+n+' / '+m+'</b><progress max="'+m+'" value="'+n+'"></progress></div>'
 if(Q.learn.length)b=head(0,Q.items.length)+'<h2>먼저 새 낱말 '+Q.learn.length+'개를 듣고 따라 말해요</h2><div class="list62">'+Q.learn.map(x=>row(x,'')).join('')+'</div><footer>'+btn(icon('sound',18)+' 모두 듣기','all62','soft62')+btn('문제 풀기','begin62','go62')+'</footer>'
 else if(Q.i>=Q.items.length){const n=Q.items.length;b='<div class="end62"><h2>'+n+'문제 중 '+Q.hit+'문제를 맞혔어요</h2><p>'+(Q.miss.length?'틀린 낱말은 내일 다시 나와요. 한 번 더 듣고 따라 말해 보세요.':'모두 맞혔어요. 며칠 뒤에 다시 만나요.')+'</p>'+(Q.miss.length?'<div class="list62">'+Q.miss.map(x=>row(x,'')).join('')+'</div>':'')+'<footer>'+(Q.miss.length?btn('틀린 낱말 다시 풀기','again62','soft62'):'')+btn('낱말장으로','close62','go62')+'</footer></div>'}
 else{
  const q=Q.items[Q.i],x=q.x,done=Q.pick!=null,ear=btn(icon('sound',22)+' 듣기','say62:'+x.id,'soft62')
  const ask=q.k==='ko'?'<small>뜻을 고르세요</small><strong lang="'+K+'">'+show(x)+'</strong>'+ear:q.k==='en'?'<small>알맞은 '+(K==='ja'?'일본어':'영어')+' 낱말을 고르세요</small><strong>'+esc(x.k)+'</strong>'+(done?ear:''):q.k==='ear'?'<small>소리를 듣고 뜻을 고르세요</small>'+(done?'<strong lang="'+K+'">'+show(x)+'</strong>':'')+ear:q.k==='gap'?'<small>빈칸에 알맞은 낱말을 고르세요</small><strong class="gap62" lang="en">'+blank(x,done)+'</strong><p>'+esc(x.ck)+'</p>'+(done?ear:''):'<small>글자를 차례로 눌러 낱말을 만드세요</small><strong>'+esc(x.k)+'</strong><p class="put62" lang="'+K+'">'+[...spell(x)].map((_,n)=>'<i>'+(Q.put[n]?Q.put[n].c:'')+'</i>').join('')+'</p>'+(done?ear:'')
  const opts=q.k==='spell'?(done?'':'<div class="keys62">'+q.box.map(c=>btn(c.c,'key62:'+c.n,Q.put.some(p=>p.n===c.n)?'used62':'')).join('')+btn('지우기','del62','soft62')+'</div>'):'<div class="opts62">'+q.o.map((y,n)=>btn(q.k==='en'||q.k==='gap'?'<span lang="'+K+'">'+show(y)+'</span>':esc(y.k),'pick62:'+n,done?(y===x?'yes62':Q.pick===n?'no62':''):'')).join('')+'</div>'
  b=head(Q.i,Q.items.length)+'<div class="ask62"><section>'+ask+'</section><section>'+opts+(done?'<p class="res62" role="status">'+(Q.ok?'맞았어요!':'정답은 <b lang="'+K+'">'+show(x)+'</b>, 뜻은 ‘'+esc(x.k)+'’예요.')+(x.c&&q.k!=='gap'?'<small class="with62"><span lang="en">'+esc(x.c)+'</span> '+esc(x.ck)+'</small>':'')+'</p>':'')+'</section></div><footer>'+(done?btn(Q.i+1===Q.items.length?'결과 보기':'다음 문제','next62','go62'):btn('모르겠어요','pick62:-1','soft62'))+'</footer>'
 }
 openSheet('<div class="q62">'+b+'</div>')
}
function grade(ok){
 const q=Q.items[Q.i],x=q.x,D=db(),L=D[x.id]?.[0]??0,early=D[x.id]&&D[x.id][1]>day()
 Q.ok=ok
 if(ok){Q.hit++;if(!early||L<2)D[x.id]=[Math.min(5,Math.max(1,L+1)),day(GAP[Math.min(5,Math.max(1,L+1))])]}
 else{Q.miss.push(x);D[x.id]=[Math.max(0,Math.min(1,L-1)),day(1)]}
 log(ok,K);save();draw();say(x.w)
}
let run=0
function all(list){const id=++run,n=[...list];const step=ok=>{if(id!==run||ok===false||!n.length)return;const x=n.shift();say(x.w,1,r=>setTimeout(()=>step(r),450))};step()}
function act(a,v){
 const n=+v
 if(a==='open62'){const [,l,n]=String(v||'').match(/^(en|ja)(\d)?$/)||[];use(l||S().lang||'en');if(n)setLv(+n);T=null;hide='';return go('voca62')}
 if(a==='theme62'){run++;stop();T=n<0?null:n;if(T!=null&&stepOf(T)!==LV())setLv(stepOf(T));hide='';render();return window.scrollTo(0,0)}
 if(a==='step62'){run++;stop();setLv(n);return render()}
 if(a==='use62'){run++;return say(ALL[n].c)}
 if(a==='hide62'){hide=v||'';return render()}
 if(a==='peek62'){const e=document.querySelector('[data-a="peek62:'+n+'"]'),x=ALL[n];if(e)e.outerHTML=e.closest('b')?show(x):esc(x.k);return say(x.w)}
 if(a==='say62'){run++;return say(ALL[n].w)}
 if(a==='all62'){stop();return all(Q?.learn.length&&sheet.open?Q.learn:ALL.slice(T*20,T*20+20))}
 if(a==='today62')return start(today().list,'오늘의 낱말',true)
 if(a==='quiz62')return start(ALL.slice(n*20,n*20+20),V[n].n,false)
 if(a==='begin62'){run++;stop();Q.learn=[];draw();return hearNow()}
 if(!Q||/^(pick|key|del|next)62$/.test(a)&&!Q.items[Q.i])return
 if(a==='pick62'){if(Q.pick!=null)return;const q=Q.items[Q.i];Q.pick=n;return grade(n>=0&&q.o?.[n]===q.x)}
 if(a==='key62'){const q=Q.items[Q.i];if(Q.pick!=null||Q.put.some(p=>p.n===n))return;Q.put.push(q.box.find(b=>b.n===n));if(Q.put.length===spell(q.x).length){Q.pick=0;return grade(Q.put.map(p=>p.c).join('')===spell(q.x))}return draw()}
 if(a==='del62'){Q.put.pop();return draw()}
 if(a==='next62'){Q.i++;Q.pick=null;Q.put=[];if(Q.i>=Q.items.length)mark('낱말장 · '+Q.title,K);draw();return hearNow()}
 if(a==='again62')return start(Q.miss.slice(),Q.title,false)
 if(a==='close62'){Q=null;stop();closeSheet();return render()}
}
const hearNow=()=>{const q=Q?.items[Q.i];if(q&&(q.k==='ear'||q.k==='ko'))say(q.x.w)}
document.head.insertAdjacentHTML('beforeend',`<style>
.v62{display:grid;gap:18px;color:#16223a}.v62 button,.q62 button{cursor:pointer;font-family:inherit}.v62 h1{margin:0 0 6px!important;font-size:clamp(26px,3vw,36px)!important}.v62 p{margin:0;font-size:17px;line-height:1.6;color:#43506a}
.v62>header{background:none;border:0;box-shadow:none;padding:0;position:static;height:auto;display:flex;justify-content:space-between;align-items:end;gap:24px}.v62>header>div:first-child{max-width:660px}.sum62{flex:none;min-width:210px;text-align:right}.sum62 b{font-size:34px;color:var(--a24)}.sum62 span{font-size:16px;color:#43506a}
.v62 progress,.q62 progress{display:block;width:100%;height:8px;border:0;border-radius:9px;overflow:hidden;background:#dde5ea;appearance:none}.v62 progress::-webkit-progress-bar,.q62 progress::-webkit-progress-bar{background:#dde5ea}.v62 progress::-webkit-progress-value,.q62 progress::-webkit-progress-value{background:var(--a24,#176b63);border-radius:9px}.v62 progress::-moz-progress-bar,.q62 progress::-moz-progress-bar{background:var(--a24,#176b63)}
.day62{display:grid;grid-template-columns:1fr auto;gap:14px 20px;align-items:center;background:#fff;border-radius:22px;padding:22px 24px;box-shadow:0 4px 18px #1c34500d}.day62 h2{margin:0 0 2px!important;font-size:24px}.chips62{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}.chips62 span{background:var(--t24,#dcefeb);color:#14312d;border-radius:9px;padding:6px 13px;font-size:17px;font-weight:600}
#app .go62,#sheet .go62{background:var(--a24,#176b63);color:#fff;border:0;border-radius:14px;min-height:52px;padding:10px 28px;font-size:18px;font-weight:700;box-shadow:none}#app .soft62,#sheet .soft62{background:#eaf0f3;color:#1d3a4a;border:0;border-radius:13px;min-height:48px;padding:9px 18px;font-size:17px;font-weight:600;box-shadow:none;display:inline-flex;align-items:center;gap:6px}
#app .cap62{margin:6px 0 -6px!important;font-size:22px}.grid62{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:14px}
#app .card62{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:0 0 12px;overflow:hidden;background:#fff;border:1px solid #dfe6ea;border-radius:18px;text-align:left;height:auto;box-shadow:none}#app .card62 .t62{width:100%;height:auto;aspect-ratio:1.9/1;object-fit:cover}#app .card62 span{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:10px 13px 6px}#app .card62 b{font-size:17px;line-height:1.35;color:#16223a;word-break:keep-all}#app .card62 small{flex:none;font-size:14px;color:#55606f}#app .card62 progress{width:calc(100% - 26px);margin:0 13px;height:6px}
.v62>.in62{justify-content:flex-start;align-items:center;background:#fff;border-radius:22px;overflow:hidden;gap:0}.b62{width:44%;height:auto;aspect-ratio:2/1;object-fit:cover}.in62>div{padding:18px 26px}.btns62{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}#app .back62{background:none;border:0;box-shadow:none;color:var(--a24);font-size:16px;font-weight:600;padding:6px 0;min-height:44px}
.tools62{display:flex;gap:6px;background:#fff;border-radius:16px;padding:5px;width:max-content;max-width:100%;box-sizing:border-box}#app .tools62 button{background:none;border:0;box-shadow:none;border-radius:12px;min-height:44px;padding:6px 18px;font-size:16px;font-weight:600;color:#40505e}#app .tools62 .on62{background:var(--t24);color:var(--a24)}
.list62{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:10px}.w62{display:flex;align-items:center;gap:13px;background:#fff;border:1px solid #dfe6ea;border-radius:16px;padding:10px 14px}.w62>div{flex:1;min-width:0;display:grid}.w62 b{font-size:22px;line-height:1.35;color:#16223a;overflow-wrap:break-word}.w62 span{font-size:17px;line-height:1.45;color:#3c4a5c;word-break:keep-all}.w62>i{display:grid;gap:3px}.w62 u{display:block;width:16px;height:5px;border-radius:3px;background:#dde5ea}.w62 u.on62{background:#2f8757}.w62>i{display:flex;flex-direction:column-reverse}
#app .ear62,#sheet .ear62{flex:none;width:46px;height:46px;border-radius:50%;border:0;padding:0;background:var(--t24,#dcefeb);color:var(--a24,#176b63);display:grid;place-items:center;box-shadow:none}#app .peek62,#sheet .peek62{background:#fff;border:1.5px dashed #7a90a0;color:#33506a;border-radius:10px;min-height:36px;padding:2px 14px;font-size:15px;box-shadow:none;width:max-content;margin:2px 0}
.steps62{display:flex;gap:10px;flex-wrap:wrap}#app .steps62 button{flex:1 1 130px;max-width:260px;display:flex;align-items:baseline;justify-content:center;gap:10px;min-height:58px;border:2px solid #c6d3db;border-radius:16px;background:#fff;color:#16223a;box-shadow:none;padding:8px 14px}#app .steps62 b{font-size:20px;color:inherit}#app .steps62 small{font-size:15px;color:#43506a}#app .steps62 [aria-selected=true]{background:var(--a24,#176b63);border-color:var(--a24,#176b63);color:#fff}#app .steps62 [aria-selected=true] small{color:#fff}
#app .use62,#sheet .use62{display:block;width:100%;text-align:left;background:#f1f6f8;border:0;border-radius:10px;box-shadow:none;padding:7px 11px;margin-top:5px;min-height:44px;white-space:normal}.use62 span{display:block;font-size:17px!important;font-weight:600;color:#1d3a4a!important;line-height:1.35!important}.use62 small{display:block;font-size:15px;color:#43506a;line-height:1.4;font-weight:500}
.ask62 .gap62{font-size:clamp(27px,3.3vw,42px)}.gap62 u{text-decoration:none;border-bottom:4px solid var(--a24,#176b63);color:var(--a24,#176b63)}.with62{display:block;margin-top:6px;font-size:18px!important;font-weight:500;color:#33455c!important}.with62 span{font-weight:700}
.next62{display:flex;justify-content:space-between;gap:10px}
#sheet:has(.q62){position:fixed;inset:0;width:100%;height:100dvh;max-width:none;max-height:none;margin:0;border:0;border-radius:0;box-sizing:border-box;background:#f1f5f7;overflow:auto;padding:0 clamp(14px,4vw,48px);transform:none}#sheet:has(.q62) .shwrap{max-width:1080px;margin:0 auto;padding:0}
.end62>.list62{margin-bottom:4px}.q62{min-height:100dvh;box-sizing:border-box;display:flex;flex-direction:column;gap:16px;padding:16px 0 max(16px,env(safe-area-inset-bottom));color:#16223a;text-align:left}.top62{display:grid;grid-template-columns:1fr auto;gap:8px;padding-right:56px}.top62 small{font-size:16px;color:#43506a}.top62 b{font-size:17px}.top62 progress{grid-column:1/-1}.q62 h2{margin:0!important;font-size:clamp(21px,2.3vw,28px);line-height:1.45;word-break:keep-all}.q62 p{margin:0;font-size:17px;color:#43506a}
.ask62{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:18px;align-content:center}.ask62>section{display:flex;flex-direction:column;justify-content:center;gap:12px;min-width:0}.ask62>section:first-child{background:#fff;border-radius:22px;padding:26px;align-items:center;text-align:center;min-height:min(330px,40dvh);box-sizing:border-box}.ask62 small{font-size:17px;color:#43506a}.ask62 strong{font-size:clamp(34px,4.4vw,56px);line-height:1.25;word-break:keep-all;overflow-wrap:anywhere}
.opts62{display:grid;gap:11px}#sheet .opts62 button{min-height:64px;border:2px solid #c6d3db;border-radius:16px;background:#fff;color:#16223a;font-size:22px;font-weight:600;padding:10px 20px;text-align:left;box-shadow:none;white-space:normal;word-break:keep-all}#sheet .opts62 .yes62{background:#dff3e6;border-color:#2f8757}#sheet .opts62 .no62{background:#fdecea;border-color:#c4564b}.res62{font-size:20px!important;font-weight:600;color:#16223a!important;background:#fff;border:2px solid #c6d3db;border-radius:16px;padding:13px 18px;word-break:keep-all}
.put62{display:flex;flex-wrap:wrap;justify-content:center;gap:7px}.v62 rt,.q62 rt{font-size:.5em;font-weight:500;color:#43506a}.v62 ruby,.q62 ruby{ruby-align:center}.put62 i{font-style:normal;width:40px;height:50px;border-bottom:4px solid #176b63;font-size:34px;font-weight:700;line-height:48px;text-align:center;color:#16223a}.keys62{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}#sheet .keys62 button:not(.soft62){width:62px;height:62px;border:2px solid #c6d3db;border-radius:15px;background:#fff;color:#16223a;font-size:28px;font-weight:700;padding:0;box-shadow:none}#sheet .keys62 .used62{opacity:.25}
.q62 footer{position:sticky;bottom:0;display:flex;justify-content:flex-end;gap:10px;padding:8px 0}.end62{display:grid;gap:14px}
@media(max-width:559px){#app .steps62{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}#app .steps62 button{flex-direction:column;align-items:center;gap:1px;max-width:none;padding:7px 4px}#app .steps62 b{font-size:19px}#app .steps62 small{font-size:14px}}@media(max-width:759px){.v62>header{display:grid;gap:12px}.sum62{text-align:left}.day62{grid-template-columns:1fr;padding:18px}.grid62{grid-template-columns:1fr 1fr;gap:10px}.b62{width:100%;aspect-ratio:2.3/1}.in62>div{padding:14px 18px 18px}#app .tools62{width:100%}#app .tools62 button{flex:1;padding:6px 4px}.list62{grid-template-columns:1fr}.ask62{grid-template-columns:1fr;align-content:start}.ask62>section:first-child{min-height:0;padding:20px 14px}.opts62{gap:9px}#sheet .opts62 button{min-height:56px;font-size:20px}.q62 footer>*{flex:1;justify-content:center}.put62 i{width:32px;font-size:28px}#sheet .keys62 button:not(.soft62){width:54px;height:54px}}
</style>`)
/* 놀이에서 틀린 낱말을 오늘 복습으로 보낸다 */
const miss=(en,ja)=>{const l=S().lang==='ja'?'ja':'en',w=l==='ja'?ja:en,x=EACH[l].find(y=>y.w===w||y.r===w);if(!x)return;const old=K;use(l);const D=db();D[x.id]=[0,day()];use(old);save()}
return {miss,view,act,pick}
}
