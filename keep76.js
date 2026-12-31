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
 openSheet('<div class="keep76"><h2>상장 진열장</h2><p>공부한 만큼 상이 채워져요. 지금까지 <b>'+got+'개</b>를 받았어요.</p><ul class="shelf76">'+AWARD.map(([pic,name,how,k,n,u])=>{const ok=s[k]>=n;return '<li class="'+(ok?'got76':'')+'">'+ci(pic)+'<div><b>'+name+'</b><small>'+(ok?'받았어요':how)+'</small><i><u style="width:'+Math.min(100,s[k]/n*100)+'%"></u></i><em>'+Math.min(n,s[k])+' / '+n+u+'</em></div></li>'}).join('')+'</ul></div>')
}
/* 화분 하나는 공부한 날 다섯 번이면 다 자란다 */
const PLANT=['해바라기','튤립','방울토마토','장미','사과나무','단풍나무']
function garden(){
 const n=stats().days,now=Math.floor(n/5),pots=Math.min(36,Math.ceil((now+1)/6)*6),row=l=>'<ol class="row76p">'+l.map(i=>{const g=i<now?5:i===now?n%5:-1,name=PLANT[i%6];return '<li class="'+(g<0?'wait76':i===now?'now76':'')+'"><img src="./pic75/po'+i%6+Math.max(0,g)+'.webp" alt=""><b>'+name+'</b><small>'+(g<0?'다음에 심어요':g===5?'다 자랐어요':(5-g)+'일 더')+'</small></li>'}).join('')+'</ol>',all=[...Array(pots).keys()]
 openSheet('<div class="keep76"><h2>내 정원</h2><p>공부한 날마다 한 뼘씩 자라요. 닷새면 화분 하나가 다 자라요.</p>'+Array.from({length:pots/6},(_,k)=>pots/6-1-k).map(k=>'<div class="yard76">'+row(all.slice(k*6,k*6+3))+row(all.slice(k*6+3,k*6+6))+'</div>').join('')+'<p class="sum76">지금까지 공부한 날 <b>'+n+'일</b> · 다 자란 화분 <b>'+now+'개</b></p></div>')
}
function faces(){
 const now=d.S().face76
 openSheet('<div class="keep76"><h2>내 얼굴 고르기</h2><p>고른 얼굴은 첫 페이지와 학습자 관리에 나와요.</p>'+FACE.map(([n,a,b])=>'<h3>'+n+'</h3><div class="faces76">'+Array.from({length:b-a},(_,i)=>btn(ci('f'+(a+i)),'face76:'+(a+i),now===a+i?'on76':'',n+' 얼굴 '+(i+1)+(now===a+i?' 선택됨':''))).join('')+'</div>').join('')+'</div>')
}
/* 리포트 잠금: 이 기기에만 저장한다(백업에 들어가지 않는다). 화면을 새로 열면 다시 잠긴다 */
const LK='mongle.lock.v1',mix=x=>{let h=7;for(const c of 'm76'+x)h=(h*31+c.charCodeAt())%2147483647;return String(h)},lockNow=()=>{try{return localStorage.getItem(LK)||''}catch{return ''}}
let opened=false,sum=[0,0]
const val=id=>document.getElementById(id)?.value.trim()||'',field=(id,label,n)=>'<label class="pin76">'+label+'<input id="'+id+'" type="password" inputmode="numeric" autocomplete="off" maxlength="'+n+'"></label>'
const locked=()=>!!lockNow()&&!opened
const gate=()=>'<div class="gate76"><img src="./pic75/pr-lock.webp" alt=""><h1>리포트가 잠겨 있어요</h1>'+field('pin76','네 자리 번호',4)+btn('열기','open76','primary')+btn('번호를 잊었어요','lost76','soft')+'</div>'
const lockBtn=()=>btn(lockNow()?'리포트 잠금 풀기':'리포트를 번호로 잠그기',lockNow()?'off76':'lock76','soft')
function setLock(v){try{v?localStorage.setItem(LK,mix(v)):localStorage.removeItem(LK);return true}catch{d.toast('이 기기에는 저장할 수 없어요.');return false}}
const MENU=[['townPage10','내 마을','코인으로 소품을 사서 꾸며요'],['album9','스티커북','놀이 한 판마다 새 친구가 와요'],['faces76','내 얼굴','마음에 드는 얼굴을 골라요'],['awards76','상장 진열장','공부한 만큼 상을 받아요'],['garden76','내 정원','공부한 날마다 화분이 자라요'],['cards17','단어 도감','그림 낱말을 눌러 소리를 들어요']]
const menu=()=>MENU.map(([k,n,t],i)=>btn('<i class="bg72 kp76" style="background-image:url(./pic75/kp'+i+'.webp)"></i><b>'+n+'</b><small>'+t+'</small>',k)).join('')
function act(a,v){
 if(a==='awards76')awards();else if(a==='garden76')garden();else if(a==='faces76')faces()
 else if(a==='face76'){d.S().face76=+v;d.save();d.render();faces()}else if(a==='lock76')openSheet('<div class="keep76 set76"><h2>리포트 잠그기</h2><p>네 자리 번호를 정해요. 이 기기에서만 잠기고, 사이트를 새로 열 때마다 다시 잠겨요.</p>'+field('new76','새 번호',4)+field('re76','한 번 더',4)+btn('잠그기','setlock76','primary wide')+'</div>')
 else if(a==='setlock76'){const p=val('new76');if(!/^\d{4}$/.test(p))d.toast('숫자 네 자리를 넣어 주세요.');else if(p!==val('re76'))d.toast('두 번호가 달라요.');else if(setLock(p)){opened=true;d.close();d.render();d.toast('잠갔어요. 다음에 열 때 번호를 물어봐요.')}}
 else if(a==='open76'){if(mix(val('pin76'))===lockNow()){opened=true;d.render()}else d.toast('번호가 맞지 않아요.')}
 else if(a==='off76'){setLock('');d.render();d.toast('잠금을 풀었어요.')}
 else if(a==='lost76'){sum=[12+Math.floor(Math.random()*8),13+Math.floor(Math.random()*7)];openSheet('<div class="keep76 set76"><h2>어른 확인</h2><p>계산이 맞으면 잠금을 풀어요.</p><p class="sum76"><b>'+sum[0]+' × '+sum[1]+'</b></p>'+field('sum76','답',4)+btn('확인','found76','primary wide')+'</div>')}
 else if(a==='found76'){if(+val('sum76')===sum[0]*sum[1]&&sum[0]){setLock('');d.close();d.render();d.toast('잠금을 풀었어요. 새 번호로 다시 잠글 수 있어요.')}else d.toast('답이 맞지 않아요.')}
 else return false
 return true
}
return {menu,act,face,stats,locked,gate,lockBtn}
}
