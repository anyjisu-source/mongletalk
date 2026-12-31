import sys,os
from PIL import Image,ImageDraw
d,a,b,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];c=4
f=[i for i in range(a,b) if os.path.exists(f'/tmp/sc/{d}/{i}.png')]
r=-(-len(f)//c);o=Image.new('RGB',(c*404,r*204),'#222')
for n,i in enumerate(f):
    x=Image.open(f'/tmp/sc/{d}/{i}.png').convert('RGB').resize((400,200));o.paste(x,((n%c)*404,(n//c)*204));ImageDraw.Draw(o).text(((n%c)*404+6,(n//c)*204+4),str(i),fill='#c00',font_size=20)
o.save(out);print(o.size,f)
