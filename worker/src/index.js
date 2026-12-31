/* 몽글엠스쿨 기록 저장 서버 (Cloudflare Workers + KV)
   잠긴 글자만 보관한다. 기록 하나는 번호(v)로 관리해 두 기기가 서로 덮어쓰지 않게 한다 */
const ORIGINS=['https://anyjisu-source.github.io']
const MAX=1_500_000
export default {async fetch(req,env){
 const from=req.headers.get('Origin')||'',ok=ORIGINS.includes(from)
 const head={'Access-Control-Allow-Origin':ok?from:ORIGINS[0],'Access-Control-Allow-Methods':'GET,PUT,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400','Vary':'Origin','Cache-Control':'no-store'}
 const json=(o,status=200)=>new Response(JSON.stringify(o),{status,headers:{...head,'Content-Type':'application/json'}})
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:head})
 const path=new URL(req.url).pathname
 if(path==='/v1/ping')return json({app:'mongle-sync',v:1})
 const id=path.match(/^\/v1\/([0-9a-f]{48})$/)?.[1]
 if(!id)return json({error:'not found'},404)
 if(!ok)return json({error:'origin'},403)
 if(req.method==='GET'){const r=await env.RECORDS.get(id,'json');return r?json(r):json({error:'empty'},404)}
 if(req.method==='PUT'){
  if(Number(req.headers.get('Content-Length')||0)>MAX)return json({error:'too large'},413)
  const text=await req.text();if(text.length>MAX)return json({error:'too large'},413)
  let b;try{b=JSON.parse(text)}catch{return json({error:'bad'},400)}
  if(typeof b.data!=='string'||!/^[A-Za-z0-9+/=]+\.[A-Za-z0-9+/=]+$/.test(b.data)||!Number.isInteger(b.base))return json({error:'bad'},400)
  const now=await env.RECORDS.get(id,'json')
  if((now?.v||0)!==b.base)return json({error:'changed',v:now?.v||0},409)
  const v=b.base+1;await env.RECORDS.put(id,JSON.stringify({v,data:b.data,at:Date.now()}));return json({v})
 }
 return json({error:'method'},405)
}}
