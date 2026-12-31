# 초등 과학 보충 단원(sci57-i.js)의 개념 도표. 글자는 그림에 넣지 않고 pic61-data.js 의 tag 로 얹는다. python3 dia90.py 보기 | 저장
import sys,re,math
from playwright.sync_api import sync_playwright
from PIL import Image
R='/home/claude/mongletalk/'
ST='stroke="#161616" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"'
def el(t,fill='none',**k):return '<%s fill="%s" %s %s/>'%(t,fill,ST,' '.join('%s="%s"'%(a.replace('_','-'),v) for a,v in k.items()))
C=lambda x,y,r,f:el('circle',f,cx=x,cy=y,r=r)
E=lambda x,y,a,b,f:el('ellipse',f,cx=x,cy=y,rx=a,ry=b)
B=lambda x,y,w,h,f,r=10:el('rect',f,x=x,y=y,width=w,height=h,rx=r)
P=lambda d,f='none':el('path',f,d=d)
def L(x1,y1,x2,y2,c,w):return f'<path d="M{x1} {y1}L{x2} {y2}" stroke="#161616" stroke-width="{w+8}" stroke-linecap="round"/><path d="M{x1} {y1}L{x2} {y2}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
def curve(d,c,w):return f'<path d="{d}" fill="none" stroke="#161616" stroke-width="{w+8}" stroke-linecap="round"/><path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
def arrow(x1,y1,x2,y2,f='#ff5a1f',w=16):
    a=math.atan2(y2-y1,x2-x1);n=math.hypot(x2-x1,y2-y1);h=w*1.7
    p=[(0,-w/2),(n-h,-w/2),(n-h,-w*1.15),(n,0),(n-h,w*1.15),(n-h,w/2),(0,w/2)]
    return P('M'+'L'.join('%.1f %.1f'%(x1+x*math.cos(a)-y*math.sin(a),y1+x*math.sin(a)+y*math.cos(a)) for x,y in p)+'Z',f)
def leaf(x,y,s,d=1,f='#3cc51e'):return P(f'M{x} {y}q{d*s*.5} {-s*.7} {d*s*1.2} {-s*.35}q{-d*s*.3} {s*.75} {-d*s*1.2} {s*.35}Z',f)
ground=lambda c1,c2,y:f'<rect width="960" height="480" fill="{c1}"/><rect y="{y}" width="960" height="{480-y}" fill="{c2}"/><path d="M0 {y}H960" stroke="#161616" stroke-width="4"/>'
D={}
# 식물의 한살이
s=ground('#cdf6ff','#9c6231',330)
s+=E(96,372,30,21,'#f3dca2')+P('M76 372q20 -14 40 0')
s+=curve('M288 372Q292 410 278 432','#fff3cf',8)+E(288,364,30,22,'#f3dca2')+curve('M292 346Q300 318 284 300','#b7e86a',9)
s+=curve('M480 372V210','#4fae2a',10)+leaf(480,290,50,1,'#b7e86a')+leaf(480,290,50,-1,'#b7e86a')+leaf(480,222,66,1)+leaf(480,222,66,-1)
for q in(-30,0,30):s+=curve(f'M480 372L{480+q} 420','#fff3cf',5)
def plant(x):
    t=curve(f'M{x} 372V110','#4fae2a',11)
    for y,d in((300,1),(262,-1),(222,1),(182,-1)):t+=leaf(x,y,62,d)
    for q in(-34,-12,12,34):t+=curve(f'M{x} 372L{x+q} 426','#fff3cf',5)
    return t
s+=plant(672)
for x,y in((672,98),(630,140),(716,148)):
    for a in range(5):s+=C(x+17*math.cos(a*1.257),y+17*math.sin(a*1.257),12,'#ff9dc4')
    s+=C(x,y,8,'#ffe04a')
s+=plant(864)
for x,y in((822,118),(900,132)):
    s+=P(f'M{x} {y}q34 40 6 92q-34 -40 -6 -92Z','#d7e86f')
    for i in range(3):s+=C(x+3,y+26+i*20,7,'#8fbf3b')
for x in(150,345,550,745):s+=arrow(x,60,x+62,60,'#ffb21f',14)
D['s304.4']=(s,[['씨',10,92],['싹',30,92],['떡잎과 본잎',50,92],['꽃',70,92],['꼬투리',90,92]])
# 흙이 만들어지는 과정
s=ground('#d9f3ff','#e7c58f',330)
s+=P('M36 350L52 180L110 130L190 160L214 260L200 350Z','#a9b0ba')+P('M110 130L130 220L100 280M190 160L150 230')
s+=P('M290 350L300 210L360 160L372 250L350 350Z','#a9b0ba')+P('M376 350L396 240L388 165L440 200L456 350Z','#b9c0c9')+P('M372 200q8 60 -2 140l10 0q8 -80 2 -160Z','#7fd4ff')
for x,y,r in((540,330,34),(600,318,42),(655,336,30),(575,282,28),(628,272,24)):s+=P(f'M{x-r} {y+r*.5}L{x-r*.7} {y-r*.6}L{x+r*.2} {y-r}L{x+r} {y-r*.2}L{x+r*.7} {y+r*.7}Z','#b9c0c9')
s+=P('M736 352Q750 262 840 256Q930 262 942 352Z','#7a4a22')
for i in range(22):
    x=760+(i*47)%160;y=290+(i*29)%52;s+=f'<circle cx="{x}" cy="{y}" r="5" fill="#3d230d"/>'
s+=curve('M840 256V180','#4fae2a',9)+leaf(840,196,48,1)+leaf(840,196,48,-1)
for x in(232,474,690):s+=arrow(x,80,x+66,80,'#ffb21f',15)
D['s305.4']=(s,[['바위',13,88],['갈라진 바위',39,88],['작은 돌',62.5,88],['흙',87.5,88]])
# 그림자의 크기
s='<rect width="960" height="480" fill="#27315f"/>'
for y0,x in((130,290),(350,620)):
    h=44;k=(850-120)/(x-120);H=h*k/2
    s+=f'<path d="M120 {y0}L850 {y0-105}V{y0+105}Z" fill="#fff2a8" opacity=".85"/><path d="M{x} {y0-h/2}L850 {y0-H}V{y0+H}L{x} {y0+h/2}Z" fill="#27315f" opacity=".9"/>'
    s+=B(850,y0-105,24,210,'#ffffff',4)+f'<rect x="853" y="{y0-H}" width="18" height="{2*H}" fill="#161616"/>'
    s+=B(24,y0-16,70,32,'#ff5b5b',8)+P(f'M94 {y0-16}L122 {y0-28}V{y0+28}L94 {y0+16}Z','#ffd23f')
    s+=E(x,y0,20,22,'#ff9dc4')+C(x-7,y0-4,2,'#161616')+C(x+7,y0-4,2,'#161616')+P(f'M{x-6} {y0+7}q6 6 12 0')
D['s306.4']=(s,[['손전등에 가까이 · 큰 그림자',44,8],['손전등에서 멀리 · 작은 그림자',44,94]])
# 물의 순환
s='<rect width="960" height="480" fill="#bfeaff"/>'
s+=P('M-10 330L130 120L230 230L330 150L520 360L520 490H-10Z','#8fd46a')+P('M88 184L130 120L172 164L150 178L128 162L110 186Z','#fff')
s+=P('M-10 380Q200 330 520 372L600 490H-10Z','#6cc24a')+P('M470 366Q720 330 970 366V490H560Z','#3fa9f5')+curve('M250 252Q300 310 260 350T440 400Q520 404 570 420','#3fa9f5',22)
s+=P('M560 420q30 -16 60 0t60 0t60 0t60 0t60 0t60 0','none').replace('#161616','#e8f7ff')
s+=C(870,84,46,'#ffd400')
def cloud(x,y,c='#fff'):return P(f'M{x-80} {y+34}q-34 -4 -26 -36q10 -28 40 -22q12 -44 58 -34q24 -26 56 -2q40 -8 42 30q30 14 6 50q-6 14 -28 14Z',c)
s+=cloud(610,86)+cloud(290,72,'#c8d2de')
for x,y in((230,140),(270,160),(310,140),(350,166)):s+=P(f'M{x} {y}q-12 20 0 28q12 -8 0 -28Z','#3fa9f5')
for x in(700,790):s+=arrow(x,330,x,190,'#ff7a1f',18)
s+=arrow(500,80,410,76,'#ffb21f',18)
D['s307.4']=(s,[['증발',87.5,58],['구름',63.5,18],['비와 눈',11,14],['강',34,78],['바다',80,90]])
# 종이 헬리콥터: 날개 길이만 다르게
s=ground('#dff6ff','#cfe8b4',420)+f'<path d="M60 250H900" stroke="#161616" stroke-width="4" stroke-dasharray="14 12"/>'
for x,w,c in((180,50,'#ff8f8f'),(480,86,'#ffd23f'),(780,122,'#7fc8ff')):
    s+=P(f'M{x} 200Q{x-w*.5} {200-w*.35} {x-w} {200-w*.18}L{x-w} {232-w*.18}Q{x-w*.5} {232-w*.3} {x} 236Z',c)+P(f'M{x} 200Q{x+w*.5} {200-w*.35} {x+w} {200-w*.18}L{x+w} {232-w*.18}Q{x+w*.5} {232-w*.3} {x} 236Z',c)
    s+=B(x-20,200,40,96,'#ffffff',3)+B(x-9,290,18,22,'#9aa3ad',4)+P(f'M{x-46} 118a50 18 0 1 1 92 0')+P(f'M{x+46} 118l-14 -14M{x+46} 118l8 -18')+arrow(x,330,x,404,'#ff5a1f',14)
D['s308.4']=(s,[['날개 3 cm',18.7,93],['날개 5 cm',50,93],['날개 7 cm',81.3,93],['날개 길이만 다르게',50,9]])
# 지레와 도르래
s='<rect width="960" height="480" fill="#fff0cf"/><rect y="400" width="960" height="80" fill="#e6b978"/><path d="M0 400H960" stroke="#161616" stroke-width="4"/>'
s+=P('M112 400L146 318L180 400Z','#ff7a59')+L(52,336,410,276,'#d79a55',14)+P('M44 326L52 262L88 238L126 258L128 312Z','#a9b0ba')+arrow(392,150,392,250,'#ff3b1f',20)
hook=lambda x:B(x-70,34,140,18,'#9aa3ad',5)
def wheel(x,y):return C(x,y,40,'#ffd23f')+C(x,y,9,'#fff')
rope=lambda d:curve(d,'#fff3cf',5)
s+=hook(570)+L(570,52,570,110,'#9aa3ad',6)+rope('M530 290V120A40 40 0 0 1 610 120V270')+wheel(570,120)+B(498,290,64,60,'#a9b0ba',8)+arrow(610,276,610,360,'#ff3b1f',18)
s+=hook(810)+rope('M770 52V230A40 40 0 0 0 850 230V130')+wheel(810,230)+L(810,240,810,296,'#9aa3ad',6)+B(778,298,64,60,'#a9b0ba',8)+arrow(850,150,850,72,'#ff3b1f',18)
D['s309.4']=(s,[['받침점',15.2,90],['지레',33,90],['고정 도르래',59.5,90],['움직도르래',84.4,90]])
# 태양계
s='<rect width="960" height="480" fill="#1d2450"/>'
for i in range(46):s+=f'<circle cx="{(i*211)%960}" cy="{(i*97)%480}" r="{1.5+i%3}" fill="#fff" opacity=".8"/>'
s+=C(-40,240,150,'#ffb400')
X=[(160,13,'#b9b2aa'),(218,22,'#f0c674'),(286,23,'#3f8efc'),(352,17,'#e2603a'),(464,72,'#e0a878'),(638,56,'#e8cf8f'),(782,34,'#8fe0e6'),(890,33,'#4169e1')]
s+=f'<path d="M110 240H960" stroke="#8290d8" stroke-width="3" stroke-dasharray="8 10"/>'
for i,(x,r,c) in enumerate(X):
    if i==5:s+=f'<ellipse cx="{x}" cy="240" rx="92" ry="24" fill="none" stroke="#161616" stroke-width="18"/><ellipse cx="{x}" cy="240" rx="92" ry="24" fill="none" stroke="#d9b36a" stroke-width="10"/>'
    s+=C(x,240,r,c)
    if i==2:s+=P(f'M{x-14} 230q12 -14 18 -2q-4 16 -12 14ZM{x+4} 250q12 -6 12 4q-8 10 -12 -4Z','#54c14f').replace('stroke-width="5"','stroke-width="2"')
    if i==4:
        for y,q in((206,62),(228,71),(262,68)):s+=f'<path d="M{x-q+4} {y}H{x+q-4}" stroke="#b9764b" stroke-width="9"/>'
        s+=E(x+26,250,17,10,'#d4553a')
    if i==5:s+=f'<path d="M{x-91} 246A92 24 0 0 0 {x+91} 246" fill="none" stroke="#161616" stroke-width="18"/><path d="M{x-91} 246A92 24 0 0 0 {x+91} 246" fill="none" stroke="#d9b36a" stroke-width="10"/>'
D['s310.4']=(s,[['태양',6,10],['수성',16.7,33],['금성',22.7,66],['지구',29.8,33],['화성',36.7,66],['목성',48.3,23],['토성',66.5,72],['천왕성',81.5,34],['해왕성',91.5,66],['크기와 거리는 실제와 달라요',50,94]])
# 자극과 반응
s=ground('#dff6ff','#bfe39a',430)
s+=C(120,190,40,'#fff')+P('M94 164q22 26 0 54M146 164q-22 26 0 54','none').replace('#161616','#e23b3b')+arrow(180,190,300,170,'#ffb21f',18)
s+=P('M400 480V356Q408 300 470 292H560Q622 300 630 356V480Z','#5aa9f8')+B(490,258,50,46,'#ffd9b8',10)
s+=P('M420 170Q424 72 520 70Q616 76 614 178Q610 272 516 276Q470 276 446 252L436 222L414 212Z','#ffd9b8')
s+=P('M424 150Q420 66 522 64Q622 70 620 180Q616 236 580 254Q566 214 580 190Q560 214 524 206Q488 206 474 178Q452 172 456 134Q440 134 424 150Z','#5b3a24')
s+=P('M470 120Q500 84 550 92Q600 104 596 156Q588 190 550 184Q520 202 494 178Q458 166 470 120Z','#ff9dc4')+P('M500 112q20 18 4 38M540 100q-10 30 14 40M572 128q-20 10 -14 34')
s+=E(446,178,13,17,'#fff')+C(442,180,6,'#161616')+P('M430 232q18 12 36 2')
s+=curve('M470 330Q380 320 330 262L306 226','#ffd9b8',38)+P('M268 214q-6 -40 26 -44q36 0 40 34q-4 34 -36 34q-24 -2 -30 -24Z','#b5713c')
s+='<path d="M458 172L486 160" stroke="#ffd400" stroke-width="9" stroke-linecap="round"/><path d="M530 186Q526 250 520 318Q470 340 420 316T330 254" fill="none" stroke="#ffd400" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 17"/>'
s+=arrow(690,130,610,136,'#ff5a1f',14)+arrow(690,330,540,322,'#ff5a1f',14)
D['s311.4']=(s,[['자극 · 공',14,60],['눈',41.5,30],['뇌 · 판단',82,27],['신경 · 신호',84,68.5],['반응 · 잡기',24,82]])
# 토양의 단면
s=ground('#d9f3ff','#8b8f98',118)
s+='<rect y="118" width="960" height="82" fill="#4d3218"/><rect y="200" width="960" height="92" fill="#a8743c"/><rect y="292" width="960" height="86" fill="#c9b48e"/>'
for y in(200,292,378):s+=f'<path d="M0 {y}H960" stroke="#161616" stroke-width="4"/>'
for i in range(26):s+=P(f'M{(i*173)%940+10} {308+(i*37)%56}l14 -10l16 6l2 14l-18 6Z','#9aa0aa')
for x in(120,360,610,850):s+=P(f'M{x} 378l30 40l-14 62M{x+30} 418l60 20')
for x,h in((120,54),(270,38),(700,46),(850,60)):
    s+=curve(f'M{x} 118v{-h}','#4fae2a',8)+leaf(x,118-h+14,40,1)+leaf(x,118-h+14,40,-1)
    for q in(-26,0,26):s+=curve(f'M{x} 120l{q} 52','#fff3cf',5)
s+=curve('M545 176q18 -20 36 0t36 0t36 0','#ff9d8a',11)
D['s314.4']=(s,[['겉흙',50,33],['속흙',50,51.5],['부서진 암석',50,70],['기반암',50,90]])
# 직렬과 병렬
def bulb(x,y,on):
    return (C(x,y,44,'#fff6b0') if on==2 else '').replace('stroke="#161616"','stroke="none"')+C(x,y,25,'#ffd400' if on==2 else '#ffec9a')+P(f'M{x-9} {y+4}l5 -10l5 10l5 -10l5 10')
def cell(x,y):return B(x-46,y-17,84,34,'#5b6b82',5)+B(x+38,y-8,10,16,'#cfd6df',2)+f'<rect x="{x+10}" y="{y-15}" width="26" height="30" fill="#ff9f1c"/>'
s='<rect width="960" height="480" fill="#fff6dd"/><path d="M480 24V456" stroke="#161616" stroke-width="4" stroke-dasharray="12 12"/>'
s+=B(80,110,320,230,'none',4)+bulb(170,110,1)+bulb(310,110,1)+cell(240,340)+arrow(400,255,400,195,'#ff5a1f',12)
s+=B(560,190,320,150,'none',4)+P('M610 190V84H830V190')+bulb(720,84,2)+bulb(720,190,2)+cell(720,340)+arrow(880,300,880,225,'#ff5a1f',24)
D['s315.4']=(s,[['직렬 · 전류 0.15 A',25,90],['병렬 · 전류 0.6 A',75,90],['전지 3 V',25,56],['전지 3 V',75,56]])
I=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':960,'height':480})
    for k,(s,t) in D.items():
        tag=''.join(f'<b style="position:absolute;left:{x}%;top:{y}%;transform:translate(-50%,-50%);background:#fff;border:3px solid #222;border-radius:12px;padding:3px 12px;font:700 24px sans-serif;white-space:nowrap">{n}</b>' for n,x,y in t) if sys.argv[1]=='보기' else ''
        g.set_content(f'<body style="margin:0;position:relative"><svg xmlns="http://www.w3.org/2000/svg" width="960" height="480" style="display:block">{s}</svg>{tag}');g.screenshot(path='/tmp/d.png')
        im=Image.open('/tmp/d.png').convert('RGB');I.append(im)
        if sys.argv[1]=='저장':im.save(R+'scene61/t'+k[1:]+'.webp',quality=88,method=6)
W=Image.new('RGB',(2*770,-(-len(I)//2)*390),'gray')
for i,m in enumerate(I):W.paste(m.resize((764,382)),(i%2*770,i//2*390))
W.save('/tmp/w/dia90.png')
if sys.argv[1]=='저장':
    import json
    p=R+'pic61-data.js';s=open(p).read()
    s=re.sub(r'dia:"[^"]*",','',s).replace('window.PIC61={','window.PIC61={dia:"'+' '.join(D)+'",',1)
    for k,(_,t) in D.items():
        s=re.sub(r'"'+re.escape(k)+r'":\[\[.*?\]\],','',s);s=s.replace('tag:{','tag:{"'+k+'":'+json.dumps(t,ensure_ascii=False,separators=(',',':'))+',',1)
    open(p,'w').write(s)
