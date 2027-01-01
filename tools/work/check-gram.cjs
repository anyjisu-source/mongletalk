// 문법과 읽기 자료 검사: node tools/work/check-gram.cjs
global.window={};const fs=require('fs');for(const f of ['gram65-data.js','gram65-en2.js','gram65-ja2.js','read65-2.js'])new Function('window',fs.readFileSync(f,'utf8'))(window)
const old={g:{en:20,ja:14},r:{en:12,ja:9}};let n=0;const no=(...a)=>{n++;console.log(...a)}
for(const [K,D] of [['g',window.GRAM65],['r',window.READ65]])for(const l of ['en','ja']){const L=D[l];console.log(K,l,L.length,[0,1,2,3,4,5].map(v=>L.filter(x=>x.lv===v).length).join(' '))
 L.forEach((x,i)=>{const nm=x.n||x.t,w=(...a)=>no(l,i,nm,...a);if(!(x.lv>=0&&x.lv<6))w('단계')
  if(x.q.length!==3)w('문제 수',x.q.length);x.q.forEach(q=>{if(q.length!==4||q.some(y=>!y))w('문제 모양',q.join('|'));if(new Set(q.slice(1)).size!==3)w('보기 겹침',q.join('|'));if(K==='g'&&!q[0].includes('___'))w('빈칸 없음',q[0])})
  if(K==='g'){if(x.e.length!==3||x.e.some(y=>y.length!==2))w('예문');if(x.w.length!==3)w('틀린 문장');try{const r=new RegExp(x.r,'i');if(i>=old.g[l]&&!x.e.some(y=>r.test(y[0].replace(/\{[^}]*\}/g,''))))w('정규식이 예문과 안 맞음',x.r)}catch(e){w('정규식',e.message)}}
  else if(x.p.some(y=>y.length!==2||!y[1]))w('문장 뜻',JSON.stringify(x.p.find(y=>y.length!==2)))
  if(l==='ja'&&i>=old[K].ja){const t=[...(x.e||x.p).map(y=>y[0]),...(K==='g'?[x.w[0],x.w[1],...x.q.flat()]:[x.t])];for(const y of t)if(/[一-龯々](?![一-龯々]*\{)/.test(y))w('읽는 법 없음',y)}})}
console.log('문제',n)
