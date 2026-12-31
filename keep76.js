/* 모으고 꾸미기: 내 얼굴, 상장 진열장, 내 정원. 놀이 광장 아래쪽에 있다. 단추 동작은 이름이 76으로 끝난다
   상장과 정원은 따로 저장하지 않고 이미 있는 공부 기록에서 셈한다. 얼굴만 S.face76(0~25)에 저장한다 */
window.keep76=d=>{
const {btn,openSheet}=d,ci=(n,c='')=>window.ci75(n,c)
const FACE=[['어린이',0,12],['학생',12,18],['어른',18,22],['동물 친구',22,26]]
const face=(p=d.S())=>Number.isInteger(p?.face76)&&p.face76>=0&&p.face76<26?ci('f'+p.face76,'face76'):ci('j-me','face76')
/* 공부 기록 셈하기 */
function stats(){
 const S=d.S(),map=d.all(),days=Object.keys(map).filter(k=>Object.keys(map[k]).length).sort(),log=Object.values(S.log||{})
 let best=0,run=0,last=0;for(const k of days){const t=Math.round(Date.parse(k+'T00:00:00Z')/864e5);run=t-last===1?run+1:1;last=t;best=Math.max(best,run)}
 const tr=Object.values(S.tracks||{})
 return {days:days.length,run:best,less:days.reduce((n,k)=>n+Object.values(map[k]).reduce((m,l)=>m+Math.max(1,l.length),0),0),play:tr.reduce((n,t)=>n+(t.wins9||0),0),min:Math.floor(log.reduce((n,x)=>n+(x.ms||0),0)/6e4),coin:Math.max(0,...tr.map(t=>t.valley?.gold||0)),grown:tr.reduce((n,t)=>n+(t.valley?.xp||0),0)}
}
const AWARD=[['a-s1','첫걸음 상','하루만 공부하면 받아요','days',1,'일'],['a-bronze','사흘 상','사흘 동안 이어서 공부해요','run',3,'일'],['a-silver','일주일 상','일주일 동안 이어서 공부해요','run',7,'일'],['a-gold','한 달 상','모두 30일 공부해요','days',30,'일'],['a-cert','수업 상장','수업 10개를 들어요','less',10,'개'],['a-cup','수업 우승컵','수업 50개를 들어요','less',50,'개'],['a-crown','수업 왕관','수업 200개를 들어요','less',200,'개'],['a-s3','한 시간 상','모두 60분 공부해요','min',60,'분'],['a-laurel','열 시간 상','모두 600분 공부해요','min',600,'분'],['a-balloon','놀이 상','놀이 5판을 마쳐요','play',5,'판'],['a-box2','놀이 보물 상','놀이 30판을 마쳐요','play',30,'판'],['a-pig','저금 상','코인 100개를 모아요','coin',100,'개']]
function awards(){
 const s=stats(),got=AWARD.filter(a=>s[a[3]]>=a[4]).length
 openSheet('<div class="keep76"><h2>상장 진열장</h2><p>공부한 만큼 상이 채워져요. 지금까지 <b>'+got+'개</b>를 받았어요.</p><ul class="shelf76">'+AWARD.map(([pic,name,how,k,n,u])=>{const ok=s[k]>=n;return '<li class="'+(ok?'got76':'')+'">'+ci(pic)+'<b>'+name+'</b><small>'+(ok?'받았어요':how)+'</small><i><u style="width:'+Math.min(100,s[k]/n*100)+'%"></u></i><em>'+Math.min(n,s[k])+' / '+n+u+'</em></li>'}).join('')+'</ul></div>')
}
/* 화분 하나는 공부한 날 다섯 번이면 다 자란다 */
function garden(){
 const n=stats().days,pots=Math.max(6,Math.min(24,Math.ceil((Math.floor(n/5)+1)/6)*6)),now=Math.floor(n/5),kinds=['해바라기','사과나무','튤립','단풍나무','장미','은행나무']
 openSheet('<div class="keep76"><h2>내 정원</h2><p>공부한 날마다 한 뼘씩 자라요. 닷새면 화분 하나가 다 자라요.</p><ol class="yard76">'+Array.from({length:pots},(_,i)=>{const g=i<now?5:i===now?n%5:-1;return '<li class="'+(g<0?'wait76':i===now?'now76':'')+'">'+ci('a-seed'+(g<0?1:g+1))+'<b>'+(g<0?'빈 화분':(i+1)+'번 화분')+'</b><small>'+(g<0?'다음에 심어요':g===5?'다 자랐어요':g?(5-g)+'일 더 공부하면 완성':'씨앗을 심었어요')+'</small></li>'}).join('')+'</ol><p class="sum76">지금까지 공부한 날 <b>'+n+'일</b> · 다 자란 화분 <b>'+now+'개</b></p></div>')
}
function faces(){
 const now=d.S().face76
 openSheet('<div class="keep76"><h2>내 얼굴 고르기</h2><p>고른 얼굴은 첫 페이지와 학습자 관리에 나와요.</p>'+FACE.map(([n,a,b])=>'<h3>'+n+'</h3><div class="faces76">'+Array.from({length:b-a},(_,i)=>btn(ci('f'+(a+i)),'face76:'+(a+i),now===a+i?'on76':'',n+' 얼굴 '+(i+1)+(now===a+i?' 선택됨':''))).join('')+'</div>').join('')+'</div>')
}
const MENU=[['townPage10','내 마을','코인으로 마을을 꾸며요','valley12-0'],['album9','스티커북','놀이 한 판마다 새 친구가 와요','friends13'],['faces76','내 얼굴','마음에 드는 얼굴을 골라요',['f9','f8','f22'],'#ffe3ea'],['awards76','상장 진열장','공부한 만큼 상을 받아요',['a-silver','a-cup','a-gold'],'#fff0c4'],['garden76','내 정원','공부한 날마다 화분이 자라요',['a-seed3','a-seed6','a-seed5'],'#dff3cf'],['cards17','단어 도감','그림 낱말을 눌러 소리를 들어요',['m-cards','a-box2','m-sound'],'#d9efff']]
const menu=()=>MENU.map(([k,n,t,b,c])=>btn((Array.isArray(b)?'<i class="bg72 mix76" style="background:'+c+'">'+b.map(x=>ci(x)).join('')+'</i>':'<i class="bg72" style="background-image:url(./art51/'+b+'.webp);background-size:'+(b==='friends13'?'46%':'cover')+'"></i>')+'<b>'+n+'</b><small>'+t+'</small>',k)).join('')
function act(a,v){
 if(a==='awards76')awards();else if(a==='garden76')garden();else if(a==='faces76')faces()
 else if(a==='face76'){d.S().face76=+v;d.save();d.render();faces()}else return false
 return true
}
return {menu,act,face,stats}
}
