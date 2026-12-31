/* 기록 보관 도우미: 백업 글자 정리, 두 기기의 기록 합치기 */
window.save51=(()=>{
const dict=o=>!!o&&typeof o==='object'&&!Array.isArray(o)
/* 국어 오답에는 글자판 그림이 들어 있다. 실행될 수 있는 것은 모두 없애고 그림만 남긴다 */
const html=s=>{
 const t=document.createElement('template');t.innerHTML=s
 t.content.querySelectorAll('script,style,iframe,object,embed,link,meta,base,form,input,textarea,button,a,foreignObject,animate,set,use').forEach(x=>x.remove())
 t.content.querySelectorAll('*').forEach(x=>{for(const a of [...x.attributes])if(/^on|^srcdoc$|^formaction$|^xlink/i.test(a.name)||/^\s*(javascript|data:text)/i.test(a.value)||a.name==='src'&&!/^\.\/(?:img46|pic73|pic74)\/[a-z0-9_-]+\.webp$/.test(a.value))x.removeAttribute(a.name)})
 return t.innerHTML
}
const board=/^school20\/(kor46\/(miss|more)|bank54\/miss)\//,raw=/^school20\/(writing|kor46\/text|notes29)\//
function clean(o,path=''){
 for(const k of Object.keys(o)){
  const v=o[k],p=path+k
  if(typeof v==='string'){
   if(v.length>(board.test(p)?40000:8000))throw Error('long '+p)
   if(/[<>]/.test(v))o[k]=board.test(p)?html(v):raw.test(p)?v:v.replaceAll('<','＜').replaceAll('>','＞')
  }else if(v&&typeof v==='object')clean(v,p+'/')
 }
 return o
}
/* 문제가 있는 항목만 비우고 나머지는 살린다 */
const parts=[['치르던 시험',['school20','test21']],['지난 시험 결과',['school20','results21']],['단원 평가 점수',['school20','scores22']],['학원 수업 날짜',['school20','read22']],['옛 연습 오답',['school20','miss'],{}],['논술 글',['school20','writing'],{}],['글감 창고 글',['school20','essay69']],['학원 활동 날짜',['school20','days'],{}],['국어 수업 기록',['school20','kor46']],['과목 오답',['school20','errors27']]]
function rescue(raw,strict){
 try{return strict(raw)}catch{}
 const all=JSON.parse(raw),p=all.profile;if(!dict(p))throw Error()
 const list=[...parts,...Object.keys(p.tracks||{}).map(k=>['회화 '+k+' 진도',['tracks',k]]),['학원 기록 전체',['school20']]]
 const drop=(doc,[,path,empty])=>{const o=path.slice(0,-1).reduce((x,k)=>x?.[k],doc.profile),k=path.at(-1);if(!o||o[k]===undefined)return false;if(empty)o[k]={...empty};else delete o[k];return true}
 for(const x of list){const d=JSON.parse(raw);if(!drop(d,x))continue;try{const r=strict(JSON.stringify(d));r.lost51=[x[0]];return r}catch{}}
 const d=JSON.parse(raw),lost=[]
 for(const x of list){if(!drop(d,x))continue;lost.push(x[0]);try{const r=strict(JSON.stringify(d));r.lost51=lost;return r}catch{}}
 throw Error('broken')
}
/* 두 기기 기록 합치기. late 는 더 나중에 저장한 쪽('a' 또는 'b') */
const own=new Set(['miss','more','errors27','seeds','round','resume','live','test21','cards','queue','lastTest','skill','draft','family'])
const setting=new Set(['age','lang','goal','voice','speed','time','learner','face76','g','s','wear','pal','costume','mode','lv','level','next','reportDays','nickname','reading','alarm','large28'])
function mix(a,b,late,key=''){
 if(a===undefined||a===null)return b
 if(b===undefined||b===null)return a
 const top=late==='b'?b:a
 if(key==='cards'&&dict(a)&&dict(b)){const r={...a};for(const k in b){const x=a[k],y=b[k];r[k]=!x?y:(y.last||'')===(x.last||'')?(late==='b'?y:x):(y.last||'')>(x.last||'')?y:x}return r}
 /* 글은 반씩 섞지 않고, 더 나중에 쓴 한 편을 통째로 고른다 */
 if(key==='essay69'&&dict(a)&&dict(b)){const r={...a};for(const k in b){const x=a[k],y=b[k];r[k]=!x?y:(y?.d||'')===(x.d||'')?(late==='b'?y:x):(y?.d||'')>(x.d||'')?y:x}return r}
 if(key==='more'&&dict(a)&&dict(b)){const r={...a};for(const k in b)r[k]=a[k]===undefined||late==='b'?b[k]:a[k];return r}
 if(own.has(key)||setting.has(key))return top
 if(Array.isArray(a)&&Array.isArray(b)){const seen=new Set(),r=[];for(const x of [...a,...b]){const id=x?.uid||JSON.stringify(x);if(!seen.has(id)){seen.add(id);r.push(x)}}return r.slice(-60)}
 if(dict(a)&&dict(b)){const r={...a};for(const k in b)r[k]=mix(a[k],b[k],late,k);return r}
 if(typeof a==='number'&&typeof b==='number')return Math.max(a,b)
 if(typeof a==='string'&&typeof b==='string'&&/^\d{4}-\d\d-\d\d/.test(a)&&/^\d{4}-\d\d-\d\d/.test(b))return a>b?a:b
 if(typeof a==='string'&&typeof b==='string')return top||a||b
 return top
}
return {clean,rescue,mix}
})()
