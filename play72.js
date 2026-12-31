/* 놀이 광장 2: 유아와 초등을 위한 듣고 움직이는 놀이. 동작 이름은 72로 끝난다
   그림은 처음부터 있던 동화 그림(art51)을 쓴다. 틀린 낱말은 낱말장 복습으로 보낸다 */
window.play72=d=>{
const {btn,icon,shuffle}=d
/* [그림(pic74), 영어, 일본어, 우리말] */
const W=`red-apple apple りんご 사과|soccer-ball ball ボール 공|cat-face cat ねこ 고양이|dog-face dog いぬ 강아지|egg egg たまご 달걀|fish fish さかな 물고기|billed-cap hat ぼうし 모자|lion lion ライオン 사자|crescent-moon moon つき 달|nose nose はな 코|tangerine orange オレンジ 오렌지|rabbit-face rabbit うさぎ 토끼|sun sun たいよう 해|deciduous-tree tree き 나무|umbrella umbrella かさ 우산|package box はこ 상자|blue-book book ほん 책|candy candy あめ 사탕|running-shoe shoes くつ 신발|star star ほし 별|watermelon watermelon すいか 수박|octopus octopus たこ 문어|bird bird とり 새|rainbow rainbow にじ 무지개|blossom flower はな 꽃|mountain mountain やま 산|crocodile crocodile わに 악어|school school がっこう 학교|cooked-rice rice ごはん 밥|alarm-clock clock とけい 시계|elephant elephant ぞう 코끼리|train train でんしゃ 기차|door door ドア 문|bus bus バス 버스|grapes grapes ぶどう 포도|bread bread パン 빵|musical-keyboard piano ピアノ 피아노|glass-of-milk milk ぎゅうにゅう 우유|banana banana バナナ 바나나|bear bear くま 곰|bell bell すず 종|butterfly butterfly ちょう 나비|cow cow うし 소|fox fox きつね 여우|frog frog かえる 개구리|giraffe giraffe きりん 기린|key key かぎ 열쇠|balloon balloon ふうせん 풍선|carrot carrot にんじん 당근|chair chair いす 의자|duck duck あひる 오리|horse-face horse うま 말|turtle turtle かめ 거북이|snail snail かたつむり 달팽이|snowman-without-snow snowman ゆきだるま 눈사람|airplane airplane ひこうき 비행기|bicycle bicycle じてんしゃ 자전거|house house いえ 집|pencil pencil えんぴつ 연필|tomato tomato トマト 토마토`.split('|').map(x=>{const [p,e,j,...k]=x.split(' ');return {p,e,j,k:k.join(' ')}})
/* 움직임 놀이: 몸으로 따라 하며 말을 배운다 */
const M=[['손뼉을 쳐요','Clap your hands!','てを たたいて！','clapping-hands'],['펄쩍 뛰어요','Jump up high!','ジャンプして！','person-running'],['코를 만져요','Touch your nose!','はなを さわって！','nose'],['눈을 감아요','Close your eyes!','めを とじて！','eye'],['손을 흔들어요','Wave your hand!','てを ふって！','waving-hand'],['앉아요','Sit down!','すわって！','chair'],['일어서요','Stand up!','たって！','person-standing'],['손을 들어요','Raise your hand!','てを あげて！','raised-hand'],['귀를 만져요','Touch your ears!','みみを さわって！','ear'],['조용히 해요','Be quiet!','しずかに して！','shushing-face'],['발을 만져요','Touch your feet!','あしを さわって！','foot'],['제자리에서 걸어요','Walk in place!','そのばで あるいて！','person-walking'],['빙글 돌아요','Turn around!','くるっと まわって！','@rb5']]
const RB={'clapping-hands':'rb2','person-running':'rb1',nose:'rb6','waving-hand':'rb4',chair:'rb3','person-standing':'rb0','raised-hand':'rb4','person-walking':'rb1','@rb5':'rb5'}
/* 낱말 기차: 순서대로 이으면 문장이 된다 [우리말, 영어 조각, 일본어 조각] */
const T=[['나는 고양이가 좋아요.','I like cats','ねこが すき です'],['사과 주세요.','An apple please','りんごを ください'],['개가 뛰어요.','The dog runs','いぬが はしる'],['저는 배고파요.','I am hungry','おなかが すいた'],['이건 내 책이에요.','This is my book','これは わたしの ほん です'],['같이 놀자.','Let’s play together','いっしょに あそぼう'],['해가 밝아요.','The sun is bright','たいようが あかるい です'],['우유를 마셔요.','I drink milk','ぎゅうにゅうを のみます'],['내 모자 어디 있어?','Where is my hat','わたしの ぼうしは どこ'],['꽃이 예뻐요.','The flowers are pretty','はなが きれい です'],['버스가 와요.','Here comes the bus','バスが きます'],['나는 수영할 수 있어.','I can swim well','わたしは およげます'],['오늘은 비가 와요.','It is raining today','きょうは あめ です'],['공을 던져 줘.','Throw me the ball','ボールを なげて'],['학교에 걸어가요.','I walk to school','がっこうへ あるいて いきます']]
const N=[['mole','두더지 친구','들은 낱말을 든 친구를 톡!','woods16'],['simon','토끼 가라사대','‘토끼 가라사대’가 나올 때만 움직여요','more13'],['flip','짝꿍 카드','같은 그림 두 장을 찾아요','rooms13'],['bingo','그림 빙고','듣고 표시해서 한 줄을 만들어요','fields13'],['shop','심부름 가게','들은 물건을 순서대로 담아요','rooms13b'],['train','낱말 기차','낱말을 이어 문장을 만들어요','fields13b']]
let G=null,timer=0,from=''
/* 들어온 곳. 빈칸이면 놀이 광장 목록 */
const leaveTo=()=>{clearTimeout(timer);G=null;const to=from;from='';d.go(to||'play72')}
const jp=()=>d.S().lang==='ja',say=x=>jp()?x.j:x.e,kid=()=>d.S().age===0,up=()=>d.S().age>1||d.S().up71
const pic=(x,c='')=>'<img class="wp72 '+c+'" src="./pic74/'+x.p+'.webp" alt="" draggable="false">'
/* 사용자가 만든 4차 그림(pic75): an 동물 친구, aj 기뻐서 뛰는 모습, rb 토끼 동작, pr 소품 */
const P=(n,c='')=>'<img class="'+c+'" src="./pic75/'+n+'.webp" alt="" draggable="false">'
const speak=(t,then)=>d.speak(t,then)
const tell=()=>{if(!G)return;const q=G.q;if(G.k==='simon')return speak(q.text);if(G.k==='shop')return speak(q.want.map(say).join(jp()?'、':', '));if(G.k==='train')return speak(q.full);if(q?.x)speak(say(q.x))}
const pool=()=>{const n=kid()?20:W.length;return shuffle(kid()?W.filter(x=>/^(apple|ball|cat|dog|egg|fish|hat|lion|moon|bear|rabbit|sun|star|bird|flower|bus|banana|duck|balloon|house)$/.test(x.e)):W.slice()).slice(0,n)}
const LEN={mole:8,simon:8,flip:1,bingo:1,shop:5,train:5}
function start(k){clearTimeout(timer);if(d.page()!=='play72')from=d.page();else if(!G)from='';G={k,i:0,hit:0,miss:[],n:LEN[k],combo:0,lock:false};
 if(k==='flip'){const m=kid()?3:up()?8:6,w=pool().slice(0,m);G.cards=shuffle(w.flatMap((x,i)=>[{x,i,f:0},{x,i,f:kid()?0:1}]));G.open=[];G.done=[];G.tries=0}
 else if(k==='bingo'){G.w=pool().slice(0,9);G.on=[];G.call=shuffle(G.w.slice());ask()}
 else {G.bag=pool();if(k==='simon')G.bag=shuffle(M.slice());if(k==='train')G.bag=shuffle(T.slice(0,kid()?6:T.length));ask()}
 d.go('play72');if(k!=='flip')setTimeout(tell,350)}
function ask(){
 const k=G.k,b=G.bag;G.lock=false;G.mark=null
 if(k==='mole'){const x=b[G.i%b.length],m=kid()?3:up()?6:4;G.q={x,o:shuffle([x,...shuffle(b.filter(y=>y!==x)).slice(0,m-1)]),f:shuffle([0,1,2,3,4,5,6,7])}}
 if(k==='simon'){const m=b[G.i%b.length],go=G.i<2||Math.random()<.65,t=jp()?m[2]:m[1];G.q={m,go,text:go?(jp()?'うさぎさんが いいました。':'Rabbit says, ')+t:t}}
 if(k==='bingo'){const x=G.call.pop();G.q=x?{x}:null}
 if(k==='shop'){const n=Math.min(kid()?1+(G.i>2):2+(G.i>1)+(up()?1:0),4),w=shuffle(b.slice()).slice(0,kid()?4:8);G.q={want:w.slice(0,n),o:shuffle(w),got:[]}}
 if(k==='train'){const r=b[G.i%b.length],a=(jp()?r[2]:r[1]).split(' ');let o=shuffle(a.map((t,i)=>({t,i})));if(o.every((x,i)=>x.i===i))o.reverse();G.q={ko:r[0],a,o,put:[],full:a.join(jp()?' ':' ')+(jp()?'。':/^Where/.test(a[0])?'?':'.')}}
}
const good=()=>{G.hit++;G.combo++},bad=x=>{G.combo=0;if(x&&!G.miss.includes(x)){G.miss.push(x);d.miss(x.e,x.j)}}
function next(ms=900){G.lock=true;d.render();clearTimeout(timer);const me=G;timer=setTimeout(()=>{if(G!==me||d.page()!=='play72')return;G.i++;if(G.i>=G.n)return finish();ask();d.render();tell()},ms)}
function finish(){clearTimeout(timer);G.end=true;G.coin=d.earn(2);d.log(G.hit||3);d.render()}
function act(a,v){
 const n=+v
 if(a==='menu72'){clearTimeout(timer);G=null;from='';return d.go('play72')}
 if(a==='quit72')return leaveTo()
 if(a==='start72')return start(v)
 if(a==='hear72')return tell()
 if(!G||G.lock||G.end)return
 if(a==='mole72'){const x=G.q.o[n];G.mark=n;x===G.q.x?good():bad(G.q.x);if(x!==G.q.x)speak(say(G.q.x));return next(x===G.q.x?800:1500)}
 if(a==='simon72'){const ok=(v==='go')===G.q.go;G.mark=ok?1:0;ok?good():bad();return next(1300)}
 if(a==='flip72'){
  const c=G.cards[n];if(G.open.includes(n)||G.done.includes(c.i))return;G.open.push(n);speak(say(c.x))
  if(G.open.length===2){G.tries++;const [p,q]=G.open.map(i=>G.cards[i]);G.lock=true;d.render();const me=G;timer=setTimeout(()=>{if(G!==me)return;if(p.i===q.i){G.done.push(p.i);G.hit++}G.open=[];G.lock=false;if(G.done.length===G.cards.length/2)return finish();d.render()},p.i===q.i?600:1100);return}
  return d.render()}
 if(a==='bingo72'){
  const x=G.w[n];if(G.on.includes(n))return
  if(x!==G.q.x){bad(G.q.x);G.mark=n;d.render();return tell()}
  G.mark=null;G.on.push(n);G.hit++;const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],w=L.filter(l=>l.every(i=>G.on.includes(i))).length
  if(w>=(kid()?1:2)||G.on.length===9){G.lines=w;return finish()}
  ask();d.render();return setTimeout(tell,300)}
 if(a==='shop72'){
  const x=G.q.o[n],want=G.q.want[G.q.got.length];if(G.q.got.includes(x))return
  if(x!==want){bad(want);G.mark=n;d.render();return tell()}
  G.mark=null;G.q.got.push(x);if(G.q.got.length===G.q.want.length){good();return next(1000)}return d.render()}
 if(a==='train72'){
  const q=G.q,x=q.o[n];if(q.put.includes(x))return
  if(x.t!==q.a[q.put.length]){G.combo=0;q.slip=true;G.mark=n;return d.render()}
  G.mark=null;q.put.push(x);if(q.put.length===q.a.length){if(!q.slip)good();speak(q.full);return next(2200)}return d.render()}
}
const label=x=>'<b lang="'+(jp()?'ja':'en')+'">'+say(x)+'</b>'
function board(){
 const q=G.q,k=G.k,cls=n=>G.mark===n?' no72':''
 if(k==='mole'){const fresh=!q.seen;q.seen=true;return '<div class="holes72 h'+q.o.length+(fresh?' in72':'')+'">'+q.o.map((x,n)=>'<button type="button" class="hole72'+(G.lock&&x===q.x?' ok72':cls(n))+'" style="--d:'+n*.09+'s" data-a="mole72:'+n+'" aria-label="'+x.k+'">'+P((G.lock&&x===q.x?'aj':'an')+q.f[n],'fr76')+P('pr-mound','mnd76')+'<span>'+pic(x)+(kid()?'':label(x))+'</span></button>').join('')+'</div>'}
 if(k==='simon')return '<div class="simon72">'+P(G.lock?(q.go?RB[q.m[3]]||'rb0':'rb7'):'rb0','fr76')+'<div class="say72">'+(kid()&&!G.lock&&d.ready()?'<b>잘 들어 봐요!</b>':'<b lang="'+(jp()?'ja':'en')+'">'+q.text+'</b>')+'<small>'+(G.lock?q.m[0]+(q.go?' · 토끼가 말했으니 따라 해요':' · 토끼가 말하지 않았으니 멈춰요'):'‘'+(jp()?'うさぎさんが いいました':'Rabbit says')+'’가 들리면 따라 하고, 안 들리면 멈춰요')+'</small></div>'+(G.lock?'<strong class="'+(G.mark?'y72':'n72')+'">'+(G.mark?'맞았어요!':'앗, 속았다!')+'</strong>':'<div class="two72">'+btn((q.m[3][0]==='@'?P(q.m[3].slice(1)):'<img src="./pic74/'+q.m[3]+'.webp" alt="">')+'<b>따라 해요</b>','simon72:go','go72')+btn('<img src="./pic74/raised-hand.webp" alt=""><b>멈춰요</b>','simon72:no','stop72')+'</div>')+'</div>'
 if(k==='flip')return '<div class="cards72 c'+G.cards.length+'">'+G.cards.map((c,n)=>{const o=G.open.includes(n)||G.done.includes(c.i);return '<button type="button" class="'+(o?'open72':'')+(G.done.includes(c.i)?' ok72':'')+'" data-a="flip72:'+n+'" aria-label="'+(o?c.x.k:'뒤집힌 카드')+'">'+(o?(c.f?'<b lang="'+(jp()?'ja':'en')+'">'+say(c.x)+'</b>':pic(c.x)):P('pr-back','back72'))+'</button>'}).join('')+'</div>'
 if(k==='bingo')return '<div class="bingo72">'+G.w.map((x,n)=>'<button type="button" class="'+(G.on.includes(n)?'on72':cls(n))+'" data-a="bingo72:'+n+'" aria-label="'+x.k+'">'+pic(x)+(kid()?'':label(x))+(G.on.includes(n)?P('pr-stamp','stp76'):'')+'</button>').join('')+'</div>'
 if(k==='shop')return '<div class="shop72"><div class="bag72">'+P(q.got.length===q.want.length?'pr-bagfull':'pr-bag','bsk76')+q.want.map((_,i)=>q.got[i]?pic(q.got[i]):'<i class="slot72">'+(i+1)+'</i>').join('')+'</div><div class="shelf72">'+q.o.map((x,n)=>'<button type="button" class="'+(q.got.includes(x)?'gone72':cls(n))+'" data-a="shop72:'+n+'" aria-label="'+x.k+'">'+pic(x)+(kid()?'':label(x))+'</button>').join('')+'</div></div>'
 return '<div class="rail72"><p>'+q.ko+'</p><div class="cars72">'+P('pr-train','eng76')+q.a.map((_,i)=>'<span class="'+(q.put[i]?'full72':'')+'" lang="'+(jp()?'ja':'en')+'">'+(q.put[i]?.t||'')+'</span>').join('')+P('pr-tail','eng76')+'</div><div class="load72">'+q.o.map((x,n)=>'<button type="button" lang="'+(jp()?'ja':'en')+'" class="'+(q.put.includes(x)?'gone72':cls(n))+'" data-a="train72:'+n+'">'+x.t+'</button>').join('')+'</div></div>'
}
const ASK={mole:'들은 낱말을 든 친구를 찾아요',simon:'토끼 말을 잘 들어요',flip:'같은 짝을 찾아요',bingo:'들은 그림에 별을 붙여요',shop:'들은 차례대로 담아요',train:'낱말을 차례대로 태워요'}
function view(){
 if(!G)return '<div class="menu72x"><header>'+btn(icon('close'),'lang59','icon','놀이 닫기')+'<div><h1>놀이 광장</h1><p>듣고, 움직이고, 찾으면서 '+(jp()?'일본어':'영어')+'와 친해져요.</p></div></header><div class="list72">'+N.map(([k,n,s,b])=>btn('<i class="bg72 gm76 '+b+'">'+P(({mole:'an2',simon:'rb1',flip:'pr-back',bingo:'pr-stamp',shop:'pr-bagfull',train:'pr-train'})[k])+'</i><b>'+n+'</b><small>'+s+'</small>','start72:'+k)).join('')+'</div>'+d.old()+'</div>'
 const info=N.find(x=>x[0]===G.k)
 if(G.end){const all=G.k==='flip'?G.cards.length/2:G.k==='bingo'?G.on.length:G.n,s=G.k==='flip'?(G.tries<=all*1.6?3:G.tries<=all*2.6?2:1):G.k==='bingo'?(G.miss.length?2:3):G.hit>=all*.9?3:G.hit>=all*.6?2:1
  return '<div class="game72 '+info[3]+'"><div class="end72">'+btn(icon('close'),'quit72','icon out72','놀이 닫기')+'<div class="stars72">'+[0,1,2].map(i=>'<i class="'+(i<s?'on72':'')+'">★</i>').join('')+'</div>'+P((s>1?'aj':'an')+({mole:1,simon:0,flip:3,bingo:7,shop:2,train:4})[G.k],'win76')+'<h1>'+['다시 하면 더 잘할 수 있어요','아주 잘했어요!','완벽해요!'][s-1]+'</h1><p>'+(G.k==='flip'?all+'쌍을 '+G.tries+'번 만에 찾았어요':G.k==='bingo'?G.lines+'줄 빙고!':all+'개 가운데 '+G.hit+'개를 맞혔어요')+'</p>'+(G.miss.length?'<div class="miss72"><small>한 번 더 들어 봐요</small>'+G.miss.slice(0,5).map((x)=>'<button type="button" data-a="say72:'+W.indexOf(x)+'">'+pic(x)+label(x)+'</button>').join('')+'</div>':'')+(G.coin||'')+'<div class="two72">'+btn('한 번 더','start72:'+G.k,'go72')+btn('다른 놀이','menu72','stop72')+'</div></div></div>'}
 return '<div class="game72 '+info[3]+(kid()?' kid72':'')+'"><div class="top72">'+btn(icon('close'),'quit72','icon','놀이 닫기')+'<b>'+info[1]+'</b><span>'+(G.k==='flip'?'★ '+G.done.length:G.k==='bingo'?'★ '+G.on.length:(G.i+1)+' / '+G.n)+'</span></div>'+(G.k==='flip'?'':'<div class="prog72"><i style="width:'+(G.k==='bingo'?G.on.length/9:G.i/G.n)*100+'%"></i></div>')+'<div class="ask72"><span>'+(!d.ready()&&(G.k==='mole'||G.k==='bingo')&&G.q?.x?'‘'+G.q.x.k+'’ 그림을 찾아요':!d.ready()&&G.k==='shop'?G.q.want.map(x=>x.k).join(' → ')+' 차례로 담아요':ASK[G.k])+'</span>'+(G.k==='flip'||G.k==='train'?'':btn(icon('sound',24)+'다시 듣기','hear72','hear72'))+(G.combo>2?'<em>'+G.combo+'번 연속!</em>':'')+'</div>'+board()+'</div>'
}
/* 브라우저 뒤로 가기: 목록에서 시작한 놀이는 목록으로 */
const back=()=>{if(!G||from)return false;clearTimeout(timer);G=null;return true}
return {view,back,act:(a,v)=>a==='say72'?speak(say(W[+v])):act(a,v),leave:()=>{clearTimeout(timer);G=null},words:W}
}
