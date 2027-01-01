/* 이 파일의 목록은 `node tools/release.mjs` 가 만든다. 직접 고치지 않는다 */
const CACHE='mongletalk-9e2b103e'
const CORE=['./','./light41.js?v=a685131a','./font71.css?v=56555571','./font71b.css?v=e5ed181c','./font71c.css?v=f292f1e3','./studio8.css?v=fd79c875','./ui63.css?v=52ca57ed','./art51.css?v=49db91a4','./play72.css?v=9d3d2fca','./frame71.css?v=518eb68a','./board73.css?v=0a791869','./skin75.css?v=fc28f967','./motion75.css?v=aa66ac6d','./skin76.css?v=bd4f8f17','./mock68-data.js?v=c38d44b0','./tile71.js?v=23420290','./guard77.js?v=413ff563','./safe78.js?v=79e57aa0','./keep76.js?v=609d5288','./play75.js?v=8d41277b','./play72.js?v=f138ef44','./frame71.js?v=3cac9793','./pen69-data.js?v=9d681117','./pen69.js?v=96098697','./talk66-data.js?v=262005ea','./course8.js?v=37d1cef0','./app8-late.js?v=4c7919c1','./app8-data.js?v=4693682d','./kanji70-data.js?v=15b21dc0','./kanji70-data2.js?v=b23f3289','./kanji70.js?v=f390fc31','./lab41.js?v=baa4d2f0','./kor46-art.js?v=639f4ef3','./subj57.js?v=67602a6a','./math73.js?v=2bb54d07','./korean46.js?v=47a85c8d','./bank54.js?v=bee61087','./voca62-data.js?v=dce5370e','./voca62-m.js?v=0f42ef09','./voca62-h.js?v=7cde2b24','./gram65-data.js?v=37d32da9','./gram65-en2.js?v=79b3c69d','./gram65-ja2.js?v=9cb87c04','./read65-2.js?v=c812ddc7','./more65.js?v=ff493feb','./say64.js?v=cc035bbf','./find63.js?v=749c82bc','./voca62-ja.js?v=b6197b93','./voca62-ja2.js?v=21f41a28','./voca62.js?v=d88c1c4b','./talk47-data.js?v=e9ba7ac8','./talk60-data.js?v=ccda5ad0','./talk80-data.js?v=30abaf0a','./talk81-data.js?v=2300cf70','./talk82-data.js?v=0216c9fd','./talk83-data.js?v=d2d2be71','./talk84-data.js?v=e1d54e42','./talk85-data.js?v=14842d70','./talk86-data.js?v=54715782','./talk87-data.js?v=79eb20a7','./lessons34.js?v=13d3bbb7','./science35.js?v=46421e59','./math37.js?v=992c8d07','./reading39.js?v=45a08b44','./writing40.js?v=2f09a48b','./workbook45.js?v=8a79516d','./assess43.js?v=73feac28','./pic61-data.js?v=9c7e28a7','./pic61.js?v=2c7183aa','./kor46-g1.js?v=8e70f4a0','./kor46-g2.js?v=608a59a2','./kor46-g3.js?v=37b16b35','./kor46-g4.js?v=17adc47c','./kor46-g5.js?v=f2cb915b','./kor46-g6.js?v=4b76bb6c','./math73-a.js?v=61f53fde','./math73-b.js?v=2c3028bd','./math73-c.js?v=af461953','./math73-d.js?v=4f897855','./math73-e.js?v=fffe4a58','./essay75.js?v=34dc4bdc','./essay76.js?v=5abfe106','./essay77.js?v=6549983d','./eng57-a.js?v=3b386b9e','./eng57-b.js?v=812c4310','./eng57-c.js?v=d519e839','./eng57-d.js?v=5d240f3f','./eng57-e.js?v=bb188497','./eng57-f.js?v=a44abfe0','./eng57-g.js?v=efef8144','./eng57-h.js?v=c0d3b0b5','./eng57-i.js?v=74a0bc6b','./sci57-a.js?v=abff5cfe','./sci57-b.js?v=607de629','./sci57-c.js?v=1021359a','./sci57-d.js?v=75ffee1a','./sci57-e.js?v=75c45e58','./sci57-f.js?v=d53eedbe','./sci57-g.js?v=1b68c814','./sci57-h.js?v=d61bbbff','./sci57-i.js?v=4fc719d1','./sci57-j.js?v=f98cd264','./kor57-a.js?v=a5abd2eb','./kor57-b.js?v=85149246','./kor57-c.js?v=040f6465','./kor57-d.js?v=53931dd7','./kor57-e.js?v=169d5363','./kor57-f.js?v=019b356e','./soc57-a.js?v=0c03f73d','./soc57-b.js?v=60dfb938','./soc57-c.js?v=b0e1b469','./soc57-d.js?v=8b1a333b','./soc57-e.js?v=ef7935b4','./soc57-f.js?v=209df504','./soc57-g.js?v=4d7fce8e','./soc57-h.js?v=46eb0386','./talk-index.js?v=9b1517f4','./talk47.js?v=2202e409','./azure60.js?v=6382a10a','./sync53.js?v=ad8fceca','./fig61.js?v=a55e1640','./math54-e.js?v=1f0530a0','./math54-s.js?v=a5138a55','./math54-t.js?v=185fef42','./pad67.js?v=f9634f2d','./month58.js?v=c494b843','./home52.js?v=bc7a3688','./save51.js?v=2d09c639','./app8.js?v=80103c07','./late81.js?v=a8c8d3b1','./mongle8.svg','./mongle8.webmanifest','./icon-192.png','./icon-512.png']
const ART='mongletalk-art'
const at=x=>new URL(x,self.registration.scope).href
/* 주소 뒤의 v 는 파일 내용으로 만든 값이다. 받은 내용이 v 와 맞을 때만 저장하므로, 저장한 것은 다시 확인하지 않아도 된다 */
const tag=u=>(u.match(/\?v=([0-9a-f]{8})$/)||[])[1]
const good=async(u,r)=>{
 if(!r.ok)return false
 const v=tag(u);if(!v)return true
 const h=await crypto.subtle.digest('SHA-1',await r.clone().arrayBuffer())
 return [...new Uint8Array(h)].slice(0,4).map(x=>x.toString(16).padStart(2,'0')).join('')===v
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE)
 /* 내용이 그대로인 파일은 이전 저장분을 옮겨 쓰고, 바뀐 파일만 새로 받는다 */
 await Promise.all(CORE.map(async x=>{
  const u=at(x),old=x.includes('?v=')&&await caches.match(u)
  if(old&&await good(u,old))return c.put(u,old)
  /* 방금 화면을 열며 받은 파일이면 다시 내려받지 않는다 */
  let r=tag(u)?await fetch(u):null
  if(!r||!await good(u,r))r=await fetch(new Request(u,{cache:'reload'}))
  if(!await good(u,r))throw Error(x);await c.put(u,r)
 }))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('mongletalk-')&&k!==CACHE&&k!==ART)await caches.delete(k)
 /* 예전에 받아 둔 녹음 파일을 지운다 */
 const old=await caches.open(ART);for(const k of await old.keys())if(k.url.includes('/voice/'))await old.delete(k)
 await self.clients.claim()
})()))
const wait=ms=>new Promise((_,no)=>setTimeout(no,ms))
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),base=new URL('./',self.registration.scope).pathname
 if(r.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(base))return
 const path=u.pathname.slice(base.length)
 /* 첫 화면: 새 내용을 먼저 찾고, 느리거나 끊기면 저장분을 쓴다 */
 if(r.mode==='navigate'&&(path===''||path==='index.html'))return e.respondWith((async()=>{
  const c=await caches.open(CACHE)
  try{const res=await Promise.race([fetch(r,{cache:'no-cache'}),wait(4000)]);if(res.ok){c.put(at('./'),res.clone()).catch(()=>{});return res}return await c.match(at('./'))||res}
  catch{return await c.match(at('./'))||fetch(r)}
 })())
 /* 그림: 한 번 받으면 저장해 두고 다시 쓴다. 바꿀 때는 파일 이름을 새로 짓는다 */
 if(/^(art51|pic73|pic74|pic75|scene61|font71)\//.test(path))return e.respondWith((async()=>{
  const c=await caches.open(ART),old=await c.match(r.url);if(old)return old
  const res=await fetch(r);if(res.status===200)c.put(r.url,res.clone()).catch(()=>{});return res
 })())
 if(!/\.(js|css|svg|png|webmanifest)$/.test(path)||path==='sw8.js')return
 /* 코드: 저장분을 바로 쓴다. v 가 없는 파일만 뒤에서 새 내용이 있는지 확인한다 */
 e.respondWith((async()=>{
  const c=await caches.open(CACHE),old=await c.match(r.url)
  if(old&&tag(r.url))return old
  const fresh=fetch(r.url,tag(r.url)?{}:{cache:'no-cache'}).then(async res=>{if(CORE.some(x=>at(x)===r.url)&&await good(r.url,res))c.put(r.url,res.clone()).catch(()=>{});return res})
  if(old){e.waitUntil(fresh.catch(()=>{}));return old}
  try{return await fresh}catch{return await c.match(r.url,{ignoreSearch:true})||Response.error()}
 })())
})
