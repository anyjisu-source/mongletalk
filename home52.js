/* 홈 화면, 학년 고르기, 시간표 · 버튼 동작은 이름이 52로 끝난다 */
window.home52=d=>{
const ci75=(n,c)=>window.ci75(n,c),act75=(a,f)=>window.act75(a,f)
const {btn,icon,openSheet,closeSheet,esc,day,save,render,go,toast}=d
const names=()=>d.subjects(),short=g=>(g<6?'초':g<9?'중':'고')+(g<6?g+1:g<9?g-5:g-8)
const ageOf=g=>g<6?1:g<9?2:3
/* 학원은 학년(0~11), 언어공부는 단계(유아~일반)를 따로 기억한다 */
const grade=()=>d.reg().g,chosen=()=>{const S=d.S(),r=d.reg();return Number.isInteger(S.grade52)||!!(r.last27||Object.keys(r.kor46?.done||{}).length||Object.keys(r.kor46?.pos||{}).length)}
/* 화면이 어느 탭에 속하는지. 첫 페이지는 '' */
const SCHOOL=['school20','room22','quiz22','class20','exam21','review21','parent21','exam59','wrong59']
const side=p=>p==='home'?'':p==='month58'||p==='voca62'&&d.S().tab59==='school'?(d.S().tab59||'school'):SCHOOL.includes(p)?'school':'lang'
const front=()=>side(d.page())==='school'?'school20':'lang59'
const SUBS={school:[['school20','과목 수업','book'],['exam59','시험','edit'],['wrong59','오답','target'],['month58','수업 체크','cal']],lang:[['lang59','오늘','home'],['road','코스','grid'],['talk','회화','talk'],['lobby','자유 대화','mic'],['book','복습','book'],['month58','수업 체크','cal']]}
function header(){
 const S=d.S(),p=d.page(),t=side(p),tabs=[['home','홈','home',''],['school20','학원','school','school'],['lang59','언어공부','talk','lang']]
 /* PC 옆 메뉴에는 고른 탭의 하위 메뉴까지 펼쳐 둔다. 태블릿과 휴대폰에서는 위쪽 줄(subs59)을 쓴다 */
 const row=(a,n,i,on,c='')=>'<button type="button" class="'+c+'" data-a="'+a+'" '+(on?'aria-current="true"':'')+'>'+(a==='lang59'?ci75('a-s1'):act75(a,icon(i,20)))+'<span>'+n+'</span></button>'
 const side71=t==='school'?names().map((n,i)=>d.open(i)?row('go52:'+i,n,['book','talk','calc','flask','edit','globe'][i],p==='school20'&&d.reg().s===i,'sj71 sj71'+i):'').join('')+'<hr>'+SUBS.school.slice(1).map(([a,n,i])=>row(a,n,i,a===p)).join('')+row('all63','학습지 인쇄','print')+row('parent21',S.age>=4?'학습 리포트':'학부모 리포트','chart')
  :t==='lang'?SUBS.lang.map(([a,n,i])=>row(a,n,i,a===p)).join('')+'<hr>'+row('open62',S.lang==='ja'?'일본어 낱말장':'영어 낱말장','edit',p==='voca62')+row('open65:g','문법과 읽기','grid',p==='more65')+(S.age<4?row('games10','놀이 광장','game'):'')+row('chart','학습 기록','chart',p==='chart'):''
 const nav='<nav aria-label="큰 메뉴">'+tabs.map(([a,n,i,k])=>'<div class="tab71"><button type="button" class="big71" data-a="'+a+'" '+(k===t?'aria-current="page"':'')+'>'+act75(a,icon(i,24))+'<span>'+n+'</span></button>'+(k===t&&side71?'<div class="sub71">'+side71+'</div>':'')+'</div>').join('')+'</nav>'
 const tools=(d.sound()?'':btn(icon('sound',18)+'<span>소리 연결</span>','voices','mute60','소리 연결'))+(t==='school'?btn(d.long(grade())+icon('down',14),'grade24','chip59','학년 바꾸기'):t==='lang'?btn(d.age()+icon('down',14),'level59','chip59','단계 바꾸기')+btn(d.lang()+icon('down',14),'language','chip59','언어 바꾸기'):btn(esc(S.learner||'나')+icon('down',14),'people','chip59','학습자 바꾸기'))+btn(act75('find63'),'find63','gear59 seek59'+(d.sound()?'':' wide59'),'찾기')+btn(act75('settings'),'settings','gear59','설정')
 return '<header class="head59"><div>'+btn('<b>몽글엠스쿨</b>','home','logo59','첫 페이지')+nav+'<div class="tools59">'+tools+'</div></div></header>'+(t?'<div class="subs59" role="tablist" aria-label="'+(t==='school'?'학원':'언어공부')+' 메뉴"><div>'+SUBS[t].map(([a,n,i])=>'<button type="button" role="tab" data-a="'+a+'" aria-selected="'+(a===p)+'">'+(a==='lang59'?ci75('a-s1'):act75(a,icon(i,18)))+n+'</button>').join('')+'</div></div>':'')
}
/* 언어공부 단계 고르기 */
function level(){
 const S=d.S(),L=[['a0','유아','동물 친구와 놀이'],['a1','초등 1~3','동화와 짧은 문장'],['a1u','초등 4~6','모험과 생각 말하기'],['a2','중등','학교와 친구 이야기'],['a3','고등','생각 말하기'],['a4','대학생','캠퍼스와 여행'],['a5','일반','생활 회화']],now='a'+S.age+(S.age===1&&S.up71?'u':'')
 openSheet('<div class="who52"><h2>언어공부 단계</h2><p>단계마다 회화 진도를 따로 보관해요. 학원 학년과는 따로 고를 수 있어요.</p><h3>단계</h3><div class="two52">'+L.map(([k,n,sub])=>btn(n+'<small>'+sub+'</small>','me52:'+k,now===k?'on52':'')).join('')+'</div><h3>언어</h3><div>'+[['en','영어'],['ja','일본어']].map(([k,n])=>btn(n,'lang52:'+k,S.lang===k?'on52':'')).join('')+'</div></div>')
}
/* ---------- 시간표 ---------- */
const week='일월화수목금토',list=()=>[...names().map((n,i)=>[String(i),n]).filter(x=>d.open(+x[0])),['talk',d.lang()+' 회화'],['read','복습']]
const plan=()=>{const S=d.S();return S.plan52&&Object.values(S.plan52).some(x=>x?.length)?S.plan52:null}
function planner(){
 const p=d.S().plan52||{}
 openSheet('<div class="plan52"><h2>요일별 시간표</h2><p>공부할 과목을 요일마다 눌러 고르세요. 홈에 그날 할 공부가 자동으로 나와요.</p><div class="grid52" role="group" aria-label="요일별 과목"><span></span>'+[1,2,3,4,5,6,0].map(w=>'<b>'+week[w]+'</b>').join('')+list().map(([k,n])=>'<strong>'+n+'</strong>'+[1,2,3,4,5,6,0].map(w=>btn(p[w]?.includes(k)?icon('check',16):'','slot52:'+w+'-'+k,p[w]?.includes(k)?'on52':'',week[w]+'요일 '+n+(p[w]?.includes(k)?' 선택됨':''))).join('')).join('')+'</div><div class="row52">'+btn('평일 기본 시간표 넣기','base52','soft52')+btn('모두 지우기','wipe52','soft52')+'</div>'+btn('다 정했어요','done52','main52')+'</div>')
}
/* ---------- 오늘 할 공부 ---------- */
function today(){
 const w=new Date().getDay(),p=plan(),g=grade()
 let keys=p?p[w]||[]:chosen()?['0','2','talk']:['talk']
 const rows=[]
 for(const k of keys){
  if(k==='read')continue
  if(k==='talk'){const x=d.talk();x.done=x.done||d.did(d.S().lang);rows.push({k,name:d.lang()+' 회화',...x,ico:'mic'});continue}
  if(!names()[k]||!d.open(+k))continue
  const x=d.next(g,+k);x.done=x.done||d.did(k);rows.push({k,name:names()[k],...x,ico:['book','talk','grid','target','edit','home'][k]||'book'})
 }
 const n=d.review();if(n.total)rows.push({k:'read',name:'복습',title:n.text,act:n.act,done:false,ico:'book'})
 return {rows,rest:!!p&&!(p[w]||[]).length}
}
function card(){
 const {rows,rest}=today(),done=rows.filter(x=>x.done).length,S=d.S(),off=(new Date().getDay()+6)%7
 const dots=Array.from('월화수목금토일',(x,i)=>'<span class="'+(i===off?'now52':'')+'">'+x+'<i>'+(i<=off&&S.log[day(i-off)]?.ms>0?ci75('t-star'):'')+'</i></span>').join('')
 return '<section class="today52"><div class="head52"><h2>오늘 할 공부</h2>'+(rows.length?'<b>'+done+' / '+rows.length+'</b>':'')+btn(plan()?'시간표':'시간표 만들기','plan52','link52')+'</div>'
 +(rest?'<p>오늘은 시간표에 공부가 없는 날이에요. 하고 싶은 것을 골라 보세요.</p>':'')
 +rows.map(x=>btn('<i class="k52 k52'+x.k+'">'+(x.done?ci75('t-star'):names()[x.k]?ci75(['m-kor','m-eng','m-math','m-sci','m-essay','m-soc'][x.k]):ci75(x.k==='talk'?'m-talk':'t-books'))+'</i><span><small>'+esc(x.name)+(x.sub?' · '+esc(x.sub):'')+'</small><strong>'+esc(x.title)+'</strong></span><em>'+(x.done?'오늘 함':x.go||'시작')+'</em>',x.act,'job52'+(x.done?' did52':''))).join('')
 +'<div class="days52" aria-label="이번 주 공부한 날">'+dots+'</div></section>'
}
const links=L=>'<div class="links52">'+L.map(([n,a,i])=>btn(icon(i,18)+n,a)).join('')+'</div>'
const pics=l=>'<span class="pics59" aria-hidden="true">'+l.map(x=>'<img src="./pic74/'+x+'.webp" alt="" loading="lazy">').join('')+'</span>'
/* ---------- 첫 페이지 ---------- */
function home(){
 const S=d.S(),t=new Date(),g=grade(),r=d.reg(),s=d.open(r.s)?r.s:0,a=d.next(g,s),b=d.talk(),who=S.learner&&S.learner!=='나'?esc(S.learner)+'님, ':''
 const door=(k,name,sub,list,now,pic,go,set)=>'<section class="door59 '+k+'59">'+(pic==='kid'?'<img class="dimg61" src="./scene61/y7.webp" alt="" width="960" height="480">':window.pic61?.pic(pic,'dimg61')||'')+'<div><small>'+sub+'</small><h2>'+name+'</h2><p>'+list+'</p>'+(now?'<p class="now59"><span>이어서</span><b>'+esc(now)+'</b></p>':'')+'<div class="go59">'+btn(name+' 들어가기'+icon('chev',18),go,'in59')+btn(set[0],set[1],'set59')+'</div></div></section>'
 return '<div class="first59"><header><p>'+(t.getMonth()+1)+'월 '+t.getDate()+'일 '+week[t.getDay()]+'요일</p><h1>'+who+'오늘은 무엇을 공부할까요?</h1></header>'
 +'<div class="doors59">'+door('school','학원',d.long(g),names().filter((n,i)=>d.open(i)).join(' · '),chosen()&&a?names()[s]+' · '+a.title:'',['kid','home','a2.1','a3.0'][g<3?0:g<6?1:g<9?2:3],'school20',['학년 바꾸기','grade24'])
 +door('lang','언어공부',d.lang()+' · '+d.age(),S.age?'단계별 코스 · 상황 회화 · 자유 대화':'그림 놀이 · 말놀이 · 글자 놀이',b?.title,S.age===1&&S.up71?'a1.4':['a0.0','a1.0','a2.0','a3.1','a4.1','a5.0'][S.age],'lang59',['단계와 언어','level59'])+'</div>'
 +btn(icon('search',21)+'<span>단원, 회화 표현, 낱말 찾기</span>','find63','seekbar59')
 +'<div class="under59">'+card()+d.month()+'</div></div>'
}
/* ---------- 나이마다 다른 하루 순서와 테마 ---------- */
const GAME=['mole','flip','bingo','shop'],GN={mole:'두더지 친구',flip:'짝꿍 카드',bingo:'그림 빙고',shop:'심부름 가게'}
function flow(x){
 const S=d.S(),w=new Date().getDay(),g=GAME[w%4],talk=[x.act],play=['놀이로 마무리',GN[g]+'에서 배운 낱말을 찾아요','start72:'+g,'game'],word=['낱말 10개','듣고, 고르고, 써 봐요','open62','edit'],gram=['문법 하나','예문으로 규칙을 찾아요','open65:g','grid'],read=['짧은 글 읽기','한 문장씩 듣고 뜻을 짚어요','open65:r','book'],dict=['따라 말하고 받아쓰기','들은 문장을 그대로 옮겨요','dictStart:'+d.unitNow(),'sound']
 return [
  [['소리 흉내','동물 소리를 듣고 따라 해요','safari','sound'],['몸으로 말하기','토끼 말을 듣고 움직여요','start72:simon','game'],['그림 보고 말하기',x.title,x.act,'mic'],play],
  S.up71?[['오늘의 대화',x.title,x.act,'mic'],word,w%2?gram:read,['낱말 기차','낱말을 이어 문장을 만들어요','start72:train','game']]:[['몸으로 말하기','토끼 말을 듣고 움직여요','start72:simon','game'],['오늘의 대화',x.title,x.act,'mic'],word,play],
  [['오늘의 표현',x.title,x.act,'mic'],dict,gram,['친구와 말하기 미션','상황을 골라 네 번 주고받아요','talk','talk']],
  [['오늘의 표현',x.title,x.act,'mic'],dict,read,['내 생각 말하기','까닭을 붙여 자유롭게 말해요','lobby','talk']],
  [['오늘의 표현',x.title,x.act,'mic'],['상황 연습','캠퍼스와 여행에서 바로 써요','talk','talk'],read,['자유 대화','주제를 골라 이어 말해요','lobby','mic']],
  [['오늘의 표현',x.title,x.act,'mic'],['어제 배운 말 다시','잊기 전에 한 번 더 봐요','book','book'],['상황 연습','오늘 겪을 일로 연습해요','talk','talk'],['5분 자유 대화','배운 말을 내 이야기로 말해요','lobby','mic']]][S.age]
}
const doneFlow=()=>{const S=d.S(),f=S.flow52;return f?.d===day()&&f.l===S.lang&&f.a===S.age?f.i:[]}
const how=a=>['소리와 몸짓으로 먼저 익혀요','듣고 말한 다음 놀이로 다져요','듣고 따라 말한 다음 규칙을 찾아요','읽고 들은 내용으로 내 생각을 말해요','배운 표현을 실제 상황에 옮겨요','하루 표현 하나를 내 이야기로 만들어요'][a]
function steps(x){
 const a=d.S().age,F=flow(x),D=doneFlow(),n=F.findIndex((_,i)=>!D.includes(i))
 return '<section class="flow52"><div class="head52"><h2>오늘의 순서</h2><b>'+D.length+' / '+F.length+'</b><small>'+how(a)+'</small></div><ol>'+F.map(([t,s,k,i],j)=>'<li class="'+(D.includes(j)?'did52 ':'')+(j===n?'now52':'')+'"><button type="button" data-a="step52:'+j+'"><i>'+(D.includes(j)?ci75('t-star'):act75(k,icon(i,22)))+'</i><span><small>'+(j+1)+'단계</small><b>'+t+'</b><em>'+esc(s)+'</em></span></button></li>').join('')+'</ol></section>'
}
const THEME=[
 [['동물 친구',90,53,129,130],['내 몸과 옷',91,50,51,56],['먹고 놀기',1,52,138,135],['바깥 놀이',0,126,134,137],['꿈과 상상',5,54,139,145]],
 null,
 [['학교생활',12,18,19,15],['동아리와 축제',13,14,20,102],['친구 사이',16,104,66,44],['생각 나누기',17,107,106,105]],
 [['진로와 학교',18,21,108,102],['발표와 토론',22,23,107,89],['자료 읽기',110,111,112,113],['여행과 만남',24,64,28,26]],
 [['캠퍼스 첫날',114,24,25,26],['팀 과제와 발표',27,117,88,89],['교환학생',28,69,70,61],['면접과 연구',118,116,29,119]],
 [['동네 생활',30,34,68,85],['카페와 식당',120,31,62,73],['여행',69,70,33,154],['집과 건강',150,122,123,86],['마음 나누기',125,151,158,152],['취미 이야기',149,155,159,72]]]
const KID=[['학교생활',96,7,97,8],['친구와 인사',6,48,36,98],['우리 집',49,58,51,61],['가게와 음식',59,41,52,38],['계절과 날씨',40,147,100,56]],UP=[['여행을 떠나요',69,70,65,80],['문제를 풀어요',42,67,74,77],['약속과 초대',9,66,44,45],['의견 말하기',101,11,46,47],['탐구와 안내',10,99,81,79]]
let pickT={}
function themes(){
 const S=d.S(),L=S.age===1?(S.up71?UP:KID):THEME[S.age],k=S.age+(S.up71?'u':''),n=pickT[k]??Math.floor(Date.now()/6048e5)%L.length,[,...u]=L[n]
 return '<section class="thm52"><div class="head52"><h2>테마로 배우기</h2>'+btn('전체 코스','road','link52')+'</div><div class="chips52" role="group" aria-label="테마">'+L.map(([t],i)=>btn(t,'theme52:'+i,i===n?'on52':'')).join('')+'</div><div class="cards52">'+u.map(i=>btn((window.pic61?.pic('t'+i,'cimg52')||'')+'<b>'+d.unit(i)+'</b>','learn47:'+i)).join('')+'</div></section>'
}
/* ---------- 언어공부 첫 화면 · 유아 놀이와 회화 ---------- */
function lang(){
 const S=d.S(),a=S.age,top=d.intro(a),x=d.talk(),n=d.words()
 const now='<section class="today52"><div class="head52"><h2>오늘의 '+d.lang()+' 회화</h2></div>'+(window.pic61?.pic('t'+(String(x.act).match(/:(\d+)/)||[])[1],'limg61')||'')+btn('<i class="k52 k52talk">'+ci75(x.done?'t-star':'m-talk')+'</i><span><small>'+esc(x.sub)+'</small><strong>'+esc(x.title)+'</strong></span><em>'+(x.done?'한 번 더':x.go||'시작')+'</em>',x.act,'job52')+(n?btn('<i class="k52 k52read">'+ci75('t-books')+'</i><span><small>복습</small><strong>오늘 볼 표현 '+n+'개</strong></span><em>복습</em>','book','job52'):'')+'</section>'
 const play=(t,l)=>'<section class="pick52"><h2>'+t+'</h2><div>'+l.map(([n,k,i])=>btn('<i class="k52 k52'+i+'">'+act75(k,icon(i,22))+'</i>'+n,k)).join('')+'</div></section>'
 const sc='<section class="scn52"><div class="head52"><h2>상황별로 말하기</h2>'+btn('모두 보기','talk','link52')+'</div><div class="topics25">'+d.scenes()+'</div></section>'
 if(a===0)return '<div class="home52 kid52">'+top+steps(x)+d.village()+now+play('놀이',[['글자 쓰기','glyphs','edit'],['풍선 톡톡','fun10:0','star'],['소리섬','safari','sound'],['놀이 광장','games10','grid'],['스티커북','album9','book'],['내 마을','townPage10','home']])+themes()+sc+'</div>'
 if(a===1)return '<div class="home52">'+top+steps(x)+now+play('바로 가기',[d.S().lang==='ja'?['일본어 한자','kanji70','edit']:['단계별 코스','road','grid'],['상황 회화','talk','talk'],[(d.S().lang==='ja'?'일본어':'영어')+' 낱말장','open62','edit'],['문법 지도','open65:g','grid'],['짧은 글 읽기','open65:r','book'],['단어 도감','cards17','book'],['글자 놀이','glyphs','edit'],['내 마을','townPage10','home'],['찾기','find63','search']])+themes()+sc+(S.up71?'':'<section class="play52"><div class="head52"><h2>쉬는 시간 놀이</h2>'+btn('모두 보기','games10','link52')+'</div>'+d.island()+'</section>')+'</div>'
 return '<div class="home52">'+top+steps(x)+now+play('바로 가기',[['상황 회화','talk','talk'],['자유 대화','lobby','sound'],[(d.S().lang==='ja'?'일본어':'영어')+' 낱말장','open62','edit'],['문법 지도','open65:g','grid'],['짧은 글 읽기','open65:r','book'],d.S().lang==='ja'?['일본어 한자','kanji70','edit']:['저장한 표현','saved17','star'],['글자 쓰기','glyphs','edit'],['학습 기록','chart','chart'],['찾기','find63','search']])+themes()+sc+'</div>'
}
/* ---------- 학원 시험, 오답 화면 ---------- */
function exams(){
 const g=grade(),r=d.reg(),his=(r.bank54?.exam||[]).filter(x=>x.g===g)
 return '<div class="page59"><header><h1>시험</h1><p>'+d.long(g)+' · 단원을 골라 문제 수를 정하면 바로 풀고 채점해요.</p></header><div class="tests59">'+names().map((n,i)=>{if(i===4||!d.open(i))return '';const l=his.filter(x=>x.s===i),z=l.at(-1);return '<section><i class="k52 k52'+i+'">'+ci75(['m-kor','m-eng','m-math','m-sci','m-essay','m-soc'][i])+'</i><div><h2>'+n+'</h2><p>'+(z?'최근 '+z.hit+' / '+z.n+' · '+l.length+'번 봄':'아직 본 시험이 없어요')+'</p></div>'+btn('시험 보기','exam54:'+i,'in59')+'</section>'}).join('')+'</div>'
 +(his.length?'<section class="box58"><h2>지난 시험</h2><div class="past59">'+his.slice(-8).reverse().map(x=>'<p><span>'+(+x.d.slice(5,7))+'월 '+(+x.d.slice(8))+'일</span><b>'+(names()[x.s]||'')+'</b><i><u style="width:'+Math.round(x.hit/x.n*100)+'%"></u></i><em>'+x.hit+' / '+x.n+'</em></p>').join('')+'</div></section>':'')+'</div>'
}
function wrongs(){const g=grade(),w=d.wrongs(g);return '<div class="page59"><header><h1>오답</h1><p>'+d.long(g)+'에서 틀린 문제를 모았어요. 다시 맞히면 사라져요.</p></header>'+(w||'<section class="box58 empty59">'+pics(['clapping-hands'])+'<h2>남은 오답이 없어요</h2><p>연습 문제나 시험에서 틀린 문제가 여기에 모여요.</p>'+btn('과목 수업으로 가기','school20','in59')+'</section>')+'</div>'}
function act(a,v){
 const S=d.S()
 if(a==='me52'){
  /* 학년을 처음 고를 때만 언어 단계도 같은 나이대로 맞춘다 */
  const g=v[0]==='g'?+v.slice(1):null,first=!chosen()
  if(g!=null){d.reg().g=g;S.grade52=g}
  if(g==null||first){S.age=g==null?+v[1]:ageOf(g);S.up71=g==null?v[2]==='u':g>2&&g<6;d.reset()}
  closeSheet();return go(g==null?'lang59':'school20')
 }
 if(a==='lang52'){if(S.lang!==v){S.lang=v;d.reset();save()}render();return level()}
 if(a==='theme52'){pickT[S.age+(S.up71?'u':'')]=+v;return render()}
 if(a==='step52'){
  const k=flow(d.talk())[+v]?.[2];if(!k)return
  const D=doneFlow().slice();if(!D.includes(+v))D.push(+v);S.flow52={d:day(),l:S.lang,a:S.age,i:D};save()
  const b=document.createElement('button');b.dataset.a=k;b.hidden=true;document.body.append(b);b.click();b.remove();return}
 if(a==='plan52')return planner()
 if(a==='slot52'){const [w,k]=v.split('-'),p=S.plan52??={},x=p[w]??=[];const i=x.indexOf(k);if(i<0){x.push(k);const o=list().map(y=>y[0]);x.sort((a,b)=>o.indexOf(a)-o.indexOf(b))}else x.splice(i,1);S.since58??=day();save();return planner()}
 if(a==='base52'){const g=grade();S.since58??=day();S.plan52=!chosen()?{1:['talk'],2:['talk'],3:['talk'],4:['talk'],5:['talk']}:g<2?{1:['0','2'],2:['0','talk'],3:['0','2'],4:['0','talk'],5:['2','talk']}:{1:['0','2'],2:['1','3'],3:['0','2'],4:['1',names()[5]?'5':'4'],5:['2','talk'],6:['read']};save();return planner()}
 if(a==='done52'){closeSheet();return render()}
 if(a==='wipe52'){S.plan52={};save();return planner()}
 if(a==='go52'){d.reg().s=+v;return go('school20')}
 if(a==='next52')return d.start(v)
}
document.head.insertAdjacentHTML('beforeend',`<style>
.home52>.scn52{grid-column:1/-1}.scn52 .head52{margin-bottom:12px}.home52{display:grid;gap:18px;max-width:1080px;margin:0 auto;word-break:keep-all}
#app .home52 h2{font-size:20px;margin:0}
#app .home52 section{min-width:0}
.today52{background:#fff;border-radius:24px;padding:20px;box-shadow:0 2px 14px #1d3a4412}
.head52{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head52 b{background:var(--t24);color:var(--a24);border-radius:99px;padding:3px 11px;font-size:14px}
#app .link52{margin-left:auto;background:none;border:0;color:var(--a24);font-weight:600;font-size:15px;min-height:44px;padding:6px 4px;box-shadow:none}
#app .job52{display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:#f6f8fa;border:0;border-radius:18px;padding:13px 14px;margin:8px 0;min-height:68px;color:#1f2d3a;box-shadow:none}
#app .job52>span{flex:1;min-width:0;display:block}#app .job52 small{display:block;color:#4d5c6b;font-size:14px;line-height:1.4}#app .job52 strong{display:block;font-size:17px;line-height:1.4;overflow-wrap:anywhere;font-weight:650}
#app .job52 em{font-style:normal;background:var(--a24);color:#fff;border-radius:12px;padding:10px 14px;font-size:15px;font-weight:600;white-space:nowrap}
#app .did52{opacity:1;background:#eef5f1}#app .did52 em{background:#d9eae2;color:#1f5b46}
.k52{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:#e4eefb;color:#2c5ea8}
.k520,.k52edit{background:#ffe9e2;color:#a5452f}.k521,.k52sound{background:#dff2f4;color:#236773}.k522,.k52grid{background:#ebe6fc;color:#5a4596}.k523,.k52star{background:#e3f2dc;color:#37693f}.k524,.k52home{background:#fdf0d3;color:#85550f}.k525{background:#e2ecfb;color:#2b569b}.k52talk{background:#e0f3ea;color:#1f6a50}.k52read{background:#f1e8f7;color:#73408c}
.days52{display:flex;justify-content:space-between;margin-top:14px;padding-top:14px;border-top:1px solid #e6ebf0}.days52 span{display:grid;gap:5px;justify-items:center;font-size:14px;color:#4d5c6b}.days52 i{width:26px;height:26px;border-radius:50%;background:#edf1f5;color:#fff;display:grid;place-items:center}.days52 i:has(svg){background:var(--a24)}.days52 .now52{color:var(--a24);font-weight:700}.days52 .now52 i{outline:2px solid var(--a24);outline-offset:2px}
.pick52>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:10px;margin-top:12px}
#app .pick52>div button{display:grid;justify-items:center;gap:8px;background:#fff;border:0;border-radius:18px;padding:14px 6px;font-size:15px;font-weight:600;color:#25323e;min-height:96px;box-shadow:0 1px 8px #1d3a440f}
.links52{display:flex;flex-wrap:wrap;gap:9px}#app .links52 button{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #dde4ea;border-radius:99px;padding:10px 16px;min-height:46px;font-size:15px;color:#25323e;box-shadow:none}
#app .home52 .map17{min-height:0;margin:0;border-radius:24px;overflow:hidden}#app .home52 .h17a1{padding:0;margin:0;background:none}
@media(max-width:899px){#app.skin1 main:has(.home52){padding-left:14px!important;padding-right:14px!important;box-sizing:border-box}}
#app.tabbed52 .academy27 .mast20{display:none}
#sheet .who52 h3{margin:16px 0 8px;font-size:16px}#sheet .who52>div{display:flex;flex-wrap:wrap;gap:8px}#sheet .who52 button{flex:1 1 90px;min-height:52px;border:1px solid #d6dee6;background:#fff;color:#23313d;border-radius:14px;font-size:16px;font-weight:600;padding:8px}#sheet .who52 button small{display:block;font-weight:400;font-size:13px;color:#4d5c6b}#sheet .who52 button.on52,#sheet .plan52 button.on52{background:var(--a24);color:#fff;border-color:transparent}#sheet .who52 button.on52 small{color:#fff}#sheet .who52>small{display:block;margin-top:16px;color:#4d5c6b}
#sheet:has(.plan52),#sheet:has(.who52){max-width:620px;width:min(620px,94vw)}
.grid52{display:grid;grid-template-columns:minmax(70px,1.6fr) repeat(7,minmax(0,1fr));gap:6px;align-items:center;margin:14px 0}.grid52 b{text-align:center;font-size:14px}.grid52 strong{font-size:15px;font-weight:600}
#sheet .grid52 button{min-height:42px;padding:0;border:1px solid #d6dee6;background:#fff;border-radius:11px;display:grid;place-items:center;color:#fff}
.row52{display:flex;gap:8px;flex-wrap:wrap}#sheet .soft52{flex:1;min-height:46px;border-radius:13px;border:0;background:#eaf0f4;color:#28414f;font-size:15px}#sheet .main52{width:100%;min-height:54px;border-radius:15px;border:0;background:var(--a24);color:#fff;font-size:17px;font-weight:600;margin-top:12px}
@media(min-width:900px){.home52{grid-template-columns:1.35fr 1fr;align-items:start}.home52>.hello24,.home52>.links52{grid-column:1/-1}.home52>.play52{grid-column:1}.home52>.play52+.links52{grid-column:2;align-self:start;margin-top:44px}.home52>.pick52>div{grid-template-columns:repeat(3,1fr)}.home52.kid52>.paint12{grid-row:span 2}}
@media(max-width:420px){.today52{padding:16px 13px}#app .job52{padding:12px 11px;gap:11px}#app .job52 em{padding:9px 11px}}
.two52{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}
#app .head59{position:sticky;top:0;z-index:12;background:color-mix(in srgb,var(--bg24,#f1f8fb) 90%,transparent);backdrop-filter:blur(10px);margin:0}
.head59>div{max-width:1180px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:18px;box-sizing:border-box}
#app .logo59{border:0;background:none;box-shadow:none;padding:6px 0;min-height:44px;color:var(--a24);font-size:22px;letter-spacing:-.04em;white-space:nowrap}#app .logo59 b{font-weight:800}
#app .head59 nav{display:flex;gap:6px;flex:1;position:static;width:auto;height:auto;min-height:0;padding:0;margin:0;background:none;border:0;box-shadow:none;border-radius:0}#app .head59 nav button{display:flex;align-items:center;justify-content:center;gap:9px;min-height:52px;padding:6px 26px;border:0;border-radius:17px;background:none;box-shadow:none;color:#3d4d5a;font-size:18px;font-weight:650}
#app .head59 nav button[aria-current]{background:var(--a24);color:#fff}
.tools59{display:flex;gap:7px;align-items:center;margin-left:auto}#app .chip59{border:1px solid #cfd9e0;background:#fff;color:#28384a;border-radius:99px;min-height:44px;padding:6px 14px;font-size:15px;font-weight:600;box-shadow:none;white-space:nowrap;display:inline-flex;align-items:center;gap:5px}#app .gear59{border:0;background:none;box-shadow:none;width:44px;min-height:44px;padding:0;color:#3d4d5a;display:grid;place-items:center}
.subs59{max-width:1180px;margin:4px auto 0;padding:0 22px;box-sizing:border-box;overflow-x:auto;scrollbar-width:none}.subs59::-webkit-scrollbar{display:none}.subs59>div{display:flex;gap:6px;background:#ffffffb8;border-radius:17px;padding:5px;width:max-content;min-width:min(100%,560px);box-sizing:border-box}
#app .subs59 button{flex:1 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;background:none;box-shadow:none;border-radius:13px;min-height:44px;padding:6px 15px;font-size:16px;font-weight:600;color:#40505e;white-space:nowrap}#app .subs59 button[aria-selected=true]{background:var(--t24);color:var(--a24)}
#app .head59~main{max-width:1180px;width:100%;margin:0 auto;padding:18px 22px 56px;box-sizing:border-box}
.first59{display:grid;gap:18px;word-break:keep-all}#app .first59>header,#app .page59>header{background:none;border:0;padding:0;box-shadow:none;display:block;height:auto;position:static}.first59>header p{margin:0;font-size:16px;color:#4d5c6b}#app .first59 h1{font-size:clamp(23px,3.4vw,34px);margin:2px 0 0;letter-spacing:-.03em}
.doors59{display:grid;grid-template-columns:1fr 1fr;gap:18px}.door59{position:relative;overflow:hidden;border-radius:28px;padding:28px 30px 26px;min-height:290px;display:flex;box-sizing:border-box}.door59>div{position:relative;display:flex;flex-direction:column;align-items:flex-start;width:100%}
.school59{background:linear-gradient(160deg,#12776f,#0b5a55);color:#fff}.lang59{background:linear-gradient(160deg,#ffe9b8,#ffcf96);color:#4a2c07}
#app .door59 small{font-size:16px;font-weight:600;color:inherit;opacity:.94}#app .door59 p,#app .door59 p :is(span,b){color:inherit}#app .door59 h2{font-size:clamp(30px,4vw,42px);margin:2px 0 6px;color:inherit;letter-spacing:-.03em}.door59 p{margin:0;font-size:17px;line-height:1.5}
.now59{display:flex;gap:8px;align-items:baseline;margin-top:14px!important;max-width:100%}.now59 span{flex:none;font-size:14px;border:1px solid currentColor;border-radius:99px;padding:1px 9px;opacity:.9}.now59 b{font-weight:650;overflow-wrap:anywhere}
.go59{display:flex;gap:10px;flex-wrap:wrap;margin-top:auto;padding-top:20px}#app .in59{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:16px;min-height:52px;padding:8px 20px;font-size:17px;font-weight:650;background:var(--a24);color:#fff;box-shadow:none;white-space:nowrap}#app .school59 .in59{background:#fff;color:#0b5a55}#app .lang59 .in59{background:#7a3f06;color:#fff}
#app .set59{border:1.5px solid currentColor;border-radius:16px;min-height:52px;padding:8px 16px;font-size:16px;font-weight:600;background:none;color:inherit;box-shadow:none;white-space:nowrap}
.pics59{display:flex;gap:8px}.door59 .pics59{position:absolute;right:22px;top:22px;gap:4px}.door59 .pics59 img{width:clamp(54px,6vw,86px);height:auto}.door59 .pics59 img:nth-child(2){margin-top:26px}
.under59{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}
.page59{display:grid;gap:16px;max-width:1000px;margin:0 auto;word-break:keep-all}#app .page59 h1{font-size:clamp(23px,3vw,30px);margin:0}.page59>header p{margin:4px 0 0;font-size:17px;color:#43525f}
.tests59{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:12px}.tests59 section{display:flex;align-items:center;gap:14px;background:#fff;border-radius:20px;padding:16px;box-shadow:0 1px 8px #1d3a440f}.tests59 section>div{flex:1;min-width:0}#app .tests59 h2{font-size:18px;margin:0}.tests59 p{margin:2px 0 0;font-size:15px;color:#4d5c6b}
.past59 p{display:grid;grid-template-columns:86px 48px 1fr 64px;gap:10px;align-items:center;font-size:16px;margin:10px 0}.past59 i{height:12px;border-radius:9px;background:#eef2f5;overflow:hidden}.past59 u{display:block;height:100%;background:var(--a24);border-radius:9px}.past59 em{font-style:normal;text-align:right}
.empty59{display:grid;justify-items:center;text-align:center;padding:34px 20px!important;gap:6px}.empty59 .pics59 img{width:76px}#app .empty59 h2{margin:0}.empty59 p{margin:0 0 12px;font-size:17px}
#app.tabbed52 .studio25>.line:first-child>button:first-child{display:none}
@media(max-width:959px){.head59>div{gap:10px}#app .head59 nav button{padding:6px 17px}}
@media(max-width:759px){.head59>div{padding:8px 16px;gap:8px}.subs59{padding:0 16px}#app .head59~main{padding:14px 16px calc(100px + env(safe-area-inset-bottom))}
#app .head59 nav{position:fixed;inset:auto 0 0;z-index:12;background:#fff;box-shadow:0 -4px 20px #1d3a441f;padding:7px 14px calc(7px + env(safe-area-inset-bottom));gap:8px}#app .head59 nav button{flex:1;flex-direction:column;gap:2px;min-height:56px;padding:4px 2px;font-size:15px}#app .head59{backdrop-filter:none;background:var(--bg24,#f1f8fb)}}
@media(max-width:759px){.doors59,.under59{grid-template-columns:minmax(0,1fr);gap:13px}.first59{gap:14px}.door59{padding:20px;min-height:0;border-radius:24px}.door59 .pics59{right:14px;top:14px}.door59 .pics59 img{width:46px}.go59{padding-top:16px;width:100%}#app .go59 .in59{flex:1;justify-content:center}
#app .subs59 button svg{display:none}#app .subs59 button{padding:6px 9px;font-size:15px}#app .subs59>div{min-width:100%;gap:2px}.subs59{margin-top:0}}
@media(max-width:380px){#app .logo59{font-size:18px}#app .chip59{padding:6px 10px;font-size:14px}.door59 .pics59 img:nth-child(3){display:none}#app .subs59 button{padding:6px 7px;font-size:15px}}
@media(min-width:760px) and (max-width:959px){#app .head59 nav button{padding:6px 12px;gap:7px;font-size:17px;white-space:nowrap}.head59 .tools59{flex:none}#app .head59 .mute60{font-size:0;gap:0;width:44px;padding:0;justify-content:center}}
@media(max-width:345px){.head59 .tools59{gap:3px}#app .head59 .chip59{padding:6px 7px;font-size:13px}#app .head59 .mute60,#app .head59 .gear59{width:36px;min-width:36px}}
#app .seekbar59{display:flex;align-items:center;gap:11px;width:100%;min-height:54px;padding:8px 20px;border:1px solid #cfd9e0;border-radius:18px;background:#fff;color:#43506a;font-size:17px;font-weight:500;box-shadow:none;text-align:left}@media(max-width:959px){#app .wide59{display:none}}@media(max-width:379px){#app .head59 .seek59{display:none}}
@media(max-width:430px){.head59>div{gap:8px;padding-left:13px;padding-right:9px}.head59 .tools59{gap:4px;flex:none}#app .head59 .chip59{padding:6px 9px;gap:3px;font-size:14px}#app .head59 .gear59{width:40px}}@media(max-width:375px){#app .head59 .logo59{font-size:17px}#app .head59 .chip59{padding:6px 7px}#app .head59 .gear59{width:36px;min-width:36px}#app .head59 .mute60{width:38px;min-width:38px}}
@media(max-width:345px){#app .head59 .logo59{font-size:15px}#app .head59 .chip59{padding:6px 5px}}
</style>`)
return {home,lang,exams,wrongs,header,level,side,front,act,grade,ageOf,planner,plan,chosen}
}
