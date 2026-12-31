/* 홈 화면, 학년 고르기, 시간표 · 버튼 동작은 이름이 52로 끝난다 */
window.home52=d=>{
const {btn,icon,openSheet,closeSheet,esc,day,save,render,go,toast}=d
const names=()=>d.subjects(),short=g=>(g<6?'초':g<9?'중':'고')+(g<6?g+1:g<9?g-5:g-8)
const ageOf=g=>g<6?1:g<9?2:3,student=()=>{const a=d.S().age;return a>0&&a<4}
/* 학습자 학년. 학생 모드에서만 쓰고, 처음에는 학원에서 보던 학년을 따른다 */
const grade=()=>{const S=d.S();if(!student())return null;if(!Number.isInteger(S.grade52)||ageOf(S.grade52)!==S.age){const g=d.reg().g;S.grade52=ageOf(g)===S.age?g:[0,0,6,9][S.age]}return S.grade52}
const label=()=>{const S=d.S(),g=grade();return g==null?d.ages[S.age]:short(g)}
function picker(first){
 const S=d.S(),g=grade(),pick=(t,v,on,sub='')=>btn(t+(sub?'<small>'+sub+'</small>':''),'me52:'+v,on?'on52':'')
 openSheet('<div class="who52"><h2>'+(first?esc(S.learner)+' 학습자는 몇 학년인가요?':'누가 공부하나요?')+'</h2><p>고른 학년에 맞춰 홈, 학원, 회화의 그림과 내용이 함께 바뀌어요.</p><h3>학교 들어가기 전</h3><div>'+pick('유아','a0',S.age===0,'그림과 소리 놀이')+'</div>'+[['초등학교',0,6],['중학교',6,3],['고등학교',9,3]].map(([n,b,c])=>'<h3>'+n+'</h3><div>'+Array.from({length:c},(_,i)=>pick((i+1)+'학년','g'+(b+i),g===b+i)).join('')+'</div>').join('')+'<h3>어른</h3><div>'+pick('대학생','a4',S.age===4,'캠퍼스와 면접')+pick('일반','a5',S.age===5,'생활과 업무')+'</div><small>회화 진도는 유아, 초등, 중등, 고등, 대학생, 일반으로 나누어 보관해요. 학원 기록은 학년마다 남아요.</small></div>')
}
/* ---------- 시간표 ---------- */
const week='일월화수목금토',list=()=>[...names().map((n,i)=>[String(i),n]).filter(x=>d.open(+x[0])),['talk',d.lang()+' 회화'],['read','복습']]
const plan=()=>{const S=d.S();return S.plan52&&Object.values(S.plan52).some(x=>x?.length)?S.plan52:null}
function planner(){
 const p=d.S().plan52||{}
 openSheet('<div class="plan52"><h2>요일별 시간표</h2><p>공부할 과목을 요일마다 눌러 고르세요. 홈에 그날 할 공부가 자동으로 나와요.</p><div class="grid52" role="group" aria-label="요일별 과목"><span></span>'+[1,2,3,4,5,6,0].map(w=>'<b>'+week[w]+'</b>').join('')+list().map(([k,n])=>'<strong>'+n+'</strong>'+[1,2,3,4,5,6,0].map(w=>btn(p[w]?.includes(k)?icon('check',16):'','slot52:'+w+'-'+k,p[w]?.includes(k)?'on52':'',week[w]+'요일 '+n+(p[w]?.includes(k)?' 선택됨':''))).join('')).join('')+'</div><div class="row52">'+btn('평일 기본 시간표 넣기','base52','soft52')+btn('모두 지우기','wipe52','soft52')+'</div>'+btn('다 정했어요','home','main52')+'</div>')
}
/* ---------- 오늘 할 공부 ---------- */
function today(){
 const S=d.S(),w=new Date().getDay(),p=plan(),g=grade(),r=d.reg()
 let keys=p?p[w]||[]:g!=null?['0','2','talk']:S.age===0?['talk','0']:r.last27||r.kor46?['talk',String(r.s)]:['talk']
 const rows=[]
 for(const k of keys){
  if(k==='read')continue
  if(k==='talk'){const x=d.talk();rows.push({k,name:d.lang()+' 회화',...x,ico:'mic'});continue}
  if(!names()[k]||!d.open(+k))continue
  const x=d.next(g??r.g,+k);rows.push({k,name:names()[k],...x,ico:['book','talk','grid','target','edit','home'][k]||'book'})
 }
 const n=d.review();if(n.total)rows.push({k:'read',name:'복습',title:n.text,act:n.act,done:false,ico:'book'})
 return {rows,rest:!!p&&!(p[w]||[]).length}
}
function card(){
 const {rows,rest}=today(),done=rows.filter(x=>x.done).length,S=d.S(),off=(new Date().getDay()+6)%7
 const dots=Array.from('월화수목금토일',(x,i)=>'<span class="'+(i===off?'now52':'')+'">'+x+'<i>'+(i<=off&&S.log[day(i-off)]?.ms>0?icon('check',13):'')+'</i></span>').join('')
 return '<section class="today52"><div class="head52"><h2>오늘 할 공부</h2>'+(rows.length?'<b>'+done+' / '+rows.length+'</b>':'')+btn(plan()?'시간표':'시간표 만들기','plan52','link52')+'</div>'
 +(rest?'<p>오늘은 시간표에 공부가 없는 날이에요. 하고 싶은 것을 골라 보세요.</p>':'')
 +rows.map(x=>btn('<i class="k52 k52'+x.k+'">'+(x.done?icon('check',20):icon(x.ico,20))+'</i><span><small>'+esc(x.name)+(x.sub?' · '+esc(x.sub):'')+'</small><strong>'+esc(x.title)+'</strong></span><em>'+(x.done?'오늘 함':x.go||'시작')+'</em>',x.act,'job52'+(x.done?' did52':''))).join('')
 +'<div class="days52" aria-label="이번 주 공부한 날">'+dots+'</div></section>'
}
const chips=()=>'<section class="pick52"><h2>과목 고르기</h2><div>'+names().map((n,i)=>!d.open(i)?'':btn('<i class="k52 k52'+i+'">'+icon(['book','talk','grid','target','edit','home'][i]||'book',22)+'</i>'+n,'go52:'+i)).join('')+btn('<i class="k52 k52talk">'+icon('mic',22)+'</i>회화','road')+'</div></section>'
const links=L=>'<div class="links52">'+L.map(([n,a,i])=>btn(icon(i,18)+n,a)).join('')+'</div>'
function home(){
 const S=d.S(),a=S.age,top=d.intro(a),used=!!(d.reg().last27||d.reg().kor46)
 if(a===0)return '<div class="home52 kid52">'+top+d.village()+card()+'<section class="pick52"><h2>놀이</h2><div>'+[['글자 쓰기','glyphs','edit'],['풍선 톡톡','fun10:0','star'],['소리섬','safari','sound'],['놀이 광장','games10','grid'],['스티커북','album9','book'],['내 마을','townPage10','home']].map(([n,k,i])=>btn('<i class="k52 k52'+i+'">'+icon(i,22)+'</i>'+n,k)).join('')+'</div></section></div>'
 if(a===1)return '<div class="home52">'+top+card()+chips()+'<section class="play52"><div class="head52"><h2>쉬는 시간 놀이</h2>'+btn('모두 보기','games10','link52')+'</div>'+d.island()+'</section>'+links([['단어 도감','cards17','book'],['내 마을','townPage10','home'],['미션','tasks10','star'],['글자 놀이','glyphs','edit']])+'</div>'
 return '<div class="home52">'+top+card()+(a<4||used?chips():'')+links([['상황 회화','talk','talk'],['AI 자유 대화','lobby','mic'],['저장한 표현','saved17','book'],...(a>=4&&!used?[['학원 과목','school20','school']]:[])])+'</div>'
}
/* 회화 안에서 코스와 상황 회화를 오간다 */
const tabs=p=>'<div class="tabs52" role="tablist">'+[['road','단계별 코스'],['talk','상황 회화'],['lobby','자유 대화']].map(([k,n])=>'<button type="button" role="tab" data-a="'+k+'" aria-selected="'+(k===p)+'">'+n+'</button>').join('')+'</div>'
function act(a,v){
 const S=d.S()
 if(a==='pick52')return picker()
 if(a==='me52'){
  const g=v[0]==='g'?+v.slice(1):null;S.age=g==null?+v.slice(1):ageOf(g);S.grade52=g
  if(g!=null){const r=d.reg();r.g=g;(r.grade24??={})[S.age]=g;r.age24=S.age}
  closeSheet();d.reset();return go('home')
 }
 if(a==='plan52')return planner()
 if(a==='slot52'){const [w,k]=v.split('-'),p=S.plan52??={},x=p[w]??=[];const i=x.indexOf(k);if(i<0){x.push(k);const o=list().map(y=>y[0]);x.sort((a,b)=>o.indexOf(a)-o.indexOf(b))}else x.splice(i,1);save();return planner()}
 if(a==='base52'){const g=grade();S.plan52=g==null?{1:['talk'],2:['talk'],3:['talk'],4:['talk'],5:['talk']}:g<2?{1:['0','2'],2:['0','talk'],3:['0','2'],4:['0','talk'],5:['2','talk']}:{1:['0','2'],2:['1','3'],3:['0','2'],4:['1',names()[5]?'5':'4'],5:['2','talk'],6:['read']};save();return planner()}
 if(a==='wipe52'){S.plan52={};save();return planner()}
 if(a==='go52'){const r=d.reg(),g=grade();if(g!=null)r.g=g;r.s=+v;return go('school20')}
 if(a==='next52')return d.start(v)
}
document.head.insertAdjacentHTML('beforeend',`<style>
.home52{display:grid;gap:18px;max-width:1080px;margin:0 auto;word-break:keep-all}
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
#app.tabbed52 .academy27 .mast20{justify-content:center}#app.tabbed52 .academy27 .mast20 :is(.back20,.user20){display:none}
.tabs52{display:flex;gap:6px;background:#ffffffb8;border-radius:16px;padding:5px;margin:0 0 16px;max-width:460px}
#app .tabs52 button{flex:1;border:0;background:none;border-radius:12px;min-height:44px;font-size:15px;font-weight:600;color:#40505e;box-shadow:none;padding:6px 4px;white-space:nowrap}#app .tabs52 button[aria-selected=true]{background:var(--a24);color:#fff}
#sheet .who52 h3{margin:16px 0 8px;font-size:16px}#sheet .who52>div{display:flex;flex-wrap:wrap;gap:8px}#sheet .who52 button{flex:1 1 90px;min-height:52px;border:1px solid #d6dee6;background:#fff;color:#23313d;border-radius:14px;font-size:16px;font-weight:600;padding:8px}#sheet .who52 button small{display:block;font-weight:400;font-size:13px;color:#4d5c6b}#sheet .who52 button.on52,#sheet .plan52 button.on52{background:var(--a24);color:#fff;border-color:transparent}#sheet .who52 button.on52 small{color:#fff}#sheet .who52>small{display:block;margin-top:16px;color:#4d5c6b}
#sheet:has(.plan52),#sheet:has(.who52){max-width:620px;width:min(620px,94vw)}
.grid52{display:grid;grid-template-columns:minmax(70px,1.6fr) repeat(7,minmax(0,1fr));gap:6px;align-items:center;margin:14px 0}.grid52 b{text-align:center;font-size:14px}.grid52 strong{font-size:15px;font-weight:600}
#sheet .grid52 button{min-height:42px;padding:0;border:1px solid #d6dee6;background:#fff;border-radius:11px;display:grid;place-items:center;color:#fff}
.row52{display:flex;gap:8px;flex-wrap:wrap}#sheet .soft52{flex:1;min-height:46px;border-radius:13px;border:0;background:#eaf0f4;color:#28414f;font-size:15px}#sheet .main52{width:100%;min-height:54px;border-radius:15px;border:0;background:var(--a24);color:#fff;font-size:17px;font-weight:600;margin-top:12px}
@media(min-width:900px){.home52{grid-template-columns:1.35fr 1fr;align-items:start}.home52>.hello24,.home52>.links52{grid-column:1/-1}.home52>.play52{grid-column:1}.home52>.play52+.links52{grid-column:2;align-self:start;margin-top:44px}.home52>.pick52>div{grid-template-columns:repeat(3,1fr)}.home52.kid52>.paint12{grid-row:span 2}}
@media(max-width:420px){.today52{padding:16px 13px}#app .job52{padding:12px 11px;gap:11px}#app .job52 em{padding:9px 11px}}
</style>`)
return {home,tabs,act,picker,label,grade,ageOf,planner,plan}
}
