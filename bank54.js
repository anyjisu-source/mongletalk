/* 문제 은행과 시험 · 버튼 동작은 이름이 54로 끝난다. 수학 문제는 math54-*.js, 다른 과목은 수업에 딸린 문제를 쓴다 */
window.bank54=d=>{
const {btn,icon,openSheet,closeSheet,esc,save,day,toast,read,stop}=d,sheet=d.sheet
const M=()=>window.MATH54||{},LV=[['기본',[0,1],8],['응용',[2,3],8],['심화',[4],5],['섞어서',[0,1,2,3,4],15]]
const db=()=>{const r=d.reg(),b=r.bank54??={};b.best??={};b.miss??=[];b.exam??=[];b.sum??={};b.act??={};return b}
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let L=null,box=''
/* 숫자, 분수, 한글 뒤의 조사를 소리에 맞춘다 */
const last=s=>{s=s.replace(/<[^>]+>|\s+$/g,'');let m=s.match(/\{(\d+)\/\d+\}$/);if(m)s=m[1];const c=s.at(-1)||'',k=c.charCodeAt(0);if(/\d/.test(c))return {b:'013678'.includes(c),r:'178'.includes(c)};if(k>=0xac00&&k<=0xd7a3){const j=(k-0xac00)%28;return {b:j>0,r:j===8}}if(/[lmnr]/i.test(c))return {b:true,r:/[lr]/i.test(c)};return {b:false,r:false}}
const josa=s=>{const P=[[/(은\(는\)|는\(은\))/,'은','는'],[/을\(를\)/,'을','를'],[/이\(가\)/,'이','가'],[/과\(와\)|와\(과\)/,'과','와'],[/\(으\)로/,'으로','로']];for(let g=0;g<30;g++){let hit=null;for(const [x,a,b] of P){const m=s.match(x);if(m&&(!hit||m.index<hit.m.index))hit={m,a,b}}if(!hit)break;const f=last(s.slice(0,hit.m.index));const w=hit.a==='으로'?(f.b&&!f.r?hit.a:hit.b):f.b?hit.a:hit.b;s=s.slice(0,hit.m.index)+w+s.slice(hit.m.index+hit.m[0].length)}return s}
/* {a/b} 분수, ^{ } 위첨자, _{ } 아래첨자 */
const view=s=>josa(String(s)).replace(/\^\{([^{}]*)\}/g,'<sup>$1</sup>').replace(/_\{([^{}]*)\}/g,'<sub>$1</sub>').replace(/\{([^{}/]+)\/([^{}]+)\}/g,'<span class="fr54"><i>$1</i><i>$2</i></span>').replace(/^-/,'−').replace(/([가-힣)]) (?=[^ ]{1,2}$)/,'$1\u00a0')
window.bank54V=view
const spoken=s=>josa(String(s)).replace(/<[^>]+>/g,' ').replace(/\{([^{}/]+)\/([^{}]+)\}/g,'$2분의 $1').replace(/\^\{2\}/g,'의 제곱').replace(/\^\{3\}/g,'의 세제곱').replace(/[_^]\{([^{}]*)\}/g,' $1 ').replace(/×/g,' 곱하기 ').replace(/÷/g,' 나누기 ').replace(/−/g,' 빼기 ').replace(/□/g,'네모')
const val=s=>{s=String(s).replace(/−/g,'-').replace(/\{|\}/g,'').trim().replace(/\s+/g,' ');const n=s[0]==='-'?-1:1;s=s.replace(/^-\s*/,'');let m;if(m=s.match(/^(\d+) (\d+)\/(\d+)$/))return +m[3]?n*(+m[1]+m[2]/m[3]):NaN;if(m=s.match(/^(\d+)\/(\d+)$/))return +m[2]?n*m[1]/m[2]:NaN;return /^\d+(\.\d+)?$|^\.\d+$/.test(s)?n*s:NaN}
const gcd=(a,b)=>b?gcd(b,a%b):a
const need=q=>/기약분수/.test(q)
function right(x,s){const [q,a]=x;if(Math.abs(val(s)-val(a))>1e-9||Number.isNaN(val(s)))return false;if(need(q)){const m=s.replace(/−/g,'-').match(/(\d+)\/(\d+)\s*$/);if(m&&gcd(+m[1],+m[2])>1)return 'half'}return true}
/* 수학 문제 하나 만들기 */
function make(k,i,seen){for(let n=0;n<40;n++){const x=M()[k][i](),o={...(x[3]||{})};if(o.w){o.w=[...new Set(o.w.map(String))].filter(y=>y!==String(x[1]));if(!o.w.length)continue}const id=x[0]+(o.f||'');o.f||=window.F61?.auto(x[0])||'';if(seen?.has(id)&&n<30)continue;seen?.add(id);return {k,i,x:[x[0],String(x[1]),x[2],o]}}}
function set(k,lv){const [,g,n]=LV[lv],seen=new Set();return mix(Array.from({length:n},(_,j)=>make(k,g[j%g.length],seen)))}
const has=k=>!!M()[k],star=k=>{const b=db().best;return [0,1,2].map(l=>(b[k+'-'+l]??0)>=.8?'★':'☆').join('')}
const button=c=>has(c.k54)?btn('<span>문제 은행</span><b aria-label="마친 단계 '+[0,1,2].filter(l=>(db().best[c.k54+'-'+l]??0)>=.8).length+'개">'+star(c.k54)+'</b>','unit54:'+c.k54,'bank54'):''
/* ---------- 수학 단원 화면 ---------- */
function unit(k){
 const b=db(),[g,t,j]=k.split('-').map(Number),name=d.units(g,2).find(u=>u.t===t&&u.j===j)?.name||'',m=b.miss.filter(x=>x.k===k).length
 openSheet('<div class="b54 menu54"><small>'+d.grade(g)+' '+(t+1)+'학기 · 수학</small><h2>'+esc(name)+'</h2><p>숫자가 풀 때마다 바뀌어요. 열 번 풀어도 새 문제가 나와요.</p>'+LV.map(([n,,c],l)=>{const s=b.best[k+'-'+l];return btn('<span><strong>'+n+'</strong><small>'+['개념을 그대로 써요','글로 된 문제를 풀어요','한 번 더 생각해요','시험처럼 골고루 나와요'][l]+' · '+c+'문제</small></span><em>'+(s==null?'시작':'최고 '+Math.round(s*100)+'%')+'</em>','go54:'+k+'-'+l,'lv54')}).join('')+(m?btn('틀린 문제 다시 풀기 · '+m+'개','miss54:'+k,'soft54'):'')+btn('학습지 인쇄','paper63:m|'+k,'soft54')+'</div>')
}
/* ---------- 풀기 ---------- */
function start(o){L={i:0,hit:0,pick:null,typed:'',ans:[],...o};L.items.forEach(q=>{q.opts=q.x[3]?.w?mix([q.x[1],...q.x[3].w]):null});draw()}
/* 1, 2학년은 숫자만, 3학년부터 분수와 소수, 중학교부터 음수 */
const keys=g=>g<2?['7','8','9','4','5','6','1','2','3','지움','0','확인']:['7','8','9','/','4','5','6','.','1','2','3',g<6?'띄기':'-','0','지움','확인']
/* 수학 문제에만 풀이판을 붙인다 */
const math=()=>d.pad&&(L?.s==null||L.s===2),plain=t=>String(t).replace(/\{(\d+)\/(\d+)\}/g,' $1/$2').replace(/[{}]/g,'')
function draw(){
 const q=L.items[L.i];if(!q)return done()
 const [t,a,why,o={}]=q.x,p=L.pick!=null,ok=q.redo?q.got:q.ok,soft=p&&!L.exam&&!ok&&quiet()
 box='<div class="b54 play54" data-done="'+p+'"><div class="top54"><small>'+esc(L.title)+'</small><b>'+(L.i+1)+' / '+L.items.length+'</b><progress max="'+L.items.length+'" value="'+(L.i+(p?1:0))+'"></progress></div><div class="two54"><section><h3>'+view(t)+'</h3>'+(o.f?'<div class="board54">'+o.f+'</div>':'')+(q.name?'<small class="from54">'+esc(q.name)+'</small>':'')+btn(icon('sound',17)+' 문제 듣기','say54','say54')+(math()?d.pad.html('Q'+t+'='+a,plain(t)):'')+'</section><section>'
 +(q.opts?'<div class="opt54">'+q.opts.map((x,n)=>btn('<i>'+(n+1)+'</i><span>'+view(x)+'</span>','pick54:'+n,p&&!L.exam?(x===a&&!soft?'yes54':n===L.pick?'no54':''):n===L.pick?'on54':'')).join('')+'</div>'
 :'<div class="in54"><output aria-live="polite">'+(L.typed?view(L.typed.replace(/(\d+)\/(\d+)/,'{$1/$2}').replace('-','−')):'<span>답을 눌러 쓰세요</span>')+'</output>'+(o.u?'<em>'+o.u+'</em>':'')+'</div>'+(p&&!L.exam?'':'<div class="pad54'+(L.g<2?' three54':'')+'">'+keys(L.g).map(k=>btn(k==='지움'?'⌫':k==='-'?'−':k==='/'?'분수':k,'key54:'+k,k==='확인'?'ok54':/\d/.test(k)?'':'sub54',{지움:'지우기','띄기':'대분수 띄어 쓰기','/':'분수 선','-':'음수 기호','.':'소수점'}[k]||k)).join('')+'</div>'+(L.g>1&&(need(t)||/\{/.test(a))?'<small class="tip54">4분의 3은 3, 분수, 4를 차례로 눌러요.'+(L.g<6?' 대분수는 자연수 다음에 띄기를 눌러요.':'')+'</small>':'')))
 +(soft?'<div class="why54" role="status"><b>다시 생각해 봐요</b><p>문제를 한 번 더 읽고 풀어 보세요.</p></div><div class="nav54">'+btn(L.i+1===L.items.length?'결과 보기':'넘어가기','next54','soft54')+btn('다시 풀기','redo54','main54')+'</div>':p&&!L.exam?'<div class="why54 '+(ok?'good54':'')+'" role="status"><b>'+(ok?'맞았어요':'정답은 '+view(a)+(o.u||''))+'</b><p>'+view(why)+'</p></div>'+btn(L.i+1===L.items.length?'결과 보기':'다음 문제','next54','main54'):'')
 +(L.exam?'<div class="nav54">'+btn('이전','back54','soft54')+btn(L.i+1===L.items.length?'제출하기':'다음','next54','main54')+'</div>':'')+'</section></div></div>'
 openSheet(box);document.activeElement?.blur?.();if(p&&!L.exam)sheet.querySelector('.main54')?.scrollIntoView({block:'nearest'})
}
/* 오답 복습에서는(보호자가 켜면 모든 연습에서) 정답을 알려 주지 않고 다시 풀게 한다 */
const quiet=()=>L.again||window.gd77?.strict()
function mark(ok,q){
 if(q.redo){q.got=ok;return}
 q.ok=ok;const m=db().miss,id=q.x[0]+q.x[1],i=m.findIndex(y=>y.x[0]+y.x[1]===id)
 if(ok){L.hit++;if(L.again&&i>=0)m.splice(i,1)}
 else if(q.k&&i<0){m.push({k:q.k,i:q.i,x:q.x});if(m.length>60)m.shift()}
}
function answer(n){
 const q=L.items[L.i];if(L.pick!=null&&!L.exam)return
 L.pick=n;if(L.exam){L.ans[L.i]=n;return draw()}
 mark(q.opts[n]===q.x[1],q);save();draw()
}
function typed(){
 const q=L.items[L.i],s=L.typed.trim();if(!s)return
 if(Number.isNaN(val(s)))return toast('답을 숫자나 분수로 써 주세요.')
 const ok=right(q.x,s);if(ok==='half')return toast('값은 맞아요. 더 약분해서 기약분수로 써 보세요.')
 if(L.exam){L.ans[L.i]=s;return move(1)}
 L.pick=s;mark(ok,q);save();draw()
}
function key(k){
 if(L.pick!=null&&!L.exam)return
 if(k==='확인')return typed()
 let s=L.typed
 if(k==='지움')s=s.slice(0,-1);else if(k==='띄기'){if(/^-?\d+$/.test(s))s+=' '}else if(k==='-'){s=s[0]==='-'?s.slice(1):'-'+s}else if(k==='/'){if(/\d$/.test(s)&&!s.includes('/'))s+='/'}else if(k==='.'){if(!/[./ ]/.test(s))s=(s||'0')+'.'}else if(s.length<14)s+=k
 L.typed=s;const o=sheet.querySelector('.in54 output');if(o)o.innerHTML=s?view(s.replace(/(\d+)\/(\d+)/,'{$1/$2}').replace('-','−')):'<span>답을 눌러 쓰세요</span>'
 if(L.exam)L.ans[L.i]=s||undefined
}
function move(n){
 stop();const to=L.i+n
 if(L.exam&&to>=L.items.length){const left=L.items.filter((_,i)=>L.ans[i]==null||L.ans[i]==='').length;if(left&&!L.sure){L.sure=true;return toast('아직 '+left+'문제를 풀지 않았어요. 한 번 더 누르면 제출해요.')}return done()}
 if(to<0)return;L.sure=false;L.i=to;L.pick=L.exam?(L.items[to]?.opts?L.ans[to]??null:null):null;L.typed=L.exam&&!L.items[to]?.opts?String(L.ans[to]??''):'';draw()
}
function done(){
 const n=L.items.length,b=db()
 if(L.exam){L.items.forEach((q,i)=>{const a=L.ans[i];mark(a!=null&&a!==''&&(q.opts?q.opts[a]===q.x[1]:right(q.x,String(a))===true),q)});b.exam.push({d:day(),g:L.g,s:L.s,hit:L.hit,n,sec:Math.round((Date.now()-L.at)/1000)});b.exam=b.exam.slice(-40);window.gd77?.keep(L.title,L.s,L.items.map((q,i)=>{const a=L.ans[i];return [q.x[0],a==null||a===''?'':q.opts?q.opts[a]:q.ok?q.x[1]:a,q.x[1],q.x[2]]}))}
 else if(L.key){const p=L.hit/n;if(p>=(b.best[L.key]??0))b.best[L.key]=p}
 const t=b.sum[day()]??=[0,0];t[0]+=L.hit;t[1]+=n;for(const k of Object.keys(b.sum).sort().slice(0,-90))delete b.sum[k]
 const on=b.act[L.g]??=[];if(!on.includes(day()))on.push(day());b.act[L.g]=on.slice(-60);save();d.render()
 const p=L.hit/n,bad=L.items.filter(q=>!q.ok),by={};L.items.forEach(q=>{const k=q.name||'';if(k){(by[k]??=[0,0])[1]++;if(q.ok)by[k][0]++}})
 const sec=L.exam?Math.round((Date.now()-L.at)/1000):0
 openSheet('<div class="b54 end54"><small>'+esc(L.title)+'</small>'+window.st76(p>=.5?'mark':'again',d.reg().g)+'<div class="ring54" style="--p:'+Math.round(p*100)+'%"><b>'+L.hit+' / '+n+'</b></div><h2>'+(p===1?'모두 맞았어요!':p>=.8?'아주 잘했어요':p>=.5?'조금만 더 하면 돼요':L.exam?'수업을 다시 듣고 또 도전해 봐요':'풀이를 읽고 다시 해 봐요')+'</h2>'+(sec?'<p>걸린 시간 '+Math.floor(sec/60)+'분 '+sec%60+'초</p>':'')+(Object.keys(by).length>1?'<div class="by54"><h3>단원별 결과</h3>'+Object.entries(by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([k,[a,c]])=>'<p><span>'+esc(k)+'</span><progress max="'+c+'" value="'+a+'"></progress><b>'+a+'/'+c+'</b></p>').join('')+'</div>':'')
 +(bad.length?'<div class="bad54"><h3>틀린 문제 풀이</h3>'+(f=>L.exam||quiet()?window.gd77?.veil(f)||'':f())(()=>bad.map(q=>'<details><summary>'+view(q.x[0])+'</summary>'+(q.x[3]?.f?'<div class="board54">'+q.x[3].f+'</div>':'')+'<p><b>정답 '+view(q.x[1])+(q.x[3]?.u||'')+'</b> '+view(q.x[2])+'</p>'+(d.pad?.has('Q'+q.x[0]+'='+q.x[1])?'<div class="all67"><figure>'+d.pad.art(d.pad.get('Q'+q.x[0]+'='+q.x[1]))+'<figcaption><b>내가 쓴 풀이</b></figcaption></figure></div>':'')+'</details>').join(''))+'</div>':'')
 +(L.again54?btn('새 문제로 한 번 더','go54:'+L.again54,'main54'):L.exam?btn('다른 시험 보기','exam54','main54'):'')+btn('닫기','close54','soft54')+'</div>')
 L=null
}
/* ---------- 시험 ---------- */
let X=null
function menu(){
 const r=d.reg(),g=r.g;X??={g,s:r.s===4?0:r.s,t:new Date().getMonth()>=7||new Date().getMonth()<2?1:0,n:20,on:null}
 if(X.g!==g)X={...X,g,on:null}
 const all=d.units(g,X.s),list=all.filter(u=>u.t===X.t);X.on??=new Set(list.map(u=>u.j))
 const pool=list.filter(u=>X.on.has(u.j)).reduce((n,u)=>n+count(g,X.s,u),0),his=db().exam.filter(x=>x.g===g).slice(-5).reverse()
 openSheet('<div class="b54 menu54">'+window.st76('start',g)+'<small>'+d.grade(g)+'</small><h2>시험 대비</h2><p>범위를 고르면 그 단원에서 문제가 나와요. 다 풀고 제출하면 채점해요.</p><div class="seg54">'+d.subjects().map((n,s)=>s===4||!d.open(s)?'':btn(n,'xs54:'+s,s===X.s?'on54':'')).join('')+'</div><div class="seg54">'+['1학기','2학기'].map((n,t)=>btn(n,'xt54:'+t,t===X.t?'on54':'')).join('')+'</div><div class="row54b">'+btn('중간고사 범위','half54:0','soft54')+btn('기말고사 범위','half54:1','soft54')+btn('전체','half54:2','soft54')+'</div><div class="pick54">'+list.map(u=>btn((X.on.has(u.j)?icon('check',16):'')+'<span>'+esc(u.name)+'</span>','xu54:'+u.j,X.on.has(u.j)?'on54':'')).join('')+'</div><div class="seg54">'+[10,20,30].map(n=>btn(n+'문제','xn54:'+n,n===X.n?'on54':'')).join('')+'</div>'+btn(pool?Math.min(pool,X.n)+'문제 시험 시작':'단원을 하나 이상 골라 주세요','xgo54','main54')+(g>=9?btn('수능형 미니 모의고사','mock21','soft54'):'')+(his.length?'<h3>최근 시험</h3>'+his.map(x=>'<p class="his54"><span>'+x.d.slice(5).replace('-','월 ')+'일 · '+d.subjects()[x.s]+'</span><b>'+x.hit+' / '+x.n+'</b></p>').join(''):'')+'</div>')
}
const count=(g,s,u)=>s===2&&has(g+'-'+u.t+'-'+u.j)?99:d.pool(g,s,u.t,u.j).length
function exam(){
 const {g,s,t,n}=X,list=d.units(g,s).filter(u=>u.t===t&&X.on.has(u.j));if(!list.length)return
 const seen=new Set(),pools=list.map(u=>{const k=g+'-'+t+'-'+u.j;if(s===2&&has(k)){let c=0;const ord=mix([0,1,2,3,4]);return {next:()=>{const q=make(k,ord[c++%5],seen);return q&&{...q,name:u.name}}}}const p=mix(d.pool(g,s,t,u.j));return {next:()=>{const x=p.pop();return x&&{x,name:u.name,k:''}}}})
 const items=[];for(let i=0,dry=0;items.length<n&&dry<pools.length;i++){const q=pools[i%pools.length].next();if(q){items.push(q);dry=0}else dry++}
 if(!items.length)return toast('이 단원에는 아직 시험 문제가 없어요.')
 start({title:d.grade(g)+' '+d.subjects()[s]+' 시험',items:mix(items),exam:true,at:Date.now(),g,s})
}
function act(a,v){
 stop()
 if(a==='unit54')return unit(v)
 if(a==='go54'){const p=v.split('-').map(Number),k=p.slice(0,3).join('-');return start({title:d.units(p[0],2).find(u=>u.t===p[1]&&u.j===p[2])?.name+' · '+LV[p[3]][0],items:set(k,p[3]),key:v,again54:v,g:p[0],s:2})}
 if(a==='miss54'){const m=db().miss.filter(x=>!v||(v.includes('-')?x.k===v:x.k.split('-')[0]===v));if(!m.length)return toast('틀린 문제가 없어요.');return start({title:'수학 오답 복습',items:mix(m).slice(0,20).map(x=>({...x})),again:true,g:+m[0].k.split('-')[0],s:2})}
 if(a==='exam54'){X=null;const s=+v,r=d.reg();if(v&&d.open(s))X={g:r.g,s,t:new Date().getMonth()>=7||new Date().getMonth()<2?1:0,n:20,on:null};return menu()}
 if(a==='xs54'){X.s=+v;X.on=null;return menu()}
 if(a==='xt54'){X.t=+v;X.on=null;return menu()}
 if(a==='xn54'){X.n=+v;return menu()}
 if(a==='xu54'){X.on.has(+v)?X.on.delete(+v):X.on.add(+v);return menu()}
 if(a==='half54'){const l=d.units(X.g,X.s).filter(u=>u.t===X.t).map(u=>u.j),h=Math.ceil(l.length/2);X.on=new Set(v==='0'?l.slice(0,h):v==='1'?l.slice(h):l);return menu()}
 if(a==='xgo54')return exam()
 if(a==='close54'){L=null;return closeSheet()}
 if(!L||!sheet.querySelector('.b54'))return
 if(a==='pick54')return answer(+v)
 if(a==='key54')return key(v)
 if(a==='next54')return move(1)
 if(a==='redo54'&&L.pick!=null){L.items[L.i].redo=true;L.pick=null;L.typed='';return draw()}
 if(a==='back54')return move(-1)
 if(a==='say54'){const q=L.items[L.i];return read(spoken(q.x[0])+(q.opts?'. '+q.opts.map((x,i)=>(i+1)+'번, '+spoken(x)).join('. '):''))}
}
document.addEventListener('keydown',e=>{
 if(!L||!sheet.open||!sheet.querySelector('.play54')||e.ctrlKey||e.metaKey||e.altKey)return
 const q=L.items[L.i],k=e.key;if(!q)return
 if(k==='Enter'){if(e.target.closest?.('button'))return;e.preventDefault();return L.pick!=null&&!L.exam?sheet.querySelector('.main54')?.click():q.opts?undefined:typed()}
 if(q.opts){if(/^[1-5]$/.test(k)&&q.opts[k-1]!=null){e.preventDefault();answer(k-1)}return}
 const m={Backspace:'지움',' ':'띄기'}[k]||(/^[0-9./-]$/.test(k)?k:'');if(m&&(m!==' '&&keys(L.g).includes(m)||m==='-')){e.preventDefault();key(m)}
})
sheet.addEventListener('close',()=>{if(!sheet.open)L=null})
const missed=g=>db().miss.filter(x=>+x.k.split('-')[0]===g).length
document.head.insertAdjacentHTML('beforeend',`<style>
#sheet:has(.play54),#sheet:has(.end54){position:fixed;inset:0;width:100%;height:100dvh;max-width:none;max-height:none;margin:0;border:0;border-radius:0;background:#f3f7fb;overflow:auto;transform:none;padding:0 clamp(14px,3vw,40px);box-sizing:border-box}
#sheet:has(.play54) .shwrap,#sheet:has(.end54) .shwrap{max-width:1080px;margin:0 auto;padding:0}
#sheet:has(.b54) .shclose{position:fixed;top:12px;right:clamp(10px,3vw,36px);z-index:5}#sheet:has(.menu54) .shclose{position:absolute;top:10px;right:10px}#sheet .menu54>small{display:block;padding-right:56px}
.b54{color:#1b2b3c;word-break:keep-all;line-height:1.6;--a:var(--a24,#5a4596)}#sheet .b54 h2{font-size:24px;margin:4px 0 8px}#sheet .b54 small{color:#4b5a6b;font-size:14px}
.top54{display:grid;grid-template-columns:1fr auto;gap:6px 12px;padding:16px 60px 12px 0;align-items:center}.top54 progress{grid-column:1/-1;width:100%;height:9px;accent-color:var(--a)}
.two54{display:grid;gap:16px;padding-bottom:30px}.two54>section{min-width:0}.two54>section:first-child{background:#fff;border-radius:22px;padding:clamp(18px,3vw,30px);box-shadow:0 2px 12px #1b2b3c10}
#sheet .play54 h3{font-size:clamp(20px,2.4vw,27px);line-height:1.65;margin:0 0 12px;font-weight:650}
.fr54{display:inline-grid;vertical-align:middle;text-align:center;font-size:.86em;line-height:1.2;margin:0 .15em}.fr54 i{font-style:normal;padding:0 .3em}.fr54 i:first-child{border-bottom:.09em solid currentColor}
.board54{overflow-x:auto;margin:8px 0}.fig54{width:min(100%,400px);max-height:min(300px,36dvh);display:block;margin:0 auto}.fig54 text{font-family:Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}.row54{font-size:clamp(26px,5vw,38px);text-align:center;letter-spacing:.06em}
.tab54{border-collapse:separate;border-spacing:0;margin:0 auto;font-size:18px;border:2px solid #7f9cbf;border-radius:12px;overflow:hidden;color:#16223a}.tab54 :is(th,td){border:0 solid #a9bdd6;border-width:0 0 1.5px 1.5px;padding:10px 16px;text-align:center;font-weight:600}.tab54 :is(th,td):first-child{border-left:0}.tab54 tr:last-child>*{border-bottom:0}.tab54 th{background:#1d5fa8;color:#fff;font-weight:800}.mat54{display:inline-table;vertical-align:middle;border-left:2px solid;border-right:2px solid;border-radius:9px;margin:4px 14px 4px 4px;font-size:18px}.mat54 td{padding:3px 11px;text-align:right}
#sheet .say54{background:#eef1f8;border:0;border-radius:99px;min-height:44px;padding:8px 16px;font-size:15px;color:#33425c;margin-top:8px}.from54{display:block;margin-top:8px}
.opt54{display:grid;gap:10px}#sheet .opt54 button{display:flex;justify-content:flex-start;align-items:center;gap:13px;text-align:left;width:100%;min-height:62px;background:#fff;border:2px solid #d9e1ea;border-radius:16px;padding:12px 16px;font-size:clamp(17px,2vw,20px);color:#1b2b3c;font-weight:500}#sheet .opt54 i{font-style:normal;flex:none;width:30px;height:30px;border-radius:50%;background:#e8edf5;display:grid;place-items:center;font-size:15px}#sheet .opt54 .fr54 i{width:auto;height:auto;background:none;display:block;font-size:inherit;border-radius:0}
#sheet .opt54 .on54{border-color:var(--a);background:#f1edfb}#sheet .opt54 .yes54{border-color:#2f8a63;background:#e8f6ee}#sheet .opt54 .no54{border-color:#c6503a;background:#fdeeea}
#sheet .b54 p,#sheet .board54 p{color:#33425c}#sheet .play54 h3{color:#1b2b3c}#sheet .pad54.three54{grid-template-columns:repeat(3,1fr)}#sheet .pad54:not(.three54) .ok54{grid-column:span 2}
.in54{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid var(--a);border-radius:16px;padding:10px 18px;min-height:64px;margin-bottom:12px}.in54 output{flex:1;font-size:28px;font-weight:650}.in54 output span:not(.fr54){font-size:16px;font-weight:400;color:#5b6b7c}.in54 em{font-style:normal;font-size:20px}
.pad54{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}#sheet .pad54 button{min-height:54px;border:0;border-radius:14px;background:#fff;font-size:22px;font-weight:600;color:#1b2b3c;box-shadow:0 1px 4px #1b2b3c1f;padding:4px}#sheet .pad54 .sub54{background:#e6ebf3;font-size:18px}#sheet .pad54 .ok54{background:var(--a);color:#fff;font-size:18px}.tip54{display:block;margin-top:10px}
.why54{background:#fdf1ec;border-radius:16px;padding:14px 18px;margin-top:14px;font-size:17px}.why54.good54{background:#e8f6ee}.why54 p{margin:4px 0 0}.why54 b{font-size:20px}
#sheet .main54{width:100%;min-height:56px;border:0;border-radius:16px;background:var(--a);color:#fff;font-size:18px;font-weight:650;margin-top:12px}#sheet .soft54{width:100%;min-height:50px;border:0;border-radius:14px;background:#e6ebf3;color:#2a3a4e;font-size:16px;margin-top:10px;font-weight:600}.nav54{display:grid;grid-template-columns:1fr 2fr;gap:10px}.nav54 button{margin-top:12px!important}
#sheet:has(.menu54){width:min(640px,94vw);max-width:640px}#sheet .lv54{display:flex;align-items:center;gap:10px;text-align:left;width:100%;border:0;background:#f1f4f9;border-radius:16px;padding:14px 16px;margin:9px 0;min-height:66px;color:#1b2b3c}#sheet .lv54 span{flex:1}#sheet .lv54 strong{display:block;font-size:18px}#sheet .lv54 em{font-style:normal;background:var(--a);color:#fff;border-radius:11px;padding:8px 13px;font-size:15px;white-space:nowrap}
.seg54{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}#sheet .seg54 button{flex:1 1 60px;min-height:46px;border:1px solid #d3dce6;background:#fff;border-radius:12px;font-size:15px;color:#2a3a4e;padding:6px 4px}#sheet .seg54 .on54,#sheet .pick54 .on54{background:var(--a);color:#fff;border-color:transparent}.row54b{display:flex;gap:6px}.row54b button{margin-top:0!important;font-size:14px!important;padding:6px 4px}
.pick54{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}#sheet .pick54 button{display:flex;gap:6px;align-items:center;border:1px solid #d3dce6;background:#fff;border-radius:12px;min-height:44px;padding:8px 13px;font-size:15px;color:#2a3a4e;text-align:left}.his54{display:flex;justify-content:space-between;border-top:1px solid #e3e9f0;padding:9px 0;margin:0}
.end54{text-align:center;max-width:680px;margin:0 auto;padding:44px 0 30px}.ring54{width:150px;height:150px;border-radius:50%;margin:14px auto;display:grid;place-items:center;background:radial-gradient(#f3f7fb 62%,transparent 63%),conic-gradient(var(--a) var(--p),#dde4ed 0)}.ring54 b{font-size:28px}.by54,.bad54{text-align:left;background:#fff;border-radius:18px;padding:14px 18px;margin:14px 0}.by54 h3,.bad54 h3{margin:0 0 6px;font-size:17px}.by54 p{display:grid;grid-template-columns:1fr 90px 42px;gap:10px;align-items:center;margin:7px 0}.by54 progress{width:100%;accent-color:var(--a)}.bad54 summary{cursor:pointer;padding:11px 0;border-top:1px solid #e6ebf1;font-size:16px}.bad54 p{margin:0 0 12px}
#app .bank54{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;border:0;border-radius:14px;background:#ebe6fc;color:#46347d;min-height:48px;padding:10px 15px;font-size:15px;font-weight:600;margin-top:8px;box-shadow:none}#app .bank54 b{letter-spacing:.1em}
@media(min-width:860px){.two54{grid-template-columns:1.15fr 1fr;align-items:start;gap:26px;padding-top:min(7vh,70px)}.pad54{gap:11px}#sheet .pad54 button{min-height:68px;font-size:24px}#sheet .play54 h3{font-size:28px}.fig54{width:min(100%,500px);max-height:min(400px,46dvh)}.tab54{font-size:22px}#sheet .opt54 button{min-height:72px;font-size:22px}.why54{font-size:20px}}
@media(max-width:859px){#sheet .pad54 button{min-height:50px}.two54>section:first-child .fig54{max-height:min(220px,27dvh)}}
</style>`)
const history=g=>{const l=db().exam.filter(x=>x.g===g).slice(-6).reverse(),all=Object.entries(db().best).filter(([k])=>+k.split('-')[0]===g);return (all.length?'<h2>수학 문제 은행</h2><p>'+all.filter(([,v])=>v>=.8).length+'단계 통과 · 정답률 80% 이상을 통과로 세요.</p>':'')+(l.length?'<h3>최근 단원 시험</h3>'+l.map(x=>'<p class="his54"><span>'+x.d.slice(5).replace('-','월 ')+'일 · '+d.subjects()[x.s]+'</span><b>'+x.hit+' / '+x.n+'</b></p>').join(''):'')}
/* 겹치는 문제를 빼고, 모자라면 다른 유형으로 채운다 */
function fill54(k,l,seen){const out=[],id=new Set(),put=q=>{const t=q.x[0]+q.x[1]+(q.x[3]?.f||'');if(!id.has(t)){id.add(t);out.push(q)}};l.forEach(i=>put(make(k,i,seen)));for(let n=0;out.length<l.length&&n<60;n++)put(make(k,n%M()[k].length,seen));return out}
/* lv: 0 골고루, 1 기본, 2 응용과 심화 */
const paper=(k,lv=0)=>{if(!has(k))return null;const [g,t,j]=k.split('-').map(Number),name=d.units(g,2).find(u=>u.t===t&&u.j===j)?.name||'',seen=new Set();return {title:esc(name),sub:d.grade(g)+' 수학 '+(t+1)+'학기',g,items:fill54(k,[[0,0,1,1,0,1,2,2,3,3,2,3,2,3,4,4],[0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],[2,3,2,3,4,2,3,4,2,3,4,3]][lv],seen).map(({x})=>({q:view(x[0]),art:x[3]?.f||'',u:x[3]?.w?'':x[3]?.u||'',a:view(x[1]),w:x[3]?.w?.map(view),why:view(x[2])}))}}
const weak=g=>Object.entries(db().best).filter(([k,v])=>k.startsWith(g+'-')&&v<.7&&has(k.split('-').slice(0,3).join('-'))).map(([k,v])=>{const [,t,j,l]=k.split('-').map(Number);return {s:2,t,rate:v,name:(d.units(g,2).find(u=>u.t===t&&u.j===j)?.name||'')+' · '+LV[l]?.[0],act:['unit54',k.split('-').slice(0,3).join('-')]}})
return {stars:k=>[0,1,2].map(l=>(db().best[k+'-'+l]??0)>=.8),weak,paper,act,button,menu,unit,missed,has,view,history}
}
