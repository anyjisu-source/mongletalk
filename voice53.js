/* 미리 녹음한 영어·일본어 문장 재생. 파일은 voice 폴더, 목록은 voice-list.js */
window.voice53=(()=>{
const list=window.VOICE53||{},sets={}
for(const l in list){const s=sets[l]=new Set();for(const g of ['f','m'])for(const x of (list[l][g]||'').split(' '))if(x)s.add(g+x)}
const hash=s=>{let x=2166136261;for(let i=0;i<s.length;i++)x=Math.imul(x^s.charCodeAt(i),16777619)>>>0;return x.toString(36)}
let el=null,run=0,want=''
const find=(lang,text,role)=>{const h=hash(text.trim()),s=sets[lang];if(!s)return null;for(const g of role==='m'?['m','f']:['f','m'])if(s.has(g+h))return './voice/'+lang+'/'+g+h+'.mp3';return null}
function stop(){run++;if(el){el.onended=el.onerror=null;try{el.pause()}catch{}}}
/* 녹음이 있으면 재생하고 true, 없으면 false. 재생이 안 되면 other 로 넘긴다 */
function play(lang,text,rate,done,other,own){
 const src=find(lang,text,want||own);want='';if(!src||typeof Audio!=='function')return false
 stop();const id=run;el??=new Audio();el.preservesPitch=true;el.src=src;el.defaultPlaybackRate=el.playbackRate=Math.min(1.5,Math.max(.5,rate/.9))
 const fail=()=>{if(id===run){run++;other()}}
 el.onended=()=>{if(id===run){run++;done?.(true)}};el.onerror=fail
 const p=el.play();p?.catch?.(e=>{if(e?.name!=='AbortError')fail()})
 return true
}
return {play,stop,find,role:g=>{want=g},playing:()=>!!el&&!el.paused&&!el.ended}
})()
