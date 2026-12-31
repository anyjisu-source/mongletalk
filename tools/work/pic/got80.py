# 새 회화 160~219 의 장면. 만드는 법은 got78.py 와 같다. python3 got80.py 저장|보기
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import got78
from got78 import toon,story,Image,ImageDraw
T='''
160 living b2 g1 : dog-face bone
161 living g2 b1 : puzzle-piece party-popper
162 kitchen b1 mo : wastebasket fork-and-knife-with-plate
163 class g5 b2 : wrapped-gift scissors star
164 night b1 g2 : national-park star
165 beach b1 g2 : person-swimming water-wave
166 park b7 fa : bicycle clapping-hands
167 bus g1 b2 : children-crossing school
168 lib g3 b2 : framed-picture artist-palette
169 field b1 g2 : tomato seedling
170 park g1 b7 : snowflake gloves snowman-without-snow
171 hallR b2 tw : bone classical-building
172 yard b2 g1 : basketball calendar
173 park b1 g7 : circus-tent balloon ticket
174 room g5 : envelope growing-heart
175 clinic b9 dr : toothbrush mouth
176 class m2 f8 : musical-note radio
177 hall m1 f7 : memo party-popper
178 yard m9 f2 : mobile-phone speech-balloon
179 park m9 f1 : running-shoe stopwatch
180 rest f3 m2 : money-bag purse
181 room m7 mo : alarm-clock bus
182 hall m3 f2 : movie-camera ticket
183 kitchen f7 m2 : steaming-bowl pot-of-food
184 room f3 m2 : package t-shirt wastebasket
185 wear f3 m2 : t-shirt mirror
186 yard m7 f1 : sports-medal loudspeaker
187 class m1 f3 : school waving-hand
188 living m2 mo : hourglass-not-done television
189 class f2 m7 : birthday-cake shushing-face
190 bus m9 mo : bus world-map red-question-mark
191 lib m4 f2 : open-book star
192 room m5 : spiral-calendar pencil
193 class f9 m2 : zzz mobile-phone
194 yard m3 f2 : compass thinking-face
195 hallR f7 m1 : guitar microphone
196 hotel f1 m7 : luggage bus
197 hall m9 f8 : mobile-phone magnifying-glass-tilted-left
198 room f5 : laptop speaker-high-volume
199 rest m2 fa : steaming-bowl hot-pepper
200 hallR f4 m2 : microphone memo
201 rail m1 f2 : train umbrella
202 class m8 f3 : newspaper red-question-mark
203 cafe f2 cl : hot-beverage seedling
204 yard m9 f2 : crying-face sunrise
205 living f2 y1 : pizza house
206 class f1 m2 : graduation-cap camera
207 hall f2 tm : love-letter blossom
208 wear z1 cl : scissors mirror
209 living z1 y1 : package delivery-truck
210 alley z1 gm : house bread
211 mart z1 cl : green-salad shopping-bags
212 bus y4 fa : automobile luggage
213 clinic z1 dr : pill clipboard
214 hallR z1 cl : flexed-biceps person-swimming
215 bus z1 gp : sun umbrella
216 hall z1 cl : postbox package
217 park z4 y1 : stethoscope green-salad person-walking
218 rest z3 ch : birthday-cake telephone-receiver
219 park z5 gp : camera deciduous-tree
'''
Y={'160':('B',[('ra',250),('be',700)],[('do',480,455,190)],[(480,80,['e:bone','e:growing-heart'],'l')]),
'161':('B',[('ca',250),('fo',700)],(),[(480,82,['e:puzzle-piece','star'],'l')]),
'162':('K',[('be',230),('be',500,210),('ra',740)],(),[(480,96,['e:soap','e:fork-and-knife-with-plate'],'l')]),
'163':('C',[('ko',260),('ra',700)],(),[(480,116,['e:wrapped-gift','e:scissors','star'],'l')]),
'164':('N',[('fo',270),('do',690)],(),[(480,84,['e:national-park','star'],'l')]),
'165':('T',[('pa',280),('ra',690)],(),[(480,84,['e:person-swimming','wave'],'l')]),
'166':('F',[('be',280),('ko',700)],(),[(480,84,['e:bicycle','e:clapping-hands'],'l')]),
'167':('V',[('do',260),('ca',700)],(),[(480,84,['e:children-crossing','school'],'l')]),
'168':('C',[('fo',260),('pa',700)],(),[(480,116,['picture','e:artist-palette'],'l')]),
'169':('F',[('ra',260),('be',700)],(),[(480,84,['e:tomato','e:seedling'],'l')]),
'170':('I',[('ca',260),('ko',700)],(),[(480,84,['e:snowflake','e:gloves','e:snowman-without-snow'],'l')]),
'171':('X',[('ti',260),('do',700)],(),[(480,84,['e:bone','e:camera'],'l')]),
'172':('F',[('do',260),('fo',700)],(),[(480,84,['e:basketball','e:calendar'],'l')]),
'173':('F',[('pa',260),('ra',700)],(),[(480,84,['e:circus-tent','e:balloon'],'l')]),
'174':('B',[('ra',300)],(),[(580,100,['e:envelope','e:pencil','e:growing-heart'],'l')]),
'175':('B',[('be',260),('ko',700)],(),[(480,84,['e:toothbrush','e:mouth'],'l')])}
C={}
for l in T.strip().splitlines():
    a,_,o=l.partition(' : ');k,b,*p=a.split();C[k]=(b,p,[x for x in o.split() if os.path.exists(toon.R+'pic74/'+x+'.webp') or print('물건 없음',x)])
if __name__=='__main__':
    I=[('d'+k,toon.draw(*v)) for k,v in C.items()]+[('y'+k,story.scene(*v)) for k,v in Y.items()]
    if sys.argv[1]=='저장':
        for k,im in I:im.save(toon.R+'scene61/'+k+'.webp',quality=82,method=6)
    w,h=300,150;S=Image.new('RGB',(8*w,-(-len(I)//8)*(h+13)),'white');d=ImageDraw.Draw(S)
    for i,(k,im) in enumerate(I):S.paste(im.resize((w-4,h-2)),(i%8*w,i//8*(h+13)));d.text((i%8*w+3,i//8*(h+13)+h-1),k,fill='black')
    S.save('/tmp/w/new80.png');print(len(I),list(C)[0],list(C)[-1])
