/* 수학 그림: 시계, 막대그래프, 꺾은선그래프와 도형. 문제 글에 나온 수로 그린다
   구하는 값은 ? 로만 적어 그림이 답을 알려 주지 않게 한다 */
window.F61=(()=>{
const INK='#16223a',PRI='#1d5fa8',FILL='#dbe9f8',HOT='#c2410c',SOFT='#9fb0c6',PI=Math.PI
const n1=x=>+(+x).toFixed(2)
const svg=(w,h,s,l='')=>'<svg viewBox="0 0 '+n1(w)+' '+n1(h)+'" class="fig54 fig61" role="img" aria-label="'+(l||'문제 그림')+'">'+s+'</svg>'
const pt=a=>a.map(p=>p.map(n1).join(' ')).join('L')
const poly=(a,o='')=>'<path d="M'+pt(a)+'Z" fill="'+FILL+'" stroke="'+PRI+'" stroke-width="4" stroke-linejoin="round" '+o+'/>'
const seg=(a,o='')=>'<path d="M'+pt(a)+'" fill="none" stroke="'+PRI+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" '+o+'/>'
const dash=(a,c=HOT)=>'<path d="M'+pt(a)+'" fill="none" stroke="'+c+'" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round"/>'
const tx=(x,y,s,o={})=>'<text x="'+n1(x)+'" y="'+n1(y)+'" font-size="'+(o.s||20)+'" font-weight="'+(o.w||700)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||INK)+'" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">'+s+'</text>'
const dot=(x,y,r=5,c=INK)=>'<circle cx="'+n1(x)+'" cy="'+n1(y)+'" r="'+r+'" fill="'+c+'"/>'
const cir=(x,y,r,o='')=>'<circle cx="'+n1(x)+'" cy="'+n1(y)+'" r="'+n1(r)+'" fill="'+FILL+'" stroke="'+PRI+'" stroke-width="4" '+o+'/>'
/* 직각 표시, 각 표시 */
const sq=(p,a,b,k=16)=>{const u=v=>{const l=Math.hypot(v[0]-p[0],v[1]-p[1]);return [(v[0]-p[0])/l*k,(v[1]-p[1])/l*k]},[A,B]=[u(a),u(b)];return '<path d="M'+pt([[p[0]+A[0],p[1]+A[1]],[p[0]+A[0]+B[0],p[1]+A[1]+B[1]],[p[0]+B[0],p[1]+B[1]]])+'" fill="none" stroke="'+HOT+'" stroke-width="3"/>'}
const ang=(p,a,b,t='',k=30,off=20)=>{const A=Math.atan2(a[1]-p[1],a[0]-p[0]),B=Math.atan2(b[1]-p[1],b[0]-p[0]);let d=B-A;while(d<=-PI)d+=2*PI;while(d>PI)d-=2*PI;const P=x=>[p[0]+k*Math.cos(x),p[1]+k*Math.sin(x)],m=A+d/2;return '<path d="M'+pt([P(A)])+'A'+k+' '+k+' 0 0 '+(d>0?1:0)+' '+P(B).map(n1).join(' ')+'" fill="none" stroke="'+HOT+'" stroke-width="3"/>'+(t?tx(p[0]+(k+off)*Math.cos(m),p[1]+(k+off)*Math.sin(m)+7,t,{s:18,c:HOT}):'')}
const Q={s:22,c:HOT,w:800}
/* 눈금: 0부터 4~5칸 */
const ticks=m=>{const p=10**Math.floor(Math.log10(m/4)),s=[1,2,5,10].map(x=>x*p).find(x=>x>=1&&m/x<=5.01)||p*10,n=Math.ceil(m/s-1e-9);return Array.from({length:n+1},(_,i)=>i*s)}
const frame=(names,max,step,draw)=>{const T=ticks(max),top=T.at(-1),W=62+names.length*step,B=212,H=180,y=v=>B-v/top*H
 return svg(W,252,T.map(v=>'<path d="M48 '+n1(y(v))+'H'+(W-6)+'" stroke="'+(v?'#d5dee9':INK)+'" stroke-width="'+(v?1.5:3)+'"/>'+tx(40,y(v)+6,v,{s:16,a:'end',w:600,c:'#4a586a'})).join('')+names.map((x,i)=>tx(62+step*(i+.5)-6,B+26,x,{s:17})).join('')+draw(y,i=>62+step*(i+.5)-6,B),'그래프')}
const bars=(n,v)=>frame(n,Math.max(...v),76,(y,x,B)=>v.map((k,i)=>'<path d="M'+n1(x(i)-22)+' '+B+'V'+n1(y(k)+5)+'q0-5 5-5h34q5 0 5 5V'+B+'Z" fill="'+PRI+'"/>'+tx(x(i),y(k)-9,k,{s:19})).join(''))
const line=(n,v)=>frame(n,Math.max(...v),76,(y,x)=>'<path d="M'+v.map((k,i)=>n1(x(i))+' '+n1(y(k))).join('L')+'" fill="none" stroke="'+HOT+'" stroke-width="4" stroke-linejoin="round"/>'+v.map((k,i)=>'<circle cx="'+n1(x(i))+'" cy="'+n1(y(k))+'" r="7" fill="'+HOT+'" stroke="#fff" stroke-width="2.5"/>'+tx(x(i),y(k)-14,k,{s:19})).join(''))
const clock=(h,m)=>{const p=(a,l,c=130)=>[c+l*Math.sin(a*PI/180),c-l*Math.cos(a*PI/180)]
 return svg(260,260,'<circle cx="130" cy="130" r="121" fill="#fff" stroke="'+PRI+'" stroke-width="9"/>'+Array.from({length:60},(_,i)=>seg([p(i*6,i%5?109:104),p(i*6,115)],'style="stroke:'+(i%5?SOFT:INK)+';stroke-width:'+(i%5?2:4.5)+'"')).join('')+Array.from({length:12},(_,i)=>{const [x,y]=p((i+1)*30,85);return tx(x,y+9,i+1,{s:26})}).join('')+'<path d="M'+pt([p(h%12*30+m/2+180,12),p(h%12*30+m/2,48)])+'" stroke="'+HOT+'" stroke-width="11" stroke-linecap="round"/><path d="M'+pt([p(m*6+180,14),p(m*6,71)])+'" stroke="'+INK+'" stroke-width="6" stroke-linecap="round"/>'+dot(130,130,9),'시계')}
/* 가로 a, 세로 b, 안쪽 글자 c */
const box=(a,b,c)=>svg(330,220,poly([[30,22],[250,22],[250,166],[30,166]])+tx(140,201,a)+tx(262,101,b,{a:'start'})+(c?tx(140,102,c,{s:22}):''))
/* ---------- 문제 글을 읽고 그리기 ---------- */
const N='(-?[\\d.]+)',KO={삼:3,사:4,오:5,육:6,칠:7,팔:8,구:9,십:10}
const ratio=(a,b,W=230,H=150)=>{let r=a/b;r=Math.max(.5,Math.min(2.6,r));return r>W/H?[W,W/r]:[H*r,H]}
const rect=(a,b,ta,tb,o={})=>{const [w,h]=ratio(a,b),x=30,y=18;return svg(w+110,h+58,poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]])+sq([x,y+h],[x+w,y+h],[x,y],13)+(o.in||'')+(o.mid?tx(x+w/2,y+h/2+6,o.mid,{s:Math.min(20,w/String(o.mid).length*1.55)}):'')+(o.diag?dash([[x,y+h],[x+w,y]])+tx(x+w/2-16,y+h/2-8,o.diag,Q):'')+tx(x+w/2,y+h+31,ta,ta==='?'?Q:{})+tx(x+w+12,y+h/2+7,tb,{...(tb==='?'?Q:{}),a:'start'}))}
/* 두 각으로 세모 그리기: 밑각 A, B (도) */
const triA=(A,B,ta,tb,tc,o={})=>{const a=A*PI/180,b=B*PI/180,W=230;let h=W/(1/Math.tan(a)+1/Math.tan(b)),k=Math.min(1,170/h);/* 너무 뾰족하면 두 밑각의 글자가 겹치니 옆으로 조금 벌려 그린다 */
 const s=Math.max(1,132/(W*k)),w=W*k*s;h*=k;const f=h/Math.tan(a)*s,x0=Math.max(40,40-f),P=[x0,h+26],R=[x0+w,h+26],T=[x0+f,26],r=Math.max(R[0],T[0])+42
 return svg(r,h+68,poly([P,R,T])+ang(P,R,T,ta,28,A<35?34:22)+ang(R,T,P,tb,28,B<35?34:22)+(tc?ang(T,P,R,tc,26,24):'')+(o.add?.(P,R,T)||''))}
const reg=(n,x,y,r,rot=-90)=>Array.from({length:n},(_,i)=>[x+r*Math.cos((rot+360/n*i)*PI/180),y+r*Math.sin((rot+360/n*i)*PI/180)])
const regular=(n,t,o='')=>{const p=reg(n,125,118,98,n%2?-90:-90+180/n);const a=p[Math.floor(n/2)],b=p[Math.floor(n/2)-1]||p.at(-1);return svg(290,250,poly(p)+o+(t?tx((a[0]+b[0])/2,Math.max(a[1],b[1])+30,t):''))}
/* 겨냥도: 가로 a, 세로(깊이) b, 높이 c */
const cuboid=(a,b,c,ta,tb,tc)=>{const m=Math.max(a,b,c),k=150/m,w=Math.max(60,a*k),d=Math.max(34,b*k*.45),h=Math.max(56,c*k),dx=d*.82,dy=d*.6,x=22,y=dy+16,A=[x,y],B=[x+w,y],C=[x+w,y+h],D=[x,y+h],e=p=>[p[0]+dx,p[1]-dy]
 return svg(w+dx+100,h+dy+58,'<path d="M'+pt([D,C,e(C),e(B),e(A),A])+'Z" fill="'+FILL+'"/>'+dash([D,e(D)],SOFT)+dash([e(D),e(C)],SOFT)+dash([e(D),e(A)],SOFT)+seg([A,B,C,D,A])+seg([A,e(A),e(B),B])+seg([e(B),e(C),C])+tx(x+w/2,y+h+30,ta)+(tb?tx(x+w+dx/2+14,y+h-dy/2+20,tb,{a:'start'}):'')+(tc?tx(x+w+dx+10,y+h/2-dy+8,tc,{a:'start'}):''))}
const prism=(n,cone)=>{const b=reg(n,120,190,86,90+180/n+(n===4?22:n%2?0:9)).map(([x,y])=>[x,190+(y-190)*.36]),u=b.map(([x,y])=>[x,y-134]),T=[120,34],back=i=>b[i][1]<189,E=[]
 for(let i=0;i<n;i++){const j=(i+1)%n,hid=(b[i][1]+b[j][1])/2<189;E.push(hid?dash([b[i],b[j]],SOFT):seg([b[i],b[j]]));const lim=b[i][0]<36||b[i][0]>204||Math.abs(b[i][0]-Math.min(...b.map(q=>q[0])))<1||Math.abs(b[i][0]-Math.max(...b.map(q=>q[0])))<1;E.push(back(i)&&!lim?dash([b[i],cone?T:u[i]],SOFT):seg([b[i],cone?T:u[i]]));if(!cone)E.push(seg([u[i],u[j]]))}
 return svg(240,232,'<path d="M'+pt(b)+'Z" fill="'+FILL+'"/>'+(cone?'':'<path d="M'+pt(u)+'Z" fill="'+FILL+'"/>')+E.join(''))}
const round=(r,h,tr,th,cone,slant)=>{const k=Math.min(2.6,Math.max(.7,h/r)),R=72,H=R*k*.8+20,x=104,y=30,c=y+H,el=(cy,o='')=>'<ellipse cx="'+x+'" cy="'+n1(cy)+'" rx="'+R+'" ry="20" '+o+'/>'
 const base='<path d="M'+(x-R)+' '+n1(c)+'A'+R+' 20 0 0 1 '+(x+R)+' '+n1(c)+'" fill="none" stroke="'+SOFT+'" stroke-width="3" stroke-dasharray="8 6"/><path d="M'+(x-R)+' '+n1(c)+'A'+R+' 20 0 0 0 '+(x+R)+' '+n1(c)+'" fill="none" stroke="'+PRI+'" stroke-width="4"/>'
 const body=cone?'<path d="M'+(x-R)+' '+n1(c)+'L'+x+' '+y+'L'+(x+R)+' '+n1(c)+'A'+R+' 20 0 0 1 '+(x-R)+' '+n1(c)+'Z" fill="'+FILL+'"/>'+seg([[x-R,c],[x,y],[x+R,c]]):'<path d="M'+(x-R)+' '+y+'V'+n1(c)+'A'+R+' 20 0 0 0 '+(x+R)+' '+n1(c)+'V'+y+'Z" fill="'+FILL+'"/>'+seg([[x-R,y],[x-R,c]])+seg([[x+R,y],[x+R,c]])+el(y,'fill="#eef5fc" stroke="'+PRI+'" stroke-width="4"')
 return svg(300,c+44,body+base+(tr?dash([[x,cone?c:y],[x+R,cone?c:y]])+dot(x,cone?c:y,4)+tx(x+R/2,(cone?c:y)-9,tr,{s:18}):'')+(th&&!slant?dash([[x,y],[x,c]])+tx(x-10,(y+c)/2+20,th,{s:18,a:'end'}):'')+(slant?tx(x+R/2+18,(y+c)/2,slant,{s:18,a:'start'}):''))}
const circle=(o={})=>{const c=[130,122],R=98;return svg(o.w||270,244,cir(...c,R)+(o.r?dash([c,[c[0]+R,c[1]]])+tx(c[0]+R/2,c[1]-10,o.r,o.r==='?'?Q:{}):'')+(o.d?dash([[c[0]-R,c[1]],[c[0]+R,c[1]]])+tx(c[0]+(o.r?-R/2:0),c[1]+(o.r?30:-12),o.d,o.d==='?'?Q:{}):'')+dot(...c)+(o.add||''))}
/* 좌표평면 */
const plane=(x0,x1,y0,y1,draw,u)=>{const k=u||Math.min(300/(x1-x0),250/(y1-y0)),X=v=>20+(v-x0)*k,Y=v=>16+(y1-v)*k,W=40+(x1-x0)*k,H=32+(y1-y0)*k,st=[1,2,5,10,20,50].find(s=>s*k>=26)||100;let g=''
 /* 점의 이름표와 겹치는 눈금 숫자는 적지 않는다 */
 const D=draw(X,Y,[x0,x1,y0,y1]),wide=s=>s.length*.55,area=(x,y,z,a,s)=>{const w=wide(s)*z;return [a==='end'?x-w:a==='start'?x:x-w/2,y-z,a==='end'?x:a==='start'?x+w:x+w/2,y+3]},B=[...D.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)" font-size="([\d.]+)"[^>]*?text-anchor="(\w+)"[^>]*>([^<]*)/g)].map(m=>area(+m[1],+m[2],+m[3],m[4],m[5])),free=(x,y,z,a,s)=>{const q=area(x,y,z,a,s);return !B.some(b=>b[0]<q[2]&&q[0]<b[2]&&b[1]<q[3]&&q[1]<b[3])},tk=(x,y,s,o)=>free(x,y,o.s,o.a,s)?(B.push(area(x,y,o.s,o.a,s)),tx(x,y,s,o)):'',name=(tk(W-10,Y(0)-10,'x',{s:16})||tk(W-10,Y(0)+20,'x',{s:16}))+(tk(X(0)+14,18,'y',{s:16})||tk(X(0)-14,18,'y',{s:16}))
 for(let v=Math.ceil(x0/st)*st;v<=x1;v+=st)g+='<path d="M'+n1(X(v))+' 10V'+n1(H-10)+'" stroke="#e1e7ef" stroke-width="1.5"/>'+(v?tk(X(v),Y(0)+20,String(v).replace('-','−'),{s:14,w:600,c:'#4a586a'}):'')
 for(let v=Math.ceil(y0/st)*st;v<=y1;v+=st)g+='<path d="M12 '+n1(Y(v))+'H'+n1(W-12)+'" stroke="#e1e7ef" stroke-width="1.5"/>'+(v?tk(X(0)-8,Y(v)+5,String(v).replace('-','−'),{s:14,w:600,a:'end',c:'#4a586a'}):'')
 g+='<path d="M8 '+n1(Y(0))+'H'+n1(W-6)+'M'+n1(X(0))+' '+n1(H-6)+'V8" stroke="'+INK+'" stroke-width="2.5"/><path d="M'+n1(W-4)+' '+n1(Y(0))+'l-10-5v10ZM'+n1(X(0))+' 4l-5 10h10Z" fill="'+INK+'"/>'+name+tk(X(0)-9,Y(0)+17,'O',{s:14,w:600})
 return '<svg viewBox="0 0 '+n1(W)+' '+n1(H)+'" class="fig54 fig61" role="img" aria-label="좌표평면">'+g+D+'</svg>'}
const curve=(f,X,Y,[x0,x1,y0,y1])=>{let d='',on=false;for(let i=0;i<=160;i++){const x=x0+(x1-x0)*i/160,y=f(x);if(y<y0||y>y1||!isFinite(y)){on=false;continue}d+=(on?'L':'M')+n1(X(x))+' '+n1(Y(y));on=true}return '<path d="'+d+'" fill="none" stroke="'+HOT+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'}
const span=(a,p=2)=>{const lo=Math.min(0,...a),hi=Math.max(0,...a);return [lo-p,hi+p]}
const J=(q)=>q.replace(/−/g,'-').replace(/\{(\d+)\/(\d+)\}/g,'$1/$2')
function auto(text){
 const q=J(String(text));let m
 const R=(re,f)=>{if(m!==null&&m!==undefined&&m.done)return;const k=q.match(new RegExp(re));if(k){const s=f(...k.slice(1).map(x=>x!==undefined&&/^-?[\d.]+$/.test(x)?+x:x));if(s)m={done:1,s}}}
 const c=' cm'
 R('네 변의 합이 '+N+' cm인 직사각형의 가로가 '+N,(s,a)=>rect(a,s/2-a,a+c,'?'))
 R('넓이가 '+N+' cm²인 직사각형의 세로가 '+N,(s,b)=>rect(s/b,b,'?',b+c,{mid:s+' cm²'}))
 R('가로 '+N+' cm, 세로 '+N+' cm인 직사각형의 대각선',(a,b)=>rect(a,b,a+c,b+c,{diag:'?'}))
 R('가로 '+N+' cm, 세로 '+N+' cm, 높이 '+N+' cm인 직육면체',(a,b,h)=>cuboid(a,b,h,a+c,b+c,h+c))
 R('한 모서리가 '+N+' cm인 정육면체',a=>cuboid(1,1,1,a+c,a+c,a+c))
 R('^직육면체(?:의|에서)',()=>cuboid(5,3,3.4,'','',''))
 R('한 모서리에 쌓기나무를 '+N+'개씩',n=>{const k=130/n,d=k*.42;let s='';for(let i=0;i<n;i++)for(let j=0;j<n;j++){s+=poly([[20+i*k,60+j*k],[20+i*k+k,60+j*k],[20+i*k+k,60+j*k+k],[20+i*k,60+j*k+k]],'style="stroke-width:3"');s+=poly([[20+i*k+j*d,60-j*d],[20+i*k+k+j*d,60-j*d],[20+i*k+k+j*d+d,60-j*d-d],[20+i*k+j*d+d,60-j*d-d]],'style="stroke-width:3;fill:#eef5fc"');s+=poly([[150+j*d,60+i*k-j*d],[150+j*d+d,60+i*k-j*d-d],[150+j*d+d,60+i*k-j*d-d+k],[150+j*d,60+i*k-j*d+k]],'style="stroke-width:3;fill:#c3d9f0"')}return svg(230,206,s)})
 R('한 변이 '+N+' cm인 정사각형에서 그 안에 꼭 맞는 원',a=>svg(260,250,'<rect x="25" y="16" width="190" height="190" fill="#f6c9a8" stroke="'+PRI+'" stroke-width="4"/><circle cx="120" cy="111" r="95" fill="#fff" stroke="'+PRI+'" stroke-width="4"/>'+tx(120,238,a+c)))
 R('한 변이 '+N+' cm인 정사각형 안에 그린 가장 큰 원',a=>svg(260,250,poly([[25,16],[215,16],[215,206],[25,206]],'style="fill:#fff"')+cir(120,111,95)+dash([[120,111],[215,111]])+dot(120,111)+tx(168,101,'?',Q)+tx(120,238,a+c)))
 R('한 변이 '+N+' cm인 정사각형',a=>rect(1,1,a+c,a+c))
 R('반지름이 '+N+' cm인 원 '+N+'개를 서로 맞닿게',(r,n)=>{const k=Math.min(46,170/n);return svg(n*k*2+30,k*2+56,Array.from({length:n},(_,i)=>cir(15+k+i*2*k,12+k,k)).join('')+dash([[15+k,12+k],[15+2*k,12+k]])+dot(15+k,12+k,4)+tx(15+k*1.5,4+k,r+c,{s:15})+'<path d="M15 '+n1(k*2+24)+'H'+n1(15+n*2*k)+'" stroke="'+HOT+'" stroke-width="3"/>'+tx(15+n*k,k*2+48,'?',Q))})
 R('반지름이 '+N+' cm인 반원',r=>svg(260,160,'<path d="M25 125A105 105 0 0 1 235 125Z" fill="'+FILL+'" stroke="'+PRI+'" stroke-width="4" stroke-linejoin="round"/>'+dash([[130,125],[235,125]])+dot(130,125)+tx(182,150,r+c)))
 R('반지름이 '+N+' cm인 원의 지름',r=>circle({r:r+c,d:'?'}));R('지름이 '+N+' cm인 원의 반지름',d=>circle({d:d+c,r:'?'}))
 R('^지름이 '+N+' cm인 원의',d=>circle({d:d+c}));R('^원주가 '+N+' cm인 원',l=>circle({r:'?',add:tx(130,18,'원주 '+l+c,{s:18})}))
 R('반지름이 '+N+' cm인 원의 중심에서 현까지의 거리가 '+N,(r,d)=>{const C=[130,120],R0=100,y=C[1]+R0*d/r,w=R0*Math.sqrt(1-d*d/r/r);return svg(270,240,cir(...C,R0)+seg([[C[0]-w,y],[C[0]+w,y]])+dash([C,[C[0],y]])+dash([C,[C[0]+w,y]],SOFT)+sq([C[0],y],C,[C[0]+w,y],11)+dot(...C)+tx(C[0]-8,(C[1]+y)/2+7,d+c,{a:'end',s:18})+tx(C[0]+w/2+20,(C[1]+y)/2-4,r+c,{s:18,a:'start'})+tx(C[0]-w/2,y+26,'?',Q))})
 R('원 밖의 점 P에서 원의 중심까지의 거리가 '+N+' cm, 반지름이 '+N,(d,r)=>{const k=210/d,C=[r*k+20,r*k+20],P=[C[0]+210,C[1]],a=Math.acos(r/d),T=[C[0]+r*k*Math.cos(a),C[1]-r*k*Math.sin(a)];return svg(P[0]+34,C[1]*2,cir(...C,r*k)+dash([C,P],SOFT)+dash([C,T])+seg([P,T])+sq(T,C,P,12)+dot(...C)+dot(...P)+tx((C[0]+P[0])/2+16,C[1]+26,d+c,{s:18})+tx((C[0]+T[0])/2-8,(C[1]+T[1])/2-4,r+c,{s:18,a:'end'})+tx((P[0]+T[0])/2+10,(P[1]+T[1])/2-10,'?',Q)+tx(P[0]+14,P[1]-10,'P'))})
 R('^반지름이 '+N+' cm인 원의',r=>circle({r:r+c}))
 R('반지름이 '+N+' cm, 중심각이 '+N+'°인 부채꼴',(r,t)=>sector(t,r+c,t+'°','?'));R('반지름이 '+N+' cm, 호의 길이가 '+N+'π',(r,l)=>sector(Math.min(300,l/r*180),r+c,'',l+'π cm'))
 R('반지름이 '+N+' cm인 구',r=>circle({r:r+c,add:'<ellipse cx="130" cy="122" rx="98" ry="28" fill="none" stroke="'+SOFT+'" stroke-width="3" stroke-dasharray="8 6"/>'}))
 R('반지름이 '+N+' cm, 높이가 '+N+' cm인 원기둥',(r,h)=>round(r,h,r+c,h+c));R('반지름이 '+N+' cm, 높이가 '+N+' cm인 원뿔',(r,h)=>round(r,h,r+c,h+c,true));R('반지름이 '+N+' cm, 모선의 길이가 '+N+' cm인 원뿔',(r,l)=>round(r,Math.sqrt(l*l-r*r),r+c,'',true,l+c))
 R('밑면의 반지름이 '+N+' cm인 원기둥의 전개도',r=>svg(330,250,cir(165,44,34)+poly([[45,80],[285,80],[285,170],[45,170]])+cir(165,206,34)+dash([[165,44],[199,44]])+dot(165,44,4)+tx(222,40,r+c,{s:18})+tx(74,198,'?',Q)))
 R('^원기둥의',()=>round(1,1.6));R('^원뿔을',()=>round(1,1.8,'','',true))
 R('([삼사오육칠팔구십])각(기둥|뿔)(?:의|은)',(n,k)=>prism(KO[n],k==='뿔'))
 R('밑변이 '+N+' cm, 높이가 '+N+' cm인 평행사변형',(a,h)=>{const [w,H]=ratio(a,h,190,130),s=44,x=22,y=18;return svg(w+s+90,H+58,poly([[x,y+H],[x+w,y+H],[x+w+s,y],[x+s,y]])+dash([[x+s,y],[x+s,y+H]])+sq([x+s,y+H],[x+w,y+H],[x+s,y],12)+tx(x+w/2,y+H+31,a+c)+tx(x+s+10,y+H/2+7,h+c,{a:'start'}))})
 R('밑변이 '+N+' cm, 높이가 '+N+' cm인 삼각형',(a,h)=>{const [w,H]=ratio(a,h,220,150),x=26,y=18,t=x+w*.38;return svg(w+70,H+58,poly([[x,y+H],[x+w,y+H],[t,y]])+dash([[t,y],[t,y+H]])+sq([t,y+H],[x+w,y+H],[t,y],12)+tx(x+w/2,y+H+31,a+c)+tx(t+9,y+H*.62,h+c,{a:'start'}))})
 R('윗변 '+N+' cm, 아랫변 '+N+' cm, 높이 '+N,(a,b,h)=>{const k=Math.min(210/Math.max(a,b),150/h),A=a*k,B=b*k,H=Math.max(60,h*k),x=26+Math.max(0,(A-B)*.35),y=36,t=x+(B-A)*.35;return svg(Math.max(A,B)+80,H+86,poly([[x,y+H],[x+B,y+H],[t+A,y],[t,y]])+dash([[t+A*.4,y],[t+A*.4,y+H]])+sq([t+A*.4,y+H],[x+B,y+H],[t+A*.4,y],12)+tx(t+A/2,y-12,a+c)+tx(x+B/2,y+H+31,b+c)+tx(t+A*.4+9,y+H*.6,h+c,{a:'start'}))})
 const rh=(p,r,o)=>{const k=Math.min(230/p,170/r),w=p*k/2,h=r*k/2,C=[w+22,h+18];return svg(w*2+90,h*2+44,poly([[C[0]-w,C[1]],[C[0],C[1]-h],[C[0]+w,C[1]],[C[0],C[1]+h]])+dash([[C[0]-w,C[1]],[C[0]+w,C[1]]])+dash([[C[0],C[1]-h],[C[0],C[1]+h]])+sq(C,[C[0]+w,C[1]],[C[0],C[1]-h],11)+o(C,w,h))}
 R('두 대각선이 '+N+' cm, '+N+' cm인 마름모',(a,b)=>rh(b,a,(C,w,h)=>tx(C[0]-w/2,C[1]+24,b+c,{s:18})+tx(C[0]+8,C[1]+h/2+12,a+c,{s:18,a:'start'})))
 R('한 변의 길이가 '+N+' cm인 마름모의 한 대각선이 '+N,(a,d)=>rh(d,2*Math.sqrt(a*a-d*d/4),(C,w,h)=>tx(C[0]-w/2,C[1]+24,d+c,{s:18})+tx(C[0]+w/2+14,C[1]-h/2-6,a+c,{s:18,a:'start'})))
 R('한 변이 '+N+' cm인 마름모',a=>rh(5,4,(C,w,h)=>tx(C[0]+w/2+16,C[1]+h/2+22,a+c,{a:'start'})))
 const par=(t,o,deg=62)=>{const s=130/Math.tan(deg*PI/180),x=30+Math.max(0,-s),A=[x+s,20],B=[x,150],C=[x+190,150],D=[x+190+s,20];return svg(Math.max(C[0],D[0])+50,190,poly([A,B,C,D])+o(A,B,C,D))}
 R('평행사변형의 한 각이 '+N+'°',t=>{const e=t>90?180-t:t;return par(0,(A,B,C,D)=>t>90?ang(A,B,D,t+'°')+ang(B,A,C,'?'):ang(B,A,C,t+'°')+ang(A,B,D,'?'),Math.max(35,e))})
 R('평행사변형 ABCD에서 ∠A = '+N+'°',t=>{const e=180-t;return par(0,(A,B,C,D)=>ang(A,B,D,t+'°')+ang(C,B,D,'?')+tx(A[0]-14,A[1]+4,'A')+tx(B[0]-14,B[1]+14,'B')+tx(C[0]+14,C[1]+14,'C')+tx(D[0]+14,D[1]+4,'D'),e)})
 R('평행사변형의 네 변의 합이 '+N+' cm이고 한 변이 '+N,(s,a)=>par(0,(A,B,C,D)=>tx((B[0]+C[0])/2,B[1]+31,a+c)+tx((C[0]+D[0])/2+14,(C[1]+D[1])/2+6,'?',{...Q,a:'start'})))
 R('평행사변형의 두 대각선의 길이가 '+N+' cm, '+N,(a,b)=>par(0,(A,B,C,D)=>dash([A,C])+dash([B,D])+dot((A[0]+C[0])/2,(A[1]+C[1])/2)+tx(A[0]+(C[0]-A[0])*.24+12,A[1]+(C[1]-A[1])*.24-4,Math.min(a,b)+c,{s:17,a:'start'})+tx(B[0]+(D[0]-B[0])*.22+8,B[1]+(D[1]-B[1])*.22+16,Math.max(a,b)+c,{s:17,a:'start'})))
 R('삼각형의 두 각이 '+N+'°, '+N+'°예요. 나머지',(a,b)=>triA(a,b,a+'°',b+'°','?'));R('두 각이 '+N+'°, '+N+'°인 삼각형',(a,b)=>triA(a,b,a+'°',b+'°'))
 R('크기가 같은 두 각이 각각 '+N+'°',a=>triA(a,a,a+'°',a+'°','?'));R('이등변삼각형의 꼭지각이 '+N+'°',t=>triA((180-t)/2,(180-t)/2,'?','',t+'°'))
 R('정삼각형의 한 변이 '+N,a=>triA(60,60,'','','',{add:(P,Q0)=>tx((P[0]+Q0[0])/2,P[1]+31,a+c)}).replace(/<path d="M[^"]*A28[^>]*>/g,''))
 R('이등변삼각형의 세 변의 합이 '+N+' cm이고 길이가 다른 한 변이 '+N,(s,b)=>{const a=(s-b)/2,A=Math.acos(b/2/a)*180/PI;return triA(A,A,'','','',{add:(P,Q0,T)=>tx((P[0]+Q0[0])/2,P[1]+31,b+c)+tx((P[0]+T[0])/2-14,(P[1]+T[1])/2,'?',{...Q,a:'end'})+tx((Q0[0]+T[0])/2+14,(P[1]+T[1])/2,'?',{...Q,a:'start'})}).replace(/<path d="M[^"]*A28[^>]*>/g,'')})
 R('사각형의 세 각이 '+N+'°, '+N+'°, '+N+'°',(a,b,d)=>{const e=360-a-b-d;let A=[0,0],B=[170,0],u=a*PI/180,v=b*PI/180,L=130,D=[L*Math.cos(u),-L*Math.sin(u)];
  /* D에서 나가는 변과 B에서 나가는 변이 만나는 점 */
  const dir=[-Math.cos(v),-Math.sin(v)],w=u+PI-e*PI/180,dd=[Math.cos(w-PI+PI),0];const ed=[Math.cos((a+e-180)*PI/180),-Math.sin((a+e-180)*PI/180)],det=ed[0]*-dir[1]+dir[0]*ed[1];if(Math.abs(det)<.05)return '';const s=((B[0]-D[0])*-dir[1]+dir[0]*(B[1]-D[1]))/det,Cc=[D[0]+ed[0]*s,D[1]+ed[1]*s];if(s<30||s>420)return '';const all=[A,B,Cc,D],mx=Math.min(...all.map(p=>p[0])),my=Math.min(...all.map(p=>p[1])),X=Math.max(...all.map(p=>p[0]))-mx,Y=Math.max(...all.map(p=>p[1]))-my,k=Math.min(1.3,230/X,180/Y),t=all.map(p=>[(p[0]-mx)*k+40,(p[1]-my)*k+30]);return svg(X*k+80,Y*k+60,poly(t)+ang(t[0],t[1],t[3],a+'°',22)+ang(t[1],t[2],t[0],b+'°',22)+ang(t[2],t[3],t[1],d+'°',22)+ang(t[3],t[0],t[2],'?',22))})
 R('^'+N+'°는 어떤 각',t=>{const a=t*PI/180,O=[t>90?150:50,150],P=[O[0]+150,150],T=[O[0]+150*Math.cos(a),150-150*Math.sin(a)];return svg(330,190,seg([P,O,T])+ang(O,P,T,t+'°',34,28)+dot(...O))})
 R('합동인 삼각형의 두 각이 '+N+'°, '+N,(a,b)=>triA(a,b,a+'°',b+'°'))
 R('정([삼사오육칠팔구십])각형의 모든 변의 합',(n)=>{const k=q.match(/한 변이 ([\d.]+)/);return regular(KO[n],k?k[1]+c:'')});R('정([삼사오육칠팔구십])각형의 대칭축',n=>regular(KO[n],''));R('^([삼사오육칠팔구십])각형(?:의 변|의 꼭짓점|의 모든|에 그을)',n=>regular(KO[n],''))
 R('성냥개비로 삼각형',()=>{const h=78;let s='';for(let i=0;i<3;i++){const x=20+i*45,up=i%2===0;const t=up?[[x,h+18],[x+90,h+18],[x+45,18]]:[[x,18],[x+90,18],[x+45,h+18]];s+='<path d="M'+pt(t)+'Z" fill="none" stroke="'+HOT+'" stroke-width="6" stroke-linejoin="round"/>'}return svg(240,120,s+tx(218,64,'…',{s:30}))})
 R('정사각형 모양 탁자를 한 줄',()=>svg(300,130,[0,1,2].map(i=>poly([[50+i*62,40],[112+i*62,40],[112+i*62,92],[50+i*62,92]],'style="fill:#f3dcc0;stroke:#8a5a2b"')+cir(81+i*62,20,11)+cir(81+i*62,112,11)).join('')+cir(30,66,11)+cir(256,66,11)))
 R('띠그래프에서 A는 '+N+'%, B는 '+N,(a,b)=>strip([['A',a],['B',b],['C',100-a-b]],true));R('원그래프에서 '+N+'%를',p=>pie(p))
 R('맞꼭지각 가운데 하나가 '+N,t=>{const a=t*PI/180/2,O=[150,95],k=Math.min(1,80/(130*Math.sin(a)));const p=(s)=>[O[0]+130*k*Math.cos(s),O[1]+130*k*Math.sin(s)];return svg(300,190,seg([p(a),p(a+PI)])+seg([p(-a),p(PI-a)])+ang(O,p(-a),p(a),t+'°',30,26)+ang(O,p(PI-a),p(PI+a),'?',30,22))})
 const two=(t,kind)=>{const a=t*PI/180,U=[170+60/Math.tan(a),50],L=[170-60/Math.tan(a),170],e=(p,k)=>[p[0]+k*Math.cos(a),p[1]-k*Math.sin(a)];return svg(340,216,seg([[24,50],[316,50]])+seg([[24,170],[316,170]])+seg([e(L,-36/Math.sin(a)),e(U,36/Math.sin(a))],'style="stroke:'+INK+'"')+(kind==='엇각'?ang(L,[316,170],U,t+'°',26,24)+ang(U,[24,50],L,'?',26,22):ang(L,[316,170],U,t+'°',26,24)+ang(U,[316,50],L,'?',26,22)))}
 R('평행할 때 한 엇각이 '+N,t=>two(t,'엇각'));R('동측내각 가운데 하나가 '+N,t=>two(t,''))
 R('외심을 O라 할 때 ∠A = '+N+'°',t=>{const C=[130,118],R0=96,h=t*PI/180,B=[C[0]-R0*Math.sin(h),C[1]+R0*Math.cos(h)],D=[C[0]+R0*Math.sin(h),B[1]],A=[C[0]-14,C[1]-Math.sqrt(R0*R0-196)];return svg(260,236,'<circle cx="130" cy="118" r="96" fill="none" stroke="'+SOFT+'" stroke-width="3"/>'+poly([A,B,D])+dash([C,B])+dash([C,D])+dot(...C)+ang(A,B,D,t+'°',22,24)+ang(C,D,B,'?',20,20)+tx(A[0],A[1]-8,'A')+tx(B[0]-14,B[1]+14,'B')+tx(D[0]+14,D[1]+14,'C')+tx(C[0]+14,C[1]-8,'O',{s:18}))})
 R('원주각이 '+N+'°일 때 중심각',t=>{const C=[130,122],R0=100,h=t*PI/180,B=[C[0]-R0*Math.sin(h),C[1]+R0*Math.cos(h)],D=[C[0]+R0*Math.sin(h),B[1]],P=[C[0],C[1]-R0];return svg(260,244,cir(...C,R0,'style="fill:#fff"')+seg([B,P,D])+dash([B,C,D])+dot(...C)+ang(P,B,D,t+'°',26,26)+ang(C,D,B,'?',22,22))})
 R('원에 내접하는 사각형 ABCD에서 ∠A = '+N+'°',t=>{const C=[130,122],R0=100,s=t*PI/180,P=a=>[C[0]+R0*Math.cos(a),C[1]-R0*Math.sin(a)],B=P(PI/2+.4+s+.2),D=P(PI/2+.4-(s-.2)),A=P(PI/2+.4),E=P(-PI/2+.5);return svg(270,246,cir(...C,R0,'style="fill:#fff"')+poly([A,B,E,D])+ang(A,B,D,t+'°',24,24)+ang(E,D,B,'?',24,22)+tx(A[0]-4,A[1]-8,'A')+tx(B[0]-14,B[1]+6,'B')+tx(E[0]+8,E[1]+22,'C')+tx(D[0]+14,D[1]+6,'D'))})
 R('닮음비가 '+N+' : '+N+'인 두 삼각형에서 작은 삼각형의 한 변이 '+N,(a,b,s)=>{const k=170/b,A=a*k*.9,B=b*k*.9,y=150,T=(x,w)=>[[x,y],[x+w,y],[x+w*.35,y-w*.8]];return svg(A+B+90,190,poly(T(20,A))+poly(T(50+A,B))+tx(20+A/2,y+30,s+c,{s:18})+tx(50+A+B/2,y+30,'?',Q))})
 R('두 변의 중점을 이은 선분의 길이가 '+N,a=>svg(290,200,poly([[30,160],[250,160],[110,20]])+seg([[70,90],[180,90]],'style="stroke:'+HOT+'"')+dot(70,90)+dot(180,90)+tx(125,82,a+c,{s:18})+tx(140,191,'?',Q)))
 R('꼭짓점 A에서 G까지의 거리가 '+N,a=>svg(290,200,poly([[30,170],[250,170],[120,22]])+dash([[120,22],[140,170]])+dash([[30,170],[185,96]],SOFT)+dot(133,121)+tx(120,16,'A',{s:18})+tx(150,118,'G',{a:'start',s:18})+tx(118,86,a+c,{a:'end',s:18})))
 R('직각을 낀 두 변이 '+N+' cm, '+N,(a,b)=>rt(b,a,b+c,a+c,'?'));R('빗변이 '+N+' cm, 다른 한 변이 '+N,(h,a)=>rt(Math.sqrt(h*h-a*a),a,'?',a+c,h+c))
 R('빗변이 '+N+', ∠A의 대변이 '+N,(h,a)=>rt(Math.sqrt(h*h-a*a),a,'',a,h,'A'))
 R('두 변의 길이가 '+N+' cm, '+N+' cm이고 끼인각이 '+N,(a,b,t)=>sas(a,b,t,a+c,b+c));R('두 변이 '+N+', '+N+'이고 끼인각이 '+N,(a,b,t)=>sas(a,b,t,a,b,'?'))
 R('나무에서 '+N+' m 떨어진 곳에서 나무 꼭대기를 올려본각이 '+N+'°이다. 눈높이가 '+N,(d,t,e)=>{const w=190,h=Math.min(170,w*Math.tan(t*PI/180)),E=[34,h+26],G=h+58;return svg(300,G+36,seg([[14,G],[280,G]],'style="stroke:'+INK+'"')+'<path d="M218 '+G+'V'+n1(h*.5+26)+'h12V'+G+'Z" fill="#8a5a2b"/><ellipse cx="224" cy="'+n1(26+h*.3)+'" rx="34" ry="'+n1(h*.32+4)+'" fill="#7fbf6a"/>'+dash([E,[224,E[1]]],SOFT)+dash([E,[224,26]])+ang(E,[224,E[1]],[224,26],t+'°',36,24)+seg([[34,G],E],'style="stroke:'+INK+'"')+dot(...E,6)+tx(12,E[1]-12,e+' m',{s:15,a:'start'})+tx(129,G+26,d+' m',{s:18}))})
 const P='\\((-?[\\d.]+), (-?[\\d.]+)\\)'
 R('세 점 '+P+', '+P+', '+P,(a,b,d,e,f,g)=>plane(...span([a,d,f]),...span([b,e,g]),(X,Y)=>poly([[X(a),Y(b)],[X(d),Y(e)],[X(f),Y(g)]])+[[a,b],[d,e],[f,g]].map(p=>dot(X(p[0]),Y(p[1]),6,HOT)).join('')))
 R('두 점 '+P+', '+P+'(?: 사이|을)',(a,b,d,e)=>plane(...span([a,d]),...span([b,e]),(X,Y)=>seg([[X(a),Y(b)],[X(d),Y(e)]],'style="stroke:'+HOT+'"')+[[a,b],[d,e]].map(p=>dot(X(p[0]),Y(p[1]),6,HOT)+tx(X(p[0])+(p[0]>=Math.max(a,d)?10:-10),Y(p[1])-12,'('+p.join(', ').replace(/-/g,'−')+')',{s:15,a:p[0]>=Math.max(a,d)?'middle':'middle'})).join('')))
 R('수직선 위의 두 점 A\\('+N+'\\), B\\('+N+'\\)',(a,b)=>{const lo=Math.min(a,b)-1,hi=Math.max(a,b)+1,k=300/(hi-lo),X=v=>20+(v-lo)*k;let s='<path d="M8 60H332" stroke="'+INK+'" stroke-width="3"/>';for(let v=lo;v<=hi;v++)s+='<path d="M'+n1(X(v))+' 52V68" stroke="'+INK+'" stroke-width="2.5"/>'+(k>20||v%2===0||v===a||v===b?tx(X(v),92,String(v).replace('-','−'),{s:15,w:600}):'');return svg(340,104,s+dot(X(a),60,8,HOT)+dot(X(b),60,8,HOT)+tx(X(a),38,'A')+tx(X(b),38,'B'))})
 return m?.s||''
}
const sector=(t,tr,ta,tl)=>{const O=[130,130],R0=110,a=t*PI/180,s=-PI/2-Math.min(a,PI)/2,A=[O[0]+R0*Math.cos(s),O[1]+R0*Math.sin(s)],B=[O[0]+R0*Math.cos(s+a),O[1]+R0*Math.sin(s+a)],mid=s+a/2;return svg(300,t>180?256:160,'<path d="M'+pt([O,A])+'A'+R0+' '+R0+' 0 '+(t>180?1:0)+' 1 '+B.map(n1).join(' ')+'Z" fill="'+FILL+'" stroke="'+PRI+'" stroke-width="4" stroke-linejoin="round"/>'+(ta?ang(O,A,B,t<180?ta:'',24,20)+(t>=180?tx(O[0],O[1]+34,ta,{s:18,c:HOT}):''):'')+dot(...O)+tx((O[0]+B[0])/2+16,(O[1]+B[1])/2+16,tr,{s:18,a:'start'})+tx(O[0]+(R0+4)*Math.cos(mid),O[1]+(R0+4)*Math.sin(mid)+(t>180?-6:-4)+6,tl,tl==='?'?Q:{s:18}))}
const rt=(w,h,tw,th,tz,A)=>{const [W,H]=ratio(w,h,220,150),x=34,y=22,a=[x,y+H],b=[x+W,y+H],c=[x+W,y];return svg(W+110,H+62,poly([a,b,c])+sq(b,a,c,14)+(tw!==''?tx(x+W/2,y+H+31,tw,tw==='?'?Q:{}):'')+tx(x+W+12,y+H/2+7,th,{...(th==='?'?Q:{}),a:'start'})+tx(x+W/2-14,y+H/2-8,tz,{...(tz==='?'?Q:{}),a:'end'})+(A?tx(x-14,y+H+8,A):''))}
const sas=(a,b,t,ta,tb,tc)=>{const k=Math.min(230/Math.max(a,b*Math.max(.2,Math.cos(t*PI/180))),160/(b*Math.sin(t*PI/180))),s=t*PI/180,x=30+Math.max(0,-b*k*Math.cos(s)),y=b*k*Math.sin(s)+24,A=[x,y],B=[x+a*k,y],C=[x+b*k*Math.cos(s),y-b*k*Math.sin(s)];return svg(Math.max(B[0],C[0])+50,y+44,poly([A,B,C])+ang(A,B,C,t+'°',30,26)+tx((A[0]+B[0])/2,y+31,ta)+tx((A[0]+C[0])/2-12,(A[1]+C[1])/2-4,tb,{a:'end'})+(tc?tx((B[0]+C[0])/2+12,(B[1]+C[1])/2,tc,{...Q,a:'start'}):''))}
const COL=['#1d5fa8','#c2410c','#5b7f2b','#7a3f8f']
const strip=(l,hide)=>{let x=15,s='';l.forEach(([n,v],i)=>{const w=v*3.1;s+='<rect x="'+n1(x)+'" y="24" width="'+n1(w-2)+'" height="54" rx="4" fill="'+COL[i]+'"/><text x="'+n1(x+w/2)+'" y="58" font-size="19" font-weight="800" text-anchor="middle" fill="#fff">'+n+'</text>'+tx(x+w/2,103,hide&&i===l.length-1?'?':v+'%',hide&&i===l.length-1?Q:{s:18});x+=w});return svg(340,116,s,'띠그래프')}
const pie=p=>{const a=p/100*2*PI,O=[125,122],R0=104,B=[O[0]+R0*Math.sin(a),O[1]-R0*Math.cos(a)];return svg(250,244,cir(...O,R0,'style="fill:#eef3f9"')+'<path d="M'+O.join(' ')+'V'+(O[1]-R0)+'A'+R0+' '+R0+' 0 '+(p>50?1:0)+' 1 '+B.map(n1).join(' ')+'Z" fill="'+PRI+'" stroke="#fff" stroke-width="3"/>'+tx(O[0]+R0*.58*Math.sin(a/2),O[1]-R0*.58*Math.cos(a/2)+7,p+'%',{s:22})+dot(...O),'원그래프')}
return {bars,line,clock,box,auto,rect,plane,curve}
})()
