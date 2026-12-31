/* 수학 풀이판. 쓴 내용은 이 기기에 남아서 수업, 문제 은행, 오답 노트에서 다시 보인다 */
window.pad67=d=>{
const {btn,icon,esc,openSheet}=d,KEY='mongle.pad.v1',W=960,H=600
let DB;try{DB=JSON.parse(localStorage[KEY]||'{}')}catch{}
if(!DB||typeof DB!=='object'||Array.isArray(DB))DB={}
const okP=p=>typeof p==='string'&&/^M[\d ]+(L[\d ]+)*$/.test(p)
const mine=()=>{const w=d.who();return Object.prototype.hasOwnProperty.call(DB,w)&&DB[w]&&typeof DB[w]==='object'?DB[w]:(DB[w]={})}
const get=id=>{const x=mine()[id];return x&&Array.isArray(x.p)?x.p.filter(okP):[]}
const lines=p=>p.map(x=>'<path d="'+x+'"/>').join('')
const art=(p,c='')=>'<svg class="'+c+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="내가 쓴 풀이">'+lines(p)+'</svg>'
/* 오래된 풀이부터 지워서 한 사람에 80장, 전체 0.9MB를 넘지 않게 한다 */
function save(){
 for(const w of Object.keys(DB)){const k=Object.keys(DB[w]||{});k.sort((a,b)=>(DB[w][a].n||0)-(DB[w][b].n||0));for(const x of k.slice(0,-80))delete DB[w][x]}
 for(let i=0;i<200;i++){const s=JSON.stringify(DB);if(s.length<900000)try{localStorage[KEY]=s;return true}catch{}
  let o=null;for(const w of Object.keys(DB))for(const k of Object.keys(DB[w]))if(!o||(DB[w][k].n||0)<(DB[o[0]][o[1]].n||0))o=[w,k]
  if(!o)return false;delete DB[o[0]][o[1]]}
 return false
}
function put(id,t,p){const m=mine();if(p.length)m[id]={t:String(t).slice(0,160),d:d.day(),n:Date.now(),p};else delete m[id];return save()}
/* 문제 아래에 붙는 풀이판. 전에 쓴 풀이가 있으면 펼친 채로 보여 준다 */
function html(id,t,o={}){
 const p=get(id)
 const at=' class="pad67" data-id="'+esc(id)+'" data-t="'+esc(t)+'"',body='<div class="sv67"><svg viewBox="0 0 '+W+' '+H+'" aria-label="손가락이나 펜으로 푸는 칸">'+lines(p)+'</svg></div><div class="bar67"><button type="button" data-p67="undo">한 획 취소</button><button type="button" data-p67="wipe">모두 지우기</button><small aria-live="polite">'+(p.length?'저장된 풀이예요':'쓰면 저절로 저장돼요')+'</small></div>'
 return o.flat?'<div'+at+'>'+body+'</div>':'<details'+at+(p.length?' open':'')+'><summary>'+icon('edit',17)+' '+(p.length?'내 풀이':'풀이판')+'</summary>'+body+'</details>'
}
const list=()=>Object.entries(mine()).filter(([,x])=>Array.isArray(x.p)&&x.p.some(okP)).sort((a,b)=>(b[1].n||0)-(a[1].n||0))
const button=()=>{const n=list().length;return n?btn('<span><small>수학</small>내가 쓴 풀이</span><b>'+n+'장</b>'+icon('chev',16),'open67','retry27'):''}
function open(){
 const l=list()
 openSheet('<div class="all67"><h2>내가 쓴 풀이</h2>'+(l.length?'<p>수학 문제를 풀며 쓴 내용이에요. 최근 것부터 80장까지 남아요.</p>'+l.map(([id,x])=>'<figure>'+art(x.p.filter(okP))+'<figcaption><b>'+esc(x.t||'풀이')+'</b><small>'+esc(String(x.d||'').slice(5).replace('-','월 ').replace(/^0/,''))+'일</small><button type="button" data-p67="del" data-id="'+esc(id)+'">지우기</button></figcaption></figure>').join(''):'<p>아직 쓴 풀이가 없어요. 수학 문제 아래의 풀이판에 써 보세요.</p>')+'</div>')
}
/* ---------- 쓰기 ---------- */
let pen=null
const at=(s,e)=>{const r=s.getBoundingClientRect();return [Math.max(0,Math.min(W,Math.round((e.clientX-r.left)*W/r.width))),Math.max(0,Math.min(H,Math.round((e.clientY-r.top)*H/r.height)))]}
const note=(b,t)=>{const x=b.querySelector('.bar67 small');if(x)x.textContent=t}
const keep=b=>{const p=[...b.querySelectorAll('.sv67 path')].map(x=>x.getAttribute('d')),ok=put(b.dataset.id,b.dataset.t,p);note(b,!p.length?'쓰면 저절로 저장돼요':ok?'저장했어요':'기기에 남은 자리가 없어 저장하지 못했어요')}
document.addEventListener('pointerdown',e=>{
 const s=e.target.closest?.('.sv67 svg');if(!s||!e.isPrimary||e.button>0)return
 e.preventDefault();try{s.setPointerCapture(e.pointerId)}catch{}
 const [x,y]=at(s,e),p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d','M'+x+' '+y+'L'+x+' '+y);s.append(p);pen={id:e.pointerId,s,p,x,y,n:1}
})
document.addEventListener('pointermove',e=>{
 if(!pen||e.pointerId!==pen.id)return
 for(const v of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const [x,y]=at(pen.s,v);if(Math.hypot(x-pen.x,y-pen.y)<5||pen.n>1500)continue;pen.p.setAttribute('d',pen.p.getAttribute('d')+'L'+x+' '+y);pen.x=x;pen.y=y;pen.n++}
})
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,e=>{if(!pen||e.pointerId!==pen.id)return;const b=pen.s.closest('.pad67');pen=null;if(b)keep(b)})
document.addEventListener('click',e=>{
 const x=e.target.closest?.('[data-p67]');if(!x)return
 if(x.dataset.p67==='del'){delete mine()[x.dataset.id];save();x.closest('figure').remove();return}
 const b=x.closest('.pad67'),l=[...b.querySelectorAll('.sv67 path')];if(!l.length)return
 if(x.dataset.p67==='undo')l.at(-1).remove();else l.forEach(y=>y.remove())
 keep(b)
})
document.head.insertAdjacentHTML('beforeend',`<style>
.pad67{margin:14px 0 0;border:1px solid #ccd6e2;border-radius:16px;background:#fff;color:#14213a;overflow:hidden}
:is(#app,#sheet) .pad67>summary{display:flex;align-items:center;gap:7px;min-height:48px;padding:0 15px;margin:0;font-size:16px;font-weight:700;color:#14213a;cursor:pointer;list-style:none}.pad67>summary::-webkit-details-marker{display:none}:is(#app,#sheet) .pad67>summary:after{content:'';margin-left:auto;width:9px;height:9px;border:solid #55606f;border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg)}:is(#app,#sheet) .pad67[open]>summary:after{transform:translateY(2px) rotate(225deg)}
.sv67,.all67 figure svg{background:#fdfefe linear-gradient(#dfe9f2 1px,transparent 1px) 0 0/100% 8.34%}
.sv67{border-block:1px solid #dbe3ec}div.pad67 .sv67{border-top:0}.sv67 svg{display:block;width:100%;height:auto;aspect-ratio:960/600;touch-action:none;cursor:crosshair;user-select:none;-webkit-user-select:none}
.sv67 path,.all67 path{fill:none;stroke:#1f3f6b;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.bar67{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:9px 12px}#app .bar67 button,#sheet .bar67 button,#sheet .all67 button{min-height:44px;padding:0 15px;border:1px solid #c3cedb;border-radius:12px;background:#f5f8fb;color:#14213a;font:600 15px Pretendard,sans-serif;width:auto;margin:0}.bar67 small{margin-left:auto;font-size:14px;color:#4b586c}
.all67 figure{margin:16px 0 0;border:1px solid #d5dde7;border-radius:16px;overflow:hidden;background:#fff}.all67 figure svg{display:block;width:100%;height:auto}.all67 figcaption{display:flex;align-items:center;flex-wrap:wrap;gap:6px 12px;padding:10px 14px;border-top:1px solid #e3e9f0;font-size:16px;color:#14213a}.all67 figcaption b{flex:1 1 200px;min-width:0;word-break:keep-all;overflow-wrap:anywhere;font-weight:600}.all67 figcaption small{font-size:14px;color:#4b586c;white-space:nowrap}
@media(min-width:760px){.all67{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}.all67>h2,.all67>p{grid-column:1/-1}}
</style>`)
return {html,open,button,art,get,forget:n=>{delete DB[n];save()},has:id=>get(id).length>0}
}
