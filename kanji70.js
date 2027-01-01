/* 일본어 한자 240자(첫걸음 120, 다음 단계 120): 획순 보기, 따라 쓰기, 읽기와 낱말, 확인 문제. 버튼 동작은 이름이 70으로 끝난다
   기록: S.kanji70 = {w:{한자:끝까지 쓴 횟수}, q:{묶음 번호:맞힌 수}} */
window.kanji70=({btn,icon,esc,shuffle,S,save,render,go,sheet,openSheet,closeSheet,speak,stop,log,mark})=>{
const D=window.KANJI70||{groups:[],list:'',ink:{}},L=D.list.split('\n').filter(Boolean).map(x=>{const [c,m,on,kun,w]=x.split('|');return {c,m,on,kun,w:w.split(';').map(y=>y.split(':'))}}),N=10,NS='http://www.w3.org/2000/svg'
const db=()=>{const k=S().kanji70??={};k.w??={};k.q??={};return k},did=c=>db().w[c]>0,learned=()=>L.filter(x=>did(x.c)).length
let part=-1,I=-1,at=0,miss=0,blind=false,timer=0,Q=null,pen=null
const ear=(t,label)=>btn(icon('sound',19),'say70:'+encodeURIComponent(t),'ear70',label+' 듣기')
function view(){
 const n=learned(),P=Math.ceil(D.groups.length/12);if(part<0||part>=P)part=P>1&&L.slice(0,120).every(x=>did(x.c))?1:0
 return '<div class="v70"><header><h1>일본어 한자</h1><p>자주 쓰는 한자 '+L.length+'자예요. 쓰는 순서를 보고 따라 쓴 다음, 읽는 법과 낱말을 익혀요.</p></header><div class="sum70"><b>'+n+' / '+L.length+'자</b><progress max="'+L.length+'" value="'+n+'"></progress>'+btn(n===L.length?'처음부터 다시 보기':'이어서 배우기','next70:go','go70')+'</div>'
 +(P>1?'<div class="part70" role="tablist" aria-label="한자 단계">'+['첫걸음','다음 단계'].slice(0,P).map((t,i)=>{const l=L.slice(i*120,i*120+120);return '<button type="button" role="tab" aria-selected="'+(i===part)+'" data-a="part70:'+i+'"><b>'+t+'</b><small>'+l.filter(x=>did(x.c)).length+' / '+l.length+'</small></button>'}).join('')+'</div>':'')
 +D.groups.map(([t,s],g)=>{if(Math.floor(g/12)!==part)return '';const l=L.slice(g*N,g*N+N),b=db().q[g];return '<section><div class="line"><h2>'+(g+1)+'. '+t+' <small>'+s+'</small></h2>'+btn('확인 문제'+(b!=null?' · 최고 '+b+' / 10':''),'quiz70:'+g,'ask70')+'</div><div class="grid70">'+l.map((x,i)=>btn('<b lang="ja">'+x.c+'</b><small>'+x.m+'</small>','open70:'+(g*N+i),did(x.c)?'did70':'')).join('')+'</div></section>'}).join('')
 +'<p class="src70">획 모양과 순서: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener noreferrer">KanjiVG</a>, Ulrich Apel, CC BY-SA 3.0</p></div>'
}
/* ---------- 한 글자 배우기 ---------- */
const ink=()=>(D.ink[L[I].c]||'').split('|')
function lesson(i){
 clearTimeout(timer);part=Math.floor(i/120);I=i;at=0;miss=0;blind=false;Q=null
 const x=L[i],kun=x.kun.replaceAll('、',', '),on=x.on.replaceAll('、',', ')
 openSheet('<div class="s70"><small>'+(Math.floor(i/N)+1)+'. '+D.groups[Math.floor(i/N)][0]+' · '+(i%N+1)+' / '+N+'</small><div class="two70"><section><div class="pad70"><svg viewBox="0 0 109 109" aria-label="'+x.c+' 따라 쓰기"><path class="cross70" d="M54.5 3V106M3 54.5H106"/><g class="ghost70"></g><g class="done70"></g><g class="live70"></g></svg></div><p class="tell70" role="status"></p><div class="act70">'+btn(icon('play',15)+' 획순 보기','play70')+btn('다시 쓰기','redo70')+btn('안 보고 쓰기','blind70')+'</div></section>'
 +'<section><h2>'+x.m+'</h2><dl>'+(x.kun?'<dt>뜻으로 읽기</dt><dd lang="ja">'+kun+'</dd>':'')+(x.on?'<dt>음으로 읽기</dt><dd lang="ja">'+on+'</dd>':'')+'</dl><h3>이 한자가 들어간 말</h3><ul>'+x.w.map(([a,k,m])=>'<li>'+ear(a,a)+'<div><strong lang="ja">'+a+'</strong><span><b lang="ja">'+k+'</b> '+m+'</span></div></li>').join('')+'</ul></section></div><footer>'+(i%N?btn('이전','open70:'+(i-1)):'')+(i%N<N-1&&i+1<L.length?btn('다음 한자','open70:'+(i+1),'go70'):btn('확인 문제 풀기','quiz70:'+Math.floor(i/N),'go70'))+'</footer></div>')
 paint();play()
}
const g=c=>sheet.querySelector('.'+c),tell=t=>{const e=g('tell70');if(e)e.textContent=t}
const path=(d,c='')=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',d);if(c)e.setAttribute('class',c);return e}
function paint(){
 const p=ink();if(!g('ghost70'))return
 g('ghost70').replaceChildren(...(blind?[]:p.map((d,i)=>path(d,i===at?'turn70':''))));g('done70').replaceChildren(...p.slice(0,at).map(d=>path(d)));g('live70').replaceChildren()
 tell(at>=p.length?'':(blind?'기억나는 대로 써 보세요. ':'')+(at+1)+'번째 획 · 모두 '+p.length+'획')
}
/* 한 획씩 그려 보인다 */
function play(){
 clearTimeout(timer);const p=ink(),me=I,b=g('live70');if(!b)return
 at=0;blind=false;paint();let n=0
 const step=()=>{
  if(me!==I||!sheet.open||!b.isConnected)return
  if(n>=p.length){timer=setTimeout(()=>{if(me===I&&b.isConnected){paint()}},700);return}
  const e=path(p[n],'draw70');b.append(e);const t=e.getTotalLength(),still=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  e.style.strokeDasharray=t;tell((n+1)+'번째 획');const ms=still?0:260+t*7
  if(!still)e.animate?.([{strokeDashoffset:t},{strokeDashoffset:0}],{duration:ms,easing:'ease-in-out',fill:'both'})
  n++;timer=setTimeout(step,ms+170)
 };step()
}
/* 쓴 획이 순서, 방향, 자리에 맞는지 본다 */
const spread=(f,n=9)=>Array.from({length:n},(_,i)=>f(i/(n-1)))
function along(pts){const d=[0];for(let i=1;i<pts.length;i++)d.push(d[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const t=d.at(-1);return r=>{const w=r*t;let i=1;while(i<d.length-1&&d[i]<w)i++;const s=d[i]-d[i-1]||1,k=(w-d[i-1])/s;return [pts[i-1][0]+(pts[i][0]-pts[i-1][0])*k,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*k]}}
function fits(pts,d){
 const e=path(d),t=e.getTotalLength();if(pts.length<2)pts=[pts[0],[pts[0][0]+.1,pts[0][1]]]
 const a=spread(along(pts)),b=spread(r=>{const q=e.getPointAtLength(r*t);return [q.x,q.y]}),gap=(x,y)=>x.reduce((s,q,i)=>s+Math.hypot(q[0]-y[i][0],q[1]-y[i][1]),0)/x.length
 const near=gap(a,b),back=gap(a,[...b].reverse()),len=Math.hypot(a[8][0]-a[0][0],a[8][1]-a[0][1])
 if(near<17&&(near<=back||t<14)&&(t<22||len>t*.25))return 'ok'
 return back<17&&back<near?'back':'no'
}
const spot=(s,e)=>{const r=s.getBoundingClientRect();return [(e.clientX-r.left)*109/r.width,(e.clientY-r.top)*109/r.height]}
sheet.addEventListener('pointerdown',e=>{
 const s=e.target.closest?.('.pad70 svg');if(!s||!e.isPrimary||I<0)return
 e.preventDefault();clearTimeout(timer);if(at>=ink().length)return
 paint();try{s.setPointerCapture(e.pointerId)}catch{}
 const p=spot(s,e),l=path('M'+p.map(x=>x.toFixed(1)).join(' '),'pen70');g('live70').replaceChildren(l);pen={id:e.pointerId,s,l,p:[p]}
})
sheet.addEventListener('pointermove',e=>{if(!pen||e.pointerId!==pen.id)return;const p=spot(pen.s,e),q=pen.p.at(-1);if(Math.hypot(p[0]-q[0],p[1]-q[1])<1)return;pen.p.push(p);pen.l.setAttribute('d',pen.l.getAttribute('d')+'L'+p.map(x=>x.toFixed(1)).join(' '))})
for(const t of ['pointerup','pointercancel'])sheet.addEventListener(t,e=>{
 if(!pen||e.pointerId!==pen.id)return
 const {p}=pen,all=ink();pen=null;if(t==='pointercancel')return paint()
 const r=fits(p,all[at])
 if(r==='ok'){
  at++;miss=0;paint()
  if(at===all.length){const w=db().w,c=L[I].c,first=!w[c];w[c]=Math.min((w[c]||0)+1,99);log(1);if(first&&learned()%5===0)mark('한자 '+learned()+'자');save();tell(blind?'안 보고 다 썼어요!':'다 썼어요! 이번에는 안 보고 써 볼까요?');g('pad70').classList.add('fin70')}
  return
 }
 miss++;paint();tell(r==='back'?'방향이 반대예요. 진한 획의 처음부터 그어 보세요.':miss>1||blind?'이 획이에요. 자리를 보고 다시 그어 보세요.':'진한 획을 따라 그어 보세요.')
 const h=path(all[at],'hint70');g('live70').replaceChildren(h);timer=setTimeout(()=>{if(h.isConnected)h.remove()},1300)
})
/* ---------- 확인 문제 ---------- */
function start(gr){
 const l=L.slice(gr*N,gr*N+N)
 I=-1;Q={g:gr,i:0,hit:0,pick:null,l:shuffle(l.slice()).map((x,i)=>{
  const k=i%3,w=x.w[Math.floor(Math.random()*x.w.length)]
  if(k===0){const o=shuffle([x.c,...shuffle(l.filter(y=>y!==x).map(y=>y.c)).slice(0,3)]);return {k,x,q:x.m,ok:x.c,o}}
  if(k===1){const same=shuffle(L.flatMap(y=>y.w.map(z=>z[1])).filter(z=>z!==w[1])).sort((a,b)=>Math.abs(a.length-w[1].length)-Math.abs(b.length-w[1].length));return {k,x,q:w[0],sub:w[2],ok:w[1],o:shuffle([w[1],...[...new Set(same)].slice(0,3)])}}
  return {k,x,q:w[0],ok:w[2],sub:w[1],o:shuffle([w[2],...[...new Set(shuffle(L.flatMap(y=>y.w.map(z=>z[2])).filter(z=>z!==w[2])))].slice(0,3)])}})};ask()
}
function ask(){
 const q=Q.l[Q.i]
 if(!q){const b=db().q;b[Q.g]=Math.max(b[Q.g]||0,Q.hit);log(Q.hit);if(Q.hit>=7)mark('한자 확인 · '+D.groups[Q.g][0]);save();return openSheet('<div class="s70 end70"><h2>10문제 중 '+Q.hit+'문제를 맞혔어요</h2><p>'+(Q.hit===10?'이 묶음은 완벽해요.':'틀린 한자는 한 번 더 써 보면 오래 남아요.')+'</p>'+(Q.bad?.length?'<div class="grid70">'+Q.bad.map(x=>btn('<b lang="ja">'+x.c+'</b><small>'+x.m+'</small>','open70:'+L.indexOf(x))).join('')+'</div>':'')+'<footer>'+btn('다시 풀기','quiz70:'+Q.g)+btn('목록으로','close70','go70')+'</footer></div>')}
 const p=Q.pick!=null
 openSheet('<div class="s70"><div class="bar70"><small>'+D.groups[Q.g][0]+'</small><b>'+(Q.i+1)+' / '+Q.l.length+'</b></div><div class="two70"><section class="q70"><small>'+['뜻에 맞는 한자를 고르세요','어떻게 읽을까요?','무슨 뜻일까요?'][q.k]+'</small><strong lang="'+(q.k?'ja':'ko')+'" class="'+(q.k?'big70':'')+'">'+esc(q.q)+'</strong>'+(p&&q.k?'<p><b lang="ja">'+(q.k===1?q.ok:q.sub)+'</b> · '+(q.k===1?q.sub:q.ok)+'</p>'+btn(icon('sound',18)+' 듣기','say70:'+encodeURIComponent(q.q)):'')+'</section><section class="o70 '+(q.k===0?'four70':'')+'">'+q.o.map((o,n)=>btn('<span lang="'+(q.k===2?'ko':'ja')+'">'+esc(o)+'</span>','pick70:'+n,p?(o===q.ok?'yes70':n===Q.pick?'no70':''):'')).join('')+(p?'<p role="status">'+(q.o[Q.pick]===q.ok?'맞았어요!':'정답은 ‘'+esc(q.ok)+'’입니다.')+'</p>':'')+'</section></div><footer>'+(p?btn(Q.i+1===Q.l.length?'결과 보기':'다음 문제','step70','go70'):'')+'</footer></div>')
}
sheet.addEventListener('close',()=>{if(sheet.open||I<0&&!Q)return;I=-1;Q=null;clearTimeout(timer);render()})
function act(a,v){
 if(a==='kanji70')return go('kanji70')
 if(a==='part70'){part=+v||0;return render()}
 if(a==='open70'){stop();return lesson(Math.max(0,Math.min(L.length-1,+v||0)))}
 if(a==='next70'){stop();const i=L.findIndex(x=>!did(x.c));return lesson(i<0?0:i)}
 if(a==='say70')return speak(decodeURIComponent(v))
 if(a==='quiz70'){stop();clearTimeout(timer);return start(Math.max(0,Math.min(D.groups.length-1,+v||0)))}
 if(a==='close70')return closeSheet()
 if(I>=0){
  if(a==='play70')return play()
  if(a==='redo70'||a==='blind70'){clearTimeout(timer);at=0;miss=0;blind=a==='blind70';g('pad70')?.classList.remove('fin70');return paint()}
 }
 if(!Q)return
 if(a==='pick70'){if(Q.pick!=null)return;Q.pick=+v;const q=Q.l[Q.i];if(q.o[Q.pick]===q.ok)Q.hit++;else (Q.bad??=[]).push(q.x);return ask()}
 if(a==='step70'){Q.i++;Q.pick=null;return ask()}
}
document.head.insertAdjacentHTML('beforeend',`<style>
.v70{display:grid;gap:20px;color:#16223a}.v70>header{background:none;border:0;padding:0;height:auto;position:static;box-shadow:none}.v70 h1{margin:0 0 4px!important;font-size:clamp(26px,3vw,36px)!important}.v70 header p{margin:0;font-size:17px;line-height:1.6;color:#43506a;word-break:keep-all}
#app .v70 h2{font-size:20px;margin:0}.v70 h2 small{font-size:15px;font-weight:500;color:#4b586b;margin-left:4px}.v70 .line{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
.part70{display:flex;gap:10px}#app .part70 button{flex:1;max-width:280px;display:flex;align-items:baseline;justify-content:center;gap:10px;min-height:58px;border:2px solid #c6d3db;border-radius:16px;background:#fff;color:#16223a;box-shadow:none;padding:8px 12px}#app .part70 b{font-size:20px;color:inherit}#app .part70 small{font-size:15px;color:#43506a}#app .part70 [aria-selected=true]{background:var(--a24,#176b63);border-color:var(--a24,#176b63);color:#fff}#app .part70 [aria-selected=true] small{color:#fff}
.sum70{display:flex;align-items:center;gap:16px;background:#fff;border-radius:18px;padding:14px 18px}.sum70 b{font-size:19px;white-space:nowrap}.sum70 progress{flex:1;min-width:40px;height:10px;accent-color:var(--a24,#176b63)}#app .go70{background:var(--a24,#176b63);color:#fff;border:0;border-radius:14px;min-height:48px;padding:0 20px;font-size:17px;font-weight:700;white-space:nowrap}
#app .ask70{border:1px solid #cfd9e0;background:#fff;color:#1d3a4a;border-radius:12px;min-height:44px;padding:0 14px;font-size:15px;font-weight:600;white-space:nowrap}
.grid70{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}@media(min-width:1000px){.grid70{grid-template-columns:repeat(10,1fr)}}:is(#app,#sheet) .grid70 button{display:grid;justify-items:center;align-content:center;gap:1px;min-height:98px;height:auto;padding:8px 4px;border:1px solid #dfe6ea;border-radius:16px;background:#fff;color:#16223a;box-shadow:none;margin:0}.grid70 b{font:500 40px/1.15 "Hiragino Mincho ProN","Yu Mincho","Noto Serif JP","Noto Sans JP",serif}.grid70 small{font-size:14px;color:#43506a;white-space:nowrap}#app .grid70 .did70{background:#eaf6ef;border-color:#a9d6bb}
.src70{font-size:14px;color:#4b586b;margin:0}.src70 a{color:#1d5f6b}
#sheet:has(.s70){width:min(980px,96vw);max-width:980px;max-height:94dvh}.s70{color:#16223a;text-align:left}.s70>small,.bar70 small{font-size:15px;color:#4b586b}.two70{display:grid;gap:18px;margin-top:10px}.two70>section{min-width:0}
.pad70{width:min(100%,380px);margin:0 auto;border:2px solid #c9d5dd;border-radius:20px;background:#fffefb;overflow:hidden}.pad70 svg{display:block;width:100%;height:auto;aspect-ratio:1;touch-action:none;cursor:crosshair;user-select:none;-webkit-user-select:none}.pad70 path{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:4.6}.cross70{stroke:#e4d9c6;stroke-width:.6!important;stroke-dasharray:3 3}.ghost70 path{stroke:#e3e7ec}.ghost70 .turn70{stroke:#a9bccb}.done70 path{stroke:#1b2536}.draw70{stroke:#1f6f8b}.pen70{stroke:#1f6f8b}.hint70{stroke:#e08a3c}.fin70{border-color:#2f8757}
.tell70{min-height:26px;margin:9px 0!important;text-align:center;font-size:16px;color:#27344a}.act70{display:flex;justify-content:center;flex-wrap:wrap;gap:8px}#sheet .act70 button,#sheet .q70 button{min-height:46px;border:0;border-radius:13px;background:#eaf0f3;color:#1d3a4a;font-size:16px;font-weight:600;padding:0 15px;margin:0;box-shadow:none;display:inline-flex;align-items:center;gap:6px}
.s70 h2{margin:0 0 10px!important;padding:0!important;font-size:29px}.s70 h3{font-size:17px;margin:18px 0 8px}.s70 dl{display:grid;grid-template-columns:auto 1fr;gap:7px 14px;margin:0;background:#f1f6f8;border-radius:16px;padding:14px 17px;font-size:16px;align-items:baseline}.s70 dt{color:#4b586b}.s70 dd{margin:0;font-size:20px;font-weight:600}
.s70 ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}.s70 li{display:flex;gap:12px;align-items:center;border:1px solid #dfe6ea;border-radius:15px;padding:9px 13px}.s70 li strong{display:block;font-size:23px;line-height:1.3;font-weight:600}.s70 li span{font-size:17px;color:#27344a}.s70 li b{margin-right:7px;color:#1d5f6b}#sheet .ear70{flex:none;width:46px;height:46px;border-radius:50%;border:0;padding:0;margin:0;background:var(--t24,#dcefeb);color:var(--a24,#176b63);display:grid;place-items:center;box-shadow:none}
.bar70{display:flex;justify-content:space-between;padding-right:56px}.bar70 b{font-size:17px}.q70{background:#f1f6f8;border-radius:18px;padding:22px;display:grid;gap:10px;align-content:center;justify-items:center;text-align:center;min-height:170px;box-sizing:border-box}.q70 small{font-size:16px;color:#43506a}.q70 strong{font-size:30px;line-height:1.3}.q70 .big70{font-size:clamp(44px,8vw,64px);font-weight:500}.q70 p{margin:0;font-size:19px}
.o70{display:grid;gap:10px;align-content:start}.four70{grid-template-columns:1fr 1fr}.o70 p{margin:2px 4px;font-size:17px;font-weight:600;grid-column:1/-1}#sheet .o70 button{min-height:60px;border:2px solid #c6d3db;border-radius:16px;background:#fff;color:#16223a;font-size:20px;font-weight:600;padding:8px 16px;box-shadow:none;margin:0;white-space:normal}#sheet .four70 button{font-size:42px;font-weight:500;min-height:92px}#sheet .o70 .yes70{background:#dff3e6;border-color:#2f8757}#sheet .o70 .no70{background:#fdecea;border-color:#c4564b}
.s70 footer{display:flex;justify-content:flex-end;gap:10px;margin-top:18px}#sheet .s70 footer button{border:0;border-radius:15px;min-height:54px;padding:0 24px;font-size:17px;font-weight:700;background:#eaf0f3;color:#1d3a4a;margin:0;box-shadow:none}#sheet .s70 footer .go70{background:var(--a24,#176b63);color:#fff}.end70 p{font-size:17px}
@media(min-width:760px){.two70{grid-template-columns:1fr 1fr;gap:26px;align-items:start}}@media(max-width:759px){.s70 footer>*{flex:1}.pad70{width:min(100%,300px)}.grid70{grid-template-columns:repeat(5,1fr);gap:7px}:is(#app,#sheet) .grid70 button{min-height:82px;border-radius:13px}.grid70 b{font-size:31px}.grid70 small{font-size:13px;letter-spacing:-.04em}.v70 h2 small{display:none}.sum70{flex-wrap:wrap}}
</style>`)
return {view,act}
}
