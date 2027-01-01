const fs=require('fs');process.chdir('/home/claude/mongletalk')
// 글자별 받침: 0=없음 1=받침 2=ㄹ
const D={0:1,1:2,2:0,3:1,4:0,5:0,6:1,7:2,8:2,9:0}
const U={'cm':0,'mm':0,'m':0,'km':0,'L':0,'mL':0,'dL':0,'kL':0,'g':1,'kg':1,'mg':1,'%':0,'J':2,'N':1,'V':0,'A':0,'W':0,'Hz':0,'°':0,'x':0,'y':0,'z':0,'n':1,'a':0,'b':0,'r':2,'π':0}
function kind(t){ // t: 조사 앞 문자열
 t=t.replace(/[’”)\]]+$/,'')
 let m
 if(m=t.match(/\^\{?(\d+|n)\}?$/)){ // 거듭제곱, 단위면 제곱센티미터
   if(/(cm|mm|km|m)\^\{?[23]\}?$/.test(t))return 0
   return 1}
 if(/(cm|mm|km|m)[²³]$/.test(t))return 0
 if(/[²³]$/.test(t))return 1
 if(m=t.match(/\{([^{}\/]*)\/[^{}]*\}$/))return kind(m[1])
 if(m=t.match(/(\d+)\/\d+$/))return kind(m[1])
 if(m=t.match(/(\d)$/))return D[m[1]]
 if(m=t.match(/(?:^|[\d\s(])(cm|mm|km|kg|mg|mL|dL|kL|Hz|m|L|g|%|°|J|N|V|A|W)$/))return U[m[1]]
 if(m=t.match(/(?:^|[^A-Za-z])([xyznabrπ])$/))return U[m[1]]
 return -1}
const ok=(k,j)=>k<0||(({'을':k>0,'를':k===0,'은':k>0,'는':k===0,'과':k>0,'와':k===0,'이':k>0,'가':k===0,'으로':k===1,'로':k!==1})[j])
function scan(s,out,tag){const re=/(을|를|은|는|과|와|이|가|으로|로)(?=[ .,’”'|<]|$)/g;let m;while(m=re.exec(s)){let pre=s.slice(Math.max(0,m.index-30),m.index);if(m[1]==='로'&&pre.endsWith('으'))continue;const k=kind(pre);if(!ok(k,m[1]))out.push(tag+': …'+pre.slice(-22)+m[1]+s.slice(re.lastIndex,re.lastIndex+10))}}
module.exports={scan,kind}
if(require.main===module){const out=[];for(const f of fs.readdirSync('.').filter(f=>/\.(js|html)$/.test(f)&&!/^(sw|tools)/.test(f))){scan(fs.readFileSync(f,'utf8').replace(/\n/g,' '),out,f)}
 const u=[...new Set(out)];console.log(u.length);console.log(u.join('\n'))}
