/* 놀이 화면 새로 그리기(별빛 편의점, 도깨비 대결, 친구 구출, 숲속 이야기)와 손맛 효과(풍선 터지기, 낚아 올리기)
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
 if(busy)return;const r=el.getBoundingClientRect(),color=['#ef5f6b','#2ba89c','#f2ab27','#6d8cf0'][[...el.parentNode.children].indexOf(el)%4]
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
 busy=true;const s=scene.getBoundingClientRect(),r=el.getBoundingClientRect(),css=getComputedStyle(scene),v=k=>parseFloat(css.getPropertyValue(k)),tx=s.left+s.width*v('--rx75'),ty=s.top+s.height*v('--ry75')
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
/* ---------- 놀이 화면 ---------- */
const I=n=>'<img src="./pic74/'+n+'.webp" alt="" draggable="false">',lock='<svg viewBox="0 0 40 46"><path d="M10 20v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#4b2b16" stroke-width="9"/><path d="M10 20v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#d9dee6" stroke-width="4.5"/><rect x="4" y="19" width="32" height="24" rx="6" fill="#ffc93d" stroke="#4b2b16" stroke-width="3"/><circle cx="20" cy="29" r="3.6" fill="#4b2b16"/><path d="M20 30v6" stroke="#4b2b16" stroke-width="3.4" stroke-linecap="round"/></svg>'
const heart='<svg viewBox="0 0 32 29"><path d="M16 27S2 18.500 2 9.700A7.300 7.300 0 0 1 16 6.600 7.300 7.300 0 0 1 30 9.700C30 18.500 16 27 16 27z" fill="#ff5a6a" stroke="#4b2b16" stroke-width="2.600"/></svg>'
/* 도깨비: 뿔 하나, 방망이를 든 장난꾸러기(직접 그린 그림) */
const goblin=(hurt)=>'<svg class="gob75 '+(hurt?'hurt75':'')+'" viewBox="0 0 220 230" aria-hidden="true"><g stroke="#3b1f12" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M168 150c26-6 38-34 34-62-2-14-22-18-28-4-6 16-6 38-18 48z" fill="#c98a4b"/><g fill="#8a5a2c"><circle cx="186" cy="92" r="4"/><circle cx="192" cy="112" r="4"/><circle cx="180" cy="124" r="4"/></g><path d="M62 190c-4 18-14 24-24 26h40l8-20zM140 196l8 20h38c-10-4-18-12-22-28z" fill="#5a4a9c"/><path d="M110 40c-52 0-78 38-78 84 0 48 32 80 78 80s78-32 78-80c0-46-26-84-78-84z" fill="#7a66c8"/><path d="M96 44c0-22 6-34 16-40 10 8 14 22 12 40z" fill="#ffd76a"/><path d="M34 104c-16-6-26-2-28 8 2 12 16 18 28 14zM186 104c12-6 20-4 22 6" fill="#7a66c8"/><path d="M58 150c10 40 94 40 104 0-14 8-90 8-104 0z" fill="#ffb74a"/></g><g fill="#fff" stroke="#3b1f12" stroke-width="4"><ellipse cx="82" cy="100" rx="17" ry="'+(hurt?5:20)+'"/><ellipse cx="138" cy="100" rx="17" ry="'+(hurt?5:20)+'"/></g>'+(hurt?'':'<circle cx="86" cy="104" r="8" fill="#2a1710"/><circle cx="134" cy="104" r="8" fill="#2a1710"/>')+'<g fill="none" stroke="#3b1f12" stroke-width="5" stroke-linecap="round"><path d="M62 74l28 8M158 74l-28 8"/><path d="'+(hurt?'M92 142q18-14 36 0':'M86 132q24 22 48 0')+'"/></g>'+(hurt?'':'<path d="M94 137l5 10 6-7M126 137l-5 10-6-7" fill="#fff" stroke="#3b1f12" stroke-width="2.500"/>')+'<g fill="#ff9db0" opacity=".85"><ellipse cx="62" cy="124" rx="9" ry="6"/><ellipse cx="158" cy="124" rx="9" ry="6"/></g></svg>'
const shopPic=['shopping-bags','credit-card','receipt','chopsticks','money-bag'],way=[['water-wave','evergreen-tree'],['@boat','@bridge'],['magnifying-glass-tilted-left','musical-note']]
const extra={'@boat':'<svg viewBox="0 0 100 100"><g stroke="#4b2b16" stroke-width="4" stroke-linejoin="round"><path d="M50 12v48" fill="none"/><path d="M54 16c20 10 26 26 26 40H54z" fill="#fff7e2"/><path d="M46 24c-14 8-20 20-22 32h22z" fill="#ff8a7a"/><path d="M10 62h80l-12 22H24z" fill="#c98a4b"/></g><path d="M6 90q11-8 22 0t22 0 22 0 22 0" fill="none" stroke="#2f8fd0" stroke-width="6" stroke-linecap="round"/></svg>','@bridge':'<svg viewBox="0 0 100 100"><path d="M0 82q12-8 25 0t25 0 25 0 25 0v18H0z" fill="#7cc7f2"/><g stroke="#4b2b16" stroke-width="4" stroke-linejoin="round"><path d="M4 70q46-46 92 0v12q-46-40-92 0z" fill="#c98a4b"/><path d="M8 62V42M30 48V28M50 42V22M70 48V28M92 62V42M8 44q42-38 84 0" fill="none"/></g></svg>'}
const art=n=>extra[n]||I(n)
function view(g,d){
 const {btn,icon,plush,hero,story,names,gold,jp,young}=d,k=g.k,n=k===7?2:3,r=g.row,id=g.seq[g.i],now=g.i+Number(g.ok),sheet=[['rooms13',0,100],['more13',0,0],['fields13',0,100],['fields13',100,100]]
 const room={3:[2],4:[6],6:[8],7:[9+g.branch]}[k][0],atlas=['rooms13','fields13','more13'][room>>2],bg='background-image:var(--'+atlas+');background-position:'+(room%2*100)+'% '+(room%4>1?100:0)+'%'
 const top='<div class="top72">'+btn(icon('close'),'return16','icon','놀이 닫기')+'<b>'+names[k]+'</b><span>★ '+gold+'</span></div><div class="prog72"><i style="width:'+(g.end?100:now/n*100)+'%"></i></div>',open='<div class="game72 g75 k75'+k+(g.ok?' ok75':'')+(g.error?' no75':'')+'" style="'+bg+'">'+top
 if(g.end)return open+'<div class="end72"><div class="stars72"><i class="on72">★</i><i class="on72">★</i><i class="on72">★</i></div>'+hero()+'<h1>'+(k===7?['배를 타고 집을 찾았어요!','다리 건너 가족을 만났어요!','숲에서 친구를 찾았어요!','노랫소리를 듣고 친구가 왔어요!'][g.route]:['','','','손님이 모두 기뻐해요!','도깨비를 물리쳤어요!','','친구를 구했어요!'][k])+'</h1><p>코인 '+n*2+'개를 받았어요'+(g.prize?' · 축제 보너스 6개':'')+'</p><div class="two72">'+btn('한 번 더','fun10:'+k,'go72')+btn('놀이 광장','games10','stop72')+'</div></div></div>'
 const hear=(t,cls='')=>btn('<i>'+icon('sound',24)+'</i><b lang="'+(jp?'ja':'en')+'">'+t+'</b>','say10','say75 '+cls)
 let main=''
 if(k===3)main='<div class="scene75"><div class="who75">'+plush(4+g.i)+'</div>'+hear(r[0])+'</div><div class="counter75"><p class="q75">손님이 원하는 것을 건네 주세요</p><div class="pick75">'+g.options.map(j=>btn(I(shopPic[j])+'<b>'+['봉투','카드','영수증','젓가락','현금'][j]+'</b>','pick10:'+j,g.ok&&j===id?'yes75':g.error&&j===g.last?'bad75':g.ok?'dim75':'')).join('')+'</div></div>'
 else if(k===4)main='<div class="scene75"><div class="who75 foe75">'+goblin(g.ok)+'<div class="life75" aria-label="남은 힘 '+(3-now)+'">'+[0,1,2].map(i=>'<i class="'+(i<3-now?'':'out75')+'">'+heart+'</i>').join('')+'</div></div>'+hear(r[0])+'</div><div class="counter75"><p class="q75">알맞은 뜻을 고르면 도깨비가 깜짝 놀라요</p><div class="list75">'+g.options.map(j=>btn('<b>'+g.pool[j][1]+'</b>','pick10:'+j,g.ok&&j===id?'yes75':g.error&&j===g.last?'bad75':g.ok?'dim75':'')).join('')+'</div></div>'
 else if(k===6)main='<div class="scene75"><div class="who75 cage75">'+plush(3)+'<div class="locks75">'+[0,1,2].map(i=>'<i class="'+(i<3-now?'':'out75')+'">'+lock+'</i>').join('')+'</div></div><div class="word75"><h2>'+r[3]+'</h2>'+btn(icon('sound',22)+'들어 보기','say10','hear72')+'</div></div><div class="counter75"><p class="q75">순서대로 눌러 자물쇠를 풀어요</p><div class="slots75" lang="'+(jp?'ja':'en')+'">'+r[1].map((x,i)=>'<span class="'+(i<g.used.length?'in75':'')+'">'+(i<g.used.length?r[1][g.used[i]]:'')+'</span>').join('')+'</div><div class="chips75" lang="'+(jp?'ja':'en')+'">'+g.options.map(j=>btn('<b>'+r[1][j]+'</b>','pick10:'+j,g.used.includes(j)?'gone75':g.error&&j===g.last?'bad75':'')).join('')+'</div></div>'
 else main='<div class="scene75"><div class="who75">'+hero()+'</div><div class="word75"><h2>'+story[0]+'</h2></div></div><div class="counter75"><p class="q75">가고 싶은 쪽을 골라요</p><div class="road75">'+story.slice(1).map((o,j)=>btn(art(way[g.branch][j])+'<b lang="'+(jp?'ja':'en')+'">'+o[jp?3:2]+'</b><small>'+o[1]+'</small>','story10:'+j,g.ok?(g.pick===j?'yes75':'dim75'):'')).join('')+'</div></div>'
 const detail=k===7?story[1+(g.pick||0)][1]:k===6?r[0]+' · '+r[3]:r[3]||r[0]+' · '+r[1]
 const foot=g.ok?'<b>맞았어요! 코인 2개</b><span>'+detail+'</span>'+btn(g.i===n-1?'결과 보기':'계속하기','advance10','go72'):g.error?'<b>다시 해 봐요</b>'+btn(g.hint?detail:'힌트 보기','hint10','stop72'):''
 return open+main+(foot?'<div class="foot75" aria-live="polite">'+foot+'</div>':'')+'</div>'
}
return {view,pop,dodge,haul,sfx,busy:()=>busy}
})()
