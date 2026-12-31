// 수업 자료 검사: 개수, 중복, 빠진 풀이, 정답 길이 치우침
global.window={};const fs=require('fs');const R='/home/claude/mongletalk/';
for(const f of fs.readdirSync(R).filter(x=>/^kor46-g\d\.js$/.test(x)).sort())eval(fs.readFileSync(R+f,'utf8'));
const w=fs.readFileSync(R+'workbook45.js','utf8').split('\n').find(x=>x.startsWith('const books='));const books=eval(w.slice(12).replace(/;$/,''));
let n=0,bad=0,long=0,qs=0,chars=0;const er=(...a)=>{bad++;console.log('!!',...a)},seen={};
for(const [k,d] of Object.entries(window.KOR46)){n++;const [ix,u]=k.split('.').map(Number);if(!books[ix]?.[u])er(k,'단원 없음');
 if(d.k?.length!==3)er(k,'개념 수');if(d.p.length!==d.n.length)er(k,'문단/설명 수',d.p.length,d.n.length);if(d.v.length!==4)er(k,'낱말 수');if(d.q.length!==5)er(k,'문제 수',d.q.length);if(d.w.length!==5||d.w[4].length!==3)er(k,'쓰기');
 for(const q of d.q){qs++;if(q.length<5)er(k,'문제 형식',q[0]);if(new Set(q.slice(1,4)).size<3)er(k,'보기 중복',q[0]);if(q[1].length>Math.max(q[2].length,q[3].length)*1.45&&q[1].length>9){long++;if(process.argv[2])console.log('  긴 정답',k,q.slice(0,4).join(' / '))}}
 if(!d.goal||!d.s||!d.h||!d.t||!d.g)er(k,'빠진 항목');if(new Set(d.v.map(x=>x[1])).size<4)er(k,'뜻 중복');if(seen[d.t])er(k,'제목 중복',d.t);seen[d.t]=1;
 chars+=JSON.stringify(d).length}
for(let i=0;i<12;i++){const have=books[i].filter((_,u)=>window.KOR46[i+'.'+u]).length;process.stdout.write((i>>1)+1+'-'+(i%2+1)+':'+have+'/'+books[i].length+(i===0?'(앞 2단원은 따로) ':' '))}
console.log('\n단원',n,'문제',qs,'긴 정답',long,'오류',bad,'글자',chars);
