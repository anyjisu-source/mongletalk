# 칠판 글꼴 두 개를 사이트에서 쓰는 글자만 담아 한 파일씩 만든다. /tmp/ttf 에 원본(TTF)을 받아 둔 뒤 실행
from fontTools.ttLib import TTFont
from fontTools import subset
import glob,os,sys
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))+'/'
use=set(map(chr,range(32,127)))|set('·…‘’“”×÷−±²³°％①②③④⑤')
for f in glob.glob(R+'*.js')+[R+'index.html']:use|=set(open(f).read())
for a in range(0xB0,0xC9):
    for b in range(0xA1,0xFF):
        try:use.add(bytes([a,b]).decode('euc-kr'))
        except UnicodeDecodeError:pass
alias={0x2212:[0x2013,0x2D],0xA0:[0x20],0x2013:[0x2D],0x22C5:[0xB7],0x3008:[0x3C],0x3009:[0x3E],0xFF1C:[0x3C],0xFF1E:[0x3E],0x2032:[0x27]}
# Poor Story는 ° ² ³ · 의 칸이 한글만큼 넓어 "40° 이고"처럼 벌어져 보인다. 글자 모양에 맞게 칸을 줄인다
def narrow(t):
    c=t.getBestCmap();g=t['glyf'];U=t['head'].unitsPerEm/1024
    for ch,side in (('°',45),('²',45),('³',45),('·',90)):
        n=c.get(ord(ch))
        if not n:continue
        a=g[n];d=(round(side*U)-a.xMin) if ch=='·' else 0
        if d:
            a.coordinates.translate((d,0));a.recalcBounds(g)
        t['hmtx'][n]=(a.xMax+round(side*U),a.xMin)
v=sys.argv[1] if len(sys.argv)>1 else '1'
for src,out in (('PoorStory-Regular','chalk-a'),('NanumPenScript-Regular','chalk-b')):
    t=TTFont('/tmp/ttf/'+src+'.ttf')
    for table in t['cmap'].tables:
        if table.isUnicode():
            for k,xs in alias.items():
                if k not in table.cmap:
                    for x in xs:
                        if x in table.cmap:table.cmap[k]=table.cmap[x];break
    if out=='chalk-a':narrow(t)
    o=subset.Options();o.flavor='woff2';o.layout_features=['kern'];o.hinting=False;o.name_IDs=[0,1,2,13,14];o.notdef_outline=True
    s=subset.Subsetter(o);s.populate(unicodes=[ord(c) for c in use]);s.subset(t);t.flavor='woff2';p=R+'font71/'+out+v+'.woff2';t.save(p);print(p,os.path.getsize(p)//1024,'KB')
