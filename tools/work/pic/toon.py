# 만화 장면: 사용자가 준 인물(3x3)과 배경(2x2) 그림을 잘라 조합한다 → scene61/c번호.webp
# 한 줄 = 번호 배경 인물들 : 말풍선 물건들 + 바닥 물건들
import sys;sys.path.insert(0,'/tmp/up')
import os,re,numpy as np
from scipy import ndimage
from PIL import Image,ImageDraw,ImageFilter
Q='/tmp/par/src/';R='/home/claude/mongletalk/';W,H=960,480
BG={k:(f,i) for f,l in {'bgSchool':'class lib hall yard','bgHome':'living kitchen room alley','bgShop':'mart rest clinic bus','bgPark':'park beach field night','bgTrip':'air hotel cafe rail','bgCity':'wear campus hallR lab','bgOld':'palace hanok market dugout'}.items() for i,k in enumerate(l.split())}
WHO={**{'b'+str(i+1):('boy',i) for i in range(9)},**{'g'+str(i+1):('girl',i) for i in range(9)},**{k:('adult',i) for i,k in enumerate('tw tm mo fa gm gp dr cl ch'.split())},**{'m'+str(i+1):('sboy',i) for i in range(9)},**{'f'+str(i+1):('sgirl',i) for i in range(9)},**{'o'+str(i+1):('old',i) for i in range(9)},**{k:('young',i) for i,k in enumerate('y1 y2 y3 y4 z1 z2 z3 z4 z5'.split())}}
TH={k:i for i,l in enumerate('soccer-ball|backpack|umbrella closed-umbrella|bicycle|bus|mobile-phone|world-map|wrapped-gift|birthday-cake shortcake|steaming-bowl|microscope|test-tube|microphone|luggage|potted-plant|magnifying-glass-tilted-left magnifying-glass-tilted-right'.split('|')) for k in l.split()}
memo={}
def src(f):
    for e in('.png','.webp'):
        if os.path.exists(Q+f+e):return Image.open(Q+f+e)
    raise SystemExit('그림 없음 '+f)
def who(k):
    if k not in memo:
        f,i=WHO[k];im=src(f).convert('RGBA');a=np.array(im);lab,n=ndimage.label(ndimage.binary_dilation(a[...,3]>60,iterations=3));z=ndimage.sum(np.ones(lab.shape),lab,range(1,n+1));cw=im.width/3
        best=None                                  # 칸 가운데와 가장 가까운 큰 덩어리
        for j in np.argsort(-z)[:9]:
            y,x=ndimage.center_of_mass(lab==j+1);d=abs(x-(i%3+.5)*cw)+abs(y-(i//3+.5)*cw)
            if best is None or d<best[0]:best=(d,j+1)
        a[(lab!=best[1])|(a[...,3]<60),3]=0;im=Image.fromarray(a);memo[k]=im.crop(im.getbbox())
    return memo[k]
def thing(n):
    if n in TH and n not in memo:
        i=TH[n];im=src('things').convert('RGBA');w=im.width/4;im=im.crop((round(i%4*w),round(i//4*w),round((i%4+1)*w),round((i//4+1)*w)));a=np.array(im);lab,c=ndimage.label(ndimage.binary_dilation(a[...,3]>60,iterations=2));z=ndimage.sum(np.ones(lab.shape),lab,range(1,c+1));a[lab!=int(np.argmax(z))+1,3]=0;im=Image.fromarray(a);memo[n]=im.crop(im.getbbox())
    if n not in memo:
        im=Image.open(R+'img46/'+n+'.webp').convert('RGBA');im=im.resize((im.width*2,im.height*2),Image.LANCZOS);p=Image.new('RGBA',(im.width+24,im.height+24));p.paste(im,(12,12));a=p.split()[3]
        o=a.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(1));q=Image.new('RGBA',p.size,(28,26,34,0));q.putalpha(o);q.alpha_composite(p);memo[n]=q.crop(q.getbbox())
    return memo[n]
def bg(k):
    f,i=BG[k];im=src(f).convert('RGB');w,h=im.width//2,im.height//2;im=im.crop((i%2*w+3,i//2*h+3,(i%2+1)*w-3,(i//2+1)*h-3));s=W/im.width;im=im.resize((W,round(im.height*s)),Image.LANCZOS);return im.crop((0,im.height-H-round((im.height-H)*.35),W,im.height-round((im.height-H)*.35)))
def put(cv,im,x,base,h):
    w=round(im.width*h/im.height);im=im.resize((w,round(h)),Image.LANCZOS);sh=Image.new('RGBA',cv.size);ImageDraw.Draw(sh).ellipse((x-w*.4,base-13,x+w*.4,base+12),fill=(30,25,40,105));cv.alpha_composite(sh.filter(ImageFilter.GaussianBlur(5)));cv.alpha_composite(im,(round(x-w/2),round(base-h)))
def draw(b,people,bub=(),floor=(),pos=None):
    cv=bg(b).convert('RGBA');n=len(people);X={0:[],1:[330],2:[265,695],3:[180,480,780],4:[130,365,600,835]}[n];X=pos or X
    if n==1 and not bub and not floor:X=[480]
    for i,t in enumerate(floor):
        im=thing(t);c=480 if n!=1 else 660;put(cv,im,c+(i-(len(floor)-1)/2)*130,458,min(125,125*im.height/im.width))
    for p,x in zip(people,X):
        im=who(p);kid=p[0] in'bg' and p[1:].isdigit();h=(352 if kid else 410)*(.86 if n>3 or n==3 and bub else 1)
        if p[0] in 'mf' and p[1:].isdigit():h=(392 if p[1]!='5' else 330)*(.86 if n>3 or n==3 and bub else 1)
        if p=='y4':h=400
        if kid and p[1]=='5':h=300
        if kid and p[1]=='8':h=320
        if x>W/2 and p!='o9':im=im.transpose(Image.FLIP_LEFT_RIGHT)
        put(cv,im,x,468,h)
    if bub:
        m=len(bub);w,h=70+96*m,104 if n>2 else 128;x=480 if n!=1 else 640;y=62 if n>2 else 84;k=2;L=Image.new('RGBA',(W*k,H*k));d=ImageDraw.Draw(L);s=-1 if n<3 else 0
        def sh(g,c):
            d.rounded_rectangle(((x-w/2-g)*k,(y-h/2-g)*k,(x+w/2+g)*k,(y+h/2+g)*k),radius=(38+g)*k,fill=c);tx=x+s*w*.3
            d.polygon([((tx-17-g)*k,(y+h/2-4)*k),((tx+17+g)*k,(y+h/2-4)*k),((tx+(s or 0)*30)*k,(y+h/2+(18 if n>2 else 28)+g*1.5)*k)],fill=c)
        sh(3.4,(28,26,34,255));sh(0,(255,255,255,255));cv.alpha_composite(L.resize((W,H),Image.LANCZOS))
        for i,t in enumerate(bub):
            im=thing(t);q=min(86/im.width,(76 if n>2 else 92)/im.height);im=im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS);cv.alpha_composite(im,(round(x+(i-(m-1)/2)*96-im.width/2),round(y-im.height/2)))
    return cv.convert('RGB')
T='''
k6.0 bus b8 : four-o-clock bus
k6.1 yard g2 b3 : deciduous-tree placard
k6.2 park b4 : snail magnifying-glass-tilted-left
k6.3 beach b3 : person-swimming flexed-biceps
k6.4 bus b6 tm : children-crossing automobile
k6.5 field b7 fa : school mountain
k7.0 alley b1 g3 : bicycle person-walking
k7.1 class tm g4 : scroll crown
k7.2 class g2 b2 tw : circus-tent cloud-with-rain
k7.3 lib b4 : water-wave red-question-mark
k7.4 lib g9 b2 : umbrella love-letter
k7.5 night b7 : light-bulb city
k8.0 class g9 b2 g2 : musical-note
k8.1 beach b7 : crab woman-s-boot
k8.2 class b6 g1 : bar-chart person-walking
k8.3 class tm b3 : compass magnet
k8.4 lib g2 b3 g3 : books red-question-mark
k8.5 park b9 : bicycle adhesive-bandage
k9.0 room b3 : envelope growing-heart
k9.1 class g5 : memo pencil
k9.2 hall g2 b7 : speaking-head pancake
k9.3 class g2 b2 g3 b3 : performing-arts musical-note
k9.4 beach tm g3 : amphora spiral-shell
k9.5 living g9 : seat musical-keyboard
k10.0 alley b3 g3 : world-map compass
k10.1 class b5 : memo scissors
k10.2 class b2 g2 : mobile-phone balance-scale
k10.3 hall g6 : loudspeaker incoming-envelope
k10.4 room b5 : light-bulb memo
k10.5 living g3 fa : newspaper magnifying-glass-tilted-left
k11.0 room g3 : window envelope
k11.1 yard g6 b4 : speaker-high-volume bar-chart
k11.2 park g3 b7 : movie-camera red-question-mark
k11.3 rest gp b6 : laptop red-question-mark
k11.4 room g7 : mobile-phone speech-balloon
k11.5 bus b3 : hourglass-not-done train
k12.0 field g4 : house-with-garden leaf-fluttering-in-wind
k12.1 field b6 : bird page-facing-up
k12.2 class tw b3 : books input-latin-letters
k13.0 room g9 : musical-note cloud-with-rain
k13.1 kitchen b2 mo : chopsticks cooked-rice
k13.2 class tm g2 : speaking-head hammer-and-wrench
k14.0 park b9 : dog house
k14.1 yard b6 g3 : deciduous-tree sun
k14.2 class g3 b2 : puzzle-piece input-latin-letters
k15.0 room g3 : performing-arts smiling-face-with-smiling-eyes
k15.1 class b2 g2 : microphone balance-scale
k15.2 lib b5 : knot page-facing-up
k16.0 lib g4 : scroll castle
k16.1 night b3 g6 : light-bulb star
k16.2 class tw b2 : mouth ear
k17.0 class tm g4 : crown scroll
k17.1 lib g3 b6 : bar-chart mobile-phone
k17.2 class b5 : clipboard microscope
k18.0 night g4 : crescent-moon scroll
k18.1 room b3 : light-bulb thinking-face
k18.2 class tw g3 : window red-question-mark
k19.0 lib b4 g7 : open-book performing-arts
k19.1 field b3 : fish handshake
k19.2 class tm b5 : pencil open-book
k20.0 field g9 : scroll herb
k20.1 class tm g3 : globe-showing-asia-australia chart-increasing
k20.2 class b2 g2 : tangerine handshake
k21.0 park g3 : maple-leaf night-with-stars
k21.1 lib g4 : camera framed-picture
k21.2 class tw b7 : scroll input-latin-letters
k22.0 living b4 : movie-camera performing-arts
k22.1 lib b5 : money-bag chart-decreasing
k22.2 class g5 : building-construction balance-scale
k23.0 alley b4 : house hammer-and-wrench
k23.1 lib g3 : duck red-question-mark
k23.2 living b7 : newspaper mobile-phone
h506.0 field b6 g4 : world-map compass
h506.1 park tm g6 : castle classical-building
h506.2 bus g2 b3 : classical-building ballot-box-with-ballot
h507.0 field gp b2 : red-apple office-building
h507.1 mart cl g2 : bread delivery-truck
h507.2 class g1 b1 : bento-box globe-showing-asia-australia
h508.0 beach b6 : world-map national-park
h508.1 field g3 tm : mountain cloud-with-rain
h508.2 class tw b1 : balance-scale scroll
h509.0 lib tm b7 : amphora castle
h509.1 lib g4 tm : amphora scroll
h509.2 class tm b3 : turtle crown
h510.0 class tw g3 : scroll train
h510.1 lib g4 b3 : scroll book
h510.2 class tm g1 : ballot-box-with-ballot raised-hand
h511.0 class b1 tw : ballot-box-with-ballot classical-building
h511.1 class tm g3 : building-construction chart-increasing
h511.2 beach g9 b6 : globe-showing-asia-australia beverage-box
h512.0 class tm g3 : world-map compass
h512.1 class tw b7 : snowflake house
h512.2 hall g2 b2 : busts-in-silhouette chopsticks
h513.0 class g1 tm : ballot-box-with-ballot classical-building
h513.1 mart g3 cl : ticket chart-increasing
h513.2 class tw b3 : mountain water-wave
h514.0 lib b4 : amphora scroll
h514.1 lib g4 tm : world-map classical-building
h514.2 class tm b7 : hot-pepper world-map
h515.0 class tw g3 : locomotive building-construction
h515.1 lib b3 : soccer-ball scroll
h515.2 bus g3 : bus raised-hand
h516.0 lib tm b3 : amphora rock
h516.1 lib g4 : castle amphora
h516.2 class tm b3 : crown scroll
h517.0 class tw b2 : newspaper loudspeaker
h517.1 rest g3 cl : page-facing-up balance-scale
h517.2 class g6 b3 : globe-showing-europe-africa handshake
h518.0 lib tm g3 : cooked-rice scroll
h518.1 lib b4 : scroll envelope
h518.2 park g3 b2 : money-bag smiling-face-with-smiling-eyes
h518.3 park tm b6 : water-wave motorway
h519.0 lib g4 b3 : train loudspeaker
h519.1 living gm g3 : television growing-heart
h519.2 class tw b3 : balance-scale handshake
h519.3 mart g3 : t-shirt globe-showing-asia-australia
e105.1 living g2 gm : potted-plant wrapped-gift
e106.0 park b2 g1 : soccer-ball calendar
e106.1 living g3 mo : cat-face red-question-mark
e107.0 room b2 : calendar guitar
e107.1 room b7 mo : alarm-clock
e108.0 lib g2 tw : book shushing-face
e108.1 beach g1 b8 : castle
e109.0 mart g2 cl : billed-cap money-bag
e109.1 room b5 : alarm-clock school
e110.0 alley g3 gp : classical-building world-map
e110.1 yard b8 g1 : chequered-flag sports-medal
e111.0 living b2 g1 : luggage airplane
e111.1 park g8 b1 : red-apple toothbrush
e112.0 kitchen g2 mo : bread glass-of-milk
e112.1 hall b7 g8 : performing-arts four-o-clock
e113.0 park g2 gp : wastebasket microphone
e113.1 park b6 g2 : movie-camera
e114.0 room g5 : artist-palette
e114.1 lib tm b7 : books brick
e115.0 living g4 : mobile-phone airplane
e115.1 alley b7 tm : fire sports-medal
e116.0 night b3 : star globe-showing-asia-australia
e116.1 living b2 g3 : movie-camera thinking-face
e117.0 hall b3 : red-question-mark footprints
e117.1 class g2 b2 : mobile-phone
e118.0 alley gm g2 : potted-plant sunflower
e118.1 clinic dr b1 : musical-note growing-heart
e119.0 park g3 : hot-beverage cloud
e119.1 field g6 : honeybee sunflower
e120.0 field b3 : snowflake compass
e120.1 yard tw g1 mo : ballot-box-with-ballot
e121.0 room g4 : scroll key
e121.1 hall g2 b3 : speech-balloon red-question-mark
e122.0 room b3 : paintbrush hourglass-not-done
e122.1 field tm b4 : deer evergreen-tree
e123.0 class dr g7 : test-tube light-bulb
e123.1 beach tw b3 : shortcake chart-increasing
0 park b1 g1 +soccer-ball
1 kitchen b2 mo : red-apple
2 room g3 b6 : teddy-bear
3 living b2 g2 : puzzle-piece
4 room b9 g2 : cloud-with-rain artist-palette
5 field g1 b7 : bird crescent-moon
6 class b1 g1
7 class g2 b2 : pencil
8 hall b2 g1 : curry-rice
9 yard b2 g3 : four-o-clock national-park
10 class b7 g2 +test-tube
11 class g2 b1 tw : raised-hand
12 class b1 g1 : sun
13 hall b2 g2 : guitar
14 hall g2 tm : camera
15 lib b9 g2 : memo red-question-mark
16 yard b9 g2 : handshake
17 class g2 b2 : mobile-phone
18 class b1 tw : door
19 hall b3 g6 : calendar
20 class g2 b1 : circus-tent paintbrush
21 class g2 tw : light-bulb artist-palette
22 class b6 g1 : raised-hand
23 class g2 b3 : wastebasket money-bag
24 park tm tw : school world-map
25 class tw tm : seat
26 lib tm cl : clipboard
27 lib tw tm : handshake memo
28 class tm tw : globe-showing-asia-australia
29 class tw tm : bar-chart
30 alley mo fa : sunrise
31 rest cl mo : hot-beverage
32 living mo fa : telephone-receiver calendar
33 alley tm gm : world-map luggage
34 alley fa gp : musical-note zzz
35 mart cl fa : hiking-boot
36 class b1 g9 b3
37 mart g2 cl : t-shirt
38 mart b3 g2 : egg
39 class b3 tw : raised-hand
40 alley g3 mo : wind-face coat
41 rest b2 g2 : steaming-bowl
42 bus g9 tm : backpack red-question-mark
43 park b1 g2 : bicycle
44 park g9 b2 : wrapped-gift calendar
45 bus tm tw : train bus
46 living mo fa : beach-with-umbrella mountain
47 lib tw tm : red-question-mark bar-chart
48 park b1 tw
49 living fa mo b1 gm
50 yard b1 g8 b8
51 room b1 : toothbrush alarm-clock
52 mart g1 b2 : banana grapes
53 park b7 : cat-face dog-face
54 room b9 mo : crescent-moon zzz
55 room g7 : four-o-clock
56 mart b3 mo : billed-cap running-shoe
57 lib g4 b2
58 living g6 b1 : door bed
59 mart g3 cl : purse
60 bus gm b1 : bus
61 living g1 : telephone-receiver
62 rest fa mo ch
63 bus tm cl : train ticket
64 alley tw tm : bank
65 field b1 g1 gp : camera
66 living mo gm : shortcake
67 mart tm cl : purse red-question-mark
68 alley mo fa : house-with-garden
69 bus tw cl : luggage airplane
70 living tm cl : luggage key
71 mart mo cl : t-shirt
72 beach fa tm : person-swimming
73 rest mo ch : pot-of-food hot-pepper
74 bus tm : bus alarm-clock
75 lib g2 tw : book
76 living mo : calendar telephone-receiver
77 class tm tw : laptop red-question-mark
78 living mo fa : balloon birthday-cake
79 mart mo fa : balance-scale
80 field tw : world-map backpack
81 park fa mo : closed-umbrella
82 mart mo fa : wrapped-gift
83 room tw : clipboard hourglass-not-done
84 class tm tw : balance-scale
85 alley fa mo : bicycle money-bag
86 living fa b3 : hammer-and-wrench light-bulb
87 lib tw tm : light-bulb
88 class tm tw : memo
89 class tw tm : bar-chart
90 field b1 g1 : cat-face dog-face
91 class b1 g3 : nose eye
92 room g2 : bathtub bubbles
93 living b1 g2 : locomotive
94 park g2 b3 : seedling
95 field g3 : rabbit-face
96 class b2 g2 : crayon
97 class b2 : backpack books
98 yard b1 g1 : soccer-ball
99 lib g4 b3 : four-o-clock
100 class g2 b1 : umbrella backpack
101 class b6 g1 : soccer-ball bar-chart
102 hall g4 b2 : calendar musical-note
103 lib g2 b1 g3 : clipboard
104 bus b9 : bus alarm-clock
105 hall g3 b2 : curry-rice wastebasket
106 class g3 b7 : mobile-phone red-question-mark
107 class b2 g2 : jeans balance-scale
108 hall tw g1 b1 : microphone
109 park g1 b6 : wastebasket chart-increasing
110 class b3 g4 : potted-plant sun
111 lib b4 : deciduous-tree sun
112 class g6 b3 : books clipboard
113 class tm g3 : chart-increasing
114 hall tw tm : door
115 lib tw tm : page-facing-up
116 lib tm tw : calendar
117 class tw tm mo : bar-chart
118 class tm tw : briefcase
119 lib tw tm : chart-increasing red-question-mark
120 rest cl fa : hot-beverage
121 living mo : telephone-receiver
122 room fa : snowflake telephone-receiver
123 living mo tm : key sun
124 alley mo : package red-question-mark
125 park fa mo : growing-heart
126 park b3 g6 : soccer-ball
127 living g2 : teddy-bear
128 class g2 b1 : rabbit-face
129 room b3 g6 : cat-face
130 field b7 g1 fa : elephant giraffe
131 mart g2 cl : carrot
132 living b7 g1 : brick
133 clinic b9 dr : stethoscope
134 beach b1 g1 : castle
135 living g1 b1 mo : birthday-cake
136 room b9 mo : teacup-without-handle
137 field g7 b1 : rainbow
138 kitchen g1 mo : cookie
139 room mo b4 : dragon
140 park g3 : cherry-blossom snowflake
141 alley g9 b2 : dog-face
142 yard g9 b2 : growing-heart
143 night b7 : owl
144 room g3 fa : luggage
145 night g3 : star cloud
146 lib tw b1 : shushing-face
147 field b1 g1 : snowman-without-snow
148 kitchen mo fa : pot-of-food
149 living fa mo : movie-camera
150 clinic fa dr : sneezing-face
151 rest mo fa : hot-beverage
152 alley fa gp : musical-note
153 living mo tm : running-shoe
154 living fa mo : beach-with-umbrella mountain
155 lib tw tm : detective book
156 park mo fa : teacup-without-handle seedling
157 living mo fa : money-bag airplane
158 park fa mo : party-popper
159 living gm g1 : musical-keyboard
home class b1 g1
p0 bus tw cl : airplane luggage
p1 living tm cl : luggage key
p2 rest mo ch : pot-of-food
p3 park b1 g1 +soccer-ball
p4 mart mo cl : t-shirt
'''

# 나이와 내용에 맞춘 줄: 위 표를 덮는다
T2='''
k12.0 field f4 : house-with-garden leaf-fluttering-in-wind
k16.0 palace o5 m4 : scroll
k17.0 palace o4 f4 : scroll
k18.0 hanok o5 : crescent-moon scroll
k20.0 hanok o7 : leaf-fluttering-in-wind scroll
k21.2 palace o4 m7 : scroll input-latin-letters
k17.2 lab f5 : microscope
k20.1 lab tm f3 : globe-showing-asia-australia chart-increasing
k7.1 palace o4 g4 : scroll
h506.1 palace tm g6 : classical-building
h509.0 dugout o1 b7 : amphora
h509.1 market o3 g4 : amphora
h509.2 palace o4 o2 : turtle
h510.0 market o6 o8 : scroll
h510.1 hanok o9 g4 : scroll
h508.2 hanok o5 b1 : balance-scale
h514.0 dugout o1 : amphora scroll
h514.1 lib f4 tm : world-map classical-building
h514.2 market o8 m7 : hot-pepper world-map
h516.0 dugout o1 o2 : amphora rock
h516.1 market o3 o2 : amphora
h516.2 palace o4 o5 : scroll
h517.0 hanok o9 o5 : newspaper loudspeaker
h518.0 market o6 o5 : cooked-rice scroll
h518.1 palace o5 o9 : envelope
h519.0 hanok o9 m1 : train loudspeaker
h519.1 rail gm gp : television growing-heart
e110.0 alley g3 gp : classical-building world-map
e111.0 air b2 g1 : luggage
e115.0 air f8 : airplane
e123.0 lab dr f7 : test-tube light-bulb
12 class m1 f1 : sun
13 hall m2 f2 : guitar
14 hall f2 tm : camera
15 lib m9 f2 : memo red-question-mark
16 yard m9 f2 : handshake
17 class f2 m2 : mobile-phone
18 class m1 tw : door
19 hall m3 f6 : calendar
20 class f2 m1 : circus-tent paintbrush
21 class f2 tw : light-bulb artist-palette
22 hallR m6 f1 : raised-hand
23 class f2 m3 : wastebasket money-bag
24 campus y1 z1 : world-map
25 hallR z1 y2 : seat
26 campus y1 z2 : clipboard
27 lib z1 y1 : handshake memo
28 hallR y1 tw : globe-showing-asia-australia
29 lab z1 y2 : bar-chart
30 alley z1 fa : sunrise
31 cafe y1 cl : hot-beverage
32 living z3 : calendar
33 alley y4 gm : luggage
34 alley y1 gp : musical-note zzz
35 wear z1 cl : hiking-boot
37 wear g2 cl : t-shirt
45 rail y3 z2 : train bus
46 cafe y1 z1 : beach-with-umbrella mountain
47 lib y2 z1 : red-question-mark bar-chart
59 wear g3 cl : purse
61 cafe z3 : speech-balloon
62 rest y1 z1 ch
63 rail y4 cl : train ticket
64 alley z1 y1 : bank
65 park y1 gp z5
66 living z1 gm : shortcake
67 rail y2 cl : purse red-question-mark
68 alley z1 y1 : house-with-garden
69 air y4 z1 : airplane
70 hotel y4 z1 : key
71 wear z1 cl : t-shirt
72 beach y1 z1 : person-swimming
73 rest z1 ch : pot-of-food hot-pepper
74 bus y3 : bus alarm-clock
75 lib g2 tw : book
76 cafe z3 : calendar
77 lib y2 z1 : laptop red-question-mark
78 living z1 y1 : balloon birthday-cake
79 mart z2 y1 : balance-scale
80 field y4 : world-map backpack
81 park y1 z1 : closed-umbrella
82 mart z2 y1 : wrapped-gift
83 room z2 : clipboard hourglass-not-done
84 cafe y1 z2 : balance-scale
85 park y1 z1 : bicycle money-bag
86 living y2 : hammer-and-wrench light-bulb
87 lib z1 y2 : light-bulb
88 campus y1 z1 : memo
89 hallR z1 tm : bar-chart
114 campus z1 y1 : door
115 hallR y1 tw : page-facing-up
116 campus z1 tm : calendar
117 hallR z1 y1 z2 : bar-chart
118 hallR y1 tw : briefcase
119 lab z2 y1 : chart-increasing red-question-mark
120 cafe cl z1 : hot-beverage
121 living y3 : speech-balloon
122 room y3 : snowflake
123 living z1 tm : key sun
124 alley y2 : package red-question-mark
125 park y1 z2 : growing-heart
148 kitchen z1 y1 : pot-of-food
149 cafe y1 z4 : movie-camera
150 clinic y2 dr : sneezing-face
151 cafe z4 y2
152 alley y1 gp : musical-note
153 living z1 y1 : running-shoe
154 cafe y1 z1 : beach-with-umbrella mountain
155 lib z1 y1 : detective book
156 cafe z4 y1 : seedling
157 living z2 y1 : money-bag airplane
158 park y1 z1 : party-popper
159 living gm z1 : musical-keyboard
p0 air y4 cl : airplane
p1 hotel y4 cl : key
p2 rest z1 ch : pot-of-food
p4 wear z1 cl : t-shirt
10 lab b7 g2 +test-tube
'''
C={}
for l in T.strip().splitlines()+T2.strip().splitlines():
    a,_,o=l.partition(' : ');fl=[]
    if '+' in a:a,_,f=a.partition('+');fl=f.split()
    k,b,*p=a.split()
    if re.match(r'(k1[2-9]|k2\d|h51[2-9]|e11[2-9]|e12\d|10[2-9]$|11[0-3]$)',k):p=[('m' if x[0]=='b' else 'f')+x[1:] if x[0] in 'bg' and x[1:].isdigit() else x for x in p]
    o=[x for x in o.split() if os.path.exists(R+'img46/'+x+'.webp')];C[k]=(b,p,o,fl)
if __name__=='__main__':
    keys=sys.argv[2:] or list(C);c=int(sys.argv[1]);w,h=2400//c,1200//c;S=Image.new('RGB',(c*w,-(-len(keys)//c)*(h+14)),'white');d=ImageDraw.Draw(S)
    for i,k in enumerate(keys):S.paste(draw(*C[k]).resize((w-4,h-2)),(i%c*w,i//c*(h+14)));d.text((i%c*w+3,i//c*(h+14)+h-1),k,fill='black')
    S.save('/tmp/r1.png');print(S.size)
