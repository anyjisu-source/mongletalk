/* 수업 장면 그림, 이름표, 실제 사진
   그림 파일은 scene61/ 에 있다. 번호 = 회화 과, k = 국어, e = 영어, s = 과학, h = 사회 (뒤는 묶음 번호.단원)
   앞 글자: y 동화 그림(유아, 초등 1~3), d 만화 그림(초등 4~6부터), f 실제 사진(과학), a 나이별 배너, s 구조 설명 그림. 만드는 법은 tools/work/pic
   사진은 위키미디어 공용에 있는 자유 이용 사진을 주소로 불러오고, 만든 사람과 이용 조건을 사진 아래에 적는다 */
window.pic61=(()=>{
const D=window.PIC61||{have:'',tag:{}},have=new Set(D.have.split(' '))
/* 회화 장면과 상황이 같은 영어 단원은 그 그림을 함께 쓴다 */
const same={'e102.0':'t135','e102.1':'t130','e103.0':'t50','e103.1':'t36','e104.0':'k2.0','e104.1':'t7','e105.0':'t8','e105.1':'t126','e106.0':'t98','e106.1':'t129','e107.0':'t19','e107.1':'t51','e108.0':'t146','e108.1':'t134','e109.0':'t37','e109.1':'t40','e110.0':'t64','e111.0':'t144','e112.0':'t104','e112.1':'t20','e113.0':'t109','e113.1':'k11.2','e115.0':'t69','e116.1':'t149','e117.0':'t32','e117.1':'t17','e118.1':'t159','e121.1':'t151','e122.0':'t21','e100.2':'t49','e100.3':'t52','e101.2':'t132','e101.3':'t127','e102.2':'t56','e102.3':'t93','e103.2':'t58','e103.3':'t138','e104.2':'t78','e104.3':'t96','e105.2':'t137','e105.3':'t66','e106.2':'t4','e106.3':'t42','e107.2':'t41','e107.3':'t60','e108.2':'t6','e108.3':'t101','e109.2':'t45','e109.3':'t133','e110.2':'t44','e110.3':'t121','e111.2':'t94','e111.3':'t10','e112.2':'t65','e112.3':'t72','e113.2':'t145','e113.3':'t130','e114.2':'t23','e114.3':'t148','e115.2':'t152','e115.3':'t153','e116.2':'t80','e116.3':'t79','e117.2':'k16.1','e117.3':'t13','e118.2':'t83','e118.3':'k23.0','e119.2':'t31','e119.3':'t89','e120.2':'t84','e120.3':'t155','e121.2':'h514.1','e121.3':'t74','e122.2':'t87','e122.3':'h512.0','e123.2':'t111','e123.3':'h509.1','k12.3':'t16','k12.4':'t43','k13.3':'t15','k13.4':'t12','k14.3':'t108','k14.4':'k22.0','k15.3':'k16.2','k15.4':'h517.1','k16.3':'t110','k16.4':'t22','k17.3':'k19.0','k17.4':'h517.2','k18.3':'t66','k18.4':'k16.0','k19.3':'k18.2','k19.4':'h515.2','k20.3':'t85','k20.4':'t112','k21.3':'h510.0','k21.4':'k20.1','k22.3':'k21.1','k22.4':'k17.1','k23.3':'k17.0','k23.4':'k15.2'}
/* 유아와 초등 1~3학년은 동물 친구 동화 그림(y로 시작)을 쓴다. 화면을 그리기 전에 kid(true/false) 로 정한다 */
const story=new Set((D.story||'').split(' '));let kidOn=false
/* 과학 단원은 실제 모습 사진(f로 시작)을 앞세우고, 만든 그림은 구조를 설명할 때만 쓴다 */
const photo=D.photo||{},plan=new Set((D.plan||'').split(' '))
const toon=new Set((D.toon||'').split(' '))
const name=k=>{if(photo[k])return photo[k];const n=have.has(k)?k:same[k]||'',q=String(n||k).replace(/^t/,'');return kidOn&&story.has('y'+q)?'y'+q:toon.has('d'+q)?'d'+q:story.has('y'+q)?'y'+q:have.has(n)||story.has(n)?n:''}
/* 과학 구조 그림(s302.0)은 만화 그림 파일(t302.0.webp)을 쓴다 */
const src=k=>'./scene61/'+name(k).replace(/^s/,'t')+'.webp'
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
/* 이름표가 그림 밖으로 나가지 않게 글자 수만큼 안쪽에 둔다 */
const labels=k=>(D.tag[name(k)]||[]).map(([t,x,y])=>{const h=([...t].reduce((a,c)=>a+(/[ .·()]/.test(c)?.45:1),0)*3.5+4)/2;return '<b style="left:'+Math.min(99-h,Math.max(1+h,x)).toFixed(1)+'%;top:'+Math.min(94,Math.max(6,y))+'%">'+esc(t)+'</b>'}).join('')
const scene=(k,alt='',cls='')=>name(k)?'<figure class="scn61 '+cls+'" data-z61="'+name(k)+'"><img src="'+src(k)+'" width="960" height="480" alt="'+esc(alt)+'" decoding="async">'+labels(k)+'</figure>':''
/* 글을 읽는 화면: 같은 장면을 문단마다 다른 자리로 가까이 보여 준다 */
const spots=['8%','92%','50%','28%','72%']
const diagram=k=>plan.has(k)&&have.has(k)&&photo[k]?'<figure class="scn61 plan61" data-z61="'+k+'"><img src="./scene61/t'+k.slice(1)+'.webp" width="960" height="480" alt="" decoding="async">'+(D.tag[k]||[]).map(([t,x,y])=>'<b style="left:'+x+'%;top:'+y+'%">'+esc(t)+'</b>').join('')+'</figure>':''
const crop=(k,i=0,cls='')=>name(k)?'<div class="crp61 '+cls+'" aria-hidden="true" style="background-image:url('+src(k)+');background-position:'+spots[i%5]+' 22%"></div>':''
const thumb=k=>name(k)?'<img class="th61" src="'+src(k)+'" alt="" loading="lazy" decoding="async" width="192" height="96">':''
/* ---------- 실제 사진 ---------- */
const P={
earth:['The Blue Marble (remastered).jpg','아폴로 17호에서 찍은 지구 (1972년)'],moon:['FullMoon2010.jpg','망원경으로 찍은 보름달'],
sun:["The Sun by the Atmospheric Imaging Assembly of NASA's Solar Dynamics Observatory - 20100819.jpg",'관측 위성이 찍은 태양'],saturn:['Saturn during Equinox.jpg','카시니호가 찍은 토성'],jupiter:['Portrait of Jupiter from Cassini.jpg','카시니호가 찍은 목성'],
nebula:['EmissionNebula NGC6357.jpg','별이 태어나는 성운 NGC 6357'],galaxy:['Galaxies Gone Wild!.jpg','서로 부딪치며 모양이 바뀌는 은하들'],
volcano:['Sarychev Volcano edit.jpg','우주에서 본 사리체프 화산의 분화'],aso:['Eruption of Mount Aso ISS045.jpg','우주에서 본 아소산의 분화'],
column:['Jungmun Daepo Columnar Joints.jpg','용암이 식어 생긴 제주 중문 대포 주상절리'],ilchul:['Seongsan Ilchulbong from the air.jpg','하늘에서 본 제주 성산 일출봉'],
trilobite:['Trilobite fossil.JPG','바다에 살던 삼엽충 화석'],ammonite:['Ammonite e trilobite.jpg','암모나이트와 삼엽충 화석'],
onion:['Onion epidermis (microscopic image) 007533276M.jpg','현미경으로 본 양파 표피 세포'],mitosis:['Onion root mitosis.jpg','양파 뿌리 끝에서 나뉘고 있는 세포'],
typhoon:['Typhoon Soudelor Seen from the ISS (19839740193).jpg','우주 정거장에서 본 태풍 사우델로르'],glacier:['Upsala Glacier, Argentina.jpg','우주에서 본 아르헨티나 웁살라 빙하'],
dolmen:['Example of a northern-style dolmen at Ganghwa Island.jpg','강화도의 탁자식 고인돌'],comb:['빗살무늬토기.jpg','서울 암사동에서 나온 빗살무늬 토기'],
crown:['Gold Crown of Silla Kingdom 01a.jpg','신라 금관 (국립중앙박물관)'],star:['Cheomseongdae Observatory under blue sky in Gyeongju South Korea.jpg','7세기에 세운 경주 첨성대'],
dabo:['Bulguksa Dabotap (South Korea) 001.jpg','경주 불국사 다보탑'],seok:['Front view of Buddha at Seokguram.jpg','경주 석굴암 본존불'],
celadon:['Korea - Seoul - National Museum - Incense Burner 0252-06a.jpg','12세기 고려청자 향로'],haein:['Amlou2518 해인사 장경판전.jpg','팔만대장경을 보관하는 해인사 장경판전'],
hunmin:['Hunminjeongeumhaerye.jpg','한글의 원리를 풀이한 훈민정음 해례본 (복제본)'],palace:['Front view of the Imperial Throne Hall Geunjeongjeon at Gyeongbokgung Palace with blue sky in Seoul.jpg','경복궁 근정전'],
hwaseong:['Hwaseong Fortress, Suwon, Gyeonggi-do, Republic of Korea.jpg','정조 때 쌓은 수원 화성'],ssireum:['Danwon Ssireum.jpg','김홍도가 그린 「씨름」'],seodang:['Danwon Seodang.jpg','김홍도가 그린 「서당」'],nongali:['Danwon Nongali.jpg','김홍도가 그린 「논갈이」'],
dokdo:['Dokdo in 2018.jpg','독도'],giza:['Giza Pyramid of Cheops.JPG','이집트 기자의 쿠푸왕 피라미드']}
const U={'s303.0':'earth','s305.1':'earth moon','s306.2':'volcano column','s307.0':'moon saturn','s307.3':'glacier','s308.0':'ammonite trilobite','s309.1':'typhoon','s310.3':'earth moon','s312.0':'onion','s313.2':'saturn jupiter','s314.2':'volcano column','s316.1':'typhoon glacier','s317.1':'mitosis','s317.3':'galaxy nebula','s318.2':'volcano earth','s319.0':'trilobite ammonite','s321.1':'aso volcano','s321.2':'glacier','s323.1':'sun nebula',
'h506.1':'hwaseong star','h508.0':'dokdo ilchul','h508.1':'ilchul column','h509.0':'dolmen crown','h509.1':'celadon haein','h509.2':'hunmin palace','h510.0':'ssireum seodang','h514.0':'giza','h516.0':'dolmen comb','h516.1':'dabo seok','h516.2':'palace hunmin','h518.0':'nongali hwaseong'}
const photos=k=>U[k]?'<div class="phs61">'+U[k].split(' ').map(x=>'<photo-61 data-p="'+x+'"></photo-61>').join('')+'</div>':''
const box='mongle.photo.v1';let memo;const read=()=>{if(!memo)try{memo=JSON.parse(localStorage.getItem(box)||'{}')}catch{memo={}}return memo}
const text=h=>new DOMParser().parseFromString(String(h||''),'text/html').body.textContent.replace(/\s+/g,' ').trim()
const wait={};let timer=0
/* 여러 사진 정보를 한 번에 묻는다 */
function ask(t){return read()[t]?Promise.resolve(read()[t]):wait[t]?.p||(wait[t]={},wait[t].p=new Promise((ok,no)=>{wait[t].ok=ok;wait[t].no=no;clearTimeout(timer);timer=setTimeout(flush,30)}))}
async function flush(){
 const l=Object.keys(wait).filter(t=>!wait[t].sent);l.forEach(t=>wait[t].sent=1)
 try{
  const r=await fetch('https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',formatversion:'2',origin:'*',prop:'imageinfo',iiprop:'url|extmetadata',iiextmetadatafilter:'Artist|LicenseShortName',iiurlwidth:'960',titles:l.map(t=>'File:'+t).join('|')})),j=await r.json()
  for(const t of l){const g=j.query.pages.find(p=>p.title.replace(/^[^:]+:/,'').replaceAll('_',' ')===t),i=g?.imageinfo?.[0]
   if(i){const m=i.extmetadata||{};read()[t]={u:i.thumburl||i.url,w:i.thumbwidth,h:i.thumbheight,by:text(m.Artist?.value).slice(0,60)||'작가 정보는 원본 쪽 참고',li:text(m.LicenseShortName?.value)||'이용 조건은 원본 쪽 참고',at:i.descriptionurl};wait[t].ok(read()[t])}else wait[t].no()}
  try{localStorage.setItem(box,JSON.stringify(memo))}catch{}
 }catch{l.forEach(t=>wait[t]?.no())}
 l.forEach(t=>delete wait[t])
}
if(window.customElements&&!customElements.get('photo-61'))customElements.define('photo-61',class extends HTMLElement{
 connectedCallback(){
  const x=P[this.dataset.p];if(!x||this.dataset.on)return;this.dataset.on='1'
  this.innerHTML='<figure class="ph61"><span></span><figcaption>'+esc(x[1])+'</figcaption></figure>'
  ask(x[0]).then(i=>{const m=new Image();m.alt=x[1];m.onload=()=>{const s=this.querySelector('span');s?.replaceChildren(m);this.firstChild.dataset.z61='photo'};m.onerror=()=>this.remove();m.src=i.u
   this.querySelector('figcaption').innerHTML=esc(x[1])+'<small>사진 · '+esc(i.by)+' · '+esc(i.li)+' · <a href="'+esc(i.at)+'" target="_blank" rel="noopener">원본</a></small>'}).catch(()=>this.remove())
 }})
/* ---------- 그림을 누르면 크게 ---------- */
document.addEventListener('click',e=>{
 if(e.target.closest('a'))return
 const f=e.target.closest('[data-z61]'),v=document.getElementById('zoom61')
 if(v&&e.target.closest('#zoom61'))return v.close()
 if(!f)return
 const d=document.createElement('dialog');d.id='zoom61';d.setAttribute('aria-label','크게 보기');const c=f.cloneNode(true);c.removeAttribute('data-z61');d.append(c);d.insertAdjacentHTML('beforeend','<button type="button">닫기</button>');document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal()
})
document.head.insertAdjacentHTML('beforeend',`<style>
.scn61{position:relative;margin:0;width:100%;aspect-ratio:2/1;border-radius:16px;overflow:hidden;container-type:inline-size;background:#dfeaf0;cursor:zoom-in}
.scn61 img{display:block;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;margin:0!important}
#sheet .scn61>b,#zoom61 .scn61>b,.scn61>b{position:absolute;transform:translate(-50%,-50%);margin:0;padding:.12em .5em;border-radius:.45em;background:#fff;color:#14213a;font:700 clamp(12px,3.3cqw,25px)/1.4 Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;white-space:nowrap;box-shadow:0 1px 5px #0f1a3340}
.crp61{width:100%;aspect-ratio:2.5/1;border-radius:14px;background-size:150%;background-repeat:no-repeat;background-color:#dfeaf0}
.th61{display:block;width:112px;height:56px;object-fit:cover;border-radius:10px;background:#dfeaf0;flex:none}
.phs61{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:12px;width:100%;margin-top:12px}.phs61:not(:has(photo-61)){display:none}photo-61{display:block;min-width:0}
.ph61{margin:0;display:flex;flex-direction:column;height:100%;text-align:left}.ph61 span{display:block;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#e3e9ee}.ph61[data-z61]{cursor:zoom-in}
.ph61 img{width:100%!important;height:100%!important;object-fit:cover;object-position:50% 35%;display:block}
.ph61 figcaption{padding-top:6px;font-size:15px;line-height:1.45;font-weight:600;color:#1b2333;word-break:keep-all;text-wrap:balance}.ph61 small{display:block;font-size:13px;font-weight:400;color:#55606f;overflow-wrap:anywhere}.ph61 a{color:inherit}
#zoom61{border:0;padding:0;margin:auto;background:none;width:min(96vw,1200px);max-width:none;max-height:96dvh;overflow:auto;cursor:zoom-out}#zoom61::backdrop{background:#0b1220d9}
#zoom61 .scn61{cursor:zoom-out;border-radius:18px}#zoom61 .ph61 span{aspect-ratio:auto;background:none;text-align:center}#zoom61 .ph61 img{width:auto!important;height:auto!important;max-width:100%;max-height:78dvh;margin:auto;object-fit:contain;border-radius:14px}
#zoom61 .ph61 figcaption{color:#fff;text-align:center;font-size:18px;padding:12px}#zoom61 .ph61 small{color:#cdd6e4;font-size:13px}#zoom61 button{display:block;margin:14px auto 4px;min-height:48px;padding:8px 34px;border:0;border-radius:12px;background:#fff;color:#14213a;font:700 17px Pretendard,sans-serif;cursor:pointer}
/* 과목 배너 */
.hero61{display:block;object-fit:cover}
@media(min-width:621px){.hero61{position:absolute;right:0;top:0;width:54%;height:100%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 26%);mask-image:linear-gradient(90deg,transparent,#000 26%)}}
@media(max-width:620px){.hero61{width:100%;height:auto;aspect-ratio:2.2/1;border-radius:16px;margin:0 0 14px}}
/* 일반 단계 배너: 밤 사무실 사진 대신 일상 대화 장면 */
#app.skin5 :is(.hero24,.banner25,.title26) .scene24,#app.skin5 .art17:before{background:url(./scene61/a5.0.webp) 50% 58%/cover no-repeat!important;filter:none!important}
.limg61{display:block;width:100%;height:auto;aspect-ratio:2/1;object-fit:cover;border-radius:16px;margin:2px 0 14px}@media(max-width:759px){.limg61{aspect-ratio:2.5/1}}
#app .gallery29 .gimg61{display:block;width:100%;height:auto;aspect-ratio:2/1;object-fit:cover;border-radius:10px;margin-bottom:6px}#app .gallery29 button:has(.gimg61){display:block;padding:8px 8px 10px;height:auto}
#app .start25 .scn61{margin:14px 0}
/* 첫 페이지 두 문 */
.door59:has(.dimg61){padding:0;flex-direction:column;min-height:0}.dimg61{display:block;width:100%;height:auto;aspect-ratio:2.7/1;object-fit:cover;object-position:50% 62%}.door59:has(.dimg61)>div{flex:1;box-sizing:border-box;padding:20px 28px 26px}
@media(max-width:759px){.door59:has(.dimg61)>div{padding:14px 18px 18px}.dimg61{aspect-ratio:3/1}}
/* 회화 과 목록 */
#app .route30 .tb61{position:relative;flex:none;display:block;line-height:0;margin-right:14px}#app .route30 .tb61 .th61{width:104px;height:56px}#app .route30 article .tb61 i{position:absolute;left:5px;top:5px;margin:0;width:26px;height:20px;border-radius:7px;font-size:13px;line-height:20px;background:#fff;color:#1b3a36;display:grid;place-items:center}#app .route30 article.now30 .tb61 i{background:#176b63;color:#fff}.focus30:has(.fimg61)>div{margin:0 auto 0 22px}
.focus30 .fimg61{width:200px;height:100px;object-fit:cover;border-radius:14px;flex:none}@media(max-width:759px){.focus30:has(.fimg61)>div{margin:0}#app .route30 .tb61{margin-right:12px}#app .route30 .tb61 .th61{width:80px;height:50px}.focus30 .fimg61{width:100%;height:auto;aspect-ratio:2.6/1}}
</style>`)
/* 목록과 배너에 쓰는 작은 그림 */
const pic=(k,cls)=>name(k)?'<img class="'+cls+'" src="'+src(k)+'" alt="" loading="lazy" decoding="async" width="960" height="480">':''
return {diagram,kid:v=>{kidOn=!!v},scene,crop,thumb,photos,pic,has:k=>!!name(k)}
})()
