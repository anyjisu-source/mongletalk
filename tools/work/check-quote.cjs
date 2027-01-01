// 회화 글의 따옴표 짝 검사: node tools/work/check-quote.cjs
global.window={};const fs=require('fs');for(const f of fs.readdirSync('.').filter(x=>/^talk\d+-data/.test(x)).sort())new Function('window',fs.readFileSync(f,'utf8'))(window);let n=0
const bad=y=>{const t=y.replace(/([A-Za-z])[’'](?=[A-Za-z]|\s|[.,!?~]|$)/g,'$1');let d=0;for(const c of t){if(c==='‘')d++;if(c==='’')d--;if(d<0||d>1)return 1}return d||/[가-힣.!?]'/.test(t)||(t.match(/“/g)||[]).length!==(t.match(/”/g)||[]).length}
const go=(x,k)=>{if(typeof x==='string'){if(bad(x)){n++;console.log(k,x)}}else if(x&&typeof x==='object')for(const y of Object.values(x))go(y,k)};for(const k in window.TALK47)go(window.TALK47[k],k);console.log('짝 안 맞는 따옴표',n)
