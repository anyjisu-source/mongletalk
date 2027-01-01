# 회화 자료의 한자 읽는 법을 사전(sudachi)과 대조한다. 준비: pip install sudachipy sudachidict_core · 쓰기: python3 tools/work/check-yomi.py talk8*-data.js
import re,sys,collections
from sudachipy import dictionary,tokenizer
T=dictionary.Dictionary(dict='core').create();M=tokenizer.Tokenizer.SplitMode.C
hira=lambda s:''.join(chr(ord(c)-96) if 'ァ'<=c<='ヶ' else c for c in s)
bad=collections.OrderedDict();n=0
for f in sys.argv[1:]:
    s=open(f,encoding='utf8').read();num=None
    for line in s.split('\n'):
        m=re.match(r"T\((\d+)",line);num=m[1] if m else num
        for x in re.findall(r"'((?:[^'\\]|\\.)*)'",line):
            p=x.split('~');ja=p[2] if len(p)==3 else None
            if not ja or '{' not in ja:continue
            n+=1;plain=re.sub(r'\{[^}]*\}','',ja);mine=hira(re.sub(r'[一-龯々〆ヶ〇]+\{([^}]*)\}',r'\1',ja))
            auto=''
            for t in T.tokenize(plain,M):
                r=t.reading_form();auto+=hira(r) if re.search('[一-龯々〆]',t.surface()) else hira(t.surface())
            if auto!=mine:bad[plain]=(f[4:6],num,mine,auto)
print(n,'문장 다름',len(bad))
for k,(f,num,a,b) in bad.items():print(num,k,'\n    적은 것',a,'\n    사전  ',b)
