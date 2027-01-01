/* 문법 지도와 짧은 글 읽기 · 버튼 동작은 이름이 65로 끝난다. 자료는 gram65-data.js
   기록: S.more65 = {g:{en:{번호:맞힌 수}},r:{…}} */
window.more65=({btn,icon,esc,shuffle,S,save,render,go,sheet,openSheet,closeSheet,syllabus,course,speak,stop,ready,open47,log,mark})=>{
const G=window.GRAM65||{en:[],ja:[]},R=window.READ65||{en:[],ja:[]},LV=['왕초보','입문','기초','초급','중급','심화']
let tab='g',Q=null,hide=true
/* 일본어 한자 위에 읽는 법을 단다 */
const KY=window.KANA65||[],KR=new RegExp(KY.map(([k])=>'('+k+')').join('|')||'$^','g')
/* 새 자료는 한자 뒤에 {읽는 법}을 직접 단다. 그런 글은 표시대로만 바꾼다 */
const bare=x=>String(x).replace(/\{[^}]*\}/g,''),RB=/([一-龯々]+)\{([^}]*)\}/g
const rb=x=>/\{/.test(x)?String(x).replace(RB,(_,k,y)=>'<ruby>'+k+'<rt>'+y+'</rt></ruby>'):l()==='ja'?String(x).split(/(<[^>]*>)/).map(y=>y[0]==='<'?y:y.replace(KR,(m,...a)=>'<ruby>'+m+'<rt>'+KY[a.findIndex(z=>z!==undefined)][1]+'</rt></ruby>')).join(''):x
const l=()=>S().lang==='ja'?'ja':'en',db=k=>{const m=S().more65??={g:{},r:{}};return (m[k]??={})[l()]??={}}
const items=k=>(k==='g'?G:R)[l()],all=k=>items(k).length,done=k=>Object.values(db(k)).filter(n=>n===3).length
function view(){
 const list=items(tab),b=db(tab)
 return '<div class="v65"><header><h1>문법과 읽기</h1><p>'+(tab==='g'?'순서대로 하나씩 익히면 회화에 나오는 문장의 짜임이 보여요.':'메모, 안내문, 편지, 짧은 이야기를 읽고 뜻을 확인해요.')+'</p></header>'
 +'<div class="tabs65" role="tablist">'+[['g','문법 지도'],['r','짧은 글 읽기']].map(([k,n])=>'<button type="button" role="tab" aria-selected="'+(tab===k)+'" data-a="tab65:'+k+'">'+n+' <small>'+done(k)+' / '+all(k)+'</small></button>').join('')+'</div>'
 +[0,1,2,3,4,5].map(v=>{const x=list.map((y,i)=>[y,i]).filter(([y])=>y.lv===v);return x.length?'<section><h2>'+LV[v]+'</h2><div class="grid65">'+x.map(([y,i])=>btn((tab==='r'?window.pic61?.pic(y.s,'im65')||'':'<i>'+(i+1)+'</i>')+'<span><b'+(tab==='r'?' lang="'+l()+'"':'')+'>'+(tab==='r'?rb(esc(y.t)):esc(y.n))+'</b><small>'+(tab==='r'?y.k:bare(y.e[0][0]))+'</small></span>'+(b[i]!=null?'<em class="'+(b[i]===3?'full65':'')+'">'+(b[i]===3?'✓':b[i]+' / 3')+'</em>':''),(tab==='g'?'gram65:':'read65:')+i,'card65 '+(tab==='r'?'pic65':''))).join('')+'</div></section>':''}).join('')+'</div>'
}
const say=x=>btn(icon('sound',19),'say65:'+encodeURIComponent(bare(x)),'ear65',bare(x)+' 듣기')
/* 이 문법이 나오는 회화 과를 찾아 준다 */
function related(re){const x=new RegExp(re,l()==='en'?'i':''),j=l()==='ja'?2:1,ids=course();return ids.filter(i=>syllabus[i]?.rows.some(r=>x.test(r[j]))).slice(0,3)}
function lesson(i){
 const g=items('g')[i],w=l();Q={k:'g',i,step:0}
 openSheet('<div class="s65"><small>문법 '+(i+1)+' · '+LV[g.lv]+'</small><h2>'+g.n+'</h2><div class="two65"><section><p class="x65">'+rb(g.x)+'</p><ul>'+g.e.map(([a,b])=>'<li>'+say(a)+'<div><strong lang="'+w+'">'+rb(esc(a))+'</strong><span>'+b+'</span></div></li>').join('')+'</ul></section>'
 +'<section><div class="miss65"><b>자주 틀려요</b><p lang="'+w+'"><s>'+rb(esc(g.w[0]))+'</s></p><p lang="'+w+'"><strong>'+rb(esc(g.w[1]))+'</strong></p><span>'+g.w[2]+'</span></div>'+(related(g.r).length?'<h3>이 문법이 나오는 회화</h3><div class="rel65">'+related(g.r).map(n=>btn(esc(syllabus[n].name),'talk65:'+n)).join('')+'</div>':'')+'</section></div><footer>'+btn('문제 3개 풀기','quiz65','go65')+'</footer></div>')
}
function passage(i){
 const r=items('r')[i],w=l();Q={k:'r',i,step:0}
 openSheet('<div class="s65"><small>'+r.k+' · '+LV[r.lv]+'</small><h2 lang="'+w+'">'+rb(esc(r.t))+'</h2><div class="two65 read65"><section class="text65 '+(hide?'hide65':'')+'" lang="'+w+'">'+r.p.map(([a,b])=>'<p>'+say(a)+'<span><strong>'+rb(esc(a))+'</strong><small lang="ko">'+b+'</small></span></p>').join('')+'</section><section>'+(window.pic61?.pic(r.s,'big65')||'')+'<div class="act65">'+btn(icon('sound',18)+' 전체 듣기','all65')+btn(hide?'뜻 보기':'뜻 가리기','mean65')+'</div><p class="tip65">먼저 뜻을 가린 채 끝까지 읽어 보세요. 모르는 낱말이 있어도 멈추지 않는 것이 좋아요.</p></section></div><footer>'+btn('문제 3개 풀기','quiz65','go65')+'</footer></div>')
}
function quiz(){
 const x=items(Q.k)[Q.i],w=l()
 if(Q.n==null){Q.n=0;Q.hit=0;Q.pick=null;Q.o=x.q.map(q=>shuffle([1,2,3]))}
 if(Q.n>=3){
  const b=db(Q.k);b[Q.i]=Math.max(b[Q.i]||0,Q.hit);log(Q.hit);if(Q.hit>=2)mark((Q.k==='g'?'문법 · ':'읽기 · ')+(x.n||bare(x.t)));save()
  const next=items(Q.k)[Q.i+1]
  return openSheet('<div class="s65 end65"><h2>3문제 중 '+Q.hit+'문제를 맞혔어요</h2><p>'+(Q.hit===3?'완벽해요. 다음으로 넘어가도 좋아요.':'설명을 다시 보고 한 번 더 풀어 보세요.')+'</p><footer>'+btn('다시 보기',(Q.k==='g'?'gram65:':'read65:')+Q.i)+(next?btn('다음 · '+esc(next.n||bare(next.t)),(Q.k==='g'?'gram65:':'read65:')+(Q.i+1),'go65'):btn('목록으로','close65','go65'))+'</footer></div>')
 }
 const q=x.q[Q.n],p=Q.pick!=null,full=q[0].replace('___',q[1])
 openSheet('<div class="s65"><div class="bar65"><small>'+esc(x.n||bare(x.t))+'</small><b>'+(Q.n+1)+' / 3</b></div><div class="two65"><section class="ask65">'+(Q.k==='g'?'<small>빈칸에 알맞은 말을 고르세요</small><strong lang="'+w+'">'+rb(esc(q[0]).replace('___',p?'<u>'+esc(q[1])+'</u>':'<u class="gap65">&nbsp;</u>'))+'</strong>'+(p?btn(icon('sound',18)+' 문장 듣기','say65:'+encodeURIComponent(bare(full))):''):'<small>글을 읽고 답하세요</small><strong>'+q[0]+'</strong><details><summary>글 다시 보기</summary><p lang="'+w+'">'+x.p.map(a=>rb(esc(a[0]))).join(w==='ja'?'':' ')+'</p></details>')+'</section><section class="opt65">'+Q.o[Q.n].map(n=>btn('<span'+(Q.k==='g'?' lang="'+w+'"':'')+'>'+(Q.k==='g'?rb(esc(q[n])):esc(q[n]))+'</span>','pick65:'+n,p?(n===1?'yes65':n===Q.pick?'no65':''):'')).join('')+(p?'<p class="res65" role="status">'+(Q.pick===1?'맞았어요!':'정답은 ‘'+(Q.k==='g'?rb(esc(q[1])):esc(q[1]))+'’예요.')+'</p>':'')+'</section></div><footer>'+(p?btn(Q.n===2?'결과 보기':'다음 문제','next65','go65'):'')+'</footer></div>')
}
let run=0
function readAll(){const r=items('r')[Q.i],id=++run;stop();const ps=[...sheet.querySelectorAll('.text65 p')];const step=n=>{if(id!==run||n>=r.p.length||!sheet.open)return ps.forEach(e=>e.classList.remove('now65'));ps.forEach((e,i)=>e.classList.toggle('now65',i===n));ps[n]?.scrollIntoView({block:'nearest',behavior:'smooth'});speak(bare(r.p[n][0]),ok=>ok===false?ps.forEach(e=>e.classList.remove('now65')):setTimeout(()=>step(n+1),350))};step(0)}
function act(a,v){
 if(a==='open65'){tab=v==='r'?'r':'g';return go('more65')}
 if(a==='tab65'){tab=v;return render()}
 if(a==='say65'){run++;return speak(decodeURIComponent(v))}
 if(a==='gram65'){run++;stop();return lesson(+v)}
 if(a==='read65'){run++;stop();hide=true;return passage(+v)}
 if(a==='talk65'){stop();return open47(+v)}
 if(a==='close65'){closeSheet();return render()}
 if(!Q)return
 if(a==='all65')return readAll()
 if(a==='mean65'){hide=!hide;const t=sheet.querySelector('.text65');t?.classList.toggle('hide65',hide);const b=sheet.querySelector('[data-a=mean65]');if(b)b.textContent=hide?'뜻 보기':'뜻 가리기';return}
 if(a==='quiz65'){run++;stop();Q.n=null;return quiz()}
 if(a==='pick65'){if(Q.pick!=null)return;Q.pick=+v;if(Q.pick===1)Q.hit++;return quiz()}
 if(a==='next65'){Q.n++;Q.pick=null;return quiz()}
}
document.head.insertAdjacentHTML('beforeend',`<style>
/* 일본어는 말마디에서 줄을 바꾸고, 마지막 줄에 한두 글자만 남지 않게 한다 */
.s65 [lang=ja],.s65 [lang=ja] strong,.v65 b[lang=ja]{word-break:normal;word-break:auto-phrase;line-break:strict;overflow-wrap:anywhere}.s65 :is(strong,h2,.miss65 p){text-wrap:balance}
.s65 .gap65{display:inline-block;min-width:2.1em;text-decoration:none;border-bottom:4px solid var(--a24,#176b63);line-height:1}
.v65{display:grid;gap:18px;color:#16223a}.v65>header{background:none;border:0;padding:0;height:auto;position:static;box-shadow:none}.v65 h1{margin:0 0 4px!important;font-size:clamp(26px,3vw,36px)!important}.v65 p{margin:0;font-size:17px;line-height:1.6;color:#43506a}#app .v65 h2{font-size:20px;margin:6px 0 10px}
.v65 rt,.s65 rt{font-size:.52em;font-weight:500;color:#43506a}.tabs65{display:flex;gap:6px;background:#fff;border-radius:18px;padding:6px;width:max-content;max-width:100%;box-sizing:border-box}#app .tabs65 button{border:0;background:none;box-shadow:none;border-radius:13px;padding:9px 20px;font-size:17px;font-weight:600;color:#40505e}#app .tabs65 [aria-selected=true]{background:var(--a24,#176b63);color:#fff}.tabs65 small{font-size:14px;font-weight:500;opacity:.9;display:inline!important;color:inherit!important}
.grid65{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(290px,34%),1fr));gap:11px}#app .card65{display:flex;align-items:center;gap:13px;text-align:left;background:#fff;border:1px solid #dfe6ea;border-radius:17px;padding:13px 16px;box-shadow:none;min-height:76px;height:auto;color:#16223a}#app .card65>i{flex:none;width:38px;height:38px;border-radius:12px;background:var(--t24,#dcefeb);color:var(--a24,#176b63);font-style:normal;font-weight:700;display:grid;place-items:center;font-size:16px}#app .card65 span{flex:1;min-width:0;display:grid;gap:2px}#app .card65 b{font-size:17.5px;line-height:1.35;word-break:keep-all}#app .card65 small{font-size:14.5px;color:#4b586b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#app .card65 em{font-style:normal;flex:none;font-size:14px;font-weight:600;color:#4b586b}#app .card65 .full65{width:28px;height:28px;border-radius:50%;background:#2f8757;color:#fff;display:grid;place-items:center}
#app .pic65{padding:0 16px 0 0;overflow:hidden}#app .im65{width:118px;height:auto;aspect-ratio:1.45/1;object-fit:cover;flex:none;border-radius:0}
#sheet:has(.s65){width:min(1080px,96vw);max-height:94dvh}.s65{text-align:left;color:#16223a}.s65>small,.bar65 small{font-size:15px;color:#4b586b}.s65 h2{padding-right:58px;margin:2px 0 14px!important;font-size:clamp(23px,2.6vw,31px)}.s65 h3{font-size:17px;margin:16px 0 8px}.two65{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start}.two65>section{min-width:0}.s65 p{margin:0;font-size:17px;line-height:1.65;color:#27344a;word-break:keep-all}.x65{background:#f1f6f8;border-radius:16px;padding:14px 17px}
.s65 ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}.s65 li{display:flex;gap:12px;align-items:center;border:1px solid #dfe6ea;border-radius:15px;padding:9px 13px}.s65 li div{display:grid}.s65 li strong{font-size:20px;line-height:1.4}.s65 li span{font-size:16px;color:#43506a}#sheet .ear65{flex:none;width:44px;height:44px;border-radius:50%;border:0;padding:0;background:var(--t24,#dcefeb);color:var(--a24,#176b63);display:grid;place-items:center;box-shadow:none}
.miss65{background:#fff5ec;border-radius:16px;padding:14px 17px;display:grid;gap:3px}.miss65 b{font-size:15px;color:#8d4a12}.miss65 s{color:#a5382a}.miss65 p{font-size:19px}.miss65 span{font-size:16px;color:#5a4634;line-height:1.55}.rel65{display:flex;flex-wrap:wrap;gap:8px}#sheet .rel65 button,#sheet .act65 button,#sheet .ask65 button{border:0;border-radius:13px;background:#eaf0f3;color:#1d3a4a;font-size:16px;font-weight:600;padding:8px 16px;box-shadow:none;display:inline-flex;align-items:center;gap:6px}
.text65{display:grid;gap:5px}.text65 p{display:flex;gap:11px;align-items:flex-start;border-radius:14px;padding:7px 10px}.text65 p>span{display:grid;padding-top:7px}.text65 strong{font-size:20px;font-weight:500;line-height:1.55}.text65:not([lang=ja]) strong{word-break:normal;overflow-wrap:break-word}.text65 small{font-size:16px;color:#43506a;line-height:1.5}.hide65 small{display:none}.text65 .now65{background:#fff1b8}.big65{width:100%;height:auto;border-radius:18px;aspect-ratio:2/1;object-fit:cover}.act65{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.tip65{font-size:16px!important}
.bar65{display:flex;justify-content:space-between;padding-right:56px;margin-bottom:12px}.bar65 b{font-size:17px}.ask65{background:#f1f6f8;border-radius:18px;padding:22px;display:grid;gap:12px;align-content:center;justify-items:start}.ask65 small{font-size:16px;color:#43506a}.ask65 strong{font-size:clamp(21px,2.4vw,28px);line-height:1.5}.ask65 strong:not([lang=ja]){word-break:keep-all}.ask65 u{text-decoration:none;border-bottom:3px solid var(--a24,#176b63);padding:0 5px;color:var(--a24,#176b63)}.ask65 summary{min-height:44px;font-size:16px;cursor:pointer;padding-top:10px;box-sizing:border-box}
.opt65{display:grid;gap:10px}#sheet .opt65 button{min-height:60px;border:2px solid #c6d3db;border-radius:16px;background:#fff;color:#16223a;font-size:19px;font-weight:600;padding:10px 18px;text-align:left;box-shadow:none;white-space:normal;word-break:keep-all}#sheet .opt65 .yes65{background:#dff3e6;border-color:#2f8757}#sheet .opt65 .no65{background:#fdecea;border-color:#c4564b}.res65{font-weight:600}
.s65 footer{display:flex;justify-content:flex-end;gap:10px;margin-top:18px}#sheet .s65 footer button{border:0;border-radius:15px;min-height:54px;padding:10px 24px;font-size:17.5px;font-weight:600;background:#eaf0f3;color:#1d3a4a;box-shadow:none;white-space:normal}#sheet .s65 footer .go65{background:var(--a24,#176b63);color:#fff}
@media(max-width:759px){.two65{grid-template-columns:1fr;gap:14px}.read65>section:last-child{order:-1}.grid65{grid-template-columns:1fr}.s65 footer>*{flex:1}#app .tabs65{width:100%}#app .tabs65 button{flex:1;padding:9px 6px;font-size:16px}.ask65{padding:17px}}
</style>`)
return {view,act}
}
