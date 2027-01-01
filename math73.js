/* 수학 수업 틀과 칠판 그림. 자료는 math73-*.js 의 SUBJ57[200 + 학년*2 + 학기] 배열
   단원: {n:단원, h:여는 말, k:[[개념,설명,예,그림] 3개], x:[문제,[풀이 줄...],답], m:[틀린 풀이,바른 풀이,까닭], u:[생활 제목,글]}
   식 표기: {3/4} 분수, ^{2} 위첨자, _{2} 아래첨자. 연습 문제는 문제 은행(math54-*.js)에서 숫자를 바꾸어 뽑는다
   그림: 종류|값|값 · eq 식 풀이, col 세로셈, frac 분수 막대, pie 분수 원, ten 수 모형, dots 점 배열, grp 묶음, line 수직선, clock 시계,
   geo 도형, fn 함수 그래프, solid 입체, cube 쌓기나무, venn 벤 다이어그램, tab 표, seq 규칙, tree 갈래 그림, box 상자그림, dot 산점도 */
window.SUBJ57??={}
window.math73=(()=>{
/* 칠판에 그리는 분필 색 */
const I='#f7f4e8',P='#dccbff',O='#ffc46b',G='#a9efbc',B='#a6d8ff',D='#123a2c',FILL={p:'#b9a2f57a',o:'#f7a457c2',g:'#6fcf8c80',b:'#6db7ef85',y:'#f5cf4f85',w:'#ffffff14',n:'none'},INK={p:P,o:O,g:G,b:B,i:I,s:'#c4d3c8'}
/* 식 표기를 화면 글자로 */
const view=s=>String(s).replace(/\{([^{}/]+)\/([^{}]+)\}/g,'<span class="fr54"><i>$1</i><i>$2</i></span>').replace(/\^\{([^{}]*)\}/g,'<sup>$1</sup>').replace(/_\{([^{}]*)\}/g,'<sub>$1</sub>')

/* 읽을 때: 분수, 지수, 기호를 말로 바꾼다 */
const voice=s=>String(s).replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<span class="fr54"><i>([\s\S]*?)<\/i><i>([\s\S]*?)<\/i><\/span>/g,'$2분의 $1').replace(/<sup>2<\/sup>|²/g,'의 제곱').replace(/<sup>3<\/sup>|³/g,'의 세제곱').replace(/<sup>′<\/sup>|′/g,' 프라임').replace(/<sup>([^<]*)<\/sup>/g,'의 $1제곱').replace(/<sub>([^<]*)<\/sub>/g,' $1').replace(/<[^>]+>/g,' ').replace(/\{([^{}/]+)\/([^{}]+)\}/g,'$2분의 $1').replace(/\^\{2\}/g,'의 제곱').replace(/\^\{3\}/g,'의 세제곱').replace(/[_^]\{([^{}]*)\}/g,' $1 ')
 .replace(/cm의 제곱/g,'제곱센티미터').replace(/cm의 세제곱/g,'세제곱센티미터').replace(/(\d)\s*m의 제곱/g,'$1 제곱미터').replace(/×/g,' 곱하기 ').replace(/÷/g,' 나누기 ').replace(/(^|[(=,\s])[−-](?=\d|[a-z])/g,'$1마이너스 ').replace(/−/g,' 빼기 ').replace(/ \+ /g,' 더하기 ').replace(/ = /g,' 는 ').replace(/ ≤ /g,' 작거나 같다 ').replace(/ ≥ /g,' 크거나 같다 ').replace(/ [<＜] /g,' 작다 ').replace(/ [>＞] /g,' 크다 ').replace(/√/g,'루트 ').replace(/π/g,'파이').replace(/→/g,', ').replace(/°/g,'도').replace(/%/g,'퍼센트').replace(/□/g,'네모').replace(/\s+/g,' ').trim()
/* ---------- 칠판 그림 ---------- */
const f=n=>Math.round(n*10)/10,esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
/* SVG 안의 글자: ^{2} 를 작은 글자로 */
const tx=(x,y,s,z=17,c=I,a='middle',w=600)=>'<text x="'+f(x)+'" y="'+f(y)+'" font-size="'+z+'" fill="'+c+'" font-weight="'+w+'" text-anchor="'+a+'">'+esc(s).replace(/\^\{([^}]*)\}/g,'<tspan dy="-6" font-size="'+Math.round(z*.7)+'">$1</tspan><tspan dy="6">\u200b</tspan>').replace(/_\{([^}]*)\}/g,'<tspan dy="4" font-size="'+Math.round(z*.7)+'">$1</tspan><tspan dy="-4">\u200b</tspan>')+'</text>'
const ph=(d,s=I,w=2.4,fill='none',x='')=>'<path d="'+d+'" stroke="'+s+'" stroke-width="'+w+'" fill="'+fill+'" stroke-linecap="round" stroke-linejoin="round" '+x+'/>'
const ci=(x,y,r,fill='none',s=I,w=2.4)=>'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const re=(x,y,w,h,fill='none',s=I,k=2,q=2)=>'<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" rx="'+q+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+k+'"/>'
/* 글자가 그림 밖으로 나가지 않게 글자 폭을 어림해 도화지를 넓힌다 */
const wide=(t,z)=>[...String(t).replace(/[\^_]\{|\}/g,'')].reduce((n,c)=>n+(/[가-힣一-龥]/.test(c)?1.12:/[ .,:'′]/.test(c)?.42:.72),0)*z
const svg=(w,h,b,alt='')=>{let l=0,r=w;for(const m of b.matchAll(/<text x="([-\d.]+)" y="[-\d.]+" font-size="([\d.]+)"[^>]*text-anchor="(\w+)">([^]*?)<\/text>/g)){const n=wide(m[4].replace(/<[^>]+>|\u200b/g,''),+m[2]),x=+m[1],a=m[3]==='start'?x:m[3]==='end'?x-n:x-n/2;l=Math.min(l,a-3);r=Math.max(r,a+n+3)}return '<svg class="fg73" viewBox="'+f(l)+' 0 '+f(r-l)+' '+f(h)+'" role="img" aria-label="'+esc(alt||'칠판 그림')+'">'+b+'</svg>'}
const FR=(x,y,a,b,z=17,c=I)=>{const w=Math.max(String(a).length,String(b).length)*z*.62+6;return tx(x,y-5,a,z,c)+ph('M'+f(x-w/2)+' '+f(y)+'h'+f(w),c,1.8)+tx(x,y+z,b,z,c)}
const nums=s=>s.split(',').map(Number)
const F={
 /* 식 풀이: 줄마다 한 단계 */
 eq:a=>'<ol class="eq73">'+a.map((x,i)=>{const [e,n]=x.split(' ;; ');return '<li'+(i===a.length-1&&a.length>1?' class="end73"':'')+'><b>'+view(e)+'</b>'+(n?'<small>'+view(n)+'</small>':'')+'</li>'}).join('')+'</ol>',
 /* 세로셈: col|부호|위|아래|답|올림(오른쪽 맞춤) · 답은 / 로 여러 줄 */
 col:([op,x,y,r,c=''])=>{const R=r.split('/'),rows=[x,y,...R],n=Math.max(...rows.map(s=>s.length)),w=24,W=(n+2)*w+30,X=(s,i)=>W-22-(s.length-1-i)*w;let h=c?62:44,o=''
  const put=(s,y,k)=>[...s].map((q,i)=>q===' '?'':tx(X(s,i),y,q,27,k)).join('')
  if(c)o+=[...c].map((q,i)=>q===' '?'':tx(X(c,i),24,q,16,O)).join('')
  o+=put(x,h,I)+put(y,h+34,I)+tx(26,h+34,op,25,P)+ph('M12 '+(h+44)+'H'+(W-6),I,2.4);h+=74
  R.forEach((s,i)=>{if(i===R.length-1&&R.length>1){o+=ph('M12 '+(h-24)+'H'+(W-6),I,2.4);h+=4}o+=put(s,h,i===R.length-1?O:G);h+=33})
  return svg(W,h-20,o,x+' '+op+' '+y+' = '+R.at(-1))},
 /* 나눗셈 세로셈: ldiv|나누는 수|나누어지는 수|몫|빼는 수,남은 수,... (끝자리를 칸 번호로 맞춤 값@칸) */
 ldiv:([d,n,q,...s])=>{const w=22,x0=26+d.length*w,X=i=>x0+16+i*w,W=X(n.length)+10;let o=[...d].map((c,i)=>tx(16+i*w,66,c,25)).join('')+ph('M'+(x0-6)+' 78q10-18 0-36H'+(W-4),I,2.2)+[...n].map((c,i)=>tx(X(i),66,c,25)).join(''),y=96
  const at=(t,k,e)=>[...t].map((c,i)=>tx(X(e-(t.length-1-i)),y,c,23,k)).join('')
  o+=[...q].map((c,i)=>c===' '?'':tx(X(n.length-q.length+i),34,c,25,O)).join('')
  s.forEach((v,i)=>{const [t,e]=v.split('@');o+=at(t,i%2?I:G,e==null?n.length-1:+e);if(!(i%2))o+=ph('M'+(X(0)-10)+' '+(y+8)+'H'+(W-6),'#c4d3c8',1.6);y+=i%2?28:32})
  return svg(W,y-10,o,n+' 나누기 '+d)},
 /* 분수 막대: frac|3/4|2/3 (1보다 크면 여러 개) */
 frac:a=>{const W=330;let y=14,o='';for(const t of a){const [q,n]=t.split(' ;; '),[u,v]=q.split('/').map(Number),k=Math.max(1,Math.ceil(u/v)),w=(248-(k-1)*8)/k;let left=u;for(let j=0;j<k;j++){for(let i=0;i<v;i++)o+=re(8+j*(w+8)+i*w/v,y,w/v,38,left-->0?FILL.o:FILL.w,I,1.8,0)}o+=n?tx(296,y+25,n,17,O):FR(296,y+18,u,v,17,O);y+=54}return svg(W,y-4,o,'분수 막대')},
 /* 분수 원 */
 pie:a=>{const W=a.length*110+10;return svg(W,136,a.map((t,j)=>{const [u,v]=t.split('/').map(Number),x=60+j*110,y=50;let o=ci(x,y,42,FILL.w);for(let i=0;i<v;i++){const s=i*2*Math.PI/v,e=(i+1)*2*Math.PI/v;o+=v===1?ci(x,y,42,u?FILL.o:FILL.w):ph('M'+x+' '+y+'L'+f(x+42*Math.sin(s))+' '+f(y-42*Math.cos(s))+'A42 42 0 '+(v===2?1:0)+' 1 '+f(x+42*Math.sin(e))+' '+f(y-42*Math.cos(e))+'Z',I,1.8,i<u?FILL.o:FILL.w)}return o+FR(x,112,u,v,16,O)}).join(''),'분수 원')},
 /* 수 모형: ten|백,십,일|... */
 ten:a=>{let y=10,o='',W=0;for(const t of a){const [q,n]=t.split(' ;; '),[h,d,u]=nums(q);let x=10;for(let i=0;i<h;i++){o+=re(x,y,52,52,FILL.p,P,1.8,2)+ph([1,2,3,4,5,6,7,8,9].map(k=>'M'+x+' '+(y+k*5.2)+'h52M'+(x+k*5.2)+' '+y+'v52').join(''),P,.5);x+=58}for(let i=0;i<d;i++){o+=re(x,y,9,52,FILL.b,B,1.5,1)+ph([1,2,3,4,5,6,7,8,9].map(k=>'M'+x+' '+(y+k*5.2)+'h9').join(''),B,.6);x+=13}x+=u?4:0;for(let i=0;i<u;i++)o+=re(x+Math.floor(i/5)*12,y+42-(i%5)*10.4,8.6,8.6,FILL.o,O,1.3,1);x+=Math.ceil(u/5)*12;if(n){o+=tx(x+10,y+33,n,20,I,'start');x+=16+n.length*13}W=Math.max(W,x);y+=66}return svg(W+10,y-6,o,'수 모형')},
 /* 점 배열: dots|3,4|3 × 4 = 12 */
 dots:a=>{let x=16,o='',H=0;for(const t of a){const [q,n]=t.split(' ;; '),[r,c]=nums(q);for(let i=0;i<r;i++)for(let j=0;j<c;j++)o+=ci(x+10+j*24,20+i*24,8.5,i%2?FILL.b:FILL.o,i%2?B:O,1.8);const w=Math.max(c*24,(n||'').length*10);if(n)o+=tx(x+w/2,r*24+36,n,17);x+=w+34;H=Math.max(H,r*24+(n?46:20))}return svg(x-14,H,o,'점 배열')},
 /* 묶음: grp|전체|묶음 크기|설명 (나머지는 따로) */
 grp:([n,k,s=''])=>{const N=+n,K=+k,m=Math.floor(N/K),z=N%K,c=Math.min(3,Math.ceil(Math.sqrt(K))),r=Math.ceil(K/c),w=c*20+12,h=r*20+12,per=Math.min(m,Math.floor(330/(w+10)))||1;let o='';for(let i=0;i<m;i++){const x=8+(i%per)*(w+10),y=8+Math.floor(i/per)*(h+10);o+=re(x,y,w,h,i%2?FILL.b:FILL.y,'#c4d3c8',1.6,8);for(let j=0;j<K;j++)o+=ci(x+16+(j%c)*20,y+16+Math.floor(j/c)*20,7,O,O,0)}let y=8+Math.ceil(m/per)*(h+10);for(let j=0;j<z;j++)o+=ci(20+j*20,y+10,7,D,O,2);if(z)y+=26;if(s){o+=tx(Math.max(120,(per*(w+10))/2+4),y+16,s,17);y+=28}return svg(Math.max(240,per*(w+10)+8),y,o,'묶음 그림')},
 /* 수직선: line|처음|끝|눈금 간격|점(3:이름,5)|뛰기(3>5:+2) */
 line:([a,b,s,p='',j='',lab=''])=>{const A=+a,Z=+b,S=+s,W=360,X=v=>24+(v-A)/(Z-A)*(W-48),y=j?72:44,N=Math.round((Z-A)/S),long=Math.max(...[A,Z,A+S].map(v=>String(+v.toFixed(4)).length)),every=lab?+lab:Math.max(1,...[1,2,5,10,20,25,50].filter(k=>k<=N).slice(0,1).concat([1,2,5,10,20,25,50].find(k=>(W-48)/N*k>long*9+8)||1));let o=ph('M10 '+y+'H'+(W-10),I,2.2)+ph('M'+(W-16)+' '+(y-5)+'l7 5-7 5',I,2.2);for(let i=0;i<=N;i++){const v=+(A+i*S).toFixed(4),big=i%every===0;o+=ph('M'+f(X(v))+' '+(y-(big?7:4))+'v'+(big?14:8),I,big?2:1.2);if(big)o+=tx(X(v),y+26,String(v).replace('-','−'),15)}
  j.split(',').filter(Boolean).forEach(q=>{const [r,n='']=q.split(':'),[u,v]=r.split('>').map(Number),x=X(u),e=X(v),h=Math.min(34,12+Math.abs(e-x)*.3);o+=ph('M'+f(x)+' '+(y-9)+'Q'+f((x+e)/2)+' '+f(y-9-h*1.6)+' '+f(e)+' '+(y-9),P,2.4)+ph('M'+f(e)+' '+(y-9)+'l'+(e>x?'-8':'8')+' -5M'+f(e)+' '+(y-9)+'l'+(e>x?'-1':'1')+' -9',P,2.2)+tx((x+e)/2,y-16-h*.8,n.replace('-','−'),15,P)})
  p.split(',').filter(Boolean).forEach(q=>{const [v,n]=q.split(':'),hole=v.endsWith('o'),x=X(parseFloat(v));o+=ci(x,y,6,hole?D:O,O,2.4);if(n)o+=tx(x,j?y+44:y-14,n.replace(/_/g,' '),15,O)});return svg(W,y+(j&&p.includes(':')?52:34),o,'수직선')},
 /* 수직선 위의 범위: range|처음|끝|눈금|왼쪽값|포함(1/0)|오른쪽값|포함 (값이 없으면 끝까지) */
 range:([a,b,s,l,li,r,ri])=>{const A=+a,Z=+b,W=360,X=v=>24+(v-A)/(Z-A)*(W-48),y=56,N=Math.round((Z-A)/+s);let o=ph('M10 '+y+'H'+(W-10),I,2.2);const x=l===''?10:X(+l),e=r===''||r==null?W-10:X(+r);o+=re(x,y-24,e-x,24,FILL.o,'none',0,0)+ph('M'+f(x)+' '+(y-24)+'H'+f(e),O,2.6)+(l===''?'':ph('M'+f(x)+' '+(y-24)+'V'+y,O,2.4))+(r===''||r==null?'':ph('M'+f(e)+' '+(y-24)+'V'+y,O,2.4));for(let i=0;i<=N;i++){const v=+(A+i*+s).toFixed(4);o+=ph('M'+f(X(v))+' '+(y-5)+'v10',I,1.8)+tx(X(v),y+25,String(v).replace('-','−'),15)}if(l!=='')o+=ci(x,y,6,+li?O:D,O,2.6);if(r!==''&&r!=null)o+=ci(e,y,6,+ri?O:D,O,2.6);return svg(W,y+34,o,'수의 범위')},
 /* 시계: clock|3:00;이름|... */
 clock:a=>svg(a.length*140,166,a.map((t,j)=>{const [q,n]=t.split(';'),[h,m]=q.split(':').map(Number),x=70+j*140,y=66,A=(g,l)=>f(x+Math.sin(g)*l)+' '+f(y-Math.cos(g)*l);let o=ci(x,y,58,FILL.w,I,3);for(let i=0;i<60;i++){const g=i*Math.PI/30;o+=ph('M'+A(g,i%5?54:51)+'L'+A(g,57),i%5?'#ffffff80':I,i%5?1:2)}for(let i=1;i<13;i++){const g=i*Math.PI/6;o+=tx(x+Math.sin(g)*41,y-Math.cos(g)*41+5,i,14)}return o+ph('M'+x+' '+y+'L'+A((h%12+m/60)*Math.PI/6,26),O,5)+ph('M'+x+' '+y+'L'+A(m*Math.PI/30,40),B,3.4)+ci(x,y,4,I,I,0)+tx(x,152,n||h+'시'+(m?' '+m+'분':''),17)}).join(''),'시계'),
 /* 도형: 한 칸 10px. P색 점.. 다각형 / L 선 / D 점선 / C x,y r색 / T x,y 글 / O x,y 점 / R x,y 각도 직각표시 / A x,y r 시작 끝 호 / F 색 격자 */
 geo:a=>{let mx=0,my=0;const pt=s=>{const [x,y]=s.split(',').map(Number);mx=Math.max(mx,x);my=Math.max(my,y);return [x*10,y*10]};const o=a.join('|').split(';').map(q=>{q=q.trim();if(!q)return '';const c=q[0],r=q.slice(1),s=r.trim().split(/\s+/)
  if(c==='P'){const col=/^[a-z]/.test(r)?r[0]:'w',m=(/^[a-z]/.test(r)?r.slice(1):r).trim().split(/\s+/).map(pt);return ph('M'+m.map(x=>x.join(' ')).join('L')+'Z',I,2.4,FILL[col])}
  if(c==='L'||c==='D'){const col=/^[a-z]/.test(r)?r[0]:c==='D'?'p':'i',m=(/^[a-z]/.test(r)?r.slice(1):r).trim().split(/\s+/).map(pt);return ph('M'+m.map(x=>x.join(' ')).join('L'),INK[col],2.4,'none',c==='D'?'stroke-dasharray="6 6"':'')}
  if(c==='C'){const [p,z]=s,k=z.match(/[a-z]$/)?.[0],R=parseFloat(z),[x,y]=pt(p);mx=Math.max(mx,x/10+R);my=Math.max(my,y/10+R);return ci(x,y,R*10,FILL[k]||'none')}
  if(c==='E'){const [p,z]=s,k=z.match(/[a-z]$/)?.[0],[u,v]=z.replace(/[a-z]$/,'').split(',').map(Number),[x,y]=pt(p);mx=Math.max(mx,x/10+u);my=Math.max(my,y/10+v);return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+u*10+'" ry="'+v*10+'" fill="'+(FILL[k]||'none')+'" stroke="'+I+'" stroke-width="2.4"/>'}
  if(c==='T'){const m=r.trim().match(/^(\S+) (.*)$/),[x,y]=pt(m[1]),col=m[2].match(/^([opgb])!/);return tx(x,y+6,col?m[2].slice(2):m[2],17,col?INK[col[1]]:I)}
  if(c==='O'){const [x,y]=pt(s[0]);return ci(x,y,4.5,O,O,0)}
  if(c==='R'){const [x,y]=pt(s[0]),t=(+s[1]||0)*Math.PI/180,u=[Math.cos(t)*11,-Math.sin(t)*11],v=[Math.cos(t+Math.PI/2)*11,-Math.sin(t+Math.PI/2)*11];return ph('M'+f(x+u[0])+' '+f(y+u[1])+'L'+f(x+u[0]+v[0])+' '+f(y+u[1]+v[1])+'L'+f(x+v[0])+' '+f(y+v[1]),O,2)}
  if(c==='A'){const [x,y]=pt(s[0]),R=+s[1]*10,u=+s[2]*Math.PI/180,v=+s[3]*Math.PI/180;return ph('M'+f(x+R*Math.cos(u))+' '+f(y-R*Math.sin(u))+'A'+R+' '+R+' 0 '+(Math.abs(v-u)>Math.PI?1:0)+' 0 '+f(x+R*Math.cos(v))+' '+f(y-R*Math.sin(v)),O,2.6)}
  if(c==='G'){const [w,h]=s[0].split(',').map(Number);let d='';for(let i=0;i<=w;i++)d+='M'+(i*20+10)+' 10V'+(h*20+10);for(let i=0;i<=h;i++)d+='M10 '+(i*20+10)+'H'+(w*20+10);mx=Math.max(mx,w*2+1);my=Math.max(my,h*2+1);return ph(d,'#ffffff38',1)}
  return ''}).join('');return svg(mx*10+14,my*10+14,o,'도형')},
 /* 함수 그래프: fn|x처음,x끝,y처음,y끝|식;식|점(1,2:이름)|세로선 */
 fn:([r,e,p='',v=''])=>{const [a,b,c,d]=nums(r),W=300,H=210,X=x=>14+(x-a)/(b-a)*(W-28),Y=y=>H-14-(y-c)/(d-c)*(H-28),sx=(b-a)>14?Math.ceil((b-a)/10):1,sy=(d-c)>14?Math.ceil((d-c)/10):1,ink=[],put=[];let o='';for(let i=Math.ceil(a);i<=b;i+=sx)o+=ph('M'+f(X(i))+' 14V'+(H-14),'#ffffff26',1);for(let i=Math.ceil(c);i<=d;i+=sy)o+=ph('M14 '+f(Y(i))+'H'+(W-14),'#ffffff26',1)
  const ox=Math.min(Math.max(0,a),b),oy=Math.min(Math.max(0,c),d);o+=ph('M8 '+f(Y(oy))+'H'+(W-6)+'M'+f(X(ox))+' '+(H-6)+'V8','#e6efe6',2)+ph('M'+(W-12)+' '+f(Y(oy)-4)+'l7 4-7 4M'+f(X(ox)-4)+' 14l4-7 4 7','#e6efe6',2)+tx(W-10,Y(oy)-9,'x',14)+tx(X(ox)+12,16,'y',14)
  v.split(',').filter(Boolean).forEach(q=>{const [t,n]=q.split(':');o+=ph('M'+f(X(+t))+' 10V'+(H-10),G,2,'none','stroke-dasharray="6 6"')+(n?tx(X(+t),H-2,n,14,G):'')})
  if(e==='~'){const N=p.split(' ').filter(Boolean).map(q=>nums(q.split(':')[0].replace(/o$/,''))).map(([x,y])=>[X(x),Y(y)]);o+=ph('M'+N.map(z=>f(z[0])+' '+f(z[1])).join('L'),B,3);N.slice(1).forEach((z,i)=>{for(let k=0;k<=40;k++)ink.push([N[i][0]+(z[0]-N[i][0])*k/40,N[i][1]+(z[1]-N[i][1])*k/40])});e=''}
  e.split(';').filter(Boolean).forEach((s,i)=>{const g=new Function('x','with(Math)return '+s);let m='',pen=false,py=0;for(let k=0;k<=240;k++){const x=a+(b-a)*k/240,y=g(x);if(!isFinite(y)||y>d+(d-c)*.02||y<c-(d-c)*.02||(pen&&Math.abs(y-py)>(d-c)*.6)){pen=false;continue}m+=(pen?'L':'M')+f(X(x))+' '+f(Y(y));ink.push([X(x),Y(y)]);pen=true;py=y}o+=ph(m,[P,O,B][i%3],3.2)})
  /* 점의 이름은 선, 축, 다른 점과 가장 덜 겹치는 자리에 쓴다 */
  v.split(',').filter(Boolean).forEach(q=>{for(let y=10;y<H-10;y+=3)ink.push([X(+q.split(':')[0]),y])})
  const Q=p.split(' ').filter(Boolean).map(q=>{const [z,n='']=q.split(':'),h=z.endsWith('o'),[x,y]=nums(h?z.slice(0,-1):z);return {x:X(x),y:Y(y),h,n:n.replace(/_/g,' ')}});Q.forEach(q=>put.push([q.x-7,q.y-7,q.x+7,q.y+7]))
  Q.forEach(q=>{o+=ci(q.x,q.y,5,q.h?D:O,O,2.4);if(!q.n)return;const w=[...q.n].reduce((t,ch)=>t+(/[가-힣]/.test(ch)?13:ch===' '?5:/[(),.]/.test(ch)?5:8.5),2);let best=null
   ;[[9,-9],[-9-w,-9],[9,20],[-9-w,20],[11,5],[-11-w,5],[-w/2,-13],[-w/2,24],[16,-20],[-16-w,-20],[16,31],[-16-w,31]].forEach(([dx,dy],i)=>{const l=q.x+dx,b=q.y+dy,B4=[l-1,b-13,l+w+1,b+4];let c=i*.35;if(B4[0]<2||B4[2]>W-2||B4[1]<2||B4[3]>H-2)c+=60;c+=ink.filter(z=>z[0]>B4[0]&&z[0]<B4[2]&&z[1]>B4[1]&&z[1]<B4[3]).length*4;if(Y(oy)>B4[1]&&Y(oy)<B4[3])c+=7;if(X(ox)>B4[0]&&X(ox)<B4[2])c+=7;put.forEach(z=>{if(z[0]<B4[2]&&z[2]>B4[0]&&z[1]<B4[3]&&z[3]>B4[1])c+=z[2]-z[0]<15&&Math.abs((z[0]+z[2])/2-q.x)<1&&Math.abs((z[1]+z[3])/2-q.y)<1?0:25});if(!best||c<best.c)best={c,l,b,B4}})
   ;put.push(best.B4);o+=tx(best.l,best.b,q.n,14.5,I,'start')});return svg(W,H,o,'그래프')},
 /* 입체: solid|box|가로,세로,높이 이름 / cyl / cone / sph / prism3 / pyr4 */
 solid:a=>{const n=a.length/2,W=150;return svg(W*n+10,170,Array.from({length:n},(_,j)=>{const k=a[j*2],L=(a[j*2+1]||'').split(','),x=j*W+10;const dash='stroke-dasharray="5 5"'
  if(k==='box'||k==='cubic'){const w=k==='box'?84:70,h=k==='box'?56:70,d=30,y=k==='box'?62:52;return ph('M'+x+' '+y+'l'+d+' -22h'+w+'l-'+d+' 22z',I,2.4,FILL.p)+ph('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z',I,2.4,FILL.w)+ph('M'+(x+w)+' '+y+'l'+d+' -22v'+h+'l-'+d+' 22z',I,2.4,FILL.b)+ph('M'+(x+d)+' '+(y-22)+'v'+h+'h'+w+'M'+(x+d)+' '+(y-22+h)+'l-'+d+' 22','#c4d3c8',1.5,'none',dash)+tx(x+w/2,y+h+19,L[0]||'')+tx(x+w+d/2+12,y+h+8,L[1]||'',17,I,'start')+tx(x+w+d+6,y-22+h/2+6,L[2]||'',17,I,'start')}
  const cx=x+58;if(k==='cyl')return ph('M'+(cx-42)+' 36v82a42 13 0 0 0 84 0v-82',I,2.4,FILL.b)+'<ellipse cx="'+cx+'" cy="36" rx="42" ry="13" fill="#ffffff14" stroke="'+I+'" stroke-width="2.4"/>'+ph('M'+(cx-42)+' 118a42 13 0 0 1 84 0','#c4d3c8',1.5,'none',dash)+ph('M'+cx+' 36h42',O,2.2)+tx(cx+20,31,L[0]||'',16,O)+tx(cx+52,84,L[1]||'',16,I,'start')
  if(k==='cone')return ph('M'+cx+' 20L'+(cx-44)+' 122a44 13 0 0 0 88 0Z',I,2.4,FILL.o)+ph('M'+(cx-44)+' 122a44 13 0 0 1 88 0','#c4d3c8',1.5,'none',dash)+ph('M'+cx+' 20v102h44',G,2,'none',dash)+tx(cx+20,117,L[0]||'',16,G)+tx(cx-8,84,L[1]||'',16,G,'end')+tx(cx+34,68,L[2]||'',16,I,'start')
  if(k==='sph')return ci(cx,80,52,FILL.g)+'<ellipse cx="'+cx+'" cy="80" rx="52" ry="15" fill="none" stroke="#c4d3c8" stroke-width="1.5" '+dash+'/>'+ph('M'+cx+' 80h52',O,2.4)+ci(cx,80,3.5,O,O,0)+tx(cx+24,72,L[0]||'',16,O)
  const m=k.match(/(prism|pyr)(\d+)/),N=+m[2],R=48,at=(i,y)=>[f(cx+R*Math.sin((i+(N%2?.5:.5))*2*Math.PI/N)),f(y-R*.32*Math.cos((i+.5)*2*Math.PI/N))],lo=Array.from({length:N},(_,i)=>at(i,122)),front=p=>p[1]>=121;if(m[1]==='pyr')return lo.map((p,i)=>{const q=lo[(i+1)%N];return ph('M'+p.join(' ')+'L'+q.join(' '),front(p)||front(q)?I:'#c4d3c8',front(p)||front(q)?2.4:1.5,'none',front(p)||front(q)?'':dash)+ph('M'+cx+' 22L'+p.join(' '),front(p)||Math.abs(p[0]-cx)>R*.8?I:'#c4d3c8',front(p)||Math.abs(p[0]-cx)>R*.8?2.4:1.5,'none',front(p)||Math.abs(p[0]-cx)>R*.8?'':dash)}).join('')+tx(cx,158,L[0]||'')
  const up=Array.from({length:N},(_,i)=>at(i,40));return ph('M'+up.map(p=>p.join(' ')).join('L')+'Z',I,2.4,FILL.p)+lo.map((p,i)=>{const q=lo[(i+1)%N],v=front(p)||Math.abs(p[0]-cx)>R*.8,e=front(p)&&front(q)||(v&&(front(p)||front(q)));return ph('M'+p.join(' ')+'L'+up[i].join(' '),v?I:'#c4d3c8',v?2.4:1.5,'none',v?'':dash)+ph('M'+p.join(' ')+'L'+q.join(' '),e?I:'#c4d3c8',e?2.4:1.5,'none',e?'':dash)}).join('')+tx(cx,158,L[0]||'')}).join(''),'입체도형')},
 /* 쌓기나무: cube|뒷줄 높이들/앞줄 높이들|설명 */
 cube:([q,s=''])=>{const m=q.split('/').map(r=>r.split(',').map(Number)),u=22,R=m.length,C=Math.max(...m.map(r=>r.length)),H=Math.max(...m.flat()),ox=R*u+14,oy=H*u+10;let o='',X=(c,r)=>ox+(c-r)*u,Y=(c,r,z)=>oy+(c+r)*u*.5-z*u;for(let r=0;r<R;r++)for(let c=0;c<C;c++)for(let z=0;z<(m[r][c]||0);z++){const x=X(c,r),y=Y(c,r,z);o+=ph('M'+x+' '+f(y-u)+'l'+u+' '+u*.5+'l-'+u+' '+u*.5+'l-'+u+' -'+u*.5+'Z',D,1.6,'#fbf7ff')+ph('M'+(x-u)+' '+f(y-u*.5)+'v'+u+'l'+u+' '+u*.5+'v-'+u+'Z',D,1.6,'#d7c7fb')+ph('M'+(x+u)+' '+f(y-u*.5)+'v'+u+'l-'+u+' '+u*.5+'v-'+u+'Z',D,1.6,'#b49ded')}const W=Math.max((R+C)*u+28,s.length*14+20),h=oy+(R+C)*u*.5+14;return svg(W,h+(s?26:0),o+(s?tx(W/2,h+16,s,17):''),'쌓기나무')},
 /* 벤 다이어그램: venn|A|B|A만|겹침|B만|색칠(a,m,b) */
 venn:([a,b,l,m,r,c='m'])=>{const s=f(34),L='M150 '+(80-49.6)+'A62 62 0 1 0 150 '+(80+49.6)+'A62 62 0 0 1 150 '+(80-49.6)+'Z',M='M150 '+(80-49.6)+'A62 62 0 0 1 150 '+(80+49.6)+'A62 62 0 0 1 150 '+(80-49.6)+'Z',R='M150 '+(80-49.6)+'A62 62 0 1 1 150 '+(80+49.6)+'A62 62 0 0 0 150 '+(80-49.6)+'Z';return svg(300,152,ph(L,I,2.4,c.includes('a')?FILL.y:FILL.w)+ph(R,I,2.4,c.includes('b')?FILL.y:FILL.w)+ph(M,I,2.4,c.includes('m')?FILL.o:FILL.w)+tx(72,16,a,18,P)+tx(228,16,b,18,B)+[[78,l],[150,m],[222,r]].map(([x,t])=>{const k=(t||'').split(' '),v=[];if(k.length>2||t?.length>5)for(let i=0;i<k.length;i+=2)v.push(k.slice(i,i+2).join('  '));else if(t)v.push(t);return v.map((q,i)=>tx(x,87+(i-(v.length-1)/2)*24,q)).join('')}).join(''),'벤 다이어그램')},
 tab:a=>'<table class="tb73">'+a.map((r,i)=>'<tr>'+r.split(',').map((c,j)=>(i&&j?'<td>':'<th>')+view(c)+(i&&j?'</td>':'</th>')).join('')+'</tr>').join('')+'</table>',
 /* 규칙: seq|2|4|6|□|+2 (마지막 칸이 +나 ×로 시작하면 화살표에 적는다) */
 seq:a=>{const r=/^[+−×÷]/.test(a.at(-1))?a.at(-1):'',v=r?a.slice(0,-1):a;return '<div class="sq73">'+v.map((x,i)=>(i?'<i>'+(r||'→')+'</i>':'')+'<b'+(x==='□'?' class="on73"':'')+'>'+view(x)+'</b>').join('')+'</div>'},
 /* 갈래 그림: tree|처음|가지1:가,나|가지2:가,나 */
 tree:([t,...b])=>'<div class="tr73"><b>'+view(t)+'</b><ul>'+b.map(x=>{const i=x.indexOf(':'),h=i<0?x:x.slice(0,i);return '<li><em>'+view(h)+'</em>'+(i<0?'':'<span>'+x.slice(i+1).split(',').map(y=>'<i>'+view(y)+'</i>').join('')+'</span>')+'</li>'}).join('')+'</ul></div>',
 /* 상자그림: bx|최소,제1,중앙,제3,최대|이름 */
 bx:a=>{const all=a.map(t=>t.split(' ;; ')),v=all.map(x=>nums(x[0])),A=Math.min(...v.flat()),Z=Math.max(...v.flat()),X=n=>30+(n-A)/(Z-A)*290;let o='',y=18;v.forEach((q,i)=>{const [a1,b1,c1,d1,e1]=q.map(X);o+=ph('M'+f(a1)+' '+(y+15)+'H'+f(b1)+'M'+f(d1)+' '+(y+15)+'H'+f(e1)+'M'+f(a1)+' '+(y+6)+'v18M'+f(e1)+' '+(y+6)+'v18')+re(b1,y,d1-b1,30,i?FILL.b:FILL.o,I,2.4,0)+ph('M'+f(c1)+' '+y+'v30',O,3.4)+q.map((n,k)=>tx(X(n),y+49,n,14)).join('')+(all[i][1]?tx(170,y-5,all[i][1],14,P):'');y+=78});return svg(350,y-20,o,'상자그림')},
 /* 산점도: dot|가로 이름|세로 이름|x,y x,y ... (0~10) */
 dot:([x,y,p,l=''])=>svg(300,220,ph('M34 10V188H292','#e6efe6',2)+tx(160,212,x,15)+tx(40,20,y,15,I,'start')+(l?ph('M'+l.split(' ').map(q=>{const [a,b]=nums(q);return f(34+a*25)+' '+f(188-b*17)}).join('L'),'#dccbff',12,'none','opacity=".45"'):'')+p.split(' ').map(q=>{const [a,b]=nums(q);return ci(34+a*25,188-b*17,5,O,O,0)}).join(''),'산점도')
}
const graphs=['flow','vs','bar','web']
function fig(s,graph){if(!s)return '';const [k,...a]=s.split('|');if(graphs.includes(k))return graph?graph(s):'';try{return F[k]?'<div class="fig73">'+F[k](a)+'</div>':''}catch(e){console.error('그림 자료 오류',s,e);return ''}}
/* ---------- 문제 은행 문제를 고르기 문제로 ---------- */
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function wrongs(a,g){
 a=String(a);let m,c=[]
 if(m=a.match(/^(-?)(?:(\d+) )?\{(\d+)\/(\d+)\}$/)){const [,s,n,u,v]=m,U=+u,V=+v,pre=n?n+' ':'',w=(x,y,p=pre)=>y>1&&x>0&&x!==y&&c.push(s+p+'{'+x+'/'+y+'}');w(U+1,V);w(U,V+1);if(!n)w(V,U,'');w(U+1,V+1);if(n)w(U,V,(+n+1)+' ');w(U+2,V);const val=q=>{const z=q.match(/(?:(\d+) )?\{(\d+)\/(\d+)\}/);return (+z[1]||0)+z[2]/z[3]};c=c.filter(q=>Math.abs(val(q)-val(a))>1e-9)}
 else if(/\./.test(a)){const n=+a,k=a.split('.')[1].length,q=x=>String(+x.toFixed(6));c=[q(n*10),q(n/10),q(n+10**-k),q(n-10**-k),q(n+1)]}
 else{const n=+a,A=Math.abs(n);c=mix(A>=100?[n+10,n-10,n+100,n-1,n+1]:A>=20?[n+10,n-10,n+1,n-1,n+2]:[n+1,n-1,n+2]).map(String);if(g>5&&n)c.push(String(-n));if(g<6)c=c.filter(x=>+x>=0)}
 return [...new Set(c)].filter(x=>x!==a)
}
/* 문제 하나 → [질문, 칠판, [정답, 오답, 오답], 풀이] */
function item(k,i,g){
 const B=window.bank54V;for(let n=0;n<30;n++){const x=window.MATH54[k]?.[i]?.();if(!x)return null;const o=x[3]||{},a=String(x[1]),u=(/^[a-z]/i.test(o.u||'')?'\u00a0':'')+(o.u||''),w=[...new Set((o.w||wrongs(a,g)).map(String))].filter(y=>y!==a);if(w.length<2&&n<29)continue
  const v=t=>B?B(t+u):view(t+u),bad=(o.w?mix(w):w).slice(0,2).map(v),yes=v(a);if(bad.some(y=>y===yes)||new Set(bad).size<bad.length)continue
  return [B?B(x[0]):view(x[0]),o.f||window.F61?.auto(x[0])||'',[yes,...bad],B?B(x[2]):view(x[2])]}
 return ['','',['',''],'']
}
const Z=x=>x+(/[.!?]$/.test(x)?'':'.')
function make(d,ix,u,H){
 const {say,glue,paginate,graph}=H,g=(ix%100)>>1,k=[g,ix%2,u].join('-'),soft=g<4,pol=(a,b)=>soft?a:b
 const tile='<div class="tile73">'+(window.tile71?.(2,g,d.n)||'')+'</div>',FG=s=>fig(s,graph),V=view
 const cd=([h,,e,s])=>FG(s)+'<div class="card46"><b>'+V(h)+'</b><p>'+(e.includes('{')?V(e):glue(e))+'</p></div>'
 const L=(...a)=>'<ol class="list46">'+a.map(x=>'<li>'+(x.includes('{')?V(x):glue(x))+'</li>').join('')+'</ol>'
 /* 문제 은행에서 뽑아 수업 문제로: 처음은 함께, 나중은 혼자 */
 const memo='<b class="cap57 memo73">배운 내용</b><div class="miss57">'+d.k.map(x=>'<p><b>'+V(x[0])+'</b><span>'+V(x[2])+'</span></p>').join('')+'</div>'
 const Q=(i,z)=>{let q=null;const o={z,lazy:true},get=()=>q??=item(k,i,g)||['문제를 불러오고 있어요. 잠시 뒤에 다시 열어 주세요.','',['알겠어요'],'']
  for(const [n,f] of [['board',q=>q[1]||(q[0]?memo:'')],['words',q=>q[0]],['options',q=>q[2]],['yes',q=>'맞아요. '+q[3]],['no',q=>q[2].slice(1).map(()=>'다시 생각해 봐요. '+q[3])]])Object.defineProperty(o,n,{get:()=>f(get()),enumerable:true})
  return o}
 const heads=d.k.map(x=>x[0]),[p,steps,a]=d.x,[bad,good,why]=d.m,[ut,ux]=d.u
 const sofar=n=>'<div class="work73"><p>'+V(p)+'</p><ol>'+steps.slice(0,n).map((s,i)=>{const [e,t]=s.split(' ;; ');return '<li'+(i===n-1?' class="now73"':'')+'><b>'+V(e)+'</b></li>'}).join('')+'</ol>'+(n>=steps.length?'<strong>답　'+V(a)+'</strong>':'')+'</div>'
 const L1={name:'개념 배우기',goal:heads.map(x=>V(x)).join(' · '),plan:L(...heads),steps:[
  say(0,tile,V(d.h)),...d.k.map(x=>say(1,cd(x),V(x[1]))),
  say(2,'<div class="miss57 miss73"><p><small>잘못한 풀이</small><s>'+V(bad)+'</s></p><p><small>바른 풀이</small><b>'+V(good)+'</b></p></div>',pol('자주 틀리는 곳이에요. ','자주 틀리는 곳입니다. ')+V(why)),
  say(2,'<div class="miss57">'+d.k.map(x=>'<p><b>'+V(x[0])+'</b><span>'+V(x[2])+'</span></p>').join('')+'</div>',pol('배운 내용을 한눈에 모았어요. 예를 가리고 다른 수로 바꾸어 말해 봐요.','배운 내용을 한눈에 모았습니다. 예를 가리고 숫자를 바꾸어 직접 설명해 보세요.')),
  Q(0,3),Q(1,3),Q(0,4),Q(1,4),
  say(5,L(...heads),pol('오늘 배운 내용이에요. ','오늘 배운 내용입니다. ')+heads.map(x=>Z(V(x))).join(' '))],
  how:['무엇을 구하는지 찾아요.','배운 방법 가운데 맞는 것을 골라요.','답을 넣어 맞는지 확인해요.'],
  set:[[()=>item(k,0,g),5],[()=>item(k,1,g),5]],num:10,hw:pol('오늘 배운 방법으로 문제를 세 개 만들어 가족에게 내 보세요.','오늘 배운 개념 세 가지를 공책에 한 줄씩 정리하고, 예를 하나씩 새로 만들어 보세요.')}
 const L2={name:'예제와 풀이',goal:pol('선생님 풀이를 한 줄씩 따라가고 혼자 풀어요.','풀이를 한 줄씩 따라간 다음 스스로 풀이 과정을 쓴다.'),plan:L('문제에서 구하는 것을 찾아요','한 줄씩 풀이를 따라가요','비슷한 문제를 혼자 풀어요'),steps:[
  say(0,'<div class="work73"><p>'+V(p)+'</p></div>'+FG(d.k[0][3]),pol('먼저 문제를 천천히 읽어요. 무엇을 구해야 하는지, 알고 있는 수는 무엇인지 말해 봐요.','문제를 먼저 읽습니다. 구하려는 것과 주어진 조건에 밑줄을 그어 보세요.')),
  ...steps.map((s,i)=>{const [e,t]=s.split(' ;; ');return say(2,sofar(i+1),V(t||e))}),
  Q(2,3),Q(3,3),Q(2,4),
  {z:4,essay:true,task:pol('방금 푼 문제를 어떻게 풀었는지 순서대로 써 보세요. 식과 말을 함께 써요.','앞에서 푼 문제 가운데 하나를 골라 풀이 과정을 서술형으로 써 보세요.'),checks:['구하는 것이 무엇인지 썼나요?','식을 순서대로 썼나요?','단위를 붙여 답을 썼나요?'],better:p.replace(/\{([^{}/]+)\/([^{}]+)\}/g,'$1/$2').replace(/[\^_]\{([^{}]*)\}/g,'$1')+' 풀이: '+steps.map(s=>s.split(' ;; ')[0].replace(/\{([^{}/]+)\/([^{}]+)\}/g,'$1/$2').replace(/\^\{2\}/g,'²').replace(/\^\{3\}/g,'³').replace(/[\^_]\{([^{}]*)\}/g,'$1')).join(' → ')+' 답: '+a.replace(/\{([^{}/]+)\/([^{}]+)\}/g,'$1/$2').replace(/\^\{2\}/g,'²').replace(/[\^_]\{([^{}]*)\}/g,'$1'),words:pol('이제 풀이를 글로 써 봐요. 시험의 서술형 문제도 이렇게 쓰면 돼요.','이제 풀이를 글로 씁니다. 서술형 시험에서는 답보다 과정을 더 자세히 봅니다.')},
  say(5,sofar(steps.length),pol('오늘 풀이를 다시 보며 정리해요. 가장 중요한 줄은 어디인지 짚어 보세요.','오늘 풀이를 다시 보며 정리합니다. 막히기 쉬운 줄이 어디인지 표시해 두세요.'))],
  how:['구하는 것에 밑줄을 그어요.','알고 있는 수로 식을 세워요.','계산한 답이 문제에 맞는지 살펴봐요.'],
  set:[[()=>item(k,2,g),5],[()=>item(k,3,g),5]],num:10,hw:pol('틀린 문제를 공책에 옮겨 적고 풀이를 말로 써 보세요.','틀린 문제를 오답 공책에 옮기고, 어느 줄에서 틀렸는지 까닭을 적어 보세요.')}
 const L3={name:'생활 속 수학 · '+ut,goal:pol('배운 내용을 생활에서 찾아 써요.','배운 내용을 실제 상황에 적용한다.'),plan:L('생활에서 쓰이는 곳을 알아봐요','깊이 생각하는 문제에 도전해요','단원을 정리해요'),steps:[
  say(0,tile+'<b class="tit46">'+ut+'</b>',V(ux)),say(2,FG(d.k[2][3]||d.k[1][3])+'<b class="cap57">'+V(heads[2])+'</b>',pol('배운 그림을 다시 봐요. 생활 이야기와 어디가 닮았는지 찾아봐요.','배운 그림을 다시 봅니다. 실제 상황의 무엇이 그림의 어느 부분에 해당하는지 찾아보세요.')),
  Q(4,3),Q(4,4),Q(3,4),
  {z:4,act:true,board:FG(d.k[1][3])||tile,words:pol('그림을 보면서 이 단원에서 배운 내용을 소리 내어 설명해 봐요.','그림을 보며 이 단원의 핵심을 1분 동안 설명해 보세요. 설명이 막히는 곳이 다시 볼 곳입니다.')},
  say(5,L(...heads),pol('단원을 모두 배웠어요. 연습 문제를 풀고 단원 평가에 도전해요.','단원을 모두 마쳤습니다. 연습 문제와 문제 은행으로 확인하고 단원 평가에 도전하세요.'))],
  how:['문제를 두 번 읽어요.','그림이나 표로 나타내 봐요.','작은 문제로 나누어 하나씩 풀어요.'],
  set:[[()=>item(k,4,g),4],[()=>item(k,3,g),2],[()=>item(k,1,g),2]],num:8,hw:pol('집에서 이 단원의 수학이 쓰이는 곳을 하나 찾아 그림으로 그려 보세요.','이 단원의 개념이 쓰이는 실제 예를 하나 찾아 식으로 나타내 보세요.')}
 return {name:d.n,goal:heads.map(x=>Z(V(x))).join(' '),lessons:[L1,L2,L3].map(paginate),text:true}
}
document.head.insertAdjacentHTML('beforeend',`<style>
.fig73{display:flex;justify-content:center;width:100%}.fg73{width:min(100%,480px);max-height:min(40dvh,350px);height:auto}.fg73 text{font-family:var(--chalk73)}
.s46 .eq73{list-style:none;margin:0;padding:4px 10px;display:grid;gap:6px;width:min(100%,520px);text-align:center;box-sizing:border-box}.s46 .eq73 b{display:block;font-size:clamp(25px,2.7vw,38px);font-weight:700;line-height:1.45}.s46 .eq73 small{display:block;font-size:17px;color:#bfe8cd;line-height:1.4}.s46 .eq73 li+li{border-top:2px dashed #ffffff38;padding-top:6px}.s46 .eq73 .end73 b{color:#ffd977}
.s46 .tb73{border-collapse:collapse;font-size:clamp(18px,1.8vw,25px);max-width:100%}.s46 .tb73 :is(th,td){word-break:keep-all;overflow-wrap:normal;padding:8px 14px;border:2px solid #ffffff73;text-align:center;line-height:1.4}.s46 .tb73 th{color:#ffe27a;font-weight:700}@media(max-width:599px){.s46 .tb73 :is(th,td){padding:7px 9px}.s46 .tb73:has(tr>:nth-child(6)) :is(th,td){padding:7px 3px;font-size:15px}}
.s46 .sq73{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center}.s46 .sq73 b{min-width:54px;padding:8px 12px;border-radius:14px;border:2.5px solid #ffffffb0;font-size:clamp(23px,2.5vw,34px);text-align:center;box-sizing:border-box}.s46 .sq73 .on73{border:2.5px dashed #ffe27a;color:#ffe27a}.s46 .sq73 i{font-style:normal;font-size:19px;color:#ffb0c0;font-weight:700}
.s46 .tr73{display:flex;align-items:center;gap:18px;font-size:clamp(19px,2vw,27px);line-height:1.4;max-width:100%}.s46 .tr73>b{padding:12px 14px;border-radius:14px;border:2.5px solid #ffe27a;color:#ffe27a}.s46 .tr73 ul{list-style:none;margin:0;padding:0 0 0 14px;border-left:3px solid #ffffff8c;display:grid;gap:10px;text-align:left}.s46 .tr73 li{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.s46 .tr73 em{font-style:normal;font-weight:700;color:#a6d8ff}.s46 .tr73 span:not(.fr54){display:flex;flex-wrap:wrap;gap:6px}.s46 .tr73 span:not(.fr54)>i{font-style:normal;border:2px solid #ffffff73;border-radius:9px;padding:2px 10px}
.s46 .work73{width:100%;text-align:left;box-sizing:border-box}.s46 .work73>p{margin:0 0 12px;padding:0 0 12px;border-bottom:2px dashed #ffffff59;font-size:clamp(20px,2vw,28px);font-weight:600;line-height:1.55;word-break:keep-all}.s46 .work73 ol{list-style:none;counter-reset:w;margin:0;padding:0;display:grid;gap:4px}.s46 .work73 li{counter-increment:w;display:flex;gap:12px;align-items:center;padding:6px 4px;font-size:clamp(21px,2.1vw,30px);line-height:1.45}.s46 .work73 li:before{content:counter(w);flex:none;width:30px;height:30px;border-radius:50%;border:2px solid #ffffffa6;display:grid;place-items:center;font-size:18px;font-weight:700;box-sizing:border-box}.s46 .work73 .now73{color:#ffe27a}.s46 .work73 .now73:before{border-color:#ffe27a}.s46 .work73 strong{display:block;margin-top:10px;font-size:clamp(23px,2.3vw,33px);color:#ffb0c0}
.s46 .tile73{width:min(100%,460px)}.s46 .tile73 svg{width:100%;height:auto;display:block}
.s46 .fr54{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.15;font-size:.82em;margin:0 .12em}.s46 .fr54 i{font-style:normal;padding:0 .25em;color:inherit!important}.s46 .fr54 i:first-child{border-bottom:2px solid currentColor}.s46 :is(sup,sub){font-size:.66em;line-height:0}
</style>`)
return {fig,make,item,view,voice,F}
})()
