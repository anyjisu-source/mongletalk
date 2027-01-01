/* 올리기 전에 실행: node tools/release.mjs
   index.html 의 파일 버전과 sw8.js 의 저장 목록을 파일 내용에 맞춰 다시 쓴다 */
import {readFileSync as read,writeFileSync as write,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url)),hash=x=>createHash('sha1').update(x).digest('hex').slice(0,8)
const names=[]
/* 회화: 첫 화면에 필요한 과 이름과 핵심 문장만 뽑아 talk-index.js 를 만든다. 손으로 고치지 않는다 */
{const w={},files=[...read(root+'index.html','utf8').matchAll(/talk(?:47|60|8\d)-data\.js/g)].map(x=>x[0]);for(const f of files)new Function('window',read(root+f,'utf8'))(w)
const bare=x=>x.replace(/\{[^}]*\}/g,''),ix={};for(const [k,[,,,ja,name,row]] of Object.entries(w.TALK47)){const r=row?row.map((x,j)=>[x[0],x[1],ja?.[j]?bare(ja[j]):x[2]]):0;if(name||r||ja)ix[k]=[name||0,r,!r&&ja?ja.map(bare):0]}
write(root+'talk-index.js','/* tools/release.mjs 가 talk*-data.js 에서 만든 파일. 손으로 고치지 않는다 */\nwindow.TALKIX='+JSON.stringify(ix)+'\n')}
let html=read(root+'index.html','utf8').replace(/((?:src|href)="\.\/)([\w-]+\.(?:js|css))(?:\?v=[\w.]*)?"/g,(_,a,f)=>{
 if(!existsSync(root+f))throw Error('index.html 에 적힌 파일이 없어요: '+f)
 const u=f+'?v='+hash(read(root+f));names.push('./'+u);return a+u+'"'
})
write(root+'index.html',html)
const core=['./',...names,...['mongle8.svg','mongle8.webmanifest','icon-192.png','icon-512.png'].filter(f=>existsSync(root+f)).map(f=>'./'+f)]
const sw=read(root+'sw8.js','utf8').replace(/const CACHE='[^']*'/,"const CACHE='mongletalk-"+hash(html+core.join())+"'").replace(/const CORE=\[[^\]]*\]/,'const CORE='+JSON.stringify(core).replaceAll('"',"'"))
write(root+'sw8.js',sw)
console.log('파일 '+names.length+'개 버전 갱신')
