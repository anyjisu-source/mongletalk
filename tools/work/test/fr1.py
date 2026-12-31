import re
p='app8.js';s=open(p).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
# 아이콘
R("target:'M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 9-9m-4 0v4h4'}","target:'M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 9-9m-4 0v4h4',\nflask:'M9 3h6M10 3v6l-5.5 9.5Q3.5 21 6 21h12q2.5 0 1.5-2.5L14 9V3M7.5 15h9',globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3Q7 7 7 12t5 9q5-4 5-9t-5-9',print:'M7 8V3h10v5M7 17H4v-7q0-2 2-2h12q2 0 2 2v7h-3M7 14h10v7H7z',calc:'M5 3h14v18H5zM8 7h8M8.5 12h.1M12 12h.1M15.5 12h.1M8.5 16.5h.1M12 16.5h.1M15.5 16.5h.1',game:'M7 8h10q4 0 4.5 6t-2.5 5q-1.500 0-3-3H8q-1.500 3-3 3-3 1-2.500-5T7 8M8 10.500v4M6 12.500h4M15.500 11.500h.1M17.500 13.500h.1'}")
# 만들기
R("const wpad67=window.pad67?.(","const fr71=window.frame71?.({btn,icon,esc,pic:(k,c)=>window.pic61?.pic(k,c)||''})\nconst wpad67=window.pad67?.(")
R(" if(a==='open67')return wpad67?.open()"," if(a==='open67')return wpad67?.open()\n if(a.endsWith('71')&&fr71)return fr71.act(a,v)")
# 첫 화면 안쪽만 따로
R("""function classroom24(g,s){
 kor46?.theme(g,s)""","""/* 학원 화면 위쪽: 지금 할 수업 (그림은 frame71 이 따로 놓는다) */
function heroIn71(g,s,live){
 if(live)return kor46.hero().replace(/<img[^>]*hero61[^>]*>/,'').replace(/<p>수업 \\d+ \\/ \\d+차시 완료<\\/p>/,'')
 const {t,now:c}=term27(g,s);if(!c)return '<small>'+subjects20[s]+'</small><h1>수업을 불러오고 있어요</h1><p>잠시 뒤에도 그대로이면 새로고침해 주세요.</p>'
 const d=deep23[c.k],n=d?progress23(c.k):Number(c.done[0]),title=d&&!c.ready?d.rows[n][0]:c.name
 return '<small>'+subjects20[s]+' '+(t+1)+'학기 · '+(c.j+1)+'단원</small><h1>'+esc(title)+'</h1><p>'+(d&&!c.ready?c.name+' · '+label23(d,n):c.ready?status27(c):c.L[n][0])+'</p>'+btn((c.score!=null?'다시 보기':c.ready?(d?'단원 평가':'수업 정리'):n?'이어서 배우기':'수업 시작')+icon('chev',18),c.score!=null?(d?'read23:'+s+'-0':'study22:'+c.k+'-0'):target27(c),'prime24')+btn(icon('sound',18)+' 미리 듣기','hear27','hear27')+btn('■','stop25','mute27','낭독 멈춤')
}
function classroom24(g,s){
 kor46?.theme(g,s)""")
# 옛 요약 수업 목록을 함수로
i=s.index('<div class="path27">${list.map(c=>{');j=s.index("""}).join('')}</div>${(s||g>5)&&kor46?.has(g,s)&&list.length?'</details>':''}""")
inner=s[i:j]+"}).join('')}</div>"
s=s[:i]+"${path71(list,now)}"+s[j+len("}).join('')}</div>"):]
R("function catalog22(g,s){","const path71=(list,now)=>`"+inner+"`\nfunction catalog22(g,s){")
# 학원 화면
a=s.index("function school20(){");b=s.index("let work20=null")
s=s[:a]+r"""function school20(){
 if(!open57(reg20().g,reg20().s))reg20().s=0
 const r=reg20(),{g,s}=r,ids=ids20(g,s),miss=wrong20(g);kor46?.theme(g,s)
 const {list,p,t,now}=term27(g,s),live=!!(kor46?.has(g,s)&&kor46.on(g,s,t)),kids=!s&&g<6
 const week=day(-((new Date().getDay()+6)%7)),total=Object.entries(r.read22||{}).filter(([k,d])=>(k.endsWith("-1")||k.includes("-v"))&&d>=week&&d<=day()).length+Object.entries(r.days).reduce((n,[d,a])=>n+(d>=week&&d<=day()?a.length:0),0)
 const det=(name,x,cls='')=>x?'<details class="etc71 '+cls+'"><summary>'+name+'</summary>'+x+'</details>':''
 const old=ids.map((id,i)=>btn('<i>'+(r.miss[id]?'↻':r.done[id]?'✓':'0'+(i+1))+'</i><span>'+units20[id][0]+'<small>'+tag21(id)+(r.miss[id]?'오답 복습':r.done[id]?'완료 · 다시 보기':r.writing[id]?'이어서 쓰기':s===4?'생각 정리 · 글쓰기':'개념 · 확인 문제')+'</small></span>›','open20:'+id,'lesson20')).join('')+(s===4||!ids.length?'':btn((s===2?'숫자를 바꾼 ':'')+'단원 평가 4문제'+(r.best[ids[0]]!=null?' · 최고 '+r.best[ids[0]]+'/4':''),'exam20','pale20'))
 const more=(list.length&&examPanel?.panel(g,s,t,list)||'')+(live&&kids&&wb42?det('학기 학습지와 기초 연습',wb42.panel(g,t)+path71(list,now),'work71'):'')+(live&&!kids&&list.length?det('짧은 요약 수업과 단원 평가',path71(list,now)):'')+(s===2?det('이번 학기 집중 수업 모아 보기',dashboard37(list,g,t)):'')+det('이전 연습과 기록',old)
  +det('수업 범위와 참고 자료','<p>'+(live?kor46.basis():scope21(g,s)+' · 선별한 주제로 구성한 학기별 수업이에요.')+'</p>'+(s===3&&g<6?'<p>'+(g<2?'생활 속 과학 탐구 · 통합교과 연계':'지학사 단원 순서 참고')+'</p>':'')+(s===5?'':source21(g,s))+'<p>2022 개정 교육과정을 참고해 다시 구성한 수업이에요. 학교 교과서의 지문이나 문제를 옮긴 것이 아니며, 단원 순서는 학교마다 다를 수 있어요. 2026학년도 중3·고3은 이전 교육과정, 2027학년도부터 개정 과정이 적용돼요. 고등 선택과목은 학교와 이수 계획에 따라 달라요.</p><a href="https://ncic.re.kr/" target="_blank" rel="noopener">국가교육과정정보센터 ↗</a>')
 return fr71.school({g,s,t,list,now,style:theme20(s),has:i=>open57(g,i),rows:live?kor46.rows():null,hero:heroIn71(g,s,live),terms:[0,1].map(i=>{if(live)return kor46.term(g,s,i);const u=p.filter(c=>c.t===i);return [u.filter(c=>c.ready).length,u.length]}),
  deep:c=>deep23[c.k]?menu23(c):'',status:c=>status27(c),focus:c=>{if(!window.math37)return null;const id=point37(c),x=record36(id);return lesson36(id,0)?{act:'tutor36:'+id,solved:x.solved,half:x.k>0}:null},
  studio:c=>{if(!pen40?.link(c))return null;const x=r.studio40?.[c.id];return {act:'studio40:'+c.id,state:x?.finished&&r.done[c.id]?'done':x?'half':''}},bank:{has:k=>!!bank54?.has(k),stars:k=>bank54.stars(k)},
  voca:live&&s===1&&g<9?btn(icon('book',22)+'<span><b>초등 영어 낱말장 800</b><small>하루 10개, 듣고 쓰고 고르기</small></span>','open62:en','t71 voca71'):'',miss:live?kor46.missed().length:0,store:s===4?pen69w?.card(g)||'':'',more,
  week:week27(total,r,g,miss),aside:notebook27(g,miss)+deck21()+bookmarks28(g)})
}
"""+s[b:]
open(p,'w').write(s)
p='bank54.js';s=open(p).read()
R("return {weak,paper,act,","return {stars:k=>[0,1,2].map(l=>(db().best[k+'-'+l]??0)>=.8),weak,paper,act,")
open(p,'w').write(s)
p='frame71.js';s=open(p).read()
R("const pic=(u,cls)=>u.pic&&window.PIC61on?.(u.pic,cls)||u.tile||''","const pic=(u,cls)=>u.pic&&d.pic(u.pic,cls)||(u.tile?'<span class=\"'+cls+'\">'+u.tile+'</span>':'')")
R("IC=['book','talk','grid','flask','edit','globe']","IC=['book','talk','calc','flask','edit','globe']")
open(p,'w').write(s)
p='find63.js';s=open(p).read()
R("const d=document.querySelectorAll('#app .unit46')[x.j]||document.querySelectorAll('#app .path27 .unit27')[x.j];if(d){if(d.tagName==='DETAILS')d.open=true;","const d=document.querySelectorAll('#app .units71>.u71')[x.j]?.querySelector('.uh71');if(d){if(d.getAttribute('aria-expanded')!=='true')d.click();")
open(p,'w').write(s)
p='index.html';s=open(p).read()
s=re.sub(r'(<link rel="stylesheet" href="\./studio8\.css)',r'<link rel="stylesheet" href="./font71.css"><link rel="stylesheet" href="./font71b.css">\1',s,1)
s=re.sub(r'(<link rel="stylesheet" href="\./art51\.css[^>]*>)',r'\1<link rel="stylesheet" href="./frame71.css">',s,1)
s=re.sub(r'(<script src="\./pen69-data\.js)',r'<script src="./tile71.js"></script><script src="./frame71.js"></script>\1',s,1)
open(p,'w').write(s)
p='sw8.js';s=open(p).read()
R("/^(art51|img46|scene61)\\//","/^(art51|img46|scene61|font71)\\//")
open(p,'w').write(s)
