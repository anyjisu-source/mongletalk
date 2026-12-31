/* 놀이 화면 그리기(풍선 톡톡부터 숲속 이야기까지 여덟 가지)와 손맛 효과(풍선 터지기, 낚아 올리기)
   놀이 규칙은 app8.js 의 begin10, prep10, act10 이 맡고 여기는 모양과 효과만 맡는다 */
window.play75=(()=>{
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
/* ---------- 소리 효과: 파일 없이 브라우저가 만든다 ---------- */
let ac
const audio=()=>{try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch{return null}}
function noise(ms,freq,q,vol,to=freq){const c=audio();if(!c)return;const n=c.sampleRate*ms/1000,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='bandpass';f.frequency.setValueAtTime(freq,c.currentTime);f.frequency.exponentialRampToValueAtTime(to,c.currentTime+ms/1000);f.Q.value=q;g.gain.value=vol;s.connect(f).connect(g).connect(c.destination);s.start()}
function tone(f,ms,vol=.09,at=0,type='triangle'){const c=audio();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+at/1000;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+ms/1000);o.connect(g).connect(c.destination);o.start(t);o.stop(t+ms/1000+.02)}
const sfx={pop(){noise(70,1500,.6,.9,500);tone(190,90,.14,0,'sine')},no(){tone(210,150,.07);tone(165,190,.07,110)},yes(){tone(660,130);tone(880,190,.09,100)},splash(){noise(420,900,.7,.5,320)},reel(){for(let i=0;i<6;i++)setTimeout(()=>noise(22,2600,3,.35),i*75)},hit(){noise(150,380,.8,.7,120)},click(){noise(26,2200,2,.4)}}
/* ---------- 효과 ---------- */
let busy=false
const later=(ms,f)=>setTimeout(f,ms)
/* 풍선: 눌리며 부풀었다가 조각나 흩어진다 */
function pop(el,done){
 if(busy)return;const r=el.getBoundingClientRect(),color=['#ff3b3b','#2ad0c8','#ffd500','#bf63e8'][[...el.parentNode.children].indexOf(el)%4]
 if(calm()){sfx.pop();return done()}
 busy=true;el.animate([{transform:'scale(1)'},{transform:'scale(.9,.84)',offset:.35},{transform:'scale(1.17)',offset:1}],{duration:150,fill:'forwards',easing:'ease-out'})
 later(150,()=>{
  sfx.pop();navigator.vibrate?.(28);el.style.visibility='hidden'
  const box=document.createElement('div');box.className='fx75';document.body.append(box);const cx=r.left+r.width/2,cy=r.top+r.height/2
  const ring=document.createElement('i');ring.className='ring75';ring.style.cssText='left:'+cx+'px;top:'+cy+'px;width:'+r.width+'px;height:'+r.width+'px;border-color:'+color;box.append(ring);ring.animate([{transform:'translate(-50%,-50%) scale(.55)',opacity:1},{transform:'translate(-50%,-50%) scale(1.5)',opacity:0}],{duration:330,easing:'ease-out',fill:'forwards'})
  for(let i=0;i<16;i++){const p=document.createElement('i'),a=i/16*6.283+Math.random()*.3,d=r.width*(.55+Math.random()*.65),z=r.width*(.09+Math.random()*.11);p.className='bit75';p.style.cssText='left:'+cx+'px;top:'+cy+'px;width:'+z*1.5+'px;height:'+z+'px;background:'+color;box.append(p)
   p.animate([{transform:'translate(-50%,-50%) rotate(0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) rotate('+(Math.random()*540-270)+'deg) scale(.9)',opacity:1,offset:.45},{transform:'translate('+Math.cos(a)*d*1.15+'px,'+(Math.sin(a)*d+r.height*.75)+'px) rotate('+(Math.random()*900-450)+'deg) scale(.5)',opacity:0}],{duration:620+Math.random()*180,easing:'cubic-bezier(.15,.7,.5,1)',fill:'forwards'})}
  later(330,()=>{busy=false;done()});later(900,()=>box.remove())
 })
}
/* 아닌 풍선, 아닌 물고기: 옆으로 피한다 */
function dodge(el,done,far=0){sfx.no();if(calm()||busy)return done();busy=true;el.animate(far?[{transform:'none'},{transform:'translateX(12px) rotate(4deg)',offset:.25},{transform:'translateX('+far+'px) rotate(-6deg)',opacity:.2}]:[{transform:'none'},{transform:'translate(-9px,-4px) rotate(-5deg)'},{transform:'translate(9px,2px) rotate(5deg)'},{transform:'none'}],{duration:far?420:300,easing:'ease-in-out'}).onfinish=()=>{busy=false;done()}}
/* 낚시: 찌가 흔들리고, 줄이 팽팽해지고, 물고기가 물 밖으로 끌려 올라온다 */
function haul(el,scene,done){
 if(busy)return;if(calm()){sfx.splash();return done()}
 busy=true;const {x:ax,y:ay,s}=tip(scene),r=el.getBoundingClientRect(),tx=s.left+ax,ty=s.top+ay;scene.querySelector('.rig76')?.remove()
 const box=document.createElement('div');box.className='fx75';document.body.append(box)
 const fish=el.cloneNode(true);fish.removeAttribute('data-a');fish.className='fish75';fish.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;font-size:'+getComputedStyle(el).fontSize;{const a=fish.querySelector('b'),c=el.querySelector('b');if(a&&c)a.style.fontSize=getComputedStyle(c).fontSize}el.style.visibility='hidden'
 box.innerHTML='<svg width="100%" height="100%"><path fill="none" stroke="#fffef2" stroke-width="3" stroke-linecap="round"/></svg>';box.append(fish);const line=box.querySelector('path')
 const x0=r.left+r.width/2,y0=r.top+r.height/2,mouth=r.width*.42,T=1250;let t0=0,wet=false;sfx.reel()
 const drops=(x,y)=>{sfx.splash();navigator.vibrate?.([20,40,20]);for(let i=0;i<14;i++){const p=document.createElement('i'),a=-Math.PI*(.12+.76*i/13),d=r.width*(.35+Math.random()*.5);p.className='drop75';p.style.cssText='left:'+x+'px;top:'+y+'px';box.append(p);p.animate([{transform:'translate(-50%,-50%) scale(1.1)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) scale(1)',opacity:1,offset:.5},{transform:'translate('+Math.cos(a)*d*1.35+'px,'+r.height*.4+'px) scale(.4)',opacity:0}],{duration:640,easing:'cubic-bezier(.2,.7,.6,1)',fill:'forwards'})}}
 const frame=now=>{t0||=now;const t=Math.min(1,(now-t0)/T);let x=x0,y=y0,rot=0,z=1,slack=0
  if(t<.34){const k=t/.34;x=x0-mouth*0+Math.sin(k*34)*7*(1-k*.3);y=y0+Math.sin(k*27)*5+k*9;rot=Math.sin(k*30)*7;slack=(1-k)*46}
  else{const k=(t-.34)/.66,e=1-(1-k)**2.4,wx=tx+r.width*.1,wy=ty+r.height*.75;x=x0+(wx-x0)*e;y=y0+9+(wy-y0-9)*e-Math.sin(k*Math.PI)*s.height*.05;rot=62*Math.min(1,k*2.3)+Math.sin(k*20)*10*(1-k*.6);z=1-.22*e;if(!wet){wet=true;drops(x0,y0-r.height*.25);sfx.reel()}}
  fish.style.transform='translate('+(x-x0)+'px,'+(y-y0)+'px) rotate('+rot+'deg) scale('+z+')'
  const q=(rot+180)*Math.PI/180,mx=x+Math.cos(q)*mouth*z,my=y+Math.sin(q)*mouth*z;line.setAttribute('d','M'+tx+' '+ty+'Q'+(tx+mx)/2+' '+((ty+my)/2+slack)+' '+mx+' '+my)
  if(t<1)return requestAnimationFrame(frame)
  sfx.yes();later(260,()=>{busy=false;done();box.remove()})}
 requestAnimationFrame(frame)
}
/* ---------- 놀이 화면(그림은 사용자가 만든 4차 그림 pic75/) ---------- */
const I=n=>'<img src="./pic74/'+n+'.webp" alt="" draggable="false">',P=(n,c='')=>'<img class="'+c+'" src="./pic75/'+n+'.webp" alt="" draggable="false">'
const BG=['sky','lake','cafe','store','cave','bingo','ice','path'],cafePic=['glass-of-milk','shortcake','teacup-without-handle','beverage-box','bread'],cafeName=['딸기 우유','케이크','따뜻한 차','사과 주스','크루아상']
const shopPic=['shopping-bags','credit-card','receipt','chopsticks','money-bag'],shopName=['봉투','카드','영수증','젓가락','현금'],way=[['water-wave','evergreen-tree'],['@boat','@bridge'],['magnifying-glass-tilted-left','musical-note']]
const extra={'@boat':'<svg viewBox="0 0 100 100"><g stroke="#4b2b16" stroke-width="4" stroke-linejoin="round"><path d="M50 12v48" fill="none"/><path d="M54 16c20 10 26 26 26 40H54z" fill="#fff7e2"/><path d="M46 24c-14 8-20 20-22 32h22z" fill="#ff8a7a"/><path d="M10 62h80l-12 22H24z" fill="#c98a4b"/></g><path d="M6 90q11-8 22 0t22 0 22 0 22 0" fill="none" stroke="#2f8fd0" stroke-width="6" stroke-linecap="round"/></svg>','@bridge':'<svg viewBox="0 0 100 100"><path d="M0 82q12-8 25 0t25 0 25 0 25 0v18H0z" fill="#7cc7f2"/><g stroke="#4b2b16" stroke-width="4" stroke-linejoin="round"><path d="M4 70q46-46 92 0v12q-46-40-92 0z" fill="#c98a4b"/><path d="M8 62V42M30 48V28M50 42V22M70 48V28M92 62V42M8 44q42-38 84 0" fill="none"/></g></svg>'}
const art=n=>extra[n]||I(n)
const DONE=['풍선을 모두 터뜨렸어요!','물고기를 가득 낚았어요!','손님이 모두 맛있게 먹었어요!','손님이 모두 기뻐해요!','도깨비를 물리쳤어요!','보물을 모두 찾았어요!','친구를 구했어요!']
function view(g,d){
 const {btn,icon,story,names,gold,jp}=d,k=g.k,n=k===7?2:3,r=g.row,id=g.seq[g.i],now=g.i+Number(g.ok),L=jp?'ja':'en'
 const top='<div class="top72">'+btn(icon('close'),'return16','icon','놀이 닫기')+'<b>'+names[k]+'</b><span>★ '+gold+'</span></div><div class="prog72"><i style="width:'+(g.end?100:now/n*100)+'%"></i></div>',open='<div class="game72 g75 k75'+k+(g.ok?' ok75':'')+(g.error?' no75':'')+(g.end?' fin75':'')+'" style="background-image:url(./pic75/gm-'+BG[k]+'.webp)">'+top
 if(g.end)return open+'<div class="end72"><div class="stars72"><i class="on72">★</i><i class="on72">★</i><i class="on72">★</i></div>'+P(k===4?'gb3':'aj'+[0,1,2,3,4,5,4,0][k],'win76')+'<h1>'+(k===7?['배를 타고 집을 찾았어요!','다리 건너 가족을 만났어요!','숲에서 친구를 찾았어요!','노랫소리를 듣고 친구가 왔어요!'][g.route]:DONE[k])+'</h1><p>코인 '+n*2+'개를 받았어요'+(g.prize?' · 축제 보너스 6개':'')+'</p><div class="two72">'+btn('한 번 더','fun10:'+k,'go72')+btn('놀이 광장','games10','stop72')+'</div></div></div>'
 const hear=(t,cls='')=>btn('<i>'+icon('sound',24)+'</i><b lang="'+L+'">'+t+'</b>','say10','say75 '+cls),state=j=>g.ok&&j===id?'yes75':g.error&&j===g.last?'bad75':g.ok?'dim75':''
 const guest=i=>'<div class="who75">'+P((g.ok?'aj':'an')+i)+'</div>',serve=(pics,titles)=>'<div class="scene75">'+guest((k===2?[1,3,6]:[5,2,7])[g.i])+hear(r[0])+'</div><div class="counter75"><p class="q75">'+(k===2?'손님이 주문한 것을 내 주세요':'손님이 원하는 것을 건네 주세요')+'</p><div class="pick75">'+g.options.map(j=>btn(I(pics[j])+'<b>'+titles[j]+'</b>','pick10:'+j,state(j))).join('')+'</div></div>'
 let main=''
 if(k===0)main='<div class="ask76"><p class="q75">같은 글자를 터뜨려요</p>'+hear(r[0],'mid76')+'</div><div class="fly76">'+g.options.map((j,x)=>g.ok&&j===id?'<div class="bal76 burst76">'+P('bp'+x)+'<b lang="'+L+'">'+g.pool[j][1]+'</b><em>펑!</em></div>':btn(P('bl'+x)+'<b lang="'+L+'">'+g.pool[j][1]+'</b>','pick10:'+j,'bal76 '+(g.ok?'dim75':''))).join('')+'</div>'
 else if(k===1)main='<div class="ask76 side76"><p class="q75">알맞은 뜻을 낚아요</p>'+hear(r[0],'mid76')+'</div><div class="pond76">'+g.options.map((j,x)=>g.ok&&j===id?'<span class="gap76"></span>':btn(P('fi'+x)+'<b>'+g.pool[j][1]+'</b>','pick10:'+j,'fsh76 '+(g.ok?'dim75':''))).join('')+'</div>'+(g.ok?'<div class="got76f" hidden>'+P('fu'+g.options.indexOf(id))+'<b>'+g.pool[id][1]+'</b></div>':'')
 else if(k===2)main=serve(cafePic,cafeName)
 else if(k===3)main=serve(shopPic,shopName)
 else if(k===4)main='<div class="scene75"><div class="who75 foe75">'+P(g.ok?'gb1':g.error?'gb2':'gb0',g.ok?'hurt75':'')+'<div class="life75" aria-label="남은 힘 '+(3-now)+'">'+[0,1,2].map(i=>P(i<3-now?'pr-heart1':'pr-heart0')).join('')+'</div></div>'+hear(r[0])+'</div><div class="counter75"><p class="q75">알맞은 뜻을 고르면 도깨비가 깜짝 놀라요</p><div class="list75">'+g.options.map(j=>btn('<b>'+g.pool[j][1]+'</b>','pick10:'+j,state(j))).join('')+'</div></div>'
 else if(k===5)main='<div class="ask76"><p class="q75">뜻이 같은 카드 두 장을 찾아요</p></div><div class="treas76">'+g.match.map((j,x)=>{const kept=g.paired.includes(j),up=g.flips.includes(j)||kept,w=g.pool[j>>1][j%2];return btn(up?'<b'+(j%2?'':' lang="'+L+'"')+'>'+w+'</b>'+(kept?P('pr-chest1','gem76'):''):P('pr-back'),'flip10:'+j,kept?'kept76':up?'up76':'down76',up?w:'카드 '+(x+1)+' 뒤집기')}).join('')+'</div>'
 else if(k===6)main='<div class="scene75"><div class="who75 cage75">'+P(g.ok?'aj4':'an4')+'<div class="locks75">'+[0,1,2].map(i=>P(i<3-now?'pr-lock':'pr-open')).join('')+'</div></div><div class="word75"><h2>'+r[3]+'</h2>'+btn(icon('sound',22)+'들어 보기','say10','hear72')+'</div></div><div class="counter75"><p class="q75">순서대로 눌러 자물쇠를 풀어요</p><div class="slots75" lang="'+L+'">'+r[1].map((x,i)=>'<span class="'+(i<g.used.length?'in75':'')+'">'+(i<g.used.length?r[1][g.used[i]]:'')+'</span>').join('')+'</div><div class="chips75" lang="'+L+'">'+g.options.map(j=>btn('<b>'+r[1][j]+'</b>','pick10:'+j,g.used.includes(j)?'gone75':g.error&&j===g.last?'bad75':'')).join('')+'</div></div>'
 else main='<div class="scene75"><div class="who75">'+P(g.ok?'aj0':'an0')+'</div><div class="word75"><h2>'+story[0]+'</h2></div></div><div class="counter75"><p class="q75">가고 싶은 쪽을 골라요</p><div class="road75">'+story.slice(1).map((o,j)=>btn(art(way[g.branch][j])+'<b lang="'+L+'">'+o[jp?3:2]+'</b><small>'+o[1]+'</small>','story10:'+j,g.ok?(g.pick===j?'yes75':'dim75'):'')).join('')+'</div></div>'
 const detail=k===7?story[1+(g.pick||0)][1]:k===6?r[0]+' · '+r[3]:k===5?g.lastPair||'':r[3]||r[0]+(r[1]!==r[0]?' · '+r[1]:'')
 const foot=g.ok?'<b>맞았어요! 코인 2개</b><span>'+detail+'</span>'+btn(g.i===n-1?'결과 보기':'계속하기','advance10','go72'):g.error?'<b>다시 해 봐요</b>'+(k===5?btn('다시 뒤집기','unflip10','stop72'):btn(g.hint?r[3]||r[1]:'힌트 보기','hint10','stop72')):''
 if(k===1)requestAnimationFrame(rig)
 return open+main+(foot?'<div class="foot75" aria-live="polite">'+foot+'</div>':'')+'</div>'
}
/* 낚싯줄: 배경 그림이 화면을 꽉 채우도록 늘어난 만큼 셈해서 낚싯대 끝에 줄을 건다. 끝 자리는 그림에서 가로 35.2%, 세로 24.2% */
function tip(scene){const s=scene.getBoundingClientRect(),z=Math.max(s.width/1536,s.height/1024),x=parseFloat(getComputedStyle(scene).backgroundPositionX)/100;return {x:(s.width-1536*z)*x+1536*z*.352,y:(s.height-1024*z)+1024*z*.242,z,s}}
function rig(){
 const scene=document.querySelector('.k751:not(.fin75)');if(!scene)return;scene.querySelector('.rig76')?.remove();const t=tip(scene),got=scene.querySelector('.got76f')
 if(got){const w=Math.min(230*t.z*1.25,t.s.width*.42);got.hidden=false;got.style.cssText='left:'+(t.x-w*.13)+'px;top:'+(t.y-2)+'px;width:'+w+'px';return}
 const e=document.createElement('div'),len=t.s.height*.2;e.className='rig76';e.style.cssText='left:'+t.x+'px;top:'+t.y+'px';e.innerHTML='<i style="height:'+len+'px"></i>'+P('pr-bob');scene.append(e)
}
addEventListener('resize',rig)
return {view,pop,dodge,haul,sfx,busy:()=>busy}
})()
