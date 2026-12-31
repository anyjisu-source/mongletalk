/* 보호자 확인: 네 자리 번호로 리포트, 평가 답안, 학습지 답지, 학습자 삭제를 잠근다. 단추 동작은 이름이 77로 끝난다
   번호는 이 기기에만 둔다(백업과 기기 동기화에 들어가지 않는다). 확인 도장과 평가 답안은 학습 기록 S.guard77 에 둔다
   { ok:{날짜:한마디}, res:[{d,t,s,h,n,q:[[문제,내 답,정답,풀이]]}] } */
window.guard77=d=>{
const {btn,icon,esc,openSheet,day}=d,KEY='mongle.guard.v2',OLD='mongle.lock.v1',GONE='mongle.gone.v1'
const load=(k,e)=>{try{return JSON.parse(localStorage.getItem(k))||e}catch{return e}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch{d.toast('이 기기에는 저장할 수 없어요.');return false}}
/* 번호를 그대로 두지 않는다 */
function hash(x,salt){let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<4000;i++)for(const c of salt+x+i){const n=c.charCodeAt();a=Math.imul(a^n,2654435761);b=Math.imul(b^n,1597334677)}return (a>>>0).toString(36)+(b>>>0).toString(36)}
const oldHash=x=>{let h=7;for(const c of 'm76'+x)h=(h*31+c.charCodeAt())%2147483647;return String(h)}
const old=()=>{try{return localStorage.getItem(OLD)||''}catch{return ''}},conf=()=>load(KEY,null),has=()=>!!conf()?.p||!!old()
const digits=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x%10).join('')
function setPin(pin){const s=digits(12),r=digits(8);if(!put(KEY,{...conf(),s,p:hash(pin,s),r:hash(r,s),n:0,t:0}))return '';try{localStorage.removeItem(OLD)}catch{}return r}
const book=()=>{const S=d.S(),x=S.guard77;return S.guard77=x&&typeof x==='object'&&!Array.isArray(x)?Object.assign(x,{ok:x.ok||{},res:Array.isArray(x.res)?x.res:[]}):{ok:{},res:[]}}
/* ---------- 번호 창 ---------- */
let box=null,then=null,why='',mode=''
const field=(id,label,n,ph='')=>'<label class="pin77">'+label+'<input id="'+id+'" type="password" inputmode="numeric" pattern="[0-9]*" autocomplete="off" maxlength="'+n+'" placeholder="'+ph+'"></label>'
const val=id=>box?.querySelector('#'+id)?.value.replace(/\D/g,'')||''
const say=t=>{const e=box?.querySelector('.msg77');if(e)e.textContent=t}
function draw(m,extra=''){
 mode=m
 if(!box){box=document.createElement('dialog');box.id='guard77';document.body.append(box);box.addEventListener('close',()=>{if(!box.open){then=null;box.innerHTML=''}});box.addEventListener('input',e=>{if(e.target.id==='pin77'&&/^\d{4}$/.test(e.target.value))enter()});box.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();enter()}})}
 box.innerHTML='<div class="in77"><img src="./pic75/pr-lock.webp" alt="">'+({
  pin:()=>'<h2>보호자 확인</h2><p>'+esc(why)+'</p>'+field('pin77','보호자 번호 네 자리',4)+'<p class="msg77" role="alert"></p>'+btn('확인','enter77','primary')+btn('번호를 잊었어요','lost77','soft'),
  make:()=>'<h2>보호자 번호 만들기</h2><p>'+(has()?'새로 쓸 번호를 정해 주세요.':esc(why)+' 아직 번호가 없으니 보호자가 직접 정해 주세요.')+'</p>'+field('new77','새 번호 네 자리',4)+field('re77','한 번 더',4)+'<p class="msg77" role="alert"></p>'+btn('이 번호로 정하기','enter77','primary'),
  code:()=>'<h2>복구 번호를 적어 두세요</h2><p>보호자 번호를 잊었을 때 한 번 쓰는 번호예요. 지금만 보여요. 학습자가 못 보는 곳에 적어 두세요.</p><b class="code77">'+extra.slice(0,4)+' '+extra.slice(4)+'</b>'+btn('적어 두었어요','enter77','primary'),
  lost:()=>'<h2>번호를 잊었어요</h2><p>'+(conf()?.r?'번호를 만들 때 적어 둔 복구 번호 여덟 자리를 넣어 주세요.':'예전에 만든 잠금이에요. 계산이 맞으면 번호를 새로 만들 수 있어요. '+sum[0]+' × '+sum[1]+'은 얼마일까요?')+'</p>'+field('lost77i',conf()?.r?'복구 번호':'답',conf()?.r?9:4)+'<p class="msg77" role="alert"></p>'+btn('확인','enter77','primary')+btn('뒤로','back77','soft')
 })[m]()+(m==='code'?'':btn('취소','cancel77','link'))+'</div>'
 if(!box.open)box.showModal()
 box.querySelector('input')?.focus()
}
let sum=[17,13]
function ask(reason,next){why=reason;draw(has()?'pin':'make');then=next}
function done(){const f=then;then=null;box.close();f?.()}
function wait(){const c=conf(),s=Math.ceil(((c?.t||0)-Date.now())/1000);if(s>0){say(s+'초 뒤에 다시 넣을 수 있어요.');return true}}
function fail(t){const c=conf()||{},n=(c.n||0)+1;put(KEY,{...c,n,t:n%5?0:Date.now()+30000*2**Math.min(6,n/5-1)});if(!wait())say(t);const i=box.querySelector('input');if(i){i.value='';i.focus()}}
function enter(){
 if(mode==='code')return done()
 if(mode==='make'){const p=val('new77');if(p.length!==4)return say('숫자 네 자리를 넣어 주세요.');if(p!==val('re77'))return say('두 번호가 달라요.');if(/^(\d)\1{3}$|^1234$|^0123$/.test(p))return say('너무 쉬운 번호예요. 다른 번호로 정해 주세요.');const r=setPin(p),f=then;if(r){draw('code',r);then=f}return}
 if(wait())return
 const c=conf()
 if(mode==='pin'){
  const p=val('pin77');if(p.length!==4)return say('숫자 네 자리를 넣어 주세요.')
  if(c?.p?hash(p,c.s)===c.p:oldHash(p)===old()){if(c?.p){put(KEY,{...c,n:0,t:0});return done()}const f=then,r=setPin(p);if(r){draw('code',r);then=f}return}
  return fail('번호가 맞지 않아요.')
 }
 if(mode==='lost'){if(c?.r?hash(val('lost77i'),c.s)===c.r:+val('lost77i')===sum[0]*sum[1]){put(KEY,{...c,n:0,t:0});const f=then;draw('make');then=f}else fail(c?.r?'복구 번호가 맞지 않아요.':'답이 맞지 않아요.')}
}
/* ---------- 리포트 잠금: 리포트 화면을 벗어나거나 5분 동안 만지지 않으면 다시 잠근다 ---------- */
const PAGES=['parent21','chart'];let opened=false,last=Date.now()
for(const t of ['pointerdown','keydown','wheel'])addEventListener(t,()=>{last=Date.now()},{passive:true})
setInterval(()=>{if(opened&&Date.now()-last>3e5){opened=false;if(PAGES.includes(d.page()))d.render()}},15000)
const shut=()=>!opened,left=page=>{if(!PAGES.includes(page))opened=false}
const gate=()=>'<div class="gate77"><img src="./pic75/pr-lock.webp" alt=""><h1>보호자만 볼 수 있어요</h1><p>'+(has()?'보호자 번호 네 자리를 넣으면 열려요.':'보호자 번호를 먼저 정해 주세요. 이 번호로 리포트와 평가 답안을 열어요.')+'</p>'+btn(has()?'보호자 번호 넣기':'보호자 번호 만들기','open77','primary')+btn('월간 수업 체크 보기','month58','soft')+'</div>'
/* ---------- 답 가리개: 보호자 번호를 넣은 그 자리만 열린다 ---------- */
const veils=new Map();let vn=0
function veil(html,text='정답과 풀이는 보호자가 번호를 넣으면 보여요.'){const id=String(++vn);veils.set(id,html);for(const k of veils.keys())if(+k<vn-12)veils.delete(k);return '<div class="veil77" data-v77="'+id+'"><p>'+text+'</p>'+btn('보호자 확인하고 답 보기','see77:'+id,'soft')+'</div>'}
const strict=()=>!!conf()?.h
/* 평가 한 번의 답안을 남긴다. 보호자가 나중에 리포트에서 볼 수 있다 */
const plain=x=>{const t=document.createElement('template');t.innerHTML=String(x??'').replace(/<\/(p|div|td|li|tr)>|<br>/g,' $&');return t.content.textContent.replace(/\{(\d+)\/(\d+)\}/g,'$1/$2').replace(/[{}]/g,'').replace(/\s+/g,' ').trim().slice(0,400)}
function keep(t,s,q){const b=book(),l=q.map(r=>r.map(plain));b.res.push({uid:Date.now().toString(36)+digits(4),d:day(),t:plain(t),s,h:l.filter(r=>r[1]===r[2]).length,n:l.length,q:l});b.res=b.res.slice(-30);d.save()}
const rows=l=>'<ol class="ans77">'+l.map(([q,m,a,w])=>'<li class="'+(m===a?'ok77':'no77')+'"><b>'+esc(q)+'</b><p>'+(m===a?'맞음':'내 답 '+esc(m||'쓰지 않음'))+' · 정답 <strong>'+esc(a)+'</strong></p>'+(w&&m!==a?'<p>'+esc(w)+'</p>':'')+'</li>').join('')+'</ol>'
const paper=l=>veil(()=>rows(l.map(r=>r.map(plain))))
/* ---------- 보호자 페이지: 탭 네 개 ---------- */
let tab=0,onlyBad=true
const TABS=['오늘 확인','평가 답안','진도','설정'],nm=c=>c==='en'?'영어 회화':c==='ja'?'일본어 회화':d.subjects()[c]||'',when=k=>(+k.slice(5,7))+'월 '+(+k.slice(8))+'일',wk=k=>'일월화수목금토'[new Date(k+'T12:00:00').getDay()]
const tabs=()=>'<div class="tabs77" role="tablist">'+TABS.map((t,i)=>'<button type="button" role="tab" data-a="tab77:'+i+'" aria-selected="'+(i===tab)+'">'+t+'</button>').join('')+'</div>'
const minOf=(p,k)=>Math.round((p.log?.[k]?.ms||0)/6e4),had=k=>{const b=book().ok[k];return b!=null}
const tests=k=>book().res.filter(r=>r.d===k)
function today(){
 const b=book(),map=d.all(),k0=day(0),S=d.S(),days=Array.from({length:7},(_,i)=>day(-i)),n=k=>Object.values(map[k]||{}).reduce((t,l)=>t+Math.max(1,l.length),0),t0=tests(k0),m0=minOf(S,k0),fam=d.family(),wait=days.filter(k=>n(k)&&!had(k)).length
 const card=(t,v,s,c='')=>'<div class="'+c+'"><small>'+t+'</small><b>'+v+'</b><span>'+s+'</span></div>'
 return '<section class="paper28 now77"><h2>'+esc(S.learner||'나')+' · 오늘 '+when(k0)+' '+wk(k0)+'요일</h2><div class="big77">'
 +card('공부 시간',m0+'분',m0>=S.goal?'목표 '+S.goal+'분을 채웠어요':'목표까지 '+(S.goal-m0)+'분',m0>=S.goal?'ok77':'')
 +card('들은 수업',n(k0)+'개',n(k0)?Object.keys(map[k0]).map(nm).join(', '):'아직 없어요',n(k0)?'ok77':'')
 +card('평가',t0.length?t0.at(-1).h+' / '+t0.at(-1).n:'없음',t0.length?(t0.length>1?t0.length+'번 봤어요. 마지막 점수예요':t0[0].t):'오늘 본 평가가 없어요',t0.length?(t0.at(-1).h/t0.at(-1).n>=.7?'ok77':'low77'):'')
 +card('보호자 확인',had(k0)?'했어요':n(k0)?'기다려요':'–',wait?'확인 안 한 날 '+wait+'일':'밀린 확인이 없어요',had(k0)?'ok77':wait?'low77':'')+'</div>'
 +(n(k0)?btn(had(k0)?icon('check',18)+' 오늘 확인함 · 한마디 고치기':'오늘 공부 확인하기','stamp77:'+k0,had(k0)?'did77 wide':'prime24 wide'):'')+'</section>'
 +'<section class="paper28 chk77"><div class="line77"><h2>지난 7일</h2>'+(wait>1?btn('밀린 '+wait+'일 한 번에 확인','all77','soft'):'')+'</div><ul>'+days.map(k=>{const l=Object.entries(map[k]||{}),ts=tests(k),c=n(k);return c?'<li><details'+(k===k0?' open':'')+'><summary><b>'+when(k)+' <i>'+wk(k)+'</i></b><span>'+minOf(S,k)+'분 · 수업 '+c+'개'+(ts.length?' · 평가 '+ts.map(r=>r.h+'/'+r.n).join(', '):'')+'</span></summary>'+l.map(([s,x])=>'<p><em>'+nm(s)+'</em> '+esc(x.join(', ')||'수업')+'</p>').join('')+(had(k)&&b.ok[k]!=='✓'?'<p class="word77">남긴 말 “'+esc(b.ok[k])+'”</p>':'')+'</details>'+btn(had(k)?icon('check',16)+' 확인함':'확인','stamp77:'+k,had(k)?'did77':'prime24')+'</li>':'<li class="off77"><b>'+when(k)+' <i>'+wk(k)+'</i></b><span>공부 기록 없음</span></li>'}).join('')+'</ul></section>'
 +(fam.length>1?'<section class="paper28 fam77"><h2>다른 학습자</h2><ul>'+fam.map((p,i)=>i?'<li><div><b>'+esc(p.learner)+'</b><span>오늘 '+minOf(p,k0)+'분 · 수업 '+(Array.isArray(p.log?.[k0]?.v58)?p.log[k0].v58.length:0)+'개</span></div>'+btn('이 학습자 보기','view77:'+i,'soft')+'</li>':'').join('')+'</ul></section>':'')
}
function papers(){
 const res=book().res.slice().reverse()
 if(!res.length)return '<section class="paper28"><h2>평가 답안</h2><p>단원 평가나 시험을 보면 고른 답과 정답, 풀이가 여기에 모여요.</p></section>'
 return '<section class="paper28 chk77"><div class="line77"><h2>평가 답안</h2>'+btn(onlyBad?'맞힌 문제도 보기':'틀린 문제만 보기','bad77','soft')+'</div><p>최근 30번까지 남아요. 누르면 펼쳐져요.</p>'+res.map((r,i)=>{const l=onlyBad?r.q.filter(q=>q[1]!==q[2]):r.q,p=Math.round(r.h/r.n*100);return '<details'+(i?'':' open')+'><summary><span><b>'+esc(r.t)+'</b><small>'+when(r.d)+' · '+(r.n-r.h?'틀린 문제 '+(r.n-r.h)+'개':'모두 맞았어요')+'</small></span><strong class="'+(p>=70?'ok77':'low77')+'">'+r.h+' / '+r.n+'</strong></summary>'+(l.length?rows(l):'<p>틀린 문제가 없어요.</p>')+'</details>'}).join('')+'</section>'
}
const row=(ic,t,s,a,on)=>btn(icon(ic,20)+'<span><b>'+t+'</b><small>'+s+'</small></span>'+icon('chev',16),a,'row77'+(on?' on77':''))
function setup(){
 const s=d.safe().state(),sync=d.sync?.()
 return '<section class="paper28 admin77"><h2>기록 지키기</h2>'+row('save','자동 저장 기록',s.safe,'shelf78',true)+row('bell','공부 끝 알림 (보호자 휴대폰)',s.alert,'phone78',s.on)+(sync==null?'':row('chart','다른 기기에서 그대로 보기',sync?'연결됨 · 보호자 휴대폰에서도 이 리포트를 볼 수 있어요':'연결 안 됨 · 저장 서버를 한 번 만들어야 해요','sync53',sync))
 +'<h2>잠금</h2>'+row('edit','보호자 번호 바꾸기','복구 번호도 새로 나와요','change77')+row('check','연습 문제 답도 가리기',strict()?'켜짐 · 틀려도 정답 대신 다시 풀게 해요':'꺼짐 · 연습 문제는 풀이를 바로 보여 줘요','strict77',strict())
 +'<h2>학습자</h2>'+row('home','학습자 관리','추가, 이름 변경, 지우기','people')+row('chart','언어 기록','날짜별 학습 시간과 자주 틀린 표현','chart77')
 +'<h2>번호가 있어야 보이는 것</h2><ul class="lock77"><li>이 보호자 페이지와 언어 기록</li><li>단원 평가와 시험의 정답과 풀이</li><li>학습지 답지</li><li>학습자 지우기와 기록 비우기</li></ul></section>'
}
/* 진도 탭의 내용은 app8.js 의 parent21 이 넣는다 */
const page=progress=>tabs()+'<div class="body77">'+[today,papers,progress,setup][tab]()+'</div><div class="foot76"><small>5분 동안 만지지 않거나 다른 화면으로 가면 다시 잠겨요.</small>'+btn('잠그고 나가기','shut77','prime24')+'</div>'
const entry=()=>btn('<img src="./pic75/pr-lock.webp" alt=""><span><b>보호자 페이지</b><small>'+(has()?'오늘 확인 · 평가 답안 · 진도 · 설정':'아직 번호가 없어요. 눌러서 정해 주세요')+'</small></span>'+icon('chev',16),'set77','entry77'+(has()?'':' new77e'))
const enterPage=t=>{tab=t;opened=true;last=Date.now();d.close();d.go('parent21')}
/* 학습자에게 보이는 도장 */
const seen=k=>{const v=d.S().guard77?.ok?.[k];return v==null?'':'<p class="word77">'+window.ci75('t-star')+'<span>보호자가 확인했어요'+(v==='✓'?'':'<b>“'+esc(v)+'”</b>')+'</span></p>'}
const home=()=>{for(let i=0;i<3;i++){const k=day(-i),x=seen(k);if(x)return x.replace('보호자가 확인했어요',(i?when(k):'오늘')+' 공부를 보호자가 확인했어요')}return ''}
const WORDS=['정말 잘했어!','꾸준히 하는 모습이 멋져.','어려운 문제도 끝까지 풀었구나.','내일도 같이 해 보자.']
function stamp(k){const v=book().ok[k];openSheet('<div class="stamp77"><h2>'+when(k)+' 공부 확인</h2><p>한마디는 쓰지 않아도 돼요.</p><textarea id="word77" rows="2" maxlength="60" placeholder="학습자에게 남길 말">'+(v&&v!=='✓'?esc(v):'')+'</textarea><div class="say77">'+WORDS.map((w,i)=>btn(w,'word77:'+i,'soft')).join('')+'</div>'+btn('확인 도장 찍기','mark77:'+k,'primary wide')+(v!=null?btn('확인 취소','unmark77:'+k,'link wide'):'')+'</div>')}
/* ---------- 학습자 삭제 ---------- */
const gone=()=>load(GONE,{}),bury=n=>put(GONE,{...gone(),[n]:Date.now()})
/* 동기화 서버에 남은 옛 기록이 지운 학습자를 되살리지 않게 한다 */
const alive=p=>!(gone()[p.learner]>(p.t51||0))
function remove(i){
 const l=d.family(),p=l[i];if(!p)return
 if(l.length<2)return openSheet('<h2>지금은 지울 수 없어요</h2><p>학습자가 한 명은 있어야 해요. 새 학습자를 먼저 추가하거나, 이 학습자의 기록만 비워 주세요.</p>'+btn('기록만 비우기','reset8','danger8 wide')+btn('돌아가기','people','soft wide'))
 ask('“'+p.learner+'” 학습자를 지우려면 확인이 필요해요.',()=>{const n=Object.keys(p.log||{}).length;openSheet('<h2>“'+esc(p.learner)+'” 학습자를 지울까요?</h2><p>'+(n?n+'일 동안의 ':'')+'학원과 언어공부 기록, 쓴 글, 코인과 꾸미기가 이 기기에서 모두 지워져요. <b>되돌릴 수 없어요.</b> 다른 학습자의 기록은 그대로예요.</p>'+(i?'':'<p>지우고 나면 “'+esc(l[1].learner)+'” 학습자로 바뀌어요.</p>')+btn('먼저 기록 파일로 받아 두기','file77:'+i,'soft wide')+btn('완전히 지우기','erase77:'+i,'danger8 wide')+btn('취소','people','link wide'))
  sure=p.learner})
}
let sure=''
function act(a,v){
 if(a==='enter77')return enter()
 if(a==='cancel77')return box?.close()
 if(a==='lost77'){sum=[12+Math.floor(Math.random()*8),13+Math.floor(Math.random()*7)];const f=then;draw('lost');then=f;return}
 if(a==='back77'){const f=then;draw('pin');then=f;return}
 if(a==='open77')return ask('이 페이지는 보호자만 볼 수 있어요.',()=>{opened=true;last=Date.now();d.render()})
 if(a==='see77'){const f=veils.get(v);if(f)ask('평가의 정답과 풀이는 보호자만 볼 수 있어요.',()=>{const e=document.querySelector('[data-v77="'+v+'"]');if(e){const n=document.createElement('div');n.className='seen77';n.innerHTML=f();e.replaceWith(n)}});return}
 if(a==='del77')return remove(+v)
 if(a==='erase77'){const p=d.family()[+v];if(p&&p.learner===sure){sure='';d.erase(+v)}return}
 if(a==='file77')return d.file(+v)
 if(a==='set77')return ask('보호자 페이지는 보호자만 열 수 있어요.',()=>enterPage(0))
 if(shut())return
 if(a==='tab77'){tab=+v;d.render();return scrollTo(0,0)}
 if(a==='bad77'){onlyBad=!onlyBad;return d.render()}
 if(a==='chart77')return d.go('chart')
 if(a==='view77'){try{sessionStorage.view77=Date.now()}catch{}return d.swap(+v)}
 if(a==='all77'){const map=d.all();for(let i=0;i<7;i++){const k=day(-i);if(map[k]&&Object.keys(map[k]).length&&!had(k))book().ok[k]='✓'}d.save();d.render();return d.toast('밀린 날을 모두 확인했어요.')}
 if(a==='shut77'){opened=false;return d.go('home')}
 if(a==='change77'){why='';draw('make');then=()=>d.toast('보호자 번호를 바꿨어요.');return}
 if(a==='strict77'){put(KEY,{...conf(),h:strict()?0:1});d.render();return d.toast(strict()?'연습 문제에서도 정답을 바로 보여 주지 않아요.':'연습 문제에서는 풀이를 바로 보여 줘요.')}
 if(a==='stamp77')return stamp(v)
 if(a==='word77'){const e=document.querySelector('textarea#word77');if(e)e.value=WORDS[+v];return}
 if(a==='mark77'){book().ok[v]=document.querySelector('textarea#word77')?.value.trim().replace(/[<>]/g,'')||'✓';const o=book().ok;for(const k of Object.keys(o).sort().slice(0,-120))delete o[k];d.save();d.close();return d.render()}
 if(a==='unmark77'){delete book().ok[v];d.save();d.close();return d.render()}
}
/* 다른 학습자 보기로 넘어온 직후에는 번호를 다시 묻지 않는다 */
try{const t=+sessionStorage.view77;delete sessionStorage.view77;if(t&&Date.now()-t<15000)setTimeout(()=>{tab=0;opened=true;d.go('parent21')},60)}catch{}
return {entry,act,ask,shut,left,gate,veil,paper,keep,strict,page,seen,home,bury,alive}
}
