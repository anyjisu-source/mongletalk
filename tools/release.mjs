/* 올리기 전에 실행: node tools/release.mjs
   index.html 의 파일 버전과 sw8.js 의 저장 목록을 파일 내용에 맞춰 다시 쓴다 */
import {readFileSync as read,writeFileSync as write,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url)),hash=x=>createHash('sha1').update(x).digest('hex').slice(0,8)
const names=[]
let html=read(root+'index.html','utf8').replace(/((?:src|href)="\.\/)([\w-]+\.(?:js|css))(?:\?v=[\w.]*)?"/g,(_,a,f)=>{
 if(!existsSync(root+f))throw Error('index.html 에 적힌 파일이 없어요: '+f)
 const u=f+'?v='+hash(read(root+f));names.push('./'+u);return a+u+'"'
})
write(root+'index.html',html)
const core=['./',...names,...['mongle8.svg','mongle8.webmanifest','icon-192.png','icon-512.png'].filter(f=>existsSync(root+f)).map(f=>'./'+f)]
const sw=read(root+'sw8.js','utf8').replace(/const CACHE='[^']*'/,"const CACHE='mongletalk-"+hash(html+core.join())+"'").replace(/const CORE=\[[^\]]*\]/,'const CORE='+JSON.stringify(core).replaceAll('"',"'"))
write(root+'sw8.js',sw)
console.log('파일 '+names.length+'개 버전 갱신')
