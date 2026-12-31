// 쓰지 않는 함수와 값(부작용 없는 것)만 골라 지운다. 바뀐 것이 없을 때까지 되풀이
import {createRequire} from 'module';import fs from 'fs'
const rq=createRequire('/tmp/lint/'),{Linter}=rq('eslint'),espree=rq('espree'),D='/home/claude/mongletalk/'
const pure=n=>!n||['Literal','ArrowFunctionExpression','FunctionExpression','Identifier'].includes(n.type)||n.type==='TemplateLiteral'&&n.expressions.every(pure)||n.type==='ArrayExpression'&&n.elements.every(pure)||n.type==='ObjectExpression'&&n.properties.every(p=>p.type==='Property'&&pure(p.value))||n.type==='UnaryExpression'&&pure(n.argument)||n.type==='BinaryExpression'&&pure(n.left)&&pure(n.right)||n.type==='MemberExpression'&&pure(n.object)&&pure(n.property)
const L=new Linter();let total=0
for(const f of process.argv.slice(2)){let s=fs.readFileSync(D+f,'utf8'),names=[],size=s.length
 for(let r=0;r<12;r++){
  const ms=L.verify(s,{env:{browser:true,es2022:true},parserOptions:{ecmaVersion:2022},rules:{'no-unused-vars':['error',{args:'none',caughtErrors:'none'}]}});if(!ms.length)break
  const want=new Set(ms.map(m=>m.line+':'+(m.column-1))),ast=espree.parse(s,{ecmaVersion:2022,range:true,loc:true}),cut=[]
  const hit=id=>id&&want.has(id.loc.start.line+':'+id.loc.start.column)
  const walk=(n,p)=>{if(!n||typeof n!=='object')return
   if(n.type==='FunctionDeclaration'&&hit(n.id)){cut.push([...n.range,n.id.name]);return}
   if(n.type==='VariableDeclaration'&&p?.type!=='ForStatement'&&p?.type!=='ForOfStatement'&&p?.type!=='ForInStatement'){const ds=n.declarations,dead=ds.filter(d=>d.id.type==='Identifier'&&hit(d.id)&&pure(d.init))
    if(dead.length===ds.length&&dead.length){cut.push([...n.range,dead.map(d=>d.id.name).join()]);return}
    for(const d of dead){const i=ds.indexOf(d);cut.push(i?[ds[i-1].range[1],d.range[1],d.id.name]:[d.range[0],ds[1].range[0],d.id.name])}
    for(const d of ds)if(d.id.type==='ObjectPattern'&&!d.id.properties.some(x=>x.type==='RestElement')){const ps=d.id.properties,z=ps.filter(x=>hit(x.value.type==='AssignmentPattern'?x.value.left:x.value));if(z.length&&z.length<ps.length){const keep=ps.filter(x=>!z.includes(x));cut.push([d.id.range[0],d.id.range[1],z.map(x=>x.key.name).join(),'{'+keep.map(x=>s.slice(...x.range)).join(',')+'}'])}}
   }
   for(const k in n)if(k!=='loc'&&k!=='range'&&n[k]&&typeof n[k]==='object')Array.isArray(n[k])?n[k].forEach(x=>walk(x,n)):walk(n[k],n)}
  walk(ast,null);if(!cut.length)break
  cut.sort((a,b)=>b[0]-a[0]);let last=Infinity,did=0;for(const [a,b,nm,rep] of cut){if(b>last)continue;s=s.slice(0,a)+(rep||'')+s.slice(b);last=a;names.push(nm);did++}
  try{espree.parse(s,{ecmaVersion:2022})}catch(e){console.log(f,'문법 오류',e.message);process.exit(1)}
 }
 s=s.replace(/\n[ \t]*\n[ \t]*\n+/g,'\n\n');if(names.length){fs.writeFileSync(D+f,s);total+=size-s.length;console.log(f,names.length+'개',size-s.length+'자',names.join(' ').slice(0,400))}
}
console.log('줄어든 글자',total)
