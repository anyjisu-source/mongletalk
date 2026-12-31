/* 자료 검사 */
const fs=require('fs');global.window={};for(const f of fs.readdirSync('.').filter(x=>/^(eng|sci|soc|kor)57.*\.js$/.test(x)))eval(fs.readFileSync(f,'utf8'))
let n=0,bad=[],long=[];for(const k in window.SUBJ57)for(const u of window.SUBJ57[k]){n++;const id=k+' '+u.n,B=x=>bad.push(id+': '+x),E=+k<200&&+k>=100
 if(!u.n||!u.s||!u.h||!u.t||!u.r?.length)B('빠진 항목');for(const q of u.q){if(q.length!==5||new Set(q.slice(1,4)).size!==3)B('문제 '+q[0]);const L=q.slice(1,4).map(x=>x.length);if(L[0]>1.9*Math.max(L[1],L[2])&&L[0]>14)long.push(id+' '+q[1]+' / '+q[2]+' / '+q[3])}
 if(E){if(u.w.length!==8||new Set(u.w.map(x=>x[1])).size!==8||new Set(u.w.map(x=>x[0])).size!==8)B('낱말');if(u.q.length!==4)B('문제 수');for(const [a,b,e] of u.p)for(const [x,y] of e){const m=x.match(/\[([^\]]+)\]/);if(!m||new Set(m[1].split('/')).size!==3||!y)B(x)}if(u.e.length!==4||u.e[3].length!==3)B('쓰기')}
 else{if(u.k.length<3||u.k.some(x=>x.length!==3)||u.v.length!==4||u.a.length!==4||u.a[1].length<3||u.q.length<6)B('개념·탐구 '+[u.k.length,u.v.length,u.a.length,u.a[1]?.length,u.q.length]);if(!/^(flow|vs|bar|web)\|/.test(u.a[2]))B('그림 '+u.a[2]);if(/^vs/.test(u.a[2])&&u.a[2].split('|').slice(3).some(r=>r.split(':').length!==3))B('표 칸 '+u.a[2])}}
console.log(n,'단원',bad.length,bad.slice(0,20),'긴 정답',long.length,long.slice(0,12))
