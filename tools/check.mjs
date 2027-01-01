/* 자동 검사: node tools/check.mjs
   1) 모든 자바스크립트가 읽히는지  2) index.html 의 파일 버전이 최신인지
   3) 브라우저로 열어 단계와 학년마다 화면과 수업을 눌러 보고, 오류나 옆으로 넘치는 곳이 있는지
   3번은 playwright 가 있어야 한다: npm i --no-save playwright && npx playwright install chromium */
import {readFileSync as read,readdirSync,existsSync,statSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createServer} from 'node:http'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {extname,normalize,join} from 'node:path'
const root=fileURLToPath(new URL('..',import.meta.url)),bad=[]
for(const f of readdirSync(root).filter(x=>x.endsWith('.js')))try{execFileSync(process.execPath,['--check',root+f],{stdio:'pipe'})}catch(e){bad.push('문법 오류 '+f+' '+String(e.stderr).split('\n').slice(0,4).join(' '))}
const html=read(root+'index.html','utf8')
for(const [,f,v] of html.matchAll(/\.\/([\w-]+\.(?:js|css))\?v=(\w+)/g)){
 if(!existsSync(root+f)){bad.push('없는 파일 '+f);continue}
 if(createHash('sha1').update(read(root+f)).digest('hex').slice(0,8)!==v)bad.push(f+' 버전이 옛것이에요. node tools/release.mjs 를 실행하세요')
}
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'}
let play=null;try{play=await import('playwright')}catch{console.log('playwright 가 없어 화면 검사는 건너뜁니다')}
if(play&&!bad.length){
 const server=createServer((q,r)=>{const p=normalize(decodeURIComponent(new URL(q.url,'http://x').pathname)),f=join(root,p==='/'?'index.html':p);if(!f.startsWith(root)||!existsSync(f)||statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':type[extname(f)]||'application/octet-stream'});r.end(read(f))}).listen(0)
 await new Promise(r=>server.once('listening',r));const url='http://localhost:'+server.address().port+'/'
 const browser=await play.chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{})
 const lang=['lang59','road','talk','lobby','book','month58','chart','cards17','saved17','glyphs','open62','today62','open65:g','gram65:0','open65:r','read65:0','talk','topic:12','mock21','write69:0-0','kanji70','open70:0','settings','voices','map17','diagnose','find63','topic:0']
 const school=['school20','exam59','wrong59','month58','plan52','parent21',...[0,1,2,3,4,5].map(s=>'subject20:'+s)]
 for(const [w,h] of [[360,640],[820,1180],[1440,900]])for(const who of ['a0','a1','a2','a3','a4','a5','g0','g2','g5','g7','g10']){
  const page=await (await browser.newContext({viewport:{width:w,height:h},serviceWorkers:'block'})).newPage(),where={now:''}
  page.on('pageerror',e=>bad.push(w+' '+who+' '+where.now+' '+e.message.slice(0,160)))
  await page.goto(url);await page.waitForTimeout(500)
  const press=async a=>{where.now=a;await page.evaluate(a=>{const b=document.createElement('button');b.dataset.a=a;b.style.display='none';document.body.append(b);b.click();b.remove()},a);await page.waitForTimeout(30)}
  const wide=async()=>{const o=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);if(o>2)bad.push(w+' '+who+' '+where.now+' 옆으로 '+o+'px 넘침')}
  const shut=()=>page.evaluate(()=>{const s=document.querySelector('#sheet');if(s?.open)s.close()})
  await press('me52:'+who);await press('home');await wide()
  for(const a of who[0]==='a'?lang:school){
   await press(a);await wide();await shut()
   /* 과목 화면에서는 첫 수업을 끝까지 넘겨 본다 */
   if(a.startsWith('subject20')){const go=await page.evaluate(()=>document.querySelector('[data-a^="open46:"]')?.dataset.a);if(go){await press(go);await press('begin46');for(let i=0;i<24&&await page.evaluate(()=>!!document.querySelector('.s46'));i++){await page.evaluate(()=>{document.querySelector('[data-a="pick46:0"]')?.click();document.querySelector('[data-a="next46"]')?.click()});await wide()}await shut()}}
   if(a==='road'){const go=await page.evaluate(()=>[...document.querySelectorAll('[data-a^="learn47:"],[data-a^="unitGo:"]')].slice(0,4).map(x=>x.dataset.a));for(const x of go){await press(x);await wide();await shut()}}
  }
  /* 첫 화면은 app8.js 만으로 그려져야 한다. 뒤에 오는 파일(app8-late.js 등)을 막고 같은 기록으로 다시 열어 본다 */
  if(w===360)for(const tab of [who[0]==='a'?'lang59':'school20','home']){
   await press(tab);const rec=await page.evaluate(()=>({...localStorage})),c=await browser.newContext({viewport:{width:w,height:h},serviceWorkers:'block'}),one=await c.newPage()
   one.on('pageerror',e=>bad.push(who+' 첫 화면: '+e.message.slice(0,120)+' → 이 이름을 app8-late.js 에서 app8.js 로 옮기세요'))
   await one.addInitScript(r=>{for(const k in r)localStorage.setItem(k,r[k])},rec);await one.route('**/late81.js*',r=>r.fulfill({contentType:'text/javascript',body:''}))
   await one.goto(url);await one.waitForTimeout(1300);if(!await one.evaluate(()=>!!document.querySelector('#app header [data-a]')))bad.push(who+' 첫 화면이 안 그려짐');await c.close()
  }
  await page.context().close()
 }
 await browser.close();server.close()
}
if(bad.length){console.log([...new Set(bad)].slice(0,40).join('\n'));console.log('문제 '+bad.length+'개');process.exit(1)}
console.log('문제 없음')
