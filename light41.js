(()=>{
const key='mongle-display-41',root=document.documentElement
let value=100
const choices=[['많이 낮게',57],['조금 낮게',82],['원래 밝기',100]]
const css=document.createElement('style')
css.textContent=`
/* 배경 그림이 있는 화면(data-bg)은 덮지 않는다. 위에 얹는 검은 막이 그림까지 함께 어둡게 한다 */
html[data-dim41]:not([data-bg]) {--bg24:#dde6e4!important;background:#dde6e4}
html[data-dim41]:not([data-bg]) body,html[data-dim41]:not([data-bg]) #app:is(.skin4,.skin5) {background-color:#dde6e4}
html[data-dim41]::after{content:'';position:fixed;inset:0;background:black;opacity:var(--dim41);pointer-events:none;z-index:2147483647}
html[data-dim41] :is(#sheet,#guard77)[open]{filter:brightness(var(--lit41))}
html[data-dim41] #app:is(.skin4,.skin5) :is(.headNew nav,.rail24,.tile24,.topics24 button,.who,.lang,.school20 .card20,.study24 article){background-color:#f0f5f2;border-color:#c9d8d5}
html[data-dim41] #app:is(.skin4,.skin5) .listen24{background:#dceae7}
html[data-dim41] #app:is(.skin4,.skin5) .rail24 .tile24{background:transparent}
#sheet .light41{background:#e7efec;color:#1e4141;border-radius:18px;padding:15px;margin:14px 0}
#sheet .light41 label{display:flex;justify-content:space-between;align-items:center;font-weight:600}
#sheet .light41 input{display:block;width:100%;height:36px;accent-color:#17645c;margin:5px 0;cursor:pointer;padding:0}
#sheet .light41 div{display:flex;gap:5px}
#sheet .light41 button{flex:1;min-width:0;padding:9px 2px;font-size:14px;white-space:normal;min-height:42px;background:#f7fbfa;color:#25433c;border-radius:12px}
#sheet .light41 button[aria-pressed=true]{background:#1d635e;color:white}
#sheet .light41 small{display:block;margin-top:10px;color:#345653}
/* 어두운 화면: 색을 뒤집고, 그림과 사진은 한 번 더 뒤집어 원래 색으로 둔다 */
html[data-dark41]{background:#fff!important;color-scheme:light;scrollbar-color:#4a525b #15191d;scrollbar-gutter:auto!important;filter:invert(.92) hue-rotate(180deg)}
html[data-dark41] :is(#sheet,dialog)[open]{filter:invert(.92) hue-rotate(180deg)}
/* 칠판 수업은 본래 짙은 화면이라 뒤집지 않고 밝기만 조금 낮춘다 */
html[data-dark41] :is(#sheet,dialog)[open]:has(.t47,.s46,.cb75){filter:brightness(.9)}
html[data-dark41] dialog:has(.t47,.s46,.cb75) .keep41{filter:none!important}
html[data-dark41] dialog::backdrop{background:#000a!important}
html[data-dark41] .keep41{filter:invert(1) hue-rotate(180deg) brightness(.94)!important}
html[data-dark41] .keep41 .keep41{filter:none!important}
#sheet .light41 .tone41{margin:4px 0 14px}
@media print, (forced-colors:active){html[data-dim41]::after{display:none}html[data-dim41] :is(#sheet,#guard77)[open],html[data-dark41],html[data-dark41] :is(#sheet,#guard77)[open],html[data-dark41] .keep41{filter:none!important}}
`
document.head.append(css)
function apply(n,persist=false){
 if(!Number.isInteger(n)||n<45||n>100)return
 value=n
 root.toggleAttribute('data-dim41',n!==100)
 root.style.setProperty('--dim41',String(1-n/100))
 root.style.setProperty('--lit41',String(n/100))
 const meta=document.querySelector('meta[name=theme-color]')
 if(meta)meta.content=n===100?'#f5f8f5':'rgb('+[221,230,228].map(x=>Math.round(x*n/100)).join(',')+')'
 const el=document.querySelector('#range41')
 if(el){
 el.value=n
 document.querySelector('#amount41').textContent=n+'%'
 document.querySelectorAll('[data-tone41]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tone41===n))
 }
 if(persist)try{localStorage.setItem(key,n)}catch{document.querySelector('.light41 small').textContent='이 창에서만 적용돼요.'}
}
/* ---------- 어두운 화면 ---------- */
const key2='mongle-dark-41',sys=window.matchMedia?.('(prefers-color-scheme: dark)');let mode='light',eye=null,wait=0
try{const m=localStorage.getItem(key2);if(['light','dark','auto'].includes(m))mode=m}catch{}
const pic=e=>{
 if(e.tagName==='DIALOG')return false
 if(/^(IMG|VIDEO|CANVAS|IFRAME|PHOTO-61)$/.test(e.tagName))return true
 if(e.tagName==='svg'){const v=e.viewBox?.baseVal;return !!v&&Math.min(v.width,v.height)>40&&!e.querySelector('text')&&!e.closest('.sv67,.all67')}
 if(!(e instanceof HTMLElement))return false
 if([null,'::before','::after'].some(p=>/url\(/.test(getComputedStyle(e,p).backgroundImage)))return true
 /* 본래 짙은 색인 큰 카드는 뒤집으면 눈부시므로 그대로 둔다 */
 if(e.offsetHeight<110||e.offsetWidth<150)return false
 const c=getComputedStyle(e),l=((/gradient/.test(c.backgroundImage)?c.backgroundImage:'')+c.backgroundColor).match(/rgba?\([^)]*\)/g)||[],n=l.map(x=>x.match(/[\d.]+/g).map(Number)).filter(x=>x[3]===undefined||x[3]>.6)
 return n.length>0&&n.every(x=>x[0]*.3+x[1]*.59+x[2]*.11<120)
}
function scan(){wait=0;for(const e of document.body.querySelectorAll('*:not(.keep41,svg *,script,style)'))if(e!==document.body&&e.id!=='app'&&!e.matches('main,.shwrap')&&pic(e))e.classList.add('keep41')}
function dark(m,persist){
 mode=m;const on=m==='dark'||m==='auto'&&!!sys?.matches
 root.toggleAttribute('data-dark41',on)
 if(on&&!eye&&document.body){scan();eye=new MutationObserver(()=>{wait||=requestAnimationFrame(scan)});eye.observe(document.body,{childList:true,subtree:true})}
 if(!on&&eye){eye.disconnect();eye=null}
 const meta=document.querySelector('meta[name=theme-color]');if(meta&&on)meta.content='#15191d'
 document.querySelectorAll('[data-dark]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dark===mode))
 if(persist){try{localStorage.setItem(key2,m)}catch{}if(!on)apply(value)}
}
sys?.addEventListener?.('change',()=>mode==='auto'&&dark('auto'))
document.addEventListener('click',e=>{const b=e.target.closest('[data-dark]');if(b)dark(b.dataset.dark,true)})
if(document.body)dark(mode);else document.addEventListener('DOMContentLoaded',()=>dark(mode))
if(mode==='dark'||mode==='auto'&&sys?.matches)root.setAttribute('data-dark41','')
try{const n=Number(localStorage.getItem(key));if(Number.isInteger(n)&&n>=45&&n<=100)value=n}catch{}
apply(value)
window.light41=()=>'<div class="light41"><b>화면 색</b><div class="tone41">'+[['light','밝게'],['dark','어둡게'],['auto','기기 설정대로']].map(([k,n])=>'<button type="button" data-dark="'+k+'" aria-pressed="'+(k===mode)+'">'+n+'</button>').join('')+'</div><label for="range41">앱 화면 밝기 <output id="amount41">'+value+'%</output></label><input id="range41" type="range" min="45" max="100" value="'+value+'"><div>'+choices.map(([s,n])=>'<button type="button" data-tone41="'+n+'" aria-pressed="'+(n===value)+'">'+s+'</button>').join('')+'</div><small>이 기기의 모든 학습자에게 바로 적용돼요.</small></div>'
document.addEventListener('input',e=>{if(e.target.id==='range41')apply(+e.target.value,true)})
document.addEventListener('click',e=>{const b=e.target.closest('[data-tone41]');if(b)apply(+b.dataset.tone41,true)})
window.addEventListener('storage',e=>{if(e.key===key)apply(e.newValue===null?100:+e.newValue)})
})()
