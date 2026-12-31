/* 학원 화면 틀. 같은 내용을 기기마다 다르게 놓는다(모양은 frame71.css)
   휴대폰: 한 칸, 단원을 누르면 그 자리에서 펼침 / 태블릿: 왼쪽 단원 목록과 오른쪽 수업 / PC: 옆 메뉴 + 목록 + 수업 + 도구 */
window.frame71=d=>{
const ci75=(n,c)=>window.ci75(n,c)
const {btn,icon,esc}=d
let open={}                                   // 펼쳐 둔 단원: '학년-과목-학기' → 번호
const pic=(u,cls)=>u.pic&&d.pic(u.pic,cls)||(u.tile?'<span class="'+cls+'">'+u.tile+'</span>':'')
const NAMES=['국어','영어','수학','과학','논술','사회']
/* ---------- 단원 자료를 한 모양으로 ---------- */
function mathRows(x){
 return x.list.map(c=>{const k54=[c.g,c.t,c.j].join('-'),deep=x.deep(c),over=c.score!=null
  const les=deep?[]:c.L.map((l,i)=>({name:l[0],goal:'',act:i&&!c.done[0]?'':'study22:'+c.k+'-'+i,state:c.done[i]?'done':'',now:!over&&x.now.k===c.k&&!c.done[i]&&(i===0||c.done[0])}))
  const f=c.s===2?x.focus(c):null
  if(f)les.push({name:'집중 수업',goal:'선생님 풀이 보고 혼자 4문제',act:f.act,state:f.solved===4?'done':f.half?'half':'',tag:f.solved+' / 4'})
  if(c.s===4&&x.studio(c))les.push({...x.studio(c),name:'글쓰기 교실',goal:'글감 고르기부터 고쳐 쓰기까지'})
  return {name:c.name,goal:'',pic:c.s===4&&window.pic61?.has('w'+(400+c.g*2+c.t)+'.'+c.j)?'w'+(400+c.g*2+c.t)+'.'+c.j:'',tile:window.tile71?.(c.s,c.g,c.name),now:x.now.k===c.k,done:les.filter(l=>l.state==='done').length,all:les.length,over,deep,lessons:les,
   test:deep?null:{act:c.ready?'exam27:'+c.k:'',best:over?c.score:null,num:c.s===2?4:c.tests?.length||1,label:c.s===4?'글쓰기':'단원 평가',text:x.status(c)},
   bank:c.s===2&&x.bank.has(k54)?{act:'unit54:'+k54,star:x.bank.stars(k54)}:null,paper:c.s===2?(x.bank.has(k54)?'paper63:m|'+k54:''):c.s===4?'paper63:w|'+c.id:''}})
}
function lesson(l,i){
 const word=l.state==='done'?'다시 보기':l.state==='half'?'이어서':'시작'
 return '<li class="'+(l.now?'now71 ':'')+(l.state||'')+'"><i>'+(l.state==='done'?ci75('t-star'):i+1)+'</i><div><b>'+l.name+'</b>'+(l.goal?'<small>'+l.goal+'</small>':'')+'</div>'+(l.quiz?btn('문제'+(l.quiz.best!=null?' '+l.quiz.best+'/'+l.quiz.num:''),l.quiz.act,'q71',l.name+' 연습 문제'):l.tag?'<em>'+l.tag+'</em>':'')+(l.act?btn(word,l.act,'s71'+(l.now?' on71':''),l.name+' '+word):'<span class="lock71">앞 수업 다음</span>')+'</li>'
}
const tool=(ic,name,sub,act,cls='')=>act?btn(ci75(ic)+'<span><b>'+name+'</b><small>'+sub+'</small></span>',act,'t71 '+cls):'<div class="t71 off71">'+ci75(ic)+'<span><b>'+name+'</b><small>'+sub+'</small></span></div>'
function body(u,i){
 const t=u.test
 return '<div class="ub71" role="region" aria-label="'+esc(u.name)+'"><header>'+pic(u,'big71')+'<div><small>'+(i+1)+'단원</small><h3>'+u.name+'</h3>'+(u.goal?'<p>'+u.goal+'</p>':'')+'</div></header>'
 +(u.deep||'')+(u.lessons.length?'<ol class="les71">'+u.lessons.map(lesson).join('')+'</ol>':'')
 +'<div class="tools71">'
 +(u.bank?tool('m-cards','문제 은행',['기본','보통','어려움'].map((n,j)=>(u.bank.star[j]?'★':'☆')+n).join(' '),u.bank.act):'')
 +(t?tool(t.label==='글쓰기'?'m-essay':'m-exam',t.label||'단원 평가',t.best!=null?(t.label==='글쓰기'?'작성 완료':'최고 '+t.best+' / '+t.num):t.act?t.num+'문제':'수업을 모두 마치면 열려요',t.act):'')
 +(u.paper?tool('m-print','학습지','미리 보고 인쇄',u.paper):'')
 +'</div></div>'
}
/* ---------- 학원 첫 화면 ---------- */
function school(x){
 const {g,s,t}=x,key=[g,s,t].join('-'),U=x.rows||mathRows(x),sel=Math.min(U.length-1,open[key]??Math.max(0,U.findIndex(u=>u.now)))
 const done=U.reduce((n,u)=>n+u.done,0),all=U.reduce((n,u)=>n+u.all,0),now=U.find(u=>u.now)||U[0]
 const chips='<div class="subj71" role="group" aria-label="과목 고르기">'+NAMES.map((n,i)=>x.has(i)?btn('<i class="k52 k52'+i+'">'+ci75(['m-kor','m-eng','m-math','m-sci','m-essay','m-soc'][i])+'</i>'+n,'subject20:'+i,i===s?'on71':'',i===s?n+' 선택됨':n):'').join('')+'</div>'
 const hero='<section class="hero71'+(now?.tile?' tiled71':'')+'"><div class="htext71">'+x.hero+'<div class="bar71"><u style="width:'+(all?Math.round(done/all*100):0)+'%"></u></div><small>'+(t+1)+'학기 수업 '+done+' / '+all+'</small></div><div class="hpic71">'+(now?pic(now,'')||'':'')+'</div></section>'
 const units='<section class="main71"><div class="row71"><h2>'+(t+1)+'학기 단원</h2><div class="term71" role="group" aria-label="학기">'+[0,1].map(i=>btn((i+1)+'학기<small>'+x.terms[i].join('/')+'</small>','term27:'+i,i===t?'on71':'')).join('')+'</div></div>'
 +(x.voca||'')+(U.length?'<div class="units71" data-key="'+key+'" style="grid-template-rows:repeat('+U.length+',auto) 1fr">'+U.map((u,i)=>'<section class="u71'+(i===sel?' on71':'')+'"><button type="button" class="uh71" data-a="unit71:'+i+'" aria-expanded="'+(i===sel)+'">'+(pic(u,'th71')||'<span class="th71"></span>')+'<span class="ut71"><small>'+(i+1)+'단원'+(u.over?' · 평가 마침':u.now?' · 지금 배우는 곳':'')+'</small><b>'+u.name+'</b><span class="dots71">'+(u.deep?'':u.lessons.map(l=>'<i class="'+(l.state||'')+'"></i>').join(''))+'</span></span>'+icon('down',18)+'</button>'+body(u,i)+'</section>').join('')+'</div>':'<p class="none71">수업을 불러오고 있어요. 잠시 뒤에도 그대로이면 새로고침해 주세요.</p>')
 +(x.miss?btn(ci75('m-wrong')+'틀린 문제 다시 풀기 '+x.miss+'개','miss46','miss71'):'')
 +(x.store||'')+x.more+'</section>'
 return '<div class="sc71 school20 academy27" style="--tn:'+x.tone+';--ws:'+x.wash+'">'+chips+hero+'<div class="grid71"><div class="week71">'+x.week+'</div>'+units+'<aside class="aside71">'+x.aside+'</aside></div></div>'
}
/* 단원을 바꿀 때는 화면을 다시 그리지 않고 표시만 옮긴다. 휴대폰에서는 누른 단원이 제자리에 있게 한다 */
function act(a,v,el){
 if(a!=='unit71')return
 const box=document.querySelector('.units71');if(!box)return
 box.classList.add('mv75')
 const list=[...box.children],cur=list[+v],one=getComputedStyle(cur).display!=='contents',was=cur.classList.contains('on71'),h=cur.querySelector('.uh71'),y=h.getBoundingClientRect().top
 list.forEach((x,i)=>{const on=i===+v&&!(one&&was);x.classList.toggle('on71',on);x.querySelector('.uh71').setAttribute('aria-expanded',on)})
 open[box.dataset.key]=+v
 if(one)window.scrollBy(0,h.getBoundingClientRect().top-y)
}
return {school,act}
}
