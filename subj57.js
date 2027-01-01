/* 영어, 과학, 사회 수업 틀. 자료는 eng57-*.js, sci57-*.js, soc57-*.js 의 SUBJ57[번호] 배열
   번호 = 과목(1 영어, 3 과학, 5 사회)*100 + 학년(0~11)*2 + 학기(0,1)
   영어: {n:단원, s:그림, h:여는 말, w:[[낱말,뜻]], p:[[표현 이름,설명,[[예문,번역]]]], t:글 제목, r:[[문장,번역]], q:[[질문,답,오답,오답,풀이]], e:[쓰기 과제,예시 글,번역,[확인할 점]]}
         예문의 [답/오답/오답] 은 빈칸 문제가 된다
   과학·사회: {n, s, h, k:[[개념,설명,예]], v:[[용어,뜻]], a:[탐구 질문 또는 자료 제목,[순서],그림(flow|vs|bar|web),알게 된 점], t:글 제목, r:[문단], q:[[질문,답,오답,오답,풀이]] 6개} */
window.SUBJ57??={}
/* 구조 그림이 설명하는 개념의 차례(없으면 첫 개념) */
const DIA57={'s314.4':2,'s315.4':1,'s304.4':1,'s305.4':2,'s306.4':1,'s308.4':1,'s309.4':1,'s310.4':1,'s311.4':1,'s304.1':1,'s306.2':1,'s309.2':1,'s310.2':1,'s312.0':1,'s313.0':1,'s313.1':1,'s316.1':2,'s320.0':2,'s321.2':2,'s322.0':1}
const PIC57={apple:'🍎',bear:'🐻',cat:'🐱',duck:'🦆',egg:'🥚',fish:'🐟',goat:'🐐',hat:'🎩',ball:'⚽',book:'📖',bag:'🎒',pen:'🖊️',pig:'🐷',sun:'☀️',sock:'🧦',milk:'🥛',red:'🔴',blue:'🔵',yellow:'🟡',green:'🟢',white:'⚪',black:'⚫',color:'🌈',car:'🚗',hello:'👋',friend:'🧑‍🤝‍🧑',morning:'🌅',school:'🏫',one:'1️⃣',two:'2️⃣',three:'3️⃣',four:'4️⃣',five:'5️⃣',six:'6️⃣',candle:'🕯️',cake:'🎂',dog:'🐶',lion:'🦁',monkey:'🐵',rabbit:'🐰',bird:'🐦',big:'🐘',small:'🐜',fast:'🐆',hand:'✋',nose:'👃',eye:'👁️',ear:'👂',mouth:'👄',foot:'🦶',touch:'👆',clap:'👏',happy:'😊',sad:'😢',angry:'😠',tired:'😩',hungry:'🍽️',sleepy:'😴',scared:'😨',excited:'🤩',teacher:'👩‍🏫',pencil:'✏️',ruler:'📏',chair:'🪑',notebook:'📓',scissors:'✂️',pizza:'🍕',carrot:'🥕',grape:'🍇',soccer:'⚽',music:'🎵',sweet:'🍬',swim:'🏊',bike:'🚲',jump:'🤸',sing:'🎤',draw:'🎨',park:'🌳',movie:'🎬',box:'📦',sofa:'🛋️',week:'📅',time:'⏰',breakfast:'🥣',lunch:'🍱',dinner:'🍲',window:'🪟',bathroom:'🚻',beach:'🏖️',sandcastle:'🏰',dollar:'💵',homework:'📝',read:'📖',hospital:'🏥',trip:'✈️',camp:'🏕️',plan:'📅',exercise:'🏃',healthy:'💪',heavy:'🏋️',strong:'💪',temple:'🛕',firefighter:'🧑‍🚒',smoke:'💨',universe:'🌌',award:'🏅',compass:'🧭',treasure:'💎',diary:'📔',insect:'🐞',vegetable:'🥬',vote:'🗳️',letter:'✉️',language:'🗣️',reporter:'🎙️',audience:'👥',stage:'🎭'}
/* 초등 영어에서 스티커를 붙이는 낱말(같은 낱말이라도 중·고등에서는 뜻이 달라 붙이지 않는다).  낱말:pic74 파일 이름, 뜻에 따라 그림이 다르면 낱말=뜻:파일 이름. wd- 로 시작하는 것은 사용자가 만든 8차 그림 */
const ART57=Object.fromEntries('mom:woman dad:man baby:baby grandma:old-woman house:house banana:banana orange:tangerine toy:wd-toy doll:wd-doll bye:waving-hand star:star heart:growing-heart find:magnifying-glass-tilted-left hot:fire cold:ice tree:deciduous-tree flower:blossom bench:seat see:eyes shirt:t-shirt pants:jeans socks:socks shoes:running-shoe coat:coat bus:bus train:train ship:ship plane:airplane drum:drum piano:musical-keyboard guitar:guitar loud:speaker-high-volume listen:ear song:microphone kitchen:woman-cook door:door bed:bed rice:cooked-rice bread:bread water:droplet juice:beverage-box night:night-with-stars moon:crescent-moon teeth:mouth brush:toothbrush wash:soap story:open-book birthday:birthday-cake present:wrapped-gift crayon:crayon run:person-running library:b-library walk:person-walking quiet:shushing-face rule:clipboard help:handshake sunny:sun rainy:cloud-with-rain cloudy:cloud windy:wind-face snowy:snowflake umbrella:umbrella weather:rainbow sorry:person-bowing thank:growing-heart late:alarm-clock gift:wrapped-gift watch:television sleep:sleeping-face clean:soap cook:woman-cook glove:gloves cheese:cheese-wedge tomato:tomato cut:scissors go+to+bed:bed spicy:hot-pepper delicious:pot-of-food soup:steaming-bowl station:b-station warm:scarf dark:night-with-stars country:world-map speak:speaking-head science:test-tube art:artist-palette fall:fallen-leaf order:receipt glass:glass-of-milk noodles:steaming-bowl drink:beverage-box expensive:money-bag buy:shopping-bags pay:credit-card glasses:glasses headache:face-with-thermometer fever:thermometer medicine:pill date:spiral-calendar month:calendar festival:party-popper contest:sports-medal invite:love-letter think:thinking-face idea:light-bulb vacation:beach-with-umbrella earth:globe-showing-asia-australia trash:wastebasket plant:seedling scientist:microscope vet:dog-face director:movie-camera invent:hammer-and-wrench bookstore:books shape:puzzle-piece school:school family:house ride:bicycle soccer:soccer-ball yummy:cookie play:playground-slide robot:wd-robot flashlight:wd-flashlight tent:wd-tent violin:wd-violin blanket:wd-blanket eraser:wd-eraser glue:wd-glue desk:wd-desk board:wd-board table:wd-table pear:wd-pear elevator:wd-elevator stairs:wd-stairs flag:wd-flag recycle:wd-recycle plastic:wd-plastic pond:wd-pond grandpa:wd-grandpa sister:wd-sister brother:wd-brother uncle:wd-uncle aunt:wd-aunt nurse:wd-nurse driver:wd-driver clerk:wd-clerk classmate:wd-classmate meet:wd-meet curly:wd-curly tall:wd-tall stomachache:wd-stomachache rest:wd-rest thirsty:wd-thirsty worried:wd-worried busy:wd-busy full:wd-full push:wd-push open:wd-open borrow:wd-borrow feed:wd-feed catch:wd-catch wear:wd-wear spill:wd-spill wing:wd-wing corner:wd-corner in:wd-in on:wd-on under:wd-under between:wd-between long:wd-long short:wd-short heavier:wd-heavier bring:wd-bring future:wd-future circle:wd-circle square:wd-square triangle:wd-triangle up:wd-up down:wd-down left:wd-left right:wd-right living+room:wd-living taller:giraffe get+up:wd-getup turn+off:wd-turnoff next+to:wd-nextto inside:wd-in save:wd-tap straight=곧은:wd-straight straight=똑바로:wd-up round:soccer-ball he:man she:woman like:growing-heart cold=감기:sneezing-face'.split(' ').map(x=>{const [w,p]=x.split(':');return [w.replaceAll('+',' '),p]}))
window.make57=(d,ix,H)=>{
const {say,act,askq,toq,list,card,vocab,graph,read,quote,glue,paginate,shuffle,esc,last}=H
const P61=window.pic61,K61=H.key61,scene=s=>H.scene(s,K61,d.t),near=i=>P61?.crop(K61,i)||d.s.split(' ')[i%d.s.split(' ').length]
const g=(ix%100)>>1,sub=Math.floor(ix/100),soft=g<4,polite=(a,b)=>soft?a:b

const part=(a,n)=>a.reduce((o,x,i)=>{if(i%n)o.at(-1).push(x);else o.push([x]);return o},[])
/* 틀린 보기는 정답과 길이가 비슷한 것부터 고른다. 정답만 유난히 길면 읽지 않고도 맞힐 수 있기 때문 */
const other=(a,i,n=2)=>{const L=String(a[i]).length,s=shuffle(a.filter((x,j)=>j!==i&&x!==a[i])).sort((x,y)=>Math.abs(String(x).length-L)-Math.abs(String(y).length-L));return n<2||s.length<=n?s.slice(0,n):[s[0],...shuffle(s.slice(1,n+2)).slice(0,n-1)]},lone=(a,i)=>{const L=String(a[i]).length;return L>12&&L>1.45*Math.max(...a.filter((_,j)=>j!==i).map(x=>String(x).length))}
if(sub===1){
 /* ---------- 영어 ---------- */
 const right=x=>x.replace(/\[([^\]/]+)[^\]]*\]/g,'$1'),hole=x=>x.replace(/\[[^\]]+\]/,'<b class="gap57">?</b>'),alts=x=>x.match(/\[([^\]]+)\]/)?.[1].split('/')
 const en=(x,cls='')=>'<span class="en57 '+cls+'" role="button" tabindex="0" data-en="'+esc(right(x))+'">'+esc(right(x)).replace(/ (\S{1,7})$/,'\u00a0$1')+'</span>'
 const words=a=>'<div class="word57">'+a.map(([w,m])=>'<div role="button" tabindex="0" data-en="'+esc(w)+'">'+(ix%100<12&&(ART57[w+'='+m]||ART57[w])?'<i><img class="img46" src="./pic74/'+(ART57[w+'='+m]||ART57[w])+'.webp" alt=""></i>':PIC57[w]?'<i>'+PIC57[w]+'</i>':'')+'<b>'+esc(w)+'</b><span>'+m+'</span></div>').join('')+'</div>'
 const pair=([x,k])=>'<p>'+en(x)+'<small>'+glue(k)+'</small></p>',pairs=a=>'<div class="pair57">'+a.map(pair).join('')+'</div>'
 const whole='<div class="read46 full46 full57">'+part(d.r,g<6?2:3).map(x=>'<p>'+x.map(y=>esc(y[0])).join(' ')+'</p>').join('')+'</div>'
 const ex=d.p.flatMap(p=>p[2]),gaps=ex.filter(x=>alts(x[0])),W=d.w.map(x=>x[0]),K=d.w.map(x=>x[1]),RK=d.r.map(x=>x[1]),RE=d.r.map(x=>x[0])
 const blank=([x,k])=>{const a=alts(x);return ['빈칸에 알맞은 말은?','<div class="pair57"><p><span class="en57">'+hole(esc(x)).replace(/&#39;/g,'’')+'</span><small>'+glue(k)+'</small></p></div>',[a[0],...a.slice(1,3)],right(x)+' · '+k]}
 const full=([x,k])=>{const a=alts(x);return ['우리말에 맞는 영어 문장은?',quote(k),a.slice(0,3).map(y=>x.replace(/\[[^\]]+\]/,y)),'‘'+a[0]+'’'+(/[aeiouAEIOU]$/.test(a[0])?'를':'을')+' 써서 ‘'+right(x)+'’라고 해요.']}
 const toKo=i=>['다음 낱말의 뜻은?','<b class="tit46 en57">'+esc(W[i])+'</b>',[K[i],...other(K,i)],W[i]+' · '+K[i]],toEn=i=>['‘'+K[i]+'’'+(last((K[i].match(/[가-힣](?=[^가-힣]*$)/)||['가'])[0])?'을':'를')+' 뜻하는 영어 낱말은?','<b class="tit46">'+K[i]+'</b>',[W[i],...other(W,i)],W[i]+' · '+K[i]]
 const hear=i=>['소리를 듣고 알맞은 낱말을 골라요.','<b class="tit46">🎧</b>',[W[i],...other(W,i)],'들려준 낱말은 ‘'+W[i]+'’, 뜻은 ‘'+K[i]+'’예요.',W[i],'en']
 const mean=i=>['다음 문장의 뜻으로 알맞은 것은?','<div class="pair57"><p>'+en(RE[i])+'</p></div>',[RK[i],...other(RK,i)],RE[i]+' · '+RK[i]],line=i=>['다음 뜻에 맞는 문장은?',quote(RK[i]),[RE[i],...other(RE,i)],RE[i]+' · '+RK[i]]
 const toAsk=(q,why)=>({z:3,board:q[1],words:q[0],options:q[2],yes:'맞아요. '+why,no:q[2].slice(1).map(()=>'다시 생각해 봐요. '+why)})
 const [task,model,ko,checks]=d.e,mark=x=>x+(/[.!?]$/.test(x)?'':'.')
 const L1={name:'낱말 익히기',goal:'이 단원에 나오는 낱말 '+W.length+'개를 듣고 말하고 읽어요.',plan:list('낱말을 듣고 따라 말해요','뜻과 낱말을 짝지어요','소리 내어 세 번 읽어요'),steps:[
  say(0,scene(d.s)+'<b class="tit46">'+esc(d.t)+'</b>',d.h),
  ...part(d.w,4).map((x,i)=>({...say(1,words(x),(i?'다음 낱말이에요. ':'오늘 배울 낱말이에요. ')+'한 번 듣고 따라 말해 보세요. 낱말을 누르면 다시 들을 수 있어요.'),en:x.map(y=>y[0])})),
  {...say(1,'<b class="cap57">문장에서 만나요</b>'+pairs(ex.slice(0,3)),'배운 낱말은 이런 문장에서 만나요. 표현은 다음 시간에 자세히 배워요. 지금은 소리만 따라 해 보세요.'),en:ex.slice(0,3).map(y=>right(y[0]))},
  toAsk(toKo(0),W[0]+'의 뜻은 ‘'+K[0]+'’예요.'),toAsk(toEn(3),'‘'+K[3]+'’는 '+W[3]+'예요.'),toAsk(toKo(5),W[5]+'의 뜻은 ‘'+K[5]+'’예요.'),
  act(4,words(d.w),'낱말을 하나씩 짚으며 소리 내어 읽어 보세요. 뜻을 손으로 가리고 떠올려 보면 더 오래 기억해요.'),
  say(5,words(d.w),'오늘 배운 낱말이에요. 뜻이 바로 떠오르지 않는 낱말은 한 번 더 눌러 들어 보세요.')],
  how:['낱말을 소리 내어 읽어요.','첫 글자와 끝 글자를 살펴봐요.','그림이나 장면을 떠올려요.'],
  set:[...W.map((_,i)=>[()=>i%2?toKo(i):toEn(i),1]),...[0,2,4,6].filter(i=>W[i]).map(i=>[()=>hear(i),1])],num:10,hw:'낱말 카드 '+W.length+'장을 만들어 앞면에 영어, 뒷면에 뜻을 쓰고 하루에 두 번 넘겨 보세요.'}
 const L2={name:'표현 배우기',goal:d.p.map(x=>x[0]).join(' · '),plan:list(...d.p.map(x=>x[0])),steps:[
  say(0,pairs([ex[0]]),polite('이 문장은 언제 쓸까요? 우리말 뜻을 보고 떠올려 봐요. 오늘은 이런 문장을 스스로 만들어 봐요.','이 문장이 어떤 상황에 쓰이는지 떠올려 보세요. 오늘은 이런 문장을 직접 만들어 봅시다.')),
  ...d.p.map(([h,x,e])=>({...say(1,'<b class="cap57">'+glue(h)+'</b>'+pairs(e),x),en:e.map(y=>right(y[0]))})),
  ...(d.p.length%2?[]:[say(2,'<b class="cap57">자주 틀려요</b><div class="miss57">'+gaps.slice(0,gaps.slice(0,4).reduce((n,[x])=>n+right(x).length,0)>120?3:4).map(([x])=>{const a=alts(x);return '<p><s>'+esc(x.replace(/\[[^\]]+\]/,a[1]))+'</s><b>'+esc(right(x))+'</b></p>'}).join('')+'</div>','많이 틀리는 문장이에요. 줄이 그어진 문장이 왜 틀렸는지 말해 보고, 아래의 바른 문장을 소리 내어 읽어요.')]),
  ...gaps.slice(0,3).map(x=>toAsk(blank(x),right(x[0])+' '+x[1])),
  act(4,pairs(ex.slice(0,5)),'문장을 하나씩 소리 내어 읽어요. 낱말 하나를 내 이야기로 바꾸어 한 번 더 말해 보세요.'),
  say(5,'<div class="sum57">'+d.p.map(([h,,e])=>'<p><b>'+glue(h)+'</b>'+en(e[0][0])+'</p>').join('')+'</div>','오늘 배운 표현을 정리해요. 표현마다 예문 하나씩은 외워 두면 바로 쓸 수 있어요.')],
  how:['우리말 뜻을 먼저 읽어요.','빈칸 앞뒤의 낱말을 살펴봐요.','넣어서 소리 내어 읽어 봐요.'],
  set:[...gaps.map(x=>[()=>blank(x),1]),...gaps.map(x=>[()=>full(x),1])],num:Math.min(10,gaps.length*2),hw:'오늘 배운 표현으로 내 이야기를 담은 문장을 세 개 써 보세요.'}
 const L3={name:'읽기 · '+d.t,goal:'글을 읽고 내용을 찾아요.',plan:list('한두 문장씩 듣고 뜻을 확인해요','글 전체를 읽고 답을 찾아요','뜻을 보지 않고 다시 읽어요'),steps:[
  ...(part(d.r,2).length%2?[say(0,scene(d.s)+'<b class="tit46 en57">'+esc(d.t)+'</b>','오늘 읽을 글의 제목이에요. 무슨 이야기일지 먼저 생각해 보세요.')]:[]),
  ...part(d.r,2).map((x,i)=>({...say(1,pairs(x),i?'다음 문장이에요. 뜻을 보며 듣고 따라 읽어요.':'먼저 듣고, 뜻을 확인한 다음 따라 읽어요. 모르는 낱말이 있어도 끝까지 들어 봐요.'),en:x.map(y=>y[0])})),
  ...d.q.slice(0,3).map(q=>askq(q,whole)),
  act(4,whole,'이번에는 우리말 뜻 없이 읽어요. 막히는 문장은 앞 장면으로 돌아가 다시 들어 보세요.'),
  say(5,'<div class="pair57">'+d.r.slice(0,4).map(pair).join('')+'</div>','글의 앞부분을 다시 보며 정리해요. 이어지는 내용을 우리말로 말해 보세요.')],
  how:['질문에서 중요한 낱말을 찾아요.','글에서 그 낱말이 있는 문장을 다시 읽어요.','보기를 하나씩 견주어 봐요.'],
  set:[...d.q.map(q=>[()=>toq(q,whole),1]),...d.r.slice(0,6).map((_,i)=>[()=>i%2?mean(i):line(i),1])],num:Math.min(10,d.q.length+6),hw:'글을 세 번 소리 내어 읽고, 가장 마음에 드는 문장을 공책에 옮겨 써 보세요.'}
 const L4={name:'말하고 쓰기',goal:task,plan:list('예시 글을 읽어요','내 글을 써요','소리 내어 발표해요'),steps:[
  {...say(0,'<b class="cap57">예시 글</b><div class="pair57"><p>'+en(model)+'<small>'+glue(ko)+'</small></p></div>','이 글처럼 내 이야기를 써 볼 거예요. 먼저 예시 글을 듣고 읽어요.'),en:[model]},
  say(1,list(...checks),'쓰기 전에 확인할 점이에요. '+checks.map(mark).join(' ')),
  ...d.q.slice(3).concat([]).slice(0,1).map(q=>askq(q,whole)),
  {z:4,essay:true,task,checks,better:model,words:task+' '+polite('틀려도 괜찮아요. 아는 낱말로 먼저 써 봐요.','처음에는 짧은 문장으로 쓰고, 다 쓴 뒤에 고쳐 보세요.')},
  act(4,'<div class="tit46">🎤</div><b class="cap57">'+polite('큰 소리로 읽어요','소리 내어 읽고 고쳐요')+'</b>','쓴 글을 소리 내어 두 번 읽어요. 문장의 첫 글자가 대문자인지, 끝에 마침표가 있는지 확인해요.'),
  say(5,list(...checks),'글을 완성했어요. 확인할 점을 다시 보고, 고친 글을 공책에 옮겨 쓰세요.')],
  how:['무엇을 묻는지 확인해요.','배운 표현을 떠올려요.','어울리지 않는 보기부터 지워요.'],
  set:[...d.q.slice(3).map(q=>[()=>toq(q,whole),1]),...gaps.slice(0,4).map(x=>[()=>full(x),1]),...d.r.slice(-4).map((_,i)=>[()=>line(d.r.length-4+i<0?i:d.r.length-Math.min(4,d.r.length)+i),1])],num:7,hw:'오늘 쓴 글을 외워서 가족에게 영어로 말해 보세요.'}
 return {name:d.n,goal:d.p.map(x=>x[0]).join(' · '),lessons:[L1,L2,L3,L4].map(paginate),text:true}
}
/* ---------- 과학 · 사회 ---------- */
const sci=sub===3,kor=sub===0
/* 시는 줄을 바꾸어 보여 주고, 읽을 때는 이어서 읽는다 */
const verse=x=>kor&&/ \/ /.test(x)?'<span class="verse57">'+esc(x).replace(/ \/ /g,'<br>')+'</span>':x,flat=x=>kor?x.replace(/ \/ /g,', '):x
const [lab,todo,pic,so]=d.a,heads=d.k.map(x=>x[0]),mark=x=>x+(/[.!?]$/.test(x)?'':'.'),text='<div class="read46 full46">'+d.r.map(x=>'<p>'+glue(verse(x))+'</p>').join('')+'</div>'
/* 그림을 읽을 때 볼 곳을 자료에서 바로 뽑는다 */
const look=x=>{const [k,...a]=x.split('|')
 if(k==='bar'){const v=a.slice(1).map(y=>y.split(':')),n=v.map(y=>parseFloat(y[1]));const hi=v[n.indexOf(Math.max(...n))],lo=v[n.indexOf(Math.min(...n))];return ['제목 · '+a[0],'가장 큰 값 · '+hi[0]+' '+hi[1],'가장 작은 값 · '+lo[0]+' '+lo[1]]}
 if(k==='vs')return ['가로줄 제목 · '+a[0]+', '+a[1],'세로줄 제목 · '+a.slice(2).map(y=>y.split(':')[0]).join(', '),'같은 줄에서 두 칸을 견주어 다른 점을 찾기']
 if(k==='flow')return ['처음 · '+a[0],'마지막 · '+a.at(-1),'모두 '+a.length+'단계, 바뀌는 까닭을 말해 보기']
 return ['가운데 주제 · '+a[0],'가지 '+(a.length-1)+'개 · '+a.slice(1).map(y=>y.split(' · ')[0]).join(', '),'가지마다 예를 하나씩 말해 보기']}
const G=graph(pic),V=d.v.map((v,i)=>[()=>lone(d.v.map(x=>x[1]),i)?B[i][0]():['‘'+v[0]+'’의 뜻으로 알맞은 것은?','<b class="tit46">'+v[0]+'</b>',[v[1],...other(d.v.map(x=>x[1]),i)],'‘'+v[0]+'’ · '+v[1]],1]),B=d.v.map((v,i)=>[()=>['다음 뜻을 가진 말은?',quote(v[1]),[v[0],...other(d.v.map(x=>x[0]),i)],'‘'+v[0]+'’의 뜻이에요.'],1])
const K=d.k.map((k,i)=>[()=>lone(heads,i)?['이 내용의 예로 알맞은 것은?',quote(k[0]),[k[2],...other(d.k.map(x=>x[2]),i)],k[1]]:['다음은 어떤 내용의 예일까요?',quote(k[2]),[k[0],...other(heads,i)],k[1]],1])
const L1={name:sci||kor?'개념 배우기':'핵심 내용 배우기',goal:heads.map(mark).join(' '),plan:list(...heads),steps:[
 say(0,scene(d.s)+(P61?.photos(K61)||''),d.h),say(0,vocab(d.v),'오늘 나올 말이에요. 누르면 뜻을 읽어 줘요. 뜻을 가리고 말할 수 있는지 확인해 보세요.'),
 ...d.k.map(([h,x,e],i)=>say(1,(sci&&i===(DIA57[K61]||0)&&P61?.diagram(K61)||'')+'<!--k'+i+'-->'+card(h,e),x)),...(d.k.length%2?[say(2,'<b class="cap57">'+polite('한 번 더 살펴봐요','한눈에 정리')+'</b><div class="miss57">'+d.k.map(k=>'<p><b>'+glue(k[0])+'</b><span>'+glue(k[2])+'</span></p>').join('')+'</div>',polite('배운 내용과 예를 나란히 놓았어요. 예를 가리고 스스로 다른 예를 하나씩 말해 봐요.','개념과 예를 나란히 놓았습니다. 예를 가리고 다른 예를 하나씩 떠올려 보세요.'))]:[]),askq(d.q[0]),askq(d.q[1]),say(5,list(...heads),'오늘 배운 내용이에요. '+heads.map(mark).join(' '))],
 how:['질문에서 무엇을 묻는지 찾아요.','배운 개념과 예를 떠올려요.','보기를 하나씩 견주어 봐요.'],
 set:[[()=>toq(d.q[0]),1],[()=>toq(d.q[1]),1],...K,...V],num:Math.min(8,2+K.length+V.length),hw:'오늘 배운 개념 하나를 골라 가족에게 예를 들어 설명해 보세요.'}
const L2={name:sci?'탐구하기':kor?'방법 익히기':'자료 읽기',goal:lab,plan:list(...(sci?['탐구할 질문을 정해요','방법과 순서를 알아봐요','결과를 보고 알아낸 점을 써요']:kor?['무엇을 견주거나 따질지 정해요','순서대로 해 봐요','알게 된 점을 글로 써요']:['무엇을 알아볼지 정해요','자료를 순서대로 살펴봐요','알아낸 점을 글로 써요'])),steps:[
 say(0,scene(d.s)+'<b class="cap57">'+glue(lab)+'</b>',(sci?'오늘 탐구할 질문이에요. ':kor?'오늘 해 볼 활동이에요. ':'오늘 자료로 알아볼 내용이에요. ')+polite('답을 먼저 짐작해 봐요. 짐작한 까닭도 말해 봐요.','먼저 예상하고, 그렇게 생각한 까닭을 적어 보세요.')),
 say(1,list(...todo),(sci?'이런 순서로 탐구해요. ':kor?'이런 순서로 해 봐요. ':'자료를 이런 순서로 읽어요. ')+todo.map(mark).join(' ')),
 say(2,G,(sci?'탐구한 결과를 정리했어요. ':kor?'한눈에 보이게 정리했어요. ':'자료를 정리했어요. ')+polite('무엇이 다른지 찾아봐요.','같은 점과 다른 점, 바뀌는 모습을 찾아보세요.')),
 say(2,'<b class="cap57">'+polite('이렇게 읽어요','자료를 읽는 방법')+'</b>'+list(...look(pic)),polite('자료를 읽을 때 먼저 볼 곳이에요. 그림과 번갈아 보면서 찾아봐요.','자료를 읽을 때 먼저 볼 곳입니다. 왼쪽 자료와 번갈아 보며 확인하세요.')),
 {...askq(d.q[2]),board:G},{...askq(d.q[3]),board:G},
 {z:4,essay:true,task:sci?'결과를 보고 알아낸 점을 까닭과 함께 두세 문장으로 써 보세요.':'자료를 보고 알게 된 점을 근거와 함께 두세 문장으로 써 보세요.',checks:sci?['무엇을 알아보려고 했는지 썼나요?','결과를 그대로 썼나요?','까닭을 설명했나요?']:['자료에서 찾은 사실을 썼나요?','까닭이나 배경을 썼나요?','내 생각과 사실을 나누었나요?'],better:so,words:sci?'이제 과학자처럼 결론을 써 봐요. 본 것과 생각한 것을 나누어 쓰면 좋아요.':'이제 알게 된 점을 글로 정리해요. 자료에서 찾은 사실을 먼저 쓰세요.'},
 say(5,'<b class="cap57">알게 된 점</b>'+quote(so),so)],
 how:['그림이나 표의 제목을 읽어요.','견주는 것이 무엇인지 찾아요.','결과에서 답을 골라요.'],
 set:[[()=>toq([...d.q[2].slice(0,5)],G),1],[()=>toq([...d.q[3].slice(0,5)],G),1],[()=>Math.random()<.5&&todo.length>2?['‘'+lab+'’에서 가장 마지막에 할 일은?','',[todo.at(-1),...other(todo,todo.length-1)],'순서는 '+todo.map((x,i)=>(i+1)+'. '+x).join(' ')]:['‘'+lab+'’에서 가장 먼저 할 일은?','',[todo[0],...other(todo,0)],'순서는 '+todo.map((x,i)=>(i+1)+'. '+x).join(' ')],1],...B],num:Math.min(7,3+B.length),hw:kor?'오늘 읽고 있는 책이나 기사에서 배운 방법을 한 번 써 보고 찾은 문장을 적어 보세요.':sci?'집에서 안전하게 해 볼 수 있는 관찰을 하나 정해 결과를 표로 적어 보세요.':'신문이나 책에서 오늘 배운 내용과 관련 있는 자료를 하나 찾아 제목을 적어 보세요.'}
const L3={name:(sci?'생활 속 과학 · ':kor?'글 읽기 · ':'읽고 정리하기 · ')+d.t,goal:'글을 읽고 배운 내용과 이어 봐요.',plan:list('글을 문단별로 읽어요','배운 말을 글에서 찾아요','단원을 정리해요'),steps:[
 ...(d.r.length%2?[say(0,scene(d.s)+'<b class="tit46">'+d.t+'</b>','오늘 읽을 글의 제목이에요. 배운 내용과 어떤 관계가 있을지 생각해 봐요.')]:[]),
 ...d.r.map((x,i)=>({z:1,board:(i?'':'<b class="tit46">'+d.t+'</b>')+read(verse(x),near(i)),read:flat(x),words:polite('배운 말이 어디에 나오는지 찾아봐요.','배운 개념이 어디에 쓰였는지 찾아보세요.')})),
 askq(d.q[4],text),askq(d.q[5],text),
 {z:4,act:true,board:G,words:polite('그림을 보면서 이 단원에서 배운 내용을 소리 내어 설명해 봐요.','그림을 보며 이 단원의 핵심 내용을 1분 동안 설명해 보세요.')},
 say(5,list(...heads),'단원을 모두 배웠어요. '+heads.map(mark).join(' ')+' 이제 연습 문제를 풀고 단원 평가에 도전해요.')],
 how:['질문에서 중요한 말을 찾아요.','글에서 그 말이 나오는 곳을 다시 읽어요.','글의 내용과 보기를 견주어 봐요.'],
 set:[[()=>toq(d.q[4],text),1],[()=>toq(d.q[5],text),1],...d.q.slice(6).map(q=>[()=>toq(q),1]),...K,...B],num:Math.min(8,2+d.q.slice(6).length+K.length+B.length),hw:'‘'+d.t+'’'+(last(d.t.replace(/[^가-힣]/g,'').slice(-1)||'가')?'을':'를')+' 다시 읽고 새로 알게 된 점을 한 문장으로 써 보세요.'}
return {name:d.n,goal:heads.map(mark).join(' '),lessons:[L1,L2,L3].map(paginate),text:true}
}
document.head.insertAdjacentHTML('beforeend',`<style>
.s46 .verse57{display:block;line-height:1.95}.s46 .word57{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;width:100%}.s46 .word57>div{background:var(--soft);border-radius:var(--rad);padding:12px 10px;text-align:center;cursor:pointer}.s46 .word57 i{font-style:normal;display:block;font-size:clamp(34px,4vw,56px);line-height:1.25}.s46 .word57 i .img46{width:1.25em!important;height:auto;margin:0 auto!important;display:block}.s46 .word57>div{display:flex;flex-direction:column;justify-content:center}.s46 .word57 b{display:block;font-size:calc(var(--fs)*clamp(20px,2.3vw,28px));color:#1b2333;overflow-wrap:anywhere}.s46 .word57 span{font-size:calc(var(--fs)*16px);color:#3c4a5c}
.s46 .pair57{width:100%;text-align:left}.s46 .pair57 p{margin:0 0 14px}.en57{font-family:Pretendard,system-ui,sans-serif;word-break:normal;overflow-wrap:break-word}.s46 .pair57 .en57{display:block;font-size:calc(var(--fs)*clamp(20px,2.1vw,27px));font-weight:600;line-height:1.5;color:#1b2333;cursor:pointer}.s46 .pair57 small{display:block;font-size:calc(var(--fs)*16px);color:#4a586a;line-height:1.6}
@media(min-width:900px){.s46 .one46 .list46{font-size:24px;width:100%}.s46 .one46 :is(.vs46,.flow46g,.web46,.chart46){--fsz:23px}.s46 .one46 .vs46 :is(th,td){padding:16px 14px}.s46 .one46 .word57{grid-template-columns:repeat(2,1fr);gap:18px}.s46 .one46 .word57>div{padding:26px 14px}.s46 .one46 .word57 b{font-size:34px}.s46 .one46 .word57 span{font-size:20px}.s46 .one46 .word57 i{font-size:68px}.s46 .one46 .pair57 .en57{font-size:34px}.s46 .one46 .pair57 small{font-size:20px}.s46 .one46 .cap57{font-size:24px}.s46 .left46 .word57{grid-template-columns:repeat(4,1fr)}.s46 .left46 .word57 b{font-size:22px}}
.s46 .hear46.en57,.s46 .word57 .hear46{background:#fff1b8;border-radius:8px}.s46 .cap57{display:block;font-size:calc(var(--fs)*19px);color:var(--pri);margin:6px 0 12px;text-align:left}.s46 .sum57 p{margin:0 0 12px;text-align:left}.s46 .sum57 b{display:block;color:var(--pri);font-size:16px}.s46 .sum57 .en57{font-size:clamp(19px,2vw,25px);font-weight:600;cursor:pointer}
.s46 .miss57{width:100%}.s46 .miss57 p{margin:0 0 10px;padding:10px 14px;background:var(--bg);border-radius:var(--rad);text-align:left;font-size:calc(var(--fs)*17px)}.s46 .miss57 s{display:block;color:#a5452f;font-size:.95em}.s46 .miss57 b{display:block;color:#1b2333;font-size:1.08em}.s46 .miss57 span{display:block;color:#4a586a}.s46 .miss57 :is(b,span){text-wrap:balance}
.s46 .gap57{display:inline-block;min-width:3.2em;border-bottom:3px solid var(--pri);color:var(--pri);text-align:center}.s46 .full57 p{word-break:normal}
.s46 .voc46 dd{overflow-wrap:break-word;text-wrap:balance}
#app .shelf30:has(>div:nth-child(6)){grid-template-columns:repeat(6,minmax(0,1fr))!important}@media(max-width:760px){#app .shelf30:has(>div:nth-child(6)){grid-template-columns:repeat(3,minmax(0,1fr))!important}}
#app .old57{border:1px solid #d6dfe6;border-radius:18px;padding:12px 14px;margin:14px 0;background:#fff}#app .old57>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-size:16px;color:#33425c}#app .old57>summary:before{content:'▸';margin-right:8px}#app .old57[open]>summary:before{content:'▾'}
</style>`)
