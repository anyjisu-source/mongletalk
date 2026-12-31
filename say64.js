/* 발음 점수 창 · 버튼 동작은 이름이 64로 끝난다. 채점은 azure60.assess 가 한다 */
window.say64=({btn,icon,esc,lang,stop,log})=>{
let box=null,Q={text:'',ko:'',st:'idle',r:null,why:'',use:null},turn=0
const WHY={silent:'소리가 들리지 않았어요. 마이크에 조금 더 가까이 대고 다시 말해 보세요.',mic:'마이크를 쓸 수 없어요. 브라우저 주소창 옆의 자물쇠에서 이 사이트의 마이크를 허용해 주세요.',key:'Azure 연결을 확인해 주세요. 설정 → 목소리에서 키와 지역 코드를 다시 넣어 주세요.',link:'Azure에 연결하지 못했어요. 인터넷이 되는지 보고, 되는데도 그대로면 설정 → 목소리에서 키와 지역 코드를 확인해 주세요.',busy:'이번 달 무료 사용량을 넘었거나 요청이 몰렸어요. 잠시 뒤에 다시 해 보세요.',net:'채점 서버에 연결하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.',kit:'채점 도구를 내려받지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.',off:'Azure 목소리를 연결하면 쓸 수 있어요.'}
const grade=s=>s>=80?'good64':s>=60?'fair64':'low64'
const word=(w,i)=>w.e==='Omission'?'<span class="low64 miss64">'+esc(w.w)+'<small>빠뜨림</small></span>':w.e==='Insertion'?'<span class="fair64">'+esc(w.w)+'<small>더 말함</small></span>':btn(esc(w.w)+'<small>'+w.s+'</small>','hear64:'+i,grade(w.s),w.w+' '+w.s+'점, 듣기')
function result(){
 const r=Q.r,low=r.words.filter(w=>w.e==='Mispronunciation'||w.e==='None'&&w.s<80).sort((a,b)=>a.s-b.s).slice(0,3),miss=r.words.filter(w=>w.e==='Omission')
 return '<div class="sum64"><b class="'+grade(r.total)+'">'+r.total+'<small>점</small></b><dl>'+[['정확함',r.exact],['자연스러움',r.smooth],['빠짐없이',r.full]].map(([n,v])=>'<div><dt>'+n+'</dt><dd><i style="width:'+v+'%" class="'+grade(v)+'"></i></dd><span>'+v+'</span></div>').join('')+'</dl></div>'
 +'<div class="words64" lang="'+lang()+'">'+r.words.map(word).join('')+'</div>'
 +'<p class="tip64">'+(miss.length?'‘'+esc(miss.map(w=>w.w).join(', '))+'’ 부분을 빠뜨렸어요. 문장을 끝까지 읽어 보세요.':low.length?'낱말을 누르면 소리가 나와요. ‘'+esc(low.map(w=>w.w).join(', '))+'’부터 듣고 따라 말해 보세요.':'또렷하게 잘 말했어요. 이제 보지 않고 말해 보세요.')+'</p>'
}
function draw(){
 if(!box){box=document.createElement('dialog');box.id='say64';box.setAttribute('aria-label','발음 점수');document.body.append(box);box.addEventListener('close',()=>{turn++;azure60.hush()});box.addEventListener('click',e=>{if(e.target===box)box.close()})}
 const busy=['load','listen','score'].includes(Q.st)
 box.innerHTML='<div class="in64"><header><h2>발음 점수</h2>'+btn(icon('close',22),'close64','x64','닫기')+'</header><p class="line64" lang="'+lang()+'">'+esc(Q.text)+'</p>'+(Q.ko?'<p class="ko64">'+esc(Q.ko)+'</p>':'')
 +(Q.r?result():'')+(Q.why?'<p class="bad64" role="alert">'+Q.why+'</p>':'')
 +'<p class="now64" aria-live="polite">'+({load:'준비하고 있어요.',listen:'듣고 있어요. 문장을 소리 내어 읽으세요.',score:'점수를 매기고 있어요.'}[Q.st]||'')+'</p>'
 +'<div class="do64">'+btn(icon('sound',19)+' 먼저 듣기','play64','')+btn(icon('mic',21)+(busy?' 듣는 중':Q.r?' 다시 말하기':' 말하기'),'talk64','go64'+(Q.st==='listen'?' on64':''))+(Q.use&&Q.r?.total>=60?btn('이 말로 넘어가기','use64',''):'')+'</div>'
 +'<small class="note64">말한 소리는 채점을 위해 Azure로 보내고, 이 사이트에는 저장하지 않아요. 점수는 참고용이에요.</small></div>'
 if(!box.open)box.showModal()
}
async function talk(){
 if(['load','listen','score'].includes(Q.st))return
 const id=++turn;stop();Q.st='load';Q.why='';Q.r=null;draw()
 try{const r=await azure60.assess(lang(),Q.text,s=>{if(id===turn){Q.st=s;draw()}});if(id!==turn)return;Q.r=r;Q.st='idle';log?.()}
 catch(e){if(id!==turn)return;Q.st='idle';Q.why=WHY[e.message]||WHY.net}
 draw()
}
function open(text,ko='',use=null){if(!azure60.ready())return azure60.open(lang());stop();Q={text,ko,st:'idle',r:null,why:'',use};draw()}
function act(a,v){
 if(a==='close64')return box?.close()
 if(a==='play64'){turn++;azure60.hush();Q.st='idle';draw();return azure60.read(lang(),[Q.text],{})}
 if(a==='talk64')return talk()
 if(a==='hear64')return azure60.read(lang(),[Q.r.words[+v].w],{})
 if(a==='use64'){const f=Q.use,r=Q.r;box.close();return f?.(r)}
}
document.head.insertAdjacentHTML('beforeend',`<style>
#say64{border:0;border-radius:24px;padding:0;width:min(620px,95vw);max-height:92dvh;overflow:auto;background:#fff;color:#16223a;box-shadow:0 24px 70px #0b26474d}#say64::backdrop{background:#0f1f33a6}
.in64{padding:18px 22px 22px;display:grid;gap:14px;font-family:Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}.in64 header{display:flex;justify-content:space-between;align-items:center;position:static;background:none;height:auto;padding:0;box-shadow:none;border:0}.in64 h2{margin:0;font-size:20px}.in64 p{margin:0}.in64 button{font:inherit;cursor:pointer;min-height:44px}.in64 .x64{width:44px;padding:0;border:0;background:none;display:grid;place-items:center;color:#33445a}
.in64 .line64{color:#16223a;font-weight:700!important;font-size:clamp(23px,4.6vw,32px);font-weight:700;line-height:1.45;text-align:center;word-break:keep-all;overflow-wrap:break-word}.ko64{text-align:center;font-size:17px;color:#43506a}
.sum64{display:grid;grid-template-columns:auto 1fr;gap:22px;align-items:center;background:#f3f7f9;border-radius:18px;padding:16px 20px}.sum64>b{font-size:54px;line-height:1;background:none!important}.sum64>b small{display:inline;font-size:20px;margin-left:3px}.sum64 dl{margin:0;display:grid;gap:7px}.sum64 dl>div{display:grid;grid-template-columns:84px 1fr 34px;gap:9px;align-items:center;font-size:15px}.sum64 dt{white-space:nowrap}.sum64 dd{margin:0;height:11px;border-radius:9px;background:#dde5ea;overflow:hidden}.sum64 dd i{display:block;height:100%;border-radius:9px}.sum64 span{text-align:right;font-weight:600}
.sum64 .good64{color:#1c6b46}.sum64 .fair64{color:#8a5a00}.sum64 .low64{color:#b23b2e}.sum64 i.good64{background:#2f8757}.sum64 i.fair64{background:#d8941f}.sum64 i.low64{background:#cf5546}
.words64{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.words64>*{border:0;border-radius:13px;padding:7px 14px;font-size:19px;font-weight:600;display:inline-grid;justify-items:center;line-height:1.25;box-shadow:none}.words64 small{font-size:13px;font-weight:500}.words64 .good64{background:#dff3e6;color:#175437}.words64 .fair64{background:#fdf0d2;color:#6b4700}.words64 .low64{background:#fde4e0;color:#8f2a1f}.miss64{opacity:.85;border:1.5px dashed #b23b2e!important}.words64 small{display:inline-block}
.tip64,.bad64{font-size:16.5px;line-height:1.6;color:#2b3a50;word-break:keep-all}.bad64{background:#fdecea;color:#8f2a1f;border-radius:12px;padding:11px 14px}.now64{min-height:24px;text-align:center;font-size:17px;font-weight:600;color:#176b63}.now64:empty{display:none}
.do64{display:flex;flex-wrap:wrap;gap:9px;justify-content:center}.do64 button{white-space:nowrap;border:0;border-radius:15px;min-height:54px!important;padding:9px 22px;font-size:17px;font-weight:600;background:#eaf0f3;color:#1d3a4a;display:inline-flex;align-items:center;gap:8px;box-shadow:none}.do64 .go64{background:var(--a24,#176b63);color:#fff}.do64 .on64{background:#b23b2e;animation:beat64 1.3s infinite}@keyframes beat64{50%{box-shadow:0 0 0 9px #b23b2e33}}@media(prefers-reduced-motion:reduce){.do64 .on64{animation:none}}
.note64{color:#4b586b;font-size:14px;line-height:1.5;text-align:center;word-break:keep-all}
@media(max-width:480px){.in64{padding:14px 14px 18px}.sum64{grid-template-columns:1fr;gap:12px;justify-items:center}.sum64 dl{width:100%}.do64>*{flex:1 1 42%;justify-content:center;padding:9px 6px!important;gap:5px!important;font-size:16px!important}}
</style>`)
return {open,act}
}
