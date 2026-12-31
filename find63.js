/* 찾기와 학습지 · 버튼 동작은 이름이 63으로 끝난다
   찾기: 과목 단원, 차시, 회화, 낱말을 한 칸에서 찾는다. 학습지: 단원 문제를 종이로 뽑는다(문제, 답지) */
window.find63=({btn,icon,esc,openSheet,closeSheet,sheet,reg,kor,bank,pen,has,grade,subjects,plan,go,act,syllabus,S,shuffle})=>{
let list=null,word='',P=null
const flat=s=>String(s).toLowerCase().replace(/[\s·.,!?~'’‘“”()]/g,'')
function build(){
 list=[]
 for(let g=0;g<12;g++)for(let s=0;s<6;s++){
  const own=kor()?.outline?.(g,s)
  if(own)own.forEach(u=>{list.push({k:'unit',more:u.more,g,s,t:u.t,j:u.j,name:u.name,sub:grade(g)+' '+subjects()[s]+' '+(u.t+1)+'학기 '+(u.j+1)+'단원'});u.lessons.forEach(l=>list.push({k:'lesson',g,s,t:u.t,j:u.j,go:l.k,name:l.name,sub:grade(g)+' '+subjects()[s]+' · '+u.name}))})
  else if(s!==5)plan(g,s).forEach(c=>list.push({k:'unit',g,s,t:c.t,j:c.j,name:c.name,sub:grade(g)+' '+subjects()[s]+' '+(c.t+1)+'학기 '+(c.j+1)+'단원'}))
 }
 syllabus.forEach((x,i)=>{list.push({k:'talk',i,name:x.name,sub:'회화 수업'});x.rows.forEach(r=>list.push({k:'line',i,name:r[0],en:r[1],ja:r[2],sub:x.name}))})
 ;(window.VOCA62||[]).forEach((t,i)=>t.w.forEach(([w,k])=>list.push({k:'word',i,name:w,ko:k,sub:t.n})))
 ;(window.VOCA62J||[]).forEach((t,i)=>t.w.forEach(([w,k,r])=>list.push({k:'word',ja:r||'',i,j62:1,name:w,ko:k+(r?' · '+r:''),sub:'일본어 '+t.n})))
 list.forEach(x=>{x.f=flat(x.name+(x.ko||'')+(x.en||'')+(x.ja||''));x.m=x.more?flat(x.more):''})
}
const KIND=[['unit','단원'],['lesson','차시'],['talk','회화 수업'],['line','회화 문장'],['word','낱말']]
function results(){
 const q=flat(word);if(!q)return '<div class="tip63"><p>예를 들어 이렇게 찾을 수 있어요.</p>'+['분수','비유','화산','병원','학교','고려'].map(w=>btn(w,'word63:'+w)).join('')+'</div>'
 const me=reg().g,hit=list.filter(x=>x.f.includes(q)||x.m.includes(q)),rank=x=>(x.f===q?0:x.f.startsWith(q)?1:x.f.includes(q)?2:3)*20+(x.g!=null?Math.abs(x.g-me):0)
 if(!hit.length)return window.st76('none')+'<p class="none63">‘'+esc(word)+'’에 맞는 내용이 없어요. 짧은 낱말로 다시 찾아보세요.</p>'
 return '<p class="count63">'+hit.length+'개를 찾았어요</p>'+KIND.map(([k,n])=>{const l=hit.filter(x=>x.k===k).sort((a,b)=>rank(a)-rank(b));return l.length?'<h3>'+n+' <small>'+l.length+'</small></h3><div class="hits63">'+l.slice(0,k==='word'?12:8).map(x=>btn('<b'+(k==='word'?' lang="en"':'')+'>'+esc(x.name)+'</b><small>'+esc(k==='word'?x.ko+' · '+x.sub:k==='line'?x.en+' · '+x.sub:x.sub)+'</small>','hit63:'+list.indexOf(x))).join('')+'</div>'+(l.length>(k==='word'?12:8)?'<p class="more63">더 긴 낱말로 찾으면 줄어들어요.</p>':''):''}).join('')
}
function open(){
 if(!list)build()
 openSheet('<div class="f63"><label for="q63">찾기</label><div class="box63">'+icon('search',22)+'<input id="q63" type="search" enterkeyhint="search" autocomplete="off" placeholder="단원, 표현, 낱말" value="'+esc(word)+'"></div><div id="r63" aria-live="polite">'+results()+'</div></div>')
 const e=sheet.querySelector('#q63');e.focus();e.addEventListener('input',()=>{word=e.value;sheet.querySelector('#r63').innerHTML=results()})
}
function hit(x){
 closeSheet()
 if(x.k==='talk'||x.k==='line')return act('learn47',String(x.i))
 if(x.k==='word')return act(x.j62?'themeJ':'theme62',String(x.i))
 const r=reg();r.g=x.g;r.s=x.s;(r.terms27??={})[x.g+'-'+x.s]=x.t;go('school20')
 if(x.k==='lesson')return act('open46',x.go)
 setTimeout(()=>{const d=document.querySelectorAll('#app .units71>.u71')[x.j]?.querySelector('.uh71');if(d){if(d.getAttribute('aria-expanded')!=='true')d.click();d.scrollIntoView({block:'start',behavior:'smooth'})}},60)
}
/* ---------- 학습지 ---------- */
const num=['①','②','③','④','⑤']
/* 같은 글을 읽는 문제는 붙여 놓고 글은 한 번만 싣는다 */
const long=x=>x.art.replace(/<[^>]+>/g,'').length>90,first=x=>P.items.findIndex(y=>y===x||long(x)&&y.art===x.art)
function sheetHTML(){
 if(P.pen)return penHTML()
 const {title,sub}=P,key=P.key&&!P.bare,items=[...P.items].sort((a,b)=>first(a)-first(b))
 let before=''
 const q=(x,i)=>'<li><p><b>'+(i+1)+'</b><span>'+x.q+(x.u?' <em>(단위: '+x.u+')</em>':'')+'</span></p>'+(x.art?'<div class="art63">'+(long(x)&&x.art===before?'<small>위의 글을 읽고 답하세요.</small>':(before=x.art))+'</div>':'')+(x.o?'<ol'+(x.o.every(y=>y.replace(/<[^>]+>/g,'').length<13)?' class="wide63'+(x.o.length===3&&x.o.every(y=>y.replace(/<[^>]+>/g,'').length<7)?' tri63':'')+'"':'')+'>'+x.o.map((y,n)=>'<li>'+num[n]+' '+y+'</li>').join('')+'</ol>':'<div class="line63">답 <i></i></div>')+'</li>'
 return '<section class="pg63"><header><div><small>'+sub+'</small><h1>'+title+'</h1></div><p>이름 <i></i> 날짜 <i></i> 점수 <i></i></p></header><ol class="qs63'+(P.math?' math63'+(P.g<3?' big63':''):'')+'">'+items.map(q).join('')+'</ol></section>'
 +(!key?'':'<section class="pg63 ans63"><header><div><small>'+sub+'</small><h1>'+title+' 답지</h1></div></header><ol>'+items.map((x,i)=>'<li><b>'+(i+1)+'</b><span><strong>'+(x.o?num[x.a]+' ':'')+(x.o?x.o[x.a]:x.a)+(x.u&&!x.o?x.u:'')+'</strong>'+(x.why?' '+x.why:'')+'</span></li>').join('')+'</ol></section>')
}
function make(v){
 const open=!!P?.key&&sheet.open&&!!sheet.querySelector('.p63 .prev63')
 const [kind,key,opt]=v.split('|')
 if(kind==='w'||kind==='g')return essay(kind,key,opt)
 const lv=kind==='m'?Math.min(2,Math.max(0,+opt||0)):0,x=kind==='m'?bank().paper(key,lv):kor().paper(key);if(!x||!x.items.length)return
 const seen=new Set();P={...x,v,key:open,math:kind==='m',items:x.items.slice(0,kind==='m'&&x.g<3?14:99).filter(y=>{const id=y.q+y.art+y.a;return !seen.has(id)&&seen.add(id)}).map(y=>{if(!y.w)return y;const o=shuffle([y.a,...y.w].slice(0,5));return {...y,o,a:o.indexOf(y.a)}})}
 show()
}
function show(){
 const [,key,opt]=P.v.split('|'),lv=P.math?Math.min(2,Math.max(0,+opt||0)):0
 openSheet('<div class="p63"><h2>학습지</h2><p>문제 '+P.items.length+'개예요. '+(P.key?'답지는 다른 장에 나와요.':'답지는 보호자가 번호를 넣으면 보이고, 인쇄할 때도 함께 나와요.')+'</p>'+(P.math?'<div class="lv63">'+['골고루','기본','응용·심화'].map((n,i)=>btn(n,'paper63:m|'+key+'|'+i,i===lv?'on63':'')).join('')+'</div>':'')+'<div class="do63">'+btn(icon('book',18)+(P.key?' 답지까지 인쇄':' 문제 인쇄'),'print63','go63')+(P.key?btn('문제만 인쇄','bare63'):btn('답지 보기 · 보호자','key63'))+btn('다른 문제로','again63')+'</div><div class="prev63">'+sheetHTML()+'</div></div>')
}
/* ---------- 논술 학습지: 생각 정리, 글 쓰는 종이, 고쳐 쓰기 ---------- */
function essay(kind,key,opt){
 const x=kind==='w'?pen().lesson(key):pen().topic(key);if(!x)return
 const type=opt||(x.g<6?'grid':'line')
 P={...x,v:kind+'|'+key+'|'+type,pen:type}
 openSheet('<div class="p63"><h2>논술 학습지</h2><p>생각 정리, 글 쓰는 종이, 고쳐 쓰기 순서로 '+(2+sheets())+'장이에요.</p><div class="lv63">'+[['grid','원고지'],['line','줄 공책']].map(([k,n])=>btn(n,'paper63:'+kind+'|'+key+'|'+k,k===type?'on63':'')).join('')+'</div><div class="do63">'+btn(icon('book',18)+' 인쇄하기','print63','go63')+btn('다른 학습지','all63:4')+'</div><div class="prev63">'+sheetHTML()+'</div></div>')
}
const sheets=()=>P.g<6?1:P.pen==='grid'&&P.g>8?3:2
/* 종이에 맞춘 칸. 단위는 mm */
function ruled(){
 const kid=P.g<2,W=182
 if(P.pen==='line'){const h=kid?15:9,n=kid?14:25;return '<svg class="rule63" viewBox="0 0 '+W+' '+h*n+'" aria-hidden="true"><path d="'+Array.from({length:n},(_,i)=>'M0 '+(h*(i+1)-.2)+'H'+W).join('')+'"/></svg>'}
 const c=kid?16.8:8.6,n=kid?10:20,gap=kid?3.4:2.2,rows=kid?11:20,H=rows*(c+gap),step=kid?50:100;let p='',t=''
 for(let r=0;r<rows;r++){const y=r*(c+gap)+.2;p+='M.2 '+y.toFixed(2)+'h'+(n*c).toFixed(2)+'v'+c+'h-'+(n*c).toFixed(2)+'z';for(let k=1;k<n;k++)p+='M'+(k*c+.2).toFixed(2)+' '+y.toFixed(2)+'v'+c;const m=(r+1)*n;if(m%step===0)t+='<text x="'+(n*c+1.4).toFixed(1)+'" y="'+(y+c-1).toFixed(1)+'">'+m+'</text>'}
 return '<svg class="rule63" viewBox="0 0 '+W+' '+H.toFixed(1)+'" aria-hidden="true"><path d="'+p+'"/>'+t+'</svg>'
}
function penHTML(){
 const x=P,kid=x.g<2,low=x.g<4,head=(t,who)=>'<header><div><small>'+x.sub+'</small><h1>'+esc(x.title)+(t?' <span>'+t+'</span>':'')+'</h1></div>'+(who?'<p>이름 <i></i> 날짜 <i></i></p>':'')+'</header>'
 const lines=n=>'<div class="ln63">'+'<i></i>'.repeat(n)+'</div>',ask='<div class="ask63"><b>글감</b><p>'+esc(x.ask)+'</p></div>'
 const first=esc(x.first).replace(/_{2,}/g,'<u></u>')
 const plan='<section class="pg63 pen63">'+head('생각 정리',1)+ask+(x.weak?'<div class="fix63"><b>어디를 고치면 좋을까요?</b><p>'+esc(x.weak)+'</p><small>더 자세히 쓰면 좋을 곳에 밑줄을 긋고, 바꿔 써 보세요.</small>'+lines(kid?2:3)+'</div>':'')
  +(kid&&!x.weak?'<div class="draw63"><small>먼저 그림으로 그려 보세요.</small></div>':'')
  +'<h2>짧은 말로 먼저 적기</h2>'+x.parts.map((q,i)=>'<div class="part63"><b>'+(i+1)+'. '+esc(q)+'</b>'+lines(kid?1:x.parts.length>2?2:3)+'</div>').join('')
  +'<div class="hint63"><p><b>첫 문장이 막히면</b> '+first+'</p>'+(x.words?'<p><b>쓸 만한 말</b> '+esc(x.words)+'</p>':'')+'</div></section>'
 const n=sheets(),write=Array.from({length:n},(_,i)=>'<section class="pg63 pen63 next63">'+head(n>1?'글쓰기 '+(i+1)+' / '+n:'글쓰기',!i)+ruled()+'</section>').join('')
 const kind={주장:'내 생각과 까닭이 둘 다 있나요?',논설:'문제, 까닭, 해결 방안이 이어지나요?',논술:'기준을 세우고 그 기준으로 판단했나요?',설명:'처음 듣는 사람도 따라올 수 있나요?',자료:'자료에서 알 수 있는 것과 짐작한 것을 나누었나요?',감상:'그렇게 느낀 까닭을 적었나요?',비평:'평가한 기준이 드러나나요?',이야기:'처음, 가운데, 끝이 이어지나요?',편지:'받는 사람에게 하고 싶은 말이 또렷한가요?',관찰:'본 것을 그대로 자세히 적었나요?'}[x.kind]||'언제, 어디서, 무엇을 했는지 알 수 있나요?'
 const list=[x.crit||kind,...(low?['문장 끝에 마침표나 물음표가 있나요?','소리 내어 읽었을 때 어색한 곳이 없나요?','띄어쓰기를 살펴보았나요?']:['문단마다 하고 싶은 말이 하나씩 있나요?','같은 말이나 같은 끝맺음이 되풀이되지 않나요?','빼도 뜻이 통하는 문장이 없나요?','맞춤법과 띄어쓰기를 살펴보았나요?'])]
 return plan+write+'<section class="pg63 pen63 next63">'+head('고쳐 쓰기',0)+'<h2>다시 읽으며 확인하기</h2><ul class="chk63">'+list.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'+(x.hint?'<div class="hint63"><p><b>도움말</b> '+esc(x.hint)+'</p></div>':'')
  +'<h2>한 문장 골라 고치기</h2><div class="part63"><b>처음 쓴 문장</b>'+lines(2)+'</div><div class="part63"><b>고친 문장</b>'+lines(2)+'</div><div class="part63"><b>'+(low?'무엇이 좋아졌나요?':'왜 그렇게 고쳤나요?')+'</b>'+lines(low?1:2)+'</div>'
  +(x.better?'<div class="fix63 end63"><b>예시 글</b><p>'+esc(x.better)+'</p><small>'+esc(x.why)+'</small></div>':'')+'</section>'
}
/* ---------- 학습지 모음: 지금 학년의 모든 과목을 한곳에서 ---------- */
function all(v){
 const g=reg().g,open=[0,1,2,3,4,5].filter(s=>has(g,s)),s=v!==''&&v!=null&&open.includes(+v)?+v:open.includes(reg().s)?reg().s:0
 const own=s===2||s===4?null:kor()?.outline?.(g,s),row=(n,sub,k)=>btn('<span><b>'+esc(n)+'</b><small>'+sub+'</small></span>'+icon('chev',16),'paper63:'+k),term=l=>[0,1].map(t=>{const x=l.filter(u=>u.t===t);return x.length?'<h3>'+(t+1)+'학기</h3><div class="set63">'+x.map(u=>row(u.name,(u.j+1)+'단원',u.go)).join('')+'</div>':''}).join('')
 const body=s===4?'<h3>글쓰기 수업</h3><div class="set63">'+plan(g,4).map(c=>row(c.name,'생각 정리, 원고지, 고쳐 쓰기','w|'+c.id)).join('')+'</div><h3>글감 창고</h3><div class="set63">'+pen().titles(g).map(([k,n,kind])=>row(n,kind+' · 생각 정리, 원고지, 고쳐 쓰기','g|'+k)).join('')+'</div>'
  :s===2?term(plan(g,2).map(c=>({t:c.t,j:c.j,name:c.name,go:'m|'+[g,c.t,c.j].join('-')})))
  :term((own||[]).map(u=>({...u,go:'k|'+(s*100+g*2+u.t)+'.'+u.j})))
 openSheet('<div class="p63"><h2>학습지 인쇄</h2><p>'+grade(g)+' · 단원을 고르면 미리 본 뒤 인쇄할 수 있어요.</p><div class="lv63">'+open.map(i=>btn(subjects()[i],'all63:'+i,i===s?'on63':'')).join('')+'</div>'+body+'</div>')
}
function print(){
 document.querySelector('#paper63')?.remove()
 const e=document.createElement('div');e.id='paper63';e.innerHTML=sheetHTML();document.body.append(e)
 const old=document.title;document.title=P.title+' 학습지';closeSheet()
 const end=()=>{document.title=old;e.remove();removeEventListener('afterprint',end)}
 addEventListener('afterprint',end)
 const im=[...e.querySelectorAll('img')].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))
 Promise.race([Promise.all(im),new Promise(r=>setTimeout(r,2500))]).then(()=>window.print())
}
function act63(a,v){
 if(a==='find63'){word='';return open()}
 if(a==='word63'){word=v;return open()}
 if(a==='hit63')return hit(list[+v])
 if(a==='paper63')return make(v)
 if(a==='all63')return all(v)
 if(a==='again63')return make(P.v)
 if(a==='print63'){P.bare=false;return print()}
 if(a==='bare63'){P.bare=true;return print()}
 if(a==='key63')return window.gd77?.ask('답지는 보호자만 볼 수 있어요.',()=>{P.key=true;show()})
}
document.head.insertAdjacentHTML('beforeend',`<style>
.f63{text-align:left;color:#16223a;min-height:56dvh}.f63>label{font-size:22px;font-weight:700}.box63{display:flex;align-items:center;gap:10px;border:2px solid var(--a24,#176b63);border-radius:16px;padding:0 14px;margin:10px 0 14px;background:#fff}.box63 input{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;font-size:18px;min-height:52px;color:inherit}
.f63 h3{margin:18px 0 8px;font-size:17px}.f63 h3 small,.count63,.more63{color:#4b586b;font-size:15px;font-weight:500}.f63 p{margin:0 0 6px;color:#43506a;font-size:16px;line-height:1.55}.hits63{display:grid;gap:7px}#sheet .f63 h3 small{display:inline;margin-left:4px}#sheet .hits63 button{display:grid;justify-content:start;justify-items:start;gap:2px;text-align:left;background:#f3f7f9;border:0;border-radius:13px;padding:11px 14px;box-shadow:none;color:#16223a;height:auto}#sheet .hits63 b{font-size:17px;font-weight:600;line-height:1.4;word-break:keep-all}#sheet .hits63 small{font-size:14px;color:#4b586b;line-height:1.4}
.tip63{display:flex;flex-wrap:wrap;gap:8px}.tip63 p{width:100%}#sheet .tip63 button{background:var(--t24,#dcefeb);color:#14312d;border:0;border-radius:99px;padding:8px 18px;font-size:16px;box-shadow:none}
#sheet:has(.p63),#sheet:has(.f63){width:min(860px,96vw);max-height:92dvh}.p63{text-align:left}.p63 h2{margin:0 0 4px}.p63>h2+p{padding-right:46px}.p63>p{margin:0 0 12px;font-size:16px;color:#43506a}.do63{display:flex;gap:9px;margin-bottom:14px}#sheet .do63 button{border:0;border-radius:14px;min-height:50px;padding:8px 20px;font-size:17px;font-weight:600;background:#eaf0f3;color:#1d3a4a;box-shadow:none;display:inline-flex;gap:7px;align-items:center}#sheet .do63 .go63{background:var(--a24,#176b63);color:#fff}
.prev63{border:1px solid #d6dfe4;border-radius:10px;background:#fff;padding:22px;overflow:hidden}.pg63{color:#111;background:#fff;font-size:15px;line-height:1.55}.pg63 header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:8px 20px;border-bottom:2px solid #111;padding:0 0 8px;margin:0 0 14px;position:static;background:none;height:auto;box-shadow:none}.pg63 h1{margin:0!important;font-size:22px!important;color:#111}.pg63 small{font-size:14px;color:#444}.pg63 header p{margin:0;font-size:14px;color:#111}.pg63 header i{display:inline-block;width:62px;border-bottom:1px solid #555;margin-right:8px}
.pg63 ol{list-style:none;margin:0;padding:0}.qs63{columns:2;column-gap:30px}.qs63>li{break-inside:avoid;padding:0 0 20px}.qs63>li>p{display:flex;gap:9px;margin:0 0 7px;font-size:15px;color:#111;word-break:keep-all}.qs63>li>p b{flex:none}.qs63 ol{display:grid;gap:3px;padding-left:20px}.qs63 ol.wide63{grid-template-columns:1fr 1fr}.qs63 ol.tri63{grid-template-columns:repeat(3,1fr)}.qs63 em{font-style:normal;color:#444}
.art63{margin:4px 0 8px 20px;font-size:15px}.art63 svg{max-width:100%;height:auto;max-height:190px}.art63 img{max-height:64px;width:auto}.art63 *{animation:none!important;opacity:1!important}.art63,.art63 p,.art63 span,.art63 b,.art63 td,.art63 th{color:#1c1c1c!important}.art63 p{font-size:15px!important;line-height:1.6!important;margin:0 0 5px!important}.line63{padding:8px 0 0 20px}.line63 i{display:inline-block;width:120px;border-bottom:1px solid #555}
.art63 svg.pen46{display:inline-block;width:92px;height:92px;max-height:none;vertical-align:middle;fill:none;stroke:#111;stroke-width:13;stroke-linecap:round;stroke-linejoin:round}.art63 .pen46 path{fill:none!important;stroke:#111!important;stroke-width:13;stroke-dasharray:none!important;stroke-dashoffset:0!important}.art63 .pen46 path.ink1{stroke:#777!important}.art63 .pen46 path.ink2{stroke:#444!important}.art63 .pen46 path.dim46{stroke:#cfcfcf!important}.art63 .pen46 text,.art63 .pen46 circle{stroke:none}
.art63 .fig46{display:inline-grid;justify-items:center;gap:4px;margin:0 14px 6px 0;border:1.5px solid #888;border-radius:10px;padding:8px 14px}.art63 .fig46 figcaption{display:flex;gap:12px;font-size:14px}.art63 .many46{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center}.art63 .many46 .fig46{margin:0}
.art63 .sum46{display:flex;align-items:center;gap:9px;font-size:22px}.art63 .sum46 b,.art63 .row46 b{display:inline-grid;place-items:center;min-width:42px;min-height:42px;padding:2px 8px;box-sizing:border-box;border:1.5px solid #666;border-radius:8px;font-size:21px;font-weight:600;background:#fff}.art63 .sum46 i{font-style:normal;font-size:20px}
.art63 .row46{display:flex;flex-wrap:wrap;gap:6px}.art63 .word46{display:inline-flex;align-items:center;gap:8px;margin:0 16px 6px 0;font-size:20px}.art63 .word46 i,.art63 .pic46{font-style:normal}.art63 .word46 img,.art63 .pic46 img,.art63 img.img46{width:auto;height:58px;max-height:58px;vertical-align:middle}
.art63 .tit46{display:inline-block;font-size:19px;font-weight:650}.art63 .quo46{margin:0;padding:8px 13px;border-left:4px solid #888;background:#f5f5f3;font-size:16px;line-height:1.6;word-break:keep-all}.art63 .txt46{font-size:17px}.art63 .gap57{display:inline-block;min-width:58px;border-bottom:1.5px solid #333;text-align:center;color:transparent!important}
.art63 .pair57 p{display:grid;gap:1px}.art63 .pair57 small{font-size:14px;color:#444}.art63 .verse57{display:block;line-height:1.8;padding:6px 14px;border-left:4px solid #888}
.art63 .flow46g{display:flex!important;flex-wrap:wrap;gap:6px 22px!important;padding:0!important;margin:0}.art63 .flow46g li{position:relative;border:1.5px solid #666;border-radius:8px;padding:5px 11px;font-size:14.5px;line-height:1.45}.art63 .flow46g li+li:before{content:'→';position:absolute;left:-18px;top:50%;transform:translateY(-50%)}
.art63 .web46{border:1.5px solid #666;border-radius:10px;padding:8px 12px}.art63 .web46>b{display:block;margin-bottom:5px}.art63 .web46 ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:5px}.art63 .web46 li{border:1px solid #999;border-radius:99px;padding:2px 11px;font-size:14.5px}
.art63 .vs46{border-collapse:collapse;width:100%;font-size:14px}.art63 .vs46 :is(th,td){border:1px solid #888;padding:5px 7px;text-align:center;line-height:1.4;word-break:keep-all}.art63 .vs46 th,.art63 .tab54 th{background:#eeeeec!important}.art63 .web46 li b{margin-right:6px}
.art63 .chart46{margin:0;border:1.5px solid #888;border-radius:8px;padding:9px 13px}.art63 .chart46 figcaption{font-weight:650;margin-bottom:7px}.art63 .axis46{display:none}.art63 .br46{display:grid;grid-template-columns:minmax(56px,30%) 1fr;gap:8px;align-items:center;padding:3px 0;border-left:0}.art63 .br46 span{font-size:14px;text-align:right}.art63 .br46 p{display:flex;align-items:center;gap:7px;margin:0!important;border-left:1.5px solid #333;padding:2px 44px 2px 0}.art63 .br46 u{display:block;height:17px;width:var(--v);background:#8a8a8a;flex:none}.art63 .br46 b{font-size:14px;white-space:nowrap}
.lv63{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px}#sheet .lv63 button{border:1px solid #c6d3db;border-radius:12px;min-height:44px;padding:0 16px;margin:0;background:#fff;color:#1d3a4a;font-size:16px;font-weight:600;box-shadow:none}#sheet .lv63 .on63{background:#1d3a4a;border-color:#1d3a4a;color:#fff}
.p63 h3{font-size:17px;margin:18px 0 8px}.set63{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:8px}#sheet .set63 button{display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;min-height:60px;height:auto;margin:0;padding:10px 14px;border:1px solid #d6dfe4;border-radius:14px;background:#f7fafb;color:#16223a;box-shadow:none}.set63 b{display:block;font-size:16.5px;line-height:1.35;font-weight:600;word-break:keep-all}.set63 small{font-size:14px;color:#4b586b}
.math63{columns:auto!important;display:grid;grid-template-columns:1fr 1fr;gap:0 30px}.math63>li{display:flex;flex-direction:column;min-height:104px;padding:9px 0 11px!important;border-bottom:1px dotted #b9c3ca}.math63 .line63{margin-top:auto;align-self:flex-end;padding:14px 0 0}.math63 .art63{align-self:center;margin-left:0}.pg63 .big63>li>p,.pg63 .big63 ol,.pg63 .big63 .line63{font-size:18px}
.pen63 h1 span{font-size:16px;font-weight:600;color:#444;margin-left:6px}.pen63 h2{margin:18px 0 6px!important;font-size:17px!important;color:#111;padding:0!important}.ask63{border:1.5px solid #333;border-radius:8px;padding:11px 15px}.ask63 b,.fix63>b,.part63 b,.hint63 b{font-size:15px;color:#111}.pg63 .ask63 p{margin:3px 0 0;font-size:18px;line-height:1.55;color:#111;font-weight:600;word-break:keep-all}
.fix63{margin-top:14px;padding:11px 15px;background:#f3f3f1;border-radius:8px}.pg63 .fix63 p{margin:3px 0;font-size:16.5px;line-height:1.8;color:#111;word-break:keep-all}.pen63 .fix63 small{display:block;font-size:14.5px;line-height:1.55;color:#333;word-break:keep-all}.part63{margin-top:13px}.ln63 i{display:block;height:34px;border-bottom:1px solid #8d979e}.draw63{height:250px;margin-top:14px;border:1.5px dashed #8d979e;border-radius:8px;padding:9px 13px}
.hint63{margin-top:16px;padding:10px 15px;background:#f7f7f5;border-radius:8px}.pg63 .hint63 p{margin:3px 0;font-size:15.5px;line-height:1.7;color:#111;word-break:keep-all}.hint63 b{margin-right:7px}.hint63 u{display:inline-block;width:64px;border-bottom:1px solid #555}.chk63{list-style:none;margin:0;padding:0}.chk63 li{position:relative;padding:6px 0 6px 28px;font-size:16px;color:#111;line-height:1.5}.chk63 li:before{content:'';position:absolute;left:0;top:9px;width:15px;height:15px;border:1.5px solid #333;border-radius:3px}
.rule63{display:block;width:100%;height:auto}.rule63 path{fill:none;stroke:#8fa79a;stroke-width:.25}.rule63 text{font-size:3.4px;fill:#55635b}.prev63 .next63{margin-top:26px;padding-top:22px;border-top:2px dashed #c3ccd2}
.ans63{margin-top:30px}.ans63 ol{columns:2;column-gap:30px}.ans63 li{display:flex;gap:9px;break-inside:avoid;padding:0 0 8px;font-size:14px}.ans63 b{flex:none;width:20px}
@media(max-width:699px){.prev63{padding:14px}.prev63 .qs63,.prev63 .ans63 ol{columns:1}.prev63 .math63{grid-template-columns:1fr}.prev63 .math63>li{min-height:0}}
#paper63{display:none}@media print{@page{size:A4;margin:14mm}html,body{background:#fff!important;height:auto!important;overflow:visible!important}body>*:not(#paper63){display:none!important}#paper63{display:block!important}#paper63 .ans63,#paper63 .next63{break-before:page;margin:0;padding:0;border:0}#paper63 .math63>li{min-height:27.5mm;break-inside:avoid}#paper63 .ln63 i{height:9.5mm}#paper63 .draw63{height:78mm}#paper63 .part63,#paper63 .fix63{break-inside:avoid}#paper63 *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style>`)
return {act:act63,open,count:()=>{if(!list)build();return list.length}}
}
