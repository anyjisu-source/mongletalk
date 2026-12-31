(()=>{
const key='mongle-display-41',root=document.documentElement
let value=100
const choices=[['야간',57],['편안하게',82],['원래 밝기',100]]
const css=document.createElement('style')
css.textContent=`
html[data-dim41] {--bg24:#dde6e4!important;background:#dde6e4}
html[data-dim41] body,html[data-dim41] #app:is(.skin4,.skin5) {background-color:#dde6e4}
html[data-dim41]::after{content:'';position:fixed;inset:0;background:black;opacity:var(--dim41);pointer-events:none;z-index:2147483647}
html[data-dim41] #sheet[open]{filter:brightness(var(--lit41))}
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
@media print, (forced-colors:active){html[data-dim41]::after{display:none}html[data-dim41] #sheet[open]{filter:none}}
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
try{const n=Number(localStorage.getItem(key));if(Number.isInteger(n)&&n>=45&&n<=100)value=n}catch{}
apply(value)
window.light41=()=>'<div class="light41"><label for="range41">앱 화면 밝기 <output id="amount41">'+value+'%</output></label><input id="range41" type="range" min="45" max="100" value="'+value+'"><div>'+choices.map(([s,n])=>'<button type="button" data-tone41="'+n+'" aria-pressed="'+(n===value)+'">'+s+'</button>').join('')+'</div><small>이 기기의 모든 학습자에게 바로 적용돼요.</small></div>'
document.addEventListener('input',e=>{if(e.target.id==='range41')apply(+e.target.value,true)})
document.addEventListener('click',e=>{const b=e.target.closest('[data-tone41]');if(b)apply(+b.dataset.tone41,true)})
window.addEventListener('storage',e=>{if(e.key===key)apply(e.newValue===null?100:+e.newValue)})
})()
