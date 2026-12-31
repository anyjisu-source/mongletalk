import re,glob,sys
js=''.join(open(f).read() for f in glob.glob('*.js'))+open('index.html').read()
# CSS 문자열 안의 선택자는 쓰임으로 치지 않는다
code=re.sub(r'<style>[\s\S]*?</style>','',js)
code=re.sub(r'<style>[\s\S]*?(?:</style>)','',code)
words=set(re.findall(r'[A-Za-z_][\w-]*',code))
def used(c):
    if c in ('school59','school12','treasure12','lang59'):return True
    if c in words:return True
    for n in range(1,7):
        p=c[:-n]
        if len(p)>=1 and re.search(re.escape(p)+r"(?:'\s*\+|\"\s*\+|\$\{|`)",code):return True
    return False
def split(s):
    out=[];d=0;b=''
    for ch in s:
        if ch in '([':d+=1
        if ch in ')]':d-=1
        if ch==',' and not d:out.append(b);b=''
        else:b+=ch
    return out+[b]
tot=0
def clean(css):
    global tot
    out='';i=0
    while i<len(css):
        m=re.compile(r'\s*(/\*[\s\S]*?\*/)').match(css,i)
        if m:out+=m[0];i=m.end();continue
        j=css.find('{',i)
        if j<0:out+=css[i:];break
        d=1;k=j+1
        while d and k<len(css):
            if css[k]=='{':d+=1
            if css[k]=='}':d-=1
            k+=1
        sel=css[i:j];body=css[j+1:k-1]
        if sel.strip().startswith('@'):
            if re.match(r'\s*@(media|supports|container|layer)',sel):
                b=clean(body)
                if b.strip():out+=sel+'{'+b+'}'
                else:tot+=k-i
            else:out+=css[i:k]
        else:
            keep=[]
            for s in split(sel):
                t=re.sub(r':not\((?:[^()]|\([^()]*\))*\)','',s);t2=re.sub(r':(?:is|where|has)\((?:[^()]|\([^()]*\))*\)','',t)
                cl=re.findall(r'\.(-?[A-Za-z_][\w-]*)',t2);ok=all(used(c) for c in cl)
                for g in re.findall(r':(?:is|where)\(((?:[^()]|\([^()]*\))*)\)',t):
                    if not any(all(used(c) for c in re.findall(r'\.(-?[A-Za-z_][\w-]*)',q)) for q in split(g)):ok=False
                if ok:keep.append(s)
                else:dead.update(c for c in cl if not used(c))
            if keep:
                n=','.join(keep)
                if keep and not n[:1].isspace() and sel[:1].isspace():n=re.match(r'\s*',sel)[0]+n
                out+=n+'{'+body+'}';tot+=len(sel)-len(n)
            else:tot+=k-i
        i=k
    return out

for f in ('studio8.css','ui63.css','art51.css','play72.css'):
    dead=set();tot=0;t=open(f).read();r=clean(t);print(f,len(t),'→',len(r),' '.join(sorted(dead)))
    if '-w' in sys.argv:open(f,'w').write(r)
for f in sorted(glob.glob('*.js')):
    t=open(f).read()
    def go(m):
        global dead,tot
        raw=m[2]
        esc=m[0].startswith('"<')
        css=raw
        if '${' in css:return m[0]
        if esc:css=css.replace('\\n','\n').replace('\\"','"').replace("\\'","'") if '\\\\' not in css else None
        if css is None:return m[0]
        try:r=clean(css)
        except Exception as e:return m[0]
        if len(r)>=len(css)-5:return m[0]
        rep.append((len(css),len(r)))
        if esc:r=r.replace('"','\\"').replace('\n','\\n')
        return m[1]+r+m[3]
    rep=[];dead=set()
    n=re.sub(r'("<style>|`<style>|\'<style>)([\s\S]*?)(</style>)',go,t)
    if rep:
        print(f,rep,' '.join(sorted(dead))[:900])
        if '-w' in sys.argv:open(f,'w').write(n)
