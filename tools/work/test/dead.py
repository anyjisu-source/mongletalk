import re,glob
src={f:open(f).read() for f in glob.glob('*.js') if not re.match(r'(kor|eng|sci|soc)\d|math5|math73-|.*-data',f)}
al='\n'.join(src.values());acts=set()
for m in re.finditer(r"\ba===?'([A-Za-z]+\d*)'",al):acts.add(m[1])
for m in re.finditer(r"case '([A-Za-z]+\d+)'",al):acts.add(m[1])
dead=[]
for a in sorted(acts):
    n=len(re.findall(r"(?<![A-Za-z0-9])"+a+r"(?![A-Za-z0-9(])",al));h=len(re.findall(r"(?:\ba===?|case )'"+a+"'",al))
    if n<=h:dead.append(a)
print(len(acts),len(dead),dead)
v=re.search(r'const views=\{(.*?)\}\n',src['app8.js'],re.S)[1]
for n in re.findall(r'(?:^|,)([a-zA-Z]+\d*)',v):
    c=len(re.findall(r"['\"`]"+n+r"['\"`:]",al.replace(v,'')))
    if c<=1:print('화면',n,c)
