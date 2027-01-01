/* 영어·일본어 코스 수업 화면 · 원고는 talk47-data.js · 버튼 동작은 이름이 47로 끝난다 */
window.talk47=({syllabus,courseReadings,btn,icon,openSheet,closeSheet,speak,stopAudio,jp,S,save,track,launch,hangul,esc,shuffle,sheet,toast,wrong,role=()=>{},mark58,score})=>{
let T={};const RUN=/(?:[一-龯々〆ヶ〇]+\{[^}]+\})+/g
const plain=s=>String(s).replace(/\{[^}]*\}/g,'')
const kanaText=s=>String(s).replace(/[一-龯々〆ヶ〇]+\{([^}]+)\}/g,'$1')
/* 발음 힌트용: 조사 は·へ를 소리대로 적는다 */
const spoken=new Map()
const sound=s=>String(s).replace(/(?<=[ぁ-ん])(?<!お)(?<![^ん]ご|^ご)(?=[一-龯々〆ヶ〇ァ-ヶ])/g,' ').replace(/([締申打受取乗切買食飲話引売持待割落振貸立書読聞思積繰見]\{[^}]+\}[めしちけりいべみきえれ]) (?=[一-龯])/g,'$1').replace(RUN,r=>r.replace(/[一-龯々〆ヶ〇]+\{([^}]+)\}/g,'$1')+'\u0001').replace(/\u0001は/g,'わ').replace(/\u0001へ/g,'え').replace(/\u0001/g,'').replace(/ {2,}/g,' ')
 .replace(/(うさぎ|りゅう|みみ|くつ|くつした|かばん|はっぱ|ふくろう|はる|なつ|ふゆ|はんたいがわ|つぎ|あした|とり|これ|いえ|ねこ|くま|えさ|きょう|こんど|たまご|わたし|ひと|とき|いつ|まえ|ほう|おにんぎょう|こんにち)は(?![いなやっれじし])/g,'$1わ').replace(/(?<=[ぁ-ん])は(?=[ ？、])/g,'わ').replace(/(?<=[ァ-ヶーA-Za-z0-9])は/g,'わ').replace(/([ァ-ヶー])へは/g,'$1えわ').replace(/(?<=[にでと])は(?![をないくっちじ])/g,'わ').replace(/(?<=[ぁ-ん])は(?=どう|どこ|いつ|いくつ|いくら|だれ|すき|ありま|なかっ)/g,'わ').replace(/(これ|それ|あれ|ここ|そこ|こちら|そちら|こと|ちきゅう|では|ふたり)は(?=[^ん])/g,'$1わ')
 .replace(/(おうち|どこ|こちら|どちら|いえ|うち)へ/g,'$1え')
const learnRuby=s=>{const p=plain(s);if(!spoken.has(p))spoken.set(p,sound(s));return p}
const P61=window.pic61
const pic=(i,c='',n=0)=>c?P61?.crop('t'+i,n,'tiny47')||'':P61?.scene('t'+i,T[i][0],'pic61t')||'<div class="pic47 '+c+'" aria-hidden="true">'+(T[i][6]||[]).map(x=>'<img src="./img46/'+x+'.webp" alt="">').join('')+'</div>'
/* 첫 화면에서는 talk-index.js 의 과 이름과 핵심 문장만 쓴다 */
for(const [k,[name,row,ja]] of Object.entries(window.TALKIX||{})){const o=syllabus[k];if(!o)continue;if(name)o.name=name;if(row)o.rows=row.map(x=>[...x]);if(ja)ja.forEach((x,j)=>{o.rows[j][2]=x})}
/* 설명과 대화(talk*-data.js)는 뒤이어 온다. 다 오면 표기 고침과 읽는 법을 코스 전체에 반영한다 */
const take=()=>{
T=window.TALK47||{}
for(const [k,[,e,d,r,name,row]] of Object.entries(T)){
 const i=+k,o=syllabus[i];if(!o)continue
 if(row){o.name=name;o.rows=row.map(x=>[...x])}
 if(r)r.forEach((s,j)=>{const p=learnRuby(s),map={};for(const m of s.match(RUN)||[])map[plain(m)]=kanaText(m);o.rows[j][2]=p;if(Object.keys(map).length)courseReadings[p]=map})
 if(row)row.forEach(x=>learnRuby(x[2]))
 for(const x of e)for(const w of [x[2],x[3]])learnRuby(w[2])
 for(const x of d)if(x.includes('~'))learnRuby(x.slice(1).split('~')[2])
}
/* 표기를 바꾸지 않은 과도 읽는 법을 등록해 발음 힌트를 띄어 쓴다 */
for(const o of syllabus)for(const x of o.rows){const s=x[2],map=courseReadings[s]||{};if(!spoken.has(s))learnRuby(s.replace(/[一-龯々]+/g,w=>map[w]?w+'{'+map[w]+'}':w))}
}
window.ready81||!document.querySelector('script[type="late"]')?take():addEventListener('late81',take,{once:true})
const kana=v=>spoken.get(v)||v
/* 문장 끝 글자가 혼자 떨어지지 않게 묶는다 */
const end=h=>h.replace(/([ぁ-んァ-ヶー]{1,4}[。？！?!…]*)$/,'<i class="tail47">$1</i>')
const ruby=s=>end(esc(String(s)).replace(/([一-龯々〆ヶ〇]+)\{([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>'))
/* 등록된 문장은 읽는 법을 붙여 보여 준다 */
const rowRuby=(i,j)=>{const s=syllabus[i].rows[j][2],r=T[i]?.[3]?.[j];if(r)return ruby(r);const map=courseReadings[s]||{};return end(esc(s).replace(/[一-龯々]+/g,w=>map[w]?'<ruby>'+w+'<rt>'+map[w]+'</rt></ruby>':w))}
const NB='\u00a0'
/* 한두 글자만 딴 줄에 남지 않게 묶는다: 닫는 따옴표 뒤, 한 글자 낱말, 짧은 첫 낱말과 끝 낱말 */
const len=t=>plain(t).replace(/\u2060/g,'').length
const tie=x=>{const [m1,m2]=innerWidth<600?[5,10]:[7,12],w=String(x).replace(/([’”」)~？}ぁ-んァ-ヶー一-龯])(?=[가-힣])/g,'$1\u2060').replace(/(?<!\S)([가-힣]) (?=\S)/g,'$1'+NB).split(' ');let t=w.pop();while(w.length&&len(t)<m1&&len(t)+len(w.at(-1))<(/[ぁ-んァ-ヶ一-龯]/.test(w.at(-1))?18:m2))t=w.pop()+NB+t;if(w.length>1&&len(w[0])<3&&len(w[0])+len(w[1])<m2)w.splice(0,2,w[0]+NB+w[1]);else if(w.length===1&&len(w[0])<3&&len(t)<m2)return w[0]+NB+t;return [...w,t].join(' ')}
const glue=x=>esc(tie(x))
const eng=x=>esc(String(x).replace(/ (\S{1,4})$/,NB+'$1'))
const notes=x=>String(x).split(/(?<=[.!?])\s+/).reduce((a,s)=>{if(a.length&&s.length<9)a[a.length-1]+=' '+s;else a.push(s);return a},[]).map(s=>'<span>'+(s.includes('{')?ruby(tie(s)):glue(s))+'</span>').join('')
let L=null
const steps=['장면','표현 1','표현 2','표현 3','대화','확인 문제','정리']
const lang=()=>jp()?2:1
const line=(i,j)=>syllabus[i].rows[j][lang()]
const show=w=>jp()?ruby(w[2]):eng(w[1])
/* 한글로 적은 발음은 일본어에만 붙인다 */
const hint=v=>{if(!jp())return '';const h=hangul(v);return /[가-힣]/.test(h)&&!/[ぁ-ヶ一-龯]/.test(h)?'<small class="hint47">'+esc(h)+'</small>':''}
const talkRows=()=>T[L.i][2].map(x=>{const who=x[0],b=x.slice(1);if(/^[123]$/.test(b)){const j=+b-1;return {who,ref:j,ko:syllabus[L.i].rows[j][0],text:line(L.i,j),html:jp()?rowRuby(L.i,j):eng(line(L.i,j))}}
 const w=b.split('~');return {who,ko:w[0],text:plain(w[lang()]),html:show(w)}})
/* 이 표현이 대화에서 어떻게 오가는지 앞뒤 한 줄씩 보여 준다 */
const used=j=>{const r=talkRows(),x=r.findIndex(q=>q.ref===j);if(x<0)return '';const a=Math.max(0,Math.min(x-1,r.length-3));return '<div class="use47"><small>대화에서는 이렇게 써요</small>'+r.slice(a,a+3).map((q,n)=>'<p class="'+(q.ref===j?'me47':'')+'"><b>'+q.who+'</b><span><strong lang="'+S.lang+'">'+q.html+'</strong><em>'+glue(q.ko)+'</em></span></p>').join('')+'</div>'}
const swaps=()=>T[L.i][1].flatMap(e=>[e[2],e[3]])
const ear=(act,label='듣기')=>btn(icon('sound',18),act,'ear47',label)
function questions(){
 const all=[...syllabus[L.i].rows.map((r,j)=>({ko:r[0],text:line(L.i,j),html:jp()?rowRuby(L.i,j):eng(line(L.i,j)),row:j})),...swaps().map((w,n)=>({ko:w[0],text:plain(w[lang()]),html:show(w),row:n>>1}))]
 const key=x=>x.ko.replace(/[^가-힣0-9]/g,''),mix=shuffle(all.slice(3)),out=[]
 const others=(q,n)=>{const seen=new Set([key(q),q.text]),o=[];for(const x of shuffle(all.slice()))if(!seen.has(key(x))&&!seen.has(x.text)){seen.add(key(x));seen.add(x.text);o.push(x);if(o.length===n)break}return o}
 const n=S.age===0?1:2
 mix.slice(0,2).forEach(q=>out.push({k:'hear',q,opts:shuffle([q,...others(q,n)])}))
 mix.slice(2,4).forEach(q=>out.push({k:'say',q,opts:shuffle([q,...others(q,n)])}))
 const rows=talkRows();shuffle(rows.map((r,x)=>x).filter(x=>rows[x].ref!=null&&x)).slice(0,2).forEach(x=>{const q=rows[x];out.push({k:'talk',q,before:rows[x-1],opts:shuffle([q,...others(q,n)])})})
 return out
}
const kid=()=>S.age<2
/* 나이에 맞는 선생님(자세 번호는 korean46.js 와 같다) */
const who74=()=>S.age===0||S.age===1&&!S.up71?'a':S.age<3?'b':'c',tc74=n=>'<img class="tc74 t74'+who74()+'" src="./pic74/t'+who74()+n+'.webp" alt="">'
function head(){return '<div class="top47"><small>'+(jp()?'일본어':'영어')+' 수업</small><b>'+esc(syllabus[L.i].name)+'</b><div class="nav47" role="navigation" aria-label="수업 순서">'+steps.map((x,n)=>btn('<i>'+(n<L.p||L.seen>n?'✓':n+1)+'</i><span>'+x+'</span>','step47:'+n,n===L.p?'on47':'')).join('')+'</div></div>'}
function foot(next='다음',act='next47',extra=''){return '<div class="foot47">'+(L.p?btn('이전','back47','soft47'):'<span></span>')+extra+btn(next,act,'main47')+'</div>'}
function draw(play=true){/* 첫 페이지나 찾기에서 바로 열어도 나이에 맞는 그림(유아·초등 1~3은 동물 친구)을 쓴다 */P61?.kid(S.age===0||S.age===1&&!S.up71);
 const i=L.i,[scene,ex,,]=T[i],p=L.p,rows=syllabus[i].rows;let body='',f=foot()
 if(p===0)body='<div class="two47 keep41"><section class="card47 intro47">'+pic(i)+tc74(2)+'<small>오늘의 장면</small><h2>'+glue(scene)+'</h2><p>'+(kid()?'소리를 듣고 큰 소리로 따라 해 봐요.':'문장을 먼저 듣고 뜻을 짐작해 보세요. 자세한 설명은 다음 화면부터 나와요.')+'</p>'+btn(icon('sound',18)+' 대화 먼저 들어 보기','play47','soft47')+'</section><section class="card47"><small>배울 표현 세 가지</small>'+rows.map((r,j)=>'<div class="row47">'+ear('say47:'+j)+'<div><strong lang="'+S.lang+'">'+(jp()?rowRuby(i,j):esc(r[1]))+'</strong><p>'+glue(r[0])+'</p></div></div>').join('')+'</section></div>'
 else if(p<4){
  const j=p-1,e=ex[j],v=line(i,j)
  body='<div class="two47 keep41"><section class="card47 main47c"><small>표현 '+p+'</small><h2 lang="'+S.lang+'" class="big47'+(v.length>(jp()?14:30)?' long47':'')+'">'+(jp()?rowRuby(i,j):esc(v))+'</h2>'+hint(v)+'<p class="mean47">'+glue(rows[j][0])+'</p><div class="btns47">'+btn(icon('sound',18)+' 듣기','say47:'+j,'soft47')+btn('천천히','slow47:'+j,'soft47')+(kid()?'':btn(icon('mic',18)+' 발음 점수','score47:'+j,'soft47'))+'</div><div class="note47 with74">'+tc74([0,1,7][j])+'<div>'+notes(e[lang()-1])+'</div></div>'+pic(i,'tiny47',j)+'</section>'
  +'<section class="card47"><div class="line47"><small>바꿔 말하기</small>'+btn(L.hide?'문장 보기':'가리고 말해 보기','hide47','link47')+'</div>'+[2,3].map(n=>{const w=e[n],o=L.hide&&!L.open[n];return '<div class="swap47"><p>'+glue(w[0])+'</p>'+(o?btn('말해 본 뒤 눌러서 확인','peek47:'+n,'peek47'):'<div class="row47">'+ear('swap47:'+j+'-'+n)+'<div><strong lang="'+S.lang+'">'+show(w)+'</strong>'+hint(plain(w[lang()]))+'</div></div>')+'</div>'}).join('')+'<p class="tip47">'+(kid()?'한 문장을 세 번씩 따라 말해 봐요.':'듣고, 따라 말하고, 가린 다음 한 번 더 말해 보세요.')+'</p>'+used(j)+'</section></div>'
 }
 else if(p===4){
  const r=talkRows()
  body='<section class="card47 chat47 keep41"><div class="line47"><small>실제 대화</small><div class="btns47">'+btn(icon('sound',18)+' 전체 듣기','play47','soft47')+['','A','B'].map(w=>btn(w?w+' 역할 해 보기':'모두 보기','role47:'+w,(L.role||'')===w?'pick47':'soft47')).join('')+'</div></div><div class="talk47">'+r.map((x,n)=>{const o=L.role===x.who&&!L.open[n];return '<div class="say47 '+(x.who==='A'?'':'right47')+(L.now===n?' now47':'')+'"><b>'+x.who+'</b><div>'+(o?'<p>'+glue(x.ko)+'</p>'+btn('말해 본 뒤 눌러서 확인','peek47:'+n,'peek47'):'<strong lang="'+S.lang+'">'+x.html+'</strong><p>'+glue(x.ko)+'</p>')+'</div>'+(o?'':ear('line47:'+n))+'</div>'}).join('')+'</div></section>'
 }
 else if(p===5){
  const q=L.qs[L.q]
  if(!q){const ok=L.hit,n=L.qs.length;body='<section class="card47 end47 keep41">'+tc74(ok/n>=.7?3:6)+'<small>확인 문제 결과</small><h2>'+n+'문제 중 '+ok+'문제를 맞혔어요</h2><p>'+(ok===n?'아주 잘했어요. 이제 정리하고 연습으로 넘어가요.':'틀린 문장은 복습 카드에 넣어 두었어요. 아래에서 한 번 더 듣고 따라 말해 보세요.')+'</p>'+L.miss.map((x,n)=>'<div class="row47 left47">'+ear('miss47:'+n)+'<div><strong lang="'+S.lang+'">'+x.html+'</strong><p>'+glue(x.ko)+'</p></div></div>').join('')+btn('새 문제로 다시 풀기','again47','soft47')+'</section>'}
  else{
   const done=L.pick!=null,title={hear:'소리를 듣고 뜻을 골라요',say:'이 말을 '+(jp()?'일본어':'영어')+'로 어떻게 할까요?',talk:'빈칸에 들어갈 말을 골라요'}[q.k]
   const ask=q.k==='hear'?btn(icon('sound',26)+' 듣기','qsay47','hear47')+(done?'<strong lang="'+S.lang+'">'+q.q.html+'</strong>':''):q.k==='say'?'<h2>'+glue(q.q.ko)+'</h2>':'<div class="mini47"><b>'+q.before.who+'</b><strong lang="'+S.lang+'">'+q.before.html+'</strong></div><div class="mini47"><b>'+q.q.who+'</b><strong>'+(done?q.q.html:'＿＿＿＿')+'</strong><p>'+glue(q.q.ko)+'</p></div>'
   body='<div class="two47 keep41"><section class="card47 quiz47"><small>'+(L.q+1)+' / '+L.qs.length+' · '+title+'</small>'+tc74(!done?q.k==='hear'?5:4:L.qs[L.q].opts[L.pick]===q.q?3:6)+ask+'</section><section class="card47 opts47">'+q.opts.map((x,n)=>btn(q.k==='hear'?glue(x.ko):'<span lang="'+S.lang+'">'+x.html+'</span>','pick47:'+n,done?(x===q.q?'yes47':L.pick===n?'no47':''):'')).join('')+(done?'<p class="res47" role="status">'+(q.opts[L.pick]===q.q?'맞았어요!':'정답은 초록색이에요. 소리 내어 한 번 읽어 봐요.')+'</p>':'')+'</section></div>'
   f=foot(done?(L.q+1===L.qs.length?'결과 보기':'다음 문제'):'건너뛰기',done?'qnext47':'next47')
  }
 }
 else{
  body='<div class="two47 keep41"><section class="card47"><small>오늘 배운 문장</small>'+rows.map((r,j)=>'<div class="row47">'+ear('say47:'+j)+'<div><strong lang="'+S.lang+'">'+(jp()?rowRuby(i,j):esc(r[1]))+'</strong><p>'+glue(r[0])+'</p></div></div>').join('')+'</section><section class="card47"><small>바꿔 말한 문장</small>'+swaps().map((w,n)=>'<div class="row47 small47">'+ear('swap47:'+(n>>1)+'-'+(2+n%2))+'<div><strong lang="'+S.lang+'">'+show(w)+'</strong><p>'+glue(w[0])+'</p></div></div>').join('')+'</section></div>'
  f=foot('뜻 찾기 연습 시작','start47')
 }
 openSheet('<section class="t47'+(kid()?' kid47':'')+(jp()?' ja47':'')+'">'+head()+'<div class="body47">'+body+'</div>'+f+'</section>')
 if(play&&p>0&&p<4)speak(line(i,p-1),kid()?.75:S.speed)
 if(play&&p===5&&L.qs[L.q]?.k==='hear')speak(L.qs[L.q].q.text,kid()?.75:S.speed)
}
const mark=()=>{L.seen=Math.max(L.seen,L.p+1)}
function go(p){stopAudio();window.mv75=p===L.p?'':p<L.p?'prev':'next';L.run=0;L.now=null;mark();L.p=p;L.open={};L.role='';if(p===5&&(!L.qs||!L.qs[L.q])){L.qs=questions();L.q=0;L.hit=0;L.miss=[];L.pick=null}draw()}
function open(i){if(!T[i])return toast?.('이 수업 자료를 받지 못했어요. 인터넷을 확인하고 새로고침해 주세요.');L={i,p:0,seen:0,open:{},role:'',hide:false,q:0,hit:0,miss:[],pick:null,run:0,now:null};draw(false)}
function playAll(){
 const rows=talkRows(),id=L.run=Date.now(),turn=n=>{
  if(!L||L.run!==id||!sheet.open||!sheet.querySelector('.t47'))return
  sheet.querySelectorAll('.say47').forEach((x,k)=>x.classList.toggle('now47',k===n))
  if(n>=rows.length){L.run=0;return}
  if(L.role===rows[n].who&&!L.open[n])return setTimeout(()=>turn(n+1),Math.max(1800,rows[n].text.length*(jp()?230:110)))
  sheet.querySelectorAll('.say47')[n]?.scrollIntoView({block:'nearest',behavior:'smooth'})
  role(rows[n].who==='B'?'m':'f');speak(rows[n].text,kid()?.8:S.speed,ok=>{if(ok===false)return L.run=0;setTimeout(()=>turn(n+1),350)})
 };turn(0)
}
function act(a,v){
 if(a==='learn47')return open(+v)
 if(!L||!sheet.querySelector('.t47'))return
 const sayIt=(t,r=S.speed)=>{L.run=0;speak(t,r)}
 if(a==='step47')return go(+v)
 if(a==='next47')return go(Math.min(6,L.p+1))
 if(a==='back47')return go(Math.max(0,L.p-1))
 if(a==='say47')return sayIt(line(L.i,+v))
 if(a==='score47')return score?.(line(L.i,+v),syllabus[L.i].rows[+v][0])
 if(a==='slow47')return sayIt(line(L.i,+v),.6)
 if(a==='swap47'){const [j,n]=v.split('-').map(Number);return sayIt(plain(T[L.i][1][j][n][lang()]))}
 if(a==='line47'){const x=talkRows()[+v];role(x.who==='B'?'m':'f');return sayIt(x.text)}
 if(a==='miss47')return sayIt(L.miss[+v].text)
 if(a==='play47'){stopAudio();return playAll()}
 if(a==='hide47'){L.hide=!L.hide;L.open={};return keep()}
 if(a==='peek47'){L.open[+v]=true;keep();return sayIt(L.p===4?talkRows()[+v].text:plain(T[L.i][1][L.p-1][+v][lang()]))}
 if(a==='role47'){stopAudio();L.run=0;L.role=v||'';L.open={};return keep()}
 if(a==='qsay47')return sayIt(L.qs[L.q].q.text)
 if(a==='pick47'){if(L.pick!=null)return;const q=L.qs[L.q];L.pick=+v;if(q.opts[+v]===q.q)L.hit++;else{L.miss.push(q.q);const j=q.q.row??q.q.ref;if(j!=null){wrong?.(L.i*3+j);save()}}keep();return sayIt(q.q.text)}
 if(a==='qnext47'){if(L.pick==null)return;stopAudio();window.mv75='next';L.q++;L.pick=null;return draw()}
 if(a==='again47'){L.qs=null;return go(5)}
 if(a==='start47'){const i=L.i,t=track();stopAudio();L.run=0;t.learn47??={};t.learn47[i]=true;mark58?.(syllabus[i].name+' · 수업');save();L=null;return launch(i,0)}
}
const keep=()=>{const y=sheet.scrollTop;draw(false);sheet.scrollTop=y}
document.head.insertAdjacentHTML('beforeend',`<style>
#sheet:has(.t47){position:fixed;inset:0;width:100%;height:100dvh;max-width:none;max-height:none;margin:0;border:0;border-radius:0;padding:0 clamp(12px,3vw,40px);background:#eef4f2;box-sizing:border-box;overflow:auto;transform:none}
#sheet:has(.t47) .shwrap{max-width:1180px;margin:0 auto;padding:0;min-height:100dvh}
#sheet:has(.t47) .shclose{position:fixed;top:10px;right:clamp(10px,3vw,36px);z-index:5;margin:0}
#sheet .t47{--a:#0d5f59;--soft:#dcebe7;--ink:#17322e;--sub:#4b625e;display:flex;flex-direction:column;min-height:100dvh;color:var(--ink);font-family:Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;text-align:left;line-height:1.5;word-break:keep-all;overflow-wrap:break-word}
#sheet .t47.kid47{--a:#b4502b;--soft:#fde8d6;--ink:#43230f;--sub:#75523c}#sheet:has(.kid47){background:#fff6ea}
#sheet .t47 :lang(ja){word-break:normal;word-break:auto-phrase;line-break:strict;overflow-wrap:anywhere;text-wrap:balance}#sheet .t47 .hint47{overflow-wrap:anywhere}#sheet .t47 .row47>div,#sheet .t47 .say47>div{min-width:0}
/* 일본어: 한자 획이 뭉치지 않는 굵기와 읽을 수 있는 크기의 읽는 법 */
#sheet .t47.ja47 :is(.use47,.say47,.row47,.mini47) strong{font-size:clamp(20px,1.7vw,23px);font-weight:600;line-height:1.95}@media(max-width:600px){#sheet .t47.ja47 .say47{gap:6px}#sheet .t47.ja47 .say47>div{padding:8px 10px}#sheet .t47.ja47 .say47 strong{font-size:19px;text-wrap:pretty}}#sheet .t47.ja47 rt{font-size:max(11px,.5em);line-height:1.1;letter-spacing:0}
#sheet .t47 :lang(ja),#sheet .t47.ja47 ruby{font-family:"Hiragino Sans","Yu Gothic UI","Noto Sans JP",sans-serif}
.t47 .top47{padding:14px 58px 10px 0}.t47 .top47>small{color:var(--sub);font-size:14px;margin-right:10px}.t47 .top47>b{font-size:20px}
.t47 .nav47{display:flex;gap:6px;margin-top:10px;margin-right:-58px;overflow-x:auto;scrollbar-width:none}.t47 .nav47 button{flex:1 1 0;min-width:max-content;display:flex;gap:6px;align-items:center;justify-content:center;background:#fff;border:0;border-radius:10px;padding:7px 10px;min-height:38px;font-size:14px;color:var(--sub);box-shadow:none}.t47 .nav47 i{font-style:normal;font-weight:700;color:var(--a)}.t47 .nav47 .on47{background:var(--a);color:#fff;font-weight:700}.t47 .nav47 .on47 i{color:#fff}
.t47 .body47{flex:1;padding:8px 0 16px;display:flex;flex-direction:column;justify-content:safe center}.t47 .two47{display:grid;grid-template-columns:1.05fr 1fr;gap:16px;align-items:stretch}
.t47 .pic47{display:flex;justify-content:center;gap:22px;background:var(--soft);border-radius:14px;padding:20px;margin-bottom:18px}.t47 .pic47 img{width:clamp(78px,10vw,132px);height:auto}.t47 .pic61t{margin-bottom:18px}.t47 .crp61.tiny47{margin:18px 0 0}.t47 .intro47+.card47{display:flex;flex-direction:column}.t47 .intro47+.card47 .row47{flex:1;align-items:center}.t47 .main47c{display:flex;flex-direction:column}
#sheet .t47 i.tail47{text-wrap:nowrap;white-space:nowrap;display:inline;margin:0;font:inherit;color:inherit;font-style:normal;font-weight:inherit!important}
.t47 .use47{border-top:1px solid #e3ebe9;margin-top:16px;padding-top:14px}.t47 .use47 small{font-size:14px;font-weight:700;color:var(--a)}.t47 .use47 p{display:flex;gap:10px;margin-top:8px;opacity:.72}.t47 .use47 p b{flex:none;width:26px;height:26px;border-radius:50%;background:#dfe7e5;color:var(--sub);display:grid;place-items:center;font-size:13px}.t47 .use47 .me47{opacity:1}.t47 .use47 .me47 b{background:var(--a);color:#fff}.t47 .use47 span{min-width:0}.t47 .use47 strong{display:block;font-size:17px;color:var(--ink);line-height:1.5}.t47 .use47 em{font-style:normal;color:var(--sub);font-size:15px}
.t47 .card47{background:#fff;border-radius:18px;padding:clamp(16px,2.2vw,28px);box-sizing:border-box;min-width:0}.t47 .card47>small,.t47 .line47>small{display:block;font-size:14px;font-weight:700;color:var(--a);margin:0 0 10px}
.t47 h2{margin:0 0 12px;font-size:clamp(21px,2.2vw,29px);line-height:1.5;letter-spacing:-.01em;text-wrap:pretty}.t47 p{margin:0;color:var(--sub);font-size:17px;line-height:1.6;text-wrap:pretty}
.t47 .big47{font-size:clamp(26px,3.1vw,40px);line-height:1.4;margin:0 0 6px}.t47.ja47 .big47{line-height:1.75}.t47 .big47.long47{font-size:clamp(21px,2.4vw,31px)}.t47.kid47 .big47.long47{font-size:clamp(23px,2.9vw,37px)}.t47 rt{font-size:.46em;color:var(--sub);font-weight:500}
.t47 .hint47{display:block;color:var(--sub);font-size:15px;line-height:1.5}.t47 .mean47{font-size:20px;color:var(--ink);margin:8px 0 14px}
.t47 .note47{background:var(--soft);border-radius:14px;padding:16px 18px;margin-top:16px}.t47 .note47 span{display:block;font-size:clamp(17px,1.45vw,19px);line-height:1.7;margin-bottom:8px;color:var(--ink);text-wrap:pretty}.t47 .note47 span:last-child{margin:0}
.t47 .btns47{display:flex;flex-wrap:wrap;gap:8px}.t47 button{cursor:pointer;font-family:inherit}.t47 .soft47,.t47 .pick47{background:var(--soft);color:var(--a);border:0;border-radius:12px;padding:9px 16px;min-height:44px;font-size:16px;font-weight:600;box-shadow:none;display:inline-flex;align-items:center;gap:6px}.t47 .pick47{background:var(--a);color:#fff}.t47 .link47{background:none;border:0;box-shadow:none;color:var(--a);font-weight:600;font-size:15px;padding:6px;min-height:36px}
.t47 .line47{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}.t47 .line47>small{margin:0}
.t47 .row47{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-top:1px solid #e3ebe9}.t47 .card47>small+.row47,.t47 .swap47 .row47{border:0}.t47 .row47 strong{display:block;font-size:clamp(18px,1.6vw,22px);line-height:1.5;font-weight:650}.t47.ja47 strong{line-height:1.85}.t47 .small47{padding:7px 0}.t47 .small47 strong{font-size:17px}.t47 .small47 p{font-size:15px}
.t47 .ear47{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:var(--soft);color:var(--a);display:grid;place-items:center;padding:0;box-shadow:none}
.t47 .swap47{border:1px solid #dbe6e3;border-radius:14px;padding:12px 16px;margin-bottom:12px}.t47 .swap47>p{font-weight:600;color:var(--ink)}.t47 .swap47 .row47{padding:8px 0 0}.t47 .peek47{width:100%;background:#fff;border:1.5px dashed var(--a);color:var(--a);border-radius:12px;min-height:48px;margin-top:8px;font-size:16px;box-shadow:none}.t47 .tip47{font-size:15px;margin-top:4px}
.t47 .talk47{display:flex;flex-direction:column;gap:10px;margin-top:12px}.t47 .say47{display:flex;align-items:center;gap:10px;max-width:82%;align-self:flex-start}.t47 .say47>b{flex:none;width:32px;height:32px;border-radius:50%;background:var(--a);color:#fff;display:grid;place-items:center;font-size:15px}.t47 .say47>div{background:#f1f6f5;border-radius:4px 16px 16px;padding:10px 16px;border:2px solid transparent}.t47 .right47{align-self:flex-end;flex-direction:row-reverse}.t47 .right47>b{background:#8a6a2f}.t47 .right47>div{background:#fbf4e4;border-radius:16px 4px 16px 16px}.t47 .now47>div{border-color:var(--a)}.t47 .say47 strong{display:block;font-size:clamp(17px,1.5vw,20px);line-height:1.5}.t47 .say47 p{font-size:15px}
.t47 .quiz47{display:flex;flex-direction:column;justify-content:center;gap:12px;min-height:min(420px,52dvh)}.t47 .quiz47>small{align-self:flex-start;margin-bottom:auto}.t47 .quiz47>strong{font-size:22px;text-align:center;margin-bottom:auto}.t47 .quiz47 .hear47{margin-bottom:auto}.t47 .quiz47 .hear47:has(+strong){margin-bottom:0}.t47 .quiz47 h2{margin-bottom:auto;font-size:clamp(23px,2.6vw,33px)}.t47 .hear47{align-self:center;background:var(--a);color:#fff;border:0;border-radius:18px;padding:18px 34px;font-size:20px;display:inline-flex;align-items:center;gap:8px}.t47 .mini47{display:grid;grid-template-columns:32px minmax(0,1fr);gap:2px 10px;background:#f1f6f5;border-radius:14px;padding:12px 16px}.t47 .mini47 b{color:var(--a)}.t47 .mini47 strong{font-size:20px;line-height:1.5}.t47 .mini47 p{grid-column:2}.t47 .mini47:last-child{margin-bottom:auto}
.t47 .opts47{display:flex;flex-direction:column;gap:10px;justify-content:center}.t47 .opts47 button{justify-content:flex-start;background:#fff;border:1.5px solid #cbdad6;border-radius:14px;color:var(--ink);min-height:58px;padding:10px 18px;font-size:20px;line-height:1.5;text-align:left;box-shadow:none;font-weight:500;white-space:normal}.t47.ja47 .opts47 button{line-height:1.8}.t47 .opts47 .yes47{background:#dff3e6;border-color:#2f8757}.t47 .opts47 .no47{background:#fdecea;border-color:#c4564b}.t47 .res47{color:var(--ink);font-weight:600}
.t47 .intro47 .soft47{margin-top:16px}.t47 .end47{max-width:720px;margin:0 auto;width:100%}.t47 .end47 .soft47{margin-top:14px}
.t47 .foot47{position:sticky;bottom:0;display:flex;justify-content:space-between;gap:10px;padding:10px 0 max(12px,env(safe-area-inset-bottom));background:linear-gradient(#eef4f200,#eef4f2 26%)}.t47.kid47 .foot47{background:linear-gradient(#fff6ea00,#fff6ea 26%)}.t47 .main47{background:var(--a);color:#fff;border:0;border-radius:14px;min-height:52px;padding:10px 34px;font-size:18px;font-weight:700;box-shadow:none}.t47 .foot47 .soft47{min-height:52px;background:#fff}
.t47.kid47 .row47 strong{font-size:clamp(21px,2vw,27px)}.t47.kid47 .note47 span{font-size:20px}.t47.kid47 .big47{font-size:clamp(31px,4vw,52px)}
#app .tasks30{grid-template-columns:repeat(4,minmax(0,1fr))!important}#app .tasks30 button{white-space:nowrap}
@media(max-width:859px){.t47 .two47{grid-template-columns:1fr;flex:none;gap:12px}.t47 .body47{justify-content:flex-start}.t47 .quiz47{min-height:150px}}
@media(max-width:599px){.t47 .tiny47{display:none}.t47 .pic47{padding:14px}.t47 .pic47 img{width:84px}.t47 .nav47 button{flex:none;padding:6px 10px;font-size:13px}.t47 .nav47 button:not(.on47) span{display:none}.t47 .nav47{gap:5px}.t47 .nav47 button:not(.on47){flex:1;min-width:0}.t47 .say47{max-width:100%}.t47 .say47>b{width:28px;height:28px;font-size:13px;align-self:flex-start;margin-top:8px}.t47 .main47{flex:1;padding:10px 16px}.t47 .foot47 .soft47{padding:9px 18px}.t47 .card47{border-radius:16px}.t47 .btns47 .soft47,.t47 .btns47 .pick47{padding:8px 12px;font-size:15px}#app .tasks30{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
</style>`)
return {open,act,kana,has:i=>!!T[i],plain,questions,talkRows,set:i=>{L={i,open:{},role:'',seen:0}}}
}
