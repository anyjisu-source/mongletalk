# 인수인계서의 "지금 상태"와 "올린 기록"을 고친다: note.py "올린 일" "다음 할 일"
import sys,re,datetime
p='/home/claude/mongletalk/인수인계서.md';s=open(p).read();m,n=sys.argv[1:3]
t=(datetime.datetime.utcnow()+datetime.timedelta(hours=9)).strftime('%m-%d %H:%M')
s=re.sub(r'(<!--now-->).*?(<!--/now-->)',lambda x:f'{x[1]}\n- 마지막으로 올린 일 ({t}): {m}\n- **바로 다음에 할 일:** {n}\n{x[2]}',s,flags=re.S)
s=s.replace('<!--log-->',f'<!--log-->\n- {t} {m}',1)
open(p,'w').write(s)
