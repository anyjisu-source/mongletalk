// node tools/work/check-talk.cjs  ·  형식 점검: 과마다 표현 3, 설명 2, 바꿔 말하기 2, 대화 번호 1·2·3, A/B만, 우리말·영어·일본어, 한자마다 읽는 법, 그림 이름
const fs=require('fs');global.window={TALK47:{}};let raw={};
eval(fs.readFileSync('talk80-data.js','utf8').split(';(()=>')[0]);const T0=window.T80;window.T80=(...a)=>{raw[a[0]]=a;T0(...a)};
for(const f of fs.readdirSync('.').filter(x=>/^talk8[1-9]-data/.test(x)))eval(fs.readFileSync(f,'utf8'));
let n=0;const say=(...a)=>console.log(...a),pic=new Set(fs.readdirSync('pic74').map(x=>x.replace('.webp','')));const en=new Map
for(const [k,a] of Object.entries(raw)){n++;const [,name,at,p,rows,t]=a;if(rows.length!==3)say(k,'표현',rows.length)
 p.split(' ').forEach(x=>pic.has(x)||say(k,'그림 없음',x))
 for(const r of rows){if(r.length!==5)say(k,'칸',r.length);for(const i of [0,3,4])if(r[i].split('~').length!==3)say(k,r[i]);for(const i of[0,3,4]){const e=r[i].split('~')[1];if(en.has(e))say('같은 영어',en.get(e),k,e);en.set(e,k)}}
 if(t.filter(x=>/^[AB][123]$/.test(x)).map(x=>x[1]).sort().join('')!=='123')say(k,'대화 번호')
 for(const x of t)if(!/^[AB]/.test(x)||x.length>2&&x.split('~').length!==3)say(k,x)
 for(const r of rows)for(const x of [r[1],r[2]])if(/[}\u3040-\u30ff][はがをに] (?=[‘가-힣])/.test(x)&&!/[ぁ-ん][はがをに] (?=[‘가-힣])/.test(x))say(k,'조사를 가나로 적음',x)
 const all=JSON.stringify(a);for(const m of all.matchAll(/[一-龯々]+(?![一-龯々{])/g))say(k,'읽는 법',all.slice(m.index-8,m.index+8))
 for(const x of [...rows.flatMap(r=>[r[0],r[3],r[4]]),...t.filter(x=>x.length>2)]){const [q,e,j]=x.split('~');if(/[가-힣]/.test(e+j)||/[ぁ-ん一-龯]/.test(q+e)||/[A-Za-z]{3}/.test(j))say(k,'글자 섞임',x);if(!/[.?!…。！？]$/.test(e)||!/[。！？…]$/.test(j))say(k,'문장 끝',x)}}
say(n,'과');for(const f of fs.readdirSync('.').filter(x=>/^talk\d+-data/.test(x)))say(f,fs.statSync(f).size)
