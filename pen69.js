/* 글감 창고: 글감을 고르고, 짜임을 적고, 쓰고, 고친 뒤 처음 글과 견준다. 기록은 S.school20.essay69 */
window.pen69=d=>{
const {btn,icon,esc,openSheet,sheet}=d,T=(window.PEN69||[]).map(x=>x.split('\n').map(r=>r.split('|')))
const db=()=>{const r=d.reg();return r.essay69??={}},clean=x=>x.replaceAll('<','＜').replaceAll('>','＞')
const list=g=>T[g]||[],size=g=>g<2?[30,80]:g<4?[80,200]:g<6?[150,350]:g<9?[300,600]:[500,1000]
let id='',step=0
const get=k=>{const [g,i]=k.split('-').map(Number);return {g,i,t:list(g)[i],w:db()[k]}}
const state=w=>!w?'새 글감':w.done?'완성':w.text?w.text.length+'자 씀':'짜임 적는 중'
function card(g){
 const l=list(g);if(!l.length)return ''
 return '<div class="store69"><div class="line"><h2>글감 창고</h2><b>'+l.filter((_,i)=>db()[g+'-'+i]?.done).length+' / '+l.length+'</b></div><p>수업에서 익힌 방법으로 새 글을 써 보세요.</p><div>'+l.map((t,i)=>btn('<em>'+t[0]+'</em><b>'+esc(t[1])+'</b><small>'+state(db()[g+'-'+i])+'</small>','write69:'+g+'-'+i,db()[g+'-'+i]?.done?'did69':'')).join('')+'</div></div>'
}
/* 어절 단위로 처음 글과 고친 글을 견준다 */
function diff(a,b){
 const cut=t=>t.replace(/\n/g,' \u00b6 ').split(/\s+/).filter(Boolean),x=cut(a),y=cut(b),line=(w,t)=>w==='\u00b6'?'<br>':t?'<'+t+'>'+esc(w)+'</'+t+'>':esc(w);if(x.length*y.length>400000)return null
 const m=Array.from({length:x.length+1},()=>new Uint16Array(y.length+1))
 for(let i=x.length-1;i>=0;i--)for(let j=y.length-1;j>=0;j--)m[i][j]=x[i]===y[j]?m[i+1][j+1]+1:Math.max(m[i+1][j],m[i][j+1])
 const A=[],B=[];let i=0,j=0
 while(i<x.length||j<y.length){if(i<x.length&&j<y.length&&x[i]===y[j]){A.push(line(x[i++]));B.push(line(y[j++]))}else if(j<y.length&&(i===x.length||m[i][j+1]>=m[i+1][j]))B.push(line(y[j++],'ins'));else A.push(line(x[i++],'del'))}
 return [A,B].map(l=>l.join(' ').replaceAll('<br> ','<br>'))
}
/* 글에서 바로 알 수 있는 것만 짚는다 */
function look(t,q,g){
 const s=t.split(/[.!?。！？]+["'”’)]*\s*/).map(x=>x.trim()).filter(Boolean),out=[],[lo]=size(g)
 if(t.length<lo)out.push('지금 '+t.length+'자예요. '+lo+'자쯤 되면 생각을 충분히 담을 수 있어요.')
 const same=s.find((x,i)=>s.indexOf(x)!==i);if(same)out.push('‘'+same.slice(0,18)+'’ 문장이 두 번 나와요.')
 const long=s.find(x=>x.length>(g<4?50:90));if(long)out.push('‘'+long.slice(0,14)+'…’ 문장이 길어요. 둘로 나누면 읽기 쉬워요.')
 const ends=s.map(x=>x.slice(-2));for(let i=2;i<ends.length;i++)if(ends[i]===ends[i-1]&&ends[i]===ends[i-2]){out.push('‘~'+ends[i]+'’로 끝나는 문장이 세 번 이어져요. 하나쯤 바꿔 보세요.');break}
 const many=Object.entries(t.split(/\s+/).reduce((o,w)=>{w=w.replace(/[.,!?“”‘’"'·]/g,'');if(w.length>1)o[w]=(o[w]||0)+1;return o},{})).sort((a,b)=>b[1]-a[1])[0];if(many&&many[1]>=5)out.push('‘'+many[0]+'’ 낱말을 '+many[1]+'번 썼어요. 다른 말로 바꾸거나 덜어 낼 곳이 있나요?')
 if(t&&!/[.!?。！？]["'”’)]*$/.test(t.trim()))out.push('마지막 문장에 문장 부호가 없어요.')
 if(g>3&&t.length>200&&!t.includes('\n'))out.push('문단이 하나예요. 짜임에 맞추어 줄을 바꾸면 읽기 쉬워요.')
 return out.length?out:['눈에 띄는 문제는 없어요. 소리 내어 읽으며 어색한 곳을 찾아보세요.']
}
function show(){
 const {g,t,w}=get(id),[kind,title,ask,parts,first,words]=t,P=parts.split('/'),[lo,hi]=size(g),n=(w.text||'').length
 const tabs='<div class="tab69">'+['짜임','쓰기','고치기','견주기'].map((x,i)=>btn((i+1)+' '+x,'step69:'+i,i===step?'on69':'')).join('')+'</div>',plan=w.plan.some(x=>x)?'<ol class="plan69">'+P.map((x,i)=>'<li><b>'+esc(x)+'</b> '+esc(w.plan[i]||'')+'</li>').join('')+'</ol>':''
 const area='<textarea id="text69" maxlength="4000" rows="'+(g<2?7:12)+'" placeholder="여기에 써 보세요." aria-label="내 글">'+esc(w.text||'')+'</textarea><p class="cnt69"><b id="cnt69">'+n+'자</b> · '+lo+'~'+hi+'자쯤이면 알맞아요</p>'
 let body=''
 if(step===0)body='<p>짧은 말로 적어도 돼요. 쓸 때 옆에서 보여 줘요.</p>'+P.map((x,i)=>'<label>'+(i+1)+'. '+esc(x)+'<textarea rows="2" maxlength="300" data-plan69="'+i+'">'+esc(w.plan[i]||'')+'</textarea></label>').join('')
 if(step===1)body='<div class="two69"><div>'+area+'</div><aside>'+plan+'<div class="tip69"><b>첫 문장이 막히면</b><p>'+esc(first)+'</p></div><div class="tip69"><b>쓸 만한 말</b><p>'+esc(words)+'</p></div></aside></div>'
 if(step===2)body=w.text?'<div class="two69"><div>'+area+'</div><aside><div class="tip69"><b>고칠 때 볼 곳</b><ul id="look69">'+look(w.text,t,g).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+plan+'</aside></div>':'<p>먼저 글을 써 주세요.</p>'
 if(step===3){const f=w.first,r=f!=null&&f!==w.text?diff(f,w.text||''):null;body=!w.text?'<p>먼저 글을 써 주세요.</p>':r?'<div class="cmp69"><section><h3>처음 쓴 글 · '+f.length+'자</h3><p>'+r[0]+'</p></section><section><h3>고친 글 · '+w.text.length+'자</h3><p>'+r[1]+'</p></section></div><p class="key69"><del>지운 말</del> <ins>새로 쓴 말</ins></p>':'<div class="cmp69"><section><h3>내 글 · '+w.text.length+'자</h3><p>'+esc(w.text)+'</p></section></div><p>아직 고친 곳이 없어요. 한 군데라도 바꿔 보면 처음 글과 견주어 볼 수 있어요.</p>'}
 const next=['쓰러 가기','다 썼어요, 고치기','처음 글과 견주기',w.done?'닫기':'완성하고 저장'][step]
 openSheet('<div class="w69"><small>'+d.grade(g)+' 논술 · '+kind+'</small><h2>'+esc(title)+'</h2><p class="ask69">'+esc(ask)+'</p>'+tabs+body+btn(icon('book',16)+' 종이에 쓰기','paper63:g|'+id,'print69')+'<footer>'+(step?btn('이전','back69','soft'):'')+btn(next,'next69','go69')+'</footer></div>')
}
sheet.addEventListener('input',e=>{
 const el=e.target;if(!id||!el.closest('.w69'))return
 const w=db()[id],v=clean(el.value);if(!w)return
 if(el.dataset.plan69!=null)w.plan[+el.dataset.plan69]=v
 else if(el.id==='text69'){w.text=v;w.done=false;sheet.querySelector('#cnt69').textContent=v.length+'자';const l=sheet.querySelector('#look69');if(l)l.innerHTML=look(v,null,get(id).g).map(x=>'<li>'+esc(x)+'</li>').join('')}
 w.d=d.day();d.save()
})
sheet.addEventListener('close',()=>{if(id&&!sheet.open){id='';d.render()}})
function act(a,v){
 if(a==='write69'){if(!/^\d+-\d$/.test(v)||!get(v).t)return;const w=db()[v]??={plan:['','',''],text:'',first:null,done:false,d:d.day()};id=v;step=w.done?3:w.first!=null?2:w.text?1:0;return show()}
 if(!id)return
 const w=db()[id]
 if(a==='step69'){if(+v>=2&&w.first==null&&w.text.trim())w.first=w.text;step=+v}
 if(a==='back69')step=Math.max(0,step-1)
 if(a==='next69'){
  if(step>=1&&!w.text.trim())return d.toast('먼저 글을 써 주세요.')
  if(step===1&&w.first==null)w.first=w.text
  if(step===3){if(!w.done){w.done=true;w.d=d.day();d.did()}d.save();return d.closeSheet()}
  step++
 }
 d.save();show()
}
document.head.insertAdjacentHTML('beforeend',`<style>
.store69{margin-top:22px;padding-top:18px;border-top:1px solid #e2d8c8}#app .store69 h2{margin:0;font-size:20px}.store69>p{margin:6px 0 12px;font-size:15px;color:#5b5145}
.store69>div:last-child{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:10px}
#app .store69 button[data-a^=write69]{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:3px 10px;text-align:left;padding:13px 14px;border:1px solid #e3d5bf;border-radius:14px;background:#fffdf9;color:#33281c;min-height:64px;height:auto;margin:0;width:100%}
.store69 em{grid-row:span 2;font-style:normal;font-size:14px;font-weight:700;color:#7a4517;background:#fbead3;border-radius:9px;padding:5px 9px}.store69 button b{font-size:16px;line-height:1.35;word-break:keep-all}.store69 button small{font-size:14px;color:#66594a}#app .store69 .did69{background:#eef7f0;border-color:#b9dcc5}
#sheet:has(.w69){width:min(1080px,96vw);max-width:1080px}.w69{color:#2a241c;font-size:17px;line-height:1.65;word-break:keep-all}.w69>small{font-size:14px;color:#6a5a47}.w69 h2{font-size:25px;margin:2px 0 6px!important}.ask69{margin:0 0 14px;font-size:18px}
.tab69{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 16px}#sheet .tab69 button{min-height:44px;padding:4px;border:1px solid #e0d2bc;border-radius:12px;background:#fffdf9;color:#4b3f31;font-size:15px;font-weight:700;margin:0}#sheet .tab69 .on69{background:#8a5426;border-color:#8a5426;color:#fff}
#sheet .w69 label{display:block;margin:12px 0;font-weight:700;font-size:16px}#sheet .w69 textarea{display:block;box-sizing:border-box;width:100%;margin:6px 0 0;padding:12px 14px;border:1px solid #cbb999;border-radius:14px;background:#fffefb;color:#241d14;font:400 17px/1.8 Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;resize:vertical}
.cnt69{margin:6px 2px 0!important;font-size:15px;color:#5b5145}.two69{display:grid;gap:14px}.tip69,.plan69{margin:0 0 12px;padding:13px 16px;border-radius:14px;background:#fbf3e6}.tip69 p{margin:3px 0 0}.tip69 ul{margin:5px 0 0;padding-left:19px}.plan69{list-style:none;background:#f1f5ea}.plan69 li+li{margin-top:5px}
.cmp69{display:grid;gap:14px}.cmp69 section{border:1px solid #e3d5bf;border-radius:16px;padding:14px 17px;background:#fffefb}.cmp69 h3{margin:0 0 6px;font-size:16px}.cmp69 p{margin:0;white-space:pre-wrap;line-height:1.9}.w69 del{color:#a03a2a;background:#fdebe6;text-decoration:line-through;border-radius:4px;padding:0 2px}.w69 ins{color:#1d6040;background:#e2f4e8;text-decoration:none;border-radius:4px;padding:0 2px;font-weight:600}.key69{font-size:15px;margin:10px 2px 0!important}
#sheet .print69{display:inline-flex;align-items:center;gap:6px;min-height:44px;margin:14px 0 0;padding:0 15px;border:1px solid #dcc9a8;border-radius:12px;background:#fffdf9;color:#5a4020;font-size:15px;font-weight:600;box-shadow:none}.w69 footer{display:flex;gap:10px;margin-top:18px}#sheet .w69 footer button{min-height:52px;margin:0;border-radius:14px;font-size:17px;padding:0 20px}#sheet .w69 .go69{flex:1;background:#8a5426;color:#fff}
@media(min-width:860px){.two69{grid-template-columns:1.7fr 1fr}.cmp69:has(section+section){grid-template-columns:1fr 1fr}}
</style>`)
const paper=k=>{const [g,i]=k.split('-').map(Number),t=list(g)[i];return t?{g,title:t[1],sub:d.grade(g)+' 논술 · '+t[0],kind:t[0],ask:t[2],parts:t[3].split('/'),first:t[4],words:t[5],size:size(g)}:null}
return {card,act,paper,titles:g=>list(g).map((t,i)=>[g+'-'+i,t[1],t[0]]),valid:x=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([k,w])=>/^\d{1,2}-\d$/.test(k)&&w&&typeof w==='object'&&Array.isArray(w.plan)&&w.plan.length<=3&&w.plan.every(p=>typeof p==='string'&&p.length<=300)&&typeof w.text==='string'&&w.text.length<=4000&&(w.first==null||typeof w.first==='string'&&w.first.length<=4000)&&typeof w.done==='boolean'&&/^\d{4}-\d\d-\d\d$/.test(w.d))}
}
