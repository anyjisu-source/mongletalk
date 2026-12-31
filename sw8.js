const CACHE='mongletalk-51-0'
const CORE=['./atlas18.css','./pastel18.css','./island17.css','./atlas17.css','./pieces16.css','./decor16.css','./cafe16.css','./lake16.css','./woods16.css','./ages16.css','./sprites15.css','./toys15.css','./board14.css','./friends13.css','./rooms13.css','./fields13.css','./more13.css','./valley12.css','./bunny12.css','./','./course8.js','./studio8.css','./app8.js','./light41.js','./lessons34.js','./science35.js','./math37.js','./reading39.js','./writing40.js','./lab41.js','./workbook45.js','./assess43.js','./kor46-art.js','./kor46-g1.js','./kor46-g2.js','./kor46-g3.js','./kor46-g4.js','./kor46-g5.js','./kor46-g6.js','./korean46.js','./talk47-data.js','./talk47.js','./save51.js','./mongle8.svg','./mongle8.webmanifest']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE)
 await c.addAll(CORE.map(x=>new Request(x,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('mongletalk-')&&k!==CACHE)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==location.origin)return
 const home=r.mode==='navigate'&&['./','./index.html'].some(x=>new URL(x,self.registration.scope).pathname===u.pathname)
 const key=home?'./':CORE.find(x=>new URL(x,self.registration.scope).pathname===u.pathname)
 if(!key)return
 e.respondWith((async()=>{
 const c=await caches.open(CACHE)
 try{
 const res=await fetch(r,{cache:'no-cache'})
 if(res.ok){await c.put(key,res.clone()).catch(()=>{});return res}
 return await c.match(key)||res
 }catch{return await c.match(key)||Response.error()}
 })())
})