# 새 버전 감지: 같은 판이면 가만히, 자료 파일 하나만 바뀌어도 한 번만 새로 여는지
import re
from playwright.sync_api import sync_playwright
H=open('/home/claude/mongletalk/index.html',encoding='utf8').read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for name,h in (('같은 판',H),('회화 자료만 바뀜',re.sub(r'talk83-data\.js\?v=\w+','talk83-data.js?v=abcdef12',H))):
        c=b.new_context(service_workers='block');g=c.new_page();n=[0];g.on('load',lambda *_:n.__setitem__(0,n[0]+1))
        g.route('**/index.html',lambda r:r.fulfill(content_type='text/html',body=h));g.goto('http://localhost:8765/');g.wait_for_function('window.ready81');g.wait_for_timeout(25000);print(name,'연 횟수',n[0]);c.close()
