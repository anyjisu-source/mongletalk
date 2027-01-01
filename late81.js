/* 첫 화면을 먼저 띄우고 수업 자료는 뒤이어 받는다. index.html 에서 type="late" 로 적은 파일을 적힌 차례대로 읽는다.
   다 읽으면 window.ready81 이 켜지고 'late81' 이벤트가 난다. 그 전에 누른 버튼은 기다렸다가 대신 눌러 준다 */
;(()=>{
const files=[...document.querySelectorAll('script[type="late"]')],lost=[];let done=0,wait='',bar=null
const mark=n=>{for(const x of document.head.childNodes)if(x.nodeType===8&&x.data===n)return x}
/* 늦게 온 파일이 넣은 스타일은 원래 자리로 옮겨 모양이 달라지지 않게 한다 */
let last=document.head.lastElementChild
const place=src=>{const n=src.match(/([\w-]+)\.js/)?.[1],at=mark(n);for(let x=last?.nextElementSibling;x;){const y=x.nextElementSibling;at?at.before(x):last=x;x=y}}
const load=(src,ok,no)=>{const s=document.createElement('script');s.async=false;s.onload=()=>{place(src);ok()};s.onerror=no;s.src=src;document.body.append(s)}
function show(){
 if(bar)return
 bar=document.createElement('div');bar.setAttribute('role','status')
 bar.style.cssText='position:fixed;z-index:99;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(320px,86vw);padding:14px 18px 20px;border-radius:18px;background:#1f3a5f;color:#fff;font:700 17px/1.4 Pretendard,sans-serif;text-align:center;box-shadow:0 8px 24px #0005;overflow:hidden'
 const line=document.createElement('i');line.style.cssText='position:absolute;left:0;bottom:0;height:7px;background:#ffd24d;transition:width .3s'
 bar.append(line,'');document.body.append(bar);how();const t=setInterval(()=>bar.isConnected&&!window.ready81&&bar.children.length===1&&bar.firstChild.tagName==='I'?how():clearInterval(t),400)
}
/* 처음 한 번만 오래 걸린다. 얼마나 받았는지 보여 준다 */
function how(){if(!bar)return;const got=new Set(performance.getEntriesByType('resource').map(x=>x.name)),n=Math.min(99,Math.max(4,Math.round(Math.max(done,files.filter(f=>got.has(f.src||new URL(f.getAttribute('src'),location).href)).length)/files.length*100)));bar.firstChild.style.width=n+'%';bar.lastChild.data='수업 자료를 받고 있어요 · '+n+'%'}
function hold(e){
 const b=e.target.closest?.('[data-a]');if(!b)return
 e.stopImmediatePropagation();e.preventDefault();wait=b.dataset.a;show()
}
addEventListener('click',hold,true)
function end(){
 /* app8.js 의 나머지 반쪽이나 기본 자료가 없으면 아무 화면도 열 수 없다. 버튼을 막아 둔 채 새로고침을 권한다 */
 if(lost.some(x=>/app8-(late|data)/.test(x))){show();bar.firstChild.remove();bar.lastChild.data='인터넷이 끊겨 수업을 다 못 받았어요. ';const b=document.createElement('button');b.textContent='다시 받기';b.style.cssText='display:block;margin:10px auto 0;padding:10px 22px;border:0;border-radius:12px;background:#ffd24d;color:#1f3a5f;font:inherit';b.onclick=()=>location.reload();bar.append(b);return}
 window.ready81=true;removeEventListener('click',hold,true)
 dispatchEvent(new Event('late81'))
 if(lost.length){show();bar.firstChild.remove();bar.lastChild.data='수업 자료 일부를 못 받았어요. 인터넷을 확인하고 새로고침해 주세요.';setTimeout(()=>bar.remove(),7000)}
 else bar?.remove()
 if(!wait)return
 const b=[...document.querySelectorAll('[data-a]')].find(x=>x.dataset.a===wait)||Object.assign(document.createElement('button'),{hidden:true})
 if(!b.isConnected){b.dataset.a=wait;document.body.append(b);b.click();b.remove()}else b.click()
}
/* 못 받은 파일은 한 번 더 차례로 받아 본다 */
function again(){
 const x=lost.shift();if(!x)return end()
 load(x,again,()=>{lost.length=0;lost.push(x);end()})
}
const step=()=>{done++;how();if(done===files.length)lost.length?setTimeout(again,1200):end()}
if(!files.length)return end()
for(const f of files)load(f.src||f.getAttribute('src'),step,()=>{lost.push(f.getAttribute('src'));step()})
})()
