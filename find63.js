/* 찾기와 학습지 · 버튼 동작은 이름이 63으로 끝난다
   찾기: 과목 단원, 차시, 회화, 낱말을 한 칸에서 찾는다. 학습지: 단원 문제를 종이로 뽑는다(문제, 답지) */
window.find63=({btn,icon,esc,openSheet,closeSheet,sheet,reg,kor,bank,grade,subjects,plan,go,act,syllabus,S,shuffle})=>{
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
 if(!hit.length)return '<p class="none63">‘'+esc(word)+'’에 맞는 내용이 없어요. 짧은 낱말로 다시 찾아보세요.</p>'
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
 setTimeout(()=>{const d=document.querySelectorAll('#app .unit46')[x.j]||document.querySelectorAll('#app .path27 .unit27')[x.j];if(d){if(d.tagName==='DETAILS')d.open=true;d.scrollIntoView({block:'start',behavior:'smooth'})}},60)
}
/* ---------- 학습지 ---------- */
const num=['①','②','③','④','⑤']
/* 같은 글을 읽는 문제는 붙여 놓고 글은 한 번만 싣는다 */
const long=x=>x.art.replace(/<[^>]+>/g,'').length>90,first=x=>P.items.findIndex(y=>y===x||long(x)&&y.art===x.art)
function sheetHTML(){
 const {title,sub}=P,items=[...P.items].sort((a,b)=>first(a)-first(b))
 let before=''
 const q=(x,i)=>'<li><p><b>'+(i+1)+'</b><span>'+x.q+(x.u?' <em>(단위: '+x.u+')</em>':'')+'</span></p>'+(x.art?'<div class="art63">'+(long(x)&&x.art===before?'<small>위의 글을 읽고 답하세요.</small>':(before=x.art))+'</div>':'')+(x.o?'<ol'+(x.o.every(y=>y.replace(/<[^>]+>/g,'').length<13)?' class="wide63"':'')+'>'+x.o.map((y,n)=>'<li>'+num[n]+' '+y+'</li>').join('')+'</ol>':'<div class="line63">답 <i></i></div>')+'</li>'
 return '<section class="pg63"><header><div><small>'+sub+'</small><h1>'+title+'</h1></div><p>이름 <i></i> 날짜 <i></i> 점수 <i></i></p></header><ol class="qs63">'+items.map(q).join('')+'</ol></section>'
 +'<section class="pg63 ans63"><header><div><small>'+sub+'</small><h1>'+title+' 답지</h1></div></header><ol>'+items.map((x,i)=>'<li><b>'+(i+1)+'</b><span><strong>'+(x.o?num[x.a]+' ':'')+(x.o?x.o[x.a]:x.a)+(x.u&&!x.o?x.u:'')+'</strong>'+(x.why?' '+x.why:'')+'</span></li>').join('')+'</ol></section>'
}
function make(v){
 const [kind,key]=v.split('|'),x=kind==='m'?bank().paper(key):kor().paper(key);if(!x||!x.items.length)return
 const seen=new Set();P={...x,v,items:x.items.filter(y=>{const id=y.q+y.art+y.a;return !seen.has(id)&&seen.add(id)}).map(y=>{if(!y.w)return y;const o=shuffle([y.a,...y.w].slice(0,5));return {...y,o,a:o.indexOf(y.a)}})}
 openSheet('<div class="p63"><h2>학습지</h2><p>문제 '+P.items.length+'개와 답지예요. 답지는 다른 장에 나와요.</p><div class="do63">'+btn(icon('book',18)+' 인쇄하기','print63','go63')+btn('다른 문제로','again63')+'</div><div class="prev63">'+sheetHTML()+'</div></div>')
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
 if(a==='again63')return make(P.v)
 if(a==='print63')return print()
}
document.head.insertAdjacentHTML('beforeend',`<style>
.f63{text-align:left;color:#16223a;min-height:56dvh}.f63>label{font-size:22px;font-weight:700}.box63{display:flex;align-items:center;gap:10px;border:2px solid var(--a24,#176b63);border-radius:16px;padding:0 14px;margin:10px 0 14px;background:#fff}.box63 input{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;font-size:18px;min-height:52px;color:inherit}
.f63 h3{margin:18px 0 8px;font-size:17px}.f63 h3 small,.count63,.more63{color:#4b586b;font-size:15px;font-weight:500}.f63 p{margin:0 0 6px;color:#43506a;font-size:16px;line-height:1.55}.hits63{display:grid;gap:7px}#sheet .f63 h3 small{display:inline;margin-left:4px}#sheet .hits63 button{display:grid;justify-content:start;justify-items:start;gap:2px;text-align:left;background:#f3f7f9;border:0;border-radius:13px;padding:11px 14px;box-shadow:none;color:#16223a;height:auto}#sheet .hits63 b{font-size:17px;font-weight:600;line-height:1.4;word-break:keep-all}#sheet .hits63 small{font-size:14px;color:#4b586b;line-height:1.4}
.tip63{display:flex;flex-wrap:wrap;gap:8px}.tip63 p{width:100%}#sheet .tip63 button{background:var(--t24,#dcefeb);color:#14312d;border:0;border-radius:99px;padding:8px 18px;font-size:16px;box-shadow:none}
#sheet:has(.p63),#sheet:has(.f63){width:min(860px,96vw);max-height:92dvh}.p63{text-align:left}.p63 h2{margin:0 0 4px}.p63>p{margin:0 0 12px;font-size:16px;color:#43506a}.do63{display:flex;gap:9px;margin-bottom:14px}#sheet .do63 button{border:0;border-radius:14px;min-height:50px;padding:8px 20px;font-size:17px;font-weight:600;background:#eaf0f3;color:#1d3a4a;box-shadow:none;display:inline-flex;gap:7px;align-items:center}#sheet .do63 .go63{background:var(--a24,#176b63);color:#fff}
.prev63{border:1px solid #d6dfe4;border-radius:10px;background:#fff;padding:22px;overflow:hidden}.pg63{color:#111;background:#fff;font-size:15px;line-height:1.55}.pg63 header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:8px 20px;border-bottom:2px solid #111;padding:0 0 8px;margin:0 0 14px;position:static;background:none;height:auto;box-shadow:none}.pg63 h1{margin:0!important;font-size:22px!important;color:#111}.pg63 small{font-size:14px;color:#444}.pg63 header p{margin:0;font-size:14px;color:#111}.pg63 header i{display:inline-block;width:62px;border-bottom:1px solid #555;margin-right:8px}
.pg63 ol{list-style:none;margin:0;padding:0}.qs63{columns:2;column-gap:30px}.qs63>li{break-inside:avoid;padding:0 0 20px}.qs63>li>p{display:flex;gap:9px;margin:0 0 7px;font-size:15px;color:#111;word-break:keep-all}.qs63>li>p b{flex:none}.qs63 ol{display:grid;gap:3px;padding-left:20px}.qs63 ol.wide63{grid-template-columns:1fr 1fr}.qs63 em{font-style:normal;color:#444}
.art63{margin:4px 0 8px 20px;font-size:15px}.art63 svg{max-width:100%;height:auto;max-height:190px}.art63 img{max-height:64px;width:auto}.art63 *{animation:none!important;opacity:1!important}.art63,.art63 p,.art63 span,.art63 b,.art63 td,.art63 th{color:#1c1c1c!important}.art63 p{font-size:15px!important;line-height:1.6!important;margin:0 0 5px!important}.line63{padding:8px 0 0 20px}.line63 i{display:inline-block;width:120px;border-bottom:1px solid #555}
.ans63{margin-top:30px}.ans63 ol{columns:2;column-gap:30px}.ans63 li{display:flex;gap:9px;break-inside:avoid;padding:0 0 8px;font-size:14px}.ans63 b{flex:none;width:20px}
@media(max-width:699px){.prev63{padding:14px}.prev63 .qs63,.prev63 .ans63 ol{columns:1}}
#paper63{display:none}@media print{@page{size:A4;margin:14mm}html,body{background:#fff!important;height:auto!important;overflow:visible!important}body>*:not(#paper63){display:none!important}#paper63{display:block!important}#paper63 .ans63{break-before:page;margin:0}#paper63 *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style>`)
return {act:act63,open,count:()=>{if(!list)build();return list.length}}
}
