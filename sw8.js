/* 이 파일의 목록은 `node tools/release.mjs` 가 만든다. 직접 고치지 않는다 */
const CACHE='mongletalk-2db0f363'
const CORE=['./','./light41.js?v=a685131a','./font71.css?v=56555571','./font71b.css?v=e5ed181c','./font71c.css?v=09aec13e','./studio8.css?v=fd79c875','./ui63.css?v=52ca57ed','./art51.css?v=49db91a4','./play72.css?v=9d3d2fca','./frame71.css?v=92b752e1','./board73.css?v=0a791869','./skin75.css?v=fc28f967','./motion75.css?v=aa66ac6d','./skin76.css?v=a5b1140d','./mock68-data.js?v=c38d44b0','./tile71.js?v=037c0683','./guard77.js?v=413ff563','./safe78.js?v=79e57aa0','./keep76.js?v=609d5288','./play75.js?v=8d41277b','./play72.js?v=f138ef44','./frame71.js?v=3cac9793','./pen69-data.js?v=9d681117','./pen69.js?v=96098697','./kanji70-data.js?v=15b21dc0','./kanji70.js?v=a570d272','./talk66-data.js?v=262005ea','./course8.js?v=37d1cef0','./lessons34.js?v=d9f32efb','./science35.js?v=46421e59','./math37.js?v=992c8d07','./reading39.js?v=3b0bf736','./writing40.js?v=2f09a48b','./lab41.js?v=baa4d2f0','./workbook45.js?v=8a79516d','./assess43.js?v=73feac28','./pic61-data.js?v=6965a91e','./pic61.js?v=e1e6407a','./kor46-art.js?v=639f4ef3','./kor46-g1.js?v=8e70f4a0','./kor46-g2.js?v=608a59a2','./kor46-g3.js?v=37b16b35','./kor46-g4.js?v=17adc47c','./kor46-g5.js?v=f2cb915b','./kor46-g6.js?v=4b76bb6c','./subj57.js?v=ab39aced','./math73.js?v=c5d7cfc8','./math73-a.js?v=11a2a9b9','./math73-b.js?v=52d28fcf','./math73-c.js?v=2eedaf7c','./math73-d.js?v=3210ee7d','./math73-e.js?v=5a6e1db2','./essay75.js?v=fdd031c6','./essay76.js?v=6550fd23','./essay77.js?v=6549983d','./eng57-a.js?v=3b386b9e','./eng57-b.js?v=f30a9eaf','./eng57-c.js?v=d519e839','./eng57-d.js?v=5d240f3f','./eng57-e.js?v=bb188497','./eng57-f.js?v=a44abfe0','./eng57-g.js?v=0233493a','./eng57-h.js?v=c0d3b0b5','./eng57-i.js?v=74a0bc6b','./sci57-a.js?v=67067b8a','./sci57-b.js?v=1fd2c224','./sci57-c.js?v=1021359a','./sci57-d.js?v=3c2416be','./sci57-e.js?v=db2a4f5c','./sci57-f.js?v=d53eedbe','./sci57-g.js?v=1b68c814','./sci57-h.js?v=7c2bc380','./sci57-i.js?v=4fc719d1','./sci57-j.js?v=f98cd264','./kor57-a.js?v=a5abd2eb','./kor57-b.js?v=39132de3','./kor57-c.js?v=3f6b5126','./kor57-d.js?v=a7d3d769','./kor57-e.js?v=169d5363','./soc57-a.js?v=c3fb67b2','./soc57-b.js?v=463b01a3','./soc57-c.js?v=b0e1b469','./soc57-d.js?v=73343573','./soc57-e.js?v=9be24720','./soc57-f.js?v=f74f011a','./soc57-g.js?v=4d7fce8e','./soc57-h.js?v=46eb0386','./korean46.js?v=0d365c74','./talk47-data.js?v=4c005888','./talk60-data.js?v=ccda5ad0','./talk80-data.js?v=98e2d6f4','./talk81-data.js?v=f90701ef','./talk47.js?v=18df55cd','./azure60.js?v=6382a10a','./sync53.js?v=ad8fceca','./fig61.js?v=a55e1640','./math54-e.js?v=1f0530a0','./math54-s.js?v=a5138a55','./math54-t.js?v=185fef42','./pad67.js?v=f9634f2d','./bank54.js?v=bee61087','./voca62-data.js?v=dce5370e','./gram65-data.js?v=37d32da9','./more65.js?v=87435ebd','./say64.js?v=cc035bbf','./find63.js?v=749c82bc','./voca62-ja.js?v=b6197b93','./voca62.js?v=8c40fc0a','./month58.js?v=c494b843','./home52.js?v=efc17918','./save51.js?v=2d09c639','./app8.js?v=7521e448','./mongle8.svg','./mongle8.webmanifest','./icon-192.png','./icon-512.png']
const ART='mongletalk-art'
const at=x=>new URL(x,self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE)
 /* 내용이 그대로인 파일은 이전 저장분을 옮겨 쓰고, 바뀐 파일만 새로 받는다 */
 await Promise.all(CORE.map(async x=>{
  const u=at(x),old=x.includes('?v=')&&await caches.match(u)
  if(old)return c.put(u,old)
  const r=await fetch(new Request(u,{cache:'reload'}));if(!r.ok)throw Error(x);await c.put(u,r)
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
 /* 코드: 저장분을 바로 쓰고 뒤에서 새 내용이 있는지 확인한다 */
 e.respondWith((async()=>{
  const c=await caches.open(CACHE),old=await c.match(r.url)
  const fresh=fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok&&CORE.some(x=>at(x)===r.url))c.put(r.url,res.clone()).catch(()=>{});return res})
  if(old){e.waitUntil(fresh.catch(()=>{}));return old}
  try{return await fresh}catch{return await c.match(r.url,{ignoreSearch:true})||Response.error()}
 })())
})
