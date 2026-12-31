import sys,glob,os,json
from PIL import Image,ImageDraw,ImageFont
d,pre,a,b,out=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
pp=pre.split(',')
f=sorted([p for p in glob.glob('/tmp/sc/'+d+'/*.png') if any(p.split('/')[-1][:-4]==x or (len(x)==1 and p.split('/')[-1][0]==x) for x in pp)],key=lambda p:(p.split('/')[-1][0],[float(x) for x in p.split('/')[-1][1:-4].split('.')]))[a:b]
W=400;H=200;C=4;R=(len(f)+C-1)//C;im=Image.new('RGB',(W*C,(H+16)*R),'white');dr=ImageDraw.Draw(im);F=ImageFont.truetype('/tmp/sc/kr.ttf',13)
for i,p in enumerate(f):
    X=i%C*W;Y=i//C*(H+16)+16;im.paste(Image.open(p).convert('RGB').resize((W,H)),(X,Y));k=p.split('/')[-1][:-4];dr.text((X+4,Y-14),k,fill='black')
    j='/tmp/sc/qtag/'+k+'.json'
    for t,x,y in (json.load(open(j)) if os.path.exists(j) else []):
        w=dr.textlength(t,font=F)+12;cx=min(max(x*W,w/2+3),W-w/2-3);cy=min(max(y*H,12),H-12);dr.rounded_rectangle((X+cx-w/2,Y+cy-10,X+cx+w/2,Y+cy+10),6,fill='white',outline='#33425c');dr.text((X+cx-w/2+6,Y+cy-9),t,fill='#16223a',font=F)
im.save(out);print(len(f))
