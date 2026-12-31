window.assess43=({reg20,term27,questions22,subjects20,grade20,units20,esc,btn,shuffle,openSheet,closeSheet,sheet,stopAudio,save,render,day})=>{
 let current
 function scope(g,s,t,list){
 const r=reg20(),key=[g,s,t].join('-'),db=(r.review43??={})[key]??={},n=Math.min(4,list.length)
 const sets=Array.from({length:n},(_,j)=>list.slice(Math.floor(j*list.length/n),Math.floor((j+1)*list.length/n)))
 const passed=u=>s===4?!!r.done[u.id]&&!!r.writing[u.id]?.trim():u.ready&&u.score!=null
 const complete=k=>db[k]?.score!=null
 const ready=k=>k==='all'?sets.every((x,i)=>x.every(passed)&&complete(i)):sets[+k]?.every(passed)
 return {g,s,t,list,db,sets,passed,complete,ready}
 }
 function panel(g,s,t,list){
 if(g>5||!s)return ''
 const c=scope(g,s,t,list)
 const row=(k,name,units)=>{
 const a=c.db[k],yes=c.ready(k),summary=c.complete(k)?s===4?'점검 완료':'최근 '+a.score+'/'+a.items.length:a?.picks.length?'이어 풀기':'시작'
 return '<article><small>'+units.map(u=>esc(u.name)).join(' · ')+'</small><div>'+(yes?btn(name+' · '+summary,'exam43:'+k,'test42'):'<span class="locked42">'+name+'　'+(k==='all'?'월말평가 완료 후':units.filter(c.passed).length+' / '+units.length+'단원 완료')+'</span>')+'</div></article>'
 }
 return '<div class="paper42"><details '+(list.some(c.passed)?'open':'')+'><summary>월말평가 · 학기 전체평가</summary><p>'+(s===4?'글쓰기 완료 후 내 글을 돌아보고 수정 계획을 남겨요. 직접 점검하며 점수는 매기지 않아요.':'수업과 단원평가를 마친 순서에 따라 열려요. 기존 문항을 다시 푸는 누적 학습지예요.')+'</p><small>학습 월차는 진도 기준이며 달력과 무관해요.</small>'+c.sets.map((group,i)=>row(i,(i+1)+'회 월말평가',group)).join('')+row('all','학기 전체평가',list)+'</details></div>'
 }
 function make(c,k){
 const old=c.db[k],items=[]
 for(let u of k==='all'?c.list:c.sets[+k]){
 if(c.s===4){items.push({name:u.name,id:u.id});continue}
 let bank=questions22(u)
 if(c.s===1){
 const x=units20[u.id]
 if(!bank.some(b=>b[0]===x[2]))bank.push([x[2],x[1],...x.slice(3,6)])
 }
 for(let b of bank.slice(0,k==='all'?2:3)){
 let choices=[...new Set(b.slice(2,5).map(String))]
 if(choices.length>1)items.push({name:u.name,q:b[0],why:b[1],choices,order:shuffle(choices.map((_,i)=>i))})
 }
 }
 c.db[k]={items:shuffle(items),picks:[],best:old?.best||0}
 }
 function draw(){
 const {c,k}=current,r=reg20(),a=c.db[k],i=a.picks.length,u=a.items[i],writing=c.s===4
 let h='<section class="ws42"><small>'+grade20(c.g)+' · '+subjects20[c.s]+' '+(c.t+1)+'학기</small><h2>'+(k==='all'?'학기 전체평가':(+k+1)+'회 월말평가')+'</h2>'
 if(c.complete(k)){
 h+='<h3>'+(writing?'내 글 점검을 마쳤어요':'최근 '+a.score+' / '+i+'　·　최고 '+a.best)+'</h3>'+(f=>writing?f():window.gd77?.veil(f)||'')(()=>a.items.map((item,j)=>{
 const p=a.picks[j]
 return '<details '+(!writing&&p?'open':'')+'><summary>'+esc(item.name)+(writing?'':p?' · 다시 보기':' · 정답')+'</summary>'+(writing?'<p>'+esc(p)+'</p>':'<p>'+esc(item.q)+'</p><p>내 답　'+esc(item.choices[p])+'<br>정답　'+esc(item.choices[0])+'</p><p>'+esc(item.why)+'</p>')+'</details>'
 }).join(''))+btn(writing?'다시 점검':'다시 풀기','retry43','soft')+btn('수업으로','leave43','primary')
 }else{
 h+='<small>'+esc(u.name)+' · '+(i+1)+' / '+a.items.length+'</small><progress value="'+(i+1)+'" max="'+a.items.length+'"></progress>'
 if(writing){
 h+='<blockquote>'+esc(r.writing[u.id])+'</blockquote><p>'+esc(units20[u.id][3])+'</p><label>'+(k==='all'?'지난 점검과 비교해 달라진 점이나 다음 글에 적용할 점을 써 보세요.':'잘 쓴 부분이나 바꾸고 싶은 부분을 한 가지 적어 보세요.')+'<textarea id="reflection43" rows="3" maxlength="500">'+esc(a.draft||'')+'</textarea></label>'+btn('기록하고 다음으로','reflect43','primary')+'<p role="status" id="message43"></p>'
 if(k==='all'){
 let prev=c.db[c.sets.findIndex(xs=>xs.some(v=>v.id===u.id))]
 h+='<details><summary>지난 월말 기록</summary>'+esc(prev?.picks?.[prev.items.findIndex(v=>v.id===u.id)]||'')+'</details>'
 }
 }else h+='<h3>'+esc(u.q)+'</h3>'+u.order.map(j=>btn(esc(u.choices[j]),'pick43:'+j,'choice42')).join('')+'<small>마지막 문제를 풀면 채점해요.</small>'
 }
 openSheet(h+'</section>')
 }
 function act(a,v){
 let r=reg20(),g=r.g,s=r.s
 if(!s||g>=6)return
 stopAudio()
 if(a==='exam43'){
 let {t,list}=term27(g,s),c=scope(g,s,t,list)
 if(!/^(all|[0-3])$/.test(v)||!c.ready(v))return
 current={c,k:v}
 if(!c.db[v])make(c,v)
 save();draw();return
 }
 if(!current||!sheet.open||!sheet.querySelector('.ws42'))return
 const {c,k}=current,rec=c.db[k]
 if(a==='leave43')return closeSheet()
 if(a==='retry43'&&c.complete(k)){make(c,k);save();render();draw();return}
 if(c.complete(k))return
 if(a==='pick43'&&s!==4&&rec.items[rec.picks.length]?.order.includes(+v))rec.picks.push(+v)
 else if(a==='reflect43'&&s===4){
 if(!rec.draft?.trim()){sheet.querySelector('#message43').textContent='한 줄을 남겨 주세요.';return}
 rec.picks.push(rec.draft.trim());rec.draft=''
 }else return
 if(rec.picks.length===rec.items.length){
 rec.score=s===4?rec.items.length:rec.picks.filter(x=>x===0).length
 rec.best=Math.max(rec.best,rec.score);rec.date=day();render()
 }
 save();draw()
 }
 sheet.addEventListener('input',e=>{if(e.target.id==='reflection43'&&current){current.c.db[current.k].draft=e.target.value;save()}})
 sheet.addEventListener('close',()=>{if(!sheet.open)current=null})
 return {panel,act}
}
